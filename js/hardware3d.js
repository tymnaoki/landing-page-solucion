/* =========================================================
   SCRIPT PARA RESTAURAR 3D EN "HERRAJES ALTERNATIVOS" Y "PIEZAS Y HERRAJES"
========================================================= */
(function () {
  'use strict';

  function ensureHerrajes3DUI() {
    const sec = document.getElementById('view-herrajes');
    const grid = document.getElementById('herrajes-cards-grid');
    if (!sec || !grid) return;

    // 1. Agregar stage 3D a cada tarjeta de herraje
    grid.querySelectorAll('article.surface-card').forEach((card, i) => {
      if (!card.querySelector('.hw-3d-stage')) {
        const stage = document.createElement('div');
        stage.className = 'hw-3d-stage';
        stage.innerHTML = `<span class="hw-dim-tag">Vista 3D #${i + 1}</span>`;
        card.insertBefore(stage, card.firstChild);
      }
      card.classList.add('hw-card-selectable');
    });

    // 2. Agregar comparador 3D con dos selects si no existe
    if (!document.getElementById('hw-3d-comparator-box')) {
      const banner = document.getElementById('herrajes-security-banner');
      const box = document.createElement('div');
      box.id = 'hw-3d-comparator-box';
      box.className = 'surface-card';
      box.style.marginTop = '1rem';
      box.innerHTML = `
        <h3>Comparador 3D de herrajes</h3>
        <div class="hw-compare-row">
          <select id="cmp-hw-left" aria-label="Herraje izquierdo">
            <option value="tornillo">Tornillo / Perno</option>
            <option value="escuadra">Escuadra / Platina</option>
            <option value="tarugo">Tarugo / Pin / Minifix</option>
          </select>
          <select id="cmp-hw-right" aria-label="Herraje derecho">
            <option value="escuadra">Escuadra / Platina</option>
            <option value="tornillo">Tornillo / Perno</option>
            <option value="tarugo">Tarugo / Pin / Minifix</option>
          </select>
        </div>
        <div class="hw-compare-stage"></div>
      `;
      if (banner && banner.parentNode) {
        banner.parentNode.insertBefore(box, banner);
      } else {
        sec.appendChild(box);
      }
    }
  }

  function ensurePiezas3DUI() {
    const sec = document.getElementById('view-piezas');
    if (!sec) return;

    const cards = sec.querySelectorAll('.part-card');
    cards.forEach((card) => {
      if (!card.querySelector('.part-thumb')) {
        const thumb = document.createElement('div');
        thumb.className = 'part-thumb';
        card.insertBefore(thumb, card.firstChild);
      }
    });

    if (cards.length > 0 && !sec.querySelector('.part-detail-stage')) {
      const detailCard = document.createElement('div');
      detailCard.className = 'surface-card';
      detailCard.style.marginTop = '1rem';
      detailCard.innerHTML = `
        <h3>Vista 3D detallada de pieza</h3>
        <div class="part-detail-stage"></div>
      `;
      sec.insertBefore(detailCard, cards[0].parentElement.nextSibling);
    }
  }

  function syncBoth3DViews() {
    ensureHerrajes3DUI();
    ensurePiezas3DUI();
    window.dispatchEvent(new Event('resize'));
  }

  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(syncBoth3DViews, 180);
  });

  document.addEventListener('ez:view', (e) => {
    if (e.detail?.viewId === 'view-herrajes' || e.detail?.viewId === 'view-piezas') {
      setTimeout(syncBoth3DViews, 80);
    }
  });

  document.addEventListener('ez:mueble', () => {
    setTimeout(syncBoth3DViews, 80);
  });

  document.addEventListener('click', (e) => {
    if (
      e.target.closest('#herrajes-tabs-row button') ||
      e.target.closest('[data-view="view-herrajes"]') ||
      e.target.closest('[data-view="view-piezas"]')
    ) {
      setTimeout(syncBoth3DViews, 90);
    }
  });
})();
