const WORDS = [
  // Greetings
  { zh: "你好", jp: "nei5 hou2", en: "hello" },
  { zh: "早晨", jp: "zou2 san4", en: "good morning" },
  { zh: "晚安", jp: "maan5 on1", en: "good night" },
  { zh: "多謝", jp: "do1 ze6", en: "thank you (for a gift or favor)" },
  { zh: "唔該", jp: "m4 goi1", en: "thanks (for a service) / excuse me" },
  { zh: "對唔住", jp: "deoi3 m4 zyu6", en: "sorry" },
  { zh: "再見", jp: "zoi3 gin3", en: "goodbye" },
  { zh: "好耐冇見", jp: "hou2 noi6 mou5 gin3", en: "long time no see" },

  // Basics
  { zh: "係", jp: "hai6", en: "to be / yes" },
  { zh: "唔係", jp: "m4 hai6", en: "is not / no" },
  { zh: "好", jp: "hou2", en: "good / very" },
  { zh: "我", jp: "ngo5", en: "I / me" },
  { zh: "你", jp: "nei5", en: "you" },
  { zh: "佢", jp: "keoi5", en: "he / she / it" },
  { zh: "有", jp: "jau5", en: "to have" },
  { zh: "冇", jp: "mou5", en: "to not have" },
  { zh: "知道", jp: "zi1 dou3", en: "to know" },
  { zh: "唔知", jp: "m4 zi1", en: "don't know" },
  { zh: "明白", jp: "ming4 baak6", en: "to understand" },
  { zh: "鍾意", jp: "zung1 ji3", en: "to like" },

  // Food and drink
  { zh: "食", jp: "sik6", en: "to eat" },
  { zh: "飲", jp: "jam2", en: "to drink" },
  { zh: "水", jp: "seoi2", en: "water" },
  { zh: "茶", jp: "caa4", en: "tea" },
  { zh: "飲茶", jp: "jam2 caa4", en: "to have dim sum / drink tea" },
  { zh: "飯", jp: "faan6", en: "rice / meal" },
  { zh: "麵", jp: "min6", en: "noodles" },
  { zh: "肚餓", jp: "tou5 ngo6", en: "hungry" },
  { zh: "好食", jp: "hou2 sik6", en: "delicious" },

  // Shopping
  { zh: "幾多錢", jp: "gei2 do1 cin2", en: "how much (money)?" },
  { zh: "平", jp: "peng4", en: "cheap" },
  { zh: "貴", jp: "gwai3", en: "expensive" },

  // People and places
  { zh: "朋友", jp: "pang4 jau5", en: "friend" },
  { zh: "屋企", jp: "uk1 kei2", en: "home" },
  { zh: "學校", jp: "hok6 haau6", en: "school" },
  { zh: "工作", jp: "gung1 zok3", en: "work / job" },

  // Time
  { zh: "今日", jp: "gam1 jat6", en: "today" },
  { zh: "聽日", jp: "ting1 jat6", en: "tomorrow" },
  { zh: "琴日", jp: "kam4 jat6", en: "yesterday" },
  { zh: "而家", jp: "ji4 gaa1", en: "now" },

  // Question words
  { zh: "邊度", jp: "bin1 dou6", en: "where" },
  { zh: "乜嘢", jp: "mat1 je5", en: "what" },
  { zh: "點解", jp: "dim2 gaai2", en: "why" },
  { zh: "幾時", jp: "gei2 si4", en: "when" },
  { zh: "邊個", jp: "bin1 go3", en: "who / which one" },

  // Common verbs and adjectives
  { zh: "去", jp: "heoi3", en: "to go" },
  { zh: "嚟", jp: "lai4", en: "to come" },
  { zh: "睇", jp: "tai2", en: "to look / watch / read" },
  { zh: "開心", jp: "hoi1 sam1", en: "happy" },
  { zh: "好靚", jp: "hou2 leng3", en: "very pretty / beautiful" },
];

function wordForToday() {
  const localMs = Date.now() - new Date().getTimezoneOffset() * 60000;
  const dayNumber = Math.floor(localMs / 86400000);
  return WORDS[dayNumber % WORDS.length];
}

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

  w.url = "https://words.hk/zidin/" + encodeURIComponent(word.zh);
  return w;
}

function nextMidnight() {
  const d = new Date();
  d.setHours(24, 0, 5, 0);
  return d;
}

const widget = buildWidget(wordForToday(), config.widgetFamily);
widget.refreshAfterDate = nextMidnight();

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  widget.presentSmall(); // preview when you run it inside Scriptable
}
Script.complete();