/* =========================================================
   EZASSEMBLY - PREPARACION, PIEZAS, LECTURA Y DETALLE AR
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const EXTRA_DATA = {
    m1: {
      herramientas: ['Destornillador Phillips #2', 'Llave Allen 4 mm (incluida)', 'Martillo de goma', 'Flexometro o cinta metrica', 'Manta protectora para el piso'],
      piezas: [
        { cod: 'P-01', nombre: 'Tablero superior melamina', cant: '1 unid.', dim: '120 x 60 x 1.8 cm', nota: 'Colocar cara decorativa hacia abajo al armar.' },
        { cod: 'P-02', nombre: 'Patas inclinadas madera', cant: '4 unid.', dim: '73 x 4.5 cm', nota: 'Verificar orientacion de perforacion superior.' },
        { cod: 'P-03', nombre: 'Travesano estabilizador', cant: '1 unid.', dim: '108 x 12 cm', nota: 'Conecta el marco trasero entre patas.' },
        { cod: 'H-01', nombre: 'Pernos Allen M6 x 35 mm', cant: '8 unid.', dim: 'Rosca M6', nota: 'Ajustar en cruz sin forzar al inicio.' },
        { cod: 'H-02', nombre: 'Tarugos madera haya', cant: '8 unid.', dim: '8 x 30 mm', nota: 'Insertar hasta la mitad en cantos.' },
        { cod: 'H-03', nombre: 'Platinas angulares acero', cant: '4 unid.', dim: '60 x 60 mm', nota: 'Fijar con tornillos Spax 4.0 x 35 mm.' }
      ]
    },
    m2: {
      herramientas: ['Destornillador Phillips #2', 'Martillo pequeno', 'Nivel de burbuja', 'Taladro con broca 6 mm (anclaje muro)'],
      piezas: [
        { cod: 'E-01', nombre: 'Paneles laterales altos', cant: '2 unid.', dim: '180 x 30 x 1.8 cm', nota: 'Separar lado izquierdo y derecho.' },
        { cod: 'E-02', nombre: 'Repisas fijas estructurales', cant: '3 unid.', dim: '61.4 x 29.5 cm', nota: 'Base, centro y tapa superior.' },
        { cod: 'E-03', nombre: 'Repisas regulables', cant: '2 unid.', dim: '61 x 28 cm', nota: 'Se apoyan sobre pines metalicos de 5 mm.' },
        { cod: 'E-04', nombre: 'Tablero posterior MDF', cant: '1 unid.', dim: '178 x 63 cm', nota: 'Escuadrar a 90 grados antes de clavar.' },
        { cod: 'H-04', nombre: 'Sistema Minifix + pernos', cant: '12 sets', dim: '15 mm / 34 mm', nota: 'Girar caja excentrica media vuelta.' },
        { cod: 'H-05', nombre: 'Escuadra antivuelco L', cant: '2 unid.', dim: '40 x 40 mm', nota: 'Obligatoria para fijar a la pared.' }
      ]
    },
    m3: {
      herramientas: ['Llave Allen 4 mm (incluida)', 'Pano suave limpio', 'Martillo de goma'],
      piezas: [
        { cod: 'M-01', nombre: 'Cubierta superior nogal', cant: '1 unid.', dim: '90 x 55 x 2.2 cm', nota: 'Proteger superficie durante el montaje.' },
        { cod: 'M-02', nombre: 'Bandeja revistera inferior', cant: '1 unid.', dim: '82 x 48 x 1.8 cm', nota: 'Se instala a 14 cm del suelo.' },
        { cod: 'M-03', nombre: 'Columnas laterales cortas', cant: '4 unid.', dim: '43 x 5 cm', nota: 'Con perforaciones dobles para bandeja.' },
        { cod: 'H-06', nombre: 'Pernos Allen cabeza plana', cant: '8 unid.', dim: 'M6 x 40 mm', nota: 'Cubrir con tapatornillos nogal.' },
        { cod: 'H-07', nombre: 'Tarugos madera + fieltro', cant: '8 + 4', dim: '8x30 mm / 25 mm', nota: 'Pegar fieltros en base de patas.' }
      ]
    },
    m4: {
      herramientas: ['Destornillador Phillips #2', 'Destornillador plano pequeno', 'Martillo de goma', 'Escuadra de carpintero'],
      piezas: [
        { cod: 'C-01', nombre: 'Costados y divisor central', cant: '3 unid.', dim: '80 x 45 x 1.8 cm', nota: 'Instalar rieles antes de unir el casco.' },
        { cod: 'C-02', nombre: 'Cubierta y base comoda', cant: '2 unid.', dim: '110 x 45 cm', nota: 'Fijar con pernos y cajas minifix.' },
        { cod: 'C-03', nombre: 'Frentes de cajon', cant: '6 unid.', dim: '54 x 19 cm', nota: 'Perforados a 96 mm para tiradores.' },
        { cod: 'C-04', nombre: 'Laterales y fondos cajon', cant: '6 sets', dim: '35 x 14 cm', nota: 'Insertar fondo MDF en ranura.' },
        { cod: 'H-08', nombre: 'Correderas telescopicas', cant: '6 pares', dim: '350 mm', nota: 'Separar riel interno presionando pestana.' },
        { cod: 'H-09', nombre: 'Tiradores metalicos negros', cant: '6 unid.', dim: '96 mm', nota: 'Atornillar desde el interior del frente.' }
      ]
    }
  };

  let checks = {};
  try { checks = JSON.parse(localStorage.getItem('ez_prep_checks')) || {}; } catch (e) {}
  const saveChecks = () => { try { localStorage.setItem('ez_prep_checks', JSON.stringify(checks)); } catch (e) {} };

  function currentMueble() {
    const app = window.EZ_APP;
    return app ? app.MUEBLES_DB[app.state.currentMuebleId] : null;
  }

  /* 1. Preparacion previa (HU-04, HU-08) */
  function renderPreparacion() {
    const m = currentMueble();
    if (!m) return;
    const data = EXTRA_DATA[m.id] || EXTRA_DATA.m1;
    checks[m.id] = checks[m.id] || { tools: {}, parts: {} };

    const tBox = document.getElementById('prep-tools');
    const pBox = document.getElementById('prep-parts');
    if (tBox) {
      tBox.innerHTML = data.herramientas.map((t, i) => {
        const ok = !!checks[m.id].tools[i];
        return `<label class="check-row ${ok ? 'done' : ''}"><input type="checkbox" data-kind="tools" data-idx="${i}" ${ok ? 'checked' : ''} /><span>${t}</span></label>`;
      }).join('');
    }
    if (pBox) {
      pBox.innerHTML = data.piezas.map((p, i) => {
        const ok = !!checks[m.id].parts[i];
        return `<label class="check-row ${ok ? 'done' : ''}"><input type="checkbox" data-kind="parts" data-idx="${i}" ${ok ? 'checked' : ''} /><span><strong>${p.cod}</strong> - ${p.nombre} (${p.cant})</span></label>`;
      }).join('');
    }
    updatePrepCounters(m.id, data);
  }

  function updatePrepCounters(id, data) {
    const tDone = Object.values(checks[id]?.tools || {}).filter(Boolean).length;
    const pDone = Object.values(checks[id]?.parts || {}).filter(Boolean).length;
    const tTotal = data.herramientas.length;
    const pTotal = data.piezas.length;
    const elT = document.getElementById('prep-tools-count');
    const elP = document.getElementById('prep-parts-count');
    if (elT) elT.textContent = `${tDone} / ${tTotal} listas`;
    if (elP) elP.textContent = `${pDone} / ${pTotal} verificadas`;
    const fT = document.getElementById('prep-tools-fill');
    const fP = document.getElementById('prep-parts-fill');
    if (fT) fT.style.width = `${Math.round((tDone / tTotal) * 100)}%`;
    if (fP) fP.style.width = `${Math.round((pDone / pTotal) * 100)}%`;
  }

  document.getElementById('view-preparacion')?.addEventListener('change', (e) => {
    const inp = e.target.closest('input[type="checkbox"][data-kind]');
    const m = currentMueble();
    if (!inp || !m) return;
    checks[m.id][inp.dataset.kind][inp.dataset.idx] = inp.checked;
    inp.closest('.check-row')?.classList.toggle('done', inp.checked);
    saveChecks();
    updatePrepCounters(m.id, EXTRA_DATA[m.id] || EXTRA_DATA.m1);
  });

  document.getElementById('btn-start-guide')?.addEventListener('click', () => {
    window.EZ_APP?.navigateTo('view-guia3d');
  });

  /* 2. Vista de piezas y herrajes (HU-05) */
  function renderPiezas() {
    const sec = document.getElementById('view-piezas');
    const m = currentMueble();
    if (!sec || !m) return;
    const data = EXTRA_DATA[m.id] || EXTRA_DATA.m1;
    sec.innerHTML = `
      <p class="breadcrumb">Ensamblaje &gt; <strong>Piezas y herrajes</strong></p>
      <h1>Piezas y herrajes - ${m.nombre}</h1>
      <p class="subtitle">Verifica cada componente antes de ensamblar (${data.piezas.length} grupos).</p>
      <div class="parts-grid">${data.piezas.map(p => `
        <article class="part-card">
          <span class="part-code">${p.cod} · ${p.cant}</span>
          <h3 style="margin:0.25rem 0;">${p.nombre}</h3>
          <p class="hw-dims">Medidas: ${p.dim}</p>
          <p class="subtitle" style="margin-top:0.35rem;">${p.nota}</p>
        </article>`).join('')}
      </div>
      <div style="display:flex; gap:0.75rem; margin-top:1.25rem; flex-wrap:wrap;">
        <button class="btn-bright-blue" data-view="view-preparacion">Ir a Preparacion previa</button>
        <button class="soft-back-btn" style="width:auto;" data-view="view-guia3d">Ir a Guia 3D</button>
      </div>`;
  }

  /* 3. Modo lectura (HU-12) */
  function renderLectura() {
    const sec = document.getElementById('view-lectura');
    const m = currentMueble();
    if (!sec || !m) return;
    const cur = window.EZ_APP.state.currentStepIndex;
    sec.innerHTML = `
      <p class="breadcrumb">Ensamblaje &gt; <strong>Modo lectura</strong></p>
      <div class="page-top-bar">
        <div><h1>Modo lectura - ${m.nombre}</h1><p class="subtitle">Todas las instrucciones en texto limpio (${m.pasos.length} pasos).</p></div>
        <button class="btn-bright-blue" data-view="view-guia3d">Volver a Guia 3D</button>
      </div>
      <div class="instruction-scalable-card">
        ${m.pasos.map((txt, i) => `
          <article class="reading-step ${i === cur ? 'current' : ''}">
            <span class="step-num-pill">Paso ${i + 1} de ${m.pasos.length}</span>
            <p class="instruction-body-text">${txt}</p>
          </article>`).join('')}
      </div>`;
  }

  /* 4. Mejoras en Realidad Aumentada (HU-09, HU-10, HU-11) */
  function enhanceAR() {
    const stage = document.getElementById('ar-camera-stage');
    const img = document.getElementById('ar-img');
    if (!stage || !img || stage.dataset.enhanced) return;
    stage.dataset.enhanced = '1';
    stage.classList.add('ar-surface-floor');

    const box = document.createElement('div');
    box.className = 'ar-3d-box';
    img.parentNode.insertBefore(box, img);
    box.appendChild(img);

    let drag = false, sx = 0, sy = 0, ox = 0, oy = 0, tiltX = 8, tiltY = 0;
    const apply = () => {
      const s = window.EZ_APP?.state || { arZoom: 1, arRotate: 0 };
      img.style.transform = `translate(${ox}px, ${oy}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) rotate(${s.arRotate}deg) scale(${s.arZoom})`;
    };

    stage.addEventListener('pointerdown', (e) => { drag = true; sx = e.clientX; sy = e.clientY; });
    window.addEventListener('pointerup', () => { drag = false; });
    stage.addEventListener('pointermove', (e) => {
      if (!drag) return;
      if (e.shiftKey) { tiltY += (e.clientX - sx) * 0.4; tiltX -= (e.clientY - sy) * 0.4; }
      else { ox += e.clientX - sx; oy += e.clientY - sy; }
      sx = e.clientX; sy = e.clientY;
      apply();
    });
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      const st = window.EZ_APP.state;
      st.arZoom = Math.min(2, Math.max(0.5, Number((st.arZoom + (e.deltaY < 0 ? 0.1 : -0.1)).toFixed(2))));
      apply();
    }, { passive: false });

    document.getElementById('btn-ar-reset')?.addEventListener('click', () => { ox = 0; oy = 0; tiltX = 8; tiltY = 0; apply(); });
    document.querySelectorAll('.surface-opt').forEach(b => b.addEventListener('click', () => {
      stage.classList.remove('ar-surface-floor', 'ar-surface-table', 'ar-surface-wall');
      const map = { Piso: 'ar-surface-floor', Mesa: 'ar-surface-table', Pared: 'ar-surface-wall' };
      stage.classList.add(map[b.dataset.surface] || 'ar-surface-floor');
      img.style.filter = b.dataset.surface === 'Pared' ? 'drop-shadow(12px 14px 10px rgba(0,0,0,0.6))' : 'drop-shadow(0 18px 14px rgba(0,0,0,0.55))';
    }));

    const rightCol = document.querySelector('#view-ar .ficha-right-col');
    if (rightCol) {
      const card = document.createElement('div');
      card.className = 'surface-card';
      card.innerHTML = `<h3>Detalle del espacio (HU-11)</h3>
        <p class="subtitle" style="margin-top:0.35rem;">Arrastra para mover, Shift + arrastrar para inclinar 3D, rueda para escalar.</p>
        <div class="dims-grid-3" id="ar-dims-box" style="margin-top:0.75rem;"></div>`;
      rightCol.insertBefore(card, rightCol.lastElementChild);
    }
    updateArDims();
  }

  function updateArDims() {
    const m = currentMueble();
    const box = document.getElementById('ar-dims-box');
    if (!m || !box) return;
    box.innerHTML = `<div class="dim-box"><span>Alto</span><strong>${m.alto}</strong></div>
      <div class="dim-box"><span>Ancho</span><strong>${m.ancho}</strong></div>
      <div class="dim-box"><span>Fondo</span><strong>${m.fondo}</strong></div>`;
  }

  /* 5. Boton acceso a Modo Lectura desde Guia 3D + Soporte foto preview */
  const guideActions = document.querySelector('#view-guia3d .ficha-right-col');
  if (guideActions) {
    const row = document.createElement('div');
    row.style.cssText = 'display:grid; grid-template-columns:1fr 1fr; gap:0.6rem;';
    row.innerHTML = `<button class="soft-back-btn" data-view="view-lectura">Modo lectura</button>
                     <button class="soft-back-btn" data-view="view-piezas">Ver piezas</button>`;
    guideActions.insertBefore(row, guideActions.lastElementChild);
  }

  document.getElementById('sup-photo')?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    const span = e.target.closest('label')?.querySelector('span');
    if (f && span) span.textContent = `Foto adjunta: ${f.name}`;
  });

  /* 6. Enlazar cambio de mueble con las nuevas vistas */
  function syncAll() {
    renderPreparacion();
    renderPiezas();
    renderLectura();
    updateArDims();
  }

  document.querySelectorAll('[data-mueble]').forEach(el => el.addEventListener('click', () => setTimeout(syncAll, 20)));
  document.getElementById('global-search-form')?.addEventListener('submit', () => setTimeout(syncAll, 20));
  document.getElementById('btn-upload-audio')?.addEventListener('click', () => {
    const m = currentMueble();
    if (!m) return;
    window.EZ_APP.openModal('MODO AUDIO-GUIA RAPIDO', `<p class="subtitle">Escuchando: <strong>${m.nombre}</strong></p>
      <div style="display:flex; gap:0.5rem; margin-top:0.85rem;">
        <button class="btn-bright-blue" id="m-aud-prev">&lt;&lt; Anterior</button>
        <button class="btn-bright-blue" id="m-aud-play">Reproducir / Pausar</button>
        <button class="btn-bright-blue" id="m-aud-next">Siguiente &gt;&gt;</button>
      </div>`);
    setTimeout(() => {
      document.getElementById('m-aud-play')?.addEventListener('click', () => window.EZ_APP.speakCurrentStep());
      document.getElementById('m-aud-prev')?.addEventListener('click', () => document.getElementById('btn-step-prev')?.click());
      document.getElementById('m-aud-next')?.addEventListener('click', () => document.getElementById('btn-step-next')?.click());
    }, 30);
  });

  enhanceAR();
  syncAll();
  window.EZ_EXTRAS = { EXTRA_DATA, syncAll };
});
