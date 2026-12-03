/* EZASSEMBLY - WikiEssamble (apartado pensado para el segmento 3: personas mayores)
   - Por cada paso del mueble, la IA SIMULA que busca en foros, YouTube y TikTok y arma una ficha:
     foto explicativa, explicación sencilla, comentarios de foro, videos de referencia y consejo corto.
   - Es una simulación: los comentarios, canales y títulos son de ejemplo (precargados en este archivo).
     Los botones "Buscar en YouTube / TikTok" sí abren la búsqueda real con el mueble y el paso.
   - Para cambiar el nombre del apartado: edita NOMBRE aquí y el texto del menú en index.html. */

window.EZWiki = (function () {
  const NOMBRE = 'WikiEssamble';

  /* ---------- Contenido simulado por mueble y paso ----------
     foto: 'mueble' | 'union' | 'perno'  (foto de detalle junto a la foto del mueble)
     foros: [usuario, comentario]   yt: [título, canal, duración]   tt: [título, @usuario]
     consejo: frase corta y clara   necesitas: lista de lo que se usa en el paso */
  const WIKI = {
    m1: [
      { foto: 'perno', necesitas: ['Manta o cartón', 'Vasitos para separar tornillos', 'Lista de piezas'],
        foros: [['Hector_Carpintero', 'Antes de abrir nada, pongan una manta en el piso. La melamina se raya con nada. Y cuenten los tornillos contra la lista: siempre falta o sobra alguno.'], ['Rosa_M', 'Yo ponía cada tipo de tornillo en un vasito. Me salvó cuando llegué al paso de las patas.']],
        yt: ['Cómo ordenar las piezas antes de armar un mueble', 'Hogar Fácil', '6:42'], tt: ['El truco del vasito para no perder tornillos', '@armadoconmaña'],
        consejo: 'No avances hasta que cada pieza tenga su lugar sobre la manta.' },
      { foto: 'union', necesitas: ['Tarugos de madera', 'Travesaños inferiores', 'Un trapo húmedo'],
        foros: [['Don_Lucho58', 'Los tarugos entran justos. No los metan a golpes fuertes, mejor con un martillo de goma o con un trapo encima del martillo.'], ['Marta_en_casa', 'Si el tarugo no entra, revisen que el hueco esté del lado correcto. A mí me pasó al revés.']],
        yt: ['Cómo usar tarugos de madera sin romper el tablero', 'Taller en Casa', '8:15'], tt: ['Tarugos: así entran sin golpes', '@maestroarmador'],
        consejo: 'Primero junta todo sin apretar. Aprieta recién cuando todo encaje.' },
      { foto: 'perno', necesitas: ['4 patas inclinadas', 'Pernos Allen', 'Llave Allen'],
        foros: [['Pepe_Muebles', 'Las patas inclinadas tienen un lado "arriba". Si las ponen al revés el escritorio queda chueco. Miren la inclinación antes de atornillar.'], ['Carmen_L', 'Apreté primero a mano y luego con la llave, dando una vuelta a cada perno por turno, como las llantas del carro.']],
        yt: ['Cómo colocar patas inclinadas en un escritorio', 'Hogar Fácil', '5:30'], tt: ['Patas inclinadas: cuál va para dónde', '@armadoconmaña'],
        consejo: 'Aprieta los pernos por turnos, una vuelta a cada uno, para que no se tuerza.' },
      { foto: 'union', necesitas: ['Panel lateral', 'Tornillos de melamina', 'Destornillador'],
        foros: [['Hector_Carpintero', 'Pidan ayuda para sostener el panel. Entre dos personas todo es más fácil y no se golpea el borde.'], ['Lola_62', 'Yo apoyé el panel contra la pared mientras ponía los tornillos. Funcionó bien.']],
        yt: ['Unir un panel lateral sin que se mueva', 'Taller en Casa', '7:05'], tt: ['Un panel firme con un ayudante', '@maestroarmador'],
        consejo: 'Apoya el panel contra la pared o pide a alguien que lo sostenga.' },
      { foto: 'mueble', necesitas: ['Cajonera', 'Tornillos de melamina', 'Cinta para sujetar los cajones'],
        foros: [['Rosa_M', 'Antes de atornillar la cajonera, pongan cinta para que los cajones no se salgan y les caigan en el pie.'], ['Don_Lucho58', 'Revisen que los cajones abran y cierren antes de apretar todo. Después ya no se puede mover.']],
        yt: ['Instalar una cajonera en un escritorio paso a paso', 'Hogar Fácil', '9:20'], tt: ['Cajones sin que se salgan', '@armadoconmaña'],
        consejo: 'Prueba abrir y cerrar los cajones antes del último apriete.' },
      { foto: 'mueble', necesitas: ['Tablero superior', 'Pernos finales', 'Ayuda de otra persona'],
        foros: [['Pepe_Muebles', 'El tablero superior pesa y es grande. Háganlo entre dos y apóyenlo despacio para no dañar las esquinas.'], ['Marta_en_casa', 'Al final revisé con un nivel de burbuja. Mi escritorio estaba un poquito inclinado y lo corregí en 2 minutos.']],
        yt: ['Colocar la cubierta superior y nivelar', 'Taller en Casa', '6:10'], tt: ['Nivelar tu escritorio en 1 minuto', '@maestroarmador'],
        consejo: 'Al terminar, revisa que no se mueva. Si cojea, ajusta las patas.' }
    ],
    m2: [
      { foto: 'mueble', necesitas: ['Parantes verticales', 'Lápiz', 'Cinta métrica'],
        foros: [['Don_Lucho58', 'Los parantes parecen iguales pero uno tiene los huecos del lado contrario. Marquen con lápiz "izquierda" y "derecha".'], ['Carmen_L', 'Los acosté en el piso sobre una manta para ver bien los huecos antes de seguir.']],
        yt: ['Preparar los parantes de un estante vertical', 'Hogar Fácil', '4:50'], tt: ['Marca izquierda y derecha con lápiz', '@armadoconmaña'],
        consejo: 'Marca con lápiz izquierda y derecha para no confundirte.' },
      { foto: 'union', necesitas: ['Tarugos guía', 'Pegamento para madera (opcional)', 'Trapo'],
        foros: [['Hector_Carpintero', 'Una gotita de pegamento en cada tarugo hace que el estante quede más firme. Limpien el sobrante con trapo húmedo.'], ['Lola_62', 'Metí los tarugos poco a poco, sin apurarme. Si entra a la mitad, saquen y revisen el hueco.']],
        yt: ['Tarugos guía: cómo ponerlos bien', 'Taller en Casa', '5:40'], tt: ['Tarugo recto, tarugo firme', '@maestroarmador'],
        consejo: 'Empuja el tarugo derecho, sin torcerlo.' },
      { foto: 'perno', necesitas: ['Repisas centrales', 'Tornillos Confirmat', 'Llave Allen'],
        foros: [['Pepe_Muebles', 'Las repisas centrales van con la cara bonita hacia arriba. Revisen antes de atornillar.'], ['Rosa_M', 'No aprieten del todo hasta poner todas las repisas. Así se acomodan sin forzar.']],
        yt: ['Fijar repisas centrales en un estante', 'Hogar Fácil', '7:25'], tt: ['Repisas parejas sin nivel', '@armadoconmaña'],
        consejo: 'Pon todas las repisas y recién después aprieta todo.' },
      { foto: 'mueble', necesitas: ['Tablero superior', 'Tablero inferior', 'Ayuda de otra persona'],
        foros: [['Marta_en_casa', 'Para cerrar los tableros, volteen el estante con cuidado entre dos. Solos es fácil que se tuerza.'], ['Don_Lucho58', 'Revisen que todas las esquinas queden a escuadra antes del apriete final.']],
        yt: ['Cerrar un estante: tableros superior e inferior', 'Taller en Casa', '6:35'], tt: ['Esquinas a escuadra sin escuadra', '@maestroarmador'],
        consejo: 'Revisa que las esquinas queden rectas antes de apretar.' },
      { foto: 'perno', necesitas: ['Escuadras de pared', 'Tarugos y tornillos de pared', 'Taladro y lápiz'],
        foros: [['Hector_Carpintero', 'Este paso es de seguridad: el estante debe ir anclado a la pared. Busquen a alguien que los ayude con el taladro.'], ['Carmen_L', 'Mi hijo me ayudó a ubicar la pared firme. Antes de perforar, confirmen que no pasen cables ni tubos.']],
        yt: ['Anclar un estante a la pared de forma segura', 'Hogar Fácil', '10:05'], tt: ['Anclar el estante, tutorial rápido', '@armadoconmaña'],
        consejo: 'Este paso es de seguridad. Pide ayuda para taladrar la pared.' }
    ],
    m3: [
      { foto: 'perno', necesitas: ['Manta', 'Lista de piezas', 'Bolsa de herrajes'],
        foros: [['Rosa_M', 'Para la mesa de centro, separen las patas, los travesaños y la tornillería antes de empezar. Todo se vuelve más fácil.'], ['Pepe_Muebles', 'Tomen una foto de la lista de piezas con el celular, así no la pierden.']],
        yt: ['Clasificar piezas antes de armar una mesa', 'Hogar Fácil', '4:20'], tt: ['Ordenar piezas en 1 minuto', '@armadoconmaña'],
        consejo: 'Pon cada pieza junto a su dibujo del manual.' },
      { foto: 'union', necesitas: ['Base inferior', 'Pernos Allen', 'Llave Allen'],
        foros: [['Don_Lucho58', 'Armen la base boca abajo. Así ven bien todos los huecos y no se tuerce.'], ['Lola_62', 'No aprieten del todo: dejen un poquito de juego hasta terminar.']],
        yt: ['Ensamblar la base de una mesa de centro', 'Taller en Casa', '6:55'], tt: ['Base de mesa sin sufrir', '@maestroarmador'],
        consejo: 'Arma la base boca abajo para ver mejor.' },
      { foto: 'mueble', necesitas: ['Cubierta superior', 'Tornillos', 'Ayuda de otra persona'],
        foros: [['Hector_Carpintero', 'La cubierta es grande y se raya fácil. Pongan una manta y bájenla despacio sobre la base.'], ['Marta_en_casa', 'Confirmen que los huecos de la cubierta coincidan con la base antes de poner los tornillos.']],
        yt: ['Colocar la cubierta de una mesa de centro', 'Hogar Fácil', '5:15'], tt: ['Cubierta sin rayones', '@armadoconmaña'],
        consejo: 'Baja la cubierta despacio y revisa que los huecos coincidan.' },
      { foto: 'perno', necesitas: ['4 topes antideslizantes', 'Un lápiz', 'Mesa volteada con cuidado'],
        foros: [['Carmen_L', 'Los topes se pegan abajo de cada pata. Marquen con lápiz dónde van para que queden parejos.'], ['Pepe_Muebles', 'Si la mesa cojea, un tope bien puesto lo arregla.']],
        yt: ['Topes antideslizantes: cómo ponerlos', 'Taller en Casa', '3:40'], tt: ['Mesa firme sin cojear', '@maestroarmador'],
        consejo: 'Pega los topes parejos en las cuatro patas.' }
    ],
    m4: [
      { foto: 'union', necesitas: ['Paneles del marco', 'Tornillos', 'Destornillador'],
        foros: [['Hector_Carpintero', 'Para la cómoda, armen el marco sobre el piso, con manta. Es lo que más tiempo toma, no se apuren.'], ['Rosa_M', 'Revisen que el marco quede a escuadra midiendo las diagonales: si miden igual, está recto.']],
        yt: ['Armar el marco exterior de una cómoda', 'Hogar Fácil', '8:40'], tt: ['Marco recto: truco de las diagonales', '@armadoconmaña'],
        consejo: 'Si las dos diagonales miden igual, el marco está recto.' },
      { foto: 'perno', necesitas: ['Rieles laterales', 'Tornillos pequeños', 'Lápiz'],
        foros: [['Don_Lucho58', 'Los rieles tienen un lado izquierdo y uno derecho. Marquen con lápiz y comparen con el manual.'], ['Marta_en_casa', 'Los rieles deben estar a la misma altura a cada lado, si no los cajones se atoran.']],
        yt: ['Instalar rieles de cajones sin que se atoren', 'Taller en Casa', '9:10'], tt: ['Rieles a la misma altura', '@maestroarmador'],
        consejo: 'Mide la altura de cada riel: debe ser igual en ambos lados.' },
      { foto: 'union', necesitas: ['Panel trasero', 'Clavitos o tornillos', 'Martillo de goma'],
        foros: [['Lola_62', 'El panel trasero es delgado. Fíjenlo con cuidado: ayuda a que la cómoda no se mueva.'], ['Pepe_Muebles', 'Pongan el panel trasero con la cara lisa hacia adentro si el manual lo indica.']],
        yt: ['Fijar el panel trasero de una cómoda', 'Hogar Fácil', '5:50'], tt: ['Panel trasero en 2 minutos', '@maestroarmador'],
        consejo: 'El panel trasero hace que la cómoda quede firme. No lo omitas.' },
      { foto: 'mueble', necesitas: ['6 cajones', 'Tornillos para frentes', 'Mucho espacio'],
        foros: [['Rosa_M', 'Armen los 6 cajones uno por uno, revisando cada uno antes del siguiente. Es repetitivo pero sencillo.'], ['Don_Lucho58', 'Pongan música tranquila y tómense su tiempo: no hay apuro.']],
        yt: ['Armar 6 cajones paso a paso', 'Taller en Casa', '12:30'], tt: ['Cajones rápidos y bien armados', '@maestroarmador'],
        consejo: 'Arma un cajón a la vez. Cuando termines uno, haz el siguiente.' },
      { foto: 'perno', necesitas: ['Tiradores', 'Tornillos de tiradores', 'Cinta métrica'],
        foros: [['Carmen_L', 'Usen cinta de papel con marcas para ubicar los tiradores igualitos en todos los cajones.'], ['Hector_Carpintero', 'Al terminar, anclen la cómoda a la pared si hay niños en casa. Es un tema de seguridad.']],
        yt: ['Colocar tiradores parejos en una cómoda', 'Hogar Fácil', '4:55'], tt: ['Tiradores alineados', '@armadoconmaña'],
        consejo: 'Usa cinta de papel para marcar dónde va cada tirador.' }
    ]
  };

  const ETAPAS = ['Buscando en foros de armado…', 'Mirando videos de YouTube…', 'Revisando TikTok…', 'Resumiendo lo mejor para ti…'];
  const FUENTES = { union: '../assets/images/imagen8.png' };
  const TRABE = [
    'Respira y suelta lo que estés apretando. Nada se rompe por esperar.',
    'Vuelve al paso anterior y compara tus piezas con la foto de arriba.',
    'Revisa si alguna pieza está al revés (lado liso hacia afuera, huecos hacia adentro).',
    'No fuerces ninguna pieza. Si no entra fácil, algo no está en su lugar.',
    'Pide ayuda: un familiar, un vecino o el Soporte Técnico del menú.'
  ];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = {
    get: (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const $ = s => document.querySelector(s);

  let muebleId = null, pasoIdx = 0, tamano = store.get('ez_wiki_fs', 1), buscando = 0;
  const vistos = new Set();

  const abiertos = () => (window.EZDesbloqueo ? window.EZDesbloqueo.desbloqueados() : []);
  const db = () => (window.EZ_APP ? window.EZ_APP.data : {});

  function ytUrl(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }
  function ttUrl(q) { return 'https://www.tiktok.com/search?q=' + encodeURIComponent(q); }

  function pintarBase() {
    const root = $('#wiki-root');
    if (!root) return;
    const ab = abiertos().filter(id => db()[id]);
    if (!ab.length) {
      root.innerHTML = '<div class="surface-card wiki-vacio"><p>Todavía no tienes un mueble desbloqueado. Carga el PDF de instrucciones y vuelve aquí.</p></div>';
      return;
    }
    if (!muebleId || !ab.includes(muebleId)) {
      const act = window.EZ_APP ? window.EZ_APP.actual() : null;
      muebleId = act && ab.includes(act.id) ? act.id : ab[0];
      pasoIdx = 0;
    }
    const m = db()[muebleId];
    root.className = 'wiki-fs-' + tamano;
    root.innerHTML = `
      <div class="wiki-toolbar">
        <div class="wiki-muebles" role="tablist" aria-label="Mueble">${ab.map(id => `<button type="button" role="tab" class="wiki-chip${id === muebleId ? ' on' : ''}" data-m="${id}" aria-selected="${id === muebleId}">${esc(db()[id].nombre)}</button>`).join('')}</div>
        <div class="wiki-tam" role="group" aria-label="Tamaño de letra">
          <span>Letra</span>
          ${[1, 2, 3].map(n => `<button type="button" class="wiki-chip${n === tamano ? ' on' : ''}" data-fs="${n}" aria-label="Letra ${['normal', 'grande', 'muy grande'][n - 1]}" style="font-size:${0.85 + n * 0.2}rem">A</button>`).join('')}
        </div>
      </div>
      <div class="wiki-layout">
        <nav class="wiki-pasos" aria-label="Pasos de ${esc(m.nombre)}">
          <h2>Pasos</h2>
          ${m.pasos.map((p, i) => `<button type="button" class="wiki-paso${i === pasoIdx ? ' on' : ''}" data-p="${i}"><span class="wiki-num">${i + 1}</span><span>${esc(p.titulo)}</span></button>`).join('')}
        </nav>
        <div class="wiki-ficha" id="wiki-ficha" aria-live="polite"></div>
      </div>`;
    root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { muebleId = b.dataset.m; pasoIdx = 0; pintarBase(); });
    root.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => { tamano = +b.dataset.fs; store.set('ez_wiki_fs', tamano); root.className = 'wiki-fs-' + tamano; root.querySelectorAll('[data-fs]').forEach(x => x.classList.toggle('on', x === b)); });
    root.querySelectorAll('[data-p]').forEach(b => b.onclick = () => irPaso(+b.dataset.p));
    mostrarPaso();
  }

  function irPaso(i) {
    const m = db()[muebleId];
    if (!m || i < 0 || i >= m.pasos.length) return;
    pasoIdx = i;
    document.querySelectorAll('#wiki-root .wiki-paso').forEach((b, k) => b.classList.toggle('on', k === i));
    mostrarPaso();
  }

  /* Simulación de la búsqueda de la IA (solo la primera vez que se abre cada paso) */
  function mostrarPaso() {
    const ficha = $('#wiki-ficha');
    if (!ficha) return;
    const llave = muebleId + ':' + pasoIdx;
    const token = ++buscando;
    window.speechSynthesis && window.speechSynthesis.cancel();
    if (vistos.has(llave)) { pintarFicha(); return; }
    ficha.innerHTML = `<div class="surface-card wiki-buscando" role="status"><div class="wiki-lupa" aria-hidden="true"></div><h3>La IA está buscando ayuda para el paso ${pasoIdx + 1}</h3><p class="wiki-etapa" id="wiki-etapa">${ETAPAS[0]}</p><div class="wiki-barra"><i id="wiki-prog"></i></div></div>`;
    let e = 0;
    const tick = () => {
      if (token !== buscando) return;
      const t = $('#wiki-etapa'), p = $('#wiki-prog');
      if (!t || !p) return;
      if (e < ETAPAS.length) { t.textContent = ETAPAS[e]; p.style.width = ((e + 1) / ETAPAS.length * 100) + '%'; e++; setTimeout(tick, 650); }
      else { vistos.add(llave); pintarFicha(); }
    };
    setTimeout(tick, 60);
  }

  function pintarFicha() {
    const ficha = $('#wiki-ficha');
    const m = db()[muebleId], p = m.pasos[pasoIdx], w = (WIKI[muebleId] || [])[pasoIdx];
    if (!ficha || !p) return;
    const q = `${m.nombre} ${p.titulo} cómo armar`;
    const nForos = w ? w.foros.length : 0;
    const detalle = w && FUENTES[w.foto] ? FUENTES[w.foto] : m.img;
    const detalleCap = w && w.foto === 'union' ? 'Detalle: cómo se unen las piezas' : w && w.foto === 'perno' ? 'Acercamiento a las uniones del mueble' : 'Vista general del mueble';
    const pasosTxt = (p.transcripcion || []).map(t => `<li>${esc(t.replace(/^\d+\.\s*/, ''))}</li>`).join('');
    ficha.innerHTML = `
      <article class="surface-card wiki-card">
        <p class="wiki-etq">PASO ${pasoIdx + 1} DE ${m.pasos.length} · ${esc(m.nombre)}</p>
        <h2>${esc(p.titulo)}</h2>
        <p class="wiki-resumen" role="note">La IA revisó ${nForos} comentarios de foros, ${w ? 1 : 0} video de YouTube y ${w ? 1 : 0} de TikTok <em>(ejemplos simulados)</em>.</p>

        <div class="wiki-fotos">
          <figure><div class="wiki-foto"><img src="${m.img}" alt="Foto del ${esc(m.nombre)}" /></div><figcaption>Foto del mueble terminado</figcaption></figure>
          <figure><div class="wiki-foto${w && w.foto === 'perno' ? ' zoom' : ''}"><img src="${detalle}" alt="${esc(detalleCap)}" /></div><figcaption>${esc(detalleCap)}</figcaption></figure>
        </div>

        <h3>Qué hacer, en palabras simples</h3>
        <p class="wiki-grande">${esc(p.desc)}</p>
        ${pasosTxt ? `<ol class="wiki-lista">${pasosTxt}</ol>` : ''}

        ${w ? `<div class="wiki-consejo"><strong>Consejo clave</strong><p>${esc(w.consejo)}</p></div>
        <h3>Qué vas a necesitar</h3>
        <ul class="wiki-need">${w.necesitas.map(n => `<li>${esc(n)}</li>`).join('')}</ul>

        <h3>Lo que dicen en los foros <span class="wiki-sim">ejemplo</span></h3>
        ${w.foros.map(f => `<blockquote class="wiki-foro"><cite>${esc(f[0])}</cite><p>${esc(f[1])}</p></blockquote>`).join('')}

        <h3>Videos de referencia <span class="wiki-sim">ejemplo</span></h3>
        <div class="wiki-videos">
          <div class="wiki-video"><div class="wiki-mini yt" aria-hidden="true"><i></i><b>${esc(w.yt[2])}</b></div><div><strong>${esc(w.yt[0])}</strong><small>YouTube · ${esc(w.yt[1])}</small><a class="wiki-link" href="${ytUrl(q)}" target="_blank" rel="noopener">Buscar en YouTube</a></div></div>
          <div class="wiki-video"><div class="wiki-mini tt" aria-hidden="true"><i></i><b>0:45</b></div><div><strong>${esc(w.tt[0])}</strong><small>TikTok · ${esc(w.tt[1])}</small><a class="wiki-link" href="${ttUrl(q)}" target="_blank" rel="noopener">Buscar en TikTok</a></div></div>
        </div>` : '<p>Aún no hay referencias para este paso.</p>'}

        <div id="wiki-trabe" class="wiki-trabe hidden" role="region" aria-label="Ayuda si te trabaste"><h3>Si te trabaste, prueba esto</h3><ol>${TRABE.map(t => `<li>${esc(t)}</li>`).join('')}</ol></div>

        <div class="wiki-acciones">
          <button type="button" class="soft-back-btn" id="wiki-ant" ${pasoIdx === 0 ? 'disabled' : ''}>Paso anterior</button>
          <button type="button" class="soft-back-btn" id="wiki-voz">Escuchar</button>
          <button type="button" class="soft-back-btn" id="wiki-trabe-btn" aria-expanded="false">¿Me trabé?</button>
          <button type="button" class="btn-bright-blue" id="wiki-sig" ${pasoIdx === m.pasos.length - 1 ? 'disabled' : ''}>Siguiente paso</button>
        </div>
      </article>`;
    $('#wiki-ant').onclick = () => irPaso(pasoIdx - 1);
    $('#wiki-sig').onclick = () => irPaso(pasoIdx + 1);
    $('#wiki-trabe-btn').onclick = e => { const t = $('#wiki-trabe'); const h = t.classList.toggle('hidden'); e.currentTarget.setAttribute('aria-expanded', String(!h)); };
    $('#wiki-voz').onclick = () => {
      const s = window.speechSynthesis;
      if (!s) return;
      if (s.speaking) { s.cancel(); return; }
      const texto = `Paso ${pasoIdx + 1}. ${p.titulo}. ${p.desc}. ${(p.transcripcion || []).join(' ')} ${w ? 'Consejo: ' + w.consejo : ''}`;
      const u = new SpeechSynthesisUtterance(texto); u.lang = 'es-PE'; u.rate = 0.9;
      s.speak(u);
    };
  }

  function refresh() {
    const ab = abiertos();
    document.querySelectorAll('.nav-item[data-view="view-wiki"]').forEach(b => b.classList.toggle('nav-locked', !ab.length));
    const v = $('#view-wiki');
    if (v && v.classList.contains('active')) pintarBase();
  }

  function _init() {
    const v = $('#view-wiki');
    if (!v) return;
    new MutationObserver(() => { if (v.classList.contains('active')) pintarBase(); }).observe(v, { attributes: true, attributeFilter: ['class'] });
    const authEl = document.querySelector('.auth-overlay');
    if (authEl) new MutationObserver(refresh).observe(authEl, { attributes: true, attributeFilter: ['class'] });
    refresh();
  }

  return { NOMBRE, refresh, _init };
})();

document.addEventListener('DOMContentLoaded', () => window.EZWiki._init());
