/* リーディングリスト：立体の本。表紙の図柄を線で描き、カーソルに合わせて向きを変え、押すと手に取って回せる */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { sin, cos, PI, hypot } = Math, TAU = PI * 2;
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  /* 表紙の図柄。100×80の中に描く。f 線 / a 差し色 */
  const n = v => Math.round(v * 10) / 10;
  const P = (p, z) => `<path d="M${p.map(q => n(q[0]) + ' ' + n(q[1])).join('L')}${z ? 'Z' : ''}"/>`;
  const C = (x, y, r, k = '') => `<circle class="${k}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
  const B = (x, y, w, h, k = '') => `<rect class="${k}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/>`;
  const A = s => `<g class="a">${s}</g>`;
  const run = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
  const rnd = v => { const s = sin(v * 127.1) * 43758.5; return s - Math.floor(s); };
  const line = (k, f) => P(Array.from({ length: k + 1 }, (_, i) => f(i / k)));
  const iso = (x, y, z, s = 1, ox = 50, oy = 60) => [ox + (x - y) * .866 * s, oy + (x + y) * .5 * s - z * s];
  const cube = (x, y, z, w, d, h, k) => { const p = (a, b, c) => iso(x + a * w, y + b * d, z + c * h), s = P([p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1)], 1) + P([p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)], 1) + P([p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)], 1); return `<g class="b${k ? ' a' : ''}">${s}</g>`; };
  const MO = {
    bars7: () => run(7, i => B(8 + i * 12.4, 74 - (i + 1) * 9, 8, (i + 1) * 9, i === 6 ? 'fa' : 'ff')),
    type: () => B(8, 10, 84, 22, 'ff') + run(5, i => B(8, 42 + i * 7, i === 2 ? 38 : 60 - (i % 2) * 12, 2.4, i === 2 ? 'fa' : 'ff')) + B(76, 42, 16, 30.4, 'fa'),
    burst: () => run(46, i => { const a = i / 46 * TAU, r = 18 + (i * 37 % 23); return P([[50 + cos(a) * 9, 42 + sin(a) * 9], [50 + cos(a) * (r + 12), 42 + sin(a) * r]]); }) + C(50, 42, 6, 'fa'),
    ring: r => run(13, i => `<ellipse class="${i === 6 ? 'a' : ''}" cx="50" cy="42" rx="${18 + i * .9}" ry="${27 + i * .7}" transform="rotate(${i * 7 * r} 50 42)"/>`),
    city: r => run(48, i => { const x = i % 8, y = i / 8 | 0, h = (i * 53 * r | 0) % 4; return (x + y * 3) % 7 === 2 ? '' : B(5 + x * 11.4, 6 + y * 12, 9, 9.4 - h, i % 11 === 4 ? 'fa' : h === 1 ? 'ff' : ''); }),
    shapes: () => C(28, 26, 17) + P([[58, 43], [92, 43], [75, 12]], 1) + B(11, 50, 30, 25, 'ff') + A(run(6, i => P([[56, 53 + i * 4.4], [92, 53 + i * 4.4]]))),
    cubes: r => [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [0, 1, 1], [1, 0, 1], [0, 0, 2]].filter((_, i) => r > 1 ? i !== 4 : i !== 6).map(([x, y, z], i) => cube(x * 18 - 18, y * 18 - 18, z * 18, 17, 17, 17, i === 6 - (r > 1 ? 1 : 0))).join(''),
    floors: () => run(7, i => { const z = i * 6.6 - 6, s = 24 - i * 1.2; return `<g class="b${i === 4 ? ' a' : ''}">${P([iso(-s, -s, z), iso(s, -s, z), iso(s, s, z), iso(-s, s, z)], 1)}</g>`; }),
    arch: () => run(6, i => { const w = 43 - i * 7, o = i % 2 ? 5 : -3; return `<path class="${i === 3 ? 'a' : ''}" d="M${50 - w + o} 76V${46}A${w} ${w * .86} 0 0 1 ${50 + w + o} 46V76"/>`; }),
    lone: () => run(54, i => { const x = i % 9, y = i / 9 | 0; return x === 5 && y === 2 ? C(8 + x * 10.5, 10 + y * 12.5, 4.4, 'fa') : C(8 + x * 10.5, 10 + y * 12.5, 2.1); }),
    pair: r => run(9, i => C(38 - (r > 1 ? 3 : 0), 46, 4 + i * 2.7) + (i % 2 ? A(C(62 + (r > 1 ? 3 : 0), 46, 4 + i * 2.7)) : '')),
    lines: r => run(10, i => B(8, 8 + i * 7, 84 - ((i * 29 * r | 0) % 34), 2, i === 3 + (r * 5 | 0) % 4 ? 'fa' : 'ff')),
    split: r => run(17, i => P([[6 + i * 2.7, 8], [6 + i * 2.7, 74]])) + A(run(13, i => P([[53, 8 + i * 5.5], [94, (r > 1 ? 8 : 24) + i * (r > 1 ? 5.5 : 2.8)]]))),
    gate: () => run(6, i => P([[12 + i * 5, 76], [12 + i * 5, 12 + i * 6], [88 - i * 5, 12 + i * 6], [88 - i * 5, 76]])) + B(44, 48, 12, 28, 'fa'),
    bend: () => run(13, i => { const u = i / 12; return `<g class="${i === 8 ? 'a' : ''}">${line(14, v => [8 + u * 60 + v * v * (14 + u * 18), 76 - v * (62 - u * 34) * (1 - v * .18)])}</g>`; }),
    flow: r => run(15, i => `<g class="${i === 5 ? 'a' : ''}">${line(26, v => { const x = v * 100, y = 8 + i * 4.8, d = hypot(x - 52, (y - 44) * 1.5), k = Math.exp(-d * d / 520); return [x, y + Math.sign(y - 43) * k * 13 + sin(v * 7 * r + i * .25) * 2.2]; })}</g>`),
    net: r => { const q = Array.from({ length: 24 }, (_, i) => [8 + (i % 6) * 16.8 + rnd(i + r * 50) * 12 - 4, 10 + (i / 6 | 0) * 18 + rnd(i * 3 + r * 90) * 14 - 4]); let s = ''; q.forEach((a, i) => q.forEach((b, j) => { if (j > i && hypot(a[0] - b[0], a[1] - b[1]) < 22) s += `<g class="${(i + j) % 9 === 0 ? 'a' : ''}">${P([a, b])}</g>`; })); return s + q.map((a, i) => C(a[0], a[1], i % 6 ? 1.6 : 3, i % 6 ? 'ff' : 'fa')).join(''); },
    ripple: () => run(11, i => C(34, 34, 2 + i * 4.2)) + A(run(5, i => C(70, 56, 2 + i * 4.2))),
    branch: r => { let s = ''; const go = (x, y, a, l, k) => { const X = x + cos(a) * l, Y = y + sin(a) * l; s += `<g class="${k === 1 && X > 62 ? 'a' : ''}">${P([[x, y], [X, Y]])}</g>`; if (k) { go(X, Y, a - .42 * r, l * .74, k - 1); go(X, Y, a + .36, l * .78, k - 1); } else s += C(X, Y, 1.5, X > 62 ? 'fa' : 'ff'); }; go(50, 77, -PI / 2, 20, 4); return s; },
    talk: () => run(4, i => `<path class="${i === 2 ? 'a' : ''}" d="M${10 + i * 9} ${12 + i * 11}h46v20h-34l-7 8v-8h-5z"/>`),
    focus: r => run(26, i => { const a = i / 26 * TAU, k = r > 1 ? 1 : .86; return P([[50 + cos(a) * 46, 42 + sin(a) * 36], [50 + cos(a + .5) * 12 * k, 42 + sin(a + .5) * 12 * k]]); }) + C(50, 42, 5, 'fa'),
    steps: () => run(7, i => B(8 + i * 12, 70 - i * 10, 12, 6 + i * 10, i === 6 ? 'fa' : i % 2 ? 'ff' : '')),
    cells: r => run(31, i => { const a = i * 2.399963, d = 6.2 * Math.sqrt(i + .4); return C(50 + cos(a) * d * 1.16, 47 + sin(a) * d * .84, 3.1 + ((i * 7 * r | 0) % 4) * .75, i % 8 === 3 ? 'fa' : i % 5 === 0 ? 'ff' : ''); }),
    tiles: () => run(35, i => { const x = 8 + (i % 7) * 12, y = 10 + (i / 7 | 0) * 12.4, k = (i * 5 + (i / 7 | 0)) % 3 === 0; return `<g class="${i % 10 === 4 ? 'a' : ''}"><path d="${k ? `M${x + 6} ${y}A6 6 0 0 1 ${x} ${y + 6}M${x + 12} ${y + 6}A6 6 0 0 0 ${x + 6} ${y + 12}` : `M${x + 6} ${y}A6 6 0 0 0 ${x + 12} ${y + 6}M${x} ${y + 6}A6 6 0 0 1 ${x + 6} ${y + 12}`}"/></g>`; }),
    grid: r => run(8, i => line(14, v => [8 + v * 84, 10 + i * 9 + sin(v * 5 + i * .3) * (r > 1 ? 0 : 4)]) + `<g class="${i === 5 ? 'a' : ''}">${line(14, v => [8 + i * 12 + sin(v * 5 + i * .3) * (r > 1 ? 0 : 4), 10 + v * 63])}</g>`),
    lattice: () => { const q = [[[50, 8]], [[28, 28], [50, 28], [72, 28]], [[17, 50], [39, 50], [61, 50], [83, 50]], [[8, 73], [25, 73], [42, 73], [58, 73], [75, 73], [92, 73]]]; let s = ''; q.slice(1).forEach((row, k) => row.forEach((b, j) => q[k].forEach((a, i) => { if (Math.abs(a[0] - b[0]) < 26) s += `<g class="${(i + j + k) % 4 === 1 ? 'a' : ''}">${P([a, b])}</g>`; }))); return s + q.flat().map((a, i) => C(a[0], a[1], 2.4, i % 5 === 2 ? 'fa' : 'ff')).join(''); },
    path: () => run(5, i => C(22 + i * 14, 18 + (i * 23 % 44), 5 + i % 3 * 2.4, i === 3 ? 'ff' : '')) + A(line(40, v => [6 + v * 88, 42 + sin(v * 8) * 22 * (1 - v * .3)])) + P([[6, 66], [40, 58], [94, 70]]) + P([[30, 6], [38, 40], [30, 76]]) + B(76, 20, 9, 9, 'fa'),
    crane: r => P([[30, 76], [30, 12], [88, 12]]) + P([[30, 24], [12, 12], [30, 12]]) + run(8, i => P([[26, 76 - i * 8], [34, 68 - i * 8]]) + P([[34, 76 - i * 8], [26, 68 - i * 8]])) + P([[72, 12], [72, 34]]) + B(64, 34, 16, 9, 'fa') + run(r > 1 ? 2 : 3, i => B(48, 66 - i * 10, 42, 10)),
    wave: r => run(17, i => `<g class="${i === 9 ? 'a' : ''}">${line(30, v => [6 + v * 88, 12 + i * 3.6 - Math.exp(-((v - .5 - sin(i * .5) * .16) ** 2) * 22) * (8 + 6 * r) * (.6 + .4 * cos(i * .7))])}</g>`)
  };
  let seen = {};
  const art = m => { seen[m] = (seen[m] || 0) + 1; return (MO[m] || MO.wave)(1 + (seen[m] - 1) * .37); };

  const all = window.BOOKS.flatMap(g => g.books.filter(Boolean).map(b => ({ ...b, g })));
  all.forEach(b => { b.svg = b.cover ? '' : `<svg viewBox="0 0 100 82" aria-hidden="true">${art(b.m)}</svg>`; });
  const face = b => b.cover ? `<img src="img/b/${esc(b.cover)}" alt="">` : `<b class="${b.t.length > 15 ? 'sm' : b.t.length > 6 ? 'md' : ''}">${esc(b.t)}</b>${b.svg}<i>${esc(b.by.length > 22 ? b.by.split('、')[0] + 'ほか' : b.by)}</i>`;

  /* 本棚の本 */
  const els = $$('.bk');
  els.forEach((el, i) => { el.querySelector('.f').innerHTML = face(all[i]); el.style.transitionDelay = `${(i % 2) * 70}ms`; });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach(el => io.observe(el));
  const shelf = $('#shelf');
  if (!still && matchMedia('(hover:hover)').matches) { let f = 0; addEventListener('pointermove', e => { if (!f) f = requestAnimationFrame(() => { f = 0; shelf.style.setProperty('--mx', n((e.clientX / innerWidth - .5) * 22)); }); }, { passive: true }); }

  /* 手に取る */
  document.body.insertAdjacentHTML('beforeend', '<dialog id="bd" aria-labelledby="bt"><button class="x">閉じる</button><div class="rec" id="br"></div></dialog>');
  const bd = $('#bd'); let cur = 0, ry = 0, rx = 0, vy = 0, box = null, hold = null, raf = 0, last = 0, auto = true, age = 0;
  const turn = () => { if (box) box.style.transform = `rotateX(${n(rx)}deg) rotateY(${n(ry)}deg)`; };
  const tick = now => {
    raf = 0; if (!bd.open) return; const dt = Math.min(50, now - (last || now)); last = now;
    if (!hold && auto && !still) { age += dt; ry = 24 - 170 * Math.pow(1 - Math.min(1, age / 1400), 3) + (age > 1400 ? sin((age - 1400) / 1800) * 16 : 0); turn(); }  /* 表紙を正面に見せてから、ゆっくり揺らす */
    else if (!hold) { vy *= Math.pow(.95, dt / 16); ry += vy * dt; turn(); }
    raf = requestAnimationFrame(tick);
  };
  const size = () => { const f = $('#br figure'), b = all[cur]; if (f && box) box.style.setProperty('--u', Math.min(f.clientWidth * .56 / el(b, 'w'), f.clientHeight * .64 / b.cm) + 'px'); };
  const el = (b, k) => parseFloat(els[all.indexOf(b)].style.getPropertyValue('--' + k));
  const show = i => {
    cur = (i + all.length) % all.length; const b = all[cur], p = all[(cur - 1 + all.length) % all.length], q = all[(cur + 1) % all.length], st = els[cur].style;
    const when = b.g.year === '就活' ? '就職活動の時期' : b.g.year === '道具' ? '時期は決めていません' : `${b.g.year}年次`;
    $('#br').innerHTML = `<figure><div class="bx big" data-c="${esc(b.c)}" style="${esc(st.cssText.replace(/transition[^;]*;?/g, ''))}"><span class="f">${face(b)}</span><span class="s">${esc(b.t)}</span><span class="e"></span><span class="t"></span><span class="u"></span><span class="k"><svg class="lg" viewBox="0 0 482 706" aria-hidden="true"><use href="#logo"/></svg></span></div><figcaption>ドラッグすると、回せます</figcaption></figure>
      <div class="tx"><h2 id="bt">${esc(b.t)}</h2>${b.full ? `<p class="ld">${esc(b.full)}</p>` : '<p class="ld"></p>'}
      <dl class="dl">${[['著者', b.by], ['出版社', b.pub], ['ページ数', b.p], ['読む時期', [when, b.g.month, b.g.when].filter(Boolean).join('・')]].filter(x => x[1]).map(x => `<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>
      <p style="margin-top:28px"><a class="go" href="https://www.amazon.co.jp/dp/${esc(b.isbn)}" target="_blank" rel="noopener">Amazonで見る</a></p>${b.cover ? '' : '<p class="nt">表紙の絵は、究太ゼミのサイトのためにデザインしたものです。実物の表紙とは異なります。</p>'}
      <nav aria-label="前後の本"><button data-i="${cur - 1}"><span>前の本</span>${esc(p.t)}</button><button data-i="${cur + 1}"><span>次の本</span>${esc(q.t)}</button></nav></div>`;
    box = $('#br .bx'); ry = still ? 24 : -146; rx = -8; vy = 0; last = 0; age = 0; auto = true;
    if (!bd.open) { bd.showModal(); document.documentElement.style.overflow = 'hidden'; }
    bd.scrollTop = 0; size(); turn(); if (!raf) raf = requestAnimationFrame(tick);
  };
  addEventListener('resize', size);
  bd.addEventListener('pointerdown', e => { if (!e.target.closest('figure')) return; hold = { x: e.clientX, y: e.clientY, t: e.timeStamp }; vy = 0; auto = false; e.target.closest('figure').setPointerCapture(e.pointerId); });
  bd.addEventListener('pointermove', e => { if (!hold) return; const dx = e.clientX - hold.x, dt = Math.max(1, e.timeStamp - hold.t); ry += dx * .5; rx = Math.max(-50, Math.min(50, rx - (e.clientY - hold.y) * .3)); vy = dx * .5 / dt; hold = { x: e.clientX, y: e.clientY, t: e.timeStamp }; turn(); });
  ['pointerup', 'pointercancel'].forEach(k => bd.addEventListener(k, () => hold = null));
  bd.addEventListener('click', e => { if (e.target.closest('.x')) return bd.close(); const b = e.target.closest('[data-i]'); if (b) show(+b.dataset.i); });
  bd.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) show(cur + d); });
  bd.addEventListener('close', () => { document.documentElement.style.overflow = ''; box = null; els[cur].focus({ preventScroll: true }); });
  els.forEach((b, i) => b.addEventListener('click', () => show(i)));
}
