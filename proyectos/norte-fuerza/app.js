/* Norte Fuerza — interacciones ligeras, sin librerías */
(function () {
  'use strict';

  var WA_NUMBER = '529985358145';
  var WA_MSG = {
    es: 'Hola Alexis, vi la página de ejemplo de Norte Fuerza y quiero una así para mi negocio.',
    en: 'Hi Alexis, I saw the Norte Fuerza sample website and I would like one like it for my business.'
  };
  var OPEN = { 0: [8, 13], 1: [6, 22], 2: [6, 22], 3: [6, 22], 4: [6, 22], 5: [6, 22], 6: [7, 15] };
  var STORAGE_KEY = 'nf-lang';

  // Clases por día: [hora, clave de clase, coach]
  var A = [['06:00', 'kF', 'Dani'], ['07:00', 'kFn', 'Sofi'], ['09:00', 'kM', 'Sofi'], ['18:00', 'kF', 'Dani'], ['19:00', 'kFn', 'Lalo'], ['20:00', 'kFn', 'Lalo']];
  var B = [['06:00', 'kFn', 'Lalo'], ['07:00', 'kF', 'Dani'], ['18:00', 'kM', 'Sofi'], ['19:00', 'kF', 'Dani'], ['20:00', 'kFn', 'Lalo']];
  var SCHEDULE = { 1: A, 2: B, 3: A, 4: B, 5: A, 6: [['08:00', 'kTeam', 'Lalo'], ['09:30', 'kF', 'Dani'], ['11:00', 'kM', 'Sofi']], 0: [] };
  var ORDER = [1, 2, 3, 4, 5, 6, 0];

  var TXT = {
    es: {
      days: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], daysLong: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
      kF: 'Fuerza', kFn: 'Funcional', kM: 'Movilidad', kTeam: 'Funcional en equipo', coach: 'Coach ',
      noClasses: 'Domingo sin clases: área libre de 8:00 a 13:00.', today: 'HOY',
      open: 'Abierto ahora · cierra a las ', closedLater: 'Cerrado · hoy abrimos a las ', closedNext: 'Cerrado · abrimos mañana a las ',
      lang: 'Switch to English', mapTitle: 'Mapa: Av. Huayacán, Cancún'
    },
    en: {
      days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], daysLong: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      kF: 'Strength', kFn: 'Functional', kM: 'Mobility', kTeam: 'Team functional', coach: 'Coach ',
      noClasses: 'No classes on Sunday: open gym from 8:00 to 13:00.', today: 'TODAY',
      open: 'Open now · closes at ', closedLater: 'Closed · opens today at ', closedNext: 'Closed · opens tomorrow at ',
      lang: 'Cambiar a español', mapTitle: 'Map: Av. Huayacán, Cancún'
    }
  };

  var EN = {
    skip: 'Skip to class schedule',
    navClasses: 'Classes', navSchedule: 'Schedule', navPlans: 'Plans', navVisit: 'Location', openMenu: 'Open menu',
    heroAlt: 'Focused athlete lifting a loaded barbell in the gym',
    heroT1: 'Strength', heroT2: 'with', heroT3: 'purpose.',
    heroSub: 'Train strength, functional fitness and mobility in groups of 10 people max, always with a coach who corrects your form. No boring machines, no long contracts.',
    ctaTrial: 'Get your free class', ctaSchedule: 'See schedule',
    numbersAria: 'Norte Fuerza in numbers',
    n1: 'classes per week', n2: 'people max per class', n3sup: 'st', n3: 'class free', n4: 'sign-up fee',
    clsK: 'Classes', clsT1: 'Choose how', clsT2: 'you want to move.',
    c1: 'Strength', c1d: 'Squat, deadlift and press with proper technique. You add weight with a plan, not at random.',
    c2: 'Functional', c2d: 'Intense circuits with ropes, boxes and kettlebells. 50 minutes and you leave it all on the floor.',
    c3: 'Mobility', c3d: 'Flexibility, control and a healthy back. Ideal if you sit all day or are just getting started.',
    c4: 'Personal', c4d: 'One-on-one sessions with a plan made for you: lose weight, get stronger or come back after an injury.',
    c1Alt: 'Coach watching a woman doing a barbell squat', c2Alt: 'Woman training with battle ropes in the gym',
    c3Alt: 'Man and woman lifting kettlebells overhead', c4Alt: 'Two people doing box jumps on wooden boxes',
    schK: 'Class schedule', schT1: 'Find', schT2: 'your time.', daysAria: 'Days of the week',
    schNote: '50-minute classes. Save your spot on WhatsApp. Fictional coaches for this demo page.',
    plK: 'Plans', plT1: 'No fine', plT2: 'print.', plSub: 'Pay month to month. No sign-up fee, no contract. Cancel anytime.',
    p1: 'Basic', perMonth: '/month', p1a: '2 classes per week', p1b: 'Mobility or functional', p1c: 'App to track your progress',
    p2: 'Unlimited', popular: 'Most popular', p2a: 'As many classes as you want', p2b: 'Strength, functional and mobility', p2c: 'Monthly fitness assessment', p2d: 'Open gym access',
    p3: 'Strength', p3a: '3 classes per week', p3b: '8-week strength program', p3c: 'Track your personal records',
    choose: 'I want it', personal: 'Personal training:', perSession: 'per session · 10-session pack: $3,000',
    galK: 'The box', galT1: 'This is where', galT2: 'we sweat.',
    g1: 'Man doing pull-ups on a bar, seen from behind', g2: 'Athlete doing a kettlebell Turkish get-up',
    g3: 'Tattooed man lifting two kettlebells from the floor', g4: 'Woman climbing onto a bar during a functional workout',
    g5: 'Dark training room with machines and linear ceiling lights', g6: 'Rack with barbells and weight plates',
    metK: 'How we train', metT1: 'Technique', metT2: 'first.',
    metAlt: 'Person getting ready to lift a loaded barbell from the floor',
    st1: 'Free assessment on day one to know your level.', st2: 'A plan with clear goals for the next 8 weeks.',
    st3: 'A coach in every class correcting your form.', st4: 'We measure your progress every month so you see results.',
    r1: '“In 3 months my squat went from 40 to 80 kilos without getting hurt. The coaches really correct you.”',
    r2: '“Truly small groups. I have never had to wait for a rack.”',
    revNote: 'Sample reviews for this demo page.',
    visK: 'Location', visT1: 'See you', visT2: 'at the box.',
    hw: 'Monday to Friday', hs: 'Saturday', hd: 'Sunday', hdv: 'Open gym',
    k1: 'Showers and lockers', k2: 'Parking', k3: 'Purified water',
    addr: 'Av. Huayacán, Cancún, Q. Roo', addrNote: 'Sample location for this demo page.',
    mapOpen: 'Get directions ↗', mapLoad: 'Show map',
    ctaT1: 'Your first class', ctaT2: 'is on us.', ctaWa: 'Book on WhatsApp',
    toTop: 'Norte Fuerza, back to top',
    demo: 'Sample website, designed by', demo2: 'Norte Fuerza is a fictional business.',
    photos: 'Photo credits (Unsplash)',
    waAria: 'Get a free class on WhatsApp', lbAria: 'Enlarged photo', close: 'Close',
    _title: 'Norte Fuerza — Strength & functional gym in Cancún',
    _desc: 'Norte Fuerza: strength, functional and mobility gym in Cancún. Small coached classes, class schedule, monthly plans and a free first class on WhatsApp. Sample website designed by Alexis Caamal.'
  };

  var doc = document.documentElement, lang = 'es', original = {}, now = cancunNow(), selectedDay = now.day;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function T() { return TXT[lang]; }
  function swap(attr, get, set) {
    document.querySelectorAll('[' + attr + ']').forEach(function (el, i) {
      var id = attr + i;
      if (!(id in original)) original[id] = get(el);
      var v = lang === 'en' ? EN[el.getAttribute(attr)] : original[id];
      if (v != null) set(el, v);
    });
  }

  function cancunNow() {
    try {
      var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Cancun', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      return { day: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p.weekday], h: (parseInt(p.hour, 10) % 24) + parseInt(p.minute, 10) / 60 };
    } catch (e) { var d = new Date(); return { day: d.getDay(), h: d.getHours() + d.getMinutes() / 60 }; }
  }
  function hhmm(h) { return h + ':00'; }

  /* ---------- Horario de clases ---------- */
  var daysBox = document.getElementById('days'), slots = document.getElementById('slots');
  function renderDays() {
    daysBox.innerHTML = '';
    ORDER.forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab');
      b.id = 'day-' + d;
      b.setAttribute('aria-selected', String(d === selectedDay));
      b.tabIndex = d === selectedDay ? 0 : -1;
      b.textContent = T().days[d];
      b.setAttribute('aria-label', T().daysLong[d]);
      if (d === now.day) { var s = document.createElement('span'); s.className = 'today-dot'; s.textContent = T().today; b.appendChild(s); }
      b.addEventListener('click', function () { selectedDay = d; renderDays(); renderSlots(); });
      b.addEventListener('keydown', function (e) {
        var i = ORDER.indexOf(d), n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!n) return;
        e.preventDefault();
        selectedDay = ORDER[(i + n + ORDER.length) % ORDER.length];
        renderDays(); renderSlots();
        document.getElementById('day-' + selectedDay).focus();
      });
      daysBox.appendChild(b);
    });
    slots.setAttribute('aria-labelledby', 'day-' + selectedDay);
    var sel = document.getElementById('day-' + selectedDay);
    if (daysBox.scrollWidth > daysBox.clientWidth) daysBox.scrollLeft = Math.max(0, sel.offsetLeft - daysBox.offsetLeft - 20);
  }
  function renderSlots() {
    var list = SCHEDULE[selectedDay];
    if (!list.length) { slots.innerHTML = '<p class="empty">' + T().noClasses + '</p>'; return; }
    var ul = document.createElement('ul');
    list.forEach(function (c) {
      var li = document.createElement('li');
      var t = document.createElement('time'); t.textContent = c[0];
      var b = document.createElement('b'); b.textContent = T()[c[1]];
      var s = document.createElement('span'); s.textContent = T().coach + c[2];
      li.appendChild(t); li.appendChild(b); li.appendChild(s); ul.appendChild(li);
    });
    slots.innerHTML = ''; slots.appendChild(ul);
  }

  function updateStatus() {
    now = cancunNow();
    var today = OPEN[now.day], msg, open = false;
    if (now.h >= today[0] && now.h < today[1]) { open = true; msg = T().open + hhmm(today[1]); }
    else if (now.h < today[0]) msg = T().closedLater + hhmm(today[0]);
    else msg = T().closedNext + hhmm(OPEN[(now.day + 1) % 7][0]);
    var el = document.getElementById('status');
    document.getElementById('status-text').textContent = msg;
    el.classList.toggle('open', open); el.hidden = false;
    document.querySelectorAll('.hours div').forEach(function (row) {
      row.classList.toggle('today', row.getAttribute('data-days').split(',').indexOf(String(now.day)) > -1);
      row.querySelector('dt').setAttribute('data-label', T().today);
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
    var btn = document.getElementById('lang'), s = btn.querySelectorAll('span');
    s[0].textContent = lang === 'en' ? 'EN' : 'ES';
    s[1].textContent = lang === 'en' ? 'ES' : 'EN';
    btn.setAttribute('aria-label', T().lang);
    var href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_MSG[lang]);
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = href; });
    updateStatus(); renderDays(); renderSlots();
  }
  document.getElementById('lang').addEventListener('click', function () {
    lang = lang === 'en' ? 'es' : 'en'; store(STORAGE_KEY, lang); applyLang();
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

  /* ---------- Animación al hacer scroll y contadores ---------- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countUp(el) {
    var to = +el.getAttribute('data-to'), start = null;
    if (reduce) return;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 900, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        x.target.classList.add('in');
        var c = x.target.querySelector('.count'); if (c) countUp(c);
        io.unobserve(x.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Mapa bajo demanda ---------- */
  document.getElementById('map-load').addEventListener('click', function () {
    var box = document.getElementById('map'), f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=Av.+Huayac%C3%A1n+Canc%C3%BAn&z=14&output=embed&hl=' + (lang === 'en' ? 'en' : 'es');
    f.title = T().mapTitle; f.loading = 'lazy';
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
