/* 最初の画面：ロゴの輪郭を「平面図」として、課題の数だけ床を重ねる。スクロールでロゴが起き上がり、塔になる */
{
  const $ = s => document.querySelector(s);
  const REC = window.RECORDS.filter(r => r.kind === '課題'), FLOORS = Object.values(window.KADAI).reduce((a, x) => a + x.length, 0);
  const stage = $('#stage'), pin = $('#pin'), canvas = $('#gl'), hero = $('#hero'), tip = $('#tip'), twIn = $('#tw'), twBox = $('.tw');
  const chaps = [...document.querySelectorAll('.chap')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) stage.classList.add('still');

  let prog = 0;
  const onScroll = () => {
    const r = stage.getBoundingClientRect();
    prog = still ? 0 : Math.min(1, Math.max(0, -r.top / Math.max(1, stage.offsetHeight - innerHeight)));
    const o = Math.max(0, 1 - prog * 6);
    hero.style.opacity = o; hero.style.visibility = o ? 'visible' : 'hidden';
    if (!still) hero.style.transform = `translateY(${-prog * 160}px)`;
    chaps.forEach(c => c.classList.toggle('on', !still && prog >= +c.dataset.a && prog < +c.dataset.b));
    twBox.classList.toggle('on', prog > .5);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  let gl = null;
  if (window.THREE) try { gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) {}
  if (!gl) stage.classList.add('nogl');
  else {
    const BG = 0x0c0e0d, TR = 14;
    gl.setClearColor(BG, 1); gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, .1, 100), spin = new THREE.Group(), body = new THREE.Group(); spin.add(body); scene.add(spin);
    const mix = (a, b, t) => a + (b - a) * t, cl = t => Math.min(1, Math.max(0, t)), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };

    /* ロゴの輪郭を点にする */
    const CX = 500, CY = 504, SC = 4.5 / 697;
    const trace = (d, n) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); const L = p.getTotalLength(); return Array.from({ length: n }, (_, i) => { const q = p.getPointAtLength(L * i / n); return [(q.x - CX) * SC, (CY - q.y) * SC]; }); };
    const [dOut, dIn, dLeaf] = ['lk', 'li', 'lg'].map(i => document.getElementById(i).getAttribute('d'));
    const rings = [[trace(dOut, 190), 0], [trace(dIn, 90), 0], [trace(dLeaf, 150), 1]];
    const pos = [], inf = [];
    for (let f = 0; f < FLOORS; f++) { const l = f / (FLOORS - 1), s = Math.random(); for (const [ring, kind] of rings) ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; pos.push(p[0], p[1], l, q[0], q[1], l); inf.push(kind, s, kind, s); }); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('inf', new THREE.Float32BufferAttribute(inf, 2));
    const U = { uIn: { value: 0 }, uRise: { value: 0 }, uTw: { value: 1.2 }, uT: { value: 0 }, uAsp: { value: 1 }, uTr: { value: Array.from({ length: TR }, () => new THREE.Vector3(9, 9, 0)) } };
    const mat = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec2 inf; uniform float uIn,uRise,uTw,uT,uAsp; uniform vec3 uTr[${TR}]; varying vec4 vC;
        mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
        void main(){
          float l=position.z, k=inf.x, out_=1.-uIn;
          vec2 p=position.xy, j=vec2(${((545 - CX) * SC).toFixed(3)},${((CY - 387) * SC).toFixed(3)});
          float grow=mix(1., smoothstep(.12,1.,l)*1.45, uRise);
          if(k>.5) p=j+(p-j)*grow;
          p*=mix(1.,.82-.2*l,uRise);
          p+=vec2(0.,mix(0.,.35,uRise));
          p=R((l-.5)*uTw*uRise*2.+out_*(inf.y-.5)*5.+sin(uT*.5+l*5.)*.025*uRise)*p;
          float z=mix((l-1.)*1.25,(l-.5)*4.9,uRise)+out_*(inf.y*16.-5.);
          vec4 c=projectionMatrix*modelViewMatrix*vec4(p*(1.+out_*.7*inf.y),z,1.);
          vec2 n=c.xy/c.w; float g=0.; vec2 push=vec2(0.);
          for(int i=0;i<${TR};i++){ vec2 d=n-uTr[i].xy; d.x*=uAsp; float w=exp(-dot(d,d)*34.)*uTr[i].z; g+=w; push+=d*w; }
          g=min(g,1.6); c.xy+=push*vec2(1./uAsp,1.)*.55*c.w;
          gl_Position=c;
          float front=pow(l,9.);
          vec3 base=mix(vec3(.95,.96,.94),vec3(.26,.78,.34),k);
          float a=mix(mix(.07,.2,l)+front*.7, (k>.5?.8:.36)+pow(l,24.)*.9, uRise);
          a*=mix(1.,smoothstep(.02,.3,l),k*uRise)*uIn;
          vC=vec4(mix(base,vec3(.45,1.,.52),min(1.,g)),a+g*.5*uIn);
        }`,
      fragmentShader: 'varying vec4 vC; void main(){gl_FragColor=vC;}' });
    const lines = new THREE.LineSegments(geo, mat); lines.frustumCulled = false; lines.renderOrder = 2; body.add(lines);

    /* 最初の画面では、いちばん手前の面を塗って本来のロゴとして見せる */
    const face = (o, h, color) => { const s = new THREE.Shape(o.map(p => new THREE.Vector2(...p))); if (h) s.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(...p)))); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, side: THREE.DoubleSide })); m.position.z = .005; m.renderOrder = 1; body.add(m); return m; };
    const faces = [face(rings[0][0], rings[1][0], 0xf3f4f1), face(rings[2][0], null, 0x35a046)];

    /* 課題の動く図。records.js に足すと、ここも増える */
    const ink = (u, t) => { const g = u.g; g.fillStyle = '#121614'; g.fillRect(0, 0, 420, 280); window.drawDia(g, u.r.id, 420, 280, still ? 0 : t + u.i * 3.7, .96); g.strokeStyle = u.s > 1.1 ? '#6fe37f' : 'rgba(243,244,241,.45)'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, 417, 277); u.map.needsUpdate = true; };
    const cards = REC.map((r, i) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 })), c = document.createElement('canvas'); c.width = 420; c.height = 280;
      const map = new THREE.CanvasTexture(c); map.minFilter = THREE.LinearFilter; map.generateMipmaps = false; m.material.map = map;
      m.renderOrder = 3; scene.add(m); m.userData = { i, r, s: 1, g: c.getContext('2d'), map }; ink(m.userData, 0); return m;
    });

    let wide = true, cz = 11.5;
    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      gl.setSize(w, h, false); cam.aspect = w / h; U.uAsp.value = cam.aspect; wide = cam.aspect > 1.1; cz = wide ? 11.5 : Math.max(14, 8.6 / cam.aspect);
      cam.updateProjectionMatrix(); if (still) frame(performance.now());
    };
    let mx = 0, my = 0, sx = 0, sy = 0, on = false, hot = null;
    const ray = new THREE.Raycaster(), v = new THREE.Vector3();
    const at = e => { const r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = 1 - (e.clientY - r.top) / r.height * 2; };
    const pick = () => { if (sp < .3) return null; ray.setFromCamera({ x: mx, y: my }, cam); const h = ray.intersectObjects(cards)[0]; return h ? h.object : null; };
    const ui = e => e.target.closest('a,button,label,input');
    const tr = []; const lit = () => { const t = performance.now(), l = tr[0]; if (!l || Math.hypot(l.x - mx, l.y - my) > .05) { tr.unshift({ x: mx, y: my, t }); tr.length = Math.min(tr.length, TR); } else l.t = t; };
    pin.addEventListener('pointermove', e => { at(e); lit(); on = e.pointerType === 'mouse' && !ui(e); });
    pin.addEventListener('touchmove', e => { at(e.touches[0]); lit(); }, { passive: true });
    pin.addEventListener('pointerleave', () => { on = false; });
    pin.addEventListener('click', e => { if (ui(e)) return; at(e); const h = pick(); if (h) window.openRecord(h.userData.r.id); });

    const t0 = performance.now(); let turn = 0, sp = 0, tw = +twIn.value, rot = -.5;
    function frame(now) {
      const t = (now - t0) / 1000; U.uT.value = t;
      sp += (prog - sp) * .09; const rise = ease(cl((sp - .04) / .5)), intro = still ? 1 : 1 - Math.pow(1 - cl(t / 2.4), 4);
      tw += (+twIn.value - tw) * .08; U.uTw.value = tw; U.uIn.value = intro; U.uRise.value = rise;
      sx += (mx - sx) * .05; sy += (my - sy) * .05;
      for (let i = 0; i < TR; i++) { const p = tr[i]; U.uTr.value[i].set(p ? p.x : 9, p ? p.y : 9, p ? Math.max(0, 1 - (now - p.t) / 1300) : 0); }
      const ox = wide ? Math.min(2.5, cam.aspect * 1.42) : 0, oy = wide ? mix(.1, 0, rise) : mix(1.15, 1.35, rise), ss = wide ? 1 : mix(.74, .78, rise);
      if (!hot) rot += .0024 * rise;
      spin.position.set(ox, oy, 0); spin.scale.setScalar(ss);
      spin.rotation.y = mix(-.46 + sx * .34 + Math.sin(t * .4) * .05, rot + sx * .2, rise); spin.rotation.x = mix(-sy * .14 + .04, .44 + sy * .08, rise);
      body.rotation.x = -Math.PI / 2 * rise;
      const fa = sm(.72, 1, intro) * (1 - sm(0, .16, rise)); faces.forEach(f => { f.material.opacity = fa; f.material.depthWrite = fa > .9; f.visible = fa > .01; });
      cam.position.set(sx * .35, sy * .2, cz); cam.lookAt(0, 0, 0); cam.updateMatrixWorld();

      const n = cards.length, size = (wide ? .74 : .7);
      cards.forEach((m, i) => {
        const g = ease(cl((sp - .16 - i / n * .22) / .4)), a = i / n * 6.283 * 2.35 + rot, rr = 2.35 * ss;
        const hx = ox + Math.cos(a) * rr, hy = oy + (2.1 - 4.5 * (i + .5) / n) * ss, hz = Math.sin(a) * rr;
        m.position.set(mix(hx * 2.6 - ox, hx, g), mix(hy - 5 - i * .4, hy, g), mix(hz + 3, hz, g));
        m.quaternion.copy(cam.quaternion); m.rotateY(-Math.cos(a) * .3); m.material.opacity = cl(g * 2); m.visible = g > .01;
        const want = m === hot ? 1.35 : 1; m.userData.s += (want - m.userData.s) * .18; m.scale.setScalar(size * m.userData.s * ss);
      });
      /* 図は1コマに2枚ずつ描き直す（触っている1枚は毎コマ） */
      if (!still && sp > .12) { for (let j = 0; j < 2; j++) { const m = cards[turn++ % n]; if (m.visible) ink(m.userData, t); } if (hot) ink(hot.userData, t); }
      hot = on && !still ? pick() : null; pin.style.cursor = hot ? 'pointer' : '';
      if (hot) { v.copy(hot.position).project(cam); const w = canvas.clientWidth, h = canvas.clientHeight; tip.textContent = hot.userData.r.t; tip.style.transform = `translate(${Math.min(w - tip.offsetWidth - 8, Math.max(8, (v.x + 1) / 2 * w - tip.offsetWidth / 2))}px,${(1 - v.y) / 2 * h + h * .09}px)`; }
      tip.style.opacity = hot ? 1 : 0;
      gl.render(scene, cam);
    }
    let vis = true, raf = 0;
    const tick = now => { frame(now); raf = vis && !still ? requestAnimationFrame(tick) : 0; };
    const wake = () => { if (vis && !raf && !still) raf = requestAnimationFrame(tick); };
    const seen = new IntersectionObserver(x => { vis = x[0].isIntersecting && !document.hidden; wake(); }); seen.observe(stage);
    document.addEventListener('visibilitychange', () => { vis = !document.hidden && stage.getBoundingClientRect().bottom > 0; wake(); });
    const sized = new ResizeObserver(resize); sized.observe(canvas); resize(); wake();
    twIn.addEventListener('input', () => { $('#two').textContent = (+twIn.value).toFixed(1); });
  }
}
