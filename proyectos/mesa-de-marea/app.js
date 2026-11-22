/* Mesa de Marea — interacciones ligeras, sin librerías */
(function () {
  'use strict';

  var WA_NUMBER = '529985358145';
  var WA_MSG = {
    es: 'Hola Alexis, vi la página de ejemplo de Mesa de Marea y quiero una así para mi negocio.',
    en: 'Hi Alexis, I saw the Mesa de Marea sample website and I would like one like it for my business.'
  };
  // Horario: [abre, cierra] en horas (24 h). 0 = domingo.
  var HOURS = { 0: [12, 20], 1: null, 2: [13, 22], 3: [13, 22], 4: [13, 22], 5: [13, 23], 6: [12, 23] };

  /* ---------- Textos en inglés (el español va en el HTML) ---------- */
  var EN = {
    skip: 'Skip to menu',
    brandSub: 'Coastal kitchen · Cancún',
    navMenu: 'Menu', navGallery: 'Gallery', navReviews: 'Reviews', navVisit: 'Hours & location',
    openMenu: 'Open menu',
    heroT1: 'Fresh seafood,', heroT2: 'coastal flavor.',
    heroSub: 'Aguachiles, tostadas and grilled whole fish, made to order with what the sea brings in every morning.',
    ctaMenu: 'See the menu', ctaBook: 'Book on WhatsApp',
    fact1a: 'Catch of the day', fact1b: 'bought every morning',
    fact2a: 'Terrace', fact2b: 'with breeze and shade',
    heroAlt: 'Fish ceviche with avocado served on a blue Talavera plate, next to a basket of tortilla chips',
    heroTag: 'House ceviche',
    menuEyebrow: 'The menu', menuTitle: 'From the sea to your table',
    menuSub: 'Prices in Mexican pesos, tax included. Ask about the catch of the day.',
    menuCats: 'Menu categories',
    catRaw: 'Raw bar', catTostadas: 'Tostadas & tacos', catHot: 'Hot dishes & sharing', catDrinks: 'Drinks', catDessert: 'Desserts',
    hot: 'Spicy', fav: 'Favorite', share: 'To share',
    d1: 'Green aguachile', d1d: 'Shrimp, cucumber, red onion and serrano pepper in fresh lime juice.',
    d2: 'House ceviche', d2d: 'White fish, tomato, cilantro and avocado. With freshly made tortilla chips.',
    d3: 'Shrimp cocktail', d3d: 'Poached shrimp, house cocktail sauce, avocado and saltine crackers.',
    d4: 'Tuna tostada', d4d: 'Fresh tuna, mango, cucumber and chipotle dressing.',
    d5: 'Fish tacos (3)', d5d: 'Battered fish, purple cabbage, chipotle cream and lime.',
    d6: 'Gobernador taco (2)', d6d: 'Shrimp with melted cheese in a crispy corn tortilla.',
    d7: 'Grilled whole fish “a la talla”', d7d: 'Serves 2–3. With rice, beans and handmade tortillas.',
    d8: 'Garlic butter shrimp', d8d: 'Large shrimp sautéed in garlic and butter, with white rice.',
    d9: 'Charcoal-grilled octopus', d9d: 'Tender octopus with baby potatoes and guajillo chile sauce.',
    d10: 'House michelada', d10d: 'Beer, lime, savory sauces and a chile-salt rim.',
    d11: 'Agua fresca of the day', d11d: 'Hibiscus, horchata or lime with chia. Pitcher: $120.',
    d12: 'Glass-bottle soda', d12d: 'Ice cold, the way it should be.',
    d13: 'Key lime pie', d13d: 'House recipe with a cookie crust and toasted meringue.',
    d14: 'Fried plantains', d14d: 'With sweetened condensed milk, cinnamon and a scoop of vanilla ice cream.',
    galEyebrow: 'Gallery', galTitle: 'You eat with your eyes first',
    g1: 'Tuna tostada with mango, cucumber and lime',
    g2: 'Platter of poached shrimp with lemons and cocktail sauce',
    g3: 'Aguachile with cucumber slices, red onion and cilantro',
    g4: 'Beer poured into a chile-rimmed glass for a michelada',
    g5: 'Wooden table with tostadas, tuna ceviche and a hibiscus drink',
    g6: 'Fried fish served over orange sauce and avocado',
    g7: 'Seafood platter with shrimp, octopus and tortillas',
    g8: 'Ceviche with sweet potato, corn and fried calamari',
    aboutEyebrow: 'About us', aboutT1: 'Beach cooking,', aboutT2: 'no rush.',
    aboutAlt: 'Palapa umbrella and lounge chairs facing the turquoise Caribbean sea, with a cold drink in the foreground',
    aboutP1: 'Mesa de Marea was born from Sunday lunches by the sea: a big platter in the middle, warm tortillas and conversations that stretch until sunset.',
    aboutP2: 'We buy fish every morning from local fishermen and cook everything to order. If it is not fresh, it does not leave the kitchen.',
    st1: 'dishes on the menu', st2: 'catch of the day', st3: 'terrace tables',
    revEyebrow: 'Reviews', revTitle: 'What people say at the table', revNote: 'Sample reviews for this demo page.',
    stars5: '5 out of 5 stars', stars4: '4 out of 5 stars',
    r1: '“The green aguachile is amazing and the service was super quick. We came back the next day.”', r1w: 'Cancún',
    r2w: 'Toronto, Canada',
    r3: '“The grilled whole fish easily feeds three. We booked on WhatsApp and they saved us a table on the terrace.”', r3w: 'Playa del Carmen',
    visitEyebrow: 'Visit us', visitTitle: 'Hours & location',
    hoursTitle: 'Opening hours', hoursCap: 'Opening hours by day',
    mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday',
    closed: 'Closed', hoursNote: 'Kitchen open until 30 minutes before closing.',
    mapLoad: 'Show interactive map', addrTitle: 'Hotel Zone, Cancún, Q. Roo',
    addrNote: 'Sample location for this demo page.', mapOpen: 'Open in Google Maps ↗',
    ctaT1: 'A table for today?', ctaT2: 'Message us.',
    ctaP: 'Bookings for groups, birthdays and company lunches. We reply within minutes.',
    footTag: 'Coastal kitchen in Cancún. Fresh seafood every day.',
    demo: 'Sample website, designed by', demo2: 'Mesa de Marea is a fictional business.',
    photos: 'Photo credits (Unsplash)',
    waAria: 'Message us on WhatsApp', waLabel: 'Book a table?', lbAria: 'Enlarged photo', close: 'Close',
    // Textos generados por JS
    _today: 'Today', _openNow: 'Open now · closes at ', _closedNow: 'Closed now · opens ', _closedToday: 'Closed today · opens ',
    _tomorrow: 'tomorrow at ', _at: 'at ',
    _title: 'Mesa de Marea — Fresh seafood in Cancún',
    _desc: 'Mesa de Marea: aguachiles, tostadas and grilled fish in Cancún. See the menu with prices, hours and location, and book on WhatsApp. Sample website designed by Alexis Caamal.',
    _lang: 'Cambiar a español'
  };
  var ES_JS = {
    _today: 'Hoy', _openNow: 'Abierto ahora · cierra a las ', _closedNow: 'Cerrado ahora · abre ', _closedToday: 'Hoy cerramos · abrimos ',
    _tomorrow: 'mañana a las ', _at: 'a las ',
    _lang: 'Switch to English'
  };

  var doc = document.documentElement;
  var lang = 'es';
  var original = {}; // textos originales en español, guardados la primera vez

  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function t(key) { return lang === 'en' ? EN[key] : ES_JS[key]; }

  function swap(attr, setter) {
    document.querySelectorAll('[' + attr + ']').forEach(function (el, i) {
      var key = el.getAttribute(attr);
      var id = attr + i;
      if (!(id in original)) original[id] = setter(el);
      var val = lang === 'en' ? EN[key] : original[id];
      if (val != null) setter(el, val);
    });
  }

  function applyLang() {
    swap('data-i18n', function (el, v) { if (v === undefined) return el.innerHTML; el.innerHTML = v; });
    swap('data-i18n-alt', function (el, v) { if (v === undefined) return el.alt; el.alt = v; });
    swap('data-i18n-aria', function (el, v) { if (v === undefined) return el.getAttribute('aria-label'); el.setAttribute('aria-label', v); });
    if (!original._title) { original._title = document.title; original._desc = document.querySelector('meta[name=description]').content; }
    document.title = lang === 'en' ? EN._title : original._title;
    document.querySelector('meta[name=description]').content = lang === 'en' ? EN._desc : original._desc;
    doc.lang = lang === 'en' ? 'en' : 'es-MX';

    var btn = document.getElementById('lang');
    var spans = btn.querySelectorAll('span');
    spans[0].textContent = lang === 'en' ? 'EN' : 'ES';
    spans[1].textContent = lang === 'en' ? 'ES' : 'EN';
    btn.setAttribute('aria-label', t('_lang'));

    var href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_MSG[lang]);
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = href; });

    updateStatus();
  }

  document.getElementById('lang').addEventListener('click', function () {
    lang = lang === 'en' ? 'es' : 'en';
    store('mdm-lang', lang);
    applyLang();
  });

  /* ---------- Abierto / cerrado (hora de Cancún) ---------- */
  function cancunNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Cancun', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var map = {}; parts.forEach(function (p) { map[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: days[map.weekday], h: (parseInt(map.hour, 10) % 24) + parseInt(map.minute, 10) / 60 };
    } catch (e) { var d = new Date(); return { day: d.getDay(), h: d.getHours() + d.getMinutes() / 60 }; }
  }
  function fmt(h) {
    var hh = h % 12 || 12;
    return hh + (h < 12 ? ' am' : ' pm');
  }
  function updateStatus() {
    var now = cancunNow();
    var el = document.getElementById('status');
    var txt = document.getElementById('status-text');
    var today = HOURS[now.day];
    var msg, open = false;
    if (today && now.h >= today[0] && now.h < today[1]) {
      open = true; msg = t('_openNow') + fmt(today[1]);
    } else if (today && now.h < today[0]) {
      msg = t('_closedNow') + t('_at') + fmt(today[0]);
    } else {
      var next = (now.day + 1) % 7, n = 1;
      while (!HOURS[next] && n < 7) { next = (next + 1) % 7; n++; }
      msg = (today ? t('_closedNow') : t('_closedToday')) + (n === 1 ? t('_tomorrow') : '') + fmt(HOURS[next][0]);
    }
    txt.textContent = msg;
    el.classList.toggle('open', open);
    el.hidden = false;

    document.querySelectorAll('.hours tr').forEach(function (tr) {
      var isToday = +tr.getAttribute('data-day') === now.day;
      tr.classList.toggle('today', isToday);
      var old = tr.querySelector('.today-badge');
      if (old) old.remove();
      if (isToday) {
        var b = document.createElement('span');
        b.className = 'today-badge'; b.textContent = t('_today');
        tr.querySelector('th').appendChild(b);
      }
    });
  }

  /* ---------- Menú de celular ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* ---------- Sombra del encabezado ---------- */
  var header = document.querySelector('.header');
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { header.classList.toggle('scrolled', window.scrollY > 8); ticking = false; });
  }, { passive: true });

  /* ---------- Animación al hacer scroll y categoría activa ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

    var chips = document.querySelectorAll('.chips a');
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        chips.forEach(function (c) { c.classList.toggle('active', c.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.carta-group').forEach(function (g) { spy.observe(g); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Mapa: se carga solo al tocar el botón ---------- */
  document.getElementById('map-load').addEventListener('click', function () {
    var frame = document.getElementById('map');
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.google.com/maps?q=Zona+Hotelera+Canc%C3%BAn&z=13&output=embed&hl=' + (lang === 'en' ? 'en' : 'es');
    iframe.title = lang === 'en' ? 'Map: Hotel Zone, Cancún' : 'Mapa: Zona Hotelera, Cancún';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    frame.innerHTML = '';
    frame.appendChild(iframe);
  });

  /* ---------- Galería ampliada ---------- */
  var dlg = document.getElementById('lightbox');
  var dlgImg = document.getElementById('lightbox-img');
  if (dlg && typeof dlg.showModal === 'function') {
    document.querySelectorAll('.shot').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var img = btn.querySelector('img');
        dlgImg.src = btn.getAttribute('data-full');
        dlgImg.alt = img.alt;
        dlg.showModal();
      });
    });
    document.getElementById('lb-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  } else {
    document.querySelectorAll('.shot').forEach(function (btn) {
      btn.addEventListener('click', function () { window.open(btn.getAttribute('data-full'), '_blank', 'noopener'); });
    });
  }

  /* ---------- Inicio ---------- */
  var saved = store('mdm-lang');
  var browserEn = (navigator.language || '').toLowerCase().indexOf('en') === 0;
  lang = saved === 'en' || saved === 'es' ? saved : (browserEn ? 'en' : 'es');
  applyLang();
})();
