/* Conecta el panel del trabajador con la hoja de Google (Apps Script) donde se guardan los pedidos de cada local.
   La dirección está en config.js (window.PEDIDOS_URL). El nombre y los colores del local salen de su datos.json.

   MODO DEMOSTRACIÓN: mientras PEDIDOS_URL esté vacía, el panel funciona con pedidos INVENTADOS (con un letrero que
   lo dice) para enseñarlo a los clientes: PIN 1234, se pueden confirmar/anular y a los 20 s llega uno nuevo. */
(function () {
  'use strict';
  var U = window.PEDIDOS_URL || '';
  var DEMO = !U;

  function resp(o) { return new Response(JSON.stringify(o), { status: (o && o.codigo) || 200, headers: { 'Content-Type': 'application/json' } }); }
  function datosLocal(local) {
    return fetch('../' + local + '/datos.json', { cache: 'no-store' }).then(function (r) {
      if (r.ok) return r.json();
      // web sin datos.json (Porta di Mare): nombre desde webs.json y reservas de mesa
      return fetch('../webs.json', { cache: 'no-store' }).then(function (x) { return x.json(); }).then(function (l) {
        var w = l.filter(function (v) { return v.id === local; })[0] || { nombre: local };
        return { nombre: w.nombre, peticion: { tipo: 'reserva' }, tema: null, paginas: [] };
      });
    });
  }

  /* ───────── pedidos inventados ───────── */
  var NOMBRES = ['Marta Puig', 'Jordi Soler', 'Laura Gómez', 'Pau Vidal', 'Núria Ferrer', 'Carlos Ruiz', 'Anna Roca', 'David Martín', 'Sílvia Pons', 'Iván Torres'];
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dia(n) { var d = new Date(); d.setDate(d.getDate() + n); return iso(d); }
  function hace(min) { return new Date(Date.now() - min * 60000).toISOString(); }
  function tel(i) { return '6' + String(12345678 + i * 1111111).slice(0, 8); }
  function productos(d) {
    var l = [];
    (d.paginas || []).forEach(function (p) { (p.secciones || []).forEach(function (s) { (s.productos || []).forEach(function (x) { if (x.concepto && x.concepto.length < 40) l.push(x.concepto); }); }); });
    return l;
  }
  function inventar(d, n, i) {
    var tipo = (d.peticion && d.peticion.tipo) || 'reserva', prods = productos(d), pr = function (k) { return prods.length ? prods[k % prods.length] : ''; };
    var horas = ['13:30', '14:00', '20:30', '21:00', '13:00', '21:30'];
    var base = { id: n, tipo: tipo, nombre: NOMBRES[i % NOMBRES.length], telefono: tel(i), origen: i % 3 === 1 ? 'formulario' : 'chat', personas: null, notas: '' };
    if (tipo === 'reserva') { base.fecha = dia(i % 4); base.hora = horas[i % horas.length]; base.personas = [2, 4, 6, 3, 8, 5][i % 6]; base.detalle = i % 4 === 2 ? 'Cumpleaños, mesa en la terraza si puede ser' : 'Reserva de mesa'; base.notas = i % 5 === 0 ? 'Una persona celíaca' : ''; }
    else if (tipo === 'encargo') { base.fecha = dia(1 + i % 4); base.hora = ['10:00', '12:30', '18:00', ''][i % 4]; base.personas = i % 2 ? 8 : null; base.detalle = (pr(i) || ['Tarta de cumpleaños', 'Ramo variado', 'Pan de payés grande'][i % 3]) + (i % 2 ? ' para 8 personas' : ''); base.notas = i % 3 === 0 ? 'Con mensaje: «Per molts anys»' : ''; }
    else if (tipo === 'cita') { base.fecha = dia(1 + i % 3); base.hora = ['10:00', '11:30', '17:00', '18:30'][i % 4]; base.detalle = pr(i) || ['Corte y barba', 'Asesoramiento de talla', 'Corte infantil'][i % 3]; }
    else if (tipo === 'plaza') { base.fecha = ''; base.hora = ''; base.detalle = 'Taller de dibujo · peque de ' + (5 + i % 5) + ' años'; }
    else { base.fecha = ''; base.hora = ''; base.detalle = ['Levi\'s 501, talla 32/32, azul oscuro', 'Camisa Antony Morato, talla L, blanca', 'Vaqueros Replay, talla 34'][i % 3]; }
    if (base.origen === 'formulario') { base.telefono = ''; base.notas = (base.notas ? base.notas + ' · ' : '') + 'Formulario de la web'; }
    return base;
  }
  function demoCargar(local, d) {
    var K = 'demo-pedidos-' + local, guardado = null;
    try { guardado = JSON.parse(sessionStorage.getItem(K) || 'null'); } catch (e) {}
    if (guardado) return guardado;
    var lista = [], estados = ['nueva', 'nueva', 'nueva', 'confirmada', 'confirmada', 'hecha'], minutos = [4, 26, 75, 180, 400, 1500];
    for (var i = 0; i < 6; i++) { var p = inventar(d, 6 - i, i); p.estado = estados[i]; p.creado = hace(minutos[i]); p.actualizado = p.creado; p.local = local; lista.push(p); }
    var st = { version: String(Date.now()), lista: lista, siguiente: 7, llegada: Date.now() + 20000 };
    try { sessionStorage.setItem(K, JSON.stringify(st)); } catch (e) {}
    return st;
  }
  function demoGuardar(local, st) { try { sessionStorage.setItem('demo-pedidos-' + local, JSON.stringify(st)); } catch (e) {} }
  var cacheDatos = {};
  function demo(local, ruta, opc) {
    var cuerpo = {}; try { cuerpo = opc.body ? JSON.parse(opc.body) : {}; } catch (e) {}
    if (ruta === '/entrar') return Promise.resolve(String(cuerpo.pin || '').trim() === '1234' ? resp({ token: 'demo' }) : resp({ error: 'PIN incorrecto', codigo: 401 }));
    var pd = cacheDatos[local] ? Promise.resolve(cacheDatos[local]) : datosLocal(local).then(function (d) { cacheDatos[local] = d; return d; });
    return pd.then(function (d) {
      var st = demoCargar(local, d), m = /^\/peticiones\/(\d+)\/estado$/.exec(ruta);
      if (m) {
        st.lista.forEach(function (p) { if (p.id === Number(m[1])) { p.estado = cuerpo.estado; p.actualizado = new Date().toISOString(); } });
        st.version = String(Date.now()); demoGuardar(local, st); return resp({ ok: true });
      }
      if (st.llegada && Date.now() > st.llegada) {           // a los 20 s «llega» un pedido nuevo (sonido y resaltado)
        var nuevo = inventar(d, st.siguiente, st.siguiente + 1); nuevo.estado = 'nueva';   // índice 8: otro nombre y por el chat
        nuevo.creado = new Date().toISOString(); nuevo.actualizado = nuevo.creado; nuevo.local = local;
        st.lista.unshift(nuevo); st.siguiente++; st.llegada = 0; st.version = String(Date.now()); demoGuardar(local, st);
      }
      var q = new URLSearchParams(ruta.split('?')[1] || '');
      if (q.get('desde') && q.get('desde') === st.version) return resp({ version: st.version, sinCambios: true });
      return resp({ version: st.version, peticiones: st.lista });
    });
  }

  /* ───────── demostración: entra sin PIN ───────── */
  if (DEMO) {
    window.PANEL_SIN_PIN = true;
    var localUrl = new URLSearchParams(location.search).get('local') || '';
    try { if (localUrl) localStorage.setItem('panel-token-' + localUrl, 'demo'); } catch (e) {}
  }

  /* ───────── letrero de demostración ───────── */
  if (DEMO) {
    var poner = function () {
      if (document.getElementById('aviso-demo')) return;
      var b = document.createElement('div'); b.id = 'aviso-demo';
      b.textContent = 'Demostración: estos pedidos son inventados para enseñar el panel.';
      var salir = document.getElementById('salir'); if (salir) salir.hidden = true;   // en la demo no hay sesión que cerrar
      b.style.cssText = 'position:sticky;top:0;z-index:20;background:#FFE08A;color:#14171A;border-bottom:2px solid #14171A;padding:9px 16px;text-align:center;font:600 15px system-ui,sans-serif';
      document.body.insertBefore(b, document.body.firstChild);
    };
    if (document.body) poner(); else document.addEventListener('DOMContentLoaded', poner);
  }

  window.PANEL_ADAPTADOR = function (local, ruta, opc, token) {
    opc = opc || {};
    if (ruta === '/ping') {
      return datosLocal(local).then(function (d) { cacheDatos[local] = d; return resp({ ok: true, nombre: d.nombre, tipo: d.peticion && d.peticion.tipo, tema: d.tema }); });
    }
    if (DEMO) return demo(local, ruta, opc);
    function post(o) { return fetch(U, { method: 'POST', body: JSON.stringify(o) }).then(function (r) { return r.json(); }).then(resp); }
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
})();
