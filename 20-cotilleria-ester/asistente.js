/* Botón de chat con IA (reservas, encargos, citas) para las webs de Premià.
   Configuración en window.ASISTENTE (archivo asistente-config.js de cada web):
     { api, local, nombre, tipo, telefono, acento, sobre, fondo, texto }
   Habla con servidor.py. Si el servidor no responde al cargar, no enseña el botón. */
(function () {
  'use strict';
  var C = window.ASISTENTE;
  if (!C || !window.fetch || !document.body) return;

  function idiomaWeb() { return (document.documentElement.lang || 'es').slice(0, 2) === 'ca' ? 'ca' : 'es'; }
  var lang = idiomaWeb();
  var N = C.nombre, TEL = C.telefono;
  var API = String(C.api || '').replace(/\/$/, '') + '/api/' + encodeURIComponent(C.local);

  var TX = {
    es: {
      reserva:  { lanza: 'Reservar mesa', sub: 'Reservas', hola: '¡Hola! Soy el asistente de ' + N + '. Te ayudo a reservar mesa o a resolver dudas. ¿Para qué día y cuántas personas?',
                  sug: ['Quiero reservar mesa', '¿Qué horario tenéis?', '¿Dónde estáis?'], ticket: 'Reserva solicitada' },
      encargo:  { lanza: 'Hacer un encargo', sub: 'Encargos', hola: '¡Hola! Soy el asistente de ' + N + '. Te ayudo a hacer un encargo o a resolver dudas. ¿Qué te gustaría encargar?',
                  sug: ['Quiero hacer un encargo', '¿Qué horario tenéis?', '¿Qué puedo encargar?'], ticket: 'Encargo enviado' },
      cita:     { lanza: 'Pedir cita', sub: 'Citas', hola: '¡Hola! Soy el asistente de ' + N + '. Te ayudo a pedir cita o a resolver dudas. ¿Qué necesitas y para qué día?',
                  sug: ['Quiero pedir cita', '¿Qué servicios tenéis?', '¿Qué horario tenéis?'], ticket: 'Cita solicitada' },
      plaza:    { lanza: 'Pedir plaza', sub: 'Talleres', hola: '¡Hola! Soy el asistente de ' + N + '. Te ayudo a pedir plaza en un taller o a resolver dudas. ¿Qué taller te interesa?',
                  sug: ['Quiero pedir plaza en un taller', '¿Qué talleres hay?', '¿Qué horario tenéis?'], ticket: 'Petición de plaza enviada' },
      consulta: { lanza: 'Consultar una prenda', sub: 'Consultas', hola: '¡Hola! Soy el asistente de ' + N + '. Dime qué prenda buscas y miramos si la tenemos. ¿Qué marca y qué talla?',
                  sug: ['¿Tenéis mi talla?', '¿Qué marcas tenéis?', '¿Qué horario tenéis?'], ticket: 'Consulta enviada' },
      titulo: 'Asistente', cerrar: 'Cerrar el asistente', abrir: 'Abrir el asistente de chat', ph: 'Escribe tu mensaje…', enviar: 'Enviar', espera: 'Escribiendo…',
      nota: 'Asistente con IA: puede equivocarse. Nada queda confirmado hasta que el local te escribe o te llama. Urgencias:',
      error: 'Ahora mismo no puedo responder. Llámanos al ' + TEL + '.', muchos: 'Has escrito muchas veces seguidas. Espera un poco o llámanos al ' + TEL + '.',
      conf: 'El local te lo confirmará por teléfono o WhatsApp.',
      k: { fecha: 'Día', hora: 'Hora', personas: 'Personas', detalle: 'Detalle', nombre: 'Nombre', telefono: 'Teléfono' }
    },
    ca: {
      reserva:  { lanza: 'Reservar taula', sub: 'Reserves', hola: 'Hola! Sóc l’assistent de ' + N + '. T’ajudo a reservar taula o a resoldre dubtes. Per a quin dia i quantes persones?',
                  sug: ['Vull reservar taula', 'Quin horari teniu?', 'On sou?'], ticket: 'Reserva sol·licitada' },
      encargo:  { lanza: 'Fer un encàrrec', sub: 'Encàrrecs', hola: 'Hola! Sóc l’assistent de ' + N + '. T’ajudo a fer un encàrrec o a resoldre dubtes. Què t’agradaria encarregar?',
                  sug: ['Vull fer un encàrrec', 'Quin horari teniu?', 'Què puc encarregar?'], ticket: 'Encàrrec enviat' },
      cita:     { lanza: 'Demanar cita', sub: 'Cites', hola: 'Hola! Sóc l’assistent de ' + N + '. T’ajudo a demanar cita o a resoldre dubtes. Què necessites i per a quin dia?',
                  sug: ['Vull demanar cita', 'Quins serveis teniu?', 'Quin horari teniu?'], ticket: 'Cita sol·licitada' },
      plaza:    { lanza: 'Demanar plaça', sub: 'Tallers', hola: 'Hola! Sóc l’assistent de ' + N + '. T’ajudo a demanar plaça en un taller o a resoldre dubtes. Quin taller t’interessa?',
                  sug: ['Vull demanar plaça en un taller', 'Quins tallers hi ha?', 'Quin horari teniu?'], ticket: 'Petició de plaça enviada' },
      consulta: { lanza: 'Consultar una peça', sub: 'Consultes', hola: 'Hola! Sóc l’assistent de ' + N + '. Digue’m quina peça busques i mirem si la tenim. Quina marca i quina talla?',
                  sug: ['Teniu la meva talla?', 'Quines marques teniu?', 'Quin horari teniu?'], ticket: 'Consulta enviada' },
      titulo: 'Assistent', cerrar: 'Tancar l’assistent', abrir: 'Obrir l’assistent de xat', ph: 'Escriu el teu missatge…', enviar: 'Envia', espera: 'Escrivint…',
      nota: 'Assistent amb IA: es pot equivocar. Res no queda confirmat fins que el local t’escriu o et truca. Urgències:',
      error: 'Ara mateix no puc respondre. Truca’ns al ' + TEL + '.', muchos: 'Has escrit moltes vegades seguides. Espera una mica o truca’ns al ' + TEL + '.',
      conf: 'El local te’l confirmarà per telèfon o WhatsApp.',
      k: { fecha: 'Dia', hora: 'Hora', personas: 'Persones', detalle: 'Detall', nombre: 'Nom', telefono: 'Telèfon' }
    }
  };
  var T, TT;
  function fijarIdioma() { lang = idiomaWeb(); T = TX[lang]; TT = T[C.tipo] || T.reserva; }
  fijarIdioma();

  var historial = [];      // [{role, content, ticket?}]
  var ocupado = false;
  var KEY = 'asistente-' + C.local;
  try { historial = JSON.parse(sessionStorage.getItem(KEY) || '[]').slice(-24); } catch (e) { historial = []; }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function guardar() { try { sessionStorage.setItem(KEY, JSON.stringify(historial.slice(-24))); } catch (e) { /* sin almacenamiento */ } }

  // Texto con enlaces y teléfonos, sin innerHTML (lo que escribe el cliente o la IA nunca se interpreta como HTML)
  var RE_ENL = /(https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)]|\+?\d[\d ]{7,}\d)/g;
  function conEnlaces(nodo, txt) {
    var ult = 0, m;
    RE_ENL.lastIndex = 0;
    while ((m = RE_ENL.exec(txt))) {
      if (m.index > ult) nodo.appendChild(document.createTextNode(txt.slice(ult, m.index)));
      var a = el('a', null, m[0]);
      if (/^https?:/.test(m[0])) { a.href = m[0]; a.target = '_blank'; a.rel = 'noopener'; }
      else a.href = 'tel:' + m[0].replace(/\s/g, '');
      nodo.appendChild(a);
      ult = m.index + m[0].length;
    }
    if (ult < txt.length) nodo.appendChild(document.createTextNode(txt.slice(ult)));
  }

  var raiz, boton, panel, conv, form, campo, enviar, sugerencias, vigilando = false;

  function bajar(aInicio) { conv.scrollTop = aInicio ? aInicio.offsetTop - 8 : conv.scrollHeight; }

  function pintar(rol, txt, clase) {
    var m = el('p', 'asist-m ' + (clase || (rol === 'user' ? 'yo' : 'ia')));
    if (rol === 'user') m.textContent = txt; else conEnlaces(m, txt);
    conv.appendChild(m);
    return m;
  }

  function fechaBonita(iso) {
    try {
      var p = iso.split('-');
      return new Intl.DateTimeFormat(lang === 'ca' ? 'ca' : 'es', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(+p[0], +p[1] - 1, +p[2]));
    } catch (e) { return iso; }
  }

  function pintarTicket(p) {
    var t = el('div', 'asist-ticket');
    t.appendChild(el('h4', null, TT.ticket + ' · #' + p.id));
    var dl = el('dl');
    function fila(k, v) { if (v) { dl.appendChild(el('dt', null, k)); dl.appendChild(el('dd', null, v)); } }
    fila(T.k.nombre, p.nombre);
    fila(T.k.fecha, p.fecha && fechaBonita(p.fecha));
    fila(T.k.hora, p.hora);
    fila(T.k.personas, p.personas ? String(p.personas) : '');
    fila(T.k.detalle, p.detalle);
    fila(T.k.telefono, p.telefono);
    t.appendChild(dl);
    t.appendChild(el('p', null, T.conf));
    conv.appendChild(t);
  }

  function pintarSugerencias() {
    sugerencias = el('div', 'asist-sug');
    TT.sug.forEach(function (s) {
      var b = el('button', null, s); b.type = 'button';
      b.addEventListener('click', function () { if (!ocupado) mandar(s); });
      sugerencias.appendChild(b);
    });
    conv.appendChild(sugerencias);
  }

  function quitarSugerencias() { if (sugerencias) { sugerencias.remove(); sugerencias = null; } }

  function ocupar(v) { ocupado = v; enviar.disabled = v; conv.setAttribute('aria-busy', v ? 'true' : 'false'); }

  function mandar(txt) {
    txt = String(txt || '').trim().slice(0, 600);
    if (!txt || ocupado) return;
    quitarSugerencias();
    pintar('user', txt);
    historial.push({ role: 'user', content: txt });
    campo.value = '';
    var espera = pintar('ia', T.espera, 'ia espera');
    bajar();
    ocupar(true);
    var cuerpo = historial.filter(function (m) { return !m.ticket; }).slice(-12).map(function (m) { return { role: m.role, content: m.content }; });
    var ctl = new AbortController(), plazo = setTimeout(function () { ctl.abort(); }, 50000);
    fetch(API + '/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mensajes: cuerpo, idioma: lang }), signal: ctl.signal })
      .then(function (r) { if (r.status === 429) throw new Error('muchos'); if (!r.ok) throw new Error('http'); return r.json(); })
      .then(function (d) {
        espera.remove();
        var m = pintar('assistant', d.respuesta || T.error);
        historial.push({ role: 'assistant', content: d.respuesta || '' });
        bajar(m);
        if (d.peticion) { pintarTicket(d.peticion); historial.push({ role: 'assistant', content: '', ticket: d.peticion }); }
        guardar();
      })
      .catch(function (e) {
        espera.remove(); historial.pop();
        pintar('assistant', e.message === 'muchos' ? T.muchos : T.error, 'error');
        bajar();
        guardar();
      })
      .then(function () { clearTimeout(plazo); ocupar(false); campo.focus(); });
  }

  function abrir(v) {
    var abierto = v == null ? raiz.dataset.abierto !== 'true' : v;
    raiz.dataset.abierto = abierto ? 'true' : 'false';
    raiz.dataset.visto = 'true';
    boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    boton.setAttribute('aria-label', abierto ? T.cerrar : T.abrir);
    panel.hidden = !abierto;
    if (abierto) { bajar(); setTimeout(function () { campo.focus(); }, 30); } else boton.focus();
  }

  function colocar() {      // sube el botón por encima de las barras fijas del móvil (Llamar / Reservar)
    var b = 20;
    var barras = document.querySelectorAll('.barra-movil, .barra-mobil');
    for (var i = 0; i < barras.length; i++) {
      var cs = getComputedStyle(barras[i]);
      if (cs.position === 'fixed' && cs.display !== 'none' && cs.visibility !== 'hidden') b = Math.max(b, barras[i].offsetHeight + 14);
    }
    raiz.style.setProperty('--a-b', b + 'px');
  }

  function montar() {
    raiz = el('div', 'asist');
    raiz.dataset.abierto = 'false';
    var cs = getComputedStyle(document.body);
    raiz.style.setProperty('--a-ac', C.acento);
    raiz.style.setProperty('--a-so', C.sobre);
    raiz.style.setProperty('--a-fo', C.fondo);
    raiz.style.setProperty('--a-tx', C.texto);
    raiz.style.setProperty('--a-fuente', cs.fontFamily);

    panel = el('div', 'asist-panel'); panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', T.titulo + ' · ' + N);
    var cab = el('div', 'asist-cab'), tit = el('div');
    tit.appendChild(el('strong', null, N)); tit.appendChild(el('span', null, T.titulo + ' · ' + TT.sub));
    var cerrar = el('button', 'asist-cerrar'); cerrar.type = 'button'; cerrar.setAttribute('aria-label', T.cerrar);
    cerrar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    cerrar.addEventListener('click', function () { abrir(false); });
    cab.appendChild(tit); cab.appendChild(cerrar);

    conv = el('div', 'asist-conv'); conv.setAttribute('role', 'log'); conv.setAttribute('aria-live', 'polite');
    form = el('form', 'asist-form');
    var lab = el('label', 'asist-vh', T.ph); lab.setAttribute('for', 'asist-campo-' + C.local);
    campo = el('input'); campo.id = 'asist-campo-' + C.local; campo.type = 'text'; campo.maxLength = 600; campo.autocomplete = 'off'; campo.placeholder = T.ph;
    enviar = el('button', null, T.enviar); enviar.type = 'submit';
    form.appendChild(lab); form.appendChild(campo); form.appendChild(enviar);
    form.addEventListener('submit', function (e) { e.preventDefault(); mandar(campo.value); });

    var nota = el('p', 'asist-nota', T.nota + ' ');
    var tel = el('a', null, TEL); tel.href = 'tel:' + TEL.replace(/\s/g, ''); nota.appendChild(tel);
    panel.appendChild(cab); panel.appendChild(conv); panel.appendChild(form); panel.appendChild(nota);

    boton = el('button', 'asist-lanza'); boton.type = 'button';
    boton.setAttribute('aria-expanded', 'false'); boton.setAttribute('aria-label', T.abrir);
    boton.innerHTML = '<svg class="asist-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>' +
      '<svg class="asist-x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    boton.addEventListener('click', function () { abrir(); });
    boton.appendChild(el('span', 'asist-globo', TT.lanza));

    raiz.appendChild(panel); raiz.appendChild(boton);
    window.addEventListener('resize', colocar);
    if (!vigilando) {
      vigilando = true;
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && raiz.dataset.abierto === 'true') abrir(false); });
      document.addEventListener('click', function (e) {                       // enlaces de la web que abren el chat
        var t = e.target.closest && e.target.closest('[data-abrir-asistente],[data-abrir-ia]');
        if (t) { e.preventDefault(); abrir(true); }
      });
      new MutationObserver(function () {
        if (idiomaWeb() === lang || !raiz) return;
        var estabaAbierto = raiz.dataset.abierto === 'true';
        raiz.remove(); fijarIdioma(); montar(); if (estabaAbierto) abrir(true);
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
    document.body.appendChild(raiz);
    colocar();
    setTimeout(colocar, 800);

    // conversación anterior o saludo
    if (historial.length) {
      historial.forEach(function (m) { if (m.ticket) pintarTicket(m.ticket); else if (m.content) pintar(m.role, m.content); });
      raiz.dataset.visto = 'true';
    } else {
      pintar('assistant', TT.hola);
      pintarSugerencias();
    }
  }

  var ctl = new AbortController(), plazo = setTimeout(function () { ctl.abort(); }, 3500);
  fetch(API + '/ping', { signal: ctl.signal })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) { clearTimeout(plazo); if (d && d.ok && d.ia) montar(); })
    .catch(function () { /* servidor apagado: la web queda sin botón */ });
})();
