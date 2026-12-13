"""To-do list: today's watering and feeding tasks. Ticking one off logs it on the site."""
from __future__ import annotations

from datetime import date

from homeassistant.components.todo import TodoItem, TodoItemStatus, TodoListEntity, TodoListEntityFeature
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from . import PPCConfigEntry
from .api import PPCConnectionError
from .const import BASE_URL, DOMAIN, RESERVOIR_TASKS, TASK_FERTILIZE, TASK_LABELS, TASK_RESERVOIR, TASK_WATER, is_reservoir
from .coordinator import PPCCoordinator


async def async_setup_entry(hass: HomeAssistant, entry: PPCConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    async_add_entities([PlantTasks(entry.runtime_data)])


class PlantTasks(CoordinatorEntity[PPCCoordinator], TodoListEntity):
    _attr_has_entity_name = True
    _attr_translation_key = "care_tasks"
    _attr_supported_features = TodoListEntityFeature.UPDATE_TODO_ITEM

    def __init__(self, coordinator: PPCCoordinator) -> None:
        super().__init__(coordinator)
        self._attr_unique_id = f"{coordinator.config_entry.unique_id}_care_tasks"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, f"account_{coordinator.config_entry.unique_id}")},
                                            name="Perfect Plants Club", manufacturer="Perfect Plants Club",
                                            entry_type=DeviceEntryType.SERVICE, configuration_url=BASE_URL)

    def _labels(self) -> dict[str, str]:
        return TASK_LABELS.get((self.hass.config.language or "en").split("-")[0], TASK_LABELS["en"])

    @property
    def todo_items(self) -> list[TodoItem]:
        lab = self._labels()
        items: list[TodoItem] = []
        for p in (self.coordinator.data or {}).get("plants", []):
            pid, name = int(p["id"]), p.get("name", "")
            if is_reservoir(p):
                # One item per due reservoir task (refill, check, flush, clean) – ticked off one by one, like on the website.
                if p.get("ws_due"):
                    for t in p.get("ws_tasks") or []:
                        if t.get("days_left") is None or t["days_left"] > 0 or t.get("key") not in RESERVOIR_TASKS:
                            continue
                        items.append(TodoItem(uid=f"{TASK_RESERVOIR}:{t['key']}_{pid}", summary=f"{lab[TASK_RESERVOIR]} – {lab.get(t['key'], t['key'])}: {name}",
                                              status=TodoItemStatus.NEEDS_ACTION, due=_d(t.get("due")), description=p.get("location")))
                continue
            if p.get("due"):
                items.append(TodoItem(uid=f"{TASK_WATER}_{pid}", summary=f"{lab[TASK_WATER]}: {name}",
                                      status=TodoItemStatus.NEEDS_ACTION, due=_d(p.get("next_due")), description=p.get("location")))
            if p.get("fertilize_due") and p.get("state") not in ("rest", "winter", "paused"):
                items.append(TodoItem(uid=f"{TASK_FERTILIZE}_{pid}", summary=f"{lab[TASK_FERTILIZE]}: {name}",
                                      status=TodoItemStatus.NEEDS_ACTION, description=p.get("location")))
        return items

    async def async_update_todo_item(self, item: TodoItem) -> None:
        if item.status != TodoItemStatus.COMPLETED or not item.uid:
            return
        action, _, pid = item.uid.rpartition("_")
        action, _, task = action.partition(":")  # "ws_done:level_12" → one reservoir task; old "ws_done_12" → all due ones
        if action not in (TASK_WATER, TASK_FERTILIZE, TASK_RESERVOIR) or not pid.isdigit() or (task and task not in RESERVOIR_TASKS):
            return
        try:
            await self.coordinator.async_log(action, [int(pid)], task or None)
        except PPCConnectionError as err:
            raise HomeAssistantError(f"Perfect Plants Club: {err}") from err


def _d(v) -> date | None:
    try:
        return date.fromisoformat(str(v)) if v else None
    except ValueError:
        return None
