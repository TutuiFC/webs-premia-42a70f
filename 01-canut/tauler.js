/* Canut: idiomas, letras de plástico del tablero, menú de la semana y estado abierto/cerrado.
   El menú se edita en setmana.js; los textos fijos, aquí abajo en T. */
(function () {
  var T = {
    ca: {
      'nav.menu': 'Menú', 'nav.casa': 'La casa', 'nav.reserva': 'Reserva', 'nav.horari': 'Horari', 'nav.idioma': 'Idioma',
      'menu.titol': 'Menú de la setmana', 'menu.hora': 'Dimecres a diumenge · des de les 12:30',
      'menu.primers': 'Primers', 'menu.segons': 'Segons', 'menu.postres': 'Postres',
      'menu.inclou': 'Pa, beguda i postre o cafè', 'menu.iva': 'IVA inclòs · envàs per emportar +0,50 €',
      'tag.titol': 'Reserva taula', 'tag.wa': 'Reservar per WhatsApp', 'tag.tel': 'o truca al',
      'plats.titol': 'El que surt de la cuina', 'plats.nota': 'Plats que han sortit al menú, fotografiats pels clients.',
      'p.165': 'Seitons en vinagre', 'p.173': 'Ensaladilla russa', 'p.060': 'Pop amb patata', 'p.028': 'Croqueta amb tomàquet',
      'p.024': 'Ajoblanc amb figues', 'p.041': 'Tataki de tonyina', 'p.072': 'Peix blau amb salsa verda', 'p.035': 'Plàtan caramel·litzat', 'p.176': 'Cigrons guisats', 'p.168': 'Crema catalana',
      'casa.titol': 'Una casa de menjars al carrer de Sant Miquel',
      'casa.text1': "A la cuina, l'Agustín. A la sala, l'Alan. Cada setmana el menú canvia amb el que porta el mercat: plats de sempre i alguna sorpresa.",
      'casa.text2': 'Migdies de dimecres a diumenge. Nits de dijous a dissabte, amb carta de nit.',
      'op.titol': '4,9 de 5 a Google · 322 opinions', 'op.font': 'Opinions de Google, resumides',
      'res.titol': 'Reserva per WhatsApp',
      'res.text': "Omple-ho i s'obrirà WhatsApp amb el missatge ja escrit. Te la confirmem nosaltres.",
      'res.grups': 'Grups de més de 8 persones: truca al 604 92 68 73.',
      'f.nom': 'Nom', 'f.persones': 'Persones', 'f.dia': 'Dia', 'f.servei': 'Servei', 'f.tria': 'Tria',
      'f.migdia': 'Migdia (menú)', 'f.nit': 'Nit (dijous a dissabte)', 'f.hora': 'Hora aproximada',
      'f.coment': 'Al·lèrgies o comentaris', 'f.enviar': 'Enviar per WhatsApp', 'f.intro': 'Hola Canut, vull reservar:',
      'info.horari': 'Horari', 'info.on': 'On som', 'info.trucar': 'Trucar', 'info.com': 'Com arribar',
      'd.1': 'Dilluns', 'd.2': 'Dimarts', 'd.3': 'Dimecres', 'd.4': 'Dijous', 'd.5': 'Divendres', 'd.6': 'Dissabte', 'd.0': 'Diumenge',
      'tancat': 'Tancat', 'avui': 'avui',
      'peu.nota': "Proposta de web. El menú és un exemple copiat d'un menú real de Canut; plats, preus i textos pendents de confirmar amb el restaurant.",
      'mob.trucar': 'Trucar', 'mob.wa': 'WhatsApp',
      'e.obert': 'Obert ara', 'e.fins': 'fins les', 'e.tancat': 'Tancat', 'e.obre': 'obrim', 'e.avui': 'avui', 'e.dema': 'demà', 'e.a': 'a les',
      'dies': ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte'],
      'title': 'Canut · Menú de la setmana · Premià de Mar'
    },
    es: {
      'nav.menu': 'Menú', 'nav.casa': 'La casa', 'nav.reserva': 'Reserva', 'nav.horari': 'Horario', 'nav.idioma': 'Idioma',
      'menu.titol': 'Menú de la semana', 'menu.hora': 'Miércoles a domingo · desde las 12:30',
      'menu.primers': 'Primeros', 'menu.segons': 'Segundos', 'menu.postres': 'Postres',
      'menu.inclou': 'Pan, bebida y postre o café', 'menu.iva': 'IVA incluido · envase para llevar +0,50 €',
      'tag.titol': 'Reserva mesa', 'tag.wa': 'Reservar por WhatsApp', 'tag.tel': 'o llama al',
      'plats.titol': 'Lo que sale de la cocina', 'plats.nota': 'Platos que han salido en el menú, fotografiados por los clientes.',
      'p.165': 'Boquerones en vinagre', 'p.173': 'Ensaladilla rusa', 'p.060': 'Pulpo con patata', 'p.028': 'Croqueta con tomate',
      'p.024': 'Ajoblanco con higos', 'p.041': 'Tataki de atún', 'p.072': 'Pescado azul con salsa verde', 'p.035': 'Plátano caramelizado', 'p.176': 'Garbanzos guisados', 'p.168': 'Crema catalana',
      'casa.titol': 'Una casa de comidas en la calle Sant Miquel',
      'casa.text1': 'En la cocina, Agustín. En la sala, Alan. Cada semana el menú cambia con lo que trae el mercado: platos de siempre y alguna sorpresa.',
      'casa.text2': 'Mediodías de miércoles a domingo. Noches de jueves a sábado, con carta de noche.',
      'op.titol': '4,9 de 5 en Google · 322 opiniones', 'op.font': 'Opiniones de Google, resumidas',
      'res.titol': 'Reserva por WhatsApp',
      'res.text': 'Rellénalo y se abrirá WhatsApp con el mensaje ya escrito. Te la confirmamos nosotros.',
      'res.grups': 'Grupos de más de 8 personas: llama al 604 92 68 73.',
      'f.nom': 'Nombre', 'f.persones': 'Personas', 'f.dia': 'Día', 'f.servei': 'Servicio', 'f.tria': 'Elige',
      'f.migdia': 'Mediodía (menú)', 'f.nit': 'Noche (jueves a sábado)', 'f.hora': 'Hora aproximada',
      'f.coment': 'Alergias o comentarios', 'f.enviar': 'Enviar por WhatsApp', 'f.intro': 'Hola Canut, quiero reservar:',
      'info.horari': 'Horario', 'info.on': 'Dónde estamos', 'info.trucar': 'Llamar', 'info.com': 'Cómo llegar',
      'd.1': 'Lunes', 'd.2': 'Martes', 'd.3': 'Miércoles', 'd.4': 'Jueves', 'd.5': 'Viernes', 'd.6': 'Sábado', 'd.0': 'Domingo',
      'tancat': 'Cerrado', 'avui': 'hoy',
      'peu.nota': 'Propuesta de web. El menú es un ejemplo copiado de un menú real de Canut; platos, precios y textos pendientes de confirmar con el restaurante.',
      'mob.trucar': 'Llamar', 'mob.wa': 'WhatsApp',
      'e.obert': 'Abierto ahora', 'e.fins': 'hasta las', 'e.tancat': 'Cerrado', 'e.obre': 'abrimos', 'e.avui': 'hoy', 'e.dema': 'mañana', 'e.a': 'a las',
      'dies': ['el domingo', 'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 'el sábado'],
      'title': 'Canut · Menú de la semana · Premià de Mar'
    },
    en: {
      'nav.menu': 'Menu', 'nav.casa': 'About', 'nav.reserva': 'Book', 'nav.horari': 'Hours', 'nav.idioma': 'Language',
      'menu.titol': "This week's menu", 'menu.hora': 'Wednesday to Sunday · from 12:30',
      'menu.primers': 'Starters', 'menu.segons': 'Mains', 'menu.postres': 'Desserts',
      'menu.inclou': 'Bread, a drink and dessert or coffee', 'menu.iva': 'VAT included · takeaway box +€0.50',
      'tag.titol': 'Book a table', 'tag.wa': 'Book on WhatsApp', 'tag.tel': 'or call',
      'plats.titol': 'Out of the kitchen', 'plats.nota': 'Dishes from past menus, photographed by guests.',
      'p.165': 'Anchovies in vinegar', 'p.173': 'Russian salad', 'p.060': 'Octopus with potato', 'p.028': 'Croquette with tomato',
      'p.024': 'Ajoblanco with figs', 'p.041': 'Tuna tataki', 'p.072': 'Oily fish, green sauce', 'p.035': 'Caramelised banana', 'p.176': 'Chickpea stew', 'p.168': 'Crema catalana',
      'casa.titol': 'A small eating house on Carrer de Sant Miquel',
      'casa.text1': 'Agustín cooks; Alan runs the room. The menu changes every week with what the market brings: classic Catalan dishes and the odd surprise.',
      'casa.text2': 'Lunch Wednesday to Sunday. Dinner Thursday to Saturday, from the evening menu.',
      'op.titol': '4.9 out of 5 on Google · 322 reviews', 'op.font': 'Google reviews, summarised',
      'res.titol': 'Book on WhatsApp',
      'res.text': "Fill this in and WhatsApp opens with the message already written. We'll confirm your table.",
      'res.grups': 'Groups of more than 8: call 604 92 68 73.',
      'f.nom': 'Name', 'f.persones': 'People', 'f.dia': 'Day', 'f.servei': 'Service', 'f.tria': 'Choose',
      'f.migdia': 'Lunch (set menu)', 'f.nit': 'Dinner (Thursday to Saturday)', 'f.hora': 'Approximate time',
      'f.coment': 'Allergies or notes', 'f.enviar': 'Send on WhatsApp', 'f.intro': "Hi Canut, I'd like to book:",
      'info.horari': 'Opening hours', 'info.on': 'Find us', 'info.trucar': 'Call', 'info.com': 'Directions',
      'd.1': 'Monday', 'd.2': 'Tuesday', 'd.3': 'Wednesday', 'd.4': 'Thursday', 'd.5': 'Friday', 'd.6': 'Saturday', 'd.0': 'Sunday',
      'tancat': 'Closed', 'avui': 'today',
      'peu.nota': "Website proposal. The menu is an example copied from a real Canut menu; dishes, prices and copy still to be confirmed with the restaurant.",
      'mob.trucar': 'Call', 'mob.wa': 'WhatsApp',
      'e.obert': 'Open now', 'e.fins': 'until', 'e.tancat': 'Closed', 'e.obre': 'opens', 'e.avui': 'today', 'e.dema': 'tomorrow', 'e.a': 'at',
      'dies': ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      'title': "Canut · This week's menu · Premià de Mar"
    }
  };

  var HORARI = { 0: [['12:00', '16:00']], 3: [['12:30', '16:00']], 4: [['12:30', '16:00'], ['20:00', '22:30']], 5: [['12:30', '16:00'], ['20:00', '22:30']], 6: [['12:00', '16:00'], ['20:00', '22:30']] };
  var quiet = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'es';

  /* Letras de plástico: cada letra es una pieza encajada a mano, un poco torcida.
     El giro sale de una semilla fija, así el mismo texto queda siempre igual. */
  function sembra(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1000) / 1000; }; }
  var ordre = 0;
  function lletrejar(el, text) {
    text = text.replace(/\s+€/g, ' €');
    var r = sembra(text), cos = document.createElement('span');
    cos.setAttribute('aria-hidden', 'true');
    text.split(' ').forEach(function (paraula, i) {
      if (i) cos.appendChild(document.createTextNode(' '));
      var w = document.createElement('span'); w.className = 'w';
      for (var k = 0; k < paraula.length; k++) {
        var l = document.createElement('span'); l.className = 'l';
        l.textContent = paraula[k];
        l.style.setProperty('--r', ((r() - .5) * 3.2).toFixed(2) + 'deg');
        l.style.setProperty('--y', ((r() - .5) * .07).toFixed(3) + 'em');
        l.style.setProperty('--i', Math.min(ordre++, 70));
        w.appendChild(l);
      }
      cos.appendChild(w);
    });
    var sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = text;
    el.textContent = ''; el.appendChild(sr); el.appendChild(cos);
  }
  function posar(el, text) {
    text = text.replace(/604 92 68 73/g, '604 92 68 73'); if (el.classList.contains('ll') || el.closest('.ll')) lletrejar(el, text); else el.textContent = text; }

  function min(h) { var p = h.split(':'); return +p[0] * 60 + +p[1]; }
  function estat(t) {
    var ara = new Date(), d = ara.getDay(), m = ara.getHours() * 60 + ara.getMinutes();
    var avui = HORARI[d] || [];
    for (var i = 0; i < avui.length; i++) if (m >= min(avui[i][0]) && m < min(avui[i][1])) return { obert: true, a: t['e.obert'], b: t['e.fins'] + ' ' + avui[i][1] };
    for (var k = 0; k < 8; k++) {
      var dd = (d + k) % 7, trams = HORARI[dd] || [];
      for (var j = 0; j < trams.length; j++) {
        if (k === 0 && min(trams[j][0]) <= m) continue;
        var quan = k === 0 ? t['e.avui'] : k === 1 ? t['e.dema'] : t.dies[dd];
        return { obert: false, a: t['e.tancat'], b: t['e.obre'] + ' ' + quan + ' ' + t['e.a'] + ' ' + trams[j][0] };
      }
    }
    return { obert: false, a: t['e.tancat'], b: '' };
  }

  function menu(t) {
    var S = window.SETMANA; if (!S) return;
    document.querySelectorAll('[data-setmana="dates"]').forEach(function (el) { posar(el, S.dates[lang] || S.dates.es); });
    document.querySelectorAll('[data-setmana="preu"]').forEach(function (el) { posar(el, S.preu); });
    ['primers', 'segons', 'postres'].forEach(function (curs) {
      var ul = document.querySelector('[data-curs="' + curs + '"]'); if (!ul) return;
      ul.textContent = '';
      (S[curs] || []).forEach(function (plat) {
        var li = document.createElement('li'), nom = document.createElement('span');
        li.appendChild(nom); lletrejar(nom, plat[lang] || plat.es);
        if (plat.supl) { var s = document.createElement('span'); s.className = 'supl'; li.appendChild(document.createTextNode(' ')); li.appendChild(s); lletrejar(s, plat.supl); }
        ul.appendChild(li);
      });
    });
  }

  function aplicar(nou, animar) {
    lang = T[nou] ? nou : 'es';
    var t = T[lang]; ordre = 0;
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelectorAll('[data-t]').forEach(function (el) { if (t[el.dataset.t] != null) posar(el, t[el.dataset.t]); });
    document.querySelectorAll('[data-t-attr]').forEach(function (el) {
      el.dataset.tAttr.split(';').forEach(function (par) { var p = par.split(':'); if (t[p[1]] != null) el.setAttribute(p[0], t[p[1]]); });
    });
    menu(t);
    var e = estat(t);
    document.querySelectorAll('[data-estat]').forEach(function (el) {
      el.textContent = '';
      var a = document.createElement('span'), b = document.createElement('span');
      a.className = e.obert ? 'ara' : 'tancat'; el.appendChild(a); el.appendChild(document.createTextNode(' · ')); el.appendChild(b);
      lletrejar(a, e.a); lletrejar(b, e.b);
    });
    var hoy = new Date().getDay();
    document.querySelectorAll('[data-dia]').forEach(function (fila) {
      var es = fila.dataset.dia.split(',').indexOf(String(hoy)) > -1;
      fila.classList.toggle('avui', es);
      if (es) fila.setAttribute('aria-current', 'date'); else fila.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
    var wa = 'https://wa.me/34604926873?text=' + encodeURIComponent(t['f.intro']);
    document.querySelectorAll('[data-wa-link]').forEach(function (a) { a.href = wa; });
    if (animar && !quiet) {
      document.body.classList.remove('relletra'); void document.body.offsetWidth; document.body.classList.add('relletra');
      clearTimeout(aplicar.t); aplicar.t = setTimeout(function () { document.body.classList.remove('relletra'); }, 1600);
    }
    try { localStorage.setItem('canut-lang', lang); } catch (err) { /* sin almacenamiento: no se recuerda */ }
  }

  var inicial = 'es';
  try { inicial = localStorage.getItem('canut-lang') || ''; } catch (err) { inicial = ''; }
  if (!inicial) { var n = (navigator.language || 'es').slice(0, 2); inicial = n === 'ca' ? 'ca' : n === 'es' ? 'es' : 'en'; }
  document.querySelectorAll('[data-lletra]').forEach(function (el) { lletrejar(el, el.textContent.trim()); });
  document.querySelectorAll('.horari dd:not([data-t])').forEach(function (el) { lletrejar(el, el.textContent.trim()); });
  aplicar(inicial, false);
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { if (b.dataset.lang !== lang) aplicar(b.dataset.lang, true); });
  });
})();
