/* =========================================================
   EZASSEMBLY - AMBIENTE 3D DE REALIDAD AUMENTADA 
========================================================= */
(function () {
  const ROOM_ID = "room-box";
  let scene, camera, renderer, roomGroup, itemsGroup, floorMesh, wallMesh, selectedItem = null;
  let isDraggingItem = false, isOrbiting = false, prevX = 0, prevY = 0;
  let camYaw = 0.0, camPitch = 0.48, camDist = 8.4;
  let currentEnv = "estudio";
  let containerEl, statusPillEl, resizeObserver;

  const ENV_CONFIG = {
    estudio: { label: "Sala de estudio", bg: 0xeef4fb, floor: 0xd6b48c, wall: 0xf8fafc, accent: 0x0077ff },
    sala: { label: "Sala", bg: 0xf1f5f9, floor: 0xc29b6b, wall: 0xf1f5f9, accent: 0x0ea5e9 },
    habitacion: { label: "Habitación", bg: 0xeff6ff, floor: 0xd8be9d, wall: 0xe2e8f0, accent: 0x6366f1 },
    cocina: { label: "Cocina", bg: 0xf8fafc, floor: 0xcbd5e1, wall: 0xffffff, accent: 0x0284c7 }
  };

  function getRoomSize(el) {
    if (!el) return { w: 480, h: 320 };
    const rect = el.getBoundingClientRect();
    let w = Math.round(rect.width) || el.clientWidth || 0;
    let h = Math.round(rect.height) || el.clientHeight || 0;
    if (w < 40) {
      const parentW = el.parentElement ? el.parentElement.clientWidth : 0;
      w = parentW > 60 ? parentW : (window.innerWidth <= 768 ? Math.max(260, window.innerWidth - 48) : 480);
    }
    if (h < 40) {
      h = window.innerWidth <= 768 ? 270 : 380;
    }
    return { w, h };
  }

  function resizeRoomRenderer() {
    if (!renderer || !camera || !containerEl) return;
    const { w, h } = getRoomSize(containerEl);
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
    updateRoomCamera();
  }

  function initRoom3D() {
    containerEl = document.getElementById(ROOM_ID);
    if (!containerEl || typeof THREE === "undefined") return;

    containerEl.querySelectorAll("img, .img-slot-box, canvas, .ar-hud-bar").forEach((n) => n.remove());

    const { w, h } = getRoomSize(containerEl);
    scene = new THREE.Scene();
    scene.background = new THREE.Color(ENV_CONFIG[currentEnv].bg);

    camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 100);
    updateRoomCamera();

    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "default" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    containerEl.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.82);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.82);
    dirLight.position.set(4, 8, 6);
    scene.add(dirLight);

    roomGroup = new THREE.Group();
    itemsGroup = new THREE.Group();
    scene.add(roomGroup);
    scene.add(itemsGroup);

    buildEnvironment(currentEnv);
    populateDefaultItems();
    buildUIControls();
    bindRoomEvents();

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => resizeRoomRenderer());
      resizeObserver.observe(containerEl);
    }

    animateRoom();
  }

  function buildEnvironment(envKey) {
    currentEnv = ENV_CONFIG[envKey] ? envKey : "estudio";
    const cfg = ENV_CONFIG[currentEnv];
    if (scene) scene.background = new THREE.Color(cfg.bg);

    while (roomGroup.children.length > 0) {
      roomGroup.remove(roomGroup.children[0]);
    }

    floorMesh = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.14, 5.6),
      new THREE.MeshStandardMaterial({ color: cfg.floor, roughness: 0.75 })
    );
    floorMesh.position.y = -1.2;
    roomGroup.add(floorMesh);

    const grid = new THREE.GridHelper(5.6, 14, 0x94a3b8, 0xcbd5e1);
    grid.position.y = -1.12;
    roomGroup.add(grid);

    wallMesh = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 2.5, 0.14),
      new THREE.MeshStandardMaterial({ color: cfg.wall, roughness: 0.9 })
    );
    wallMesh.position.set(0, 0.1, -2.73);
    roomGroup.add(wallMesh);

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 2.5, 5.6),
      new THREE.MeshStandardMaterial({ color: cfg.wall, roughness: 0.9 })
    );
    leftWall.position.set(-2.73, 0.1, 0);
    roomGroup.add(leftWall);

    if (statusPillEl) {
      statusPillEl.textContent = "Ambiente: " + cfg.label + " · Toca un objeto";
    }
  }

  function createObjectMesh(type) {
    const g = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0xd4a373, roughness: 0.65 });
    const darkWood = new THREE.MeshStandardMaterial({ color: 0x7c4d32, roughness: 0.65 });
    const accent = new THREE.MeshStandardMaterial({ color: 0x0077ff, roughness: 0.4 });
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.25 });

    const add = (w, h, d, x, y, z, mat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.userData.itemRoot = g;
      g.add(m);
      return m;
    };

    if (type === "estante") {
      add(1.05, 1.55, 0.42, 0, -0.35, 0, wood);
      add(0.95, 0.05, 0.4, 0, -0.5, 0.02, darkWood);
      add(0.95, 0.05, 0.4, 0, 0.05, 0.02, darkWood);
    } else if (type === "comoda") {
      add(1.3, 0.95, 0.5, 0, -0.65, 0, wood);
      add(1.2, 0.22, 0.04, 0, -0.45, 0.26, darkWood);
      add(1.2, 0.22, 0.04, 0, -0.85, 0.26, darkWood);
    } else if (type === "silla") {
      add(0.55, 0.08, 0.55, 0, -0.68, 0, darkWood);
      add(0.55, 0.62, 0.08, 0, -0.35, -0.23, darkWood);
      [[-0.22, -0.92, -0.22], [0.22, -0.92, -0.22], [-0.22, -0.92, 0.22], [0.22, -0.92, 0.22]].forEach((p) => {
        add(0.06, 0.45, 0.06, p[0], p[1], p[2], accent);
      });
    } else if (type === "lampara") {
      add(0.28, 0.06, 0.28, 0, -1.09, 0, darkWood);
      add(0.06, 0.9, 0.06, 0, -0.65, 0, darkWood);
      add(0.42, 0.26, 0.42, 0, -0.15, 0, lampMat);
    } else if (type === "planta") {
      add(0.36, 0.36, 0.36, 0, -0.94, 0, darkWood);
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.7 });
      const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), leafMat);
      crown.position.set(0, -0.42, 0);
      crown.userData.itemRoot = g;
      g.add(crown);
    } else if (type === "televisor") {
      add(1.25, 0.72, 0.08, 0, -0.48, 0, new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3 }));
      add(0.4, 0.05, 0.25, 0, -1.1, 0, darkWood);
      add(0.08, 0.3, 0.08, 0, -0.95, 0, darkWood);
    } else {
      add(1.5, 0.08, 0.8, 0, -0.48, 0, wood);
      add(0.08, 1.25, 0.72, -0.68, -0.5, 0, darkWood);
      add(0.08, 1.25, 0.72, 0.68, -0.5, 0, darkWood);
    }

    g.userData.type = type;
    return g;
  }

  function populateDefaultItems() {
    while (itemsGroup.children.length > 0) {
      itemsGroup.remove(itemsGroup.children[0]);
    }
    const desk = createObjectMesh("escritorio");
    desk.position.set(-0.45, 0, -0.35);
    itemsGroup.add(desk);

    const lamp = createObjectMesh("lampara");
    lamp.position.set(0.85, 0, 0.35);
    itemsGroup.add(lamp);

    selectItem(desk);
  }

  function selectItem(obj) {
    selectedItem = obj || null;
    if (statusPillEl && selectedItem) {
      statusPillEl.textContent = "Seleccionado: " + (selectedItem.userData.type || "Mueble");
    }
  }

  function buildUIControls() {
    const viewAr = document.getElementById("view-ar");
    if (!viewAr || !containerEl) return;

    const card = containerEl.closest(".surface-card");
    if (!card) return;

    if (!document.getElementById("ar-env-toolbar")) {
      const bar = document.createElement("div");
      bar.id = "ar-env-toolbar";
      bar.className = "ar-toolbar";
      bar.innerHTML = `
        <div class="ar-env-tabs">
          <button type="button" class="ar-env-btn active" data-env="estudio">Sala de estudio</button>
          <button type="button" class="ar-env-btn" data-env="sala">Sala</button>
          <button type="button" class="ar-env-btn" data-env="habitacion">Habitación</button>
          <button type="button" class="ar-env-btn" data-env="cocina">Cocina</button>
        </div>
        <button type="button" class="ar-bg-toggle" id="btn-ar-orbit-mode">Girar vista</button>
      `;
      card.insertBefore(bar, containerEl);
    }

    if (!document.getElementById("ar-hud-overlay")) {
      const hud = document.createElement("div");
      hud.id = "ar-hud-overlay";
      hud.className = "ar-hud-bar";
      hud.innerHTML = `
        <span class="room-pill" id="ar-status-pill">Ambiente: Sala de estudio</span>
        <div class="ar-sel-actions">
          <button type="button" class="ar-mini-btn" id="btn-ar-rot-left">↺</button>
          <button type="button" class="ar-mini-btn" id="btn-ar-rot-right">↻</button>
          <button type="button" class="ar-mini-btn danger" id="btn-ar-del">✕</button>
        </div>
      `;
      containerEl.appendChild(hud);
      statusPillEl = document.getElementById("ar-status-pill");
    }

    if (!document.getElementById("ar-object-dock")) {
      const dock = document.createElement("div");
      dock.id = "ar-object-dock";
      dock.className = "ar-dock";
      dock.innerHTML = `
        <p class="ar-dock-label">Toca un objeto para colocarlo en el ambiente 3D:</p>
        <div class="ar-dock-items">
          <button type="button" class="ar-chip" data-add="escritorio"><span class="ar-chip-swatch" style="background:#d4a373"></span>Escritorio</button>
          <button type="button" class="ar-chip" data-add="estante"><span class="ar-chip-swatch" style="background:#a47148"></span>Estante</button>
          <button type="button" class="ar-chip" data-add="comoda"><span class="ar-chip-swatch" style="background:#8b5e34"></span>Cómoda</button>
          <button type="button" class="ar-chip" data-add="silla"><span class="ar-chip-swatch" style="background:#0077ff"></span>Silla</button>
          <button type="button" class="ar-chip" data-add="lampara"><span class="ar-chip-swatch" style="background:#f59e0b"></span>Lámpara</button>
          <button type="button" class="ar-chip" data-add="planta"><span class="ar-chip-swatch" style="background:#16a34a"></span>Planta</button>
          <button type="button" class="ar-chip" data-add="televisor"><span class="ar-chip-swatch" style="background:#1e293b"></span>Televisor</button>
        </div>
      `;
      card.appendChild(dock);
    }
  }

  function updateRoomCamera() {
    if (!camera) return;
    const isMobile = window.innerWidth <= 768;
    const dist = isMobile ? 9.6 : camDist;
    const pitch = isMobile ? 0.52 : camPitch;
    const yaw = isMobile ? Math.max(-0.55, Math.min(0.55, camYaw)) : camYaw;
    camera.position.x = dist * Math.sin(yaw) * Math.cos(pitch);
    camera.position.y = Math.max(2.0, dist * Math.sin(pitch));
    camera.position.z = dist * Math.cos(yaw) * Math.cos(pitch);
    camera.lookAt(0, -0.45, 0);
  }

  function bindRoomEvents() {
    document.querySelectorAll(".ar-env-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".ar-env-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        buildEnvironment(btn.dataset.env);
      });
    });

    document.querySelectorAll("#ar-object-dock .ar-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const obj = createObjectMesh(chip.dataset.add);
        obj.position.set((Math.random() - 0.5) * 1.8, 0, (Math.random() - 0.5) * 1.4);
        itemsGroup.add(obj);
        selectItem(obj);
      });
    });

    const rotL = document.getElementById("btn-ar-rot-left");
    const rotR = document.getElementById("btn-ar-rot-right");
    const delBtn = document.getElementById("btn-ar-del");
    const orbitBtn = document.getElementById("btn-ar-orbit-mode");

    if (rotL) rotL.addEventListener("click", () => { if (selectedItem) selectedItem.rotation.y -= 0.35; });
    if (rotR) rotR.addEventListener("click", () => { if (selectedItem) selectedItem.rotation.y += 0.35; });
    if (delBtn) {
      delBtn.addEventListener("click", () => {
        if (selectedItem && itemsGroup.children.length > 1) {
          itemsGroup.remove(selectedItem);
          selectedItem = itemsGroup.children[0] || null;
          selectItem(selectedItem);
        }
      });
    }

    let orbitMode = false;
    if (orbitBtn) {
      orbitBtn.addEventListener("click", () => {
        orbitMode = !orbitMode;
        orbitBtn.classList.toggle("active", orbitMode);
        orbitBtn.textContent = orbitMode ? "Mover objeto" : "Girar vista";
      });
    }

    if (renderer && renderer.domElement) {
      const dom = renderer.domElement;
      const raycaster = new THREE.Raycaster();

      dom.addEventListener("pointerdown", (e) => {
        prevX = e.clientX;
        prevY = e.clientY;
        const rect = dom.getBoundingClientRect();
        const ndc = new THREE.Vector2(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -((e.clientY - rect.top) / rect.height) * 2 + 1
        );
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(itemsGroup.children, true);

        if (!orbitMode && hits.length > 0 && hits[0].object.userData.itemRoot) {
          selectItem(hits[0].object.userData.itemRoot);
          isDraggingItem = true;
          isOrbiting = false;
        } else {
          isOrbiting = true;
          isDraggingItem = false;
        }
        try { dom.setPointerCapture(e.pointerId); } catch (_) {}
      });

      dom.addEventListener("pointermove", (e) => {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;

        if (isDraggingItem && selectedItem) {
          selectedItem.position.x = Math.max(-2.1, Math.min(2.1, selectedItem.position.x + dx * 0.013));
          selectedItem.position.z = Math.max(-2.0, Math.min(2.0, selectedItem.position.z + dy * 0.013));
        } else if (isOrbiting) {
          camYaw = Math.max(-0.85, Math.min(0.85, camYaw - dx * 0.008));
          camPitch = Math.max(0.2, Math.min(1.05, camPitch + dy * 0.007));
          updateRoomCamera();
        }
      });

      const stopPtr = () => { isDraggingItem = false; isOrbiting = false; };
      dom.addEventListener("pointerup", stopPtr);
      dom.addEventListener("pointercancel", stopPtr);
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-view='view-ar']")) {
        setTimeout(resizeRoomRenderer, 60);
        setTimeout(resizeRoomRenderer, 220);
      }
    });

    window.addEventListener("resize", () => setTimeout(resizeRoomRenderer, 80));
  }

  function animateRoom() {
    requestAnimationFrame(animateRoom);
    if (!renderer || !scene || !camera) return;
    renderer.render(scene, camera);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(initRoom3D, 100));
  } else {
    setTimeout(initRoom3D, 100);
  }
})();
