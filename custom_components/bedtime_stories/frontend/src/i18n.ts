import type { HomeAssistant } from "./types";

const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    empty: "No stories yet — add some in the card editor.",
    no_player: "No player available",
    this_device: "This device",
    play_failed: "Playback failed",
    sort_manual: "My order",
    sort_alphabetical: "A–Z",
    sort_play_count: "Favorites",
    sort_last_played: "Recent",
    played_never: "never played",
    played_once: "played once",
    played_times: "played {count}×",
    playing: "Playing…",
    pause: "Pause",
    resume: "Resume",
    now_playing: "Now playing",
    random_story: "Random story",
    // editor
    tab_content: "Content",
    section_actions: "Night light & actions",
    actions_hint:
      "Switch devices along with a story. For a night light, add two actions: turn it on when a story starts, and turn it off 5 minutes after the story ends. Applies to every story in this library and saves to the integration right away.",
    add_action: "Add action",
    new_action: "New action",
    edit_action: "Edit action",
    action_entity: "Entity (light, socket, script, scene …)",
    action_what: "What happens",
    action_when: "When",
    action_delay: "Delay afterwards",
    action_name: "Label (optional), e.g. “Night light off”",
    action_turn_on: "Turn on / run",
    action_turn_off: "Turn off / stop",
    when_start: "When a story starts",
    when_end: "When the story ends",
    when_start_delayed: "{delay} after the story starts",
    when_end_delayed: "{delay} after the story ends",
    confirm_delete_action: "Delete this action?",
    action_players: "Only when playing on",
    action_players_help:
      "Leave empty to react to every playback, “This device” included. With players picked, only stories on those count.",
    only_on: "only {players}",
    section_appearance: "Appearance",
    section_sorting: "Sorting & statistics",
    section_playback: "Playback",
    content_hint:
      "Categories group your stories and show up as sub-headers in the card. Edits to existing categories and stories save automatically and are shared by all Bedtime Stories cards — the card's own Save button below only applies to the display options.",
    new_category: "New category",
    edit_category: "Edit category",
    new_story: "New story",
    edit_story: "Edit story",
    advanced: "Advanced",
    media_selected: "Selected media",
    media_none: "No media file selected yet",
    media_help:
      "Browse your Home Assistant media, or upload a new audio file straight to “My media” with the button below.",
    cover_selected: "Selected image",
    cover_none: "No cover image selected yet",
    cover_uploaded: "Uploaded image",
    cover_help:
      "Browse your Home Assistant media, or upload a picture with the button below — uploads are automatically resized and cached for fast loading.",
    or: "or",
    upload_file: "Upload",
    uploading: "Uploading…",
    upload_failed: "Upload failed",
    upload_no_media_source:
      "No writable media folder found. Upload via Settings → Media, or use a share.",
    image_url: "Cover image URL / content id",
    image_url_help:
      "Direct image URL, /api/image/serve/… path or media-source id — overrides the picker.",
    duration_help: "Shown as a badge on the tile, e.g. “~20m”.",
    media_content_id_help:
      "Direct media-source URI or stream URL — overrides the picked media.",
    columns_help: "0 = automatic, based on the available width.",
    no_categories:
      "No categories yet. Start by creating one — for example “General” or “Fairy tales”.",
    title: "Title",
    layout: "Layout",
    layout_grid: "Grid",
    layout_list: "List",
    columns: "Columns (0 = automatic)",
    density: "Density",
    density_cozy: "Cozy",
    density_compact: "Compact",
    show_titles: "Show story titles",
    show_duration: "Show duration badge",
    show_stats: "Show play statistics",
    sort: "Sort stories by",
    sort_direction: "Sort direction",
    asc: "Ascending",
    desc: "Descending",
    show_sort_selector: "Show sort chips in the card",
    show_random: "Show “Random story” button",
    show_random_help:
      "Adds a full-width button above the stories that plays a random one — handy for kids who cannot decide.",
    random_label: "Random button label",
    random_label_help:
      "Custom text for the “Random story” button. Leave empty to use the default label.",
    show_player: "Show player chip in the header",
    show_device_toggle: "Show “This device” toggle",
    show_device_toggle_help:
      "Adds a header chip to play the story right here in the browser or companion app, instead of casting to a media player.",
    show_now_playing: "Show playback controls",
    show_now_playing_help:
      "Shows a play/pause button and a progress bar above the stories for whatever is currently playing — on the selected media player or on this device.",
    keep_awake: "Keep screen awake on this device",
    keep_awake_help:
      "While a story plays on “This device”, requests a screen wake lock so the display doesn’t sleep and cut off playback. Only affects this-device playback.",
    player_mode: "Playback target",
    player_mode_select: "Player select entity (switchable)",
    player_mode_fixed: "Fixed media player",
    media_player: "Media player",
    entry: "Library",
    categories: "Categories",
    add_category: "Add category",
    add_story: "Add story",
    edit: "Edit",
    delete: "Delete",
    save: "Save",
    cancel: "Cancel",
    done: "Done",
    name: "Name",
    icon: "Icon",
    category: "Category",
    duration: "Duration (minutes)",
    cover: "Cover image",
    media: "Media file",
    media_content_id: "Media URL / content id",
    media_content_type: "Content type",
    story_id_hint: "Story ID (for automations)",
    stories_count: "{count} stories",
    confirm_delete_category:
      "Delete this category and all of its stories?",
    confirm_delete_story: "Delete this story?",
    not_configured:
      "Bedtime Stories integration is not set up yet. Add it under Settings → Devices & services.",
    reset_stats: "Reset statistics",
    confirm_reset_stats: "Reset play statistics for this story?",
    drag_reorder: "Drag to reorder",
  },
  de: {
    empty: "Noch keine Geschichten – füge welche im Karten-Editor hinzu.",
    no_player: "Kein Player verfügbar",
    this_device: "Dieses Gerät",
    play_failed: "Wiedergabe fehlgeschlagen",
    sort_manual: "Meine Reihenfolge",
    sort_alphabetical: "A–Z",
    sort_play_count: "Lieblinge",
    sort_last_played: "Zuletzt",
    played_never: "noch nie gehört",
    played_once: "1× gehört",
    played_times: "{count}× gehört",
    playing: "Läuft…",
    pause: "Pause",
    resume: "Fortsetzen",
    now_playing: "Wird abgespielt",
    random_story: "Zufällige Geschichte",
    tab_content: "Inhalte",
    section_actions: "Nachtlicht & Aktionen",
    actions_hint:
      "Schalte Geräte passend zur Geschichte. Für ein Nachtlicht legst du zwei Aktionen an: beim Start einer Geschichte einschalten und 5 Minuten nach ihrem Ende wieder ausschalten. Die Aktionen gelten für alle Geschichten dieser Bibliothek und werden sofort in der Integration gespeichert.",
    add_action: "Aktion hinzufügen",
    new_action: "Neue Aktion",
    edit_action: "Aktion bearbeiten",
    action_entity: "Entität (Licht, Steckdose, Skript, Szene …)",
    action_what: "Was passiert",
    action_when: "Wann",
    action_delay: "Verzögerung danach",
    action_name: "Bezeichnung (optional), z. B. „Nachtlicht aus“",
    action_turn_on: "Einschalten / Starten",
    action_turn_off: "Ausschalten / Stoppen",
    when_start: "Beim Start einer Geschichte",
    when_end: "Am Ende der Geschichte",
    when_start_delayed: "{delay} nach dem Start",
    when_end_delayed: "{delay} nach dem Ende",
    confirm_delete_action: "Diese Aktion löschen?",
    action_players: "Nur bei Wiedergabe auf",
    action_players_help:
      "Leer lassen, damit jede Wiedergabe zählt, auch „Dieses Gerät“. Mit Auswahl zählen nur Geschichten auf diesen Playern.",
    only_on: "nur {players}",
    section_appearance: "Darstellung",
    section_sorting: "Sortierung & Statistik",
    section_playback: "Wiedergabe",
    content_hint:
      "Kategorien gruppieren deine Geschichten und erscheinen als Zwischenüberschriften in der Karte. Änderungen an bestehenden Kategorien und Geschichten werden automatisch gespeichert und gelten für alle Bedtime-Stories-Karten — die Save-Schaltfläche der Karte selbst betrifft nur die Darstellungsoptionen.",
    new_category: "Neue Kategorie",
    edit_category: "Kategorie bearbeiten",
    new_story: "Neue Geschichte",
    edit_story: "Geschichte bearbeiten",
    advanced: "Erweitert",
    media_selected: "Ausgewählte Medien",
    media_none: "Noch keine Mediendatei ausgewählt",
    media_help:
      "Durchsuche deine Home-Assistant-Medien oder lade mit dem Button unten eine neue Audiodatei direkt in „Meine Medien“ hoch.",
    cover_selected: "Ausgewähltes Bild",
    cover_none: "Noch kein Cover-Bild ausgewählt",
    cover_uploaded: "Hochgeladenes Bild",
    cover_help:
      "Durchsuche deine Home-Assistant-Medien oder lade mit dem Button unten ein Bild hoch — Uploads werden automatisch verkleinert und für schnelles Laden zwischengespeichert.",
    or: "oder",
    upload_file: "Hochladen",
    uploading: "Wird hochgeladen…",
    upload_failed: "Upload fehlgeschlagen",
    upload_no_media_source:
      "Kein beschreibbarer Medienordner gefunden. Lade über Einstellungen → Medien hoch oder nutze eine Freigabe.",
    image_url: "Cover-Bild-URL / Content-ID",
    image_url_help:
      "Direkte Bild-URL, /api/image/serve/…-Pfad oder media-source-ID — übersteuert die Auswahl.",
    duration_help: "Wird als Badge auf der Kachel angezeigt, z. B. „~20m“.",
    media_content_id_help:
      "Direkte media-source-URI oder Stream-URL — übersteuert die ausgewählte Datei.",
    columns_help: "0 = automatisch, passend zur verfügbaren Breite.",
    no_categories:
      "Noch keine Kategorien. Leg zuerst eine an — zum Beispiel „Allgemein“ oder „Märchen“.",
    title: "Titel",
    layout: "Darstellung",
    layout_grid: "Raster",
    layout_list: "Liste",
    columns: "Spalten (0 = automatisch)",
    density: "Dichte",
    density_cozy: "Gemütlich",
    density_compact: "Kompakt",
    show_titles: "Titel der Geschichten anzeigen",
    show_duration: "Dauer-Badge anzeigen",
    show_stats: "Hörstatistik anzeigen",
    sort: "Geschichten sortieren nach",
    sort_direction: "Sortierrichtung",
    asc: "Aufsteigend",
    desc: "Absteigend",
    show_sort_selector: "Sortier-Chips in der Karte anzeigen",
    show_random: "„Zufällige Geschichte“-Button anzeigen",
    show_random_help:
      "Fügt über den Geschichten einen Button über die volle Breite hinzu, der eine zufällige Geschichte abspielt — praktisch, wenn sich die Kinder nicht entscheiden können.",
    random_label: "Beschriftung des Zufalls-Buttons",
    random_label_help:
      "Eigener Text für den „Zufällige Geschichte“-Button. Leer lassen für die Standard-Beschriftung.",
    show_player: "Player-Chip im Kopf anzeigen",
    show_device_toggle: "„Dieses Gerät“-Schalter anzeigen",
    show_device_toggle_help:
      "Fügt oben einen Chip hinzu, um die Geschichte direkt hier im Browser oder in der Companion-App abzuspielen statt auf einen Mediaplayer zu casten.",
    show_now_playing: "Wiedergabesteuerung anzeigen",
    show_now_playing_help:
      "Zeigt über den Geschichten einen Play/Pause-Knopf und einen Fortschrittsbalken für das, was gerade läuft — auf dem gewählten Mediaplayer oder auf diesem Gerät.",
    keep_awake: "Bildschirm auf diesem Gerät wachhalten",
    keep_awake_help:
      "Während eine Geschichte auf „Dieses Gerät“ läuft, wird ein Wake-Lock angefordert, damit der Bildschirm nicht in den Ruhezustand geht und die Wiedergabe abbricht. Betrifft nur die Wiedergabe auf diesem Gerät.",
    player_mode: "Wiedergabeziel",
    player_mode_select: "Player-Auswahl-Entität (umschaltbar)",
    player_mode_fixed: "Fester Medienplayer",
    media_player: "Medienplayer",
    entry: "Bibliothek",
    categories: "Kategorien",
    add_category: "Kategorie hinzufügen",
    add_story: "Geschichte hinzufügen",
    edit: "Bearbeiten",
    delete: "Löschen",
    save: "Speichern",
    cancel: "Abbrechen",
    done: "Fertig",
    name: "Name",
    icon: "Icon",
    category: "Kategorie",
    duration: "Dauer (Minuten)",
    cover: "Cover-Bild",
    media: "Mediendatei",
    media_content_id: "Medien-URL / Content-ID",
    media_content_type: "Content-Type",
    story_id_hint: "Geschichten-ID (für Automationen)",
    stories_count: "{count} Geschichten",
    confirm_delete_category:
      "Diese Kategorie samt aller Geschichten löschen?",
    confirm_delete_story: "Diese Geschichte löschen?",
    not_configured:
      "Die Bedtime-Stories-Integration ist noch nicht eingerichtet. Füge sie unter Einstellungen → Geräte & Dienste hinzu.",
    reset_stats: "Statistik zurücksetzen",
    confirm_reset_stats: "Hörstatistik dieser Geschichte zurücksetzen?",
    drag_reorder: "Zum Sortieren ziehen",
  },
};

export function localize(
  hass: HomeAssistant | undefined,
  key: string,
  vars?: Record<string, string | number>
): string {
  const lang = (hass?.locale?.language ?? hass?.language ?? "en").split("-")[0];
  const table = TRANSLATIONS[lang] ?? TRANSLATIONS.en;
  let text = table[key] ?? TRANSLATIONS.en[key] ?? key;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replace(`{${name}}`, String(value));
    }
  }
  return text;
}

/** "vor 2 Tagen" / "2 days ago" via Intl, falling back to the raw date. */
export function relativeTime(
  hass: HomeAssistant | undefined,
  iso: string
): string {
  const lang = hass?.locale?.language ?? hass?.language ?? "en";
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return iso;
  const diffSec = Math.round((then - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
  const table: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 60 * 60 * 24 * 365],
    ["month", 60 * 60 * 24 * 30],
    ["week", 60 * 60 * 24 * 7],
    ["day", 60 * 60 * 24],
    ["hour", 60 * 60],
    ["minute", 60],
  ];
  for (const [unit, seconds] of table) {
    if (Math.abs(diffSec) >= seconds) {
      return rtf.format(Math.round(diffSec / seconds), unit);
    }
  }
  return rtf.format(0, "minute");
}
