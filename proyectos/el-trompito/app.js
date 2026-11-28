/* El Trompito — interacciones ligeras, sin librerías */
(function () {
  'use strict';

  var WA_NUMBER = '529985358145';
  var STORAGE_LANG = 'trompito-lang';
  var STORAGE_CART = 'trompito-cart';
  // Horario en horas de 24 h; un cierre mayor a 24 significa "después de medianoche". 0 = domingo.
  var HOURS = { 0: [14, 24], 1: [18, 25], 2: [18, 25], 3: [18, 25], 4: [18, 25], 5: [18, 27], 6: [18, 27] };

  var EN = {
    skip: 'Skip to menu', brandSub: 'Taquería · Cancún',
    navMenu: 'Menu', navSalsas: 'Salsas', navPromos: 'Deals', navVisit: 'Visit us', openMenu: 'Open menu',
    heroT1: 'Tacos al pastor', heroT2: 'from the spit to your table.',
    heroSub: 'Handmade tortillas, grilled pineapple and house salsas. Build your order here, send it on WhatsApp and pick it up or get it delivered.',
    ctaOrder: 'Build my order', ctaVisit: 'Get directions',
    hf1: 'From $22', hf1b: 'per taco', hf2: 'Until 3 am', hf2b: 'Friday & Saturday', hf3: 'Delivery', hf3b: 'around downtown',
    heroAlt: 'Taquero slicing al pastor pork from the vertical spit next to the flame', sticker1: 'Pastor',
    menuK: 'The menu', menuT: 'Build your order',
    menuSub: 'Tap + to add. We’ll show you the total and you send it on WhatsApp. Prices in Mexican pesos.',
    gTacos: 'Tacos', gEsp: 'Specials', gDrinks: 'Drinks', fav: 'Favorite', minus: 'Remove one', plus: 'Add one',
    iPastor: 'Al pastor', iPastorD: 'From the spit, with grilled pineapple, onion and cilantro.',
    iPastorAlt: 'Al pastor tacos with pineapple, cilantro and onion',
    iSuadero: 'Suadero', iSuaderoD: 'Tender beef, crispy at the edges, Mexico City style.',
    iSuaderoAlt: 'Suadero tacos on a wooden board with limes',
    iBistec: 'Steak', iBistecD: 'Grilled beef, chopped to order.',
    iBistecAlt: 'Steak tacos with onion and cilantro in a to-go box',
    iCampechano: 'Campechano', iCampechanoD: 'Steak with chorizo. For the undecided.',
    iCampechanoAlt: 'Plate of campechano tacos with salsa',
    iGringa: 'Al pastor gringa', iGringaD: 'Flour tortilla, melted cheese and al pastor.',
    iGringaAlt: 'Al pastor gringa cut into triangles on checkered paper',
    iDorados: 'Cheese-crust tacos (3)', iDoradosD: 'Cheese crisped on the griddle as the tortilla. Crunchy.',
    iDoradosAlt: 'Four crispy tacos with salsa on a dark table',
    iVolcan: 'Volcán', iVolcanD: 'Tostada with melted cheese and your favorite meat.',
    iAgua: 'Agua fresca (glass)', iAguaD: 'Horchata, hibiscus or tamarind. Liter: $45.',
    iRefresco: 'Glass-bottle soda', iRefrescoD: 'Ice cold.',
    salsasK: 'Salsa bar', salsasT1: 'A little heat', salsasT2: 'or a lot.',
    salsasSub: 'All made here every afternoon. Help yourself.',
    salsasAlt: 'Plate of tortilla chips with green salsa, red salsa, guacamole and cream',
    s1: 'Raw green salsa', s2: 'Taquería guacamole', s3: 'Árbol chile red salsa', s4: 'Habanero with red onion',
    h1: 'Heat 1 of 4', h3: 'Heat 3 of 4', h4: 'Heat 4 of 4',
    promosK: 'This week’s deals', promosT: 'More tacos, less pesos',
    p1d: 'Tuesday', p1: 'On al pastor tacos from 7 to 10 pm.',
    p2d: 'Every day', p2: 'Trompito combo: 5 al pastor + agua fresca.',
    p3d: 'Sunday', p3: 'A kilo of al pastor with tortillas, salsas and pineapple for the family.',
    galK: 'Better at night', galT: 'The taquería',
    g1: 'Hand holding a taco with onion and cilantro', g2: 'Red neon sign on a dark taquería wall',
    g3: 'Crispy tacos served with salsa on a lit table', g4: 'Red salsa, tortilla chips and peppers on a dark table',
    g5: 'Tacos to go with a cup of consommé', g6: 'Pitchers and glasses of colorful aguas frescas',
    revK: 'Reviews', revT: 'What people say', revNote: 'Sample reviews for this demo page.', stars5: '5 out of 5 stars',
    r1: '“The al pastor comes straight off the spit and the habanero salsa is fierce. I ordered on WhatsApp and had it in 20 minutes.”',
    r3: '“The Sunday kilo feeds the whole family. It’s a tradition now.”',
    visitK: 'Visit us', visitT: 'Here’s the spit',
    hd1: 'Monday to Thursday', hd2: 'Friday & Saturday', hd3: 'Sunday',
    addr: 'Av. Kabah, Cancún, Q. Roo', addrNote: 'Sample location for this demo page.',
    k1: 'Take-out', k2: 'Delivery', k3: 'Cash & card', k4: 'Parking',
    mapOpen: 'Open in Google Maps ↗', mapLoad: 'Show map',
    ctaT1: 'Craving tacos?', ctaT2: 'Order now.', ctaBtn: 'Build my order',
    toTop: 'El Trompito, back to top',
    demo: 'Sample website, designed by', demo2: 'El Trompito is a fictional business.', photos: 'Photo credits (Unsplash)',
    obLabel: 'View my order', waAria: 'Message us on WhatsApp',
    orderT: 'Your order', total: 'Total', modeL: 'How do you want it?', modePick: 'I’ll pick it up', modeDel: 'Delivery',
    nameL: 'Your name', notesL: 'Notes (no onion, address…)', send: 'Send order on WhatsApp',
    sheetNote: 'Sample website: the order goes to Alexis Caamal, the designer, not to a real taquería.',
    lbAria: 'Enlarged photo', close: 'Close',
    _title: 'El Trompito — Tacos al pastor in Cancún · Order on WhatsApp',
    _desc: 'El Trompito: al pastor tacos from the spit, suadero, gringas and house salsas in Cancún. Build your order with prices and send it on WhatsApp. Sample website designed by Alexis Caamal.'
  };
  var JS_TXT = {
    es: {
      today: 'Hoy', openUntil: 'Abierto ahora · hasta las ', opensToday: 'Cerrado · hoy abrimos a las ', opensTomorrow: 'Cerrado · abrimos mañana a las ',
      lang: 'Switch to English', mapTitle: 'Mapa: Av. Kabah, Cancún',
      waHello: 'Hola Alexis, vi la página de ejemplo de El Trompito y quiero una así para mi negocio.',
      waOrder: 'Hola Alexis, estoy probando la página de ejemplo de El Trompito y quiero una así para mi negocio. Este es el pedido de prueba:',
      total: 'Total', delivery: 'Entrega', pickup: 'Paso por él', del: 'A domicilio', name: 'Nombre', notes: 'Notas'
    },
    en: {
      today: 'Today', openUntil: 'Open now · until ', opensToday: 'Closed · opens today at ', opensTomorrow: 'Closed · opens tomorrow at ',
      lang: 'Cambiar a español', mapTitle: 'Map: Av. Kabah, Cancún',
      waHello: 'Hi Alexis, I saw the El Trompito sample website and I would like one like it for my business.',
      waOrder: 'Hi Alexis, I’m testing the El Trompito sample website and I would like one like it for my business. Here is the test order:',
      total: 'Total', delivery: 'Delivery', pickup: 'Pick-up', del: 'Delivery', name: 'Name', notes: 'Notes'
    }
  };

  var doc = document.documentElement, lang = 'es', original = {}, cart = {};
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function T(k) { return JS_TXT[lang][k]; }
  function money(n) { return '$' + n.toLocaleString('es-MX'); }
  function wa(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }

  function swap(attr, get, set) {
    document.querySelectorAll('[' + attr + ']').forEach(function (el, i) {
      var id = attr + i;
      if (!(id in original)) original[id] = get(el);
      var v = lang === 'en' ? EN[el.getAttribute(attr)] : original[id];
      if (v != null) set(el, v);
    });
  }

  /* ---------- Horario (hora de Cancún, cruza medianoche) ---------- */
  function cancunNow() {
    try {
      var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Cancun', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      return { day: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday], h: (parseInt(p.hour, 10) % 24) + parseInt(p.minute, 10) / 60 };
    } catch (e) { var d = new Date(); return { day: d.getDay(), h: d.getHours() + d.getMinutes() / 60 }; }
  }
  function fmt(h) { h = h % 24; return (h % 12 || 12) + (h < 12 ? ' am' : ' pm'); }
  function updateStatus() {
    var now = cancunNow(), today = HOURS[now.day], yest = HOURS[(now.day + 6) % 7], msg, open = false, serviceDay = now.day;
    if (yest[1] > 24 && now.h < yest[1] - 24) { open = true; msg = T('openUntil') + fmt(yest[1]); serviceDay = (now.day + 6) % 7; }
    else if (now.h >= today[0] && now.h < today[1]) { open = true; msg = T('openUntil') + fmt(today[1]); }
    else if (now.h < today[0]) msg = T('opensToday') + fmt(today[0]);
    else msg = T('opensTomorrow') + fmt(HOURS[(now.day + 1) % 7][0]);
    var el = document.getElementById('status');
    document.getElementById('status-text').textContent = msg;
    el.classList.toggle('open', open); el.hidden = false;
    document.querySelectorAll('.hours div').forEach(function (row) {
      row.classList.toggle('today', row.getAttribute('data-days').split(',').indexOf(String(serviceDay)) > -1);
      row.querySelector('dt').setAttribute('data-label', T('today'));
    });
  }

  /* ---------- Pedido ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.item'));
  function itemName(li) {
    var n = li.querySelector('.item-name [data-i18n]') || li.querySelector('.item-name');
    return n.textContent.trim();
  }
  function count() { var c = 0; for (var k in cart) c += cart[k]; return c; }
  function totalPrice() {
    return items.reduce(function (s, li) { return s + (cart[li.dataset.id] || 0) * +li.dataset.price; }, 0);
  }
  function renderCart(bumpId) {
    items.forEach(function (li) {
      var q = cart[li.dataset.id] || 0;
      li.querySelector('output').textContent = q;
      li.querySelector('.minus').disabled = q === 0;
      li.classList.toggle('in-cart', q > 0);
      if (li.dataset.id === bumpId) { li.classList.remove('bump'); void li.offsetWidth; li.classList.add('bump'); }
    });
    var c = count();
    document.getElementById('orderbar').hidden = c === 0;
    document.getElementById('wa-float').style.display = c ? 'none' : '';
    document.getElementById('ob-count').textContent = c;
    document.getElementById('ob-total').textContent = money(totalPrice());
    store(STORAGE_CART, JSON.stringify(cart));
  }
  items.forEach(function (li) {
    var id = li.dataset.id;
    li.querySelector('.plus').addEventListener('click', function () { cart[id] = Math.min((cart[id] || 0) + 1, 99); renderCart(id); });
    li.querySelector('.minus').addEventListener('click', function () { if (cart[id]) { cart[id]--; if (!cart[id]) delete cart[id]; } renderCart(id); });
  });

  var sheet = document.getElementById('order');
  function buildMessage() {
    var lines = [T('waOrder'), ''];
    items.forEach(function (li) {
      var q = cart[li.dataset.id];
      if (q) lines.push('• ' + q + 'x ' + itemName(li) + ' — ' + money(q * +li.dataset.price));
    });
    lines.push('', T('total') + ': ' + money(totalPrice()));
    var mode = document.querySelector('input[name=mode]:checked').value;
    lines.push(T('delivery') + ': ' + (mode === 'delivery' ? T('del') : T('pickup')));
    var name = document.getElementById('cust-name').value.trim();
    var notes = document.getElementById('cust-notes').value.trim();
    if (name) lines.push(T('name') + ': ' + name);
    if (notes) lines.push(T('notes') + ': ' + notes);
    return lines.join('\n');
  }
  function renderSheet() {
    var ul = document.getElementById('sheet-list');
    ul.innerHTML = '';
    items.forEach(function (li) {
      var q = cart[li.dataset.id];
      if (!q) return;
      var row = document.createElement('li');
      var a = document.createElement('span'); a.textContent = q + ' × ' + itemName(li);
      var b = document.createElement('b'); b.textContent = money(q * +li.dataset.price);
      row.appendChild(a); row.appendChild(b); ul.appendChild(row);
    });
    document.getElementById('sheet-total').textContent = money(totalPrice());
    document.getElementById('send-order').href = wa(buildMessage());
  }
  document.getElementById('open-order').addEventListener('click', function () {
    renderSheet();
    if (sheet.showModal) sheet.showModal(); else window.open(wa(buildMessage()), '_blank', 'noopener');
  });
  document.getElementById('close-order').addEventListener('click', function () { sheet.close(); });
  sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener('input', function () { document.getElementById('send-order').href = wa(buildMessage()); });
  sheet.addEventListener('change', function () { document.getElementById('send-order').href = wa(buildMessage()); });

  /* ---------- Idioma ---------- */
  function applyLang() {
    swap('data-i18n', function (el) { return el.innerHTML; }, function (el, v) { el.innerHTML = v; });
    swap('data-i18n-alt', function (el) { return el.alt; }, function (el, v) { el.alt = v; });
    swap('data-i18n-aria', function (el) { return el.getAttribute('aria-label'); }, function (el, v) { el.setAttribute('aria-label', v); });
    var meta = document.querySelector('meta[name=description]');
    if (!original._title) { original._title = document.title; original._desc = meta.content; }
    document.title = lang === 'en' ? EN._title : original._title;
    meta.content = lang === 'en' ? EN._desc : original._desc;
    doc.lang = lang === 'en' ? 'en' : 'es-MX';
    var btn = document.getElementById('lang'), s = btn.querySelectorAll('span');
    s[0].textContent = lang === 'en' ? 'EN' : 'ES';
    s[1].textContent = lang === 'en' ? 'ES' : 'EN';
    btn.setAttribute('aria-label', T('lang'));
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = wa(T('waHello')); });
    updateStatus();
    if (sheet.open) renderSheet();
  }
  document.getElementById('lang').addEventListener('click', function () {
    lang = lang === 'en' ? 'es' : 'en'; store(STORAGE_LANG, lang); applyLang();
  });

  /* ---------- Menú de celular ---------- */
  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* ---------- Animación al hacer scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Mapa bajo demanda ---------- */
  document.getElementById('map-load').addEventListener('click', function () {
    var box = document.getElementById('map'), f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=Av.+Kabah+Canc%C3%BAn&z=14&output=embed&hl=' + (lang === 'en' ? 'en' : 'es');
    f.title = T('mapTitle'); f.loading = 'lazy';
    box.innerHTML = ''; box.appendChild(f);
  });

  /* ---------- Galería ampliada ---------- */
  var dlg = document.getElementById('lightbox'), img = document.getElementById('lightbox-img');
  document.querySelectorAll('.shot').forEach(function (b) {
    b.addEventListener('click', function () {
      if (dlg.showModal) { img.src = b.getAttribute('data-full'); img.alt = b.querySelector('img').alt; dlg.showModal(); }
      else window.open(b.getAttribute('data-full'), '_blank', 'noopener');
    });
  });
  document.getElementById('lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- Inicio ---------- */
  try { var saved = JSON.parse(store(STORAGE_CART) || '{}'); if (saved && typeof saved === 'object') cart = saved; } catch (e) { cart = {}; }
  items.forEach(function (li) { var q = +cart[li.dataset.id]; if (!(q > 0 && q < 100)) delete cart[li.dataset.id]; else cart[li.dataset.id] = Math.floor(q); });
  for (var k in cart) if (!items.some(function (li) { return li.dataset.id === k; })) delete cart[k];
  var savedLang = store(STORAGE_LANG);
  lang = savedLang === 'en' || savedLang === 'es' ? savedLang : ((navigator.language || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'es');
  applyLang();
  renderCart();
})();
