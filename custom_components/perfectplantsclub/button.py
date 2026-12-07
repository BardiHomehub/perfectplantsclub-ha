"""Buttons: log watering / feeding on perfectplantsclub.com."""
from __future__ import annotations

from homeassistant.components.button import ButtonEntity
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import PPCConfigEntry
from .api import PPCConnectionError
from .const import TASK_FERTILIZE, TASK_RESERVOIR, TASK_WATER, is_reservoir
from .coordinator import PPCCoordinator
from .entity import PPCPlantEntity, add_plant_entities


async def async_setup_entry(hass: HomeAssistant, entry: PPCConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coordinator = entry.runtime_data

    def _factory(pid: int) -> list:
        if is_reservoir(coordinator.data["by_id"].get(pid)):
            return [LogButton(coordinator, pid, TASK_RESERVOIR, "reservoir_done", "mdi:cup-water", reservoir=True)]
        return [LogButton(coordinator, pid, TASK_WATER, "watered", "mdi:watering-can"),
                LogButton(coordinator, pid, TASK_FERTILIZE, "fertilized", "mdi:bottle-tonic-plus")]

    entry.async_on_unload(add_plant_entities(coordinator, async_add_entities, _factory))


class LogButton(PPCPlantEntity, ButtonEntity):
    def __init__(self, coordinator: PPCCoordinator, plant_id: int, action: str, key: str, icon: str, reservoir: bool = False) -> None:
        self._reservoir = reservoir
        super().__init__(coordinator, plant_id, key)
        self._action = action
        self._attr_icon = icon

    async def async_press(self) -> None:
        try:
            await self.coordinator.async_log(self._action, [self.plant_id])
        except PPCConnectionError as err:
            raise HomeAssistantError(f"Perfect Plants Club: {err}") from err
