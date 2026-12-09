/* L'Ametlla: idiomes (CA/ES), filtre de l'aparador, làmines que s'aixequen, missatge al pastís,
   segell de l'encàrrec i estat obert/tancat. */
(function () {
  var T = {
    ca: {
      'salta': 'Saltar a l’encàrrec',
      'nav.aparador': 'L’aparador', 'nav.encarrec': 'Encàrrecs', 'nav.temporada': 'Nadal i Reis', 'nav.botiga': 'La botiga',
      'hero.linea': 'Pastissos, brioixeria i tortells al carrer de la Plaça. Els encàrrecs, amb data de recollida confirmada per telèfon.', 'hero.boto': 'Fer un encàrrec',
      'l.encarrega': 'Encarregar', 'l.veure': 'Veure la foto',
      'ap.titulo': 'L’aparador', 'ap.intro': 'Cada làmina és la foto d’un client, gravada en la tinta del paper d’embolicar. Quan hi passes per sobre, el paper s’aixeca i es veu la foto.',
      'cat.grup': 'Categories', 'cat.tot': 'Tot', 'cat.tartes': 'Pastissos', 'cat.brioix': 'Brioixeria i dolços', 'cat.temp': 'Nadal i Reis',
      'p.029': 'Pastís de crema cremada', 'p.027': 'Pastís de xocolata d’aniversari', 'p.009': 'Sacher', 'p.020': 'Cor de maduixa', 'p.003': 'Pastís amb missatge', 'p.010': 'Pastís de xocolata',
      'p.013': 'Pastes de la senyera', 'p.015': 'Ensaïmada amb crema', 'p.022': 'Taronja i xocolata', 'p.014': 'Brioix ensucrat',
      'p.024': 'Tortell de Reis', 'p.031': 'Panettone', 'p.012': 'Coca de crema',
      't.002': 'Tortell farcit de nata', 't.017': 'Tortell amb pinyons i fruita confitada', 't.016': 'Panettone de xocolata', 't.032': 'Panettone per regalar',
      'enc.titulo': 'Encàrrec', 'enc.texto': 'Omple-ho i et donem una còpia per llegir-nos per telèfon. La data de recollida queda confirmada quan parlem.',
      'pas.1': 'Què', 'pas.2': 'Quan', 'pas.3': 'Qui',
      'f.que': 'Què vols encarregar', 'f.que.ph': 'Ex.: pastís de crema per a 10 persones', 'f.persones': 'Persones', 'f.data': 'Data de recollida', 'f.hora': 'Hora', 'f.missatge': 'Missatge al pastís', 'f.nom': 'Nom', 'f.tel': 'Telèfon de contacte', 'f.notes': 'Al·lèrgies o comentaris',
      'f.enviar': 'Preparar l’encàrrec', 'f.msg': 'Còpia de l’encàrrec. Truca’ns i llegeix-nos-la:', 'f.trucar': 'Trucar al 937 52 36 62',
      'previa.ph': 'El teu missatge', 'previa.peu': 'El missatge que escriguis, a sobre del pastís.', 'segell.estat': 'Pendent de confirmar per telèfon',
      'temp.titulo': 'Nadal i Reis', 'temp.texto': 'Tortell i panettone, per encàrrec. Les dates de cada temporada es confirmen amb la botiga.',
      'bot.titulo': 'La botiga', 'bot.texto': 'Al carrer de la Plaça, amb el rètol il·luminat i el taulell ple.', 'bot.horari': 'Horari', 'bot.nota': 'Copiat del cartell de la porta.', 'bot.com': 'Com arribar',
      'c.dmdv': 'de Dimarts a Divendres', 'c.matins': 'matins', 'c.tardes': 'tardes', 'c.dilluns': 'Dilluns tancat',
      'd.6': 'Dissabte', 'd.0': 'Diumenge',
      'e.obert': 'Obert ara', 'e.fins': 'fins a les', 'e.tancat': 'Tancat ara', 'e.obre': 'obrim', 'e.avui': 'avui', 'e.dema': 'demà', 'e.a': 'a les',
      'dies': ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte'],
      'mob.grup': 'Contacte ràpid', 'mob.trucar': 'Trucar',
      'pie.nota': 'Proposta de web feta amb fotos de clients publicades a Google Maps. Textos, horaris i temporades pendents de confirmar amb la botiga.',
      'title': 'Pastisseria L’Ametlla · Premià de Mar'
    },
    es: {
      'salta': 'Saltar al encargo',
      'nav.aparador': 'El escaparate', 'nav.encarrec': 'Encargos', 'nav.temporada': 'Navidad y Reyes', 'nav.botiga': 'La tienda',
      'hero.linea': 'Tartas, bollería y roscones en la calle de la Plaça. Los encargos, con fecha de recogida confirmada por teléfono.', 'hero.boto': 'Hacer un encargo',
      'l.encarrega': 'Encargar', 'l.veure': 'Ver la foto',
      'ap.titulo': 'El escaparate', 'ap.intro': 'Cada lámina es la foto de un cliente, grabada en la tinta del papel de envolver. Al pasar por encima, el papel se levanta y se ve la foto.',
      'cat.grup': 'Categorías', 'cat.tot': 'Todo', 'cat.tartes': 'Tartas', 'cat.brioix': 'Bollería y dulces', 'cat.temp': 'Navidad y Reyes',
      'p.029': 'Tarta de crema quemada', 'p.027': 'Tarta de chocolate de cumpleaños', 'p.009': 'Sacher', 'p.020': 'Corazón de fresa', 'p.003': 'Tarta con mensaje', 'p.010': 'Tarta de chocolate',
      'p.013': 'Pastas de la senyera', 'p.015': 'Ensaimada con crema', 'p.022': 'Naranja y chocolate', 'p.014': 'Bollo azucarado',
      'p.024': 'Roscón de Reyes', 'p.031': 'Panettone', 'p.012': 'Coca de crema',
      't.002': 'Roscón relleno de nata', 't.017': 'Roscón con piñones y fruta confitada', 't.016': 'Panettone de chocolate', 't.032': 'Panettone para regalar',
      'enc.titulo': 'Encargo', 'enc.texto': 'Rellénalo y te damos una copia para leernos por teléfono. La fecha de recogida queda confirmada cuando hablamos.',
      'pas.1': 'Qué', 'pas.2': 'Cuándo', 'pas.3': 'Quién',
      'f.que': 'Qué quieres encargar', 'f.que.ph': 'Ej.: tarta de crema para 10 personas', 'f.persones': 'Personas', 'f.data': 'Fecha de recogida', 'f.hora': 'Hora', 'f.missatge': 'Mensaje en la tarta', 'f.nom': 'Nombre', 'f.tel': 'Teléfono de contacto', 'f.notes': 'Alergias o comentarios',
      'f.enviar': 'Preparar el encargo', 'f.msg': 'Copia del encargo. Llámanos y léenosla:', 'f.trucar': 'Llamar al 937 52 36 62',
      'previa.ph': 'Tu mensaje', 'previa.peu': 'El mensaje que escribas, encima de la tarta.', 'segell.estat': 'Pendiente de confirmar por teléfono',
      'temp.titulo': 'Navidad y Reyes', 'temp.texto': 'Roscón y panettone, por encargo. Las fechas de cada temporada se confirman con la tienda.',
      'bot.titulo': 'La tienda', 'bot.texto': 'En la calle de la Plaça, con el rótulo iluminado y el mostrador lleno.', 'bot.horari': 'Horario', 'bot.nota': 'Copiado del cartel de la puerta (en catalán en el original).', 'bot.com': 'Cómo llegar',
      'c.dmdv': 'de Martes a Viernes', 'c.matins': 'mañanas', 'c.tardes': 'tardes', 'c.dilluns': 'Lunes cerrado',
      'd.6': 'Sábado', 'd.0': 'Domingo',
      'e.obert': 'Abierto ahora', 'e.fins': 'hasta las', 'e.tancat': 'Cerrado ahora', 'e.obre': 'abrimos', 'e.avui': 'hoy', 'e.dema': 'mañana', 'e.a': 'a las',
      'dies': ['el domingo', 'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 'el sábado'],
      'mob.grup': 'Contacto rápido', 'mob.trucar': 'Llamar',
      'pie.nota': 'Propuesta de web hecha con fotos de clientes publicadas en Google Maps. Textos, horarios y temporadas pendientes de confirmar con la tienda.',
      'title': 'Pastelería L’Ametlla · Premià de Mar'
    }
  };
  var H = { 2: [['8:30', '14:00'], ['17:00', '20:30']], 3: [['8:30', '14:00'], ['17:00', '20:30']], 4: [['8:30', '14:00'], ['17:00', '20:30']], 5: [['8:30', '14:00'], ['17:00', '20:30']], 6: [['8:30', '14:30'], ['17:00', '20:30']], 0: [['8:30', '15:00']] };
  var lang = 'ca';
  var form = document.querySelector('form.fulla');
  var pipa = document.querySelector('[data-pipa]');
  var previa = document.querySelector('.previa');

  function min(h) { var p = h.split(':'); return +p[0] * 60 + +p[1]; }
  function estado(t) {
    var d = new Date(), dia = d.getDay(), m = d.getHours() * 60 + d.getMinutes(), hoy = H[dia] || [];
    for (var i = 0; i < hoy.length; i++) if (m >= min(hoy[i][0]) && m < min(hoy[i][1])) return { abierto: true, texto: t['e.obert'] + ' · ' + t['e.fins'] + ' ' + hoy[i][1] };
    for (var k = 0; k < 8; k++) {
      var dd = (dia + k) % 7, tr = H[dd] || [];
      for (var j = 0; j < tr.length; j++) {
        if (k === 0 && min(tr[j][0]) <= m) continue;
        var c = k === 0 ? t['e.avui'] : k === 1 ? t['e.dema'] : t.dies[dd];
        return { abierto: false, texto: t['e.tancat'] + ' · ' + t['e.obre'] + ' ' + c + ' ' + t['e.a'] + ' ' + tr[j][0] };
      }
    }
    return { abierto: false, texto: t['e.tancat'] };
  }

  /* El missatge, escrit amb xocolata a sobre del pastís */
  function pintaMissatge() {
    if (!pipa || !form) return;
    var v = (form.querySelector('[name="m"]').value || '').trim();
    var buit = !v;
    pipa.dataset.buit = buit ? 'true' : 'false';
    pipa.textContent = buit ? T[lang]['previa.ph'] : v;
    var n = (buit ? T[lang]['previa.ph'] : v).length;
    var base = window.matchMedia('(max-width:640px)').matches ? 40 : 50;
    var cabe = pipa.clientWidth ? pipa.clientWidth / (n * 0.36) : base;
    pipa.style.fontSize = Math.max(22, Math.round(Math.min(base, cabe, base - Math.max(0, n - 12) * 1.1))) + 'px';
  }

  function aplicar(nuevo) {
    lang = T[nuevo] ? nuevo : 'ca';
    var t = T[lang];
    document.documentElement.lang = lang; document.title = t.title;
    document.querySelectorAll('[data-t]').forEach(function (el) { if (el === pipa) return; if (t[el.dataset.t] != null) el.textContent = t[el.dataset.t]; });
    document.querySelectorAll('[data-t-attr]').forEach(function (el) {
      el.dataset.tAttr.split(';').forEach(function (par) { var p = par.split(':'); if (t[p[1]] != null) el.setAttribute(p[0], t[p[1]]); });
    });
    document.querySelectorAll('.tir').forEach(function (tir) { tir.setAttribute('aria-label', t['l.veure']); });
    var e = estado(t);
    document.querySelectorAll('[data-estado]').forEach(function (el) { el.textContent = e.texto; el.classList.toggle('abierto', e.abierto); });
    var hoy = new Date().getDay();
    document.querySelectorAll('[data-dia]').forEach(function (f) { var es = f.dataset.dia.split(',').indexOf(String(hoy)) > -1; f.classList.toggle('hoy', es); if (es) f.setAttribute('aria-current', 'date'); else f.removeAttribute('aria-current'); });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
    pintaMissatge();
    var res = document.querySelector('.resumen-pedido');
    if (res && !res.hidden && form && form.checkValidity()) form.requestSubmit();
    try { localStorage.setItem('ametlla-lang', lang); } catch (err) { /* sense emmagatzematge */ }
  }

  /* Filtre de l'aparador */
  document.querySelectorAll('[data-cat]').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = b.dataset.cat;
      document.querySelectorAll('[data-cat]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.querySelectorAll('.laminari li').forEach(function (li) { li.hidden = c !== 'tot' && li.dataset.c !== c; });
    });
  });

  /* «Encarregar» a cada làmina: omple el camp i porta al full */
  document.querySelectorAll('[data-encarrega]').forEach(function (a) {
    a.addEventListener('click', function () {
      var q = form && form.querySelector('[name="que"]');
      if (!q) return;
      q.value = a.dataset.encarrega;
      setTimeout(function () { try { q.focus({ preventScroll: true }); } catch (err) { q.focus(); } }, 450);
    });
  });

  /* Pantalles tàctils: el paper s'aixeca quan la làmina passa pel mig de la pantalla */
  var tactil = window.matchMedia('(hover: none)').matches;
  if (tactil && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { en.target.classList.toggle('alcat', en.isIntersecting); });
    }, { rootMargin: '-38% 0px -38% 0px' });
    var portada = document.querySelector('.lamina-portada .tir');
    document.querySelectorAll('.tir').forEach(function (t) { if (t !== portada) io.observe(t); });
    /* La làmina de portada es queda gravada fins que la persona comença a baixar */
    if (portada) {
      var vigila = function () { if (window.scrollY > 60) { io.observe(portada); window.removeEventListener('scroll', vigila); } };
      window.addEventListener('scroll', vigila, { passive: true });
    }
  }

  /* Missatge en directe i segell en preparar l'encàrrec */
  if (form) {
    var m = form.querySelector('[name="m"]');
    if (m) m.addEventListener('input', pintaMissatge);
    form.addEventListener('submit', function () { if (form.checkValidity() && previa) previa.classList.add('segellat'); });
  }

  var inicial = '';
  try { inicial = localStorage.getItem('ametlla-lang') || ''; } catch (err) { inicial = ''; }
  if (!inicial) inicial = (navigator.language || 'ca').slice(0, 2) === 'es' ? 'es' : 'ca';
  aplicar(inicial);
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.lang !== lang) aplicar(b.dataset.lang); }); });
})();
