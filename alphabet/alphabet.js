/*
 * Thai alphabet trainer: a small set of letters that grows slowly, with each
 * letter practised in several different ways ("skills") before more are added.
 *
 * SKILLS (each letter climbs this ladder, easiest to hardest):
 *   sound    see the letter      -> choose its sound            (recognition)
 *   name     letter <-> its Thai name (mor máa), either direction (the name, not the English hook)
 *   spot     find every copy of the letter in a grid of look-alikes,
 *            drawn in different fonts (looped, loopless, serif)   (visual discrimination)
 *   trace    draw the letter over a faint guide                  (motor memory of the shape)
 *   recall   given the sound only -> choose the letter          (sound-to-letter recall)
 *   say      see the letter, say its Thai name aloud, then self-check (spoken production)
 *   write    given sound + Thai name -> draw the letter, no guide (full production)
 *
 * The keyword picture and its English meaning (🐴 ม้า máa = "horse") are only a memory HOOK.
 * They are shown small, next to the Thai keyword, and FADE OUT once the Thai name is secure.
 * No question ever asks for the English, so the English never becomes the thing you remember.
 *   listen   hear the name only    -> choose the letter          (listening; only if
 *                                                                  the device has a Thai voice)
 * Plus READ: once a few letters are secure, you decode simple syllables (มา = maa).
 *
 * A skill UNLOCKS for a letter when the skill before it is secure.
 * A skill is SECURE when answered correctly SECURE_STREAK times in a row.
 * A letter is SECURE when all its skills are secure.
 *
 * A NEW LETTER is added only when ALL of these hold:
 *   - every letter you have is secure in every skill
 *   - recent accuracy (last WINDOW answers) >= ADVANCE_ACCURACY
 *   - at least MIN_TURNS_BETWEEN_NEW answers since the last new letter
 *
 * Every (letter, skill) pair is scheduled separately with spaced repetition:
 * correct answers push it further away, a wrong answer brings it back soon.
 */
(function () {
  "use strict";

  const LETTERS = window.THAI_LETTERS;
  const BY_ID = Object.fromEntries(LETTERS.map((l) => [l.id, l]));
  const CONFUSABLES = window.THAI_CONFUSABLES;

  // ---------- Tuning ----------
  const START_SIZE = 4;
  const SECURE_STREAK = 2;
  const STRONG_STREAK = 4;
  const WINDOW = 15;
  const MIN_ANSWERS_BEFORE_ADVANCE = 10;
  const ADVANCE_ACCURACY = 0.85;
  const MIN_TURNS_BETWEEN_NEW = 8;
  const INTERVALS = [2, 4, 7, 12, 20, 35]; // turns until due again, indexed by streak
  const READ_EVERY = 6;                    // roughly how often a syllable-reading question appears
  const STORE_KEY = "thai-turbo.alphabet.v2";
  const OLD_STORE_KEY = "thai-turbo.alphabet.v1";

  const SKILL_ORDER = ["sound", "name", "spot", "trace", "recall", "say", "write", "listen"];
  const SKILL_LABEL = {
    sound: "Letter → sound",
    name: "Letter ↔ Thai name",
    spot: "Spot it",
    trace: "Trace it",
    recall: "Sound → letter",
    say: "Say it aloud",
    write: "Write from memory",
    listen: "Listen → letter",
    read: "Read a syllable",
  };

  // Syllable reading uses only long / live vowels with mid- or low-class consonants,
  // which always gives a MID tone, so no tone marks are needed in the romanisation.
  const READ_VOWELS = ["า", "ี", "ู", "เ", "แ", "โ", "ไ", "ำ"];
  const VOWEL_BEFORE = ["เ", "แ", "โ", "ไ", "ใ"];
  const WORDS = {
    "มา": "come", "นา": "rice field", "ตา": "eye", "ยา": "medicine", "ลา": "donkey; to take leave",
    "กา": "crow; kettle", "ดี": "good", "ปี": "year", "มี": "have", "ตี": "hit", "ดู": "look",
    "งู": "snake", "ปู": "crab", "รู": "hole", "ไป": "go", "ไว": "quick", "โต": "big",
    "แก": "you (very informal)", "เท": "pour", "ทำ": "do; make", "จำ": "remember",
    "ดำ": "black", "รำ": "(Thai) dance", "นำ": "lead",
    "ชา": "tea", "ทา": "apply (paint, cream)", "ปา": "throw",
  };

  const FONTS = ["f-looped", "f-loopless", "f-serif"];

  const $ = (id) => document.getElementById(id);
  const stage = $("stage");

  // ---------- Saved state ----------
  function freshState() {
    return { introduced: [], cards: {}, turn: 0, history: [], lastNewTurn: 0, readDue: 0, welcomed: false };
  }
  function blankSkill(turn) {
    return { streak: 0, due: turn, seen: 0, right: 0, lastWrong: false };
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign(freshState(), JSON.parse(raw));
      // Upgrade progress from the first version: keep the letters you'd met,
      // carry over your "letter -> sound" streak, everything else starts fresh.
      const old = localStorage.getItem(OLD_STORE_KEY);
      if (old) {
        const o = JSON.parse(old);
        const s = freshState();
        s.welcomed = true;
        s.introduced = o.introduced || [];
        s.turn = o.turn || 0;
        s.lastNewTurn = s.turn;
        s.introduced.forEach((id) => {
          const sk = blankSkill(s.turn);
          sk.streak = Math.min((o.cards[id] || {}).streak || 0, SECURE_STREAK);
          s.cards[id] = { skills: { sound: sk } };
        });
        return s;
      }
    } catch (e) { /* storage unavailable: start fresh */ }
    return freshState();
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  let state = load();
  let pendingIntros = [];
  let forcedNext = null;
  let lastId = null;
  let busy = false;
  let started = false; // true once start() has run; guards code that can fire early (voice loading)

  // ---------- Speech ----------
  let thaiVoice = null;
  function findVoice() {
    if (!("speechSynthesis" in window)) return;
    thaiVoice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith("th")) || null;
    document.querySelectorAll(".speak").forEach((b) => (b.hidden = !thaiVoice));
    // Voices can load before the rest of this file has been set up, so only redraw once started.
    if (started) renderProgress();
  }
  if ("speechSynthesis" in window) {
    findVoice();
    speechSynthesis.addEventListener("voiceschanged", findVoice);
  }
  function speak(text) {
    if (!thaiVoice || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = thaiVoice;
    u.lang = thaiVoice.lang;
    u.rate = 0.8;
    speechSynthesis.speak(u);
  }
  function speakButton(text, label) {
    return `<button class="speak" type="button" data-say="${text}" aria-label="${label || "Hear it"}" ${thaiVoice ? "" : "hidden"}>🔊</button>`;
  }
  function wireSpeak() {
    stage.querySelectorAll(".speak").forEach((b) => (b.onclick = () => speak(b.dataset.say)));
  }

  // ---------- Helpers ----------
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const recent = () => state.history.slice(-WINDOW);
  const accuracy = () => {
    const r = recent();
    return r.length ? r.filter(Boolean).length / r.length : null;
  };
  // What to REMEMBER is the Thai name (romanised, e.g. "mor máa"). For vowels, the sound description.
  const nameLine = (l) => (l.type === "vowel" ? l.hint : l.roman);
  // The memory hook: picture + Thai keyword, with the English meaning in small print.
  function hookHtml(l) {
    if (l.type === "vowel") return `<p class="explain">${l.hint}</p>`;
    const kwThai = l.thai.split(" ").slice(1).join(" ");
    const kwRoman = l.roman.split(" ").slice(1).join(" ");
    return `<p class="hook">${l.emoji || ""} <span lang="th">${kwThai}</span> ${kwRoman} <span class="gloss">means "${l.hint}"</span></p>`;
  }
  // The hook fades once the Thai name is secure.
  const showHook = (id) => BY_ID[id].type === "vowel" || !isSecureSkill(id, "name");

  function classPill(l) {
    if (l.type === "vowel") return `<span class="pill pill-vowel">Vowel</span>`;
    return `<span class="pill pill-${l.cls}">${l.cls[0].toUpperCase() + l.cls.slice(1)} class</span>`;
  }

  // ---------- Skill model ----------
  function skillsFor(id) {
    const l = BY_ID[id];
    return SKILL_ORDER.filter((s) => !(s === "name" && l.type === "vowel") && !(s === "listen" && !thaiVoice));
  }
  function skill(id, s) {
    const c = state.cards[id];
    if (!c.skills[s]) c.skills[s] = blankSkill(state.turn);
    return c.skills[s];
  }
  const isSecureSkill = (id, s) => skill(id, s).streak >= SECURE_STREAK;
  function unlockedSkills(id) {
    const out = [];
    for (const s of skillsFor(id)) {
      out.push(s);
      if (!isSecureSkill(id, s)) break;
    }
    return out;
  }
  const isSecure = (id) => skillsFor(id).every((s) => isSecureSkill(id, s));
  function letterState(id) {
    const ss = skillsFor(id);
    const c = state.cards[id].skills;
    if (ss.some((s) => c[s] && c[s].lastWrong)) return "weak";
    if (!isSecure(id)) return "learning";
    if (ss.every((s) => skill(id, s).streak >= STRONG_STREAK)) return "strong";
    return "secure";
  }

  // ---------- Progress display ----------
  function renderProgress() {
    $("stat-learned").textContent = state.introduced.length;
    $("stat-total").textContent = LETTERS.length;
    const acc = accuracy();
    $("stat-acc").textContent = acc === null ? "–" : Math.round(acc * 100) + "%";
    $("strip").innerHTML = state.introduced
      .map((id) => {
        const l = BY_ID[id];
        const done = skillsFor(id).filter((s) => isSecureSkill(id, s)).length;
        return `<button class="chip" type="button" data-id="${id}" data-state="${letterState(id)}"
                 title="${l.roman}: ${done}/${skillsFor(id).length} skills secure">${l.glyph}</button>`;
      })
      .join("");
    $("strip").querySelectorAll(".chip").forEach((b) => (b.onclick = () => { if (!busy) showIntro(b.dataset.id, "review"); }));
    $("unlock").innerHTML = unlockHint();
  }

  function unlockHint() {
    if (!nextUnintroduced()) return "All letters unlocked. Keep practising to make them strong.";
    const secure = state.introduced.filter(isSecure).length;
    const total = state.introduced.length;
    const acc = accuracy();
    const parts = [
      `${secure === total ? "✓" : "○"} letters secure ${secure}/${total}`,
      `${acc !== null && acc >= ADVANCE_ACCURACY && recent().length >= MIN_ANSWERS_BEFORE_ADVANCE ? "✓" : "○"} accuracy ≥ ${Math.round(ADVANCE_ACCURACY * 100)}%`,
    ];
    return `Next letter when: ${parts.join(" · ")}`;
  }

  // ---------- Introducing letters ----------
  function introduce(id) {
    state.introduced.push(id);
    state.cards[id] = { skills: {} };
    skill(id, "sound");
    state.lastNewTurn = state.turn;
    save();
  }
  const nextUnintroduced = () => LETTERS.find((l) => !state.introduced.includes(l.id));
  function shouldAdvance() {
    if (!nextUnintroduced()) return false;
    if (state.turn - state.lastNewTurn < MIN_TURNS_BETWEEN_NEW) return false;
    if (recent().length < MIN_ANSWERS_BEFORE_ADVANCE) return false;
    if (accuracy() < ADVANCE_ACCURACY) return false;
    return state.introduced.every(isSecure);
  }

  // ---------- Syllable reading ----------
  function syllable(c, v) {
    const text = VOWEL_BEFORE.includes(v.id) ? v.id + c.id : c.id + v.id;
    const roman = (c.sound === "(silent)" ? "" : c.sound) + v.sound;
    return { text, roman, c, v };
  }
  function readPool() {
    const cons = state.introduced.filter((id) => BY_ID[id].type === "consonant" && BY_ID[id].cls !== "high" && isSecure(id)).map((id) => BY_ID[id]);
    const vows = state.introduced.filter((id) => READ_VOWELS.includes(id) && isSecure(id)).map((id) => BY_ID[id]);
    const all = [];
    cons.forEach((c) => vows.forEach((v) => all.push(syllable(c, v))));
    // drop duplicates by romanisation (e.g. two letters with the same sound)
    const seen = new Set();
    return all.filter((s) => (seen.has(s.roman) ? false : seen.add(s.roman)));
  }
  const readAvailable = () => readPool().length >= 4;

  // ---------- Choosing what to ask ----------
  function pickItem() {
    if (forcedNext) {
      const f = forcedNext;
      forcedNext = null;
      return f;
    }
    let items = [];
    state.introduced.forEach((id) => unlockedSkills(id).forEach((s) => items.push({ id, skill: s, due: skill(id, s).due })));
    if (readAvailable()) items.push({ id: null, skill: "read", due: state.readDue });
    if (items.length > 1) {
      const filtered = items.filter((it) => it.id !== lastId || it.id === null);
      if (filtered.length) items = filtered;
    }
    return shuffle(items).sort((a, b) => a.due - b.due)[0];
  }

  function next() {
    busy = false;
    renderProgress();
    if (pendingIntros.length) return showIntro(pendingIntros.shift(), "starter");
    if (shouldAdvance()) {
      const l = nextUnintroduced();
      introduce(l.id);
      forcedNext = { id: l.id, skill: "sound" };
      renderProgress();
      return showIntro(l.id, "new");
    }
    const it = pickItem();
    ({ sound: askSound, name: askName, spot: askSpot, trace: askTrace, recall: askRecall, say: askSay, write: askWrite, listen: askListen, read: askRead })[it.skill](it.id);
  }

  // ---------- Recording an answer ----------
  function record(id, s, correct) {
    state.turn += 1;
    state.history.push(correct);
    if (state.history.length > 60) state.history = state.history.slice(-60);
    if (s === "read") {
      state.readDue = state.turn + (correct ? READ_EVERY : 3);
    } else {
      const k = skill(id, s);
      k.seen += 1;
      k.lastWrong = !correct;
      k.prevStreak = k.streak;
      if (correct) {
        k.right += 1;
        k.streak += 1;
        k.due = state.turn + INTERVALS[Math.min(k.streak, INTERVALS.length - 1)];
      } else {
        k.streak = 0;
        k.due = state.turn + 2;
      }
      lastId = id;
    }
    save();
    renderProgress();
  }

  // ---------- Distractors ----------
  function distractors(target, count, opts) {
    opts = opts || {};
    let pool = state.introduced.filter((id) => id !== target.id);
    if (opts.uniqueSound) pool = pool.filter((id) => BY_ID[id].sound !== target.sound);
    if (opts.consonantsOnly) pool = pool.filter((id) => BY_ID[id].type === "consonant");
    const confusable = new Set(CONFUSABLES.filter((g) => g.includes(target.id)).flat());
    const same = pool.filter((id) => BY_ID[id].type === target.type);
    const ordered = [
      ...shuffle(same.filter((id) => confusable.has(id))),
      ...shuffle(same.filter((id) => !confusable.has(id))),
      ...shuffle(pool.filter((id) => BY_ID[id].type !== target.type)),
    ];
    // Sound options must not repeat a sound already on screen.
    const out = [];
    const sounds = new Set([target.sound]);
    for (const id of ordered) {
      if (out.length >= count) break;
      if (opts.uniqueSound && sounds.has(BY_ID[id].sound)) continue;
      sounds.add(BY_ID[id].sound);
      out.push(id);
    }
    return out;
  }

  // ---------- Shared multiple-choice renderer ----------
  function askChoice({ id, skillName, promptHtml, options, optionHtml, sayOnShow, glyphFont }) {
    const opts = shuffle(options);
    stage.innerHTML = `
      <p class="skill-tag">${SKILL_LABEL[skillName]}</p>
      ${promptHtml}
      <div class="options">${opts
        .map((oid, i) => `<button class="opt" type="button" data-id="${oid}" aria-keyshortcuts="${i + 1}">${optionHtml(BY_ID[oid] || oid)}</button>`)
        .join("")}</div>
      <div id="after"></div>`;
    stage.dataset.answer = id; // used by automated tests
    wireSpeak();
    if (sayOnShow) speak(sayOnShow);
    stage.querySelectorAll(".opt").forEach((b) => (b.onclick = () => choose(b)));

    function choose(btn) {
      if (busy) return;
      busy = true;
      const correct = btn.dataset.id === id;
      record(id, skillName, correct);
      stage.querySelectorAll(".opt").forEach((b) => {
        b.disabled = true;
        if (b.dataset.id === id) b.classList.add("correct");
        else if (b === btn) b.classList.add("wrong");
      });
      showLetterFeedback(BY_ID[id], correct);
    }
  }

  function showLetterFeedback(l, correct) {
    const verdict = correct
      ? `<p class="verdict good">✓ Correct</p>`
      : `<p class="verdict bad">✗ Not quite. The answer is ${l.glyph}: ${l.sound}, ${l.roman}</p>`;
    $("after").innerHTML = `
      ${verdict}
      <div class="name-line">
        <span class="glyph-sm" lang="th">${l.glyph}</span>
        <span class="name-th" lang="th">${l.thai}</span>
        <span class="name-roman">${l.roman}</span>
        ${speakButton(l.thai)}
      </div>
      ${showHook(l.id) && l.type !== "vowel" ? hookHtml(l) : ""}
      <button class="primary" id="go">Next</button>`;
    wireSpeak();
    speak(l.thai);
    $("go").onclick = next;
    $("go").focus();
  }

  // ---------- Question types ----------
  // 1. Letter -> sound. Options show the sound only; letters sharing a sound are never shown together.
  function askSound(id) {
    const l = BY_ID[id];
    // Once fairly secure, the letter may appear in a loopless or serif font, like real signs.
    const font = skill(id, "sound").streak >= SECURE_STREAK ? pickOne(FONTS) : "f-looped";
    askChoice({
      id, skillName: "sound",
      promptHtml: `<p class="prompt-q">What sound does this make?</p><p class="glyph ${font}" lang="th">${l.glyph}</p>`,
      options: [id, ...distractors(l, 3, { uniqueSound: true })],
      optionHtml: (o) => `<span class="opt-sound">${o.sound}</span>`,
    });
  }

  // 2. Letter <-> Thai name (consonants only), randomly in either direction. No pictures, no English.
  function askName(id) {
    const l = BY_ID[id];
    const others = distractors(l, 3, { consonantsOnly: true });
    if (Math.random() < 0.5) {
      askChoice({
        id, skillName: "name",
        promptHtml: `<p class="prompt-q">What is this letter called?</p><p class="glyph" lang="th">${l.glyph}</p>`,
        options: [id, ...others],
        optionHtml: (o) => `<span class="opt-sound opt-name">${o.roman}</span>`,
      });
    } else {
      askChoice({
        id, skillName: "name",
        promptHtml: `<p class="prompt-q">Which letter is called</p>
                     <div class="name-line"><span class="sound-big">${l.roman}</span>${speakButton(l.thai)}</div>`,
        options: [id, ...others],
        optionHtml: (o) => `<span class="opt-glyph" lang="th">${o.glyph}</span>`,
        sayOnShow: l.thai,
      });
    }
  }

  // 3. Sound only -> letter. Letters sharing the sound are never options together, so the sound is enough.
  function askRecall(id) {
    const l = BY_ID[id];
    askChoice({
      id, skillName: "recall",
      promptHtml: `<p class="prompt-q">Which letter makes this sound?</p>
                   <p class="sound-big">${l.sound}</p>`,
      options: [id, ...distractors(l, 3, { uniqueSound: true })],
      optionHtml: (o) => `<span class="opt-glyph" lang="th">${o.glyph}</span>`,
    });
  }

  // 4. Audio only -> letter.
  function askListen(id) {
    const l = BY_ID[id];
    askChoice({
      id, skillName: "listen",
      promptHtml: `<p class="prompt-q">Listen. Which letter is it?</p>
                   <p class="listen-wrap">${speakButton(l.thai, "Play again").replace('class="speak"', 'class="speak speak-big"')}</p>`,
      options: [id, ...distractors(l, 3)],
      optionHtml: (o) => `<span class="opt-glyph" lang="th">${o.glyph}</span>`,
      sayOnShow: l.thai,
    });
  }

  // 5. Spot every copy of the letter in a grid of look-alikes, in mixed fonts.
  function askSpot(id) {
    const l = BY_ID[id];
    const targets = state.introduced.length >= 6 ? 3 : 2;
    const others = distractors(l, 6);
    const fillers = [];
    for (let i = 0; fillers.length < 9 - targets; i++) fillers.push(others[i % others.length]);
    const tiles = shuffle([...Array(targets).fill(id), ...fillers]).map((tid, i) => ({ tid, i, font: FONTS[i % 3] }));
    const tileFonts = shuffle(tiles.map((t) => t.font));
    tiles.forEach((t, i) => (t.font = tileFonts[i]));

    stage.innerHTML = `
      <p class="skill-tag">${SKILL_LABEL.spot}</p>
      <p class="prompt-q">Tap <strong>every</strong> <span class="inline-glyph" lang="th">${l.glyph}</span>. Some are in different fonts.</p>
      <div class="spot-grid">${tiles
        .map((t) => `<button class="tile ${t.font}" type="button" lang="th" data-id="${t.tid}" aria-pressed="false">${BY_ID[t.tid].glyph}</button>`)
        .join("")}</div>
      <button class="primary" id="check">Check</button>
      <div id="after"></div>`;
    stage.dataset.answer = id;
    stage.querySelectorAll(".tile").forEach((b) => (b.onclick = () => {
      if (busy) return;
      b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
    }));
    $("check").onclick = () => {
      if (busy) return;
      busy = true;
      let correct = true;
      stage.querySelectorAll(".tile").forEach((b) => {
        const picked = b.getAttribute("aria-pressed") === "true";
        const isT = b.dataset.id === id;
        b.disabled = true;
        if (isT && picked) b.classList.add("correct");
        else if (isT && !picked) { b.classList.add("missed"); correct = false; }
        else if (!isT && picked) { b.classList.add("wrong"); correct = false; }
      });
      $("check").remove();
      record(id, "spot", correct);
      showLetterFeedback(l, correct);
    };
  }

  // 6. Read a syllable (consonant + vowel), choose its pronunciation.
  function askRead() {
    const pool = readPool();
    const target = pickOne(pool);
    // Prefer distractors sharing the consonant or the vowel: they test real decoding.
    const near = shuffle(pool.filter((s) => s !== target && (s.c === target.c || s.v === target.v)));
    const far = shuffle(pool.filter((s) => s !== target && !near.includes(s)));
    const options = shuffle([target, ...[...near, ...far].slice(0, 3)]);
    const meaning = WORDS[target.text];

    stage.innerHTML = `
      <p class="skill-tag">${SKILL_LABEL.read}</p>
      <p class="prompt-q">How do you say this?</p>
      <p class="glyph" lang="th">${target.text}</p>
      <div class="options">${options
        .map((s, i) => `<button class="opt" type="button" data-r="${s.roman}" aria-keyshortcuts="${i + 1}"><span class="opt-sound">${s.roman}</span></button>`)
        .join("")}</div>
      <div id="after"></div>`;
    stage.dataset.answer = target.roman;
    stage.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
      if (busy) return;
      busy = true;
      const correct = b.dataset.r === target.roman;
      record(null, "read", correct);
      stage.querySelectorAll(".opt").forEach((x) => {
        x.disabled = true;
        if (x.dataset.r === target.roman) x.classList.add("correct");
        else if (x === b) x.classList.add("wrong");
      });
      const vowelPos = VOWEL_BEFORE.includes(target.v.id)
        ? `<p class="explain">Notice: ${target.v.glyph} is <strong>written before</strong> the consonant but <strong>said after</strong> it.</p>`
        : "";
      $("after").innerHTML = `
        <p class="verdict ${correct ? "good" : "bad"}">${correct ? "✓ Correct" : "✗ Not quite"}</p>
        <div class="name-line">
          <span class="glyph-sm" lang="th">${target.text}</span>
          <span class="name-roman">= ${target.c.glyph} ${target.c.sound} + ${target.v.glyph} ${target.v.sound} → <strong>${target.roman}</strong></span>
          ${speakButton(target.text)}
        </div>
        ${meaning ? `<p class="meaning">It's a real word: <strong>${meaning}</strong></p>` : ""}
        ${vowelPos}
        <button class="primary" id="go">Next</button>`;
      wireSpeak();
      speak(target.text);
      $("go").onclick = next;
      $("go").focus();
    }));
  }


  // 6. Say it aloud: see the letter, say its Thai name out loud, reveal, then mark yourself honestly.
  //    Producing the name (not just recognising it) is what makes it stick.
  function askSay(id) {
    const l = BY_ID[id];
    const font = skill(id, "say").streak >= SECURE_STREAK ? pickOne(FONTS) : "f-looped";
    stage.innerHTML = `
      <p class="skill-tag">${SKILL_LABEL.say}</p>
      <p class="prompt-q">Say its Thai name <strong>out loud</strong>, then check.</p>
      <p class="glyph ${font}" lang="th">${l.glyph}</p>
      <button class="primary" id="reveal">Show answer</button>
      <div id="after"></div>`;
    stage.dataset.answer = id;
    $("reveal").focus();
    $("reveal").onclick = () => {
      $("reveal").remove();
      $("after").innerHTML = `
        <p class="sound-big">${l.sound}</p>
        <div class="name-line">
          <span class="name-th" lang="th">${l.thai}</span>
          <span class="name-roman">${l.roman}</span>
          ${speakButton(l.thai)}
        </div>
        <p class="prompt-q">Did you say it right?</p>
        <div class="options">
          <button class="opt" type="button" id="said-yes" aria-keyshortcuts="1"><span class="opt-sound">✓ Yes</span></button>
          <button class="opt" type="button" id="said-no" aria-keyshortcuts="2"><span class="opt-sound">✗ No</span></button>
        </div>`;
      wireSpeak();
      speak(l.thai);
      const mark = (correct) => {
        if (busy) return;
        busy = true;
        record(id, "say", correct);
        next();
      };
      $("said-yes").onclick = () => mark(true);
      $("said-no").onclick = () => mark(false);
    };
  }

  // 7 & 8. Draw the letter: TRACE over a faint guide, or WRITE from memory with no guide.
  function askTrace(id) { askDraw(id, "trace"); }
  function askWrite(id) { askDraw(id, "write"); }

  function askDraw(id, mode) {
    const l = BY_ID[id];
    const vowelTip = l.type === "vowel"
      ? `<p class="explain small">Draw only the vowel. The faint อ shows where the consonant goes.</p>` : "";
    const prompt = mode === "trace"
      ? `<p class="prompt-q">Trace <span class="inline-glyph" lang="th">${l.glyph}</span> (${l.sound}, ${nameLine(l)})</p>
         <p class="explain small">Tip: most Thai letters start at the small circle (the "head").</p>`
      : `<p class="prompt-q">Write the letter for</p>
         <p class="sound-big">${l.sound}</p>
         <div class="name-line"><span class="keyword">${nameLine(l)}</span>${l.type === "vowel" ? "" : speakButton(l.thai)}</div>`;
    stage.innerHTML = `
      <p class="skill-tag">${SKILL_LABEL[mode]}</p>
      ${prompt}
      ${vowelTip}
      <div class="pad" id="pad"></div>
      <div class="pad-actions">
        <button class="secondary" id="clear" type="button">Clear</button>
        ${mode === "write" ? `<button class="secondary" id="dunno" type="button">I don't know</button>` : ""}
      </div>
      <button class="primary" id="check" disabled>Check</button>
      <div id="after"></div>`;
    stage.dataset.answer = id;

    const css = getComputedStyle(document.documentElement);
    const colors = {
      text: css.getPropertyValue("--text").trim() || "#000",
      ink: css.getPropertyValue("--mid").trim() || "#36c",
      answer: css.getPropertyValue("--good").trim() || "#2a2",
      grid: css.getPropertyValue("--border").trim() || "#ddd",
    };
    // Wait for the Thai font so the guide and the marking use the right letter shapes.
    const ready = document.fonts && document.fonts.load ? document.fonts.load(`500 100px "Noto Sans Thai Looped"`, l.id + "อ") : Promise.resolve();
    ready.catch(() => {}).then(() => {
      const host = $("pad");
      if (!host) return;
      const pad = window.ThaiDraw.createPad(host, l, mode, colors);
      host.addEventListener("inked", () => ($("check").disabled = false));
      $("clear").onclick = () => { if (!busy) { pad.clear(); $("check").disabled = true; } };
      if ($("dunno")) $("dunno").onclick = () => finish(pad, { correct: false, gaveUp: true });
      $("check").onclick = () => finish(pad, pad.check());
    });

    function finish(pad, result) {
      if (busy) return;
      busy = true;
      pad.ink.dataset.locked = "1";
      record(id, mode, result.correct);
      pad.showAnswer();
      ["check", "clear", "dunno"].forEach((b) => $(b) && $(b).remove());
      const verdict = result.correct
        ? `<p class="verdict good">✓ Good match</p>`
        : result.gaveUp
          ? `<p class="verdict bad">Here it is. The green shape is ${l.glyph}.</p>`
          : `<p class="verdict bad">✗ Not quite. Compare your lines with the green shape.</p>`;
      // The marker can be wrong about handwriting, so the learner may overrule a "wrong".
      const overrule = !result.correct && !result.gaveUp
        ? `<button class="link-btn" id="overrule" type="button">I think mine was right</button>` : "";
      $("after").innerHTML = `
        ${verdict}
        <div class="name-line">
          <span class="glyph-sm" lang="th">${l.glyph}</span>
          <span class="name-th" lang="th">${l.thai}</span>
          <span class="name-roman">${l.roman}</span>
          ${speakButton(l.thai)}
        </div>
        ${overrule}
        <button class="primary" id="go">Next</button>`;
      wireSpeak();
      speak(l.thai);
      if ($("overrule")) $("overrule").onclick = () => {
        overruleLast(id, mode);
        $("overrule").outerHTML = `<p class="explain small">OK, counted as correct.</p>`;
      };
      $("go").onclick = next;
      $("go").focus();
    }
  }

  // Undo a wrong answer and count it as correct instead.
  function overruleLast(id, s) {
    state.history[state.history.length - 1] = true;
    const k = skill(id, s);
    k.lastWrong = false;
    k.right += 1;
    k.streak = (k.prevStreak || 0) + 1;
    k.due = state.turn + INTERVALS[Math.min(k.streak, INTERVALS.length - 1)];
    save();
    renderProgress();
  }

  // ---------- Information screens ----------
  function showWelcome() {
    stage.innerHTML = `
      <div class="welcome">
        <p class="eyebrow">Welcome</p>
        <h2>Learn Thai letters, a few at a time</h2>
        <ul>
          <li>You'll start with just <strong>${START_SIZE} letters</strong>.</li>
          <li>Each consonant has a <strong>Thai name</strong>: ก is <strong>gor gài</strong>. That name, and the sound <strong>g</strong>, are what you're learning.</li>
          <li>The name ends in a keyword (ไก่ gài means "chicken" 🐔). The picture is only a <strong>hook</strong> for the first few days. It fades away, and you're never tested on the English.</li>
          <li>You'll practise each letter in <strong>several ways</strong>: its sound, its Thai name, spotting it in different fonts, tracing it, matching sound to letter, saying it aloud, writing it from memory${thaiVoice ? ", and recognising it by ear" : ""}.</li>
          <li>A new letter appears only when <strong>every</strong> letter you have is secure in <strong>every</strong> way, and you're getting ${Math.round(ADVANCE_ACCURACY * 100)}% right.</li>
          <li>Once you know some consonants and vowels, you'll start <strong>reading real syllables</strong>.</li>
          <li>Tap any letter in the row at the top to review it. Progress is saved on this device.</li>
        </ul>
        <button class="primary" id="go">Start</button>
      </div>`;
    $("go").onclick = () => { state.welcomed = true; save(); next(); };
    $("go").focus();
  }

  function showIntro(id, mode) {
    const l = BY_ID[id];
    const eyebrow = { starter: "Your first letters", new: "New letter unlocked", review: "Review" }[mode];
    const note = l.type === "vowel"
      ? `<p class="explain">◌ marks where the consonant goes. Thai vowels can sit before, after, above or below it.</p>`
      : `<p class="explain">The class (${l.cls}) will matter later, when you learn tones. You don't need it yet.</p>`;
    const fonts = `<div class="font-row" lang="th">${FONTS.map((f) => `<span class="${f}">${l.glyph}</span>`).join("")}</div>
                   <p class="explain small">The same letter in looped, loopless and serif fonts. Signs in Bangkok often use loopless fonts.</p>`;
    let skillsHtml = "";
    if (mode === "review") {
      skillsHtml = `<ul class="skill-list">${skillsFor(id)
        .map((s) => `<li>${isSecureSkill(id, s) ? "✓" : "○"} ${SKILL_LABEL[s]}</li>`).join("")}</ul>`;
    }
    stage.innerHTML = `
      <p class="eyebrow ${mode === "review" ? "" : "new"}">${eyebrow}</p>
      <p class="glyph" lang="th">${l.glyph}</p>
      <p class="sound-big">${l.sound}</p>
      <div class="name-line name-line-big">
        <span class="name-th" lang="th">${l.thai}</span>
        <span class="name-roman">${l.roman}</span>
        ${speakButton(l.thai)}
      </div>
      ${l.type === "vowel" ? hookHtml(l) : showHook(id) || mode !== "review" ? hookHtml(l) : ""}
      ${l.type === "vowel" ? "" : `<p class="explain">Remember it as <strong>${l.roman}</strong>, not by the English word.</p>`}
      ${classPill(l)}
      ${note}
      ${fonts}
      ${skillsHtml}
      <button class="primary" id="go">${mode === "review" ? "Back to practice" : "Got it"}</button>`;
    wireSpeak();
    speak(l.thai);
    $("go").onclick = next;
    $("go").focus();
  }

  // ---------- Keyboard: 1–4 to answer ----------
  document.addEventListener("keydown", (e) => {
    const n = parseInt(e.key, 10);
    const opts = stage.querySelectorAll(".opt:not(:disabled)");
    if (n >= 1 && n <= opts.length) opts[n - 1].click();
  });

  // ---------- Reset ----------
  $("reset").onclick = () => {
    if (!confirm("Reset all alphabet progress? This can't be undone.")) return;
    state = freshState();
    try { localStorage.removeItem(STORE_KEY); localStorage.removeItem(OLD_STORE_KEY); } catch (e) { /* ignore */ }
    start();
  };

  // ---------- Start ----------
  function start() {
    started = true;
    pendingIntros = [];
    forcedNext = null;
    lastId = null;
    busy = false;
    if (state.introduced.length === 0) {
      LETTERS.slice(0, START_SIZE).forEach((l) => introduce(l.id));
      pendingIntros = state.introduced.slice();
    }
    save();
    renderProgress();
    if (!state.welcomed) showWelcome();
    else next();
  }
  start();
})();
