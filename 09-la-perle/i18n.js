/* La Perle: castellano (original del HTML) y catalán.
   Traduce los textos, los atributos (alt, placeholder, aria-label, title, el mensaje de WhatsApp) y el título,
   recuerda el idioma elegido y avisa con el evento «idioma» para que la carta se vuelva a pintar.
   Lo que pinta carta.js desde el JSON va marcado con data-dinamico y no se toca aquí. */
(function () {
  var CA = {
    /* comunes */
    'La Perle · Pastelería, panadería y café en Premià de Mar': 'La Perle · Pastisseria, forn de pa i cafè a Premià de Mar',
    'La Perle, pastelería y panadería en la esquina de Carrer de Sant Antoni, 1, en el centro de Premià de Mar. Croissants, palmeras, pasteles y desayunos en sus mesas.': 'La Perle, pastisseria i forn de pa a la cantonada del carrer de Sant Antoni, 1, al centre de Premià de Mar. Croissants, palmeres, pastissos i esmorzars a les seves taules.',
    'Saltar al contenido': 'Saltar al contingut',
    'Secciones': 'Seccions',
    'Obrador': 'Obrador',
    'Carta': 'Carta',
    'Desayunos': 'Esmorzars',
    'La esquina': 'La cantonada',
    'Encargos': 'Encàrrecs',
    'Horario': 'Horari',
    'Información': 'Informació',
    'Contacto rápido': 'Contacte ràpid',
    'Llamar': 'Trucar',
    'Encargar': 'Encarregar',
    'Encargar por WhatsApp': 'Encarregar per WhatsApp',
    'Cómo llegar': 'Com arribar-hi',
    'Abierto': 'Obert',
    'La Perle, inicio': 'La Perle, inici',
    'Mapa: La Perle en Premià de Mar': 'Mapa: La Perle a Premià de Mar',
    'Propuesta de web hecha con fotos de clientes publicadas en Google Maps. Textos y horarios pendientes de confirmar con la tienda.': 'Proposta de web feta amb fotos de clients publicades a Google Maps. Textos i horaris pendents de confirmar amb la botiga.',
    'Foto anterior': 'Foto anterior',
    'Foto siguiente': 'Foto següent',
    'Cerrar': 'Tancar',

    /* portada */
    'Desayuno en la esquina de Sant Antoni': 'Esmorzar a la cantonada de Sant Antoni',
    'Pan, croissants, palmeras y pasteles de su obrador, y mesas de madera para tomarlos con un café, en pleno centro de Premià.': 'Pa, croissants, palmeres i pastissos del seu obrador, i taules de fusta per prendre’ls amb un cafè, en ple centre de Premià.',
    'Ver horario': 'Veure l’horari',
    'Lo que sale cada día de su horno, según las fotos de sus clientes.': 'El que surt cada dia del seu forn, segons les fotos dels seus clients.',
    'Ver la carta completa': 'Veure la carta completa',
    'Croissants': 'Croissants',
    'Macarons': 'Macarons',
    'Palmera': 'Palmera',
    'Tartaleta de fresa y nata': 'Tarteta de maduixa i nata',
    'Lionesas': 'Lioneses',
    'Tarta de queso': 'Pastís de formatge',
    'Red velvet': 'Red velvet',
    'El mostrador por la mañana': 'El taulell al matí',
    'Pan': 'Pa',
    'Roscón': 'Tortell',
    'Dentro hay mesas redondas de madera para desayunar con la bollería del día.': 'A dins hi ha taules rodones de fusta per esmorzar amb la brioixeria del dia.',
    'Café': 'Cafè',
    'con croissant o palmera': 'amb croissant o palmera',
    'Bollería': 'Brioixeria',
    'del día, del mostrador': 'del dia, del taulell',
    'Una porción': 'Una porció',
    'de tarta de queso o red velvet': 'de pastís de formatge o red velvet',
    'de 5 en Google · 47 opiniones': 'de 5 a Google · 47 opinions',
    'Lo que más repiten quienes la reseñan: que todo se hace en su obrador, el buen café y lo que se paga por lo que se come.': 'El que més repeteixen els qui en fan ressenyes: que tot es fa al seu obrador, el bon cafè i el que es paga pel que es menja.',
    'Sus clientes la describen como un local centenario en pleno centro.': 'Els seus clients la descriuen com un local centenari en ple centre.',
    'Por fuera, una casa ocre con persianas verdes y el rótulo negro sobre la puerta de piedra. Encima de la puerta, la vidriera de cuadros de colores. Dentro, sobre el mostrador, un mural de azulejos pintados con el Premià de antes.': 'Per fora, una casa ocre amb persianes verdes i el rètol negre sobre la porta de pedra. Damunt la porta, la vidriera de quadres de colors. A dins, sobre el taulell, un mural de rajoles pintades amb el Premià d’abans.',
    '¿Croissants para una reunión, una tarta, pan para una comida? Escríbelo aquí y se abre WhatsApp con el mensaje preparado. La tienda te confirma el encargo.': 'Croissants per a una reunió, un pastís, pa per a un dinar? Escriu-ho aquí i s’obre WhatsApp amb el missatge preparat. La botiga et confirma l’encàrrec.',
    'Qué necesitas': 'Què necessites',
    'Por ejemplo: 12 croissants y una tarta de fresa para 8': 'Per exemple: 12 croissants i un pastís de maduixa per a 8',
    'Día de recogida': 'Dia de recollida',
    'Hora': 'Hora',
    'Nombre': 'Nom',
    'Enviar por WhatsApp': 'Enviar per WhatsApp',
    'También por teléfono:': 'També per telèfon:',
    'Hola La Perle, quiero hacer un encargo:': 'Hola La Perle, vull fer un encàrrec:',
    'Encargo': 'Encàrrec',
    'Día': 'Dia',
    'Lunes': 'Dilluns',
    'Cerrado': 'Tancat',
    'Martes a viernes': 'Dimarts a divendres',
    'Sábado y domingo': 'Dissabte i diumenge',
    '8:00 – 20:30, todo el día': '8:00 – 20:30, tot el dia',
    'Horario de Google Maps, pendiente de confirmar con la tienda.': 'Horari de Google Maps, pendent de confirmar amb la botiga.',
    'Café con leche y un croissant en un plato azul sobre una mesa redonda de madera, dentro de La Perle': 'Cafè amb llet i un croissant en un plat blau sobre una taula rodona de fusta, dins de La Perle',
    'Croissants recién hechos sobre la bandeja del mostrador': 'Croissants acabats de fer a la safata del taulell',
    'Macarons de colores: pistacho, frambuesa, limón y chocolate': 'Macarons de colors: festuc, gerds, llimona i xocolata',
    'Palmera de hojaldre en un plato, junto a un café': 'Palmera de full en un plat, al costat d’un cafè',
    'Tartaleta de nata con fresas, vista desde arriba': 'Tarteta de nata amb maduixes, vista des de dalt',
    'Lionesas rellenas de crema de chocolate': 'Lioneses farcides de crema de xocolata',
    'Porción de tarta de queso tostada': 'Porció de pastís de formatge torrat',
    'Porción de red velvet en un plato': 'Porció de red velvet en un plat',
    'Bandejas de croissants y napolitanas en el mostrador': 'Safates de croissants i napolitanes al taulell',
    'Estanterías de madera para el pan, detrás del mostrador': 'Prestatges de fusta per al pa, darrere el taulell',
    'Roscón relleno de nata con fruta confitada': 'Tortell farcit de nata amb fruita confitada',
    'El interior de La Perle: el mostrador, las estanterías y una planta junto a la entrada': 'L’interior de La Perle: el taulell, els prestatges i una planta al costat de l’entrada',
    'Una clienta en una mesa redonda de madera con café y una palmera': 'Una clienta en una taula rodona de fusta amb cafè i una palmera',
    'La esquina de La Perle: casa ocre con persianas verdes, balaustrada y el rótulo negro sobre la puerta': 'La cantonada de La Perle: casa ocre amb persianes verdes, balustrada i el rètol negre sobre la porta',
    'La puerta de La Perle con marco de piedra y la vidriera de cuadros de colores encima': 'La porta de La Perle amb marc de pedra i la vidriera de quadres de colors a sobre',
    'Mural de azulejos pintados con casas y tejados del Premià antiguo, encima del mostrador': 'Mural de rajoles pintades amb cases i teulades del Premià antic, sobre el taulell',
    'Un croissant de La Perle en su bolsa de papel, en la calle': 'Un croissant de La Perle a la seva bossa de paper, al carrer',

    /* carta */
    'Carta · La Perle, Premià de Mar': 'Carta · La Perle, Premià de Mar',
    'Carta de La Perle: bollería, pastelería, pan, cafetería y encargos de temporada. Horario, servicios y alérgenos.': 'Carta de La Perle: brioixeria, pastisseria, pa, cafeteria i encàrrecs de temporada. Horari, serveis i al·lèrgens.',
    'Saltar a la carta': 'Saltar a la carta',
    'Lo que sale de su obrador: bollería, pastelería, pan y café.': 'El que surt del seu obrador: brioixeria, pastisseria, pa i cafè.',
    'por persona, según quienes la reseñan en Google': 'per persona, segons els qui en fan ressenyes a Google',
    'Categorías de la carta': 'Categories de la carta',
    'Precios:': 'Preus:',
    'la tienda todavía no los ha publicado. Donde pone «Consultar», pregunta en el mostrador o por teléfono.': 'la botiga encara no els ha publicat. On posa «Consultar», pregunta al taulell o per telèfon.',
    'Lo que dicen': 'Què en diuen',
    'Servicios': 'Serveis',
    'Pagos': 'Pagaments',
    'Accesibilidad': 'Accessibilitat'
  };

  var DIAS = {
    es: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
    ca: ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte']
  };
  var ATTRS = ['alt', 'placeholder', 'aria-label', 'title', 'data-intro', 'data-etiqueta'];
  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var textos = null, atributos = null, meta = null;

  function fuera(el) { return !el || el.closest('[data-dinamico],[data-abierto],script,style'); }

  function recoger() {
    textos = []; atributos = [];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (var n = w.nextNode(); n; n = w.nextNode()) {
      if (fuera(n.parentElement)) continue;
      var k = norm(n.nodeValue);
      if (!k || !CA[k]) continue;
      var m = n.nodeValue.match(/^(\s*)[\s\S]*?(\s*)$/);
      textos.push({ n: n, es: n.nodeValue, ca: m[1] + CA[k] + m[2] });
    }
    document.querySelectorAll(ATTRS.map(function (a) { return '[' + a + ']'; }).join(',')).forEach(function (el) {
      if (fuera(el)) return;
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && CA[norm(v)]) atributos.push({ el: el, a: a, es: v, ca: CA[norm(v)] });
      });
    });
    var d = document.querySelector('meta[name="description"]');
    meta = { titulo: document.title, desc: d, descEs: d ? d.content : '' };
  }

  function min(h) { var p = h.split(':'); return +p[0] * 60 + +p[1]; }
  /* horario: { "0": [["8:00","20:30"]], "2": [...] } (0 = domingo) */
  function estado(horario, lang) {
    lang = lang || api.lang;
    var t = lang === 'ca'
      ? { ab: 'Obert ara · tanca a les ', ce: 'Tancat ara · obre ', hoy: 'avui', man: 'demà', a: ' a les ', el: '' }
      : { ab: 'Abierto ahora · cierra a las ', ce: 'Cerrado ahora · abre ', hoy: 'hoy', man: 'mañana', a: ' a las ', el: 'el ' };
    var ahora = new Date(), d = ahora.getDay(), m = ahora.getHours() * 60 + ahora.getMinutes(), hoy = horario[d] || [];
    for (var i = 0; i < hoy.length; i++) if (m >= min(hoy[i][0]) && m < min(hoy[i][1])) return { abierto: true, texto: t.ab + hoy[i][1] };
    for (var k = 0; k < 8; k++) {
      var dd = (d + k) % 7, tr = horario[dd] || [];
      for (var j = 0; j < tr.length; j++) {
        if (k === 0 && min(tr[j][0]) <= m) continue;
        var cuando = k === 0 ? t.hoy : k === 1 ? t.man : t.el + DIAS[lang][dd];
        return { abierto: false, texto: t.ce + cuando + t.a + tr[j][0] };
      }
    }
    return { abierto: false, texto: lang === 'ca' ? 'Tancat' : 'Cerrado' };
  }

  function aplicar(lang) {
    lang = lang === 'ca' ? 'ca' : 'es';
    api.lang = lang;
    if (!textos) recoger();
    document.documentElement.lang = lang;
    textos.forEach(function (x) { x.n.nodeValue = x[lang]; });
    atributos.forEach(function (x) { x.el.setAttribute(x.a, x[lang]); });
    document.title = lang === 'ca' && CA[meta.titulo] ? CA[meta.titulo] : meta.titulo;
    if (meta.desc) meta.desc.content = lang === 'ca' && CA[meta.descEs] ? CA[meta.descEs] : meta.descEs;
    /* el estado de abierto/cerrado de la portada (app.js lo escribe solo en castellano) */
    var raw = document.body.getAttribute('data-horario');
    if (raw) {
      try {
        var e = estado(JSON.parse(raw), lang);
        document.querySelectorAll('[data-abierto]').forEach(function (el) { el.textContent = e.texto; });
      } catch (err) { /* horario mal formado */ }
    }
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
    try { localStorage.setItem('laperle-lang', lang); } catch (err) { /* sin almacenamiento */ }
    document.dispatchEvent(new CustomEvent('idioma', { detail: lang }));
  }

  var api = window.i18n = { lang: 'es', estado: estado, dias: DIAS, aplicar: aplicar };

  var inicial = '';
  try { inicial = localStorage.getItem('laperle-lang') || ''; } catch (err) { inicial = ''; }
  if (!inicial) inicial = /^ca\b/i.test(navigator.language || '') ? 'ca' : 'es';
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { if (b.dataset.lang !== api.lang) aplicar(b.dataset.lang); });
  });
  aplicar(inicial);
})();
