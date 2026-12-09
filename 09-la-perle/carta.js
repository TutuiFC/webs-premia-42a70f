/* La Perle · carta: pinta la carta, el horario y los servicios desde datos/laperle.json,
   en castellano o en catalán (i18n.js). Al cambiar de idioma se vuelve a pintar. */
(function () {
  var T = {
    es: {
      meses: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
      dias: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
      servicios: { comer_en_el_local: 'Mesas para desayunar dentro', para_llevar: 'Para llevar', a_domicilio: 'A domicilio', entrega_el_mismo_dia: 'Entrega el mismo día', encargos: 'Encargos', desayunos: 'Desayunos', brunch: 'Brunch', opciones_vegetarianas: 'Bebida vegetal', terraza: 'Terraza' },
      consultar: 'Consultar', desde: 'desde ', sello: 'De la casa', alerg: 'Alérgenos: ', alergTitulo: 'Alérgenos: ',
      opiniones: function (n) { return 'de 5 en Google · ' + n + ' opiniones'; },
      resena: 'Reseña en Google Maps', cerrado: 'Cerrado',
      fecha: function (d, m, a) { return d + ' de ' + m + ' de ' + a; },
      pie: function (f) { return 'Carta hecha con lo que la tienda y sus clientes han publicado en Google Maps e Instagram (consultado el ' + f + '). Precios y horarios pendientes de confirmar con la tienda.'; },
      error: 'No se ha podido cargar la carta. Llama al 687 85 89 83.'
    },
    ca: {
      meses: ['gener', 'febrer', 'març', 'abril', 'maig', 'juny', 'juliol', 'agost', 'setembre', 'octubre', 'novembre', 'desembre'],
      dias: ['Diumenge', 'Dilluns', 'Dimarts', 'Dimecres', 'Dijous', 'Divendres', 'Dissabte'],
      servicios: { comer_en_el_local: 'Taules per esmorzar a dins', para_llevar: 'Per emportar', a_domicilio: 'A domicili', entrega_el_mismo_dia: 'Lliurament el mateix dia', encargos: 'Encàrrecs', desayunos: 'Esmorzars', brunch: 'Brunch', opciones_vegetarianas: 'Beguda vegetal', terraza: 'Terrassa' },
      consultar: 'Consultar', desde: 'des de ', sello: 'De la casa', alerg: 'Al·lèrgens: ', alergTitulo: 'Al·lèrgens: ',
      opiniones: function (n) { return 'de 5 a Google · ' + n + ' opinions'; },
      resena: 'Ressenya a Google Maps', cerrado: 'Tancat',
      fecha: function (d, m, a) { return d + (/^[aeiou]/.test(m) ? ' d’' : ' de ') + m + ' de ' + a; },
      pie: function (f) { return 'Carta feta amb el que la botiga i els seus clients han publicat a Google Maps i Instagram (consultat el ' + f + '). Preus i horaris pendents de confirmar amb la botiga.'; },
      error: 'No s’ha pogut carregar la carta. Truca al 687 85 89 83.'
    }
  };
  var DB = null, io = null;

  function lang() { return (window.i18n && window.i18n.lang) || 'es'; }
  function t() { return T[lang()]; }
  /* el texto en el idioma actual: el objeto «ca» del JSON si existe, si no el campo original */
  function tr(obj, campoNombre) {
    if (lang() === 'ca' && obj.ca && obj.ca[campoNombre] != null) return obj.ca[campoNombre];
    return obj[campoNombre];
  }

  function el(tag, attrs, hijos) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'class') e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (hijos || []).forEach(function (h) { if (h) e.appendChild(h); });
    return e;
  }
  function campo(nombre) { return document.querySelector('[data-campo="' + nombre + '"]'); }
  function euros(n) { return n.toFixed(2).replace('.', ',').replace(',00', '') + ' €'; }
  function vaciar(sel) { var e = document.querySelector(sel); e.textContent = ''; return e; }

  /* precio: null → «Consultar»; número → «2,50 €»; {desde: n} → «desde 2,50 €»;
     {por: 'unidad'|'porción'|'kg', valor: n} → «2,50 € / porción» */
  function textoPrecio(p) {
    if (p == null) return { texto: t().consultar, pendiente: true };
    if (typeof p === 'number') return { texto: euros(p) };
    if (typeof p === 'object') {
      if (p.desde != null) return { texto: t().desde + euros(p.desde) };
      if (p.valor != null) return { texto: euros(p.valor) + (p.por ? ' / ' + p.por : '') };
    }
    return { texto: String(p) };
  }

  function producto(p) {
    var pr = textoPrecio(p.precio), nombre = tr(p, 'nombre'), desc = tr(p, 'descripcion');
    var variantes = tr(p, 'variantes'), temporada = tr(p, 'temporada'), alerg = tr(p, 'nota_alergenos');
    var cuerpo = [el('div', { class: 'plato-cab' }, [
      el('h3', { class: 'plato-nombre', text: nombre }),
      el('span', { class: 'plato-linea', 'aria-hidden': 'true' }),
      el('span', { class: 'plato-precio' + (pr.pendiente ? ' pendiente' : ''), text: pr.texto })
    ])];
    if (desc) cuerpo.push(el('p', { class: 'plato-desc', text: desc }));
    if (variantes && variantes.length) cuerpo.push(el('p', { class: 'plato-var', text: variantes.join(' · ') }));
    if (temporada) cuerpo.push(el('p', { class: 'plato-temp', text: temporada }));
    if (alerg) cuerpo.push(el('p', { class: 'plato-alerg', text: t().alerg + alerg.charAt(0).toLowerCase() + alerg.slice(1) + '.' }));
    var li = el('li', { class: 'plato' + (p.foto ? ' con-foto' : '') + (p.destacado ? ' destacado' : ''), id: 'p-' + p.id });
    if (p.foto) li.appendChild(el('img', { class: 'plato-foto', src: p.foto, alt: nombre, loading: 'lazy', width: '160', height: '160' }));
    li.appendChild(el('div', { class: 'plato-texto' }, cuerpo));
    if (p.destacado) li.appendChild(el('span', { class: 'plato-sello', text: t().sello }));
    return li;
  }

  function pintar() {
    var db = DB, L = t();
    /* cabecera */
    var r = db.precios && db.precios.rango_por_persona;
    if (r) campo('rango').textContent = r.texto;
    var g = db.valoraciones && db.valoraciones.google;
    if (g) {
      campo('nota').textContent = String(g.nota).replace('.', ',');
      campo('nota-texto').textContent = L.opiniones(g.resenas);
    }
    if (db.alergenos) {
      var a = vaciar('[data-campo="alergenos"]');
      a.appendChild(el('b', { text: L.alergTitulo }));
      a.appendChild(document.createTextNode(lang() === 'ca' && db.alergenos.texto_web_ca ? db.alergenos.texto_web_ca : db.alergenos.texto_web));
    }
    var f = (db.meta.actualizado || '').split('-');
    if (f.length === 3) campo('pie').textContent = L.pie(L.fecha(+f[2], L.meses[+f[1] - 1], f[0]));

    /* estado abierto/cerrado */
    var dias = db.horario.actual.dias, mapa = {};
    dias.forEach(function (d) { mapa[d.n] = d.tramos; });
    var e = window.i18n.estado(mapa, lang());
    campo('estado').textContent = e.texto;
    document.querySelector('[data-cartel-db]').classList.toggle('encendido', e.abierto);

    /* índice y categorías */
    var indice = vaciar('[data-indice]'), cont = vaciar('[data-categorias]');
    db.categorias.forEach(function (c, i) {
      var nombre = tr(c, 'nombre'), desc = tr(c, 'descripcion');
      indice.appendChild(el('a', { href: '#c-' + c.id, text: nombre }));
      var lista = el('ul', { class: 'platos' }, c.productos.map(producto));
      var cab = el('div', { class: 'cat-cab' }, [el('h2', { class: 'rotulo', text: nombre })]);
      if (desc) cab.appendChild(el('p', { class: 'cat-desc', text: desc }));
      cont.appendChild(el('section', { class: 'categoria' + (i % 2 ? ' par' : ''), id: 'c-' + c.id, 'aria-label': nombre }, [el('div', { class: 'ancho categoria-in' }, [cab, lista])]));
    });

    /* el índice marca la categoría que estás viendo y se desliza para tenerla a la vista */
    if (io) io.disconnect();
    if ('IntersectionObserver' in window) {
      var suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var marca = function (id) {
        indice.querySelectorAll('a').forEach(function (a) {
          if (a.getAttribute('href') === '#' + id) {
            a.setAttribute('aria-current', 'true');
            indice.scrollTo({ left: Math.max(0, a.offsetLeft - indice.clientWidth / 2 + a.offsetWidth / 2), behavior: suave ? 'smooth' : 'auto' });
          } else a.removeAttribute('aria-current');
        });
      };
      io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) marca(en.target.id); });
      }, { rootMargin: '-35% 0px -60% 0px' });
      cont.querySelectorAll('.categoria').forEach(function (s) { io.observe(s); });
    }

    /* frases de las reseñas (citas en su idioma original) */
    var frases = vaciar('[data-frases]');
    (db.valoraciones.frases_destacadas_maps || []).forEach(function (txt) {
      frases.appendChild(el('li', {}, [el('blockquote', { lang: 'es' }, [el('p', { text: '«' + txt + '»' })]), el('p', { class: 'frase-fuente', text: L.resena })]));
    });

    /* horario */
    var tabla = vaciar('[data-horario]'), hoy = new Date().getDay();
    [1, 2, 3, 4, 5, 6, 0].forEach(function (n) {
      var d = dias.filter(function (x) { return x.n === n; })[0]; if (!d) return;
      var txt = d.tramos.length ? d.tramos.map(function (x) { return x[0] + ' – ' + x[1]; }).join(' · ') : L.cerrado;
      tabla.appendChild(el('tr', n === hoy ? { class: 'hoy', 'aria-current': 'date' } : {}, [el('th', { scope: 'row', text: L.dias[n] }), el('td', { text: txt })]));
    });

    /* servicios, pagos, accesibilidad */
    var serv = vaciar('[data-lista="servicios"]');
    Object.keys(db.servicios).forEach(function (k) {
      var v = db.servicios[k], on = typeof v === 'object' && v !== null ? v.valor : v;
      if (on === true && L.servicios[k]) serv.appendChild(el('li', { text: L.servicios[k] }));
    });
    ['pagos', 'accesibilidad'].forEach(function (k) {
      var ul = vaciar('[data-lista="' + k + '"]');
      var lista = lang() === 'ca' && db[k + '_ca'] ? db[k + '_ca'] : db[k];
      (lista || []).forEach(function (x) { ul.appendChild(el('li', { text: x })); });
    });
    var dir = db.local.direccion, pd = vaciar('[data-campo="direccion"]');
    pd.appendChild(document.createTextNode(dir.calle)); pd.appendChild(el('br')); pd.appendChild(document.createTextNode(dir.cp + ' ' + dir.municipio));
  }

  document.addEventListener('idioma', function () { if (DB) pintar(); });
  window.cargarDB().then(function (db) { DB = db; pintar(); }).catch(function () {
    var c = vaciar('[data-categorias]');
    c.appendChild(el('p', { class: 'ancho carta-cargando', text: t().error }));
  });
})();
