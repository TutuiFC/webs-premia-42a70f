/* La Perle: el cartel de «Abierto» se enciende o se apaga con el horario (lo calcula app.js),
   y los cristales de la vidriera se encienden uno a uno al cargar. */
(function () {
  document.querySelectorAll('[data-cartel]').forEach(function (c) {
    var estado = c.querySelector('[data-abierto]');
    c.classList.toggle('encendido', !!(estado && estado.classList.contains('esta-abierto')));
  });
  /* Como en la puerta (foto 003): rosa, miel y verde en diagonal, fila a fila desplazada;
     la miel alterna con ámbar y el rosa con granate. */
  document.querySelectorAll('.vidriera i').forEach(function (p, i) {
    var col = i % 12, fila = Math.floor(i / 12);
    var base = ['rosa', 'mel', 'verde'][(col + fila * 2) % 3];
    if (base === 'mel' && col % 2) base = 'ambar';
    if (base === 'rosa' && (col + fila) % 2) base = 'granate';
    p.dataset.c = base;
    p.style.setProperty('--n', col + fila * 3);
  });
})();
