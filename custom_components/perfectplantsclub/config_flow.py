"""Config flow: link the account with a 6-digit code (no token copying, no YAML)."""
from __future__ import annotations

from collections.abc import Mapping
from typing import Any

import voluptuous as vol

from homeassistant.config_entries import SOURCE_REAUTH, ConfigFlow, ConfigFlowResult
from homeassistant.const import __version__ as HA_VERSION
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .api import PPCApi, PPCConnectionError
from .const import CONF_TOKEN, CONF_USER_ID, DOMAIN


class PPCConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle the link flow."""

    VERSION = 1

    def __init__(self) -> None:
        self._link: dict[str, Any] | None = None

    def _api(self) -> PPCApi:
        return PPCApi(async_get_clientsession(self.hass))

    async def _new_link(self) -> None:
        self._link = await self._api().link_start(f"Home Assistant {HA_VERSION}")

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        try:
            if self._link is None:
                await self._new_link()
            elif user_input is not None:
                res = await self._api().link_poll(self._link["device_code"])
                status = res.get("status")
                if status == "approved" and res.get("token"):
                    return await self._finish(res)
                if status == "pending":
                    errors["base"] = "not_approved"
                elif status == "too_many_tokens":
                    return self.async_abort(reason="too_many_tokens")
                else:  # expired / invalid → new code
                    await self._new_link()
                    errors["base"] = "expired"
        except PPCConnectionError:
            errors["base"] = "cannot_connect"
            if self._link is None:
                return self.async_show_form(step_id="user", data_schema=vol.Schema({}), errors=errors,
                                            description_placeholders={"code": "------", "url": "https://perfectplantsclub.com/ha.php"})
        code = self._link["user_code"]
        return self.async_show_form(
            step_id="user",
            data_schema=vol.Schema({}),
            errors=errors,
            description_placeholders={"code": f"{code[:3]} {code[3:]}", "url": self._link["verification_url_complete"]},
        )

    async def _finish(self, res: dict[str, Any]) -> ConfigFlowResult:
        user = res.get("user") or {}
        data = {CONF_TOKEN: res["token"], CONF_USER_ID: int(user.get("id", 0))}
        await self.async_set_unique_id(str(data[CONF_USER_ID]))
        if self.source == SOURCE_REAUTH:
            self._abort_if_unique_id_mismatch(reason="wrong_account")
            return self.async_update_reload_and_abort(self._get_reauth_entry(), data_updates=data)
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title=f"Perfect Plants Club – {user.get('name') or user.get('username') or 'account'}", data=data)

    async def async_step_reauth(self, entry_data: Mapping[str, Any]) -> ConfigFlowResult:
        self._link = None
        return await self.async_step_user()
