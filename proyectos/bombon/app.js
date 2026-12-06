/* Bombón — menú, armador de frappés y pedido por WhatsApp, sin librerías */
(function () {
  'use strict';

  var WA_NUMBER = '529985358145';
  var KEY_LANG = 'bombon-lang', KEY_CART = 'bombon-pedido';
  // Horario (24 h, 22.5 = 10:30 pm). 0 = domingo.
  var HOURS = { 0: [13, 21], 1: [12, 21], 2: [12, 21], 3: [12, 21], 4: [12, 21], 5: [12, 22.5], 6: [12, 22.5] };

  /* ---------- Opciones del armador ---------- */
  var BASES = [
    { id: 'fresa', c: '#ff7aa8', es: 'Fresa', en: 'Strawberry' },
    { id: 'vainilla', c: '#fff0cf', es: 'Vainilla', en: 'Vanilla' },
    { id: 'taro', c: '#b89be0', es: 'Taro', en: 'Taro' },
    { id: 'mazapan', c: '#e9c79a', es: 'Mazapán', en: 'Mazapán' },
    { id: 'chocolate', c: '#7b4a32', es: 'Chocolate', en: 'Chocolate' },
    { id: 'cafe', c: '#b07a52', es: 'Café', en: 'Coffee' }
  ];
  var SIZES = [
    { id: 'ch', oz: 12, p: 59, scale: .84, es: 'Chico', en: 'Small' },
    { id: 'md', oz: 16, p: 69, scale: .93, es: 'Mediano', en: 'Medium' },
    { id: 'gd', oz: 20, p: 79, scale: 1, es: 'Grande', en: 'Large' }
  ];
  var MILKS = [
    { id: 'entera', p: 0, es: 'Entera', en: 'Whole' },
    { id: 'deslac', p: 0, es: 'Deslactosada', en: 'Lactose-free' },
    { id: 'almendra', p: 12, es: 'Almendra', en: 'Almond' },
    { id: 'avena', p: 12, es: 'Avena', en: 'Oat' }
  ];
  var TOPS = [
    { id: 'crema', p: 0, es: 'Crema batida', en: 'Whipped cream' },
    { id: 'chispas', p: 10, es: 'Chispas de colores', en: 'Rainbow sprinkles' },
    { id: 'fresas', p: 10, es: 'Fresas', en: 'Strawberries' },
    { id: 'galleta', p: 10, es: 'Galleta de chocolate', en: 'Chocolate cookie' },
    { id: 'mazapan', p: 10, es: 'Mazapán', en: 'Mazapán' },
    { id: 'perlas', p: 10, es: 'Perlas explosivas', en: 'Popping pearls' },
    { id: 'cajeta', p: 10, es: 'Cajeta', en: 'Cajeta drizzle' }
  ];
  var cfg = { base: 'fresa', size: 'md', milk: 'entera', tops: ['crema'] };

  var EN = {
    skip: 'Skip to menu', brandSub: 'Frappés & shakes',
    navMenu: 'Menu', navBuild: 'Build yours', navPromos: 'Deals', navVisit: 'Visit us', openMenu: 'Open menu', cartAria: 'View my order',
    heroT1: 'Frappés so good', heroT2: 'you’ll want two.',
    heroSub: 'Real strawberries, whipped cream made here and endless toppings. Pick one from the menu or build your own and order on WhatsApp.',
    ctaBuild: 'Build my frappé', ctaMenu: 'See the menu', flavorsAria: 'Favorite flavors',
    fl1: 'Strawberry', fl2: 'Taro', fl3: 'Mazapán', fl4: 'Chocolate',
    heroAlt: 'Pink frappé in a tall glass with whipped cream and rainbow sprinkles',
    menuK: 'The favorites', menuT1: 'Our', menuT2: 'pink menu',
    menuSub: 'Small 12 oz or large 16 oz. All come with whipped cream. Prices in Mexican pesos.',
    sizeAria: 'Size', small: 'Small', large: 'Large', new: 'New', top: 'Best seller',
    dFresas: 'Strawberries & cream', dFresasD: 'Real strawberries, sweet cream and a hint of vanilla.',
    dFresasAlt: 'Strawberry shake in a tall glass with fresh strawberries around it',
    dUni: 'Unicorn', dUniD: 'Vanilla with strawberry, whipped cream and rainbow sprinkles.',
    dUniAlt: 'Pink frappé with whipped cream and rainbow sprinkles',
    dCheese: 'Strawberry cheesecake', dCheeseD: 'Cream cheese, strawberry jam and cookie crumbs.',
    dCheeseAlt: 'Pink frappé with cream and strawberry sauce on a dark background',
    dRosa: 'Rosa Bombón', dRosaD: 'Our signature: strawberry, coconut milk and ice. Light and fresh.',
    dRosaAlt: 'Pink drink with ice in a clear plastic cup',
    dCajeta: 'Cajeta', dCajetaD: 'Mild coffee, goat-milk caramel and cream. A sweet tooth’s favorite.',
    dCajetaAlt: 'Frappé with whipped cream and cajeta drizzle in a clear cup',
    dMoka: 'Mocha', dMokaD: 'Coffee, chocolate and milk. For afternoons that need energy.',
    dMokaAlt: 'Coffee frappé with cream in a tall glass',
    addFresas: 'Add Strawberries & cream', addUni: 'Add Unicorn', addCheese: 'Add Strawberry cheesecake',
    addRosa: 'Add Rosa Bombón', addCajeta: 'Add Cajeta', addMoka: 'Add Mocha',
    buildK: 'Your way', buildT1: 'Build', buildT2: 'your frappé', buildSub: 'Choose and watch your cup take shape. The price updates by itself.',
    b1: 'Flavor', b2: 'Size', b3: 'Milk', b4: 'Toppings', b4s: '(+$10 each, cream is free)',
    yourDrink: 'Your frappé', buildAdd: 'Add to my order',
    promosK: 'Deals', promosT1: 'Even sweeter', promosT2: 'when you come often',
    p1t: 'Wednesday', p1: 'On small strawberry frappés all day.',
    p2t: 'Monday to Friday', p2: 'Happy hour: free topping on any large frappé.',
    loyK: 'Bombón card', loyT: 'Collect 8 stamps and the 9th is on us', loyNote: 'We stamp every frappé, in store or delivered.',
    galK: 'At Bombón', galT1: 'Everything looks', galT2: 'rose-colored',
    g1: 'Café with pink chairs and tables decorated with flowers', g2: 'Hand holding a cone of berry soft serve',
    g3: 'Terrace with pink tables and chairs on the sidewalk', g4: 'Pink shake on a blue table next to a camera and fries',
    g5: 'Mug with pink ice cream and a strawberry on top', g6: 'Strawberry shake next to breakfast on the table',
    revK: 'Reviews', revT1: 'Very happy', revT2: 'customers', revNote: 'Sample reviews for this demo page.', stars5: '5 out of 5 stars',
    r1: '“The strawberries & cream tastes like real strawberries, not syrup. I’m on my second stamp card.”',
    r2: '“I built a taro one with popping pearls and it looked exactly like on the website. Loved it.”',
    visitK: 'Visit us', visitT1: 'Come get your', visitT2: 'pink fix',
    hd1: 'Monday to Thursday', hd2: 'Friday & Saturday', hd3: 'Sunday',
    k1: 'Take-out', k2: 'Delivery', k3: 'Cards accepted', k4: 'Wi-Fi',
    addr: 'Av. Tulum, Cancún, Q. Roo', addrNote: 'Sample location for this demo page.', mapOpen: 'Get directions ↗', mapLoad: 'Show map',
    toTop: 'Bombón, back to top', demo: 'Sample website, designed by', demo2: 'Bombón is a fictional business.', photos: 'Photo credits (Unsplash)',
    obLabel: 'View my order', waAria: 'Message us on WhatsApp', orderT: 'Your order', sheetEmpty: 'Your order is empty.', total: 'Total',
    modeL: 'How do you want it?', modePick: 'I’ll pick it up', modeDel: 'Delivery', nameL: 'Your name', notesL: 'Notes (less sugar, address…)',
    send: 'Send order on WhatsApp', sheetNote: 'Sample website: the order goes to Alexis Caamal, the designer, not to a real frappé shop.',
    close: 'Close', lbAria: 'Enlarged photo',
    _title: 'Bombón — Frappés & shakes in Cancún · Build yours and order on WhatsApp',
    _desc: 'Bombón: frappés and shakes in Cancún. Build your frappé with your flavor, size, milk and toppings, see the price instantly and order on WhatsApp. Sample website designed by Alexis Caamal.'
  };
  var TXT = {
    es: {
      badge: '¡FAVORITO! · UNICORNIO · ¡FAVORITO! ·', today: 'HOY',
      openUntil: 'Abierto · hasta las ', opensToday: 'Cerrado · hoy abrimos a las ', opensTomorrow: 'Cerrado · abrimos mañana a las ',
      small: 'Chico', large: 'Grande', custom: 'Frappé armado', milk: 'leche', added: '¡Agregado! ', lang: 'Switch to English',
      cupDesc: 'Vaso de frappé de ', minus: 'Quitar uno', plus: 'Agregar uno', mapTitle: 'Mapa: Av. Tulum, Cancún',
      hello: 'Hola Alexis, vi la página de ejemplo de Bombón y quiero una así para mi negocio.',
      intro: 'Hola Alexis, estoy probando la página de ejemplo de Bombón y quiero una así para mi negocio. Este es el pedido de prueba:',
      tot: 'Total', mode: 'Entrega', pick: 'Paso por él', del: 'A domicilio', name: 'Nombre', notes: 'Notas'
    },
    en: {
      badge: 'FAVORITE! · UNICORN · FAVORITE! ·', today: 'TODAY',
      openUntil: 'Open · until ', opensToday: 'Closed · opens today at ', opensTomorrow: 'Closed · opens tomorrow at ',
      small: 'Small', large: 'Large', custom: 'Custom frappé', milk: 'milk', added: 'Added! ', lang: 'Cambiar a español',
      cupDesc: 'Frappé cup: ', minus: 'Remove one', plus: 'Add one', mapTitle: 'Map: Av. Tulum, Cancún',
      hello: 'Hi Alexis, I saw the Bombón sample website and I would like one like it for my business.',
      intro: 'Hi Alexis, I’m testing the Bombón sample website and I would like one like it for my business. Here is the test order:',
      tot: 'Total', mode: 'Delivery', pick: 'Pick-up', del: 'Delivery', name: 'Name', notes: 'Notes'
    }
  };

  var doc = document.documentElement, lang = 'es', original = {}, cart = [];
  function T(k) { return TXT[lang][k]; }
  function L(o) { return o[lang]; }
  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function wa(t) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t); }

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast'), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
  }

  /* ---------- Menú: tamaños y agregar ---------- */
  var drinks = Array.prototype.slice.call(document.querySelectorAll('.drink'));
  function drinkSize(li) { return li.querySelector('.size [aria-checked="true"]').dataset.size; }
  function drinkPrice(li, size) { return +li.dataset[size === 'l' ? 'priceL' : 'priceS']; }
  function drinkName(li) { return li.querySelector('.drink-name').textContent.trim(); }
  drinks.forEach(function (li) {
    li.querySelectorAll('.size button').forEach(function (b) {
      b.addEventListener('click', function () {
        li.querySelectorAll('.size button').forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); });
        li.querySelector('.drink-price').textContent = money(drinkPrice(li, b.dataset.size));
      });
    });
    li.querySelector('.add').addEventListener('click', function () {
      var size = drinkSize(li);
      addToCart({ key: li.dataset.id + '-' + size, kind: 'menu', id: li.dataset.id, size: size });
      toast(T('added') + drinkName(li) + ' (' + T(size === 'l' ? 'large' : 'small') + ')');
    });
  });

  /* ---------- Armador ---------- */
  function cfgPrice(c) {
    return byId(SIZES, c.size).p + byId(MILKS, c.milk).p + c.tops.reduce(function (s, t) { return s + byId(TOPS, t).p; }, 0);
  }
  function cfgDesc(c) {
    var s = byId(SIZES, c.size);
    var parts = [L(byId(BASES, c.base)), L(s) + ' ' + s.oz + ' oz', (lang === 'en' ? L(byId(MILKS, c.milk)) + ' ' + T('milk') : T('milk') + ' ' + L(byId(MILKS, c.milk)).toLowerCase())];
    if (c.tops.length) parts.push(c.tops.map(function (t) { return L(byId(TOPS, t)).toLowerCase(); }).join(', '));
    return parts.join(' · ');
  }
  function renderBuilderOptions() {
    var boxB = document.getElementById('opt-base'); boxB.innerHTML = '';
    BASES.forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'swatch'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(cfg.base === o.id));
      b.style.setProperty('--c', o.c);
      b.innerHTML = '<i></i><span></span>'; b.lastChild.textContent = L(o);
      b.addEventListener('click', function () { cfg.base = o.id; renderBuilder(); });
      boxB.appendChild(b);
    });
    function chips(boxId, list, isOn, onClick, multi) {
      var box = document.getElementById(boxId); box.innerHTML = '';
      list.forEach(function (o) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'chip';
        if (multi) b.setAttribute('aria-pressed', String(isOn(o))); else { b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(isOn(o))); }
        b.textContent = L(o) + (o.oz ? ' ' + o.oz + ' oz' : '');
        var extra = o.oz ? money(o.p) : (o.p ? '+' + money(o.p) : '');
        if (extra) { var sm = document.createElement('small'); sm.textContent = extra; b.appendChild(sm); }
        b.addEventListener('click', function () { onClick(o); renderBuilder(); });
        box.appendChild(b);
      });
    }
    chips('opt-size', SIZES, function (o) { return cfg.size === o.id; }, function (o) { cfg.size = o.id; });
    chips('opt-milk', MILKS, function (o) { return cfg.milk === o.id; }, function (o) { cfg.milk = o.id; });
    chips('opt-top', TOPS, function (o) { return cfg.tops.indexOf(o.id) > -1; }, function (o) {
      var i = cfg.tops.indexOf(o.id);
      if (i > -1) cfg.tops.splice(i, 1); else cfg.tops.push(o.id);
      cfg.tops.sort(function (a, b) { return TOPS.indexOf(byId(TOPS, a)) - TOPS.indexOf(byId(TOPS, b)); });
    }, true);
  }
  function renderCup() {
    var base = byId(BASES, cfg.base), size = byId(SIZES, cfg.size);
    document.getElementById('cup-fill').setAttribute('fill', base.c);
    document.getElementById('cup-milk').setAttribute('opacity', cfg.milk === 'almendra' || cfg.milk === 'avena' ? '.32' : '.16');
    document.getElementById('cup').style.transform = 'scale(' + size.scale + ')';
    var on = function (id) { return cfg.tops.indexOf(id) > -1; };
    var cream = document.getElementById('cream');
    cream.style.opacity = on('crema') ? 1 : 0;
    cream.style.transform = on('crema') ? 'none' : 'scale(.6) translateY(30px)';
    ['chispas', 'fresas', 'galleta', 'mazapan', 'perlas', 'cajeta'].forEach(function (t) {
      var g = document.getElementById('t-' + t);
      g.style.opacity = on(t) ? 1 : 0;
      if (t !== 'perlas') g.style.transform = on(t) ? 'none' : 'translateY(-14px)';
    });
    document.getElementById('drizzle-in').style.opacity = on('cajeta') ? .9 : 0;
    document.getElementById('cup-size-label').textContent = L(size) + ' · ' + size.oz + ' oz';
    document.getElementById('cup-desc').textContent = T('cupDesc') + cfgDesc(cfg);
  }
  function renderBuilder() {
    renderBuilderOptions(); renderCup();
    document.getElementById('build-price').textContent = money(cfgPrice(cfg));
    document.getElementById('build-desc').textContent = cfgDesc(cfg);
  }
  document.getElementById('build-add').addEventListener('click', function () {
    var c = JSON.parse(JSON.stringify(cfg));
    addToCart({ key: 'custom-' + [c.base, c.size, c.milk].concat(c.tops).join('-'), kind: 'custom', cfg: c });
    var btn = document.getElementById('cart-btn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    toast(T('added') + T('custom') + ' · ' + L(byId(BASES, c.base)));
  });

  /* ---------- Carrito ---------- */
  function itemInfo(it) {
    if (it.kind === 'menu') {
      var li = drinks.filter(function (d) { return d.dataset.id === it.id; })[0];
      return { name: drinkName(li), desc: T(it.size === 'l' ? 'large' : 'small') + (it.size === 'l' ? ' 16 oz' : ' 12 oz'), price: drinkPrice(li, it.size) };
    }
    return { name: T('custom'), desc: cfgDesc(it.cfg), price: cfgPrice(it.cfg) };
  }
  function addToCart(it) {
    var found = cart.filter(function (x) { return x.key === it.key; })[0];
    if (found) found.qty = Math.min(found.qty + 1, 20); else { it.qty = 1; cart.push(it); }
    renderCart();
    var btn = document.getElementById('cart-btn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
  }
  function count() { return cart.reduce(function (s, x) { return s + x.qty; }, 0); }
  function total() { return cart.reduce(function (s, x) { return s + x.qty * itemInfo(x).price; }, 0); }
  function message() {
    var lines = [T('intro'), ''];
    cart.forEach(function (it) { var i = itemInfo(it); lines.push('• ' + it.qty + 'x ' + i.name + ' (' + i.desc + ') — ' + money(it.qty * i.price)); });
    lines.push('', T('tot') + ': ' + money(total()));
    var mode = document.querySelector('input[name=mode]:checked').value;
    lines.push(T('mode') + ': ' + (mode === 'delivery' ? T('del') : T('pick')));
    var n = document.getElementById('cust-name').value.trim(), no = document.getElementById('cust-notes').value.trim();
    if (n) lines.push(T('name') + ': ' + n);
    if (no) lines.push(T('notes') + ': ' + no);
    return lines.join('\n');
  }
  function renderSheet() {
    var ul = document.getElementById('sheet-list'); ul.innerHTML = '';
    cart.forEach(function (it) {
      var i = itemInfo(it), li = document.createElement('li');
      li.innerHTML = '<span class="it-name"></span><b class="it-price"></b><span class="it-desc"></span><span class="qty"><button type="button" class="q-minus">−</button><output></output><button type="button" class="q-plus">+</button></span>';
      li.querySelector('.it-name').textContent = i.name;
      li.querySelector('.it-price').textContent = money(it.qty * i.price);
      li.querySelector('.it-desc').textContent = i.desc;
      li.querySelector('output').textContent = it.qty;
      li.querySelector('.q-minus').setAttribute('aria-label', T('minus') + ': ' + i.name);
      li.querySelector('.q-plus').setAttribute('aria-label', T('plus') + ': ' + i.name);
      li.querySelector('.q-minus').addEventListener('click', function () { it.qty--; if (!it.qty) cart.splice(cart.indexOf(it), 1); renderCart(); renderSheet(); });
      li.querySelector('.q-plus').addEventListener('click', function () { it.qty = Math.min(it.qty + 1, 20); renderCart(); renderSheet(); });
      ul.appendChild(li);
    });
    document.getElementById('sheet-empty').hidden = cart.length > 0;
    document.getElementById('sheet-total').textContent = money(total());
    var send = document.getElementById('send-order');
    send.href = wa(message());
    send.classList.toggle('is-disabled', !cart.length);
    send.setAttribute('aria-disabled', String(!cart.length));
  }
  function renderCart() {
    var c = count();
    document.getElementById('cart-count').textContent = c;
    document.getElementById('orderbar').hidden = c === 0;
    document.getElementById('wa-float').style.display = c ? 'none' : '';
    document.getElementById('ob-count').textContent = c;
    document.getElementById('ob-total').textContent = money(total());
    store(KEY_CART, JSON.stringify(cart));
  }
  var sheet = document.getElementById('order');
  function openSheet() { renderSheet(); if (sheet.showModal) sheet.showModal(); }
  document.getElementById('open-order').addEventListener('click', openSheet);
  document.getElementById('cart-btn').addEventListener('click', openSheet);
  document.getElementById('close-order').addEventListener('click', function () { sheet.close(); });
  sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.close(); });
  ['input', 'change'].forEach(function (ev) { sheet.addEventListener(ev, function () { document.getElementById('send-order').href = wa(message()); }); });

  /* ---------- Horario (hora de Cancún) ---------- */
  function cancunNow() {
    try {
      var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Cancun', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      return { day: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday], h: (+p.hour % 24) + (+p.minute) / 60 };
    } catch (e) { var d = new Date(); return { day: d.getDay(), h: d.getHours() + d.getMinutes() / 60 }; }
  }
  function fmt(h) { var hh = Math.floor(h), m = Math.round((h - hh) * 60); return (hh % 12 || 12) + (m ? ':' + (m < 10 ? '0' : '') + m : '') + (hh < 12 ? ' am' : ' pm'); }
  function updateStatus() {
    var now = cancunNow(), td = HOURS[now.day], msg, open = false;
    if (now.h >= td[0] && now.h < td[1]) { open = true; msg = T('openUntil') + fmt(td[1]); }
    else if (now.h < td[0]) msg = T('opensToday') + fmt(td[0]);
    else msg = T('opensTomorrow') + fmt(HOURS[(now.day + 1) % 7][0]);
    var el = document.getElementById('status');
    document.getElementById('status-text').textContent = msg;
    el.classList.toggle('open', open); el.hidden = false;
    document.querySelectorAll('.hours div').forEach(function (row) {
      row.classList.toggle('today', row.getAttribute('data-days').split(',').indexOf(String(now.day)) > -1);
      row.querySelector('dt').setAttribute('data-label', T('today'));
    });
  }

  /* ---------- Idioma ---------- */
  function swap(attr, get, set) {
    document.querySelectorAll('[' + attr + ']').forEach(function (el, i) {
      var id = attr + i;
      if (!(id in original)) original[id] = get(el);
      var v = lang === 'en' ? EN[el.getAttribute(attr)] : original[id];
      if (v != null) set(el, v);
    });
  }
  function applyLang() {
    swap('data-i18n', function (el) { return el.innerHTML; }, function (el, v) { el.innerHTML = v; });
    swap('data-i18n-alt', function (el) { return el.alt; }, function (el, v) { el.alt = v; });
    swap('data-i18n-aria', function (el) { return el.getAttribute('aria-label'); }, function (el, v) { el.setAttribute('aria-label', v); });
    var meta = document.querySelector('meta[name=description]');
    if (!original._t) { original._t = document.title; original._d = meta.content; }
    document.title = lang === 'en' ? EN._title : original._t;
    meta.content = lang === 'en' ? EN._desc : original._d;
    doc.lang = lang === 'en' ? 'en' : 'es-MX';
    document.getElementById('badge-text').textContent = T('badge');
    var btn = document.getElementById('lang'), s = btn.querySelectorAll('span');
    s[0].textContent = lang === 'en' ? 'EN' : 'ES'; s[1].textContent = lang === 'en' ? 'ES' : 'EN';
    btn.setAttribute('aria-label', T('lang'));
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = wa(T('hello')); });
    updateStatus(); renderBuilder(); renderCart();
    if (sheet.open) renderSheet();
  }
  document.getElementById('lang').addEventListener('click', function () { lang = lang === 'en' ? 'es' : 'en'; store(KEY_LANG, lang); applyLang(); });

  /* ---------- Menú de celular, animaciones, mapa y galería ---------- */
  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () { var o = !nav.classList.contains('open'); nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', String(o)); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
  document.getElementById('map-load').addEventListener('click', function () {
    var box = document.getElementById('map'), f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=Av.+Tulum+Canc%C3%BAn&z=14&output=embed&hl=' + (lang === 'en' ? 'en' : 'es');
    f.title = T('mapTitle'); f.loading = 'lazy';
    box.innerHTML = ''; box.appendChild(f);
  });
  var dlg = document.getElementById('lightbox'), img = document.getElementById('lightbox-img');
  document.querySelectorAll('.shot').forEach(function (b) {
    b.addEventListener('click', function () {
      if (dlg.showModal) { img.src = b.getAttribute('data-full'); img.alt = b.querySelector('img').alt; dlg.showModal(); }
      else window.open(b.getAttribute('data-full'), '_blank', 'noopener');
    });
  });
  document.getElementById('lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- Inicio: recuperar pedido guardado (validado) ---------- */
  try {
    var saved = JSON.parse(store(KEY_CART) || '[]');
    if (Array.isArray(saved)) cart = saved.filter(function (it) {
      if (!it || typeof it.key !== 'string' || !(it.qty > 0 && it.qty <= 20)) return false;
      it.qty = Math.floor(it.qty);
      if (it.kind === 'menu') return drinks.some(function (d) { return d.dataset.id === it.id; }) && (it.size === 's' || it.size === 'l');
      if (it.kind === 'custom' && it.cfg) {
        var c = it.cfg;
        return byId(BASES, c.base) && byId(SIZES, c.size) && byId(MILKS, c.milk) && Array.isArray(c.tops) && c.tops.every(function (t) { return byId(TOPS, t); });
      }
      return false;
    });
  } catch (e) { cart = []; }
  var savedLang = store(KEY_LANG);
  lang = savedLang === 'en' || savedLang === 'es' ? savedLang : ((navigator.language || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'es');
  applyLang();
})();
