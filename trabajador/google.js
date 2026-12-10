/* Conecta el panel del trabajador con la hoja de Google (Apps Script) donde se guardan los pedidos de cada local.
   La dirección está en config.js (window.PEDIDOS_URL). El nombre y los colores del local salen de su datos.json. */
window.PANEL_ADAPTADOR = function (local, ruta, opc, token) {
  'use strict';
  var U = window.PEDIDOS_URL || '';
  function resp(o) { return new Response(JSON.stringify(o), { status: (o && o.codigo) || 200, headers: { 'Content-Type': 'application/json' } }); }
  function post(o) { return fetch(U, { method: 'POST', body: JSON.stringify(o) }).then(function (r) { return r.json(); }).then(resp); }
  if (ruta === '/ping') {
    return fetch('../' + local + '/datos.json', { cache: 'no-store' }).then(function (r) { return r.json(); })
      .then(function (d) { return resp({ ok: true, nombre: d.nombre, tipo: d.peticion && d.peticion.tipo, tema: d.tema }); });
  }
  if (!U) return Promise.resolve(resp({ error: 'Falta conectar la hoja de Google (config.js)', codigo: 503 }));
  var cuerpo = {}; try { cuerpo = opc.body ? JSON.parse(opc.body) : {}; } catch (e) { cuerpo = {}; }
  var m = /^\/peticiones\/(\d+)\/estado$/.exec(ruta);
  if (ruta === '/entrar') return post({ accion: 'entrar', local: local, pin: cuerpo.pin });
  if (m) return post({ accion: 'estado', local: local, token: token, id: Number(m[1]), estado: cuerpo.estado });
  if (ruta.indexOf('/peticiones') === 0) {
    var q = new URLSearchParams(ruta.split('?')[1] || '');
    var url = U + (U.indexOf('?') < 0 ? '?' : '&') + new URLSearchParams({ accion: 'lista', local: local, token: token || '', desde: q.get('desde') || '', t: String(Date.now()) });
    return fetch(url, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(resp);
  }
  return Promise.resolve(resp({ error: 'no existe', codigo: 404 }));
};
