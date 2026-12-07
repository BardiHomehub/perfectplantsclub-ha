"""Sensors: next watering date and days left per plant, plus tasks due today."""
from __future__ import annotations

from datetime import date
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.const import UnitOfTime
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from . import PPCConfigEntry
from .const import BASE_URL, DOMAIN, TASK_LABELS, is_reservoir
from .coordinator import PPCCoordinator
from .entity import PPCPlantEntity, add_plant_entities


async def async_setup_entry(hass: HomeAssistant, entry: PPCConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coordinator = entry.runtime_data
    async_add_entities([DueTodaySensor(coordinator)])

    def _factory(pid: int) -> list:
        if is_reservoir(coordinator.data["by_id"].get(pid)):
            return [NextReservoirTaskSensor(coordinator, pid)]
        return [NextWateringSensor(coordinator, pid), DaysLeftSensor(coordinator, pid)]

    entry.async_on_unload(add_plant_entities(coordinator, async_add_entities, _factory))


def _date(v: Any) -> date | None:
    try:
        return date.fromisoformat(str(v)) if v else None
    except ValueError:
        return None


class NextWateringSensor(PPCPlantEntity, SensorEntity):
    """The plant's next watering day. Carries the plant photo and care details."""

    _attr_device_class = SensorDeviceClass.DATE

    def __init__(self, coordinator: PPCCoordinator, plant_id: int) -> None:
        super().__init__(coordinator, plant_id, "next_watering")

    @property
    def native_value(self) -> date | None:
        return _date((self.plant or {}).get("next_due"))

    @property
    def entity_picture(self) -> str | None:
        return (self.plant or {}).get("photo")

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        p = self.plant or {}
        return {k: p.get(k) for k in ("state", "scientific_name", "location", "last_watered", "last_fertilized",
                                       "interval_days", "fertilize_due", "repot_due", "thirst", "url", "photo")}


class DaysLeftSensor(PPCPlantEntity, SensorEntity):
    """Days until the next watering (negative = overdue)."""

    _attr_native_unit_of_measurement = UnitOfTime.DAYS
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_icon = "mdi:timer-sand"

    def __init__(self, coordinator: PPCCoordinator, plant_id: int) -> None:
        super().__init__(coordinator, plant_id, "days_left")

    @property
    def native_value(self) -> int | None:
        v = (self.plant or {}).get("days_left")
        return int(v) if v is not None else None


class NextReservoirTaskSensor(PPCPlantEntity, SensorEntity):
    """Self-watering / semi-hydro / hydro plants: date of the next reservoir task (refill, flush, …)."""

    _attr_device_class = SensorDeviceClass.DATE
    _reservoir = True

    def __init__(self, coordinator: PPCCoordinator, plant_id: int) -> None:
        super().__init__(coordinator, plant_id, "next_reservoir_task")

    @property
    def native_value(self) -> date | None:
        return _date((self.plant or {}).get("ws_next_due"))

    @property
    def entity_picture(self) -> str | None:
        return (self.plant or {}).get("photo")

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        p = self.plant or {}
        lab = TASK_LABELS.get((self.hass.config.language or "en").split("-")[0], TASK_LABELS["en"])
        nxt = p.get("ws_next_task")
        return {"system": p.get("mode"), "task": lab.get(nxt, nxt) if nxt else None, "days_left": p.get("ws_days_left"),
                "tasks": [{"task": lab.get(t["key"], t["key"]), "due": t.get("due"), "days_left": t.get("days_left"),
                           "interval_days": t.get("interval_days"), "last": t.get("last")} for t in p.get("ws_tasks") or []],
                "state": p.get("state"), "scientific_name": p.get("scientific_name"), "location": p.get("location"),
                "url": p.get("url"), "photo": p.get("photo")}


class DueTodaySensor(CoordinatorEntity[PPCCoordinator], SensorEntity):
    """How many plants ask for water today (account level)."""

    _attr_has_entity_name = True
    _attr_translation_key = "due_today"
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_icon = "mdi:watering-can"

    def __init__(self, coordinator: PPCCoordinator) -> None:
        super().__init__(coordinator)
        self._attr_unique_id = f"{coordinator.config_entry.unique_id}_due_today"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, f"account_{coordinator.config_entry.unique_id}")},
                                            name="Perfect Plants Club", manufacturer="Perfect Plants Club",
                                            entry_type=DeviceEntryType.SERVICE, configuration_url=BASE_URL)

    @property
    def native_value(self) -> int:
        return int((self.coordinator.data or {}).get("due_today", 0))

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        d = self.coordinator.data or {}
        return {"overdue": d.get("overdue"), "soon": d.get("soon"), "next_due_date": d.get("next_due_date"), "total_plants": d.get("total")}
