/* EZASSEMBLY - Desbloqueo de muebles por PDF
   Una cuenta nueva empieza sin muebles (Proyectos y Catálogo vacíos).
   Al cargar un PDF y detectar el nombre de un mueble, ese mueble se desbloquea
   y se guarda por cuenta en localStorage (clave ez_unlock_<correo>). */

/* ---- API pública (disponible antes de DOMContentLoaded, la usa extras.js) ---- */
window.EZDesbloqueo = (function () {
  const PREFIJO = 'ez_unlock_';
  const GUIA_VIEWS = ['view-guia3d', 'view-audioguia', 'view-herrajes', 'view-preparacion', 'view-ar', 'view-ia', 'view-wiki', 'view-piezas'];

  const store = {
    get: (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const compacto = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

  const correo = () => store.get('ez_session', null);
  const clave = () => (correo() ? PREFIJO + correo() : null);
  const desbloqueados = () => { const k = clave(); return k ? store.get(k, []) : []; };
  const estaDesbloqueado = id => desbloqueados().includes(id);

  /* Catálogo leído de las tarjetas del HTML: { id: 'm1', nombre: 'Escritorio Nórdico', card } */
  function catalogo() {
    return [...document.querySelectorAll('.catalog-item-card[data-mueble]')].map(c => ({
      id: c.dataset.mueble, nombre: c.querySelector('h3').textContent.trim(), card: c
    }));
  }

  /* Detecta por texto del PDF; si no hay texto legible, usa el nombre del archivo */
  function detectar(texto, nombreArchivo) {
    const cat = catalogo();
    const t = compacto(texto);
    let hit = t ? cat.filter(m => t.includes(compacto(m.nombre))) : [];
    if (!hit.length) { const f = compacto(nombreArchivo); hit = cat.filter(m => f.includes(compacto(m.nombre))); }
    return hit.map(m => ({ id: m.id, nombre: m.nombre }));
  }

  function registrar(texto, nombreArchivo) {
    const detectados = detectar(texto, nombreArchivo);
    const k = clave();
    const nuevos = [];
    if (k) {
      const act = store.get(k, []);
      detectados.forEach(d => { if (!act.includes(d.id)) { act.push(d.id); nuevos.push(d); } });
      store.set(k, act);
    }
    aplicar();
    return { detectados, nuevos };
  }

  function abrirGuia(id) {
    const m = catalogo().find(x => x.id === id);
    if (!m || !estaDesbloqueado(id)) return;
    m.card.click(); // carga el mueble (main.js) y abre su ficha
    const nav = document.querySelector('.nav-item[data-view="view-guia3d"]');
    if (nav) nav.click();
  }

  /* ---- UI: se actualiza según la cuenta activa ---- */
  function aplicar() {
    const abiertos = desbloqueados();
    const cat = catalogo();

    cat.forEach(m => m.card.classList.toggle('locked-card', !abiertos.includes(m.id)));

    const vacio = abiertos.length === 0;
    ['view-catalogo', 'view-proyectos'].forEach(id => {
      const v = document.getElementById(id);
      if (v) v.classList.toggle('is-empty', vacio);
    });

    document.querySelectorAll('.nav-item, .mob-nav-btn').forEach(b => {
      if (GUIA_VIEWS.includes(b.dataset.view)) b.classList.toggle('nav-locked', vacio);
    });

    if (window.EZIA && window.EZIA.listo) window.EZIA.refresh();

    /* Si todas las opciones de un grupo del menú están ocultas, se oculta también el título del grupo */
    document.querySelectorAll('.sidebar .nav-group').forEach(g => {
      const items = g.querySelectorAll('.nav-item');
      if (items.length) g.classList.toggle('nav-locked', [...items].every(b => b.classList.contains('nav-locked')));
    });

    pintarChips(cat, abiertos);
    marcarFicha(abiertos);
    pintarCodigos(cat, abiertos);
    if (window.EZ_AR) window.EZ_AR.refresh(abiertos);
  }

  /* Línea "Códigos de manual" de Piezas y herrajes: solo muebles desbloqueados; oculta si no hay ninguno */
  function pintarCodigos(cat, abiertos) {
    const sub = document.querySelector('#view-piezas .subtitle');
    if (!sub) return;
    const lista = cat.filter(m => abiertos.includes(m.id)).map(m => `EZ-100${m.id.replace(/\D/g, '')} (${m.nombre})`);
    sub.textContent = lista.length ? 'Códigos de manual para el buscador: ' + lista.join(' · ') : '';
    sub.classList.toggle('hidden', !lista.length);
  }

  function pintarChips(cat, abiertos) {
    const box = document.getElementById('proy-chips');
    if (!box) return;
    box.innerHTML = '';
    cat.filter(m => abiertos.includes(m.id)).forEach(m => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-pill';
      b.dataset.id = m.id;
      b.textContent = m.nombre;
      b.addEventListener('click', () => m.card.click());
      box.appendChild(b);
    });
    marcarChips();
  }

  function nombreFicha() { const t = document.getElementById('ficha-title'); return t ? t.textContent.trim() : ''; }
  function marcarChips() {
    const actual = nombreFicha();
    document.querySelectorAll('#proy-chips .cat-pill').forEach(b => b.classList.toggle('active', b.textContent === actual));
  }
  function marcarFicha(abiertos) {
    const v = document.getElementById('view-proyectos');
    if (!v) return;
    const actual = catalogo().find(m => m.nombre === nombreFicha());
    v.classList.toggle('no-ficha', !(actual && abiertos.includes(actual.id)));
    marcarChips();
  }

  return { detectar, registrar, abrirGuia, aplicar, estaDesbloqueado, desbloqueados, GUIA_VIEWS };
})();

/* ---- Inicio (después de extras.js, cuando ya existen la sesión y el overlay de login) ---- */
document.addEventListener('DOMContentLoaded', () => {
  const E = window.EZDesbloqueo;
  const $ = s => document.querySelector(s);
  const irACargar = () => $('#go-cargar').click();
  const modal = (t, h) => { $('#modal-title').textContent = t; $('#modal-body').innerHTML = h; $('#modal-overlay').classList.remove('hidden'); };
  const cerrar = () => $('#modal-overlay').classList.add('hidden');

  /* Limpieza: borra desbloqueos de cuentas que ya no existen (p. ej. cuenta eliminada) */
  try {
    const usuarios = JSON.parse(localStorage.getItem('ez_users')) || {};
    Object.keys(localStorage).filter(k => (k.startsWith('ez_unlock_') || k.startsWith('ez_iaon_'))).forEach(k => {
      if (!usuarios[k.replace(/^ez_(unlock|iaon)_/, '')]) localStorage.removeItem(k);
    });
  } catch (e) {}

  /* Estados vacíos */
  const vacioHtml = (titulo, texto) => `<div class="surface-card empty-state"><h2>${titulo}</h2><p class="subtitle">${texto}</p>
    <button type="button" class="btn-bright-blue empty-go">Cargar instrucciones</button></div>`;
  const cat = $('#view-catalogo'), proy = $('#view-proyectos');
  cat.insertAdjacentHTML('beforeend', vacioHtml('Tu catálogo está vacío', 'Carga el PDF de instrucciones de un mueble. Cuando reconozcamos su nombre, aparecerá aquí.'));
  proy.querySelector('h1').insertAdjacentHTML('afterend', '<div class="filter-row" id="proy-chips"></div>');
  proy.insertAdjacentHTML('beforeend', vacioHtml('Aún no tienes proyectos', 'Carga el PDF de instrucciones de un mueble para desbloquearlo y empezar a armarlo.')
    + '<p class="subtitle ficha-hint">Elige uno de tus muebles desbloqueados para ver su ficha.</p>');
  document.querySelectorAll('.empty-go').forEach(b => b.addEventListener('click', irACargar));

  /* Bloqueos (fase de captura: se ejecuta antes que los manejadores de main.js) */
  document.addEventListener('click', (e) => {
    /* 1) Tarjeta de un mueble que todavía no se desbloqueó (también cuando entra por búsqueda EZ-xxxx o QR) */
    const card = e.target.closest('.catalog-item-card[data-mueble]');
    if (card && !E.estaDesbloqueado(card.dataset.mueble)) {
      e.stopImmediatePropagation(); e.preventDefault();
      modal('Mueble bloqueado', `<p>Ese mueble aún no está desbloqueado. Carga su PDF de instrucciones para activarlo.</p>
        <div class="modal-actions"><button type="button" class="soft-back-btn" id="bl-no">Cerrar</button><button type="button" class="btn-bright-blue" id="bl-go">Cargar instrucciones</button></div>`);
      $('#bl-no').onclick = cerrar; $('#bl-go').onclick = () => { cerrar(); irACargar(); };
      return;
    }

    /* 2) Opciones de la guía: necesitan al menos un mueble desbloqueado */
    const el = e.target.closest('[data-view]');
    if (!el || !E.GUIA_VIEWS.includes(el.dataset.view)) return;
    const abiertos = E.desbloqueados();
    if (!abiertos.length) {
      e.stopImmediatePropagation(); e.preventDefault();
      modal('Primero desbloquea un mueble', `<p>Esta opción se habilita cuando cargas el PDF de instrucciones de tu mueble.</p>
        <div class="modal-actions"><button type="button" class="soft-back-btn" id="bl-no">Ahora no</button><button type="button" class="btn-bright-blue" id="bl-go">Cargar instrucciones</button></div>`);
      $('#bl-no').onclick = cerrar; $('#bl-go').onclick = () => { cerrar(); irACargar(); };
      return;
    }
    /* Si el mueble cargado en la guía no es uno desbloqueado, carga el primero que sí lo es */
    const actual = [...document.querySelectorAll('.catalog-item-card[data-mueble]')].find(c => c.querySelector('h3').textContent.trim() === $('#ficha-title').textContent.trim());
    if (!actual || !abiertos.includes(actual.dataset.mueble)) {
      const primero = document.querySelector(`.catalog-item-card[data-mueble="${abiertos[0]}"]`);
      if (primero) primero.click();
    }
  }, true);

  /* Mantener la ficha y los chips al día cuando cambia el mueble cargado */
  new MutationObserver(() => E.aplicar()).observe($('#ficha-title'), { childList: true, characterData: true, subtree: true });

  /* Cambio de cuenta: login / registro / cierre de sesión (el overlay de acceso se oculta o muestra) */
  const authEl = document.querySelector('.auth-overlay');
  if (authEl) new MutationObserver(() => E.aplicar()).observe(authEl, { attributes: true, attributeFilter: ['class'] });

  E.aplicar();
});
