/* Cala Marquesa: banderas de señales (código internacional), idiomas CA/ES/EN, carta y combos, estado. */
(function () {
  var B = '#1f4fa3', R = '#c8302b', Y = '#f2c230', W = '#ffffff', K = '#111111';
  /* Cada bandera dibujada según el código internacional de señales, en un lienzo de 30x20. */
  var F = {
    A: '<rect width="15" height="20" fill="' + W + '"/><path d="M15 0H30L24 10L30 20H15Z" fill="' + B + '"/>',
    C: '<rect width="30" height="4" fill="' + B + '"/><rect y="4" width="30" height="4" fill="' + W + '"/><rect y="8" width="30" height="4" fill="' + R + '"/><rect y="12" width="30" height="4" fill="' + W + '"/><rect y="16" width="30" height="4" fill="' + B + '"/>',
    D: '<rect width="30" height="20" fill="' + Y + '"/><rect y="5" width="30" height="10" fill="' + B + '"/>',
    E: '<rect width="30" height="10" fill="' + B + '"/><rect y="10" width="30" height="10" fill="' + R + '"/>',
    L: '<rect width="30" height="20" fill="' + K + '"/><rect width="15" height="10" fill="' + Y + '"/><rect x="15" y="10" width="15" height="10" fill="' + Y + '"/>',
    M: '<rect width="30" height="20" fill="' + B + '"/><path d="M0 0L30 20M30 0L0 20" stroke="' + W + '" stroke-width="4"/>',
    Q: '<rect width="30" height="20" fill="' + Y + '"/>',
    R: '<rect width="30" height="20" fill="' + R + '"/><rect x="12.5" width="5" height="20" fill="' + Y + '"/><rect y="7.5" width="30" height="5" fill="' + Y + '"/>',
    S: '<rect width="30" height="20" fill="' + W + '"/><rect x="10" y="6.5" width="10" height="7" fill="' + B + '"/>',
    U: '<rect width="30" height="20" fill="' + W + '"/><rect width="15" height="10" fill="' + R + '"/><rect x="15" y="10" width="15" height="10" fill="' + R + '"/>'
  };
  function bandera(l) {
    return '<svg viewBox="0 0 30 20" aria-hidden="true" focusable="false"><g>' + F[l] + '</g><rect x=".5" y=".5" width="29" height="19" fill="none" stroke="#1f3557" stroke-width="1"/></svg>';
  }
  document.querySelectorAll('[data-banderin]').forEach(function (el) {
    var txt = el.dataset.banderin, html = '', i = 0;
    txt.split('').forEach(function (c) {
      if (c === ' ') { html += '<span class="hueco"></span>'; return; }
      html += '<span class="flag" style="--i:' + (i++) + '" title="' + c + '">' + bandera(c) + '<span class="letra">' + c + '</span></span>';
    });
    el.innerHTML = html;
  });

  var T = {
    ca: { 'nav.combos': 'Combos', 'nav.carta': 'Carta', 'nav.port': 'El port', 'nav.reserva': 'Reservar',
      'hero.linea': 'Vermut i tapes davant del port de Premià. Cuina de producte, terrassa al sol.', 'combos.titol': 'Combos aperitiu', 'combos.nota': 'Inclouen 2 begudes: vi, cava, vermut, canya o refresc.',
      'reservar': 'Reservar', 'carta.titol': 'La carta', 'carta.nota': 'Preus amb IVA. Pregunta’ns per les al·lèrgies.',
      'plats.titol': 'De la cuina', 'plats.nota': 'Plats fotografiats pels clients.',
      'p.002': 'Amanida russa amb gilda', 'p.003': 'Musclos a la marinera', 'p.012': 'Gamba vermella', 'p.020': 'Carpaccio de gamba', 'p.021': 'Gildes', 'p.029': 'Croquetes', 'p.030': 'Tempura amb romesco', 'p.015': 'Coca amb tomàquet i piquillos',
      'port.titol': 'Davant del port', 'port.text': 'Al Camí Ral, just davant del port esportiu de Premià: terrassa amb els barcos de fons.', 'port.aparcar': 'Aparcament: al port (pendent de confirmar).',
      'horari': 'Horari', 'com': 'Com arribar',
      'd.1': 'Dilluns', 'd.2': 'Dimarts', 'd.3': 'Dimecres', 'd.4': 'Dijous', 'd.5': 'Divendres', 'd.6': 'Dissabte', 'd.0': 'Diumenge', 'tancat': 'Tancat',
      'e.obert': 'Obert ara', 'e.fins': 'fins a les', 'e.tancat': 'Tancat ara', 'e.obre': 'obrim', 'e.avui': 'avui', 'e.dema': 'demà', 'e.a': 'a les',
      'dies': ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte'],
      'peu.nota': 'Proposta de web. Carta i combos copiats de les seves fotos a Google Maps; pendents de confirmar amb el restaurant.',
      'banderes': 'El nom escrit amb banderes del codi internacional de senyals, com les dels pals del port.',
      'title': 'Cala Marquesa · Vermut i tapes davant del port · Premià de Mar' },
    es: { 'nav.combos': 'Combos', 'nav.carta': 'Carta', 'nav.port': 'El puerto', 'nav.reserva': 'Reservar',
      'hero.linea': 'Vermut y tapas frente al puerto de Premià. Cocina de producto, terraza al sol.', 'combos.titol': 'Combos aperitivo', 'combos.nota': 'Incluyen 2 bebidas: vino, cava, vermut, caña o refresco.',
      'reservar': 'Reservar', 'carta.titol': 'La carta', 'carta.nota': 'Precios con IVA. Pregúntanos por las alergias.',
      'plats.titol': 'De la cocina', 'plats.nota': 'Platos fotografiados por los clientes.',
      'p.002': 'Ensaladilla con gilda', 'p.003': 'Mejillones a la marinera', 'p.012': 'Gamba roja', 'p.020': 'Carpaccio de gamba', 'p.021': 'Gildas', 'p.029': 'Croquetas', 'p.030': 'Tempura con romesco', 'p.015': 'Coca con tomate y piquillos',
      'port.titol': 'Frente al puerto', 'port.text': 'En el Camí Ral, justo delante del puerto deportivo de Premià: terraza con los barcos de fondo.', 'port.aparcar': 'Aparcamiento: en el puerto (pendiente de confirmar).',
      'horari': 'Horario', 'com': 'Cómo llegar',
      'd.1': 'Lunes', 'd.2': 'Martes', 'd.3': 'Miércoles', 'd.4': 'Jueves', 'd.5': 'Viernes', 'd.6': 'Sábado', 'd.0': 'Domingo', 'tancat': 'Cerrado',
      'e.obert': 'Abierto ahora', 'e.fins': 'hasta las', 'e.tancat': 'Cerrado ahora', 'e.obre': 'abrimos', 'e.avui': 'hoy', 'e.dema': 'mañana', 'e.a': 'a las',
      'dies': ['el domingo', 'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 'el sábado'],
      'peu.nota': 'Propuesta de web. Carta y combos copiados de sus fotos en Google Maps; pendientes de confirmar con el restaurante.',
      'banderes': 'El nombre escrito con banderas del código internacional de señales, como las de los mástiles del puerto.',
      'title': 'Cala Marquesa · Vermut y tapas frente al puerto · Premià de Mar' },
    en: { 'nav.combos': 'Combos', 'nav.carta': 'Menu', 'nav.port': 'The port', 'nav.reserva': 'Book',
      'hero.linea': 'Vermouth and tapas facing Premià marina. Produce-led cooking, a terrace in the sun.', 'combos.titol': 'Aperitif combos', 'combos.nota': 'Each includes 2 drinks: wine, cava, vermouth, beer or a soft drink.',
      'reservar': 'Book', 'carta.titol': 'The menu', 'carta.nota': 'Prices include VAT. Ask us about allergies.',
      'plats.titol': 'From the kitchen', 'plats.nota': 'Dishes photographed by guests.',
      'p.002': 'Russian salad with gilda', 'p.003': 'Mussels marinière', 'p.012': 'Red prawn', 'p.020': 'Prawn carpaccio', 'p.021': 'Gildas', 'p.029': 'Croquettes', 'p.030': 'Tempura with romesco', 'p.015': 'Coca with tomato and piquillos',
      'port.titol': 'Facing the port', 'port.text': 'On Camí Ral, right opposite Premià marina: a terrace with the boats behind.', 'port.aparcar': 'Parking: at the port (to be confirmed).',
      'horari': 'Opening hours', 'com': 'Directions',
      'd.1': 'Monday', 'd.2': 'Tuesday', 'd.3': 'Wednesday', 'd.4': 'Thursday', 'd.5': 'Friday', 'd.6': 'Saturday', 'd.0': 'Sunday', 'tancat': 'Closed',
      'e.obert': 'Open now', 'e.fins': 'until', 'e.tancat': 'Closed now', 'e.obre': 'opens', 'e.avui': 'today', 'e.dema': 'tomorrow', 'e.a': 'at',
      'dies': ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      'peu.nota': 'Website proposal. Menu and combos copied from their Google Maps photos; to be confirmed with the restaurant.',
      'banderes': 'The name spelled in international code-of-signals flags, like the ones on the masts in the port.',
      'title': 'Cala Marquesa · Vermouth and tapas facing the port · Premià de Mar' }
  };
  var H = { 2: [['12:00', '17:00']], 3: [['12:00', '17:00']], 4: [['12:00', '17:00'], ['20:00', '23:30']], 5: [['12:00', '17:00'], ['20:00', '23:30']], 6: [['12:00', '17:00'], ['20:00', '23:30']], 0: [['12:00', '17:00']] };
  var IDX = { ca: 0, es: 1, en: 2 };
  var lang = 'ca';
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
  function pintaCombos() {
    var ul = document.querySelector('[data-combos]'); if (!ul) return;
    ul.textContent = '';
    window.COMBOS.forEach(function (c) {
      var li = document.createElement('li');
      li.innerHTML = '<p class="combo-cab"><span class="combo-n"></span><span class="combo-p"></span></p><p class="combo-d"></p>';
      li.querySelector('.combo-n').textContent = c.n; li.querySelector('.combo-p').textContent = c.p.replace(' ', ' '); li.querySelector('.combo-d').textContent = c[lang];
      ul.appendChild(li);
    });
  }
  function pintaCarta(t) {
    var cont = document.querySelector('[data-carta]'); if (!cont) return;
    cont.textContent = '';
    window.CARTA.forEach(function (s) {
      var sec = document.createElement('section'); sec.className = 'tauler';
      var h = document.createElement('h3'); h.innerHTML = '<span class="flag-s">' + bandera(s.f) + '</span><span class="flag-l"></span><span class="tauler-t"></span>';
      h.querySelector('.flag-l').textContent = s.f; h.querySelector('.tauler-t').textContent = s.t[lang];
      sec.appendChild(h);
      var ul = document.createElement('ul');
      s.plats.forEach(function (p) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="pl-n"></span><span class="pl-p"></span>';
        li.querySelector('.pl-n').textContent = p[IDX[lang]]; li.querySelector('.pl-p').textContent = p[3] + ' €';
        ul.appendChild(li);
      });
      sec.appendChild(ul); cont.appendChild(sec);
    });
  }
  function aplicar(nuevo) {
    lang = T[nuevo] ? nuevo : 'ca';
    var t = T[lang];
    document.documentElement.lang = lang; document.title = t.title;
    document.querySelectorAll('[data-t]').forEach(function (el) { if (t[el.dataset.t] != null) el.textContent = t[el.dataset.t]; });
    document.querySelectorAll('[data-t-attr]').forEach(function (el) {
      el.dataset.tAttr.split(';').forEach(function (par) { var p = par.split(':'); if (t[p[1]] != null) el.setAttribute(p[0], t[p[1]]); });
    });
    pintaCombos(); pintaCarta(t);
    var e = estado(t);
    document.querySelectorAll('[data-estado]').forEach(function (el) { el.textContent = e.texto; el.classList.toggle('abierto', e.abierto); });
    var hoy = new Date().getDay();
    document.querySelectorAll('[data-dia]').forEach(function (f) { var es = f.dataset.dia.split(',').indexOf(String(hoy)) > -1; f.classList.toggle('hoy', es); if (es) f.setAttribute('aria-current', 'date'); else f.removeAttribute('aria-current'); });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false'); });
    try { localStorage.setItem('cala-lang', lang); } catch (err) { /* sin almacenamiento */ }
  }
  var inicial = '';
  try { inicial = localStorage.getItem('cala-lang') || ''; } catch (err) { inicial = ''; }
  if (!inicial) { var n = (navigator.language || 'ca').slice(0, 2); inicial = n === 'es' ? 'es' : n === 'ca' ? 'ca' : 'en'; }
  aplicar(inicial);
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.lang !== lang) aplicar(b.dataset.lang); }); });
})();
