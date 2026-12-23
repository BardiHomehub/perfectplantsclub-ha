# 🌿 Perfect Plants Club for Home Assistant

**Install, enter a code, done – your whole plant collection appears in Home Assistant with photos. No YAML, no tokens, no sensors required.**

This integration brings your collection from [perfectplantsclub.com](https://perfectplantsclub.com) – a free community and species catalog for plant collectors – into Home Assistant, and keeps both in sync.

![My plants panel in Home Assistant](docs/images/panel.jpg)

## Features
- **🌱 "My plants" panel** in the sidebar – appears by itself, nothing to configure. Big photo cards, a ring showing days until watering, today's tasks with one-tap *Done*, search and filters, a detail view per plant. Works great on phones and wall tablets.
- **One device per plant** with its photo, next watering date, days left and a *Needs water* sensor.
- **Watered / Fed buttons** – logged straight into your care journal on the website.
- **Self-watering, semi-hydro & hydro plants** get their own reservoir tasks (refill, flush, clean, nutrient check) instead of a watering schedule – each one is ticked off separately in the panel and the to-do list, just like on the website.
- **Plant care to-do list** – tick a task off and it's logged on the website too.
- **Optional soil sensors** – link any moisture sensor (Zigbee, Xiaomi Mi Flora, ESPHome …) to a plant in the panel. You get a live moisture bar, *Needs water* reacts to dry soil, and **a sudden rise in moisture logs the watering automatically**. Temperature, light and EC from the same device are picked up too.
- **Dashboard cards for wall tablets** – today's tasks or the whole collection right on any dashboard, even in kiosk mode without the sidebar.
- **Reminders on your phone** – one daily notification with the plants to water and reservoir tasks, with *Watered all* / *Reservoir done* buttons right in the notification.
- **Automatic watering blueprint** – use a pump, valve or watering script you already have.
- **Works without any sensors** – the care schedule comes from the Perfect Plants Club species catalog, which keeps growing.
- English, Hungarian, German, Spanish, French, Italian, Dutch, Polish.

## Installation
**Home Assistant 2026.11 or newer (Marketplace)**
1. Settings → **Marketplace** → **Add from link** → `https://github.com/BardiHomehub/perfectplantsclub-ha`, type **Integration**
2. Download **Perfect Plants Club**, then restart Home Assistant
3. Settings → Devices & services → **Add integration** → *Perfect Plants Club*

**Older versions with HACS:** HACS → ⋮ → **Custom repositories** → add the same link with category **Integration**, then steps 2–3.

### Connecting – no tokens, no YAML
Home Assistant shows a 6-digit code and a link. Open the link, sign in (or create a free account), approve the code, then press **Submit** in Home Assistant. Your plants appear within seconds. New plants you add on the website show up automatically.

Disconnect at any time on the website: *Settings → Smart home / API tokens*.

## Screenshots
| Dashboard card on a phone (your theme) | Dashboard card with `appearance: glass` | Plant details |
|---|---|---|
| ![Dashboard card following the theme](docs/images/mobile-theme.jpg) | ![Dashboard card in turquoise glass](docs/images/mobile-glass.jpg) | ![Plant details](docs/images/plant-detail.jpg) |

The interface is available in 8 languages and follows your Home Assistant language; these screenshots were taken with Hungarian selected.

## Dashboard cards (wall tablets, kiosk mode)
Both cards load automatically – no extra resource to add. Edit a dashboard → **Add card** → search for *Perfect Plants Club*, or use YAML:

```yaml
type: custom:perfect-plants-tasks-card   # today's tasks with one-tap Done buttons
```
```yaml
type: custom:perfect-plants-card         # the whole "My plants" view: tasks, collection, plant details
title: My plants                         # optional
show_header: true                        # optional, greeting line
show_tasks: true                         # optional
show_collection: true                    # optional
```
`max_items: 5` limits how many tasks are shown. The collection card scrolls inside itself, 600 px tall by default – change it with `max_height: 800` (or `max_height: none` for full length).

### Appearance and mobile layouts

The sidebar and cards use the active Home Assistant theme by default. To opt into turquoise glass, set `appearance: glass` on either dashboard card. Remove this option or use `appearance: auto` to follow the current theme again. No additional frontend plugin or background file is required.

For a compact task summary followed by a photo gallery, use this stack. The gallery adjusts to the available card width. Tap a photo to open plant details.

```yaml
type: vertical-stack
cards:
  - type: custom:perfect-plants-tasks-card
    appearance: glass
    max_items: 3
  - type: custom:perfect-plants-card
    appearance: glass
    show_header: false
    show_tasks: false
    max_height: 600
```

With a large collection, keep the height limit to avoid a very long dashboard. The task limit affects the visible list only. The heading counts all pending tasks.

## Soil sensors
Open **My plants** → tap a plant → **Link a sensor** → pick your soil moisture sensor. That's it.
- Moisture below 20 % turns *Needs water* on even if the calendar says it's not time yet.
- A jump of 12+ points logs a watering on the website (at most once every 6 hours, once a day).

## Automatic watering (blueprint)
[![Import blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FBardiHomehub%2Fperfectplantsclub-ha%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fperfectplantsclub%2Fwater_plants.yaml)

Pick the plants on one pump (their *Needs water* sensors), your existing **switch, valve or script**, the watering time and a time window. When a plant needs water, the pump runs and the watering is logged for every plant on it.

Built-in safety: one run per group in the chosen hours, only inside the time window, never while the pump is already running, and a pump left on for 10 minutes is switched off.

## Service: `perfectplantsclub.log_care`
Log care from your own automations – pass any entity of the plants:
```yaml
action: perfectplantsclub.log_care
data:
  entity_id:
    - binary_sensor.monstera_deliciosa_needs_water
  action: water   # water | fertilize | reservoir
```
For reservoir plants, add `task` to log just one reservoir task instead of all due ones:
```yaml
action: perfectplantsclub.log_care
data:
  entity_id:
    - binary_sensor.alocasia_maharani_reservoir_task_due
  action: reservoir
  task: level   # level (refill) | nutrient_check | flush | clean
```

## Reminders on your phone (blueprint)
[![Import blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FBardiHomehub%2Fperfectplantsclub-ha%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fperfectplantsclub%2Fcare_reminder.yaml)

Pick your phone (Home Assistant Companion app) and a time. Once a day you get one notification – only when something is due:

> 🌿 Your plants need you
> 💧 Needs water (3): Monstera 'Thai Constellation', Hoya kerrii, Anthurium warocqueanum
> 🫙 Reservoir (1): Alocasia 'Maharani' – Refill

Tap **Watered all** or **Reservoir done** and it's logged on the website. Tapping the notification opens the *My plants* panel. It covers all your plants automatically, new ones included, and every text can be written in your own language.

## Privacy
The integration only talks to perfectplantsclub.com, with a personal token created when you approve the code. Data refreshes every 15 minutes. Sensor links are stored in your Home Assistant only.
