"""Playback actions: rules, start/end detection and delays."""

from __future__ import annotations

from datetime import timedelta

import pytest
from custom_components.bedtime_stories.const import DOMAIN
from custom_components.bedtime_stories.models import LibraryData
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
    async_mock_service,
)

PLAYER = "media_player.kinderzimmer"
OTHER_PLAYER = "media_player.handy"
LAMP = "switch.lichterkette"


class Env:
    """A loaded entry with one story and recorded device calls."""

    def __init__(self, hass, freezer, manager, story_id):
        self.hass = hass
        self.freezer = freezer
        self.manager = manager
        self.story_id = story_id
        self.play_calls = async_mock_service(hass, "media_player", "play_media")
        self.on = async_mock_service(hass, "homeassistant", "turn_on")
        self.off = async_mock_service(hass, "homeassistant", "turn_off")

    async def rule(self, action, trigger, delay=0, entity_id=LAMP, players=None):
        return await self.manager.async_save_action(
            {
                "entity_id": entity_id,
                "action": action,
                "trigger": trigger,
                "delay": delay,
                "players": players or [],
            }
        )

    async def nightlight(self):
        await self.rule("turn_on", "start")
        await self.rule("turn_off", "end", 300)

    async def play(self, player=PLAYER):
        await self.manager.async_play(self.story_id, player)
        await self.hass.async_block_till_done()

    async def state(self, value, player=PLAYER, **attrs):
        self.hass.states.async_set(player, value, attrs)
        await self.hass.async_block_till_done()

    async def wait(self, seconds):
        self.freezer.tick(timedelta(seconds=seconds))
        async_fire_time_changed(self.hass, dt_util.utcnow())
        await self.hass.async_block_till_done()


@pytest.fixture
async def env(hass: HomeAssistant, freezer, mock_entry: MockConfigEntry) -> Env:
    mock_entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(mock_entry.entry_id)
    await hass.async_block_till_done()
    manager = hass.data[DOMAIN][mock_entry.entry_id]
    category = await manager.async_save_category({"name": "Märchen"})
    story = await manager.async_save_story(
        {
            "category_id": category.id,
            "title": "Schneewittchen",
            "media_content_id": "media-source://x",
        }
    )
    return Env(hass, freezer, manager, story.id)


async def test_night_light_follows_the_story(env: Env):
    await env.nightlight()
    await env.state("off")
    await env.play()
    assert [c.data["entity_id"] for c in env.on] == [[LAMP]]

    await env.state("buffering")
    await env.state("playing", media_title="Schneewittchen")
    # Chromecast re-buffers in the middle of a story.
    await env.state("buffering", media_title="Schneewittchen")
    await env.wait(60)
    await env.state("playing", media_title="Schneewittchen")
    await env.wait(3600)
    assert not env.off

    await env.state("idle")
    await env.state("off")
    await env.wait(11)  # the stop is now believed
    assert not env.off
    await env.wait(299)
    assert not env.off
    await env.wait(2)
    assert [c.data["entity_id"] for c in env.off] == [[LAMP]]


async def test_short_idle_while_loading_is_not_the_end(env: Env):
    await env.rule("turn_off", "end")
    await env.state("playing", media_title="Radio")
    await env.play()
    await env.state("idle")
    await env.state("playing", media_title="Schneewittchen")
    await env.wait(600)
    assert not env.off


async def test_new_story_cancels_pending_switch_off(env: Env):
    await env.nightlight()
    await env.play()
    await env.state("playing", media_title="Schneewittchen")
    await env.state("idle")
    await env.wait(11)
    await env.wait(100)

    await env.play()
    await env.state("playing", media_title="Schneewittchen")
    await env.wait(600)
    assert not env.off
    assert len(env.on) == 2


async def test_restarting_on_the_same_player_does_not_end(env: Env):
    await env.rule("turn_off", "end")
    await env.play()
    await env.state("playing", media_title="Schneewittchen")
    await env.play()
    await env.wait(60)
    assert not env.off


async def test_other_media_replaces_the_story(env: Env):
    await env.rule("turn_off", "end")
    await env.play()
    await env.state("playing", media_title="Schneewittchen")
    await env.state("playing", media_title="Radio")
    assert len(env.off) == 1


async def test_long_pause_ends_short_pause_does_not(env: Env):
    await env.rule("turn_off", "end")
    await env.play()
    await env.state("playing")
    await env.state("paused", media_duration=600, media_position=100)
    await env.wait(600)
    await env.state("playing")
    await env.wait(3600)
    assert not env.off

    await env.state("paused", media_duration=600, media_position=100)
    await env.wait(1801)
    assert len(env.off) == 1


async def test_paused_at_the_end_counts_as_finished(env: Env):
    await env.rule("turn_off", "end")
    await env.play()
    await env.state("playing")
    await env.state("paused", media_duration=600, media_position=599)
    await env.wait(11)
    assert len(env.off) == 1


async def test_player_that_never_starts_times_out(env: Env):
    await env.rule("turn_off", "end")
    await env.state("idle")
    await env.play()
    await env.wait(119)
    assert not env.off
    await env.wait(2)
    assert len(env.off) == 1


async def test_end_waits_for_the_last_running_story(env: Env):
    await env.rule("turn_off", "end")
    await env.play(PLAYER)
    await env.play(OTHER_PLAYER)
    await env.state("playing", PLAYER)
    await env.state("playing", OTHER_PLAYER)
    await env.state("idle", PLAYER)
    await env.wait(11)
    assert not env.off
    await env.state("idle", OTHER_PLAYER)
    await env.wait(11)
    assert len(env.off) == 1


async def test_limited_rules_ignore_other_players_and_devices(env: Env):
    await env.rule("turn_on", "start", players=[PLAYER])
    await env.rule("turn_off", "end", 300, players=[PLAYER])
    await env.play(OTHER_PLAYER)
    await env.manager.async_play(env.story_id, record_only=True, session_id="a")
    env.manager.async_end_playback("a")
    await env.wait(600)
    assert not env.on
    assert not env.off

    await env.play(PLAYER)
    assert len(env.on) == 1


async def test_other_playback_does_not_disturb_a_limited_rule(env: Env):
    await env.rule("turn_off", "end", 300, players=[PLAYER])
    await env.play(PLAYER)
    await env.state("playing")
    # A story on the phone must neither hold the light on ...
    await env.manager.async_play(env.story_id, record_only=True, session_id="a")
    await env.state("idle")
    await env.wait(11)
    await env.wait(100)
    # ... nor cancel the waiting switch-off when the next one starts there.
    await env.manager.async_play(env.story_id, record_only=True, session_id="b")
    await env.wait(201)
    assert len(env.off) == 1


async def test_failed_playback_switches_nothing_on(env: Env):
    await env.nightlight()

    async def _fail(call):
        raise HomeAssistantError("speaker gone")

    env.hass.services.async_register("media_player", "play_media", _fail)
    with pytest.raises(HomeAssistantError):
        await env.manager.async_play(env.story_id, PLAYER)
    await env.wait(600)
    assert not env.on
    assert not env.off


async def test_delayed_start_action_and_press(env: Env):
    press = async_mock_service(env.hass, "button", "press")
    await env.rule("turn_on", "start", 30, "script.goodnight")
    await env.rule("turn_on", "start", 0, "button.chime")
    await env.play()
    assert press[0].data["entity_id"] == ["button.chime"]
    assert not env.on
    await env.wait(31)
    assert env.on[0].data["entity_id"] == ["script.goodnight"]


async def test_this_device_reports_its_end(
    env: Env, hass_ws_client, mock_entry: MockConfigEntry
):
    await env.nightlight()
    client = await hass_ws_client(env.hass)
    await client.send_json(
        {
            "id": 1,
            "type": f"{DOMAIN}/play",
            "story_id": env.story_id,
            "record_only": True,
            "source": "Phone",
            "session_id": "abc",
            "duration": 600.5,
        }
    )
    assert (await client.receive_json())["success"]
    await env.hass.async_block_till_done()
    assert len(env.on) == 1
    assert not env.play_calls

    await client.send_json(
        {"id": 2, "type": f"{DOMAIN}/playback/end", "session_id": "abc"}
    )
    assert (await client.receive_json())["success"]
    await env.wait(301)
    assert len(env.off) == 1


async def test_this_device_without_report_falls_back(env: Env):
    await env.rule("turn_off", "end")
    await env.manager.async_play(
        env.story_id, record_only=True, session_id="abc", duration=600
    )
    await env.wait(1199)
    assert not env.off
    await env.wait(2)
    assert len(env.off) == 1


async def test_unload_drops_pending_actions(env: Env):
    await env.rule("turn_off", "end", 60)
    await env.manager.async_play(env.story_id, record_only=True, session_id="a")
    env.manager.async_end_playback("a")
    assert await env.hass.config_entries.async_unload(env.manager.entry.entry_id)
    await env.wait(120)
    assert not env.off


@pytest.mark.parametrize(
    "payload",
    [
        {"entity_id": "nonsense"},
        {"entity_id": "lock.front_door"},
        {"entity_id": "scene.night", "action": "turn_off"},
        {"entity_id": LAMP, "action": "toggle"},
        {"entity_id": LAMP, "trigger": "middle"},
        {"entity_id": LAMP, "delay": -1},
        {"entity_id": LAMP, "delay": "soon"},
        {"entity_id": LAMP, "players": ["light.not_a_player"]},
        {"entity_id": LAMP, "players": "media_player.kinderzimmer"},
    ],
)
async def test_invalid_rules_are_rejected(env: Env, payload):
    with pytest.raises(HomeAssistantError):
        await env.manager.async_save_action(payload)
    assert not env.manager.data.actions


async def test_rule_crud_over_websocket_and_persistence(env: Env, hass_ws_client):
    client = await hass_ws_client(env.hass)
    rule = {"entity_id": LAMP, "action": "turn_off", "trigger": "end", "delay": 300}
    await client.send_json({"id": 1, "type": f"{DOMAIN}/action/save", "action": rule})
    action_id = (await client.receive_json())["result"]["id"]

    await client.send_json(
        {
            "id": 2,
            "type": f"{DOMAIN}/action/save",
            "action": {**rule, "id": action_id, "delay": 60, "name": " Aus "},
        }
    )
    assert (await client.receive_json())["success"]
    await client.send_json({"id": 3, "type": f"{DOMAIN}/get"})
    actions = (await client.receive_json())["result"]["actions"]
    assert actions == [
        {**rule, "id": action_id, "delay": 60, "name": "Aus", "players": []}
    ]

    restored = LibraryData.from_dict(env.manager.data.to_dict())
    assert restored.actions == env.manager.data.actions

    await client.send_json(
        {"id": 4, "type": f"{DOMAIN}/action/delete", "action_id": action_id}
    )
    assert (await client.receive_json())["success"]
    assert not env.manager.data.actions
