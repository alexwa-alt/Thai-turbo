/*
 * Thai alphabet trainer: a small, growing set of flashcards.
 *
 * How it decides what to show (the "adaptive" part):
 *  1. Start with START_SIZE letters.
 *  2. Each letter has a STREAK (correct answers in a row). Correct answers push
 *     the letter further into the future; a wrong answer resets the streak and
 *     brings the letter back after a couple of other cards (spaced repetition).
 *  3. A NEW letter is unlocked only when
 *       - recent accuracy (last WINDOW answers) is at least ADVANCE_ACCURACY, and
 *       - no more than MAX_SHAKY letters are still "shaky" (streak below 2).
 *     So the set grows quickly when you're doing well and pauses when you're not.
 *  4. Once a letter is fairly secure, it is sometimes tested the other way round
 *     (sound -> pick the letter), which is harder and builds stronger memory.
 */
(function () {
  "use strict";

  const LETTERS = window.THAI_LETTERS;
  const BY_ID = Object.fromEntries(LETTERS.map((l) => [l.id, l]));
  const CONFUSABLES = window.THAI_CONFUSABLES;

  const START_SIZE = 4;
  const WINDOW = 10;
  const MIN_ANSWERS_BEFORE_ADVANCE = 6;
  const ADVANCE_ACCURACY = 0.8;
  const MAX_SHAKY = 1;
  const MIN_TURNS_BETWEEN_NEW = 3;
  const REVERSE_FROM_STREAK = 2;
  const INTERVALS = [2, 3, 5, 9, 15, 25]; // turns until a card is due again, by streak
  const STORE_KEY = "thai-turbo.alphabet.v1";

  const $ = (id) => document.getElementById(id);
  const stage = $("stage");

  // ---------- Saved state ----------
  function freshState() {
    return { introduced: [], cards: {}, turn: 0, history: [], lastNewTurn: 0, welcomed: false };
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign(freshState(), JSON.parse(raw));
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
  let busy = false; // true while the answer feedback is showing

  // ---------- Speech (uses the device's built-in Thai voice, if it has one) ----------
  let thaiVoice = null;
  function findVoice() {
    if (!("speechSynthesis" in window)) return;
    const voices = speechSynthesis.getVoices();
    thaiVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("th")) || null;
    document.querySelectorAll(".speak").forEach((b) => (b.hidden = !thaiVoice));
  }
  if ("speechSynthesis" in window) {
    findVoice();
    speechSynthesis.addEventListener("voiceschanged", findVoice);
  }
  function speak(text) {
    if (!thaiVoice) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = thaiVoice;
    u.lang = thaiVoice.lang;
    u.rate = 0.8;
    speechSynthesis.speak(u);
  }
  function speakButton(letter) {
    return `<button class="speak" type="button" data-say="${letter.thai}" aria-label="Hear the name" ${thaiVoice ? "" : "hidden"}>🔊</button>`;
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
  const card = (id) => state.cards[id];
  const recent = () => state.history.slice(-WINDOW);
  const accuracy = () => {
    const r = recent();
    return r.length ? r.filter(Boolean).length / r.length : null;
  };
  const shakyCount = () => state.introduced.filter((id) => card(id).streak < 2).length;

  function classPill(l) {
    if (l.type === "vowel") return `<span class="pill pill-vowel">Vowel</span>`;
    return `<span class="pill pill-${l.cls}">${l.cls[0].toUpperCase() + l.cls.slice(1)} class</span>`;
  }
  function keywordLine(l) {
    return l.type === "vowel" ? l.hint : `${l.emoji || ""} ${l.hint}`.trim();
  }

  // ---------- Progress display ----------
  function renderProgress() {
    $("stat-learned").textContent = state.introduced.length;
    $("stat-total").textContent = LETTERS.length;
    const acc = accuracy();
    $("stat-acc").textContent = acc === null ? "–" : Math.round(acc * 100) + "%";
    $("strip").innerHTML = state.introduced
      .map((id) => {
        const lvl = Math.min(card(id).streak, 5);
        return `<span class="chip" data-level="${lvl}" title="${BY_ID[id].roman}">${BY_ID[id].glyph}</span>`;
      })
      .join("");
  }

  // ---------- Introducing letters ----------
  function introduce(id) {
    state.introduced.push(id);
    state.cards[id] = { streak: 0, due: state.turn, seen: 0, right: 0 };
    state.lastNewTurn = state.turn;
    save();
  }
  function nextUnintroduced() {
    return LETTERS.find((l) => !state.introduced.includes(l.id));
  }
  function shouldAdvance() {
    if (!nextUnintroduced()) return false;
    if (state.turn - state.lastNewTurn < MIN_TURNS_BETWEEN_NEW) return false;
    if (recent().length < Math.min(WINDOW, MIN_ANSWERS_BEFORE_ADVANCE)) return false;
    return accuracy() >= ADVANCE_ACCURACY && shakyCount() <= MAX_SHAKY;
  }

  // ---------- Main loop ----------
  function next() {
    busy = false;
    renderProgress();

    if (pendingIntros.length) return showIntro(pendingIntros.shift(), true);

    if (shouldAdvance()) {
      const l = nextUnintroduced();
      introduce(l.id);
      forcedNext = l.id;
      return showIntro(l.id, false);
    }

    const id = pickCard();
    const c = card(id);
    const reverse = c.streak >= REVERSE_FROM_STREAK && Math.random() < 0.5;
    showQuestion(id, reverse);
  }

  function pickCard() {
    if (forcedNext) {
      const id = forcedNext;
      forcedNext = null;
      return id;
    }
    let pool = state.introduced;
    if (pool.length > 1) pool = pool.filter((id) => id !== lastId);
    // Most overdue first; break ties randomly.
    return shuffle(pool).sort((a, b) => card(a).due - card(b).due)[0];
  }

  // ---------- Screens ----------
  function showWelcome() {
    stage.innerHTML = `
      <div class="welcome">
        <p class="eyebrow">Welcome</p>
        <h2>Learn Thai letters, a few at a time</h2>
        <ul>
          <li>You'll start with just <strong>${START_SIZE} letters</strong>.</li>
          <li>Each Thai consonant has a <strong>keyword</strong> (ก is "gor gài", <em>chicken</em> 🐔). The picture helps you remember it, and it's how Thai children learn.</li>
          <li>New letters unlock when you're getting <strong>${Math.round(ADVANCE_ACCURACY * 100)}%</strong> right and the current ones feel secure.</li>
          <li>Letters you get wrong come back sooner. Ones you know well come back less often.</li>
          <li>Your progress is saved on this device.</li>
        </ul>
        <button class="primary" id="go">Start</button>
      </div>`;
    $("go").onclick = () => {
      state.welcomed = true;
      save();
      next();
    };
    $("go").focus();
  }

  function showIntro(id, isStarter) {
    const l = BY_ID[id];
    const vowelNote =
      l.type === "vowel"
        ? `<p class="explain">◌ marks where the consonant goes. Thai vowels can sit before, after, above or below it.</p>`
        : `<p class="explain">The class (${l.cls}) will matter later, when you learn how tones work. You don't need it yet.</p>`;
    stage.innerHTML = `
      <p class="eyebrow new">${isStarter ? "Your first letters" : "New letter unlocked"}</p>
      <p class="glyph" lang="th">${l.glyph}</p>
      <p class="keyword">${keywordLine(l)}</p>
      <p class="sound-big">${l.sound}</p>
      <div class="name-line">
        <span class="name-th" lang="th">${l.thai}</span>
        <span class="name-roman">${l.roman}</span>
        ${speakButton(l)}
      </div>
      ${classPill(l)}
      ${vowelNote}
      <button class="primary" id="go">Got it</button>`;
    wireSpeak();
    speak(l.thai);
    $("go").onclick = next;
    $("go").focus();
  }

  function distractors(target, count) {
    const pool = state.introduced.filter((id) => id !== target.id);
    const sameType = pool.filter((id) => BY_ID[id].type === target.type);
    const confusable = new Set(
      CONFUSABLES.filter((g) => g.includes(target.id)).flat().filter((id) => id !== target.id)
    );
    // Order of preference: look-alikes, then same type (consonant/vowel), then anything.
    const ordered = [
      ...shuffle(sameType.filter((id) => confusable.has(id))),
      ...shuffle(sameType.filter((id) => !confusable.has(id))),
      ...shuffle(pool.filter((id) => BY_ID[id].type !== target.type)),
    ];
    // Avoid two options that would look identical (same sound AND same hint is impossible,
    // but same sound is common, which is why the hint is always shown).
    return [...new Set(ordered)].slice(0, count);
  }

  function showQuestion(id, reverse) {
    const l = BY_ID[id];
    const nOpts = Math.min(4, state.introduced.length);
    const options = shuffle([id, ...distractors(l, nOpts - 1)]);

    const prompt = reverse
      ? `<p class="prompt-q">Which letter is this?</p>
         <p class="sound-big">${l.sound}</p>
         <p class="keyword">${keywordLine(l)}</p>
         <div class="name-line"><span class="name-roman">${l.roman}</span>${speakButton(l)}</div>`
      : `<p class="prompt-q">What sound does this make?</p>
         <p class="glyph" lang="th">${l.glyph}</p>`;

    const optHtml = options
      .map((oid, i) => {
        const o = BY_ID[oid];
        const inner = reverse
          ? `<span class="opt-glyph" lang="th">${o.glyph}</span>`
          : `<span class="opt-sound">${o.sound}</span><span class="opt-hint">${keywordLine(o)}</span>`;
        return `<button class="opt" type="button" data-id="${oid}" aria-keyshortcuts="${i + 1}">${inner}</button>`;
      })
      .join("");

    stage.innerHTML = `${prompt}<div class="options">${optHtml}</div><div id="after"></div>`;
    wireSpeak();
    if (reverse) speak(l.thai);
    stage.querySelectorAll(".opt").forEach((b) => (b.onclick = () => answer(id, b.dataset.id)));
  }

  function answer(targetId, chosenId) {
    if (busy) return;
    busy = true;
    const correct = targetId === chosenId;
    const l = BY_ID[targetId];
    const c = card(targetId);

    // Update memory model
    state.turn += 1;
    state.history.push(correct);
    if (state.history.length > 50) state.history = state.history.slice(-50);
    c.seen += 1;
    if (correct) {
      c.right += 1;
      c.streak += 1;
      c.due = state.turn + INTERVALS[Math.min(c.streak, INTERVALS.length - 1)];
    } else {
      c.streak = 0;
      c.due = state.turn + 2; // see it again after a couple of other cards
    }
    lastId = targetId;
    save();
    renderProgress();

    // Show feedback
    stage.querySelectorAll(".opt").forEach((b) => {
      b.disabled = true;
      if (b.dataset.id === targetId) b.classList.add("correct");
      else if (b.dataset.id === chosenId) b.classList.add("wrong");
    });
    const verdict = correct
      ? `<p class="verdict good">✓ Correct</p>`
      : `<p class="verdict bad">✗ Not quite. It's ${l.sound} (${keywordLine(l)})</p>`;
    $("after").innerHTML = `
      ${verdict}
      <div class="name-line">
        <span class="glyph-sm" lang="th">${l.glyph}</span>
        <span class="name-th" lang="th">${l.thai}</span>
        <span class="name-roman">${l.roman}</span>
        ${speakButton(l)}
      </div>
      <button class="primary" id="go">Next</button>`;
    wireSpeak();
    speak(l.thai);
    $("go").onclick = next;
    $("go").focus();
  }

  function wireSpeak() {
    stage.querySelectorAll(".speak").forEach((b) => (b.onclick = () => speak(b.dataset.say)));
  }

  // ---------- Keyboard shortcuts: 1–4 to answer, Enter/Space to continue ----------
  document.addEventListener("keydown", (e) => {
    const n = parseInt(e.key, 10);
    const opts = stage.querySelectorAll(".opt:not(:disabled)");
    if (n >= 1 && n <= opts.length) opts[n - 1].click();
  });

  // ---------- Reset ----------
  $("reset").onclick = () => {
    if (!confirm("Reset all alphabet progress? This can't be undone.")) return;
    state = freshState();
    try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
    start();
  };

  // ---------- Start ----------
  function start() {
    pendingIntros = [];
    forcedNext = null;
    lastId = null;
    if (state.introduced.length === 0) {
      LETTERS.slice(0, START_SIZE).forEach((l) => introduce(l.id));
      pendingIntros = state.introduced.slice();
    }
    renderProgress();
    if (!state.welcomed) showWelcome();
    else next();
  }
  start();
})();
