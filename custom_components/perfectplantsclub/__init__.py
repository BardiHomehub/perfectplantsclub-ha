"""Perfect Plants Club – your plant collection and care tasks in Home Assistant."""
from __future__ import annotations

from homeassistant.config_entries import ConfigEntry, ConfigEntryState
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import config_validation as cv
import voluptuous as vol
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .api import PPCApi
from .const import CONF_TOKEN, DOMAIN, RESERVOIR_KEYS, RESERVOIR_TASKS, SOIL_KEYS, TASK_FERTILIZE, TASK_RESERVOIR, TASK_WATER, is_reservoir
from .coordinator import PPCCoordinator
from .panel import async_remove_panel, async_setup_panel

PLATFORMS = [Platform.SENSOR, Platform.BINARY_SENSOR, Platform.BUTTON, Platform.TODO]

type PPCConfigEntry = ConfigEntry[PPCCoordinator]


async def async_setup_entry(hass: HomeAssistant, entry: PPCConfigEntry) -> bool:
    api = PPCApi(async_get_clientsession(hass), entry.data[CONF_TOKEN])
    coordinator = PPCCoordinator(hass, entry, api)
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator
    _remove_wrong_mode_entities(hass, entry, coordinator)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await async_setup_panel(hass)
    _register_services(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: PPCConfigEntry) -> bool:
    ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if ok and not [e for e in hass.config_entries.async_entries(DOMAIN) if e.entry_id != entry.entry_id and e.state is ConfigEntryState.LOADED]:
        async_remove_panel(hass)
    return ok


def _remove_wrong_mode_entities(hass: HomeAssistant, entry: PPCConfigEntry, coordinator: PPCCoordinator) -> None:
    """A plant moved to (or from) a reservoir system: drop its watering (or reservoir) entities."""
    reg = er.async_get(hass)
    plants = coordinator.data.get("by_id", {})
    prefix = f"{entry.unique_id}_"
    for ent in er.async_entries_for_config_entry(reg, entry.entry_id):
        rest = ent.unique_id[len(prefix):] if ent.unique_id.startswith(prefix) else ""
        pid, _, key = rest.partition("_")
        if not pid.isdigit() or int(pid) not in plants:
            continue
        wrong = SOIL_KEYS if is_reservoir(plants[int(pid)]) else RESERVOIR_KEYS
        if key in wrong:
            reg.async_remove(ent.entity_id)


SERVICE_LOG_CARE = "log_care"
_ACTIONS = {"water": TASK_WATER, "fertilize": TASK_FERTILIZE, "reservoir": TASK_RESERVOIR}


def _register_services(hass: HomeAssistant) -> None:
    """perfectplantsclub.log_care – log watering / feeding / reservoir tasks for plants picked by any of their entities.

    Used by the irrigation blueprint and handy in your own automations."""
    if hass.services.has_service(DOMAIN, SERVICE_LOG_CARE):
        return

    async def _handle(call: ServiceCall) -> None:
        reg = er.async_get(hass)
        action = _ACTIONS[call.data.get("action", "water")]
        task = call.data.get("task") if action == TASK_RESERVOIR else None  # empty = all due reservoir tasks
        by_entry: dict[str, set[int]] = {}
        for eid in call.data["entity_id"]:
            ent = reg.async_get(eid)
            if not ent or ent.platform != DOMAIN or not ent.config_entry_id:
                raise ServiceValidationError(f"{eid} is not a Perfect Plants Club plant entity")
            entry = hass.config_entries.async_get_entry(ent.config_entry_id)
            rest = ent.unique_id[len(f"{entry.unique_id}_"):] if entry and ent.unique_id.startswith(f"{entry.unique_id}_") else ""
            pid = rest.partition("_")[0]
            if not pid.isdigit():
                raise ServiceValidationError(f"{eid} does not belong to a plant")
            by_entry.setdefault(ent.config_entry_id, set()).add(int(pid))
        for entry_id, pids in by_entry.items():
            entry = hass.config_entries.async_get_entry(entry_id)
            if not entry or entry.state is not ConfigEntryState.LOADED:
                raise HomeAssistantError("Perfect Plants Club is not loaded")
            await entry.runtime_data.async_log(action, sorted(pids), task)

    hass.services.async_register(DOMAIN, SERVICE_LOG_CARE, _handle, schema=vol.Schema({
        vol.Required("entity_id"): cv.entity_ids,
        vol.Optional("action", default="water"): vol.In(list(_ACTIONS)),
        vol.Optional("task"): vol.In(list(RESERVOIR_TASKS)),
    }))
