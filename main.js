const level = 1; // 1 = beginner, 2 = intermediate, 3 = advanced

const WORDS_BY_LEVEL = {
  // ---------- LEVEL 1: Beginner ----------
  1: [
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
  ],

  // ---------- LEVEL 2: Intermediate ----------
  2: [
    // Social phrases
    { zh: "請問", jp: "cing2 man6", en: "may I ask / excuse me" },
    { zh: "歡迎", jp: "fun1 jing4", en: "welcome" },
    { zh: "加油", jp: "gaa1 jau2", en: "keep it up / good luck" },
    { zh: "小心", jp: "siu2 sam1", en: "be careful" },
    { zh: "恭喜發財", jp: "gung1 hei2 faat3 coi4", en: "wishing you prosperity (Lunar New Year greeting)" },
    { zh: "生日快樂", jp: "saang1 jat6 faai3 lok6", en: "happy birthday" },

    // Getting around
    { zh: "地鐵", jp: "dei6 tit3", en: "subway / MTR" },
    { zh: "巴士", jp: "baa1 si2", en: "bus" },
    { zh: "的士", jp: "dik1 si2", en: "taxi" },
    { zh: "手機", jp: "sau2 gei1", en: "mobile phone" },

    // Eating out and shopping
    { zh: "餐廳", jp: "caan1 teng1", en: "restaurant" },
    { zh: "菜單", jp: "coi3 daan1", en: "menu" },
    { zh: "外賣", jp: "ngoi6 maai6", en: "takeaway" },
    { zh: "埋單", jp: "maai4 daan1", en: "to ask for the bill" },
    { zh: "買嘢", jp: "maai5 je5", en: "to shop" },
    { zh: "打折", jp: "daa2 zit3", en: "discount / on sale" },

    // Work and study
    { zh: "返工", jp: "faan1 gung1", en: "to go to work" },
    { zh: "收工", jp: "sau1 gung1", en: "to finish work" },
    { zh: "放假", jp: "fong3 gaa3", en: "to be on holiday" },
    { zh: "學習", jp: "hok6 zaap6", en: "to study / learn" },
    { zh: "得閒", jp: "dak1 haan4", en: "free (have spare time)" },

    // Weather and time
    { zh: "天氣", jp: "tin1 hei3", en: "weather" },
    { zh: "好熱", jp: "hou2 jit6", en: "very hot" },
    { zh: "落雨", jp: "lok6 jyu5", en: "to rain" },
    { zh: "星期日", jp: "sing1 kei4 jat6", en: "Sunday" },

    // Feelings and states
    { zh: "辛苦", jp: "san1 fu2", en: "hard / exhausting" },
    { zh: "攰", jp: "gui6", en: "tired" },
    { zh: "驚", jp: "geng1", en: "afraid" },
    { zh: "想", jp: "soeng2", en: "to want / to think" },
    { zh: "識", jp: "sik1", en: "to know (a person) / know how to" },
    { zh: "家人", jp: "gaa1 jan4", en: "family" },

    // Connectors and useful phrases
    { zh: "因為", jp: "jan1 wai6", en: "because" },
    { zh: "所以", jp: "so2 ji5", en: "therefore / so" },
    { zh: "但係", jp: "daan6 hai6", en: "but" },
    { zh: "一齊", jp: "jat1 cai4", en: "together" },
    { zh: "等一等", jp: "dang2 jat1 dang2", en: "wait a moment" },
    { zh: "慢慢", jp: "maan6 maan2", en: "slowly" },
    { zh: "快啲", jp: "faai3 di1", en: "faster / hurry up" },
  ],

  // ---------- LEVEL 3: Advanced ----------
  3: [
    // Society and abstract nouns
    { zh: "經濟", jp: "ging1 zai3", en: "economy" },
    { zh: "政府", jp: "zing3 fu2", en: "government" },
    { zh: "社會", jp: "se5 wui2", en: "society" },
    { zh: "文化", jp: "man4 faa3", en: "culture" },
    { zh: "傳統", jp: "cyun4 tung2", en: "tradition" },
    { zh: "教育", jp: "gaau3 juk6", en: "education" },
    { zh: "環境", jp: "waan4 ging2", en: "environment" },
    { zh: "科技", jp: "fo1 gei6", en: "technology" },
    { zh: "健康", jp: "gin6 hong1", en: "health" },
    { zh: "競爭", jp: "ging6 zang1", en: "competition" },

    // Work and life concepts
    { zh: "機會", jp: "gei1 wui6", en: "opportunity" },
    { zh: "經驗", jp: "ging1 jim6", en: "experience" },
    { zh: "責任", jp: "zaak3 jam6", en: "responsibility" },
    { zh: "關係", jp: "gwaan1 hai6", en: "relationship" },
    { zh: "影響", jp: "jing2 hoeng2", en: "influence / effect" },
    { zh: "發展", jp: "faat3 zin2", en: "development" },
    { zh: "習慣", jp: "zaap6 gwaan3", en: "habit" },
    { zh: "興趣", jp: "hing3 ceoi3", en: "interest / hobby" },
    { zh: "夢想", jp: "mung6 soeng2", en: "dream / aspiration" },
    { zh: "困難", jp: "kwan3 naan4", en: "difficulty" },

    // Verbs
    { zh: "解決", jp: "gaai2 kyut3", en: "to solve" },
    { zh: "決定", jp: "kyut3 ding6", en: "to decide" },
    { zh: "同意", jp: "tung4 ji3", en: "to agree" },
    { zh: "反對", jp: "faan2 deoi3", en: "to oppose" },
    { zh: "建議", jp: "gin3 ji5", en: "to suggest / suggestion" },
    { zh: "安排", jp: "on1 paai4", en: "to arrange" },
    { zh: "負責", jp: "fu6 zaak3", en: "to be responsible for" },
    { zh: "發現", jp: "faat3 jin6", en: "to discover" },
    { zh: "尊重", jp: "zyun1 zung6", en: "to respect" },
    { zh: "信任", jp: "seon3 jam6", en: "to trust" },
    { zh: "搞掂", jp: "gaau2 dim6", en: "to get it done / sorted (colloquial)" },

    // Emotions
    { zh: "擔心", jp: "daam1 sam1", en: "to worry" },
    { zh: "緊張", jp: "gan2 zoeng1", en: "nervous / tense" },
    { zh: "後悔", jp: "hau6 fui2", en: "to regret" },
    { zh: "感激", jp: "gam2 gik1", en: "grateful" },
    { zh: "成功", jp: "sing4 gung1", en: "success" },
    { zh: "失敗", jp: "sat1 baai6", en: "failure" },
    { zh: "努力", jp: "nou5 lik6", en: "hard-working / effort" },

    // Adjectives and adverbs
    { zh: "重要", jp: "zung6 jiu3", en: "important" },
    { zh: "特別", jp: "dak6 bit6", en: "special / particularly" },
    { zh: "方便", jp: "fong1 bin6", en: "convenient" },
    { zh: "麻煩", jp: "maa4 faan4", en: "troublesome" },
    { zh: "其實", jp: "kei4 sat6", en: "actually" },
    { zh: "當然", jp: "dong1 jin4", en: "of course" },
    { zh: "可能", jp: "ho2 nang4", en: "maybe / possibly" },
    { zh: "一定", jp: "jat1 ding6", en: "definitely" },
  ],
};

const WORDS = WORDS_BY_LEVEL[level] ?? WORDS_BY_LEVEL[1];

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