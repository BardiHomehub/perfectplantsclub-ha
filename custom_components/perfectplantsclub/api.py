"""Small async client for the Perfect Plants Club API."""
from __future__ import annotations

import asyncio
from typing import Any

import aiohttp

from .const import BASE_URL


class PPCError(Exception):
    """Base error."""


class PPCConnectionError(PPCError):
    """The site could not be reached or answered with an error."""


class PPCAuthError(PPCError):
    """The token is invalid or was revoked."""


class PPCApi:
    """Talks to perfectplantsclub.com (api-ha-link.php and api-ha.php)."""

    def __init__(self, session: aiohttp.ClientSession, token: str | None = None, base_url: str = BASE_URL) -> None:
        self._session = session
        self._token = token
        self._base = base_url.rstrip("/")

    async def _request(self, method: str, path: str, *, json: dict | None = None, params: dict | None = None, auth: bool = True) -> dict[str, Any]:
        headers = {"Accept": "application/json", "User-Agent": "HomeAssistant-PerfectPlantsClub/0.7"}
        if auth and self._token:
            headers["Authorization"] = f"Bearer {self._token}"
        try:
            async with asyncio.timeout(20):
                resp = await self._session.request(method, f"{self._base}/{path}", json=json, params=params, headers=headers)
                if resp.status == 401:
                    raise PPCAuthError("invalid_token")
                try:
                    data = await resp.json(content_type=None)
                except (aiohttp.ContentTypeError, ValueError) as err:
                    raise PPCConnectionError(f"Unexpected answer (HTTP {resp.status})") from err
        except (aiohttp.ClientError, TimeoutError) as err:
            raise PPCConnectionError(str(err) or "connection error") from err
        if not isinstance(data, dict):
            raise PPCConnectionError("Unexpected answer")
        if resp.status >= 500 or resp.status == 429:
            raise PPCConnectionError(data.get("error") or f"HTTP {resp.status}")
        data["_http_status"] = resp.status
        return data

    # --- linking (device code flow) ---
    async def link_start(self, client: str) -> dict[str, Any]:
        data = await self._request("POST", "api-ha-link.php", json={"action": "start", "client": client}, auth=False)
        if not data.get("ok") or not data.get("device_code"):
            raise PPCConnectionError(data.get("error") or "link_start_failed")
        return data

    async def link_poll(self, device_code: str) -> dict[str, Any]:
        return await self._request("POST", "api-ha-link.php", json={"action": "poll", "device_code": device_code}, auth=False)

    # --- data and actions ---
    async def get_data(self) -> dict[str, Any]:
        data = await self._request("GET", "api-ha.php", params={"v": "2"})
        if "plants" not in data:
            raise PPCConnectionError(data.get("error") or "no_data")
        return data

    async def log(self, action: str, plant_ids: list[int], task: str | None = None) -> dict[str, Any]:
        body: dict[str, Any] = {"action": action, "plant_ids": plant_ids}
        if task:
            body["task"] = task  # one reservoir task (level / nutrient_check / flush / clean) instead of all due ones
        data = await self._request("POST", "api-ha.php", json=body)
        if not data.get("ok"):
            raise PPCConnectionError(data.get("error") or "action_failed")
        return data
