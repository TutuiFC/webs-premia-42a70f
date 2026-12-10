/* Guarda en la hoja de Google del local (window.ASISTENTE.pedidos) lo que el cliente envía por los formularios de la web
   (reserva, encargo, cita…). No toca lo que ya hace cada formulario (abrir WhatsApp o enseñar el resumen para llamar):
   escucha el envío antes que ellos y manda una copia con sendBeacon, que llega aunque la página se vaya a WhatsApp. */
(function () {
  'use strict';
  var C = window.ASISTENTE;
  if (!C || !C.pedidos || !navigator.sendBeacon) return;

  function etiqueta(c) {
    if (c.getAttribute('data-etiqueta')) return c.getAttribute('data-etiqueta');
    if (c.labels && c.labels[0]) return limpia(c.labels[0].textContent.replace(c.value || '', ''));
    var fs = c.closest('fieldset'), lg = fs && fs.querySelector('legend');
    if (lg) return limpia(lg.textContent);
    return c.name || c.id || '';
  }
  function limpia(t) { return String(t || '').replace(/\s+/g, ' ').replace(/[*:]\s*$/, '').trim(); }

  function datosDe(form) {
    var campos = [], grupos = {};
    Array.prototype.forEach.call(form.elements, function (c) {
      if (!c.name && !c.id) return;
      if (/^(submit|button|reset|hidden|file|password)$/i.test(c.type) || c.disabled) return;
      if ((c.type === 'checkbox' || c.type === 'radio') && !c.checked) return;
      var v = c.tagName === 'SELECT' ? (c.options[c.selectedIndex] || {}).text || c.value : c.value;
      v = limpia(v); if (!v) return;
      var e = etiqueta(c);
      if (c.type === 'checkbox' || c.type === 'radio') {               // varias casillas del mismo grupo en un solo campo
        var g = c.name || e;
        if (!grupos[g]) { grupos[g] = { e: limpia((c.closest('fieldset') && c.closest('fieldset').querySelector('legend') || {}).textContent) || g, v: [], tipo: c.type }; campos.push(grupos[g]); }
        grupos[g].v.push(c.type === 'checkbox' && c.labels && c.labels[0] ? limpia(c.labels[0].textContent) : v);
        return;
      }
      campos.push({ e: e, v: [v], tipo: c.type, nombre: c.name || '' });
    });
    var d = { nombre: '', telefono: '', fecha: '', hora: '', personas: '', detalle: '', notas: '' }, resto = [];
    var hayHora = campos.some(function (c) { return c.tipo === 'time' || /\bhora\b/.test((c.e + ' ' + (c.nombre || '')).toLowerCase()); });
    campos.forEach(function (c) {
      var v = c.v.join(', '), e = c.e, k = (e + ' ' + (c.nombre || '')).toLowerCase();
      if (hayHora && /servicio|servei|franja/.test(k) && !/\bhora\b/.test(k)) { resto.push((e ? e + ': ' : '') + v); return; }
      if (!d.telefono && (c.tipo === 'tel' || /tel[eè]fon|m[oó]vil|phone/.test(k))) d.telefono = v;
      else if (!d.nombre && /(^|\s)(tu |el teu )?(nombre|nom|name)\b/.test(k) && !/peque|niñ|nen|fill|hij/.test(k)) d.nombre = v;
      else if (!d.fecha && (c.tipo === 'date' || /fecha|^d[ií]a\b|\bd[ií]a\b|data\b|para el d[ií]a/.test(k))) d.fecha = v;
      else if (!d.hora && (c.tipo === 'time' || /\bhora\b|franja|servicio|servei/.test(k))) d.hora = v;
      else if (!d.personas && /personas|persones|invitad|cu[aá]nt|comensal/.test(k)) d.personas = v;
      else resto.push((e ? e + ': ' : '') + v);
    });
    d.detalle = resto.join(' · ');
    var intro = form.getAttribute('data-intro') || (form.querySelector('h2,h3,legend') || {}).textContent || '';
    d.notas = limpia(intro ? 'Formulario: ' + intro : 'Formulario de la web');
    return d;
  }

  document.addEventListener('submit', function (ev) {
    var form = ev.target;
    if (!form || !form.matches || form.matches('.asist-form') || !(form.hasAttribute('data-wa') || form.hasAttribute('data-tel'))) return;
    try {
      var d = datosDe(form);
      if (!d.nombre && !d.telefono && !d.detalle) return;
      var cuerpo = JSON.stringify({ accion: 'nuevo', local: C.local, origen: 'formulario', tipo: C.tipo, idioma: (document.documentElement.lang || 'es').slice(0, 2), datos: d });
      navigator.sendBeacon(C.pedidos, new Blob([cuerpo], { type: 'text/plain;charset=UTF-8' }));
    } catch (e) { /* si algo falla, el formulario sigue funcionando como siempre */ }
  }, true);
})();
