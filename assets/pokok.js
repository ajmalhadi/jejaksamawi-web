// Pokok Induk, front view: the whole tree on one canvas, drawn from the same rows as the branch views.
// Every leaf is one card; nothing is added for decoration. Positions come from the data, so new figures and new
// branches find their own place. index.html loads this file when the tab opens and passes its helpers in `api`.
'use strict';
window.PokokDepan = (() => {
const TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(Math.max(v, a), b), lerp = (a, b, t) => a + (b - a) * t;
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); return ((h ^ h >>> 15) >>> 0) / 4294967296; };
// Leaves: five tones per family, from shade to light.
const HUE = {
  trunk: ['#4C4A40', '#6A6656', '#8B8570', '#ABA58D', '#CFCAB4'], sam: ['#2F3B26', '#48582F', '#687C3C', '#8F9F55', '#C3CC8C'], yafith: ['#233A3A', '#355552', '#4F766E', '#77998D', '#B2CABC'], ham: ['#46301D', '#6B4726', '#955F2C', '#BD8344', '#E2B982'],
};
// Bark, from the shaded side to the lit side.
const BARK = ['#15140F', '#221F18', '#332E24', '#474033', '#5E5544', '#7A6F59', '#9C9078'];
// Names that matter most to visitors come first when there is no room for all of them.
const FIRST = ['adam', 'nuh', 'sam', 'yafith', 'ham', 'ibrahim', 'muhammad', 'isa', 'musa'];

// ---------- Layout ----------
// api: { P, by, kidsOf, rowOf, rowKey, upRow, size, groups:{son:[branch ids]}, subs:[ids] }
function layout(api, W, H) {
  const { by, kidsOf, rowOf, upRow, size, groups } = api, wide = W / H > 1.05;
  const sons = Object.keys(groups), hubs = sons.flatMap(g => groups[g]), hubSet = new Set(hubs);
  const pos = {}, meta = {}, discs = [], limbs = [];

  // Skeleton: every row on the way from Adam to a named branch.
  const sk = new Set(); hubs.concat(sons).forEach(h => { for (let i = h; i; i = upRow(i)) sk.add(i); });
  const skKids = id => hubSet.has(id) ? [] : kidsOf(id).filter(k => sk.has(k));
  const order = []; (function walk(id) { if (hubSet.has(id)) order.push(id); else skKids(id).forEach(walk); })('adam');
  const hubsUnder = id => hubSet.has(id) ? [id] : skKids(id).flatMap(hubsUnder);

  // Fixed points, as fractions of the stage.
  const F = wide
    ? { adam: [.5, .925], nuh: [.5, .70], sam: [.5, .56], yafith: [.36, .57], ham: [.64, .58], T: { sam: [.5, .27], yafith: [.17, .43], ham: [.835, .45] } }
    : { adam: [.5, 1 - 58 / H], nuh: [.5, .725], sam: [.5, .54], yafith: [.33, .65], ham: [.68, .66], T: { sam: [.5, .23], yafith: [.2, .55], ham: [.815, .57] } };
  const at = ([x, y]) => ({ x: x * W, y: y * H });
  ['adam', 'nuh', ...sons].forEach(i => { pos[i] = at(F[i]); });
  const T = {}; sons.forEach(g => { T[g] = at(F.T[g]); });

  // Branch discs: area follows the number of cards. Shrink until they sit apart.
  const total = hubs.reduce((a, h) => a + size(h), 0), pad = wide ? 26 : 9;
  let c = Math.sqrt(W * H * (wide ? .36 : .43) / Math.PI / total), D;
  for (let tries = 0; tries < 14; tries++, c *= .965) {
    D = order.map(h => { const g = sons.find(s => groups[s].includes(h)), sib = order.filter(o => groups[g].includes(o)), i = sib.indexOf(h), n = sib.length;
      const a = Math.PI * (1.15 + (i + .5) / n * .7 * (g === 'sam' ? 1 : 1.3) - (g === 'sam' ? 0 : .3 / 2)); const R = Math.max(c * Math.sqrt(size(h)), 7), d = (wide ? .16 : .2) * Math.min(W, H);
      return { id: h, g, R, x: T[g].x + Math.cos(a) * d * (wide ? 1.5 : 1), y: T[g].y + Math.sin(a) * d * .8 }; });
    const fixed = [...sons.map(s => ({ ...pos[s], R: wide ? 26 : 15 })), { ...pos.nuh, R: wide ? 60 : 34 }, { x: pos.nuh.x, y: (pos.nuh.y + pos.adam.y) / 2, R: wide ? 80 : 46 }];
    let worst = 0;
    for (let it = 0; it < 500; it++) { worst = 0; const pull = .03 * (1 - it / 620);
      D.forEach(d => { d.x += (T[d.g].x - d.x) * pull; d.y += (T[d.g].y - d.y) * pull * (wide ? 1.5 : 1); });
      for (let i = 0; i < D.length; i++) { const a = D[i];
        for (let j = i + 1; j < D.length; j++) { const b = D[j], gap = a.g === b.g ? pad : pad * 1.6, dx = b.x - a.x || .01, dy = b.y - a.y || .01, r = Math.hypot(dx, dy), o = a.R + b.R + gap - r; if (o > 0) { worst = Math.max(worst, o); const m = b.R * b.R / (a.R * a.R + b.R * b.R), ux = dx / r * o, uy = dy / r * o; a.x -= ux * m; a.y -= uy * m; b.x += ux * (1 - m); b.y += uy * (1 - m); } }
        fixed.forEach(f => { const dx = a.x - f.x || .01, dy = a.y - f.y || .01, r = Math.hypot(dx, dy), o = a.R + f.R - r; if (o > 0) { worst = Math.max(worst, o); a.x += dx / r * o; a.y += dy / r * o; } });
        const mx = wide ? 30 : 8, my = wide ? 22 : 14; a.x = clamp(a.x, a.R + mx, W - a.R - mx); a.y = clamp(a.y, a.R + my, H * .9 - a.R); } }
    if (worst < pad * .8) break;
  }
  D.forEach(d => { pos[d.id] = { x: d.x, y: d.y }; discs.push(d); });

  // Lines of descent between the fixed points: names in between sit evenly on a curve.
  const group = {}; const setG = (id, g) => { group[id] = g; };
  const curve = (A, B) => { const cx = lerp(A.x, B.x, .22), cy = lerp(A.y, B.y, .7);
    return t => ({ x: (1 - t) * (1 - t) * A.x + 2 * t * (1 - t) * cx + t * t * B.x, y: (1 - t) * (1 - t) * A.y + 2 * t * (1 - t) * cy + t * t * B.y }); };
  (function run(id, g) { setG(id, g);
    skKids(id).forEach(k => { const gg = sons.includes(k) ? k : g, chain = []; let i = k;
      while (!pos[i] && skKids(i).length === 1) { chain.push(i); i = skKids(i)[0]; }
      if (!pos[i]) { const u = hubsUnder(i).map(h => pos[h]), m = { x: u.reduce((a, p) => a + p.x, 0) / u.length, y: u.reduce((a, p) => a + p.y, 0) / u.length }; pos[i] = { x: lerp(pos[id].x, m.x, .6), y: lerp(pos[id].y, m.y, .6) }; }
      const f = curve(pos[id], pos[i]); let prev = id;
      chain.concat(i).forEach((q, j) => { const t1 = (j + 1) / (chain.length + 1), t0 = j / (chain.length + 1), pts = []; for (let s = 0; s <= 6; s++) pts.push(f(lerp(t0, t1, s / 6)));
        pos[q] = pts[6]; limbs.push({ a: prev, b: q, pts, n: size(q), g: gg }); setG(q, gg); prev = q; });
      run(i, sons.includes(i) ? i : gg); }); })('adam', 'trunk');

  // A branch as a disc: generations go outwards, brothers sit side by side, each ring gets room for its own number of cards.
  const spread = (root, R, g, dir) => {
    const lv = [[root]]; const ang = { [root]: [0, TAU] };
    for (let d = 0; lv[d].length; d++) { const nx = []; lv[d].forEach(id => { const [a0, a1] = ang[id], ks = kidsOf(id), tot = ks.reduce((a, k) => a + Math.pow(size(k), .8), 0); let a = a0; ks.forEach(k => { const w = (a1 - a0) * Math.pow(size(k), .8) / tot; ang[k] = [a, a + w]; a += w; nx.push(k); }); }); lv.push(nx); }
    const n = lv.reduce((a, l) => a + l.length, 0), o = pos[root]; let cum = 0;
    lv.forEach((l, d) => { l.forEach(id => { if (d) { const u = (cum + l.length * (l.length < 5 ? .4 + .2 * hash(id + 'r') : .15 + .7 * hash(id + 'r'))) / n; let r = R * Math.sqrt(u), a = (ang[id][0] + ang[id][1]) / 2;
        a = dir + (a - Math.PI) * .94; r *= (1 + .12 * Math.cos(a - dir)) * (.94 + .1 * hash(id));
        pos[id] = { x: o.x + Math.cos(a) * r, y: o.y + Math.sin(a) * r }; }
        setG(id, g); }); cum += l.length; }); };
  discs.forEach(d => { const up = limbs.find(l => l.b === d.id), p = up.pts[2]; spread(d.id, d.R, d.g, Math.atan2(d.y - p.y, d.x - p.x)); });

  // Small lines that leave the skeleton: a little cluster beside the card they come from.
  const busy = discs.map(d => ({ x: d.x, y: d.y, R: d.R })).concat([...sk].filter(i => !hubSet.has(i)).map(i => ({ ...pos[i], R: 3 })));
  [...sk].filter(i => !hubSet.has(i)).flatMap(s => kidsOf(s).filter(k => !sk.has(k)).map(k => [k, s])).sort((a, b) => size(b[0]) - size(a[0])).forEach(([k, s]) => {
    const R = c * Math.sqrt(size(k)) * 1.05 + (size(k) > 1 ? 1.5 : .8), o = pos[s], a0 = hash(k) * TAU; let best = null;
    for (let ring = 0; ring < 16 && !best; ring++) for (let j = 0; j < 18; j++) { const a = a0 + j * TAU / 18, r = R + 5 + ring * 5, x = o.x + Math.cos(a) * r, y = o.y + Math.sin(a) * r;
      if (x < R + 6 || x > W - R - 6 || y < R + 6 || y > pos.adam.y - 3) continue; if (busy.some(b => (b.x - x) ** 2 + (b.y - y) ** 2 < (b.R + R + 1.5) ** 2)) continue; best = { x, y, a }; break; }
    best = best || { x: o.x + Math.cos(a0) * (R + 6), y: Math.min(o.y + Math.sin(a0) * (R + 6), pos.adam.y - 3), a: a0 }; pos[k] = best; busy.push({ ...best, R }); spread(k, R, group[s], best.a); if (size(k) >= 15) discs.push({ id: k, g: group[s], R, x: best.x, y: best.y, small: true }); });

  // Spouses and others drawn on the same row stay close to their partner.
  api.P.forEach(p => { if (pos[p.id]) return; const k = api.rowKey(p.id), o = pos[k]; if (!o) return; const a = hash(p.id) * TAU, r = Math.max(1.6, c * .8) * (1 + .5 * hash(p.id + 'q')); pos[p.id] = { x: o.x + Math.cos(a) * r, y: o.y + Math.sin(a) * r }; group[p.id] = group[k]; meta[p.id] = { mate: k }; });

  // Soft shade behind the leaves, and how much light each leaf gets (from the upper left).
  const shade = [], light = {}; let bend = null, roots = [];
  {
    discs.forEach(d => { const ids = []; (function w(i) { ids.push(i); kidsOf(i).forEach(w); })(d.id); const step = Math.max(1, Math.round(ids.length / 60));
      ids.forEach((i, n) => { const q = pos[i]; light[i] = ((d.x - q.x) * .5 + (d.y - q.y) * .85) / d.R; if (n % step === 0 && d.g !== 'trunk' && !shade.some(s => (s.x - q.x) ** 2 + (s.y - q.y) ** 2 < (d.R * .13) ** 2)) shade.push({ x: q.x, y: q.y, r: clamp(d.R * .42, 5, 46), g: d.g }); }); });
    // Direction of growth at each card: from the card above towards its largest line below.
    const dirM = {}, dir = id => dirM[id] ?? (dirM[id] = (() => { if (id === 'adam' || id === 'nuh') return -Math.PI / 2; const u = pos[upRow(id)], q = pos[id]; let big = null; kidsOf(id).forEach(k => { if (pos[k] && (!big || size(k) > size(big))) big = k; }); const e = big && size(big) > 1 ? pos[big] : q; let a = Math.atan2(e.y - u.y, e.x - u.x); const b = Math.atan2(q.y - u.y, q.x - u.x); let m = a - b; while (m > Math.PI) m -= TAU; while (m < -Math.PI) m += TAU; return b + clamp(m, -.9, .9); })());
    // Every link is a bent line that leaves its card in the direction of growth, as twigs do.
    bend = (u, k, n, off = 0) => { const A = pos[u], B = pos[k], a = dir(u), b = dir(k), len = Math.hypot(B.x - A.x, B.y - A.y), ax = A.x - Math.sin(a) * off, ay = A.y + Math.cos(a) * off; const to = Math.atan2(B.y - A.y, B.x - A.x); let m = to - a; while (m > Math.PI) m -= TAU; while (m < -Math.PI) m += TAU; const s = a + m * (Math.abs(m) > 1.6 ? .75 : .3), l1 = len * .42, l2 = len * .34;
      const x1 = ax + Math.cos(s) * l1, y1 = ay + Math.sin(s) * l1, x2 = B.x - Math.cos(b) * l2, y2 = B.y - Math.sin(b) * l2, o = [], wob = (hash(k + 'w') - .5) * Math.min(len * .13, 30), ph = hash(k + 'v') * TAU;
      for (let i = 0; i <= n; i++) { const t = i / n, q = 1 - t, z = wob * Math.sin(Math.PI * t) * Math.sin(ph + t * 5); o.push({ x: q * q * q * ax + 3 * q * q * t * x1 + 3 * q * t * t * x2 + t * t * t * B.x - Math.sin(to) * z, y: q * q * q * ay + 3 * q * q * t * y1 + 3 * q * t * t * y2 + t * t * t * B.y + Math.cos(to) * z }); } return o; };
    const A = pos.adam, s = c * Math.sqrt(size('adam')) * .11; roots = [[-1, 2.6, .30], [1, 2.4, .26], [-1, 1.7, .62], [1, 1.8, .58], [-1, .8, .85], [1, .9, .8]].map(([d, l, f], i) => { const o = []; for (let j = 0; j <= 12; j++) { const t = j / 12; o.push({ x: A.x + d * s * (.22 + l * Math.pow(t, 1.35)) + Math.sin(t * 6 + i) * s * .05, y: A.y - s * .9 * (1 - t) * (1 - t) + s * .62 * f * Math.pow(t, .8) }); } return { pts: o, w: s * .42 }; });
  }

  return { W, H, pos, group, meta, discs, sk, hubSet, c, shade, light, bend, roots };
}

// ---------- View ----------
const cache = {}; // layouts are shared between the front view and the small overview
// opt.size, opt.dpr: fixed picture size and scale; opt.bold: thicker marks and no names, for the overview.
function create(canvas, api, opt = {}) {
  const main = canvas.getContext('2d'); let ctx = main, base = null, bctx = null, baseV = null, whole = null; const DPR = () => Math.min((typeof opt.dpr === 'function' ? opt.dpr() : opt.dpr) || globalThis.devicePixelRatio || 1, 2.5);
  let L = null, v = { k: 1, x: 0, y: 0 }, inset = 0, sel = null, hover = null, t = 1, boxes = [], raf = 0, anim = null, moving = 0;
  const still = () => opt.still || (typeof JsSet !== 'undefined' ? JsSet.calm() : globalThis.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const notable = (() => { const seen = new Set(), out = []; const add = (id, r) => { if (api.by[id] && !seen.has(id)) { seen.add(id); out.push({ id, r }); } };
    const all = Object.values(api.groups).flat().sort((a, b) => api.size(b) - api.size(a));
    FIRST.forEach((i, n) => add(i, n < 5 ? 0 : 1)); all.filter(i => api.size(i) >= 200).forEach(i => add(i, 1)); api.subs.filter(i => api.by[i] && api.size(i) >= 250).forEach(i => add(i, 2));
    api.P.filter(p => p.prophet === 'y').forEach(p => add(p.id, 2)); all.forEach(i => add(i, 1)); api.subs.forEach(i => add(i, 2)); return out; })();
  const rank = Object.fromEntries(notable.map(n => [n.id, n.r]));

  function prepare() {
    const [W, H] = opt.size ? opt.size() : [canvas.clientWidth || opt.W, canvas.clientHeight || opt.H]; if (!W || !H) return false;
    const key = W + 'x' + H; if (!cache[key]) { const l = cache[key] = layout(api, W, H); l.batches = grow(l); }
    L = cache[key]; const d = DPR(); if (canvas.width !== Math.round(W * d) || canvas.height !== Math.round(H * d)) { canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); } return true; }
  // Wood: each limb is a bundle of fibres. A limb leaves its parent from its own share of the parent's width,
  // so the branches flow out of the trunk instead of being laid on top of it.
  function grow(l) {
    const { pos } = l, wOf = n => l.c * .11 * Math.sqrt(n), wood = [], twig = {}, leaf = {}, trunkOf = {};
    const order = []; (function walk(i) { order.push(i); api.kidsOf(i).forEach(walk); })('adam');
    order.forEach(u => { if (!pos[u] || l.meta[u]) return; const ks = api.kidsOf(u).filter(k => pos[k]); if (!ks.length) return;
      const W = wOf(api.size(u)), heads = ks.filter(k => api.size(k) > 5).map(k => ({ k, n: api.size(k), e: Math.atan2(pos[k].y - pos[u].y, pos[k].x - pos[u].x) })).sort((x, y) => y.n - x.n); if (heads.length) {
        const main = heads[0], on = trunkOf[u] && wOf(main.n) / W > .7, rel = x => { let m = x - main.e; while (m > Math.PI) m -= TAU; while (m < -Math.PI) m += TAU; return m; }, steps = k => clamp(Math.round(Math.hypot(pos[k].x - pos[u].x, pos[k].y - pos[u].y) / 7), 3, 26);
        // The largest line carries on as the same limb; the others leave from its side. A true fork shares the width.
        const add = (h, off, w0) => { const pts = l.bend(u, h.k, steps(h.k), off), w1 = wOf(h.n), t = { k: h.k, n: h.n, pts, w: pts.map((q, i) => lerp(w0, w1, (x => x * x * (3 - 2 * x))(i / (pts.length - 1)))) }; wood.push(t); trunkOf[h.k] = t; };
        if (on) { const t = trunkOf[u], pts = l.bend(u, main.k, steps(main.k)), w1 = wOf(main.n); pts.slice(1).forEach((q, i) => { t.pts.push(q); t.w.push(lerp(W, w1, (i + 1) / (pts.length - 1))); }); trunkOf[main.k] = t; heads.slice(1).forEach(h => add(h, Math.sign(rel(h.e) || 1) * Math.max(0, W - wOf(h.n)) * .32, wOf(h.n) * 1.12)); }
        else { const tot = heads.reduce((x, h) => x + wOf(h.n), 0), all = Math.min(W, tot); heads.sort((x, y) => rel(x.e) - rel(y.e)); let at = -all / 2; heads.forEach(h => { const slot = all * wOf(h.n) / tot; add(h, at + slot / 2, Math.max(slot, wOf(h.n) * .9)); at += slot; }); } }
      ks.filter(k => api.size(k) <= 5).forEach(k => { const t = api.size(k) > 1 ? 1 : 0; (twig[t] || (twig[t] = [])).push(l.bend(u, k, 5)); }); });
    l.roots.forEach((q, i) => wood.push({ k: 'root' + i, n: 1e4 - i, w: q.pts.map((x, j) => lerp(q.w, q.w * .06, Math.pow(j / (q.pts.length - 1), .7))), pts: q.pts }));
    api.P.forEach(p => { const id = p.id, q = pos[id]; if (!q || rank[id] !== undefined || (l.sk.has(id) && !l.hubSet.has(id))) return; const h = hash(id + 'm'), L0 = (l.light[l.meta[id] ? l.meta[id].mate : id] ?? 0) * 1.25 + (h - .5) * 1.7, tone = clamp(Math.round(2 + L0 * 1.45), 0, 4), key = tone + l.group[id]; (leaf[key] || (leaf[key] = { g: l.group[id], tone, d: [] })).d.push([q.x, q.y, h, hash(id + 'z')]); });
    return { wood: wood.sort((a, b) => a.n - b.n), twig, leaf: Object.values(leaf).sort((a, b) => a.tone - b.tone) }; }

  const X = p => p.x * v.k + v.x, Y = p => p.y * v.k + v.y;

  // The picture without names or a lit line is kept as a bitmap. While the view moves, that bitmap is shifted and scaled,
  // so dragging and pinching stay smooth; it is drawn again when the view settles or has moved too far.
  function draw() {
    if (!L) return;
    const W = L.W, H = L.H, d = DPR();
    if (!base || base.width !== canvas.width || base.height !== canvas.height) { base = canvasOf(canvas.width, canvas.height); bctx = base.getContext('2d'); baseV = null; }
    const b = baseV, q = b && v.k / b.k, same = b && b.L === L, still = same && b.k === v.k && b.x === v.x && b.y === v.y;
    const x = b ? v.x - b.x * q : 0, y = b ? v.y - b.y * q : 0, near = same && moving && q < 1.7 && q > .75 && Math.abs(x + (W * q - W) / 2) < W * .22 + W * Math.abs(q - 1) / 2 && Math.abs(y + (H * q - H) / 2) < H * .22 + H * Math.abs(q - 1) / 2;
    const back2 = !still && !near && moving && whole && whole.L === L; // too far from the kept bitmap: fall back to the whole picture until the view settles
    if (!still && !near && !back2) { ctx = bctx; scene(); ctx = main; baseV = { ...v, L }; if (v.k === 1 && !v.x && !v.y && !opt.bold) { const c = whole ? whole.c : canvasOf(1, 1); c.width = base.width; c.height = base.height; c.getContext('2d').drawImage(base, 0, 0); whole = { c, L }; } }
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    if (back2) { ctx.fillStyle = '#1A2126'; ctx.fillRect(0, 0, W, H); ctx.drawImage(whole.c, v.x, v.y, W * v.k, H * v.k); }
    else if (near && !still) { ctx.fillStyle = '#1A2126'; ctx.fillRect(0, 0, W, H); ctx.drawImage(base, x, y, W * q, H * q); } else if (t < 1) { back(W, H); const a = L.pos.adam, e = t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t); ctx.save(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(X(a), Y(a), 30 + e * Math.hypot(Math.max(X(a), W - X(a)), Y(a)), 0, TAU); ctx.clip(); ctx.drawImage(base, 0, 0, W, H); ctx.restore(); }
    else ctx.drawImage(base, 0, 0, W, H);
    const path = sel || hover ? lit(sel || hover) : null; if (path && !opt.bold) { ctx.fillStyle = 'rgba(17,22,26,.62)'; ctx.fillRect(0, 0, W, H); } if (path) line(path);
    if (opt.bold) return;
    if (t > .72) { ctx.globalAlpha = t >= 1 ? 1 : (t - .72) / .28; labels(path); } else boxes = [];
    ctx.globalAlpha = 1; if (opt.onView) opt.onView(v.k > home().k * 1.01);
  }
  function scene() {
    const W = L.W, H = L.H, k = v.k, B = L.batches, d = DPR(), inView = (x, y, m) => x > -m && y > -m && x < W + m && y < H + m;
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; back(W, H); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // Shade inside the crown, soft at the edges.
    L.shade.forEach(q => { const x = X(q), y = Y(q), r = q.r * k; if (!inView(x, y, r)) return; const c = soft(HUE[q.g][0]); ctx.globalAlpha = .13; ctx.drawImage(c, x - r, y - r, r * 2, r * 2); });
    const runs = (list, col, w, a) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha = a; ctx.beginPath(); list.forEach(q => { const e = q[q.length - 1]; if (!inView(X(q[0]), Y(q[0]), 40) && !inView(X(e), Y(e), 40)) return; q.forEach((p, i) => i ? ctx.lineTo(X(p), Y(p)) : ctx.moveTo(X(p), Y(p))); }); ctx.stroke(); };
    const f = Math.min(k, 4) * clamp(L.c / 2.4, .7, 1.6); if (B.twig[0]) runs(B.twig[0], BARK[5], .3 * f, .3); if (B.twig[1]) runs(B.twig[1], BARK[5], .5 * f, .55);
    // Limbs, thin ones first.
    B.wood.forEach(l => { const P = l.pts, n = P.length, wm = Math.max(l.w[0], l.w[n >> 1]) * k; let on = false; for (let i = 0; i < n; i += 2) if (inView(X(P[i]), Y(P[i]), wm + 20)) { on = true; break; } if (!on) return;
      const nx = [], ny = []; for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], m = Math.hypot(b.x - a.x, b.y - a.y) || 1; nx.push(-(b.y - a.y) / m); ny.push((b.x - a.x) / m); }
      const wid = i => l.w[i] * k;
      if (wm < 1.1) { ctx.strokeStyle = BARK[5]; ctx.lineWidth = Math.max(.45, wm); ctx.globalAlpha = .85; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(X(p), Y(p)) : ctx.moveTo(X(p), Y(p))); ctx.stroke(); return; }
      ctx.globalAlpha = 1; ctx.fillStyle = BARK[1]; ctx.beginPath(); for (let i = 0; i < n; i++) { const o = wid(i) / 2; ctx.lineTo(X(P[i]) + nx[i] * o, Y(P[i]) + ny[i] * o); } for (let i = n - 1; i >= 0; i--) { const o = wid(i) / 2; ctx.lineTo(X(P[i]) - nx[i] * o, Y(P[i]) - ny[i] * o); } ctx.fill();
      const m = clamp(Math.round(wm * 2.1), 2, 90), seed = hash(l.k);
      for (let j = 0; j < m; j++) { const u = (j + .5) / m * 2 - 1 + (hash(l.k + j) - .5) * .9 / m, h = hash(j + l.k), ph = h * TAU;
        const mid = n >> 2, facing = -(nx[mid] * .75 + ny[mid] * .55) * u, lit = // light falls from the upper left
          .5 + facing * .52 + Math.sqrt(1 - Math.min(1, u * u)) * .14 + (h - .5) * .34;
        ctx.strokeStyle = BARK[clamp(Math.round(lit * 6), 0, 6)]; ctx.lineWidth = Math.max(.5, wm / m * (.8 + h * .9)); ctx.globalAlpha = .62 + .3 * h; ctx.beginPath();
        for (let i = 0; i < n; i++) { const o = wid(i) / 2 * (u + Math.sin(ph + i * .55 + seed * 9) * .055) * .98, x = X(P[i]) + nx[i] * o, y = Y(P[i]) + ny[i] * o; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } });
    // Leaves: shade first, then light.
    const r0 = Math.pow(k, .72) * clamp(L.c / 2.2, .95, 1.7) * 1.12 * (opt.bold ? Math.sqrt(opt.bold) : 1);
    B.leaf.forEach(b => { const col = HUE[b.g][b.tone]; ctx.globalAlpha = [.8, .88, .92, .95, 1][b.tone];
      if (r0 < 1.05) { ctx.fillStyle = col; ctx.beginPath(); b.d.forEach(e => { const x = e[0] * k + v.x, y = e[1] * k + v.y, r = r0 * (.7 + .6 * e[3]); if (!inView(x, y, 4)) return; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); }); ctx.fill(); return; }
      [.82, 1.12].forEach((f, half) => { const sp = leaf(col, r0 * f), h = sp.size / sp.d / 2; b.d.forEach(e => { if ((e[3] > .5) !== !!half) return; const x = e[0] * k + v.x, y = e[1] * k + v.y; if (inView(x, y, h)) ctx.drawImage(sp.c, (e[2] * 97 | 0) % 8 * sp.size, 0, sp.size, sp.size, x - h, y - h, h * 2, h * 2); }); }); });
    // Well-known cards: a small point of light.
    if (opt.bold) return; const rz = Math.min(Math.pow(k, .5), 2.2) * (W < 640 ? 1 : 1.25); notable.forEach(({ id, r }) => { const p = L.pos[id]; if (!p) return; const x = X(p), y = Y(p); if (!inView(x, y, 30)) return; const q = [2.3, 1.9, 1.5][r] * rz; ctx.globalAlpha = .8; const R = q * 3.6; ctx.drawImage(soft('#0E1210'), x - R, y - R, R * 2, R * 2); ctx.globalAlpha = 1; ctx.fillStyle = '#F6F1DF'; ctx.beginPath(); ctx.arc(x, y, q, 0, TAU); ctx.fill(); });
  }
  // A soft round spot in one colour, drawn once and stamped.
  const spots = {}; function soft(col) { if (spots[col]) return spots[col]; const c = canvasOf(64, 64), g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, col); q.addColorStop(.45, col + '8C'); q.addColorStop(1, col + '00'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return spots[col] = c; }
  // Leaf shapes are drawn once per colour and size, turned eight ways, then stamped.
  const leaves = {}, canvasOf = (w, h) => { if (opt.canvas) return opt.canvas(w, h); const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  function leaf(col, r) { const R = Math.ceil(r * 2) / 2, d = DPR(), key = col + R + d; if (leaves[key]) return leaves[key]; const size = Math.ceil((R * 3.4 + 2) * d), c = canvasOf(size * 8, size), g = c.getContext('2d'); g.fillStyle = col;
    for (let i = 0; i < 8; i++) { g.save(); g.translate(size * (i + .5), size / 2); g.scale(d, d); g.rotate(i * Math.PI / 8); g.beginPath(); g.moveTo(-R * 1.6, 0); g.quadraticCurveTo(0, -R * 1.5, R * 1.6, 0); g.quadraticCurveTo(0, R * 1.5, -R * 1.6, 0); g.fill(); g.restore(); } return leaves[key] = { c, size, d }; }
  function back(W, H) {
    const g = ctx.createLinearGradient(0, 0, 0, H), a = L.pos.adam, x = X(a), y = Y(a);
    [[0, '#12181D'], [.55, '#1A2226'], [1, '#1D2424']].forEach(([o, c]) => g.addColorStop(o, c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // Mist behind the crown, and ground that fades away instead of a drawn hill.
    const n = L.pos.sam, cx = X(n), cy = Y({ y: n.y * .72 }), R = Math.max(L.W, L.H) * .62 * v.k, m = ctx.createRadialGradient(cx, cy, 0, cx, cy, R); [[0, '#5B6A5F5E'], [.45, '#3E4A4636'], [1, '#1A222600']].forEach(([o, c]) => m.addColorStop(o, c)); ctx.fillStyle = m; ctx.fillRect(0, 0, W, H);
    const e = ctx.createLinearGradient(0, y - 26 * v.k, 0, y + 46 * v.k); e.addColorStop(0, '#0C101000'); e.addColorStop(.42, '#0E1312A0'); e.addColorStop(1, '#0B0F0F'); ctx.fillStyle = e; ctx.fillRect(0, y - 26 * v.k, W, H);
    const s = v.k * L.c * Math.sqrt(api.P.length) * .11; ctx.save(); ctx.translate(x, y + s * .45); ctx.scale(1, .16); const sh = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 4.4); sh.addColorStop(0, '#050706C0'); sh.addColorStop(1, '#05070600'); ctx.fillStyle = sh; ctx.fillRect(-s * 4.4, -s * 4.4, s * 8.8, s * 8.8); ctx.restore();
  }
  // The line of one figure up to Adam. Uncertain links stay dashed, as in the tree.
  const litMemo = {};
  function lit(id) { return litMemo[id] || (litMemo[id] = (() => { const ids = api.lineage(id); return { id, ids, set: new Set(ids.flatMap(e => [e.id, e.mate]).filter(Boolean)) }; })()); }
  function line(p) {
    const parts = []; for (let i = 1; i < p.ids.length; i++) { const e = p.ids[i], a = L.pos[p.ids[i - 1].id], b = L.pos[e.id]; if (!a || !b) continue; parts.push({ pts: !L.meta[e.id] && !L.meta[p.ids[i - 1].id] ? L.bend(p.ids[i - 1].id, e.id, 10) : [a, b], un: api.uncertain(e.id) }); }
    const m = p.ids[p.ids.length - 1].mate; if (m && L.pos[m]) parts.push({ pts: [L.pos[p.ids[p.ids.length - 1].id], L.pos[m]] });
    const run = (col, w, a, dash) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha = a; parts.forEach(s => { ctx.setLineDash(dash && s.un ? [3, 4] : []); ctx.beginPath(); s.pts.forEach((q, i) => i ? ctx.lineTo(X(q), Y(q)) : ctx.moveTo(X(q), Y(q))); ctx.stroke(); }); ctx.setLineDash([]); };
    if (opt.bold) return run('#F6FBD9', 1.9 * opt.bold, 1); run('#DCEB94', 9, .12); run('#F6FBD9', 1.8, 1, true);
    const r = 1.9 * Math.min(1.8, Math.sqrt(v.k)); ctx.globalAlpha = 1; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); p.set.forEach(i => { const q = L.pos[i]; if (q) { ctx.moveTo(X(q) + r, Y(q)); ctx.arc(X(q), Y(q), r, 0, TAU); } }); ctx.fill();
    const q = L.pos[p.id]; if (q) { ctx.strokeStyle = '#DCEB94'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(q), Y(q), 8, 0, TAU); ctx.stroke(); } }

  function labels(path) {
    const W = L.W, H = L.H, phone = W < 640, out = [], al = ctx.globalAlpha; boxes = [];
    let list = notable; if (path) { const own = path.ids.map(e => e.id).filter(i => rank[i] !== undefined); list = [{ id: path.id, r: 0, me: 1 }, ...notable.filter(n => own.includes(n.id) && n.id !== path.id), ...path.ids.slice().reverse().filter(e => rank[e.id] === undefined && e.id !== path.id).filter((e, i) => i % 3 === 0).map(e => ({ id: e.id, r: 3 })), ...notable.filter(n => n.r === 0 && !path.set.has(n.id)).map(n => ({ ...n, faint: 1 }))]; }
    else if (v.k > 2.2) { const near = []; api.P.forEach(p => { const q = L.pos[p.id]; if (!q || rank[p.id] !== undefined || L.meta[p.id]) return; const x = X(q), y = Y(q); if (x > 0 && y > 0 && x < W && y < H) near.push([api.size(p.id), p.id]); }); near.sort((a, b) => b[0] - a[0]); list = notable.concat(near.slice(0, 120).map(n => ({ id: n[1], r: 3 }))); }
    const cap = Math.round(W * H / (phone ? 7600 : 15000)) + 4; let n = 0; const dots = list.slice(0, 9).map(e => L.pos[e.id]).filter(Boolean).map(p => ({ x: X(p), y: Y(p) }));
    for (const e of list) { if (n >= cap) break; const p = L.pos[e.id]; if (!p) continue; const x = X(p), y = Y(p); if (x < 4 || y < 4 || x > W - 4 || y > H - inset - 4) continue;
      const son = e.id in api.groups, big = son || e.id === 'adam' || e.id === 'nuh', fs = son ? (phone ? 17 : 22) : big ? (phone ? 14.5 : 17) : e.me ? 15 : e.r === 1 ? (phone ? 12.5 : 14.5) : phone ? 11.5 : 12.5;
      let s = api.by[e.id].n.replace(/ \([^)]*\)$/, ''); if (s.length > 22) s = s.slice(0, 20).trimEnd() + '…'; ctx.font = `${big || e.me ? 800 : e.r === 1 ? 700 : 600} ${fs}px "Plus Jakarta Sans",Amiri,sans-serif`; const sub = son && !path ? api.size(e.id).toLocaleString('en-US') + ' kad' : '', w = Math.max(ctx.measureText(s).width, sub ? 52 : 0), h = fs + (sub ? 15 : 0), g = big ? 11 : 7;
      const spots = [[x + g, y - h / 2], [x - g - w, y - h / 2], [x - w / 2, y - g - h], [x - w / 2, y + g], [x + g - 2, y - h - 2], [x - g - w + 2, y - h - 2], [x + g - 2, y + 3], [x - g - w + 2, y + 3], [x - w / 2, y - g - h - 9], [x - w / 2, y + g + 9], [x - w * .2, y + g], [x - w * .8, y + g], [x - w * .2, y - g - h], [x - w * .8, y - g - h]];
      const ok = spots.find(([a, b]) => a > 5 && b > 4 && a + w < W - 5 && b + h < H - inset - 3 && !out.some(o => a < o.x + o.w + 5 && a + w + 5 > o.x && b < o.y + o.h + 2 && b + h + 2 > o.y) && !dots.some(d => (d.x !== x || d.y !== y) && d.x > a - 4 && d.x < a + w + 4 && d.y > b - 3 && d.y < b + h + 3)); if (!ok) continue;
      const [a, b] = ok; out.push({ id: e.id, x: a, y: b, w, h }); n++; ctx.globalAlpha = al * (e.faint ? .55 : 1); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.direction = 'ltr'; ctx.lineJoin = 'round'; ctx.lineWidth = 3.4; ctx.strokeStyle = 'rgba(14,18,18,.74)'; const by0 = b + fs * .82; ctx.strokeText(s, a, by0);
      ctx.fillStyle = e.me ? '#DCEB94' : big ? '#FFFFFF' : e.r === 1 ? HUE[L.group[e.id]][4] : '#C6C8BE'; ctx.fillText(s, a, by0);
      if (sub) { ctx.font = `600 ${phone ? 11.5 : 13}px "Plus Jakarta Sans",sans-serif`; ctx.strokeText(sub, a, by0 + 15); ctx.fillStyle = HUE[e.id][4]; ctx.fillText(sub, a, by0 + 15); } }
    boxes = out; }

  // ---------- Picking ----------
  // A name or a bright card wins; then the exact card when zoomed in or with a mouse; then the branch under the finger.
  function pick(x, y, fine) {
    const exact = r => { let e = null, ed = r; api.P.forEach(p => { const q = L.pos[p.id]; if (!q) return; const d = Math.hypot(X(q) - x, Y(q) - y); if (d < ed) { ed = d; e = p.id; } }); return e; };
    if (v.k >= 2.2) { const e = exact(6); if (e) return e; }
    const b = boxes.find(o => x > o.x - 5 && x < o.x + o.w + 5 && y > o.y - 7 && y < o.y + o.h + 7); if (b) return b.id;
    let best = null, bd = fine ? 11 : 22; notable.forEach(({ id }) => { const p = L.pos[id]; if (!p) return; const d = Math.hypot(X(p) - x, Y(p) - y); if (d < bd) { bd = d; best = id; } });
    if (best && (!fine || bd < 6)) return best;
    if (fine || v.k >= 2.2) { const e = exact(fine ? 9 : 18); if (e) return e; }
    if (best) return best; const d = L.discs.filter(o => Math.hypot(X(o) - x, Y(o) - y) < o.R * v.k + 6).sort((a, c) => a.R - c.R)[0]; return d ? d.id : null; }

  // ---------- Motion ----------
  const now = () => (globalThis.performance || Date).now(), req = f => (globalThis.requestAnimationFrame || (g => setTimeout(() => g(now()), 16)))(f);
  const paint = () => { if (raf) return; raf = req(() => { raf = 0; draw(); }); };
  const settle = () => { clearTimeout(moving); moving = setTimeout(() => { moving = 0; paint(); }, 140); };
  function play() { if (still()) { t = 1; return paint(); } anim = { s: now() }; t = 0; const step = () => { if (!anim) return; t = Math.min(1, (now() - anim.s) / 2600); draw(); if (t < 1) req(step); else { anim = null; draw(); } }; step(); }
  const home = () => { const f = (L.H - inset) / L.H; return inset ? { k: f, x: L.W * (1 - f) / 2, y: 0 } : { k: 1, x: 0, y: 0 }; };
  let tw = 0; function moveTo(to) { const from = { ...v }, s = now(), my = ++tw; if (still()) { v = to; return paint(); } const step = () => { if (my !== tw) return; const u = Math.min(1, (now() - s) / 320), e = 1 - Math.pow(1 - u, 3); v = { k: lerp(from.k, to.k, e), x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e) }; settle(); draw(); if (u < 1) req(step); }; step(); }
  const bound = () => { const w = L.W * v.k, h = L.H * v.k, m = 60; v.x = w <= L.W ? (L.W - w) / 2 : clamp(v.x, L.W - w - m, m); v.y = h <= L.H ? clamp(v.y, 0, L.H - h) : clamp(v.y, L.H - inset - h - m, m); };
  function zoom(f, x = L.W / 2, y = (L.H - inset) / 2, smooth) { const k = clamp(v.k * f, inset ? home().k : 1, 14), q = k / v.k, to = { k, x: x - (x - v.x) * q, y: y - (y - v.y) * q }; tw++; if (smooth) { const o = v; v = to; bound(); const b = v; v = o; moveTo(b); } else { v = to; bound(); settle(); paint(); } }

  return {
    show(o = {}) { if (!prepare()) return; if (o.play) play(); else { t = 1; anim = null; draw(); } },
    resize() { if (prepare()) { v = home(); anim = null; t = 1; draw(); } },
    select(id, h = 0) { const was = v.k <= home().k * 1.001; sel = id; hover = null; inset = h; anim = null; t = 1; const q = id && L.pos[id]; if (was || (q && (X(q) < 16 || X(q) > L.W - 16 || Y(q) < 16 || Y(q) > L.H - inset - 16))) moveTo(home()); else paint(); },
    hover(id) { if (sel || anim || hover === id) return; hover = id; paint(); },
    pick, zoom, play, paint, draw,
    drag(dx, dy) { tw++; v.x += dx; v.y += dy; bound(); settle(); paint(); },
    // Part of the picture on screen, in layout units, and the reverse: bring a point to the middle.
    view() { return { x: -v.x / v.k, y: -v.y / v.k, w: L.W / v.k, h: (L.H - inset) / v.k }; },
    center(x, y) { tw++; v.x = L.W / 2 - x * v.k; v.y = (L.H - inset) / 2 - y * v.k; bound(); settle(); paint(); },
    // Named branch nearest to a point, for large targets on a small picture.
    near(x, y) { let best = null, bd = 1e9; const all = L.discs.filter(d => !d.small).map(d => [d.id, d.x, d.y, d.R]).concat(['adam', 'nuh', ...Object.keys(api.groups)].map(i => [i, L.pos[i].x, L.pos[i].y, 0])); all.forEach(([i, a, b, R]) => { const d = Math.hypot(a - x, b - y) - R; if (d < bd) { bd = d; best = i; } }); return best; },
    fit() { moveTo(home()); }, get zoomed() { return v.k > home().k * 1.01; }, get L() { return L; }, get v() { return v; }, get boxes() { return boxes; }, get sel() { return sel; }, get busy() { return !!anim; },
    screen(id) { const p = L.pos[id]; return p && { x: X(p), y: Y(p) }; },
  };
}
return { create };
})();
