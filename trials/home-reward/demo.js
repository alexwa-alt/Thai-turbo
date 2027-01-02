// Trial: the reward for a new thing in your home. Hero moment (gold sunburst, the thing does its own trick), then it flies home.
// Every frame depends only on the time T, so ?seek works for screenshots: window.seek(id, T).
const $ = s => document.querySelector(s), X = $('#c').getContext('2d');
// at = the thing's rectangle in its room picture (2000×1120); house = its room in the building picture (1200×672)
const ITEMS = {
  lampohng: { name: 'Speaker', th: 'ลำโพง', rom: 'lam-pohng', cl: ['หนึ่งตัว', 'nùeng dtua'], at: [4, 320, 160, 232], house: [722, 130, 250, 205], room: 'in your living room', th2: 'ลำโพงอยู่ในห้องนั่งเล่น', rom2: 'lam-pohng yùu nai hôhng-nâng-lên' },
  dtuubplaa: { name: 'Fish tank', th: 'ตู้ปลา', rom: 'dtûu-bplaa', cl: ['หนึ่งตู้', 'nùeng dtûu'], at: [1420, 432, 296, 188], house: [722, 130, 250, 205], room: 'in your living room', th2: 'ตู้ปลาอยู่ในห้องนั่งเล่น', rom2: 'dtûu-bplaa yùu nai hôhng-nâng-lên' },
  maewgwag: { name: 'Lucky cat', th: 'แมวกวัก', rom: 'maew-gwàg', cl: ['หนึ่งตัว', 'nùeng dtua'], at: [1428, 660, 144, 196], house: [636, 130, 80, 205], room: 'at your front door', th2: 'แมวกวักอยู่หน้าประตู', rom2: 'maew-gwàg yùu nâa bprà-dtuu' },
};
const IMG = {}, load = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(i); i.src = src; });
const ready = Promise.all([load('art/house.webp').then(i => IMG.house = i), ...Object.keys(ITEMS).flatMap(id => [load(`art/${id}.webp`).then(i => { IMG[id] = i; IMG[id + 'line'] = outline(i); }), load(`art/${id}-room.jpg`).then(i => IMG[id + 'room'] = i)])]);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = v => Math.max(0, Math.min(1, v)), span = (t, a, b) => clamp((t - a) / (b - a)), ease = k => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k;
const back = k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2; // overshoots, then settles
const rnd = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const mk = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
function outline(im) { // the pencil outline of where it goes
  if (!im.width) return mk(1, 1);
  const c = mk(im.width + 16, im.height + 16), g = c.getContext('2d');
  for (let a = 0; a < 6.28; a += .39) g.drawImage(im, 8 + 5 * Math.cos(a), 8 + 5 * Math.sin(a));
  g.globalCompositeOperation = 'destination-out'; g.drawImage(im, 8, 8);
  g.globalCompositeOperation = 'source-in'; g.fillStyle = '#6b3d2c'; g.fillRect(0, 0, c.width, c.height);
  return c;
}
let W = 0, H = 0, S = 1;
function size() { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; $('#c').width = W * d; $('#c').height = H * d; X.setTransform(d, 0, 0, d, 0, 0); S = Math.min(W, H) / 400; }
addEventListener('resize', () => { size(); if (cur) draw(T); }); size();

// ---------- drawing ----------
const glow = (x, y, r, col, a = 1) => { if (r <= 0 || a <= 0) return; const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, r * 2, r * 2); };
function star(x, y, r, a) { if (a <= 0) return; X.save(); X.globalAlpha = a; X.fillStyle = '#fff3c4'; X.beginPath(); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4, d = i % 2 ? r * .28 : r; X.lineTo(x + d * Math.cos(q), y + d * Math.sin(q)); } X.fill(); X.restore(); }
// A temple-mural sunburst: two wheels of flame-shaped gold rays turning against each other, ringed with dots
function sunburst(cx, cy, R, T, k) {
  if (k <= 0) return;
  X.save(); X.translate(cx, cy);
  glow(0, 0, R * 1.9 * k, '255,190,60', .55 * k);
  for (const [n, len, wide, turn, fill] of [[16, 1.55, .11, .09, '#c98a22'], [16, 1.15, .13, -.14, '#f2bd2c'], [32, .82, .055, .2, '#ffe08a']]) {
    X.save(); X.rotate(T * turn + (n === 16 && len < 1.3 ? Math.PI / 16 : 0));
    const g = X.createRadialGradient(0, 0, R * .3, 0, 0, R * len * k); g.addColorStop(0, fill); g.addColorStop(1, fill + '00'); X.fillStyle = g;
    for (let i = 0; i < n; i++) { const L = R * len * k * (1 + .06 * Math.sin(T * 3 + i * 2.1)), w = L * wide; X.rotate(Math.PI * 2 / n); X.beginPath(); X.moveTo(R * .18, -w * .35); X.bezierCurveTo(L * .45, -w * 1.25, L * .6, w * .25, L, 0); X.bezierCurveTo(L * .65, w * .9, L * .45, w * .5, R * .18, w * .35); X.fill(); }
    X.restore();
  }
  X.strokeStyle = '#ffe9a8'; X.lineWidth = 2 * S; X.globalAlpha = k;
  for (const r of [.5, .57]) { X.beginPath(); X.arc(0, 0, R * r * k, 0, 7); X.stroke(); }
  X.fillStyle = '#ffe9a8'; for (let i = 0; i < 36; i++) { const q = i / 36 * 6.283 - T * .25; X.beginPath(); X.arc(Math.cos(q) * R * .535 * k, Math.sin(q) * R * .535 * k, 2.1 * S, 0, 7); X.fill(); }
  glow(0, 0, R * .62 * k, '255,244,200', .9 * k);
  X.restore();
}
function motes(T, cx, cy, R, a) { for (let i = 0; i < 46; i++) { const p = (T * (.12 + rnd(i) * .2) + rnd(i + 9)) % 1, q = rnd(i + 3) * 6.283 + T * (rnd(i + 5) - .5) * .5, d = R * (.35 + p * 1.25); star(cx + Math.cos(q) * d, cy + Math.sin(q) * d - p * R * .25, (2 + rnd(i + 7) * 5) * S, a * Math.sin(p * Math.PI)); } }
function fish(x, y, s, dir, col, T, i) { X.save(); X.translate(x, y); X.scale(dir * s, s); const f = Math.sin(T * 11 + i) * 5; X.fillStyle = col; X.strokeStyle = '#3b231d'; X.lineWidth = 1.8; X.beginPath(); X.moveTo(-14, 0); X.quadraticCurveTo(-30, -14 + f, -32, -8 + f); X.lineTo(-30, 10 + f); X.quadraticCurveTo(-24, 10, -14, 0); X.fill(); X.stroke(); X.beginPath(); X.ellipse(2, 0, 19, 11, 0, 0, 7); X.fill(); X.stroke(); X.fillStyle = '#fffaf0'; X.beginPath(); X.arc(11, -3, 4, 0, 7); X.fill(); X.fillStyle = '#2c2a30'; X.beginPath(); X.arc(12, -3, 2, 0, 7); X.fill(); X.restore(); }
const BEATS = [1.55, 2.15, 2.75, 3.35];
// What each thing does in its hero moment. behind = under the item
function trick(id, T, cx, cy, w, h, behind) {
  const a = span(T, 1.4, 1.7) * (1 - span(T, 4.1, 4.5));
  if (a <= 0) return;
  X.save(); X.globalAlpha = a;
  if (id === 'lampohng' && behind) {
    for (const b of BEATS) { const k = span(T, b, b + 1.1); if (k > 0 && k < 1) for (const d of [0, .12]) { const q = clamp(k - d); X.strokeStyle = `rgba(255,248,225,${(1 - q) * a})`; X.lineWidth = (9 - q * 7) * S; X.beginPath(); X.arc(cx, cy + h * .16, w * .35 + q * 260 * S, 0, 7); X.stroke(); } }
  } else if (id === 'lampohng') {
    for (let i = 0; i < 14; i++) { const b = BEATS[i % 4], k = span(T, b, b + 1.5); if (!k || k === 1) continue; const q = rnd(i) * 6.283, d = (70 + ease(k) * 170) * S, x = cx + Math.cos(q) * d, y = cy + Math.sin(q) * d * .8 - k * 40 * S; X.globalAlpha = a * (1 - k); X.fillStyle = ['#fff3c4', '#5fb4dc', '#e58aa9', '#ffd76a'][i % 4]; X.strokeStyle = '#3b231d'; X.lineWidth = 2; X.font = `${(24 + rnd(i + 2) * 20) * S}px serif`; X.strokeText(i % 2 ? '♫' : '♪', x, y); X.fillText(i % 2 ? '♫' : '♪', x, y); }
  } else if (id === 'dtuubplaa' && behind) {
    const water = ease(span(T, 1.4, 2.4)) * a; X.globalAlpha = water * .55; const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5fd0e0'); g.addColorStop(1, '#0d4d73'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.globalAlpha = water * .13; X.fillStyle = '#d9ffff'; for (let i = 0; i < 5; i++) { const x = W * (i + .5) / 5 + Math.sin(T * .9 + i) * 30; X.beginPath(); X.moveTo(x - 15 * S, 0); X.lineTo(x + 15 * S, 0); X.lineTo(x + 70 * S, H); X.lineTo(x - 30 * S, H); X.fill(); }
  } else if (id === 'dtuubplaa') {
    for (let i = 0; i < 60; i++) { const p = (T * (.25 + rnd(i) * .35) + rnd(i + 1)) % 1, x = rnd(i + 2) * W + Math.sin(T * 2 + i) * 8, y = H * (1.05 - p * 1.1), r = (2 + rnd(i + 4) * 8) * S; X.globalAlpha = a * .85; X.strokeStyle = '#eaffff'; X.lineWidth = 1.6; X.beginPath(); X.arc(x, y, r, 0, 7); X.stroke(); X.fillStyle = '#eaffff'; X.beginPath(); X.arc(x - r * .35, y - r * .35, r * .22, 0, 7); X.fill(); }
    X.globalAlpha = a; for (let i = 0; i < 7; i++) { const k = ease(span(T, 1.6 + i * .12, 2.6 + i * .12)), q = i * .9 + (T - 1.6) * 1.7, rx = (110 + i * 13) * S * k, x = cx + Math.cos(q) * rx, y = cy + Math.sin(q) * rx * .45 + (i - 3) * 24 * S * k; if (k > 0) fish(x, y, (.8 + rnd(i) * .6) * S * k, Math.sin(q) > 0 ? -1 : 1, ['#e8792b', '#c8321f', '#f2bd2c', '#74479c', '#e58aa9', '#2a4f9e', '#4f9a48'][i], T, i); }
  } else if (id === 'maewgwag' && !behind) {
    for (let i = 0; i < 64; i++) { const t = T - 1.5 - i * .035; if (t < 0) continue; const side = rnd(i) - .5, x = cx - w * .25 + side * 420 * S * t, y = cy - h * .15 - (330 + rnd(i + 1) * 190) * S * t + 430 * S * t * t, r = (9 + rnd(i + 2) * 7) * S, flip = Math.abs(Math.cos(t * 7 + i)); if (y > H + 20) continue;
      X.fillStyle = '#f2bd2c'; X.strokeStyle = '#8a5a10'; X.lineWidth = 2; X.beginPath(); X.ellipse(x, y, r * Math.max(.12, flip), r, 0, 0, 7); X.fill(); X.stroke(); X.beginPath(); X.ellipse(x, y, r * .55 * flip, r * .55, 0, 0, 7); X.stroke(); }
  }
  X.restore();
}
function label(lines, y, a) { // Thai, romanised, English on a painted card
  if (a <= 0) return;
  X.save(); X.globalAlpha = a; X.textAlign = 'center'; X.textBaseline = 'middle';
  const u = Math.min(1.35, S), fonts = [`${30 * u}px Looped,sans-serif`, `600 ${19 * u}px Mali,sans-serif`, `600 ${14 * u}px Mali,sans-serif`];
  let w = 0; lines.forEach((l, i) => { X.font = fonts[i]; w = Math.max(w, X.measureText(l).width); });
  const bw = Math.min(W - 16, w + 44), bh = 104 * u, x = (W - bw) / 2, fit = Math.min(1, (bw - 20) / w);
  X.fillStyle = '#fff8e6'; X.strokeStyle = '#b9822a'; X.lineWidth = 4; X.beginPath(); X.roundRect(x, y, bw, bh, 18); X.fill(); X.stroke();
  X.lineWidth = 1.5; X.beginPath(); X.roundRect(x + 5, y + 5, bw - 10, bh - 10, 13); X.stroke();
  lines.forEach((l, i) => { X.save(); X.translate(W / 2, y + [29, 61, 85][i] * u); X.scale(fit, fit); X.font = fonts[i]; X.fillStyle = ['#3b231d', '#a3321f', '#6b5648'][i]; X.fillText(l, 0, 0); X.restore(); });
  X.restore();
}
const sprite = (id, cx, cy, h, sx = 1, sy = 1, rot = 0) => { const im = IMG[id], w = h * im.width / im.height; X.save(); X.translate(cx, cy + h / 2); X.rotate(rot); X.scale(sx, sy); X.drawImage(im, -w / 2, -h, w, h); X.restore(); };
// fit a picture: view = [centre x, centre y, scale] in picture units
const show = (im, v, a = 1) => { if (a <= 0) return; X.globalAlpha = a; X.drawImage(im, W / 2 - v[0] * v[2], H / 2 - v[1] * v[2], im.width * v[2], im.height * v[2]); X.globalAlpha = 1; };
const onScreen = (v, x, y) => [W / 2 + (x - v[0]) * v[2], H / 2 + (y - v[1]) * v[2]];
// the room fills the height; on a narrow screen it pans to the thing
function roomView(it) { const k = Math.max(W / 2000, H / 1120), half = W / 2 / k, x = it.at[0] + it.at[2] / 2; return [Math.max(half, Math.min(2000 - half, x)), 560, k]; }

const FLY = 4.3, IN = 5.9, LAND = 7.2, END = 12;
function draw(T) {
  const it = ITEMS[cur], id = cur, cx = W / 2, cy = H * .43, ih = Math.min(W, H) * .38, R = Math.min(W, H) * .52;
  X.clearRect(0, 0, W, H);
  const rv = roomView(it), [ax, ay, aw, ah] = it.at, spot = onScreen(rv, ax + aw / 2, ay + ah / 2), sw = aw * rv[2], sh = ah * rv[2];
  if (T < FLY + .7) { // ---- the hero moment
    X.fillStyle = '#123c36'; X.fillRect(0, 0, W, H);
    show(IMG[id + 'room'], rv, 1 - .82 * ease(span(T, 0, .7)));
    const k = back(span(T, .85, 1.55)) * (1 - ease(span(T, FLY - .1, FLY + .5)));
    sunburst(cx, cy, R, T, Math.max(0, k));
    glow(cx, cy, ih * (1 + .5 * Math.sin(T * 9)), '255,230,150', .5 * span(T, .3, .8) * (1 - span(T, .85, 1.1))); // anticipation
    motes(T, cx, cy, R, span(T, 1, 1.6) * (1 - span(T, FLY, FLY + .4)));
    trick(id, T, cx, cy, ih, ih, true);
    const up = ease(span(T, 0, .85)), wob = Math.sin(T * 24) * .07 * span(T, .35, .65) * (1 - span(T, .85, 1));
    let sx = 1, sy = 1, rot = wob;
    const pop = span(T, .85, 1.35); if (pop > 0 && pop < 1) { const s = Math.sin(pop * Math.PI * 2) * .16 * (1 - pop); sx += s; sy -= s; }
    if (id === 'lampohng') for (const b of BEATS) { const q = span(T, b, b + .28); if (q > 0 && q < 1) { const s = Math.sin(q * Math.PI) * .13; sx += s; sy -= s * .6; } }
    if (id === 'maewgwag' && T > 1.4 && T < 4) rot += Math.sin((T - 1.4) * 10) * .1;
    if (id === 'dtuubplaa' && T > 1.4) rot += Math.sin(T * 2.4) * .035;
    const lift = Math.sin(T * 2.6) * 5 * S * span(T, 1.2, 1.8);
    if (T < FLY) sprite(id, lerp(spot[0], cx, up), lerp(H * .8, cy, up) + lift, lerp(ih * .5, ih, back(up)), sx, sy, rot);
    trick(id, T, cx, cy, ih, ih, false);
    const flash = span(T, .85, 1) * (1 - ease(span(T, 1, 1.7))); if (flash) { X.fillStyle = `rgba(255,246,214,${flash * .75})`; X.fillRect(0, 0, W, H); } // one soft flash only
    label([`${it.th} ${it.cl[0]}`, `${it.rom} ${it.cl[1]}`, `one ${it.name.toLowerCase()}`], H * .73, ease(span(T, 1.7, 2.1)) * (1 - span(T, FLY - .3, FLY)));
  }
  if (T >= FLY && T < LAND - .3) { // ---- flying home: the building, its room lit, then in we go
    const a = ease(span(T, FLY, FLY + .5)), [hx, hy, hw, hh] = it.house, push = ease(span(T, IN - .35, IN + .6));
    const wk = Math.max(Math.min(W / 1200, H / 672), Math.min(W / 760, H / 672)), half = W / 2 / wk, wide = [half >= 600 ? 600 : Math.max(half, Math.min(1200 - half, hx + hw / 2)), 336, wk], close = [hx + hw / 2, hy + hh / 2, Math.max(W / hw, H / hh)];
    const k = wide[2] * Math.pow(close[2] / wide[2], push), f = push ? (1 - wide[2] / k) / (1 - wide[2] / close[2]) : 0;
    const v = [lerp(wide[0], close[0], f), lerp(wide[1], close[1], f), k];
    X.globalAlpha = a; const sky = X.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#1d6f7a'); sky.addColorStop(.6, '#8fc4bd'); sky.addColorStop(1, '#3fa3b8'); X.fillStyle = sky; X.fillRect(0, 0, W, H); X.globalAlpha = 1;
    show(IMG.house, v, a);
    const p = onScreen(v, hx, hy), pw = hw * v[2], ph = hh * v[2], lit = ease(span(T, FLY + .25, FLY + .75));
    X.save(); X.globalAlpha = a * lit; X.fillStyle = 'rgba(12,24,48,.55)'; X.beginPath(); X.rect(0, 0, W, H); X.rect(p[0], p[1], pw, ph); X.fill('evenodd');
    X.strokeStyle = '#ffd76a'; X.lineWidth = 4 + 2 * Math.sin(T * 8); X.shadowColor = '#ffd76a'; X.shadowBlur = 24; X.strokeRect(p[0], p[1], pw, ph); X.restore();
    // the thing, small and golden, on an arc into the room
    const q = ease(span(T, FLY, IN - .1)), end = [p[0] + pw / 2, p[1] + ph * .62], at = t => [lerp(cx, end[0], t), lerp(cy, end[1], t) - Math.sin(t * Math.PI) * H * .22];
    for (let i = 14; i > 0; i--) { const t = q - i * .025; if (t > 0 && q < 1) { const s = at(t); star(s[0] + (rnd(i) - .5) * 14, s[1] + (rnd(i + 20) - .5) * 14, (11 - i * .6) * S, 1 - i / 15); } }
    const s = at(q), hs = lerp(ih, Math.max(34, ph * .3), q); if (T < IN + .1) { glow(s[0], s[1], hs, '255,215,106', .8); sprite(id, s[0], s[1], hs, 1, 1, Math.sin(q * 6.283) * .25); }
    show(IMG[id + 'room'], rv, ease(span(T, IN + .15, IN + .6)));
  }
  if (T >= LAND - .3) { // ---- in the room
    show(IMG[id + 'room'], rv);
  }
  if (T >= IN + .3) { // outline, drop, spotlight and the “New” mark
    const im = IMG[id], pad = 8 / 1.5 * rv[2], landed = T >= LAND;
    if (!landed) { glow(spot[0], spot[1], Math.max(sw, sh) * .9, '255,215,106', .7); X.globalAlpha = .85 + .15 * Math.sin(T * 9); X.drawImage(IMG[id + 'line'], spot[0] - sw / 2 - pad, spot[1] - sh / 2 - pad, sw + pad * 2, sh + pad * 2); X.globalAlpha = 1; }
    const dim = ease(span(T, LAND + .25, LAND + .9)) * (1 - ease(span(T, off, off + .5)));
    if (dim > 0) { const r = Math.max(sw, sh) * .75 + 12, g = X.createRadialGradient(spot[0], spot[1], r, spot[0], spot[1], r * 1.9); g.addColorStop(0, 'rgba(12,20,40,0)'); g.addColorStop(1, `rgba(12,20,40,${.66 * dim})`); X.fillStyle = g; X.fillRect(0, 0, W, H); X.strokeStyle = `rgba(255,215,106,${dim})`; X.lineWidth = 3; X.beginPath(); X.arc(spot[0], spot[1], r + 3 * Math.sin(T * 4), 0, 7); X.stroke(); }
    const fall = span(T, LAND - .55, LAND), y = spot[1] - (1 - fall * fall) * H * .45, sq = span(T, LAND, LAND + .4), s = sq > 0 && sq < 1 ? Math.sin(sq * Math.PI * 2) * .2 * (1 - sq) : 0;
    if (fall > 0) sprite(id, spot[0], y, sh, 1 + s, 1 - s);
    const puff = span(T, LAND, LAND + .9); if (puff > 0 && puff < 1) for (let i = 0; i < 26; i++) { const q = i / 26 * 6.283, d = (sw * .35 + ease(puff) * 90 * S) * (.8 + rnd(i) * .5); star(spot[0] + Math.cos(q) * d, spot[1] + sh * .4 + Math.sin(q) * d * .5, (4 + rnd(i + 4) * 7) * S, 1 - puff); }
    if (landed) {
      const n = ease(span(T, LAND + .4, LAND + .8)), bx = Math.min(W - 34, Math.max(34, spot[0] + sw * .55)), by = Math.max(28, spot[1] - sh * .6 - 8 + Math.sin(T * 3) * 3);
      if (n) { X.save(); X.globalAlpha = n; X.fillStyle = '#c8321f'; X.strokeStyle = '#ffd76a'; X.lineWidth = 3; X.beginPath(); X.roundRect(bx - 28, by - 14, 56, 28, 14); X.fill(); X.stroke(); X.fillStyle = '#fff8e6'; X.font = '600 15px Mali,sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('New', bx, by + 1); X.restore(); star(bx + 30, by - 14, 10 + 4 * Math.sin(T * 7), n); star(spot[0] - sw * .5, spot[1] + sh * .2, 7 + 5 * Math.sin(T * 5 + 2), n); }
      const u = Math.min(1.35, S), below = spot[1] < H * .6;
      label([it.th2, it.rom2, `The ${it.name.toLowerCase()} is ${it.room}.`], below ? H - 104 * u - 24 : Math.max(70, H * .1), ease(span(T, LAND + .8, LAND + 1.2)) * (1 - span(T, off, off + .4)));
    }
  }
}

// ---------- sound: made in code, and the device's own Thai voice ----------
let AC, muted = false, played = 0;
function tone(f, t, dur, type = 'sine', vol = .15, to) { if (muted || !AC) return; const o = AC.createOscillator(), g = AC.createGain(), now = AC.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, now); if (to) o.frequency.exponentialRampToValueAtTime(to, now + dur); g.gain.setValueAtTime(.0001, now); g.gain.exponentialRampToValueAtTime(vol, now + .02); g.gain.exponentialRampToValueAtTime(.0001, now + dur); o.connect(g).connect(AC.destination); o.start(now); o.stop(now + dur + .05); }
const say = th => { if (muted || !self.speechSynthesis) return; const u = new SpeechSynthesisUtterance(th); u.lang = 'th-TH'; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); };
const CUES = [
  [.35, () => tone(300, 0, .5, 'sine', .08, 900)],
  [.9, () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .07, 1.3, 'triangle', .11))],
  ...BEATS.map((b, i) => [b, id => { if (id === 'lampohng') { tone(110, 0, .3, 'sine', .4, 55); tone([392, 440, 523, 659][i], .15, .3, 'square', .04); } if (id === 'dtuubplaa') for (let n = 0; n < 5; n++) tone(300 + rnd(i * 5 + n) * 500, n * .11, .1, 'sine', .12, 1100); if (id === 'maewgwag') [1976, 2637, 2349].forEach((f, n) => tone(f, n * .12, .25, 'triangle', .07)); }]),
  [2.3, id => say(ITEMS[id].th + ITEMS[id].cl[0])],
  [FLY, () => tone(200, 0, 1.2, 'triangle', .07, 1200)],
  [LAND, () => { tone(140, 0, .25, 'sine', .3, 60); [784, 1047, 1319].forEach((f, i) => tone(f, .08 + i * .09, .9, 'triangle', .08)); }],
  [LAND + 1.1, id => say(ITEMS[id].th2)],
];

// ---------- playing ----------
let cur = null, T = 0, t0 = 0, off = 1e9, raf = 0;
function frame(now) {
  T = (now - t0) / 1000;
  while (played < CUES.length && T >= CUES[played][0]) CUES[played++][1](cur);
  draw(T); raf = requestAnimationFrame(frame);
}
function play(id) {
  cur = id; off = 1e9; played = 0; cancelAnimationFrame(raf);
  $('#pick').hidden = true; $('#again').hidden = $('#back').hidden = false;
  if (calm) { // reduced motion: a still sunburst, then the room with the spotlight
    T = 3; draw(T); say(ITEMS[id].th + ITEMS[id].cl[0]); return;
  }
  t0 = performance.now(); raf = requestAnimationFrame(frame);
}
$('#c').addEventListener('click', e => {
  if (!cur) return;
  if (calm) { T = T < LAND ? LAND + 2 : LAND + 3; off = T > LAND + 2 ? LAND + 2 : 1e9; return draw(T); }
  if (T < LAND + 1.2) { t0 = performance.now() - (LAND + 1.2) * 1000; played = CUES.length - 1; } else if (off > T) off = T;
});
for (const [id, it] of Object.entries(ITEMS)) {
  const b = document.createElement('button'); b.innerHTML = `<img src="art/${id}.webp" alt=""><span>${it.name}</span>`;
  b.onclick = () => { AC ||= new (self.AudioContext || webkitAudioContext)(); AC.resume(); ready.then(() => play(id)); }; $('.cards').append(b);
}
$('#again').onclick = () => play(cur);
$('#back').onclick = () => { cancelAnimationFrame(raf); speechSynthesis?.cancel(); cur = null; X.clearRect(0, 0, W, H); $('#pick').hidden = false; $('#again').hidden = $('#back').hidden = true; };
$('#mute').onclick = e => { muted = !muted; e.target.textContent = muted ? 'Sound off' : 'Sound on'; e.target.setAttribute('aria-pressed', muted); if (muted) speechSynthesis?.cancel(); };
window.seek = (id, t) => ready.then(() => { cancelAnimationFrame(raf); cur = id; off = 1e9; $('#pick').hidden = true; T = t; draw(t); });
