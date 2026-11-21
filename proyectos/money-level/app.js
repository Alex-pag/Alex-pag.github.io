'use strict';
/* MONEY LEVEL · versión Android
   Reglas de ahorro/niveles portadas de money_level/finance.py.
   El formato de datos es el mismo que la copia de seguridad JSON de la versión de escritorio. */

const VERSION = 'v2.0.0';
const DEFAULT_GOALS = [100, 200, 400, 800, 1000, 2000, 4000, 8000, 10000, 15000, 20000];
const LEVEL_NAMES = ['Novato', 'Ahorrador', 'Ahorrador Pro', 'Estratega', 'Inversionista', 'Experto',
  'Maestro del ahorro', 'Leyenda', 'Gran Maestro', 'Mítico', 'Inmortal', 'Dios del ahorro'];
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const CURRENCIES = ['MXN', 'USD', 'EUR', 'COP', 'ARS', 'CLP', 'PEN', 'GTQ'];
const C = { cyan: '#19e3ff', purple: '#9b5cff', violet: '#c77dff', pink: '#ff4fa3', green: '#2ef2a0', gold: '#ffc94a', orange: '#ff8a4c', muted: '#9aa3c7', dim: '#5b6390' };
const native = window.Android || null;

/* ====================== Iconos ====================== */
const ICONS = {
  gamepad: '<path d="M7 7h10a5 5 0 0 1 4.9 6l-.6 3a2.5 2.5 0 0 1-4.3 1.2L15 15H9l-2 2.2A2.5 2.5 0 0 1 2.7 16l-.6-3A5 5 0 0 1 7 7z"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="10.6" r=".9" fill="currentColor"/><circle cx="18.2" cy="13" r=".9" fill="currentColor"/>',
  dash: '<rect x="3" y="3" width="18" height="18" rx="4.5"/><path d="M7 15l3-3.8 3 2.6 4-5.6"/>',
  list: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/>',
  bars: '<rect x="4" y="12" width="4" height="8" rx="1.4"/><rect x="10" y="5" width="4" height="15" rx="1.4"/><rect x="16" y="9" width="4" height="11" rx="1.4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  play: '<path d="M8 5.5l10.5 6.5L8 18.5z" fill="currentColor"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  tri: '<path d="M12 6l7 11H5z" fill="currentColor" stroke="none"/>',
  trid: '<path d="M12 18L5 7h14z" fill="currentColor" stroke="none"/>',
  wallet: '<path d="M4 7.5h15a1.5 1.5 0 0 1 1.5 1.5v9.5A1.5 1.5 0 0 1 19 20H6a2 2 0 0 1-2-2V7.5z"/><path d="M4 7.5L15 4v3.5"/><path d="M15.5 13.8h2"/>',
  trophy: '<path d="M8 4h8v5.5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5a3 3 0 0 0 3.2 4M16 6h3a3 3 0 0 1-3.2 4M12 13.5V17M8 20.5h8M9.5 17h5v3.5h-5z"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  adjust: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>',
  vibrate: '<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.5 9v6M19.5 9v6"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M14.6 9.4c-.5-.9-1.5-1.4-2.6-1.4-1.5 0-2.6.8-2.6 2s1 1.7 2.6 2 2.6.8 2.6 2-1.1 2-2.6 2c-1.1 0-2.1-.5-2.6-1.4M12 6.5V8M12 16v1.5"/>',
  map: '<path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5L9 4zM9 4v13.5M15 6.5V20"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4.5v4h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  flame: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.5-5.5 3.6-8.3.4 1.6 1.2 2.6 2.2 3.2.4-2.6 1.8-4.7 3.7-6.2-.2 2.8.9 4.6 2.3 6.3 1.1 1.4 1.7 3 1.7 5 0 3.6-3.1 6.2-7 6.2z"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".9" fill="currentColor"/>',
};
const ic = (name) => `<svg class="ic" viewBox="0 0 24 24">${ICONS[name] || ''}</svg>`;
let uid = 0;

function shieldSVG(gold) {
  const id = 'sh' + (++uid);
  const [c1, c2, edge] = gold ? ['#fff0b0', '#ff9d2e', '#ffe17a'] : ['#c4a6ff', '#4b22c9', '#8ff5ff'];
  return `<svg viewBox="0 0 100 110"><defs>
    <linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
    <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${gold ? '#5a2a10' : '#2c1f78'}"/><stop offset="1" stop-color="${gold ? '#2a1206' : '#110b38'}"/></linearGradient>
    <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${gold ? '#ffd56b' : '#bdf6ff'}"/></linearGradient></defs>
    <path d="M50 4 L92 18 V52 C92 80 72 97 50 106 C28 97 8 80 8 52 V18 Z" fill="url(#${id}a)" stroke="${edge}" stroke-width="3"/>
    <path d="M50 15 L82 26 V53 C82 74 67 88 50 95 C33 88 18 74 18 53 V26 Z" fill="url(#${id}b)" stroke="rgba(255,255,255,.28)" stroke-width="1.5"/>
    <path d="M50 30 L56.17 46.51 L73.78 47.27 L59.99 58.24 L64.69 75.23 L50 65.5 L35.31 75.23 L40.01 58.24 L26.22 47.27 L43.83 46.51 Z" fill="url(#${id}c)" stroke="${edge}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M12 21 L50 8 V14 L17 25 Z" fill="rgba(255,255,255,.3)"/></svg>`;
}

function coinsSVG() {
  const id = 'cn' + (++uid);
  let s = `<svg viewBox="0 0 100 74"><defs>
    <linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#a5620f"/><stop offset=".45" stop-color="#ffcf55"/><stop offset="1" stop-color="#b8730f"/></linearGradient>
    <linearGradient id="${id}t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4b8"/><stop offset=".6" stop-color="#ffc83d"/><stop offset="1" stop-color="#e69a1a"/></linearGradient></defs>`;
  for (const [cx, n] of [[24, 5], [76, 4], [50, 8]]) {
    for (let i = 0; i < n; i++) {
      const y = 64 - i * 6;
      s += `<ellipse cx="${cx}" cy="${y + 3}" rx="15" ry="5.6" fill="#8a4f0a"/>
        <rect x="${cx - 15}" y="${y}" width="30" height="3" fill="url(#${id}s)"/>
        <ellipse cx="${cx}" cy="${y}" rx="15" ry="5.6" fill="url(#${id}t)" stroke="#b36d10" stroke-width=".7"/>`;
    }
    const top = 64 - (n - 1) * 6;
    s += `<ellipse cx="${cx}" cy="${top}" rx="9.5" ry="3.4" fill="none" stroke="#c98418" stroke-width="1"/>`;
  }
  s += '<path d="M88 14l1.4 3.6 3.6 1.4-3.6 1.4L88 24l-1.4-3.6-3.6-1.4 3.6-1.4z" fill="#fff"/><path d="M10 26l1 2.4 2.4 1-2.4 1L10 33l-1-2.4-2.4-1 2.4-1z" fill="#ffe9a0"/></svg>';
  return s;
}

const MASCOT = [
  '...kk.........kk....', '..kppk.......kppk...', '..kpbbkhhhhhkbbpk...', '.hhkbbbbbbbbbbbkhh..',
  'hHHkbbbbbbbbbbbkHHh.', 'hHHkbbeebbbbeebkHHh.', 'hHHkbbeebbbbeebkHHh.', '.hhkbbbbbmmbbbbkhh..',
  '..kkbrbbbbbbbbrbkk..', '...kkbbbbbbbbbbkk...', '....kbbbbbbbbbbk....', '...kbbbllbbllbbbk...',
  '...kbbbbbbbbbbbbkttt', '...kbbbbbbbbbbbbk..t', '...kblllbkkblllbk.t.', '...kkkkkk..kkkkkk...'];
const MASCOT_COLORS = { k: '#8a63ff', b: '#1c1850', p: '#ff4fa3', h: '#9b5cff', H: '#ff6fd0', e: '#19e3ff', m: '#ff4fa3', r: '#ff4fa3', l: '#3a2f8f', t: '#19e3ff' };
let mascotCache = '';
function mascotSVG() {
  if (mascotCache) return mascotCache;
  const id = 'ms' + (++uid);
  let s = `<svg viewBox="-2.5 -1 25 20" shape-rendering="crispEdges"><defs><linearGradient id="${id}" x1="0" x2="1">
    <stop offset="0" stop-color="${C.purple}"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient></defs>
    <path d="M1 7 C-1.5 13 6 17.5 14 16.8" fill="none" stroke="rgba(25,227,255,.25)" stroke-width=".8" shape-rendering="auto"/>
    <path d="M1 7 C-1.5 13 6 17.5 14 16.8" fill="none" stroke="url(#${id})" stroke-width=".3" shape-rendering="auto"/>`;
  MASCOT.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === 'k' || ch === 'h') s += `<rect x="${x - .25}" y="${y - .25}" width="1.5" height="1.5" fill="rgba(155,92,255,.18)"/>`;
  }));
  MASCOT.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '.') return;
    const cls = ch === 'e' ? (y === 5 ? ' class="e5"' : ' class="e6"') : '';
    s += `<rect${cls} x="${x}" y="${y}" width="1.04" height="1.04" fill="${MASCOT_COLORS[ch]}"/>`;
  }));
  s += '<rect class="shine" x="6" y="5" width=".5" height=".5" fill="#fff"/><rect class="shine" x="12" y="5" width=".5" height=".5" fill="#fff"/></svg>';
  mascotCache = s;
  return s;
}
const mascot = () => `<div class="mascot">${mascotSVG()}</div>`;

/* ====================== Formato ====================== */
const r2 = (v) => Math.round((+v + Number.EPSILON) * 100) / 100;
const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cur = () => S.settings.currency || 'MXN';

function fmt(v) {
  const [i, d] = Math.abs(v).toFixed(2).split('.');
  return `$${i.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}.${d}`;
}
function money(v, opts = {}) {
  v = +v || 0;
  const sign = opts.sign ? (v > 0 ? '+' : v < 0 ? '−' : '') : (v < 0 ? '−' : '');
  const text = sign + fmt(v);
  return opts.cur === false ? text : `${text} ${cur()}`;
}
function moneyShort(v) {
  const a = Math.abs(v), s = v < 0 ? '−' : '';
  if (a >= 1e6) return `${s}$${(a / 1e6).toFixed(1)}M`;
  if (a >= 1e4) return `${s}$${Math.round(a / 1000)}k`;
  if (a >= 1000) return `${s}$${(a / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return `${s}$${Math.round(a)}`;
}
const levelName = (lvl) => LEVEL_NAMES[Math.max(0, Math.min(lvl - 1, LEVEL_NAMES.length - 1))];

function nowIso() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function parseIso(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/.exec(String(s || ''));
  return m ? new Date(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) : null;
}
const dayStart = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const dkey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function dayLabel(d) {
  const t = dayStart(new Date()), x = dayStart(d);
  if (+x === +t) return 'Hoy';
  if (+x === +addDays(t, -1)) return 'Ayer';
  return `${x.getDate()} ${MONTHS[x.getMonth()]}${x.getFullYear() !== t.getFullYear() ? ' ' + x.getFullYear() : ''}`;
}
function friendly(s) {
  const d = parseIso(s);
  return d ? `${dayLabel(d)}, ${pad(d.getHours())}:${pad(d.getMinutes())}` : String(s);
}
function parseAmount(text) {
  let t = String(text || '').trim().replace(/[\s$]/g, '');
  if (t.includes(',') && !t.includes('.')) t = t.replace(',', '.');
  t = t.replace(/,/g, '');
  if (!/^\d*\.?\d*$/.test(t) || t === '' || t === '.') return NaN;
  return r2(parseFloat(t));
}

/* ====================== Estado y persistencia ====================== */
let S;
const ui = { page: 'home', period: 30, statsPeriod: 30, filter: 'all', query: '', shownBalance: null, lastRatio: 0 };

function blankState() {
  return { version: 1, balance: 0, settings: { currency: 'MXN', animations: true, vibration: true, sound: false },
    goals: [...DEFAULT_GOALS], achievements: [], achievementDates: {}, movements: [], nextId: 1 };
}

function validGoals(goals) {
  return goals.length > 0 && goals.every((g, i) => isFinite(g) && g > 0 && (i === 0 || g > goals[i - 1]));
}

/** Valida y normaliza datos propios o una copia de seguridad de la versión de escritorio. */
function normalize(d) {
  if (!d || typeof d !== 'object') throw new Error('El archivo no es una copia de Money Level.');
  const balance = r2(+d.balance);
  if (!isFinite(balance)) throw new Error('El archivo no es una copia de Money Level.');
  if (balance < 0) throw new Error('El saldo no puede ser negativo.');
  const goals = (Array.isArray(d.goals) ? d.goals : []).map((g) => r2(+g));
  if (!validGoals(goals)) throw new Error('Las metas del archivo no son válidas.');
  let maxId = 0;
  const movements = (Array.isArray(d.movements) ? d.movements : []).map((m) => {
    const id = Math.floor(+m.id) || 0;
    maxId = Math.max(maxId, id);
    return { id, kind: ['Ingreso', 'Gasto', 'Ajuste'].includes(m.kind) ? m.kind : 'Ajuste', amount: r2(+m.amount || 0),
      description: String(m.description || '').slice(0, 120), created_at: String(m.created_at || nowIso()) };
  });
  movements.forEach((m) => { if (!m.id) m.id = ++maxId; });
  movements.sort((a, b) => b.id - a.id);
  const achievements = [...new Set((Array.isArray(d.achievements) ? d.achievements : []).map(Number).filter(isFinite))];
  const dates = {};
  achievements.forEach((g) => { dates[g] = (d.achievementDates && d.achievementDates[g]) || 'importado'; });
  const st = d.settings || {};
  return { version: 1, balance, goals, achievements, achievementDates: dates, movements,
    nextId: Math.max(+d.nextId || 0, maxId + 1),
    settings: { currency: CURRENCIES.includes(st.currency) ? st.currency : String(st.currency || 'MXN').slice(0, 5),
      animations: st.animations !== false, vibration: st.vibration !== false, sound: !!st.sound } };
}

function load() {
  let raw = '';
  try { raw = native ? native.load() : (localStorage.getItem('money_level') || ''); } catch (e) { raw = ''; }
  try { S = raw ? normalize(JSON.parse(raw)) : blankState(); } catch (e) { S = blankState(); }
}
function persist() {
  const json = JSON.stringify(S);
  try { if (native) native.save(json); else localStorage.setItem('money_level', json); } catch (e) { toast('No se pudo guardar', C.pink, 'info'); }
}
function exportData() {
  return { version: 1, balance: S.balance, settings: { ...S.settings }, goals: [...S.goals], achievements: [...S.achievements],
    achievementDates: { ...S.achievementDates }, movements: S.movements.map((m) => ({ ...m })), nextId: S.nextId };
}

/* ====================== Reglas (finance.py) ====================== */
const delta = (m) => (m.kind === 'Gasto' ? -m.amount : m.amount);

function addMovement(kind, amount, description) {
  S.movements.unshift({ id: S.nextId++, kind, amount: r2(amount), description: description || '', created_at: nowIso() });
}
function unlock() {
  const out = [];
  for (const g of S.goals) {
    if (g <= S.balance && !S.achievements.includes(g)) {
      S.achievements.push(g); S.achievementDates[g] = nowIso(); out.push(g);
    }
  }
  return out;
}
function apply(kind, amount, description) {
  amount = r2(amount);
  if (!(amount > 0)) throw new Error('Ingresa una cantidad mayor que cero.');
  const next = r2(S.balance + (kind === 'Ingreso' ? amount : -amount));
  if (next < 0) throw new Error('El saldo no puede ser negativo.');
  S.balance = next;
  addMovement(kind, amount, description);
  const unlocked = unlock();
  persist();
  return unlocked;
}
function setBalance(value, description) {
  value = r2(value);
  if (!(value >= 0)) throw new Error('El saldo no puede ser negativo.');
  const diff = r2(value - S.balance);
  if (diff) addMovement('Ajuste', diff, description || 'Ajuste manual');
  S.balance = value;
  const unlocked = unlock();
  persist();
  return unlocked;
}
function progressFor(balance) {
  const goals = S.goals;
  let i = goals.findIndex((g) => g > balance);
  if (i < 0) i = goals.length;
  if (i === goals.length) return { level: i + 1, index: i, goal: null, previous: goals[goals.length - 1] || 0, ratio: 1, remaining: 0, finished: true };
  const previous = i ? goals[i - 1] : 0, goal = goals[i];
  return { level: i + 1, index: i, goal, previous, ratio: Math.max(0, Math.min(1, (balance - previous) / Math.max(goal - previous, .01))), remaining: Math.max(0, goal - balance), finished: false };
}
const progress = () => progressFor(S.balance);

/* ====================== Series y estadísticas ====================== */
function series(days) {
  if (!S.movements.length) return [];
  const daily = new Map();
  for (const m of S.movements) {
    const d = parseIso(m.created_at);
    if (d) daily.set(dkey(d), (daily.get(dkey(d)) || 0) + delta(m));
  }
  const today = dayStart(new Date());
  let start;
  if (days == null) {
    let first = today;
    for (const k of daily.keys()) { const d = parseIso(k); if (d < first) first = d; }
    start = addDays(first, -1);
  } else start = addDays(today, -(days - 1));
  let after = 0, within = 0;
  for (const [k, v] of daily) {
    const d = parseIso(k);
    if (d > today) after += v; else if (d > start) within += v;
  }
  let running = S.balance - after - within;
  const pts = [], span = Math.round((today - start) / 864e5);
  for (let i = 0; i <= span; i++) {
    const d = addDays(start, i);
    if (i > 0) running += daily.get(dkey(d)) || 0;
    pts.push({ label: `${d.getDate()} ${MONTHS[d.getMonth()]}`, v: r2(running) });
  }
  return pts;
}
function sums(days) {
  const from = days == null ? null : addDays(dayStart(new Date()), -(days - 1));
  const r = { inc: 0, exp: 0, count: 0, maxIn: 0, maxOut: 0, first: null };
  for (const m of S.movements) {
    const d = parseIso(m.created_at);
    if (!d || (from && d < from)) continue;
    r.count++;
    if (!r.first || d < r.first) r.first = d;
    if (m.kind === 'Ingreso') { r.inc += m.amount; r.maxIn = Math.max(r.maxIn, m.amount); }
    if (m.kind === 'Gasto') { r.exp += m.amount; r.maxOut = Math.max(r.maxOut, m.amount); }
  }
  r.net = r.inc - r.exp;
  r.days = days != null ? days : (r.first ? Math.round((dayStart(new Date()) - dayStart(r.first)) / 864e5) + 1 : 1);
  return r;
}
function monthDelta() {
  const t = new Date();
  return S.movements.reduce((acc, m) => {
    const d = parseIso(m.created_at);
    return d && d.getMonth() === t.getMonth() && d.getFullYear() === t.getFullYear() ? acc + delta(m) : acc;
  }, 0);
}
function monthly(n) {
  const t = new Date(), out = [];
  for (let i = n - 1; i >= 0; i--) {
    const m = new Date(t.getFullYear(), t.getMonth() - i, 1);
    out.push({ y: m.getFullYear(), m: m.getMonth(), label: MONTHS[m.getMonth()], inc: 0, exp: 0 });
  }
  for (const mv of S.movements) {
    const d = parseIso(mv.created_at);
    const b = d && out.find((o) => o.y === d.getFullYear() && o.m === d.getMonth());
    if (!b) continue;
    if (mv.kind === 'Ingreso') b.inc += mv.amount;
    if (mv.kind === 'Gasto') b.exp += mv.amount;
  }
  return out;
}

/* ====================== Gráficas (canvas) ====================== */
function niceMax(v) {
  if (v <= 0) return 100;
  const mag = Math.pow(10, Math.floor(Math.log10(v)));
  for (const m of [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * mag >= v * 1.08) return m * mag;
  return 10 * mag;
}
function setupCanvas(cv) {
  const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
  if (!W || !H) return null;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, W, H };
}
function animateDraw(cv, draw, animate) {
  if (cv._raf) cancelAnimationFrame(cv._raf);
  if (!animate || !S.settings.animations) { draw(1); return; }
  const t0 = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - t0) / 850);
    draw(1 - Math.pow(1 - t, 3));
    if (t < 1) cv._raf = requestAnimationFrame(step);
  };
  cv._raf = requestAnimationFrame(step);
}
function drawLine(cv, pts, animate) {
  const empty = cv.parentElement.querySelector('.chart-empty');
  if (empty) empty.style.display = pts.length ? 'none' : 'grid';
  animateDraw(cv, (t) => {
    const g = setupCanvas(cv);
    if (!g) return;
    const { ctx, W, H } = g;
    ctx.clearRect(0, 0, W, H);
    const L = 44, R = 12, T = 12, B = 24, cw = W - L - R, ch = H - T - B;
    const vals = pts.map((p) => p.v);
    const lo = Math.min(0, ...vals), hi = niceMax(Math.max(...vals, 1) - lo) + lo;
    ctx.font = '600 10.5px Roboto, sans-serif';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 4; i++) {
      const y = T + ch - (ch * i) / 4;
      ctx.strokeStyle = 'rgba(70,80,150,.28)'; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(L, y + .5); ctx.lineTo(W - R, y + .5); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C.dim; ctx.textAlign = 'right';
      ctx.fillText(moneyShort(lo + ((hi - lo) * i) / 4), L - 8, y);
    }
    if (!pts.length) return;
    const n = pts.length;
    const X = (i) => L + (n === 1 ? cw : (cw * i) / (n - 1));
    const Y = (v) => T + ch - ((v - lo) / (hi - lo || 1)) * ch;
    ctx.fillStyle = C.dim; ctx.textBaseline = 'alphabetic';
    const ticks = n <= 1 ? [0] : [0, Math.round((n - 1) / 3), Math.round((2 * (n - 1)) / 3), n - 1];
    [...new Set(ticks)].forEach((i, k, arr) => {
      ctx.textAlign = k === 0 ? 'left' : k === arr.length - 1 ? 'right' : 'center';
      ctx.fillText(pts[i].label, X(i), H - 6);
    });
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, L + cw * t + 2, H); ctx.clip();
    const path = new Path2D();
    pts.forEach((p, i) => (i ? path.lineTo(X(i), Y(p.v)) : path.moveTo(X(i), Y(p.v))));
    if (n === 1) path.lineTo(X(0) - cw, Y(pts[0].v));
    const area = new Path2D(path);
    area.lineTo(X(n - 1), T + ch); area.lineTo(n === 1 ? L : X(0), T + ch); area.closePath();
    const fg = ctx.createLinearGradient(0, T, 0, T + ch);
    fg.addColorStop(0, 'rgba(155,92,255,.42)'); fg.addColorStop(.6, 'rgba(155,92,255,.12)'); fg.addColorStop(1, 'rgba(155,92,255,0)');
    ctx.fillStyle = fg; ctx.fill(area);
    const lg = ctx.createLinearGradient(L, 0, W - R, 0);
    lg.addColorStop(0, C.cyan); lg.addColorStop(.55, C.purple); lg.addColorStop(1, C.pink);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(155,92,255,.9)'; ctx.shadowBlur = 12;
    ctx.strokeStyle = lg; ctx.lineWidth = 2.6; ctx.stroke(path);
    ctx.shadowBlur = 0;
    if (n <= 45) {
      pts.forEach((p, i) => {
        if (i && i < n - 1 && p.v === pts[i - 1].v && p.v === pts[i + 1].v) return;
        ctx.fillStyle = '#d9c8ff'; ctx.beginPath(); ctx.arc(X(i), Y(p.v), 2.2, 0, 7); ctx.fill();
      });
    }
    ctx.restore();
    if (t >= 1) {
      const x = X(n - 1), y = Y(pts[n - 1].v);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, 14);
      rg.addColorStop(0, 'rgba(255,79,163,.75)'); rg.addColorStop(1, 'rgba(255,79,163,0)');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fill();
      ctx.fillStyle = C.pink; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill();
    }
  }, animate);
}
function roundTop(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h);
  ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h); ctx.closePath();
}
function drawBars(cv, data, animate) {
  animateDraw(cv, (t) => {
    const g = setupCanvas(cv);
    if (!g) return;
    const { ctx, W, H } = g;
    ctx.clearRect(0, 0, W, H);
    const L = 44, R = 8, T = 10, B = 24, cw = W - L - R, ch = H - T - B;
    const hi = niceMax(Math.max(1, ...data.map((d) => Math.max(d.inc, d.exp))));
    ctx.font = '600 10.5px Roboto, sans-serif';
    for (let i = 0; i <= 4; i++) {
      const y = T + ch - (ch * i) / 4;
      ctx.strokeStyle = 'rgba(70,80,150,.28)'; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(L, y + .5); ctx.lineTo(W - R, y + .5); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C.dim; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(moneyShort((hi * i) / 4), L - 8, y);
    }
    const slot = cw / data.length, bw = Math.min(14, slot * .28);
    data.forEach((d, i) => {
      const cx = L + slot * i + slot / 2;
      [[d.inc, C.green, -1], [d.exp, C.pink, 1]].forEach(([v, col, side]) => {
        const h = (v / hi) * ch * t;
        if (h <= 0) return;
        const x = cx + (side < 0 ? -bw - 2 : 2);
        const gr = ctx.createLinearGradient(0, T + ch - h, 0, T + ch);
        gr.addColorStop(0, col); gr.addColorStop(1, col + '33');
        ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.fillStyle = gr;
        roundTop(ctx, x, T + ch - h, bw, h, 4); ctx.fill(); ctx.shadowBlur = 0;
      });
      ctx.fillStyle = C.dim; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(d.label, cx, H - 6);
    });
  }, animate);
}

/* ====================== Renderizado ====================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const periodChips = (attr, value) => `<div class="chips">${[[7, '7D'], [30, '30D'], [90, '90D'], [0, 'Todo']].map(([d, l]) =>
  `<button class="chip ${(value || 0) === d ? 'on' : ''}" data-${attr}="${d}">${l}</button>`).join('')}</div>`;
const periodName = (d) => (d ? `${d} días` : 'total');

function movRow(m) {
  const cls = m.kind === 'Ingreso' ? 'in' : m.kind === 'Gasto' ? 'out' : 'adj';
  const icon = cls === 'in' ? 'up' : cls === 'out' ? 'down' : 'adjust';
  const d = parseIso(m.created_at);
  return `<div class="mv ${cls}" data-mv="${m.id}"><div class="mv-ic">${ic(icon)}</div>
    <div class="mv-main"><div class="mv-desc">${esc(m.description || m.kind)}</div>
    <div class="mv-date">${m.kind === 'Ajuste' ? 'Ajuste · ' : ''}${d ? friendly(m.created_at) : esc(m.created_at)}</div></div>
    <div class="mv-amt">${money(delta(m), { sign: true, cur: false })}</div></div>`;
}

function barHTML(ratio) {
  return `<div class="bar"><div class="bar-ticks"></div><div class="bar-fill ${S.settings.animations ? 'shine' : ''} ${ratio <= 0 ? 'zero' : ''}"
    data-ratio="${ratio}" style="width:calc(${(ui.lastRatio * 100).toFixed(2)}% - ${ui.lastRatio * 4}px)"></div></div>`;
}

function mascotMessage(p) {
  if (!S.movements.length) return '¡Hola! Registra tu primer ahorro y empecemos la aventura. 🎮';
  if (p.finished) return '<span class="gold">¡Eres una leyenda!</span> Completaste todas tus metas. 🏆';
  if (p.ratio >= .75) return `¡Ya casi! Solo te faltan <b>${money(p.remaining, { cur: false })}</b> para el <b>Nivel ${p.level + 1}</b>.`;
  if (p.ratio === 0 && p.level > 1) return `¡Nivel ${p.level} desbloqueado! Siguiente meta: <b>${money(p.goal, { cur: false })}</b>.`;
  return `¡Te faltan <b>${money(p.remaining, { cur: false })}</b> para tu meta!`;
}

function renderHome() {
  const p = progress(), md = monthDelta(), h = new Date().getHours();
  const greet = h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
  const s = sums(ui.period || null);
  const start = Math.max(0, Math.min(p.index - 2, S.goals.length - 6));
  const goalRows = S.goals.slice(start, start + 6).map((g, k) => {
    const i = start + k, st = i < p.index ? 'done' : i === p.index ? 'now' : 'lock';
    return `<div class="goal-row ${st}"><div class="g-ic">${ic(st === 'done' ? 'check' : st === 'now' ? 'play' : 'lock')}</div>
      <div class="g-name">Nivel ${i + 1}</div><div class="g-amt">${money(g)}</div></div>`;
  }).join('');
  const recent = S.movements.slice(0, 4);

  $('#page-home').innerHTML = `
    <div class="greet"><div><h1 class="page-title">${greet} 👋</h1><p class="page-sub">Cada peso cuenta para subir de nivel.</p></div></div>
    <div class="card hero">
      <div class="hero-top">
        <div class="shield">${shieldSVG()}</div>
        <div><div class="hero-level-label">Nivel actual</div><div class="hero-level">NIVEL ${p.level}</div><div class="hero-name">${levelName(p.level)}</div></div>
        <div class="hero-trophy"><div class="t-ic">${ic('trophy')}</div><div class="t-num">${S.achievements.filter((g) => S.goals.includes(g)).length}<small> / ${S.goals.length}</small></div></div>
      </div>
      <div class="hero-divider"></div>
      <div class="balance-row">
        <div class="coins">${coinsSVG()}</div>
        <div style="min-width:0;flex:1">
          <div class="balance-label">Saldo actual</div>
          <div class="balance" id="balanceNum"><span>${money(ui.shownBalance ?? S.balance, { cur: false })}</span><small>${cur()}</small></div>
          <div class="balance-delta ${md < 0 ? 'neg' : ''}">${ic(md < 0 ? 'trid' : 'tri')}<b>${money(md, { sign: true })}</b> este mes</div>
        </div>
      </div>
      <div class="actions">
        <button class="btn income" data-act="income">${ic('plus')} Ingreso</button>
        <button class="btn expense" data-act="expense">${ic('minus')} Gasto</button>
      </div>
    </div>

    <div class="card cyan">
      <div class="prog-top"><div class="prog-title">Progreso del nivel</div>
        <div class="prog-meta">${p.finished ? '¡Mapa completado!' : `Meta actual<br><b>${money(p.goal)}</b>`}</div></div>
      ${barHTML(p.ratio)}
      <div class="prog-bottom">
        <div>${p.finished ? `Meta final: <b>${money(p.previous)}</b>` : `Meta anterior: ${money(p.previous)}<br>Faltan: <b>${money(p.remaining)}</b>`}</div>
        <div class="prog-pct">${Math.floor(p.ratio * 100)}%</div>
      </div>
    </div>

    <div class="card mascot-card flat">${mascot()}<div class="bubble">${mascotMessage(p)}</div></div>

    <div class="card">
      <div class="card-head"><div class="card-title"><span class="badge-ic">${ic('bars')}</span>Estadísticas</div>
        <button class="link" data-go="stats">Más ${ic('arrow')}</button></div>
      ${periodChips('period', ui.period)}
      <div class="chart-wrap"><canvas id="homeChart"></canvas><div class="chart-empty">Tu gráfica aparecerá cuando registres movimientos.</div></div>
      <div class="metrics" style="margin-top:12px">
        <div class="metric in"><div class="m-label">${ic('up')}Ingresos</div><div class="m-value">${moneyShort(s.inc)}</div></div>
        <div class="metric out"><div class="m-label">${ic('down')}Gastos</div><div class="m-value">${moneyShort(s.exp)}</div></div>
        <div class="metric net"><div class="m-label">${ic('wallet')}Neto</div><div class="m-value">${moneyShort(s.net)}</div></div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><div class="card-title"><span class="badge-ic">${ic('heart')}</span>Metas</div>
        <button class="link" data-go="goals">Ver mapa ${ic('arrow')}</button></div>
      <div class="rows">${goalRows}</div>
    </div>

    <div class="card">
      <div class="card-head"><div class="card-title"><span class="badge-ic cyan">${ic('list')}</span>Recientes</div>
        ${recent.length ? `<button class="link" data-go="moves">Ver todo ${ic('arrow')}</button>` : ''}</div>
      ${recent.length ? `<div class="rows">${recent.map(movRow).join('')}</div>`
        : `<div class="empty"><b>Sin movimientos aún</b>Toca <b style="display:inline;color:var(--cyan)">+</b> para registrar tu primer ahorro.</div>`}
    </div>
    <div class="about">MONEY LEVEL ${VERSION}</div>`;

  animateBalance();
  requestAnimationFrame(() => {
    $$('#page-home .bar-fill').forEach(animateBar);
    if (ui.page === 'home') drawLine($('#homeChart'), series(ui.period || null), true);
  });
}

function fitText(el, max, min) {
  el.style.fontSize = max + 'px';
  let s = max;
  while (el.scrollWidth > el.clientWidth + 1 && s > min) { s -= 1; el.style.fontSize = s + 'px'; }
}
function animateBalance() {
  const el = $('#balanceNum');
  if (!el) return;
  const span = el.firstElementChild, to = S.balance, from = ui.shownBalance ?? to;
  span.textContent = money(to, { cur: false });
  fitText(el, 40, 22);
  ui.shownBalance = to;
  if (from === to || !S.settings.animations) return;
  span.textContent = money(from, { cur: false });
  const t0 = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - t, 3);
    span.textContent = money(from + (to - from) * e, { cur: false });
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function animateBar(el) {
  const r = +el.dataset.ratio;
  el.style.width = `calc(${(r * 100).toFixed(2)}% - ${r * 4}px)`;
  ui.lastRatio = r;
}

function renderMoves() {
  const page = $('#page-moves');
  if (!page.firstChild) {
    page.innerHTML = `
      <div class="page-head"><div><h1 class="page-title">Movimientos</h1><p class="page-sub" id="mvSub"></p></div>
        <button class="btn small" data-act="setBalance">${ic('adjust')} Fijar saldo</button></div>
      <div class="metrics two" id="mvTotals"></div>
      <label class="search">${ic('search')}<input id="mvSearch" placeholder="Buscar movimiento…" autocomplete="off"></label>
      <div class="chips scroll" id="mvFilters">${[['all', 'Todos'], ['Ingreso', 'Ingresos'], ['Gasto', 'Gastos'], ['Ajuste', 'Ajustes']].map(([k, l]) =>
        `<button class="chip" data-filter="${k}">${l}</button>`).join('')}</div>
      <div class="card flat" style="padding:8px 12px"><div class="rows" id="mvList"></div></div>`;
    $('#mvSearch').addEventListener('input', (e) => { ui.query = e.target.value; renderMoveList(); });
  }
  const tot = sums(null);
  $('#mvSub').textContent = `Saldo: ${money(S.balance)}`;
  $('#mvTotals').innerHTML = `
    <div class="metric in"><div class="m-label">${ic('up')}Total ingresos</div><div class="m-value">${money(tot.inc, { cur: false })}</div></div>
    <div class="metric out"><div class="m-label">${ic('down')}Total gastos</div><div class="m-value">${money(tot.exp, { cur: false })}</div></div>`;
  $$('#mvFilters .chip').forEach((b) => b.classList.toggle('on', b.dataset.filter === ui.filter));
  renderMoveList();
}
function renderMoveList() {
  const q = ui.query.trim().toLowerCase();
  const list = S.movements.filter((m) => (ui.filter === 'all' || m.kind === ui.filter)
    && (!q || (m.description || m.kind).toLowerCase().includes(q) || String(m.amount).includes(q)));
  if (!list.length) {
    $('#mvList').innerHTML = `<div class="empty">${mascot()}<b>${S.movements.length ? 'Sin resultados' : 'Aún no hay movimientos'}</b>
      ${S.movements.length ? 'Prueba con otra búsqueda o filtro.' : 'Registra un ingreso para empezar a subir de nivel.'}</div>`;
    return;
  }
  let html = '', lastKey = '';
  const groups = new Map();
  list.forEach((m) => { const d = parseIso(m.created_at); const k = d ? dkey(d) : '?'; groups.set(k, (groups.get(k) || 0) + delta(m)); });
  list.forEach((m) => {
    const d = parseIso(m.created_at), k = d ? dkey(d) : '?';
    if (k !== lastKey) {
      const net = groups.get(k);
      html += `<div class="day-head"><span>${d ? dayLabel(d) : 'Sin fecha'}</span><b style="color:${net >= 0 ? C.green : C.pink}">${money(net, { sign: true, cur: false })}</b></div>`;
      lastKey = k;
    }
    html += movRow(m);
  });
  $('#mvList').innerHTML = html;
}

function renderStats() {
  const s = sums(ui.statsPeriod || null), rate = s.inc > 0 ? Math.round((s.net / s.inc) * 100) : 0;
  $('#page-stats').innerHTML = `
    <div><h1 class="page-title">Estadísticas</h1><p class="page-sub">Así va tu aventura de ahorro.</p></div>
    ${periodChips('stats', ui.statsPeriod)}
    <div class="card">
      <div class="card-head"><div class="card-title"><span class="badge-ic">${ic('dash')}</span>Evolución del saldo</div></div>
      <div class="chart-wrap tall"><canvas id="statsChart"></canvas><div class="chart-empty">Aún no hay datos para graficar.</div></div>
    </div>
    <div class="metrics">
      <div class="metric in"><div class="m-label">${ic('up')}Ingresos</div><div class="m-value">${moneyShort(s.inc)}</div></div>
      <div class="metric out"><div class="m-label">${ic('down')}Gastos</div><div class="m-value">${moneyShort(s.exp)}</div></div>
      <div class="metric net"><div class="m-label">${ic('wallet')}Neto</div><div class="m-value">${moneyShort(s.net)}</div></div>
    </div>
    <div class="card pink">
      <div class="card-head"><div class="card-title"><span class="badge-ic">${ic('calendar')}</span>Últimos 6 meses</div>
        <div class="legend"><span><i style="background:${C.green}"></i>Ingresos</span><span><i style="background:${C.pink}"></i>Gastos</span></div></div>
      <div class="chart-wrap"><canvas id="barsChart"></canvas></div>
    </div>
    <div class="card flat">
      <div class="card-head"><div class="card-title"><span class="badge-ic gold">${ic('trophy')}</span>Récords · ${periodName(ui.statsPeriod)}</div></div>
      <div class="metrics two">
        <div class="metric in"><div class="m-label">${ic('up')}Mayor ingreso</div><div class="m-value">${money(s.maxIn, { cur: false })}</div></div>
        <div class="metric out"><div class="m-label">${ic('down')}Mayor gasto</div><div class="m-value">${money(s.maxOut, { cur: false })}</div></div>
        <div class="metric violet"><div class="m-label">${ic('flame')}Ahorro / día</div><div class="m-value">${money(s.net / Math.max(1, s.days), { cur: false })}</div></div>
        <div class="metric gold"><div class="m-label">${ic('target')}Tasa de ahorro</div><div class="m-value">${rate}%</div></div>
      </div>
      <p class="hint">${s.count} movimiento${s.count === 1 ? '' : 's'} en el periodo. La tasa de ahorro es el neto dividido entre los ingresos.</p>
    </div>`;
  if (ui.page === 'stats') requestAnimationFrame(drawStatsCharts);
}
function drawStatsCharts() {
  drawLine($('#statsChart'), series(ui.statsPeriod || null), true);
  drawBars($('#barsChart'), monthly(6), true);
}

function renderGoals() {
  const p = progress(), n = S.goals.length, done = S.goals.filter((g, i) => i < p.index).length;
  const final = S.goals[n - 1], pct = Math.round((done / n) * 100), circ = 2 * Math.PI * 38;
  const nodes = S.goals.map((g, i) => {
    const st = i < p.index ? 'done' : i === p.index ? 'now' : 'lock', last = i === n - 1;
    const date = S.achievementDates[g];
    const when = date && date !== 'importado' ? `Logrado el ${dayLabel(parseIso(date)).toLowerCase()}` : 'Logrado';
    const sub = st === 'done' ? `${ic('check').replace('class="ic"', 'class="ic" style="display:inline;vertical-align:-2px;color:var(--green)"')} ${when}`
      : st === 'now' ? `Faltan <b style="color:var(--text)">${money(p.remaining)}</b>` : `${levelName(i + 1)} · faltan ${money(g - S.balance)}`;
    return `<div class="node ${st} ${last ? 'final' : ''}" ${st === 'now' ? 'id="nodeNow"' : ''}>
      <div class="node-dot">${ic(st === 'done' ? 'check' : st === 'now' ? 'play' : last ? 'trophy' : 'lock')}</div>
      <div class="node-card"><div class="node-top"><div class="node-lvl">Nivel ${i + 1}${st !== 'lock' ? ` · <span style="font-weight:600;color:var(--muted)">${levelName(i + 1)}</span>` : ''}</div>
        <div class="node-amt">${money(g, { cur: false })}</div></div>
        <div class="node-sub">${sub}</div>${st === 'now' ? barHTML(p.ratio) : ''}</div></div>`;
  }).join('');
  const linePct = n > 1 ? Math.min(100, (p.index / (n - 1)) * 100) : 0;
  $('#page-goals').innerHTML = `
    <div class="page-head"><div><h1 class="page-title">Mapa de metas</h1><p class="page-sub">Cada meta cumplida te sube un nivel.</p></div>
      <button class="btn small" data-act="editGoals">${ic('edit')} Editar</button></div>
    <div class="card gold">
      <div class="overall">
        <div class="ring"><svg viewBox="0 0 86 86"><defs><linearGradient id="ringG" x1="0" x2="1"><stop offset="0" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.orange}"/></linearGradient></defs>
          <circle cx="43" cy="43" r="38" fill="none" stroke="#262d5c" stroke-width="7"/>
          <circle cx="43" cy="43" r="38" fill="none" stroke="url(#ringG)" stroke-width="7" stroke-linecap="round"
            stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - done / n)}" style="filter:drop-shadow(0 0 4px rgba(255,201,74,.7))"/></svg>
          <div class="ring-txt"><div>${done}/${n}<small>metas</small></div></div></div>
        <div style="min-width:0">
          <div class="card-title" style="font-size:19px">${p.finished ? '¡Mapa completado!' : `${pct}% del mapa`}</div>
          <div class="page-sub" style="margin:4px 0 0">Meta final: <b style="color:var(--gold)">${money(final)}</b></div>
          <div class="page-sub" style="margin:2px 0 0">${p.finished ? 'Puedes agregar metas nuevas cuando quieras.' : `Te faltan ${money(Math.max(0, final - S.balance))}`}</div>
        </div>
      </div>
    </div>
    <div class="map" style="--done:${linePct}%">${nodes}</div>`;
  requestAnimationFrame(() => $$('#page-goals .bar-fill').forEach(animateBar));
}

function renderSettings() {
  const st = S.settings;
  $('#page-settings').innerHTML = `
    <div><h1 class="page-title">Ajustes</h1><p class="page-sub">Personaliza tu experiencia.</p></div>
    <div class="card cyan" style="display:flex;align-items:center;gap:14px">
      <div class="shield" style="width:58px;height:64px">${shieldSVG()}</div>
      <div><div class="card-title">Nivel ${progress().level} · ${levelName(progress().level)}</div>
      <div class="page-sub" style="margin:2px 0 0">${S.movements.length} movimientos · ${S.achievements.length} logros</div></div>
    </div>
    <div class="set-group-title">Preferencias</div>
    <div class="card flat" style="padding:4px 14px"><div class="rows">
      <div class="set-row"><span class="badge-ic cyan">${ic('coin')}</span><div class="s-main"><div class="s-title">Moneda</div><div class="s-sub">Se muestra junto a tus cantidades</div></div>
        <select class="select" id="selCurrency">${CURRENCIES.concat(CURRENCIES.includes(st.currency) ? [] : [st.currency]).map((c) => `<option ${c === st.currency ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></div>
      <div class="set-row tap" data-toggle="animations"><span class="badge-ic">${ic('sparkle')}</span><div class="s-main"><div class="s-title">Animaciones</div><div class="s-sub">Estrellas, brillos y celebraciones</div></div>
        <div class="toggle ${st.animations ? 'on' : ''}"></div></div>
      <div class="set-row tap" data-toggle="vibration"><span class="badge-ic">${ic('vibrate')}</span><div class="s-main"><div class="s-title">Vibración</div><div class="s-sub">Al registrar y al subir de nivel</div></div>
        <div class="toggle ${st.vibration ? 'on' : ''}"></div></div>
    </div></div>
    <div class="set-group-title">Tus datos</div>
    <div class="card flat" style="padding:4px 14px"><div class="rows">
      <div class="set-row tap" data-act="export"><span class="badge-ic cyan">${ic('download')}</span><div class="s-main"><div class="s-title">Exportar copia</div><div class="s-sub">Archivo JSON compatible con la versión de PC</div></div><span class="chev">${ic('chev')}</span></div>
      <div class="set-row tap" data-act="import"><span class="badge-ic cyan">${ic('upload')}</span><div class="s-main"><div class="s-title">Importar copia</div><div class="s-sub">Trae tus datos desde la PC u otra copia</div></div><span class="chev">${ic('chev')}</span></div>
      <div class="set-row tap" data-act="reset"><span class="badge-ic" style="color:#ff7b98;border-color:rgba(255,79,120,.55);background:rgba(255,79,120,.1)">${ic('trash')}</span><div class="s-main"><div class="s-title" style="color:#ff7b98">Borrar todo</div><div class="s-sub">Empieza de cero (no se puede deshacer)</div></div><span class="chev">${ic('chev')}</span></div>
    </div></div>
    <div class="about"><b>MONEY LEVEL</b><br>${VERSION} · Android<br>Tus datos se guardan solo en este teléfono.</div>`;
  $('#selCurrency').addEventListener('change', (e) => { S.settings.currency = e.target.value; persist(); render(); });
}

function render() {
  renderHome(); renderMoves(); renderStats(); renderGoals(); renderSettings();
  const pill = $('#topLevel');
  pill.textContent = `NIVEL ${progress().level}`;
  pill.classList.toggle('show', ui.page !== 'home');
}

/* ====================== Navegación ====================== */
function go(page) {
  if (page === ui.page) { $(`#page-${page}`).scrollTo({ top: 0, behavior: 'smooth' }); return; }
  ui.page = page;
  $$('.page').forEach((el) => el.classList.toggle('active', el.id === `page-${page}`));
  $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.go === page));
  $('#btnSettings').classList.toggle('on', page === 'settings');
  $('#topLevel').classList.toggle('show', page !== 'home');
  $(`#page-${page}`).scrollTop = 0;
  if (page === 'home') drawLine($('#homeChart'), series(ui.period || null), true);
  if (page === 'stats') requestAnimationFrame(drawStatsCharts);
  if (page === 'goals') {
    const node = $('#nodeNow');
    if (node) setTimeout(() => node.scrollIntoView({ block: 'center', behavior: S.settings.animations ? 'smooth' : 'auto' }), 250);
  }
}

/* ====================== Hojas (modales) ====================== */
let sheetClose = null;
function openSheet(html, onClose) {
  const layer = $('#sheetLayer');
  $('.sheet-body', layer).innerHTML = html;
  $('.sheet', layer).scrollTop = 0;
  sheetClose = onClose || null;
  layer.classList.add('open');
  return $('.sheet-body', layer);
}
function closeSheet(result) {
  const layer = $('#sheetLayer');
  if (!layer.classList.contains('open')) return;
  layer.classList.remove('open');
  if (document.activeElement) document.activeElement.blur();
  const cb = sheetClose; sheetClose = null;
  if (cb) cb(result);
}
const sheetTitle = (t) => `<div class="sheet-title"><h2>${t}</h2><button class="icon-btn" data-close>${ic('close')}</button></div>`;

function confirmSheet(title, text, okLabel, danger) {
  return new Promise((resolve) => {
    const body = openSheet(`${sheetTitle(title)}<p class="sheet-text">${text}</p>
      <div class="sheet-actions"><button class="btn ghost" data-close>Cancelar</button>
      <button class="btn ${danger ? 'danger' : 'primary'}" id="okBtn" style="flex:1">${okLabel}</button></div>`, (r) => resolve(r === true));
    $('#okBtn', body).addEventListener('click', () => closeSheet(true));
  });
}

const SUGGEST = { Ingreso: ['Quincena', 'Ahorro semanal', 'Venta', 'Regalo', 'Extra'], Gasto: ['Comida', 'Transporte', 'Salida', 'Compras', 'Servicios'] };

function openMovement(kind, mv) {
  const edit = !!mv, adj = edit && mv.kind === 'Ajuste';
  let k = edit ? mv.kind : kind;
  const sign = adj && mv.amount < 0 ? -1 : 1;
  const body = openSheet(`${sheetTitle(edit ? 'Editar movimiento' : 'Nuevo movimiento')}
    ${adj ? `<div class="seg"><button class="on adj">${ic('adjust')} Ajuste de saldo (${sign < 0 ? 'resta' : 'suma'})</button></div>`
      : `<div class="seg" id="kindSeg"><button data-k="Ingreso" class="in">${ic('up')} Ingreso</button><button data-k="Gasto" class="out">${ic('down')} Gasto</button></div>`}
    <div class="field-label">Cantidad</div>
    <div class="amount-box"><span class="cur-sign">$</span><input id="amt" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${edit ? Math.abs(mv.amount) : ''}"><span class="cur">${esc(cur())}</span></div>
    ${edit ? '' : `<div class="chips" style="margin-top:10px">${[50, 100, 200, 500, 1000].map((v) => `<button class="chip" data-add="${v}">+${moneyShort(v)}</button>`).join('')}</div>`}
    <div class="field-label">Descripción</div>
    <input class="text-input" id="desc" maxlength="60" autocomplete="off" placeholder="Ej. Quincena, comida, regalo…" value="${edit ? esc(mv.description) : ''}">
    ${adj ? '' : '<div class="chips" id="suggest" style="margin-top:10px"></div>'}
    <div class="preview" id="pv"></div>
    <div class="sheet-actions">${edit ? `<button class="btn danger" id="delBtn" aria-label="Eliminar">${ic('trash')}</button>` : ''}<button class="btn" id="saveBtn"></button></div>`);

  const amt = $('#amt', body), desc = $('#desc', body), pv = $('#pv', body), save = $('#saveBtn', body), box = $('.amount-box', body);
  const value = () => parseAmount(amt.value);
  const newBalance = (a) => {
    const d = k === 'Ingreso' ? a : k === 'Gasto' ? -a : sign * a;
    return r2(edit ? S.balance - delta(mv) + d : S.balance + d);
  };
  const update = () => {
    $$('#kindSeg button', body).forEach((b) => b.classList.toggle('on', b.dataset.k === k));
    const sug = $('#suggest', body);
    if (sug) sug.innerHTML = SUGGEST[k].map((t) => `<button class="chip ${desc.value === t ? 'on' : ''}" data-desc="${t}">${t}</button>`).join('');
    box.style.setProperty('--accent', k === 'Ingreso' ? C.green : k === 'Gasto' ? C.pink : C.violet);
    save.className = `btn ${k === 'Ingreso' ? 'income-solid' : k === 'Gasto' ? 'expense-solid' : 'primary'}`;
    save.innerHTML = edit ? `${ic('check')} Guardar cambios` : k === 'Ingreso' ? `${ic('plus')} Agregar ingreso` : `${ic('minus')} Registrar gasto`;
    const a = value();
    if (!(a > 0)) {
      pv.className = 'preview'; pv.innerHTML = `<span class="pv-ic">${ic('wallet')}</span><div>Saldo actual: <b>${money(S.balance)}</b></div>`;
      save.disabled = true; return;
    }
    const nb = newBalance(a);
    if (nb < 0) {
      pv.className = 'preview bad'; pv.innerHTML = `<span class="pv-ic">${ic('info')}</span><div>Saldo insuficiente. Tienes <b style="color:inherit">${money(S.balance)}</b></div>`;
      save.disabled = true; return;
    }
    save.disabled = false;
    const before = progress(), after = progressFor(nb);
    if (after.level > before.level) {
      pv.className = 'preview levelup';
      pv.innerHTML = `<span class="pv-ic">${ic('trophy')}</span><div>¡Subirás al <b>Nivel ${after.level}</b>!<br>Saldo nuevo: <b>${money(nb)}</b></div>`;
    } else {
      pv.className = 'preview';
      pv.innerHTML = `<span class="pv-ic">${ic('wallet')}</span><div>Saldo nuevo: <b>${money(nb)}</b>${!after.finished ? `<br>Faltarán ${money(after.remaining)} para el Nivel ${after.level + 1}` : ''}</div>`;
    }
  };
  body.addEventListener('click', (e) => {
    const kb = e.target.closest('[data-k]'); if (kb) { k = kb.dataset.k; update(); }
    const add = e.target.closest('[data-add]');
    if (add) { amt.value = r2((value() || 0) + +add.dataset.add).toString(); update(); }
    const sg = e.target.closest('[data-desc]'); if (sg) { desc.value = sg.dataset.desc; update(); }
  });
  amt.addEventListener('input', () => {
    const clean = amt.value.replace(/[^\d.,]/g, '');
    if (clean !== amt.value) amt.value = clean;
    update();
  });
  desc.addEventListener('input', update);
  desc.addEventListener('keydown', (e) => { if (e.key === 'Enter') { desc.blur(); } });
  amt.addEventListener('keydown', (e) => { if (e.key === 'Enter') desc.focus(); });
  save.addEventListener('click', () => {
    const a = value();
    try {
      let unlocked;
      if (edit) {
        const nb = newBalance(a);
        if (nb < 0) throw new Error('El cambio dejaría el saldo negativo.');
        Object.assign(mv, { kind: k, amount: adj ? r2(sign * a) : a, description: desc.value.trim() });
        S.balance = nb; unlocked = unlock(); persist();
        toast('Movimiento actualizado', C.cyan, 'edit');
      } else {
        unlocked = apply(k, a, desc.value.trim());
        toast(k === 'Ingreso' ? `${money(a, { sign: true })} agregado` : `${money(-a, { sign: true })} registrado`, k === 'Ingreso' ? C.green : C.pink, k === 'Ingreso' ? 'up' : 'down');
      }
      buzz(18);
      closeSheet(); render();
      if (unlocked.length) setTimeout(() => celebrate(unlocked), 420);
    } catch (err) { toast(err.message, C.pink, 'info'); }
  });
  const del = $('#delBtn', body);
  if (del) del.addEventListener('click', () => deleteMovement(mv));
  update();
  if (!edit) setTimeout(() => amt.focus(), 60);
}

async function deleteMovement(mv) {
  const ok = await confirmSheet('Eliminar movimiento',
    `Se eliminará <b>“${esc(mv.description || mv.kind)}”</b> (${money(delta(mv), { sign: true })}) y se recalculará el saldo.`, `${ic('trash')} Eliminar`, true);
  if (!ok) return;
  const nb = r2(S.balance - delta(mv));
  if (nb < 0) { toast('No se puede eliminar: el saldo quedaría negativo.', C.pink, 'info'); return; }
  S.movements = S.movements.filter((m) => m.id !== mv.id);
  S.balance = nb; persist(); render();
  toast('Movimiento eliminado', C.pink, 'trash');
}

function openSetBalance() {
  const body = openSheet(`${sheetTitle('Fijar saldo')}
    <p class="sheet-text">Escribe el saldo real que tienes. La diferencia se registra como un <b>ajuste</b> en tu historial.</p>
    <div class="field-label">Saldo real</div>
    <div class="amount-box" style="--accent:${C.violet}"><span class="cur-sign">$</span><input id="amt" inputmode="decimal" autocomplete="off" value="${S.balance}"><span class="cur">${esc(cur())}</span></div>
    <div class="field-label">Descripción</div>
    <input class="text-input" id="desc" maxlength="60" value="Ajuste manual">
    <div class="preview" id="pv"></div>
    <div class="sheet-actions"><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="saveBtn" style="flex:1.4">${ic('check')} Fijar saldo</button></div>`);
  const amt = $('#amt', body), pv = $('#pv', body), save = $('#saveBtn', body);
  const update = () => {
    const v = parseAmount(amt.value);
    if (!(v >= 0)) { pv.className = 'preview bad'; pv.innerHTML = `<span class="pv-ic">${ic('info')}</span><div>Escribe una cantidad válida.</div>`; save.disabled = true; return; }
    const diff = r2(v - S.balance);
    save.disabled = diff === 0;
    const up = progressFor(v).level > progress().level;
    pv.className = `preview ${up ? 'levelup' : ''}`;
    pv.innerHTML = `<span class="pv-ic">${ic(up ? 'trophy' : 'adjust')}</span><div>${diff === 0 ? 'Sin cambios' : `Ajuste de <b>${money(diff, { sign: true })}</b>`}${up ? `<br>¡Subirás al <b>Nivel ${progressFor(v).level}</b>!` : ''}</div>`;
  };
  amt.addEventListener('input', update);
  save.addEventListener('click', () => {
    try {
      const unlocked = setBalance(parseAmount(amt.value), $('#desc', body).value.trim() || 'Ajuste manual');
      buzz(18); closeSheet(); render();
      toast('Saldo actualizado', C.violet, 'adjust');
      if (unlocked.length) setTimeout(() => celebrate(unlocked), 420);
    } catch (err) { toast(err.message, C.pink, 'info'); }
  });
  update();
}

function openGoalsEditor() {
  const body = openSheet(`${sheetTitle('Editar metas')}
    <p class="sheet-text">Escribe <b>una meta por línea</b>, de menor a mayor. Cada meta es un nivel.</p>
    <div class="field-label">Metas (${esc(cur())})</div>
    <textarea class="text-input" id="goalsTxt" inputmode="decimal">${S.goals.map((g) => fmt(g).slice(1).replace(/\.00$/, '')).join('\n')}</textarea>
    <p class="hint">Los logros que ya desbloqueaste se conservan.</p>
    <div class="sheet-actions"><button class="btn ghost" id="defBtn">${ic('reset')} Predeterminadas</button><button class="btn primary" id="saveBtn">${ic('check')} Guardar</button></div>`);
  const txt = $('#goalsTxt', body);
  $('#defBtn', body).addEventListener('click', () => { txt.value = DEFAULT_GOALS.map((g) => fmt(g).slice(1).replace(/\.00$/, '')).join('\n'); });
  $('#saveBtn', body).addEventListener('click', () => {
    const lines = txt.value.split('\n').map((l) => l.trim()).filter(Boolean);
    const goals = lines.map((l) => r2(parseFloat(l.replace(/[$,\s]/g, ''))));
    if (!goals.length) { toast('Agrega al menos una meta.', C.pink, 'info'); return; }
    if (goals.some((g) => !isFinite(g))) { toast('Usa solo números, una meta por línea.', C.pink, 'info'); return; }
    if (!validGoals(goals)) { toast('Las metas deben ser positivas y estar en orden ascendente.', C.pink, 'info'); return; }
    S.goals = goals;
    const unlocked = unlock(); persist(); closeSheet(); render();
    toast('Metas guardadas', C.gold, 'heart');
    if (unlocked.length) setTimeout(() => celebrate(unlocked), 420);
  });
}

/* ====================== Datos ====================== */
function doExport() {
  const json = JSON.stringify(exportData(), null, 2);
  const name = `money_level_${dkey(new Date())}.json`;
  if (native) { native.exportBackup(json, name); return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
window.onExported = (ok) => toast(ok ? 'Copia exportada' : 'No se pudo exportar', ok ? C.green : C.pink, ok ? 'check' : 'info');
function doImport() {
  if (native) { native.importBackup(); return; }
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = () => inp.files[0] && inp.files[0].text().then(window.onImport);
  inp.click();
}
window.onImport = async (text) => {
  if (text == null) { toast('No se pudo leer el archivo', C.pink, 'info'); return; }
  let data;
  try { data = normalize(JSON.parse(text)); } catch (e) { toast(e instanceof SyntaxError ? 'El archivo no es un JSON válido.' : e.message, C.pink, 'info'); return; }
  const ok = await confirmSheet('Importar copia',
    `Se reemplazarán tus datos actuales por la copia: saldo <b>${money(data.balance, { cur: false })} ${esc(data.settings.currency)}</b>, ${data.movements.length} movimientos y ${data.goals.length} metas.`, `${ic('upload')} Importar`);
  if (!ok) return;
  S = data; ui.shownBalance = null; persist(); applySettings(); render();
  toast('Copia importada', C.green, 'check');
};
async function doReset() {
  const ok = await confirmSheet('Borrar todo', 'Se eliminarán tu saldo, movimientos, metas y logros. <b>Esta acción no se puede deshacer.</b> Te recomendamos exportar una copia antes.', `${ic('trash')} Borrar todo`, true);
  if (!ok) return;
  const settings = S.settings;
  S = blankState(); S.settings = settings; ui.shownBalance = null; persist(); render();
  toast('Datos borrados', C.pink, 'trash');
}

/* ====================== LEVEL UP ====================== */
let confettiRaf = null;
function celebrate(goals) {
  const g = Math.max(...goals), p = progress();
  const lu = $('#levelUp');
  $('.lu-shield', lu).innerHTML = shieldSVG(true);
  $('.lu-kicker', lu).textContent = p.finished ? '¡MAPA COMPLETADO!' : '¡META COMPLETADA!';
  $('.lu-level', lu).textContent = `NIVEL ${p.level} · ${levelName(p.level).toUpperCase()}`;
  $('.lu-text', lu).innerHTML = goals.length > 1
    ? `Completaste <b>${goals.length} metas</b> de golpe, hasta <b>${money(g)}</b>.`
    : `Alcanzaste la meta de <b>${money(g)}</b>.`;
  lu.classList.add('show');
  buzz(60); setTimeout(() => buzz(140), 180);
  if (S.settings.animations) startConfetti();
}
function closeLevelUp() {
  $('#levelUp').classList.remove('show');
  if (confettiRaf) cancelAnimationFrame(confettiRaf);
  confettiRaf = null;
}
function startConfetti() {
  const cv = $('#confetti'), g = setupCanvas(cv);
  if (!g) return;
  const { ctx, W, H } = g, cols = [C.cyan, C.purple, C.pink, C.gold, C.green, '#ffffff'];
  const parts = Array.from({ length: 140 }, (_, i) => {
    const a = -Math.PI / 2 + (Math.random() - .5) * 2.2, sp = 6 + Math.random() * 9;
    return { x: W / 2 + (Math.random() - .5) * 60, y: H * .42, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2,
      w: 4 + Math.random() * 6, h: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
      c: cols[i % cols.length], delay: Math.random() * 8 };
  });
  let frame = 0;
  const step = () => {
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (const p of parts) {
      if (frame < p.delay) { alive++; continue; }
      p.vy += .22; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      if (p.y > H + 20) continue;
      alive++;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(frame * .15 + p.r));
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    }
    frame++;
    confettiRaf = alive ? requestAnimationFrame(step) : null;
  };
  confettiRaf = requestAnimationFrame(step);
}

/* ====================== Toast / vibración ====================== */
let toastTimer;
function toast(msg, color = C.cyan, icon = 'check') {
  const t = $('#toast');
  t.style.setProperty('--tc', color);
  t.innerHTML = `${ic(icon)}<span>${esc(msg)}</span>`;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}
function buzz(ms) {
  if (!S.settings.vibration) return;
  try { if (native) native.vibrate(ms); else if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* sin vibración */ }
}

/* ====================== Fondo animado ====================== */
const sky = { stars: [], mountains: [], raf: null, last: 0 };
function buildSky() {
  const cv = $('#sky'), W = innerWidth, H = innerHeight;
  const dpr = window.devicePixelRatio || 1;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  sky.ctx = cv.getContext('2d'); sky.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  sky.W = W; sky.H = H;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  sky.stars = Array.from({ length: Math.round((W * H) / 4200) }, () => ({
    x: rnd() * W, y: rnd() * H, r: rnd() < .12 ? 1.4 : .5 + rnd() * .7, ph: rnd() * 6.28, sp: .6 + rnd() * 1.8,
    c: rnd() < .2 ? '#9ff6ff' : rnd() < .3 ? '#e0c8ff' : '#ffffff' }));
  const base = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat')) || 24) + 230;
  sky.base = base;
  const layer = (amp, off, step) => {
    const pts = [];
    for (let x = 0; x <= W + step; x += step) {
      const v = Math.sin(x * .011 + off) * .5 + Math.sin(x * .027 + off * 2) * .3 + Math.sin(x * .063 + off * 3) * .2;
      pts.push([x, Math.round((base - 40 - (v + 1) * amp) / 4) * 4]);
    }
    return pts;
  };
  sky.mountains = [layer(42, 1.7, 8), layer(26, 4.2, 6)];
  drawSky(0);
}
function drawSky(time) {
  const { ctx, W, H, base } = sky;
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0d0a2e'); bg.addColorStop(.35, '#080b1e'); bg.addColorStop(1, '#070a18');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  let gl = ctx.createRadialGradient(W * .85, base - 70, 0, W * .85, base - 70, W * .7);
  gl.addColorStop(0, 'rgba(255,79,163,.28)'); gl.addColorStop(1, 'rgba(255,79,163,0)');
  ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  gl = ctx.createRadialGradient(W * .1, base - 120, 0, W * .1, base - 120, W * .8);
  gl.addColorStop(0, 'rgba(122,77,255,.3)'); gl.addColorStop(1, 'rgba(122,77,255,0)');
  ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  const t = time / 1000;
  for (const s of sky.stars) {
    const a = S.settings.animations ? .35 + .65 * Math.abs(Math.sin(t * s.sp + s.ph)) : .7;
    ctx.globalAlpha = a * (s.y > base ? .45 : 1);
    ctx.fillStyle = s.c;
    ctx.fillRect(s.x, s.y, s.r * 1.6, s.r * 1.6);
  }
  ctx.globalAlpha = 1;
  const [far, near] = sky.mountains;
  const fill = (pts, color, rim) => {
    ctx.beginPath(); ctx.moveTo(0, base + 60);
    pts.forEach(([x, y], i) => { if (i) ctx.lineTo(x, pts[i - 1][1]); ctx.lineTo(x, y); });
    ctx.lineTo(W, base + 60); ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    if (rim) { ctx.strokeStyle = rim; ctx.lineWidth = 1.5; ctx.stroke(); }
  };
  const fg = ctx.createLinearGradient(0, base - 130, 0, base + 40);
  fg.addColorStop(0, 'rgba(120,52,190,.75)'); fg.addColorStop(1, 'rgba(60,20,110,.2)');
  fill(far, fg, 'rgba(255,111,208,.45)');
  const ng = ctx.createLinearGradient(0, base - 90, 0, base + 40);
  ng.addColorStop(0, 'rgba(38,22,92,.95)'); ng.addColorStop(1, 'rgba(14,12,40,.6)');
  fill(near, ng, 'rgba(155,92,255,.5)');
  const fade = ctx.createLinearGradient(0, base - 60, 0, base + 60);
  fade.addColorStop(0, 'rgba(7,10,24,0)'); fade.addColorStop(1, 'rgba(7,10,24,1)');
  ctx.fillStyle = fade; ctx.fillRect(0, base - 60, W, 122);
  ctx.fillStyle = '#070a18'; ctx.fillRect(0, base + 61, W, H);
  for (const s of sky.stars) if (s.y > base + 60) { ctx.globalAlpha = .25; ctx.fillStyle = s.c; ctx.fillRect(s.x, s.y, s.r * 1.4, s.r * 1.4); }
  ctx.globalAlpha = 1;
}
function skyLoop(now) {
  sky.raf = null;
  if (!S.settings.animations || document.hidden) return;
  if (now - sky.last > 66) { drawSky(now); sky.last = now; }
  sky.raf = requestAnimationFrame(skyLoop);
}
function startSky() { if (!sky.raf && S.settings.animations) sky.raf = requestAnimationFrame(skyLoop); }

/* Parpadeo de la mascota */
setInterval(() => {
  if (!S || !S.settings.animations || document.hidden) return;
  if (Math.random() < .35) {
    $$('.mascot svg').forEach((s) => { $$('.e5,.shine', s).forEach((r) => r.style.opacity = '0'); });
    setTimeout(() => $$('.mascot svg').forEach((s) => $$('.e5,.shine', s).forEach((r) => r.style.opacity = '')), 160);
  }
}, 1400);

/* ====================== Eventos globales ====================== */
function applySettings() {
  document.body.classList.toggle('no-anim', !S.settings.animations);
  if (S.settings.animations) startSky(); else drawSky(0);
}

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('[data-close]') || t.classList.contains('sheet-backdrop')) { closeSheet(); return; }
  const goEl = t.closest('[data-go]');
  if (goEl) { go(goEl.dataset.go); return; }
  const per = t.closest('[data-period]');
  if (per) {
    ui.period = +per.dataset.period;
    $$('#page-home [data-period]').forEach((b) => b.classList.toggle('on', b === per));
    const s = sums(ui.period || null), vals = $$('#page-home .metrics .m-value');
    [s.inc, s.exp, s.net].forEach((v, i) => { vals[i].textContent = moneyShort(v); });
    drawLine($('#homeChart'), series(ui.period || null), true);
    return;
  }
  const sp = t.closest('[data-stats]');
  if (sp) { ui.statsPeriod = +sp.dataset.stats; renderStats(); return; }
  const fl = t.closest('[data-filter]');
  if (fl) { ui.filter = fl.dataset.filter; $$('#mvFilters .chip').forEach((b) => b.classList.toggle('on', b === fl)); renderMoveList(); return; }
  const mvEl = t.closest('[data-mv]');
  if (mvEl && !t.closest('.sheet')) { const m = S.movements.find((x) => x.id === +mvEl.dataset.mv); if (m) openMovement(m.kind, m); return; }
  const tg = t.closest('[data-toggle]');
  if (tg) {
    const key = tg.dataset.toggle;
    S.settings[key] = !S.settings[key]; persist();
    $('.toggle', tg).classList.toggle('on', S.settings[key]);
    if (key === 'animations') { applySettings(); render(); }
    if (key === 'vibration') buzz(30);
    return;
  }
  const act = t.closest('[data-act]');
  if (!act) return;
  switch (act.dataset.act) {
    case 'income': openMovement('Ingreso'); break;
    case 'expense': openMovement('Gasto'); break;
    case 'setBalance': openSetBalance(); break;
    case 'editGoals': openGoalsEditor(); break;
    case 'export': doExport(); break;
    case 'import': doImport(); break;
    case 'reset': doReset(); break;
  }
});
$('#fab').addEventListener('click', () => openMovement('Ingreso'));
$('#btnSettings').addEventListener('click', () => go(ui.page === 'settings' ? 'home' : 'settings'));
$('#levelUp .lu-btn').addEventListener('click', closeLevelUp);

/* Deslizar la hoja hacia abajo para cerrarla */
(() => {
  const sheet = $('.sheet');
  let y0 = null, dy = 0;
  sheet.addEventListener('touchstart', (e) => { if (sheet.scrollTop <= 0 && !e.target.closest('input,textarea,select')) { y0 = e.touches[0].clientY; dy = 0; } }, { passive: true });
  sheet.addEventListener('touchmove', (e) => {
    if (y0 == null) return;
    dy = Math.max(0, e.touches[0].clientY - y0);
    sheet.style.transition = 'none'; sheet.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  sheet.addEventListener('touchend', () => {
    if (y0 == null) return;
    sheet.style.transition = ''; sheet.style.transform = '';
    if (dy > 110) closeSheet();
    y0 = null;
  });
})();

/* Llamados desde Android */
window.setInsets = (top, bottom) => {
  const root = document.documentElement.style;
  root.setProperty('--sat', `${top}px`);
  root.setProperty('--sab', `${bottom}px`);
  buildSky();
};
window.onBack = () => {
  if ($('#levelUp').classList.contains('show')) { closeLevelUp(); return true; }
  if ($('#sheetLayer').classList.contains('open')) { closeSheet(); return true; }
  if (ui.page !== 'home') { go('home'); return true; }
  return false;
};

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    buildSky();
    if (ui.page === 'home') drawLine($('#homeChart'), series(ui.period || null), false);
    if (ui.page === 'stats') { drawLine($('#statsChart'), series(ui.statsPeriod || null), false); drawBars($('#barsChart'), monthly(6), false); }
  }, 150);
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) { startSky(); render(); } });

/* ====================== Inicio ====================== */
$$('[data-icon]').forEach((el) => { el.innerHTML = ic(el.dataset.icon); });
load();
applySettings();
buildSky();
render();
document.fonts && document.fonts.ready.then(() => { animateBalance(); });
