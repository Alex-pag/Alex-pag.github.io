document.documentElement.classList.add('js');

const poster = document.querySelector('#poster');
const feelButton = document.querySelector('#feel-button');
const pepperScene = document.querySelector('#pepper-scene');
const buttonCopy = feelButton.querySelector('.button-copy');
const reaction = document.querySelector('#reaction');

const reactions = [
  'Ay, ay, ay... ¡qué rico!',
  '¡Eso sí pica rico!',
  'Una picadita y sonrisa.'
];

let reactionIndex = 0;
let resetTimer;

function sentirElPique() {
  poster.classList.remove('is-hot');
  // Reinicia la animación en cada toque, incluso si son seguidos.
  void poster.offsetWidth;
  poster.classList.add('is-hot');

  reactionIndex = (reactionIndex + 1) % reactions.length;
  reaction.textContent = reactions[reactionIndex];
  buttonCopy.textContent = '¡OTRA VEZ!';

  // Pequeña vibración en celulares que lo permiten (Android).
  if (navigator.vibrate) navigator.vibrate([30, 40, 30]);

  window.clearTimeout(resetTimer);
  resetTimer = window.setTimeout(() => {
    poster.classList.remove('is-hot');
    buttonCopy.textContent = 'TOCA EL CHILE';
  }, 1100);
}

feelButton.addEventListener('click', sentirElPique);
pepperScene.addEventListener('click', sentirElPique);

// Selección accesible de salsas y enlace de pedido personalizado.
const salsaCards = document.querySelectorAll('.salsa-card');
const salsaOrderPanel = document.querySelector('#salsa-order-panel');
const salsaOrderSummary = document.querySelector('#salsa-order-summary');
const salsaOrderLink = document.querySelector('#salsa-order-link');

salsaCards.forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('is-selected');

    salsaCards.forEach((option) => {
      const selected = option.classList.contains('is-selected');
      option.setAttribute('aria-pressed', String(selected));
      option.querySelector('.salsa-card-hint').textContent = selected
        ? 'Elegida ✓'
        : 'Toca para elegir';
    });

    const selectedCards = Array.from(salsaCards).filter((option) =>
      option.classList.contains('is-selected')
    );

    if (selectedCards.length === 0) {
      salsaOrderPanel.classList.remove('is-visible');
      salsaOrderPanel.hidden = true;
      document.body.classList.remove('has-order');
      return;
    }

    const names = selectedCards.map((option) => option.dataset.name);
    const formatPrice = (n) =>
      Number.isInteger(n) ? String(n) : n.toFixed(2);
    const products = selectedCards.map((option) =>
      option.dataset.name + ' ($' + formatPrice(Number(option.dataset.price)) + ' MXN)'
    );
    const subtotal = selectedCards.reduce(
      (sum, option) => sum + Number(option.dataset.price),
      0
    );
    const total = formatPrice(Math.round(subtotal * 100) / 100);

    salsaOrderSummary.textContent = names.join(' + ') + ' · ';
    const totalEl = document.createElement('strong');
    totalEl.textContent = '$' + total + ' MXN';
    salsaOrderSummary.appendChild(totalEl);

    const message =
      'Hola, quiero pedir una de cada uno de estos sabores: ' +
      products.join(', ') +
      '. Subtotal: $' + total +
      ' MXN. ¿Podemos acordar la compra?';

    salsaOrderLink.href =
      'https://wa.me/529982188205?text=' + encodeURIComponent(message);
    salsaOrderLink.setAttribute(
      'aria-label',
      'Hacer pedido por WhatsApp de ' + names.join(', ')
    );

    document.body.classList.add('has-order');
    const wasHidden = salsaOrderPanel.hidden;
    salsaOrderPanel.hidden = false;
    if (wasHidden) {
      window.requestAnimationFrame(() =>
        salsaOrderPanel.classList.add('is-visible')
      );
    }
  });
});

// Aparición suave de las tarjetas al hacer scroll.
const revealItems = document.querySelectorAll('.salsa-heading-row, .salsa-card');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item, i) => {
    item.classList.add('reveal');
    if (item.classList.contains('salsa-card')) {
      item.style.setProperty('--d', (i - 1) * 0.08 + 's');
    }
    observer.observe(item);
  });
}
