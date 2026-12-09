/* Carga la base de datos de La Perle (datos/laperle.json).
   Servida por http lee el JSON; abierta con doble clic (file://) el navegador bloquea fetch
   y se usa la copia datos/laperle.js que genera tools/json_a_js.py. */
window.cargarDB = function () {
  function porScript() {
    return new Promise(function (ok, mal) {
      if (window.LAPERLE_DB) return ok(window.LAPERLE_DB);
      var s = document.createElement('script');
      s.src = 'datos/laperle.js';
      s.onload = function () { window.LAPERLE_DB ? ok(window.LAPERLE_DB) : mal(new Error('copia vacía')); };
      s.onerror = function () { mal(new Error('sin copia js')); };
      document.head.appendChild(s);
    });
  }
  if (location.protocol === 'file:') return porScript();
  return fetch('datos/laperle.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .catch(porScript);
};
