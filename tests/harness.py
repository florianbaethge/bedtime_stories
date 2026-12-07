"""Helpers from whichever Home Assistant test package is installed."""

try:
    from pytest_homeassistant.common import (
        MockConfigEntry,
        async_fire_time_changed,
        async_mock_service,
    )
except ImportError:  # CI "minimum" leg: HA releases that predate pytest-homeassistant
    from pytest_homeassistant_custom_component.common import (
        MockConfigEntry,
        async_fire_time_changed,
        async_mock_service,
    )

__all__ = ["MockConfigEntry", "async_fire_time_changed", "async_mock_service"]
