/* =========================================================
   EZASSEMBLY - LOGICA PRINCIPAL Y SINCRONIZACION TOTAL
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ---------------------------------------------------------
     1. BASE DE DATOS DE MUEBLES (INSTRUCCIONES + HERRAJES PROPIOS)
  --------------------------------------------------------- */
  const MUEBLES_DB = {
    m1: {
      id: 'm1',
      nombre: 'Escritorio Nórdico',
      subtitulo: 'Estilo moderno - Madera melamina',
      tiempo: '45 minutos',
      dificultad: 'Media',
      herrajesResumen: 'Tornillos, tarugos, pernos',
      alto: '75 cm',
      ancho: '120 cm',
      fondo: '60 cm',
      imagen: '../assets/images/imagen10.png',
      imagenFallback: 'imagen10.png',
      pasos: [
        'Revision de tableros y herrajes: identifica el tablero principal, los 4 soportes de pata y los pernos de union.',
        'Insercion de tarugos de madera: coloca los tarugos en los cantos laterales de la estructura.',
        'Fijacion de soportes superiores: atornilla las platinas metalicas debajo del tablero.',
        'Ensamblaje de patas inclinadas: ajusta cada pata nordica con pernos Allen de 35 mm.',
        'Colocacion de travesano estabilizador: asegura la barra trasera para evitar balanceo.',
        'Nivelacion final y prueba: voltea el escritorio entre dos personas y verifica estabilidad.'
      ],
      herrajesDetalle: {
        Tornillos: {
          seguridad: 'Nivel de seguridad: Alto — Tornillo de rosca gruesa certificado para madera melamina de 18 mm.',
          items: [
            { nombre: 'Tornillo Spax 4.0 x 35 mm', badge: 'Compatible', dims: 'Diametro: 4 mm - Largo: 35 mm', uso: 'Fija platinas al tablero superior sin traspasar la melamina.' },
            { nombre: 'Tornillo Drywall 3.5 x 35 mm', badge: 'Alternativo', dims: 'Diametro: 3.5 mm - Largo: 35 mm', uso: 'Reemplazo temporal de paso fino para travesano inferior.' },
            { nombre: 'Tornillo Soberbio 5.0 x 40 mm', badge: 'Reforzado', dims: 'Diametro: 5 mm - Largo: 40 mm', uso: 'Mayor agarre estructural en uniones de carga lateral.' }
          ]
        },
        Tarugos: {
          seguridad: 'Nivel de seguridad: Alto — Tarugos estriados de madera haya para alineacion precisa de cantos.',
          items: [
            { nombre: 'Tarugo Madera Haya 8 x 30 mm', badge: 'Compatible', dims: 'Diametro: 8 mm - Largo: 30 mm', uso: 'Alinea el faldón trasero con los costados del escritorio.' },
            { nombre: 'Tarugo Estriado 8 x 35 mm', badge: 'Alternativo', dims: 'Diametro: 8 mm - Largo: 35 mm', uso: 'Mayor retencion de cola vinilica en perforaciones profundas.' },
            { nombre: 'Espiga Plastica 8 x 30 mm', badge: 'Alternativo', dims: 'Diametro: 8 mm - Largo: 30 mm', uso: 'Montaje rapido desmontable sin adhesivo.' }
          ]
        },
        Pernos: {
          seguridad: 'Nivel de seguridad: Muy Alto — Perno Allen con tuerca barril para patas inclinadas de carga.',
          items: [
            { nombre: 'Perno Allen M6 x 35 mm', badge: 'Compatible', dims: 'Rosca: M6 - Largo: 35 mm', uso: 'Sujeta cada pata nordica a la platina angular.' },
            { nombre: 'Perno Hexagonal M6 x 40 mm', badge: 'Alternativo', dims: 'Rosca: M6 - Largo: 40 mm', uso: 'Permite ajuste con llave espanola de 10 mm.' },
            { nombre: 'Perno Conico M6 x 35 mm', badge: 'Reforzado', dims: 'Rosca: M6 - Largo: 35 mm', uso: 'Evita aflojamiento por vibracion en pisos lisos.' }
          ]
        }
      }
    },
    m2: {
      id: 'm2',
      nombre: 'Estante Vertical',
      subtitulo: '5 niveles - Melamina roble natural',
      tiempo: '60 minutos',
      dificultad: 'Baja',
      herrajesResumen: 'Soportes de repisa, minifix, escuadras',
      alto: '180 cm',
      ancho: '65 cm',
      fondo: '30 cm',
      imagen: '../assets/images/imagen11.png',
      imagenFallback: 'imagen11.png',
      pasos: [
        'Verificacion de laterales altos: separa los paneles izquierdo y derecho de 180 cm.',
        'Instalacion de pernos minifix: enrosca los pernos en los agujeros avellanados de ambos laterales.',
        'Union de repisas fijas: acopla la base inferior, repisa central y tapa superior.',
        'Clavado de fondo trasero: cuadra el estante a 90 grados y fija el tablero posterior.',
        'Colocacion de soportes moviles: inserta los pines metalicos a la altura deseada.',
        'Anclaje antivuelco a pared: fija la escuadra superior al muro por seguridad.'
      ],
      herrajesDetalle: {
        'Soportes de repisa': {
          seguridad: 'Nivel de seguridad: Alto — Pines de acero niquelado soporta hasta 15 kg por balda.',
          items: [
            { nombre: 'Pin Metalico 5 mm con Tope', badge: 'Compatible', dims: 'Diametro: 5 mm - Largo: 16 mm', uso: 'Sostiene las repisas regulables del estante vertical.' },
            { nombre: 'Soporte Ventosa 5 mm', badge: 'Alternativo', dims: 'Diametro: 5 mm - Base goma', uso: 'Evita deslizamiento de repisas ligeras.' },
            { nombre: 'Escuadra Interna Acero 5 mm', badge: 'Reforzado', dims: 'Diametro: 5 mm - Ala 14 mm', uso: 'Recomendado si se colocaran libros pesados.' }
          ]
        },
        Minifix: {
          seguridad: 'Nivel de seguridad: Alto — Sistema excéntrico oculto de 15 mm para uniones limpias.',
          items: [
            { nombre: 'Caja Excentrica Minifix 15 mm', badge: 'Compatible', dims: 'Diametro: 15 mm - Prof: 12 mm', uso: 'Bloquea las repisas fijas estructurales.' },
            { nombre: 'Perno Minifix Acero 34 mm', badge: 'Compatible', dims: 'Largo: 34 mm - Rosca M6', uso: 'Vástago conector para paneles de 18 mm.' },
            { nombre: 'Conector Rafix 20 mm', badge: 'Alternativo', dims: 'Diametro: 20 mm - Encastre', uso: 'Alternativa de montaje vertical sin giro.' }
          ]
        },
        Escuadras: {
          seguridad: 'Nivel de seguridad: Muy Alto — Obligatorio en muebles mayores a 150 cm de altura.',
          items: [
            { nombre: 'Escuadra Antivuelco L 40x40 mm', badge: 'Compatible', dims: 'Ala: 40 mm - Acero 2 mm', uso: 'Ancla el estante vertical a la pared.' },
            { nombre: 'Correa Nylon Antivuelco', badge: 'Alternativo', dims: 'Largo: 180 mm - Carga 40 kg', uso: 'Permite separar ligeramente el estante para limpieza.' },
            { nombre: 'Angulo Reforzado Zincado 50 mm', badge: 'Reforzado', dims: 'Ala: 50 mm - Doble perforacion', uso: 'Fijacion maxima en muros de concreto o ladrillo.' }
          ]
        }
      }
    },
    m3: {
      id: 'm3',
      nombre: 'Mesa de Centro',
      subtitulo: 'Doble nivel - Acabado nogal calido',
      tiempo: '30 minutos',
      dificultad: 'Baja',
      herrajesResumen: 'Pernos Allen, tarugos, topes de goma',
      alto: '45 cm',
      ancho: '90 cm',
      fondo: '55 cm',
      imagen: '../assets/images/imagen12.png',
      imagenFallback: 'imagen12.png',
      pasos: [
        'Revision de cubiertas superior e inferior: protege ambas piezas sobre una manta.',
        'Montaje de columnas laterales: inserta tarugos en las cuatro patas cortas.',
        'Union de bandeja revistera inferior: fija la repisa baja con pernos Allen.',
        'Fijacion de tablero principal: acopla la cubierta superior sobre las columnas.',
        'Colocacion de tapatornillos y topes: cubre cabezas visibles y pega almohadillas en la base.'
      ],
      herrajesDetalle: {
        'Pernos Allen': {
          seguridad: 'Nivel de seguridad: Alto — Pernos de cabeza plana al ras para evitar enganches.',
          items: [
            { nombre: 'Perno Allen Cabeza Plana M6x40', badge: 'Compatible', dims: 'Rosca: M6 - Largo: 40 mm', uso: 'Une las patas con la cubierta principal y bandeja.' },
            { nombre: 'Perno Allen M6x45 mm', badge: 'Alternativo', dims: 'Rosca: M6 - Largo: 45 mm', uso: 'Compatible si se anade arandela de presion.' },
            { nombre: 'Tornillo Confirmar 7x50 mm', badge: 'Reforzado', dims: 'Diametro: 7 mm - Largo: 50 mm', uso: 'Union directa de alta rigidez en tableros gruesos.' }
          ]
        },
        Tarugos: {
          seguridad: 'Nivel de seguridad: Estandar — Guia de centrado para columnas de mesa baja.',
          items: [
            { nombre: 'Tarugo Madera 8 x 30 mm', badge: 'Compatible', dims: 'Diametro: 8 mm - Largo: 30 mm', uso: 'Evita rotacion de las patas durante el apriete.' },
            { nombre: 'Tarugo Madera 8 x 40 mm', badge: 'Alternativo', dims: 'Diametro: 8 mm - Largo: 40 mm', uso: 'Para perforaciones pasantes en columna.' }
          ]
        },
        'Topes de goma': {
          seguridad: 'Nivel de seguridad: Estandar — Protege pisos de madera, porcelanato y alfombra.',
          items: [
            { nombre: 'Almohadilla Fieltro 25 mm', badge: 'Compatible', dims: 'Diametro: 25 mm - Espesor 3 mm', uso: 'Deslizamiento suave sin rayar el piso.' },
            { nombre: 'Regaton Goma Antideslizante', badge: 'Alternativo', dims: 'Diametro: 24 mm - Clavable', uso: 'Mayor adherencia sobre porcelanato pulido.' }
          ]
        }
      }
    },
    m4: {
      id: 'm4',
      nombre: 'Cómoda 6 Cajones',
      subtitulo: 'Gran capacidad - Blanco mate',
      tiempo: '50 minutos',
      dificultad: 'Media',
      herrajesResumen: 'Correderas telescopicas, minifix, tiradores',
      alto: '82 cm',
      ancho: '110 cm',
      fondo: '45 cm',
      imagen: '../assets/images/imagen13.png',
      imagenFallback: 'imagen13.png',
      pasos: [
        'Instalacion de correderas en costados: atornilla los rieles externos en ambos laterales y divisor central.',
        'Armado del casco principal: une laterales, divisor central, base y cubierta superior con minifix.',
        'Fijacion de tablero posterior: asegura la trasera para escuadrar la comoda.',
        'Ensamblaje de los 6 cajones: arma los frentes, laterales y fondos de cada cajon.',
        'Montaje de rieles internos y tiradores: fija las guias en los cajones y atornilla las manijas.',
        'Insercion y calibracion de cajones: desliza cada cajon hasta escuchar el clic de traba.'
      ],
      herrajesDetalle: {
        'Correderas telescopicas': {
          seguridad: 'Nivel de seguridad: Muy Alto — Rieles de extraccion total con rodamientos de acero.',
          items: [
            { nombre: 'Corredera Telescopica 350 mm', badge: 'Compatible', dims: 'Largo: 350 mm - Carga 25 kg', uso: 'Deslizamiento suave y apertura completa de los 6 cajones.' },
            { nombre: 'Corredera Telescopica Cierre Suave', badge: 'Reforzado', dims: 'Largo: 350 mm - Amortiguada', uso: 'Evita golpes bruscos al cerrar los cajones.' },
            { nombre: 'Corredera Simple Ruedita 350 mm', badge: 'Alternativo', dims: 'Largo: 350 mm - Carga 15 kg', uso: 'Reemplazo economico para cajones de ropa ligera.' }
          ]
        },
        Minifix: {
          seguridad: 'Nivel de seguridad: Alto — Fijacion invisible para frentes de cajon y estructura.',
          items: [
            { nombre: 'Set Minifix 15 mm + Perno 34 mm', badge: 'Compatible', dims: 'Diametro: 15 mm - Acero/Zamac', uso: 'Mantiene limpios los frentes blancos de los cajones.' },
            { nombre: 'Tornillo Ensamble 4x40 mm', badge: 'Alternativo', dims: 'Diametro: 4 mm - Largo: 40 mm', uso: 'Para unir los costados traseros ocultos del cajon.' }
          ]
        },
        Tiradores: {
          seguridad: 'Nivel de seguridad: Estandar — Distancia entre centros estandar de 96 mm.',
          items: [
            { nombre: 'Tirador Metalico 96 mm Negro', badge: 'Compatible', dims: 'Entre centros: 96 mm - Tornillo M4', uso: 'Manija ergonomica frontal para cada cajon.' },
            { nombre: 'Tirador Aluminio Cepillado 96 mm', badge: 'Alternativo', dims: 'Entre centros: 96 mm - Tornillo M4', uso: 'Acabado satinado resistente a huellas.' },
            { nombre: 'Pomo Redondo 30 mm', badge: 'Alternativo', dims: 'Diametro: 30 mm - 1 perforacion', uso: 'Compatible usando solo el orificio central.' }
          ]
        }
      }
    }
  };

  /* ---------------------------------------------------------
     2. ESTADO GLOBAL DE LA APLICACION (CON PERSISTENCIA)
  --------------------------------------------------------- */
  const defaultProfile = {
    name: 'NOMBRE_USUARIO',
    fullName: 'NOMBRE_COMPLETO_USUARIO',
    email: 'CORREO_USUARIO@DOMINIO.COM',
    avatar: '../assets/images/imagen7.png'
  };

  let userProfile = { ...defaultProfile };
  try {
    const saved = JSON.parse(localStorage.getItem('ezassembly_profile'));
    if (saved && saved.name) userProfile = { ...defaultProfile, ...saved };
  } catch (e) {}

  const state = {
    currentView: 'view-inicio',
    currentMuebleId: 'm1',
    currentStepIndex: 0,
    rotationDeg: 0,
    isZoomed: false,
    autoRotateTimer: null,
    isPlaying: false,
    speechRate: 1,
    audioProgressTimer: null,
    arZoom: 1,
    arRotate: 0,
    currentHwCategory: 'Tornillos',
    accMasterEnabled: true,
    accFontClass: 'font-normal',
    accFontPct: '+0% (Tamano estandar)',
    accTheme: 'light',
    accContrast: 'standard',
    pendingAvatarSrc: userProfile.avatar
  };

  /* ---------------------------------------------------------
     3. UTILIDADES DE INTERFAZ Y SINCRONIZACION DE PERFIL
  --------------------------------------------------------- */
  function getInitials(nameStr) {
    const clean = (nameStr || 'LA').trim();
    if (clean === 'NOMBRE_USUARIO' || clean === 'NOMBRE_COMPLETO_USUARIO') return 'LA';
    const parts = clean.split(/\s+/);
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || parts[0]?.[1] || '')).toUpperCase() || 'LA';
  }

  function syncProfileUI() {
    const firstName = userProfile.name.split(' ')[0] || userProfile.name;
    const initials = getInitials(userProfile.fullName || userProfile.name);

    const topName = document.getElementById('topbar-user-name');
    const homeGreet = document.getElementById('home-greeting-title');
    const homeBread = document.getElementById('home-breadcrumb-name');
    const profName = document.getElementById('profile-display-name');
    const profEmail = document.getElementById('profile-display-email');
    const topAvatarWrap = document.getElementById('topbar-avatar-wrap');
    const mainAvatarImg = document.getElementById('profile-main-avatar');
    const fallbackInit = document.getElementById('profile-fallback-initials');

    if (topName) topName.textContent = firstName;
    if (homeGreet) homeGreet.textContent = `Hola, ${firstName}`;
    if (homeBread) homeBread.textContent = `Hola, ${firstName}`;
    if (profName) profName.textContent = userProfile.fullName;
    if (profEmail) profEmail.textContent = userProfile.email;
    if (fallbackInit) fallbackInit.textContent = initials;

    if (userProfile.avatar) {
      if (topAvatarWrap) {
        topAvatarWrap.innerHTML = `<img src="${userProfile.avatar}" alt="Avatar" onerror="this.parentElement.textContent='${initials}'" />`;
      }
      if (mainAvatarImg) {
        mainAvatarImg.src = userProfile.avatar;
        mainAvatarImg.style.display = 'block';
        if (fallbackInit) fallbackInit.style.display = 'none';
      }
    }

    // Prellenar inputs de editar perfil
    const editNameInput = document.getElementById('edit-prof-name');
    const editEmailInput = document.getElementById('edit-prof-email');
    if (editNameInput) editNameInput.value = userProfile.fullName === 'NOMBRE_COMPLETO_USUARIO' ? '' : userProfile.fullName;
    if (editEmailInput) editEmailInput.value = userProfile.email === 'CORREO_USUARIO@DOMINIO.COM' ? '' : userProfile.email;
  }

  function saveProfileToStorage() {
    try {
      localStorage.setItem('ezassembly_profile', JSON.stringify(userProfile));
    } catch (e) {}
    syncProfileUI();
  }

  function openModal(title, htmlContent) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = htmlContent;
    document.getElementById('modal-overlay').classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
  }

  document.getElementById('btn-close-modal')?.addEventListener('click', closeModal);
  document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });

  /* ---------------------------------------------------------
     4. NAVEGACION SPA ENTRE VISTAS
  --------------------------------------------------------- */
  function navigateTo(viewId) {
    const target = document.getElementById(viewId);
    if (!target) return;

    stopAudioPlayback();

    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    target.classList.add('active');
    state.currentView = viewId;

    document.querySelectorAll('.nav-item, .mob-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewId);
    });

    document.getElementById('desktop-sidebar')?.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.dispatchEvent(new CustomEvent('ez:view', { detail: { viewId } }));
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-view]');
    if (!trigger) return;
    e.preventDefault();

    if (trigger.dataset.mueble && MUEBLES_DB[trigger.dataset.mueble]) {
      selectMueble(trigger.dataset.mueble);
    }
    navigateTo(trigger.dataset.view);
  });

  document.getElementById('btn-mobile-menu')?.addEventListener('click', () => {
    document.getElementById('desktop-sidebar')?.classList.toggle('open');
  });

  /* ---------------------------------------------------------
     5. SELECCION DE MUEBLE Y SINCRONIZACION TOTAL
        (Proyectos, Guia 3D, Realidad Aumentada, Audio-guia, Herrajes)
  --------------------------------------------------------- */
  function selectMueble(muebleId) {
    const m = MUEBLES_DB[muebleId];
    if (!m) return;

    state.currentMuebleId = muebleId;
    state.currentStepIndex = 0;
    state.rotationDeg = 0;
    state.isZoomed = false;
    state.arZoom = 1;
    state.arRotate = 0;
    stopAudioPlayback();

    // A) Vista Proyectos / Ficha Tecnica
    document.getElementById('ficha-title').textContent = m.nombre;
    document.getElementById('ficha-subtitle').textContent = m.subtitulo;
    document.getElementById('ficha-time').textContent = m.tiempo;
    document.getElementById('ficha-diff').textContent = m.dificultad;
    document.getElementById('ficha-hw').textContent = m.herrajesResumen;
    document.getElementById('ficha-alto').textContent = m.alto;
    document.getElementById('ficha-ancho').textContent = m.ancho;
    document.getElementById('ficha-fondo').textContent = m.fondo;

    const fichaImg = document.getElementById('ficha-img');
    const fichaFallback = document.getElementById('ficha-img-fallback');
    if (fichaImg) {
      fichaImg.style.display = 'block';
      fichaImg.src = m.imagen;
      if (fichaFallback) {
        fichaFallback.textContent = m.imagenFallback;
        fichaFallback.parentElement.style.display = 'none';
      }
    }

    // B) Vista Guia 3D
    document.getElementById('guia3d-main-heading').textContent = `Guía 3D - Paso a paso (${m.nombre})`;
    const guiaImg = document.getElementById('guia3d-img');
    const guiaFallback = document.getElementById('guia3d-img-fallback');
    if (guiaImg) {
      guiaImg.style.display = 'block';
      guiaImg.src = m.imagen;
      guiaImg.style.transform = 'rotate(0deg) scale(1)';
      if (guiaFallback) guiaFallback.parentElement.style.display = 'none';
    }

    // Generar botones dinamicos de pasos (1..N)
    const stepsBtnsWrap = document.getElementById('guia3d-steps-buttons');
    if (stepsBtnsWrap) {
      stepsBtnsWrap.innerHTML = m.pasos.map((_, idx) => `
        <button class="thumb-step-btn ${idx === 0 ? 'active' : ''}" data-step="${idx}">Paso ${idx + 1}</button>
      `).join('');
    }

    // C) Vista Realidad Aumentada
    document.getElementById('ar-main-heading').textContent = `Realidad Aumentada - ${m.nombre}`;
    const arImg = document.getElementById('ar-img');
    if (arImg) {
      arImg.style.display = 'block';
      arImg.src = m.imagen;
      arImg.style.transform = 'scale(1) rotate(0deg)';
    }

    // D) Vista Audio-guia
    document.getElementById('audioguia-main-heading').textContent = `Audio-guía - ${m.nombre}`;
    const audioList = document.getElementById('audio-steps-list');
    if (audioList) {
      audioList.innerHTML = m.pasos.map((txt, idx) => `
        <button class="audio-step-item ${idx === 0 ? 'active' : ''}" data-step="${idx}">
          <strong>Paso ${idx + 1}:</strong> ${txt}
        </button>
      `).join('');
    }

    // E) Vista Herrajes Alternativos (segun el mueble)
    document.getElementById('herrajes-main-heading').textContent = `Herrajes alternativos - ${m.nombre}`;
    document.getElementById('herrajes-subtitle').textContent = `Equivalencias compatibles para ${m.nombre} (${m.herrajesResumen})`;
    renderHerrajesForMueble(m);

    // Sincronizar paso 1 en Guia 3D, Audio-guia y Accesibilidad
    updateStepUI();
    document.dispatchEvent(new CustomEvent('ez:mueble', { detail: { muebleId } }));
  }

  /* ---------------------------------------------------------
     6. LOGICA DE PASOS SINCRONIZADOS (GUIA 3D + AUDIO-GUIA + VISTA PREVIA)
  --------------------------------------------------------- */
  function updateStepUI() {
    const m = MUEBLES_DB[state.currentMuebleId];
    if (!m) return;

    const total = m.pasos.length;
    if (state.currentStepIndex < 0) state.currentStepIndex = 0;
    if (state.currentStepIndex >= total) state.currentStepIndex = total - 1;

    const idx = state.currentStepIndex;
    const rawStep = m.pasos[idx];
    const parts = rawStep.split(':');
    const stepShortTitle = parts[0] || `Paso ${idx + 1}`;
    const stepBody = parts.slice(1).join(':').trim() || rawStep;
    const pct = Math.round(((idx + 1) / total) * 100);

    // Guia 3D
    document.getElementById('step-pill-label').textContent = `Paso ${idx + 1} de ${total}`;
    document.getElementById('step-title-label').textContent = stepShortTitle;
    document.getElementById('guia3d-step-desc').textContent = stepBody;
    document.getElementById('step-progress-fill').style.width = `${pct}%`;

    document.querySelectorAll('.thumb-step-btn').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.step) === idx);
    });

    // Audio-guia sincronizada con el paso seleccionado
    document.getElementById('audioguia-subtitle').textContent = `Escucha las instrucciones del Paso ${idx + 1} de ${total} (${stepShortTitle})`;
    document.getElementById('audioguia-transcript-heading').textContent = `Paso ${idx + 1} de ${total}: ${stepShortTitle}`;
    document.querySelectorAll('.audio-step-item').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.step) === idx);
    });

    // Vista previa en Accesibilidad Visual
    const accTag = document.getElementById('acc-preview-step-tag');
    const accText = document.getElementById('acc-preview-step-text');
    if (accTag) accTag.textContent = `${m.nombre} - Paso ${idx + 1}`;
    if (accText) accText.textContent = rawStep;
    document.dispatchEvent(new CustomEvent('ez:step', { detail: { muebleId: state.currentMuebleId, stepIndex: idx } }));
  }

  // Click en miniaturas de pasos de Guia 3D
  document.getElementById('guia3d-steps-buttons')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.thumb-step-btn');
    if (!btn) return;
    stopAudioPlayback();
    state.currentStepIndex = Number(btn.dataset.step);
    updateStepUI();
  });

  // Click en lista de pasos de Audio-guia (selecciona el paso y lo reproduce)
  document.getElementById('audio-steps-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.audio-step-item');
    if (!btn) return;
    state.currentStepIndex = Number(btn.dataset.step);
    updateStepUI();
    speakCurrentStep();
  });

  document.getElementById('btn-step-prev')?.addEventListener('click', () => {
    stopAudioPlayback();
    state.currentStepIndex--;
    updateStepUI();
  });

  document.getElementById('btn-step-next')?.addEventListener('click', () => {
    stopAudioPlayback();
    state.currentStepIndex++;
    updateStepUI();
  });

  /* ---------------------------------------------------------
     7. HERRAJES ALTERNATIVOS DINAMICOS POR MUEBLE
  --------------------------------------------------------- */
  function renderHerrajesForMueble(mueble) {
    const categories = Object.keys(mueble.herrajesDetalle);
    state.currentHwCategory = categories[0];

    const tabsRow = document.getElementById('herrajes-tabs-row');
    tabsRow.innerHTML = categories.map((cat, i) => `
      <button class="cat-pill ${i === 0 ? 'active' : ''}" data-hwcat="${cat}">${cat}</button>
    `).join('');

    renderHerrajeCategoryCards(mueble, state.currentHwCategory);
  }

  function renderHerrajeCategoryCards(mueble, category) {
    const data = mueble.herrajesDetalle[category];
    if (!data) return;

    const grid = document.getElementById('herrajes-cards-grid');
    grid.innerHTML = data.items.map(item => `
      <article class="surface-card">
        <div class="hw-card-top">
          <h3>${item.nombre}</h3>
          <span class="badge-green">${item.badge}</span>
        </div>
        <p class="hw-dims">${item.dims}</p>
        <p class="subtitle" style="margin-top:0.5rem;">${item.uso}</p>
      </article>
    `).join('');

    document.getElementById('herrajes-security-title').textContent = `${mueble.nombre} — ${category}`;
    document.getElementById('herrajes-security-desc').textContent = data.seguridad;
    document.dispatchEvent(new CustomEvent('ez:herrajes', { detail: { muebleId: mueble.id, category } }));
  }

  document.getElementById('herrajes-tabs-row')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hwcat]');
    if (!btn) return;
    document.querySelectorAll('#herrajes-tabs-row .cat-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.currentHwCategory = btn.dataset.hwcat;
    renderHerrajeCategoryCards(MUEBLES_DB[state.currentMuebleId], state.currentHwCategory);
  });

  /* ---------------------------------------------------------
     8. AUDIO DE VOZ HUMANA REAL (WEB SPEECH API EN ESPANOL)
  --------------------------------------------------------- */
  let preferredSpanishVoice = null;

  function loadBestSpanishVoice() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;

    // Priorizar voces naturales en espanol latinoamericano o espanol de Espana
    const esVoices = voices.filter(v => v.lang.toLowerCase().startsWith('es'));
    preferredSpanishVoice =
      esVoices.find(v => /natural|google|microsoft|sabina|dalia|paulina|monica|jorge|helena/i.test(v.name)) ||
      esVoices.find(v => /es-pe|es-mx|es-us|es-419|es-es/i.test(v.lang)) ||
      esVoices[0] ||
      null;
  }

  if ('speechSynthesis' in window) {
    loadBestSpanishVoice();
    window.speechSynthesis.onvoiceschanged = loadBestSpanishVoice;
  }

  function stopAudioPlayback() {
    state.isPlaying = false;
    clearInterval(state.audioProgressTimer);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    const playBtn1 = document.getElementById('btn-play-step');
    const playBtn2 = document.getElementById('btn-speak-step');
    if (playBtn1) playBtn1.textContent = 'PLAY';
    if (playBtn2) playBtn2.textContent = 'PLAY';
    document.querySelectorAll('.audio-step-item').forEach(el => el.classList.remove('reading'));
  }

  function speakCurrentStep() {
    const m = MUEBLES_DB[state.currentMuebleId];
    if (!m) return;

    if (state.isPlaying) {
      stopAudioPlayback();
      return;
    }

    const rawText = m.pasos[state.currentStepIndex];
    const cleanSpeechText = `${m.nombre}. Paso ${state.currentStepIndex + 1} de ${m.pasos.length}. ${rawText}`;

    state.isPlaying = true;
    const playBtn1 = document.getElementById('btn-play-step');
    const playBtn2 = document.getElementById('btn-speak-step');
    if (playBtn1) playBtn1.textContent = 'STOP';
    if (playBtn2) playBtn2.textContent = 'STOP';

    let progress = 0;
    const fill1 = document.getElementById('audio-progress-fill');
    const fill2 = document.getElementById('audioguia-progress-fill');
    const time1 = document.getElementById('audio-time-display');
    const time2 = document.getElementById('audioguia-time-display');

    clearInterval(state.audioProgressTimer);
    state.audioProgressTimer = setInterval(() => {
      progress = Math.min(progress + 4, 95);
      if (fill1) fill1.style.width = `${progress}%`;
      if (fill2) fill2.style.width = `${progress}%`;
      const secs = Math.floor((progress / 100) * 15);
      const label = `00:${String(secs).padStart(2, '0')} / 00:15`;
      if (time1) time1.textContent = label;
      if (time2) time2.textContent = label;
    }, 350);

    const activeRow = document.querySelector(`.audio-step-item[data-step="${state.currentStepIndex}"]`);
    if (activeRow) activeRow.classList.add('reading');

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      loadBestSpanishVoice();

      const parts = cleanSpeechText.split(/(?<=[.!?])\s+/).filter(Boolean);
      let idx = 0;

      const speakNext = () => {
        if (!state.isPlaying || idx >= parts.length) {
          if (fill1) fill1.style.width = '100%';
          if (fill2) fill2.style.width = '100%';
          stopAudioPlayback();
          return;
        }
        const utter = new SpeechSynthesisUtterance(parts[idx++]);
        utter.lang = preferredSpanishVoice?.lang || 'es-PE';
        if (preferredSpanishVoice) utter.voice = preferredSpanishVoice;
        utter.rate = state.speechRate;
        utter.pitch = 1.02;
        utter.onend = speakNext;
        utter.onerror = () => stopAudioPlayback();
        window.speechSynthesis.speak(utter);
      };
      speakNext();
    } else {
      setTimeout(() => stopAudioPlayback(), 4000);
    }
  }

  document.getElementById('btn-play-step')?.addEventListener('click', speakCurrentStep);
  document.getElementById('btn-speak-step')?.addEventListener('click', speakCurrentStep);
  document.getElementById('btn-step-pause')?.addEventListener('click', stopAudioPlayback);

  document.querySelectorAll('.speed-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.speed-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.speechRate = parseFloat(btn.dataset.rate) || 1;
      if (state.isPlaying) {
        stopAudioPlayback();
        speakCurrentStep();
      }
    });
  });

  /* ---------------------------------------------------------
     9. CONTROLES VISOR 3D Y REALIDAD AUMENTADA
  --------------------------------------------------------- */
  function applyViewerTransform() {
    const img = document.getElementById('guia3d-img');
    if (!img) return;
    const scale = state.isZoomed ? 1.25 : 1;
    img.style.transform = `rotate(${state.rotationDeg}deg) scale(${scale})`;
  }

  document.getElementById('btn-prev-angle')?.addEventListener('click', () => {
    state.rotationDeg -= 45;
    applyViewerTransform();
  });

  document.getElementById('btn-next-angle')?.addEventListener('click', () => {
    state.rotationDeg += 45;
    applyViewerTransform();
  });

  document.getElementById('btn-fit-view')?.addEventListener('click', () => {
    clearInterval(state.autoRotateTimer);
    state.autoRotateTimer = null;
    state.rotationDeg = 0;
    state.isZoomed = false;
    document.getElementById('btn-rotate-3d')?.classList.remove('active');
    document.getElementById('btn-toggle-wire')?.classList.remove('active');
    applyViewerTransform();
  });

  document.getElementById('btn-rotate-3d')?.addEventListener('click', function () {
    if (state.autoRotateTimer) {
      clearInterval(state.autoRotateTimer);
      state.autoRotateTimer = null;
      this.classList.remove('active');
    } else {
      this.classList.add('active');
      state.autoRotateTimer = setInterval(() => {
        state.rotationDeg += 15;
        applyViewerTransform();
      }, 150);
    }
  });

  document.getElementById('btn-toggle-wire')?.addEventListener('click', function () {
    state.isZoomed = !state.isZoomed;
    this.classList.toggle('active', state.isZoomed);
    applyViewerTransform();
  });

  // Realidad Aumentada: Escalar, Rotar y Superficie
  function applyArTransform() {
    const arImg = document.getElementById('ar-img');
    if (!arImg) return;
    arImg.style.transform = `scale(${state.arZoom}) rotate(${state.arRotate}deg)`;
  }

  document.getElementById('btn-ar-scale')?.addEventListener('click', () => {
    state.arZoom = state.arZoom >= 1.4 ? 0.85 : Number((state.arZoom + 0.25).toFixed(2));
    applyArTransform();
  });

  document.getElementById('btn-ar-rotate')?.addEventListener('click', () => {
    state.arRotate += 45;
    applyArTransform();
  });

  document.getElementById('btn-ar-reset')?.addEventListener('click', () => {
    state.arZoom = 1;
    state.arRotate = 0;
    applyArTransform();
  });

  document.querySelectorAll('.surface-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.surface-opt').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const hint = document.getElementById('ar-hint-text');
      const stage = document.getElementById('ar-camera-stage');
      if (hint) hint.textContent = `Superficie activa: ${btn.dataset.surface} — Modelo anclado`;
      if (stage) {
        const bgMap = { Piso: '#1E293B', Mesa: '#334155', Pared: '#0F172A' };
        stage.style.background = bgMap[btn.dataset.surface] || '#1E293B';
      }
    });
  });

  /* ---------------------------------------------------------
     10. MODO ACCESIBILIDAD VISUAL (TEMA CLARO/OSCURO + TAMANO INSTRUCCIONES)
  --------------------------------------------------------- */
  function applyAccessibilitySettings() {
    document.body.classList.remove('theme-light', 'theme-dark', 'contrast-high', 'font-normal', 'font-large', 'font-xlarge');

    if (!state.accMasterEnabled) {
      document.body.classList.add('theme-light', 'font-normal');
      return;
    }

    document.body.classList.add(state.accTheme === 'dark' ? 'theme-dark' : 'theme-light');
    if (state.accContrast === 'high') {
      document.body.classList.add('contrast-high');
    }
    document.body.classList.add(state.accFontClass);

    // Actualizar tarjeta de vista previa en vivo
    const previewBox = document.getElementById('acc-preview-box');
    const previewHeading = document.getElementById('acc-preview-heading');
    const previewStepText = document.getElementById('acc-preview-step-text');
    const pctLabel = document.getElementById('acc-size-pct-label');

    if (pctLabel) pctLabel.textContent = state.accFontPct;
    if (previewBox) {
      previewBox.classList.toggle('preview-light-mode', state.accTheme === 'light');
    }

    const scaleMap = { 'font-normal': '1rem', 'font-large': '1.22rem', 'font-xlarge': '1.42rem' };
    const headMap = { 'font-normal': '1.25rem', 'font-large': '1.48rem', 'font-xlarge': '1.7rem' };
    if (previewStepText) previewStepText.style.fontSize = scaleMap[state.accFontClass];
    if (previewHeading) previewHeading.style.fontSize = headMap[state.accFontClass];
  }

  document.getElementById('chk-acc-master')?.addEventListener('change', (e) => {
    state.accMasterEnabled = e.target.checked;
    applyAccessibilitySettings();
  });

  document.querySelectorAll('.acc-size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.acc-size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.accFontClass = btn.dataset.size;
      const pct = btn.dataset.pct;
      state.accFontPct = pct === '+0%' ? '+0% (Tamano estandar)' : `${pct} (Instrucciones ampliadas)`;
      applyAccessibilitySettings();
    });
  });

  document.querySelectorAll('.acc-theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.acc-theme-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.accTheme = btn.dataset.theme;
      applyAccessibilitySettings();
    });
  });

  document.querySelectorAll('.acc-contrast-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.acc-contrast-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.accContrast = btn.dataset.contrast;
      applyAccessibilitySettings();
    });
  });

  /* ---------------------------------------------------------
     11. CATALOGO, BUSCADOR, QR, PERFIL Y SOPORTE TECNICO
  --------------------------------------------------------- */
  document.querySelectorAll('.cat-pill[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.catalog-item-card').forEach(card => {
        card.style.display = (filter === 'todos' || card.dataset.category === filter) ? 'block' : 'none';
      });
    });
  });

  document.getElementById('global-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('global-search-input').value.trim().toLowerCase();
    if (!q) return;

    const foundEntry = Object.values(MUEBLES_DB).find(m =>
      m.nombre.toLowerCase().includes(q) || m.herrajesResumen.toLowerCase().includes(q)
    );

    if (foundEntry) {
      selectMueble(foundEntry.id);
      navigateTo('view-proyectos');
    } else {
      navigateTo('view-catalogo');
    }
  });

  document.getElementById('btn-open-qr')?.addEventListener('click', () => {
    openModal('ESCANEAR CODIGO QR DE CAJA', `
      <p class="subtitle">Simula el escaneo rapido de una etiqueta de caja EZASSEMBLY:</p>
      <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:0.85rem;">
        <button class="btn-bright-blue" onclick="document.getElementById('btn-close-modal').click(); document.querySelector('[data-mueble=m1]').click();">Cargar Escritorio Nórdico (EZ-104)</button>
        <button class="soft-back-btn" onclick="document.getElementById('btn-close-modal').click(); document.querySelector('[data-mueble=m4]').click();">Cargar Cómoda 6 Cajones (EZ-208)</button>
      </div>
    `);
  });

  // Cargar instrucciones
  document.getElementById('btn-upload-pdf')?.addEventListener('click', () => {
    openModal('INSERTAR MANUAL PDF', `
      <p class="subtitle">Selecciona un manual PDF desde tu dispositivo para extraer piezas y pasos 3D:</p>
      <input type="file" accept=".pdf" style="margin:0.85rem 0; width:100%;" />
      <button class="btn-bright-blue full-width" id="confirm-pdf-sim">Procesar manual ahora</button>
    `);
    setTimeout(() => {
      document.getElementById('confirm-pdf-sim')?.addEventListener('click', () => {
        closeModal();
        selectMueble('m1');
        navigateTo('view-proyectos');
      });
    }, 50);
  });

  document.getElementById('btn-upload-photo')?.addEventListener('click', () => {
    openModal('CAPTURAR MANUAL CON CAMARA', `
      <p class="subtitle">Enfoca la hoja de instrucciones o etiqueta del mueble para reconocer los pasos.</p>
      <button class="btn-bright-blue full-width" style="margin-top:0.9rem;" id="confirm-cam-sim">Simular captura exitosa</button>
    `);
    setTimeout(() => {
      document.getElementById('confirm-cam-sim')?.addEventListener('click', () => {
        closeModal();
        selectMueble('m2');
        navigateTo('view-proyectos');
      });
    }, 50);
  });

  document.getElementById('btn-upload-audio')?.addEventListener('click', () => {
    navigateTo('view-audioguia');
    speakCurrentStep();
  });

  // Editar Perfil
  document.getElementById('edit-profile-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const newName = document.getElementById('edit-prof-name').value.trim();
    const newEmail = document.getElementById('edit-prof-email').value.trim();
    const errBox = document.getElementById('edit-profile-error');

    if (newName.length < 3) {
      errBox.textContent = 'Ingresa un nombre completo valido (minimo 3 caracteres).';
      errBox.classList.remove('hidden');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      errBox.textContent = 'Ingresa un correo electronico valido.';
      errBox.classList.remove('hidden');
      return;
    }

    errBox.classList.add('hidden');
    userProfile.fullName = newName;
    userProfile.name = newName.split(' ')[0];
    userProfile.email = newEmail;
    saveProfileToStorage();

    openModal('PERFIL ACTUALIZADO', `<p class="subtitle">Tus datos de perfil se guardaron correctamente.</p>`);
    navigateTo('view-perfil');
  });

  // Cambiar Avatar (archivo local o avatar predefinido)
  document.getElementById('input-avatar-file')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    document.getElementById('avatar-file-label').textContent = `Archivo: ${file.name}`;
    const reader = new FileReader();
    reader.onload = (ev) => {
      state.pendingAvatarSrc = ev.target.result;
      document.getElementById('avatar-preview-img').src = state.pendingAvatarSrc;
    };
    reader.readAsDataURL(file);
  });

  document.querySelectorAll('.preset-avatar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-avatar-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.pendingAvatarSrc = btn.dataset.src;
      document.getElementById('avatar-preview-img').src = state.pendingAvatarSrc;
    });
  });

  document.getElementById('btn-save-avatar')?.addEventListener('click', () => {
    userProfile.avatar = state.pendingAvatarSrc;
    saveProfileToStorage();
    openModal('AVATAR ACTUALIZADO', `<p class="subtitle">Tu imagen de perfil ha sido actualizada en toda la plataforma.</p>`);
    navigateTo('view-perfil');
  });

  // Cerrar sesion / Restablecer cuenta
  document.getElementById('btn-logout-profile')?.addEventListener('click', () => {
    openModal('SESION CERRADA', `
      <p class="subtitle">Has cerrado sesion de forma segura.</p>
      <button class="btn-bright-blue full-width" style="margin-top:0.9rem;" onclick="document.getElementById('btn-close-modal').click();">Volver a iniciar</button>
    `);
    navigateTo('view-inicio');
  });

  // Soporte Tecnico
  document.getElementById('support-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('sup-type').value;
    const name = document.getElementById('sup-name').value.trim();
    const email = document.getElementById('sup-email').value.trim();
    const desc = document.getElementById('sup-desc').value.trim();
    const errBox = document.getElementById('support-error-box');

    if (!type || name.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || desc.length < 10) {
      errBox.textContent = 'Completa todos los campos correctamente (descripcion minima de 10 caracteres).';
      errBox.classList.remove('hidden');
      return;
    }

    errBox.classList.add('hidden');
    e.target.reset();
    openModal('SOLICITUD ENVIADA', `<p class="subtitle">Tu reporte tecnico fue registrado. Te responderemos pronto a <strong>${email}</strong>.</p>`);
  });

  /* ---------------------------------------------------------
     12. INICIALIZACION AL CARGAR LA PAGINA
  --------------------------------------------------------- */
  window.EZ_APP = {
    MUEBLES_DB,
    state,
    selectMueble,
    navigateTo,
    updateStepUI,
    openModal,
    closeModal,
    speakCurrentStep,
    stopAudioPlayback,
    userProfile,
    saveProfileToStorage
  };
  syncProfileUI();
  selectMueble('m1');
  applyAccessibilitySettings();
});
