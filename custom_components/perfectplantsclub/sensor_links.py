"""Optional soil sensors: link any Home Assistant moisture sensor to a plant.

- the link is stored in Home Assistant (nothing to set up on the website)
- other sensors of the same device (temperature, light, conductivity, battery) are picked up automatically
- a sudden rise in soil moisture logs a watering on perfectplantsclub.com by itself
"""
from __future__ import annotations

import logging
import re
import time
from typing import Any

from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.storage import Store

from .const import DOMAIN, TASK_WATER, is_reservoir

_LOGGER = logging.getLogger(__name__)

JUMP = 12.0          # moisture rise (percentage points) that counts as a watering
MIN_AFTER = 20.0     # … and the value after the rise must be at least this
COOLDOWN = 6 * 3600  # at most one automatic watering per plant every 6 hours
DRY = 20.0           # below this the plant "needs water" even if the calendar says no
RELATED = ("temperature", "illuminance", "conductivity", "battery")
_NAME_HINT = re.compile(r"soil|moist|talaj|nedves|feucht|boden|plant|növ", re.I)


def _num(state) -> float | None:
    try:
        return float(state.state) if state is not None else None
    except (TypeError, ValueError):
        return None


class SensorLinks:
    """plant_id → moisture sensor entity_id, persisted in .storage."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.sensor_links")
        self.links: dict[int, str] = {}
        self._unsub = None
        self._last_auto: dict[int, float] = {}

    async def async_load(self) -> None:
        data = await self._store.async_load() or {}
        self.links = {int(k): v for k, v in data.get("links", {}).items() if isinstance(v, str)}
        self._track()

    async def async_set(self, plant_id: int, entity_id: str | None) -> None:
        if entity_id:
            self.links[plant_id] = entity_id
        else:
            self.links.pop(plant_id, None)
        await self._store.async_save({"links": {str(k): v for k, v in self.links.items()}})
        self._track()

    @callback
    def async_unload(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None

    # --- reading ---
    def moisture(self, plant_id: int) -> float | None:
        eid = self.links.get(plant_id)
        return _num(self.hass.states.get(eid)) if eid else None

    def related(self, entity_id: str) -> dict[str, str]:
        """Other sensors on the same device as the moisture sensor."""
        reg = er.async_get(self.hass)
        ent = reg.async_get(entity_id)
        out: dict[str, str] = {}
        if not ent or not ent.device_id:
            return out
        for e in er.async_entries_for_device(reg, ent.device_id):
            st = self.hass.states.get(e.entity_id)
            dc = (st.attributes.get("device_class") if st else None) or e.device_class or e.original_device_class
            if e.domain == "sensor" and dc in RELATED and dc not in out:
                out[dc] = e.entity_id
        return out

    def snapshot(self) -> dict[str, dict[str, str]]:
        """plant_id → {"moisture": entity_id, "temperature": …} (the panel reads live values from hass.states)."""
        return {str(pid): {"moisture": eid, **self.related(eid)} for pid, eid in self.links.items()}

    def candidates(self) -> list[dict[str, Any]]:
        out = []
        for st in self.hass.states.async_all("sensor"):
            dc = st.attributes.get("device_class")
            unit = st.attributes.get("unit_of_measurement")
            name = st.attributes.get("friendly_name") or st.entity_id
            if dc == "moisture" or (unit == "%" and dc in (None, "humidity") and _NAME_HINT.search(f"{st.entity_id} {name}") and dc != "humidity"):
                out.append({"entity_id": st.entity_id, "name": name, "state": st.state, "unit": unit})
        return sorted(out, key=lambda x: x["name"].lower())

    # --- automatic watering ---
    def _track(self) -> None:
        self.async_unload()
        if self.links:
            self._unsub = async_track_state_change_event(self.hass, list(set(self.links.values())), self._changed)

    @callback
    def _changed(self, event: Event[EventStateChangedData]) -> None:
        old, new = _num(event.data["old_state"]), _num(event.data["new_state"])
        if old is None or new is None or new - old < JUMP or new < MIN_AFTER:
            return
        eid = event.data["entity_id"]
        now = time.monotonic()
        for pid, linked in self.links.items():
            if linked != eid or now - self._last_auto.get(pid, -COOLDOWN) < COOLDOWN:
                continue
            coord = next((e.runtime_data for e in self.hass.config_entries.async_entries(DOMAIN)
                          if e.state is ConfigEntryState.LOADED and getattr(e, "runtime_data", None)), None)
            plant = (coord.data or {}).get("by_id", {}).get(pid) if coord else None
            if not plant or is_reservoir(plant):
                continue
            self._last_auto[pid] = now
            _LOGGER.info("Soil moisture of %s rose %.0f → %.0f: logging watering", plant.get("name"), old, new)
            self.hass.async_create_task(self._log(coord, pid))

    async def _log(self, coord, pid: int) -> None:
        try:
            await coord.async_log(TASK_WATER, [pid])
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Automatic watering log failed: %s", err)


def get_links(hass: HomeAssistant) -> SensorLinks | None:
    return hass.data.get(f"{DOMAIN}_links")
