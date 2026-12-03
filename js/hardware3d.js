/* =========================================================
   EZASSEMBLY - VISOR 3D DE HERRAJES Y COMPARADOR 3D
========================================================= */
(function () {
  const miniRenderers = [];
  let compareScene, compareCamera, compareRenderer, compareGroup, compareContainer;
  let cmpYaw = 0.55, cmpPitch = 0.42, cmpDist = 4.6, cmpDragging = false, prevX = 0, prevY = 0;

  function getStageSize(el, fallbackW, fallbackH) {
    if (!el) return { w: fallbackW, h: fallbackH };
    const rect = el.getBoundingClientRect();
    let w = Math.round(rect.width) || el.clientWidth || 0;
    let h = Math.round(rect.height) || el.clientHeight || 0;
    if (w < 30) {
      const parentW = el.parentElement ? el.parentElement.clientWidth : 0;
      w = parentW > 40 ? parentW : (window.innerWidth <= 768 ? Math.max(220, window.innerWidth - 64) : fallbackW);
    }
    if (h < 30) {
      h = fallbackH;
    }
    return { w, h };
  }

  function ensureHardwareContainers() {
    const viewHw = document.getElementById("view-herrajes");
    const gridHw = document.getElementById("herrajes-cards-grid");
    if (viewHw && gridHw) {
      gridHw.querySelectorAll("article.surface-card").forEach((card, idx) => {
        card.classList.add("hw-card-selectable");
        if (!card.querySelector(".hw-3d-stage")) {
          const stage = document.createElement("div");
          stage.className = "hw-3d-stage";
          stage.innerHTML = `<span class="hw-dim-tag">3D #${idx + 1}</span>`;
          card.insertBefore(stage, card.firstChild);
        }
      });

      if (!document.getElementById("hw-compare-card")) {
        const banner = document.getElementById("herrajes-security-banner");
        const cmpCard = document.createElement("div");
        cmpCard.id = "hw-compare-card";
        cmpCard.className = "surface-card";
        cmpCard.style.marginTop = "1rem";
        cmpCard.innerHTML = `
          <h3>Comparador 3D de herrajes</h3>
          <div class="hw-compare-row">
            <select aria-label="Herraje izquierdo">
              <option value="tornillo">Tornillo / Perno</option>
              <option value="escuadra">Escuadra / Platina</option>
              <option value="tarugo">Tarugo / Pin / Minifix</option>
            </select>
            <select aria-label="Herraje derecho">
              <option value="escuadra">Escuadra / Platina</option>
              <option value="tornillo">Tornillo / Perno</option>
              <option value="tarugo">Tarugo / Pin / Minifix</option>
            </select>
          </div>
          <div class="hw-compare-stage"></div>
        `;
        if (banner && banner.parentNode) {
          banner.parentNode.insertBefore(cmpCard, banner);
        } else {
          viewHw.appendChild(cmpCard);
        }
      }
    }

    const viewPiezas = document.getElementById("view-piezas");
    if (viewPiezas) {
      const partCards = viewPiezas.querySelectorAll(".part-card");
      partCards.forEach((card) => {
        if (!card.querySelector(".part-thumb")) {
          const thumb = document.createElement("div");
          thumb.className = "part-thumb";
          card.insertBefore(thumb, card.firstChild);
        }
      });

      const partsGrid = viewPiezas.querySelector(".parts-grid");
      if (partsGrid && !viewPiezas.querySelector(".part-detail-stage")) {
        const detailBox = document.createElement("div");
        detailBox.className = "surface-card";
        detailBox.style.marginTop = "1rem";
        detailBox.innerHTML = `
          <h3>Vista 3D de detalle</h3>
          <div class="part-detail-stage"></div>
        `;
        partsGrid.parentNode.insertBefore(detailBox, partsGrid.nextSibling);
      }
    }
  }

  function buildHardwareMesh(kind, colorHex, scaleFactor) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex || 0x8d5b4c,
      roughness: 0.45,
      metalness: 0.2
    });
    const k = (kind || "").toLowerCase();

    if (k.includes("tornillo") || k.includes("perno")) {
      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.22, 20), mat);
      head.position.y = 0.55;
      g.add(head);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 1.15, 16), mat);
      shaft.position.y = -0.12;
      g.add(shaft);
    } else if (k.includes("escuadra") || k.includes("platina")) {
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.45), mat);
      a.position.set(0.22, 0, 0);
      g.add(a);

      const b = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.9, 0.45), mat);
      b.position.set(-0.16, 0.38, 0);
      g.add(b);
    } else {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.45, 24), mat);
      body.position.y = 0.05;
      g.add(body);
    }

    g.scale.setScalar(scaleFactor || 1);
    return g;
  }

  function cleanBrokenImages(container) {
    if (!container) return;
    container.querySelectorAll("img, .img-slot-box").forEach((img) => {
      if (!img.getAttribute("src") || !img.complete || img.naturalWidth === 0) {
        img.remove();
      }
    });
  }

  function renderMiniStages() {
    if (typeof THREE === "undefined") return;
    ensureHardwareContainers();
    cleanBrokenImages(document.getElementById("view-herrajes"));
    cleanBrokenImages(document.getElementById("view-piezas"));

    while (miniRenderers.length > 0) {
      const item = miniRenderers.pop();
      try {
        if (item.renderer && item.renderer.domElement && item.renderer.domElement.parentNode) {
          item.renderer.domElement.parentNode.removeChild(item.renderer.domElement);
        }
        if (item.renderer && typeof item.renderer.dispose === "function") {
          item.renderer.dispose();
        }
      } catch (_) {}
    }

    const stages = document.querySelectorAll("#view-herrajes .hw-3d-stage, #view-piezas .part-thumb");
    stages.forEach((stage, idx) => {
      stage.querySelectorAll("img, .img-slot-box, canvas").forEach((n) => n.remove());

      const { w, h } = getStageSize(stage, 240, 140);
      const sc = new THREE.Scene();
      sc.background = new THREE.Color(0xf1f5f9);

      const cam = new THREE.PerspectiveCamera(40, w / h, 0.1, 50);
      cam.position.set(1.4, 1.25, 2.2);
      cam.lookAt(0, 0.1, 0);

      const ren = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      ren.setSize(w, h, false);
      ren.domElement.style.width = "100%";
      ren.domElement.style.height = "100%";
      ren.domElement.style.display = "block";
      stage.insertBefore(ren.domElement, stage.firstChild);

      sc.add(new THREE.AmbientLight(0xffffff, 0.85));
      const dl = new THREE.DirectionalLight(0xffffff, 0.75);
      dl.position.set(2, 4, 3);
      sc.add(dl);

      const card = stage.closest(".surface-card, .catalog-item-card, .part-card") || stage.parentElement;
      const titleText = card ? card.textContent : "";
      const colors = [0x8d5b4c, 0x8d5b4c, 0x1e293b];
      const mesh = buildHardwareMesh(titleText, colors[idx % colors.length], 1.0);
      sc.add(mesh);

      ren.render(sc, cam);
      miniRenderers.push({ renderer: ren, scene: sc, camera: cam, mesh });
    });
  }

  function updateCompareCamera() {
    if (!compareCamera) return;
    const d = window.innerWidth <= 768 ? 5.5 : cmpDist;
    compareCamera.position.x = d * Math.sin(cmpYaw) * Math.cos(cmpPitch);
    compareCamera.position.y = Math.max(0.8, d * Math.sin(cmpPitch));
    compareCamera.position.z = d * Math.cos(cmpYaw) * Math.cos(cmpPitch);
    compareCamera.lookAt(0, 0.05, 0);
  }

  function rebuildCompareItems() {
    if (!compareGroup || typeof THREE === "undefined") return;
    while (compareGroup.children.length > 0) {
      compareGroup.remove(compareGroup.children[0]);
    }

    const selects = document.querySelectorAll("#view-herrajes select");
    const leftVal = selects[0] ? selects[0].value : "pin";
    const rightVal = selects[1] ? selects[1].value : "soporte";

    const leftMesh = buildHardwareMesh(leftVal, 0x8d5b4c, 1.0);
    leftMesh.position.set(-0.95, 0, 0);
    compareGroup.add(leftMesh);

    const rightMesh = buildHardwareMesh(rightVal, 0x8d5b4c, 1.0);
    rightMesh.position.set(0.95, 0, 0);
    compareGroup.add(rightMesh);
  }

  function initOrResizeCompareStage() {
    if (typeof THREE === "undefined") return;
    ensureHardwareContainers();
    const stage = document.querySelector("#view-herrajes .hw-compare-stage, #view-piezas .part-detail-stage");
    if (!stage) return;

    cleanBrokenImages(stage);
    const { w, h } = getStageSize(stage, 480, 260);

    if (!compareRenderer || compareContainer !== stage) {
      compareContainer = stage;
      stage.querySelectorAll("canvas").forEach((c) => c.remove());

      compareScene = new THREE.Scene();
      compareScene.background = new THREE.Color(0xf8fafc);

      compareCamera = new THREE.PerspectiveCamera(42, w / h, 0.1, 60);
      updateCompareCamera();

      compareRenderer = new THREE.WebGLRenderer({ antialias: true });
      compareRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      compareRenderer.setSize(w, h, false);
      compareRenderer.domElement.style.width = "100%";
      compareRenderer.domElement.style.height = "100%";
      compareRenderer.domElement.style.display = "block";
      stage.insertBefore(compareRenderer.domElement, stage.firstChild);

      compareScene.add(new THREE.AmbientLight(0xffffff, 0.85));
      const dir = new THREE.DirectionalLight(0xffffff, 0.8);
      dir.position.set(3, 6, 4);
      compareScene.add(dir);

      const grid = new THREE.GridHelper(5, 10, 0xcbd5e1, 0xe2e8f0);
      grid.position.y = -0.55;
      compareScene.add(grid);

      compareGroup = new THREE.Group();
      compareScene.add(compareGroup);

      rebuildCompareItems();

      const dom = compareRenderer.domElement;
      dom.addEventListener("pointerdown", (e) => {
        cmpDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        try { dom.setPointerCapture(e.pointerId); } catch (_) {}
      });
      dom.addEventListener("pointermove", (e) => {
        if (!cmpDragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        cmpYaw -= dx * 0.012;
        cmpPitch = Math.max(0.15, Math.min(1.15, cmpPitch + dy * 0.01));
        updateCompareCamera();
      });
      const stopCmp = () => { cmpDragging = false; };
      dom.addEventListener("pointerup", stopCmp);
      dom.addEventListener("pointercancel", stopCmp);
    } else {
      compareCamera.aspect = w / h;
      compareCamera.updateProjectionMatrix();
      compareRenderer.setSize(w, h, false);
      updateCompareCamera();
    }
  }

  function refreshAllHardware3D() {
    renderMiniStages();
    initOrResizeCompareStage();
  }

  function animateHardware() {
    requestAnimationFrame(animateHardware);
    if (compareRenderer && compareScene && compareCamera) {
      compareRenderer.render(compareScene, compareCamera);
    }
  }

  document.addEventListener("click", (e) => {
    if (
      e.target.closest("[data-view='view-herrajes']") ||
      e.target.closest("[data-view='view-piezas']") ||
      e.target.closest("#herrajes-tabs-row button") ||
      e.target.closest(".hw-card-selectable")
    ) {
      setTimeout(refreshAllHardware3D, 80);
      setTimeout(refreshAllHardware3D, 250);
    }
  });

  document.addEventListener("ez:view", (e) => {
    if (e.detail?.viewId === "view-herrajes" || e.detail?.viewId === "view-piezas") {
      setTimeout(refreshAllHardware3D, 80);
      setTimeout(refreshAllHardware3D, 250);
    }
  });

  document.addEventListener("ez:mueble", () => {
    setTimeout(refreshAllHardware3D, 100);
  });

  document.addEventListener("change", (e) => {
    if (e.target.closest("#view-herrajes select")) {
      rebuildCompareItems();
    }
  });

  window.addEventListener("resize", () => setTimeout(refreshAllHardware3D, 100));

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setTimeout(refreshAllHardware3D, 160);
      animateHardware();
    });
  } else {
    setTimeout(refreshAllHardware3D, 160);
    animateHardware();
  }
})();
