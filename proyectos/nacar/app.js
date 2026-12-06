/* Nácar — reserva de citas y detalles, sin librerías */
(function () {
  'use strict';

  var WA_NUMBER = '529985358145';
  var KEY_LANG = 'nacar-lang', KEY_SEL = 'nacar-servicios';
  var TZ = 'America/Cancun';
  // Horario por día de la semana (0 = domingo); null = cerrado. Horas en formato 24 h.
  var HOURS = { 0: [10, 15], 1: null, 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 20], 6: [10, 20] };
  var STAFF = ['Pao', 'Majo', 'Ale'];
  var DAYS_AHEAD = 12;

  var EN = {
    skip: 'Skip to booking', brandSub: 'Beauty studio',
    navServices: 'Services', navTeam: 'Team', navWork: 'Our work', navVisit: 'Visit us', navBook: 'Book now', openMenu: 'Open menu',
    heroK: 'Hair · Nails · Lashes · Facials',
    heroT1: 'Your moment', heroT2: 'to shine', heroT3: 'starts here.',
    heroSub: 'A calm studio in Cancún where we listen before we begin. Choose your service, your specialist and your time in one minute.',
    ctaBook: 'Book my appointment', ctaServices: 'See services & prices',
    heroAlt: 'Woman in profile with long, straight, glossy hair, wrapped in a white towel',
    nextSlot: 'Next available time',
    trustAria: 'Why Nácar', t1: 'Professional products', t2: 'Sterilized tools', t3: 'Cards accepted', t4: 'Parking',
    srvK: 'Services & prices', srvT1: 'Choose what', srvT2: 'you want to treat',
    srvSub: 'Tap “Add” on one or more services, then choose your time. Prices in Mexican pesos; long color services may vary with your hair.',
    catHair: 'Hair', catNails: 'Nails', catLash: 'Lashes & brows', catFace: 'Facials & makeup', add: 'Add', from: 'from',
    catHairAlt: 'Woman seen from behind showing long hair with light brown balayage',
    catNailsAlt: 'Hand with a French manicure holding a small flower',
    catLashAlt: 'Close-up of an eye with long, defined lashes',
    catFaceAlt: 'Relaxed woman receiving a facial treatment with her eyes closed',
    sCorte: 'Haircut & blow-dry', sTinte: 'All-over color', sBalayage: 'Balayage', sHidra: 'Hydrating treatment',
    sGel: 'Gel manicure', sPedi: 'Spa pedicure', sAcri: 'Acrylic nails', sDiseno: 'Nail art',
    sLifting: 'Lash lift', sExt: 'Classic lash extensions', sCejas: 'Brow shaping', sLaminado: 'Brow lamination',
    sLimpieza: 'Deep cleansing facial', sFacialHidra: 'Hydrating facial', sMaquillaje: 'Event makeup',
    packsK: 'Packages', packsT1: 'For a', packsT2: 'special day',
    serumAlt: 'Amber glass dropper bottle on a wooden pedestal with palm leaf shadows',
    pkNovia: 'Radiant bride', pkNoviaD: 'Hair trial and styling, long-wear makeup and gel manicure.',
    pkReset: 'Total reset', pkResetD: 'Hydrating facial, lash lift and gel manicure. You save $170.',
    pkMama: 'Mom & daughter', pkMamaD: 'Two gel manicures and two brow shapings, in chairs side by side.',
    teamK: 'Our team', teamT1: 'Hands that', teamT2: 'really listen',
    paoD: 'Cut, color and balayage', majoD: 'Gel, acrylic and nail art', aleD: 'Lashes, brows and facials',
    paoAlt: 'Stylist blow-drying and shaping a client’s hair with a round brush',
    majoAlt: 'Manicurist filing a client’s nails', aleAlt: 'Specialist applying lash extensions to a reclining client',
    teamNote: 'Fictional specialists for this demo page.',
    bookK: 'Online booking', bookT1: 'Save your', bookT2: 'spot',
    bookSub: 'Choose in 4 steps and confirm on WhatsApp. We’ll reply to confirm your appointment.',
    st1: 'Your services', st2: 'With whom?', st3: 'Which day?', st4: 'What time?',
    emptySvc: 'You haven’t chosen any services yet.', emptyLink: 'See services ↑',
    anyStaff: 'Whoever is available', daysAria: 'Appointment day', slotsAria: 'Appointment time', nameL: 'Your name',
    sumT: 'Appointment summary', sumSvc: 'Services', sumWith: 'With', sumWhen: 'When', sumDur: 'Duration',
    total: 'Estimated total', confirm: 'Confirm on WhatsApp',
    sumNote: 'Sample website: the booking goes to Alexis Caamal, the designer, not to a real salon. Booked times are simulated.',
    workK: 'Recent work', workT1: 'Details that', workT2: 'get noticed',
    g1: 'Ash blonde hair with soft waves, seen from behind', g2: 'Delicate nude and gold nail art holding a sprig',
    g3: 'Mauve, white and silver glitter nails', g4: 'Stylist curling brown hair with a curling iron',
    g5: 'Makeup artist applying blush to a client in a white robe', g6: 'Gentle facial massage with hands on a client’s face',
    revK: 'Reviews', revT1: 'What they', revT2: 'tell us', revNote: 'Sample reviews for this demo page.', stars5: '5 out of 5 stars',
    r1: '“Pao understood exactly the tone I wanted. My balayage looks natural and luminous.”',
    r2: '“I booked on the website at 11 pm and had my spot the next day. So practical.”',
    faqK: 'FAQ', faqT1: 'Before', faqT2: 'your visit',
    q1: 'Do I need to pay a deposit?', a1: 'Only for services over 2 hours (balayage, extensions and packages): a $200 deposit deducted from the total.',
    q2: 'What if I need to reschedule?', a2: 'Let us know on WhatsApp 24 hours ahead and we’ll move it at no cost.',
    q3: 'How long does a gel manicure last?', a3: '2 to 3 weeks with the care tips we give you at the end.',
    q4: 'Do you serve men and kids?', a4: 'Yes. We do men’s cuts, brow shaping and manicures for all ages.',
    q5: 'Can I walk in?', a5: 'Yes, if there’s room. With an appointment we guarantee your time and your specialist.',
    studioAlt: 'Bright studio interior with a styling chair, oval mirror and a stylist working on a client',
    visitK: 'Visit us', visitT1: 'We’ll be waiting', visitT2: 'with coffee',
    hMon: 'Monday', hWeek: 'Tuesday to Saturday', hSun: 'Sunday', closed: 'Closed',
    addr: 'Av. Bonampak, Cancún, Q. Roo', addrNote: 'Sample location for this demo page.',
    mapLoad: 'Show map', mapOpen: 'Open in Google Maps ↗',
    toTop: 'Nácar, back to top', demo: 'Sample website, designed by', demo2: 'Nácar is a fictional business.',
    photos: 'Photo credits (Unsplash)', bbLabel: 'Choose a time', waAria: 'Message us on WhatsApp',
    lbAria: 'Enlarged photo', close: 'Close',
    _title: 'Nácar — Beauty studio in Cancún · Hair, nails, lashes & facials',
    _desc: 'Nácar, a beauty studio in Cancún: cuts, color and balayage, gel nails, lashes, brows and facials. Clear prices and online booking with day and time on WhatsApp. Sample website designed by Alexis Caamal.'
  };
  var TXT = {
    es: {
      locale: 'es-MX', today: 'Hoy', tomorrow: 'Mañana', closedDay: 'Cerrado', any: 'Quien esté disponible',
      remove: 'Quitar', pickDay: 'Elige un día para ver horarios.', noFit: 'Ese día ya no hay espacio para esta duración. Prueba otro día o especialista.',
      slotsFree: ' horarios disponibles', missSvc: 'Agrega al menos un servicio', missDay: 'elige un día', missSlot: 'elige una hora', and: ' y ',
      lang: 'Switch to English', mapTitle: 'Mapa: Av. Bonampak, Cancún', hello: 'Hola Alexis, vi la página de ejemplo de Nácar y quiero una así para mi negocio.',
      waIntro: 'Hola Alexis, estoy probando la página de ejemplo de Nácar y quiero una así para mi negocio. Esta es la cita de prueba:',
      waSvc: 'Servicios', waWith: 'Con', waWhen: 'Día y hora', waDur: 'Duración', waTotal: 'Total estimado', waName: 'Nombre', todayL: 'HOY'
    },
    en: {
      locale: 'en-US', today: 'Today', tomorrow: 'Tomorrow', closedDay: 'Closed', any: 'Whoever is available',
      remove: 'Remove', pickDay: 'Choose a day to see times.', noFit: 'No room left that day for this duration. Try another day or specialist.',
      slotsFree: ' times available', missSvc: 'Add at least one service', missDay: 'choose a day', missSlot: 'choose a time', and: ' and ',
      lang: 'Cambiar a español', mapTitle: 'Map: Av. Bonampak, Cancún', hello: 'Hi Alexis, I saw the Nácar sample website and I would like one like it for my business.',
      waIntro: 'Hi Alexis, I’m testing the Nácar sample website and I would like one like it for my business. Here is the test booking:',
      waSvc: 'Services', waWith: 'With', waWhen: 'Day & time', waDur: 'Duration', waTotal: 'Estimated total', waName: 'Name', todayL: 'TODAY'
    }
  };

  var doc = document.documentElement, lang = 'es', original = {};
  var selected = [], state = { day: null, slot: null };
  function T(k) { return TXT[lang][k]; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function wa(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }
  function dur(min) { var h = Math.floor(min / 60), m = min % 60; return (h ? h + ' h' : '') + (h && m ? ' ' : '') + (m ? m + ' min' : ''); }
  function fmtTime(mins) { var h = Math.floor(mins / 60), m = mins % 60; return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + (h < 12 ? ' am' : ' pm'); }

  /* ---------- Fecha y hora de Cancún ---------- */
  function cancunNow() {
    try {
      var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: false })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      return { y: +p.year, mo: +p.month, d: +p.day, mins: (+p.hour % 24) * 60 + (+p.minute) };
    } catch (e) { var n = new Date(); return { y: n.getFullYear(), mo: n.getMonth() + 1, d: n.getDate(), mins: n.getHours() * 60 + n.getMinutes() }; }
  }
  var NOW = cancunNow();
  // Días calendario como fechas UTC a mediodía (evita saltos por zona horaria).
  function dayAt(offset) { return new Date(Date.UTC(NOW.y, NOW.mo - 1, NOW.d + offset, 12)); }
  function key(d) { return d.toISOString().slice(0, 10); }
  function fmtDay(d, opts) { return new Intl.DateTimeFormat(T('locale'), Object.assign({ timeZone: 'UTC' }, opts)).format(d); }

  /* ---------- Horarios ocupados simulados (siempre iguales para el mismo día) ---------- */
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16;  // mezcla final
    return (h >>> 0) % 100;
  }
  // Cada bloque de 30 min tiene ~18% de probabilidad de estar ocupado: agenda llena pero con huecos.
  function busy(dayKey, who, start, length) {
    for (var t = start; t < start + length; t += 30) if (hash(dayKey + '|' + who + '|' + t) < 18) return true;
    return false;
  }
  function freeSlots(d, staff, length) {
    var hrs = HOURS[d.getUTCDay()], out = [];
    if (!hrs) return out;
    var offset = Math.round((d - dayAt(0)) / 864e5);
    for (var t = hrs[0] * 60; t + length <= hrs[1] * 60; t += 30) {
      if (offset === 0 && t < NOW.mins + 60) continue;   // hoy: al menos 1 hora de anticipación
      var who = staff === 'any' ? STAFF : [staff];
      var free = who.some(function (s) { return !busy(key(d), s, t, length); });
      out.push({ t: t, free: free });
    }
    return out;
  }

  /* ---------- Servicios ---------- */
  var svcEls = Array.prototype.slice.call(document.querySelectorAll('.svc'));
  function svcById(id) { return svcEls.filter(function (el) { return el.dataset.id === id; })[0]; }
  function svcName(el) { return el.querySelector('.svc-name').textContent.trim(); }
  function totals() {
    return selected.reduce(function (a, id) { var el = svcById(id); a.price += +el.dataset.price; a.min += +el.dataset.min; return a; }, { price: 0, min: 0 });
  }
  function toggle(id) {
    var i = selected.indexOf(id);
    if (i > -1) selected.splice(i, 1); else selected.push(id);
    store(KEY_SEL, JSON.stringify(selected));
    state.slot = null;
    renderAll();
  }
  svcEls.forEach(function (el) {
    el.querySelector('.add').addEventListener('click', function () { toggle(el.dataset.id); });
  });

  /* ---------- Render de la reserva ---------- */
  var daysBox = document.getElementById('days'), slotsBox = document.getElementById('slots');
  function staffValue() { return document.querySelector('input[name=staff]:checked').value; }

  function renderPicked() {
    var ul = document.getElementById('picked');
    ul.innerHTML = '';
    selected.forEach(function (id) {
      var el = svcById(id), li = document.createElement('li'), b = document.createElement('button');
      li.appendChild(document.createTextNode(svcName(el)));
      b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', T('remove') + ': ' + svcName(el));
      b.addEventListener('click', function () { toggle(id); });
      li.appendChild(b); ul.appendChild(li);
    });
    document.getElementById('picked-empty').hidden = selected.length > 0;
    svcEls.forEach(function (el) { el.querySelector('.add').setAttribute('aria-pressed', String(selected.indexOf(el.dataset.id) > -1)); });
  }

  function renderDays() {
    daysBox.innerHTML = '';
    for (var i = 0; i < DAYS_AHEAD; i++) {
      var d = dayAt(i), k = key(d), closed = !HOURS[d.getUTCDay()];
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'day'; b.setAttribute('role', 'radio'); b.dataset.key = k;
      b.setAttribute('aria-checked', String(state.day === k));
      var top = i === 0 ? T('today') : i === 1 ? T('tomorrow') : fmtDay(d, { weekday: 'short' }).replace('.', '');
      b.innerHTML = '<span></span><b></b><span></span>';
      b.children[0].textContent = top;
      b.children[1].textContent = d.getUTCDate();
      b.children[2].textContent = closed ? T('closedDay') : fmtDay(d, { month: 'short' }).replace('.', '');
      b.setAttribute('aria-label', fmtDay(d, { weekday: 'long', day: 'numeric', month: 'long' }) + (closed ? ' — ' + T('closedDay') : ''));
      if (closed) b.disabled = true;
      b.addEventListener('click', function () { state.day = this.dataset.key; state.slot = null; renderDays(); renderSlots(); renderSummary(); });
      daysBox.appendChild(b);
    }
  }

  function renderSlots() {
    slotsBox.innerHTML = '';
    var hint = document.getElementById('slot-hint');
    if (!state.day) { hint.textContent = T('pickDay'); return; }
    var d = new Date(state.day + 'T12:00:00Z'), length = Math.max(totals().min, 30);
    var list = freeSlots(d, staffValue(), length), nFree = 0;
    list.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'slot'; b.setAttribute('role', 'radio');
      b.textContent = fmtTime(s.t); b.dataset.t = s.t;
      b.setAttribute('aria-checked', String(state.slot === s.t));
      if (!s.free) b.disabled = true; else nFree++;
      b.addEventListener('click', function () { state.slot = +this.dataset.t; renderSlots(); renderSummary(); });
      slotsBox.appendChild(b);
    });
    hint.textContent = nFree ? nFree + T('slotsFree') : T('noFit');
  }

  function whenText() {
    if (!state.day || state.slot == null) return '';
    var d = new Date(state.day + 'T12:00:00Z');
    return fmtDay(d, { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + fmtTime(state.slot);
  }

  function renderSummary() {
    var tt = totals(), staff = staffValue();
    document.getElementById('sum-svc').textContent = selected.length ? selected.map(function (id) { return svcName(svcById(id)); }).join(', ') : '—';
    document.getElementById('sum-staff').textContent = staff === 'any' ? T('any') : staff;
    document.getElementById('sum-when').textContent = whenText() || '—';
    document.getElementById('sum-dur').textContent = tt.min ? dur(tt.min) : '—';
    document.getElementById('sum-total').textContent = money(tt.price);

    var miss = [];
    if (!selected.length) miss.push(T('missSvc'));
    if (!state.day) miss.push(T('missDay'));
    else if (state.slot == null) miss.push(T('missSlot'));
    var ok = !miss.length, btn = document.getElementById('confirm');
    btn.classList.toggle('is-disabled', !ok);
    btn.setAttribute('aria-disabled', String(!ok));
    if (ok) {
      var name = document.getElementById('cust-name').value.trim();
      var lines = [T('waIntro'), '',
        T('waSvc') + ': ' + selected.map(function (id) { return svcName(svcById(id)); }).join(', '),
        T('waWith') + ': ' + (staff === 'any' ? T('any') : staff),
        T('waWhen') + ': ' + whenText(),
        T('waDur') + ': ' + dur(tt.min),
        T('waTotal') + ': ' + money(tt.price)];
      if (name) lines.push(T('waName') + ': ' + name);
      btn.href = wa(lines.join('\n')); btn.target = '_blank'; btn.rel = 'noopener noreferrer';
      document.getElementById('sum-missing').textContent = '';
    } else {
      btn.href = '#reserva'; btn.removeAttribute('target');
      var m = miss.join(T('and'));
      document.getElementById('sum-missing').textContent = m.charAt(0).toUpperCase() + m.slice(1) + '.';
    }

    var bar = document.getElementById('bookbar');
    document.getElementById('bb-count').textContent = selected.length;
    document.getElementById('bb-total').textContent = money(tt.price);
    bar.hidden = !selected.length || bookingVisible;
  }
  document.getElementById('confirm').addEventListener('click', function (e) {
    if (this.getAttribute('aria-disabled') === 'true') e.preventDefault();
  });
  document.getElementById('staff').addEventListener('change', function () { state.slot = null; renderSlots(); renderSummary(); });
  document.getElementById('cust-name').addEventListener('input', renderSummary);

  function renderNextSlot() {
    for (var i = 0; i < DAYS_AHEAD; i++) {
      var d = dayAt(i), list = freeSlots(d, 'any', 60);
      for (var j = 0; j < list.length; j++) if (list[j].free) {
        var label = i === 0 ? T('today') : i === 1 ? T('tomorrow') : fmtDay(d, { weekday: 'long', day: 'numeric' });
        document.getElementById('next-slot-text').textContent = label + ' · ' + fmtTime(list[j].t);
        document.getElementById('next-slot').hidden = false;
        return;
      }
    }
  }

  function renderHours() {
    var dow = dayAt(0).getUTCDay();
    document.querySelectorAll('.hours div').forEach(function (row) {
      row.classList.toggle('today', row.getAttribute('data-days').split(',').indexOf(String(dow)) > -1);
      row.querySelector('dt').setAttribute('data-label', T('todayL'));
    });
  }

  function renderAll() { renderPicked(); renderDays(); renderSlots(); renderSummary(); }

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
    var btn = document.getElementById('lang'), s = btn.querySelectorAll('span');
    s[0].textContent = lang === 'en' ? 'EN' : 'ES'; s[1].textContent = lang === 'en' ? 'ES' : 'EN';
    btn.setAttribute('aria-label', T('lang'));
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = wa(T('hello')); });
    renderAll(); renderNextSlot(); renderHours();
  }
  document.getElementById('lang').addEventListener('click', function () { lang = lang === 'en' ? 'es' : 'en'; store(KEY_LANG, lang); applyLang(); });

  /* ---------- Menú, encabezado y animaciones ---------- */
  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () { var o = !nav.classList.contains('open'); nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', String(o)); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  var header = document.querySelector('.header'), ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { header.classList.toggle('scrolled', window.scrollY > 8); ticking = false; });
  }, { passive: true });

  var bookingVisible = false;
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    new IntersectionObserver(function (en) {
      bookingVisible = en[0].isIntersecting;
      document.getElementById('bookbar').hidden = !selected.length || bookingVisible;
    }).observe(document.getElementById('reserva'));
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Mapa y galería ---------- */
  document.getElementById('map-load').addEventListener('click', function () {
    var box = document.getElementById('map'), f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=Av.+Bonampak+Canc%C3%BAn&z=14&output=embed&hl=' + (lang === 'en' ? 'en' : 'es');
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

  /* ---------- Inicio ---------- */
  try {
    var saved = JSON.parse(store(KEY_SEL) || '[]');
    if (Array.isArray(saved)) selected = saved.filter(function (id, i) { return typeof id === 'string' && svcById(id) && saved.indexOf(id) === i; });
  } catch (e) { selected = []; }
  var savedLang = store(KEY_LANG);
  lang = savedLang === 'en' || savedLang === 'es' ? savedLang : ((navigator.language || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'es');
  applyLang();
})();
