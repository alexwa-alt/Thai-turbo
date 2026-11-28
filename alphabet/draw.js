/*
 * Drawing pad + automatic marking for "Trace it" and "Write from memory".
 *
 * How marking works (no AI, just geometry):
 *  1. The correct letter is rendered invisibly in the same font the learner studies.
 *  2. Both the learner's drawing and the reference are shrunk to a GRID x GRID map of on/off cells.
 *     In "write" mode each is first scaled to fill the same box (keeping its own proportions),
 *     so size and position on the pad don't matter. Tracing must follow the guide, so no rescaling.
 *  3. Both shapes are THINNED to one-cell-wide centre lines ("skeletons"), so a thick font and a
 *     thin finger-drawn line can be compared fairly.
 *  4. For every point on each skeleton we measure the distance to the nearest point on the other.
 *       - the AVERAGE distance says whether the overall shape matches;
 *       - the LARGEST distance catches a missing or extra part (a tail, a head on the wrong side),
 *         which is what separates look-alikes such as บ/ป or ข/ช.
 *  5. The drawing is accepted if both are within the limits below (in grid cells).
 *  The learner always sees their drawing overlaid on the correct letter and can overrule a "wrong".
 */
(function () {
  "use strict";

  const GRID = 48;
  const LIMITS = {
    trace: { mean: 1.5, max: 4.5 },
    write: { mean: 2.0, max: 5.5 },
  };
  const FONT = '"Noto Sans Thai Looped"';
  const VOWEL_BEFORE = ["เ", "แ", "โ", "ไ", "ใ"];

  // ---------- Reference rendering ----------
  // Vowels are drawn on the carrier อ (so marks above/below land in the right place);
  // the อ is then removed, leaving only the vowel as the "target", with อ kept as a faint anchor.
  function layout(l, size) {
    const isVowel = l.type === "vowel";
    const text = !isVowel ? l.id : VOWEL_BEFORE.includes(l.id) ? l.id + "อ" : "อ" + l.id;
    const g = document.createElement("canvas").getContext("2d");
    let fs = size * 0.6;
    g.font = `500 ${fs}px ${FONT}`;
    let m = g.measureText(text);
    const w0 = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const h0 = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    fs *= Math.min((size * 0.72) / w0, (size * 0.72) / h0);
    g.font = `500 ${fs}px ${FONT}`;
    m = g.measureText(text);
    const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const x = (size - w) / 2 + m.actualBoundingBoxLeft;
    const y = (size - h) / 2 + m.actualBoundingBoxAscent;
    const anchorX = isVowel && VOWEL_BEFORE.includes(l.id) ? x + g.measureText(l.id).width : x;
    return { text, fs, x, y, anchorX, isVowel };
  }

  function renderLayers(l, size) {
    const L = layout(l, size);
    const font = `500 ${L.fs}px ${FONT}`;
    const full = document.createElement("canvas");
    full.width = full.height = size;
    let g = full.getContext("2d");
    g.font = font;
    g.fillStyle = "#000";
    g.fillText(L.text, L.x, L.y);

    const target = document.createElement("canvas");
    target.width = target.height = size;
    g = target.getContext("2d");
    g.drawImage(full, 0, 0);
    let anchor = null;
    if (L.isVowel) {
      anchor = document.createElement("canvas");
      anchor.width = anchor.height = size;
      const a = anchor.getContext("2d");
      a.font = font;
      a.fillStyle = "#000";
      a.fillText("อ", L.anchorX, L.y);
      // remove the carrier (slightly fattened) from the target
      g.globalCompositeOperation = "destination-out";
      g.font = font;
      g.lineWidth = Math.max(2, size * 0.012);
      g.fillText("อ", L.anchorX, L.y);
      g.strokeText("อ", L.anchorX, L.y);
    }
    return { target, anchor };
  }

  // ---------- Grid helpers ----------
  function toGrid(src, sx, sy, sw, sh, dx, dy, dw, dh) {
    const c = document.createElement("canvas");
    c.width = c.height = GRID;
    const g = c.getContext("2d");
    g.drawImage(src, sx, sy, sw, sh, dx, dy, dw, dh);
    const d = g.getImageData(0, 0, GRID, GRID).data;
    const out = new Uint8Array(GRID * GRID);
    for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3] > 60 ? 1 : 0;
    return out;
  }

  // Zhang–Suen thinning: repeatedly peel boundary cells until only a 1-cell-wide skeleton remains.
  function thin(img) {
    const W = GRID, a = img.slice();
    const at = (x, y) => a[y * W + x];
    let changed = true;
    while (changed) {
      changed = false;
      for (let step = 0; step < 2; step++) {
        const del = [];
        for (let y = 1; y < W - 1; y++)
          for (let x = 1; x < W - 1; x++) {
            if (!at(x, y)) continue;
            const p = [at(x, y - 1), at(x + 1, y - 1), at(x + 1, y), at(x + 1, y + 1),
                       at(x, y + 1), at(x - 1, y + 1), at(x - 1, y), at(x - 1, y - 1)];
            const B = p.reduce((s, v) => s + v, 0);
            if (B < 2 || B > 6) continue;
            let A = 0;
            for (let i = 0; i < 8; i++) if (!p[i] && p[(i + 1) % 8]) A++;
            if (A !== 1) continue;
            if (step === 0 ? p[0] * p[2] * p[4] || p[2] * p[4] * p[6] : p[0] * p[2] * p[6] || p[0] * p[4] * p[6]) continue;
            del.push(y * W + x);
          }
        if (del.length) { changed = true; del.forEach((i) => (a[i] = 0)); }
      }
    }
    return a;
  }

  // For every cell, the distance to the nearest "on" cell (two-pass chamfer transform).
  function distanceMap(sk) {
    const W = GRID, d = new Float32Array(W * W).fill(1e9), D = Math.SQRT2;
    for (let i = 0; i < d.length; i++) if (sk[i]) d[i] = 0;
    for (let y = 0; y < W; y++)
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (x > 0) d[i] = Math.min(d[i], d[i - 1] + 1);
        if (y > 0) {
          d[i] = Math.min(d[i], d[i - W] + 1);
          if (x > 0) d[i] = Math.min(d[i], d[i - W - 1] + D);
          if (x < W - 1) d[i] = Math.min(d[i], d[i - W + 1] + D);
        }
      }
    for (let y = W - 1; y >= 0; y--)
      for (let x = W - 1; x >= 0; x--) {
        const i = y * W + x;
        if (x < W - 1) d[i] = Math.min(d[i], d[i + 1] + 1);
        if (y < W - 1) {
          d[i] = Math.min(d[i], d[i + W] + 1);
          if (x < W - 1) d[i] = Math.min(d[i], d[i + W + 1] + D);
          if (x > 0) d[i] = Math.min(d[i], d[i + W - 1] + D);
        }
      }
    return d;
  }

  // Bounding box of the inked pixels of a canvas, in that canvas's pixel units.
  function bbox(canvas) {
    const S = 160;
    const c = document.createElement("canvas");
    c.width = c.height = S;
    const g = c.getContext("2d");
    g.drawImage(canvas, 0, 0, S, S);
    const d = g.getImageData(0, 0, S, S).data;
    let x0 = S, y0 = S, x1 = -1, y1 = -1;
    for (let y = 0; y < S; y++)
      for (let x = 0; x < S; x++)
        if (d[(y * S + x) * 4 + 3] > 50) {
          if (x < x0) x0 = x; if (x > x1) x1 = x;
          if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
    if (x1 < 0) return null;
    const k = canvas.width / S;
    return { x: x0 * k, y: y0 * k, w: (x1 - x0 + 1) * k, h: (y1 - y0 + 1) * k };
  }

  // ---------- Marking ----------
  function score(userCanvas, targetCanvas, mode) {
    const ub = bbox(userCanvas), rb = bbox(targetCanvas);
    if (!ub || !rb) return { correct: false, empty: !ub, mean: Infinity, max: Infinity };
    let R, U;
    if (mode === "write") {
      const pad = GRID * 0.1, box = GRID - 2 * pad;
      const fit = (b) => {
        const s = box / Math.max(b.w, b.h, userCanvas.width * 0.04);
        const w = b.w * s, h = b.h * s;
        return [pad + (box - w) / 2, pad + (box - h) / 2, w, h];
      };
      R = toGrid(targetCanvas, rb.x, rb.y, rb.w, rb.h, ...fit(rb));
      U = toGrid(userCanvas, ub.x, ub.y, ub.w, ub.h, ...fit(ub));
    } else {
      R = toGrid(targetCanvas, 0, 0, targetCanvas.width, targetCanvas.height, 0, 0, GRID, GRID);
      U = toGrid(userCanvas, 0, 0, userCanvas.width, userCanvas.height, 0, 0, GRID, GRID);
    }
    const Rs = thin(R), Us = thin(U);
    const dR = distanceMap(Rs), dU = distanceMap(Us);
    let sum = 0, n = 0, max = 0;
    for (let i = 0; i < Rs.length; i++) {
      if (Rs[i]) { sum += dU[i]; n++; max = Math.max(max, dU[i]); }
    }
    const meanRU = n ? sum / n : Infinity;
    sum = 0; n = 0;
    for (let i = 0; i < Us.length; i++) {
      if (Us[i]) { sum += dR[i]; n++; max = Math.max(max, dR[i]); }
    }
    const meanUR = n ? sum / n : Infinity;
    const mean = Math.max(meanRU, meanUR);
    const lim = LIMITS[mode];
    return { mean, max, correct: mean <= lim.mean && max <= lim.max, empty: false };
  }

  // ---------- Drawing pad ----------
  // Builds a square pad inside `host`. Returns { check(), clear(), showAnswer(), isEmpty() }.
  function createPad(host, letter, mode, colors) {
    const cssSize = Math.min(host.clientWidth || 300, 320);
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const size = Math.round(cssSize * dpr);
    host.style.width = host.style.height = cssSize + "px";

    const mk = (cls) => {
      const c = document.createElement("canvas");
      c.width = c.height = size;
      c.className = cls;
      c.style.width = c.style.height = cssSize + "px";
      host.appendChild(c);
      return c;
    };
    const guide = mk("pad-guide");
    const ink = mk("pad-ink");
    const answer = mk("pad-answer");

    const { target, anchor } = renderLayers(letter, size);

    // Guide layer: faint carrier อ for vowels (both modes), faint letter for tracing.
    const gg = guide.getContext("2d");
    gg.strokeStyle = colors.grid;
    gg.lineWidth = Math.max(1, dpr);
    gg.setLineDash([6 * dpr, 6 * dpr]);
    gg.beginPath();
    gg.moveTo(size / 2, 0); gg.lineTo(size / 2, size);
    gg.moveTo(0, size / 2); gg.lineTo(size, size / 2);
    gg.stroke();
    gg.setLineDash([]);
    const tint = (src, color, alpha) => {
      const t = document.createElement("canvas");
      t.width = t.height = size;
      const tg = t.getContext("2d");
      tg.drawImage(src, 0, 0);
      tg.globalCompositeOperation = "source-in";
      tg.fillStyle = color;
      tg.fillRect(0, 0, size, size);
      gg.globalAlpha = alpha;
      gg.drawImage(t, 0, 0);
      gg.globalAlpha = 1;
    };
    if (anchor) tint(anchor, colors.text, 0.1);
    if (mode === "trace") tint(target, colors.text, 0.18);

    // Ink layer: the learner's strokes.
    const ig = ink.getContext("2d");
    ig.lineCap = ig.lineJoin = "round";
    ig.strokeStyle = colors.ink;
    ig.lineWidth = size * 0.045;
    let drawing = false, last = null, inked = false;
    const pos = (e) => {
      const r = ink.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * size, y: ((e.clientY - r.top) / r.height) * size };
    };
    ink.addEventListener("pointerdown", (e) => {
      if (ink.dataset.locked) return;
      e.preventDefault();
      ink.setPointerCapture(e.pointerId);
      drawing = true;
      last = pos(e);
      ig.beginPath();
      ig.arc(last.x, last.y, ig.lineWidth / 2, 0, Math.PI * 2);
      ig.fillStyle = colors.ink;
      ig.fill();
      inked = true;
      host.dispatchEvent(new CustomEvent("inked"));
    });
    ink.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const p = pos(e);
      ig.beginPath();
      ig.moveTo(last.x, last.y);
      ig.lineTo(p.x, p.y);
      ig.stroke();
      last = p;
    });
    const stop = () => (drawing = false);
    ink.addEventListener("pointerup", stop);
    ink.addEventListener("pointercancel", stop);

    return {
      ink,
      isEmpty: () => !inked,
      clear() { ig.clearRect(0, 0, size, size); inked = false; },
      check() { ink.dataset.locked = "1"; return score(ink, target, mode); },
      // Overlay the correct letter in green so the learner can compare.
      showAnswer() {
        const ag = answer.getContext("2d");
        ag.drawImage(target, 0, 0);
        ag.globalCompositeOperation = "source-in";
        ag.fillStyle = colors.answer;
        ag.fillRect(0, 0, size, size);
        answer.style.opacity = "0.45";
      },
    };
  }

  window.ThaiDraw = { createPad, score, renderLayers };
})();
