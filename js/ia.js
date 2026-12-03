/* EZASSEMBLY - IA (asistente de ayuda)
   - Se habilita por cuenta cuando se aprieta el botón IA de la Guía 3D (junto a FIT, 360, 3D).
   - Al habilitarse aparece la opción IA en el menú y se abre su pantalla.
   - Cada respuesta empieza con "Hola, <nombre>".
   - Es un asistente local (reglas sobre los datos de los pasos de cada mueble): no usa internet ni un modelo externo. */

window.EZIA = (function () {
  const store = {
    get: (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const correo = () => store.get('ez_session', null);
  const clave = () => (correo() ? 'ez_iaon_' + correo() : null);
  const habilitada = () => { const k = clave(); return !!(k && store.get(k, false)); };
  const habilitar = () => { const k = clave(); if (k) store.set(k, true); };

  const norm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const PAL = { uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10 };

  function nombreUsuario() {
    const u = (store.get('ez_users', {}) || {})[correo()];
    const n = (u && u.nombre) || (document.getElementById('topbar-user-name') || {}).textContent || '';
    return (n.trim().split(/\s+/)[0]) || 'amigo';
  }

  /* Mueble sobre el que se conversa: el que está cargado, si está desbloqueado; si no, el primero desbloqueado */
  function contexto() {
    const app = window.EZ_APP, ab = window.EZDesbloqueo ? window.EZDesbloqueo.desbloqueados() : [];
    if (!app || !ab.length) return null;
    const act = app.actual();
    const id = ab.includes(act.id) ? act.id : ab[0];
    return { id, m: app.data[id], paso: id === act.id ? act.paso : 0 };
  }

  /* Artículo según el género del mueble: la Mesa de Centro, la Cómoda, el Escritorio, el Estante */
  const fem = m => /^(mesa|comoda)/.test(norm(m.nombre));
  const el = m => (fem(m) ? 'la ' : 'el ') + m.nombre;
  const del = m => (fem(m) ? 'de la ' : 'del ') + m.nombre;

  function listaPasos(nums) {
    if (nums.length === 1) return String(nums[0]);
    return nums.slice(0, -1).join(', ') + ' y ' + nums[nums.length - 1];
  }

  function explicarPaso(m, n) {
    const p = m.pasos[n - 1];
    return `Paso ${n} de ${m.pasos.length}: ${p.titulo}\n${p.desc}\n${(p.transcripcion || []).join('\n')}`;
  }

  function responder(texto) {
    const nombre = nombreUsuario(), hola = `Hola, ${nombre}. `;
    const c = contexto();
    if (!c) return hola + 'Todavía no tienes un mueble desbloqueado. Carga el PDF de instrucciones y vuelve a escribirme.';
    const { m } = c, total = m.pasos.length, t = norm(texto);

    /* Pasos */
    if (/\bpasos?\b|explica|explicame|como (armo|hago|se)/.test(t) && !/cuantos pasos|resumen|lista de pasos|todos los pasos/.test(t)) {
      const nums = new Set((t.match(/\d+/g) || []).map(Number));
      Object.keys(PAL).forEach(w => { if (new RegExp('\\b' + w + '\\b').test(t)) nums.add(PAL[w]); });
      if (/\bprimer(o)?\b/.test(t)) nums.add(1);
      if (/\bultimo\b/.test(t)) nums.add(total);
      if (/siguiente/.test(t)) nums.add(c.paso + 2);
      if (/\b(este|actual)\b/.test(t)) nums.add(c.paso + 1);
      const pedidos = [...nums].filter(n => n >= 1).sort((a, b) => a - b);
      if (pedidos.length) {
        const ok = pedidos.filter(n => n <= total), fuera = pedidos.filter(n => n > total);
        let r = hola;
        if (ok.length) r += `Te explico ${ok.length > 1 ? 'los pasos' : 'el paso'} ${listaPasos(ok)} ${del(m)}:\n\n` + ok.map(n => explicarPaso(m, n)).join('\n\n');
        if (fuera.length) r += (ok.length ? '\n\n' : '') + `${fuera.length > 1 ? 'Los pasos' : 'El paso'} ${listaPasos(fuera)} no existe${fuera.length > 1 ? 'n' : ''}: ${el(m)} tiene ${total} pasos.`;
        return r;
      }
    }

    if (/resumen|cuantos pasos|lista de pasos|todos los pasos/.test(t))
      return hola + `${el(m).replace(/^./, c => c.toUpperCase())} se arma en ${total} pasos:\n` + m.pasos.map((p, i) => `${i + 1}. ${p.titulo}`).join('\n');

    if (/herraje|perno|tornillo|tarugo|riel|escuadra|alternativa/.test(t)) {
      const g = m.herrajesCompatibles || {};
      const filas = Object.keys(g).map(k => {
        const o = g[k].opciones, alt = o[1];
        return `• ${g[k].etiqueta}: ${o[0].nombre} (${o[0].medida}). Mejor alternativa: ${alt.nombre}, ${alt.compatibilidad}% compatible.` + (g[k].seguridadNivel === 'warn' ? ' Ojo: ' + g[k].seguridadTexto : '');
      });
      return hola + `Herrajes ${del(m)} (${m.herrajes}):\n` + filas.join('\n');
    }

    if (/tiempo|cuanto (demora|tarda|toma)|duracion/.test(t)) return hola + `Armar ${el(m)} toma aproximadamente ${m.tiempo}.`;
    if (/dificultad|dificil|facil/.test(t)) return hola + `La dificultad ${del(m)} es ${m.dificultad.toLowerCase()}.`;
    if (/medida|dimension|alto|ancho|fondo|tamano/.test(t)) return hola + `${el(m).replace(/^./, c => c.toUpperCase())} mide ${m.alto} de alto, ${m.ancho} de ancho y ${m.fondo} de fondo.`;
    if (/gracias/.test(t)) return hola + '¡De nada! Si te trabas en algún paso, escríbeme.';
    if (/^(hola|buenas|hey|buenos)/.test(t.trim())) return hola + `Estoy lista para ayudarte con ${el(m)}. Pregúntame por un paso, por los herrajes o por el tiempo de armado.`;

    return hola + `No entendí bien tu mensaje. Con ${el(m)} puedo ayudarte así:\n• “Explícame el paso 2, 4 y 5”\n• “¿Qué herrajes necesito?”\n• “Dame un resumen de los pasos”\n• “¿Cuánto tiempo toma?”`;
  }

  /* ---------- Chat (un solo historial, dibujado en todos los lugares donde aparece) ---------- */
  let msgs = [], usuarioActual = null;
  const cajas = [];
  const CHIPS = ['Explícame el paso 2, 4 y 5', 'Explícame el paso 2', '¿Qué herrajes necesito?', 'Dame un resumen de los pasos'];

  function pintar() {
    cajas.forEach(box => {
      const cont = box.querySelector('.ia-msgs');
      cont.innerHTML = '';
      msgs.forEach(m => { const d = document.createElement('div'); d.className = 'ia-msg ' + m.de; d.textContent = m.texto; cont.appendChild(d); });
      cont.scrollTop = cont.scrollHeight;
    });
  }
  function enviar(texto) {
    texto = texto.trim();
    if (!texto) return;
    msgs.push({ de: 'yo', texto });
    pintar();
    setTimeout(() => { msgs.push({ de: 'ia', texto: responder(texto) }); pintar(); }, 450);
  }
  let ctxId = null;
  const textoSaludo = () => { const c = contexto(); return `Hola, ${nombreUsuario()}. Soy la IA de EZASSEMBLY y te ayudo con tu ${c ? c.m.nombre : 'mueble'}.`; };
  function saludo() {
    const c = contexto(); ctxId = c ? c.id : null;
    msgs = [{ de: 'ia', texto: textoSaludo() }];
  }
  function crearChat(contenedor) {
    const box = document.createElement('div');
    box.className = 'ia-box';
    box.innerHTML = `<div class="ia-msgs" role="log" aria-live="polite"></div><div class="ia-chips"></div>
      <form class="ia-form" novalidate><input type="text" placeholder="Escribe tu mensaje..." autocomplete="off" aria-label="Mensaje para la IA"><button type="submit" class="btn-bright-blue">Enviar</button></form>`;
    const chips = box.querySelector('.ia-chips');
    CHIPS.forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.addEventListener('click', () => enviar(c)); chips.appendChild(b); });
    box.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      const inp = box.querySelector('input');
      enviar(inp.value); inp.value = '';
    });
    contenedor.appendChild(box);
    cajas.push(box);
  }

  /* ---------- Visibilidad: opción IA del menú ---------- */
  function refresh() {
    const ab = window.EZDesbloqueo ? window.EZDesbloqueo.desbloqueados() : [];
    const visible = habilitada() && ab.length > 0;
    document.querySelectorAll('.nav-item[data-view="view-ia"]').forEach(b => b.classList.toggle('nav-locked', !visible));
    if (correo() !== usuarioActual) { usuarioActual = correo(); saludo(); pintar(); }
    const c = contexto();
    if (c && c.id !== ctxId) {
      /* Cambió el mueble elegido: se avisa para cuál mueble es la conversación */
      if (msgs.some(m => m.de === 'yo')) { ctxId = c.id; msgs.push({ de: 'ia', texto: textoSaludo() }); } else saludo();
      pintar();
    }
    const sub = document.querySelector('#view-ia .subtitle');
    if (sub) sub.textContent = c ? 'Mueble elegido: ' + c.m.nombre : 'Pregúntale por los pasos de tu mueble.';
  }

  return { habilitada, habilitar, refresh, crearChat, enviar, responder, listo: false,
    _init() {
      crearChat(document.getElementById('ia-page-chat'));
      this.listo = true;
      refresh();
    } };
})();

/* ---- Inicio y opción "Agregar en texto" ---- */
document.addEventListener('DOMContentLoaded', () => {
  const $ = s => document.querySelector(s);
  const modal = (t, h) => { $('#modal-title').textContent = t; $('#modal-body').innerHTML = h; $('#modal-overlay').classList.remove('hidden'); };
  const cerrar = () => $('#modal-overlay').classList.add('hidden');
  const refrescar = () => (window.EZDesbloqueo ? window.EZDesbloqueo.aplicar() : window.EZIA.refresh());

  window.EZIA._init();
  refrescar();

  /* Cambio de cuenta: el overlay de acceso se oculta o se muestra */
  const authEl = document.querySelector('.auth-overlay');
  if (authEl) new MutationObserver(refrescar).observe(authEl, { attributes: true, attributeFilter: ['class'] });

  /* Botón IA de la Guía 3D: habilita la IA y abre su apartado */
  $('#btn-ia').addEventListener('click', () => {
    window.EZIA.habilitar();
    refrescar();
    const nav = $('.nav-item[data-view="view-ia"]');
    if (nav) nav.click();
  });

  /* Agregar en texto: se pega el texto del PDF y, si trae el nombre de un mueble, se desbloquea solo */
  $('#btn-upload-text').addEventListener('click', () => {
    modal('Agregar en texto', `<textarea class="auth-input" id="tx-in" rows="8" placeholder="Pega aquí el texto"></textarea>
      <p class="alert-bad" id="tx-err" role="alert"></p>
      <p class="alert-ok" id="tx-ok-msg" role="status"></p>
      <div class="modal-actions"><button type="button" class="soft-back-btn" id="tx-no">Cerrar</button><button type="button" class="soft-back-btn hidden" id="tx-go">Ver catálogo</button><button type="button" class="btn-bright-blue" id="tx-ok">Agregar</button></div>`);
    $('#tx-no').onclick = cerrar;
    $('#tx-go').onclick = () => { cerrar(); $('.nav-item[data-view="view-catalogo"]').click(); };
    $('#tx-ok').onclick = () => {
      const texto = $('#tx-in').value.trim();
      $('#tx-err').textContent = ''; $('#tx-ok-msg').textContent = ''; $('#tx-go').classList.add('hidden');
      if (!texto) { $('#tx-err').textContent = 'Pega algo de texto para agregarlo.'; return; }
      const det = window.EZDesbloqueo ? window.EZDesbloqueo.registrar(texto, '') : { detectados: [], nuevos: [] };
      if (!det.detectados.length) { $('#tx-err').textContent = 'No encontramos el nombre de ningún mueble en ese texto. Revisa que incluya el título del manual.'; return; }
      $('#tx-ok-msg').textContent = det.nuevos.length
        ? 'Mueble generado: ' + det.nuevos.map(d => d.nombre).join(', ') + '. Ya está en tu catálogo y en Proyectos.'
        : 'Ese mueble ya estaba generado: ' + det.detectados.map(d => d.nombre).join(', ') + '.';
      $('#tx-go').classList.remove('hidden');
      $('#tx-in').value = '';
      refrescar();
    };
  });
});
