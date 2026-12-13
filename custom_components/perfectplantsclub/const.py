"""Constants for the Perfect Plants Club integration."""
from datetime import timedelta

DOMAIN = "perfectplantsclub"
BASE_URL = "https://perfectplantsclub.com"
CONF_TOKEN = "token"
CONF_USER_ID = "user_id"
UPDATE_INTERVAL = timedelta(minutes=15)

TASK_WATER = "water"
TASK_FERTILIZE = "fertilize"
TASK_RESERVOIR = "ws_done"
# Single reservoir tasks, same as the website's buttons.
RESERVOIR_TASKS = ("level", "nutrient_check", "flush", "clean")

# Entity keys of soil plants (watered) and of reservoir plants (self-watering / semi-hydro / hydro).
SOIL_KEYS = ("next_watering", "days_left", "needs_water", "watered", "fertilized")
RESERVOIR_KEYS = ("next_reservoir_task", "reservoir_due", "reservoir_done")

# Short task labels for the to-do list, by Home Assistant language.
TASK_LABELS = {
    "hu": {TASK_WATER: "Öntözés", TASK_FERTILIZE: "Tápozás", TASK_RESERVOIR: "Tartály",
           "level": "feltöltés", "nutrient_check": "tápoldat-ellenőrzés", "flush": "átöblítés", "clean": "tisztítás"},
    "de": {TASK_WATER: "Gießen", TASK_FERTILIZE: "Düngen", TASK_RESERVOIR: "Reservoir",
           "level": "auffüllen", "nutrient_check": "Nährlösung prüfen", "flush": "durchspülen", "clean": "reinigen"},
    "en": {TASK_WATER: "Water", TASK_FERTILIZE: "Feed", TASK_RESERVOIR: "Reservoir",
           "level": "refill", "nutrient_check": "check nutrients", "flush": "flush", "clean": "clean"},
    "es": {TASK_WATER: "Regar", TASK_FERTILIZE: "Abonar", TASK_RESERVOIR: "Depósito",
           "level": "rellenar", "nutrient_check": "revisar nutrientes", "flush": "lavar", "clean": "limpiar"},
    "fr": {TASK_WATER: "Arroser", TASK_FERTILIZE: "Fertiliser", TASK_RESERVOIR: "Réservoir",
           "level": "remplir", "nutrient_check": "contrôler la solution", "flush": "rincer", "clean": "nettoyer"},
    "it": {TASK_WATER: "Annaffiare", TASK_FERTILIZE: "Concimare", TASK_RESERVOIR: "Serbatoio",
           "level": "rabboccare", "nutrient_check": "controllare i nutrienti", "flush": "risciacquare", "clean": "pulire"},
    "nl": {TASK_WATER: "Gieten", TASK_FERTILIZE: "Voeden", TASK_RESERVOIR: "Reservoir",
           "level": "bijvullen", "nutrient_check": "voeding controleren", "flush": "doorspoelen", "clean": "schoonmaken"},
    "pl": {TASK_WATER: "Podlać", TASK_FERTILIZE: "Nawozić", TASK_RESERVOIR: "Zbiornik",
           "level": "uzupełnić", "nutrient_check": "sprawdzić pożywkę", "flush": "przepłukać", "clean": "wyczyścić"},
}


def is_reservoir(plant: dict | None) -> bool:
    """Self-watering, semi-hydro and hydro plants have reservoir tasks instead of watering."""
    return bool(plant) and plant.get("mode", "soil") != "soil"
