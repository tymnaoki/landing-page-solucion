/* Piezas y herrajes: visor 3D interactivo de herrajes (perno, tornillo, tarugo, confirmat) y comparador 3D a escala */
document.addEventListener('DOMContentLoaded', function () {
  const stage = document.querySelector('#view-piezas .hw-stage');
  if (!stage || !window.THREE) return;
  const T = THREE, $ = s => document.querySelector(s), cl = (v, a, b) => Math.max(a, Math.min(b, v));
  /* medidas reales en mm: largo útil, diámetro, tipo */
  const SPEC = [{ t: 'allen', len: 40, d: 6 }, { t: 'phillips', len: 35, d: 4 }, { t: 'tarugo', len: 30, d: 8 }, { t: 'confirmat', len: 45, d: 5 }];

  const css = document.createElement('style');
  css.textContent = `.hw-stage{height:270px!important;display:block!important;position:relative;padding:0!important;background:radial-gradient(circle at 50% 40%,#f5faff,#d7e8f8)!important}
.hw-stage canvas,#cmp-3d canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}
#vis-img{display:none!important}.hw-tools{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}.hw-tools button{font-size:.8rem;padding:.4rem .7rem}
#cmp-3d{height:190px;margin-top:10px;border-radius:12px;overflow:hidden;background:radial-gradient(circle at 50% 40%,#f5faff,#d7e8f8)}`;
  document.head.appendChild(css);

  const stripes = (kind, pitch) => { const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d');
    g.fillStyle = kind === 'wood' ? '#d6a96d' : '#c3c9d0'; g.fillRect(0, 0, 64, 64); g.strokeStyle = kind === 'wood' ? 'rgba(110,70,30,.55)' : 'rgba(60,66,74,.7)'; g.lineWidth = 5;
    if (kind === 'wood') { for (let x = 0; x < 64; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 64); g.stroke(); } }
    else { g.beginPath(); g.moveTo(0, 60); g.lineTo(64, 28); g.moveTo(0, 28); g.lineTo(64, -4); g.moveTo(0, 92); g.lineTo(64, 60); g.stroke(); }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
  const M = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, metalness: .55, roughness: .4 }, o || {}));
  const cyl = (g, rt, rb, h, y, m, seg) => { const o = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 28), m); o.position.y = y; g.add(o); return o; };
  const thread = (len, pitch, kind) => { const t = stripes(kind); t.repeat.set(1, len / pitch); return M(0xffffff, { map: t }); };

  /* construye el herraje a lo largo del eje X, centrado; sus medidas se dibujan aparte */
  function build(i) { const s = SPEC[i], g = new T.Group(), r = s.d / 2, dark = M(0x1c1f24, { metalness: .2 });
    if (s.t === 'allen') { cyl(g, 5, 5, 6, 3, M(0x8d949c)); cyl(g, 2.6, 2.6, .3, 6.05, dark, 6); const sh = cyl(g, r, r, s.len, -s.len / 2, thread(s.len, 1, 'metal')); cyl(g, r * .8, r * .55, 1.2, -s.len - .6, M(0xaab1b9)); }
    if (s.t === 'phillips') { cyl(g, 3.5, 4, 2.4, 1.2, M(0x9aa1a9)); const a = new T.Mesh(new T.BoxGeometry(5, .6, .9), dark), b = a.clone(); a.position.y = b.position.y = 2.35; b.rotation.y = Math.PI / 2; g.add(a, b);
      cyl(g, r, r, s.len - 5, -(s.len - 5) / 2, thread(s.len - 5, 1.2, 'metal')); const tip = new T.Mesh(new T.ConeGeometry(r, 5, 20), M(0xaab1b9)); tip.rotation.x = Math.PI; tip.position.y = -(s.len - 2.5); g.add(tip); }
    if (s.t === 'tarugo') { const wt = stripes('wood'); wt.repeat.set(2, 1); const w = M(0xffffff, { map: wt, metalness: 0, roughness: .85 }); cyl(g, r, r, s.len - 2, -s.len / 2, w, 24); cyl(g, r - .6, r, 1, -.5, M(0xc99a5b, { metalness: 0, roughness: .9 })); cyl(g, r, r - .6, 1, -s.len + .5, M(0xc99a5b, { metalness: 0, roughness: .9 })); }
    if (s.t === 'confirmat') { const z = 0xcdb760; cyl(g, 3.6, 3.6, 2, 1, M(z)); cyl(g, 1.5, 1.5, .3, 2.05, dark, 6); cyl(g, 2.9, 2.9, 10, -5, M(z)); cyl(g, r, r, s.len - 12, -10 - (s.len - 12) / 2, thread(s.len - 12, 1.6, 'metal'));
      const tip = new T.Mesh(new T.ConeGeometry(r, 3, 20), M(0xaab1b9)); tip.rotation.x = Math.PI; tip.position.y = -(s.len - 1.5); g.add(tip); }
    const box = new T.Box3().setFromObject(g), c = box.getCenter(new T.Vector3()); g.children.forEach(o => { o.position.y -= c.y; });
    const root = new T.Group(); root.add(g); g.rotation.z = Math.PI / 2; root.userData = { span: box.max.y - box.min.y, xs: c.y, g }; return root; }

  const label = (txt, w) => { const c = document.createElement('canvas'); c.width = 160; c.height = 48; const g = c.getContext('2d'); g.fillStyle = 'rgba(7,38,64,.92)'; g.fillRect(0, 0, 160, 48);
    g.fillStyle = '#fff'; g.font = 'bold 26px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 80, 25);
    const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthTest: false })); s.scale.set(w, w * .3, 1); return s; };
  const line = (a, b) => { const l = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(...a), new T.Vector3(...b)]), new T.LineBasicMaterial({ color: 0xe0a100, depthTest: false })); l.renderOrder = 5; return l; };

  /* ---------- escena genérica con órbita ---------- */
  function mkView(host, rad0) { const ren = new T.WebGLRenderer({ antialias: true, alpha: true }); ren.setPixelRatio(Math.min(devicePixelRatio, 2)); host.appendChild(ren.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, .5, 600); sc.add(new T.HemisphereLight(0xffffff, 0x8899aa, .9)); const sun = new T.DirectionalLight(0xffffff, .9); sun.position.set(30, 50, 40); sc.add(sun);
    const v = { ren, sc, cam, az: .5, pol: 1.25, rad: rad0, tRad: rad0, base: rad0, auto: false, w: 0, h: 0, extra: null }, ptr = new Map(); let pinch = 0; const cv = ren.domElement;
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, e); v.auto = false; });
    ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, e => { ptr.delete(e.pointerId); pinch = 0; }));
    cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p) return;
      if (ptr.size === 1) { v.az -= (e.clientX - p.clientX) * .01; v.pol = cl(v.pol - (e.clientY - p.clientY) * .01, .2, 2.9); } ptr.set(e.pointerId, e);
      if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) v.zoom(v.tRad * pinch / d); pinch = d; } });
    cv.addEventListener('wheel', e => { e.preventDefault(); v.zoom(v.tRad * (1 + e.deltaY * .001)); }, { passive: false });
    v.zoom = r => { v.tRad = cl(r, v.base / 2.5, v.base * 1.1); if (v.onZoom) v.onZoom(v.base / v.tRad); };
    (function tick() { requestAnimationFrame(tick); if (!host.offsetParent) return; const w = host.clientWidth, h = host.clientHeight;
      if (w !== v.w || h !== v.h) { v.w = w; v.h = h; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
      if (v.auto) v.az += .012; v.rad += (v.tRad - v.rad) * .15; if (v.step) v.step();
      cam.position.set(v.rad * Math.sin(v.pol) * Math.sin(v.az), v.rad * Math.cos(v.pol), v.rad * Math.sin(v.pol) * Math.cos(v.az)); cam.lookAt(0, 0, 0); ren.render(sc, cam); })();
    return v; }

  /* ---------- visor principal ---------- */
  const V = mkView(stage, 85); let cur = null, showDim = true, dimGrp = null, rollRef = null;
  const rot = $('#vis-rot'), zoom = $('#vis-zoom');
  function show(i) { if (cur) V.sc.remove(cur); if (dimGrp) V.sc.remove(dimGrp); cur = build(i); V.sc.add(cur); const s = SPEC[i], u = cur.userData;
    V.base = V.tRad = V.rad = Math.max(70, u.span * 2.3); V.zoom(V.base / (zoom.value / 100)); rollRef = u.g;
    const xs = u.xs, xe = xs + s.len, y = -9; dimGrp = new T.Group();
    dimGrp.add(line([xs, y, 0], [xe, y, 0]), line([xs, y + 1.2, 0], [xs, y - 1.2, 0]), line([xe, y + 1.2, 0], [xe, y - 1.2, 0]));
    const lb = label(s.len + ' mm', 12); lb.position.set((xs + xe) / 2, y - 3.5, 0); const dl = label('Ø ' + s.d + ' mm', 10); dl.position.set(xe + 8, 0, 0); dimGrp.add(lb, dl);
    dimGrp.visible = showDim; V.sc.add(dimGrp); applyRoll(); }
  const applyRoll = () => { if (rollRef) rollRef.rotation.x = rot.value * Math.PI / 180; };
  rot.addEventListener('input', applyRoll); zoom.addEventListener('input', () => V.zoom(V.base / (zoom.value / 100))); V.onZoom = f => { zoom.value = cl(Math.round(f * 100), 100, 250); };
  const bar = document.createElement('div'); bar.className = 'hw-tools';
  bar.innerHTML = '<button type="button" class="soft-back-btn" data-t="dim">Medidas: sí</button><button type="button" class="soft-back-btn" data-t="auto">Giro automático</button><button type="button" class="soft-back-btn" data-t="reset">Restablecer vista</button>';
  stage.after(bar);
  bar.addEventListener('click', e => { const t = e.target.dataset.t; if (!t) return;
    if (t === 'dim') { showDim = !showDim; dimGrp.visible = showDim; e.target.textContent = 'Medidas: ' + (showDim ? 'sí' : 'no'); }
    if (t === 'auto') { V.auto = !V.auto; e.target.classList.toggle('active', V.auto); }
    if (t === 'reset') { V.az = .5; V.pol = 1.25; rot.value = 0; applyRoll(); V.zoom(V.base); } });
  $('#vis-botones').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show([...$('#vis-botones').children].indexOf(b)); });
  show(0);

  /* ---------- comparador 3D a escala ---------- */
  const card = $('#cmp-out').parentNode, box = document.createElement('div'); box.id = 'cmp-3d'; card.appendChild(box);
  const C = mkView(box, 70); let ga = null, gb = null; C.auto = true;
  function comp() { [ga, gb].forEach(g => g && C.sc.remove(g)); const ia = +$('#cmp-a').value, ib = +$('#cmp-b').value; ga = build(ia); gb = build(ib);
    const place = (g, y, t) => { g.position.set(-25 + g.userData.span / 2, y, 0); const l = label(t, 7); l.position.set(-31 - g.position.x, 0, 0); g.add(l); C.sc.add(g); }; place(ga, 7, 'A'); place(gb, -7, 'B'); }
  C.step = () => { }; $('#cmp-a').addEventListener('change', comp); $('#cmp-b').addEventListener('change', comp); comp();
});
