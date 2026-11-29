"""Playback actions: switch entities when a story starts and ends.

A *session* is one running story, keyed by the target it plays on. Start
actions fire when a session opens, end actions once the last session closes.
A rule limited to certain players only sees the sessions on those.
On a media player the end is read from the player's state; for "this device"
playback the card reports it, with a timer as a safety net.
"""

from __future__ import annotations

import logging
from collections.abc import Callable
from dataclasses import dataclass

from homeassistant.const import ATTR_ENTITY_ID
from homeassistant.core import (
    CALLBACK_TYPE,
    Event,
    EventStateChangedData,
    HomeAssistant,
    State,
    callback,
)
from homeassistant.helpers.event import (
    async_call_later,
    async_track_state_change_event,
)

from .models import PlaybackAction

_LOGGER = logging.getLogger(__name__)

TRIGGER_START = "start"
TRIGGER_END = "end"

ACTION_TURN_ON = "turn_on"
ACTION_TURN_OFF = "turn_off"

# Domains a rule may target. The press-only and scene domains cannot be
# switched off.
ACTION_DOMAINS = (
    "button",
    "fan",
    "group",
    "humidifier",
    "input_boolean",
    "input_button",
    "light",
    "scene",
    "script",
    "siren",
    "switch",
)
PRESS_DOMAINS = ("button", "input_button")
ON_ONLY_DOMAINS = (*PRESS_DOMAINS, "scene")

MAX_DELAY = 24 * 60 * 60

ACTIVE_STATES = ("playing", "buffering")
STATE_PAUSED = "paused"

# A player may drop to idle for a moment while it loads; wait before believing it.
STOP_GRACE = 10
UNAVAILABLE_GRACE = 60
# A story paused this long counts as over.
PAUSE_TIMEOUT = 30 * 60
# Paused this close to the end counts as finished (some players never go idle).
END_TOLERANCE = 5
# The player never reported playback: give up after the story length, or this.
START_TIMEOUT = 120
# "This device": slack on top of the story length if the card never reports back.
DEVICE_END_MARGIN = 10 * 60
DEVICE_END_UNKNOWN = 3 * 60 * 60


@dataclass
class _Session:
    """One running story."""

    title: str
    player: str | None = None
    unsub_state: CALLBACK_TYPE | None = None
    cancel_timer: CALLBACK_TYPE | None = None
    timer_delay: float | None = None
    seen_active: bool = False
    seen_title: bool = False

    def stop_timer(self) -> None:
        if self.cancel_timer:
            self.cancel_timer()
        self.cancel_timer = None
        self.timer_delay = None

    def dispose(self) -> None:
        self.stop_timer()
        if self.unsub_state:
            self.unsub_state()
            self.unsub_state = None


class PlaybackActionRunner:
    """Run the library's playback actions around story sessions."""

    def __init__(
        self,
        hass: HomeAssistant,
        get_actions: Callable[[], list[PlaybackAction]],
    ) -> None:
        """Initialize with a getter, so rule edits apply without a reload."""
        self.hass = hass
        self._get_actions = get_actions
        self._sessions: dict[str, _Session] = {}
        self._pending: dict[CALLBACK_TYPE, PlaybackAction] = {}

    @callback
    def async_prepare_player(self, player: str) -> None:
        """Stop watching before new media is sent to a player.

        Otherwise the running session would read the switch-over as its end.
        Follow up with async_start_player, or async_end if playing failed.
        """
        if session := self._sessions.get(player):
            session.dispose()

    @callback
    def async_start_player(
        self, player: str, title: str, duration: float | None = None
    ) -> None:
        """Watch the media player a story was just sent to."""
        session = self._open(player, _Session(title=title, player=player))

        @callback
        def _changed(event: Event[EventStateChangedData]) -> None:
            self._evaluate(player, session, event.data["new_state"])

        session.unsub_state = async_track_state_change_event(
            self.hass, [player], _changed
        )
        self._arm(player, session, max(duration or 0, START_TIMEOUT))
        # The player may already be playing when the service call returns.
        state = self.hass.states.get(player)
        if state is not None and state.state in ACTIVE_STATES:
            self._evaluate(player, session, state)

    @callback
    def async_start_device(
        self, key: str, title: str, duration: float | None = None
    ) -> None:
        """Open a session for a browser; the card reports its end."""
        session = self._open(key, _Session(title=title))
        delay = duration + DEVICE_END_MARGIN if duration else DEVICE_END_UNKNOWN
        self._arm(key, session, delay)

    @callback
    def async_end(self, key: str) -> None:
        """Close a session and run the end actions if nothing else plays."""
        session = self._sessions.pop(key, None)
        if session is None:
            return
        session.dispose()
        for action in self._get_actions():
            if (
                action.trigger == TRIGGER_END
                and action.applies_to(key)
                and not any(action.applies_to(other) for other in self._sessions)
            ):
                self._start_or_delay(action)

    @callback
    def async_shutdown(self) -> None:
        """Drop all sessions and pending actions without running them."""
        for session in self._sessions.values():
            session.dispose()
        self._sessions.clear()
        for cancel in self._pending:
            cancel()
        self._pending.clear()

    @callback
    def _open(self, key: str, session: _Session) -> _Session:
        if old := self._sessions.pop(key, None):
            old.dispose()
        # A new story supersedes delayed actions, e.g. a pending "light off".
        self._cancel_pending(key)
        self._sessions[key] = session
        for action in self._get_actions():
            if action.trigger == TRIGGER_START and action.applies_to(key):
                self._start_or_delay(action)
        return session

    @callback
    def _arm(self, key: str, session: _Session, delay: float) -> None:
        """(Re)start the session's end timer."""
        session.stop_timer()

        @callback
        def _expired(_now: object) -> None:
            session.cancel_timer = None
            if self._sessions.get(key) is session:
                self.async_end(key)

        session.timer_delay = delay
        session.cancel_timer = async_call_later(self.hass, delay, _expired)

    @callback
    def _arm_once(self, key: str, session: _Session, delay: float) -> None:
        """Start a timer unless the same one already runs."""
        if session.timer_delay != delay:
            self._arm(key, session, delay)

    @callback
    def _evaluate(self, key: str, session: _Session, state: State | None) -> None:
        """Decide from a player state whether the story is still running."""
        if self._sessions.get(key) is not session:
            return
        value = state.state if state else None
        attrs = state.attributes if state else {}

        if value in ACTIVE_STATES:
            title = attrs.get("media_title")
            if title == session.title:
                session.seen_title = True
            elif title and session.seen_title:
                # Something else replaced the story on this player.
                self.async_end(key)
                return
            session.seen_active = True
            session.stop_timer()
            return

        if not session.seen_active:
            return

        if value == STATE_PAUSED:
            duration = attrs.get("media_duration")
            position = attrs.get("media_position")
            finished = bool(
                duration
                and position is not None
                and duration - position <= END_TOLERANCE
            )
            self._arm_once(key, session, STOP_GRACE if finished else PAUSE_TIMEOUT)
            return

        gone = value in (None, "unavailable", "unknown")
        self._arm_once(key, session, UNAVAILABLE_GRACE if gone else STOP_GRACE)

    @callback
    def _start_or_delay(self, action: PlaybackAction) -> None:
        if action.delay <= 0:
            self._execute(action)
        else:
            self._schedule(action)

    @callback
    def _schedule(self, action: PlaybackAction) -> None:
        cancel: CALLBACK_TYPE | None = None

        @callback
        def _due(_now: object) -> None:
            if cancel is not None:
                self._pending.pop(cancel, None)
            self._execute(action)

        cancel = async_call_later(self.hass, action.delay, _due)
        self._pending[cancel] = action

    @callback
    def _cancel_pending(self, key: str) -> None:
        """Drop the waiting actions whose rule covers this session."""
        for cancel, action in list(self._pending.items()):
            if action.applies_to(key):
                del self._pending[cancel]
                cancel()

    @callback
    def _execute(self, action: PlaybackAction) -> None:
        self.hass.async_create_task(self._async_execute(action))

    async def _async_execute(self, action: PlaybackAction) -> None:
        """Call the service; a broken rule must never break playback."""
        domain = action.entity_id.split(".", 1)[0]
        if domain in PRESS_DOMAINS:
            service_domain, service = domain, "press"
        else:
            service_domain, service = "homeassistant", action.action
        try:
            await self.hass.services.async_call(
                service_domain,
                service,
                {ATTR_ENTITY_ID: [action.entity_id]},
                blocking=True,
            )
        except Exception:
            _LOGGER.exception(
                "Playback action %s on %s failed", action.action, action.entity_id
            )
