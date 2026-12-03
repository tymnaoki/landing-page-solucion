/* =========================================================
   EZASSEMBLY - VISOR 3D DE MUEBLES POR PASOS (THREE.JS)
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  if (!window.THREE) return;

  function woodTex(base, vein) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = base;
    g.fillRect(0, 0, 128, 128);
    g.fillStyle = vein;
    for (let y = 0; y < 128; y += 6) {
      g.globalAlpha = 0.14 + (y % 12) * 0.01;
      g.fillRect(0, y, 128, 2);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }

  const MAT = {
    oak: new THREE.MeshStandardMaterial({ map: woodTex('#d7b180', '#9c6e3b'), roughness: 0.65 }),
    walnut: new THREE.MeshStandardMaterial({ map: woodTex('#7c4a27', '#3f210e'), roughness: 0.6 }),
    white: new THREE.MeshStandardMaterial({ color: 0xf4f5f7, roughness: 0.55 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 }),
    dowel: new THREE.MeshStandardMaterial({ color: 0xb8864b, roughness: 0.75 }),
    back: new THREE.MeshStandardMaterial({ color: 0xcaa472, roughness: 0.85 })
  };

  function box(w, h, d, mat, x, y, z, step, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.userData.step = step;
    m.castShadow = m.receiveShadow = true;
    return m;
  }
  function cyl(r, h, mat, x, y, z, step, rx = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 16), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, 0, rz);
    m.userData.step = step;
    m.castShadow = true;
    return m;
  }

  function buildFurniture(id) {
    const g = new THREE.Group();
    if (id === 'm1') { // Escritorio Nordico (6 pasos)
      g.add(box(1.5, 0.05, 0.75, MAT.oak, 0, 0.74, 0, 1));
      [[-0.65, -0.3], [0.65, -0.3], [-0.65, 0.3], [0.65, 0.3]].forEach(([x, z]) => {
        g.add(cyl(0.015, 0.06, MAT.dowel, x, 0.7, z, 2));
        g.add(box(0.11, 0.015, 0.11, MAT.steel, x, 0.708, z, 3));
        g.add(cyl(0.026, 0.74, MAT.oak, x * 1.06, 0.355, z * 1.06, 4, z > 0 ? -0.08 : 0.08, x > 0 ? 0.08 : -0.08));
      });
      g.add(box(1.3, 0.1, 0.025, MAT.oak, 0, 0.62, -0.28, 5));
      g.add(box(0.7, 0.03, 0.03, MAT.steel, 0, 0.45, -0.28, 6));
    } else if (id === 'm2') { // Estante Vertical (6 pasos)
      [-0.38, 0.38].forEach(x => g.add(box(0.03, 1.85, 0.34, MAT.oak, x, 0.925, 0, 1)));
      [-0.36, 0.36].forEach(x => [0.05, 0.92, 1.82].forEach(y => g.add(cyl(0.012, 0.04, MAT.steel, x, y, 0, 2, 0, Math.PI / 2))));
      [0.04, 0.92, 1.83].forEach(y => g.add(box(0.74, 0.03, 0.33, MAT.oak, 0, y, 0, 3)));
      g.add(box(0.76, 1.82, 0.012, MAT.back, 0, 0.92, -0.165, 4));
      [0.48, 1.38].forEach(y => g.add(box(0.73, 0.026, 0.31, MAT.oak, 0, y, 0.005, 5)));
      [-0.32, 0.32].forEach(x => g.add(box(0.05, 0.07, 0.05, MAT.steel, x, 1.81, -0.14, 6)));
    } else if (id === 'm3') { // Mesa de Centro (5 pasos)
      g.add(box(1.05, 0.045, 0.62, MAT.walnut, 0, 0.46, 0, 1));
      [[-0.45, -0.24], [0.45, -0.24], [-0.45, 0.24], [0.45, 0.24]].forEach(([x, z]) => {
        g.add(box(0.055, 0.44, 0.055, MAT.walnut, x, 0.22, z, 2));
        g.add(cyl(0.026, 0.012, MAT.steel, x, 0.006, z, 5));
      });
      g.add(box(0.92, 0.03, 0.5, MAT.walnut, 0, 0.16, 0, 3));
      [[-0.45, -0.24], [0.45, -0.24], [-0.45, 0.24], [0.45, 0.24]].forEach(([x, z]) => g.add(cyl(0.014, 0.05, MAT.steel, x, 0.44, z, 4)));
    } else { // Comoda 6 Cajones (6 pasos)
      [-0.58, 0, 0.58].forEach(x => g.add(box(0.028, 0.88, 0.48, MAT.white, x, 0.44, 0, 1)));
      g.add(box(1.19, 0.03, 0.5, MAT.white, 0, 0.895, 0, 2));
      g.add(box(1.16, 0.03, 0.48, MAT.white, 0, 0.02, 0, 2));
      g.add(box(1.16, 0.86, 0.012, MAT.back, 0, 0.45, -0.235, 3));
      for (let col = 0; col < 2; col++) {
        for (let row = 0; row < 3; row++) {
          const cx = col === 0 ? -0.29 : 0.29, cy = 0.18 + row * 0.27;
          g.add(box(0.54, 0.24, 0.024, MAT.white, cx, cy, 0.24, 4));
          g.add(box(0.5, 0.19, 0.4, MAT.back, cx, cy - 0.01, 0.03, 4));
          g.add(box(0.14, 0.016, 0.025, MAT.steel, cx, cy + 0.02, 0.265, 5));
        }
      }
      g.add(box(1.12, 0.05, 0.02, MAT.steel, 0, 0.015, 0.22, 6));
    }
    return g;
  }

  function makeScene(boxEl, camPos) {
    const w = boxEl.clientWidth || 360, h = boxEl.clientHeight || 300;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf1f5f9);
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(...camPos);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    boxEl.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const dl = new THREE.DirectionalLight(0xffffff, 0.85);
    dl.position.set(3, 5, 4);
    scene.add(dl);
    const grid = new THREE.GridHelper(3.2, 12, 0x94a3b8, 0xe2e8f0);
    scene.add(grid);
    return { scene, camera, renderer };
  }

  /* Visor principal en Guia 3D */
  const host = document.getElementById('model-3d-box');
  if (!host) return;
  host.innerHTML = '<span class="v3d-hud" id="v3d-hud">Arrastra para rotar · Rueda para zoom</span>';
  const { scene, camera, renderer } = makeScene(host, [1.85, 1.35, 2.1]);

  let model = null, stepMax = 1, rotY = 0.55, rotX = 0.28, dist = 2.6, autoSpin = false, wire = false, drag = false, px = 0, py = 0;

  function loadModel(id) {
    if (model) scene.remove(model);
    model = buildFurniture(id);
    scene.add(model);
    applyStep(window.EZ_APP?.state.currentStepIndex ?? 0);
  }

  function applyStep(idx) {
    stepMax = idx + 1;
    if (!model) return;
    model.traverse(o => {
      if (o.isMesh && o.userData.step) {
        const s = o.userData.step;
        o.visible = s <= stepMax;
        if (o.material && !o.userData.baseMat) o.userData.baseMat = o.material;
        o.material = (s === stepMax)
          ? new THREE.MeshStandardMaterial({ color: 0x0077ff, emissive: 0x003388, roughness: 0.4, wireframe: wire })
          : o.userData.baseMat;
        if (o.material !== o.userData.baseMat) {} else { o.material.wireframe = wire; }
      }
    });
  }

  host.addEventListener('pointerdown', e => { drag = true; px = e.clientX; py = e.clientY; });
  window.addEventListener('pointerup', () => { drag = false; });
  host.addEventListener('pointermove', e => {
    if (!drag) return;
    rotY += (e.clientX - px) * 0.012;
    rotX = Math.max(-0.2, Math.min(1.2, rotX + (e.clientY - py) * 0.01));
    px = e.clientX; py = e.clientY;
  });
  host.addEventListener('wheel', e => {
    e.preventDefault();
    dist = Math.max(1.3, Math.min(4.5, dist + (e.deltaY > 0 ? 0.22 : -0.22)));
  }, { passive: false });

  document.getElementById('btn-fit-view')?.addEventListener('click', () => { rotY = 0.55; rotX = 0.28; dist = 2.6; autoSpin = false; wire = false; applyStep(stepMax - 1); });
  document.getElementById('btn-prev-angle')?.addEventListener('click', () => { rotY -= 0.45; });
  document.getElementById('btn-next-angle')?.addEventListener('click', () => { rotY += 0.45; });
  document.getElementById('btn-rotate-3d')?.addEventListener('click', () => { autoSpin = !autoSpin; });
  document.getElementById('btn-toggle-wire')?.addEventListener('click', () => { wire = !wire; applyStep(stepMax - 1); });

  function tick() {
    requestAnimationFrame(tick);
    if (host.offsetParent === null) return;
    const w = host.clientWidth, h = host.clientHeight;
    if (w && h && (renderer.domElement.width !== Math.round(w * renderer.getPixelRatio()))) {
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    if (autoSpin) rotY += 0.012;
    const targetY = 0.55;
    camera.position.set(
      Math.sin(rotY) * Math.cos(rotX) * dist,
      targetY + Math.sin(rotX) * dist,
      Math.cos(rotY) * Math.cos(rotX) * dist
    );
    camera.lookAt(0, targetY, 0);
    renderer.render(scene, camera);
  }
  tick();

  /* Mini visor 3D dentro de Realidad Aumentada */
  const arStage = document.getElementById('ar-camera-stage');
  let arMini = null;
  if (arStage) {
    const miniBox = document.createElement('div');
    miniBox.className = 'ar-3d-mini';
    arStage.appendChild(miniBox);
    arMini = makeScene(miniBox, [1.5, 1.1, 1.7]);
    arMini.camera.lookAt(0, 0.5, 0);
  }
  function loadArMini(id) {
    if (!arMini) return;
    if (arMini.model) arMini.scene.remove(arMini.model);
    arMini.model = buildFurniture(id);
    arMini.model.scale.setScalar(0.85);
    arMini.scene.add(arMini.model);
  }
  (function tickAr() {
    requestAnimationFrame(tickAr);
    if (!arMini || !arStage || arStage.offsetParent === null) return;
    if (arMini.model) arMini.model.rotation.y += 0.01;
    arMini.renderer.render(arMini.scene, arMini.camera);
  })();

  document.addEventListener('ez:mueble', e => { loadModel(e.detail.muebleId); loadArMini(e.detail.muebleId); });
  document.addEventListener('ez:step', e => applyStep(e.detail.stepIndex));

  window.EZ_MOD = { buildFurniture, MAT, woodTex };
  const initId = window.EZ_APP?.state.currentMuebleId || 'm1';
  loadModel(initId);
  loadArMini(initId);
});
