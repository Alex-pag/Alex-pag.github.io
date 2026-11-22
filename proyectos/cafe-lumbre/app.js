/* Café Lumbre — interacciones ligeras, sin librerías */
(function () {
  'use strict';

  var WA_NUMBER = '529985358145';
  var WA_MSG = {
    es: 'Hola Alexis, vi la página de ejemplo de Café Lumbre y quiero una así para mi negocio.',
    en: 'Hi Alexis, I saw the Café Lumbre sample website and I would like one like it for my business.'
  };
  var HOURS = { 0: [8, 14], 1: [7, 21], 2: [7, 21], 3: [7, 21], 4: [7, 21], 5: [7, 21], 6: [8, 21] };
  var STORAGE_KEY = 'lumbre-lang';

  var EN = {
    skip: 'Skip to the menu',
    brandSub: 'Neighborhood café',
    navMenu: 'Menu', navCoffee: 'Our coffee', navGallery: 'Gallery', navVisit: 'Visit us', openMenu: 'Open menu',
    heroT1: 'Fresh coffee,', heroT2: 'bread straight from the oven.',
    heroSub: 'We roast Chiapas coffee every week and start baking early. Come for your usual cup or order ahead on WhatsApp.',
    ctaMenu: 'See the menu', ctaOrder: 'Order to go',
    heroAlt: 'Cappuccino with latte art next to a croissant, on a wooden counter by the window',
    heroCap: 'the one we have every morning',
    originEyebrow: 'Our coffee', originT1: 'Simple things,', originT2: 'done right.',
    beansAlt: 'Freshly roasted coffee beans, dark brown and glossy',
    originQuote: '“If we wouldn’t drink it ourselves, we don’t serve it.”',
    f1t: 'Roasted every week', f1p: 'We buy coffee from small growers in Chiapas and roast it in small batches so it is always fresh.',
    f2t: 'Bread from 6 am', f2p: 'Conchas, cinnamon rolls and butter croissants. What isn’t sold today isn’t sold tomorrow.',
    f3t: 'Stay or take it to go', f3p: 'Free Wi-Fi, outlets at every table and WhatsApp ordering so it’s ready when you arrive.',
    cartaEyebrow: 'The menu', cartaTitle: 'From the chalkboard',
    cartaSub: 'Prices in Mexican pesos. Oat or almond milk: +$12.', cartaCats: 'Menu categories',
    c1: 'Hot coffee', c2: 'Iced', c3: 'Bakery', c4: 'Breakfast',
    m1: 'Espresso', m1d: 'Double, intense and with crema.',
    m2: 'Americano', m2d: 'Espresso with hot water. Refill: $20.',
    m3: 'Cappuccino', m3d: 'Espresso, steamed milk and lots of foam.',
    m4: 'Cinnamon latte', m4d: 'The house favorite, with Ceylon cinnamon.',
    m5: 'Café de olla', m5d: 'Mexican pot coffee with piloncillo, cinnamon and clove, like grandma makes it.',
    m6: 'Cold brew', m6d: 'Steeped cold for 18 hours. Smooth, never bitter.',
    m7: 'Iced latte', m7d: 'Espresso, cold milk and ice.',
    m8: 'Horchata with espresso', m8d: 'Our rice horchata with a shot of coffee.',
    m9: 'Cajeta frappé', m9d: 'Coffee, goat-milk caramel from Celaya and whipped cream.',
    m10: 'Vanilla concha', m10d: 'Mexican sweet bun: fluffy inside, crunchy on top.',
    m11: 'Butter croissant', m11d: 'Laminated in-house with real butter.',
    m12: 'Cinnamon roll', m12d: 'With cream cheese frosting.',
    m13: 'Sweet corn bread', m13d: 'Moist, sweet and warm in the morning.',
    m14: 'Green chilaquiles', m14d: 'With chicken or egg, sour cream, cheese and beans.',
    m15: 'Molletes', m15d: 'House bread, refried beans, melted cheese and pico de gallo.',
    m16: 'Avocado toast', m16d: 'Sourdough, avocado, poached egg and seeds.',
    m17: 'Oatmeal with fruit', m17d: 'Creamy oats, seasonal fruit, honey and walnuts.',
    breakfastNote: 'Breakfast from 8:00 am to 12:30 pm.', starKey: 'Most ordered',
    galEyebrow: 'Gallery', galT1: 'A little while', galT2: 'at Lumbre.',
    g1: 'Barista pouring milk over an espresso to make latte art',
    g2: 'Vanilla concha on a white plate on a wooden table',
    g3: 'Espresso flowing from the machine in a golden stream',
    g4: 'Croissants and pastries around a cup of coffee',
    g5: 'Milk pouring into a glass of iced coffee',
    g6: 'Round wooden table with a French press by a window with plants',
    g7: 'Latte with leaf-shaped art on its saucer',
    g8: 'Four cups of coffee with latte art seen from above',
    aboutEyebrow: 'About us', aboutT1: 'A coffee shop', aboutT2: 'like they used to be.',
    aboutP1: 'Lumbre is the corner café: where they greet you by name, know how you like your latte and there is always a table to work for a while or chat without rushing.',
    aboutP2: 'We started with one espresso machine and one oven. We are still just as small, on purpose.',
    aboutSign: '— Ana & Toño, from Lumbre',
    aboutAlt: 'Barista pouring milk into a cup of coffee behind the counter',
    revEyebrow: 'Reviews', revTitle: 'Notes from our guests', revNote: 'Sample reviews for this demo page.',
    stars5: '5 out of 5 stars',
    r1: '“The cinnamon latte is my morning ritual. And the conchas come out warm.”', r1w: 'neighbor',
    r2w: 'Austin, USA',
    r3: '“I order on WhatsApp before leaving home and it’s ready when I get there. Love it.”', r3w: 'Cancún',
    visitEyebrow: 'Visit us', visitTitle: 'We’ll be waiting',
    h1: 'Monday to Friday', h2: 'Saturday', h3: 'Sunday',
    a1: 'Free Wi-Fi', a2: 'Outlets at the tables', a3: 'Pet friendly', a4: 'Cards accepted',
    addr: 'Downtown Cancún, Q. Roo', addrNote: 'Sample location for this demo page.',
    mapOpen: 'Get directions on Google Maps ↗', mapLoad: 'Show map',
    ctaT1: 'In a hurry?', ctaT2: 'Order ahead.',
    ctaP: 'Send us your order on WhatsApp and pick it up without waiting in line.', ctaBtn: 'Order on WhatsApp',
    toTop: 'Café Lumbre, back to top',
    demo: 'Sample website, designed by', demo2: 'Café Lumbre is a fictional business.',
    photos: 'Photo credits (Unsplash)',
    waAria: 'Order on WhatsApp', lbAria: 'Enlarged photo', close: 'Close',
    _stamp: 'ROASTED EVERY WEEK · CHIAPAS COFFEE ·',
    _today: 'Today', _open: 'Open now · until ', _closedLater: 'Closed · opens today at ', _closedNext: 'Closed · opens tomorrow at ',
    _title: 'Café Lumbre — Specialty coffee and fresh bread in Cancún',
    _desc: 'Café Lumbre: Chiapas coffee roasted every week, fresh-baked bread and breakfast in downtown Cancún. Menu with prices, hours and WhatsApp ordering. Sample website designed by Alexis Caamal.',
    _lang: 'Cambiar a español', _mapTitle: 'Map: downtown Cancún'
  };
  var ES = {
    _stamp: 'TOSTADO CADA SEMANA · CAFÉ DE CHIAPAS ·',
    _today: 'Hoy', _open: 'Abierto ahora · hasta las ', _closedLater: 'Cerrado · hoy abrimos a las ', _closedNext: 'Cerrado · abrimos mañana a las ',
    _lang: 'Switch to English', _mapTitle: 'Mapa: centro de Cancún'
  };

  var doc = document.documentElement;
  var lang = 'es';
  var original = {};
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function t(k) { return (lang === 'en' ? EN : ES)[k]; }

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
    if (!original._title) { original._title = document.title; original._desc = meta.content; }
    document.title = lang === 'en' ? EN._title : original._title;
    meta.content = lang === 'en' ? EN._desc : original._desc;
    doc.lang = lang === 'en' ? 'en' : 'es-MX';
    document.getElementById('stamp-text').textContent = t('_stamp');

    var btn = document.getElementById('lang');
    var s = btn.querySelectorAll('span');
    s[0].textContent = lang === 'en' ? 'EN' : 'ES';
    s[1].textContent = lang === 'en' ? 'ES' : 'EN';
    btn.setAttribute('aria-label', t('_lang'));

    var href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_MSG[lang]);
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = href; });
    updateStatus();
  }
  document.getElementById('lang').addEventListener('click', function () {
    lang = lang === 'en' ? 'es' : 'en';
    store(STORAGE_KEY, lang);
    applyLang();
  });

  /* ---------- Abierto / cerrado (hora de Cancún) ---------- */
  function cancunNow() {
    try {
      var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Cancun', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      return { day: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday], h: (parseInt(p.hour, 10) % 24) + parseInt(p.minute, 10) / 60 };
    } catch (e) { var d = new Date(); return { day: d.getDay(), h: d.getHours() + d.getMinutes() / 60 }; }
  }
  function fmt(h) { return (h % 12 || 12) + (h < 12 ? ' am' : ' pm'); }
  function updateStatus() {
    var now = cancunNow(), today = HOURS[now.day], msg, open = false;
    if (now.h >= today[0] && now.h < today[1]) { open = true; msg = t('_open') + fmt(today[1]); }
    else if (now.h < today[0]) msg = t('_closedLater') + fmt(today[0]);
    else msg = t('_closedNext') + fmt(HOURS[(now.day + 1) % 7][0]);
    var el = document.getElementById('status');
    document.getElementById('status-text').textContent = msg;
    el.classList.toggle('open', open);
    el.hidden = false;
    document.querySelectorAll('.hours div').forEach(function (row) {
      var on = row.getAttribute('data-days').split(',').indexOf(String(now.day)) > -1;
      row.classList.toggle('today', on);
      row.querySelector('dt').setAttribute('data-label', t('_today'));
    });
  }

  /* ---------- Pestañas de la carta (accesibles con teclado) ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  function select(tab, focus) {
    tabs.forEach(function (tb) {
      var on = tb === tab;
      tb.setAttribute('aria-selected', String(on));
      tb.tabIndex = on ? 0 : -1;
      document.getElementById(tb.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (e.key === 'Home') select(tabs[0], true);
      else if (e.key === 'End') select(tabs[tabs.length - 1], true);
      else if (n) { e.preventDefault(); select(tabs[(i + n + tabs.length) % tabs.length], true); }
    });
  });
  select(tabs[0]);

  /* ---------- Menú de celular ---------- */
  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  var header = document.querySelector('.header'), ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { header.classList.toggle('scrolled', window.scrollY > 8); ticking = false; });
  }, { passive: true });

  /* ---------- Animación al hacer scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Mapa bajo demanda ---------- */
  document.getElementById('map-load').addEventListener('click', function () {
    var box = document.getElementById('map');
    var f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=Centro+Canc%C3%BAn&z=14&output=embed&hl=' + (lang === 'en' ? 'en' : 'es');
    f.title = t('_mapTitle');
    f.loading = 'lazy';
    box.innerHTML = '';
    box.appendChild(f);
  });

  /* ---------- Galería ampliada ---------- */
  var dlg = document.getElementById('lightbox'), img = document.getElementById('lightbox-img');
  document.querySelectorAll('.pic').forEach(function (b) {
    b.addEventListener('click', function () {
      if (dlg && dlg.showModal) {
        img.src = b.getAttribute('data-full'); img.alt = b.querySelector('img').alt; dlg.showModal();
      } else { window.open(b.getAttribute('data-full'), '_blank', 'noopener'); }
    });
  });
  document.getElementById('lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- Inicio ---------- */
  var saved = store(STORAGE_KEY);
  lang = saved === 'en' || saved === 'es' ? saved : ((navigator.language || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'es');
  applyLang();
})();
