// ---------- 1. DATA ----------
const WORDS = [
  { zh: "多謝", jp: "do1 ze6", en: "thank you (for a gift or favor)" },
  { zh: "唔該", jp: "m4 goi1", en: "thanks / excuse me" },
  { zh: "飲茶", jp: "jam2 caa4", en: "to have dim sum" },
  // ...add more
];

// ---------- 2. PICK TODAY'S WORD ----------
// Days since epoch in local time, so the word changes at local midnight
// and needs no saved state.
function wordForToday() {
  const localMs = Date.now() - new Date().getTimezoneOffset() * 60000;
  const dayNumber = Math.floor(localMs / 86400000);
  return WORDS[dayNumber % WORDS.length];
}

// ---------- 3. BUILD THE WIDGET ----------
function buildWidget(word, family) {
  const w = new ListWidget();

  // Lock screen widgets (the "accessory" families)
  if (family === "accessoryInline") {
    w.addText(`${word.zh} ${word.jp}`);
    return w;
  }
  if (family === "accessoryRectangular") {
    const zh = w.addText(word.zh);
    zh.font = Font.boldSystemFont(18);
    const jp = w.addText(word.jp);
    jp.font = Font.systemFont(12);
    const en = w.addText(word.en);
    en.font = Font.systemFont(11);
    en.lineLimit = 1;
    return w;
  }

  // Home screen (small)
  w.backgroundColor = new Color("#1c1c1e");
  w.setPadding(12, 12, 12, 12);

  const zh = w.addText(word.zh);
  zh.font = Font.boldSystemFont(32);
  zh.textColor = Color.white();
  zh.minimumScaleFactor = 0.5;

  w.addSpacer(4);
  const jp = w.addText(word.jp);
  jp.font = Font.mediumSystemFont(14);
  jp.textColor = new Color("#ff9f0a");

  w.addSpacer(4);
  const en = w.addText(word.en);
  en.font = Font.systemFont(12);
  en.textColor = Color.lightGray();

  // Tapping opens a dictionary page for the word
  w.url = "https://words.hk/zidin/" + encodeURIComponent(word.zh);
  return w;
}

// ---------- 4. REFRESH HINT ----------
function nextMidnight() {
  const d = new Date();
  d.setHours(24, 0, 5, 0);
  return d;
}

// ---------- 5. ENTRY POINT ----------
const widget = buildWidget(wordForToday(), config.widgetFamily);
widget.refreshAfterDate = nextMidnight();

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  widget.presentSmall(); // preview when you run it inside Scriptable
}
Script.complete();