/* =========================================================
   EZASSEMBLY - HERRAJES EN 3D, COMPARADOR CON COTAS Y PIEZAS 3D
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  if (!window.THREE) return;

  const steel = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.78, roughness: 0.25 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.32 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.65, roughness: 0.35 });
  const wood = new THREE.MeshStandardMaterial({ color: 0xc4925a, roughness: 0.75 });
  const oakBoard = new THREE.MeshStandardMaterial({ color: 0xd7b180, roughness: 0.65 });
  const whiteBoard = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.55 });
  const plastic = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.5 });

  function parseDims(txt) {
    const nums = (txt || '').match(/[\d.]+/g)?.map(Number) || [];
    const d = nums[0] || 6, l = nums[1] || 35;
    return { d, l, label: `${d} mm x ${l} mm` };
  }

  function buildHardwareMesh(name, dimsTxt) {
    const { d, l } = parseDims(dimsTxt);
    const n = (name || '').toLowerCase();
    const g = new THREE.Group();
    const r = Math.max(0.06, Math.min(0.22, d * 0.015));
    const len = Math.max(0.45, Math.min(1.5, l * 0.022));

    if (n.includes('tarugo') || n.includes('espiga')) {
      const m = n.includes('plastica') ? plastic : wood;
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 1.15, r * 1.15, len, 18), m));
      for (let y = -len * 0.38; y <= len * 0.38; y += len * 0.19) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 1.18, 0.01, 6, 18), darkMetal);
        ring.rotation.x = Math.PI / 2; ring.position.y = y; g.add(ring);
      }
    } else if (n.includes('perno') || n.includes('allen') || n.includes('hexagonal') || n.includes('conico')) {
      const head = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.85, r * 1.85, r * 1.1, 6), darkMetal);
      head.position.y = len / 2 + r * 0.5; g.add(head);
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 16), steel));
      for (let y = -len * 0.4; y <= len * 0.25; y += 0.065) {
        const t = new THREE.Mesh(new THREE.TorusGeometry(r * 1.04, 0.012, 6, 16), darkMetal);
        t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t);
      }
    } else if (n.includes('minifix') || n.includes('caja') || n.includes('rafix')) {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.16, 24), steel);
      drum.rotation.x = Math.PI / 2; g.add(drum);
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.18), darkMetal);
      g.add(slot);
    } else if (n.includes('escuadra') || n.includes('angulo')) {
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.05, 0.28), steel); a.position.set(0.25, -0.25, 0);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.55, 0.28), steel); b.position.set(0, 0, 0);
      g.add(a, b);
    } else if (n.includes('corredera')) {
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.35, 0.05), steel));
      const inner = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.05, 0.06), darkMetal);
      inner.position.set(0, 0.22, 0.02); g.add(inner);
    } else if (n.includes('tirador') || n.includes('pomo')) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 14), darkMetal);
      bar.position.x = 0.12; g.add(bar);
      [-0.36, 0.36].forEach(y => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 12), steel);
        post.rotation.z = Math.PI / 2; post.position.set(0.04, y, 0); g.add(post);
      });
    } else if (n.includes('almohadilla') || n.includes('regaton') || n.includes('ventosa') || n.includes('pin')) {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.12, 22), brass);
      g.add(pad);
    } else {
      const head = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.9, r * 1.1, r * 0.9, 16), steel);
      head.position.y = len / 2 + r * 0.35; g.add(head);
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, 0.015, len, 14), steel));
      for (let y = -len * 0.35; y <= len * 0.35; y += 0.075) {
        const t = new THREE.Mesh(new THREE.TorusGeometry(r * 0.95, 0.013, 6, 14), darkMetal);
        t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t);
      }
    }
    return g;
  }

  /* Malla 3D de una pieza del mueble (para tarjetas y vista detalle) */
  function buildPartMesh(cod, nombre) {
    const g = new THREE.Group();
    const n = (nombre || '').toLowerCase();
    const box = (w, h, d, mat, x = 0, y = 0, z = 0, rz = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.rotation.z = rz; return m;
    };
    if (cod.startsWith('H-')) return buildHardwareMesh(nombre, nombre);
    if (n.includes('pata') || n.includes('columna')) {
      g.add(box(0.14, 1.35, 0.14, wood, 0, 0, 0, 0.12));
    } else if (n.includes('lateral') && n.includes('alto')) {
      g.add(box(0.08, 1.5, 0.48, oakBoard));
    } else if (n.includes('posterior') || n.includes('mdf')) {
      g.add(box(1.15, 1.35, 0.03, wood));
    } else if (n.includes('frente') || n.includes('cajon')) {
      g.add(box(1.05, 0.42, 0.08, whiteBoard, 0, 0.05, 0.25));
      g.add(box(0.98, 0.32, 0.55, wood, 0, 0, -0.04));
      g.add(box(0.26, 0.04, 0.05, darkMetal, 0, 0.08, 0.31));
    } else if (n.includes('travesano')) {
      g.add(box(1.35, 0.22, 0.06, oakBoard));
    } else if (n.includes('costado') || n.includes('divisor')) {
      g.add(box(0.07, 1.25, 0.72, whiteBoard));
    } else {
      g.add(box(1.35, 0.08, 0.78, oakBoard));
    }
    return g;
  }

  function makeSpinViewer(container, meshBuilder, camZ = 2.1, allowDrag = false) {
    const w = container.clientWidth || 240, h = container.clientHeight || 150;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf1f5f9);
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 20);
    camera.position.set(0.8, 0.5, camZ);
    camera.lookAt(0, 0, 0);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const dl = new THREE.DirectionalLight(0xffffff, 0.95);
    dl.position.set(2, 3, 3); scene.add(dl);
    const mesh = meshBuilder();
    mesh.rotation.z = 0.25;
    scene.add(mesh);

    let drag = false, px = 0, py = 0, ry = 0, rx = 0.2;
    if (allowDrag) {
      container.addEventListener('pointerdown', e => { drag = true; px = e.clientX; py = e.clientY; });
      window.addEventListener('pointerup', () => { drag = false; });
      container.addEventListener('pointermove', e => {
        if (!drag) return;
        ry += (e.clientX - px) * 0.015;
        rx = Math.max(-0.8, Math.min(0.8, rx + (e.clientY - py) * 0.012));
        px = e.clientX; py = e.clientY;
      });
    }
    (function loop() {
      requestAnimationFrame(loop);
      if (container.offsetParent === null) return;
      if (!drag) ry += 0.014;
      mesh.rotation.y = ry;
      if (allowDrag) mesh.rotation.x = rx - 0.2;
      renderer.render(scene, camera);
    })();
  }

  /* 1. Piezas y herrajes: mini visor 3D + clic para ver detalle 3D */
  function enhancePiezas3D() {
    const sec = document.getElementById('view-piezas');
    const m = window.EZ_APP?.MUEBLES_DB[window.EZ_APP.state.currentMuebleId];
    const data = window.EZ_EXTRAS?.EXTRA_DATA[m?.id];
    if (!sec || !m || !data) return;

    sec.querySelectorAll('.part-card').forEach((card, idx) => {
      const p = data.piezas[idx];
      if (!p || card.dataset.has3d) return;
      card.dataset.has3d = '1';
      const thumb = document.createElement('div');
      thumb.className = 'part-thumb';
      card.insertBefore(thumb, card.firstChild);
      makeSpinViewer(thumb, () => buildPartMesh(p.cod, p.nombre), 2.3);

      card.addEventListener('click', () => {
        window.EZ_APP.openModal(`${p.cod} · ${p.nombre}`, `
          <div class="part-detail-stage" id="part-modal-3d"></div>
          <p><strong>Cantidad:</strong> ${p.cant} &nbsp;|&nbsp; <strong>Medidas:</strong> ${p.dim}</p>
          <p class="subtitle" style="margin-top:0.4rem;">${p.nota}</p>
          <p class="subtitle" style="margin-top:0.4rem; font-size:0.78rem;">Arrastra la pieza 3D para inspeccionarla desde cualquier angulo.</p>
        `);
        setTimeout(() => {
          const st = document.getElementById('part-modal-3d');
          if (st) makeSpinViewer(st, () => buildPartMesh(p.cod, p.nombre), 2.1, true);
        }, 30);
      });
    });
  }

  /* 2. Herrajes alternativos: 3D en tarjetas + seleccion y boton "Ver detalle 3D" */
  function enhanceCards() {
    const grid = document.getElementById('herrajes-cards-grid');
    if (!grid) return;
    const cards = [...grid.querySelectorAll('article.surface-card')];
    cards.forEach((card, idx) => {
      if (card.querySelector('.hw-3d-stage')) return;
      const title = card.querySelector('h3')?.textContent || '';
      const dims = card.querySelector('.hw-dims')?.textContent || '';
      const stage = document.createElement('div');
      stage.className = 'hw-3d-stage';
      stage.innerHTML = `<span class="hw-dim-tag">${parseDims(dims).label}</span>`;
      card.insertBefore(stage, card.firstChild);
      card.classList.add('hw-card-selectable');
      if (idx === 0) card.classList.add('selected');
      makeSpinViewer(stage, () => buildHardwareMesh(title, dims));

      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const selA = document.getElementById('hw-cmp-a');
        if (selA) { selA.value = String(idx); selA.dispatchEvent(new Event('change')); }
      });
    });
  }

  /* 3. Panel comparador 3D con medidas lado a lado */
  function ensureComparator() {
    const sec = document.getElementById('view-herrajes');
    if (!sec || document.getElementById('hw-comparator')) return;
    const box = document.createElement('div');
    box.id = 'hw-comparator';
    box.className = 'surface-card';
    box.style.marginTop = '1.25rem';
    box.innerHTML = `
      <div class="ficha-title-row">
        <h3>Comparador 3D con medidas (mm)</h3>
        <span class="soft-blue-pill" id="hw-cmp-diff">Diferencia: 0 mm</span>
      </div>
      <div class="hw-compare-row">
        <select id="hw-cmp-a" style="padding:0.45rem 0.7rem; border-radius:8px; border:1px solid var(--border-color);"></select>
        <strong>vs</strong>
        <select id="hw-cmp-b" style="padding:0.45rem 0.7rem; border-radius:8px; border:1px solid var(--border-color);"></select>
      </div>
      <div class="hw-compare-stage" id="hw-cmp-stage">
        <span class="v3d-hud" id="hw-cmp-hud">Izquierda: A · Derecha: B</span>
      </div>`;
    sec.appendChild(box);

    const stage = document.getElementById('hw-cmp-stage');
    const w = stage.clientWidth || 500, h = 260;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf1f5f9);
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 20);
    camera.position.set(0, 0.6, 2.7);
    camera.lookAt(0, 0, 0);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    stage.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const dl = new THREE.DirectionalLight(0xffffff, 0.9);
    dl.position.set(2, 4, 3); scene.add(dl);
    scene.add(new THREE.GridHelper(3, 12, 0x94a3b8, 0xe2e8f0));

    let pair = new THREE.Group();
    scene.add(pair);

    function drawPair() {
      const m = window.EZ_APP?.MUEBLES_DB[window.EZ_APP.state.currentMuebleId];
      const cat = window.EZ_APP?.state.currentHwCategory;
      const items = m?.herrajesDetalle[cat]?.items || [];
      const a = items[Number(document.getElementById('hw-cmp-a').value) || 0];
      const b = items[Number(document.getElementById('hw-cmp-b').value) || Math.min(1, items.length - 1)];
      if (!a || !b) return;
      scene.remove(pair);
      pair = new THREE.Group();
      const ma = buildHardwareMesh(a.nombre, a.dims); ma.position.x = -0.65;
      const mb = buildHardwareMesh(b.nombre, b.dims); mb.position.x = 0.65;
      pair.add(ma, mb);
      scene.add(pair);
      const da = parseDims(a.dims), db = parseDims(b.dims);
      document.getElementById('hw-cmp-hud').textContent = `${a.nombre} (${da.label})  |  ${b.nombre} (${db.label})`;
      document.getElementById('hw-cmp-diff').textContent = `Dif. largo: ${Math.abs(da.l - db.l)} mm · Dif. diam: ${Math.abs(da.d - db.d).toFixed(1)} mm`;
    }

    document.getElementById('hw-cmp-a').addEventListener('change', drawPair);
    document.getElementById('hw-cmp-b').addEventListener('change', drawPair);
    window._ezDrawCmp = drawPair;

    (function loop() {
      requestAnimationFrame(loop);
      if (stage.offsetParent === null) return;
      pair.children.forEach(c => { c.rotation.y += 0.012; });
      renderer.render(scene, camera);
    })();
  }

  function refreshAll() {
    enhanceCards();
    ensureComparator();
    const m = window.EZ_APP?.MUEBLES_DB[window.EZ_APP.state.currentMuebleId];
    const cat = window.EZ_APP?.state.currentHwCategory;
    const items = m?.herrajesDetalle[cat]?.items || [];
    const selA = document.getElementById('hw-cmp-a'), selB = document.getElementById('hw-cmp-b');
    if (selA && selB && items.length) {
      const opts = items.map((it, i) => `<option value="${i}">${it.nombre} (${parseDims(it.dims).label})</option>`).join('');
      selA.innerHTML = opts; selB.innerHTML = opts;
      selB.selectedIndex = Math.min(1, items.length - 1);
      window._ezDrawCmp?.();
    }
    enhancePiezas3D();
  }

  document.addEventListener('ez:herrajes', refreshAll);
  document.addEventListener('ez:mueble', () => setTimeout(refreshAll, 40));
  document.addEventListener('ez:view', (e) => {
    if (e.detail.viewId === 'view-herrajes' || e.detail.viewId === 'view-piezas') refreshAll();
  });
  setTimeout(refreshAll, 80);
});
