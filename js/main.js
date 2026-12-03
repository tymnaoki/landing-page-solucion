document.addEventListener('DOMContentLoaded', () => {
  const views = document.querySelectorAll('.view-section');
  const navItems = document.querySelectorAll('.nav-item');
  const mobBtns = document.querySelectorAll('.mob-nav-btn');
  const sidebar = document.getElementById('desktop-sidebar');

  // Base de datos de los 4 muebles con pasos, vistas 360, transcripciones y herrajes compatibles propios
  const MUEBLES_DB = {
    m1: {
      nombre: 'Escritorio Nórdico',
      subtitulo: 'Estilo moderno - Madera melamina',
      tiempo: '45 minutos',
      dificultad: 'Media',
      herrajes: 'Tornillos, tarugos, pernos',
      alto: '75 cm',
      ancho: '120 cm',
      fondo: '60 cm',
      img: '../assets/images/imagen10.png',
      audioSrc: '',
      vistas360: {
        frontal: '../assets/images/imagen10.png',
        lateral: '../assets/images/imagen10.png',
        perspectiva: '../assets/images/imagen10.png'
      },
      herrajesCompatibles: {
        pernos: {
          etiqueta: 'Pernos',
          seguridadNivel: 'ok',
          seguridadTitulo: 'Nivel de seguridad: Alto (Carga estructural de escritorio)',
          seguridadTexto: 'Para el Escritorio Nórdico se recomiendan pernos metricos M6 de acero. Evita alternativas menores al 85% en el soporte de patas.',
          opciones: [
            { nombre: 'Perno Allen M6 x 40 mm', medida: 'Acero zincado - 8 uds', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Perno Hexagonal M6 x 40 mm', medida: 'Acero carbono - 8 uds', rol: 'Alternativa 1', compatibilidad: 92 },
            { nombre: 'Perno Cabeza Redonda M6 x 35 mm', medida: 'Acero galvanizado - 8 uds', rol: 'Alternativa 2', compatibilidad: 80 }
          ]
        },
        tornillos: {
          etiqueta: 'Tornillos',
          seguridadNivel: 'ok',
          seguridadTitulo: 'Nivel de seguridad: Optimo para tablero melamina 18 mm',
          seguridadTexto: 'Los tornillos autorroscantes para melamina mantienen la union firme entre el tablero superior y los soportes laterales.',
          opciones: [
            { nombre: 'Tornillo Melamina 4.0 x 35 mm', medida: 'Rosca gruesa - 12 uds', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Tornillo Spax 4.0 x 30 mm', medida: 'Acero bicromatado - 12 uds', rol: 'Alternativa 1', compatibilidad: 90 },
            { nombre: 'Tornillo Madera 3.5 x 30 mm', medida: 'Cabeza avellanada - 12 uds', rol: 'Alternativa 2', compatibilidad: 78 }
          ]
        },
        tarugos: {
          etiqueta: 'Tarugos',
          seguridadNivel: 'ok',
          seguridadTitulo: 'Nivel de seguridad: Guia de alineacion',
          seguridadTexto: 'Los tarugos absorben el corte lateral de los travesanos del escritorio; deben ir acompanados de pernos.',
          opciones: [
            { nombre: 'Tarugo Madera Haya 8 x 30 mm', medida: 'Estriado - 6 uds', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Tarugo Madera Pino 8 x 30 mm', medida: 'Estriado - 6 uds', rol: 'Alternativa 1', compatibilidad: 88 },
            { nombre: 'Tarugo Plastico Estriado 8 x 30 mm', medida: 'Nylon rigido - 6 uds', rol: 'Alternativa 2', compatibilidad: 75 }
          ]
        }
      },
      pasos: [
        {
          titulo: 'Revision de tableros y herrajes',
          desc: 'Identifica el tablero superior, patas y bolsa de pernos.',
          duracion: 45,
          transcripcion: [
            '1. Coloca el tablero principal boca abajo sobre una manta.',
            '2. Separa los 8 pernos allen y los 6 tarugos de madera.',
            '3. Verifica que las 4 patas inclinadas no tengan golpes.'
          ]
        },
        {
          titulo: 'Ensamble de estructura base',
          desc: 'Une los travesanos inferiores con tarugos de madera.',
          duracion: 60,
          transcripcion: [
            '1. Inserta los tarugos en los extremos de los travesanos.',
            '2. Une el travesano central con los soportes laterales.',
            '3. Presiona suavemente hasta que encajen a ras.'
          ]
        },
        {
          titulo: 'Fijacion de patas laterales',
          desc: 'Atornilla las cuatro patas inclinadas a la base.',
          duracion: 55,
          transcripcion: [
            '1. Alinea la platina metalica de cada pata con los orificios.',
            '2. Ajusta los tornillos en cruz sin apretar al maximo.',
            '3. Confirma que la inclinacion apunte hacia afuera.'
          ]
        },
        {
          titulo: 'Union de panel lateral',
          desc: 'Asegura el panel soporte usando pernos allen.',
          duracion: 68,
          transcripcion: [
            '1. Insertar perno en el orificio del panel lateral.',
            '2. Desliza el panel lateral en la direccion indicada.',
            '3. Verifica el encaje completo con la llave allen.'
          ]
        },
        {
          titulo: 'Instalacion de cajonera',
          desc: 'Desliza las guias laterales y encaja el cajon.',
          duracion: 50,
          transcripcion: [
            '1. Atornilla las correderas en ambos costados internos.',
            '2. Introduce el cajon manteniendo nivelados los rieles.',
            '3. Prueba abrir y cerrar el cajon dos veces.'
          ]
        },
        {
          titulo: 'Colocacion de cubierta superior',
          desc: 'Fija el tablero principal y verifica nivelacion.',
          duracion: 40,
          transcripcion: [
            '1. Voltea el escritorio con ayuda de otra persona.',
            '2. Realiza el ajuste final de todos los pernos.',
            '3. Comprueba la estabilidad sobre el piso.'
          ]
        }
      ]
    },
    m2: {
      nombre: 'Estante Vertical',
      subtitulo: 'Estilo minimalista - Roble claro',
      tiempo: '60 minutos',
      dificultad: 'Baja',
      herrajes: 'Tarugos, escuadras, tornillos',
      alto: '180 cm',
      ancho: '80 cm',
      fondo: '32 cm',
      img: '../assets/images/imagen11.png',
      audioSrc: '',
      vistas360: {
        frontal: '../assets/images/imagen11.png',
        lateral: '../assets/images/imagen11.png',
        perspectiva: '../assets/images/imagen11.png'
      },
      herrajesCompatibles: {
        tornillos: {
          etiqueta: 'Tornillos',
          seguridadNivel: 'ok',
          seguridadTitulo: 'Nivel de seguridad: Alto (Soporte vertical de repisas)',
          seguridadTexto: 'El Estante Vertical de 180 cm requiere tornillos largos de 45 mm en los extremos para evitar pandeo.',
          opciones: [
            { nombre: 'Tornillo Confirmat 5.0 x 45 mm', medida: 'Cabeza plana - 16 uds', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Tornillo Madera 4.5 x 45 mm', medida: 'Acero zincado - 16 uds', rol: 'Alternativa 1', compatibilidad: 89 },
            { nombre: 'Tornillo Autorroscante 4.0 x 40 mm', medida: 'Acero negro - 16 uds', rol: 'Alternativa 2', compatibilidad: 76 }
          ]
        },
        tarugos: {
          etiqueta: 'Tarugos',
          seguridadNivel: 'ok',
          seguridadTitulo: 'Nivel de seguridad: Soporte directo de repisas',
          seguridadTexto: 'Cada repisa intermedia descarga peso sobre 4 tarugos de roble; usa exclusivamente madera dura.',
          opciones: [
            { nombre: 'Tarugo Roble 8 x 35 mm', medida: 'Madera dura - 16 uds', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Tarugo Haya 8 x 35 mm', medida: 'Madera prensada - 16 uds', rol: 'Alternativa 1', compatibilidad: 94 },
            { nombre: 'Tarugo Pino 8 x 30 mm', medida: 'Madera blanda - 16 uds', rol: 'Alternativa 2', compatibilidad: 72 }
          ]
        },
        escuadras: {
          etiqueta: 'Escuadras',
          seguridadNivel: 'warn',
          seguridadTitulo: 'Nivel de seguridad: Critico (Anclaje antivuelco)',
          seguridadTexto: 'Por su altura de 180 cm, es obligatorio instalar escuadras metalicas fijadas al muro.',
          opciones: [
            { nombre: 'Escuadra Metalica L 40 x 40 mm', medida: 'Acero 2 mm - 2 uds', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Escuadra Reforzada 50 x 50 mm', medida: 'Acero galvanizado - 2 uds', rol: 'Alternativa 1', compatibilidad: 95 },
            { nombre: 'Correa Antivuelco Nylon', medida: 'Anclaje pared - 2 uds', rol: 'Alternativa 2', compatibilidad: 82 }
          ]
        }
      },
      pasos: [
        {
          titulo: 'Preparacion de parantes verticales',
          desc: 'Ubica los dos paneles laterales largos sobre superficie plana.',
          duracion: 40,
          transcripcion: [
            '1. Extiende los dos parantes de 180 cm en paralelo.',
            '2. Orienta los bordes ranurados hacia el interior.',
            '3. Ten a mano los 16 tarugos de roble.'
          ]
        },
        {
          titulo: 'Insercion de tarugos guia',
          desc: 'Coloca los tarugos en los orificios de nivel.',
          duracion: 35,
          transcripcion: [
            '1. Introduce dos tarugos por cada nivel de repisa.',
            '2. Asegurate de que entren hasta la mitad de su longitud.',
            '3. Limpia cualquier residuo de aserrin.'
          ]
        },
        {
          titulo: 'Fijacion de repisas centrales',
          desc: 'Encaja las repisas intermedias en orden ascendente.',
          duracion: 65,
          transcripcion: [
            '1. Coloca la repisa inferior sobre el primer parante.',
            '2. Continua con las repisas del medio respetando la distancia.',
            '3. Une el segundo parante presionando de abajo hacia arriba.'
          ]
        },
        {
          titulo: 'Cierre de tablero superior e inferior',
          desc: 'Atornilla los extremos para dar rigidez.',
          duracion: 50,
          transcripcion: [
            '1. Fija la tapa superior con cuatro tornillos largos.',
            '2. Ajusta la base inferior con el mismo procedimiento.',
            '3. Verifica que el estante forme un angulo recto.'
          ]
        },
        {
          titulo: 'Anclaje de escuadras de pared',
          desc: 'Instala los soportes antivuelco superiores.',
          duracion: 45,
          transcripcion: [
            '1. Levanta el estante verticalmente en su ubicacion.',
            '2. Atornilla las dos escuadras en la parte posterior superior.',
            '3. Fija los tarugos a la pared para evitar vuelcos.'
          ]
        }
      ]
    },
    m3: {
      nombre: 'Mesa de Centro',
      subtitulo: 'Estilo contemporaneo - Madera natural',
      tiempo: '30 minutos',
      dificultad: 'Baja',
      herrajes: 'Pernos allen, tarugos',
      alto: '42 cm',
      ancho: '100 cm',
      fondo: '55 cm',
      img: '../assets/images/imagen12.png',
      audioSrc: '',
      vistas360: {
        frontal: '../assets/images/imagen12.png',
        lateral: '../assets/images/imagen12.png',
        perspectiva: '../assets/images/imagen12.png'
      },
      herrajesCompatibles: {
        pernos: {
          etiqueta: 'Pernos',
          seguridadNivel: 'ok',
          seguridadTitulo: 'Nivel de seguridad: Alto (Union oculta bajo cubierta)',
          seguridadTexto: 'La Mesa de Centro utiliza pernos cortos M6 x 25 mm para no perforar la superficie visible del tablero.',
          opciones: [
            { nombre: 'Perno Allen M6 x 25 mm', medida: 'Acero negro - 8 uds', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Perno Hexagonal M6 x 25 mm', medida: 'Acero zincado - 8 uds', rol: 'Alternativa 1', compatibilidad: 91 },
            { nombre: 'Perno Allen M6 x 30 mm (con arandela)', medida: 'Requiere doble arandela', rol: 'Alternativa 2', compatibilidad: 80 }
          ]
        },
        tarugos: {
          etiqueta: 'Tarugos',
          seguridadNivel: 'ok',
          seguridadTitulo: 'Nivel de seguridad: Estabilidad de bandeja inferior',
          seguridadTexto: 'Los tarugos fijan la repisa revistero sin dejar tornillos a la vista.',
          opciones: [
            { nombre: 'Tarugo Madera 8 x 30 mm', medida: 'Haya natural - 8 uds', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Tarugo Madera 8 x 28 mm', medida: 'Pino estriado - 8 uds', rol: 'Alternativa 1', compatibilidad: 87 },
            { nombre: 'Tarugo Estriado 6 x 30 mm', medida: 'Menor diametro - No recomendado', rol: 'Alternativa 2', compatibilidad: 60 }
          ]
        }
      },
      pasos: [
        {
          titulo: 'Clasificacion de piezas',
          desc: 'Separa la cubierta principal, repisa inferior y soportes.',
          duracion: 30,
          transcripcion: [
            '1. Identifica el tablero ovalado superior de 100 cm.',
            '2. Ubica la bandeja revistero inferior y las 4 patas.',
            '3. Prepara la llave allen incluida en el empaque.'
          ]
        },
        {
          titulo: 'Ensamble de base inferior',
          desc: 'Une la bandeja inferior a las patas centrales.',
          duracion: 50,
          transcripcion: [
            '1. Conecta las cuatro patas a la bandeja inferior.',
            '2. Inserta los pernos allen desde el interior.',
            '3. Ajusta de forma pareja para mantener el nivel.'
          ]
        },
        {
          titulo: 'Fijacion de cubierta superior',
          desc: 'Ajusta los pernos allen desde la cara interna.',
          duracion: 45,
          transcripcion: [
            '1. Apoya la cubierta superior boca abajo.',
            '2. Centra la estructura de patas sobre los insertos.',
            '3. Aprieta firmemente los cuatro pernos superiores.'
          ]
        },
        {
          titulo: 'Colocacion de topes antideslizantes',
          desc: 'Adhiere las gomas protectoras en la base de cada pata.',
          duracion: 25,
          transcripcion: [
            '1. Pega un fieltro antideslizante en cada pata.',
            '2. Voltea la mesa de centro y apoyala en la sala.',
            '3. Comprueba que no cojee sobre el suelo.'
          ]
        }
      ]
    },
    m4: {
      nombre: 'Cómoda 6 Cajones',
      subtitulo: 'Estilo nórdico - Madera natural',
      tiempo: '50 minutos',
      dificultad: 'Media',
      herrajes: 'Rieles telescopicos, pernos, tiradores',
      alto: '85 cm',
      ancho: '120 cm',
      fondo: '45 cm',
      img: '../assets/images/imagen13.png',
      audioSrc: '',
      vistas360: {
        frontal: '../assets/images/imagen2.png',
        lateral: '../assets/images/imagen3.png',
        perspectiva: '../assets/images/imagen4.png'
      },
      herrajesCompatibles: {
        pernos: {
          etiqueta: 'Pernos',
          seguridadNivel: 'ok',
          seguridadTitulo: 'Nivel de seguridad: Sistema Minifix excentrico',
          seguridadTexto: 'La Cómoda 6 Cajones usa pernos excentricos Minifix para mantener ocultas las uniones laterales.',
          opciones: [
            { nombre: 'Perno Minifix + Caja Excentrica 15 mm', medida: 'Zamac - 12 juegos', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Perno Conector Rapido 15 mm', medida: 'Acero niquelado - 12 juegos', rol: 'Alternativa 1', compatibilidad: 93 },
            { nombre: 'Escuadra Interna Plastica', medida: 'Fijacion auxiliar - 12 uds', rol: 'Alternativa 2', compatibilidad: 74 }
          ]
        },
        tornillos: {
          etiqueta: 'Tornillos',
          seguridadNivel: 'ok',
          seguridadTitulo: 'Nivel de seguridad: Fijacion de correderas',
          seguridadTexto: 'Usa tornillos de cabeza plana para que no rocen con el deslizamiento de los cajones.',
          opciones: [
            { nombre: 'Tornillo Cabeza Plana 3.5 x 16 mm', medida: 'Acero zincado - 48 uds', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Tornillo Euro 6.3 x 13 mm', medida: 'Para rieles - 48 uds', rol: 'Alternativa 1', compatibilidad: 95 },
            { nombre: 'Tornillo Cabeza Redonda 3.5 x 16 mm', medida: 'Puede rozar el riel', rol: 'Alternativa 2', compatibilidad: 70 }
          ]
        },
        rieles: {
          etiqueta: 'Rieles',
          seguridadNivel: 'warn',
          seguridadTitulo: 'Nivel de seguridad: Capacidad de carga por cajon (15 kg)',
          seguridadTexto: 'Respeta el largo de 400 mm para que los 6 cajones cierren al ras del marco de la cómoda.',
          opciones: [
            { nombre: 'Riel Telescópico 400 mm (35 mm)', medida: 'Extracción total - 6 pares', rol: 'Original', compatibilidad: 100 },
            { nombre: 'Corredera Metalica Simple 400 mm', medida: 'Extracción parcial - 6 pares', rol: 'Alternativa 1', compatibilidad: 86 },
            { nombre: 'Riel Telescópico 350 mm', medida: 'Mas corto - Reduce apertura', rol: 'Alternativa 2', compatibilidad: 75 }
          ]
        }
      },
      pasos: [
        {
          titulo: 'Armado del marco exterior',
          desc: 'Conecta laterales con la base y el travesano superior.',
          duracion: 55,
          transcripcion: [
            '1. Une los paneles laterales con la base de la comoda.',
            '2. Coloca el travesano frontal superior con tarugos.',
            '3. Ajusta los pernos excentricos con un cuarto de vuelta.'
          ]
        },
        {
          titulo: 'Instalacion de rieles laterales',
          desc: 'Atornilla los seis pares de rieles telescópicos.',
          duracion: 60,
          transcripcion: [
            '1. Separa la guia interna de cada riel telescopico.',
            '2. Atornilla los seis pares de rieles en los laterales izquierdo y derecho.',
            '3. Verifica que la rueda quede mirando hacia el frente.'
          ]
        },
        {
          titulo: 'Fijacion de panel trasero',
          desc: 'Clava o atornilla el fondo para escuadrar el mueble.',
          duracion: 40,
          transcripcion: [
            '1. Alinea el tablero trasero sobre el marco.',
            '2. Fija primero las cuatro esquinas para escuadrar.',
            '3. Completa los puntos intermedios cada 15 cm.'
          ]
        },
        {
          titulo: 'Ensamble de los 6 cajones',
          desc: 'Arma los frentes, laterales y fondos de cada cajón.',
          duracion: 75,
          transcripcion: [
            '1. Une los costados de cada cajon al frente decorativo.',
            '2. Desliza el fondo del cajon por la ranura inferior.',
            '3. Atornilla las guias restantes en los costados del cajon.'
          ]
        },
        {
          titulo: 'Colocacion de tiradores y montaje',
          desc: 'Instala los tiradores e inserta los cajones en sus rieles.',
          duracion: 50,
          transcripcion: [
            '1. Fija los tiradores en el centro de cada frente.',
            '2. Encaja los cajones de abajo hacia arriba en sus rieles.',
            '3. Verifica el deslizamiento suave de los tres niveles de cajones.'
          ]
        }
      ]
    }
  };

  let muebleActualId = 'm1';
  let imagenMuebleActual = MUEBLES_DB.m1.img;
  let pasoIndiceActual = 0;
  // Datos y estado expuestos para la IA (js/ia.js)
  window.EZ_APP = { data: MUEBLES_DB, actual: () => ({ id: muebleActualId, paso: pasoIndiceActual }) };

  // Estado del reproductor de audio del paso
  let audioTimer = null;
  let audioElapsed = 0;
  let audioDuration = 45;
  let isPlayingAudio = false;
  let speechRate = 1;

  // Estado de la narración con voz artificial (Web Speech)
  let narrGen = 0, narrTotal = 0, narrChars = 0, narrPausada = false, lineaVoz = -1, ultimoBoundary = 0;

  // Estado de transformacion de la imagen 3D
  let rot = 0;
  let zoomed = false;

  // Estado de Accesibilidad Visual
  let accFontSizeClass = 'font-normal';
  let accThemeMode = 'light';
  let accContrastMode = 'standard';

  function applyAccessibilitySettings() {
    const masterOn = document.getElementById('chk-acc-master')?.checked ?? true;

    document.body.classList.remove('font-normal', 'font-large', 'font-xlarge');
    document.body.classList.add(masterOn ? accFontSizeClass : 'font-normal');

    document.body.classList.toggle('theme-dark', masterOn && accThemeMode === 'dark');
    document.body.classList.toggle('high-contrast', masterOn && accContrastMode === 'high');

    const pctLabel = document.getElementById('acc-size-pct-label');
    if (pctLabel) {
      if (!masterOn) {
        pctLabel.textContent = 'Modo accesibilidad desactivado (+0%)';
      } else if (accFontSizeClass === 'font-large') {
        pctLabel.textContent = '+25% (Texto e instrucciones ampliadas)';
      } else if (accFontSizeClass === 'font-xlarge') {
        pctLabel.textContent = '+45% (Lectura maxima en instrucciones)';
      } else {
        pctLabel.textContent = '+0% (Tamano estandar)';
      }
    }
  }

  function formatSeconds(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateTranscriptHighlight() {
    const items = document.querySelectorAll('#audio-steps-list .audio-step-item');
    if (!items.length) return;
    let activeLine;
    if (narrTotal && (isPlayingAudio || narrPausada)) {
      activeLine = Math.min(items.length - 1, Math.max(0, lineaVoz));
    } else {
      const ratio = audioDuration > 0 ? audioElapsed / audioDuration : 0;
      activeLine = Math.min(items.length - 1, Math.floor(ratio * items.length));
    }
    items.forEach((el, idx) => {
      el.classList.toggle('active-yellow', idx === activeLine);
    });
  }

  function updateAudioUI() {
    const timeText = `${formatSeconds(audioElapsed)} / ${formatSeconds(audioDuration)}`;
    const pct = audioDuration > 0 ? Math.min(100, (audioElapsed / audioDuration) * 100) : 0;

    const timeDisplay = document.getElementById('audio-time-display');
    const progressFill = document.getElementById('audio-progress-fill');
    if (timeDisplay) timeDisplay.textContent = timeText;
    if (progressFill) progressFill.style.width = `${pct}%`;

    const agTimeDisplay = document.getElementById('audioguia-time-display');
    const agProgressFill = document.getElementById('audioguia-progress-fill');
    if (agTimeDisplay) agTimeDisplay.textContent = timeText;
    if (agProgressFill) agProgressFill.style.width = `${pct}%`;

    updateTranscriptHighlight();
  }

  function setPlayButtonsLabel(label) {
    const btn1 = document.getElementById('btn-play-step');
    const btn2 = document.getElementById('btn-speak-step');
    if (btn1) btn1.textContent = label;
    if (btn2) btn2.textContent = label;
  }

  // ----- Voz artificial: elige una voz en español del dispositivo -----
  function elegirVoz() {
    if (!('speechSynthesis' in window)) return null;
    const vs = window.speechSynthesis.getVoices().filter(v => /^es([-_]|$)/i.test(v.lang));
    if (!vs.length) return null;
    const calidad = v => (/natural|online|neural/i.test(v.name) ? 2 : 0) + (/google/i.test(v.name) ? 1 : 0);
    for (const code of ['es-pe', 'es-mx', 'es-us', 'es-419', 'es-es']) {
      const delIdioma = vs.filter(v => v.lang.replace('_', '-').toLowerCase() === code).sort((a, b) => calidad(b) - calidad(a));
      if (delIdioma.length) return delIdioma[0];
    }
    return vs.sort((a, b) => calidad(b) - calidad(a))[0];
  }

  function nuevaLocucion(texto) {
    const u = new SpeechSynthesisUtterance(texto);
    const v = elegirVoz();
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'es-ES'; }
    u.rate = speechRate;
    return u;
  }

  // Texto que se narra del paso actual: título y cada instrucción (sin los números "1.", "2.")
  function lineasNarracion() {
    const m = MUEBLES_DB[muebleActualId];
    const p = m && m.pasos[pasoIndiceActual];
    if (!p) return [];
    const limpias = (p.transcripcion || [p.desc]).map(l => l.replace(/^\d+\.\s*/, ''));
    return [`Paso ${pasoIndiceActual + 1}. ${p.titulo}.`, ...limpias];
  }

  function estimarDuracion() {
    const chars = lineasNarracion().join(' ').length;
    return Math.max(5, Math.round(chars / (14 * speechRate)));
  }

  function detenerVoz() {
    narrGen++;
    if (audioTimer) clearInterval(audioTimer);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
    }
    narrPausada = false;
    narrTotal = 0;
    narrChars = 0;
    lineaVoz = -1;
    isPlayingAudio = false;
    setPlayButtonsLabel('PLAY');
  }

  function resetAudioPlayer() {
    detenerVoz();
    audioElapsed = 0;
    audioDuration = estimarDuracion();
    updateAudioUI();
  }

  function renderAudioGuiaTranscript() {
    const mueble = MUEBLES_DB[muebleActualId];
    if (!mueble) return;
    const paso = mueble.pasos[pasoIndiceActual] || mueble.pasos[0];
    const total = mueble.pasos.length;

    const heading = document.getElementById('audioguia-main-heading');
    if (heading) heading.textContent = `Audio-guía - ${mueble.nombre}`;

    const sub = document.getElementById('audioguia-subtitle');
    if (sub) sub.textContent = `Escucha las instrucciones del Paso ${pasoIndiceActual + 1} de ${total} (${paso.titulo})`;

    const tHeading = document.getElementById('audioguia-transcript-heading');
    if (tHeading) tHeading.textContent = `Instrucciones: ${paso.titulo}`;

    const listEl = document.getElementById('audio-steps-list');
    if (!listEl) return;

    listEl.innerHTML = '';
    const lineas = paso.transcripcion || [paso.desc];
    lineas.forEach((linea, idx) => {
      const div = document.createElement('div');
      div.className = 'audio-step-item' + (idx === 0 ? ' active-yellow' : '');
      div.textContent = linea;
      div.addEventListener('click', () => {
        document.querySelectorAll('#audio-steps-list .audio-step-item').forEach(i => i.classList.remove('active-yellow'));
        div.classList.add('active-yellow');
        detenerVoz();
        updateAudioUI();
        speakCustomText(linea.replace(/^\d+\.\s*/, ''));
      });
      listEl.appendChild(div);
    });
  }

  function speakCustomText(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(nuevaLocucion(text));
  }

  function sincronizarProgreso() {
    audioElapsed = narrTotal > 0 ? Math.round((narrChars / narrTotal) * audioDuration) : audioElapsed;
    updateAudioUI();
  }

  function terminarNarracion() {
    if (audioTimer) clearInterval(audioTimer);
    isPlayingAudio = false;
    narrPausada = false;
    lineaVoz = -1;
    audioElapsed = audioDuration;
    setPlayButtonsLabel('PLAY');
    updateAudioUI();
  }

  function hablarLinea(i, lineas, gen) {
    if (gen !== narrGen) return;
    if (i >= lineas.length) { terminarNarracion(); return; }
    lineaVoz = i - 1; // la línea 0 es el título del paso
    updateTranscriptHighlight();
    const u = nuevaLocucion(lineas[i]);
    const base = lineas.slice(0, i).reduce((t, l) => t + l.length, 0);
    u.onboundary = (e) => {
      if (gen !== narrGen) return;
      ultimoBoundary = Date.now();
      narrChars = base + (e.charIndex || 0);
      sincronizarProgreso();
    };
    u.onend = () => {
      if (gen !== narrGen) return;
      narrChars = base + lineas[i].length;
      sincronizarProgreso();
      hablarLinea(i + 1, lineas, gen);
    };
    u.onerror = (e) => {
      if (gen !== narrGen) return;
      if (e && (e.error === 'canceled' || e.error === 'interrupted')) return;
      hablarLinea(i + 1, lineas, gen);
    };
    window.speechSynthesis.speak(u);
  }

  function arrancarTemporizador(conVoz) {
    if (audioTimer) clearInterval(audioTimer);
    audioTimer = setInterval(() => {
      // Con voz, el avance lo marca lo que se va diciendo; el reloj solo rellena si el navegador no avisa
      if (conVoz && Date.now() - ultimoBoundary < 1500) return;
      const tope = conVoz ? audioDuration - 1 : audioDuration;
      if (audioElapsed < tope) {
        audioElapsed += 1;
        updateAudioUI();
      } else if (!conVoz) {
        terminarNarracion();
      }
    }, 1000);
  }

  function startAudioPlayback() {
    if (isPlayingAudio) return;
    const conVoz = 'speechSynthesis' in window;
    isPlayingAudio = true;
    setPlayButtonsLabel('ON');

    // Reanudar una narración en pausa
    if (conVoz && narrPausada) {
      narrPausada = false;
      window.speechSynthesis.resume();
      arrancarTemporizador(true);
      return;
    }

    // Nueva narración del paso actual
    const lineas = lineasNarracion();
    narrTotal = lineas.reduce((t, l) => t + l.length, 0);
    narrChars = 0;
    audioElapsed = 0;
    audioDuration = estimarDuracion();
    ultimoBoundary = 0;
    narrGen++;
    const gen = narrGen;
    updateAudioUI();
    arrancarTemporizador(conVoz);
    if (conVoz) {
      window.speechSynthesis.cancel();
      setTimeout(() => hablarLinea(0, lineas, gen), 80);
    }
  }

  function pauseAudioPlayback() {
    if (audioTimer) clearInterval(audioTimer);
    if (isPlayingAudio && narrTotal && 'speechSynthesis' in window && audioElapsed < audioDuration) {
      window.speechSynthesis.pause();
      narrPausada = true;
    } else {
      detenerVoz();
    }
    isPlayingAudio = false;
    setPlayButtonsLabel('PLAY');
  }

  function seleccionarPasoGuia(index) {
    const mueble = MUEBLES_DB[muebleActualId];
    if (!mueble || !mueble.pasos[index]) return;

    pasoIndiceActual = index;
    const total = mueble.pasos.length;
    const paso = mueble.pasos[index];

    document.getElementById('step-pill-label').textContent = `Paso ${index + 1} de ${total}`;
    document.getElementById('step-title-label').textContent = paso.titulo;
    document.getElementById('guia3d-step-desc').textContent = paso.desc;

    // Actualizar vista previa de accesibilidad con el paso actual
    const prevTag = document.getElementById('acc-preview-step-tag');
    const prevText = document.getElementById('acc-preview-step-text');
    if (prevTag) prevTag.textContent = `Paso ${index + 1} (${mueble.nombre})`;
    if (prevText) prevText.textContent = (paso.transcripcion && paso.transcripcion[0]) ? paso.transcripcion[0] : paso.desc;

    const pct = Math.round(((index + 1) / total) * 100);
    document.getElementById('step-progress-fill').style.width = `${pct}%`;

    document.querySelectorAll('#guia3d-steps-buttons .v-thumb').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === index);
    });

    renderAudioGuiaTranscript();
    resetAudioPlayer(paso.duracion);
  }

  function renderBotonesPasosGuia() {
    const container = document.getElementById('guia3d-steps-buttons');
    const mueble = MUEBLES_DB[muebleActualId];
    if (!container || !mueble) return;

    container.innerHTML = '';
    mueble.pasos.forEach((_, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'v-thumb' + (idx === 0 ? ' active' : '');
      btn.textContent = `P${idx + 1}`;
      btn.addEventListener('click', () => seleccionarPasoGuia(idx));
      container.appendChild(btn);
    });
  }

  function renderHerrajesTabContent(hwKey) {
    const mueble = MUEBLES_DB[muebleActualId];
    if (!mueble || !mueble.herrajesCompatibles) return;

    const grupo = mueble.herrajesCompatibles[hwKey];
    if (!grupo) return;

    document.querySelectorAll('#herrajes-tabs-row .cat-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.hwKey === hwKey);
    });

    const grid = document.getElementById('herrajes-cards-grid');
    if (grid) {
      grid.innerHTML = '';
      grupo.opciones.forEach((op, idx) => {
        const badgeCode = idx === 0 ? 'ORIGINAL' : `ALTERNATIVA ${idx}`;
        let compatClass = 'compat-green';
        if (op.compatibilidad < 75) compatClass = 'compat-red';
        else if (op.compatibilidad < 85) compatClass = 'compat-amber';

        const card = document.createElement('div');
        card.className = 'surface-card';
        card.innerHTML = `
          <div class="hw-badge-stage">
            <span class="hw-code-chip">${badgeCode}</span>
            <span class="hw-measure-text">${op.medida}</span>
          </div>
          <h3>${op.nombre}</h3>
          <span class="soft-blue-pill" style="margin: 0.4rem 0;">${op.rol}</span>
          <div><span class="${compatClass}">${op.compatibilidad}% compatible</span></div>
        `;
        grid.appendChild(card);
      });
    }

    const banner = document.getElementById('herrajes-security-banner');
    const secTitle = document.getElementById('herrajes-security-title');
    const secDesc = document.getElementById('herrajes-security-desc');
    if (banner && secTitle && secDesc) {
      banner.classList.toggle('warn', grupo.seguridadNivel === 'warn');
      secTitle.textContent = grupo.seguridadTitulo;
      secDesc.textContent = grupo.seguridadTexto;
    }
  }

  function renderHerrajesMueble() {
    const mueble = MUEBLES_DB[muebleActualId];
    if (!mueble || !mueble.herrajesCompatibles) return;

    const heading = document.getElementById('herrajes-main-heading');
    if (heading) heading.textContent = `Herrajes alternativos - ${mueble.nombre}`;

    const sub = document.getElementById('herrajes-subtitle');
    if (sub) sub.textContent = `Herrajes requeridos para ${mueble.nombre}: ${mueble.herrajes}`;

    const tabsRow = document.getElementById('herrajes-tabs-row');
    if (!tabsRow) return;

    const keys = Object.keys(mueble.herrajesCompatibles);
    tabsRow.innerHTML = '';

    keys.forEach((key, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-pill' + (idx === 0 ? ' active' : '');
      btn.dataset.hwKey = key;
      btn.textContent = mueble.herrajesCompatibles[key].etiqueta;
      btn.addEventListener('click', () => renderHerrajesTabContent(key));
      tabsRow.appendChild(btn);
    });

    if (keys.length > 0) {
      renderHerrajesTabContent(keys[0]);
    }
  }

  function cargarMueble(id, customImgSrc) {
    const m = MUEBLES_DB[id];
    if (!m) return;

    muebleActualId = id;
    imagenMuebleActual = customImgSrc || m.img;

    document.getElementById('ficha-title').textContent = m.nombre;
    document.getElementById('ficha-subtitle').textContent = m.subtitulo;
    document.getElementById('ficha-time').textContent = m.tiempo;
    document.getElementById('ficha-diff').textContent = m.dificultad;
    document.getElementById('ficha-hw').textContent = m.herrajes;
    document.getElementById('ficha-alto').textContent = m.alto;
    document.getElementById('ficha-ancho').textContent = m.ancho;
    document.getElementById('ficha-fondo').textContent = m.fondo;

    const fichaImg = document.getElementById('ficha-img');
    if (fichaImg) {
      fichaImg.style.display = 'block';
      fichaImg.src = imagenMuebleActual;
    }

    document.getElementById('guia3d-main-heading').textContent = `Guía 3D - Paso a paso (${m.nombre})`;
    const guiaImg = document.getElementById('guia3d-img');
    if (guiaImg) {
      guiaImg.style.display = 'block';
      guiaImg.src = imagenMuebleActual;
      guiaImg.style.transform = 'rotate(0deg) scale(1)';
    }
    rot = 0;
    zoomed = false;
    renderBotonesPasosGuia();
    seleccionarPasoGuia(0);

    const arHint = document.getElementById('ar-hint-text');
    if (arHint) arHint.textContent = `Apunta al piso para colocar: ${m.nombre}`;

    const arImg = document.getElementById('ar-img');
    if (arImg) {
      arImg.style.display = 'block';
      arImg.src = imagenMuebleActual;
    }

    renderHerrajesMueble();
  }

  cargarMueble('m1');

  const backdrop = document.createElement('div');
  backdrop.className = 'sidebar-backdrop';
  document.body.appendChild(backdrop);

  function setMobileMenu(open) {
    if (!sidebar) return;
    sidebar.classList.toggle('open', open);
    backdrop.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function switchView(targetId) {
    if (targetId !== 'view-guia3d' && targetId !== 'view-audioguia' && isPlayingAudio) {
      pauseAudioPlayback();
    }

    views.forEach(v => v.classList.remove('active'));
    const target = document.getElementById(targetId);
    if (target) target.classList.add('active');

    if (targetId === 'view-editar-perfil') {
      document.getElementById('edit-prof-name').value = document.getElementById('profile-display-name').textContent;
      document.getElementById('edit-prof-email').value = document.getElementById('profile-display-email').textContent;
      document.getElementById('edit-profile-error').classList.add('hidden');
    }

    if (targetId === 'view-cambiar-avatar') {
      const currentAvatar = document.getElementById('profile-main-avatar');
      if (currentAvatar && currentAvatar.src) {
        document.getElementById('avatar-preview-img').src = currentAvatar.src;
      }
    }

    const navTarget = (targetId === 'view-editar-perfil' || targetId === 'view-cambiar-avatar') ? 'view-perfil' : targetId;
    navItems.forEach(btn => btn.classList.toggle('active', btn.dataset.view === navTarget));
    mobBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.view === navTarget));
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-view]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (el.dataset.mueble) {
        const cardImg = el.querySelector('img');
        const imgSrc = cardImg ? cardImg.getAttribute('src') : null;
        cargarMueble(el.dataset.mueble, imgSrc);
      }
      switchView(el.dataset.view);
    });
  });

  const btnMenu = document.getElementById('btn-mobile-menu');
  if (btnMenu && sidebar) {
    btnMenu.addEventListener('click', (e) => {
      e.stopPropagation();
      setMobileMenu(!sidebar.classList.contains('open'));
    });
  }

  backdrop.addEventListener('click', () => setMobileMenu(false));

  // Controles de transformacion de la imagen 3D
  const guiaImgEl = document.getElementById('guia3d-img');

  function applyImageTransform() {
    if (!guiaImgEl) return;
    const scaleVal = zoomed ? 1.25 : 1;
    guiaImgEl.style.transform = `rotate(${rot}deg) scale(${scaleVal})`;
  }

  document.getElementById('btn-rotate-3d').addEventListener('click', () => {
    rot = (rot + 90) % 360;
    applyImageTransform();
  });

  document.getElementById('btn-prev-angle').addEventListener('click', () => {
    rot = (rot - 45 + 360) % 360;
    applyImageTransform();
  });

  document.getElementById('btn-next-angle').addEventListener('click', () => {
    rot = (rot + 45) % 360;
    applyImageTransform();
  });

  document.getElementById('btn-toggle-wire').addEventListener('click', () => {
    zoomed = !zoomed;
    applyImageTransform();
  });

  document.getElementById('btn-fit-view').addEventListener('click', () => {
    rot = 0;
    zoomed = false;
    applyImageTransform();
  });

  // Controles de reproduccion en Guía 3D
  document.getElementById('btn-play-step').addEventListener('click', () => {
    if (isPlayingAudio) {
      pauseAudioPlayback();
    } else {
      startAudioPlayback();
    }
  });

  document.getElementById('btn-step-pause').addEventListener('click', pauseAudioPlayback);

  document.getElementById('btn-step-prev').addEventListener('click', () => {
    if (audioElapsed > 5) {
      // Rebobinar: vuelve a narrar el paso desde el principio
      detenerVoz();
      audioElapsed = 0;
      updateAudioUI();
      startAudioPlayback();
    } else if (pasoIndiceActual > 0) {
      seleccionarPasoGuia(pasoIndiceActual - 1);
    } else {
      audioElapsed = 0;
      updateAudioUI();
    }
  });

  document.getElementById('btn-step-next').addEventListener('click', () => {
    const totalPasos = MUEBLES_DB[muebleActualId].pasos.length;
    if (pasoIndiceActual < totalPasos - 1) {
      seleccionarPasoGuia(pasoIndiceActual + 1);
    } else {
      detenerVoz();
      audioElapsed = audioDuration;
      updateAudioUI();
    }
  });

  // Audio-guía reproductor y velocidad de voz
  document.querySelectorAll('.speed-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.speed-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      speechRate = parseFloat(btn.dataset.rate);
      if (!isPlayingAudio && !narrPausada) { audioDuration = estimarDuracion(); updateAudioUI(); }
    });
  });

  document.getElementById('btn-speak-step').addEventListener('click', () => {
    if (isPlayingAudio) {
      pauseAudioPlayback();
    } else {
      startAudioPlayback();
    }
  });

  // Modal
  const modalOverlay = document.getElementById('modal-overlay');
  function openModal(title, html) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = html;
    modalOverlay.classList.remove('hidden');
  }
  document.getElementById('btn-close-modal').addEventListener('click', () => modalOverlay.classList.add('hidden'));

  // Guardar cambios de Editar Perfil
  const editProfileForm = document.getElementById('edit-profile-form');
  if (editProfileForm) {
    editProfileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const newName = document.getElementById('edit-prof-name').value.trim();
      const newEmail = document.getElementById('edit-prof-email').value.trim();
      const errBox = document.getElementById('edit-profile-error');

      if (!newName || !newEmail.includes('@')) {
        errBox.textContent = 'Ingresa un nombre y un correo electronico valido.';
        errBox.classList.remove('hidden');
        return;
      }

      errBox.classList.add('hidden');
      document.getElementById('profile-display-name').textContent = newName;
      document.getElementById('profile-display-email').textContent = newEmail;
      document.getElementById('topbar-user-name').textContent = newName;
      document.getElementById('home-greeting-title').textContent = `Hola, ${newName}`;
      document.getElementById('home-breadcrumb-name').textContent = `Hola, ${newName}`;

      switchView('view-perfil');
      openModal('Perfil actualizado', `<p>Tus datos se guardaron correctamente como <strong>${newName}</strong>.</p>`);
    });
  }

  // Cambiar Avatar
  let pendingAvatarSrc = null;
  const inputAvatarFile = document.getElementById('input-avatar-file');
  const avatarPreviewImg = document.getElementById('avatar-preview-img');

  if (inputAvatarFile) {
    inputAvatarFile.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      document.getElementById('avatar-file-label').textContent = file.name;
      const reader = new FileReader();
      reader.onload = (ev) => {
        pendingAvatarSrc = ev.target.result;
        avatarPreviewImg.src = pendingAvatarSrc;
      };
      reader.readAsDataURL(file);
    });
  }

  document.querySelectorAll('.preset-avatar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      pendingAvatarSrc = btn.dataset.src;
      avatarPreviewImg.src = pendingAvatarSrc;
    });
  });

  const btnSaveAvatar = document.getElementById('btn-save-avatar');
  if (btnSaveAvatar) {
    btnSaveAvatar.addEventListener('click', () => {
      if (pendingAvatarSrc) {
        const mainAvatar = document.getElementById('profile-main-avatar');
        mainAvatar.style.display = 'block';
        mainAvatar.src = pendingAvatarSrc;

        const topbarWrap = document.getElementById('topbar-avatar-wrap');
        topbarWrap.innerHTML = `<img src="${pendingAvatarSrc}" alt="Avatar" />`;
      }
      switchView('view-perfil');
      openModal('Avatar actualizado', '<p>Tu nueva foto de perfil se aplico correctamente.</p>');
    });
  }

  // Buscador y QR
  const searchForm = document.getElementById('global-search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = document.getElementById('global-search-input').value.trim();
      if (q) switchView('view-catalogo');
    });
  }

  document.getElementById('btn-open-qr').addEventListener('click', () => {
    openModal('Escanear QR', '<p>Apunta la camara al codigo QR de tu caja para cargar el manual 3D.</p>');
  });

  // Accesibilidad Visual: interruptor maestro, tamano de texto, tema y contraste
  const chkAccMaster = document.getElementById('chk-acc-master');
  if (chkAccMaster) {
    chkAccMaster.addEventListener('change', applyAccessibilitySettings);
  }

  document.querySelectorAll('.acc-size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.acc-size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      accFontSizeClass = btn.dataset.size;
      applyAccessibilitySettings();
    });
  });

  document.querySelectorAll('.acc-theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.acc-theme-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      accThemeMode = btn.dataset.theme;
      applyAccessibilitySettings();
    });
  });

  document.querySelectorAll('.acc-contrast-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.acc-contrast-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      accContrastMode = btn.dataset.contrast;
      applyAccessibilitySettings();
    });
  });

  applyAccessibilitySettings();

  // Catálogo filtros
  document.querySelectorAll('#view-catalogo .cat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#view-catalogo .cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const f = pill.dataset.filter;
      document.querySelectorAll('.catalog-item-card').forEach(card => {
        card.style.display = (f === 'todos' || card.dataset.category === f) ? 'block' : 'none';
      });
    });
  });

  // Cargar instrucciones
  ['btn-upload-pdf', 'btn-upload-photo', 'btn-upload-audio'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => switchView('view-guia3d'));
  });

  // Soporte Técnico formulario
  document.getElementById('support-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const err = document.getElementById('support-error-box');
    const name = document.getElementById('sup-name').value.trim();
    const email = document.getElementById('sup-email').value.trim();
    const desc = document.getElementById('sup-desc').value.trim();
    if (!name || !email.includes('@') || !desc) {
      err.textContent = 'Completa tu nombre, correo valido y descripcion.';
      err.classList.remove('hidden');
      return;
    }
    err.classList.add('hidden');
    openModal('Solicitud enviada', `<p>Gracias <strong>${name}</strong>, nuestro equipo tecnico te respondera a <strong>${email}</strong>.</p>`);
    e.target.reset();
  });
});
