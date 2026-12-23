"""The "My plants" sidebar panel and the websocket commands it uses."""
from __future__ import annotations

from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError

from .const import DOMAIN, RESERVOIR_TASKS, TASK_FERTILIZE, TASK_RESERVOIR, TASK_WATER
from .sensor_links import SensorLinks, get_links

PANEL_URL = "perfect-plants"
STATIC_URL = f"/{DOMAIN}_static"
_REGISTERED = f"{DOMAIN}_panel_registered"
VERSION = "0.8.0"
MODULE_URL = f"{STATIC_URL}/ppc-panel.js?v={VERSION}"
_TITLES = {"hu": "Növényeim", "de": "Meine Pflanzen", "es": "Mis plantas", "fr": "Mes plantes", "it": "Le mie piante", "nl": "Mijn planten", "pl": "Moje rośliny"}


def _coordinators(hass: HomeAssistant) -> list:
    return [e.runtime_data for e in hass.config_entries.async_entries(DOMAIN)
            if e.state is ConfigEntryState.LOADED and getattr(e, "runtime_data", None)]


async def async_setup_panel(hass: HomeAssistant) -> None:
    """Register static files, websocket commands and the sidebar panel (once)."""
    if hass.data.get(_REGISTERED):
        return
    hass.data[_REGISTERED] = True
    links = SensorLinks(hass)
    await links.async_load()
    hass.data[f"{DOMAIN}_links"] = links
    await hass.http.async_register_static_paths([StaticPathConfig(STATIC_URL, str(Path(__file__).parent / "frontend"), False)])
    websocket_api.async_register_command(hass, ws_data)
    websocket_api.async_register_command(hass, ws_log)
    websocket_api.async_register_command(hass, ws_sensor_candidates)
    websocket_api.async_register_command(hass, ws_link_sensor)
    # Same module on every dashboard: provides the custom:perfect-plants-card / -tasks-card cards.
    frontend.add_extra_js_url(hass, MODULE_URL)
    lang = (hass.config.language or "en").split("-")[0]
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="ppc-plants-panel",
        frontend_url_path=PANEL_URL,
        module_url=MODULE_URL,
        sidebar_title=_TITLES.get(lang, "My plants"),
        sidebar_icon="mdi:sprout",
        require_admin=False,
        embed_iframe=False,
    )


@callback
def async_remove_panel(hass: HomeAssistant) -> None:
    if hass.data.pop(_REGISTERED, None):
        frontend.async_remove_panel(hass, PANEL_URL)
        frontend.remove_extra_js_url(hass, MODULE_URL)
        links = hass.data.pop(f"{DOMAIN}_links", None)
        if links:
            links.async_unload()


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/data"})
@callback
def ws_data(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    coords = _coordinators(hass)
    if not coords:
        connection.send_error(msg["id"], "not_loaded", "Perfect Plants Club is not set up")
        return
    c = coords[0]
    d = dict(c.data or {})
    d.pop("by_id", None)
    d["last_update_success"] = c.last_update_success
    links = get_links(hass)
    d["sensors"] = links.snapshot() if links else {}
    connection.send_result(msg["id"], d)


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/log",
    vol.Required("action"): vol.In([TASK_WATER, TASK_FERTILIZE, TASK_RESERVOIR]),
    vol.Required("plant_ids"): [vol.Coerce(int)],
    vol.Optional("task"): vol.Any(None, vol.In(list(RESERVOIR_TASKS))),
})
@websocket_api.async_response
async def ws_log(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    coords = _coordinators(hass)
    if not coords:
        connection.send_error(msg["id"], "not_loaded", "Perfect Plants Club is not set up")
        return
    c = coords[0]
    try:
        await c.async_log(msg["action"], msg["plant_ids"][:200], msg.get("task") if msg["action"] == TASK_RESERVOIR else None)
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "failed", str(err))
        return
    except Exception as err:  # noqa: BLE001 - shown to the user in the panel
        connection.send_error(msg["id"], "failed", str(err))
        return
    await c.async_refresh()
    d = dict(c.data or {})
    d.pop("by_id", None)
    links = get_links(hass)
    d["sensors"] = links.snapshot() if links else {}
    connection.send_result(msg["id"], d)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/sensor_candidates"})
@callback
def ws_sensor_candidates(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    links = get_links(hass)
    connection.send_result(msg["id"], links.candidates() if links else [])


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/link_sensor",
    vol.Required("plant_id"): vol.Coerce(int),
    vol.Optional("entity_id"): vol.Any(None, str),
})
@websocket_api.async_response
async def ws_link_sensor(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    links = get_links(hass)
    eid = msg.get("entity_id") or None
    if not links or (eid and not eid.startswith("sensor.")):
        connection.send_error(msg["id"], "invalid", "Invalid sensor")
        return
    await links.async_set(msg["plant_id"], eid)
    for c in _coordinators(hass):
        c.async_update_listeners()
    connection.send_result(msg["id"], links.snapshot())
