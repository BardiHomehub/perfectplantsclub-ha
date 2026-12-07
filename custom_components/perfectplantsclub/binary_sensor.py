"""Binary sensor: the plant needs water today."""
from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import PPCConfigEntry
from .const import TASK_LABELS, is_reservoir
from .sensor_links import DRY, get_links
from .coordinator import PPCCoordinator
from .entity import PPCPlantEntity, add_plant_entities


async def async_setup_entry(hass: HomeAssistant, entry: PPCConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coordinator = entry.runtime_data
    entry.async_on_unload(add_plant_entities(coordinator, async_add_entities, lambda pid: [
        ReservoirDue(coordinator, pid) if is_reservoir(coordinator.data["by_id"].get(pid)) else NeedsWater(coordinator, pid)]))


class NeedsWater(PPCPlantEntity, BinarySensorEntity):
    """On when the calendar says so – or when a linked soil sensor reads dry."""

    def __init__(self, coordinator: PPCCoordinator, plant_id: int) -> None:
        super().__init__(coordinator, plant_id, "needs_water")

    def _moisture(self):
        links = get_links(self.hass)
        return links.moisture(self.plant_id) if links else None

    @property
    def extra_state_attributes(self):
        m = self._moisture()
        a = {"care": "water", "plant": self.device_entry.name_by_user if self.device_entry and self.device_entry.name_by_user else (self.plant or {}).get("name")}
        if m is not None:
            a["soil_moisture"] = m
        return a

    @property
    def icon(self) -> str:
        return "mdi:water-alert" if self.is_on else "mdi:water-check"

    @property
    def is_on(self) -> bool:
        m = self._moisture()
        dry = m is not None and m < DRY and (self.plant or {}).get("state") not in ("rest", "winter", "paused")
        return bool((self.plant or {}).get("due")) or dry


class ReservoirDue(PPCPlantEntity, BinarySensorEntity):
    """A reservoir task (refill, flush, …) is due today or overdue."""

    _reservoir = True

    def __init__(self, coordinator: PPCCoordinator, plant_id: int) -> None:
        super().__init__(coordinator, plant_id, "reservoir_due")

    @property
    def extra_state_attributes(self):
        p = self.plant or {}
        lab = TASK_LABELS.get((self.hass.config.language or "en").split("-")[0], TASK_LABELS["en"])
        nxt = p.get("ws_next_task")
        return {"care": "reservoir", "plant": self.device_entry.name_by_user if self.device_entry and self.device_entry.name_by_user else p.get("name"),
                "task": lab.get(nxt, nxt) if nxt else None}

    @property
    def icon(self) -> str:
        return "mdi:cup-water" if self.is_on else "mdi:check-circle-outline"

    @property
    def is_on(self) -> bool:
        return bool((self.plant or {}).get("ws_due"))
