/* ---------------------------------------------------------------
   Amazon Associates setting
   Paste your Associates ID (for example 'isolskin-20') between the quotes.
   While it is empty every link still works, just without the tag.
   --------------------------------------------------------------- */
const AMAZON_TAG = 'anisolskin-20';

/* Wraps any Amazon link (or turns a plain search phrase into one).
   Every product link on this site goes through this function, so a single
   value above is all it takes to tag them. */
function amzUrl(urlOrQuery) {
  var raw = String(urlOrQuery === undefined || urlOrQuery === null ? '' : urlOrQuery).trim();
  if (!raw) return 'https://www.amazon.com/';
  var url;
  if (/^https?:\/\//i.test(raw)) {
    var m = raw.match(/^(https?:\/\/[^?#]*)(\?[^#]*)?(#.*)?$/i);
    var base = m ? m[1] : raw;
    var query = (m && m[2]) ? m[2].replace(/^\?/, '') : '';
    var parts = [];
    var seen = {};
    query.split('&').forEach(function (kv) {
      if (!kv) return;
      var k = kv.split('=')[0];
      if (k === 'tag') return;
      seen[k] = true;
      parts.push(kv);
    });
    if (AMAZON_TAG) parts.push('tag=' + encodeURIComponent(AMAZON_TAG));
    url = base + (parts.length ? '?' + parts.join('&') : '');
  } else {
    url = 'https://www.amazon.com/s?k=' + encodeURIComponent(raw);
    if (AMAZON_TAG) url += '&tag=' + encodeURIComponent(AMAZON_TAG);
  }
  return url;
}

/* ISOL SKIN GUIDE — skin concern questions (multi-select · combined routine)
   Pick one or more in Q1 → the follow-ups for each concern → a combined routine.
   This is the free, global edition: every concern, all 54 ingredients, My Shelf and My Log are open. */

(function () {
  'use strict';

  var LOG_PREFIX = 'sg_log_';   /* same key as earlier versions (kept for compatibility) */
  var KIT_PREFIX = 'sg_kit_';   /* My Shelf — one key per product */
  var RT_PREFIX = 'sg_rt_';     /* routine check — one key per date, section and item */
  var TAB_KEY = 'sg_tab';
  var TABS = ['pick', 'table', 'kit', 'log'];
  /* This edition is free — no price, no code. */
  var RANK = { ok: 0, sensitive: 1, worse: 2, alert: 3 };

  var S = {
    tab: 'pick',
    picked: [],      /* picked Q1 concern ids (in Q1 order) */
    answers: {},     /* stepId -> optionId */
    idx: 0,          /* index of the follow-up question being shown (by queue) */
    stage: 'q1',     /* 'q1' | 'ask' | 'result' */
    saved: [],       /* result ids saved to today's log in this run */
    viewDate: '',    /* date shown in the calendar and checklist ('' = today) */
    calM: '',        /* month shown in the calendar 'YYYY-MM' ('' = this month) */
    kitDraft: '',    /* draft text for adding a product by hand */
    hyd: '',         /* expanded hydration ingredient id ('' = all collapsed) */
    bar: '',         /* expanded barrier ingredient id ('' = all collapsed) */
    bri: '',         /* expanded brightening ingredient id ('' = all collapsed) */
    wr: '',          /* expanded firmness ingredient id ('' = all collapsed) */
    ex: '',          /* expanded exfoliating ingredient id ('' = all collapsed) */
    so: '',          /* expanded soothing ingredient id ('' = all collapsed) */
    ao: '',          /* expanded antioxidant ingredient id ('' = all collapsed) */
    pro: false,      /* always true in this free edition */
    proInfo: null,   /* unused in this free edition */
    proNotice: '',   /* unused */
    proDraft: '',    /* unused */
    proMsg: '',      /* unused */
    proMsgType: '',  /* 'err' | '' */
    proBusy: false,  /* unused */
    lockHint: '',    /* unused */
    lockConcern: '', /* unused */
    lockConcernId: '', /* unused */
    lockQuiz: false, /* unused */
    legal: '',       /* legal screen ('terms' | 'privacy' | 'disclaimer' | '') */
    toastTimer: null
  };

  /* ---------------- helpers ---------------- */

  function esc(v) {
    return String(v === undefined || v === null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function isoOf(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function todayISO() { return isoOf(new Date()); }

  function parseISO(s) {
    var p = String(s || '').split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function fmtDate(s) {
    var d = parseISO(s);
    if (isNaN(d.getTime())) return s || '';
    return MONTHS[d.getMonth()] + ' ' + d.getDate();
  }

  function fmtShort(s) {
    var d = parseISO(s);
    if (isNaN(d.getTime())) return s || '';
    return pad(d.getMonth() + 1) + '.' + pad(d.getDate());
  }

  function weekday(s) {
    var d = parseISO(s);
    if (isNaN(d.getTime())) return '';
    return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()];
  }

  function unique(arr) {
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] && out.indexOf(arr[i]) === -1) out.push(arr[i]);
    }
    return out;
  }

  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a.indexOf(b[i]) === -1) return false;
    return true;
  }

  function worstStatus(ids) {
    var rank = -1, out = 'ok';
    for (var i = 0; i < ids.length; i++) {
      var st = stateById(ids[i]);
      var r = st ? (RANK[st.status] === undefined ? 0 : RANK[st.status]) : 0;
      if (r > rank) { rank = r; out = st ? st.status : 'ok'; }
    }
    return out;
  }

  function catsOf(ids) {
    var out = [];
    for (var i = 0; i < ids.length; i++) {
      var st = stateById(ids[i]);
      out.push(st && st.cat ? st.cat : 'acne');
    }
    out = unique(out);
    return out.length ? out : ['acne'];
  }

  /* ---------------- storage ---------------- */

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, value); return true; } catch (e) { return false; }
  }

  function safeRemove(key) {
    try { localStorage.removeItem(key); return true; } catch (e) { return false; }
  }

  /* a short hash keeps the checklist text out of the storage key */
  function hashStr(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }

  function allKeys(prefix) {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(prefix) === 0) out.push(k);
      }
    } catch (e) { /* storage unavailable */ }
    return out;
  }

  function normRecord(o) {
    if (!o || !o.id || !o.date) return null;
    var states = [];
    if (o.states && o.states.length) states = o.states.slice();
    else if (o.state) states = [o.state];
    return {
      id: o.id,
      date: o.date,
      state: o.state || (states[0] || ''),
      states: states,
      ointments: o.ointments || [],
      status: o.status || 'ok',
      symptoms: o.symptoms || [],
      products: o.products || [],
      memo: o.memo || '',
      src: o.src || 'legacy',
      savedAt: o.savedAt || ''
    };
  }

  function allLogs() {
    var byDate = {};
    var keys = allKeys(LOG_PREFIX);
    for (var i = 0; i < keys.length; i++) {
      var raw = safeGet(keys[i]);
      if (!raw) continue;
      var rec = null;
      try { rec = normRecord(JSON.parse(raw)); } catch (e) { rec = null; }
      if (!rec) continue;
      var prev = byDate[rec.date];
      /* on the same date, prefer the daily record (src=daily) */
      if (!prev || (rec.src === 'daily' && prev.src !== 'daily')) byDate[rec.date] = rec;
    }
    var out = [];
    for (var d in byDate) { if (byDate.hasOwnProperty(d)) out.push(byDate[d]); }
    out.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    return out;
  }

  function todayKey() { return LOG_PREFIX + 'd' + todayISO(); }

  function todayRecord() {
    var raw = safeGet(todayKey());
    if (raw) {
      try { var r = normRecord(JSON.parse(raw)); if (r) return r; } catch (e) { /* skip */ }
    }
    return null;
  }

  function saveToday(patch) {
    var rec = todayRecord() || {
      id: 'd' + todayISO(),
      date: todayISO(),
      state: '', states: [],
      ointments: [],
      status: 'ok',
      symptoms: ['acne'],
      products: [],
      memo: '',
      src: 'daily',
      savedAt: ''
    };
    if (patch.states !== undefined) {
      rec.states = unique(patch.states);
      rec.state = rec.states[0] || '';
    } else if (patch.state !== undefined) {
      rec.state = patch.state;
      rec.states = patch.state ? [patch.state] : [];
    }
    if (patch.ointments !== undefined) rec.ointments = patch.ointments;
    if (!rec.states) rec.states = rec.state ? [rec.state] : [];
    if (!rec.states.length && rec.state) rec.states = [rec.state];
    rec.symptoms = catsOf(rec.states);
    rec.status = worstStatus(rec.states);
    rec.savedAt = new Date().toISOString();
    var ok = safeSet(todayKey(), JSON.stringify(rec));
    return ok ? rec : null;
  }

  /* ---------------- icons ---------------- */

  var ICONS = {
    dots: '<circle cx="7.6" cy="9" r="2.1" fill="currentColor" stroke="none"/><circle cx="12.2" cy="7.4" r="1.3" fill="currentColor" stroke="none"/><circle cx="16.4" cy="10.2" r="1.8" fill="currentColor" stroke="none"/><circle cx="9.2" cy="14.4" r="1.5" fill="currentColor" stroke="none"/><circle cx="13.6" cy="15.8" r="2.2" fill="currentColor" stroke="none"/><circle cx="17.6" cy="15.4" r="1.1" fill="currentColor" stroke="none"/>',
    bump: '<path d="M4.2 19.2c1.4-6.2 4.1-9.2 7.8-9.2s6.4 3 7.8 9.2z" fill="currentColor" fill-opacity=".22" stroke="none"/><path d="M4.2 19.2c1.4-6.2 4.1-9.2 7.8-9.2s6.4 3 7.8 9.2"/>',
    pus: '<path d="M4.2 19.2c1.4-6.2 4.1-9.2 7.8-9.2s6.4 3 7.8 9.2z" fill="currentColor" fill-opacity=".12" stroke="none"/><path d="M4.2 19.2c1.4-6.2 4.1-9.2 7.8-9.2s6.4 3 7.8 9.2"/><circle cx="12" cy="15.4" r="2.4" fill="currentColor" stroke="none"/>',
    spark: '<path d="M11.6 5.4l1.6 3.9 3.9 1.6-3.9 1.6-1.6 3.9-1.6-3.9L6.1 10.9l3.9-1.6z" fill="currentColor" fill-opacity=".2"/><circle cx="15.8" cy="16.6" r="1.7" fill="currentColor" stroke="none"/>',
    ring: '<circle cx="12" cy="13" r="3.4" fill="currentColor" fill-opacity=".28" stroke="none"/><circle cx="12" cy="13" r="6.8" stroke-dasharray="1.8 3.4"/>',
    drop: '<path d="M12 3.8c3 3.8 5 6.4 5 9a5 5 0 0 1-10 0c0-2.6 2-5.2 5-9z" fill="currentColor" fill-opacity=".16"/><path d="M12 3.8c3 3.8 5 6.4 5 9a5 5 0 0 1-10 0c0-2.6 2-5.2 5-9z"/><path d="M10.2 13.4c.2 1.1 1 1.8 2.1 1.9"/>',
    mark: '<ellipse cx="8.6" cy="9.8" rx="3.2" ry="2.3" transform="rotate(-16 8.6 9.8)" fill="currentColor" fill-opacity=".7" stroke="none"/><ellipse cx="15.2" cy="14.6" rx="2.6" ry="1.9" transform="rotate(12 15.2 14.6)" fill="currentColor" fill-opacity=".7" stroke="none"/><path d="M4.6 18.8c3.4.8 6.8.5 9.8-1"/>',
    flake: '<path d="M6.6 6.6c1.5-1.3 3.3-1.2 4.5.3"/><path d="M4.4 11.6c1.9-1.6 4.2-1.5 6 .1"/><path d="M12.4 8.8c1.7-1.3 3.8-1.1 5.1.5"/><path d="M6.2 16.8c1.8-1.4 3.9-1.3 5.5.2"/><path d="M13 15.4c1.5-1.1 3.3-1 4.5.3"/>',
    dry: '<path d="M12 3.9c2.9 3.7 4.7 6.3 4.7 8.7a4.7 4.7 0 0 1-9.4 0c0-2.4 1.8-5 4.7-8.7z" stroke-dasharray="3.2 2.6"/><path d="M10.2 12.2l1.7 1.4-1.6 1.7"/>',
    blush: '<circle cx="12" cy="12.4" r="6.9" fill="currentColor" fill-opacity=".07"/><circle cx="12" cy="12.4" r="6.9"/><path d="M9 11.2v1.4M15 11.2v1.4"/><path d="M9.4 15.2c1.5 1.1 3.7 1.1 5.2 0"/><ellipse cx="7.6" cy="13.6" rx="1.5" ry="1" fill="currentColor" stroke="none" fill-opacity=".45"/><ellipse cx="16.4" cy="13.6" rx="1.5" ry="1" fill="currentColor" stroke="none" fill-opacity=".45"/>',
    heat: '<circle cx="12" cy="12" r="3.4" fill="currentColor" fill-opacity=".2"/><circle cx="12" cy="12" r="3.4"/><path d="M12 3.9v2.2M12 17.9v2.2M3.9 12h2.2M17.9 12h2.2M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6"/>',
    alert: '<path d="M12 5.1 20.1 19.3H3.9z" fill="currentColor" fill-opacity=".14"/><path d="M12 5.1 20.1 19.3H3.9z"/><path d="M12 10.2v3.8"/><circle cx="12" cy="16.7" r=".95" fill="currentColor" stroke="none"/>',
    line: '<path d="M4.6 8.4c2.4-1.9 5-1.9 7.3 0s4.9 1.9 7.3 0"/><path d="M4.6 12.6c2.4-1.9 5-1.9 7.3 0s4.9 1.9 7.3 0"/><path d="M4.6 16.8c2.4-1.9 5-1.9 7.3 0s4.9 1.9 7.3 0"/>',
    itch: '<path d="M4.4 7.4c1.6-1.8 3.4-1.8 5 0s3.4 1.8 5 0 2.6-1.5 3.8-.4"/><path d="M4.4 12c1.6-1.8 3.4-1.8 5 0s3.4 1.8 5 0 2.6-1.5 3.8-.4"/><path d="M4.4 16.6c1.6-1.8 3.4-1.8 5 0s3.4 1.8 5 0 2.6-1.5 3.8-.4"/><circle cx="7.8" cy="20.2" r="1.15" fill="currentColor" stroke="none"/><circle cx="12.4" cy="19.6" r=".85" fill="currentColor" stroke="none"/><circle cx="16.6" cy="20.4" r="1" fill="currentColor" stroke="none"/>',
    pores: '<circle cx="8.8" cy="9.2" r="2.3" fill="currentColor" fill-opacity=".18"/><circle cx="15.2" cy="7.8" r="1.6"/><circle cx="12.4" cy="14.8" r="2.7" fill="currentColor" fill-opacity=".18"/><circle cx="6.6" cy="15.6" r="1.3"/><circle cx="17.4" cy="14.2" r="1.1"/>',
    fuzz: '<path d="M4.8 18.8h14.4"/><path d="M7.4 18.2c.2-2.6 1-4.6 2.4-6"/><path d="M12 18.2c0-2.8.8-5 2.2-6.6"/><path d="M16.6 18.2c-.2-2.4-.9-4.2-2.1-5.4"/><circle cx="7.4" cy="10.6" r="1" fill="currentColor" stroke="none"/><circle cx="17.2" cy="10.8" r=".9" fill="currentColor" stroke="none"/>',
    scalp: '<circle cx="12" cy="12.4" r="6.4" fill="currentColor" fill-opacity=".12"/><circle cx="12" cy="12.4" r="6.4"/><path d="M5.8 10c1.5-2.6 3.5-3.9 6.2-3.9s4.7 1.3 6.2 3.9"/><circle cx="9.6" cy="13.4" r=".95" fill="currentColor" stroke="none"/><circle cx="13.2" cy="15.6" r=".8" fill="currentColor" stroke="none"/><circle cx="15" cy="12.4" r=".65" fill="currentColor" stroke="none"/>',
    foam: '<circle cx="9" cy="10.2" r="3.3" fill="currentColor" fill-opacity=".14"/><circle cx="9" cy="10.2" r="3.3"/><circle cx="15.4" cy="8.8" r="1.9"/><circle cx="14.6" cy="15.2" r="2.7" fill="currentColor" fill-opacity=".14"/><circle cx="14.6" cy="15.2" r="2.7"/><circle cx="7.4" cy="16.6" r="1.25"/>',
    foot: '<ellipse cx="12" cy="15" rx="4.5" ry="5.9" fill="currentColor" fill-opacity=".14"/><ellipse cx="12" cy="15" rx="4.5" ry="5.9"/><circle cx="8.5" cy="7.4" r="1.5" fill="currentColor" stroke="none"/><circle cx="11.5" cy="6.1" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.3" cy="6.5" r="1.05" fill="currentColor" stroke="none"/><circle cx="16.6" cy="7.9" r=".85" fill="currentColor" stroke="none"/>',
    eye: '<path d="M2.9 12.1c2.6-3.7 5.6-5.5 9.1-5.5s6.5 1.8 9.1 5.5c-2.6 3.7-5.6 5.5-9.1 5.5s-6.5-1.8-9.1-5.5z" fill="currentColor" fill-opacity=".1"/><path d="M2.9 12.1c2.6-3.7 5.6-5.5 9.1-5.5s6.5 1.8 9.1 5.5c-2.6 3.7-5.6 5.5-9.1 5.5s-6.5-1.8-9.1-5.5z"/><circle cx="12" cy="12.1" r="2.9" fill="currentColor" fill-opacity=".18"/><circle cx="12" cy="12.1" r="2.9"/><path d="M12 19.9c1.6 1.1 2.4 2 2.4 3"/>',
    shield: '<path d="M12 3.4 19 6.1v5.1c0 4.2-2.6 7.4-7 9.4-4.4-2-7-5.2-7-9.4V6.1z" fill="currentColor" fill-opacity=".12"/><path d="M12 3.4 19 6.1v5.1c0 4.2-2.6 7.4-7 9.4-4.4-2-7-5.2-7-9.4V6.1z"/><path d="M9.1 12.2l2.1 2.1 3.8-4.1"/>',
  };

  function ico(name, cls) {
    return '<span class="' + (cls || 'ico') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' +
      (ICONS[name] || ICONS.dots) + '</svg></span>';
  }

  var CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l7 7-7 7"/></svg>';
  var BACKV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>';
  var CHECKV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.4 9.8 17.2 19 7.4"/></svg>';
  var MARK = '<span class="mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18"/></svg></span>';

  /* pixel character (ISOL) — header, start card and done banner */
  var SPARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.1 7.7 7.7 2.1-7.7 2.1L12 21.8l-2.1-7.7L2.2 12l7.7-2.1z"/></svg>';

  function mascot(cls) {
    return '<span class="mascot' + (cls ? ' ' + cls : '') + '">' +
      '<img src="silver-heart.jpg?v=20261209en2" alt="ISOL pixel character" decoding="async"></span>';
  }

  function sparks() {
    return '<span class="spark s1">' + SPARK + '</span><span class="spark s2">' + SPARK + '</span>';
  }

  function mast() {
    return '<header class="mast mini">' +
      '<div class="mast-top">' + mascot('xs') +
      '<span class="wm">ISOL SKIN GUIDE</span><span class="mast-sub">Skin concern guide</span></div>' +
      '</header>';
  }

  function startCard() {
    return '<section class="hero" aria-label="Start the concern questions">' + mascot('md') +
      '<div class="hero-body"><span class="hero-eye">3 MIN SKIN CHECK</span>' +
      '<p class="hero-t">Let\'s look at your skin today</p>' +
      '<p class="hero-s">Ingredients, treatments and home care in one place</p></div>' +
      sparks() + '</section>';
  }

  function doneCard(sub) {
    return '<section class="done" aria-label="Check complete">' + mascot('md') +
      '<div class="done-body"><span class="done-eye">CHECK DONE</span>' +
      '<p class="done-t">Your guide is ready</p>' +
      '<p class="done-s">' + esc(sub || 'Ingredients and home care, matched to your answers') + '</p></div>' +
      sparks() + '</section>';
  }

  /* ---------------- question flow ---------------- */

  function q1Options() { return FLOW.steps.q1.options; }

  function q1Option(id) {
    var opts = q1Options();
    for (var i = 0; i < opts.length; i++) if (opts[i].id === id) return opts[i];
    return null;
  }

  function q1Short(id) { var o = q1Option(id); return o ? o.short : id; }

  function groupLabel(g) {
    var gs = FLOW.steps.q1.groups || [];
    for (var i = 0; i < gs.length; i++) if (gs[i].id === g) return gs[i].label;
    return '';
  }

  /* ---------------- Q1 (everything open) --------------

     No group is locked in the global edition, so concernLocked() is always false. */

  function groupIsPro(g) {
    var gs = FLOW.steps.q1.groups || [];
    for (var i = 0; i < gs.length; i++) if (gs[i].id === g) return !!gs[i].pro;
    return false;
  }

  function concernLocked(id) {
    var o = q1Option(id);
    return !!(o && groupIsPro(o.group) && !isPro());
  }

  /* kept for compatibility — nothing is locked in this edition */
  function openConcernLock(id) {
    var o = q1Option(id);
    S.lockConcernId = o ? o.id : '';
    S.lockConcern = o ? o.label : '';
    S.lockHint = o ? 'concern' : '';
    S.lockQuiz = true;
    S.tab = 'pick';
    render();
  }

  /* entry guard — nothing is locked in this edition, so this returns false */

  function chainResultIds(start) {
    var out = [], seen = {};
    function walk(stepId) {
      if (!stepId || !FLOW.steps[stepId] || seen[stepId]) return;
      seen[stepId] = true;
      var step = FLOW.steps[stepId];
      for (var i = 0; i < step.options.length; i++) {
        var o = step.options[i];
        if (typeof o.result === 'string') out.push(o.result);
        if (o.map && o.map.to) {
          for (var k in o.map.to) { if (o.map.to[k]) out.push(o.map.to[k]); }
        }
        if (o.next) walk(o.next);
      }
    }
    walk(start);
    return unique(out);
  }

  function resultGroups() {
    var map = {}, opts = q1Options();
    for (var i = 0; i < opts.length; i++) {
      var ids = chainResultIds(opts[i].next);
      for (var k = 0; k < ids.length; k++) {
        if (!map[ids[k]]) map[ids[k]] = [];
        if (map[ids[k]].indexOf(opts[i].group) === -1) map[ids[k]].push(opts[i].group);
      }
    }
    return map;
  }

  function hashLockedTarget() {
    var h = (typeof location !== 'undefined' && location.hash) ? String(location.hash) : '';
    if (!h) return '';
    var m = h.replace(/^#\/?/, '').match(/^(?:q1|q|concern|pick|result|r)\s*[=\/:]\s*([a-z0-9_-]+)/i);
    if (!m) return '';
    var key = String(m[1]).toLowerCase();
    var o = q1Option(key);
    if (o) return groupIsPro(o.group) ? key : '';
    var groups = resultGroups()[key];
    if (!groups || !groups.length) return '';
    for (var i = 0; i < groups.length; i++) if (groupIsPro(groups[i])) return key;
    return '';
  }

  function guardEntry() {
    if (isPro()) return false;
    var key = hashLockedTarget();
    if (!key) return false;
    var o = q1Option(key);
    S.lockConcernId = o ? o.id : '';
    S.lockConcern = o ? o.label : '';
    S.lockHint = o ? 'concern' : 'result';
    S.lockQuiz = true;
    S.tab = 'pick';
    try {
      if (typeof history !== 'undefined' && history.replaceState) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    } catch (e) { /* nothing to do */ }
    return true;
  }

  function orderPicks(list) {
    var order = [];
    var opts = q1Options();
    for (var i = 0; i < opts.length; i++) order.push(opts[i].id);
    return list.slice().sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
  }

  /* follow the first option to list the remaining step ids from here */
  function chainOf(start) {
    var out = [], id = start;
    while (id && FLOW.steps[id]) {
      out.push(id);
      var step = FLOW.steps[id], next = null;
      for (var i = 0; i < step.options.length; i++) {
        if (step.options[i].next) { next = step.options[i].next; break; }
      }
      id = next;
    }
    return out;
  }

  /* the follow-up questions for the chosen concerns, in order */
  function queueFor(picked) {
    var out = [];
    for (var i = 0; i < picked.length; i++) {
      if (concernLocked(picked[i])) continue;
      var o = q1Option(picked[i]);
      if (!o || !o.next) continue;
      var ch = chainOf(o.next);
      for (var k = 0; k < ch.length; k++) out.push({ item: picked[i], step: ch[k] });
    }
    return out;
  }

  function queue() { return queueFor(S.picked); }

  function progress() {
    var q = queue();
    var total, index;
    if (S.stage === 'result') {
      total = 1 + q.length;
      index = total;
    } else if (S.stage === 'ask') {
      total = 1 + q.length;
      index = 2 + S.idx;
    } else {
      total = 1 + q.length;
      index = 1;
    }
    if (total < 1) total = 1;
    if (index > total) index = total;
    return { index: index, total: total };
  }

  function findOption(stepId, optId) {
    var step = FLOW.steps[stepId];
    if (!step) return null;
    for (var i = 0; i < step.options.length; i++) {
      if (step.options[i].id === optId) return step.options[i];
    }
    return null;
  }

  function togglePick(id) {
    if (!q1Option(id)) return;
    if (concernLocked(id)) { openConcernLock(id); return; }
    var i = S.picked.indexOf(id);
    if (i > -1) S.picked.splice(i, 1);
    else S.picked.push(id);
    S.picked = orderPicks(S.picked);
    S.saved = [];
    render();
  }

  function goNext() {
    var locked = '';
    for (var li = 0; li < S.picked.length; li++) {
      if (concernLocked(S.picked[li])) { locked = S.picked[li]; break; }
    }
    if (locked) { openConcernLock(locked); return; }
    var q = queue();
    if (!q.length) { showToast('Choose at least one concern'); return; }
    var first = -1;
    for (var i = 0; i < q.length; i++) {
      if (!S.answers[q[i].step]) { first = i; break; }
    }
    S.saved = [];
    if (first === -1) { S.stage = 'result'; }
    else { S.stage = 'ask'; S.idx = first; }
    render();
  }

  function choose(stepId, optId) {
    var opt = findOption(stepId, optId);
    if (!opt) return;
    S.answers[stepId] = optId;
    S.saved = [];
    var q = queue();
    var at = -1;
    for (var i = 0; i < q.length; i++) if (q[i].step === stepId) at = i;
    if (at < 0) return;
    if (at + 1 >= q.length) { S.stage = 'result'; }
    else { S.stage = 'ask'; S.idx = at + 1; }
    render();
  }

  function back() {
    var q = queue();
    if (S.stage === 'result') {
      if (!q.length) { S.stage = 'q1'; render(); return; }
      S.stage = 'ask';
      S.idx = q.length - 1;
      delete S.answers[q[q.length - 1].step];
      render();
      return;
    }
    if (S.stage === 'ask') {
      var ask = q[S.idx];
      if (ask) delete S.answers[ask.step];
      if (S.idx > 0) S.idx -= 1;
      else S.stage = 'q1';
      render();
      return;
    }
  }

  function restart() {
    S.picked = [];
    S.answers = {};
    S.idx = 0;
    S.stage = 'q1';
    S.saved = [];
    render();
  }

  /* the result id one chosen concern arrives at */
  function resolveItem(itemId) {
    if (concernLocked(itemId)) return '';
    var o = q1Option(itemId);
    if (!o || !o.next) return '';
    var stepId = o.next;
    while (stepId) {
      var ans = S.answers[stepId];
      if (!ans) return '';
      var opt = findOption(stepId, ans);
      if (!opt) return '';
      if (opt.result) return opt.result;
      if (opt.map) return opt.map.to[S.answers[opt.map.from]] || '';
      stepId = opt.next;
    }
    return '';
  }

  function resolvedList() {
    var out = [];
    for (var i = 0; i < S.picked.length; i++) {
      var id = resolveItem(S.picked[i]);
      if (!id) continue;
      out.push({ item: S.picked[i], id: id });
    }
    return out;
  }

  /* ---------------- combined strategy · conflicts · routine ---------------- */

  function ruleCtx(list) {
    var ids = [], acts = {}, i;
    for (i = 0; i < list.length; i++) ids.push(list[i].id);
    for (i = 0; i < list.length; i++) {
      var ra = actsOf(resultById(list[i].id));
      for (var ai = 0; ai < ra.length; ai++) acts[ra[ai]] = true;
    }
    return {
      picked: S.picked,
      list: list,
      has: function (q) { return S.picked.indexOf(q) > -1; },
      hasRes: function (id) { return ids.indexOf(id) > -1; },
      otherThan: function (id) {
        for (var k = 0; k < ids.length; k++) if (ids[k] !== id) return true;
        return false;
      },
      actCount: function (arr) {
        var n = 0;
        for (var k = 0; k < arr.length; k++) if (acts[arr[k]]) n++;
        return n;
      }
    };
  }

  function strategyFor(ctx) {
    var hit = [];
    for (var i = 0; i < MIX_RULES.length; i++) {
      if (MIX_RULES[i].test(ctx)) hit.push(MIX_RULES[i]);
    }
    if (!hit.length) hit = [MIX_RULES[MIX_RULES.length - 1]];
    return { primary: hit[0], extras: hit.slice(1, 3) };
  }

  function conflictTags(list) {
    var acts = {};
    for (var i = 0; i < list.length; i++) {
      var ra = actsOf(resultById(list[i].id));
      for (var j = 0; j < ra.length; j++) acts[ra[j]] = true;
    }
    var out = [];
    for (var c = 0; c < CONFLICTS.length; c++) {
      var rule = CONFLICTS[c];
      if (!acts[rule.a]) continue;
      var b = rule.b, hit = null;
      for (var k = 0; k < b.length; k++) if (acts[b[k]]) { hit = b[k]; break; }
      if (!hit) continue;
      var dup = false;
      for (var o = 0; o < out.length; o++) if (out[o].tag === rule.tag) dup = true;
      if (!dup) out.push({ tag: rule.tag, line: rule.line, pairs: [rule.a + '|' + hit] });
    }
    return out;
  }

  /* ---------------- My Shelf ---------------- */

  function productByName(name) {
    var n = String(name || '').replace(/\s+/g, '').toLowerCase();
    if (!n) return null;
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].name.replace(/\s+/g, '').toLowerCase() === n) return PRODUCTS[i];
    }
    return null;
  }

  function kitHas(id) {
    return safeGet(KIT_PREFIX + id) !== null;
  }

  /* owned products — reads stored keys only (no writes on load) */
  function kitOwned() {
    var keys = allKeys(KIT_PREFIX);
    var have = {}, customs = [], i;
    for (i = 0; i < keys.length; i++) {
      var k = keys[i], tail = k.slice(KIT_PREFIX.length);
      if (safeGet(k) === null) continue;
      if (tail.indexOf('c_') === 0) customs.push(tail);
      else have[tail] = true;
    }
    var out = [];
    for (i = 0; i < PRODUCTS.length; i++) {
      if (have[PRODUCTS[i].id]) out.push(PRODUCTS[i]);
    }
    for (i = 0; i < customs.length; i++) {
      var raw = safeGet(KIT_PREFIX + customs[i]);
      if (!raw) continue;
      var o = null;
      try { o = JSON.parse(raw); } catch (e) { o = { name: raw }; }
      if (!o || !o.name) continue;
      var acts = (o.acts && o.acts.length) ? o.acts.slice() : guessActs(o.name);
      out.push({
        id: customs[i], name: String(o.name), ing: 'Added by me',
        acts: acts, group: 'Added by me', use: o.use || '', custom: true
      });
    }
    return out;
  }

  function kitToggle(id) {
    if (!productById(id)) return false;
    var key = KIT_PREFIX + id;
    if (safeGet(key) !== null) safeRemove(key);
    else safeSet(key, '1');
    return true;
  }

  /* add by hand — tick it if the name matches, otherwise store a new key */
  function kitAdd(name) {
    var clean = String(name === undefined || name === null ? '' : name).replace(/\s+/g, ' ').trim().slice(0, 28);
    if (!clean) return { ok: false, reason: 'empty' };
    var built = productByName(clean);
    if (built) {
      if (!kitHas(built.id)) kitToggle(built.id);
      return { ok: true, dup: true, name: built.name };
    }
    var owned = kitOwned();
    for (var i = 0; i < owned.length; i++) {
      if (owned[i].custom && owned[i].name === clean) return { ok: true, dup: true, name: clean };
    }
    var base = 'c_' + String(new Date().getTime());
    var key = KIT_PREFIX + base, n = 1;
    while (safeGet(key) !== null) { key = KIT_PREFIX + base + '_' + n; n++; }
    var payload = JSON.stringify({ name: clean, acts: guessActs(clean) });
    if (!safeSet(key, payload)) return { ok: false, reason: 'storage' };
    return { ok: true, dup: false, name: clean, key: key };
  }

  function kitRemove(id) {
    return safeRemove(KIT_PREFIX + id);
  }

  /* match recommendations to owned products by ingredient family */
  function kitMatchProducts(list) {
    var owned = kitOwned();
    var out = [], seen = {}, i, k;
    for (i = 0; i < list.length; i++) {
      var r = resultById(list[i].id);
      var ra = actsOf(r);
      if (!r || !ra.length) continue;
      for (k = 0; k < owned.length; k++) {
        var p = owned[k];
        if (!p.acts) continue;
        var hit = false;
        for (var a = 0; a < ra.length; a++) if (p.acts.indexOf(ra[a]) > -1) hit = true;
        if (!hit) continue;
        if (seen[p.id]) continue;
        seen[p.id] = true;
        out.push({ p: p, r: r });
      }
    }
    return out;
  }

  function kitBadgeHtml(list) {
    var hits = kitMatchProducts(list || []);
    if (!hits.length) return '';
    var shown = hits.slice(0, 3);
    var lis = shown.map(function (h) {
      return '<li><b class="kitnote-name">' + esc(h.p.name) + '</b>' +
        '<span class="kitnote-use">' + esc(h.r.short + ' · ' + h.r.dose) + '</span></li>';
    }).join('');
    var more = hits.length > shown.length
      ? '<p class="kitnote-more">and ' + (hits.length - shown.length) + ' more</p>' : '';
    return '<section class="kitnote" aria-label="Products you already own">' +
      '<div class="kitnote-top"><span class="kitnote-k">MY SHELF</span>' +
      '<h2 class="kitnote-t">Use what you already have</h2></div>' +
      '<ul class="kitnote-list">' + lis + '</ul>' + more +
      '<button type="button" class="kitnote-go" data-act="go-kit">Open My Shelf</button>' +
      '</section>';
  }

  /* ---------------- Amazon picks ---------------- */

  /* number formatting helper (prices are not shown for Amazon picks) */
  function won(n) {
    var s = String(Math.round(Number(n) || 0)), out = '';
    for (var i = 0; i < s.length; i++) {
      if (i && (s.length - i) % 3 === 0) out += ',';
      out += s.charAt(i);
    }
    return out;
  }

  /* picks for a result — not attached to pharmacy-only or referral results */
  function shopLinksForResult(r) {
    if (!r) return [];
    if (noShopScreen(r)) return [];
    if (r.shopIds) {
      var picked = [];
      for (var s = 0; s < r.shopIds.length; s++) {
        for (var t = 0; t < SHOP_LINKS.length; t++) {
          if (SHOP_LINKS[t].id === r.shopIds[s]) picked.push(SHOP_LINKS[t]);
        }
      }
      return picked;
    }
    var acts = actsOf(r);
    if (!acts.length) return [];
    var out = [];
    for (var i = 0; i < SHOP_LINKS.length; i++) {
      for (var a = 0; a < acts.length; a++) {
        if (SHOP_LINKS[i].acts.indexOf(acts[a]) > -1) { out.push(SHOP_LINKS[i]); break; }
      }
    }
    return out;
  }

  /* combined plan — unique picks for the chosen concerns, first four */
  function shopLinksForList(list) {
    var out = [], seen = {};
    for (var i = 0; i < list.length; i++) {
      var ls = shopLinksForResult(resultById(list[i].id));
      for (var k = 0; k < ls.length; k++) {
        if (seen[ls[k].id]) continue;
        seen[ls[k].id] = true;
        out.push(ls[k]);
      }
    }
    return cap(out, 4);
  }

  function shopLinkBy(field, id) {
    for (var i = 0; i < SHOP_LINKS.length; i++) {
      var bag = SHOP_LINKS[i][field];
      if (bag && bag.indexOf(id) > -1) return SHOP_LINKS[i];
    }
    return null;
  }

  /* every product link resolves through amzUrl() so AMAZON_TAG applies everywhere */
  function linkHref(l) {
    if (!l) return 'https://www.amazon.com/';
    return amzUrl(l.url || l.q || l.product || l.ing || '');
  }

  function shopAnchor(l, cls) {
    return '<a class="' + cls + '" href="' + esc(linkHref(l)) + '" target="_blank" rel="noopener sponsored">' +
      '<span class="shop-top"><span class="shop-k">View on Amazon</span>' +
      '<span class="shop-ing">' + esc(l.ing) + '</span></span>' +
      '<span class="shop-t">' + esc(l.product) + '</span>' +
      '</a>';
  }

  function shopMini(l) {
    return '<a class="shop-mini" href="' + esc(linkHref(l)) + '" target="_blank" rel="noopener sponsored"' +
      ' aria-label="Open ' + esc(l.product) + ' on Amazon">Amazon</a>';
  }

  function shopBlock(links, title) {
    if (!links || !links.length) return '';
    return '<section class="shop" aria-label="Amazon picks">' +
      '<div class="shop-head"><span class="shop-hk">AMAZON</span>' +
      '<h2 class="shop-h">' + esc(title || 'Picks for this ingredient') + '</h2></div>' +
      links.map(function (l) { return shopAnchor(l, 'shop-a'); }).join('') +
      '</section>';
  }

  /* affiliate disclosure — at the bottom of any screen showing product links */
  function shopNoteHtml() {
    return '<p class="shop-note">' + esc(SHOP_NOTE) + '</p>';
  }

  /* home-item links — shown with a short tag instead of the product name */
  function homeShopHtml(ids) {
    if (!ids || !ids.length) return '';
    var out = [];
    for (var i = 0; i < ids.length; i++) {
      var l = shopById(ids[i]);
      if (!l) continue;
      out.push('<a class="home-shop" href="' + esc(linkHref(l)) + '" target="_blank" rel="noopener sponsored"' +
        ' aria-label="Open ' + esc(l.product) + ' on Amazon">' +
        '<i class="home-shop-k">Amazon</i>' + esc(l.tag || l.ing) + '</a>');
    }
    return out.length ? '<em class="home-shops">' + out.join('') + '</em>' : '';
  }

  /* whether a result's picks include household items — used for the block title */
  function anyHomeLink(links) {
    for (var i = 0; i < (links || []).length; i++) if (links[i].home) return true;
    return false;
  }

  /* no household links on screens that are about seeing a doctor */
  function noShopScreen(r) {
    if (!r) return true;
    if (r.status === 'alert') return true;
    return ['See a doctor today', 'Doctor recommended', 'Pharmacy shampoo', 'Pause the treatment'].indexOf(r.badge) > -1;
  }

  /* show the affiliate note if any household link is visible */
  function homeBaseHasShop() {
    var list = (typeof HOMECARE_BASE !== 'undefined') ? HOMECARE_BASE : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].shops && list[i].shops.length) return true;
    }
    return false;
  }

  /* ---------------- ingredient conflict warnings ---------------- */

  function actsInPlay(list) {
    var acts = {}, i, k, a;
    for (i = 0; i < list.length; i++) {
      var ra = actsOf(resultById(list[i].id));
      for (a = 0; a < ra.length; a++) acts[ra[a]] = true;
    }
    var owned = kitOwned();
    for (i = 0; i < owned.length; i++) {
      var pa = owned[i].acts || [];
      for (k = 0; k < pa.length; k++) acts[pa[k]] = true;
    }
    return acts;
  }

  function conflictWarnings(list) {
    var acts = actsInPlay(list || []);
    var out = [], pairSeen = {}, tagSeen = {}, i, k, j;
    for (i = 0; i < CONFLICT_WARN.length; i++) {
      var w = CONFLICT_WARN[i];
      var am = [], bm = [];
      for (k = 0; k < w.a.length; k++) if (acts[w.a[k]]) am.push(w.a[k]);
      for (k = 0; k < w.b.length; k++) if (acts[w.b[k]]) bm.push(w.b[k]);
      if (!am.length || !bm.length) continue;
      if (tagSeen[w.tag]) continue;
      tagSeen[w.tag] = true;
      var pairs = [];
      for (k = 0; k < am.length; k++) {
        for (j = 0; j < bm.length; j++) {
          pairSeen[am[k] + '|' + bm[j]] = true;
          pairs.push(am[k] + '|' + bm[j]);
        }
      }
      out.push({ tag: w.tag, why: w.why, tip: w.tip, kind: 'strong', pairs: pairs });
    }
    /* merge the schedule conflicts into the same badge (skip pairs already covered) */
    for (i = 0; i < CONFLICTS.length; i++) {
      var rule = CONFLICTS[i];
      if (!acts[rule.a]) continue;
      var hit = null;
      for (k = 0; k < rule.b.length; k++) {
        if (acts[rule.b[k]]) { hit = rule.b[k]; break; }
      }
      if (!hit) continue;
      if (pairSeen[rule.a + '|' + hit] || pairSeen[hit + '|' + rule.a]) continue;
      if (tagSeen[rule.tag]) continue;
      tagSeen[rule.tag] = true;
      out.push({
        tag: rule.tag,
        why: rule.line,
        tip: rule.kind === 'schedule'
          ? 'Do not overlap them on the same day — alternate.'
          : 'Split them between morning and evening.',
        kind: rule.kind === 'schedule' ? 'schedule' : 'care',
        pairs: [rule.a + '|' + hit]
      });
    }
    return out;
  }

  /* the warnings actually shown — same rule as warnBadgeHtml (max 2) */
  function shownWarnings(list) {
    return conflictWarnings(list || []).slice(0, 2);
  }

  /* drop pairs already shown as warnings so nothing appears twice */
  function banTagsAfterWarnings(list) {
    var ws = shownWarnings(list);
    return conflictTags(list).filter(function (t) {
      var tp = t.pairs || [];
      for (var i = 0; i < ws.length; i++) {
        if (ws[i].tag === t.tag) return false;
        var wp = ws[i].pairs || [];
        for (var k = 0; k < wp.length; k++) {
          for (var j = 0; j < tp.length; j++) {
            var a = wp[k].split('|'), b = tp[j].split('|');
            if ((a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0])) return false;
          }
        }
      }
      return true;
    });
  }

  function warnBadgeHtml(list) {
    var ws = conflictWarnings(list || []);
    if (!ws.length) return '';
    var shown = shownWarnings(list);
    var lis = shown.map(function (w) {
      return '<li><b class="warn-tag">' + esc(w.tag) + '</b>' +
        '<span class="warn-why">' + esc(w.why) + '</span>' +
        '<em class="warn-tip">' + esc(w.tip) + '</em></li>';
    }).join('');
    var more = ws.length > shown.length
      ? '<p class="warn-more">' + (ws.length - shown.length) + ' more pairs to watch</p>' : '';
    return '<section class="warn" role="alert" aria-label="Ingredient conflict warning">' +
      '<div class="warn-top"><span class="warn-ic" aria-hidden="true">!</span>' +
      '<b class="warn-h">Do not apply together</b></div>' +
      '<ul class="warn-list">' + lis + '</ul>' + more + '</section>';
  }

  /* ---------------- routine and home care checklist ---------------- */

  function rtDay() { return S.viewDate || todayISO(); }

  function recordOn(date) {
    var raw = safeGet(LOG_PREFIX + 'd' + date);
    if (raw) {
      try { var r = normRecord(JSON.parse(raw)); if (r) return r; } catch (e) { /* skip */ }
    }
    var logs = allLogs();
    for (var i = 0; i < logs.length; i++) if (logs[i].date === date) return logs[i];
    return null;
  }

  function homecareItems() {
    var out = [];
    for (var i = 0; i < HOMECARE_BASE.length; i++) {
      var b = HOMECARE_BASE[i];
      out.push(typeof b === 'string' ? b : b.t);
    }
    return out;
  }

  /* build the routine from that day's record, or use the base routine */
  function routineForDate(date) {
    var rec = recordOn(date);
    var ids = [];
    if (rec) ids = (rec.states && rec.states.length) ? rec.states.slice() : (rec.state ? [rec.state] : []);
    if (!ids.length) {
      return { am: ROUTINE_BASE.am.slice(), pm: ROUTINE_BASE.pm.slice(), base: true };
    }
    var rt = buildRoutine(ids.map(function (id) { return { id: id }; }));
    rt.base = false;
    return rt;
  }

  function rtKey(date, sec, text) {
    return RT_PREFIX + date + '_' + sec + '_' + hashStr(text);
  }

  function rtDone(date, sec, text) {
    return safeGet(rtKey(date, sec, text)) === '1';
  }

  function rtToggle(date, sec, text) {
    var key = rtKey(date, sec, text);
    if (safeGet(key) === '1') safeRemove(key);
    else safeSet(key, '1');
  }

  function countDone(date, sec, arr) {
    var n = 0;
    for (var i = 0; i < arr.length; i++) if (rtDone(date, sec, arr[i])) n++;
    return { n: n, total: arr.length };
  }

  /* one-line summary for a recent record, e.g. 'Home care 3/5 · Morning and evening done' */
  function rtSummary(date) {
    var rt = routineForDate(date);
    var am = countDone(date, 'am', rt.am);
    var pm = countDone(date, 'pm', rt.pm);
    var hc = countDone(date, 'hc', homecareItems());
    function label(cnt, name) {
      if (!cnt.total) return '';
      if (cnt.n >= cnt.total) return name + ' done';
      if (cnt.n > 0) return name + ' ' + cnt.n + '/' + cnt.total;
      return '';
    }
    var a = label(am, 'Morning'), p = label(pm, 'Evening');
    var parts = [];
    if (hc.n > 0) parts.push('Home care ' + hc.n + '/' + hc.total);
    if (a === 'Morning done' && p === 'Evening done') parts.push('Morning and evening done');
    else {
      if (a) parts.push(a);
      if (p) parts.push(p);
    }
    return { am: am, pm: pm, hc: hc, text: parts.join(' · ') };
  }

  function rtDates() {
    var keys = allKeys(RT_PREFIX), set = {}, out = [], i;
    for (i = 0; i < keys.length; i++) {
      var d = keys[i].slice(RT_PREFIX.length).split('_')[0];
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || set[d]) continue;
      set[d] = true;
      out.push(d);
    }
    return out;
  }

  /* earliest day the calendar reaches — last 90 days or the oldest record */
  function rtOldest() {
    var min = lastDays(90)[0];
    var logs = allLogs(), dts = rtDates(), i;
    for (i = 0; i < logs.length; i++) if (/^\d{4}-\d{2}-\d{2}$/.test(logs[i].date) && logs[i].date < min) min = logs[i].date;
    for (i = 0; i < dts.length; i++) if (dts[i] < min) min = dts[i];
    return min;
  }

  function shiftDay(step) {
    var d = parseISO(rtDay());
    d.setDate(d.getDate() + step);
    var next = isoOf(d);
    if (next > todayISO()) next = todayISO();
    var oldest = rtOldest();
    if (next < oldest) next = oldest;
    S.viewDate = next === todayISO() ? '' : next;
    S.calM = next.slice(0, 7);
    render();
  }

  function hasMoist(steps) {
    for (var i = 0; i < steps.length; i++) {
      if (/cream|lotion|oil|ampoule|serum|moisturi/i.test(steps[i])) return true;
    }
    return false;
  }

  /* for the evening finish — a serum alone is not moisturizing, so check for a cream or oil */
  function hasCream(steps) {
    for (var i = 0; i < steps.length; i++) {
      if (/cream|lotion|oil|ampoule|serum|balm|moisturi/i.test(steps[i])) return true;
    }
    return false;
  }

  function cap(arr, n) {
    return arr.length > n ? arr.slice(0, n) : arr;
  }

  function stripParen(s) {
    return String(s).replace(/\s*\([^)]*\)\s*$/, '');
  }

  /* words in a routine step that name an ingredient family — used for the 'alternate days' tag */
  var ACT_HINTS = {
    bha: /BHA|salicylic/i,
    aha: /AHA|glycolic|lactic|mandelic/i,
    pha: /PHA|gluconolactone/i,
    bpo: /benzoyl|peroxide|panoxyl/i,
    bakuchiol: /retinol|retinal|bakuchiol|adapalene|differin/i,
    hydroquinone: /hydroquinone|fade cream/i,
    vitaminc: /vitamin\s*C|ascorbic/i
  };

  /* tag steps that must not overlap on one day with '(alternate days)' */
  function markAlternate(entries) {
    var acts = {}, out = [], i;
    for (i = 0; i < entries.length; i++) {
      var ea = entries[i].acts || (entries[i].act ? [entries[i].act] : []);
      for (var m = 0; m < ea.length; m++) acts[ea[m]] = true;
    }
    var clash = {};
    for (i = 0; i < CONFLICTS.length; i++) {
      var rule = CONFLICTS[i];
      if (rule.kind !== 'schedule') continue;
      if (!acts[rule.a]) continue;
      for (var k = 0; k < rule.b.length; k++) {
        if (acts[rule.b[k]]) { clash[rule.a] = true; clash[rule.b[k]] = true; }
      }
    }
    for (i = 0; i < entries.length; i++) {
      var e = entries[i];
      var list = e.acts || (e.act ? [e.act] : []);
      var on = false;
      for (var n = 0; n < list.length; n++) {
        var key = list[n];
        if (!clash[key]) continue;
        /* only when the step text names that ingredient — never touch moisturizing or cleansing */
        if (ACT_HINTS[key] && ACT_HINTS[key].test(e.t)) on = true;
      }
      out.push(on ? stripParen(e.t) + ' (alternate days)' : e.t);
    }
    return out;
  }

  function buildRoutine(list) {
    var ids = [], i;
    for (i = 0; i < list.length; i++) ids.push(list[i].id);
    if (ids.indexOf('urgent') > -1) {
      return {
        am: ['Rinse the treatment off'], pm: ['See a dermatologist'],
        note: 'Put nothing on today — see a doctor first.'
      };
    }
    var amEnt = [], pmEnt = [];
    for (i = 0; i < list.length; i++) {
      var r = resultById(list[i].id);
      if (!r) continue;
      var ra = actsOf(r);
      if (r.am) for (var a = 0; a < r.am.length; a++) amEnt.push({ t: r.am[a], acts: ra });
      if (r.pm) for (var p = 0; p < r.pm.length; p++) pmEnt.push({ t: r.pm[p], acts: ra });
    }
    /* scalp shampoo before the face wash — hair first, then face */
    pmEnt.sort(function (x, y) {
      var xs = /shampoo/i.test(x.t) ? 0 : 1, ys = /shampoo/i.test(y.t) ? 0 : 1;
      return xs - ys;
    });
    var am = unique(markAlternate(amEnt));
    var pm = unique(markAlternate(pmEnt));
    var amSteps = cap(am, 3);
    var pmSteps = cap(pm, 3);
    var amOut = ['Lukewarm water rinse'].concat(amSteps);
    if (!hasMoist(amOut)) amOut.push('Moisturizer');
    amOut.push('Sunscreen SPF 30+');
    var pmOut;
    if (pmSteps.length && /shampoo/i.test(pmSteps[0])) pmOut = [pmSteps[0], 'Cleanse'].concat(pmSteps.slice(1));
    else pmOut = ['Cleanse'].concat(pmSteps);
    if (!hasCream(pmOut)) pmOut.push('Moisturizer');
    var tags = conflictTags(list);
    return {
      am: amOut,
      pm: pmOut,
      note: tags.length ? tags[0].line : 'If it stings or reddens, stop and just moisturize.'
    };
  }

  /* ---------------- shared pieces ---------------- */

  function answerChips(mode) {
    var out = [], q = queue(), i;
    if (mode === 'q1' || mode === 'full') {
      for (i = 0; i < S.picked.length; i++) {
        out.push('<span class="pick">' + esc(q1Short(S.picked[i])) + '</span>');
      }
    }
    if (mode === 'full' || mode === 'ask') {
      for (i = 0; i < q.length; i++) {
        var a = S.answers[q[i].step];
        if (!a) continue;
        var opt = findOption(q[i].step, a);
        if (opt) out.push('<span class="pick">' + esc(opt.short) + '</span>');
      }
    }
    if (mode === 'resolved') {
      var list = resolvedList();
      for (i = 0; i < list.length; i++) {
        var rr = resultById(list[i].id);
        if (rr) out.push('<span class="pick">' + esc(rr.short) + '</span>');
      }
    }
    return out.length ? '<div class="picks">' + out.join('') + '</div>' : '';
  }

  function barHtml() {
    var p = progress();
    var segs = [];
    for (var i = 0; i < p.total; i++) segs.push('<i class="' + (i < p.index ? 'on' : '') + '"></i>');
    var canBack = S.stage !== 'q1';
    return '<div class="qbar">' +
      '<button type="button" class="qback"' + (canBack ? ' data-act="back"' : ' disabled') + ' aria-label="Back">' + BACKV + '</button>' +
      '<div class="prog" role="progressbar" aria-label="Progress" aria-valuemin="1" aria-valuemax="' + p.total + '" aria-valuenow="' + p.index + '">' + segs.join('') + '</div>' +
      '<span class="step-n">' + p.index + ' / ' + p.total + '</span>' +
      '</div>';
  }

  function footNote() {
    return '<p class="foot-note">Reference only, not medical advice. If something is badly infected or will not heal, see a dermatologist.</p>' +
      legalLinksHtml();
  }

  /* ---------------- Terms · Privacy · Disclaimer ----------------

     Operator: ANISOL · Contact: parkpureun419@gmail.com
     Opened from the links under each screen and from the affiliate note. */

  var LEGAL_META = {
    terms: { k: 'TERMS', h: 'Terms of Use' },
    privacy: { k: 'PRIVACY', h: 'Privacy Policy' },
    disclaimer: { k: 'DISCLAIMER', h: 'Health & Affiliate Disclaimer' }
  };

  var LEGAL_CONTACT = 'parkpureun419@gmail.com';

  var LEGAL_BODY = {
    terms: [
      { h: '1. What this service is', p: [
        'ISOL SKIN GUIDE (https://anisolco.github.io/Skin-Care/en/) is a free reference guide that organizes ingredients, over-the-counter options, home care and a morning and evening routine around the skin concerns you choose. It is operated by ANISOL, and questions go to ' + LEGAL_CONTACT + '.',
        'Everything is free: all 26 concern questions, the reference for 54 ingredients, My Shelf (the products you own) and My Log (the calendar and routine check). There is no account, no payment and no subscription.'
      ] },
      { h: '2. No medical advice', p: [
        'This guide is not medical advice or a prescription, and it is not a substitute for a doctor. Ingredient and product information is general reference material, and individual skin reacts differently.',
        'If you suspect a skin condition, if symptoms are severe, or if something does not improve in about two weeks, see a dermatologist or another qualified clinician.'
      ] },
      { h: '3. Products, prices and links', p: [
        'Product names, availability and prices are set by the seller and can change at any time. Any purchase contract is between you and that seller, under that seller\'s terms.',
        'Product links may be affiliate links (including the Amazon Associates Program), which means the operator may earn a commission at no extra cost to you. See the disclaimer below.'
      ] },
      { h: '4. Changes to the service', p: [
        'The operator may change or discontinue the service, and will post important changes on the site in advance. Because the service is free, no refund obligation arises from discontinuation.'
      ] },
      { h: '5. Effective date', p: [
        'These terms apply from 2026-12-09. If they change, the change is posted on the site.'
      ] }
    ],
    privacy: [
      { h: '1. What you create inside the app', p: [
        'Your concern selections, My Shelf, saved records and routine checks are never sent to a server. They are stored only in your own browser storage (localStorage), and the operator cannot see them.',
        'If you clear your browser data, switch devices or use a private window, that data disappears with it and the operator cannot restore it.'
      ] },
      { h: '2. What the operator does not collect', p: [
        'There is no sign-up, no login, no payment and no contact form, so no name, email address or phone number is collected by this site.',
        'The site sets no cookies of its own and runs no visitor analytics.'
      ] },
      { h: '3. Third parties you may reach', p: [
        'If you follow a product link to Amazon, Amazon and its Associates Program apply their own privacy and cookie policies to that visit. The operator receives aggregate commission reports from Amazon, not your personal data.',
        'The site is served by GitHub Pages, which processes standard technical request logs under GitHub\'s privacy statement.'
      ] },
      { h: '4. Your control', p: [
        'Because records stay on your device, you can delete them at any time by clearing site data in your browser. For any privacy question, write to ' + LEGAL_CONTACT + '.'
      ] },
      { h: '5. Effective date', p: [
        'This policy applies from 2026-12-09. If it changes, the change is posted on the site.'
      ] }
    ],
    disclaimer: [
      { h: 'Health disclaimer', p: [
        'This site provides general skin care and ingredient information for adults. It is not medical advice or treatment, and it does not create a doctor-patient relationship.',
        'Patch test new products, follow the label, and stop using anything that stings, burns or blisters. If you are pregnant or breastfeeding, have a skin condition, or take prescription medication, ask a clinician before starting an active ingredient such as a retinoid, hydroquinone, benzoyl peroxide or an acid.',
        'Signs that need a doctor come before any home care: fever, spreading redness or swelling, severe pain, pus or oozing that worsens, or blisters.'
      ] },
      { h: 'Affiliate disclosure (FTC)', p: [
        'As an Amazon Associate, I earn from qualifying purchases. Product links are for ingredient reference only, not medical advice.',
        'Links are chosen for the ingredient or product type being discussed. The price you pay is the same whether or not a link is affiliated.'
      ] },
      { h: 'Contact', p: [
        'ANISOL · ' + LEGAL_CONTACT
      ] }
    ]
  };

  function legalLinksHtml(cls) {
    return '<p class="legal-links' + (cls ? ' ' + cls : '') + '">' +
      '<button type="button" class="legal-link" data-act="legal" data-val="terms">Terms</button>' +
      '<span class="legal-dot" aria-hidden="true">·</span>' +
      '<button type="button" class="legal-link" data-act="legal" data-val="privacy">Privacy</button>' +
      '<span class="legal-dot" aria-hidden="true">·</span>' +
      '<button type="button" class="legal-link" data-act="legal" data-val="disclaimer">Disclaimer</button>' +
      '</p>';
  }

  function viewLegal(kind) {
    var meta = LEGAL_META[kind] || LEGAL_META.terms;
    var body = LEGAL_BODY[kind] || LEGAL_BODY.terms;
    var out = [];

    out.push('<header class="mast small">' +
      '<div class="mast-top">' + mascot('xs') +
      '<span class="wm">ISOL SKIN GUIDE</span><span class="mast-sub">' + esc(meta.k) + '</span></div>' +
      '<h1 class="mast-h">' + esc(meta.h) + '</h1>' +
      '<p class="mast-p">Effective 2026-12-09 · ANISOL · Contact ' + esc(LEGAL_CONTACT) + '</p>' +
      '</header>');

    out.push('<section class="legal" aria-label="' + esc(meta.h) + '">');
    body.forEach(function (b) {
      out.push('<div class="legal-sec"><h2 class="legal-h">' + esc(b.h) + '</h2>' +
        b.p.map(function (t) { return '<p class="legal-p">' + esc(t) + '</p>'; }).join('') +
        '</div>');
    });
    out.push('</section>');

    out.push('<button type="button" class="pro-back" data-act="legal-back">Back</button>');
    return '<div class="view legal-view">' + out.join('') + '</div>';
  }

  /* public web — where records are stored */
  var LOCKV = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.4" width="14" height="9.6" rx="2.4"/><path d="M8.4 10.4V8.2a3.6 3.6 0 0 1 7.2 0v2.2"/></svg>';

  function privacyNote() {
    return '<p class="privacy-note">' + LOCKV +
      '<span>Everything you save stays in this browser and is never sent to a server.</span></p>';
  }

  /* ---------------- home care (what to do at home) ---------------- */

  function homeItem(it) {
    if (typeof it === 'string') return { text: it, tag: '' };
    return it || { text: '', tag: '' };
  }

  function homesOf(id) {
    var items = (typeof homeOf === 'function') ? homeOf(id) : [];
    return items.map(homeItem);
  }

  function homeHtml(items, title) {
    if (!items || !items.length) return '';
    var lis = items.map(function (raw) {
      var it = homeItem(raw);
      var tag = it.tag ? '<span class="home-tag">' + esc(it.tag) + '</span>' : '';
      return '<li>' + tag + '<span class="home-t">' + esc(it.text) + '</span></li>';
    }).join('');
    return '<section class="home" aria-label="Home care">' +
      '<div class="home-top"><span class="home-k">HOME CARE</span>' +
      '<h2 class="home-h">' + esc(title || 'Do this at home today') + '</h2></div>' +
      '<ul class="home-list">' + lis + '</ul>' +
      '</section>';
  }

  /* the five everyday rules — shown with every result and on the Ingredients tab */
  function homeBaseHtml(title, withShop) {
    var list = (typeof HOMECARE_BASE !== 'undefined') ? HOMECARE_BASE : [];
    if (!list.length) return '';
    var lis = list.map(function (b) {
      var t = typeof b === 'string' ? b : (b.t || '');
      var d = typeof b === 'string' ? '' : (b.d || '');
      return '<li><span class="home-b"><b>' + esc(t) + '</b>' +
        (d ? '<span>' + esc(d) + '</span>' : '') +
        (typeof b === 'string' || withShop === false ? '' : homeShopHtml(b.shops)) + '</span></li>';
    }).join('');
    return '<section class="home base" aria-label="Everyday home care">' +
      '<div class="home-top"><span class="home-k">EVERY DAY</span>' +
      '<h2 class="home-h">' + esc(title || 'Everyday home care') + '</h2></div>' +
      '<ul class="home-list">' + lis + '</ul>' +
      '</section>';
  }

  /* combined plan — unique home care across concerns, first six */
  function mixHome(list) {
    var out = [], seen = {};
    for (var i = 0; i < list.length; i++) {
      var its = homesOf(list[i].id);
      for (var k = 0; k < its.length; k++) {
        var key = its[k].text.replace(/\s+/g, '');
        if (!key || seen[key]) continue;
        seen[key] = true;
        out.push({ tag: q1Short(list[i].item), text: its[k].text });
      }
    }
    return cap(out, 6);
  }

  function routineHtml(routine, showNote) {
    function line(steps) {
      return steps.map(function (s) { return esc(s); }).join('<i class="arw">→</i>');
    }
    return '<section class="days" aria-label="Morning and evening routine">' +
      '<h2 class="days-h">Morning · evening routine</h2>' +
      '<div class="day-row"><span class="day-k">Morning</span><p class="day-v">' + line(routine.am) + '</p></div>' +
      '<div class="day-row"><span class="day-k">Evening</span><p class="day-v">' + line(routine.pm) + '</p></div>' +
      (routine.note && showNote !== false ? '<p class="day-note">' + esc(routine.note) + '</p>' : '') +
      '</section>';
  }

  /* ---------------- concern questions tab ---------------- */

  function viewQ1() {
    var opts = q1Options();
    var freeN = 0, proN = 0, i;
    for (i = 0; i < opts.length; i++) {
      if (groupIsPro(opts[i].group)) proN++; else freeN++;
    }
    var out = [];
    out.push(mast());
    out.push(proBannerHtml());
    out.push(startCard());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push('<h1 class="qh">' + esc(FLOW.steps.q1.q) + '</h1>');
    out.push('<p class="qsub">' + esc(FLOW.steps.q1.sub) + '</p>');
    if (!isPro() && proN) {
      /* every concern is open in this edition */
    }
    out.push('<div class="opts dense picklist">');
    var lastGroup = '';
    for (i = 0; i < opts.length; i++) {
      var o = opts[i];
      if (o.group && o.group !== lastGroup) {
        lastGroup = o.group;
        out.push('<div class="pick-group">' + esc(groupLabel(o.group)) +
          (groupIsPro(o.group) && !isPro() ? '<span class="grp-pro">' + LOCKV + ' PRO</span>' : '') + '</div>');
      }
      var on = S.picked.indexOf(o.id) > -1;
      var locked = concernLocked(o.id);
      out.push('<button type="button" class="opt pick-row' + (on ? ' on' : '') + (locked ? ' locked' : '') + '"' +
        ' data-act="' + (locked ? 'pro-concern' : 'toggle') + '" data-val="' + esc(o.id) + '"' +
        (locked ? ' aria-label="' + esc(o.label) + '"'
               : ' aria-pressed="' + (on ? 'true' : 'false') + '"') + '>' +
        ico(o.icon, 'opt-ico') +
        '<span class="opt-body"><span class="opt-label">' + esc(o.label) + '</span></span>' +
        (locked
          ? '<span class="pro-badge" aria-hidden="true">' + LOCKV + '<span>PRO</span></span>'
          : '<span class="ckbox" aria-hidden="true">' + CHECKV + '</span>') +
        '</button>');
    }
    out.push('</div>');
    out.push('</div>');
    out.push(introFlagsHtml());
    out.push('<div class="cta"><button type="button" class="cta-btn" data-act="next"' +
      (S.picked.length ? '' : ' disabled') + '>' + S.picked.length + ' selected · Next</button></div>');
    out.push(footNote());
    return '<div class="view has-cta">' + out.join('') + '</div>';
  }

  function viewAsk() {
    var q = queue();
    var ask = q[S.idx];
    if (!ask) return viewQ1();
    var step = FLOW.steps[ask.step];
    if (!step) return viewQ1();
    var out = [];
    out.push(mast());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push('<div class="ask-tag"><b>' + esc(q1Short(ask.item)) + '</b>' +
      (S.picked.length > 1 ? '<em>Concern ' + (S.picked.indexOf(ask.item) + 1) + ' / ' + S.picked.length + '</em>' : '') + '</div>');
    out.push('<h1 class="qh">' + esc(step.q) + '</h1>');
    if (step.sub) out.push('<p class="qsub">' + esc(step.sub) + '</p>');
    out.push(answerChips('ask'));
    out.push('<div class="opts' + (step.options.length > 4 ? ' dense' : '') + '">');
    for (var i = 0; i < step.options.length; i++) {
      var o = step.options[i];
      var tone = o.id === 'urgent' ? ' alert' : '';
      out.push('<button type="button" class="opt' + tone + '" data-act="ans" data-step="' + esc(ask.step) + '" data-val="' + esc(o.id) + '">' +
        ico(o.icon, 'opt-ico') +
        '<span class="opt-body"><span class="opt-label">' + esc(o.label) + '</span>' +
        (o.hint ? '<span class="opt-hint">' + esc(o.hint) + '</span>' : '') +
        '</span>' +
        '<span class="opt-go">' + CHEV + '</span>' +
        '</button>');
    }
    out.push('</div>');
    out.push('</div>');
    if (S.idx === 0) out.push(footNote());
    return '<div class="view">' + out.join('') + '</div>';
  }

  /* blackhead vs pore hair — a comparison table (only on that result) */
  function cmpHtml(r) {
    if (!r || !r.cmp) return '';
    return '<section class="cmp" aria-label="' + esc(r.cmp.head) + '">' +
      '<div class="cmp-top"><span class="cmp-k">DIFFERENCE</span>' +
      '<h2 class="cmp-h">' + esc(r.cmp.head) + '</h2></div>' +
      '<ul class="cmp-list">' + r.cmp.rows.map(function (row) {
        return '<li><b class="cmp-i">' + esc(row.k) + '</b><span class="cmp-v">' + esc(row.v) + '</span></li>';
      }).join('') + '</ul></section>';
  }

  /* ---------------- safety notice (red flags on the first screen) ----------------
     The red flags sit once, at the bottom of the first screen, below the cleansers. */

  function introFlagsHtml() {
    if (typeof RED_FLAGS === 'undefined' || !RED_FLAGS.skin || !RED_FLAGS.eye) return '';
    var groups = [
      { f: RED_FLAGS.skin, k: 'Skin' },
      { f: RED_FLAGS.eye, k: 'Eyes' }
    ];
    var body = groups.map(function (g) {
      return '<div class="flag-grp">' +
        '<div class="flag-grp-h"><span class="flag-grp-k">' + esc(g.k) + '</span></div>' +
        '<ul class="flags-list">' +
        g.f.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') +
        '</ul></div>';
    }).join('');
    return '<section class="flags intro" role="note" aria-label="When a doctor comes before skin care">' +
      '<div class="flags-top"><span class="flags-k">RED FLAG</span>' +
      '<b class="flags-h">When a doctor comes before skin care</b></div>' +
      body +
      '<p class="flags-sub">If even one applies, see someone today. Take out contact lenses and do not rub your eyes;' +
      ' for skin, rinse it clean and put nothing on.</p>' +
      '</section>';
  }

  /* result card head — the ingredient name large, above the badge and English name.
     If extra.ing starts the name, only that part is emphasized. */
  function rxHead(r, extra) {
    var en = (extra && extra.en) ? '<span class="rx-en">' + esc(extra.en) + '</span>' : '';
    var name;
    if (extra && extra.ing && r.name.indexOf(extra.ing) === 0) {
      name = '<b class="rx-name-i">' + esc(extra.ing) + '</b>' +
        '<span class="rx-name-t">' + esc(r.name.slice(extra.ing.length)) + '</span>';
    } else {
      name = '<b class="rx-name-i">' + esc(r.name) + '</b>';
    }
    return '<div class="rx-head">' +
      '<div class="rx-head-top"><span class="rx-badge">' + esc(r.badge) + '</span>' + en + '</div>' +
      '<h2 class="rx-name">' + name + '</h2>' +
      '</div>';
  }

  function ointById(id) {
    if (typeof OINTMENTS === 'undefined') return null;
    for (var i = 0; i < OINTMENTS.length; i++) if (OINTMENTS[i].id === id) return OINTMENTS[i];
    return null;
  }

  /* result card — class, area, duration and caution of the active in one block */
  function ointSafetyHtml(r) {
    var o = (r && r.oint) ? ointById(r.oint) : null;
    if (!o) return '';
    function row(k, v) {
      return v ? '<div class="os-row"><span class="os-k">' + esc(k) + '</span><span class="os-v">' + esc(v) + '</span></div>' : '';
    }
    return '<div class="oint-safe" role="note" aria-label="Active safety">' +
      '<div class="oint-safe-h"><span>SAFETY</span><b>Active safety</b></div>' +
      row('Class', o.cls) + row('Where', o.area) + row('Duration', o.term) + row('Caution', o.warn) +
      '<p class="os-foot">If it is not better in 2 weeks, or gets worse, get seen.</p>' +
      '</div>';
  }

  function ointRulesHtml() {
    if (typeof OINT_RULES === 'undefined' || !OINT_RULES.length) return '';
    return '<section class="orules" aria-label="OTC active principles">' +
      '<h2 class="orules-h">How to use an active safely</h2>' +
      '<ul class="orules-list">' + OINT_RULES.map(function (x) {
        return '<li><b>' + esc(x.k) + '</b>' + esc(x.v) + '</li>';
      }).join('') + '</ul></section>';
  }

  function reviewNoteHtml() {
    if (typeof REVIEW_NOTE === 'undefined') return '';
    return '<p class="review-note">' + esc(REVIEW_NOTE) + '</p>';
  }

  function resultHtml(r) {
    if (r.kind === 'wash') return washResultHtml(r);
    if (r.kind === 'eye') return eyeResultHtml(r);
    if (r.kind === 'hyd') return hydResultHtml(r);
    if (r.kind === 'bar') return barrierResultHtml(r);
    if (r.kind === 'bri') return brightResultHtml(r);
    if (r.kind === 'wr') return wrinkleResultHtml(r);
    if (r.kind === 'ex') return exfolResultHtml(r);
    if (r.kind === 'so') return sootheResultHtml(r);
    if (r.kind === 'ao') return antioxResultHtml(r);
    var tone = r.tone === 'alert' ? ' alert' : '';
    var how = r.how.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var bans = r.bans.map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('');
    return '<section class="rx' + tone + '" aria-label="' + esc(r.name) + ' recommendation">' +
      rxHead(r) +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>Recommended ingredient</div>' +
      '<div class="rx-v"><b class="big">' + esc(r.ing) + '</b><span class="rx-note">' + esc(r.ingNote) + '</span></div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>' + esc(r.prodK || (r.cat ? 'Product pick' : 'OTC pick')) + '</div>' +
      '<div class="rx-v inline"><b class="prod">' + esc(r.prod) + '</b><span class="dose">' + esc(r.dose) + '</span></div>' +
      (r.alt ? '<p class="rx-alt">' + esc(r.alt) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>3</i>How to use</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (r.tip ? '<p class="rx-tip"><b>!</b>' + esc(r.tip) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item banned">' +
      '<div class="rx-k"><i>4</i>Never use together</div>' +
      '<div class="tags">' + bans + '</div>' +
      '</div>' +
      ointSafetyHtml(r) +
      cmpHtml(r) +
      '</section>';
  }

  function viewResult() {
    var list = resolvedList();
    if (!list.length) return viewAsk();
    if (list.length === 1) return viewResultOne(list[0]);
    return viewResultMix(list);
  }

  function viewResultOne(item) {
    var r = resultById(item.id);
    if (!r) return viewAsk();
    var saved = sameSet(S.saved, [r.id]);
    var routine = buildRoutine([item]);
    var out = [];
    out.push(mast());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push(doneCard());
    var isWash = r.kind === 'wash';
    var isEye = r.kind === 'eye';
    var isHyd = r.kind === 'hyd';
    var isBar = r.kind === 'bar';
    var isBri = r.kind === 'bri';
    var isWr = r.kind === 'wr';
    var isEx = r.kind === 'ex';
    var isSo = r.kind === 'so';
    var isAo = r.kind === 'ao';
    var isIng = isHyd || isBar || isBri || isWr || isEx || isSo || isAo;
    out.push('<h1 class="qh">' + (isWash ? 'Choose your cleanser like this'
      : isEye ? 'Care for your eyes like this'
      : isIng ? 'How to use this ingredient' : 'Apply it like this') + '</h1>');
    out.push('<p class="qsub">' + (isWash
      ? 'Texture, ingredients, what to avoid and cleansing tips for your skin today.'
      : isEye ? 'Warm compress, eyelid hygiene and daily habits are the core.'
      : isIng ? 'Role, best skin types, pairings and cautions on one card.'
      : 'Ingredient, active and home care matched to your answers.') + '</p>');
    out.push(answerChips('full'));
    out.push(kitBadgeHtml([item]));
    out.push(resultHtml(r));
    /* no household links on screens about seeing a doctor */
    var homeShop = !noShopScreen(r);
    var shops = shopLinksForResult(r);
    out.push(shopBlock(shops, isEye ? 'Tools for this care' : isIng ? 'Picks for this ingredient' : (anyHomeLink(shops) ? 'Ingredients and everyday items' : '')));
    /* below — conflicts, morning and evening routine, home care (after picks) */
    out.push(warnBadgeHtml([item]));
    if (!isWash && !isEye) out.push(routineHtml(routine));
    out.push(homeHtml(homesOf(r.id)));
    out.push(homeBaseHtml('', homeShop));
    out.push(actsHtml(saved, [r.id]));
    out.push('</div>');
    out.push(footNote());
    if (shops.length || (homeShop && homeBaseHasShop())) out.push(shopNoteHtml());
    return '<div class="view">' + out.join('') + '</div>';
  }

  function mixCard(item) {
    var r = resultById(item.id);
    if (!r) return '';
    var ban = r.bans.length ? '<p class="mix-ban"><i>✕</i>' + esc(r.bans[0]) + '</p>' : '';
    var tip = r.tip ? '<p class="mix-tip"><b>!</b>' + esc(r.tip) + '</p>' : '';
    return '<article class="mix-i">' +
      '<div class="mix-head"><span class="mix-tag">' + esc(q1Short(item.item)) + '</span>' +
      '<b class="mix-name">' + esc(r.name) + '</b></div>' +
      '<p class="mix-ing"><b>' + esc(r.ing) + '</b>' + esc(' — ' + r.ingNote) + '</p>' +
      '<p class="mix-prod">' + esc(r.prod) + '<em>' + esc(r.dose) + '</em></p>' +
      (r.oint && ointById(r.oint) ? '<p class="mix-safe">' + esc(ointById(r.oint).cls) + ' · ' + esc(ointById(r.oint).term) + '</p>' : '') +
      ban +
      tip +
      '</article>';
  }

  function viewResultMix(list) {
    var ctx = ruleCtx(list);
    var strat = strategyFor(ctx);
    var tags = banTagsAfterWarnings(list);
    var routine = buildRoutine(list);
    var ids = list.map(function (x) { return x.id; });
    var saved = sameSet(S.saved, ids);
    var shops = shopLinksForList(list);
    var out = [];

    out.push(mast());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push(doneCard('Your concerns are organized in one plan'));
    out.push('<h1 class="qh">Combined plan</h1>');
    out.push('<p class="qsub">All ' + list.length + ' concerns you chose, organized together.</p>');
    out.push(answerChips('q1'));
    out.push(kitBadgeHtml(list));
    out.push('<section class="strat" aria-label="Core combined strategy">' +
      '<div class="strat-k">Core strategy</div>' +
      '<h2 class="strat-t">' + esc(strat.primary.title) + '</h2>' +
      '<ul class="strat-b">' + strat.primary.body.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      (strat.extras.length ? '<div class="strat-x">' + strat.extras.map(function (e) {
        return '<p><b>' + esc(e.title) + '</b><span>' + esc(e.short) + '</span></p>';
      }).join('') + '</div>' : '') +
      '</section>');

    /* 2. morning and evening routine (conflicts come below) */
    out.push(routineHtml(routine, false));

    /* 3. recommendation per concern */
    out.push('<section class="mix">' +
      '<h2 class="mix-h">Recommendation by concern</h2>' +
      list.map(mixCard).join('') +
      '</section>');

    /* 3-1 Amazon picks for the chosen concerns */
    out.push(shopBlock(shops, 'Picks for your concerns'));

    /* 4. conflicts — kept below the picks */
    out.push(warnBadgeHtml(list));

    /* 5. combined never-together list */
    if (tags.length) {
      out.push('<section class="mix-bans" aria-label="Never use together">' +
        '<h2 class="mb-h">Never use together</h2>' +
        '<div class="tags">' + tags.map(function (t) {
          return '<span class="tag-x">' + esc(t.tag) + '</span>';
        }).join('') + '</div>' +
        '<p class="mb-note">' + esc(tags[0].line) + '</p>' +
        '</section>');
    }

    /* 6. home care — unique per-concern tasks plus the everyday five (last) */
    out.push(homeHtml(mixHome(list), 'Do this at home today'));
    out.push(homeBaseHtml('', false));

    out.push(actsHtml(saved, ids));
    out.push('</div>');
    out.push(footNote());
    if (shops.length) out.push(shopNoteHtml());
    return '<div class="view">' + out.join('') + '</div>';
  }

  function actsHtml(saved, ids) {
    return '<div class="acts">' +
      '<button type="button" class="btn ghost" data-act="restart">Start over</button>' +
      '<button type="button" class="btn solid' + (saved ? ' done' : '') + '" data-act="save" data-val="' + esc(ids.join(',')) + '">' +
      (saved ? 'Saved to today' : 'Save to today') + '</button>' +
      '</div>';
  }

  /* ---------------- ointment table tab ---------------- */

  /* ---------------- cleanser result card ---------------- */

  function shopById(id) {
    for (var i = 0; i < SHOP_LINKS.length; i++) if (SHOP_LINKS[i].id === id) return SHOP_LINKS[i];
    return null;
  }

  /* ---------------- hydration ingredient result card ---------------- */

  function hydById(id) {
    if (typeof HYDRATION === 'undefined' || !HYDRATION) return null;
    for (var i = 0; i < HYDRATION.length; i++) if (HYDRATION[i].id === id) return HYDRATION[i];
    return null;
  }

  function barById(id) {
    if (typeof BARRIER === 'undefined' || !BARRIER) return null;
    for (var i = 0; i < BARRIER.length; i++) if (BARRIER[i].id === id) return BARRIER[i];
    return null;
  }

  function briById(id) {
    if (typeof BRIGHT === 'undefined' || !BRIGHT) return null;
    for (var i = 0; i < BRIGHT.length; i++) if (BRIGHT[i].id === id) return BRIGHT[i];
    return null;
  }

  function wrById(id) {
    if (typeof WRINKLE === 'undefined' || !WRINKLE) return null;
    for (var i = 0; i < WRINKLE.length; i++) if (WRINKLE[i].id === id) return WRINKLE[i];
    return null;
  }

  function exById(id) {
    if (typeof EXFOL === 'undefined' || !EXFOL) return null;
    for (var i = 0; i < EXFOL.length; i++) if (EXFOL[i].id === id) return EXFOL[i];
    return null;
  }

  function soById(id) {
    if (typeof SOOTHE === 'undefined' || !SOOTHE) return null;
    for (var i = 0; i < SOOTHE.length; i++) if (SOOTHE[i].id === id) return SOOTHE[i];
    return null;
  }

  function aoById(id) {
    if (typeof ANTIOX === 'undefined' || !ANTIOX) return null;
    for (var i = 0; i < ANTIOX.length; i++) if (ANTIOX[i].id === id) return ANTIOX[i];
    return null;
  }

  /* hydration result card — description, skin types, pairings, how to use, cautions */
  /* ingredient result card — description, skin types, pairings, how to use, cautions (shared frame) */
  function ingredientResultHtml(r, h, cls) {
    var bans = (r.bans || []).map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('');
    var how = (r.how || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var pairs = (h && h.pairs) ? h.pairs.map(function (x) {
      return '<span class="tag-p">' + esc(x) + '</span>';
    }).join('') : '';
    return '<section class="rx ' + cls + '" aria-label="' + esc(r.name) + ' recommendation">' +
      rxHead(r, { ing: h && h.name, en: h && h.en }) +
      '<b class="rx-role">' + esc(r.ingNote) + '</b>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>What it is</div>' +
      '<div class="rx-v">' + (h && h.desc ? '<p class="rx-desc">' + esc(h.desc) + '</p>' : '') + '</div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>Best for</div>' +
      '<div class="rx-v"><b class="rx-for">' + esc((h && h.for) || 'Most skin types') + '</b></div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>3</i>Pairs well with</div>' +
      '<div class="tags">' + (pairs || '<span class="tag-p">Moisturizer</span>') + '</div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>4</i>How to use</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (r.tip ? '<p class="rx-tip"><b>!</b>' + esc(r.tip) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item banned">' +
      '<div class="rx-k"><i>5</i>Cautions</div>' +
      '<div class="tags">' + bans + '</div>' +
      (h && h.note ? '<p class="rx-alt">' + esc(h.note) + '</p>' : '') +
      '</div>' +
      '</section>';
  }

  /* hydration result card (PART 1) */
  function hydResultHtml(r) {
    return ingredientResultHtml(r, hydById(r.hydId), 'hyd-rx');
  }

  /* barrier result card (PART 2) */
  function barrierResultHtml(r) {
    return ingredientResultHtml(r, barById(r.barId), 'bar-rx');
  }

  /* brightening result card (PART 3) */
  function brightResultHtml(r) {
    return ingredientResultHtml(r, briById(r.briId), 'bri-rx');
  }

  /* firmness result card (PART 4) */
  function wrinkleResultHtml(r) {
    return ingredientResultHtml(r, wrById(r.wrId), 'wr-rx');
  }

  /* exfoliating result card (PART 5) */
  function exfolResultHtml(r) {
    return ingredientResultHtml(r, exById(r.exId), 'ex-rx');
  }

  /* soothing result card (PART 6) */
  function sootheResultHtml(r) {
    return ingredientResultHtml(r, soById(r.soId), 'so-rx');
  }

  /* antioxidant result card (PART 7) */
  function antioxResultHtml(r) {
    return ingredientResultHtml(r, aoById(r.aoId), 'ao-rx');
  }

  /* cleanser result card — texture, helpful ingredients, avoid list, tips (same frame) */
  function washResultHtml(r) {
    var bans = r.bans.map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('');
    var how = r.how.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    return '<section class="rx wash-rx" aria-label="' + esc(r.name) + ' recommendation">' +
      rxHead(r) +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>Texture to look for</div>' +
      '<div class="rx-v"><b class="big">' + esc(r.ing) + '</b>' +
      (r.ingNote ? '<span class="rx-note">' + esc(r.ingNote) + '</span>' : '') + '</div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>Helpful ingredients</div>' +
      '<div class="rx-v inline"><b class="prod">' + esc(r.prod) + '</b>' +
      (r.dose ? '<span class="dose">' + esc(r.dose) + '</span>' : '') + '</div>' +
      '</div>' +
      '<div class="rx-item banned">' +
      '<div class="rx-k"><i>3</i>Avoid</div>' +
      '<div class="tags">' + bans + '</div>' +
      (r.why ? '<p class="rx-alt">' + esc(r.why) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>4</i>Cleansing tips</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (r.tip ? '<p class="rx-tip"><b>!</b>' + esc(r.tip) + '</p>' : '') +
      '</div>' +
      '</section>';
  }

  /* dry eye result card — care to follow, tool, avoid list, tips (same frame) */
  function eyeResultHtml(r) {
    var bans = r.bans.map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('');
    var how = r.how.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    return '<section class="rx eye-rx" aria-label="' + esc(r.name) + ' care">' +
      rxHead(r) +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>Care to follow</div>' +
      '<div class="rx-v"><b class="big">' + esc(r.ing) + '</b>' +
      (r.ingNote ? '<span class="rx-note">' + esc(r.ingNote) + '</span>' : '') +
      (r.diff ? '<p class="rx-diff">' + esc(r.diff) + '</p>' : '') + '</div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>' + esc(r.prodK || 'Care tool') + '</div>' +
      '<div class="rx-v inline"><b class="prod">' + esc(r.prod) + '</b>' +
      (r.dose ? '<span class="dose">' + esc(r.dose) + '</span>' : '') + '</div>' +
      (r.device ? '<p class="rx-alt">' + esc(r.device) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item banned">' +
      '<div class="rx-k"><i>3</i>Avoid</div>' +
      '<div class="tags">' + bans + '</div>' +
      (r.why ? '<p class="rx-alt">' + esc(r.why) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>4</i>Care tips</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (r.tip ? '<p class="rx-tip"><b>!</b>' + esc(r.tip) + '</p>' : '') +
      '</div>' +
      '</section>';
  }

  /* ---------------- PART 1. Hydration ingredients (9), accordion ---------------- */
  function hydrationHtml() {
    if (typeof HYDRATION === 'undefined' || !HYDRATION.length) return '';
    var out = [];
    out.push('<section class="hyd" aria-label="Hydration ingredients">' +
      '<div class="hyd-head"><span class="hyd-k">PART 1</span>' +
      '<h2 class="hyd-h">Hydration ingredients</h2>' +
      '<p class="hyd-p">Tap a name for the explanation and a pick. Start with the ingredients that pull water in and hold it.</p></div>');
    out.push('<div class="hyd-list">');
    for (var i = 0; i < HYDRATION.length; i++) {
      var h = HYDRATION[i];
      var open = (S.hyd === h.id);
      var l = h.shop ? shopById(h.shop) : null;
      out.push('<article class="hyd-i' + (open ? ' on' : '') + '">' +
        '<button type="button" class="hyd-btn" data-act="hyd" data-val="' + esc(h.id) + '"' +
        ' aria-expanded="' + (open ? 'true' : 'false') + '">' +
        '<span class="hyd-num">' + (i + 1) + '</span>' +
        '<span class="hyd-name"><b>' + esc(h.name) + '</b><em>' + esc(h.en) + '</em></span>' +
        '<span class="hyd-arrow" aria-hidden="true">' + (open ? '−' : '+') + '</span>' +
        '<span class="hyd-role">' + esc(h.role) + '</span>' +
        '</button>');
      if (open) {
        out.push('<div class="hyd-body">' +
          '<p class="hyd-desc">' + esc(h.desc) + '</p>' +
          '<div class="hyd-grid">' +
          '<div><span class="hyd-gk">Best for</span><span class="hyd-gv">' + esc(h.for) + '</span></div>' +
          '<div><span class="hyd-gk">Pairs well with</span><span class="hyd-gv">' + esc(h.pairs.join(' · ')) + '</span></div>' +
          '</div>' +
          (h.note ? '<p class="hyd-note"><b>!</b>' + esc(h.note) + '</p>' : '') +
          (l ? '<div class="hyd-shop">' + shopAnchor(l, 'shop-a') + '</div>' : '') +
          '</div>');
      }
      out.push('</article>');
    }
    out.push('</div></section>');
    return out.join('');
  }

  /* ---------------- PART 2. Barrier and oil-protection ingredients (9), accordion ---------------- */
  function barrierHtml() {
    if (typeof BARRIER === 'undefined' || !BARRIER.length) return '';
    var out = [];
    out.push('<section class="bar" aria-label="Barrier and oil-protection ingredients">' +
      '<div class="bar-head"><span class="bar-k">PART 2</span>' +
      '<h2 class="bar-h">Barrier and oil protection</h2>' +
      '<p class="bar-p">Tap a name for the explanation and a pick. These refill lipids and seal with an oil film.</p></div>');
    out.push('<div class="bar-list">');
    for (var i = 0; i < BARRIER.length; i++) {
      var h = BARRIER[i];
      var open = (S.bar === h.id);
      var l = h.shop ? shopById(h.shop) : null;
      out.push('<article class="bar-i' + (open ? ' on' : '') + '">' +
        '<button type="button" class="bar-btn" data-act="bar" data-val="' + esc(h.id) + '"' +
        ' aria-expanded="' + (open ? 'true' : 'false') + '">' +
        '<span class="bar-num">' + (i + 1) + '</span>' +
        '<span class="bar-name"><b>' + esc(h.name) + '</b><em>' + esc(h.en) + '</em></span>' +
        '<span class="bar-arrow" aria-hidden="true">' + (open ? '−' : '+') + '</span>' +
        '<span class="bar-role">' + esc(h.role) + '</span>' +
        '</button>');
      if (open) {
        out.push('<div class="bar-body">' +
          '<p class="bar-desc">' + esc(h.desc) + '</p>' +
          '<div class="bar-grid">' +
          '<div><span class="bar-gk">Best for</span><span class="bar-gv">' + esc(h.for) + '</span></div>' +
          '<div><span class="bar-gk">Pairs well with</span><span class="bar-gv">' + esc(h.pairs.join(' · ')) + '</span></div>' +
          '</div>' +
          (h.note ? '<p class="bar-note"><b>!</b>' + esc(h.note) + '</p>' : '') +
          (l ? '<div class="bar-shop">' + shopAnchor(l, 'shop-a') + '</div>' : '') +
          '</div>');
      }
      out.push('</article>');
    }
    out.push('</div></section>');
    return out.join('');
  }

  /* ---------------- PART 3. Brightening and dark spot ingredients (9), accordion ---------------- */
  function brightHtml() {
    if (typeof BRIGHT === 'undefined' || !BRIGHT.length) return '';
    var out = [];
    out.push('<section class="bri" aria-label="Brightening and dark spot ingredients">' +
      '<div class="bri-head"><span class="bri-k">PART 3</span>' +
      '<h2 class="bri-h">Brightening and dark spots</h2>' +
      '<p class="bri-p">Tap a name for the explanation and a pick. These limit pigment and clear the tone.</p></div>');
    out.push('<div class="bri-list">');
    for (var i = 0; i < BRIGHT.length; i++) {
      var h = BRIGHT[i];
      var open = (S.bri === h.id);
      var l = h.shop ? shopById(h.shop) : null;
      out.push('<article class="bri-i' + (open ? ' on' : '') + '">' +
        '<button type="button" class="bri-btn" data-act="bri" data-val="' + esc(h.id) + '"' +
        ' aria-expanded="' + (open ? 'true' : 'false') + '">' +
        '<span class="bri-num">' + (i + 1) + '</span>' +
        '<span class="bri-name"><b>' + esc(h.name) + '</b><em>' + esc(h.en) + '</em></span>' +
        '<span class="bri-arrow" aria-hidden="true">' + (open ? '−' : '+') + '</span>' +
        '<span class="bri-role">' + esc(h.role) + '</span>' +
        '</button>');
      if (open) {
        out.push('<div class="bri-body">' +
          '<p class="bri-desc">' + esc(h.desc) + '</p>' +
          '<div class="bri-grid">' +
          '<div><span class="bri-gk">Best for</span><span class="bri-gv">' + esc(h.for) + '</span></div>' +
          '<div><span class="bri-gk">Pairs well with</span><span class="bri-gv">' + esc(h.pairs.join(' · ')) + '</span></div>' +
          '</div>' +
          (h.note ? '<p class="bri-note"><b>!</b>' + esc(h.note) + '</p>' : '') +
          (l ? '<div class="bri-shop">' + shopAnchor(l, 'shop-a') + '</div>' : '') +
          '</div>');
      }
      out.push('</article>');
    }
    out.push('</div></section>');
    return out.join('');
  }

  /* ---------------- PART 4–7. Firmness, exfoliating, soothing and antioxidant ingredients (27) ---------------- */
  function ingPartHtml(part) {
    var arr = part.arr;
    if (!arr || !arr.length) return '';
    var out = [];
    out.push('<section class="ing ' + esc(part.key) + '" data-part="' + esc(part.key) + '" aria-label="' + esc(part.title) + '">' +
      '<div class="ing-head"><span class="ing-k">' + esc(part.k) + '</span>' +
      '<h2 class="ing-h">' + esc(part.title) + '</h2>' +
      '<p class="ing-p">' + esc(part.sub) + '</p></div>');
    out.push('<div class="ing-list">');
    for (var i = 0; i < arr.length; i++) {
      var h = arr[i];
      var open = (S[part.key] === h.id);
      var l = h.shop ? shopById(h.shop) : null;
      out.push('<article class="ing-i' + (open ? ' on' : '') + '">' +
        '<button type="button" class="ing-btn" data-act="' + esc(part.key) + '" data-val="' + esc(h.id) + '"' +
        ' aria-expanded="' + (open ? 'true' : 'false') + '">' +
        '<span class="ing-num">' + (i + 1) + '</span>' +
        '<span class="ing-name"><b>' + esc(h.name) + '</b><em>' + esc(h.en) + '</em></span>' +
        '<span class="ing-arrow" aria-hidden="true">' + (open ? '−' : '+') + '</span>' +
        '<span class="ing-role">' + esc(h.role) + '</span>' +
        '</button>');
      if (open) {
        out.push('<div class="ing-body">' +
          '<p class="ing-desc">' + esc(h.desc) + '</p>' +
          '<div class="ing-grid">' +
          '<div><span class="ing-gk">Best for</span><span class="ing-gv">' + esc(h.for) + '</span></div>' +
          '<div><span class="ing-gk">Pairs well with</span><span class="ing-gv">' + esc(h.pairs.join(' · ')) + '</span></div>' +
          '</div>' +
          (h.note ? '<p class="ing-note"><b>!</b>' + esc(h.note) + '</p>' : '') +
          (l ? '<div class="ing-shop">' + shopAnchor(l, 'shop-a') + '</div>' : '') +
          '</div>');
      }
      out.push('</article>');
    }
    out.push('</div></section>');
    return out.join('');
  }

  function wrinkleHtml() {
    return ingPartHtml({
      key: 'wr', k: 'PART 4', title: 'Wrinkles and firmness',
      sub: 'Tap a name for the explanation and a pick. These support turnover and hold firmness.',
      arr: (typeof WRINKLE === 'undefined' ? null : WRINKLE)
    });
  }

  function exfolHtml() {
    return ingPartHtml({
      key: 'ex', k: 'PART 5', title: 'Exfoliation and pores',
      sub: 'Tap a name for the explanation and a pick. These clear old buildup and oil in the pores.',
      arr: (typeof EXFOL === 'undefined' ? null : EXFOL)
    });
  }

  function sootheHtml() {
    return ingPartHtml({
      key: 'so', k: 'PART 6', title: 'Soothing and sensitive skin',
      sub: 'Tap a name for the explanation and a pick. These calm red, reactive skin.',
      arr: (typeof SOOTHE === 'undefined' ? null : SOOTHE)
    });
  }

  function antioxHtml() {
    return ingPartHtml({
      key: 'ao', k: 'PART 7', title: 'Antioxidants and protection',
      sub: 'Tap a name for the explanation and a pick. These shield skin from oxidation and outside stress.',
      arr: (typeof ANTIOX === 'undefined' ? null : ANTIOX)
    });
  }

  function viewTable() {
    var out = [];
    out.push('<header class="mast small">' +
      '<div class="mast-top">' + mascot('xs') +
      '<span class="wm">ISOL SKIN GUIDE</span><span class="mast-sub">Skin concern guide</span></div>' +
      '<h1 class="mast-h">Ingredients</h1>' +
      '<p class="mast-p">OTC actives and 54 ingredients at a glance.</p>' +
      '</header>');

    out.push(proBannerHtml());

    out.push('<div class="ong-list">');
    for (var i = 0; i < OINTMENTS.length; i++) {
      var o = OINTMENTS[i];
      out.push('<article class="ong' + (o.id === 'patch' ? ' soft' : '') + '">' +
        '<div class="ong-top"><h2 class="ong-name">' + esc(o.name) + '</h2><span class="ong-use">' + esc(o.use) + '</span></div>' +
        '<p class="ong-ing">' + esc(o.ing) + '</p>' +
        (o.cls ? '<span class="ong-cls">' + esc(o.cls) + '</span>' : '') +
        '<div class="ong-grid">' +
        '<div><span class="ong-k">When</span><span class="ong-v">' + esc(o.when) + '</span></div>' +
        '<div><span class="ong-k">Role</span><span class="ong-v">' + esc(o.key) + '</span></div>' +
        (o.area ? '<div><span class="ong-k">Where</span><span class="ong-v">' + esc(o.area) + '</span></div>' : '') +
        (o.term ? '<div><span class="ong-k">Duration</span><span class="ong-v">' + esc(o.term) + '</span></div>' : '') +
        '</div>' +
        (o.warn ? '<p class="ong-warn"><b>!</b>' + esc(o.warn) + '</p>' : '') +
        (o.ban !== '—' ? '<p class="ong-ban"><i>✕</i>' + esc(o.ban) + '</p>' : '') +
        '</article>');
    }
    out.push('</div>');

    out.push(ointRulesHtml());

    out.push(hydrationHtml());

    out.push(barrierHtml());

    out.push(brightHtml());

    out.push(wrinkleHtml());

    out.push(exfolHtml());

    out.push(sootheHtml());

    out.push(antioxHtml());

    out.push('<section class="care">' +
      '<h2 class="care-h">Key ingredients by concern</h2>' +
      '<div class="care-list">' +
      CARE.map(function (c) {
        var l = shopLinkBy('care', c.id);
        return '<article class="care-i">' +
          '<div class="care-top"><b class="care-n">' + esc(c.name) + '</b><span class="care-for">' + esc(c.for) + '</span></div>' +
          '<p class="care-key">' + esc(c.key) + '</p>' +
          '<p class="care-note">' + esc(c.note) + '</p>' +
          (l ? shopAnchor(l, 'shop-link') : '') +
          '</article>';
      }).join('') +
      '</div></section>');

    out.push(homeBaseHtml('Everyday home care'));

    out.push('<section class="bans">' +
      '<h2 class="bans-h">Never use together</h2>' +
      BANS.map(function (b) {
        return '<div class="ban-row"><span class="ban-x">✕</span><span class="ban-txt"><span class="ban-combo"><b>' + esc(b.a) + '</b><em>+</em><b>' + esc(b.b) + '</b></span><span class="ban-why">' + esc(b.why) + '</span></span></div>';
      }).join('') +
      '</section>');

    out.push('<p class="foot-note">OTC actives and patches are drug products; the ingredients here are skin care. Check before layering.</p>');
    out.push(reviewNoteHtml());
    out.push(shopNoteHtml());
    out.push(legalLinksHtml());
    return '<div class="view">' + out.join('') + '</div>';
  }

  /* ---------------- My Shelf tab ---------------- */

  function kitCheckbox(on) {
    return '<span class="kit-box">' +
      (on ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>' : '') +
      '</span>';
  }

  function kitRow(p, on) {
    var sub = p.ing + (p.use ? ' · ' + p.use : '');
    var shop = p.group === 'Skincare' ? shopLinkBy('kit', p.id) : null;
    var row = '<button type="button" class="kit-i' + (on ? ' on' : '') + '"' +
      ' data-act="kit" data-val="' + esc(p.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
      kitCheckbox(on) +
      '<span class="kit-body"><b>' + esc(p.name) + '</b><span>' + esc(sub) + '</span></span>' +
      '</button>';
    if (!shop) return row;
    /* a small link button below, so it never overlaps the tick */
    return '<div class="kit-cell">' + row + shopMini(shop) + '</div>';
  }

  function kitCustomRow(p) {
    var sub = p.acts && p.acts.length ? 'Added by me · ' + p.acts.join(' / ') : 'Added by me · ingredient not recognized';
    return '<div class="kit-c">' +
      '<span class="kit-i on custom">' + kitCheckbox(true) +
      '<span class="kit-body"><b>' + esc(p.name) + '</b><span>' + esc(sub) + '</span></span></span>' +
      '<button type="button" class="kit-del" data-act="kit-del" data-val="' + esc(p.id) + '"' +
      ' aria-label="Remove ' + esc(p.name) + '">✕</button>' +
      '</div>';
  }

  function viewKit() {
    var owned = kitOwned();
    var counts = {};
    for (var i = 0; i < owned.length; i++) {
      var g = owned[i].group || 'Added by me';
      counts[g] = (counts[g] || 0) + 1;
    }
    var out = [];
    out.push('<header class="mast small">' +
      '<div class="mast-top">' + mascot('xs') +
      '<span class="wm">ISOL SKIN GUIDE</span><span class="mast-sub">Skin concern guide</span></div>' +
      '<h1 class="mast-h">My Shelf</h1>' +
      '<p class="mast-p">Tick what you already own and your results will point to the products that fit.</p>' +
      '</header>');

    out.push(proBannerHtml());

    out.push('<div class="kit-bar"><span class="kit-count">Owned ' + owned.length + '</span>' +
      '<span class="kit-hint">' + (owned.length ? 'Ticked products appear at the top of your results' : 'Tick at least one to start') + '</span></div>');

    /* warn here too if the owned products already conflict */
    out.push(warnBadgeHtml([]));

    var groups = ['OTC actives', 'Skincare'];
    for (var gi = 0; gi < groups.length; gi++) {
      var list = [], k;
      for (k = 0; k < PRODUCTS.length; k++) {
        if ((PRODUCTS[k].group || 'Skincare') === groups[gi]) list.push(PRODUCTS[k]);
      }
      if (!list.length) continue;
      out.push('<section class="kit-grp" aria-label="' + esc(groups[gi]) + '">' +
        '<div class="kit-grp-h"><b>' + esc(groups[gi]) + '</b><span>' + (counts[groups[gi]] || 0) + '/' + list.length + '</span></div>' +
        '<div class="kit-grid">' + list.map(function (p) { return kitRow(p, kitHas(p.id)); }).join('') + '</div>' +
        '</section>');
    }

    var customs = owned.filter(function (p) { return !!p.custom; });
    if (customs.length) {
      out.push('<section class="kit-grp" aria-label="Products added by hand">' +
        '<div class="kit-grp-h"><b>Added by me</b><span>' + customs.length + '</span></div>' +
        '<div class="kit-custom">' + customs.map(kitCustomRow).join('') + '</div>' +
        '</section>');
    }

    out.push('<section class="kit-add" aria-label="Add a product">' +
      '<label class="kit-add-k" for="kitNew">Not on the list</label>' +
      '<div class="kit-add-row">' +
      '<input id="kitNew" class="kit-input" type="text" maxlength="28" autocomplete="off"' +
      ' placeholder="e.g. cica cream, azelaic acid"  value="' + esc(S.kitDraft) + '">' +
      '<button type="button" class="btn solid" data-act="kit-add">Add</button>' +
      '</div></section>');

    out.push('<p class="foot-note">My Shelf stays in this browser only. The ingredient reference is general information, not a prescription.</p>');
    out.push(shopNoteHtml());
    out.push(legalLinksHtml());
    return '<div class="view">' + out.join('') + '</div>';
  }

  /* ---------------- access ----------------

     This is the free global edition. Every concern, all 54 ingredients, My Shelf and
     My Log are open to everyone, so there is no code, purchase or expiry.
     A small shim keeps the internal names that other screens still call. */

  var PRO_KEY = 'sg_pro';
  var PRO_BUY_URL = '';
  var PRO_TERM_DAYS = 0;
  var PRO_MSG_EXPIRED = '';
  var PRO_MSG_EXPIRED_SHORT = '';
  var PRO_HASHES = [];
  var PRO_TITLES = { quiz: 'Concern questions', kit: 'My Shelf', log: 'My Log' };

  function isPro() { return true; }

  function syncProBody() {}

  function loadPro() { S.pro = true; S.proInfo = null; S.proNotice = ''; syncProBody(); }

  function proCheck() { return false; }

  function proBannerHtml() { return ''; }

  function proStatusHtml() { return ''; }

  function readProRecord() { return null; }

  function proDaysLeft() { return null; }

  function normCode(v) {
    return String(v === undefined || v === null ? '' : v).replace(/\s+/g, '').toUpperCase();
  }

  function sha256Hex(str) {
    return (typeof Promise === 'function') ? Promise.resolve('') : { then: function () {} };
  }

  function sha256Fallback() { return ''; }

  function submitProCode() { showToast('Everything here is free — no code needed.'); }

  function viewLock() {
    return '<div class="view"><div class="quiz"><h1 class="qh">Everything here is free</h1>' +
      '<p class="qsub">All 26 concerns, the 54-ingredient reference, My Shelf and My Log are open to everyone.</p>' +
      '<div class="acts"><button type="button" class="btn solid" data-act="go-free">Start the questions</button></div></div></div>';
  }

  /* ---------------- my log tab ---------------- */

  function lastDays(n) {
    var out = [];
    var base = new Date();
    for (var i = n - 1; i >= 0; i--) {
      var d = new Date(base.getFullYear(), base.getMonth(), base.getDate() - i);
      out.push(isoOf(d));
    }
    return out;
  }

  /* ---------------- My Log calendar ---------------- */

  /* concern → emoji. Calendar cells, legend and the day card all follow the same rule. */
  var SYM = {
    blackhead: '🔍', red: '🔴', pus: '🔴', mild: '🔴', redness: '🔴',
    open: '🩹', healed: '🩹',
    pie: '✨', mark: '✨',
    dry: '💧', 'flake-oil': '💧', 'flake-dry': '💧', 'flake-dull': '💧',
    'dry-watery': '💧', 'dry-tight': '💧', 'dry-lift': '💧', 'dry-red': '💧',
    burn: '🌡️', barrier: '🌡️', flush: '🌡️',
    'heat-sun': '🌡️', 'heat-flush': '🌡️', 'heat-inflamed': '🌡️',
    'itch-follicle': '🌿', 'itch-dry': '🌿', 'itch-contact': '🌿',
    'pore-oily': '🔍', 'pore-loose': '🔍', 'comedo-black': '🔍', 'comedo-white': '🔍',
    'wrinkle-dry': '🔍', 'wrinkle-lift': '🔍', 'pore-hair': '🔍', 'pore-hair-shave': '🔍',
    'scalp-dry': '🧴', 'scalp-oily': '🧴', 'scalp-bump': '🧴', 'scalp-folliculitis': '🧴',
    'kp-rough': '🧴', 'kp-red': '🧴', 'callus-thick': '🧴', 'heel-crack': '🧴',
    'eye-mgd': '💧', 'eye-lid': '💧',
    urgent: '🚨'
  };

  /* per-category fallback so new state ids never leave a cell empty */
  var SYM_CAT = {
    acne: '🔴', flake: '💧', dry: '💧', sensitive: '🌡️', heat: '🌡️',
    itch: '🌿', pore: '🔍', comedo: '🔍', wrinkle: '🔍', scalp: '🧴', body: '🧴', eye: '💧'
  };

  var SYM_LEGEND = [
    ['🔴', 'Breakouts'], ['🩹', 'Popped spot'], ['✨', 'Marks'],
    ['🌡️', 'Irritation · heat'], ['💧', 'Dry · flaky'], ['🌿', 'Itching'],
    ['🔍', 'Pores · texture'], ['🧴', 'Scalp · body'], ['🚨', 'See a doctor']
  ];

  var STATUS_LABEL = { ok: 'Good', sensitive: 'Sensitive', worse: 'Worse', alert: 'See a doctor' };

  function symOf(id) {
    if (SYM[id]) return SYM[id];
    var st = stateById(id);
    var cat = st && st.cat ? st.cat : 'acne';
    return SYM_CAT[cat] || '🔴';
  }

  function stateIds(rec) {
    if (!rec) return [];
    if (rec.states && rec.states.length) return rec.states.slice();
    return rec.state ? [rec.state] : [];
  }

  function logsMap(logs) {
    var m = {};
    for (var i = 0; i < logs.length; i++) m[logs[i].date] = logs[i];
    return m;
  }

  /* a dot under the calendar cell when that day has any routine check */
  function rtMarked(date) {
    var keys = allKeys(RT_PREFIX + date + '_');
    for (var i = 0; i < keys.length; i++) if (safeGet(keys[i]) === '1') return true;
    return false;
  }

  function calMonth() { return S.calM || todayISO().slice(0, 7); }

  function monthShift(m, step) {
    var p = String(m).split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1 + step, 1);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1);
  }

  function monthLabel(m) {
    var p = String(m).split('-');
    return MONTHS[Number(p[1]) - 1] + ' ' + p[0];
  }

  /* seven columns starting Sunday — leading and trailing blanks are null */
  function monthCells(m) {
    var p = String(m).split('-');
    var y = Number(p[0]), mo = Number(p[1]) - 1;
    var out = [];
    var pad0 = new Date(y, mo, 1).getDay();
    var days = new Date(y, mo + 1, 0).getDate();
    for (var i = 0; i < pad0; i++) out.push(null);
    for (var d = 1; d <= days; d++) out.push(isoOf(new Date(y, mo, d)));
    while (out.length % 7) out.push(null);
    return out;
  }

  function calCellHtml(date, rec, sel, td) {
    if (!date) return '<span class="cal-b" aria-hidden="true"></span>';
    var ids = stateIds(rec);
    var syms = unique(ids.map(symOf));
    var shown = syms.slice(0, 2);
    var marked = rtMarked(date);
    var future = date > td;
    var cls = 'cal-c' + (date === td ? ' today' : '') + (date === sel ? ' sel' : '') +
      (syms.length ? ' has' : '') + (future ? ' fut' : '');
    var names = [];
    for (var i = 0; i < ids.length; i++) {
      var st = stateById(ids[i]);
      names.push(st ? st.name : ids[i]);
    }
    var label = MONTHS[Number(date.slice(5, 7)) - 1] + ' ' + Number(date.slice(8, 10));
    label += names.length ? ' · ' + names.join(', ') : ' · no record';
    if (marked) label += ' · routine checked';
    var inner = '<span class="cal-n">' + Number(date.slice(8, 10)) + '</span>' +
      '<span class="cal-e">' + shown.map(function (s) { return '<i>' + s + '</i>'; }).join('') +
      (syms.length > 2 ? '<b class="p2">+' + (syms.length - 2) + '</b>' : '') +
      (syms.length > 1 ? '<b class="p1">+' + (syms.length - 1) + '</b>' : '') + '</span>' +
      (marked ? '<span class="cal-rt" aria-hidden="true"></span>' : '');
    /* future days cannot be picked (so routine checks cannot pile up early) */
    if (future) {
      return '<button type="button" class="' + cls + '" data-val="' + date + '" disabled aria-disabled="true" aria-label="' +
        esc(label) + '">' + inner + '</button>';
    }
    return '<button type="button" class="' + cls + '" data-act="cal-day" data-val="' + date + '"' +
      ' aria-pressed="' + (date === sel ? 'true' : 'false') + '" aria-label="' + esc(label) + '">' +
      inner + '</button>';
  }

  function calHtml(logs) {
    var m = calMonth();
    var map = logsMap(logs);
    var sel = rtDay();
    var td = todayISO();
    var canNext = m < td.slice(0, 7);
    var cells = monthCells(m).map(function (d) { return calCellHtml(d, d ? map[d] : null, sel, td); }).join('');
    var wk = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    var out = [];
    out.push('<section class="cal" aria-label="Log calendar">');
    out.push('<div class="cal-top">' +
      '<button type="button" class="cal-nav" data-act="cal-prev" aria-label="Previous month">' + BACKV + '</button>' +
      '<span class="cal-m">' + monthLabel(m) + '</span>' +
      '<button type="button" class="cal-nav" data-act="cal-next" aria-label="Next month"' +
      (canNext ? '' : ' disabled') + '>' + CHEV + '</button>' +
      '<button type="button" class="cal-today' + (sel === td ? ' on' : '') + '" data-act="cal-today">Today</button>' +
      '</div>');
    out.push('<div class="cal-w">' + wk.map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div>');
    out.push('<div class="cal-grid">' + cells + '</div>');
    out.push('<div class="cal-leg">' + SYM_LEGEND.map(function (l) {
      return '<span><em>' + l[0] + '</em>' + l[1] + '</span>';
    }).join('') + '</div>');
    out.push('</section>');
    return out.join('');
  }

  /* the routine actually checked that day — one line each */
  function rtLineHtml(date) {
    var rt = routineForDate(date);
    var sum = rtSummary(date);
    var am = [], pm = [], i;
    for (i = 0; i < rt.am.length; i++) if (rtDone(date, 'am', rt.am[i])) am.push(rt.am[i]);
    for (i = 0; i < rt.pm.length; i++) if (rtDone(date, 'pm', rt.pm[i])) pm.push(rt.pm[i]);
    if (!am.length && !pm.length && !sum.hc.n) return '<p class="d-none">No routine checked yet.</p>';
    var out = [];
    if (am.length) out.push('<div class="d-line"><b>Morning</b>' + am.map(esc).join(' · ') + '</div>');
    if (pm.length) out.push('<div class="d-line"><b>Evening</b>' + pm.map(esc).join(' · ') + '</div>');
    if (sum.hc.n) out.push('<div class="d-line"><b>Home care</b>' + sum.hc.n + '/' + sum.hc.total + '</div>');
    return out.join('');
  }

  /* care for that day's concerns plus My Shelf matches (excluding actives already applied) */
  function dayCareHtml(ids, ong) {
    if (!ids.length) return '';
    var applied = {};
    for (var a = 0; a < (ong || []).length; a++) applied[ointName(ong[a])] = true;
    var care = [], seen = {}, i;
    for (i = 0; i < ids.length; i++) {
      var r = resultById(ids[i]);
      if (!r || !r.prod || seen[r.prod]) continue;
      seen[r.prod] = true;
      care.push({ name: r.prod, dose: r.dose || '' });
    }
    var rest = care.filter(function (c) { return !applied[c.name]; });
    if (rest.length) care = rest;
    var out = [];
    if (care.length) {
      var careLabel = 'Apply this for this concern';
      for (var e = 0; e < ids.length; e++) {
        var er = resultById(ids[e]);
        if (er && er.kind === 'eye') { careLabel = 'Care for this concern like this'; break; }
      }
      out.push('<div class="t-label">' + careLabel + '</div>' +
        '<ul class="d-list">' + care.slice(0, 2).map(function (c) {
          return '<li><b>' + esc(c.name) + '</b>' + (c.dose ? '<span>' + esc(c.dose) + '</span>' : '') + '</li>';
        }).join('') + '</ul>');
    }
    var hits = kitMatchProducts(ids.map(function (id) { return { id: id }; }));
    if (hits.length) {
      var names = unique(hits.map(function (h) { return h.p.name; }));
      out.push('<div class="t-label">Already on My Shelf</div>' +
        '<p class="d-kit">' + names.slice(0, 3).map(esc).join(' · ') + '</p>');
    }
    return out.join('');
  }

  function ointName(id) {
    for (var i = 0; i < OINTMENTS.length; i++) if (OINTMENTS[i].id === id) return OINTMENTS[i].name;
    return id;
  }

  /* the record for the chosen day — editable today, read-only in the past */
  function dayCardHtml(date) {
    var rec = recordOn(date);
    var ids = stateIds(rec);
    var ong = rec ? (rec.ointments || []) : [];
    var isToday = date === todayISO();
    var status = rec ? (rec.status || 'ok') : '';
    var out = [];

    out.push('<section class="today dayrec' + (isToday ? '' : ' past') + '" aria-label="' +
      (isToday ? 'Today\'s check' : 'Record for ' + fmtShort(date)) + '">');
    out.push('<div class="t-head"><h2>' + (isToday ? 'Today\'s check' : fmtShort(date) + ' check') + '</h2>' +
      (isToday
        ? '<span class="t-saved' + (ids.length || ong.length ? ' on' : '') + '">' +
          (ids.length || ong.length ? 'Saved' : 'Tap to save right away') + '</span>'
        : (rec ? '<span class="d-badge s-' + esc(status) + '">' + esc(STATUS_LABEL[status] || 'Record') + '</span>'
               : '<span class="d-badge">No record</span>')) +
      '</div>');
    out.push('<p class="t-sub">' + fmtDate(date) + ' · ' + weekday(date) +
      (isToday ? '<em>Today</em>' : '<em class="past">Past record</em>') + '</p>');

    if (isToday) {
      var chipIds = LOG_STATES.slice();
      for (var c = 0; c < ids.length; c++) if (chipIds.indexOf(ids[c]) === -1) chipIds.push(ids[c]);
      out.push('<div class="t-label">What bothers you today <em>(pick any)</em></div>');
      out.push('<div class="chips">' + chipIds.map(function (id) {
        var s = stateById(id);
        if (!s) return '';
        var on = ids.indexOf(id) > -1;
        return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-act="log-state" data-val="' + esc(id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(s.short) + '</button>';
      }).join('') + '</div>');
      out.push('<div class="t-label">Actives applied today</div>');
      out.push('<div class="checks">' + OINTMENTS.map(function (o) {
        var on = ong.indexOf(o.id) > -1;
        return '<button type="button" class="chk' + (on ? ' on' : '') + '" data-act="log-ong" data-val="' + esc(o.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          '<span class="box">' + (on ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>' : '') + '</span>' +
          '<span class="chk-name">' + esc(o.name) + '</span></button>';
      }).join('') + '</div>');
    } else {
      out.push('<div class="t-label">That day\'s concerns</div>');
      if (ids.length) {
        out.push('<div class="d-pills">' + ids.map(function (id) {
          var s = stateById(id);
          return '<span class="d-pill"><em>' + symOf(id) + '</em>' + esc(s ? s.short : id) + '</span>';
        }).join('') + '</div>');
      } else {
        out.push('<p class="d-none">No record for this day yet. You can still save what you applied with the routine checklist below.</p>');
      }
      if (ong.length) {
        out.push('<div class="t-label">Actives applied</div>');
        out.push('<ul class="d-list">' + ong.map(function (id) {
          return '<li><b>' + esc(ointName(id)) + '</b></li>';
        }).join('') + '</ul>');
      }
    }

    out.push('<div class="t-label">' + (isToday ? 'Routine done today' : 'Routine done') + '</div>');
    out.push('<div class="d-rt">' + rtLineHtml(date) + '</div>');

    out.push(dayCareHtml(ids, ong));

    if (rec && rec.src === 'analysis') out.push('<p class="d-src">Saved from the concern questions.</p>');
    if (!isToday) out.push('<button type="button" class="d-go" data-act="cal-today">Log today</button>');
    out.push('</section>');
    return out.join('');
  }

  function recentHtml(logs) {
    var logMap = logsMap(logs);
    var dates = [], ri;
    for (ri = 0; ri < logs.length; ri++) dates.push(logs[ri].date);
    var rtOnly = rtDates();
    for (ri = 0; ri < rtOnly.length; ri++) dates.push(rtOnly[ri]);
    dates = unique(dates).sort(function (a, b) { return a < b ? 1 : a > b ? -1 : 0; }).slice(0, 7);
    if (!dates.length) return '<p class="empty">No records yet. Tap one thing for today to start.</p>';
    return '<section class="recent"><h2 class="recent-h">Recent records</h2><div class="rows">' +
      dates.map(function (d) {
        var r = logMap[d] || null;
        var ids = stateIds(r);
        var st = ids.length ? stateById(ids[0]) : null;
        var label = st ? st.name : (r && r.memo ? r.memo.slice(0, 24) : 'Routine only');
        if (ids.length > 1) label += ' +' + (ids.length - 1);
        var extra = r && r.ointments && r.ointments.length ? 'Actives ' + r.ointments.length : '';
        var sum = rtSummary(d);
        return '<div class="row row-go" data-act="cal-day" data-val="' + d + '">' +
          '<div class="row-main">' +
          '<span class="row-d">' + fmtShort(d) + '<i>' + weekday(d).slice(0,3) + '</i></span>' +
          '<span class="row-s">' + (st ? '<em class="row-e">' + symOf(ids[0]) + '</em>' : '') + esc(label) + '</span>' +
          (extra ? '<span class="row-x">' + esc(extra) + '</span>' : '') +
          '</div>' +
          (sum.text ? '<div class="row-r"><span class="row-rk">Routine</span>' + esc(sum.text) + '</div>' : '') +
          '</div>';
      }).join('') +
      '</div></section>';
  }

  function rtCheckHtml(date) {
    var rt = routineForDate(date);
    var sum = rtSummary(date);
    var hc = homecareItems();
    var isToday = date === todayISO();
    var oldest = rtOldest();
    var out = [];

    function grp(sec, title, arr, cnt) {
      var full = cnt.total > 0 && cnt.n >= cnt.total;
      var lis = arr.map(function (t) {
        var on = rtDone(date, sec, t);
        return '<li><button type="button" class="rt-i' + (on ? ' on' : '') + '"' +
          ' data-act="rt" data-sec="' + sec + '" data-val="' + esc(t) + '"' +
          ' aria-pressed="' + (on ? 'true' : 'false') + '">' +
          '<span class="rt-box">' +
          (on ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>' : '') +
          '</span><span class="rt-t">' + esc(t) + '</span></button></li>';
      }).join('');
      return '<div class="rt-grp' + (full ? ' full' : '') + '">' +
        '<div class="rt-h"><b>' + esc(title) + '</b>' +
        '<span class="rt-n">' + (full ? 'Done' : cnt.n + '/' + cnt.total) + '</span></div>' +
        '<ul class="rt-list">' + lis + '</ul></div>';
    }

    out.push('<section class="rt" aria-label="Routine and home care check">');
    out.push('<div class="rt-top">' +
      '<button type="button" class="rt-arrow" data-act="rt-prev"' +
      (date > oldest ? '' : ' disabled') + ' aria-label="Previous day">' + BACKV + '</button>' +
      '<span class="rt-day">' + fmtShort(date) + ' <i>' + weekday(date).slice(0,3) + '</i>' +
      (isToday ? '<em>Today</em>' : '<em class="past">Past day</em>') + '</span>' +
      '<button type="button" class="rt-arrow" data-act="rt-next"' +
      (isToday ? ' disabled' : '') + ' aria-label="Next day">' + CHEV + '</button>' +
      '</div>');
    out.push(grp('am', (isToday ? 'Today\'s ' : '') + 'morning routine', rt.am, sum.am));
    out.push(grp('pm', (isToday ? 'Today\'s ' : '') + 'evening routine', rt.pm, sum.pm));
    out.push(grp('hc', 'Everyday home care', hc, sum.hc));
    if (rt.base) out.push('<p class="rt-note">Save a result and the routine switches to match that concern.</p>');
    else if (rt.note) out.push('<p class="rt-note">' + esc(rt.note) + '</p>');
    out.push('</section>');
    return out.join('');
  }

  function viewLog() {
    var logs = allLogs();
    var out = [];

    out.push('<header class="mast small">' +
      '<div class="mast-top">' + mascot('xs') +
      '<span class="wm">ISOL SKIN GUIDE</span><span class="mast-sub">Skin concern guide</span></div>' +
      '<h1 class="mast-h">My Log</h1>' +
      '<p class="mast-p">' + fmtDate(todayISO()) + ' · ' + weekday(todayISO()) + '</p>' +
      '</header>');

    out.push(proBannerHtml());

    /* picking a day moves the day card and the routine checklist with it */
    out.push(calHtml(logs));
    out.push(dayCardHtml(rtDay()));
    out.push(rtCheckHtml(rtDay()));
    out.push(recentHtml(logs));

    out.push(privacyNote());
    out.push(footNote());
    return '<div class="view">' + out.join('') + '</div>';
  }

  /* ---------------- render ---------------- */

  function viewHtml() {
    if (S.legal) return viewLegal(S.legal);
    if (S.tab === 'table') return viewTable();
    if (S.lockQuiz) return viewLock('quiz');
    if (S.tab === 'kit') return S.pro ? viewKit() : viewLock('kit');
    if (S.tab === 'log') return S.pro ? viewLog() : viewLock('log');
    if (S.stage === 'result') return viewResult();
    if (S.stage === 'ask') return viewAsk();
    return viewQ1();
  }

  function appEl() {
    return typeof document !== 'undefined' ? document.getElementById('app') : null;
  }

  function render(keepScroll) {
    var app = appEl();
    if (!app) return;
    var justExpired = proCheck();
    var y = 0;
    if (keepScroll && typeof window !== 'undefined') y = window.scrollY || 0;
    app.innerHTML = viewHtml();
    syncNav();
    if (justExpired) showToast(PRO_MSG_EXPIRED_SHORT);
    if (typeof window === 'undefined' || !window.scrollTo) return;
    if (keepScroll && y) window.scrollTo(0, y);
    else if (!keepScroll) window.scrollTo(0, 0);
  }

  function syncNav() {
    if (typeof document === 'undefined' || !document.querySelectorAll) return;
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i].getAttribute('data-tab');
      if (t === S.tab) tabs[i].setAttribute('aria-current', 'page');
      else tabs[i].removeAttribute('aria-current');
      /* label the tabs for screen readers */
      if (t === 'kit' || t === 'log') {
        var label = PRO_TITLES[t] || t;
        tabs[i].setAttribute('aria-label', label);
      }
    }
  }

  function showToast(msg) {
    var el = typeof document !== 'undefined' ? document.getElementById('toast') : null;
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast show';
    if (typeof setTimeout !== 'function') return;
    if (S.toastTimer && typeof clearTimeout === 'function') clearTimeout(S.toastTimer);
    S.toastTimer = setTimeout(function () { el.className = 'toast'; }, 2000);
  }

  function goTab(tab) {
    if (TABS.indexOf(tab) === -1) return;
    S.tab = tab;
    S.legal = '';
    S.lockConcern = '';
    S.lockConcernId = '';
    S.lockQuiz = false;
    try { sessionStorage.setItem(TAB_KEY, tab); } catch (e) { /* ignore */ }
    render();
  }

  /* ---------------- events ---------------- */

  function onClick(e) {
    var node = e.target;
    while (node && node !== document && !(node.getAttribute && node.getAttribute('data-act'))) {
      node = node.parentNode;
    }
    if (!node || !node.getAttribute) return;
    var act = node.getAttribute('data-act');
    if (!act) return;
    var val = node.getAttribute('data-val');

    if (act === 'legal') {
      if (S.legal === val) return;
      S.legal = (val === 'privacy' || val === 'disclaimer') ? val : 'terms';
      render();
      return;
    }
    if (act === 'legal-back') {
      S.legal = '';
      render(true);
      return;
    }
    if (act === 'toggle') {
      if (S.stage !== 'q1') { restart(); }
      togglePick(val);
      return;
    }
    if (act === 'pro-concern') {
      openConcernLock(val);
      return;
    }
    if (act === 'next') {
      goNext();
      return;
    }
    if (act === 'ans') {
      choose(node.getAttribute('data-step'), val);
      return;
    }
    if (act === 'back') {
      back();
      return;
    }
    if (act === 'restart') {
      restart();
      return;
    }
    if (act === 'pro-unlock') {
      submitProCode();
      return;
    }
    if (act === 'go-free') {
      S.lockHint = '';
      goTab('pick');
      return;
    }
    if (act === 'save') {
      /* save to today's log */
      if (!isPro()) {
        S.lockHint = 'save';
        goTab('log');
        showToast('Opening My Log');
        return;
      }
      var ids = String(val || '').split(',').filter(function (x) { return !!x; });
      if (!ids.length) return;
      if (!saveToday({ states: ids })) { showToast('Could not save'); return; }
      S.saved = ids;
      render();
      showToast('Saved to today');
      return;
    }
    if (act === 'log-state') {
      var rec = todayRecord();
      var list = rec && rec.states ? rec.states.slice() : (rec && rec.state ? [rec.state] : []);
      var at = list.indexOf(val);
      if (at > -1) list.splice(at, 1);
      else list.push(val);
      saveToday({ states: list });
      render(true);
      return;
    }
    if (act === 'log-ong') {
      var r2 = todayRecord();
      var list2 = r2 ? r2.ointments.slice() : [];
      var i2 = list2.indexOf(val);
      if (i2 > -1) list2.splice(i2, 1);
      else list2.push(val);
      saveToday({ ointments: list2 });
      render(true);
      return;
    }
    if (act === 'hyd') {
      S.hyd = (S.hyd === val) ? '' : val;
      render(true);
      return;
    }
    if (act === 'bar') {
      S.bar = (S.bar === val) ? '' : val;
      render(true);
      return;
    }
    if (act === 'bri') {
      S.bri = (S.bri === val) ? '' : val;
      render(true);
      return;
    }
    if (act === 'wr') {
      S.wr = (S.wr === val) ? '' : val;
      render(true);
      return;
    }
    if (act === 'ex') {
      S.ex = (S.ex === val) ? '' : val;
      render(true);
      return;
    }
    if (act === 'so') {
      S.so = (S.so === val) ? '' : val;
      render(true);
      return;
    }
    if (act === 'ao') {
      S.ao = (S.ao === val) ? '' : val;
      render(true);
      return;
    }
    if (act === 'kit') {
      kitToggle(val);
      render();
      return;
    }
    if (act === 'kit-add') {
      addFromInput();
      return;
    }
    if (act === 'kit-del') {
      kitRemove(val);
      render();
      showToast('Removed from My Shelf');
      return;
    }
    if (act === 'go-kit') {
      goTab('kit');
      return;
    }
    if (act === 'rt') {
      rtToggle(rtDay(), node.getAttribute('data-sec'), val);
      render(true);
      return;
    }
    if (act === 'rt-prev') { shiftDay(-1); return; }
    if (act === 'rt-next') { shiftDay(1); return; }
    if (act === 'rt-today') {
      S.viewDate = '';
      S.calM = '';
      render();
      return;
    }
    if (act === 'cal-prev') {
      S.calM = monthShift(calMonth(), -1);
      render(true);
      return;
    }
    if (act === 'cal-next') {
      var nm = monthShift(calMonth(), 1);
      if (nm <= todayISO().slice(0, 7)) S.calM = nm;
      render(true);
      return;
    }
    if (act === 'cal-today') {
      S.viewDate = '';
      S.calM = '';
      render();
      return;
    }
    if (act === 'cal-day') {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(val || ''))) return;
      if (val > todayISO()) return;
      S.viewDate = val === todayISO() ? '' : val;
      S.calM = String(val).slice(0, 7);
      render();
      return;
    }
  }

  function addFromInput() {
    var el = (typeof document !== 'undefined' && document.getElementById) ? document.getElementById('kitNew') : null;
    var raw = el && el.value ? el.value : S.kitDraft;
    var res = kitAdd(raw);
    if (!res.ok) {
      showToast(res.reason === 'storage' ? 'Could not save' : 'Enter a product name');
      return;
    }
    S.kitDraft = '';
    if (el) el.value = '';
    render();
    showToast(res.dup ? res.name + ' — already on My Shelf' : res.name + ' added');
  }

  /* ---------------- boot ---------------- */

  function onInput(e) {
    var t = e && e.target;
    if (t && t.id === 'kitNew') S.kitDraft = t.value || '';
    if (t && t.id === 'proCode') S.proDraft = t.value || '';
  }

  function onKey(e) {
    var t = e && e.target;
    if (!t) return;
    if (e.key === 'Enter' || e.keyCode === 13) {
      if (t.id === 'kitNew') addFromInput();
      else if (t.id === 'proCode') submitProCode();
    }
  }

  function init() {
    var app = appEl();
    if (app && !app.sgBound) {
      app.sgBound = true;
      app.addEventListener('click', onClick);
      app.addEventListener('input', onInput);
      app.addEventListener('keydown', onKey);
    }
    if (typeof document !== 'undefined' && document.querySelectorAll) {
      var tabs = document.querySelectorAll('.tab');
      for (var i = 0; i < tabs.length; i++) {
        (function (btn) {
          btn.addEventListener('click', function () { goTab(btn.getAttribute('data-tab')); });
        })(tabs[i]);
      }
    }
    loadPro();
    var saved = null;
    try { saved = sessionStorage.getItem(TAB_KEY); } catch (e) { saved = null; }
    if (saved && TABS.indexOf(saved) > -1) S.tab = saved;
    /* entry guard for address hashes */
    guardEntry();
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('hashchange', function () {
        if (guardEntry()) { render(); return; }
        /* nothing is locked in this edition */
        if (S.lockQuiz && S.lockHint !== 'save' && !hashLockedTarget()) {
          S.lockQuiz = false;
          S.lockConcern = '';
          S.lockConcernId = '';
          S.lockHint = '';
          render();
        }
      });
    }
    /* nothing expires in this free edition */
    if (typeof window !== 'undefined') {
      if (window.setInterval) {
        window.setInterval(function () {
          if (S.pro && proCheck()) render(true);
        }, 30000);
      }
      if (typeof document !== 'undefined' && document.addEventListener) {
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden && S.pro && proCheck()) render(true);
        });
      }
    }
    render();
  }

  window.SG = {
    init: init,
    render: render,
    goTab: goTab,
    viewHtml: viewHtml,
    toggle: togglePick,
    next: goNext,
    choose: choose,
    back: back,
    restart: restart,
    progress: progress,
    queue: queue,
    resolved: resolvedList,
    routine: function () { return buildRoutine(resolvedList()); },
    conflicts: function () { return conflictTags(resolvedList()); },
    state: S,
    todayRecord: todayRecord,
    allLogs: allLogs,
    saveToday: saveToday,
    todayISO: todayISO,
    kit: {
      products: function () { return PRODUCTS.slice(); },
      owned: kitOwned,
      has: kitHas,
      toggle: kitToggle,
      add: kitAdd,
      remove: kitRemove,
      match: kitMatchProducts
    },
    warnings: conflictWarnings,
    pro: {
      isPro: isPro,
      unlock: submitProCode,
      hashes: PRO_HASHES,
      norm: normCode,
      sha: sha256Hex,
      fallbackSha: function () { return ''; },
      buyUrl: PRO_BUY_URL,
      key: PRO_KEY,
      termDays: PRO_TERM_DAYS,
      msgExpired: PRO_MSG_EXPIRED,
      record: readProRecord,
      daysLeft: function () { return proDaysLeft(S.proInfo); },
      check: proCheck,
      status: proStatusHtml,
      lock: viewLock
    },
    shop: shopLinksForResult,
    amzUrl: amzUrl,
    amazonTag: AMAZON_TAG,
    shopNote: shopNoteHtml,
    routineFor: routineForDate,
    recordOn: recordOn,
    rtSummary: rtSummary,
    rtDone: rtDone,
    rtToggle: rtToggle,
    rtDay: rtDay,
    shiftDay: shiftDay,
    rtOldest: rtOldest,
    cal: {
      html: calHtml,
      month: calMonth,
      shiftMonth: monthShift,
      cells: monthCells,
      sym: symOf,
      legend: function () { return SYM_LEGEND.slice(); },
      label: function (st) { return STATUS_LABEL[st] || ''; }
    },
    dayCard: dayCardHtml,
    view: { kit: viewKit, log: viewLog },
    data: {
      FLOW: FLOW,
      RESULTS: RESULTS,
      LOG_STATES: LOG_STATES,
      OINTMENTS: OINTMENTS,
      CARE: CARE,
      HYDRATION: HYDRATION,
      BARRIER: BARRIER,
      BRIGHT: BRIGHT,
      WRINKLE: WRINKLE,
      EXFOL: EXFOL,
      SOOTHE: SOOTHE,
      ANTIOX: ANTIOX,
      BANS: BANS,
      CONFLICTS: CONFLICTS,
      MIX_RULES: MIX_RULES,
      stateById: stateById,
      resultById: resultById,
      HOME: HOME,
      HOMECARE_BASE: HOMECARE_BASE,
      homeOf: homeOf,
      PRODUCTS: PRODUCTS,
      CONFLICT_WARN: CONFLICT_WARN,
      ROUTINE_BASE: ROUTINE_BASE,
      SHOP_LINKS: SHOP_LINKS,
      SHOP_NOTE: SHOP_NOTE,
      REVIEW_NOTE: REVIEW_NOTE,
      OINT_RULES: OINT_RULES,
      RED_FLAGS: RED_FLAGS,
      guessActs: guessActs
    }
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})();
