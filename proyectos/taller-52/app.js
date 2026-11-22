/* Taller 52 — interacciones ligeras, sin librerías */
(function () {
  'use strict';

  var WA_NUMBER = '529985358145';
  var WA_MSG = {
    es: 'Hola Alexis, vi la página de ejemplo de Taller 52 y quiero una así para mi negocio.',
    en: 'Hi Alexis, I saw the Taller 52 sample website and I would like one like it for my business.'
  };
  var WA_BARBER = {
    es: 'Hola Alexis, vi la página de ejemplo de Taller 52 (el botón para agendar con {b}) y quiero una así para mi negocio.',
    en: 'Hi Alexis, I saw the Taller 52 sample website (the “book with {b}” button) and I would like one like it for my business.'
  };
  var HOURS = { 0: null, 1: [10, 20], 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 21], 6: [9, 19] };
  var STORAGE_KEY = 't52-lang';

  var EN = {
    skip: 'Skip to services',
    navServices: 'Services', navTeam: 'Team', navWork: 'Our work', navVisit: 'Visit us', openMenu: 'Open menu',
    heroAlt: 'Barber trimming a client’s beard with scissors, in black and white',
    heroT1: 'Cuts', heroT2: 'with', heroT3: 'craft.',
    heroSub: 'A neighborhood barbershop with old-school technique. Clean fades, sharp beard lines and straight-razor shaves with a hot towel. Always by appointment, so you never wait.',
    ctaBook: 'Book an appointment', ctaPrices: 'See prices',
    hs1: 'chairs', hs2: 'min per cut', hs3: 'waiting',
    srvT1: 'Clear', srvT2: 'prices.',
    srvSub: 'What you see is what you pay. Every service includes wash, styling and product.',
    ticketTitle: 'PRICE LIST',
    s1: 'Classic haircut', s2: 'Fade', s3: 'Haircut + beard', s4: 'Beard trim', s5: 'Hot towel shave', s6: 'Kids’ cut (under 12)',
    s7: 'Taller package: haircut, beard and face mask',
    ticketFoot: 'MXN · CASH, CARD OR BANK TRANSFER',
    teamT1: 'Three chairs,', teamT2: 'three styles.',
    b1: 'Fades and modern cuts. 9 years behind the chair.',
    b2: 'Beards, razors and classic hot towel shaves.',
    b3: 'Classic cuts, razor designs and kids’ cuts.',
    b1Alt: 'Barber in black gloves shaping a haircut with comb and scissors',
    b2Alt: 'Barber applying shaving foam with a brush to a client’s beard',
    b3Alt: 'Tattooed barber lining up the back of a client’s neck with a razor',
    bookWith: 'Book with', teamNote: 'Fictional barbers for this demo page.',
    workT1: 'Fresh', workT2: 'out of the chair.',
    w1: 'Profile of a young man with a low fade and textured top',
    w2: 'Barber trimming a client’s beard with scissors', w2c: '02 — Lined-up beard',
    w3: 'Clippers working on the side of a client’s head', w3c: '03 — Clipper fade',
    w4: 'Black and white portrait of a man with slicked-back hair', w4c: '04 — Classic with volume',
    w5: 'Leather barber chairs in front of mirrors and a brick wall', w5c: '05 — The shop',
    w6: 'Scissors, combs and clippers on a white towel', w6c: '06 — Tools',
    revK: 'Reviews', revT1: 'Clients', revT2: 'who come back.', revNote: 'Sample reviews for this demo page.',
    r1: '“I arrived at my appointment time and they took me right away. The fade came out perfect.”',
    r2: '“The hot towel shave is next level. Iván knows what he’s doing.”',
    visitT1: 'Hours', visitT2: '& address.', hoursCap: 'Opening hours by day',
    mon: 'MON', tue: 'TUE', wed: 'WED', thu: 'THU', fri: 'FRI', sat: 'SAT', sun: 'SUN', closed: 'CLOSED',
    addr: 'Av. Yaxchilán, Cancún, Q. Roo', addrNote: 'Sample location for this demo page.',
    mapOpen: 'Open in Google Maps ↗', mapLoad: 'Show map',
    mapAlt: 'Vintage barber chair lit by sunlight coming through a doorway',
    ctaT1: 'No waiting.', ctaT2: 'Book your slot.', ctaWa: 'Message us on WhatsApp',
    toTop: 'Taller 52, back to top',
    demo: 'Sample website, designed by', demo2: 'Taller 52 is a fictional business.',
    photos: 'Photo credits (Unsplash)',
    waAria: 'Book on WhatsApp', waLabel: 'BOOK', lbAria: 'Enlarged photo', close: 'Close',
    _today: 'TODAY', _open: 'Open · until ', _closedLater: 'Closed · opens today at ', _closedNext: 'Closed · opens ', _tomorrow: 'tomorrow at ',
    _title: 'Taller 52 — Barbershop in Cancún · Haircuts, fades and beards',
    _desc: 'Taller 52: barbershop in Cancún. Classic cuts, fades, beard trims and hot towel shaves. Prices, hours and WhatsApp booking. Sample website designed by Alexis Caamal.',
    _lang: 'Cambiar a español', _mapTitle: 'Map: Av. Yaxchilán, Cancún'
  };
  var ES = {
    _today: 'HOY', _open: 'Abierto · hasta las ', _closedLater: 'Cerrado · hoy abrimos a las ', _closedNext: 'Cerrado · abrimos ', _tomorrow: 'mañana a las ',
    _lang: 'Switch to English', _mapTitle: 'Mapa: Av. Yaxchilán, Cancún'
  };
  var DAY_ES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var DAY_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  var doc = document.documentElement, lang = 'es', original = {};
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
  function wa(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }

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
    btn.setAttribute('aria-label', t('_lang'));
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = wa(WA_MSG[lang]); });
    document.querySelectorAll('.js-wa-b').forEach(function (a) { a.href = wa(WA_BARBER[lang].replace('{b}', a.getAttribute('data-barber'))); });
    updateStatus();
  }
  document.getElementById('lang').addEventListener('click', function () {
    lang = lang === 'en' ? 'es' : 'en'; store(STORAGE_KEY, lang); applyLang();
  });

  /* ---------- Abierto / cerrado (hora de Cancún) ---------- */
  function cancunNow() {
    try {
      var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Cancun', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      return { day: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday], h: (parseInt(p.hour, 10) % 24) + parseInt(p.minute, 10) / 60 };
    } catch (e) { var d = new Date(); return { day: d.getDay(), h: d.getHours() + d.getMinutes() / 60 }; }
  }
  function hhmm(h) { return (h < 10 ? '0' : '') + h + ':00'; }
  function updateStatus() {
    var now = cancunNow(), today = HOURS[now.day], msg, open = false;
    if (today && now.h >= today[0] && now.h < today[1]) { open = true; msg = t('_open') + hhmm(today[1]); }
    else if (today && now.h < today[0]) msg = t('_closedLater') + hhmm(today[0]);
    else {
      var next = (now.day + 1) % 7, n = 1;
      while (!HOURS[next] && n < 7) { next = (next + 1) % 7; n++; }
      var when = n === 1 ? t('_tomorrow') : (lang === 'en' ? DAY_EN[next] + ' at ' : 'el ' + DAY_ES[next] + ' a las ');
      msg = t('_closedNext') + when + hhmm(HOURS[next][0]);
    }
    var el = document.getElementById('status');
    document.getElementById('status-text').textContent = msg;
    el.classList.toggle('open', open);
    el.hidden = false;
    document.querySelectorAll('.hours tr').forEach(function (tr) {
      tr.classList.toggle('today', +tr.getAttribute('data-day') === now.day);
      tr.querySelector('th').setAttribute('data-label', t('_today'));
    });
  }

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
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Mapa bajo demanda ---------- */
  document.getElementById('map-load').addEventListener('click', function () {
    var box = document.getElementById('map'), f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=Av.+Yaxchil%C3%A1n+Canc%C3%BAn&z=15&output=embed&hl=' + (lang === 'en' ? 'en' : 'es');
    f.title = t('_mapTitle'); f.loading = 'lazy';
    box.innerHTML = ''; box.appendChild(f);
  });

  /* ---------- Galería ampliada ---------- */
  var dlg = document.getElementById('lightbox'), img = document.getElementById('lightbox-img');
  document.querySelectorAll('.shot').forEach(function (b) {
    b.addEventListener('click', function () {
      if (dlg && dlg.showModal) { img.src = b.getAttribute('data-full'); img.alt = b.querySelector('img').alt; dlg.showModal(); }
      else window.open(b.getAttribute('data-full'), '_blank', 'noopener');
    });
  });
  document.getElementById('lb-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  var saved = store(STORAGE_KEY);
  lang = saved === 'en' || saved === 'es' ? saved : ((navigator.language || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'es');
  applyLang();
})();
