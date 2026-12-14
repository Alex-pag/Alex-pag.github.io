/*
  DATOS DEL PORTAFOLIO
  Aquí cambias los precios y los testimonios. No hace falta tocar index.html.
*/
window.DATOS = {

  // PRECIOS DE REFERENCIA ("desde"). Cambia solo el número.
  precios: {
    mapsWhatsapp: { monto: 600,  nota: 'pago único' },
    pagina:       { monto: 1500, nota: 'pago único' },
    videos:       { monto: 1200, nota: 'al mes · 4 videos' }
  },

  // TESTIMONIOS. Para agregar uno, copia un bloque { ... }, pégalo abajo y cambia los textos.
  // foto: ruta de la imagen (por ejemplo 'img/testimonio-la-chila.jpg'). Déjala vacía ('') si aún no hay.
  testimonios: [
    {
      id: 'la-chila',
      texto: '¡Qué buen trabajo! Me dio a elegir entre muchas opciones y no tuve que pagar miles como con otros profesionales. Alexis tiene talento.',
      nombre: '[PENDIENTE: nombre del dueño]',
      negocio: 'La Chila',
      giro: 'tienda de salsas',
      foto: '' // [PENDIENTE: foto]
    }
  ]
};

(function () {
  var D = window.DATOS;
  var dinero = function (n) { return '$' + n.toLocaleString('es-MX'); };
  var limpio = function (t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; };
  var conPendiente = function (t) { return limpio(t).replace(/\[PENDIENTE:[^\]]*\]/g, function (m) { return '<span class="pend">' + m + '</span>'; }); };

  // Precios: <span data-precio="pagina"></span> y <span data-precio-nota="pagina"></span>
  document.querySelectorAll('[data-precio]').forEach(function (el) {
    var p = D.precios[el.getAttribute('data-precio')]; if (p) el.textContent = dinero(p.monto);
  });
  document.querySelectorAll('[data-precio-nota]').forEach(function (el) {
    var p = D.precios[el.getAttribute('data-precio-nota')]; if (p) el.textContent = p.nota;
  });

  // Testimonios
  var foto = function (t) {
    if (t.foto) return '<img class="testi-foto" src="' + limpio(t.foto) + '" alt="' + limpio(t.negocio) + '" width="56" height="56" loading="lazy">';
    return '<span class="testi-foto testi-foto-vacia" aria-hidden="true">' + limpio(t.negocio.charAt(0)) + '</span>';
  };
  var tarjeta = function (t) {
    return '<figure class="testi">' +
      '<span class="testi-comillas" aria-hidden="true">“</span>' +
      '<blockquote><p>' + limpio(t.texto) + '</p></blockquote>' +
      '<figcaption>' + foto(t) +
        '<span><b>' + conPendiente(t.nombre) + '</b><small>' + limpio(t.negocio) + (t.giro ? ' · ' + limpio(t.giro) : '') + '</small>' +
        (t.foto ? '' : '<small class="pend">[PENDIENTE: foto]</small>') + '</span>' +
      '</figcaption></figure>';
  };
  var lista = document.getElementById('lista-testimonios');
  if (lista) lista.innerHTML = D.testimonios.map(tarjeta).join('');

  // Testimonio corto dentro de un caso de éxito: <div data-testimonio="la-chila"></div>
  document.querySelectorAll('[data-testimonio]').forEach(function (el) {
    var t = D.testimonios.filter(function (x) { return x.id === el.getAttribute('data-testimonio'); })[0];
    if (t) el.innerHTML = tarjeta(t);
  });
})();
