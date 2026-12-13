"""Data update coordinator: one request every 15 minutes for all plants."""
from __future__ import annotations

import logging
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .api import PPCApi, PPCAuthError, PPCConnectionError
from .const import DOMAIN, UPDATE_INTERVAL

_LOGGER = logging.getLogger(__name__)


class PPCCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Keeps the account's plants and care state."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, api: PPCApi) -> None:
        super().__init__(hass, _LOGGER, name=DOMAIN, update_interval=UPDATE_INTERVAL, config_entry=entry)
        self.api = api

    async def _async_update_data(self) -> dict[str, Any]:
        try:
            data = await self.api.get_data()
        except PPCAuthError as err:
            raise ConfigEntryAuthFailed("The Perfect Plants Club connection was revoked") from err
        except PPCConnectionError as err:
            raise UpdateFailed(f"Perfect Plants Club unavailable: {err}") from err
        data["by_id"] = {int(p["id"]): p for p in data.get("plants", [])}
        return data

    async def async_log(self, action: str, plant_ids: list[int], task: str | None = None) -> None:
        """Log watering / feeding / reservoir tasks on the site, then refresh."""
        try:
            await self.api.log(action, plant_ids, task)
        except PPCAuthError as err:
            raise ConfigEntryAuthFailed from err
        await self.async_request_refresh()
