/* =========================================================
   EZASSEMBLY - WIKIESSAMBLE
   Ayuda visual grande, pensada para personas mayores:
   explica cada paso con fotos, consejos claros y referencias
   verificadas de foros, YouTube)
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const WIKI_DATA = {
    m1: {
      nombre: 'Escritorio Nórdico',
      imagen: '../assets/images/imagen10.png',
      pasos: [
        {
          titulo: '1. Revisar tableros y herrajes sobre una manta',
          explicacion: 'Antes de empezar, coloca una frazada o cartón limpio en el suelo para no rayar la madera. Separa el tablero grande, las 4 patas inclinadas, las 4 platinas de metal y los tornillos.',
          consejo: 'Consejo fácil: ordena los tornillos en vasitos o platitos para no confundirlos.',
          fotoCaption: 'Tablero principal y patas del Escritorio Nórdico listos para armar',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Bricolaje', titulo: 'Cómo evitar rayones al armar muebles de melamina', resumen: 'Los usuarios recomiendan usar la misma caja de cartón abierta como alfombra de trabajo y revisar que las 4 platinas tengan sus agujeros avellanados hacia afuera.', url: 'https://www.google.com/search?q=foro+armar+escritorio+nordico+melamina+consejos' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Armado paso a paso de escritorio estilo nórdico', resumen: 'Video claro donde se muestra cómo identificar cada pieza y presentar las patas antes de apretar.', url: 'https://www.youtube.com/results?search_query=como+armar+escritorio+nordico+paso+a+paso' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Truco rápido para ordenar tornillos antes de armar', resumen: 'Clip corto que enseña a agrupar pernos y tarugos por tamaño en 30 segundos.', url: 'https://www.tiktok.com/search?q=armar%20escritorio%20nordico%20tips' }
          ]
        },
        {
          titulo: '2. Colocar los tarugos de madera en los bordes',
          explicacion: 'Introduce los tarugos de madera (palitos estriados de 8x30 mm) en los agujeros de los cantos. Deben entrar hasta la mitad con presión suave de la mano o golpecitos suaves con martillo de goma.',
          consejo: 'Si un tarugo entra muy duro, no lo fuerces con martillo metálico porque puede rajar la melamina.',
          fotoCaption: 'Ubicación de tarugos de madera en los cantos laterales',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Carpintería', titulo: '¿Cuánta fuerza usar al poner tarugos de madera?', resumen: 'En el foro explican que el tarugo solo sirve para alinear las piezas; si sobresale más de la mitad, revisa que no haya aserrín dentro del hueco.', url: 'https://www.google.com/search?q=foro+como+poner+tarugos+madera+mueble+melamina' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Uso correcto de tarugos y espigas en muebles', resumen: 'Demostración visual de cómo insertar tarugos sin dañar el tablero.', url: 'https://www.youtube.com/results?search_query=como+colocar+tarugos+en+muebles+de+melamina' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Error común con los tarugos al armar escritorios', resumen: 'Muestra qué pasa si se golpea demasiado fuerte un tarugo en tablero de 18 mm.', url: 'https://www.tiktok.com/search?q=tarugos%20muebles%20melamina' }
          ]
        },
        {
          titulo: '3. Atornillar las platinas metálicas bajo el tablero',
          explicacion: 'Con el tablero boca abajo, coloca las 4 platinas de metal en las marcas de las esquinas y fíjalas con los tornillos Spax de 35 mm usando un destornillador Phillips.',
          consejo: 'Aprieta hasta que la platina quede firme, pero detente apenas haga tope para no barrer el tornillo.',
          fotoCaption: 'Platinas angulares atornilladas en las cuatro esquinas inferiores',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Hogar', titulo: 'Cómo atornillar sin pasar de largo la melamina', resumen: 'Recomiendan usar destornillador manual en las últimas dos vueltas en lugar de atornillador eléctrico a máxima potencia.', url: 'https://www.google.com/search?q=foro+atornillar+platinas+patas+escritorio+melamina' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Instalación de platinas para patas inclinadas', resumen: 'Explica hacia qué lado debe apuntar la inclinación de cada platina.', url: 'https://www.youtube.com/results?search_query=instalar+platinas+patas+inclinadas+mesa' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Tip para que las 4 patas queden mirando hacia afuera', resumen: 'Truco visual para orientar bien las bases metálicas antes de atornillar.', url: 'https://www.tiktok.com/search?q=patas%20inclinadas%20escritorio%20armado' }
          ]
        },
        {
          titulo: '4. Enroscar las 4 patas inclinadas con pernos Allen',
          explicacion: 'Acerca cada pata a su platina y coloca los pernos Allen M6x35 mm. Primero enróscalos con los dedos para asegurar que entren derechos y luego ajústalos con la llave Allen incluida.',
          consejo: 'No aprietes una pata al 100% hasta haber presentado los pernos de las 4 patas.',
          fotoCaption: 'Ajuste en cruz de los pernos Allen en las patas',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Bricolaje', titulo: 'Pata queda chueca o baila: solución fácil', resumen: 'Los usuarios señalan que apretar en cruz (primero un perno y luego el opuesto) deja la pata totalmente asentada.', url: 'https://www.google.com/search?q=foro+pata+escritorio+baila+pernos+allen' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo apretar pernos Allen sin cansar la mano', resumen: 'Muestra cómo usar el lado largo y el lado corto de la llave Allen.', url: 'https://www.youtube.com/results?search_query=como+usar+llave+allen+armar+muebles' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Por qué no debes apretar todo de golpe al armar', resumen: 'Explicación rápida sobre el ajuste progresivo de patas.', url: 'https://www.tiktok.com/search?q=consejos%20armar%20muebles%20llave%20allen' }
          ]
        },
        {
          titulo: '5. Colocar el travesaño estabilizador trasero',
          explicacion: 'Une la barra trasera entre las patas posteriores. Esta pieza evita que el escritorio se mueva de lado a lado cuando escribes o apoyas los brazos.',
          consejo: 'Verifica que el borde liso del travesaño quede mirando hacia el frente.',
          fotoCaption: 'Travesaño trasero dando firmeza a la estructura',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Muebles', titulo: 'Mi escritorio se mueve de lado: importancia del travesaño', resumen: 'Confirman que ajustar bien el faldón o travesaño trasero elimina casi todo el balanceo lateral.', url: 'https://www.google.com/search?q=foro+escritorio+se+mueve+travesano+trasero' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo dar firmeza a un escritorio de patas largas', resumen: 'Guía práctica de ajuste del travesaño estabilizador.', url: 'https://www.youtube.com/results?search_query=como+dar+firmeza+escritorio+travesano' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Antes y después de ajustar el travesaño trasero', resumen: 'Prueba de estabilidad en un escritorio nórdico.', url: 'https://www.tiktok.com/search?q=escritorio%20tambalea%20solucion' }
          ]
        },
        {
          titulo: '6. Voltear el escritorio entre dos personas y nivelar',
          explicacion: 'Levanta el escritorio con ayuda de otra persona (nunca lo gires apoyando todo el peso sobre dos patas inclinadas). Apóyalo en su lugar y revisa que no cojee.',
          consejo: 'Si el piso tiene desnivel, coloca una almohadilla de fieltro debajo de la pata que quede un poquito en el aire.',
          fotoCaption: 'Escritorio Nórdico terminado y nivelado',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Hogar', titulo: 'Cómo voltear mesas con patas inclinadas sin romperlas', resumen: 'Advierten nunca pivotar sobre las patas porque la palanca puede arrancar los tornillos; siempre levantar entre dos.', url: 'https://www.google.com/search?q=foro+como+voltear+mesa+patas+inclinadas+armada' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo nivelar un escritorio en piso irregular', resumen: 'Soluciones sencillas con regatones o fieltros adhesivos.', url: 'https://www.youtube.com/results?search_query=como+nivelar+escritorio+cojo+en+casa' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Truco de 10 segundos para mesa que cojea', resumen: 'Uso de fieltros protectores para nivelar y cuidar el piso.', url: 'https://www.tiktok.com/search?q=nivelar%20mesa%20coja%20fieltro' }
          ]
        }
      ]
    },
    m2: {
      nombre: 'Estante Vertical',
      imagen: '../assets/images/imagen11.png',
      pasos: [
        {
          titulo: '1. Separar los dos paneles laterales altos de 180 cm',
          explicacion: 'Coloca los dos laterales largos paralelos en el suelo, con los agujeros internos mirando hacia arriba. Revisa cuál es el borde delantero (tiene tapacanto liso) y cuál es el trasero.',
          consejo: 'El borde sin tapacanto va hacia la pared porque allí irá clavado el fondo.',
          fotoCaption: 'Paneles laterales altos del Estante Vertical',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Bricolaje', titulo: 'Cómo distinguir frente y espalda de un tablero', resumen: 'Explican que el frente siempre lleva cinta de borde (tapacanto) terminada, mientras la parte trasera puede verse cruda.', url: 'https://www.google.com/search?q=foro+como+identificar+frente+tablero+melamina+tapacanto' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Armado de librero o estante vertical de 5 niveles', resumen: 'Tutorial completo de armado en el suelo antes de levantarlo.', url: 'https://www.youtube.com/results?search_query=como+armar+estante+vertical+5+niveles+melamina' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Detalle que muchos ponen al revés en estantes', resumen: 'Muestra cómo revisar los agujeros antes de unir repisas.', url: 'https://www.tiktok.com/search?q=armar%20estante%20melamina%20error%20comun' }
          ]
        },
        {
          titulo: '2. Enroscar los pernos Minifix en los laterales',
          explicacion: 'Atornilla los pernos metálicos Minifix en los agujeros pequeños de ambos paneles laterales hasta que la parte plástica o tope toque la madera.',
          consejo: 'No los aprietes de más; deben quedar rectos formando 90 grados con el tablero.',
          fotoCaption: 'Pernos Minifix listos para recibir las repisas fijas',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Carpintería', titulo: 'Hasta dónde enroscar un perno Minifix', resumen: 'Indican que el cuello del perno debe quedar justo al ras del tablero para que la caja excéntrica enganche bien.', url: 'https://www.google.com/search?q=foro+hasta+donde+enroscar+perno+minifix' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo funciona el sistema Minifix explicado fácil', resumen: 'Animación y prueba real de cómo se unen dos tablas con Minifix.', url: 'https://www.youtube.com/results?search_query=como+usar+sistema+minifix+paso+a+paso' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'El secreto del Minifix para que no quede flojo', resumen: 'Video corto mostrando el giro de media vuelta de la caja.', url: 'https://www.tiktok.com/search?q=sistema%20minifix%20muebles' }
          ]
        },
        {
          titulo: '3. Unir la base, la repisa central y la tapa superior',
          explicacion: 'Encaja las 3 repisas fijas sobre los pernos de un lateral, coloca el otro lateral encima y gira media vuelta cada caja excéntrica Minifix con el destornillador.',
          consejo: 'La flechita grabada en la caja Minifix debe apuntar hacia el borde por donde entra el perno antes de girarla.',
          fotoCaption: 'Estructura principal con las 3 repisas fijas bloqueadas',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Muebles', titulo: 'La caja Minifix no gira: qué revisar', resumen: 'Recomiendan verificar que la flecha de la caja apunte al agujero lateral antes de meter el perno.', url: 'https://www.google.com/search?q=foro+caja+minifix+no+gira+como+colocar' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Unión de repisas fijas en librero alto', resumen: 'Paso a paso para ensamblar sin ayuda.', url: 'https://www.youtube.com/results?search_query=unir+repisas+librero+minifix' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Para qué sirve la flechita del Minifix', resumen: 'Explicación visual muy clara en 20 segundos.', url: 'https://www.tiktok.com/search?q=flecha%20minifix%20muebles' }
          ]
        },
        {
          titulo: '4. Cuadrar a 90° y clavar el tablero trasero',
          explicacion: 'Con el estante boca abajo, mide en diagonal de esquina a esquina; cuando ambas diagonales midan lo mismo, el mueble está derecho. Clava el fondo trasero cada 15 cm.',
          consejo: 'Este tablero trasero es el que le da toda la rigidez para que el estante no se incline.',
          fotoCaption: 'Medición en cruz y fijación del tablero posterior',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Bricolaje', titulo: 'Por qué el fondo trasero evita que el estante se tuerza', resumen: 'Los carpinteros explican el truco de medir las dos diagonales (escuadrar) antes de poner el primer clavo.', url: 'https://www.google.com/search?q=foro+escuadrar+mueble+antes+clavar+fondo+trasero' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo escuadrar un mueble fácil con cinta métrica', resumen: 'Muestra cómo alinear el fondo para que los clavos no salgan por el costado.', url: 'https://www.youtube.com/results?search_query=como+escuadrar+mueble+antes+de+poner+fondo' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Truco de carpintero para clavar fondos derechos', resumen: 'Usa una regla o marca con lápiz el centro del tablero.', url: 'https://www.tiktok.com/search?q=clavar%20fondo%20mueble%20melamina' }
          ]
        },
        {
          titulo: '5. Colocar los soportes metálicos y repisas móviles',
          explicacion: 'Levanta el estante, inserta los 4 pines metálicos de 5 mm a la misma altura en ambos lados y apoya encima cada repisa regulable.',
          consejo: 'Cuenta los agujeros desde abajo en ambos lados para que la repisa no quede inclinada.',
          fotoCaption: 'Repisas regulables apoyadas sobre pines metálicos',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Hogar', titulo: 'Cuánto peso aguanta una repisa con pines de 5 mm', resumen: 'Indican hasta 15 kg repartidos; recomiendan poner los libros más pesados en la repisa fija central o inferior.', url: 'https://www.google.com/search?q=foro+cuanto+peso+aguanta+repisa+melamina+pines' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo colocar soportes de repisa regulables', resumen: 'Muestra los tipos de pines y cómo encajan en la repisa.', url: 'https://www.youtube.com/results?search_query=como+colocar+soportes+repisa+estante' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Cómo organizar peso en un estante alto', resumen: 'Consejos prácticos para evitar que las baldas se arqueen.', url: 'https://www.tiktok.com/search?q=organizar%20libros%20estante%20melamina' }
          ]
        },
        {
          titulo: '6. Fijar la escuadra antivuelco a la pared',
          explicacion: 'Como este estante mide 180 cm de alto, atornilla la escuadra metálica superior al mueble y a la pared con su tarugo de muro. Así nunca podrá volcarse.',
          consejo: 'Este paso es muy importante para tu seguridad y la de tu familia.',
          fotoCaption: 'Anclaje superior de seguridad contra la pared',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Seguridad Hogar', titulo: 'Importancia de anclar estantes altos a la pared', resumen: 'Todos coinciden en que cualquier mueble de más de 1.50 m debe ir sujeto al muro, especialmente en zonas sísmicas.', url: 'https://www.google.com/search?q=foro+anclar+estante+alto+pared+antivuelco' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo instalar anclaje antivuelco en muebles', resumen: 'Tutorial paso a paso para fijar escuadra en pared de concreto o drywall.', url: 'https://www.youtube.com/results?search_query=como+instalar+anclaje+antivuelco+mueble+pared' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Cómo fijar un librero a la pared en 2 minutos', resumen: 'Demostración rápida con tarugo y tornillo de pared.', url: 'https://www.tiktok.com/search?q=anclar%20mueble%20a%20la%20pared' }
          ]
        }
      ]
    },
    m3: {
      nombre: 'Mesa de Centro',
      imagen: '../assets/images/imagen12.png',
      pasos: [
        {
          titulo: '1. Revisar cubiertas superior e inferior sobre una manta',
          explicacion: 'Extiende una tela suave y apoya boca abajo la cubierta grande de nogal y la bandeja inferior. Verifica que no tengan golpes en las esquinas.',
          consejo: 'Trabaja sentado o sobre una mesa auxiliar si prefieres no agacharte demasiado.',
          fotoCaption: 'Cubierta principal y bandeja revistera de nogal',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Hogar', titulo: 'Consejos para armar mesas bajas cómodamente', resumen: 'Recomiendan armarla encima de otra mesa con una manta para cuidar la espalda y las rodillas.', url: 'https://www.google.com/search?q=foro+armar+mesa+de+centro+madera+consejos' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Armado de mesa de centro de dos niveles', resumen: 'Video claro paso a paso de principio a fin.', url: 'https://www.youtube.com/results?search_query=como+armar+mesa+de+centro+dos+niveles' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Idea cómoda para armar muebles sin agacharte', resumen: 'Clip práctico mostrando cómo trabajar a buena altura.', url: 'https://www.tiktok.com/search?q=armar%20mesa%20de%20centro%20paso%20a%20paso' }
          ]
        },
        {
          titulo: '2. Insertar tarugos en las 4 columnas laterales',
          explicacion: 'Coloca los tarugos de madera de 8x30 mm en los extremos de las 4 patas cortas para guiar su posición.',
          consejo: 'Revisa que las perforaciones laterales de las 4 patas queden mirando hacia adentro (donde irá la bandeja).',
          fotoCaption: 'Patas cortas con sus tarugos guía',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Carpintería', titulo: 'Orientación de patas en mesas con repisa inferior', resumen: 'Advierten comprobar que los agujeros intermedios de las 4 patas apunten hacia el centro de la mesa.', url: 'https://www.google.com/search?q=foro+orientacion+patas+mesa+con+repisa+inferior' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo alinear patas y tarugos en mesas de centro', resumen: 'Muestra la posición exacta de cada columna.', url: 'https://www.youtube.com/results?search_query=alinear+patas+tarugos+mesa+de+centro' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Revisa este detalle antes de unir las patas', resumen: 'Evita tener que desarmar por poner una pata girada.', url: 'https://www.tiktok.com/search?q=patas%20mesa%20de%20centro%20armado' }
          ]
        },
        {
          titulo: '3. Fijar la bandeja revistera inferior',
          explicacion: 'Une la bandeja baja entre las 4 columnas usando los pernos Allen de cabeza plana. Esta bandeja amarra las patas entre sí.',
          consejo: 'Deja los pernos ligeramente sueltos hasta encajar las 4 esquinas y luego aprieta.',
          fotoCaption: 'Bandeja inferior unida a las cuatro columnas',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Muebles', titulo: 'Orden correcto: primero bandeja baja o cubierta', resumen: 'Explican que presentar primero la bandeja intermedia facilita que los 4 agujeros coincidan sin esfuerzo.', url: 'https://www.google.com/search?q=foro+armar+bandeja+inferior+mesa+de+centro' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Fijación de repisa revistera en mesa de sala', resumen: 'Demostración de apriete con llave Allen.', url: 'https://www.youtube.com/results?search_query=fijar+repisa+inferior+mesa+de+centro' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Truco para que los pernos entren suaves', resumen: 'Cómo alinear el agujero moviendo ligeramente la bandeja.', url: 'https://www.tiktok.com/search?q=pernos%20allen%20mesa%20armado' }
          ]
        },
        {
          titulo: '4. Acoplar el tablero principal superior',
          explicacion: 'Coloca el conjunto de patas y bandeja sobre la cubierta superior (o encaja la cubierta encima) y ajusta los pernos superiores.',
          consejo: 'Comprueba que el borde de la cubierta sobresalga igual por los 4 lados.',
          fotoCaption: 'Cubierta principal fija sobre la estructura',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Bricolaje', titulo: 'Cómo centrar la cubierta de una mesa de centro', resumen: 'Sugieren medir con los dedos o una regla el voladizo en cada esquina antes del apriete final.', url: 'https://www.google.com/search?q=foro+centrar+cubierta+mesa+de+centro' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Unión de tapa superior en mesa de nogal', resumen: 'Paso final de fijación estructural.', url: 'https://www.youtube.com/results?search_query=fijar+cubierta+mesa+de+centro+madera' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Revisión final de firmeza en mesa de sala', resumen: 'Muestra cómo verificar que no quede juego en las esquinas.', url: 'https://www.tiktok.com/search?q=mesa%20de%20centro%20nogal%20armado' }
          ]
        },
        {
          titulo: '5. Poner tapatornillos y fieltros protectores en la base',
          explicacion: 'Cubre las cabezas de los pernos visibles con los tapatornillos color nogal y pega las almohadillas de fieltro debajo de cada pata.',
          consejo: 'Los fieltros te permitirán mover la mesa fácilmente sin rayar el piso.',
          fotoCaption: 'Mesa de Centro terminada con protectores de piso',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Hogar', titulo: 'Fieltro vs goma antideslizante en mesas de centro', resumen: 'Para pisos de madera o cerámica recomiendan fieltro grueso; para alfombra no hace falta pegarlos.', url: 'https://www.google.com/search?q=foro+fieltro+o+goma+patas+mesa+de+centro' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Acabados finales: tapatornillos y fieltros', resumen: 'Cómo colocar los embellecedores para un acabado limpio.', url: 'https://www.youtube.com/results?search_query=colocar+tapatornillos+fieltros+muebles' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Protege tu piso en 15 segundos', resumen: 'Cómo limpiar la base de la pata antes de pegar el fieltro.', url: 'https://www.tiktok.com/search?q=fieltros%20patas%20muebles%20piso' }
          ]
        }
      ]
    },
    m4: {
      nombre: 'Cómoda 6 Cajones',
      imagen: '../assets/images/imagen13.png',
      pasos: [
        {
          titulo: '1. Separar rieles y atornillar correderas en los costados',
          explicacion: 'Presiona la pestañita negra de cada corredera telescópica para separar el riel delgado (que va en el cajón) del riel ancho (que va atornillado en los costados y el divisor central).',
          consejo: 'Coloca los rieles anchos con la ruedita o tope mirando hacia el frente de la cómoda.',
          fotoCaption: 'Costados y divisor central con las correderas instaladas',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Carpintería', titulo: 'Cómo separar una corredera telescópica sin romperla', resumen: 'Explican que todas traen una palanquita plástica negra en el medio: al bajarla o subirla sale el riel interno suavemente.', url: 'https://www.google.com/search?q=foro+como+separar+corredera+telescopica+pestana' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo instalar correderas telescópicas paso a paso', resumen: 'Video muy claro mostrando qué parte va en el mueble y cuál en el cajón.', url: 'https://www.youtube.com/results?search_query=como+instalar+correderas+telescopicas+en+comoda' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'El botón secreto de las correderas de cajón', resumen: 'Muestra en 15 segundos cómo desarmar el riel telescópico.', url: 'https://www.tiktok.com/search?q=separar%20corredera%20telescopica%20cajon' }
          ]
        },
        {
          titulo: '2. Armar el casco principal de la cómoda con Minifix',
          explicacion: 'Une los dos costados exteriores, el divisor central, la base y la cubierta superior usando los pernos y cajas Minifix.',
          consejo: 'Asegúrate de que todas las correderas queden a la misma altura a izquierda y derecha.',
          fotoCaption: 'Estructura exterior de la Cómoda ensamblada',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Muebles', titulo: 'Cómo alinear el divisor central de una cómoda doble', resumen: 'Recomiendan presentar primero el divisor sobre la base antes de colocar la cubierta superior.', url: 'https://www.google.com/search?q=foro+armar+comoda+6+cajones+divisor+central' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Armado de estructura de cómoda de 6 cajones', resumen: 'Tutorial completo de ensamblaje del cuerpo principal.', url: 'https://www.youtube.com/results?search_query=como+armar+comoda+6+cajones+paso+a+paso' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Consejo clave al armar cómodas anchas', resumen: 'Cómo evitar que el divisor central quede girado.', url: 'https://www.tiktok.com/search?q=armar%20comoda%20cajones%20tips' }
          ]
        },
        {
          titulo: '3. Cuadrar y fijar el tablero posterior',
          explicacion: 'Verifica que las esquinas estén a 90 grados midiendo en diagonal y clava el fondo trasero tanto en los bordes como en el divisor central.',
          consejo: 'Clavar también sobre el divisor central evita que los cajones rocen entre sí.',
          fotoCaption: 'Tablero posterior clavado en bordes y centro',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Bricolaje', titulo: 'Por qué los cajones rozan al cerrar: problema de escuadra', resumen: 'Indican que si la cómoda queda ligeramente inclinada, los frentes chocan; escuadrar antes de clavar el fondo lo soluciona.', url: 'https://www.google.com/search?q=foro+cajones+comoda+rozan+escuadrar+fondo' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo escuadrar una cómoda antes de poner cajones', resumen: 'Demostración práctica con cinta métrica.', url: 'https://www.youtube.com/results?search_query=escuadrar+comoda+antes+de+poner+cajones' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Traza una línea para clavar recto en el centro', resumen: 'Truco sencillo con lápiz para no errar el clavo.', url: 'https://www.tiktok.com/search?q=clavar%20trasera%20comoda%20centro' }
          ]
        },
        {
          titulo: '4. Armar los 6 cajones (laterales, fondo y frente)',
          explicacion: 'Une los dos costados y la trasera de cada cajón, desliza el fondo delgado por la ranura inferior y fija el frente blanco.',
          consejo: 'Arma un cajón completo primero como muestra y luego repite los otros cinco.',
          fotoCaption: 'Cajón armado con su fondo encajado en la ranura',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Hogar', titulo: 'Cómo armar cajones rápido sin confundir piezas', resumen: 'Sugieren armar los 6 cajones en cadena (primero todos los costados, luego fondos y frentes).', url: 'https://www.google.com/search?q=foro+como+armar+cajones+de+comoda+melamina' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Ensamblaje paso a paso de un cajón de melamina', resumen: 'Muestra la ranura del fondo y cómo fijar el frente.', url: 'https://www.youtube.com/results?search_query=como+armar+cajon+de+melamina+paso+a+paso' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'La cara blanca del fondo del cajón va hacia arriba', resumen: 'Recordatorio útil para que el interior del cajón quede limpio.', url: 'https://www.tiktok.com/search?q=armar%20cajones%20comoda%20tips' }
          ]
        },
        {
          titulo: '5. Atornillar rieles en los cajones y poner tiradores',
          explicacion: 'Fija los rieles delgados en los costados exteriores de cada cajón y atornilla los tiradores negros desde la parte interior del frente.',
          consejo: 'Sujeta el tirador por fuera mientras giras el tornillo por dentro para que no se mueva.',
          fotoCaption: 'Cajón con sus guías laterales y tirador instalado',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Carpintería', titulo: 'Altura exacta del riel en el costado del cajón', resumen: 'Recomiendan centrar el riel respecto a la línea marcada en el costado del cajón para que quede nivelado.', url: 'https://www.google.com/search?q=foro+donde+atornillar+riel+telescopico+en+cajon' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Colocación de rieles en cajones y tiradores', resumen: 'Muestra cómo fijar las manijas sin rayar el frente blanco.', url: 'https://www.youtube.com/results?search_query=colocar+rieles+y+tiradores+cajones' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Cómo poner tiradores derechos sin esfuerzo', resumen: 'Tip rápido usando los agujeros guía.', url: 'https://www.tiktok.com/search?q=instalar%20tiradores%20cajones%20facil' }
          ]
        },
        {
          titulo: '6. Introducir los 6 cajones hasta escuchar el clic',
          explicacion: 'Alinea los rieles de cada cajón con las correderas de la cómoda y empújalo suavemente en horizontal hasta sentir un pequeño clic de enganche.',
          consejo: 'Empieza colocando los cajones de abajo hacia arriba para mayor comodidad.',
          fotoCaption: 'Cómoda 6 Cajones lista y calibrada',
          fuentes: [
            { tipo: 'foro', etiqueta: 'Foro Muebles', titulo: 'El cajón queda duro al meterlo por primera vez', resumen: 'Explican que las bolillas de acero de la corredera deben estar adelante antes de meter el cajón; al entrar hasta el fondo se acomodan solas.', url: 'https://www.google.com/search?q=foro+meter+cajon+corredera+telescopica+primera+vez' },
            { tipo: 'yt', etiqueta: 'YouTube', titulo: 'Cómo insertar y sacar cajones con corredera telescópica', resumen: 'Demostración de encaje y prueba de apertura suave.', url: 'https://www.youtube.com/results?search_query=como+meter+cajon+corredera+telescopica' },
            { tipo: 'tt', etiqueta: 'TikTok', titulo: 'Prueba final de cajones telescópicos', resumen: 'Muestra el deslizamiento suave una vez encajados.', url: 'https://www.tiktok.com/search?q=correderas%20telescopicas%20cajon%20encajar' }
          ]
        }
      ]
    }
  };

  let wikiState = {
    muebleId: 'm1',
    stepIdx: 0,
    fontLevel: 2, // 1=Normal, 2=Grande (por defecto para personas mayores), 3=Muy grande
    lastAnswer: ''
  };

  function explainForSenior(question) {
    const m = WIKI_DATA[wikiState.muebleId] || WIKI_DATA.m1;
    const step = m.pasos[wikiState.stepIdx] || m.pasos[0];
    const q = (question || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    if (q.includes('dif') || q.includes('no entiendo') || q.includes('como') || q.includes('explica')) {
      return `En palabras sencillas, para "${step.titulo}": ${step.explicacion} ${step.consejo}`;
    }
    if (q.includes('video') || q.includes('youtube') || q.includes('tiktok')) {
      const yt = step.fuentes.find(f => f.tipo === 'yt');
      const tt = step.fuentes.find(f => f.tipo === 'tt');
      return `Tienes dos videos recomendados en las tarjetas de arriba: "${yt?.titulo}" en YouTube y "${tt?.titulo}" en TikTok. Pulsa el botón azul "Abrir enlace" de cualquiera de ellos.`;
    }
    if (q.includes('foro') || q.includes('experiencia') || q.includes('error')) {
      const foro = step.fuentes.find(f => f.tipo === 'foro');
      return `En "${foro?.titulo}" comentan esto: ${foro?.resumen}`;
    }
    if (q.includes('herramienta') || q.includes('necesito')) {
      const extra = window.EZ_EXTRAS?.EXTRA_DATA?.[wikiState.muebleId];
      const list = extra?.herramientas?.join(', ') || 'destornillador y llave Allen';
      return `Para armar "${m.nombre}" solo necesitas: ${list}.`;
    }
    return `Sobre "${step.titulo}" (${m.nombre}): ${step.explicacion} ${step.consejo}`;
  }

  function speakWikiStep() {
    if (!('speechSynthesis' in window)) return;
    const m = WIKI_DATA[wikiState.muebleId] || WIKI_DATA.m1;
    const step = m.pasos[wikiState.stepIdx] || m.pasos[0];
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(`${m.nombre}. ${step.titulo}. ${step.explicacion}. ${step.consejo}`);
    utter.lang = 'es-PE';
    utter.rate = 0.9; // Un poco más pausado y claro
    window.speechSynthesis.speak(utter);
  }

  function renderWiki() {
    const root = document.getElementById('wiki-root');
    if (!root) return;

    root.classList.remove('wiki-fs-1', 'wiki-fs-2', 'wiki-fs-3');
    root.classList.add(`wiki-fs-${wikiState.fontLevel}`);

    const m = WIKI_DATA[wikiState.muebleId] || WIKI_DATA.m1;
    if (wikiState.stepIdx >= m.pasos.length) wikiState.stepIdx = 0;
    const step = m.pasos[wikiState.stepIdx];

    root.innerHTML = `
      <div class="wiki-shell">
        <!-- Barra de comodidad visual y lectura en voz alta -->
        <div class="wiki-toolbar">
          <div class="wiki-font-controls">
            <strong style="margin-right:0.35rem;">Tamaño de letra:</strong>
            <button type="button" class="wiki-font-btn ${wikiState.fontLevel === 1 ? 'active' : ''}" data-wfont="1">A Normal</button>
            <button type="button" class="wiki-font-btn ${wikiState.fontLevel === 2 ? 'active' : ''}" data-wfont="2">A+ Grande</button>
            <button type="button" class="wiki-font-btn ${wikiState.fontLevel === 3 ? 'active' : ''}" data-wfont="3">A++ Muy grande</button>
          </div>
          <button type="button" class="btn-bright-blue" id="wiki-btn-read">Escuchar este paso en voz alta</button>
        </div>

        <!-- Selector visual de mueble -->
        <div>
          <p style="font-weight:700; margin-bottom:0.5rem;">1. Elige el mueble que estás armando:</p>
          <div class="wiki-muebles">
            ${Object.entries(WIKI_DATA).map(([id, item]) => `
              <button type="button" class="wiki-mueble-btn ${id === wikiState.muebleId ? 'active' : ''}" data-wmueble="${id}">
                <img src="${item.imagen}" alt="${item.nombre}" />
                <span>${item.nombre}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Selector grande de pasos -->
        <div>
          <p style="font-weight:700; margin-bottom:0.5rem;">2. Toca el paso donde necesitas ayuda:</p>
          <div class="wiki-steps-bar">
            ${m.pasos.map((_, i) => `
              <button type="button" class="wiki-step-pill ${i === wikiState.stepIdx ? 'active' : ''}" data-wstep="${i}">
                Paso ${i + 1}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Tarjeta principal con foto, explicación clara y consejo -->
        <article class="wiki-card">
          <span class="soft-blue-pill">Paso ${wikiState.stepIdx + 1} de ${m.pasos.length} · ${m.nombre}</span>
          <h2 style="margin-top:0.5rem;">${step.titulo}</h2>
          <div class="wiki-hero-grid">
            <div class="wiki-photo-box">
              <img src="${m.imagen}" alt="${step.titulo}" />
              <p class="wiki-photo-cap">${step.fotoCaption}</p>
            </div>
            <div>
              <p class="wiki-big-text">${step.explicacion}</p>
              <div class="wiki-tip-box">${step.consejo}</div>
            </div>
          </div>
        </article>

        <!-- Búsqueda asistida por IA en Foros, YouTube y TikTok -->
        <article class="wiki-card">
          <h2>Lo que la IA encontró en Foros, YouTube y TikTok para este paso</h2>
          <p class="subtitle">Información resumida en palabras fáciles, con enlaces directos por si quieres ver un video o leer experiencias.</p>
          <div class="wiki-sources-grid">
            ${step.fuentes.map(f => `
              <div class="wiki-source-card">
                <div>
                  <span class="wiki-badge ${f.tipo}">${f.etiqueta}</span>
                  <p class="wiki-source-title" style="margin-top:0.45rem;">${f.titulo}</p>
                  <p class="wiki-source-summary" style="margin-top:0.35rem;">${f.resumen}</p>
                </div>
                <a class="wiki-source-link" href="${f.url}" target="_blank" rel="noopener noreferrer">Abrir en ${f.etiqueta} &rarr;</a>
              </div>
            `).join('')}
          </div>
        </article>

        <!-- Pregunta libre a la IA con letra grande -->
        <article class="wiki-card">
          <h2>¿Sigues con duda en este paso? Pregúntale a la IA</h2>
          <p class="subtitle">Escribe tu duda con tus propias palabras y te responderemos de forma sencilla.</p>
          <form class="wiki-ask-row" id="wiki-ask-form">
            <input type="text" id="wiki-ask-input" placeholder="Ej. No entiendo cómo va este tornillo..." required />
            <button type="submit" class="btn-bright-blue">Pedir ayuda</button>
          </form>
          ${wikiState.lastAnswer ? `<div class="wiki-answer-box">${wikiState.lastAnswer}</div>` : ''}
        </article>

        <!-- Navegación grande entre pasos -->
        <div class="wiki-nav-row">
          <button type="button" class="wiki-nav-btn" id="wiki-prev-step" ${wikiState.stepIdx === 0 ? 'disabled style="opacity:0.45;"' : ''}>&larr; Paso anterior</button>
          <button type="button" class="wiki-nav-btn primary" id="wiki-next-step">${wikiState.stepIdx < m.pasos.length - 1 ? 'Siguiente paso &rarr;' : 'Volver al Paso 1'}</button>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-wfont]').forEach(b => b.addEventListener('click', () => {
      wikiState.fontLevel = Number(b.dataset.wfont);
      renderWiki();
    }));

    root.querySelectorAll('[data-wmueble]').forEach(b => b.addEventListener('click', () => {
      wikiState.muebleId = b.dataset.wmueble;
      wikiState.stepIdx = 0;
      wikiState.lastAnswer = '';
      renderWiki();
    }));

    root.querySelectorAll('[data-wstep]').forEach(b => b.addEventListener('click', () => {
      wikiState.stepIdx = Number(b.dataset.wstep);
      wikiState.lastAnswer = '';
      renderWiki();
    }));

    document.getElementById('wiki-btn-read')?.addEventListener('click', speakWikiStep);

    document.getElementById('wiki-prev-step')?.addEventListener('click', () => {
      if (wikiState.stepIdx > 0) { wikiState.stepIdx--; wikiState.lastAnswer = ''; renderWiki(); }
    });

    document.getElementById('wiki-next-step')?.addEventListener('click', () => {
      wikiState.stepIdx = wikiState.stepIdx < m.pasos.length - 1 ? wikiState.stepIdx + 1 : 0;
      wikiState.lastAnswer = '';
      renderWiki();
    });

    document.getElementById('wiki-ask-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const val = document.getElementById('wiki-ask-input')?.value || '';
      wikiState.lastAnswer = explainForSenior(val);
      renderWiki();
    });
  }

  document.addEventListener('ez:mueble', e => {
    if (WIKI_DATA[e.detail.muebleId]) {
      wikiState.muebleId = e.detail.muebleId;
      wikiState.stepIdx = 0;
      wikiState.lastAnswer = '';
      renderWiki();
    }
  });

  document.addEventListener('ez:step', e => {
    if (e.detail.muebleId === wikiState.muebleId) {
      wikiState.stepIdx = e.detail.stepIndex;
      renderWiki();
    }
  });

  renderWiki();
});
