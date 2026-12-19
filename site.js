/* すべてのページで使う動き：メニュー／記録を開く／カーソルの光の軌跡／ポートレートの背景／コースの背景 */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const R = window.RECORDS, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const kind = k => k === 'WS' ? 'ワークショップ' : k;

  /* 件数 */
  const K = window.KADAI, total = Object.values(K).reduce((a, x) => a + x.length, 0);
  const n = { kadai: total, WS: R.filter(r => r.kind === 'WS').length, ppl: window.PEOPLE.length };
  $$('[data-n]').forEach(e => e.textContent = n[e.dataset.n]);

  /* 課題：写真つきの記録（RECORDS）と一覧（KADAI）を、ひとつの表にまとめる */
  const T = {}; R.forEach(r => T[r.id] = r);
  Object.keys(K).sort().forEach(y => K[y].forEach(k => { if (!Array.isArray(k)) return; const id = k[3] || k[1]; T[id] = T[id] || { id, kind: '課題', t: k[1], lead: k[2], tags: [] }; }));
  /* 系譜（カリキュラム）と、課題どうしのつながり */
  const C = window.CURRICULUM, AX = ['土台', '研究', '設計', '制作'], order = [];
  C.forEach(c => AX.forEach(a => (c[a] || []).forEach(id => { if (T[id]) { order.push(id); T[id].line = c.name + (a === '土台' ? '（すべての課題の土台）' : `（${a}）`); } })));
  Object.entries(window.NOTES).forEach(([id, n]) => { if (T[id]) T[id] = Object.assign(T[id], { n, tags: n.tags || T[id].tags }); });
  const STEM = C.flatMap((c, n) => (c.木 || []).flatMap(l => l.slice(1).map((x, i) => [l[i][0], x[0]])));
  const WEB = [...STEM, ...window.LINKS.filter(l => !STEM.some(m => m[0] === l[0] && m[1] === l[1]))];
  const near = (id, i) => WEB.filter(l => l[1 - i] === id).map(l => T[l[i]]);
  const dia = (id, t) => `<canvas class="dia" data-dia="${esc(id)}" role="img" aria-label="${esc(t)}の趣旨を表す図"></canvas>`;

  /* 一覧（data-wall="課題" は動く図、"WS" は写真） */
  $$('[data-wall="課題"]').forEach(w => w.innerHTML = R.filter(r => r.kind === '課題').map(r => `<button data-open="${r.id}"><span class="ph">${dia(r.id, r.t)}</span><strong>${esc(r.t)}</strong><em>${esc(r.lead)}</em></button>`).join(''));
  $$('[data-wall="WS"]').forEach(w => w.innerHTML = R.filter(r => r.kind === 'WS' && r.by === w.dataset.by).map(r => `<button data-open="${r.id}" style="--r:${r.r}">
    <span class="ph"><img loading="lazy" src="img/w/${r.img}.jpg" alt="${esc(r.t)}の写真"></span>${r.when ? `<small>${esc(r.when)}</small>` : '<small>' + esc(r.tags.join('・')) + '</small>'}
    <strong>${esc(r.t)}</strong><em>${esc(r.lead)}</em></button>`).join(''));
  if ($('#map')) $('#map').innerHTML = R.filter(r => r.map).map(r => `<li><button data-open="${r.id}"><span>${esc(r.map[0])}</span><i></i><span>${esc(r.map[1])}</span><span class="ph">${dia(r.id, r.t)}</span></button></li>`).join('');

  /* 記録を開く（#work-名前 で直接開ける） */
  document.body.insertAdjacentHTML('beforeend', '<dialog id="dlg" aria-labelledby="dt"><button id="x">閉じる</button><div class="rec" id="rec"></div></dialog>');
  const dlg = $('#dlg');
  const show = id => {
    const r = T[id]; if (!r) return;
    const S = order.includes(id) ? order.map(i => T[i]) : R.filter(x => x.kind === r.kind).concat(r.kind === '課題' && !R.some(x => x.id === id) ? [r] : []), i = S.indexOf(r), a = S[(i - 1 + S.length) % S.length], b = S[(i + 1) % S.length];
    const n = r.n, rows = [['内容', r.did], ['コース', r.kind === 'WS' && (r.by === 'イナズマ' ? 'イナズマコース' : '合宿・学外のワークショップ')], ['時期', r.when], ...(n && n.note ? [n.note] : []), ['系譜', r.line], ...(r.facts || []), ['分野・道具', r.tags.join('・')]].filter(x => x[1]);
    drop($('#rec canvas'));
    const pic = `<img src="img/w/${r.big || r.img}.jpg" alt="${esc(r.t)}の写真">`;
    $('#rec').innerHTML = `<figure>${r.kind === 'WS' ? pic : dia(r.id, r.t) + (window.DIACAP[r.id] ? `<figcaption>${esc(window.DIACAP[r.id])}</figcaption>` : '')}</figure><div class="tx"><h2 id="dt">${esc(r.t).replace(/(本気)/, '<wbr>$1')}</h2><p class="ld">${esc(r.lead)}</p>${n ? `<ol class="why"><li><h3>出題した背景</h3><p>${esc(n.背景)}</p></li><li><h3>課題の内容</h3><p>${esc(n.内容)}</p></li><li><h3>得られる効果</h3><p><b>${esc(n.効果[0])}</b>${esc(n.効果[1])}</p></li></ol>` : ''}
      <dl class="dl">${rows.map(x => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}${[['ここで使う学び', 0], ['次につながる課題', 1]].map(([h, i]) => near(id, i).length ? `<div><dt>${h}</dt><dd class="nx">${near(id, i).map(x => `<button data-open="${esc(x.id)}">${esc(x.t)}</button>`).join('')}</dd></div>` : '').join('')}</dl>${r.photo ? `<p class="pic">${pic}<span>実際につくったもの</span></p>` : ''}
      <nav aria-label="前後の記録"><button data-open="${a.id}"><span>前の${kind(r.kind)}</span>${esc(a.t)}</button><button data-open="${b.id}"><span>次の${kind(r.kind)}</span>${esc(b.t)}</button></nav></div>`;
    if (!dlg.open) { dlg.showModal(); document.documentElement.style.overflow = 'hidden'; }
    dlg.scrollTop = 0; $$('#rec .dia').forEach(c => mount(c));
    try { history.replaceState(null, '', '#work-' + encodeURIComponent(id)); } catch (e) {}
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) show(b.dataset.open); });
  $('#x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => { document.documentElement.style.overflow = ''; try { history.replaceState(null, '', '#top'); } catch (e) {} });
  dlg.addEventListener('keydown', e => { const k = { ArrowLeft: 0, ArrowRight: 1 }[e.key]; if (k != null) $$('#rec nav button')[k].click(); });
  const route = () => { if (location.hash.startsWith('#work-')) show(decodeURIComponent(location.hash.slice(6))); };
  addEventListener('hashchange', route);
  window.openRecord = show;

  /* カリキュラムツリー：基礎系（幹）→ 系譜 → 課題を太い線、枝をまたぐ学びを細い線で結ぶ */
  $$('.tree').forEach(tree => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('aria-hidden', 'true'); tree.prepend(svg);
    const el = {}; tree.querySelectorAll('[data-open],[data-h]').forEach(b => el[b.dataset.open || b.dataset.h] = b);
    const L = [];  /* [元, 先, 種類]：trunk 幹から系譜 / stem 枝の中 / web 枝をまたぐ */
    tree.querySelectorAll('.bay').forEach(bay => {
      const h = bay.firstElementChild.dataset.h; L.push(['@', h, 'trunk']); let prev = h;
      bay.querySelectorAll('li').forEach(li => { const id = li.firstElementChild.dataset.open; if (li.style.getPropertyValue('--d').trim() === '1') prev = h; L.push([prev, id, 'stem']); prev = id; });
    });
    const below = (a, b) => { let p = b, l; while ((l = L.find(m => m[2] === 'stem' && m[1] === p))) { p = l[0]; if (p === a) return true; } return false; };
    window.LINKS.forEach(([a, b]) => { if (el[a] && el[b] && !below(a, b)) L.push([a, b, 'web']); });
    L.sort((m, n) => (m[2] === 'web' ? 0 : 1) - (n[2] === 'web' ? 0 : 1));
    const draw = () => {
      const o = tree.getBoundingClientRect(), wide = getComputedStyle(tree).display === 'grid';
      const at = id => { const r = el[id].getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, y: r.top + r.height / 2 - o.top }; };
      svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`);
      svg.innerHTML = L.map(([a, b, k]) => {
        const p = at(a), q = at(b), inner = k === 'web' && el[b].closest('.base'); let d, x = q.l, y = q.y;
        if (inner) { if (!wide) return ''; const g = p.r + 10 + (q.y - p.y) * .07; d = `M${p.r} ${p.y}C${g + 8} ${p.y} ${g + 8} ${q.y} ${q.r} ${q.y}`; x = q.r; }
        else if (wide) { const w = k === 'trunk' ? (q.l - p.r) * .7 : Math.min(120, (q.l - p.r) * .5); d = `M${p.r} ${p.y}C${p.r + w} ${p.y} ${q.l - w} ${q.y} ${q.l} ${q.y}`; }
        else { if (k === 'web') return ''; const g = k === 'trunk' ? 8 : p.l + 11; d = `M${g} ${p.b}V${q.y - 9}Q${g} ${q.y} ${g + 9} ${q.y}H${q.l}`; }
        return `<g class="${k}" data-a="${a}" data-b="${b}"><path d="${d}"/>${k === 'web' ? '' : `<path class="fl" pathLength="1" d="${d}"/>`}<circle cx="${x}" cy="${y}" r="${k === 'web' ? 2.5 : 3.5}"/></g>`;
      }).join('');
    };
    new ResizeObserver(draw).observe(tree); if (document.fonts) document.fonts.ready.then(draw);
    const lit = id => {
      const up = new Set(id ? [id] : []); let n = -1; while (n !== up.size) { n = up.size; L.forEach(([a, b]) => { if (up.has(b)) up.add(a); }); }
      const on = new Set(up); L.forEach(([a, b]) => { if (a === id) on.add(b); });
      tree.classList.toggle('pick', !!id);
      for (const k in el) el[k].classList.toggle('lit', !!id && on.has(k));
      svg.querySelectorAll('g').forEach(g => g.classList.toggle('lit', !!id && up.has(g.dataset.a) && (up.has(g.dataset.b) || g.dataset.a === id)));
    };
    const of = e => { const b = e.target.closest('[data-open],.bay>h3'); return b ? b.dataset.open || b.dataset.h : ''; };
    tree.addEventListener('pointerover', e => lit(of(e))); tree.addEventListener('pointerleave', () => lit('')); tree.addEventListener('focusin', e => lit(of(e))); tree.addEventListener('focusout', () => lit(''));
  });

  /* ヘッダー */
  const mb = $('#mb'), menu = $('#menu'), hd = $('#hd'), first = $('#stage') || $('.top') || $('.who') || $('.lib');
  const solid = () => hd.classList.toggle('solid', menu.classList.contains('open') || ($('#stage') ? first.getBoundingClientRect().bottom < innerHeight - 4 : scrollY > 24));
  addEventListener('scroll', solid, { passive: true }); solid();
  mb.addEventListener('click', () => { mb.setAttribute('aria-expanded', menu.classList.toggle('open')); solid(); });
  menu.addEventListener('click', e => { if (e.target.closest('a')) { menu.classList.remove('open'); mb.setAttribute('aria-expanded', false); solid(); } });

  /* ---------- 画面に見えている間だけ動かす canvas ---------- */
  const live = [];
  const dpr = Math.min(devicePixelRatio, 2);
  const watch = new IntersectionObserver(es => { es.forEach(e => { const o = live.find(o => o.c === e.target); if (!o) return; o.vis = e.isIntersecting; if (still && o.vis) o.draw(8); }); wake(); }, { rootMargin: '80px' });
  const fit = new ResizeObserver(es => es.forEach(e => { const o = live.find(o => o.c === e.target), w = e.contentRect.width, h = e.contentRect.height; if (!o || !w || !h) return; o.w = w; o.h = h; o.c.width = w * dpr; o.c.height = h * dpr; o.g.setTransform(dpr, 0, 0, dpr, 0, 0); if (o.vis || still) o.draw(still ? 8 : performance.now() / 1000); }));
  let raf = 0;
  const loop = now => { raf = 0; const t = now / 1000; let any = false; for (const o of live) if (o.vis && o.w) { any = true; o.draw(t); } if (any && !document.hidden) raf = requestAnimationFrame(loop); };
  const wake = () => { if (!raf && !still) raf = requestAnimationFrame(loop); };
  document.addEventListener('visibilitychange', wake);
  const add = (c, draw, box) => {
    const o = { c, g: c.getContext('2d'), w: 0, h: 0, vis: false, hv: 0, on: 0, mx: .5, my: .5, sx: .5, sy: .5 };
    o.draw = t => { o.hv += (o.on - o.hv) * .07; o.sx += (o.mx - o.sx) * .08; o.sy += (o.my - o.sy) * .08; o.g.clearRect(0, 0, o.w, o.h); draw(o, t); };
    box.addEventListener('pointerenter', () => o.on = 1); box.addEventListener('pointerleave', () => o.on = 0);
    box.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); o.mx = (e.clientX - r.left) / r.width; o.my = (e.clientY - r.top) / r.height; });
    live.push(o); watch.observe(c); fit.observe(c);
  };
  const drop = c => { const i = live.findIndex(o => o.c === c); if (i < 0) return; watch.unobserve(c); fit.unobserve(c); live.splice(i, 1); };

  /* 課題の動く図（diagrams.js） */
  /* 一覧では1枚ずつ時間をずらし、開いた時は完成に近いところから始める */
  const mount = (c, i) => { const t0 = performance.now() / 1000, off = i == null ? 0 : i * 3.7; add(c, (o, t) => window.drawDia(o.g, c.dataset.dia, o.w, o.h, still ? 0 : t - t0 + off), c.parentElement); };
  $$('.dia').forEach((c, i) => mount(c, i)); route();
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return k => { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; }; };

  /* ポートレート：その人だけの、線でできた葉。名前から形が決まる */
  $$('.pt').forEach(p => {
    const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); p.prepend(c);
    const q = hash(p.dataset.seed), big = p.closest('.who'), box = p.closest('a') || big || p;
    const lean = (q() - .5) * 1.1, fat = .5 + q() * .34, num = 22 + Math.floor(q() * 12), bend = (q() - .5) * .7, ph = q() * 6.3, sp = .5 + q() * .5, side = q() > .5 ? 1 : -1;
    add(c, (o, t) => {
      const { g, w, h, hv } = o, wide = big && w > h * 1.15, S = wide ? h * .98 : h;
      const bx = wide ? w * .7 : w * .5, by = h * 1.04;
      const leaf = (a, len, f, k, al) => {
        const sw = Math.sin(t * sp + ph) * .045, ang = a + sw + (o.sx - .5) * .22 * hv, ux = Math.sin(ang), uy = -Math.cos(ang), L = S * len * (1 + hv * .07);
        const tx = bx + ux * L, ty = by + uy * L, m = wide ? 1.75 : 1;
        for (let i = 0; i <= k; i++) {
          const u = i / k * 2 - 1, br = 1 + .07 * Math.sin(t * .9 * sp + u * 5 + ph) + hv * .16, off = u * S * f * br * m;
          const c1x = bx + ux * L * .22 - uy * off, c1y = by + uy * L * .22 + ux * off, c2x = bx + ux * L * .72 - uy * (off * .82 + bend * S * .3), c2y = by + uy * L * .72 + ux * (off * .82 + bend * S * .3);
          const e = Math.abs(u), pulse = Math.max(0, Math.sin(t * 1.1 * sp - u * 3.4 + ph)) ** 6;
          g.strokeStyle = e < .04 || pulse > .5 ? `rgba(111,227,127,${al * (.75 + hv * .25)})` : i % 3 ? `rgba(53,160,70,${al * (.62 + pulse * .4)})` : `rgba(243,244,241,${al * (.34 + pulse * .5)})`;
          g.lineWidth = (e < .04 ? 1.8 : 1) * (wide ? 1.25 : 1);
          g.beginPath(); g.moveTo(bx, by); g.bezierCurveTo(c1x, c1y, c2x, c2y, tx, ty); g.stroke();
        }
      };
      leaf(lean * .62 - side * .75, .8, fat * .55, Math.round(num * .55), .5);
      leaf(lean * .5, 1.02, fat, num, 1);
    }, box);
  });

  /* コースの背景 */
  const MOTIF = {
    samurai(o, t) { // 垂直の線の束に、斜めの一太刀が通る
      const { g, w, h } = o, N = Math.round(w / 15), cyc = (t * .22) % 1, hit = Math.min(1, cyc * 5), open = hit * (1 - Math.max(0, cyc - .55) / .45) ** 2;
      const cx = w * (.56 + (o.sx - .5) * .4 * o.hv), cy = h * (.4 + (o.sy - .5) * .5 * o.hv), sl = -.42;
      for (let i = 0; i <= N; i++) {
        const x = i / N * w, yc = cy + (x - cx) * sl, sway = Math.sin(t * .6 + i * .21) * 5, gap = open * Math.min(46, h * .07) * Math.exp(-(((x - cx) / (w * .42)) ** 2));
        g.strokeStyle = `rgba(243,244,241,${.16 + .2 * Math.abs(Math.sin(i * .37 + t * .3))})`; g.lineWidth = 1;
        g.beginPath(); g.moveTo(x + sway, -10); g.lineTo(x + gap * .55, yc - gap); g.stroke();
        g.beginPath(); g.moveTo(x - gap * .55, yc + gap); g.lineTo(x - sway, h + 10); g.stroke();
      }
      const a = Math.max(0, 1 - Math.abs(cyc - .12) * 5), x0 = -20 + (w + 40) * Math.max(0, hit * 1.5 - .5), x1 = -20 + (w + 40) * hit;
      g.strokeStyle = `rgba(111,227,127,${.5 + a * .5})`; g.lineWidth = 1.4 + a * 3; g.beginPath(); g.moveTo(a > .02 ? x0 : -20, cy + ((a > .02 ? x0 : -20) - cx) * sl); g.lineTo(a > .02 ? x1 : w + 20, cy + ((a > .02 ? x1 : w + 20) - cx) * sl); g.stroke();
    },
    inazuma(o, t) { // 水平の線が、稲妻の形に折れる
      const { g, w, h } = o, N = Math.round(h / 13), st = Math.floor(t * .7), f = t * .7 - st, fl = Math.exp(-f * 4);
      const jag = y => { const q = y / h * 7 + st * 1.7, k = Math.floor(q), r = q - k, v = z => { const s = Math.sin(z * 127.1) * 43758.5; return s - Math.floor(s) - .5; }; return v(k) + (v(k + 1) - v(k)) * r; };
      const cx = w * (.62 + (o.sx - .5) * .5 * o.hv), amp = w * .34;
      for (let i = 0; i <= N; i++) {
        const y = i / N * h, bx = cx + jag(y) * amp, d = 26 + fl * 40;
        g.strokeStyle = `rgba(243,244,241,${.14 + .12 * Math.sin(i * .6 + t)})`; g.lineWidth = 1;
        g.beginPath(); g.moveTo(0, y); g.lineTo(bx - d, y); g.lineTo(bx - 4, y - 22); g.stroke();
        g.beginPath(); g.moveTo(bx + 4, y + 22); g.lineTo(bx + d, y); g.lineTo(w, y); g.stroke();
      }
      for (const [lw, al] of [[14, .12], [5, .3], [2, 1]]) { g.strokeStyle = `rgba(111,227,127,${al * (.35 + fl * .65)})`; g.lineWidth = lw; g.beginPath(); for (let y = -20; y <= h + 20; y += h / 28) g.lineTo(cx + jag(y) * amp, y); g.stroke(); }
    },
    hero(o, t) { // 一点から、いくつもの線が上へ伸びていく
      const { g, w, h } = o, N = 64, bx = w * (.64 + (o.sx - .5) * .3 * o.hv), by = h * 1.05;
      for (let i = 0; i <= N; i++) {
        const u = i / N * 2 - 1, up = (t * .12 + ((i * .618) % 1)) % 1, tx = bx + u * w * .95 + Math.sin(t * .4 + i) * 10, ty = -h * .08 + Math.abs(u) ** 1.6 * h * .75;
        g.strokeStyle = `rgba(243,244,241,${.13 + .12 * (1 - Math.abs(u))})`; g.lineWidth = 1;
        const c1x = bx + u * w * .08, c1y = h * .5, P = s => { const a = (1 - s) ** 2, b = 2 * s * (1 - s), c = s * s; return [a * bx + b * c1x + c * tx, a * by + b * c1y + c * ty]; };
        g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(c1x, c1y, tx, ty); g.stroke();
        g.strokeStyle = `rgba(111,227,127,${Math.sin(up * 3.14) * .95})`; g.lineWidth = 1.8; g.beginPath(); for (let k = 0; k <= 6; k++) g.lineTo(...P(Math.min(1, up + k * .022))); g.stroke();
      }
    }
  };
  $$('canvas[data-motif]').forEach(c => add(c, MOTIF[c.dataset.motif], c.parentElement));

  /* ---------- カーソルの軌跡：光る線の束と、そこから芽吹く葉 ---------- */
  if (!still) {
    const c = document.createElement('canvas'); c.id = 'trail'; c.setAttribute('aria-hidden', 'true'); document.body.append(c);
    const g = c.getContext('2d'), LIFE = 950, GROW = 1700, pts = [], buds = [];
    const leaf = new Path2D('M0 0C2 -22 -2 -44 8 -66C20 -98 48 -112 94 -110C90 -70 78 -42 52 -24C36 -13 20 -8 8 -5C10 -26 26 -46 46 -62C22 -50 6 -34 4 -8Z');
    const size = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; }; size(); addEventListener('resize', size);
    let run = 0, dist = 0, side = 1, last = null;
    const put = (x, y, dark) => {
      const now = performance.now(), l = last && now - last.t < 160 ? last : null, d = l ? Math.hypot(x - l.x, y - l.y) : 0;
      if (l && d < 2) return;
      const p = { x, y, t: now, d, dark, cut: !l, v: l ? Math.min(1, d / Math.max(8, now - l.t) / 2.2) : 0 };
      pts.push(p); last = p; dist += d;
      if (l && dist > 120) { dist = 0; side = -side; buds.push({ x, y, t: now, dark, a: Math.atan2(y - l.y, x - l.x) + side * .9 + 1.0, s: .16 + p.v * .2, f: side }); if (buds.length > 26) buds.shift(); }
      if (!run) run = requestAnimationFrame(draw);
    };
    const isDark = el => !!(el && el.closest && el.closest('.night,.stage,footer,figure'));
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const all = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (all.length ? all : [e]).slice(-4).forEach(v => put(v.clientX, v.clientY, isDark(e.target))); }, { passive: true });
    addEventListener('touchmove', e => { const a = e.touches[0]; put(a.clientX, a.clientY, isDark(document.elementFromPoint(a.clientX, a.clientY))); }, { passive: true });
    const STR = [-1, -.5, 0, .5, 1];
    function draw() {
      const now = performance.now(); run = 0;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight);
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      while (buds.length && now - buds[0].t > GROW) buds.shift();
      g.lineCap = 'round';
      for (const s of STR) {
        let px, py;
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)], r = pts[Math.max(i - 1, 0)], age = (now - p.t) / LIFE, k = 1 - age;
          const dx = q.x - r.x, dy = q.y - r.y, m = Math.hypot(dx, dy) || 1, off = s * (3 + age * 26) * (.5 + p.v) * Math.sin(p.t * .006 + s * 2.2 + age * 2);
          const x = p.x - dy / m * off, y = p.y + dx / m * off;
          if (i && !p.cut) {
            const core = s === 0;
            g.globalCompositeOperation = p.dark ? 'lighter' : 'source-over';
            const col = p.dark ? (core ? '225,255,228' : '84,214,102') : (core ? '29,115,48' : '53,160,70');
            if (p.dark || core) { g.strokeStyle = `rgba(${p.dark ? '53,190,80' : '111,227,127'},${k * k * (core ? .22 : .09)})`; g.lineWidth = (core ? 22 : 9) * k; g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke(); }
            g.strokeStyle = `rgba(${col},${k * (core ? 1 : .75)})`; g.lineWidth = (core ? 2.6 : 1.1) * (.35 + k * .65); g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
          }
          px = x; py = y;
        }
      }
      for (const b of buds) {
        const u = (now - b.t) / GROW, sc = b.s * (1 - (1 - Math.min(1, u * 2.4)) ** 3), al = u < .45 ? 1 : 1 - (u - .45) / .55;
        g.save(); g.translate(b.x, b.y - u * 10); g.rotate(b.a); g.scale(sc * b.f, sc);
        g.globalCompositeOperation = b.dark ? 'lighter' : 'source-over';
        if (b.dark) { g.strokeStyle = `rgba(53,190,80,${al * .3})`; g.lineWidth = 26; g.stroke(leaf); }
        g.fillStyle = b.dark ? `rgba(72,200,92,${al * .95})` : `rgba(53,160,70,${al * .95})`; g.fill(leaf); g.restore();
      }
      if (pts.length || buds.length) run = requestAnimationFrame(draw);
    }
  }
}
