# Changelog

## 0.8.0 • Mobile collection and dashboard themes

- The sidebar and dashboard cards now follow the Home Assistant theme by default. The former fixed green palette has been replaced. Existing YAML works without edits.
- Both dashboard cards support an optional turquoise glass appearance with `appearance: glass`.
- Plant names and care details sit below the photo. The day indicator stays in the corner. The grid responds to available width, including narrow dashboard columns.
- Search, filters and long names wrap on small screens. The tasks-only card collapses its empty list when there is nothing to do, and the collection card hides the empty "Today" section (the heading already says everything is done).
- The plant detail sheet and the photo badges stay opaque on transparent or glass themes, so the dashboard no longer shows through them.
- Keeps the 0.7.1–0.7.2 fixes: documentation link to the repository, escaped task keys, two-line limit for long names and status.
- The frontend module URL and integration version advance together to 0.8.0 (the panel URL was still tagged 0.7.0 before). No changes to API requests, credentials, device IDs or care automation logic.
