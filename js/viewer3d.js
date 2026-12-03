/* =========================================================
   EZASSEMBLY - VISOR 3D INTERACTIVO 
========================================================= */
(function () {
  const BOX_ID = "model-3d-box";
  let scene, camera, renderer, rootGroup, furnitureGroup, highlightMesh;
  let isDragging = false, prevX = 0, prevY = 0;
  let rotX = 0.28, rotY = -0.52, zoomDist = 5.2;
  let autoRotate = false, wireMode = false, currentStepIdx = 0;
  let hudEl, containerEl, resizeObserver;

  function getBoxSize(el) {
    if (!el) return { w: 480, h: 360 };
    const rect = el.getBoundingClientRect();
    let w = Math.round(rect.width) || el.clientWidth || 0;
    let h = Math.round(rect.height) || el.clientHeight || 0;
    if (w < 40) {
      const parentW = el.parentElement ? el.parentElement.clientWidth : 0;
      w = parentW > 60 ? parentW : (window.innerWidth <= 768 ? Math.max(260, window.innerWidth - 48) : 480);
    }
    if (h < 40) {
      h = window.innerWidth <= 768 ? 290 : 380;
    }
    return { w, h };
  }

  function resizeRenderer() {
    if (!renderer || !camera || !containerEl) return;
    const { w, h } = getBoxSize(containerEl);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const cnv = renderer.domElement;
    if (cnv) {
      cnv.style.width = "100%";
      cnv.style.height = "100%";
      cnv.style.display = "block";
    }
  }

  function init3D() {
    containerEl = document.getElementById(BOX_ID);
    if (!containerEl || typeof THREE === "undefined") return;

    // Si ya existe un canvas creado por otro script, solo aseguremos su tamaño
    const existingCanvas = containerEl.querySelector("canvas");
    if (existingCanvas && !renderer) {
      existingCanvas.style.width = "100%";
      existingCanvas.style.height = "100%";
      existingCanvas.style.display = "block";
      return;
    }

    containerEl.querySelectorAll("img, .img-slot-box").forEach((n) => n.remove());

    const { w, h } = getBoxSize(containerEl);
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeef4fb);

    camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    updateCamera();

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "default" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    containerEl.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.35);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);

    const grid = new THREE.GridHelper(6, 12, 0xcbd5e1, 0xe2e8f0);
    grid.position.y = -1.15;
    scene.add(grid);

    rootGroup = new THREE.Group();
    furnitureGroup = new THREE.Group();
    rootGroup.add(furnitureGroup);
    scene.add(rootGroup);

    buildFurnitureById(getCurrentMuebleId());
    applyStepVisual(0);

    hudEl = containerEl.querySelector(".v3d-hud");
    if (!hudEl) {
      hudEl = document.createElement("div");
      hudEl.className = "v3d-hud";
      hudEl.textContent = "Arrastra para rotar · Rueda para zoom · Toca 360 o 3D";
      containerEl.appendChild(hudEl);
    }

    bindEvents();

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => resizeRenderer());
      resizeObserver.observe(containerEl);
    }

    animate();
  }

  function getCurrentMuebleId() {
    const activeCat = document.querySelector(".catalog-item-card.selected-mueble");
    if (activeCat && activeCat.dataset.mueble) return activeCat.dataset.mueble;
    const heading = document.getElementById("guia3d-main-heading");
    if (heading && heading.textContent.toLowerCase().includes("estante")) return "m2";
    if (heading && heading.textContent.toLowerCase().includes("mesa")) return "m3";
    if (heading && heading.textContent.toLowerCase().includes("cómoda")) return "m4";
    return "m1";
  }

  function makeMat(color, roughness = 0.65) {
    return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.08, wireframe: wireMode });
  }

  function addBox(group, w, h, d, x, y, z, mat, name) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.name = name || "";
    group.add(mesh);
    return mesh;
  }

  function buildFurnitureById(id) {
    if (!furnitureGroup || !rootGroup) return;
    while (furnitureGroup.children.length > 0) {
      furnitureGroup.remove(furnitureGroup.children[0]);
    }
    const wood = makeMat(0xd4a373);
    const darkWood = makeMat(0x8d5b4c);
    const metal = makeMat(0x334155, 0.35);

    if (id === "m2") {
      addBox(furnitureGroup, 1.5, 0.08, 0.65, 0, -1.05, 0, wood, "base");
      addBox(furnitureGroup, 1.5, 0.08, 0.65, 0, 1.05, 0, wood, "top");
      addBox(furnitureGroup, 0.08, 2.15, 0.65, -0.71, 0, 0, wood, "left");
      addBox(furnitureGroup, 0.08, 2.15, 0.65, 0.71, 0, 0, wood, "right");
      addBox(furnitureGroup, 1.36, 0.06, 0.6, 0, -0.35, 0, darkWood, "shelf1");
      addBox(furnitureGroup, 1.36, 0.06, 0.6, 0, 0.35, 0, darkWood, "shelf2");
    } else if (id === "m3") {
      addBox(furnitureGroup, 2.1, 0.1, 1.1, 0, -0.25, 0, wood, "top");
      [[-0.9, -0.7, -0.42], [0.9, -0.7, -0.42], [-0.9, -0.7, 0.42], [0.9, -0.7, 0.42]].forEach((p, i) => {
        addBox(furnitureGroup, 0.1, 0.82, 0.1, p[0], p[1], p[2], metal, "leg" + i);
      });
      addBox(furnitureGroup, 1.7, 0.05, 0.75, 0, -0.78, 0, darkWood, "lowerShelf");
    } else if (id === "m4") {
      addBox(furnitureGroup, 1.9, 1.35, 0.8, 0, -0.35, 0, wood, "body");
      [-0.42, 0.02, 0.46].forEach((yy, idx) => {
        addBox(furnitureGroup, 0.86, 0.34, 0.05, -0.45, yy, 0.41, darkWood, "drawerL" + idx);
        addBox(furnitureGroup, 0.86, 0.34, 0.05, 0.45, yy, 0.41, darkWood, "drawerR" + idx);
      });
    } else {
      addBox(furnitureGroup, 2.3, 0.1, 1.15, 0, 0.35, 0, wood, "top");
      addBox(furnitureGroup, 0.09, 1.45, 1.05, -1.02, -0.38, 0, darkWood, "left");
      addBox(furnitureGroup, 0.09, 1.45, 1.05, 1.02, -0.38, 0, darkWood, "right");
      addBox(furnitureGroup, 1.95, 0.08, 0.9, 0, -0.95, -0.05, metal, "stretcher");
      addBox(furnitureGroup, 0.75, 0.22, 0.85, 0.58, 0.18, 0, darkWood, "drawer");
    }

    const box3 = new THREE.Box3().setFromObject(furnitureGroup);
    const size = new THREE.Vector3();
    box3.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 2;
    const scale = 2.4 / maxDim;
    furnitureGroup.scale.setScalar(scale);

    const center = new THREE.Vector3();
    box3.getCenter(center);
    furnitureGroup.position.sub(center.multiplyScalar(scale));
    furnitureGroup.position.y += 0.08;

    if (highlightMesh) {
      rootGroup.remove(highlightMesh);
      highlightMesh = null;
    }
    const wireGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.5, 1.7, 1.3));
    highlightMesh = new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0x0077ff }));
    highlightMesh.position.copy(furnitureGroup.position);
    rootGroup.add(highlightMesh);
  }

  function applyStepVisual(stepIdx) {
    currentStepIdx = Math.max(0, stepIdx || 0);
    if (!furnitureGroup || !furnitureGroup.children.length) return;
    const parts = furnitureGroup.children;
    parts.forEach((child, i) => {
      const unlockedCount = Math.min(parts.length, currentStepIdx + 2);
      const visible = i < unlockedCount;
      child.visible = visible;
      if (visible && child.material && !child.material.wireframe) {
        const isCurrent = i === (currentStepIdx % parts.length);
        child.material.emissive = new THREE.Color(isCurrent ? 0x0077ff : 0x000000);
        child.material.emissiveIntensity = isCurrent ? 0.24 : 0;
      }
    });
  }

  function updateCamera() {
    if (!camera) return;
    camera.position.x = zoomDist * Math.sin(rotY) * Math.cos(rotX);
    camera.position.y = zoomDist * Math.sin(rotX);
    camera.position.z = zoomDist * Math.cos(rotY) * Math.cos(rotX);
    camera.lookAt(0, 0, 0);
  }

  function bindEvents() {
    if (!renderer || !renderer.domElement) return;
    const dom = renderer.domElement;

    dom.addEventListener("pointerdown", (e) => {
      isDragging = true;
      autoRotate = false;
      const rotBtn = document.getElementById("btn-rotate-3d");
      if (rotBtn) rotBtn.classList.remove("active");
      prevX = e.clientX;
      prevY = e.clientY;
      try { dom.setPointerCapture(e.pointerId); } catch (_) {}
    });

    dom.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      rotY += dx * 0.012;
      rotX = Math.max(-1.2, Math.min(1.2, rotX + dy * 0.012));
      updateCamera();
    });

    const stopDrag = () => { isDragging = false; };
    dom.addEventListener("pointerup", stopDrag);
    dom.addEventListener("pointercancel", stopDrag);

    dom.addEventListener("wheel", (e) => {
      e.preventDefault();
      zoomDist = Math.max(2.6, Math.min(9.5, zoomDist + e.deltaY * 0.004));
      updateCamera();
    }, { passive: false });

    const fitBtn = document.getElementById("btn-fit-view");
    if (fitBtn) {
      fitBtn.addEventListener("click", () => {
        rotX = 0.28; rotY = -0.52; zoomDist = 5.2; autoRotate = false;
        updateCamera();
        document.querySelectorAll("#view-guia3d .circle-tool").forEach((b) => b.classList.remove("active"));
        fitBtn.classList.add("active");
        if (hudEl) hudEl.textContent = "Vista centrada (FIT)";
      });
    }

    const prevBtn = document.getElementById("btn-prev-angle");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        autoRotate = false;
        rotY -= 0.45;
        updateCamera();
        if (hudEl) hudEl.textContent = "Rotación izquierda";
      });
    }

    const nextBtn = document.getElementById("btn-next-angle");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        autoRotate = false;
        rotY += 0.45;
        updateCamera();
        if (hudEl) hudEl.textContent = "Rotación derecha";
      });
    }

    const rot360Btn = document.getElementById("btn-rotate-3d");
    if (rot360Btn) {
      rot360Btn.addEventListener("click", () => {
        autoRotate = !autoRotate;
        rot360Btn.classList.toggle("active", autoRotate);
        if (hudEl) hudEl.textContent = autoRotate ? "Rotación 360° activa" : "Rotación 360° pausada";
      });
    }

    const wireBtn = document.getElementById("btn-toggle-wire");
    if (wireBtn) {
      wireBtn.addEventListener("click", () => {
        wireMode = !wireMode;
        wireBtn.classList.toggle("active", wireMode);
        buildFurnitureById(getCurrentMuebleId());
        applyStepVisual(currentStepIdx);
        if (hudEl) hudEl.textContent = wireMode ? "Modo estructura 3D / alambre" : "Modo sólido 3D";
      });
    }

    document.addEventListener("click", (e) => {
      const stepBtn = e.target.closest(".thumb-step-btn");
      if (stepBtn && stepBtn.dataset.step !== undefined) {
        applyStepVisual(parseInt(stepBtn.dataset.step, 10) || 0);
      }
      if (e.target.closest("[data-view='view-guia3d']")) {
        buildFurnitureById(getCurrentMuebleId());
        applyStepVisual(0);
        setTimeout(resizeRenderer, 60);
        setTimeout(resizeRenderer, 220);
      }
    });

    window.addEventListener("resize", () => setTimeout(resizeRenderer, 80));
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!renderer || !scene || !camera) return;
    if (autoRotate && !isDragging) {
      rotY += 0.015;
      updateCamera();
    }
    renderer.render(scene, camera);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(init3D, 90));
  } else {
    setTimeout(init3D, 90);
  }
})();
