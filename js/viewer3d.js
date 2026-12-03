/* Visor 3D de armado: rotar (arrastrar), zoom (rueda / pellizco), separación de piezas, paso a paso */
(function () {
  const box = document.getElementById('model-3d-box');
  if (!box || !window.THREE) return;
  const T = THREE, $ = s => box.querySelector(s);
  const L = (n, s, sz, p, e) => ({ n, s, sz, p, e });
  const MOD = {
    m1() { const W = 12, H = 7.5, D = 6, P = [];
      P.push(L('Tablero superior', 5, [W, .25, D], [0, H - .125, 0], [0, 5, 0]));
      for (const x of [-1, 1]) for (const z of [-1, 1]) P.push(L('Patas', 2, [.4, H - .25, .4], [x * (W / 2 - .5), (H - .25) / 2, z * (D / 2 - .5)], [x * 1.5, -4, z * 1.5]));
      for (const z of [-1, 1]) P.push(L('Travesaños', 1, [W - 1.4, .4, .3], [0, H - .7, z * (D / 2 - .5)], [0, 3, z * 2]));
      P.push(L('Panel lateral', 3, [.2, 5, D - 1.4], [W / 2 - .5, 3.6, 0], [5, 0, 0]));
      P.push(L('Cajón', 4, [4, 1.2, 4.2], [0, H - 1.5, 0], [0, 0, 7]));
      return { W, H, D, P }; },
    m2() { const W = 8, H = 18, D = 3.2, t = .25, P = [];
      for (const x of [-1, 1]) P.push(L('Parantes laterales', 0, [t, H, D], [x * (W - t) / 2, H / 2, 0], [x * 5, 0, 0]));
      for (const y of [4.5, 9, 13.5]) { P.push(L('Repisas', 2, [W - 2 * t, .25, D - .2], [0, y, 0], [0, 0, 7]));
        for (const x of [-1, 1]) for (const z of [-1, 1]) P.push(L('Tarugos', 1, [.35, .2, .2], [x * (W / 2 - t - .2), y - .22, z * .8], [x * 2, 0, z * 2])); }
      P.push(L('Base', 3, [W - 2 * t, t, D], [0, t / 2, 0], [0, -4, 0]), L('Tapa superior', 3, [W - 2 * t, t, D], [0, H - t / 2, 0], [0, 5, 0]));
      for (const x of [-1, 1]) P.push(L('Escuadras', 4, [.9, .9, .15], [x * 2.5, H - 1.2, -D / 2 + .1], [0, 0, -4]));
      return { W, H, D, P }; },
    m3() { const W = 10, H = 4.2, D = 5.5, P = [];
      P.push(L('Cubierta', 2, [W, .3, D], [0, H - .15, 0], [0, 4, 0]), L('Bandeja inferior', 1, [W - 1, .2, D - 1], [0, 1.2, 0], [0, -2.5, 0]));
      for (const x of [-1, 1]) for (const z of [-1, 1]) { P.push(L('Patas', 1, [.4, H - .3, .4], [x * 4.5, (H - .3) / 2 + .08, z * 2.3], [x * 2, -1.5, z * 2]));
        P.push(L('Topes antideslizantes', 3, [.45, .08, .45], [x * 4.5, .04, z * 2.3], [x * 2, -3, z * 2])); }
      return { W, H, D, P }; },
    m4() { const W = 12, H = 8.5, D = 4.5, P = [];
      for (const x of [-1, 1]) P.push(L('Laterales', 0, [.25, H, D], [x * (W - .25) / 2, H / 2, 0], [x * 5, 0, 0]));
      P.push(L('Base', 0, [W - .5, .25, D], [0, .125, 0], [0, -3, 0]), L('Tapa superior', 0, [W, .25, D], [0, H - .125, 0], [0, 5, 0]));
      for (const x of [-1, 1]) for (const y of [1.8, 4.4, 7]) P.push(L('Rieles', 1, [.15, .15, D - .5], [x * (W / 2 - .4), y, 0], [x * 2, 0, 0]));
      P.push(L('Panel trasero', 2, [W - .5, H - .5, .12], [0, H / 2, -D / 2 + .06], [0, 0, -5]));
      for (const x of [-1, 1]) for (let r = 0; r < 3; r++) { const y = 1.6 + r * 2.6;
        P.push(L('Cajones', 3, [(W - .9) / 2 - .1, 2.3, D - .6], [x * 2.95, y, .2], [0, 0, 6]));
        P.push(L('Tiradores', 4, [.9, .15, .15], [x * 2.95, y, D / 2 - .1], [0, 0, 3])); }
      return { W, H, D, P }; }
  };
  window.EZ_MOD = MOD;
  const wood = () => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#b9793a'; g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(${70 + Math.random() * 50 | 0},${35 + Math.random() * 30 | 0},10,${.1 + Math.random() * .2})`; g.lineWidth = 1 + Math.random() * 2;
      const y = Math.random() * 128; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(40, y + Math.random() * 8 - 4, 90, y + Math.random() * 8 - 4, 128, y); g.stroke(); }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; };

  window.EZ_WOOD = wood;
  const css = document.createElement('style');
  css.textContent = `#guia3d-img,#model-3d-box .img-slot-box{display:none!important}
#model-3d-box{position:relative;height:430px;min-height:430px;padding:0;overflow:hidden;border-radius:14px;display:block;background:radial-gradient(ellipse at 50% 35%,#245b7c 0%,#10304a 55%,#0a1c2e 100%)}
#model-3d-box canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}#model-3d-box canvas:active{cursor:grabbing}
.v3-cap{position:absolute;top:10px;left:12px;font:600 11px/1.3 ui-monospace,Consolas,monospace;letter-spacing:.08em;color:#9fd0ff;background:rgba(7,20,34,.75);border-left:2px solid #3aa8ee;padding:6px 10px;text-transform:uppercase;max-width:70%}
.v3-tools{position:absolute;bottom:58px;left:50%;transform:translateX(-50%);display:flex;gap:8px}
.v3-tools button{width:36px;height:36px;border-radius:8px;border:1px solid rgba(160,210,255,.35);background:rgba(10,28,46,.85);color:#fff;font-size:18px;cursor:pointer}
.v3-bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;padding:10px 14px;background:rgba(7,20,34,.82);color:#cfe6fb;font:500 12px Inter,system-ui,sans-serif}
.v3-bar input{flex:1;accent-color:#3aa8ee;min-width:60px}.v3-bar b{min-width:42px;text-align:right;font-family:ui-monospace,Consolas,monospace}
.v3-bar select{background:#0f2a42;color:#fff;border:1px solid rgba(160,210,255,.35);border-radius:6px;padding:3px 6px}`;
  document.head.appendChild(css);

  const ren = new T.WebGLRenderer({ antialias: true, alpha: true }); ren.shadowMap.enabled = true; ren.setPixelRatio(Math.min(devicePixelRatio, 2));
  box.insertBefore(ren.domElement, box.firstChild);
  box.insertAdjacentHTML('beforeend', `<div class="v3-cap"></div><div class="v3-tools"><button data-a="reset" title="Reiniciar vista">⟳</button><button data-a="in" title="Acercar">+</button><button data-a="out" title="Alejar">−</button></div>
<div class="v3-bar"><span>Separación de piezas</span><input type="range" min="0" max="100" value="0"><b>0 %</b><select><option value="step">Paso actual</option><option value="asm">Ensamblada</option><option value="exp">Explosionada</option></select></div>`);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, .1, 400), grp = new T.Group();
  scene.add(grp, new T.HemisphereLight(0xdff0ff, 0x203040, .9));
  const sun = new T.DirectionalLight(0xffffff, .9); sun.position.set(12, 25, 14); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, far: 120 }); scene.add(sun);
  const gnd = new T.Mesh(new T.PlaneGeometry(120, 120), new T.ShadowMaterial({ opacity: .4 })); gnd.rotation.x = -Math.PI / 2; gnd.receiveShadow = true; scene.add(gnd);
  const grid = new T.GridHelper(60, 60, 0x2f7ab0, 0x1d4d70); grid.position.y = -.01; grid.material.transparent = true; grid.material.opacity = .45; scene.add(grid);
  const mWood = new T.MeshStandardMaterial({ map: wood(), roughness: .7 }), mBlue = new T.MeshStandardMaterial({ color: 0x3aa8ee, roughness: .5 });
  const lineMat = new T.LineBasicMaterial({ color: 0x3b2410, transparent: true, opacity: .45 });

  let cur = '', step = 0, tot = 6, parts = [], dim = { W: 10, H: 8, D: 6 }, mode = 'step', sep = 0, base = 20, az = -.7, pol = 1.05, rad = 20, tAz = az, tRad = rad, auto = false, tgt = new T.Vector3();
  function load(id) { cur = id; parts.forEach(m => grp.remove(m)); parts = [];
    const d = MOD[id](); dim = d;
    d.P.forEach(o => { const m = new T.Mesh(new T.BoxGeometry(...o.sz), mWood); m.castShadow = m.receiveShadow = true;
      m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry), lineMat)); m.userData = { o, k: 1 }; grp.add(m); parts.push(m); });
    base = Math.max(d.W, d.H, d.D) * 2.5; tgt.set(0, d.H * .42, 0); reset(); }
  function reset() { tAz = az = -.7; pol = 1.05; tRad = rad = base; }
  function cap() { const names = {}; parts.forEach(m => { if (m.userData.o.s === step) names[m.userData.o.n] = (names[m.userData.o.n] || 0) + 1; });
    const txt = Object.keys(names).map(n => n + (names[n] > 1 ? ' ×' + names[n] : '')).join(', ');
    $('.v3-cap').textContent = `Paso ${String(step + 1).padStart(2, '0')} / ${String(tot).padStart(2, '0')} · ` + (mode === 'step' ? (txt || 'Revisión de piezas') : mode === 'asm' ? 'Vista ensamblada' : 'Vista explosionada'); }
  const head = document.getElementById('guia3d-main-heading'), pill = document.getElementById('step-pill-label');
  function sync() { const n = (head.textContent.match(/\((.*)\)/) || [])[1] || '';
    const id = /Escritorio/.test(n) ? 'm1' : /Estante/.test(n) ? 'm2' : /Mesa/.test(n) ? 'm3' : /C[oó]moda/.test(n) ? 'm4' : (cur || 'm1');
    if (id !== cur) load(id);
    const m = pill.textContent.match(/(\d+)\s*de\s*(\d+)/); if (m) { step = +m[1] - 1; tot = +m[2]; } cap(); }
  [head, pill].forEach(el => new MutationObserver(sync).observe(el, { childList: true, characterData: true, subtree: true }));

  const rng = $('input'), pct = $('b'), sel = $('select');
  rng.oninput = () => { sep = rng.value / 100; pct.textContent = rng.value + ' %'; };
  sel.onchange = () => { mode = sel.value; cap(); };
  box.addEventListener('click', e => { const a = e.target.dataset && e.target.dataset.a; if (!a) return;
    if (a === 'reset') reset(); if (a === 'in') tRad = Math.max(base * .35, tRad * .8); if (a === 'out') tRad = Math.min(base * 2.2, tRad * 1.25); });
  const on = (id, f) => { const b = document.getElementById(id); if (b) b.addEventListener('click', f); };
  on('btn-fit-view', reset); on('btn-prev-angle', () => { tAz -= Math.PI / 4; }); on('btn-next-angle', () => { tAz += Math.PI / 4; });
  on('btn-rotate-3d', () => { auto = !auto; }); on('btn-toggle-wire', () => { tRad = tRad < base * .8 ? base : base * .6; });
  const ptr = new Map(); let pinch = 0;
  ren.domElement.addEventListener('pointerdown', e => { ren.domElement.setPointerCapture(e.pointerId); ptr.set(e.pointerId, e); auto = false; });
  ren.domElement.addEventListener('pointerup', e => ptr.delete(e.pointerId)); ren.domElement.addEventListener('pointercancel', e => ptr.delete(e.pointerId));
  ren.domElement.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p) return;
    if (ptr.size === 1) { az += (e.clientX - p.clientX) * -.008; tAz = az; pol = Math.min(1.5, Math.max(.15, pol - (e.clientY - p.clientY) * .008)); }
    ptr.set(e.pointerId, e);
    if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) tRad = Math.min(base * 2.2, Math.max(base * .35, tRad * pinch / d)); pinch = d; } else pinch = 0; });
  ren.domElement.addEventListener('wheel', e => { e.preventDefault(); tRad = Math.min(base * 2.2, Math.max(base * .35, tRad * (1 + e.deltaY * .001))); }, { passive: false });

  let W0 = 0, H0 = 0;
  (function tick() { requestAnimationFrame(tick); if (!box.offsetParent || !parts.length) return;
    const w = box.clientWidth, h = box.clientHeight; if (w !== W0 || h !== H0) { W0 = w; H0 = h; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    if (auto) tAz += .008; az += (tAz - az) * .12; rad += (tRad - rad) * .12;
    cam.position.set(tgt.x + rad * Math.sin(pol) * Math.sin(az), tgt.y + rad * Math.cos(pol), tgt.z + rad * Math.sin(pol) * Math.cos(az)); cam.lookAt(tgt);
    parts.forEach(m => { const o = m.userData.o; let k = mode === 'exp' ? 1 : mode === 'asm' ? 0 : (o.s >= step ? 1 : 0); k = Math.max(k, sep);
      m.userData.k += (k - m.userData.k) * .12; const q = m.userData.k;
      m.position.set(o.p[0] + o.e[0] * q, o.p[1] + o.e[1] * q, o.p[2] + o.e[2] * q);
      m.material = (mode === 'step' && o.s === step) ? mBlue : mWood; });
    ren.render(scene, cam); })();
  sync();
})();
