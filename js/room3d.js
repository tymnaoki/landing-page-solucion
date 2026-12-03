/* =========================================================
   EZASSEMBLY - REALIDAD AUMENTADA: 4 AMBIENTES 3D + PALETA ARRASTRABLE
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  if (!window.THREE || !window.EZ_MOD) return;
  const host = document.getElementById('room-box');
  if (!host) return;

  const { buildFurniture, MAT, woodTex } = window.EZ_MOD;
  const card = host.parentElement;

  /* ---------------------------------------------------------
     1. BARRA DE AMBIENTES + BOTON GIRAR FONDO + PALETA INFERIOR
  --------------------------------------------------------- */
  const ENVS = [
    { id: 'estudio', name: 'Sala de estudio' },
    { id: 'sala', name: 'Sala' },
    { id: 'habitacion', name: 'Habitación' },
    { id: 'cocina', name: 'Cocina' }
  ];

  const PALETTE = [
    { type: 'active', label: 'Mueble actual', swatch: '#0077FF' },
    { type: 'm1', label: 'Escritorio', swatch: '#d7b180' },
    { type: 'm2', label: 'Estante', swatch: '#c49a6c' },
    { type: 'm3', label: 'Mesa centro', swatch: '#7c4a27' },
    { type: 'm4', label: 'Cómoda', swatch: '#e2e8f0' },
    { type: 'chair', label: 'Silla', swatch: '#475569' },
    { type: 'lamp', label: 'Lámpara', swatch: '#f59e0b' },
    { type: 'plant', label: 'Planta', swatch: '#15803d' },
    { type: 'rug', label: 'Alfombra', swatch: '#64748b' },
    { type: 'tv', label: 'Televisor', swatch: '#0f172a' }
  ];

  const toolbar = document.createElement('div');
  toolbar.className = 'ar-toolbar';
  toolbar.innerHTML = `
    <div class="ar-env-tabs">${ENVS.map((e, i) => `<button type="button" class="ar-env-btn ${i === 0 ? 'active' : ''}" data-env="${e.id}">${e.name}</button>`).join('')}</div>
    <button type="button" class="ar-bg-toggle" id="btn-ar-orbit">Girar fondo: OFF</button>
  `;
  card.insertBefore(toolbar, host);

  host.innerHTML = `
    <div class="ar-hud-bar">
      <span class="room-pill" id="room-label">Arrastra un objeto abajo o haz clic para colocar</span>
      <div class="ar-sel-actions hidden" id="ar-sel-bar">
        <button type="button" class="ar-mini-btn" id="ar-rot-l">↺</button>
        <button type="button" class="ar-mini-btn" id="ar-rot-r">↻</button>
        <button type="button" class="ar-mini-btn" id="ar-scale-up">+</button>
        <button type="button" class="ar-mini-btn" id="ar-scale-dn">-</button>
        <button type="button" class="ar-mini-btn danger" id="ar-del">Quitar</button>
      </div>
    </div>
  `;

  const dock = document.createElement('div');
  dock.className = 'ar-dock';
  dock.innerHTML = `
    <div class="ar-dock-label">Arrastra hacia el ambiente 3D (o haz clic) para colocar y mover libremente:</div>
    <div class="ar-dock-items">${PALETTE.map(p => `
      <div class="ar-chip" draggable="true" data-spawn="${p.type}">
        <span class="ar-chip-swatch" style="background:${p.swatch}"></span>
        <span>${p.label}</span>
      </div>`).join('')}
    </div>
  `;
  card.appendChild(dock);

  /* ---------------------------------------------------------
     2. ESCENA THREE.JS + PAREDES SEGUN ANGULO
  --------------------------------------------------------- */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdbeafe);
  const camera = new THREE.PerspectiveCamera(44, (host.clientWidth || 560) / 380, 0.1, 40);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(host.clientWidth || 560, 380);
  host.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 0.72));
  const dir = new THREE.DirectionalLight(0xffffff, 0.82);
  dir.position.set(3.5, 6, 4.5);
  scene.add(dir);

  const envGroup = new THREE.Group();
  scene.add(envGroup);
  const wallRefs = { back: null, front: null, left: null, right: null };

  const mkBox = (w, h, d, mat, x, y, z, ry = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    return m;
  };
  const mkCyl = (r, h, mat, x, y, z) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), mat);
    m.position.set(x, y, z);
    return m;
  };

  function buildEnvironment(envId) {
    while (envGroup.children.length) envGroup.remove(envGroup.children[0]);
    const W = 5.4, D = 5.4, H = 2.65;

    const presets = {
      estudio: { floor: woodTex('#cfa678', '#9e7244'), wall: 0xf1f5f9, trim: 0x334155, sky: 0xdbeafe },
      sala: { floor: woodTex('#b8895a', '#7c532c'), wall: 0xfaf6f0, trim: 0x78350f, sky: 0xfef3c7 },
      habitacion: { floor: woodTex('#d6b999', '#a6825c'), wall: 0xeef2ff, trim: 0x475569, sky: 0xe0e7ff },
      cocina: { floor: woodTex('#e2e8f0', '#94a3b8'), wall: 0xffffff, trim: 0x0f172a, sky: 0xe0f2fe }
    };
    const p = presets[envId] || presets.estudio;
    scene.background = new THREE.Color(p.sky);

    const floorMat = new THREE.MeshStandardMaterial({ map: p.floor, roughness: 0.78 });
    const wallMat = new THREE.MeshStandardMaterial({ color: p.wall, roughness: 0.92, side: THREE.DoubleSide });
    const trimMat = new THREE.MeshStandardMaterial({ color: p.trim, roughness: 0.6 });

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), floorMat);
    floor.rotation.x = -Math.PI / 2;
    envGroup.add(floor);

    wallRefs.back = mkBox(W, H, 0.08, wallMat, 0, H / 2, -D / 2);
    wallRefs.front = mkBox(W, H, 0.08, wallMat, 0, H / 2, D / 2);
    wallRefs.left = mkBox(0.08, H, D, wallMat, -W / 2, H / 2, 0);
    wallRefs.right = mkBox(0.08, H, D, wallMat, W / 2, H / 2, 0);
    envGroup.add(wallRefs.back, wallRefs.front, wallRefs.left, wallRefs.right);

    // Zocalos y ventana decorativa en pared trasera
    envGroup.add(mkBox(W, 0.09, 0.1, trimMat, 0, 0.045, -D / 2 + 0.02));
    envGroup.add(mkBox(0.1, 0.09, D, trimMat, -W / 2 + 0.02, 0.045, 0));
    const winGlass = new THREE.MeshStandardMaterial({ color: 0xbae6fd, emissive: 0x38bdf8, emissiveIntensity: 0.28 });
    envGroup.add(mkBox(1.5, 1.15, 0.1, trimMat, 0, 1.55, -D / 2 + 0.01));
    envGroup.add(mkBox(1.36, 1.02, 0.12, winGlass, 0, 1.55, -D / 2 + 0.01));
    envGroup.add(mkBox(0.05, 1.05, 0.13, trimMat, 0, 1.55, -D / 2 + 0.01));
    envGroup.add(mkBox(1.4, 0.05, 0.13, trimMat, 0, 1.55, -D / 2 + 0.01));

    // Decoracion fija propia de cada ambiente
    if (envId === 'cocina') {
      const counterMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
      const topMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 });
      envGroup.add(mkBox(2.2, 0.86, 0.62, counterMat, -1.45, 0.43, -2.32));
      envGroup.add(mkBox(2.24, 0.05, 0.66, topMat, -1.45, 0.88, -2.32));
      envGroup.add(mkBox(2.2, 0.62, 0.36, counterMat, -1.45, 2.02, -2.45));
      envGroup.add(mkBox(0.72, 1.85, 0.66, new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.5, roughness: 0.3 }), 2.1, 0.925, -2.28));
    } else if (envId === 'habitacion') {
      const bedWood = new THREE.MeshStandardMaterial({ color: 0x7c4a27, roughness: 0.65 });
      const sheet = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
      const blanket = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.85 });
      envGroup.add(mkBox(1.65, 1.05, 0.08, bedWood, -1.55, 0.525, -2.58));
      envGroup.add(mkBox(1.6, 0.38, 2.05, sheet, -1.55, 0.24, -1.55));
      envGroup.add(mkBox(1.62, 0.26, 1.3, blanket, -1.55, 0.32, -1.16));
      envGroup.add(mkBox(0.62, 0.12, 0.38, sheet, -1.92, 0.48, -2.25));
      envGroup.add(mkBox(0.62, 0.12, 0.38, sheet, -1.18, 0.48, -2.25));
    } else if (envId === 'sala') {
      const sofa = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 });
      const cush = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.8 });
      envGroup.add(mkBox(2.1, 0.42, 0.82, sofa, -1.35, 0.21, -2.18));
      envGroup.add(mkBox(2.1, 0.52, 0.2, sofa, -1.35, 0.62, -2.49));
      envGroup.add(mkBox(0.18, 0.35, 0.82, sofa, -2.31, 0.45, -2.18));
      envGroup.add(mkBox(0.18, 0.35, 0.82, sofa, -0.39, 0.45, -2.18));
      envGroup.add(mkBox(0.42, 0.34, 0.14, cush, -1.85, 0.56, -2.28, 0.15));
    } else {
      const board = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
      envGroup.add(mkBox(1.3, 0.85, 0.04, trimMat, 1.65, 1.55, -2.65));
      envGroup.add(mkBox(1.22, 0.77, 0.05, board, 1.65, 1.55, -2.65));
    }
  }

  /* ---------------------------------------------------------
     3. FABRICA DE MUEBLES Y OBJETOS ARRASTRABLES
  --------------------------------------------------------- */
  function createPlaceable(type) {
    if (type === 'active') type = window.EZ_APP?.state.currentMuebleId || 'm1';
    if (['m1', 'm2', 'm3', 'm4'].includes(type)) {
      const f = buildFurniture(type);
      f.traverse(c => { if (c.isMesh) { c.visible = true; if (c.userData.baseMat) c.material = c.userData.baseMat; } });
      return f;
    }
    const g = new THREE.Group();
    if (type === 'chair') {
      const seat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 });
      g.add(mkBox(0.46, 0.05, 0.46, seat, 0, 0.46, 0));
      g.add(mkBox(0.46, 0.46, 0.05, seat, 0, 0.71, -0.205));
      [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]].forEach(([x, z]) => g.add(mkCyl(0.02, 0.45, MAT.steel, x, 0.225, z)));
    } else if (type === 'lamp') {
      g.add(mkCyl(0.16, 0.03, MAT.steel, 0, 0.015, 0));
      g.add(mkCyl(0.018, 1.48, MAT.steel, 0, 0.75, 0));
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.3, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xf59e0b, emissiveIntensity: 0.45, side: THREE.DoubleSide }));
      shade.position.y = 1.48;
      g.add(shade);
    } else if (type === 'plant') {
      g.add(mkCyl(0.15, 0.28, new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.8 }), 0, 0.14, 0));
      const leaf = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.75 });
      [[0, 0.44, 0, 0.2], [-0.1, 0.36, 0.08, 0.14], [0.11, 0.38, -0.06, 0.15]].forEach(([x, y, z, r]) => {
        const s = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), leaf);
        s.position.set(x, y, z);
        g.add(s);
      });
    } else if (type === 'rug') {
      g.add(mkBox(1.85, 0.014, 1.25, new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.95 }), 0, 0.007, 0));
      g.add(mkBox(1.65, 0.016, 1.05, new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.95 }), 0, 0.008, 0));
    } else if (type === 'tv') {
      g.add(mkBox(1.15, 0.42, 0.38, MAT.oak, 0, 0.21, 0));
      g.add(mkBox(0.32, 0.03, 0.2, MAT.steel, 0, 0.435, 0));
      g.add(mkBox(0.06, 0.12, 0.05, MAT.steel, 0, 0.5, 0));
      g.add(mkBox(1.06, 0.62, 0.04, new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25 }), 0, 0.86, 0));
    }
    return g;
  }

  /* ---------------------------------------------------------
     4. INTERACCION: ARRASTRAR OBJETOS, CAMARA ORBITAL Y SELECCION
  --------------------------------------------------------- */
  const items = [];
  let selected = null, draggingObj = false, orbiting = false, orbitMode = false;
  let camAz = 0.62, camPol = 0.48, camDist = 5.4, px = 0, py = 0;

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hitPt = new THREE.Vector3(), dragOffset = new THREE.Vector3();

  const selRing = new THREE.Mesh(
    new THREE.RingGeometry(0.48, 0.55, 36),
    new THREE.MeshBasicMaterial({ color: 0x0077ff, side: THREE.DoubleSide })
  );
  selRing.rotation.x = -Math.PI / 2;
  selRing.position.y = 0.012;
  selRing.visible = false;
  scene.add(selRing);

  const labelEl = document.getElementById('room-label');
  const selBar = document.getElementById('ar-sel-bar');

  function setSelected(obj) {
    selected = obj;
    selBar.classList.toggle('hidden', !obj);
    selRing.visible = !!obj;
    if (obj) {
      selRing.position.set(obj.position.x, 0.012, obj.position.z);
      selRing.scale.setScalar(obj.scale.x);
      labelEl.textContent = `Seleccionado: ${obj.userData.label} (arrastra para mover)`;
    } else {
      labelEl.textContent = orbitMode ? 'Modo girar fondo: arrastra la escena' : 'Arrastra o haz clic en un objeto para colocarlo';
    }
  }

  function clientToFloor(clientX, clientY) {
    const r = renderer.domElement.getBoundingClientRect();
    ptr.x = ((clientX - r.left) / r.width) * 2 - 1;
    ptr.y = -((clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ptr, camera);
    return ray.ray.intersectPlane(floorPlane, hitPt) ? hitPt.clone() : null;
  }

  function spawnAt(type, pos) {
    const meta = PALETTE.find(p => p.type === type) || PALETTE[0];
    const obj = createPlaceable(type);
    obj.userData.type = type;
    obj.userData.label = type === 'active'
      ? (window.EZ_APP?.MUEBLES_DB[window.EZ_APP.state.currentMuebleId]?.nombre || 'Mueble')
      : meta.label;
    const p = pos || new THREE.Vector3((items.length % 3 - 1) * 0.7, 0, (Math.floor(items.length / 3) - 0.5) * 0.6);
    obj.position.set(Math.max(-2.1, Math.min(2.1, p.x)), 0, Math.max(-2.1, Math.min(2.1, p.z)));
    scene.add(obj);
    items.push(obj);
    setSelected(obj);
  }

  // Click o Drag & Drop desde paleta inferior
  dock.querySelectorAll('.ar-chip').forEach(chip => {
    chip.addEventListener('click', () => spawnAt(chip.dataset.spawn));
    chip.addEventListener('dragstart', e => e.dataTransfer?.setData('text/plain', chip.dataset.spawn));
  });
  host.addEventListener('dragover', e => { e.preventDefault(); host.classList.add('ar-drop-over'); });
  host.addEventListener('dragleave', () => host.classList.remove('ar-drop-over'));
  host.addEventListener('drop', e => {
    e.preventDefault();
    host.classList.remove('ar-drop-over');
    const type = e.dataTransfer?.getData('text/plain');
    if (type) spawnAt(type, clientToFloor(e.clientX, e.clientY));
  });

  // Cambio de ambiente y boton girar fondo
  toolbar.querySelectorAll('.ar-env-btn').forEach(btn => btn.addEventListener('click', () => {
    toolbar.querySelectorAll('.ar-env-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buildEnvironment(btn.dataset.env);
  }));
  const orbitBtn = document.getElementById('btn-ar-orbit');
  orbitBtn.addEventListener('click', () => {
    orbitMode = !orbitMode;
    orbitBtn.classList.toggle('active', orbitMode);
    orbitBtn.textContent = `Girar fondo: ${orbitMode ? 'ON' : 'OFF'}`;
    setSelected(selected);
  });

  // Controles del objeto seleccionado
  document.getElementById('ar-rot-l').addEventListener('click', () => { if (selected) selected.rotation.y -= Math.PI / 6; });
  document.getElementById('ar-rot-r').addEventListener('click', () => { if (selected) selected.rotation.y += Math.PI / 6; });
  document.getElementById('ar-scale-up').addEventListener('click', () => {
    if (!selected) return;
    selected.scale.setScalar(Math.min(1.8, selected.scale.x + 0.12));
    selRing.scale.setScalar(selected.scale.x);
  });
  document.getElementById('ar-scale-dn').addEventListener('click', () => {
    if (!selected) return;
    selected.scale.setScalar(Math.max(0.55, selected.scale.x - 0.12));
    selRing.scale.setScalar(selected.scale.x);
  });
  document.getElementById('ar-del').addEventListener('click', () => {
    if (!selected) return;
    scene.remove(selected);
    const idx = items.indexOf(selected);
    if (idx > -1) items.splice(idx, 1);
    setSelected(null);
  });

  // Puntero sobre el canvas: mover objeto o girar fondo
  renderer.domElement.addEventListener('pointerdown', e => {
    px = e.clientX; py = e.clientY;
    if (orbitMode || e.button === 2 || e.shiftKey) { orbiting = true; return; }
    const pt = clientToFloor(e.clientX, e.clientY);
    const hits = ray.intersectObjects(items, true);
    if (hits.length && pt) {
      let root = hits[0].object;
      while (root.parent && !items.includes(root)) root = root.parent;
      setSelected(root);
      draggingObj = true;
      dragOffset.copy(root.position).sub(pt);
    } else {
      setSelected(null);
      orbiting = true;
    }
  });
  window.addEventListener('pointerup', () => { draggingObj = false; orbiting = false; });
  renderer.domElement.addEventListener('pointermove', e => {
    if (draggingObj && selected) {
      const pt = clientToFloor(e.clientX, e.clientY);
      if (pt) {
        selected.position.x = Math.max(-2.1, Math.min(2.1, pt.x + dragOffset.x));
        selected.position.z = Math.max(-2.1, Math.min(2.1, pt.z + dragOffset.z));
        selRing.position.set(selected.position.x, 0.012, selected.position.z);
      }
    } else if (orbiting) {
      camAz -= (e.clientX - px) * 0.01;
      camPol = Math.max(0.18, Math.min(1.25, camPol + (e.clientY - py) * 0.008));
      px = e.clientX; py = e.clientY;
    }
  });
  renderer.domElement.addEventListener('wheel', e => {
    e.preventDefault();
    camDist = Math.max(2.6, Math.min(8.2, camDist + (e.deltaY > 0 ? 0.3 : -0.3)));
  }, { passive: false });
  renderer.domElement.addEventListener('contextmenu', e => e.preventDefault());

  // Inicializar con ambiente Estudio y el mueble activo colocado
  buildEnvironment('estudio');
  spawnAt('active', new THREE.Vector3(0, 0, -0.3));

  document.addEventListener('ez:mueble', e => {
    const activeItem = items.find(it => it.userData.type === 'active');
    if (!activeItem) return;
    const pos = activeItem.position.clone(), rot = activeItem.rotation.y, sc = activeItem.scale.x;
    const wasSel = selected === activeItem;
    scene.remove(activeItem);
    const fresh = createPlaceable('active');
    fresh.userData.type = 'active';
    fresh.userData.label = window.EZ_APP?.MUEBLES_DB[e.detail.muebleId]?.nombre || 'Mueble';
    fresh.position.copy(pos); fresh.rotation.y = rot; fresh.scale.setScalar(sc);
    scene.add(fresh);
    items[items.indexOf(activeItem)] = fresh;
    if (wasSel) setSelected(fresh);
  });

  function updateCameraAndWalls() {
    const cx = Math.sin(camAz) * Math.cos(camPol) * camDist;
    const cy = 0.75 + Math.sin(camPol) * camDist;
    const cz = Math.cos(camAz) * Math.cos(camPol) * camDist;
    camera.position.set(cx, cy, cz);
    camera.lookAt(0, 0.65, 0);
    // Ocultar automaticamente las paredes que quedan delante de la camara
    if (wallRefs.front) wallRefs.front.visible = cz < 2.2;
    if (wallRefs.back) wallRefs.back.visible = cz > -2.2;
    if (wallRefs.right) wallRefs.right.visible = cx < 2.2;
    if (wallRefs.left) wallRefs.left.visible = cx > -2.2;
  }

  (function animate() {
    requestAnimationFrame(animate);
    if (host.offsetParent === null) return;
    const w = host.clientWidth, h = host.clientHeight;
    if (w && h && renderer.domElement.width !== Math.round(w * renderer.getPixelRatio())) {
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    updateCameraAndWalls();
    renderer.render(scene, camera);
  })();
});
