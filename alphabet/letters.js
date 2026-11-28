/*
 * Thai letters in TEACHING ORDER (not dictionary order).
 *
 * Order rationale:
 *  - Common letters first, so real words become readable early.
 *  - Vowels interleaved with consonants, so syllables (e.g. มา "come") appear soon.
 *  - Easily-confused shapes (บ/ป, ด/ค, ผ/ฝ/พ/ฟ, ถ/ภ ...) introduced well apart.
 *  - Rare letters last.
 *
 * Fields:
 *  id       the character itself (unique key, used for saved progress)
 *  type     "consonant" | "vowel"
 *  glyph    how it is displayed (vowels use ◌ to show where the consonant goes)
 *  sound    sound at the START of a syllable (learner romanisation)
 *  hint     English keyword / description, to tell same-sound letters apart
 *  emoji    picture of the keyword (optional)
 *  thai     the letter's Thai name (spoken by the speaker button)
 *  roman    romanised letter name
 *  cls      consonant class: "mid" | "high" | "low" (needed later for tones)
 */
window.THAI_LETTERS = [
  { id: "ก", type: "consonant", glyph: "ก", sound: "g",  hint: "chicken", emoji: "🐔", thai: "กอ ไก่",   roman: "gor gài",     cls: "mid" },
  { id: "น", type: "consonant", glyph: "น", sound: "n",  hint: "mouse",   emoji: "🐭", thai: "นอ หนู",   roman: "nor nǔu",     cls: "low" },
  { id: "ม", type: "consonant", glyph: "ม", sound: "m",  hint: "horse",   emoji: "🐴", thai: "มอ ม้า",   roman: "mor máa",     cls: "low" },
  { id: "ร", type: "consonant", glyph: "ร", sound: "r",  hint: "boat",    emoji: "🚣", thai: "รอ เรือ",  roman: "ror ruea",    cls: "low" },
  { id: "า", type: "vowel", glyph: "◌า", sound: "aa", hint: "long a, as in 'father'", thai: "สระ อา", roman: "sà-rà aa" },
  { id: "อ", type: "consonant", glyph: "อ", sound: "(silent)", hint: "basin", emoji: "🛁", thai: "ออ อ่าง", roman: "or àang", cls: "mid" },
  { id: "ี", type: "vowel", glyph: "◌ี", sound: "ii", hint: "long ee, as in 'see'", thai: "สระ อี", roman: "sà-rà ii" },
  { id: "ส", type: "consonant", glyph: "ส", sound: "s",  hint: "tiger",   emoji: "🐯", thai: "สอ เสือ",  roman: "sǒr sǔea",    cls: "high" },
  { id: "ต", type: "consonant", glyph: "ต", sound: "dt", hint: "turtle",  emoji: "🐢", thai: "ตอ เต่า",  roman: "dtor dtào",   cls: "mid" },
  { id: "ย", type: "consonant", glyph: "ย", sound: "y",  hint: "giant",   emoji: "👹", thai: "ยอ ยักษ์", roman: "yor yák",     cls: "low" },
  { id: "ไ", type: "vowel", glyph: "ไ◌", sound: "ai", hint: "as in 'Thai' (ไม้มลาย)", thai: "สระ ไอ ไม้มลาย", roman: "mái má-laai" },
  { id: "ล", type: "consonant", glyph: "ล", sound: "l",  hint: "monkey",  emoji: "🐒", thai: "ลอ ลิง",   roman: "lor ling",    cls: "low" },
  { id: "ด", type: "consonant", glyph: "ด", sound: "d",  hint: "child",   emoji: "🧒", thai: "ดอ เด็ก",  roman: "dor dèk",     cls: "mid" },
  { id: "เ", type: "vowel", glyph: "เ◌", sound: "ee", hint: "long ay, as in 'say'", thai: "สระ เอ", roman: "sà-rà ee" },
  { id: "ห", type: "consonant", glyph: "ห", sound: "h",  hint: "chest (box)", emoji: "📦", thai: "หอ หีบ", roman: "hǒr hìip",   cls: "high" },
  { id: "ป", type: "consonant", glyph: "ป", sound: "bp", hint: "fish",    emoji: "🐟", thai: "ปอ ปลา",   roman: "bpor bplaa",  cls: "mid" },
  { id: "ว", type: "consonant", glyph: "ว", sound: "w",  hint: "ring",    emoji: "💍", thai: "วอ แหวน",  roman: "wor wǎen",    cls: "low" },
  { id: "ุ", type: "vowel", glyph: "◌ุ", sound: "u", hint: "short oo, as in 'put'", thai: "สระ อุ", roman: "sà-rà ù" },
  { id: "ง", type: "consonant", glyph: "ง", sound: "ng", hint: "snake",   emoji: "🐍", thai: "งอ งู",    roman: "ngor nguu",   cls: "low" },
  { id: "ข", type: "consonant", glyph: "ข", sound: "kh", hint: "egg",     emoji: "🥚", thai: "ขอ ไข่",   roman: "khǒr khài",   cls: "high" },
  { id: "ะ", type: "vowel", glyph: "◌ะ", sound: "a", hint: "short a, as in 'cut'", thai: "สระ อะ", roman: "sà-rà à" },
  { id: "บ", type: "consonant", glyph: "บ", sound: "b",  hint: "leaf",    emoji: "🍃", thai: "บอ ใบไม้", roman: "bor bai-máai", cls: "mid" },
  { id: "ท", type: "consonant", glyph: "ท", sound: "th", hint: "soldier", emoji: "💂", thai: "ทอ ทหาร",  roman: "thor thá-hǎan", cls: "low" },
  { id: "จ", type: "consonant", glyph: "จ", sound: "j",  hint: "plate",   emoji: "🍽️", thai: "จอ จาน",   roman: "jor jaan",    cls: "mid" },
  { id: "แ", type: "vowel", glyph: "แ◌", sound: "ae", hint: "long a, as in 'cat'", thai: "สระ แอ", roman: "sà-rà ae" },
  { id: "ค", type: "consonant", glyph: "ค", sound: "kh", hint: "buffalo", emoji: "🐃", thai: "คอ ควาย",  roman: "khor khwaai", cls: "low" },
  { id: "ช", type: "consonant", glyph: "ช", sound: "ch", hint: "elephant", emoji: "🐘", thai: "ชอ ช้าง", roman: "chor cháang", cls: "low" },
  { id: "ู", type: "vowel", glyph: "◌ู", sound: "uu", hint: "long oo, as in 'food'", thai: "สระ อู", roman: "sà-rà uu" },
  { id: "พ", type: "consonant", glyph: "พ", sound: "ph", hint: "offering tray", emoji: "🏺", thai: "พอ พาน", roman: "phor phaan", cls: "low" },
  { id: "โ", type: "vowel", glyph: "โ◌", sound: "oo", hint: "long o, as in 'go'", thai: "สระ โอ", roman: "sà-rà oo" },
  { id: "ถ", type: "consonant", glyph: "ถ", sound: "th", hint: "bag",     emoji: "👜", thai: "ถอ ถุง",   roman: "thǒr thǔng",  cls: "high" },
  { id: "ิ", type: "vowel", glyph: "◌ิ", sound: "i", hint: "short i, as in 'sit'", thai: "สระ อิ", roman: "sà-rà ì" },
  { id: "ผ", type: "consonant", glyph: "ผ", sound: "ph", hint: "bee",     emoji: "🐝", thai: "ผอ ผึ้ง",  roman: "phǒr phûeng", cls: "high" },
  { id: "ซ", type: "consonant", glyph: "ซ", sound: "s",  hint: "chain",   emoji: "⛓️", thai: "ซอ โซ่",   roman: "sor sôo",     cls: "low" },
  { id: "ำ", type: "vowel", glyph: "◌ำ", sound: "am", hint: "as in 'mum'", thai: "สระ อำ", roman: "sà-rà am" },
  { id: "ฟ", type: "consonant", glyph: "ฟ", sound: "f",  hint: "teeth",   emoji: "🦷", thai: "ฟอ ฟัน",   roman: "for fan",     cls: "low" },
  { id: "ื", type: "vowel", glyph: "◌ื", sound: "ue", hint: "'ee' with unrounded lips, tongue pulled back", thai: "สระ อือ", roman: "sà-rà ue" },
  { id: "ฉ", type: "consonant", glyph: "ฉ", sound: "ch", hint: "cymbals", emoji: "🥁", thai: "ฉอ ฉิ่ง",  roman: "chǒr chìng",  cls: "high" },
  { id: "ั", type: "vowel", glyph: "◌ั", sound: "a", hint: "short a inside a syllable (ไม้หันอากาศ)", thai: "ไม้หันอากาศ", roman: "mái hǎn-aa-gàat" },
  { id: "ฮ", type: "consonant", glyph: "ฮ", sound: "h",  hint: "owl",     emoji: "🦉", thai: "ฮอ นกฮูก", roman: "hor nók-hûuk", cls: "low" },
  { id: "ฝ", type: "consonant", glyph: "ฝ", sound: "f",  hint: "lid",     emoji: "🫙", thai: "ฝอ ฝา",    roman: "fǒr fǎa",     cls: "high" },
  { id: "ญ", type: "consonant", glyph: "ญ", sound: "y",  hint: "woman",   emoji: "👩", thai: "ญอ หญิง",  roman: "yor yǐng",    cls: "low" },
  { id: "ภ", type: "consonant", glyph: "ภ", sound: "ph", hint: "junk (sailing ship)", emoji: "⛵", thai: "ภอ สำเภา", roman: "phor sǎm-phao", cls: "low" },
  { id: "ใ", type: "vowel", glyph: "ใ◌", sound: "ai", hint: "same sound as ไ, used in only 20 words (ไม้ม้วน)", thai: "สระ ใอ ไม้ม้วน", roman: "mái múan" },
  { id: "ศ", type: "consonant", glyph: "ศ", sound: "s",  hint: "pavilion", emoji: "🛖", thai: "ศอ ศาลา", roman: "sǒr sǎa-laa",  cls: "high" },
  { id: "ธ", type: "consonant", glyph: "ธ", sound: "th", hint: "flag",    emoji: "🚩", thai: "ธอ ธง",    roman: "thor thong",  cls: "low" },
  { id: "ษ", type: "consonant", glyph: "ษ", sound: "s",  hint: "hermit",  emoji: "🧙", thai: "ษอ ฤๅษี",  roman: "sǒr rue-sǐi", cls: "high" },
  { id: "ณ", type: "consonant", glyph: "ณ", sound: "n",  hint: "novice monk", emoji: "🧘", thai: "ณอ เณร", roman: "nor neen",  cls: "low" },
  { id: "ฆ", type: "consonant", glyph: "ฆ", sound: "kh", hint: "temple bell", emoji: "🔔", thai: "ฆอ ระฆัง", roman: "khor rá-khang", cls: "low" },
  { id: "ฐ", type: "consonant", glyph: "ฐ", sound: "th", hint: "pedestal", emoji: "🗿", thai: "ฐอ ฐาน",  roman: "thǒr thǎan",  cls: "high" },
  { id: "ฎ", type: "consonant", glyph: "ฎ", sound: "d",  hint: "dancer's headdress", emoji: "👑", thai: "ฎอ ชฎา", roman: "dor chá-daa", cls: "mid" },
  { id: "ฏ", type: "consonant", glyph: "ฏ", sound: "dt", hint: "goad (spear)", emoji: "🔱", thai: "ฏอ ปฏัก", roman: "dtor bpà-dtàk", cls: "mid" },
  { id: "ฒ", type: "consonant", glyph: "ฒ", sound: "th", hint: "old man", emoji: "👴", thai: "ฒอ ผู้เฒ่า", roman: "thor phûu-thâo", cls: "low" },
  { id: "ฑ", type: "consonant", glyph: "ฑ", sound: "th", hint: "Montho (a queen in the Ramakien)", emoji: "👸", thai: "ฑอ มณโฑ", roman: "thor mon-thoo", cls: "low" },
  { id: "ฌ", type: "consonant", glyph: "ฌ", sound: "ch", hint: "tree",    emoji: "🌳", thai: "ฌอ เฌอ",  roman: "chor choe",   cls: "low" }
];

/* Groups of letters learners commonly mix up. Used to pick harder wrong answers. */
window.THAI_CONFUSABLES = [
  ["บ", "ป", "ษ"], ["ด", "ค", "ต", "ศ", "ฅ"], ["ถ", "ภ", "ก"], ["ผ", "ฝ", "พ", "ฟ"],
  ["ข", "ช", "ซ"], ["ท", "ห", "ฑ", "ม"], ["น", "ม", "ห"], ["ว", "ร", "ธ"], ["อ", "ฮ", "อ"],
  ["ฎ", "ฏ", "ฐ", "ร"], ["ล", "ส", "ฬ"], ["ง", "ว"], ["ย", "ญ", "ฆ"], ["ณ", "ฌ", "ญ"],
  ["ี", "ิ", "ื"], ["ุ", "ู"], ["ไ", "ใ", "โ"], ["เ", "แ"], ["ะ", "ำ", "ั"]
];
