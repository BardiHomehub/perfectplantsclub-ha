/* Perfect Plants Club – "My plants" panel for Home Assistant (no build step, plain web component). */
const I18N = {
  hu: {
    greet: ["Jó reggelt", "Szép napot", "Jó estét"], due: (n) => (n ? `Ma ${n} teendő vár.` : "Mára minden kész."),
    today: "Mai teendők", collection: (n) => `Gyűjteményem · ${n} növény`, search: "Keresés a növények között",
    all: "Mind", todo: "Teendő", reservoir: "Tartályos", rest: "Pihen", done: "Kész", water: "Öntözés", feed: "Tápozás",
    tank: "Tartály", watered: "Megöntöztem", fed: "Tápoztam", tankDone: "Tartályteendők kész", open: "Adatlap a weboldalon",
    add: "+ Növény a weboldalon", left: (d) => `${d} nap múlva öntözés`, today1: "Ma kér vizet", late: (d) => `${d} napja esedékes`,
    tankLeft: (t, d) => (d > 0 ? `${t} ${d} nap múlva` : d === 0 ? `${t} ma` : `${t} – ${-d} napja esedékes`),
    resting: "Pihen / telel – nincs öntözés", newp: "Még nincs öntözés rögzítve", nothing: "Nincs mára teendő. Élvezd a zöldet!",
    lastW: "Utolsó öntözés", lastF: "Utolsó tápozás", every: (d) => `${d} naponta`, loc: "Hely", err: "Nem sikerült: ",
    empty: "Nincs találat.", synced: "A weboldalon is naplózva", sensors: "Szenzorok", soil: "Talajnedvesség", link: "Szenzor hozzárendelése", unlink: "Leválasztás", save: "Mentés", choose: "Válassz szenzort…", noSensors: "Nem találtam talajnedvesség-szenzort a Home Assistantban.", sensorHint: "Ha a nedvesség hirtelen megugrik, az öntözés magától bekerül a naplóba.", rel: { temperature: "Hőmérséklet", illuminance: "Fény", conductivity: "Tápanyag (EC)", battery: "Elem" }, tasks: { level: "feltöltés", nutrient_check: "tápoldat-ellenőrzés", flush: "átöblítés", clean: "tisztítás" },
  },
  de: {
    greet: ["Guten Morgen", "Guten Tag", "Guten Abend"], due: (n) => (n ? `Heute ${n} Aufgaben.` : "Heute ist alles erledigt."),
    today: "Heute zu tun", collection: (n) => `Meine Sammlung · ${n} Pflanzen`, search: "Pflanzen durchsuchen",
    all: "Alle", todo: "Fällig", reservoir: "Reservoir", rest: "Ruhe", done: "Erledigt", water: "Gießen", feed: "Düngen",
    tank: "Reservoir", watered: "Gegossen", fed: "Gedüngt", tankDone: "Reservoir erledigt", open: "Auf der Website öffnen",
    add: "+ Pflanze auf der Website", left: (d) => `Gießen in ${d} Tagen`, today1: "Heute gießen", late: (d) => `seit ${d} Tagen fällig`,
    tankLeft: (t, d) => (d > 0 ? `${t} in ${d} Tagen` : d === 0 ? `${t} heute` : `${t} – seit ${-d} Tagen fällig`),
    resting: "Ruhephase – kein Gießen", newp: "Noch kein Gießen eingetragen", nothing: "Heute nichts zu tun. Genieß das Grün!",
    lastW: "Zuletzt gegossen", lastF: "Zuletzt gedüngt", every: (d) => `alle ${d} Tage`, loc: "Ort", err: "Fehlgeschlagen: ",
    empty: "Keine Treffer.", synced: "Auch auf der Website eingetragen", sensors: "Sensoren", soil: "Bodenfeuchte", link: "Sensor zuordnen", unlink: "Trennen", save: "Speichern", choose: "Sensor wählen…", noSensors: "Kein Bodenfeuchte-Sensor in Home Assistant gefunden.", sensorHint: "Steigt die Feuchte plötzlich an, wird das Gießen automatisch eingetragen.", rel: { temperature: "Temperatur", illuminance: "Licht", conductivity: "Nährstoffe (EC)", battery: "Batterie" }, tasks: { level: "auffüllen", nutrient_check: "Nährlösung prüfen", flush: "durchspülen", clean: "reinigen" },
  },
  en: {
    greet: ["Good morning", "Good afternoon", "Good evening"], due: (n) => (n ? `${n} tasks for today.` : "All done for today."),
    today: "Today", collection: (n) => `My collection · ${n} plants`, search: "Search plants",
    all: "All", todo: "To do", reservoir: "Reservoir", rest: "Resting", done: "Done", water: "Water", feed: "Feed",
    tank: "Reservoir", watered: "Watered", fed: "Fed", tankDone: "Reservoir tasks done", open: "Open on the website",
    add: "+ Plant on the website", left: (d) => `water in ${d} days`, today1: "Water today", late: (d) => `${d} days overdue`,
    tankLeft: (t, d) => (d > 0 ? `${t} in ${d} days` : d === 0 ? `${t} today` : `${t} – ${-d} days overdue`),
    resting: "Resting – no watering", newp: "No watering logged yet", nothing: "Nothing to do today. Enjoy the green!",
    lastW: "Last watered", lastF: "Last fed", every: (d) => `every ${d} days`, loc: "Place", err: "Failed: ",
    empty: "No matches.", synced: "Logged on the website too", sensors: "Sensors", soil: "Soil moisture", link: "Link a sensor", unlink: "Unlink", save: "Save", choose: "Choose a sensor…", noSensors: "No soil moisture sensor found in Home Assistant.", sensorHint: "When moisture jumps up, the watering is logged automatically.", rel: { temperature: "Temperature", illuminance: "Light", conductivity: "Nutrients (EC)", battery: "Battery" }, tasks: { level: "refill", nutrient_check: "check nutrients", flush: "flush", clean: "clean" },
  },
  es: {
    greet: ["Buenos días", "Buenas tardes", "Buenas noches"], due: (n) => (n ? `Hoy hay ${n} tareas.` : "Todo hecho por hoy."),
    today: "Hoy", collection: (n) => `Mi colección · ${n} plantas`, search: "Buscar plantas",
    all: "Todas", todo: "Pendientes", reservoir: "Depósito", rest: "En reposo", done: "Hecho", water: "Regar", feed: "Abonar",
    tank: "Depósito", watered: "Regada", fed: "Abonada", tankDone: "Tareas del depósito hechas", open: "Abrir en la web",
    add: "+ Planta en la web", left: (d) => `regar en ${d} días`, today1: "Regar hoy", late: (d) => `${d} días de retraso`,
    tankLeft: (t, d) => (d > 0 ? `${t} en ${d} días` : d === 0 ? `${t} hoy` : `${t} – ${-d} días de retraso`),
    resting: "En reposo – sin riego", newp: "Aún sin riego registrado", nothing: "Nada que hacer hoy. ¡Disfruta del verde!",
    lastW: "Último riego", lastF: "Último abonado", every: (d) => `cada ${d} días`, loc: "Lugar", err: "Error: ",
    empty: "Sin resultados.", synced: "Registrado también en la web", sensors: "Sensores", soil: "Humedad del suelo", link: "Asignar sensor", unlink: "Desvincular", save: "Guardar", choose: "Elige un sensor…", noSensors: "No se encontró ningún sensor de humedad del suelo.", sensorHint: "Si la humedad sube de golpe, el riego se registra solo.", rel: { temperature: "Temperatura", illuminance: "Luz", conductivity: "Nutrientes (EC)", battery: "Batería" },
    tasks: { level: "rellenar", nutrient_check: "revisar nutrientes", flush: "lavar", clean: "limpiar" },
  },
  fr: {
    greet: ["Bonjour", "Bon après-midi", "Bonsoir"], due: (n) => (n ? `${n} tâches aujourd’hui.` : "Tout est fait pour aujourd’hui."),
    today: "Aujourd’hui", collection: (n) => `Ma collection · ${n} plantes`, search: "Rechercher une plante",
    all: "Toutes", todo: "À faire", reservoir: "Réservoir", rest: "Au repos", done: "Fait", water: "Arroser", feed: "Fertiliser",
    tank: "Réservoir", watered: "Arrosée", fed: "Fertilisée", tankDone: "Tâches du réservoir faites", open: "Ouvrir sur le site",
    add: "+ Plante sur le site", left: (d) => `arrosage dans ${d} jours`, today1: "Arroser aujourd’hui", late: (d) => `${d} jours de retard`,
    tankLeft: (t, d) => (d > 0 ? `${t} dans ${d} jours` : d === 0 ? `${t} aujourd’hui` : `${t} – ${-d} jours de retard`),
    resting: "Au repos – pas d’arrosage", newp: "Aucun arrosage enregistré", nothing: "Rien à faire aujourd’hui. Profite de la verdure !",
    lastW: "Dernier arrosage", lastF: "Dernière fertilisation", every: (d) => `tous les ${d} jours`, loc: "Lieu", err: "Échec : ",
    empty: "Aucun résultat.", synced: "Enregistré aussi sur le site", sensors: "Capteurs", soil: "Humidité du sol", link: "Associer un capteur", unlink: "Dissocier", save: "Enregistrer", choose: "Choisir un capteur…", noSensors: "Aucun capteur d’humidité du sol trouvé.", sensorHint: "Si l’humidité grimpe d’un coup, l’arrosage est enregistré automatiquement.", rel: { temperature: "Température", illuminance: "Lumière", conductivity: "Nutriments (EC)", battery: "Batterie" },
    tasks: { level: "remplir", nutrient_check: "contrôler la solution", flush: "rincer", clean: "nettoyer" },
  },
  it: {
    greet: ["Buongiorno", "Buon pomeriggio", "Buonasera"], due: (n) => (n ? `Oggi ${n} attività.` : "Tutto fatto per oggi."),
    today: "Oggi", collection: (n) => `La mia collezione · ${n} piante`, search: "Cerca piante",
    all: "Tutte", todo: "Da fare", reservoir: "Serbatoio", rest: "A riposo", done: "Fatto", water: "Annaffiare", feed: "Concimare",
    tank: "Serbatoio", watered: "Annaffiata", fed: "Concimata", tankDone: "Attività serbatoio fatte", open: "Apri sul sito",
    add: "+ Pianta sul sito", left: (d) => `annaffiare tra ${d} giorni`, today1: "Annaffiare oggi", late: (d) => `${d} giorni di ritardo`,
    tankLeft: (t, d) => (d > 0 ? `${t} tra ${d} giorni` : d === 0 ? `${t} oggi` : `${t} – ${-d} giorni di ritardo`),
    resting: "A riposo – niente acqua", newp: "Nessuna annaffiatura registrata", nothing: "Niente da fare oggi. Goditi il verde!",
    lastW: "Ultima annaffiatura", lastF: "Ultima concimazione", every: (d) => `ogni ${d} giorni`, loc: "Posto", err: "Errore: ",
    empty: "Nessun risultato.", synced: "Registrato anche sul sito", sensors: "Sensori", soil: "Umidità del terreno", link: "Collega un sensore", unlink: "Scollega", save: "Salva", choose: "Scegli un sensore…", noSensors: "Nessun sensore di umidità del terreno trovato.", sensorHint: "Se l’umidità sale di colpo, l’annaffiatura viene registrata da sola.", rel: { temperature: "Temperatura", illuminance: "Luce", conductivity: "Nutrienti (EC)", battery: "Batteria" },
    tasks: { level: "rabboccare", nutrient_check: "controllare i nutrienti", flush: "risciacquare", clean: "pulire" },
  },
  nl: {
    greet: ["Goedemorgen", "Goedemiddag", "Goedenavond"], due: (n) => (n ? `Vandaag ${n} taken.` : "Alles gedaan voor vandaag."),
    today: "Vandaag", collection: (n) => `Mijn collectie · ${n} planten`, search: "Planten zoeken",
    all: "Alle", todo: "Te doen", reservoir: "Reservoir", rest: "In rust", done: "Klaar", water: "Gieten", feed: "Voeden",
    tank: "Reservoir", watered: "Gegoten", fed: "Gevoed", tankDone: "Reservoirtaken gedaan", open: "Openen op de website",
    add: "+ Plant op de website", left: (d) => `gieten over ${d} dagen`, today1: "Vandaag gieten", late: (d) => `${d} dagen te laat`,
    tankLeft: (t, d) => (d > 0 ? `${t} over ${d} dagen` : d === 0 ? `${t} vandaag` : `${t} – ${-d} dagen te laat`),
    resting: "In rust – niet gieten", newp: "Nog geen gietbeurt geregistreerd", nothing: "Vandaag niets te doen. Geniet van het groen!",
    lastW: "Laatst gegoten", lastF: "Laatst gevoed", every: (d) => `elke ${d} dagen`, loc: "Plek", err: "Mislukt: ",
    empty: "Geen resultaten.", synced: "Ook op de website geregistreerd", sensors: "Sensoren", soil: "Bodemvocht", link: "Sensor koppelen", unlink: "Ontkoppelen", save: "Opslaan", choose: "Kies een sensor…", noSensors: "Geen bodemvochtsensor gevonden.", sensorHint: "Stijgt het vocht plots, dan wordt het gieten automatisch geregistreerd.", rel: { temperature: "Temperatuur", illuminance: "Licht", conductivity: "Voeding (EC)", battery: "Batterij" },
    tasks: { level: "bijvullen", nutrient_check: "voeding controleren", flush: "doorspoelen", clean: "schoonmaken" },
  },
  pl: {
    greet: ["Dzień dobry", "Dzień dobry", "Dobry wieczór"], due: (n) => (n ? `Dziś zadań: ${n}.` : "Na dziś wszystko zrobione."),
    today: "Dziś", collection: (n) => `Moja kolekcja · ${n} roślin`, search: "Szukaj roślin",
    all: "Wszystkie", todo: "Do zrobienia", reservoir: "Zbiornik", rest: "Spoczynek", done: "Gotowe", water: "Podlać", feed: "Nawozić",
    tank: "Zbiornik", watered: "Podlana", fed: "Nawieziona", tankDone: "Zadania zbiornika zrobione", open: "Otwórz na stronie",
    add: "+ Roślina na stronie", left: (d) => `podlewanie za ${d} dni`, today1: "Podlać dziś", late: (d) => `${d} dni opóźnienia`,
    tankLeft: (t, d) => (d > 0 ? `${t} za ${d} dni` : d === 0 ? `${t} dziś` : `${t} – ${-d} dni opóźnienia`),
    resting: "Spoczynek – bez podlewania", newp: "Brak zapisanego podlewania", nothing: "Dziś nic do zrobienia. Ciesz się zielenią!",
    lastW: "Ostatnie podlewanie", lastF: "Ostatnie nawożenie", every: (d) => `co ${d} dni`, loc: "Miejsce", err: "Błąd: ",
    empty: "Brak wyników.", synced: "Zapisane też na stronie", sensors: "Czujniki", soil: "Wilgotność gleby", link: "Przypisz czujnik", unlink: "Odłącz", save: "Zapisz", choose: "Wybierz czujnik…", noSensors: "Nie znaleziono czujnika wilgotności gleby.", sensorHint: "Gdy wilgotność nagle wzrośnie, podlewanie zapisze się samo.", rel: { temperature: "Temperatura", illuminance: "Światło", conductivity: "Składniki (EC)", battery: "Bateria" },
    tasks: { level: "uzupełnić", nutrient_check: "sprawdzić pożywkę", flush: "przepłukać", clean: "wyczyścić" },
  },
};
const SITE = "https://perfectplantsclub.com";
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

class PPCPlantsPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._card = null; // null = sidebar panel; object = dashboard card config
    this._data = null; this._filter = "all"; this._q = ""; this._sel = null; this._busy = {}; this._err = ""; this._ok = {};
  }
  set hass(h) {
    const first = !this._hass; this._hass = h;
    if (first) { this._load(); return; }
    const sig = this._sensorSig();
    if (sig !== this._sig) { this._sig = sig; if (!this.shadowRoot.activeElement) this._render(); }
    else this._renderHeaderOnly();
  }
  _sensorSig() { const m = this._data?.sensors || {}; return Object.values(m).flatMap((o) => Object.values(o)).map((e) => this._hass.states[e]?.state).join("|"); }
  _val(eid) { const s = eid && this._hass.states[eid]; if (!s || ["unknown", "unavailable"].includes(s.state)) return null; return { v: s.state, u: s.attributes.unit_of_measurement || "" }; }
  _moist(p) { const m = this._data?.sensors?.[String(p.id)]; const v = m && this._val(m.moisture); const n = v ? parseFloat(v.v) : NaN; return isNaN(n) ? null : n; }
  async _loadCands() { try { this._cands = await this._hass.callWS({ type: "perfectplantsclub/sensor_candidates" }); } catch (e) { this._cands = []; } this._render(); }
  async _linkSensor(pid, eid) {
    try { const s = await this._hass.callWS({ type: "perfectplantsclub/link_sensor", plant_id: pid, entity_id: eid || null }); this._data = { ...this._data, sensors: s }; this._picking = false; }
    catch (e) { this._err = this.t.err + (e.message || e); }
    this._sig = this._sensorSig(); this._render();
  }
  set narrow(n) { this._narrow = n; this._render(); }
  set panel(p) { this._panel = p; }
  connectedCallback() { this._timer = setInterval(() => this._load(), 120000); }
  disconnectedCallback() { clearInterval(this._timer); }
  get t() { const l = (this._hass?.language || "en").split("-")[0]; return I18N[l] || I18N.en; }

  async _load() {
    if (!this._hass) return;
    try { this._data = await this._hass.callWS({ type: "perfectplantsclub/data" }); this._err = ""; this._sig = this._sensorSig(); }
    catch (e) { this._err = e.message || String(e); }
    this._render();
  }
  async _log(action, ids, key, task) {
    if (this._busy[key]) return;
    this._busy[key] = true; this._render();
    try {
      const msg = { type: "perfectplantsclub/log", action, plant_ids: ids };
      if (task) msg.task = task; // one reservoir task (refill / check / flush / clean), like the website's buttons
      this._data = await this._hass.callWS(msg);
      this._ok[key] = true; this._err = "";
    } catch (e) { this._err = this.t.err + (e.message || e); }
    this._busy[key] = false; this._render();
  }

  // ---- derived values ----
  _isTank(p) { return p.mode && p.mode !== "soil"; }
  _resting(p) { return ["rest", "winter", "paused"].includes(p.state); }
  _taskName(k) { const n = this.t.tasks[k] || k || ""; return n.charAt(0).toUpperCase() + n.slice(1); }
  _inDays(d) { return d === null || d === undefined ? "–" : this.t.tankLeft("", d).replace(/^[\s–-]+/, "").trim(); }
  _ring(p) {
    const C = 2 * Math.PI * 19;
    let left, cycle;
    if (this._isTank(p)) {
      left = p.ws_days_left; const nt = (p.ws_tasks || []).find((x) => x.key === p.ws_next_task); cycle = nt ? nt.interval_days : 7;
    } else { left = p.days_left; cycle = p.interval_days || 7; }
    if (this._resting(p) || left === null || left === undefined) return { dash: `0 ${C}`, color: "var(--ppc-sub)", label: "–" };
    const late = left < 0;
    const pct = late ? 1 : Math.max(0.05, Math.min(1, left / Math.max(1, cycle)));
    const color = late ? "var(--ppc-danger)" : left === 0 ? "var(--ppc-warn)" : this._isTank(p) ? "var(--ppc-accent)" : "var(--ppc-info)";
    return { dash: `${(C * pct).toFixed(1)} ${C.toFixed(1)}`, color, label: late ? "!" : String(left) };
  }
  _stateText(p, compact = false) {
    const t = this.t;
    if (this._resting(p)) return t.resting;
    if (this._isTank(p)) {
      if (p.ws_days_left === null || p.ws_days_left === undefined) return t.tank;
      const label = compact ? this._taskName(p.ws_next_task) : `${t.tank}: ${t.tasks[p.ws_next_task] || p.ws_next_task || ""}`;
      return t.tankLeft(label || t.tank, p.ws_days_left);
    }
    if (p.state === "new") return t.newp;
    if (p.days_left === null || p.days_left === undefined) return "";
    return p.days_left < 0 ? t.late(-p.days_left) : p.days_left === 0 ? t.today1 : t.left(p.days_left);
  }
  _tasks() {
    const out = [];
    for (const p of this._data?.plants || []) {
      if (this._isTank(p)) {
        if (p.ws_due && !this._resting(p)) {
          for (const x of p.ws_tasks || []) {
            if (x.days_left === null || x.days_left === undefined || x.days_left > 0) continue;
            out.push({ p, action: "ws_done", task: x.key, what: `${this.t.tank}: ${this.t.tasks[x.key] || x.key}${x.days_left < 0 ? " · " + this.t.late(-x.days_left) : ""}`, key: `ws_${x.key}_${p.id}`, late: x.days_left < 0 });
          }
        }
      } else {
        if (p.due) out.push({ p, action: "water", what: `${this.t.water}${p.days_overdue ? " · " + this.t.late(p.days_overdue) : ""}`, key: `water_${p.id}`, late: p.days_overdue > 0 });
        if (p.fertilize_due && !this._resting(p)) out.push({ p, action: "fertilize", what: this.t.feed, key: `fertilize_${p.id}`, late: false });
      }
    }
    return out.sort((a, b) => b.late - a.late);
  }
  _visible() {
    const q = this._q.trim().toLowerCase();
    return (this._data?.plants || []).filter((p) => {
      if (q && !`${p.name} ${p.scientific_name || ""} ${p.location || ""}`.toLowerCase().includes(q)) return false;
      if (this._filter === "todo") return p.due || p.ws_due;
      if (this._filter === "tank") return this._isTank(p);
      if (this._filter === "rest") return this._resting(p);
      return true;
    });
  }

  // ---- render ----
  _renderHeaderOnly() { const m = this.shadowRoot.querySelector("ha-menu-button"); if (m) { m.hass = this._hass; m.narrow = this._narrow; } }
  _render() {
    if (!this._hass) return;
    const t = this.t;
    const d = this._data;
    const tasks = d ? this._tasks() : [];
    const open = tasks.filter((x) => !this._ok[x.key]).length;
    const hr = new Date().getHours();
    const greet = t.greet[hr < 11 ? 0 : hr < 18 ? 1 : 2];
    const full = (d?.user?.name || this._hass.user?.name || "").trim().split(/\s+/);
    const user = full.length > 1 && (this._hass.language || "").startsWith("hu") ? full[full.length - 1] : full[0]; // „Bardi Zoltán” → Zoltán
    const plants = d ? this._visible() : [];
    const sel = this._sel && d ? (d.plants || []).find((p) => p.id === this._sel) : null;
    const card = this._card;
    const showHead = !card || card.show_header !== false;
    const showTasks = !card || card.show_tasks !== false;
    const showColl = !card || card.show_collection !== false;
    const mh = !card ? "" : card.max_height === "none" || card.max_height === 0 ? "" : card.max_height ? (/^\d+$/.test(String(card.max_height)) ? card.max_height + "px" : String(card.max_height)) : showColl ? "600px" : "";
    const shown = card && card.max_items ? tasks.slice(0, Number(card.max_items)) : tasks;
    const chip = (k, label) => `<button aria-pressed="${this._filter === k}" class="chip ${this._filter === k ? "on" : ""}" data-filter="${k}">${label}</button>`;

    const keepTop = this.shadowRoot.querySelector("main")?.scrollTop || 0; // card mode scrolls inside <main>: keep the position on re-render
    this.shadowRoot.innerHTML = `
<style>
:host{
  --ppc-base:var(--ha-card-background,var(--card-background-color,var(--primary-background-color,Canvas)));
  --ppc-text:var(--primary-text-color,CanvasText);
  --ppc-sub:var(--secondary-text-color,var(--ppc-text));
  --ppc-accent:var(--primary-color,Highlight);
  --ppc-line:var(--divider-color,color-mix(in srgb,var(--ppc-text) 18%,transparent));
  --ppc-info:var(--info-color,var(--ppc-accent));
  --ppc-warn:var(--warning-color,var(--ppc-accent));
  --ppc-danger:var(--error-color,var(--ppc-text));
  --ppc-muted:color-mix(in srgb,var(--ppc-accent) 48%,var(--ppc-base));
  --ppc-soft:color-mix(in srgb,var(--ppc-text) 5%,var(--ppc-base));
  --ppc-chosen:color-mix(in srgb,var(--ppc-accent) 16%,var(--ppc-base));
  --ppc-alert:color-mix(in srgb,var(--ppc-danger) 9%,var(--ppc-base));
  --ppc-pending:color-mix(in srgb,var(--ppc-warn) 10%,var(--ppc-base));
  --ppc-overlay:color-mix(in srgb,var(--primary-background-color,Canvas) 86%,transparent);
  display:block;min-width:0;min-height:${card ? "0" : "100vh"};
  background:${card ? "var(--ppc-base)" : "var(--primary-background-color,var(--ppc-base))"};
  color:var(--ppc-text);font-family:var(--ha-font-family-body,var(--primary-font-family,system-ui)),sans-serif;
  ${card ? "border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--ha-card-border-color,var(--ppc-line));box-shadow:var(--ha-card-box-shadow,none);overflow:hidden;" : ""}
}
:host([data-glass]){
  --ppc-base:#101f2a;--ppc-text:#edf8fb;--ppc-sub:#bfd7df;
  --ppc-accent:#86ded6;--ppc-info:#88ccff;--ppc-warn:#ffcf80;--ppc-danger:#ffab9c;
  --ppc-line:rgba(143,222,215,.27);--ppc-soft:rgba(141,205,225,.08);--ppc-overlay:rgba(16,31,42,.86);
  background:linear-gradient(145deg,rgba(26,69,76,.96),rgba(15,29,44,.94) 76%);
  border:1px solid var(--ppc-line);border-radius:22px;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 5px 16px rgba(0,0,0,.12);
}
*{box-sizing:border-box}
.top{display:flex;align-items:center;gap:6px;height:56px;padding:0 8px;color:var(--ppc-text);--mdc-icon-button-ink-color:var(--ppc-text)}
main{padding:8px 32px 48px;max-width:1500px;margin:0 auto;display:flex;flex-direction:column;gap:26px}
.kicker{font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--ppc-sub)}
h1{margin:6px 0 0;font-family:inherit;font-weight:500;font-size:clamp(28px,4vw,42px);line-height:1.12}
h1 em{color:var(--ppc-accent)}
.head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:14px}
.pill{padding:10px 16px;border-radius:999px;background:var(--ppc-text);color:var(--ppc-base);font-weight:700;font-size:14px;text-decoration:none}
h2{margin:0 0 12px;font-size:13.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--ppc-sub);font-weight:500}
.tasks{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:12px}
.task{display:flex;align-items:center;gap:12px;padding:10px;border-radius:18px;background:var(--ppc-soft);border:1px solid var(--ppc-line)}
.task.ok{background:var(--ppc-soft);opacity:.75}.task.late{border-color:var(--ppc-danger)}
.task img,.task .ph{width:52px;height:52px;border-radius:13px;object-fit:cover;flex:none;background:var(--ppc-chosen)}
.task .tx{flex:1;min-width:0}.task b{display:block;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.task small{font-size:12.5px;color:var(--ppc-sub)}.task.late small{color:var(--ppc-danger)}
.btn{min-width:44px;min-height:44px;border:0;border-radius:13px;padding:0 14px;font-weight:700;font-size:14px;font-family:inherit;cursor:pointer;background:var(--ppc-text);color:var(--ppc-base)}
.btn:disabled{opacity:.55;cursor:default}
.empty{padding:18px;border-radius:18px;background:var(--ppc-soft);color:var(--ppc-sub)}
.bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
.bar input{flex:1 1 220px;min-height:42px;border-radius:999px;border:1px solid var(--ppc-line);background:var(--ppc-soft);color:var(--ppc-text);padding:0 16px;font:inherit}
.chip{min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--ppc-line);background:transparent;color:var(--ppc-text);font:inherit;cursor:pointer}
.chip.on{background:var(--ppc-chosen);border-color:var(--ppc-accent)}
.card{position:relative;overflow:hidden;background:var(--ppc-soft);cursor:pointer;padding:0;text-align:left;color:inherit;font:inherit;transition:transform .18s}
@media (hover:hover) and (prefers-reduced-motion:no-preference){.card:hover{transform:translateY(-3px)}}
.card.sel{border-color:var(--ppc-accent)}
.card .noph{display:grid;place-items:center;font-size:54px;color:var(--ppc-muted)}
.card .st{color:var(--ppc-sub)}
.mo{height:5px;border-radius:9px;background:var(--ppc-line);margin-top:6px;overflow:hidden}.mo i{display:block;height:100%;border-radius:9px}.mol{font-size:11px;color:var(--ppc-sub);margin-top:3px}
.sel2{flex:1 1 200px;min-height:44px;border-radius:12px;background:var(--ppc-soft);color:var(--ppc-text);border:1px solid var(--ppc-line);padding:0 10px;font:inherit}
.hint{font-size:12.5px;color:var(--ppc-sub);margin:0}
.tag{position:absolute;top:10px;left:10px;padding:4px 9px;border-radius:999px;background:var(--ppc-overlay);font-size:11.5px;color:var(--ppc-accent)}
.sheet{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;justify-content:flex-end;z-index:9}
.cardmode .tasks{grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr))}
.task .tx{cursor:pointer}
.side{width:min(440px,100%);height:100%;overflow:auto;background:var(--ppc-soft);border-left:1px solid var(--ppc-line)}
.side img{width:100%;height:280px;object-fit:cover;display:block}
.side .in{padding:20px 22px 28px;display:flex;flex-direction:column;gap:14px}
.side h3{margin:0;font-family:inherit;font-weight:500;font-size:28px}
.close{position:absolute;margin:12px;width:44px;height:44px;border-radius:50%;border:0;background:var(--ppc-overlay);color:var(--ppc-text);font-size:22px;cursor:pointer}
.facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.fact{background:var(--ppc-soft);border-radius:14px;padding:10px}.fact span{display:block;font-size:11px;color:var(--ppc-sub)}.fact b{font-size:14px}
.row{display:flex;gap:10px;flex-wrap:wrap}.row .btn{flex:1 1 140px;min-height:48px}
.link{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:13px;border:1px solid var(--ppc-line);color:var(--ppc-text);text-decoration:none;font-size:14px}
.ws{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.wst{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-height:76px;padding:12px;border-radius:15px;border:1px solid var(--ppc-line);background:var(--ppc-soft);color:var(--ppc-text);font:inherit;text-align:left;cursor:pointer}
.wst b{font-size:14.5px}.wst small{font-size:12.5px;color:var(--ppc-sub)}.wst small.ev{font-size:11.5px;color:var(--ppc-sub)}
.wst.now{border-color:var(--ppc-warn);background:var(--ppc-pending)}.wst.now small:not(.ev){color:var(--ppc-warn)}
.wst.late{border-color:var(--ppc-danger);background:var(--ppc-alert)}.wst.late small:not(.ev){color:var(--ppc-danger)}
.wst.ok{opacity:.7;border-color:var(--ppc-chosen);cursor:default}.wst:disabled{cursor:default}
.err{padding:12px 16px;border-radius:14px;background:var(--ppc-alert);color:var(--ppc-danger)}
@media (max-width:600px){main{padding:4px 14px 40px}}
main{container-type:inline-size}
main>section,.head{flex-shrink:0}
main>section,.head>div,.bar input,.sel2,.task{min-width:0}
main.cardmode{padding:14px;gap:16px}
.kicker{display:flex;align-items:center;gap:8px;letter-spacing:.11em;font-size:12px;font-weight:700}
.cardmode h1{font-size:clamp(19px,5.6cqi,26px);font-weight:650;line-height:1.26;letter-spacing:-.02em}
h1 em{color:inherit;font-style:normal}
:host([data-glass]) h1 em,:host([data-glass]) .kicker,:host([data-glass]) h2{color:var(--ppc-accent)}
.head:not(:last-child){padding-bottom:14px;border-bottom:1px solid var(--ppc-line)}
.btn.water,.btn.feed,.btn.tank,.btn.done{color:var(--ppc-text);background:var(--ppc-chosen);border:1px solid var(--ppc-accent)}
.btn.water{border-color:var(--ppc-info)}
.side,.sel2{background:linear-gradient(var(--ppc-base),var(--ppc-base)),var(--primary-background-color,Canvas)}
.wst.now small:not(.ev),.wst.late small:not(.ev),.task.late small,.card .st.late,.err,.tag{color:var(--ppc-text)}
.task.late small,.card .st.late,.wst.now small,.wst.late small{font-weight:700}
.err{border-inline-start:4px solid var(--ppc-danger)}
.chip.on{font-weight:700}
.nm,.st,.hint,.fact,.wst,.head,.err,.side,.kicker,.task small{overflow-wrap:anywhere}
.bar input::placeholder{color:var(--ppc-sub)}
.bar input{border-radius:14px;font-size:16px;width:100%;min-height:44px}
.chip{min-height:40px;padding:0 12px;font-size:14px}
:focus-visible{outline:2px solid var(--ppc-accent);outline-offset:-3px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(204px,100%),1fr));gap:12px}
.card{display:flex;flex-direction:column;height:auto;border:1px solid var(--ppc-line);border-radius:18px}
.card img,.card .noph{position:static;width:100%;height:auto;aspect-ratio:1.22;object-fit:cover}
.card .meta{position:static;width:100%;padding:11px 12px 13px;background:transparent}
.card .nm{font:inherit;font-size:15px;line-height:1.23;font-weight:650;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card .st{font-size:13px;line-height:1.35;margin-top:5px;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
:host([data-glass]) .card .st:not(.late){color:var(--ppc-accent)}
.badge{position:absolute;top:7px;right:7px;background:var(--ppc-overlay);border-radius:50%;display:grid;place-items:center}
.badge svg{width:37px;height:37px}
.tag{top:9px;left:7px;max-width:calc(100% - 55px);overflow-wrap:anywhere;padding:5px 7px;font-size:11px;font-weight:600}
@container (max-width:540px){
  .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .bar{gap:6px}.bar input{flex-basis:100%}
  .chip{flex:1 1 auto;padding:0 7px;font-size:13px;min-height:42px}
  .card .meta{padding:10px}.card .nm{font-size:14px}
  .card img,.card .noph{aspect-ratio:1.12}
  .task{gap:8px}.task img,.task .ph{width:42px;height:46px}
  .task b{white-space:normal;overflow-wrap:anywhere}
}
@container (max-width:300px){
  .task{flex-wrap:wrap}.task .btn{width:100%}
  .card .meta{padding:8px}
  .card .nm{font-size:13px}
  .tag{font-size:10px;padding:4px 5px}
  .badge svg{width:30px;height:30px}
  .chip{flex:1 1 43%}
}
@container (max-width:258px){.grid{grid-template-columns:1fr}}
</style>
${card ? "" : `<div class="top">${this._narrow ? "<ha-menu-button></ha-menu-button>" : ""}</div>`}
<main class="${card ? "cardmode" : ""}"${mh ? ` style="max-height:${esc(mh)};overflow-y:auto;overscroll-behavior:contain"` : ""}>
  ${showHead ? `<div class="head">
    <div><div class="kicker"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20 16 8M7 17C0 5 15 6 21 3c0 11-2 18-14 14Z"/></svg>${esc(card?.title || "Perfect Plants Club")}</div><h1>${card && !showColl ? "" : esc(greet) + (user ? ", " + esc(user) : "") + ". "}<em>${d ? esc(t.due(open)) : "…"}</em></h1></div>
    ${card ? "" : `<a class="pill" href="${SITE}/collection.php" target="_blank" rel="noopener">${esc(t.add)}</a>`}
  </div>` : ""}
  ${this._err ? `<div class="err">${esc(this._err)}</div>` : ""}
  ${d ? `
  ${showTasks && (shown.length || !card) ? `<section>${card && !showColl ? "" : `<h2>${esc(t.today)}</h2>`}
    ${shown.length ? `<div class="tasks">${shown.map((x) => {
      const ok = this._ok[x.key], busy = this._busy[x.key];
      const cls = x.action === "water" ? "water" : x.action === "ws_done" ? "tank" : "feed";
      return `<div class="task ${ok ? "ok" : ""} ${x.late && !ok ? "late" : ""}">
        ${x.p.photo ? `<img src="${esc(x.p.photo)}" alt="" loading="lazy">` : `<div class="ph"></div>`}
        <div class="tx" data-sel="${x.p.id}"><b>${esc(x.p.name)}</b><small>${esc(ok ? t.synced : x.what)}</small></div>
        <button class="btn ${ok ? "done" : cls}" data-log="${x.action}" data-id="${x.p.id}" data-key="${esc(x.key)}"${x.task ? ` data-task="${esc(x.task)}"` : ""} ${ok || busy ? "disabled" : ""}>${ok ? "✓" : busy ? "…" : esc(t.done)}</button>
      </div>`; }).join("")}</div>` : card && !showColl ? "" : `<div class="empty">${esc(t.nothing)}</div>`}
  </section>` : ""}
  ${showColl ? `<section><h2>${esc(t.collection((d.plants || []).length))}</h2>
    <div class="bar"><input type="search" placeholder="${esc(t.search)}" value="${esc(this._q)}" aria-label="${esc(t.search)}">
      ${chip("all", t.all)}${chip("todo", t.todo)}${chip("tank", t.reservoir)}${chip("rest", t.rest)}</div>
    ${plants.length ? `<div class="grid">${plants.map((p) => {
      const r = this._ring(p), st = this._stateText(p, true), late = (this._isTank(p) ? p.ws_days_left : p.days_left) < 0 && !this._resting(p);
      return `<button class="card ${this._sel === p.id ? "sel" : ""}" data-sel="${p.id}" aria-label="${esc(p.name)}">
        ${p.photo ? `<img src="${esc(p.photo)}" alt="" loading="lazy">` : `<div class="noph">❦</div>`}
        ${this._isTank(p) ? `<span class="tag">${esc(t.reservoir)}</span>` : ""}
        <div class="badge">
          <svg width="44" height="44" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="19" fill="none" stroke="var(--ppc-line)" stroke-width="5"/><circle cx="23" cy="23" r="19" fill="none" stroke="${r.color}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${r.dash}" transform="rotate(-90 23 23)"/><text x="23" y="27.5" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ppc-text)">${esc(r.label)}</text></svg></div>
        <div class="meta"><div style="min-width:0;flex:1"><div class="nm">${esc(p.name)}</div><div class="st ${late ? "late" : ""}">${esc(st)}</div>${(() => { const m = this._moist(p); return m === null ? "" : `<div class="mo"><i style="width:${Math.max(3, Math.min(100, m))}%;background:${m < 20 ? "var(--ppc-danger)" : "var(--ppc-info)"}"></i></div><div class="mol">${esc(t.soil)} ${Math.round(m)} %</div>`; })()}</div>
        </div></button>`; }).join("")}</div>` : `<div class="empty">${esc(t.empty)}</div>`}
  </section>` : ""}` : ""}
</main>
${sel ? this._sheet(sel) : ""}`;
    this._bind();
    if (keepTop) { const m = this.shadowRoot.querySelector("main"); if (m) m.scrollTop = keepTop; }
  }
  _sheet(p) {
    const t = this.t, tank = this._isTank(p);
    const facts = [];
    if (p.location) facts.push([t.loc, p.location]);
    if (!tank) {
      if (p.interval_days) facts.push([t.water, t.every(p.interval_days)]);
      facts.push([t.lastW, p.last_watered || "–"]);
      facts.push([t.lastF, p.last_fertilized || "–"]);
    }
    const kW = `water_${p.id}`, kF = `fertilize_${p.id}`, kT = `ws_done_${p.id}`;
    const b = (action, key, label, cls) => `<button class="btn ${this._ok[key] ? "done" : cls}" data-log="${action}" data-id="${p.id}" data-key="${esc(key)}" ${this._busy[key] || this._ok[key] ? "disabled" : ""}>${this._ok[key] ? "✓ " : ""}${esc(label)}</button>`;
    return `<div class="sheet" data-close="1"><div class="side" role="dialog" aria-label="${esc(p.name)}">
      <button class="close" data-close="1" aria-label="Close">×</button>
      ${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}">` : ""}
      <div class="in">
        <div><div class="kicker">${esc(p.scientific_name || "")}</div><h3>${esc(p.name)}</h3><div style="color:var(--ppc-sub);margin-top:4px">${esc(this._stateText(p))}</div></div>
        <div class="facts">${facts.map(([k, v]) => `<div class="fact"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>
        ${tank ? this._wsTiles(p) + (p.ws_due && !this._resting(p) ? `<div class="row">${b("ws_done", kT, t.tankDone, "tank")}</div>` : "") : `<div class="row">${b("water", kW, t.watered, "water") + b("fertilize", kF, t.fed, "feed")}</div>`}
        ${this._sensorBox(p)}
        ${p.url ? `<a class="link" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(t.open)}</a>` : ""}
      </div></div></div>`;
  }
  _wsTiles(p) {
    // One tile per reservoir task, like the website: name, when it is next due, one tap = only this task is logged.
    const t = this.t, list = p.ws_tasks || [];
    if (!list.length) return "";
    return `<div class="ws">${list.map((x) => {
      const key = `ws_${x.key}_${p.id}`, ok = this._ok[key], busy = this._busy[key];
      const st = x.days_left === null || x.days_left === undefined ? "" : x.days_left < 0 ? "late" : x.days_left === 0 ? "now" : "";
      return `<button class="wst ${ok ? "ok" : st}" data-log="ws_done" data-task="${esc(x.key)}" data-id="${p.id}" data-key="${esc(key)}" ${ok || busy ? "disabled" : ""}>
        <b>${ok ? "✓ " : busy ? "… " : ""}${esc(this._taskName(x.key))}</b>
        <small>${esc(ok ? t.synced : this._inDays(x.days_left))}</small>
        <small class="ev">${esc(t.every(x.interval_days))}${x.last ? " · " + esc(x.last) : ""}</small>
      </button>`; }).join("")}</div>`;
  }
  _sensorBox(p) {
    const t = this.t, m = this._data?.sensors?.[String(p.id)];
    let h = `<div><h2 style="margin:6px 0 10px">${esc(t.sensors)}</h2>`;
    if (m) {
      const mv = this._moist(p);
      h += `<div style="display:flex;justify-content:space-between;font-size:13.5px"><span style="color:var(--ppc-sub)">${esc(t.soil)}</span><b>${mv === null ? "–" : Math.round(mv) + " %"}</b></div>
        <div class="mo" style="height:10px"><i style="width:${mv === null ? 0 : Math.max(3, Math.min(100, mv))}%;background:${mv !== null && mv < 20 ? "var(--ppc-danger)" : "var(--ppc-info)"}"></i></div>
        <div class="facts" style="margin-top:10px">${Object.entries(m).filter(([k]) => k !== "moisture").map(([k, e]) => { const v = this._val(e); return v ? `<div class="fact"><span>${esc(t.rel[k] || k)}</span><b>${esc(v.v)} ${esc(v.u)}</b></div>` : ""; }).join("")}</div>
        <p class="hint" style="margin-top:8px">${esc(t.sensorHint)}</p>
        <div class="row" style="margin-top:8px"><button class="btn" data-unlink="${p.id}" style="background:transparent;color:var(--ppc-text);border:1px solid var(--ppc-line)">${esc(t.unlink)}</button></div>`;
    } else if (this._picking === p.id) {
      if (!this._cands) h += `<p class="hint">…</p>`;
      else if (!this._cands.length) h += `<p class="hint">${esc(t.noSensors)}</p>`;
      else h += `<div class="row"><select class="sel2" aria-label="${esc(t.choose)}"><option value="">${esc(t.choose)}</option>${this._cands.map((c) => `<option value="${esc(c.entity_id)}">${esc(c.name)} (${esc(c.state)}${esc(c.unit || "")})</option>`).join("")}</select>
          <button class="btn water" data-savelink="${p.id}">${esc(t.save)}</button></div><p class="hint">${esc(t.sensorHint)}</p>`;
    } else {
      h += `<div class="row"><button class="btn" data-pick="${p.id}" style="background:transparent;color:var(--ppc-text);border:1px solid var(--ppc-line)">${esc(t.link)}</button></div>`;
    }
    return h + "</div>";
  }
  _bind() {
    const r = this.shadowRoot;
    const mb = r.querySelector("ha-menu-button"); if (mb) { mb.hass = this._hass; mb.narrow = this._narrow; }
    r.querySelectorAll("[data-filter]").forEach((el) => el.addEventListener("click", () => { this._filter = el.dataset.filter; this._render(); }));
    const inp = r.querySelector('input[type="search"]');
    if (inp) inp.addEventListener("input", () => { this._q = inp.value; const pos = inp.selectionStart; this._render(); const n = this.shadowRoot.querySelector('input[type="search"]'); n.focus(); n.setSelectionRange(pos, pos); });
    r.querySelectorAll("[data-sel]").forEach((el) => el.addEventListener("click", () => { this._sel = Number(el.dataset.sel); this._render(); }));
    r.querySelectorAll("[data-log]").forEach((el) => el.addEventListener("click", (ev) => { ev.stopPropagation(); this._log(el.dataset.log, [Number(el.dataset.id)], el.dataset.key, el.dataset.task || null); }));
    r.querySelectorAll("[data-pick]").forEach((el) => el.addEventListener("click", () => { this._picking = Number(el.dataset.pick); this._cands = null; this._render(); this._loadCands(); }));
    r.querySelectorAll("[data-savelink]").forEach((el) => el.addEventListener("click", () => { const v = r.querySelector(".sel2")?.value; if (v) this._linkSensor(Number(el.dataset.savelink), v); }));
    r.querySelectorAll("[data-unlink]").forEach((el) => el.addEventListener("click", () => this._linkSensor(Number(el.dataset.unlink), null)));
    r.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", (ev) => { if (ev.target === el) { this._sel = null; this._picking = false; this._render(); } }));
  }
}
if (!customElements.get("ppc-plants-panel")) customElements.define("ppc-plants-panel", PPCPlantsPanel);

/* Dashboard cards – same look and data as the panel, for wall tablets and kiosk dashboards. */
class PPCPlantsCard extends PPCPlantsPanel {
  setConfig(config) {
    this._card = { ...(config || {}) };
    this.toggleAttribute("data-glass", this._card.appearance === "glass");
    if (this._hass) this._render();
  }
  getCardSize() { return this._card?.show_collection === false ? 3 : 12; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
  static getStubConfig() { return {}; }
}
class PPCTasksCard extends PPCPlantsCard {
  setConfig(config) { super.setConfig({ show_collection: false, ...(config || {}) }); }
  getCardSize() { return 3; }
  getGridOptions() { return { columns: 6, min_columns: 3 }; }
}
if (!customElements.get("perfect-plants-card")) customElements.define("perfect-plants-card", PPCPlantsCard);
if (!customElements.get("perfect-plants-tasks-card")) customElements.define("perfect-plants-tasks-card", PPCTasksCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "perfect-plants-card")) window.customCards.push(
  { type: "perfect-plants-card", name: "Perfect Plants Club – collection", description: "Your whole plant collection with today's tasks, photos, search and plant details.", preview: false },
  { type: "perfect-plants-tasks-card", name: "Perfect Plants Club – today's tasks", description: "Plants to water, feed or top up today, with one-tap Done buttons. Great on wall tablets.", preview: false },
);
