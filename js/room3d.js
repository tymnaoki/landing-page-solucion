/* Realidad Aumentada: ambientes 3D (cocina, habitación, sala, sala de estudio) con muebles y objetos interactivos */
(function () {
  const host = document.getElementById('room-box');
  if (!host || !window.THREE || !window.EZ_MOD) return;
  const T = THREE, W = 44, D = 32, H = 24, cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const css = document.createElement('style');
  css.textContent = `#room-box{position:relative;height:560px;border-radius:14px;overflow:hidden;background:#dfe9f2}
#ar-img{display:none!important}
#room-box canvas{width:100%;height:100%;display:block;touch-action:none}
.rm-hint{position:absolute;left:12px;right:12px;bottom:10px;background:rgba(7,38,64,.85);color:#fff;font:500 12px Inter,system-ui,sans-serif;padding:7px 12px;border-radius:10px;pointer-events:none}
.rm-title{position:absolute;top:10px;left:12px;background:rgba(255,255,255,.92);color:#072640;font:700 13px Inter,system-ui,sans-serif;padding:6px 12px;border-radius:10px}
.rm-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:6px 0 12px}.rm-grid button,.rm-act button{font-size:.82rem;padding:.5rem .4rem}
.rm-grid button.rm-on{background:#0B6FD1!important;color:#fff!important}.rm-act{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}.rm-act .wide{grid-column:span 2}`;
  document.head.appendChild(css);

  /* ---------- escena ---------- */
  const ren = new T.WebGLRenderer({ antialias: true }); ren.shadowMap.enabled = true; ren.setPixelRatio(Math.min(devicePixelRatio, 2)); host.appendChild(ren.domElement);
  const scene = new T.Scene(); scene.background = new T.Color(0xdfe9f2);
  const cam = new T.PerspectiveCamera(40, 1, .5, 400);
  scene.add(new T.HemisphereLight(0xffffff, 0x9a8f84, .8));
  const sun = new T.DirectionalLight(0xffffff, .8); sun.position.set(18, 34, 22); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -35, right: 35, top: 35, bottom: -35, far: 120 }); scene.add(sun);
  host.insertAdjacentHTML('beforeend', '<div class="rm-title"></div><div class="rm-hint">Toca un objeto para seleccionarlo y arrástralo para moverlo · arrastra el fondo para girar la vista · rueda o pellizco para acercar</div>');

  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .75 }, o || {}));
  const sh = m => { m.castShadow = m.receiveShadow = true; return m; };
  const bx = (p, w, h, d, x, y, z, c, o) => { const m = sh(new T.Mesh(new T.BoxGeometry(w, h, d), mat(c, o))); m.position.set(x, y, z); p.add(m); return m; };
  const cy = (p, rt, rb, h, x, y, z, c, o) => { const m = sh(new T.Mesh(new T.CylinderGeometry(rt, rb, h, 16), mat(c, o))); m.position.set(x, y, z); p.add(m); return m; };
  function ftex(kind) { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    if (kind === 'tile') { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#e6e9ec' : '#c3cfd8'; g.fillRect(i * 64, j * 64, 64, 64); } }
    else { g.fillStyle = '#c9955a'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(30,45%,${50 + (i * 7) % 14}%)`; g.fillRect(0, i * 32, 256, 31); } g.fillStyle = 'rgba(60,30,10,.35)'; for (let i = 0; i < 8; i++) g.fillRect(0, i * 32, 256, 1.5); }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(kind === 'tile' ? 8 : 5, kind === 'tile' ? 6 : 4); return t; }

  /* ---------- ambientes (decorado fijo) ---------- */
  const ROOMS = {
    cocina: { n: 'Cocina', wall: 0xf3efe4, floor: 'tile', build(g) {
      bx(g, 30, 9, 6, -4, 4.5, -13, 0xd9b98c); bx(g, 30.4, .5, 6.4, -4, 9.25, -13, 0x2d3640); bx(g, 5, .2, 3.5, -8, 9.55, -13, 0xaab4be); cy(g, .15, .15, 1.6, -8, 10.4, -14.3, 0x9aa6b0);
      for (const x of [4, 7]) for (const z of [-14, -12]) cy(g, .9, .9, .15, x, 9.6, z, 0x111111);
      bx(g, 30, 6, 3, -4, 18, -14.3, 0xc8a77a); bx(g, 30, 5.5, .2, -4, 12.5, -15.8, 0x7fb3c8); bx(g, 8, 19, 7, -18, 9.5, -12, 0xc9d1d8); bx(g, .3, 6, .4, -13.6, 11, -8.4, 0x6b747c);
      bx(g, 8, 9, .2, 12, 13, -15.8, 0x8fd0f0, { emissive: 0x6fb8e8, emissiveIntensity: .35 }); } },
    habitacion: { n: 'Habitación', wall: 0xdfe8f5, floor: 'wood', build(g) {
      bx(g, 14, 2.4, 19, -8, 1.2, -6.5, 0x6b4a2f); bx(g, 13.2, 1.6, 18, -8, 3.2, -6.5, 0xf4f4f4); bx(g, 13.4, .5, 10.5, -8, 4.2, -2.5, 0x5b8fc7); bx(g, 14, 6, .6, -8, 3, -15.7, 0x6b4a2f);
      bx(g, 5, 1, 3, -11.5, 4.3, -13.5, 0xffffff); bx(g, 5, 1, 3, -4.5, 4.3, -13.5, 0xffffff); bx(g, 4, 4.5, 4, 1.5, 2.25, -14, 0x8a5a34);
      bx(g, 8, 9, .2, 12, 13, -15.8, 0x8fd0f0, { emissive: 0x6fb8e8, emissiveIntensity: .35 }); bx(g, 5, 20, 8, -19, 10, -9, 0xb88a5a); } },
    sala: { n: 'Sala', wall: 0xeadfd0, floor: 'wood', build(g) {
      bx(g, 18, 2.6, 7, -4, 1.3, -12.5, 0x8a9bb0); bx(g, 18, 4.5, 1.6, -4, 4.8, -15.2, 0x8a9bb0); for (const s of [-1, 1]) bx(g, 1.6, 3.6, 7, -4 + s * 9.2, 1.8, -12.5, 0x7a8ba0);
      for (let i = -1; i <= 1; i++) bx(g, 5.4, 1, 5.5, -4 + i * 5.6, 3.1, -12, 0x9fb0c4);
      bx(g, 4, 3, 14, -19.5, 1.5, 2, 0x4a3a2a); bx(g, .5, 6, 10, -20.6, 7.5, 2, 0x0b0b0e); bx(g, 8, 9, .2, 12, 13, -15.8, 0x8fd0f0, { emissive: 0x6fb8e8, emissiveIntensity: .35 }); } },
    estudio: { n: 'Sala de estudio', wall: 0xe7ecf0, floor: 'wood', build(g) {
      bx(g, 4, 20, 14, -19.5, 10, -4, 0x8b5e3c); const cols = [0xc0392b, 0x2e86c1, 0xf1c40f, 0x27ae60, 0x8e44ad, 0xe67e22];
      for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) bx(g, .9, 3.2, .8, -17.3, 3.5 + r * 4.6, -9.6 + k * 1.6, cols[(r + k) % 6]);
      bx(g, 12, 7, .3, -4, 14, -15.7, 0xffffff); bx(g, 12.6, 7.6, .2, -4, 14, -15.85, 0x555d66); bx(g, 8, 9, .2, 12, 13, -15.8, 0x8fd0f0, { emissive: 0x6fb8e8, emissiveIntensity: .35 }); cy(g, 1.4, 1.4, .3, 6, 18, -15.6, 0xffffff).rotation.x = Math.PI / 2; } }
  };
  let decor = new T.Group(), room = '';
  function setRoom(id) { room = id; scene.remove(decor); decor = new T.Group(); scene.add(decor); const R = ROOMS[id];
    const fl = bx(decor, W, .4, D, 0, -.2, 0, 0xffffff); fl.material.map = ftex(R.floor);
    bx(decor, W, H, .5, 0, H / 2, -D / 2 - .25, R.wall); bx(decor, .5, H, D, -W / 2 - .25, H / 2, 0, R.wall);
    bx(decor, W, .9, .25, 0, .45, -D / 2 + .12, 0xffffff); bx(decor, .25, .9, D, -W / 2 + .12, .45, 0, 0xffffff);
    R.build(decor); host.querySelector('.rm-title').textContent = R.n;
    document.querySelectorAll('#rm-rooms button').forEach(b => b.classList.toggle('rm-on', b.dataset.r === id)); }

  /* ---------- objetos 3D ---------- */
  const NAMES = { m1: 'Escritorio Nórdico', m2: 'Estante Vertical', m3: 'Mesa de Centro', m4: 'Cómoda 6 Cajones', silla: 'Silla', alfombra: 'Alfombra', lampara: 'Lámpara', planta: 'Planta', laptop: 'Laptop', libros: 'Libros', taza: 'Taza', florero: 'Florero' };
  function mk(id) { const d = EZ_MOD[id](), g = new T.Group(), wm = new T.MeshStandardMaterial({ map: EZ_WOOD(), roughness: .7 });
    d.P.forEach(o => { const m = sh(new T.Mesh(new T.BoxGeometry(...o.sz), wm)); m.position.set(...o.p); m.userData.n = o.n; g.add(m); });
    g.userData = { small: false, W: d.W, D: d.D, H: d.H, act: id === 'm4' ? 'cajones' : null, drawers: g.children.filter(m => m.userData.n === 'Cajones' || m.userData.n === 'Tiradores') }; return g; }
  const OBJ = {
    silla() { const g = new T.Group(); bx(g, 2.2, .25, 2.2, 0, 2.2, 0, 0xa9743f); bx(g, 2.2, 2.4, .25, 0, 3.5, -1, 0xa9743f);
      for (const x of [-1, 1]) for (const z of [-1, 1]) cy(g, .1, .1, 2.1, x * .95, 1.05, z * .95, 0x6b4a2f); g.userData = { small: false, W: 2.4, D: 2.4, H: 4.7 }; return g; },
    alfombra() { const g = new T.Group(); bx(g, 12, .06, 8, 0, .03, 0, 0xb85c4a); bx(g, 10.4, .07, 6.4, 0, .035, 0, 0xd9a273); g.userData = { small: false, W: 12, D: 8, H: .06 }; return g; },
    lampara() { const g = new T.Group(); cy(g, .5, .55, .3, 0, .15, 0, 0x333a42); cy(g, .08, .08, 2.2, 0, 1.4, 0, 0x888888);
      const s = cy(g, .5, .9, 1.1, 0, 3, 0, 0xf5e6c0, { emissive: 0xffcc66, emissiveIntensity: 0 }); const l = new T.PointLight(0xffd9a0, 0, 28, 2); l.position.set(0, 3, 0); g.add(l);
      g.userData = { small: true, act: 'luz', light: l, shade: s }; return g; },
    planta() { const g = new T.Group(); cy(g, .75, .6, 1.1, 0, .55, 0, 0x7a4a2e);
      for (let i = 0; i < 7; i++) { const a = i * 0.9, m = sh(new T.Mesh(new T.SphereGeometry(.5, 10, 8), mat(0x3f9b4a))); m.scale.set(.4, 1.5, .4); m.position.set(Math.cos(a) * .4, 2 + (i % 3) * .3, Math.sin(a) * .4); m.rotation.z = Math.cos(a) * .5; m.rotation.x = -Math.sin(a) * .5; g.add(m); }
      g.userData = { small: true }; return g; },
    laptop() { const g = new T.Group(); bx(g, 3, .12, 2.1, 0, .06, 0, 0xb8bec6); const sc = new T.Group(); sc.position.set(0, .12, -1); sc.rotation.x = -.35; g.add(sc);
      bx(sc, 3, 2, .08, 0, 1, 0, 0x2b2f36); const scr = bx(sc, 2.7, 1.7, .02, 0, 1, .05, 0x0b1320, { emissive: 0x2a7fff, emissiveIntensity: 0 }); g.userData = { small: true, act: 'pantalla', scr }; return g; },
    libros() { const g = new T.Group(); bx(g, 2, .35, 1.4, 0, .175, 0, 0xc0392b); bx(g, 1.8, .3, 1.3, .05, .5, 0, 0x2e86c1).rotation.y = .2; bx(g, 1.6, .3, 1.2, -.05, .8, 0, 0xf1c40f).rotation.y = -.15; g.userData = { small: true }; return g; },
    taza() { const g = new T.Group(); cy(g, .35, .3, .5, 0, .25, 0, 0xffffff); const h = sh(new T.Mesh(new T.TorusGeometry(.18, .05, 6, 12), mat(0xffffff))); h.position.set(.38, .25, 0); g.add(h); g.userData = { small: true }; return g; },
    florero() { const g = new T.Group(); cy(g, .35, .5, 1.3, 0, .65, 0, 0x2e6fa8);
      [[-.15, 0xe74c3c], [.12, 0xf1c40f], [0, 0xff8fb1]].forEach(([x, c], i) => { cy(g, .02, .02, 1.2, x, 1.9, i * .1 - .1, 0x2e7d32); const f = sh(new T.Mesh(new T.SphereGeometry(.2, 8, 6), mat(c))); f.position.set(x, 2.55 + i * .05, i * .1 - .1); g.add(f); });
      g.userData = { small: true }; return g; }
  };

  /* ---------- items, selección y movimiento ---------- */
  const items = []; let sel = null;
  const bh = new T.BoxHelper(sh(new T.Mesh(new T.BoxGeometry(1, 1, 1))), 0xffb020); bh.visible = false; scene.add(bh);
  function surf(it, x, z) { let y = 0, par = null; if (!it.userData.small) return { y, par };
    for (const m of items) { if (m === it || m.userData.small) continue; m.updateMatrixWorld(); const l = m.worldToLocal(new T.Vector3(x, 0, z)), u = m.userData;
      if (Math.abs(l.x) <= u.W / 2 && Math.abs(l.z) <= u.D / 2) { const top = m.position.y + u.H * m.scale.y; if (top > y) { y = top; par = m; } } }
    return { y, par }; }
  function setPos(it, x, z) { x = cl(x, -W / 2 + 2, W / 2 - 2); z = cl(z, -D / 2 + 2, D / 2 - 2); scene.attach(it); const s = surf(it, x, z); it.position.set(x, s.y, z); it.userData.par = s.par; }
  function commit(it) { const p = it.userData.par; if (p) { p.updateMatrixWorld(); p.attach(it); } it.userData.par = null; }
  function add(kind) { const g = /^m\d$/.test(kind) ? mk(kind) : OBJ[kind](); g.userData.kind = kind; g.userData.name = NAMES[kind]; scene.add(g); items.push(g);
    const base = g.userData.small ? [...items].reverse().find(m => /^m\d$/.test(m.userData.kind) && m.userData.H < 12) : null;
    if (base) setPos(g, base.position.x + (Math.random() - .5) * base.userData.W * .5 * base.scale.x, base.position.z + (Math.random() - .5) * base.userData.D * .4);
    else setPos(g, (items.length % 5 - 2) * 5, 2 + (items.length % 3) * 4);
    commit(g); select(g); }
  function del(it) { const rm = items.filter(i => { let o = i; while (o) { if (o === it) return true; o = o.parent; } return false; });
    rm.forEach(i => items.splice(items.indexOf(i), 1)); it.parent.remove(it); select(null); }
  function act(it) { const u = it.userData; u.on = !u.on;
    if (u.act === 'luz') { u.light.intensity = u.on ? 1.3 : 0; u.shade.material.emissiveIntensity = u.on ? .9 : 0; }
    if (u.act === 'pantalla') u.scr.material.emissiveIntensity = u.on ? .9 : 0;
    if (u.act === 'cajones') u.drawers.forEach(m => { m.position.z += u.on ? 2.2 : -2.2; }); }
  function select(it) { sel = it; if (it) { bh.setFromObject(it); bh.visible = true; } else bh.visible = false; ui(); }
  const LAB = { luz: 'Encender / apagar luz', pantalla: 'Encender / apagar pantalla', cajones: 'Abrir / cerrar cajones' };
  function ui() { const m = document.getElementById('rm-sel'); if (!m) return;
    m.textContent = sel ? 'Seleccionado: ' + sel.userData.name : 'Toca un objeto en el ambiente para seleccionarlo.';
    document.querySelectorAll('#rm-ctrl button[data-a]').forEach(b => { b.disabled = !sel && b.dataset.a !== 'clear'; });
    const a = document.querySelector('#rm-ctrl [data-a="act"]'); a.style.display = sel && sel.userData.act ? '' : 'none'; if (sel && sel.userData.act) a.textContent = LAB[sel.userData.act]; }

  /* ---------- panel de controles de AR ---------- */
  const btn = (c, l, a) => `<button type="button" class="soft-back-btn" ${c}="${a}">${l}</button>`;
  const card = document.createElement('div'); card.className = 'surface-card';
  card.innerHTML = `<h3>Controles de AR</h3><p class="subtitle" style="margin:.3rem 0 .4rem">Ambiente</p>
<div class="rm-grid" id="rm-rooms">${Object.keys(ROOMS).map(k => btn('data-r', ROOMS[k].n, k)).join('')}</div>
<p class="subtitle" style="margin:0">Muebles</p><div class="rm-grid">${['m1', 'm2', 'm3', 'm4'].map(k => btn('data-add', NAMES[k].replace(' Nórdico', '').replace(' Vertical', '').replace(' 6 Cajones', ''), k)).join('')}</div>
<p class="subtitle" style="margin:0">Objetos 3D para las mesas</p><div class="rm-grid">${['silla', 'alfombra', 'lampara', 'planta', 'laptop', 'libros', 'taza', 'florero'].map(k => btn('data-add', NAMES[k], k)).join('')}</div>
<p class="subtitle" id="rm-sel" style="font-weight:600"></p>
<div class="rm-act" id="rm-ctrl">${[['l', '◀'], ['u', '▲'], ['d', '▼'], ['r', '▶'], ['rl', '↺ 45°'], ['rr', '↻ 45°'], ['mas', 'Más grande'], ['menos', 'Más pequeño']].map(x => btn('data-a', x[1], x[0])).join('')}
<button type="button" class="btn-green wide" data-a="act"></button><button type="button" class="soft-back-btn" data-a="del">Eliminar</button><button type="button" class="soft-back-btn" data-a="clear">Limpiar</button></div>`;
  document.querySelector('#view-ar .ficha-right-col .surface-card').after(card);
  card.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.r) return setRoom(b.dataset.r); if (b.dataset.add) return add(b.dataset.add);
    const a = b.dataset.a; if (a === 'clear') { items.slice().forEach(i => { if (i.parent) del(i); }); return; } if (!sel) return;
    const p = sel.getWorldPosition(new T.Vector3()), s = 1; if (a === 'l') { setPos(sel, p.x - s, p.z); commit(sel); } if (a === 'r') { setPos(sel, p.x + s, p.z); commit(sel); }
    if (a === 'u') { setPos(sel, p.x, p.z - s); commit(sel); } if (a === 'd') { setPos(sel, p.x, p.z + s); commit(sel); }
    if (a === 'rl') sel.rotation.y += Math.PI / 4; if (a === 'rr') sel.rotation.y -= Math.PI / 4;
    if (a === 'mas') sel.scale.setScalar(cl(sel.scale.x * 1.12, .5, 2.5)); if (a === 'menos') sel.scale.setScalar(cl(sel.scale.x / 1.12, .5, 2.5));
    if (a === 'act') act(sel); if (a === 'del') del(sel); });

  /* ---------- cámara e interacción con el puntero ---------- */
  let az = .55, pol = 1.05, rad = 62, tRad = 62; const tgt = new T.Vector3(0, 7, 0);
  const ray = new T.Raycaster(), pl = new T.Plane(new T.Vector3(0, 1, 0), 0), cv = ren.domElement, ptr = new Map(); let drag = null, pinch = 0, moved = false;
  const ndc = e => { const r = cv.getBoundingClientRect(); return new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); };
  function pick(e) { ray.setFromCamera(ndc(e), cam); const h = ray.intersectObjects(items, true)[0]; if (!h) return null; let o = h.object; while (o && !items.includes(o)) o = o.parent; return o; }
  function floorPt(e, y) { ray.setFromCamera(ndc(e), cam); pl.constant = -y; const v = new T.Vector3(); return ray.ray.intersectPlane(pl, v) ? v : null; }
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, e); moved = false;
    if (ptr.size === 1) { const it = pick(e); if (it) { select(it); const w = it.getWorldPosition(new T.Vector3()), f = floorPt(e, w.y); drag = { it, off: f ? w.sub(f) : new T.Vector3(), y: w.y }; } } });
  cv.addEventListener('pointerup', e => { if (drag) commit(drag.it); else if (!moved && ptr.size === 1) select(null); drag = null; ptr.delete(e.pointerId); pinch = 0; });
  cv.addEventListener('pointercancel', e => { drag = null; ptr.delete(e.pointerId); });
  cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p) return; moved = true;
    if (drag) { const f = floorPt(e, drag.y); if (f) { const t = f.add(drag.off); setPos(drag.it, t.x, t.z); drag.y = drag.it.position.y; } ptr.set(e.pointerId, e); return; }
    if (ptr.size === 1) { az = cl(az - (e.clientX - p.clientX) * .008, -.15, 1.75); pol = cl(pol - (e.clientY - p.clientY) * .006, .35, 1.45); }
    ptr.set(e.pointerId, e);
    if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) tRad = cl(tRad * pinch / d, 22, 95); pinch = d; } });
  cv.addEventListener('wheel', e => { e.preventDefault(); tRad = cl(tRad * (1 + e.deltaY * .001), 22, 95); }, { passive: false });

  let w0 = 0, h0 = 0;
  (function tick() { requestAnimationFrame(tick); if (!host.offsetParent) return;
    const w = host.clientWidth, h = host.clientHeight; if (w !== w0 || h !== h0) { w0 = w; h0 = h; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    rad += (tRad - rad) * .12; cam.position.set(tgt.x + rad * Math.sin(pol) * Math.sin(az), tgt.y + rad * Math.cos(pol), tgt.z + rad * Math.sin(pol) * Math.cos(az)); cam.lookAt(tgt);
    if (sel) bh.setFromObject(sel); ren.render(scene, cam); })();

  setRoom('sala');
  ui();

  /* Lo llama desbloqueo.js: muestra solo los muebles desbloqueados con sus PDFs */
  let iniciado = false;
  window.EZ_AR = { refresh(ids) {
    ['m1', 'm2', 'm3', 'm4'].forEach(k => { const b = card.querySelector('[data-add="' + k + '"]'); if (b) b.classList.toggle('hidden', !ids.includes(k)); });
    items.filter(i => /^m\d$/.test(i.userData.kind) && !ids.includes(i.userData.kind)).forEach(i => { if (i.parent) del(i); });
    if (!iniciado && ids.length) {
      iniciado = true;
      const hd = document.getElementById('guia3d-main-heading'), n = hd ? (hd.textContent.match(/\((.*)\)/) || [])[1] || '' : '';
      const pref = /Estante/.test(n) ? 'm2' : /Mesa/.test(n) ? 'm3' : /C[oó]moda/.test(n) ? 'm4' : 'm1';
      add(ids.includes(pref) ? pref : ids[0]); select(null); ui();
    }
  } };
})();
