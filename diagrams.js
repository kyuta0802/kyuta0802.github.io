/* 課題の趣旨を伝える、動くダイアグラム。
   1つの課題に1つの関数。300×200の紙に描くつもりで書く。records.js の id（または KADAI の4つ目）と名前をそろえる。
   使う色は、白（もの）・薄い白（背景）・緑（この課題で考えること）だけ。 */
window.DIA = {};
{
  const D = window.DIA, PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos;
  const W = '#f3f4f1', M = 'rgba(243,244,241,.5)', F = 'rgba(243,244,241,.2)', G = '#35a046', H = '#6fe37f', N = '#121614', GF = 'rgba(53,160,70,.28)', WF = 'rgba(243,244,241,.1)';
  let g, K = 1, S = 1;
  const cl = x => x < 0 ? 0 : x > 1 ? 1 : x, E = (u, a, b) => { u = cl((u - a) / (b - a)); return u * u * (3 - 2 * u); }, mix = (a, b, u) => a + (b - a) * u;
  const R = i => { const s = sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const ph = (t, p = 8) => (t / p + .72) % 1;
  const P = (pts, c = W, w = 1.2, close, fill) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (close || fill) g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (c) { g.strokeStyle = c; g.lineWidth = w * K; g.stroke(); } };
  const L = (a, b, x, y, c, w) => P([[a, b], [x, y]], c, w);
  const C = (x, y, r, c = W, fill, w = 1.2) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (c) { g.strokeStyle = c; g.lineWidth = w * K; g.stroke(); } };
  const A = (x, y, r, a, b, c = W, w = 1.2) => { g.beginPath(); g.arc(x, y, r, a, b); g.strokeStyle = c; g.lineWidth = w * K; g.stroke(); };
  const B = (x, y, w, h, c = W, fill, lw) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, lw, 1, fill);
  const T = (s, x, y, c = M, z = 11, al = 'center', we = 700) => { if (z * S < 6.5) return; g.font = `${we} ${z}px Archivo,"Zen Kaku Gothic New",sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y); };
  const arrow = (x, y, a, z = 5, c = W) => P([[x - cos(a - .5) * z, y - sin(a - .5) * z], [x, y], [x - cos(a + .5) * z, y - sin(a + .5) * z]], c, 1.3);
  const al = (a, f) => { const o = g.globalAlpha; g.globalAlpha = o * cl(a); if (a > .004) f(); g.globalAlpha = o; };
  const at = (x, y, a, f, s = 1) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); f(); g.restore(); };
  const part = (pts, u) => { const n = (pts.length - 1) * cl(u), k = Math.floor(n), o = pts.slice(0, k + 1); if (k < pts.length - 1) o.push([mix(pts[k][0], pts[k + 1][0], n - k), mix(pts[k][1], pts[k + 1][1], n - k)]); return o; };
  const V = (a, tl, cx, cy, s) => (x, y, z = 0) => { const X = x * cos(a) - y * sin(a), Y = x * sin(a) + y * cos(a); return [cx + X * s, cy + Y * s * sin(tl) - z * s * cos(tl), Y * cos(tl) + z * sin(tl)]; };
  const box = (v, x, y, z, a, b, c, st = W, fi = N, lw = 1.1) => {
    const q = (i, j, k) => v(x + i * a, y + j * b, z + k * c), f = [[[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]].map(p => p.map(n => q(...n)));
    f.sort((m, n) => m.reduce((s, p) => s + p[2], 0) - n.reduce((s, p) => s + p[2], 0)); f.slice(3).forEach(p => P(p, st, lw, 1, fi));
  };
  const boxes = (v, list) => list.map(b => [v(b[0] + b[3] / 2, b[1] + b[4] / 2, b[2] + b[5] / 2)[2], b]).sort((a, b) => a[0] - b[0]).forEach(([, b]) => box(v, ...b));
  const house = (x, y, s, c = W, k = 0, fi) => { const r = R(k) * .5; P(k % 3 == 0 ? [[-1, 0], [-1, -1 - r], [0, -1.7 - r], [1, -1 - r], [1, 0]].map(p => [x + p[0] * s, y + p[1] * s]) : k % 3 == 1 ? [[-.7, 0], [-.7, -2 - r], [.7, -2 - r], [.7, 0]].map(p => [x + p[0] * s, y + p[1] * s]) : [[-1.2, 0], [-1.2, -.9], [0, -1.4 - r], [1.2, -.9 - r], [1.2, 0]].map(p => [x + p[0] * s, y + p[1] * s]), c, 1.1, 1, fi); };

  /* ---------- 写真つきの記録にある課題 ---------- */
  D['spaghetti-tower'] = t => {
    const u = ph(t, 9), up = E(u, 0, .4), q = E(u, .46, .54) * (1 - E(u, .88, .96)), n = 6, sh = sin(t * 11) * 5 * q, v = V(t * .25, .3, 150, 176, 1);
    const p = (i, k) => { const r = 34 - i * 3.6, a = k * TAU / 3 + i * .5, z = i * 25, f = (i / n) ** 1.6, o = v(cos(a) * r, sin(a) * r, z); return [o[0] + sh + sin(t * 11 - 1.1) * 15 * q * f, o[1]]; };
    P([[70 + sh, 180], [230 + sh, 180]], M, 1.4); for (let i = 0; i < 9; i++) L(78 + i * 18 + sh, 180, 72 + i * 18 + sh, 186, F);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const a = E(up * n, i, i + 1); if (a <= 0) continue; const m = Math.max(0, sin(t * 11 + k * 2.1)) * q * (1 - i / n), s = [p(i, k), p(i + 1, k), p(i, (k + 1) % 3), p(i + 1, (k + 1) % 3)]; al(a, () => { P([s[0], s[1]], m > .25 ? H : W, 1.2 + m * 2.4); P([s[0], s[3]], m > .4 ? G : M, 1); P([s[1], s[3]], W, 1); }); }
    al(q, () => { arrow(48 - sin(t * 11) * 5, 180, PI, 6, H); L(48 - sin(t * 11) * 5, 180, 62, 180, H); arrow(252 + sin(t * 11) * 5, 180, 0, 6, H); L(252 + sin(t * 11) * 5, 180, 238, 180, H); });
  };
  D['trump-morphogenesis'] = t => {
    const u = ph(t, 10), n = 1 + Math.floor(E(u, .06, .62) * 43), v = V(t * .35, .62, 150, 108, 1), q = [];
    for (let i = 0; i < n; i++) { const a = i * .74, rr = 30 + 26 * sin(i / 44 * PI), z = (i - 22) * 2.9, e = [cos(a), sin(a)], f = [-sin(a), cos(a)], c = (s, k) => v(e[0] * (rr + k * 15) + f[0] * s * 11, e[1] * (rr + k * 15) + f[1] * s * 11, z + k * 9 + s * 6); const p = [c(-1, -1), c(1, -1), c(1, 1), c(-1, 1)]; q.push([p[0][2] + p[2][2], p, i]); }
    q.sort((a, b) => a[0] - b[0]).forEach(([, p, i]) => P(p, i === n - 1 && n < 44 ? H : i % 4 ? W : H, 1, 1, i === n - 1 && n < 44 ? GF : 'rgba(18,22,20,.82)'));
    B(22, 24, 18, 26, W, N); P([[31, 31], [35, 37], [31, 43], [27, 37]], 0, 0, 1, G); T('×' + n, 54, 37, W, 15, 'left', 800);
  };
  D['new-candle'] = t => {
    const u = ph(t, 10), n = 11, pr = i => 13 + 10 * Math.abs(sin(i * .95)) + (i % 2 ? 5 : 0), y = i => 168 - i * 11, open = E(u, .06, .24) - E(u, .6, .74), gap = 62 * (1 - open), fill = E(u, .28, .56), lit = E(u, .74, .82) * (1 - E(u, .96, 1)), R_ = [], cx = 150;
    for (let i = 0; i < n; i++) R_.push([pr(i), y(i)], [pr(i), y(i + 1)]);
    al(E(u, .24, .28) * (1 - E(u, .97, 1)), () => { const k = Math.floor(fill * n * 2), top = R_.slice(0, Math.max(2, k)); P(top.map(p => [cx + p[0], p[1]]).concat(top.slice().reverse().map(p => [cx - p[0], p[1]])), u > .6 ? W : H, 1.2, 1, u > .6 ? WF : GF); if (u > .6) for (let i = 1; i < n; i++) L(cx - pr(i), y(i), cx + pr(i), y(i), M, .8); });
    al(1 - E(u, .76, .86) + E(u, .97, 1), () => [-1, 1].forEach(s => { const b = R_.map(p => [cx + s * (p[0] + gap), p[1]]); P(b.concat([[cx + s * (44 + gap), y(n)], [cx + s * (44 + gap), 168]]), M, 1.1, 1, WF); }));
    if (u > .28 && u < .56) { L(cx, 18, cx, y(Math.max(1, Math.floor(fill * n))), H, 2.4); }
    al(lit, () => { const f = sin(t * 9) * 1.5; L(cx, y(n), cx, y(n) - 8, W); g.beginPath(); g.moveTo(cx, y(n) - 7); g.quadraticCurveTo(cx - 9, y(n) - 15, cx + f, y(n) - 29); g.quadraticCurveTo(cx + 9, y(n) - 15, cx, y(n) - 7); g.fillStyle = H; g.fill(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; L(cx + cos(a) * 24, y(n) - 16 + sin(a) * 24, cx + cos(a) * (30 + f), y(n) - 16 + sin(a) * (30 + f), G); } });
  };
  const HS = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [0, 0, 2]], HM = (() => { // 上に何も乗っていない住戸を、支えのある空きへ動かす手順
    const p = HS.map(q => q.slice()), out = [], has = (x, y, z) => p.some(q => q[0] === x && q[1] === y && q[2] === z);
    for (let j = 0; j < 12; j++) { const o = p.map((q, i) => i).filter(i => p[i][2] > 0 && !has(p[i][0], p[i][1], p[i][2] + 1) && (!out.length || out[out.length - 1][0] !== i)), i = o[Math.floor(R(j + 3) * o.length)], from = p[i]; p[i] = [9, 9, 9]; const fr = []; for (const z of [1, 2]) for (const x of [0, 1]) for (const y of [0, 1]) if (!has(x, y, z) && has(x, y, z - 1) && [x, y, z] + '' !== from + '') fr.push([x, y, z]); p[i] = fr[Math.floor(R(j + 9) * fr.length)] || from; out.push([i, from, p[i]]); }
    return out; })();
  D['reconfigurable-housing'] = t => {
    const c = t / 3.2, k = Math.floor(c) % 24, f = c % 1, pos = HS.slice(), n = k < 12 ? k : 23 - k; for (let j = 0; j < n; j++) pos[HM[j][0]] = HM[j][2];
    const [cur, a, b] = HM[n], from = k < 12 ? a : b, to = k < 12 ? b : a, e1 = E(f, .05, .3), e2 = E(f, .3, .65), e3 = E(f, .65, .92), p = [mix(from[0], to[0], e2), mix(from[1], to[1], e2), mix(mix(from[2], 3.3, e1), to[2], e3)], v = V(.7 + sin(t * .2) * .35, .5, 150, 138, 38);
    P([v(-1.5, -1.5), v(1.5, -1.5), v(1.5, 1.5), v(-1.5, 1.5)], F, 1, 1);
    boxes(v, pos.map((q, i) => i === cur ? [p[0] - .96, p[1] - .96, p[2] * .8, .92, .92, .74, H, 'rgba(30,74,38,.95)', 1.4] : [q[0] - .96, q[1] - .96, q[2] * .8, .92, .92, .74, W, N, 1]));
  };
  D['water-shooter'] = t => {
    const u = ph(t, 7), go = E(u, .14, .74), lv = mix(40, 128, go), bx = mix(128, 238, E(u, .2, .78)), on = u > .12 && u < .74, y = 152;
    P([[40, 34], [40, 160], [78, 160]], W, 1.5); P([[62, 34], [62, 142], [78, 142]], W, 1.5); P([[78, 138], [78, 164], [96, 156], [96, 146]], H, 1.5, 1, GF);
    B(41.5, lv, 19, 150 - lv, 0, GF); L(41, lv, 61, lv, H, 1.6);
    for (let i = 0; i < 5; i++) { const q = (t * .9 + i / 5) % 1; if (on) C(51 + sin(i * 9) * 5, mix(lv, 152, q), 1.4, 0, H); }
    if (on) for (let i = 0; i < 26; i++) { const q = (t * 2.2 + i / 26) % 1, d = bx - 12 - 98; L(98 + d * q, y + (R(i) - .5) * (3 + q * 9) + q * q * 3, 98 + d * Math.min(1, q + .05), y + (R(i) - .5) * (3 + q * 9) + q * q * 3, i % 3 ? H : W, 1.5); }
    L(98, 164, 276, 164, M); at(bx, y, (bx - 128) / 11, () => { C(0, 0, 11, W, N, 1.5); L(-11, 0, 11, 0, M); });
    const ok = E(u, .78, .84); P([[238, 170], [238, 176]], H, 1.5); C(238, y, 16 + ok * 5, `rgba(111,227,127,${.4 + ok * .6})`, 0, 1.1);
    L(28, 34, 28, 160, F); T('60cm', 24, 22, M, 11); L(96, 184, 238, 184, F); arrow(96, 184, PI, 4, M); arrow(238, 184, 0, 4, M); g.clearRect(150, 176, 36, 16); T('1.5m', 168, 184, M, 11);
  };
  D['wood-table'] = t => {
    const u = ph(t, 9), st = E(u, .34, .6), top = E(u, .6, .76), sc = E(u, .06, .32), v = V(.5 + t * .12, .42, 150, 160, 1);
    const br = k => Array.from({ length: 8 }, (_, i) => { const q = i / 7; return [q, (R(k * 9 + i) - .5) * 13 * sin(q * PI), (R(k * 7 + i + 40) - .5) * 13 * sin(q * PI)]; });
    for (let k = 0; k < 3; k++) { const a = k * TAU / 3, b = br(k), p = b.map(([q, dx, dy]) => { const r = mix(42, -20, q), o = v(cos(a) * r + dx, sin(a) * r + dy, q * 88), f = [40 + k * 78 + q * 60 + dx * .4, 66 + k * 24 + dy]; return [mix(f[0], o[0], st), mix(f[1], o[1], st)]; }); P(p, W, 3.4 - k * .5); P(p.slice(2, 4).map((q, i) => i ? [q[0] + 6, q[1] - 12] : q), M, 1.4);
      al(sc * (1 - E(u, .34, .42)), () => p.forEach((q, i) => { if (i / 7 <= sc) { C(q[0], q[1], 5 - R(k + i) * 2, H, 0, 1); } })); }
    al(E(u, .58, .64), () => { const z = mix(150, 88, top), e = (z, r) => Array.from({ length: 40 }, (_, i) => v(cos(i / 40 * TAU) * r, sin(i / 40 * TAU) * r, z)); P(e(z, 62), H, 1.5, 1, '#16241a'); P(e(z + 4, 62), H, 1.5, 1, '#1a2c1f'); [44, 28, 13].forEach(r => P(e(z + 4, r), G, .9, 1)); });
  };
  D['sweets-share-house'] = t => {
    const u = ph(t, 10), w = 9, h = 6, n = w * h, lay = E(u, 0, .42) * n, eat = E(u, .48, .64) * 13, fix = E(u, .68, .88) * 13, x0 = 87, y0 = 168;
    L(50, y0, 250, y0, M); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i, d = cl(lay - k); if (d <= 0 || (i > 3 && i < 6 && j < 3)) continue; const r = [...Array(13)].findIndex((_, m) => Math.floor(R(m + 5) * n) === k), gone = r >= 0 && r < eat, back = r >= 0 && r < fix, x = x0 + i * 14 + (j % 2 ? 1.5 : -1.5), y = y0 - 14 - j * 14 - (1 - d) * 34; if (gone && !back) { P([[x + 2, y + 12], [x + 5, y + 8], [x + 8, y + 11], [x + 11, y + 7]], M, .9); continue; } B(x, y, 12.5, 12.5, back ? H : W, back ? GF : WF, 1.1); C(x + 6.2, y + 6.2, 1.6, 0, back ? H : M); }
    const rf = E(u, .4, .47), ry = y0 - h * 14; al(rf, () => { const o = (1 - rf) * -26; P([[x0 - 12, ry + o], [150, ry - 42 + o], [x0 + w * 14 + 12, ry + o]], W, 1.4, 1, N); for (let i = 0; i < 7; i++) C(x0 + 10 + i * 18, ry + 2 + o, 6, W, N, 1); });
    const r = E(u, .46, .5) * (1 - E(u, .95, 1)); al(r, () => { A(262, 42, 15, -PI / 2, -PI / 2 + TAU * E(u, .46, .95), H, 2); T(u < .66 ? '住む' : '直す', 262, 70, W, 12); });
  };
  D['material-research'] = t => {
    const c = t / 9 % 1, cx = 150, cy = 100, r = 66, a = -PI / 2 + c * TAU, x = cx + cos(a) * r * 1.35, y = cy + sin(a) * r;
    g.beginPath(); g.ellipse(cx, cy, r * 1.35, r, 0, 0, TAU); g.strokeStyle = F; g.lineWidth = 1.2 * K; g.stroke(); g.beginPath(); g.ellipse(cx, cy, r * 1.35, r, 0, a - 1.5, a); g.strokeStyle = G; g.lineWidth = 2 * K; g.stroke();
    [0, 1, 2].forEach(i => { const q = -PI / 2 + (i + .5) * TAU / 3; at(cx + cos(q) * r * 1.35, cy + sin(q) * r, 0, () => arrow(0, 0, Math.atan2(cos(q), -sin(q) * 1.35), 7, M)); });
    const s = c * 3, k = Math.floor(s), f = E(s - k, .55, 1), fr = k === 0 ? f : k === 1 ? 1 : 1 - f;
    g.beginPath(); g.arc(x, y, 25, 0, TAU); g.fillStyle = N; g.fill();
    for (let i = 0; i < 16; i++) { const b = i / 16 * TAU, e = [(R(i) - .5) * 44, (R(i + 30) - .5) * 44], ring = [cos(b) * 17, sin(b) * 17], so = [cos(b) * 8.5 * (1 + .2 * sin(b)), sin(b) * 20], q = k < 1 || (k === 1) ? ring : so, z = [mix(q[0], e[0], fr), mix(q[1], e[1], fr)], z2 = k === 1 && s - k > .5 ? z : z; at(x + z2[0], y + z2[1], b + fr * R(i) * 4 + PI / 2, () => B(-3.2, -2.4, 6.4, 4.8, k === 2 ? H : W, k === 2 ? GF : WF, 1.1)); }
    const st = ['捨てられたもの', 'ほぐす', '別のものになる']; T(st[k], cx, cy, W, 14);
  };
  D['vampire-house'] = t => {
    const d = t / 10 % 1, day = d < .55, a = PI * (day ? d / .55 : (d - .55) / .45), sx = 150 - cos(a) * 126, sy = 152 - sin(a) * 126, o = day ? 1 - E(d, 0, .07) : E(d, .55, .63);
    L(16, 164, 284, 164, M); if (day) { C(sx, sy, 9, H, GF); for (let i = 0; i < 10; i++) { const b = i / 10 * TAU + t * .3; L(sx + cos(b) * 13, sy + sin(b) * 13, sx + cos(b) * 18, sy + sin(b) * 18, H); } } else { C(sx, sy, 9, 0, W); C(sx + 4, sy - 2, 8, 0, N); }
    if (day) for (let i = 0; i < 9; i++) { const x = 102 + i * 12, y = x < 150 ? 100 - (x - 94) * .62 : 65 + (x - 150) * .62; al(.75, () => L(mix(sx, x, .16), mix(sy, y, .16), x, y, G, .9)); }
    P([[94, 164], [94, 100], [150, 64], [206, 100], [206, 164]], W, 1.6, 0, N); P([[102, 160], [102, 104], [150, 74], [198, 104], [198, 160]], 0, 0, 1, day ? '#050706' : '#17221a');
    for (let i = 0; i < 6; i++) { const y = 112 + i * 8; [[110, 18], [172, 18]].forEach(([x, w]) => { const e = o * 3.6; P([[x, y - 3.8 + e], [x + w, y - 3.8 + e], [x + w, y + 3.8 - e], [x, y + 3.8 - e]], o > .5 ? H : W, 1, 1, o > .5 ? 0 : WF); }); }
    const bat = (x, y, s) => { const f = sin(t * 13) * 5; P([[x, y], [x - 7 * s, y - f], [x - 14 * s, y - f + 4], [x - 7 * s, y + 3], [x, y + 5], [x + 7 * s, y + 3], [x + 14 * s, y - f + 4], [x + 7 * s, y - f]], H, 1.2, 1, GF); };
    if (day) { P([[141, 128], [146, 122], [154, 122], [159, 128], [155, 158], [145, 158]], M, 1.1, 1, WF); } else { const q = E(d, .62, .9); bat(150 + sin(q * 5) * 70, mix(130, 34, q), 1); }
  };
  D['referenced-design'] = t => {
    const u = ph(t, 9), pt = [[56, 52], [96, 88], [78, 148], [134, 44], [214, 56], [250, 96], [222, 150], [172, 160], [120, 132]], path = [[40, 180], [100, 116], [196, 128], [184, 92]], s = E(u, .1, .7) * 3, k = Math.min(2, Math.floor(s)), x = mix(path[k][0], path[k + 1][0], E(s - k, 0, 1)), y = mix(path[k][1], path[k + 1][1], E(s - k, 0, 1)), ok = E(u, .72, .8);
    L(150, 14, 150, 188, F); L(18, 100, 282, 100, F); arrow(150, 14, -PI / 2, 5, M); arrow(282, 100, 0, 5, M);
    pt.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y), n = cl(1.5 - d / 78); if (n > 0) al(n, () => L(p[0], p[1] - 6, x, y - 6, G, 1.1)); house(p[0], p[1], 7.5, n > .35 ? W : M, i, N); });
    house(x, y, 10, H, 0, '#1d3a24'); al(ok, () => { C(x, y - 7, 18 + (1 - ok) * 14, H, 0, 1.4); T('ここに立つ', x, y + 22, H, 12); });
  };
  D['new-dishes'] = t => {
    const c = t / 2.6, k = Math.floor(c), f = c - k, n = 10, cx = 150, cy = 100, p = i => [cx + cos(i / n * TAU + t * .08) * 108, cy + sin(i / n * TAU + t * .08) * 76];
    const sh = (i, x, y, s, st, fi) => i % 5 === 0 ? C(x, y, s, st, fi) : i % 5 === 1 ? P([[x, y - s], [x + s, y + s * .8], [x - s, y + s * .8]], st, 1.2, 1, fi) : i % 5 === 2 ? B(x - s * .8, y - s * .8, s * 1.6, s * 1.6, st, fi) : i % 5 === 3 ? (g.beginPath(), g.ellipse(x, y, s * 1.3, s * .6, .6, 0, TAU), fi && (g.fillStyle = fi, g.fill()), g.strokeStyle = st, g.lineWidth = 1.2 * K, g.stroke()) : P([0, 1, 2, 3, 4, 5].map(j => [x + cos(j / 6 * TAU) * s, y + sin(j / 6 * TAU) * s]), st, 1.2, 1, fi);
    const pick = [0, 1, 2].map(j => (Math.floor(R(k * 3.7) * n) + [0, 3, 7][j] + k) % n); C(cx, cy, 34, W, N, 1.4); C(cx, cy, 25, F);
    for (let i = 0; i < n; i++) { const q = p(i), j = pick.indexOf(i), m = j >= 0 ? E(f, .12 + j * .08, .5 + j * .08) * (1 - E(f, .9, 1)) : 0; if (j >= 0) al(1 - E(f, .8, .95), () => L(q[0], q[1], cx, cy, G, 1)); const x = mix(q[0], cx + (j - 1) * 11, m), y = mix(q[1], cy + (j === 1 ? -7 : 5), m); sh(i, x, y, 8, j >= 0 ? H : M, j >= 0 ? GF : N); }
  };

  /* ---------- 2026年度の課題 ---------- */
  D.grasshopper = t => {
    const a = sin(t * .8), nd = (x, y, w, s, c = W) => { B(x, y, w, 22, c, N); T(s, x + w / 2, y + 11.5, c, 10); };
    const wire = (x, y, X, Y, o) => { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 26, y, X - 26, Y, X, Y); g.strokeStyle = M; g.lineWidth = 1.2 * K; g.stroke(); const q = (t * .6 + o) % 1, m = 1 - q, bx = m ** 3 * x + 3 * m * m * q * (x + 26) + 3 * m * q * q * (X - 26) + q ** 3 * X, by = m * m * (1 + 2 * q) * y + q * q * (3 - 2 * q) * Y; C(bx, by, 2.2, 0, H); };
    wire(84, 49, 106, 88, 0); wire(84, 143, 106, 100, .4); wire(150, 94, 184, 94, .7); B(16, 38, 68, 22, W, N); L(24, 49, 76, 49, M); C(50 + a * 24, 49, 5, 0, H); B(16, 132, 68, 22, W, N); L(24, 143, 76, 143, M); C(50 + sin(t * .5 + 1) * 24, 143, 5, 0, H); nd(106, 83, 44, '回転', W);
    const v = V(.5, .5, 232, 166, 1), b = 24 + sin(t * .5 + 1) * 9; for (let i = 0; i < 18; i++) { const r = b * (1 - .35 * sin(i / 17 * PI)), q = a * i * .11; P([0, 1, 2, 3].map(j => v(cos(q + j * PI / 2) * r, sin(q + j * PI / 2) * r, i * 7.4)), i % 3 ? W : H, 1.1, 1, 'rgba(18,22,20,.55)'); }
  };
  D.movie = t => {
    const u = ph(t, 9), q = E(u, .04, .45), br = (x, y, a, l, d, s) => { const e = E(q * 4, 3 - d, 4 - d); if (e <= 0) return; const X = x + cos(a) * l * e, Y = y + sin(a) * l * e; L(x, y, X, Y, d < 1 ? H : M, 1.1); if (e > .9) { C(X, Y, d < 1 ? 2.6 : 2, 0, d < 1 ? H : W); if (d > 0) { br(X, Y, a - .5 - R(s) * .2, l * .72, d - 1, s * 2 + 1); br(X, Y, a + .5 + R(s + 5) * .2, l * .72, d - 1, s * 2 + 2); } } };
    for (let i = 0; i < 5; i++) br(150, 64, i / 5 * TAU + .3, 26, 3, i + 2); C(150, 64, 8, W, N, 1.5); T('好', 150, 64.5, W, 9);
    const r = E(u, .42, .56); al(r, () => { const o = (t * 26) % 58; g.save(); g.beginPath(); g.rect(14, 128, 272, 56); g.clip(); g.fillStyle = N; g.fillRect(14, 128, 272, 56); L(14, 129, 286, 129); L(14, 183, 286, 183); for (let i = -1; i < 6; i++) { const x = 14 + i * 58 - o + 58, k = i + Math.floor(t * 26 / 58); B(x, 137, 50, 38, M); C(x + 10 + ((k % 6 + 6) % 6) * 6, 163 - sin(((k % 6 + 6) % 6) / 5 * PI) * 17, 5, H, GF); L(x + 4, 168, x + 46, 168, M); for (let j = 0; j < 5; j++) { B(x + j * 11.6, 131, 4, 3, F); B(x + j * 11.6, 178, 4, 3, F); } } g.restore(); P([[150, 124], [145, 117], [155, 117]], 0, 0, 1, H); });
  };
  D.titanic = t => {
    const u = ph(t, 10), s = E(u, .1, .4), c = E(u, .48, .74), n = [32, 28, 71], live = [20, 12, 18], w = [5, 5, 9], X = [38, 106, 174]; let id = 0;
    n.forEach((m, k) => { for (let i = 0; i < m; i++, id++) { const q = R(id) * TAU, r = Math.sqrt(R(id + 200)), x0 = 150 + cos(q) * r * 112, y0 = 92 + sin(q) * r * 46, x = X[k] + (i % w[k]) * 10.6, y = 156 - Math.floor(i / w[k]) * 10.6, d = cl(s * 1.6 - R(id + 70) * .6), e = d * d * (3 - 2 * d), on = i < live[k] && c * live[k] > i; C(mix(x0, x, e), mix(y0, y, e) + sin(t * 1.4 + id) * 1.6 * (1 - e), 3.6, on ? H : c > 0 && i >= live[k] ? F : M, on ? G : 0, 1.1); } });
    al(1 - s * 1.5, () => P([[26, 128], [274, 128], [252, 160], [52, 160]], W, 1.4)); al(E(u, .34, .44), () => { L(28, 166, 276, 166, M); ['1等', '2等', '3等'].forEach((z, k) => T(z, X[k] + (w[k] - 1) * 5.3, 179, W, 12)); }); al(c, () => T('● 生き残った人', 150, 22, H, 12));
  };
  D['pea-sprouts'] = t => {
    const u = ph(t, 9), q = E(u, .04, .8), hh = [64, 26, 112], nm = ['A ふつう', 'B 育てない', 'C 育てる']; T(`${Math.round(q * 14)}日目`, 20, 20, W, 12, 'left');
    for (let k = 0; k < 3; k++) { const x = 28 + k * 88, y = 164; P([[x, y - 16], [x + 5, y], [x + 63, y], [x + 68, y - 16]], k === 1 ? W : W, 1.4, 1, N); if (k === 1) P([[x - 3, y - 18], [x - 3, y - 62], [x + 71, y - 62], [x + 71, y - 18]], M, 1.1); if (k === 2) { C(x + 34, 26, 7, H, GF); for (let j = -2; j < 3; j++) L(x + 34 + j * 7, 36, x + 34 + j * 13, 47, G); }
      for (let i = 0; i < 9; i++) { const h = hh[k] * q * (.72 + R(i + k * 9) * .3), X = x + 8 + i * 6.5, s = sin(t * 1.1 + i + k) * h * .05 + (R(i + k * 20) - .5) * h * .12; g.beginPath(); g.moveTo(X, y - 16); g.quadraticCurveTo(X, y - 16 - h * .6, X + s, y - 16 - h); g.strokeStyle = k === 2 ? H : W; g.lineWidth = 1.2 * K; g.stroke(); const l = 2 + q * 3; [-1, 1].forEach(m => { g.beginPath(); g.ellipse(X + s + m * l * .8, y - 16 - h, l, l * .5, m * -.5, 0, TAU); g.fillStyle = k === 2 ? H : G; g.fill(); }); }
      T(nm[k], x + 34, 180, M, 11); }
  };
  D['new-dishes-2'] = t => {
    const c = t / 2 % 1, f = E(c, .1, .3) * (1 - E(c, .85, 1)), til = -f * .16; at(128, 140, til, () => { P([[-62, 0], [-50, 20], [50, 20], [62, 0]], W, 1.7, 1, N); P([[60, 4], [122, -8]], W, 4); });
    for (let i = 0; i < 9; i++) { const d = cl((c - .18 - R(i) * .08) / .62), h = sin(d * PI) * (54 + R(i + 4) * 46), x = 128 - 40 + i * 10 + sin(d * PI) * -14, y = 132 - h, s = 5; at(x, y, d * 7 * (i % 2 ? 1 : -1), () => i % 3 === 0 ? C(0, 0, s, H, GF) : i % 3 === 1 ? B(-s, -s * .6, s * 2, s * 1.2, W, WF) : P([[0, -s], [s, s], [-s, s]], W, 1.2, 1, WF)); }
    for (let i = 0; i < 7; i++) { const z = 10 + 5 * sin(t * 8 + i * 2); P([[86 + i * 14, 180], [90 + i * 14, 180 - z], [94 + i * 14, 180]], G, 1.3); }
    [[22, 16, 1, 1], [278, 16, -1, 1], [22, 186, 1, -1], [278, 186, -1, -1]].forEach(([x, y, a, b]) => P([[x + 16 * a, y], [x, y], [x, y + 12 * b]], M, 1.3)); if (sin(t * 4) > -.2) C(258, 30, 4, 0, H); T('REC', 246, 30.5, W, 10, 'right');
  };
  D.arduino = t => {
    const x = 58 + (1 - cos(t * .7)) * 46, n = cl((x - 58) / 92), y = 166; L(14, y, 286, y, M);
    const st = sin(t * 6) * 7 * Math.abs(sin(t * .7)); C(x, 104, 7.5, W, N, 1.5); P([[x, 112], [x, 140]], W, 1.6); P([[x - st, y], [x, 140], [x + st, y]], W, 1.6); P([[x - 9, 128], [x, 117], [x + 9, 128]], W, 1.6);
    for (let i = 0; i < 4; i++) { const q = (t * .7 + i / 4) % 1; al((1 - q) * .9, () => A(178, 132, 8 + q * 86, PI * .82, PI * 1.18, H, 1.3)); } B(172, 122, 14, 20, H, GF); L(179, 142, 179, y, W);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 8; j++) { const X = 206 + i * 16, Y = 36 + j * 16, w = cl(n * 1.7 - (i + Math.abs(j - 4) * .5) * .16 + .18 * sin(t * 4 - i - j * .6) * n), r = 2 + w * 5.2; C(X, Y, r, w > .2 ? H : F, w > .2 ? `rgba(53,160,70,${w})` : 0, 1); }
  };
  D.diary = t => {
    const c = (t * 2.1 + 19.6) % 34, n = Math.min(28, c); for (let i = 0; i < 28; i++) { const x = 22 + (i % 7) * 37, y = 14 + Math.floor(i / 7) * 44, d = cl(n - i); B(x, y, 34, 41, F); if (d <= 0) continue; const now = i === Math.floor(n); for (let k = 0; k < 2; k++) { const bx = x + 9.5 + k * 15.5, s = 5.2 + R(i * 2 + k) * 1.6, kind = Math.floor(R(i * 3 + k * 7) * 5), h = 12 + R(i + k * 31) * 12, b = y + 36, sh = [[[-s, 0], [-s, -h], [0, -h - 6], [s, -h], [s, 0]], [[-s, 0], [-s, -h - 5], [s, -h - 5], [s, 0]], [[-s, 0], [-s * .5, -h - 4], [s * .5, -h - 4], [s, 0]], [[-s, 0], [-s, -h * .7], [s, -h - 5], [s, 0]], [[-s, 0], [-s, -h], [-s * .6, -h - 4], [0, -h - 6], [s * .6, -h - 4], [s, -h], [s, 0]]][kind].map(p => [bx + p[0], b + p[1]]); sh.push(sh[0]); P(part(sh, cl(d * 2 - k)), now ? H : W, 1.1); if (d > .95) for (let j = 1; j < 3; j++) L(bx - s * .5, b - j * 5, bx + s * .5, b - j * 5, M, .8); } }
  };
  D.zero = t => {
    const c = t / 1.5, k = Math.floor(c) % 10, f = c % 1, w = E(f, .02, .74), o = E(f, .8, 1); for (let i = Math.min(k, 9); i >= 0; i--) B(48 - i * 1.5, 22 + i * 2.2 - i, 108, 152, M, N, .9);
    al(1 - o, () => at(48 + o * -70, 22, -o * .3, () => { B(0, 0, 108, 152, W, '#171c19', 1.3); L(10, 18, 52, 18, H, 2.4); for (let i = 0; i < 8; i++) { const q = cl(w * 8 - i); if (q > 0) { const l = 46 + R(i + k * 8) * 42, pts = []; for (let j = 0; j <= 16; j++) pts.push([12 + l * j / 16, 36 + i * 14 + (R(i * 30 + j + k) - .5) * 5]); P(part(pts, q), W, 1.2); } } }));
    const cx = 224, cy = 78; C(cx, cy, 38, F, 0, 2); A(cx, cy, 38, -PI / 2, -PI / 2 + TAU * cl(f / .8), H, 3.4); T('1分', cx, cy, W, 18, 'center', 800); for (let i = 0; i < 10; i++) B(186 + i * 7.8, 142, 5.4, 12, i <= k ? H : F, i < k ? G : 0, 1); T(`${k + 1} / 10ページ`, cx, 170, M, 11);
  };
  D.vibe = t => {
    const u = ph(t, 8), s = u * 5.4, bl = [[8, 24, 64, 26], [8, 56, 29, 30], [43, 56, 29, 30], [8, 92, 64, 10], [8, 108, 64, 10], [22, 128, 36, 14]]; g.beginPath(); g.roundRect ? g.roundRect(194, 14, 80, 170, 11) : g.rect(194, 14, 80, 170); g.fillStyle = N; g.fill(); g.strokeStyle = W; g.lineWidth = 1.6 * K; g.stroke(); L(224, 23, 244, 23, M, 2);
    for (let i = 0; i < 3; i++) { const q = E(s, i * 1.4, i * 1.4 + .5), y = 28 + i * 52, w = [118, 92, 128][i]; al(q * (1 - E(u, .96, 1)), () => { P([[20, y], [20 + w, y], [20 + w, y + 32], [44, y + 32], [34, y + 42], [34, y + 32], [20, y + 32]], i === 2 ? H : W, 1.3, 1, N); const d = E(s, i * 1.4 + .1, i * 1.4 + .9); L(30, y + 12, 30 + (w - 20) * cl(d * 2), y + 12, M, 2); if (d > .5) L(30, y + 21, 30 + (w - 40) * cl(d * 2 - 1), y + 21, M, 2); }); for (let j = 0; j < 4; j++) { const e = (s - i * 1.4 - .7 - j * .07) / .5; if (e > 0 && e < 1) C(mix(20 + w, 194, e), y + 16 + sin(e * PI) * -10, 2.2, 0, H); } }
    bl.forEach((b, i) => { const q = E(s, 1 + i * .62, 1.5 + i * .62) * (1 - E(u, .96, 1)); al(q, () => B(194 + b[0], 14 + b[1] + (1 - q) * 8, b[2], b[3], i % 3 === 0 ? H : W, i % 3 === 0 ? GF : WF)); });
  };
  D['3d-pattern'] = t => {
    const u = ph(t, 9), z = E(u, .22, .5) * (1 - E(u, .9, 1)), tl = mix(PI / 2, .62, z), v = V(mix(0, .5 + sin(t * .3) * .2, z), tl, 150, 100 + z * 10, 23), h3 = Math.sqrt(3) / 2, tri = [];
    for (let j = -3; j < 3; j++) for (let i = -5; i < 5; i++) { const o = (j & 1) * .5, a = [i + o, j * h3], b = [i + 1 + o, j * h3], c = [i + .5 + o, (j + 1) * h3], d = [i + 1.5 + o, (j + 1) * h3]; tri.push([a, b, c], [b, d, c]); }
    const q = tri.map((p, k) => { const c = [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3], r = Math.hypot(...c); return [c, r, p]; }).filter(p => p[1] < 3.5).map(([c, r, p]) => { const h = z * (.35 + .75 * (1 + sin(r * 2.1 - t * 1.6)) * .5); return [v(c[0], c[1], 0)[2], c, h, p]; }).sort((a, b) => a[0] - b[0]);
    q.forEach(([, c, h, p]) => { const C0 = v(c[0], c[1], h), b = p.map(x => v(x[0], x[1], 0)); for (let i = 0; i < 3; i++) P([b[i], b[(i + 1) % 3], C0], h > .62 ? H : W, .9, 1, h > .62 ? 'rgba(24,60,32,.9)' : 'rgba(18,22,20,.85)'); });
  };
  D.revit = t => {
    const s = .5 + .5 * sin(t * .9), w = .12 + s * .44, v = V(.62, .5, 92, 118, 62); box(v, -.9, -.6, 0, 1.8, 1.2, .95, W, N, 1.4); const q = (a, z) => v(-.9 + a * 1.8, .6, z); P([q(w, .25), q(w + .3, .25), q(w + .3, .72), q(w, .72)], H, 1.6, 1, GF);
    L(160, 22, 160, 180, F); B(182, 26, 92, 60, W); B(187, 31, 82, 50, M); B(182 + w * 92, 80, 28, 7, H, G); T('平面', 176, 56, M, 10, 'right'); B(182, 118, 92, 50, W); L(174, 168, 282, 168, M); B(182 + w * 92, 130, 28, 24, H, GF); T('立面', 176, 142, M, 10, 'right');
    for (const X of [182 + w * 92, 182 + (w + .3) * 92]) { g.setLineDash([3, 3]); L(X, 87, X, 130, G, 1); g.setLineDash([]); }
  };
  D.project = t => {
    const a = [[92, 28], [24, 146], [160, 146]], q = [.5 + .5 * sin(t * .9), .5 + .5 * sin(t * .9 + 2.1), .5 + .5 * sin(t * .9 + 4.2)].map(x => .2 + x), s = q[0] + q[1] + q[2], x = a.reduce((z, p, i) => z + p[0] * q[i] / s, 0), y = a.reduce((z, p, i) => z + p[1] * q[i] / s, 0);
    P(a, W, 1.4, 1, N); a.forEach((p, i) => { L(p[0], p[1], x, y, G, .8 + q[i] * 2.6); C(p[0], p[1], 4 + q[i] * 3, W, N); }); C(x, y, 6, 0, H); T('品質', 92, 12, W, 12); T('費用', 24, 166, W, 12); T('納期', 160, 166, W, 12);
    const now = 196 + (t * 14) % 82; for (let i = 0; i < 7; i++) { const X = 196 + [0, 8, 20, 30, 38, 54, 64][i], w = [22, 26, 20, 32, 26, 20, 16][i], Y = 36 + i * 17, d = cl((now - X) / w); B(X, Y, w, 9, M); if (d > 0) B(X, Y, w * d, 9, 0, d < 1 ? H : G); } L(now, 26, now, 158, H, 1.1); L(194, 160, 282, 160, M); T('30人・3万円', 238, 174, M, 11);
  };
  D.photo = t => {
    const u = ph(t, 7), s = sin(t * .5), lx = 150 - s * 110, f = E(u, .84, .87) * (1 - E(u, .88, .97)), v = V(.6, .42, 150, 138, 34), d = [s * 1.5, .35]; P([v(-1 + 0, -1), v(1, -1), v(1 + d[0], -1 + d[1]), v(1 + d[0], 1 + d[1]), v(-1 + d[0], 1 + d[1]), v(-1, 1)], 0, 0, 1, 'rgba(53,160,70,.22)'); L(30, 152, 80, 152, F);
    box(v, -1, -1, 0, 2, 2, .5); box(v, -.7, -.9, .5, 1.2, 1.5, .62); box(v, -.2, -.5, 1.12, .9, .9, .6); C(lx, 20, 7, H, GF); for (let i = -1; i < 2; i++) L(lx + i * 6 + s * 6, 31, lx + i * 13 + s * 22, 46, G);
    const z = 1 - E(u, .2, .8) * .24, w = 112 * z, h = 78 * z, cx = 150 + sin(t * .8) * 8 * (1 - E(u, .6, .8)), cy = 102; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => P([[cx + a * (w - 18), cy + b * h], [cx + a * w, cy + b * h], [cx + a * w, cy + b * (h - 14)]], H, 1.8)); [-.33, .33].forEach(a => { L(cx + a * w, cy - h, cx + a * w, cy + h, F, .8); L(cx - w, cy + a * h, cx + w, cy + a * h, F, .8); }); if (f > 0) B(cx - w, cy - h, w * 2, h * 2, 0, `rgba(243,244,241,${f * .85})`);
  };
  D.reading = t => {
    const u = ph(t, 9), b = E(u, .1, .78), hs = [[104, 92], [104, 52], [150, 20], [196, 52], [196, 92], [104, 92], [140, 92], [140, 64], [162, 64], [162, 92]], y = 168; P(part(hs, b), H, 1.8);
    for (let i = 0; i < 16; i++) { const q = (t * .32 + i / 16) % 1; if (b > .02 && b < 1 || q > .5) { const s = i % 2 ? 1 : -1, x0 = 150 + s * (14 + R(i) * 50), e = part(hs, b).pop(); al(sin(q * PI) * (u < .8 ? 1 : 0), () => B(mix(x0, e[0], q * q) - 4, mix(142, e[1], q) , 8 * (1 - q * .7), 1.8, 0, W)); } }
    [-1, 1].forEach(s => { for (let k = 3; k >= 0; k--) { g.beginPath(); g.moveTo(150, y - k * 1.5); g.quadraticCurveTo(150 + s * 34, y - 26 - k * 1.5, 150 + s * 82, y - 10 - k * 1.5); g.lineTo(150 + s * 82, y - 34 - k * 1.5); g.quadraticCurveTo(150 + s * 34, y - 50 - k * 1.5, 150, y - 24 - k * 1.5); g.closePath(); g.fillStyle = N; g.fill(); g.strokeStyle = k ? F : W; g.lineWidth = 1.3 * K; g.stroke(); } });
    const f = t / 1.8 % 1, a = cos(f * PI); g.beginPath(); g.moveTo(150, y - 4); g.quadraticCurveTo(150 + a * 34, y - 30 - sin(f * PI) * 18, 150 + a * 82, y - 14 - sin(f * PI) * 26); g.lineTo(150 + a * 82, y - 38 - sin(f * PI) * 26); g.quadraticCurveTo(150 + a * 34, y - 54 - sin(f * PI) * 18, 150, y - 28); g.strokeStyle = M; g.lineWidth = 1.2 * K; g.stroke();
  };
  D.form = t => {
    const ws = ['ふわふわ', 'ギザギザ', 'くるくる', 'ポコポコ'], c = t / 3, k = Math.floor(c), f = c % 1, e = E(f, .78, 1), fn = [(x, o) => sin(x * 5 + o + t * .8) * 13 * (1 + .4 * sin(x * 2)), (x, o) => (Math.abs(((x * 3.2 + o * .2) % 1 + 1) % 1 - .5) * 4 - 1) * 17, (x, o) => sin(x * 12 + o) * 15, (x, o) => -Math.abs(sin(x * 8 + o * .3)) * 25 + 10], cr = [0, 0, 1, 0];
    for (let j = 0; j < 9; j++) { const pts = []; for (let i = 0; i <= 150; i++) { const x = i / 150, o = j * .5, s = j / 8, a = fn[k % 4](x * 3, o), b = fn[(k + 1) % 4](x * 3, o), ca = cr[k % 4], cb = cr[(k + 1) % 4], lx = mix(ca, cb, e) * cos(x * 36 + o) * 12, w = 170 + s * 64; pts.push([150 - w / 2 + x * w + lx, 66 + j * 12.5 + mix(a, b, e) * (.35 + s * .65) * Math.sqrt(sin(x * PI) + .02)]); } P(pts, j === 8 ? H : `rgba(243,244,241,${.25 + j * .09})`, j === 8 ? 2 : 1.1); }
    al(1 - E(f, .74, .88), () => T(ws[k % 4], 150, 24, W, 18, 'center', 900)); al(E(f, .88, 1), () => T(ws[(k + 1) % 4], 150, 24, W, 18, 'center', 900));
  };
  D.structure = t => {
    const q = (1 - cos(t * 1.5)) / 2, y = 150, ar = (x, Y, a, l) => { L(x, Y, x - cos(a) * l, Y - sin(a) * l, H, 1.8); arrow(x, Y, a, 6, H); }; L(20, y, 280, y, F);
    { const h = 92 - q * 13, b = q * 13, x = 56; g.beginPath(); g.moveTo(x - 13, y); g.quadraticCurveTo(x - 13 - b, y - h / 2, x - 13, y - h); g.lineTo(x + 13, y - h); g.quadraticCurveTo(x + 13 + b, y - h / 2, x + 13, y); g.closePath(); g.fillStyle = WF; g.fill(); g.strokeStyle = W; g.lineWidth = 1.5 * K; g.stroke(); for (let i = 1; i < 6; i++) { const z = i / 6, w = 13 + b * .5 * sin(z * PI); L(x - w, y - h * z, x + w, y - h * z, F); } ar(x, y - h - 4, PI / 2, 10 + q * 12); }
    { const x = 128, h = 70 + q * 24, w = 13 - q * 6; L(x - 22, 40, x + 22, 40, W, 2); g.beginPath(); g.moveTo(x - 13, 41); g.quadraticCurveTo(x - w + 3, 41 + h / 2, x - 13, 41 + h); g.lineTo(x + 13, 41 + h); g.quadraticCurveTo(x + w - 3, 41 + h / 2, x + 13, 41); g.closePath(); g.fillStyle = WF; g.fill(); g.strokeStyle = W; g.lineWidth = 1.5 * K; g.stroke(); ar(x, 47 + h + 10 + q * 10, PI / 2, 10 + q * 10); }
    { const x = 182, w = 94, yy = 100, s = q * 26; P([[x - 6, y], [x + 4, yy + 14], [x + 14, y]], M, 1.3); P([[x + w - 14, y], [x + w - 4, yy + 14], [x + w + 6, y]], M, 1.3); const c = (o, k) => { g.beginPath(); g.moveTo(x, yy + o); g.quadraticCurveTo(x + w / 2, yy + o + s * 2, x + w, yy + o); g.strokeStyle = k; g.lineWidth = 1.6 * K; g.stroke(); }; c(0, W); c(6.5, F); c(13, H); L(x, yy, x, yy + 13); L(x + w, yy, x + w, yy + 13); ar(x + w / 2, yy + s - 4, PI / 2, 12 + q * 12); }
    T('圧縮', 56, 174, W, 12); T('引っ張り', 128, 174, W, 12); T('曲げ', 229, 174, W, 12);
  };
  D.pavilion = t => {
    const u = ph(t, 10), m = E(u, .2, .52) * (1 - E(u, .95, 1)), r = E(u, .44, .72) * (1 - E(u, .95, 1)), v = V(.5 + t * .14, .5, 150, 138, 40), n = 8, z = (x, y, k) => (k - 1) * -.95 * (1 - m) + .5 * (1 - m) + r * 1.55 * (1 - x * x) * (1 - y * y * .55) + .02, q = i => i / n * 2 - 1;
    const ly = k => al(1, () => { const c = k === 2 ? H : k ? M : W; P([0, 1, 2, 3].map(i => v(...[[-1, -1], [1, -1], [1, 1], [-1, 1]][i].map(x => x * 1.2), (k - 1) * -.95 * (1 - m) + .5 * (1 - m))), F, .8, 1); if (k === 0) for (let i = 0; i <= n; i++) P(Array.from({ length: 17 }, (_, j) => { const x = j / 8 - 1; return v(x * 1.2, q(i) * 1.2, z(x, q(i), k)); }), c, 1.3); else if (k === 1) for (let i = 0; i <= n; i++) P(Array.from({ length: 17 }, (_, j) => { const y = j / 8 - 1; return v(q(i) * 1.2, y * 1.2, z(q(i), y, k)); }), c, 1); else for (let i = 0; i <= n; i += 2) for (let j = 0; j <= n; j += 2) { const p = v(q(i) * 1.2, q(j) * 1.2, z(q(i), q(j), k)); C(p[0], p[1], 2.4, 0, c); if (j < n && i < n) { const b = v(q(i + 2) * 1.2, q(j + 2) * 1.2, z(q(i + 2), q(j + 2), k)); L(p[0], p[1], b[0], b[1], G, 1.2); } } });
    ly(2); ly(1); ly(0); al(1 - m * 1.6, () => [['形', 0, W], ['素材', 1, M], ['構造', 2, H]].forEach(([s, k, c]) => T(s, 34, 138 - (k - 1) * -.95 * 35 - 18, c, 13)));
  };
  D.workplace = t => {
    const u = ph(t, 10), b = [[-2, -1.5, 0, 2, 1], [0, -1.5, 0, 2, 1], [-2, -.5, 0, 1, 2], [1, -.5, 0, 1, 1], [-2, -1.5, 1, 1, 2], [-1, -1.5, 1, 2, 1], [1, -1.5, 1, 1, 2], [-2, .5, 1, 2, 1], [-2, -1.5, 2, 2, 2], [0, -1.5, 2, 2, 1]], n = E(u, .03, .74) * (b.length + .2) * 1, v = V(.62 + sin(t * .25) * .2, .52, 138, 130, 33), l = [];
    P([v(-2.6, -2.1), v(2.6, -2.1), v(2.6, 2.1), v(-2.6, 2.1)], F, 1, 1); b.forEach((x, i) => { const d = cl((n - i)); if (d > 0) l.push([x[0] + .02, x[1] + .02, x[2] * .62 + (1 - d) * (1 - d) * 3, x[3] - .04, x[4] - .04, .58, i === Math.floor(n) || i % 4 === 3 ? H : W, i % 4 === 3 ? '#1d3a24' : N, 1.2]); });
    l.map(q => [v(q[0] + q[3] / 2, q[1] + q[4] / 2, q[2] * 1.6)[2], q]).sort((a, c) => a[0] - c[0]).forEach(([, q]) => { box(v, ...q); for (let i = .5; i < q[3]; i++) for (let j = .5; j < q[4]; j++) { const p = v(q[0] + i, q[1] + j, q[2] + .64); g.beginPath(); g.ellipse(p[0], p[1], 7, 4, 0, 0, TAU); g.fillStyle = N; g.fill(); g.strokeStyle = q[6]; g.lineWidth = K; g.stroke(); } });
    const k = Math.floor(t / 1.4) % 2; [[246, 30], [262, 62]].forEach(([x, y], i) => al(k === i ? 1 : .35, () => { P([[x - 22, y - 11], [x + 22, y - 11], [x + 22, y + 9], [x + (i ? 12 : -4), y + 9], [x + (i ? 16 : -12), y + 17], [x + (i ? 4 : -14), y + 9], [x - 22, y + 9]], i ? H : W, 1.3, 1, N); [-9, 0, 9].forEach((d, j) => C(x + d, y - 1 + (k === i ? sin(t * 7 - j) * 2 : 0), 1.8, 0, i ? H : W)); }));
  };
  D['spaghetti-bridge'] = t => {
    const c = t / 6 + .6, k = Math.floor(c) % 3, u = c % 1, last = k === 2, load = E(u, .12, .62), br = last ? 0 : E(u, .66, .82), n = 6 + k * 2, y0 = 104, h = 20 + k * 9, sag = load * (last ? 4 : 11 - k * 2) * (1 - br), x0 = 60, w = 180;
    const p = (i, top) => { const q = i / n, s = q < .5 ? -1 : 1; let x = x0 + w * q, y = y0 + sin(q * PI) * sag - (top ? h * (k ? .55 + .45 * sin(q * PI) : 1) : 0); if (br) { const cx = s < 0 ? x0 : x0 + w, a = -s * br * .62, dx = x - cx, dy = y - y0; x = cx + dx * cos(a) - dy * sin(a); y = y0 + dx * sin(a) + dy * cos(a); } return [x, y]; };
    [[50, 1], [250, -1]].forEach(([x, s]) => P([[x - 24, y0 + 2], [x + 14 * s + (s > 0 ? 0 : 0), y0 + 2], [x + 14 * s, 168]], M, 1.4)); L(26, 168, 274, 168, F);
    for (let i = 0; i < n; i++) { if (br && i === n / 2 - 1) continue; const hot = load * (1 - Math.abs((i + .5) / n - .5) * 1.4) * (1 - br), a = p(i), b = p(i + 1), A1 = p(i, 1), B1 = p(i + 1, 1); P([a, b], hot > .5 ? H : W, 1.3 + hot * 1.4); P([A1, B1], W, 1.2); i < n / 2 ? P([a, B1], hot > .6 ? H : M, 1) : P([A1, b], hot > .6 ? H : M, 1); P([A1, a], W, 1); } P([p(n, 1), p(n)], W, 1);
    const wy = y0 + sag + br * 46, z = 11 + load * 13; L(150, wy, 150, wy + 12, H, 1.3); B(150 - z / 2, wy + 12, z, z * .8, H, GF);
    T('試作' + (k + 1), 26, 26, W, 14, 'left', 800); al(last ? E(u, .66, .74) : 0, () => T('持ちこたえた', 274, 26, H, 12, 'right'));
  };
  D['oyster-pavilion'] = t => {
    const u = ph(t, 11), up = E(u, 0, .5), bl = E(u, .5, .74) * (1 - E(u, .95, 1)), v = V(t * .16, .36, 150, 158, 1), q = [];
    P(Array.from({ length: 40 }, (_, i) => v(cos(i / 40 * TAU) * 108, sin(i / 40 * TAU) * 62)), F, 1, 1);
    for (let i = 0; i < 150; i++) { const a = R(i) * PI, d = (R(i + 200) - .5) * 64, z = sin(a) * 104, x = cos(a) * 92, s = cl(up * 1.25 * 104 - z * .98 + 6) / 1; if (up * 112 < z) continue; q.push([v(x, d, z), i, s]); }
    q.sort((a, b) => a[0][2] - b[0][2]).forEach(([p, i]) => { const r = 5 + R(i + 9) * 4, a = R(i + 50) * TAU; at(p[0], p[1], a, () => { g.beginPath(); g.moveTo(-r, 0); g.quadraticCurveTo(-r * .7, -r, 0, -r * .9); g.quadraticCurveTo(r * .8, -r * .8, r, 0); g.quadraticCurveTo(0, r * .5, -r, 0); g.fillStyle = N; g.fill(); g.strokeStyle = i % 3 ? W : M; g.lineWidth = K; g.stroke(); L(-r * .5, -r * .3, r * .5, -r * .25, F, .8); }); const f = cl(bl * 2 - R(i + 77)); if (i % 4 === 0 && f > 0) for (let j = 0; j < 5; j++) C(p[0] + cos(j / 5 * TAU + i) * 3.4 * f, p[1] - 3 + sin(j / 5 * TAU + i) * 3.4 * f, 2.1 * f, 0, j ? H : G); });
  };
  D.unity = t => {
    const s = t * 46, gp = 74, hs = i => 22 + Math.floor(R(((i % 12) + 12) % 12 + 3) * 4) * 17, k = Math.floor((s + 92) / gp), f = ((s + 92) / gp) % 1, j = E(f, .52, 1), y = 170 - mix(hs(k), hs(k + 1), j) - sin(cl((f - .52) / .48) * PI) * 34;
    g.save(); g.beginPath(); g.rect(14, 18, 272, 164); g.clip();
    for (let i = k - 2; i < k + 5; i++) { const x = i * gp - s + 14, h = hs(i), b = 170 - h; P([[x, 170], [x, b], [x + 12, b - 9], [x + 70, b - 9], [x + 70, 161]], M, 1, 0, 0); B(x, b, 58, h, i === k ? H : W, N, 1.3); P([[x + 58, b], [x + 70, b - 9]], M, 1); for (let m = 0; m < Math.floor(h / 17); m++) for (let n = 0; n < 3; n++) B(x + 8 + n * 16, b + 6 + m * 17, 9, 7, F, i === k ? GF : 0); const cy = b - 30 + sin(t * 4 + i) * 3; if (i > k) { P([[x + 29, cy - 6], [x + 34, cy], [x + 29, cy + 6], [x + 24, cy]], H, 1.2, 1, GF); } }
    g.restore(); L(14, 170, 286, 170, M); const r = f < .52 ? sin(t * 16) * 5 : 6; C(106, y - 21, 5, H, N, 1.5); P([[106, y - 16], [106, y - 7]], H, 1.6); P([[106 - r, y], [106, y - 7], [106 + r, y]], H, 1.6); P([[99, y - 11], [106, y - 14], [113, y - 12]], H, 1.6);
    [[14, 18, 1, 1], [286, 18, -1, 1]].forEach(([x, y, a, b]) => P([[x + 14 * a, y], [x, y], [x, y + 12 * b]], M, 1.3));
  };
  D.journey = t => {
    const u = ph(t, 11), pt = [[38, 160], [66, 60], [158, 102], [238, 40]], q = E(u, .02, .72) * 3, sm = []; for (let i = 0; i < 3; i++) for (let j = 0; j <= 14; j++) { const f = j / 14, a = pt[i], b = pt[i + 1]; sm.push([mix(a[0], b[0], f) + sin(f * PI) * (i % 2 ? -16 : 16), mix(a[1], b[1], f) + sin(f * PI) * (i % 2 ? 18 : -10)]); }
    for (let k = 0; k < 4; k++) P(Array.from({ length: 41 }, (_, i) => [10 + i * 7, 60 + k * 34 + sin(i * .3 + k * 1.7) * 11 + sin(i * .11 + k) * 9]), 'rgba(243,244,241,.1)', 1);
    g.setLineDash([2, 5]); P(sm, M, 1.2); g.setLineDash([]); const tr = part(sm, q / 3), e = tr[tr.length - 1]; P(tr, H, 2); house(38, 168, 9, W, 0, N);
    pt.slice(1).forEach((p, i) => { const on = E(q, i + .96, i + 1.02); C(p[0], p[1], 5 + on * 2, on ? H : M, on ? G : N, 1.4); const f = E(u, .02 + .72 * .8 * (i + 1) / 3 + .1, .02 + .72 * .8 * (i + 1) / 3 + .26); if (on > .5) at(mix(p[0], 176 + i * 38, f), mix(p[1] - 22, 160, f), (1 - f) * -.2 + (i - 1) * .06, () => { B(-17, -12, 34, 24, f > .9 ? H : W, N, 1.3); i === 0 ? P([[-12, 7], [-4, -4], [2, 3], [7, -2], [12, 7]], M) : i === 1 ? P([[-11, 7], [-11, -1], [0, -8], [11, -1], [11, 7]], M) : [0, 1, 2].forEach(m => L(-12 + m * 3, -4 + m * 5, 12, -4 + m * 5, M)); }, .4 + .6 * cl(on)); });
    C(e[0], e[1], 4, 0, H);
  };

  /* 専用の図がまだない課題は、名前から形が決まる塔になる（同じ名前なら、いつも同じ形） */
  const auto = (t, name) => {
    let h = 7; for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0; const q = k => R(h % 9973 + k * 3.7), m = 3 + Math.floor(q(1) * 5), tw = (q(2) - .5) * .34, a = .5 + q(3) * 1.6, p = q(4) * 6, fl = 24, u = E(ph(t, 10), 0, .5) * fl, v = V(t * .25, .42, 150, 172, 1);
    for (let i = 0; i < fl; i++) { const d = cl(u - i); if (d <= 0) break; const r = (30 + 14 * sin(i / fl * PI * a + p)) * (1 - i / fl * .35), hot = Math.max(0, sin(t * 1.6 - i * .35)) ** 8; P(Array.from({ length: m }, (_, j) => v(cos(j / m * TAU + i * tw) * r * (1 + (1 - d) * .5), sin(j / m * TAU + i * tw) * r * (1 + (1 - d) * .5), i * 6.2)), hot > .4 || i === Math.floor(u) ? H : i % 3 ? W : M, 1.1, 1, 'rgba(18,22,20,.6)'); }
  };
  /* 描く入口。w×h の面の中央に収める */
  window.drawDia = (ctx, id, w, h, t, pad = .94) => { S = Math.min(w / 300, h / 200) * pad; g = ctx; K = Math.max(.42, 1 / Math.sqrt(Math.max(.6, S))); g.save(); g.translate(w / 2 - 150 * S, h / 2 - 100 * S); g.scale(S, S); g.lineJoin = g.lineCap = 'round'; g.globalAlpha = 1; (D[id] || auto)(t, id); g.restore(); };
}

/* 図を開いた時に下に出る一言 */
window.DIACAP = {
  "spaghetti-bridge": "壊しては直し、軽くて強い形を探す",
  "oyster-pavilion": "牡蠣殻を積んで固め、花の咲く屋根にする",
  "unity": "自分の建築の中を、走って、跳ぶ",
  "journey": "3つのまちで感じたことを、はがきで送る",
  "spaghetti-tower": "三角形を積み、揺らして、力の流れを見る",
  "trump-morphogenesis": "1枚＋1つのルール → 全体",
  "new-candle": "模様 → 型 → 流す → キャンドル",
  "reconfigurable-housing": "住戸ユニットを外して、つなぎ直す",
  "water-shooter": "水の高さ → 水圧 → 噴流 → ボールを定位置へ",
  "wood-table": "一本ずつ違う枝を、測って、そのまま脚にする",
  "sweets-share-house": "積む → かじられる → 直す、を住みながらくり返す",
  "material-research": "捨てられたものが、ほぐされ、別のものになって戻る",
  "vampire-house": "発注者は、日光が敵。昼は閉じ、夜は開く家",
  "referenced-design": "先行事例のあいだに置いて、自分の立ち位置を見つける",
  "new-dishes": "出会わない食材を、AIと何度も組み合わせてみる",
  "grasshopper": "数値を動かすと、形が変わる",
  "movie": "好きなことを掘り下げて、1本の映像に",
  "titanic": "1つの丸が約10人。等級で並べ直すと、生死の差が見える",
  "pea-sprouts": "育つ・育たないを、環境で設計する",
  "new-dishes-2": "レシピを、本当に火にかけて、撮る",
  "arduino": "人が近づくと、空間が応える",
  "diary": "毎日2つ、建築を読み解いて描く",
  "zero": "1ページ1分。考える前に書く",
  "vibe": "ことばで頼むと、アプリができていく",
  "3d-pattern": "麻の葉を読み解いて、立ち上げる",
  "revit": "1つのモデルを直すと、図面が全部ついてくる",
  "project": "品質・費用・納期。どれかを引けば、どれかが動く",
  "photo": "光と構図で、模型を建築に見せる",
  "reading": "本のことばが、自分の設計の材料になる",
  "form": "ことばの響きを、線に、空間にする",
  "structure": "押す・引く・曲げる。同じ材でも、変形のしかたが違う",
  "pavilion": "形・素材・構造の3枚が重なって、ひとつの屋根になる",
  "workplace": "ブロックを積んでは、対話して、また積む",
};
