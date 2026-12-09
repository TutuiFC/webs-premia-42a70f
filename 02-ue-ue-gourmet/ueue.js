/* Ué Ué: idiomas (ES/CA), menú del día desde menu.js, servicio encendido y pintado de las líneas. */
(function () {
  var T = {
    es: {
      'nav.menu': 'Menú', 'nav.casa': 'La casa', 'nav.cucina': 'Dalla cucina', 'nav.reserva': 'Reservar', 'nav.horario': 'Horario',
      'menu.titulo': 'Menú del día', 'menu.primeros': 'Primeros', 'menu.segundos': 'Segundos',
      'serv.comida': 'Comida', 'serv.cena': 'Cena',
      'logo.texto': 'Pasta casera, pizza de masa propia y postres de la casa.',
      'nota.llena': 'Somos pocas mesas: mejor reservar.',
      'dado.reservar': 'Reservar', 'dado.llamar': 'Llamar al 937 52 28 25',
      'casa.titulo': 'Un italiano pequeño, llevado por sus dueños',
      'casa.t1': 'Pocas mesas en una casita rosa de la calle de l’Eixample. La pasta se hace en casa, la masa de las pizzas también, y los postres salen de la misma cocina.',
      'casa.t2': 'Las paredes son amarillas, la barra lleva un fresco de Pompeya y en 2017 la casa celebró una Felliniada: cena con menú fellinià y la música de Nino Rota.',
      'casa.frontis': 'Cada año, el frontón de la puerta cuenta los años que llevamos.',
      'cucina.titulo': 'Dalla cucina', 'cucina.nota': 'Platos fotografiados por los clientes.',
      'p.024': 'Gnocchi al pesto', 'p.199': 'Raviolis con mantequilla y salvia', 'p.098': 'Pizza de tomate y mozzarella', 'p.013': 'Al horno, en cazuela de barro',
      'p.022': 'Paccheri con tomate', 'p.102': 'Cannoli', 'p.028': 'Tiramisú', 'p.259': 'Panna cotta con frutos rojos',
      'op.titulo': '4,6 de 5 en Google · 477 opiniones', 'op.nota': 'Opiniones de Google, resumidas',
      'res.titulo': 'Reserva tu mesa', 'res.texto': 'Rellena los datos y te dejamos la llamada preparada: solo tienes que leérnoslos.',
      'f.nombre': 'Nombre', 'f.personas': 'Personas', 'f.dia': 'Día', 'f.servicio': 'Servicio', 'f.elige': 'Elige', 'f.comida': 'Comida', 'f.cena': 'Cena', 'f.hora': 'Hora', 'f.notas': 'Alergias o comentarios', 'f.enviar': 'Preparar la llamada', 'f.msg': 'Tu reserva está lista. Llámanos y léenosla:', 'f.llamar': 'Llamar ahora',
      'info.horario': 'Horario', 'info.donde': 'Dónde estamos', 'info.como': 'Cómo llegar',
      'd.1': 'Lunes', 'd.2': 'Martes', 'd.3': 'Miércoles', 'd.4': 'Jueves', 'd.5': 'Viernes', 'd.6': 'Sábado', 'd.0': 'Domingo',
      'cerrado': 'Cerrado', 'solo.cena': 'Solo cena',
      'e.abierto': 'Abierto ahora', 'e.hasta': 'hasta las', 'e.cerrado': 'Cerrado ahora', 'e.abre': 'abrimos', 'e.hoy': 'hoy', 'e.manana': 'mañana', 'e.a': 'a las',
      'dias': ['el domingo', 'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 'el sábado'],
      'pie.nota': 'Propuesta de web. El menú es un ejemplo copiado de la pizarra real de Ué Ué; platos, precios y textos pendientes de confirmar con el restaurante.',
      'title': 'Ué Ué Gourmet · Trattoria en Premià de Mar'
    },
    ca: {
      'nav.menu': 'Menú', 'nav.casa': 'La casa', 'nav.cucina': 'Dalla cucina', 'nav.reserva': 'Reservar', 'nav.horario': 'Horari',
      'menu.titulo': 'Menú del dia', 'menu.primeros': 'Primers', 'menu.segundos': 'Segons',
      'serv.comida': 'Dinar', 'serv.cena': 'Sopar',
      'logo.texto': 'Pasta casolana, pizza de massa pròpia i postres de la casa.',
      'nota.llena': 'Som poques taules: millor reservar.',
      'dado.reservar': 'Reservar', 'dado.llamar': 'Truca al 937 52 28 25',
      'casa.titulo': 'Un italià petit, portat pels seus amos',
      'casa.t1': 'Poques taules en una caseta rosa del carrer de l’Eixample. La pasta es fa a casa, la massa de les pizzes també, i les postres surten de la mateixa cuina.',
      'casa.t2': 'Les parets són grogues, la barra porta un fresc de Pompeia i el 2017 la casa va celebrar una Felliniada: sopar amb menú fellinià i la música de Nino Rota.',
      'casa.frontis': 'Cada any, el frontó de la porta compta els anys que fa que hi som.',
      'cucina.titulo': 'Dalla cucina', 'cucina.nota': 'Plats fotografiats pels clients.',
      'p.024': 'Gnocchi al pesto', 'p.199': 'Raviolis amb mantega i sàlvia', 'p.098': 'Pizza de tomàquet i mozzarella', 'p.013': 'Al forn, en cassola de fang',
      'p.022': 'Paccheri amb tomàquet', 'p.102': 'Cannoli', 'p.028': 'Tiramisú', 'p.259': 'Panna cotta amb fruits vermells',
      'op.titulo': '4,6 de 5 a Google · 477 opinions', 'op.nota': 'Opinions de Google, resumides',
      'res.titulo': 'Reserva taula', 'res.texto': 'Omple les dades i et deixem la trucada preparada: només cal que ens les llegeixis.',
      'f.nombre': 'Nom', 'f.personas': 'Persones', 'f.dia': 'Dia', 'f.servicio': 'Servei', 'f.elige': 'Tria', 'f.comida': 'Dinar', 'f.cena': 'Sopar', 'f.hora': 'Hora', 'f.notas': 'Al·lèrgies o comentaris', 'f.enviar': 'Preparar la trucada', 'f.msg': 'La teva reserva és a punt. Truca’ns i llegeix-nos-la:', 'f.llamar': 'Truca ara',
      'info.horario': 'Horari', 'info.donde': 'On som', 'info.como': 'Com arribar',
      'd.1': 'Dilluns', 'd.2': 'Dimarts', 'd.3': 'Dimecres', 'd.4': 'Dijous', 'd.5': 'Divendres', 'd.6': 'Dissabte', 'd.0': 'Diumenge',
      'cerrado': 'Tancat', 'solo.cena': 'Només sopar',
      'e.abierto': 'Obert ara', 'e.hasta': 'fins a les', 'e.cerrado': 'Tancat ara', 'e.abre': 'obrim', 'e.hoy': 'avui', 'e.manana': 'demà', 'e.a': 'a les',
      'dias': ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte'],
      'pie.nota': 'Proposta de web. El menú és un exemple copiat de la pissarra real d’Ué Ué; plats, preus i textos pendents de confirmar amb el restaurant.',
      'title': 'Ué Ué Gourmet · Trattoria a Premià de Mar'
    }
  };

  /* Horario: 0 = domingo. Comida y cena por separado para encender el servicio. */
  var H = { 0: [['13:00', '15:30', 'c'], ['20:00', '22:30', 's']], 3: [['20:00', '22:30', 's']], 4: [['13:00', '15:30', 'c'], ['20:00', '22:30', 's']], 5: [['13:00', '15:30', 'c'], ['20:00', '22:30', 's']], 6: [['13:00', '15:30', 'c'], ['20:00', '22:30', 's']] };
  var quiet = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'es';

  function min(h) { var p = h.split(':'); return +p[0] * 60 + +p[1]; }
  function ahora(t) {
    var d = new Date(), dia = d.getDay(), m = d.getHours() * 60 + d.getMinutes(), hoy = H[dia] || [];
    for (var i = 0; i < hoy.length; i++) if (m >= min(hoy[i][0]) && m < min(hoy[i][1])) return { abierto: true, serv: hoy[i][2], texto: t['e.abierto'] + ' · ' + t['e.hasta'] + ' ' + hoy[i][1] };
    for (var k = 0; k < 8; k++) {
      var dd = (dia + k) % 7, tr = H[dd] || [];
      for (var j = 0; j < tr.length; j++) {
        if (k === 0 && min(tr[j][0]) <= m) continue;
        var cuando = k === 0 ? t['e.hoy'] : k === 1 ? t['e.manana'] : t.dias[dd];
        return { abierto: false, serv: k === 0 ? tr[j][2] : null, texto: t['e.cerrado'] + ' · ' + t['e.abre'] + ' ' + cuando + ' ' + t['e.a'] + ' ' + tr[j][0] };
      }
    }
    return { abierto: false, serv: null, texto: t['e.cerrado'] };
  }

  function lista(ul, platos) {
    ul.textContent = '';
    platos.forEach(function (p, i) {
      var li = document.createElement('li');
      li.textContent = p[lang] || p.es;
      li.style.setProperty('--i', i);
      ul.appendChild(li);
    });
  }

  function aplicar(nuevo, pintar) {
    lang = T[nuevo] ? nuevo : 'es';
    var t = T[lang], M = window.MENU;
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelectorAll('[data-t]').forEach(function (el) { if (t[el.dataset.t] != null) el.textContent = t[el.dataset.t]; });
    document.querySelectorAll('[data-t-attr]').forEach(function (el) {
      el.dataset.tAttr.split(';').forEach(function (par) { var p = par.split(':'); if (t[p[1]] != null) el.setAttribute(p[0], t[p[1]]); });
    });
    if (M) {
      document.querySelectorAll('[data-menu="precio"]').forEach(function (el) { el.textContent = M.precio.replace(/ /g, '\u00a0'); });
      document.querySelectorAll('[data-menu="incluye"]').forEach(function (el) { el.textContent = M.incluye[lang]; });
      document.querySelectorAll('[data-menu="nota"]').forEach(function (el) { el.textContent = M.nota[lang]; });
      var a = document.querySelector('[data-menu="primeros"]'), b = document.querySelector('[data-menu="segundos"]');
      if (a) lista(a, M.primeros); if (b) lista(b, M.segundos);
    }
    var e = ahora(t);
    document.querySelectorAll('[data-estado]').forEach(function (el) { el.textContent = e.texto; el.classList.toggle('abierto', e.abierto); });
    document.querySelectorAll('[data-serv]').forEach(function (el) { var es = el.dataset.serv === e.serv; el.classList.toggle('encendido', es && e.abierto); el.classList.toggle('proximo', es && !e.abierto); });
    var hoy = new Date().getDay();
    document.querySelectorAll('[data-dia]').forEach(function (f) {
      var es = f.dataset.dia === String(hoy);
      f.classList.toggle('hoy', es);
      if (es) f.setAttribute('aria-current', 'date'); else f.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
    if (pintar && !quiet) {
      var r = document.documentElement;
      r.classList.remove('pinta'); void r.offsetWidth; r.classList.add('pinta');
    }
    try { localStorage.setItem('ueue-lang', lang); } catch (err) { /* sin almacenamiento */ }
  }

  var inicial = '';
  try { inicial = localStorage.getItem('ueue-lang') || ''; } catch (err) { inicial = ''; }
  if (!inicial) inicial = (navigator.language || 'es').slice(0, 2) === 'ca' ? 'ca' : 'es';
  aplicar(inicial, true);
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { if (b.dataset.lang !== lang) aplicar(b.dataset.lang, true); });
  });
})();
