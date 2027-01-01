/* ---------- the easel: a picture split into parts, ink on top, and paint in between ---------- */
// What you paint is kept as a list of actions, not as a picture:
//   ['f',part,colour,strength]                             a part filled with one tap
//   ['b',part or 0,colour,strength,width,[x,y,press,...]]  a brush stroke, kept inside one part if there is a number. press: 0 barely touching to 100
//   ['c'] everything cleared   ['o'] the colours it comes in
// A colour of '' is clean water: it takes paint away. Easel, easelFor and the two that turn the list into text and back are all that leaves this block.
const {easelFor,ptText,ptRead,ptThin,ptInk,ptLines}=(()=>{
const mk = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const INK = '#3b231d', PAPER = '#fffdf6';

// Soft, blotchy noise, shared by every picture: where paint sits thinner and the paper shows through
let blotch;
function blotches() {
  if (blotch) return blotch;
  const w = 400, h = 300, out = new Float32Array(w * h);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const [cell, amp] of [[70, .5], [30, .28], [12, .14], [4, .08]]) {
    const cw = Math.ceil(w / cell) + 2, g = Array.from({ length: cw * (Math.ceil(h / cell) + 2) }, rnd);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const gx = x / cell, gy = y / cell, i = gx | 0, j = gy | 0, s = t => t * t * (3 - 2 * t), u = s(gx - i), v = s(gy - j), k = j * cw + i;
      out[y * w + x] += amp * ((g[k] * (1 - u) + g[k + 1] * u) * (1 - v) + (g[k + cw] * (1 - u) + g[k + cw + 1] * u) * v);
    }
  }
  return blotch = { w, h, at: out };
}

const fold = (v, n) => (v %= 2 * n) < n ? v : 2 * n - 1 - v; // there and back again, so there is no seam

// A pressed brush. Light or quick: a thin line, less paint, and gaps where the hairs lift off. Heavy or slow: wide, dark and wet.
// The paint goes on t; soft is a spare sheet the same size.
function brushOn(t, soft, colour, width, pts) {
  const p = []; // evenly spaced dots along a smooth line: x, y, how wide, how light
  const n = pts.length / 3, at = i => { i = Math.max(0, Math.min(n - 1, i)); return [pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2] / 100]; }, gap = Math.max(1.5, width * .14);
  let far = 0;
  for (let i = 0; i < Math.max(1, n - 1); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], len = Math.hypot(c[0] - b[0], c[1] - b[1]), k = Math.max(1, Math.ceil(len / gap));
    const gap1 = (p, q) => Math.sqrt(Math.hypot(q[0] - p[0], q[1] - p[1])) || 1e-3, d0 = gap1(a, b), d1 = gap1(b, c), d2 = gap1(c, d), lean = (p, q, r, e, f, m) => f < .01 || e < .01 ? r[m] - q[m] : d1 * ((q[m] - p[m]) / e - (r[m] - p[m]) / (e + f) + (r[m] - q[m]) / f);
    for (let j = i ? 1 : 0; j <= k; j++) {
      const u = j / k, u2 = u * u, u3 = u2 * u, f = m => { const s1 = lean(a, b, c, d0, d1, m), s2 = d2 < .01 ? c[m] - b[m] : d1 * ((c[m] - b[m]) / d1 - (d[m] - b[m]) / (d1 + d2) + (d[m] - c[m]) / d2); return (2 * u3 - 3 * u2 + 1) * b[m] + (u3 - 2 * u2 + u) * s1 + (3 * u2 - 2 * u3) * c[m] + (u3 - u2) * s2; }, press = b[2] + (c[2] - b[2]) * u, x = f(0), y = f(1), q = p.at(-1);
      if (q) far += Math.hypot(x - q.x, y - q.y);
      p.push({ x, y, press, far, w: Math.max(1, width * (.22 + .93 * press)) });
    }
  }
  const s = soft.getContext('2d'), line = (g, a, b, w) => { g.lineWidth = w; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x + .01, b.y); g.stroke(); };
  t.lineCap = s.lineCap = 'round';
  p.forEach((q, i) => line(t, p[i - 1] || q, q, q.w));
  if (!colour || width < 7) return;
  // where the paint is thinner: a little all through the middle, and more where the brush was light
  s.save(); s.globalCompositeOperation = 'source-over'; s.clearRect(0, 0, soft.width, soft.height); s.strokeStyle = '#000';
  p.forEach((q, i) => { const a = p[i - 1] || q, w = q.w - Math.max(2, q.w * .12); s.globalCompositeOperation = 'destination-out'; s.globalAlpha = 1; line(s, a, q, w); s.globalCompositeOperation = 'source-over'; s.globalAlpha = Math.max(.08, .62 - .56 * q.press); line(s, a, q, w); });
  s.restore();
  t.globalCompositeOperation = 'destination-out'; t.drawImage(soft, 0, 0);
  // the hairs of the brush: each one lifts off the paper at its own lightness
  if (width > 13 && p.length > 3) {
    const hairs = Math.min(15, Math.round(width / 4.5)); let r = (pts[0] * 31 + pts[1] * 17) % 9973 + 1; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
    t.lineCap = 'butt'; t.lineJoin = 'round'; t.globalAlpha = .75;
    for (let h = 0; h < hairs; h++) {
      const o = (h + .5) / hairs - .5, limit = .3 + rnd() * .34, wave = rnd() * 6; t.lineWidth = Math.max(.8, width / hairs * (.2 + rnd() * .5)); t.beginPath(); let on = 0;
      for (let i = 1; i < p.length; i++) { const q = p[i], a = p[i - 1], d = Math.hypot(q.x - a.x, q.y - a.y) || 1, dry = q.press + .13 * Math.sin(q.far / width * 1.7 + wave) < limit;
        if (!dry) { on = 0; continue; } const x = q.x - (q.y - a.y) / d * o * q.w * .94, y = q.y + (q.x - a.x) / d * o * q.w * .94; on ? t.lineTo(x, y) : t.moveTo(x, y); on = 1; }
      t.stroke();
    }
    t.globalAlpha = 1;
  }
}

class Easel {
  // ids: one number per dot, saying which part it belongs to. over: what is drawn on top of the paint.
  constructor(w, h, ids, over, base) {
    Object.assign(this, { w, h, ids, over, base, ops: [], masks: {} });
    this.paint = mk(w, h); this.tmp = mk(w, h); this.work = mk(w, h); this.view = mk(w, h); this.before = mk(w, h); this.soft = mk(w, h);
    this.grain = mk(w, h); this.sheet = mk(w, h);
    const n = blotches(), g = this.grain.getContext('2d'), a = g.createImageData(w, h), s = this.sheet.getContext('2d'), b = s.createImageData(w, h);
    const e = Math.max(2, Math.round(w / 190)), pr = parseInt(PAPER.slice(1), 16);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      const id = ids[i]; if (!id) continue;
      const rim = (x >= e && ids[i - e] !== id) || (x < w - e && ids[i + e] !== id) || (y >= e && ids[i - e * w] !== id) || (y < h - e && ids[i + e * w] !== id);
      const v = n.at[fold(y >> 1, n.h) * n.w + fold(x >> 1, n.w)];
      a.data[i * 4 + 3] = rim ? 0 : Math.max(0, Math.min(125, (v - .28) * 290));
      b.data[i * 4] = pr >> 16; b.data[i * 4 + 1] = pr >> 8 & 255; b.data[i * 4 + 2] = pr & 255; b.data[i * 4 + 3] = 255;
    }
    g.putImageData(a, 0, 0); s.putImageData(b, 0, 0);
  }
  part(x, y) { x |= 0; y |= 0; return x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : this.ids[y * this.w + x]; }
  mask(id) {
    if (this.masks[id]) return this.masks[id];
    const c = mk(this.w, this.h), g = c.getContext('2d'), d = g.createImageData(this.w, this.h);
    for (let i = 0; i < this.ids.length; i++) if (this.ids[i] === id) d.data[i * 4 + 3] = 255;
    g.putImageData(d, 0, 0); return this.masks[id] = c;
  }
  draw(op) {
    const p = this.paint.getContext('2d'), t = this.tmp.getContext('2d'), all = [0, 0, this.w, this.h];
    p.save(); t.save();
    if (op[0] === 'c' || op[0] === 'o') { p.clearRect(...all); if (op[0] === 'o') this.base.forEach((c, i) => c && this.draw(['f', i + 1, c, .92])); }
    else {
      const [k, id, colour, strength, width, pts] = op;
      t.clearRect(...all); t.fillStyle = t.strokeStyle = colour || '#000';
      if (k === 'f') t.fillRect(...all);
      else if (k === 'b') brushOn(t, this.soft, colour, width, pts);
      if (id) { t.globalCompositeOperation = 'destination-in'; t.drawImage(this.mask(id), 0, 0); }
      if (k === 'f') { p.globalCompositeOperation = 'destination-out'; p.drawImage(this.mask(id), 0, 0); }
      if (colour) { p.globalCompositeOperation = 'source-over'; p.globalAlpha = strength; } else p.globalCompositeOperation = 'destination-out';
      p.drawImage(this.tmp, 0, 0);
    }
    t.restore(); p.restore();
  }
  // Puts paper, paint and ink together
  show() {
    const g = this.view.getContext('2d'), w = this.work.getContext('2d'), all = [0, 0, this.w, this.h];
    w.globalCompositeOperation = 'copy'; w.drawImage(this.paint, 0, 0);
    w.globalCompositeOperation = 'destination-out'; w.drawImage(this.grain, 0, 0);
    g.clearRect(...all); g.globalCompositeOperation = 'source-over'; g.drawImage(this.sheet, 0, 0);
    g.globalCompositeOperation = 'source-atop'; g.drawImage(this.work, 0, 0);
    g.globalCompositeOperation = 'source-over'; g.drawImage(this.over, 0, 0, this.w, this.h);
    return this.view;
  }
  add(op) { this.ops.push(op); this.draw(op); }
  // A stroke while it is being made: put back what was there, then draw the whole stroke again
  hold() { const g = this.before.getContext('2d'); g.globalCompositeOperation = 'copy'; g.drawImage(this.paint, 0, 0); }
  trial(op) { const p = this.paint.getContext('2d'); p.globalCompositeOperation = 'copy'; p.drawImage(this.before, 0, 0); p.globalCompositeOperation = 'source-over'; if (op) this.draw(op); }
  replay() { let i = this.ops.length; while (i > 0 && !/[co]/.test(this.ops[i - 1][0])) i--; this.draw(['c']); for (const op of this.ops.slice(Math.max(0, i - 1))) this.draw(op); }
  done() { for (const k of ['paint', 'tmp', 'work', 'view', 'before', 'soft', 'grain', 'sheet', 'over', ...Object.keys(this.masks)]) { const c = this[k] || this.masks[k]; if (c?.width) c.width = c.height = 0; } } // phones have little room for canvases
  undo() { if (!this.ops.length) return false; this.ops.pop(); this.replay(); return true; }
}


// One outline from its sheet (art/outlines.js): red says which part, green how much ink
const cut = async (id, w, h) => { const [sheet, x, y, W, H] = MORE.outlines[id], im = await grab(`art/paint-${sheet}.webp`), c = mk(w || W, h || H), g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(im, x, y, W, H, 0, 0, c.width, c.height); return [c, g, g.getImageData(0, 0, c.width, c.height)]; };
const inked = (g, d) => { const k = parseInt(INK.slice(1), 16); for (let i = 0; i < d.data.length; i += 4) { const a = d.data[i + 1]; d.data[i] = k >> 16; d.data[i + 1] = k >> 8 & 255; d.data[i + 2] = k & 255; d.data[i + 3] = a; } g.putImageData(d, 0, 0); };
async function easelFor(id) {
  const [c, g, d] = await cut(id), ids = new Uint8Array(c.width * c.height);
  for (let i = 0; i < ids.length; i++) ids[i] = Math.round(d.data[i * 4] / 5);
  inked(g, d); return new Easel(c.width, c.height, ids, c, MORE.outlines[id][5]);
}
// A small one, in ink on white, to choose from
async function ptInk(to, id) {
  const [, , , W, H] = MORE.outlines[id], k = Math.min(to.width / W, to.height / H), [c, g, d] = await cut(id, Math.round(W * k), Math.round(H * k)), on = new Uint8Array(c.width * c.height); for (let i = 0; i < on.length; i++) on[i] = d.data[i * 4] > 2;
  inked(g, d); const t = to.getContext('2d'), x = (to.width - c.width) / 2 | 0, y = (to.height - c.height) / 2 | 0, w = t.createImageData(c.width, c.height); t.clearRect(0, 0, to.width, to.height);
  for (let i = 0; i < on.length; i++) if (on[i]) { w.data[i * 4] = 255; w.data[i * 4 + 1] = 253; w.data[i * 4 + 2] = 246; w.data[i * 4 + 3] = 255; } t.putImageData(w, x, y); t.drawImage(c, x, y);
}

// The edge of a shape as closed loops of points, going round each piece and each hole
function edges(on, w, h) {
  const at = (x, y) => x >= 0 && y >= 0 && x < w && y < h && on[y * w + x], next = new Map(), add = (x, y, X, Y) => { const k = y * (w + 1) + x; (next.get(k) || next.set(k, []).get(k)).push(Y * (w + 1) + X); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (at(x, y)) { if (!at(x, y - 1)) add(x, y, x + 1, y); if (!at(x + 1, y)) add(x + 1, y, x + 1, y + 1); if (!at(x, y + 1)) add(x + 1, y + 1, x, y + 1); if (!at(x - 1, y)) add(x, y + 1, x, y); }
  const loops = []; for (const [k] of next) while (next.get(k)?.length) { const l = []; let n = k; do { l.push([n % (w + 1), n / (w + 1) | 0]); n = next.get(n).pop(); } while (n !== k && next.get(n)?.length); loops.push(l); }
  return loops;
}
// Something you don't have yet: dashes round its edge, and only a trace of the lines inside. unit: how many of its dots make one step of the room, which is 1000 across
async function ptLines(id, ink, wash, width) {
  const [c, x, d] = await cut(id), p = d.data, w = c.width, h = c.height, unit = w / width, on = new Uint8Array(w * h);
  for (let i = 0; i < on.length; i++) { const j = i * 4, a = p[j + 1] / 255 * .3; on[i] = p[j] > 2 || p[j + 1] > 110; const f = p[j] > 2 ? wash[3] : 0, all = a + f * (1 - a), k = all ? a / all : 0; for (let n = 0; n < 3; n++) p[j + n] = ink[n] * k + wash[n] * (1 - k); p[j + 3] = all * 255; }
  x.putImageData(d, 0, 0); x.lineCap = 'round'; x.lineJoin = 'round';
  const r = Math.max(2, Math.round(unit * 1.5)), sets = [];
  for (const l of edges(on, w, h)) { if (l.length < unit * 40) continue; const n = l.length, path = new Path2D(); let sx = 0, sy = 0, long = 0, was; for (let i = -r; i <= r; i++) { sx += l[(i + n) % n][0]; sy += l[(i + n) % n][1]; }
    for (let i = 0; i < n; i += 2) { const q = [Math.max(unit * 2, Math.min(w - unit * 2, sx / (2 * r + 1))), Math.max(unit * 2, Math.min(h - unit * 2, sy / (2 * r + 1)))]; if (was) { path.lineTo(...q); long += Math.hypot(q[0] - was[0], q[1] - was[1]); } else path.moveTo(...q); was = q; for (let s = 0; s < 2; s++) { const a = l[(i + s - r + n) % n], b = l[(i + s + r + 1) % n]; sx += b[0] - a[0]; sy += b[1] - a[1]; } }
    path.closePath(); const step = long / Math.max(3, Math.round(long / unit / 17)); sets.push([path, step]); }
  for (const [rgb, wide] of [[wash, 6.5], [ink, 3.6]]) for (const [path, step] of sets) { x.strokeStyle = `rgb(${rgb.slice(0, 3)})`; x.lineWidth = wide * unit; x.setLineDash([step * .46, step * .54]); x.stroke(path); }
  const u = c.toDataURL(); c.width = c.height = 0; return u;
}

/* The list as text, to be saved. Each action ends in ; and a dot along a stroke takes five characters: two for across, two for down, one for how hard. */
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', two = n => { n = Math.max(0, Math.min(4095, Math.round(n))); return ABC[n >> 6] + ABC[n & 63]; };
const ptText = ops => ops.map(o => { const [k, part, col, st, w, p] = o; if (k === 'c' || k === 'o') return k; let s = `${k}${part},${col.slice(1)},${Math.round(st * 100)}`; if (k === 'b') { s += `,${+w.toFixed(1)},`; for (let i = 0; i < p.length; i += 3) s += two(p[i]) + two(p[i + 1]) + ABC[Math.round(p[i + 2] * .63)]; } return s; }).join(';');
function ptRead(text) {
  const out = []; for (const s of String(text || '').split(';')) { if (s === 'c' || s === 'o') { out.push([s]); continue; } const m = s.match(/^([fb])(\d+),([0-9a-f]{6})?,(\d+)(?:,([\d.]+),([\w-]+))?$/i); if (!m || m[1] === 'b' && !m[6]) continue;
    const o = [m[1], +m[2], m[3] ? '#' + m[3] : '', m[4] / 100]; if (m[1] === 'b') { const p = [], n = i => ABC.indexOf(m[6][i]); for (let i = 0; i + 4 < m[6].length; i += 5) p.push(n(i) * 64 + n(i + 1), n(i + 2) * 64 + n(i + 3), Math.round(n(i + 4) / .63)); o.push(+m[5], p); } out.push(o); }
  return out;
}
// Leaves out the dots a stroke doesn't need, so that a painting takes little room
function ptThin(p, width) {
  const n = p.length / 3, keep = new Uint8Array(n), far = .5 + width * .022, todo = [[0, n - 1]]; keep[0] = keep[n - 1] = 1;
  while (todo.length) { const [a, b] = todo.pop(); let worst = 1, at = 0; const ax = p[a * 3], ay = p[a * 3 + 1], bx = p[b * 3] - ax, by = p[b * 3 + 1] - ay, L = Math.hypot(bx, by);
    for (let i = a + 1; i < b; i++) { const x = p[i * 3] - ax, y = p[i * 3 + 1] - ay, u = L ? Math.max(0, Math.min(1, (x * bx + y * by) / L / L)) : 0, d = Math.max(Math.hypot(x - bx * u, y - by * u) / far, Math.abs(p[i * 3 + 2] - p[a * 3 + 2] - (p[b * 3 + 2] - p[a * 3 + 2]) * u) / 7); if (d > worst) { worst = d; at = i; } }
    if (at) { keep[at] = 1; todo.push([a, at], [at, b]); } }
  const out = []; for (let i = 0; i < n; i++) if (keep[i]) out.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); return out;
}
return {easelFor,ptText,ptRead,ptThin,ptInk,ptLines};
})();
