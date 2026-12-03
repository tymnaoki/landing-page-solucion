/* =========================================================
   EZASSEMBLY - CHAT DE IA PARA PASOS DE ENSAMBLAJE
   (Disponible desde el boton "IA" en Guia 3D y en la pestana IA)
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  function getActiveMueble() {
    const app = window.EZ_APP;
    if (!app) return null;
    return app.MUEBLES_DB[app.state.currentMuebleId] || null;
  }

  function answerQuestion(question) {
    const app = window.EZ_APP;
    const m = getActiveMueble();
    const extra = window.EZ_EXTRAS?.EXTRA_DATA?.[m?.id];
    if (!m) return 'Primero selecciona o desbloquea un mueble.';

    const q = (question || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const stepIdx = app.state.currentStepIndex;

    const numMatch = q.match(/paso\s*(\d+)/);
    if (numMatch) {
      const n = Number(numMatch[1]);
      if (n >= 1 && n <= m.pasos.length) {
        return `Paso ${n} de ${m.pasos.length} (${m.nombre}): ${m.pasos[n - 1]}`;
      }
      return `${m.nombre} tiene ${m.pasos.length} pasos en total (del 1 al ${m.pasos.length}).`;
    }

    if (q.includes('actual') || q.includes('este paso') || q.includes('que hago')) {
      return `Estás en el Paso ${stepIdx + 1} de ${m.pasos.length}: ${m.pasos[stepIdx]}`;
    }

    if (q.includes('siguiente') || q.includes('despues')) {
      if (stepIdx + 1 < m.pasos.length) {
        return `El siguiente es el Paso ${stepIdx + 2}: ${m.pasos[stepIdx + 1]}`;
      }
      return `Ya estás en el último paso (${m.pasos.length}) de ${m.nombre}.`;
    }

    if (q.includes('todos') || q.includes('resumen') || q.includes('lista')) {
      return m.pasos.map((p, i) => `Paso ${i + 1}: ${p}`).join(' | ');
    }

    if (q.includes('herramienta')) {
      const list = extra?.herramientas?.join(', ') || 'destornillador Phillips y llave Allen';
      return `Herramientas para ${m.nombre}: ${list}.`;
    }

    if (q.includes('herraje') || q.includes('tornillo') || q.includes('perno') || q.includes('pieza')) {
      const list = extra?.piezas?.map(p => `${p.cod} ${p.nombre} (${p.cant})`).join(', ') || m.herrajesResumen;
      return `Piezas y herrajes de ${m.nombre}: ${list}.`;
    }

    if (q.includes('medida') || q.includes('dimension') || q.includes('alto') || q.includes('ancho')) {
      return `Dimensiones de ${m.nombre}: Alto ${m.alto}, Ancho ${m.ancho}, Fondo ${m.fondo}. Tiempo estimado: ${m.tiempo}.`;
    }

    return `Para ${m.nombre} (Paso ${stepIdx + 1}/${m.pasos.length}: "${m.pasos[stepIdx]}"), puedes preguntarme por cualquier paso (ej. "paso 3"), herramientas, herrajes o medidas.`;
  }

  function renderChatWidget(container) {
    if (!container) return;
    const m = getActiveMueble();
    const intro = m
      ? `Hola, soy tu asistente IA de EZASSEMBLY. Estás viendo "${m.nombre}" (${m.pasos.length} pasos). ¿Qué duda tienes sobre el armado?`
      : 'Hola, soy tu asistente IA. Selecciona un mueble y pregúntame por sus pasos.';

    container.innerHTML = `
      <div class="ia-chat-box">
        <div class="ia-messages" data-ia-log>
          <div class="ia-msg bot">${intro}</div>
        </div>
        <div class="ia-chips">
          <button type="button" class="ia-chip" data-q="¿Qué hago en este paso?">¿Qué hago en este paso?</button>
          <button type="button" class="ia-chip" data-q="¿Cuál es el siguiente paso?">Siguiente paso</button>
          <button type="button" class="ia-chip" data-q="¿Qué herramientas necesito?">Herramientas</button>
          <button type="button" class="ia-chip" data-q="Dame todos los pasos">Todos los pasos</button>
        </div>
        <form class="ia-form" data-ia-form>
          <input type="text" placeholder="Escribe tu pregunta sobre los pasos..." required />
          <button type="submit" class="btn-bright-blue">Enviar</button>
        </form>
      </div>
    `;

    const log = container.querySelector('[data-ia-log]');
    const form = container.querySelector('[data-ia-form]');
    const input = form.querySelector('input');

    const ask = (text) => {
      const clean = text.trim();
      if (!clean) return;
      const uDiv = document.createElement('div');
      uDiv.className = 'ia-msg user';
      uDiv.textContent = clean;
      log.appendChild(uDiv);

      const bDiv = document.createElement('div');
      bDiv.className = 'ia-msg bot';
      bDiv.textContent = answerQuestion(clean);
      log.appendChild(bDiv);
      log.scrollTop = log.scrollHeight;
    };

    form.addEventListener('submit', e => {
      e.preventDefault();
      ask(input.value);
      input.value = '';
    });

    container.querySelectorAll('.ia-chip').forEach(chip => {
      chip.addEventListener('click', () => ask(chip.dataset.q));
    });
  }

  // Boton "IA" dentro de Guia 3D abre el chat en ventana modal
  document.getElementById('btn-ia')?.addEventListener('click', () => {
    const app = window.EZ_APP;
    if (!app) return;
    const m = getActiveMueble();
    app.openModal(`ASISTENTE IA - ${m?.nombre || 'Guía 3D'}`, '<div id="ia-modal-chat"></div>');
    setTimeout(() => renderChatWidget(document.getElementById('ia-modal-chat')), 20);
  });

  // Renderizar chat en la vista IA y actualizar cuando cambia de mueble o vista
  const pageChat = document.getElementById('ia-page-chat');
  renderChatWidget(pageChat);

  document.addEventListener('ez:mueble', () => renderChatWidget(pageChat));
  document.addEventListener('ez:view', (e) => {
    if (e.detail.viewId === 'view-ia') renderChatWidget(pageChat);
  });

  window.EZ_IA = { renderChatWidget, answerQuestion };
});
