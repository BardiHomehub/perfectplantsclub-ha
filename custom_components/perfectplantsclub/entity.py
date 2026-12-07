"""Shared base for plant entities (one device per plant)."""
from __future__ import annotations

from collections.abc import Callable
from typing import Any

from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN, is_reservoir
from .coordinator import PPCCoordinator


class PPCPlantEntity(CoordinatorEntity[PPCCoordinator]):
    """An entity that belongs to one plant."""

    _attr_has_entity_name = True
    _reservoir = False  # True: entity of a reservoir plant; False: of a soil (watered) plant

    def __init__(self, coordinator: PPCCoordinator, plant_id: int, key: str) -> None:
        super().__init__(coordinator)
        self.plant_id = plant_id
        self._attr_translation_key = key
        self._attr_unique_id = f"{coordinator.config_entry.unique_id}_{plant_id}_{key}"
        p = self.plant or {}
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, f"plant_{plant_id}")},
            name=p.get("name") or f"Plant {plant_id}",
            manufacturer="Perfect Plants Club",
            model=p.get("scientific_name") or "Plant",
            configuration_url=p.get("url"),
            suggested_area=p.get("location"),
        )

    @property
    def plant(self) -> dict[str, Any] | None:
        return (self.coordinator.data or {}).get("by_id", {}).get(self.plant_id)

    @property
    def available(self) -> bool:
        return super().available and self.plant is not None and is_reservoir(self.plant) == self._reservoir


def add_plant_entities(coordinator: PPCCoordinator, async_add_entities: Callable, factory: Callable[[int], list[Entity]]) -> Callable[[], None]:
    """Add entities for every plant now, and for plants added on the site later."""
    known: set[int] = set()

    @callback
    def _check() -> None:
        new = [pid for pid in (coordinator.data or {}).get("by_id", {}) if pid not in known]
        if not new:
            return
        known.update(new)
        ents: list[Entity] = []
        for pid in new:
            ents.extend(factory(pid))
        async_add_entities(ents)

    _check()
    return coordinator.async_add_listener(_check)
