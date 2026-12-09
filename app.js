/* ISOL SKIN GUIDE — 피부 고민 질문 (복수 선택 · 복합 해결책)
   Q1에서 1개 이상 고르고 → 고른 고민의 세부 질문 → 마지막에 복합 해결책. */

(function () {
  'use strict';

  var LOG_PREFIX = 'sg_log_';   /* 기존 버전과 같은 키 (호환 유지) */
  var KIT_PREFIX = 'sg_kit_';   /* 내 제품함 — 제품 하나에 키 하나 */
  var RT_PREFIX = 'sg_rt_';     /* 루틴 체크 — 날짜·구역·항목 하나에 키 하나 */
  var TAB_KEY = 'sg_tab';
  var TABS = ['pick', 'table', 'kit', 'log'];
  var PRO_PRICE = '2,900원';               /* 3개월(90일) 이용권 오픈 특가 */
  var PRO_LIST_PRICE = '19,900원';         /* 정가 — 오픈 특가와 함께 표시 */
  var RANK = { ok: 0, sensitive: 1, worse: 2, alert: 3 };

  /* ---------------- 언어 (한국어 · English 한 앱) ----------------
     data.js의 두 벌(ko·en) 중 고른 언어의 자료를 아래 이름에 그대로 연결합니다.
     화면 문구는 ISG_I18N(en)의 사전으로 바꾸고, 한국어일 때는 아무것도 바꾸지 않습니다. */
  var LANGS = ['ko', 'en'];
  var LANG = 'ko';
  var LANG_KEY = 'sg_lang';
  var ISG = (typeof window !== 'undefined' && window.ISG_DATA) ? window.ISG_DATA : null;
  var UI = ISG_UI.ko;
  var FLOW = null, RESULTS = [], RED_FLAGS = {}, LOG_STATES = [], HOME = {}, HOMECARE_BASE = [],
      CONFLICTS = [], MIX_RULES = [], OINTMENTS = [], OINT_RULES = [], REVIEW_NOTE = '', CARE = [],
      HYDRATION = [], BARRIER = [], BRIGHT = [], WRINKLE = [], EXFOL = [], SOOTHE = [], ANTIOX = [],
      BANS = [], PRODUCTS = [], ACT_WORDS = [], CONFLICT_WARN = [], SHOP_NOTE = '', SHOP_LINKS = [],
      ROUTINE_BASE = { am: [], pm: [] };
  var actsOf = null, guessActs = null, homeOf = null, productById = null, resultById = null, stateById = null;
  var AMAZON_TAG = 'anisolskin-20';   /* 아마존 어소시에이츠 태그 */

  var S = {
    tab: 'pick',
    picked: [],      /* 고른 Q1 고민 id (Q1 순서대로) */
    answers: {},     /* stepId -> optionId */
    idx: 0,          /* 지금 보는 세부 질문 index (queue 기준) */
    stage: 'q1',     /* 'q1' | 'ask' | 'result' */
    saved: [],       /* 이번 고민 질문에서 오늘 기록에 저장한 결과 id들 */
    viewDate: '',    /* 달력·루틴 체크리스트에서 보고 있는 날짜 ('' = 오늘) */
    calM: '',        /* 달력에서 보고 있는 달 'YYYY-MM' ('' = 이번 달) */
    kitDraft: '',    /* 제품함 직접 추가 입력 초안 */
    hyd: '',         /* 펼친 보습 성분 id ('' = 모두 접힘) */
    bar: '',         /* 펼친 장벽 성분 id ('' = 모두 접힘) */
    bri: '',         /* 펼친 미백 성분 id ('' = 모두 접힘) */
    wr: '',          /* 펼친 주름·탄력 성분 id ('' = 모두 접힘) */
    ex: '',          /* 펼친 각질·모공 성분 id ('' = 모두 접힘) */
    so: '',          /* 펼친 진정·민감 성분 id ('' = 모두 접힘) */
    ao: '',          /* 펼친 항산화·보호 성분 id ('' = 모두 접힘) */
    avatarPick: false, /* 내 캐릭터 고르기 화면을 보는 중 */
    photoBusy: false, /* 사진을 픽셀로 바꾸는 중 */
    photoErr: '',     /* 사진 변환 안내 문구 ('이 사진은 열 수 없어요' 등) */
    photoSize: 32,    /* 픽셀 굵기 — 격자 크기 24·32·40 */
    pro: false,      /* PRO 이용권 해제됨 (제품함·내 기록) */
    proInfo: null,   /* 이용권 기록 { v, m:'term', a:시작시각, e:만료시각 } */
    proNotice: '',   /* 이용권 만료 등 상태 안내 문구 */
    proDraft: '',    /* 이용권 코드 입력 초안 */
    proMsg: '',      /* 코드 확인 안내 문구 */
    proMsgType: '',  /* 'err' | '' */
    proBusy: false,  /* 코드 확인 중 */
    playBusy: false, /* Google Play 결제 진행 중 */
    playMsg: '',     /* Play 결제 안내 문구 */
    lockHint: '',    /* 잠금 화면에 띄울 맥락 안내 ('save' | 'concern') */
    lockConcern: '', /* 잠긴 고민을 눌렀을 때 잠금 화면에 보여 줄 고민 이름 */
    lockConcernId: '', /* 그 고민 id — 코드를 열면 바로 골라 줍니다 */
    lockQuiz: false, /* 고민 질문 잠금 화면을 보는 중 */
    legal: '',       /* 이용약관·개인정보 처리방침 화면 ('terms' | 'privacy' | '') */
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

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function isoOf(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function todayISO() { return isoOf(new Date()); }

  function parseISO(s) {
    var p = String(s || '').split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  /* 날짜 표기 — 한국어는 '12월 9일', 영어는 'Dec 9' */
  var EN_MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var EN_MON_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'];
  var EN_DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function fmtDate(s) {
    var d = parseISO(s);
    if (isNaN(d.getTime())) return s || '';
    if (LANG === 'en') return EN_MON[d.getMonth()] + ' ' + d.getDate();
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }

  function fmtShort(s) {
    var d = parseISO(s);
    if (isNaN(d.getTime())) return s || '';
    return pad(d.getMonth() + 1) + '.' + pad(d.getDate());
  }

  function weekday(s) {
    var d = parseISO(s);
    if (isNaN(d.getTime())) return '';
    if (LANG === 'en') return EN_DAY[d.getDay()];
    return ['일', '월', '화', '수', '목', '금', '토'][d.getDay()] + '요일';
  }

  /* '12월 9일 수요일' / 'Wednesday, Dec 9' */
  function dateWithDay(s) {
    if (LANG === 'en') return weekday(s) + ', ' + fmtDate(s);
    return fmtDate(s) + ' ' + weekday(s);
  }

  /* 좁은 자리의 요일 — '수' / 'Wed' */
  function weekdayShort(s) {
    return LANG === 'en' ? weekday(s).slice(0, 3) : weekday(s).charAt(0);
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

  /* ---------------- 언어 고르기 · 문구 바꾸기 ---------------- */

  /* 주소(?lang=en) → 저장된 선택(localStorage) → 기기 언어 순서로 고릅니다. */
  function pickLang() {
    var q = '';
    try { q = String(location.search || ''); } catch (e) { q = ''; }
    var m = q.match(/[?&]lang=(ko|en)(?![a-z])/i);
    if (m) return m[1].toLowerCase();
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) { saved = null; }
    if (saved === 'ko' || saved === 'en') return saved;
    var nav = '';
    if (typeof navigator !== 'undefined') {
      nav = navigator.language || navigator.userLanguage ||
        (navigator.languages && navigator.languages[0]) || '';
    }
    return /^ko\b/i.test(String(nav)) ? 'ko' : 'en';
  }

  function isLang(v) { return LANGS.indexOf(v) > -1; }

  function useLang(lang) {
    if (!isLang(lang)) lang = 'ko';
    var pack = ISG && ISG[lang] ? ISG[lang] : (ISG ? ISG.ko : null);
    LANG = lang;
    UI = ISG_UI[lang] || ISG_UI.ko;
    if (!pack) return;
    var d = pack.d, f = pack.f;
    FLOW = d.FLOW; RESULTS = d.RESULTS; RED_FLAGS = d.RED_FLAGS; LOG_STATES = d.LOG_STATES;
    HOME = d.HOME; HOMECARE_BASE = d.HOMECARE_BASE; CONFLICTS = d.CONFLICTS; MIX_RULES = d.MIX_RULES;
    OINTMENTS = d.OINTMENTS; OINT_RULES = d.OINT_RULES; REVIEW_NOTE = d.REVIEW_NOTE; CARE = d.CARE;
    HYDRATION = d.HYDRATION; BARRIER = d.BARRIER; BRIGHT = d.BRIGHT; WRINKLE = d.WRINKLE;
    EXFOL = d.EXFOL; SOOTHE = d.SOOTHE; ANTIOX = d.ANTIOX; BANS = d.BANS; PRODUCTS = d.PRODUCTS;
    ACT_WORDS = d.ACT_WORDS; CONFLICT_WARN = d.CONFLICT_WARN; SHOP_NOTE = d.SHOP_NOTE;
    SHOP_LINKS = d.SHOP_LINKS; ROUTINE_BASE = d.ROUTINE_BASE;
    actsOf = f.actsOf; guessActs = f.guessActs; homeOf = f.homeOf;
    productById = f.productById; resultById = f.resultById; stateById = f.stateById;
    refreshExposed();
  }

  /* 검사·검수 창구(SG.data)가 고른 언어의 자료를 가리키게 맞춥니다. */
  function refreshExposed() {
    if (typeof window === 'undefined' || !window.SG || !window.SG.data) return;
    var d = window.SG.data;
    d.FLOW = FLOW; d.RESULTS = RESULTS; d.LOG_STATES = LOG_STATES; d.OINTMENTS = OINTMENTS;
    d.CARE = CARE; d.HYDRATION = HYDRATION; d.BARRIER = BARRIER; d.BRIGHT = BRIGHT;
    d.WRINKLE = WRINKLE; d.EXFOL = EXFOL; d.SOOTHE = SOOTHE; d.ANTIOX = ANTIOX; d.BANS = BANS;
    d.CONFLICTS = CONFLICTS; d.MIX_RULES = MIX_RULES; d.HOME = HOME; d.HOMECARE_BASE = HOMECARE_BASE;
    d.PRODUCTS = PRODUCTS; d.CONFLICT_WARN = CONFLICT_WARN; d.ROUTINE_BASE = ROUTINE_BASE;
    d.SHOP_LINKS = SHOP_LINKS; d.SHOP_NOTE = SHOP_NOTE; d.REVIEW_NOTE = REVIEW_NOTE;
    d.OINT_RULES = OINT_RULES; d.RED_FLAGS = RED_FLAGS;
    d.stateById = stateById; d.resultById = resultById; d.homeOf = homeOf; d.guessActs = guessActs;
  }

  /* 한국어 문구 → 영어 (한국어로 볼 때는 부르지 않습니다) */
  function trLookup(core, missing) {
    var I = ISG_I18N.en;
    if (!core) return core;
    if (Object.prototype.hasOwnProperty.call(I.dict, core)) return I.dict[core];
    var byNum = I.fmt ? I.fmt(core) : null;
    if (byNum !== null && byNum !== undefined) return byNum;
    var out = I.applySubs ? I.applySubs(core) : core;
    if (!/[가-힣]/.test(out)) return out;
    if (missing && /[가-힣]/.test(core)) missing.push(core);
    return core;
  }

  function trTextRun(text, missing) {
    if (!/[가-힣]/.test(text)) return text;
    var m = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
    return m[1] + trLookup(m[2], missing) + m[3];
  }

  function trTag(tag, missing) {
    if (!/[가-힣]/.test(tag)) return tag;
    return tag.replace(/(\s(?:aria-label|title|placeholder|alt)=")([^"]*)(")/g, function (all, a, v, c) {
      return a + trTextRun(v, missing) + c;
    });
  }

  var TR_MISSING = {};   /* 영어로 바꾸지 못한 문구 — 검수용 기록 */

  /* 화면 HTML 전체의 한국어를 영어로 (태그·속성은 그대로) */
  function trHtml(html, missing) {
    if (LANG === 'ko') return html;
    return String(html).replace(/(<[^>]*>)|([^<]+)/g, function (all, tag, text) {
      return tag ? trTag(tag, missing) : trTextRun(text, missing);
    });
  }

  function langSwitch() {
    var other = LANG === 'ko' ? 'en' : 'ko';
    var label = LANG === 'ko' ? 'EN' : '한국어';
    var aria = LANG === 'ko' ? 'View in English' : '한국어로 보기';
    return '<button type="button" class="lang-btn" data-act="lang" data-val="' + other +
      '" aria-label="' + aria + '" title="' + aria + '"><span aria-hidden="true">' + label + '</span></button>';
  }

  /* 화면 위쪽 머리 — 모든 탭이 같은 모양을 씁니다 */
  function mastTop() {
    return '<div class="mast-top">' + mascot('xs') +
      '<span class="wm">ISOL SKIN GUIDE</span><span class="mast-sub">피부 고민 질문</span>' +
      langSwitch() + '</div>';
  }

  /* 고른 언어의 제목·설명·탭 이름·주소를 맞춥니다 */
  function applyChrome() {
    if (typeof document === 'undefined') return;
    var meta = UI.meta || {};
    try { document.documentElement.setAttribute('lang', LANG); } catch (e) { /* ignore */ }
    if (meta.title) document.title = meta.title;
    function setMeta(sel, value) {
      var el = document.querySelector(sel);
      if (el && value) el.setAttribute('content', value);
    }
    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[property="og:locale"]', meta.ogLocale);
    setMeta('meta[name="twitter:title"]', meta.title);
    setMeta('meta[name="twitter:description"]', meta.description);
    var nav = document.querySelector('.tabbar');
    if (nav && meta.navAria) nav.setAttribute('aria-label', meta.navAria);
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length && meta.tabbar; i++) {
      var span = tabs[i].querySelector('span');
      if (span && meta.tabbar[i]) span.textContent = meta.tabbar[i];
    }
  }

  /* URL에 고른 언어를 남깁니다 (링크로 공유할 때도 그 언어로 열림) */
  function langUrl(lang) {
    var href = '';
    try { href = String(location.href || ''); } catch (e) { return; }
    if (!href || href.indexOf('?') > -1 && href.indexOf('lang=') > -1) {
      /* 기존 lang 값만 바꿉니다 */
    }
    var hash = '';
    var hAt = href.indexOf('#');
    if (hAt > -1) { hash = href.slice(hAt); href = href.slice(0, hAt); }
    var qAt = href.indexOf('?');
    var base = qAt > -1 ? href.slice(0, qAt) : href;
    var query = qAt > -1 ? href.slice(qAt + 1) : '';
    var parts = [];
    query.split('&').forEach(function (kv) {
      if (!kv) return;
      if (/^lang=/.test(kv)) return;
      parts.push(kv);
    });
    parts.push('lang=' + lang);
    return base + '?' + parts.join('&') + hash;
  }

  function setLang(lang, opts) {
    if (!isLang(lang)) return;
    opts = opts || {};
    var changed = lang !== LANG;
    useLang(lang);
    if (!opts.keepSaved) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* 저장 못 해도 화면은 바뀝니다 */ }
    }
    applyChrome();
    if (!opts.keepUrl && typeof history !== 'undefined' && history.replaceState) {
      try { history.replaceState(null, '', langUrl(lang)); } catch (e) { /* file:// 등 */ }
    }
    if (changed || opts.force) render(true);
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

  /* 체크 항목을 글자 그대로 키에 넣지 않으려고 짧은 해시를 씁니다 */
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
      /* 같은 날짜면 오늘 상태 기록(src=daily)을 우선 */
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

  /* ---------------- 고민 썸네일 (2026-12-09) ---------------- */

  /* ISOL SKIN GUIDE — 고민 선택 썸네일 (인라인 SVG, 오프라인 번들)
     "이 여드름·발진이 어떻게 생겼는지" 한눈에 구별하도록 그린 64×64 플랫 그림.
     사진 대신 단순한 면과 부드러운 명암으로만 그려 작은 크기에서도 형태가 읽히게 했습니다.
     색은 CSS 변수(--th-*)로 받아 라이트/다크 모드에서 각각 다르게 보입니다. */

  var TH_BASE =
    '<rect width="64" height="64" fill="var(--th-skin)"/>' +
    '<g fill="var(--th-dot)">' +
    '<circle cx="6" cy="12" r=".9"/><circle cx="57" cy="9" r=".8"/>' +
    '<circle cx="10" cy="55" r=".8"/><circle cx="59" cy="50" r="1"/>' +
    '<circle cx="31" cy="4.5" r=".7"/><circle cx="48" cy="60" r=".8"/>' +
    '<circle cx="16" cy="30" r=".7"/><circle cx="52" cy="28" r=".6"/>' +
    '</g>';

  /* 올라온 구진 — 단단한 붉은 면 + 위쪽 빛 */
  function thDome(cx, by, r, h, a) {
    a = (a === undefined) ? 1 : a;
    var cy = by - r * 0.55;
    return '<ellipse cx="' + cx + '" cy="' + (by - r * 0.06) + '" rx="' + (r * 1.16) + '" ry="' + (r * 0.34) + '" fill="var(--th-red)" opacity="' + (0.14 * a) + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="var(--th-red-2)"/>' +
      '<circle cx="' + (cx - r * 0.04) + '" cy="' + (cy - r * 0.1) + '" r="' + (r * 0.88) + '" fill="var(--th-red)"/>' +
      '<ellipse cx="' + (cx - r * 0.3) + '" cy="' + (cy - r * 0.42) + '" rx="' + (r * 0.34) + '" ry="' + (r * 0.2) + '" fill="var(--th-hi)" opacity="' + (0.5 * a) + '"/>';
  }

  /* 화농성 — 구진 위에 노란 고름 머리 */
  function thPusDome(cx, by, r, h) {
    return thDome(cx, by, r, h) +
      '<ellipse cx="' + cx + '" cy="' + (by - h * 0.66) + '" rx="' + (r * 0.52) + '" ry="' + (r * 0.44) + '" fill="var(--th-pus)"/>' +
      '<ellipse cx="' + (cx - r * 0.16) + '" cy="' + (by - h * 0.78) + '" rx="' + (r * 0.16) + '" ry="' + (r * 0.1) + '" fill="#FFFFFF" opacity=".8"/>';
  }

  /* 모낭 중심 뾰루지 — 고름 머리 한가운데로 짧은 털 */
  function thFoll(cx, by, r, h) {
    return thPusDome(cx, by, r, h) +
      '<path d="M' + (cx + r * 0.1) + ' ' + (by - h * 0.95) + ' L' + (cx + r * 0.46) + ' ' + (by - h * 1.62) + '" fill="none" stroke="var(--th-ink)" stroke-width="1.3" stroke-linecap="round"/>';
  }

  /* 닫힌 좁쌀(화이트헤드) — 살색 볼록 + 흰 중심 */
  function thWhite(cx, by, r) {
    return '<circle cx="' + cx + '" cy="' + (by + r * 0.16) + '" r="' + (r * 0.98) + '" fill="var(--th-skin-2)"/>' +
      '<circle cx="' + cx + '" cy="' + by + '" r="' + r + '" fill="var(--th-bump)"/>' +
      '<circle cx="' + cx + '" cy="' + by + '" r="' + (r * 0.44) + '" fill="var(--th-pus)"/>';
  }

  /* 열린 모공(블랙헤드) — 피지 마개 */
  function thBlack(cx, by, r) {
    return '<circle cx="' + cx + '" cy="' + by + '" r="' + r + '" fill="var(--th-skin-2)"/>' +
      '<circle cx="' + cx + '" cy="' + by + '" r="' + (r * 0.56) + '" fill="var(--th-plug)"/>';
  }

  /* 넓고 깊은 부종 — 낮고 넓은 혹 */
  function thSwelling(cx, by, r, h) {
    var cy = by - h * 0.32;
    return '<ellipse cx="' + cx + '" cy="' + (by - h * 0.04) + '" rx="' + (r * 1.5) + '" ry="' + (h * 0.42) + '" fill="var(--th-red)" opacity=".13"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + h + '" fill="var(--th-red-2)" opacity=".92"/>' +
      '<ellipse cx="' + (cx - r * 0.03) + '" cy="' + (cy - h * 0.08) + '" rx="' + (r * 0.88) + '" ry="' + (h * 0.86) + '" fill="var(--th-red)"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + h * 0.18) + '" rx="' + (r * 0.44) + '" ry="' + (h * 0.34) + '" fill="var(--th-red-2)" opacity=".45"/>' +
      '<ellipse cx="' + (cx - r * 0.34) + '" cy="' + (cy - h * 0.46) + '" rx="' + (r * 0.34) + '" ry="' + (h * 0.22) + '" fill="var(--th-hi)" opacity=".4"/>';
  }

  var THUMBS = {
    /* 여드름이 올라와요 — 붉은 구진 */
    red: TH_BASE +
      thDome(30, 41, 10.5, 9) + thDome(50, 53, 4.8, 4.2),

    /* 여드름이 터졌어요 — 딱지 낀 열린 상처 */
    wound: TH_BASE +
      '<circle cx="32" cy="32" r="15" fill="var(--th-red)" opacity=".22"/>' +
      '<path d="M20 22c7-4 17-3 22 3 4 5 2 12-4 15-6 3-15 2-19-4-3-5-2-11 1-14z" fill="var(--th-red-2)" opacity=".9"/>' +
      '<path d="M22.4 24.6c6.6-3.4 15.6-2.4 20 2.6 3.2 3.8 1.6 9.2-3 11.4-5 2.4-12.6 1.6-16-3.2-2.4-3.6-1.6-8.6-.4-10.2z" fill="var(--th-raw)"/>' +
      '<path d="M26 27.2c3.4-2 8-1 9.4 1.8 1.2 2.4-.4 4.8-3.4 5.4-3.2.8-6.6-.2-7.6-2.4-.8-1.8 0-3.8 1.6-4.8z" fill="var(--th-crust)"/>' +
      '<path d="M28 25.6c2.6-.8 5.4-.4 7 1" fill="none" stroke="var(--th-pus)" stroke-width=".8" opacity=".45"/>' +
      '<circle cx="30" cy="30" r=".9" fill="var(--th-ink)" opacity=".35"/>' +
      '<circle cx="33.4" cy="32" r=".7" fill="var(--th-ink)" opacity=".3"/>',

    /* 여드름 자국·색소 — 편평한 자국 + 오목 흉터 */
    scar: TH_BASE +
      '<path d="M13 26c4-4 12-5 16-2 3 2 2 6-2 7.4-5 1.8-12 1.4-14.6-1.6-1.4-1.6-1.2-3 .6-3.8z" fill="var(--th-mark)" opacity=".85"/>' +
      '<path d="M38 14c3-1.6 8-1.4 10.4.8 1.6 1.6.6 3.8-2 4.6-3 1-6.6.4-8.4-1.6-1.2-1.4-.8-3 0-3.8z" fill="var(--th-mark)" opacity=".65"/>' +
      '<ellipse cx="23" cy="42" rx="6.4" ry="2.2" fill="var(--th-plug)" opacity=".34"/>' +
      '<path d="M17.8 43.2c3.6-.8 7.8-.6 10.4.4" fill="none" stroke="var(--th-hi)" stroke-width=".9" opacity=".6"/>' +
      '<circle cx="43" cy="44" r="2.4" fill="var(--th-plug)" opacity=".34"/>' +
      '<path d="M41.4 45.2c1-.8 2.6-.9 3.4-.4" fill="none" stroke="var(--th-hi)" stroke-width=".8" opacity=".55"/>',

    /* 좁쌀·블랙헤드 섞임 */
    comedo: TH_BASE +
      thBlack(23, 21, 4.6) + thWhite(42, 20, 3.8) + thWhite(20, 42, 4) + thBlack(43, 43, 4.8),

    /* 화이트헤드 */
    white: TH_BASE +
      thWhite(24, 20, 4.2) + thWhite(42, 26, 3.4) + thWhite(20, 41, 3.8) + thWhite(39, 44, 4.6),

    /* 블랙헤드 */
    black: TH_BASE +
      thBlack(22, 19, 4.8) + thBlack(39, 22, 4) + thBlack(18, 39, 3.6) + thBlack(37, 41, 5) + thBlack(54, 32, 3),

    /* 빨간 뾰루지 — 구진 */
    papule: TH_BASE +
      thDome(31, 41, 9.6, 8.4) + thDome(50, 52, 4.4, 3.8),

    /* 고름·화농성 */
    pustule: TH_BASE +
      thPusDome(31, 41, 9.8, 8.8) + thPusDome(50, 53, 4.2, 3.8),

    /* 살짝 올라온 예민 트러블 — 작고 균일한 오돌토돌 */
    mild: TH_BASE +
      '<ellipse cx="32" cy="34" rx="29" ry="27" fill="var(--th-red)" opacity=".07"/>' +
      thDome(19, 26, 3.4, 3) + thDome(35, 21, 2.8, 2.6) + thDome(48, 30, 3.2, 2.8) +
      thDome(17, 44, 2.8, 2.6) + thDome(32, 43, 3.6, 3.2) + thDome(46, 48, 3, 2.6),

    /* 딱딱한 결절·낭종 — 넓고 깊은 부종 */
    nodule: TH_BASE +
      thSwelling(31, 41, 15, 9) +
      '<path d="M20 30.6c4-1.4 9.6-1.6 13.6-.4M34 41.6c4-1 7.6-2.4 9.6-4.6" fill="none" stroke="var(--th-hi)" stroke-width="1.1" opacity=".45" stroke-linecap="round"/>',

    /* 접촉성 피부염 — 경계가 또렷한 홍반 */
    cd: TH_BASE +
      '<path d="M-2 8c11 5 20 1 30 6 8 4 12 14 20 17 6 2 12 2 18 1v34H-2z" fill="var(--th-red)" opacity=".3"/>' +
      '<path d="M-2 8c11 5 20 1 30 6 8 4 12 14 20 17 6 2 12 2 18 1" fill="none" stroke="var(--th-red-2)" stroke-width="1.4" opacity=".75" stroke-linecap="round"/>' +
      thDome(16, 31, 3.4, 3) + thDome(27, 39, 2.8, 2.4) + thDome(15, 47, 3, 2.6) +
      '<path d="M34 49c3-1.4 5-3.6 5.6-6.4M26 54c2.6-1.6 4.4-3.4 5.4-5.6" fill="none" stroke="var(--th-hi)" stroke-width="1.3" opacity=".75" stroke-linecap="round"/>',

    /* 접촉성 피부염 — 볼에 경계진 발진 */
    'cd-face': TH_BASE +
      '<path d="M-2-2h27c6 8 9 17 15 23 6 6 14 9 22 10v35H-2z" fill="var(--th-red)" opacity=".28"/>' +
      '<path d="M25-2c6 8 9 17 15 23 6 6 14 9 22 10" fill="none" stroke="var(--th-red-2)" stroke-width="1.5" opacity=".75" stroke-linecap="round"/>' +
      thDome(14, 20, 3.2, 2.8) + thDome(9, 36, 2.8, 2.4) + thDome(21, 45, 3, 2.6) +
      '<path d="M33 30c2.2-2.4 3.2-5 3.2-8" fill="none" stroke="var(--th-hi)" stroke-width="1.2" opacity=".65" stroke-linecap="round"/>',

    /* 접촉성 피부염 — 금속·밴드 닿은 띠 */
    'cd-metal': TH_BASE +
      '<rect x="-2" y="21" width="68" height="19" fill="var(--th-red)" opacity=".3"/>' +
      '<path d="M-2 21.6h68M-2 39.6h68" fill="none" stroke="var(--th-red-2)" stroke-width="1.4" opacity=".7"/>' +
      thDome(20, 34, 3.2, 2.8) + thDome(33, 34, 2.6, 2.4) + thDome(45, 34, 3, 2.6),

    /* 접촉성 피부염 — 손·세제, 갈라진 홍반 */
    'cd-hand': TH_BASE +
      '<path d="M-2-2h40c1 8 3 16 10 22 6 6 12 8 18 9v37H-2z" fill="var(--th-red)" opacity=".24"/>' +
      '<path d="M38-2c1 8 3 16 10 22 6 6 12 8 18 9" fill="none" stroke="var(--th-red-2)" stroke-width="1.4" opacity=".55"/>' +
      '<path d="M15 18l1.6 9-1.4 7M25 14l-1 10 1.8 7M12 40l1.6 8M31 34l1.4 9" fill="none" stroke="var(--th-red-2)" stroke-width="2" opacity=".5" stroke-linecap="round"/>' +
      thDome(21, 50, 2.6, 2.2) + thDome(33, 52, 2.4, 2),

    /* 접촉성 피부염 — 물집 */
    'cd-blister': TH_BASE +
      '<ellipse cx="32" cy="32" rx="23" ry="21" fill="var(--th-red)" opacity=".22"/>' +
      '<circle cx="22" cy="23" r="5.8" fill="var(--th-blister)" stroke="var(--th-red-2)" stroke-width="1.1" opacity=".97"/>' +
      '<circle cx="39" cy="20" r="4.4" fill="var(--th-blister)" stroke="var(--th-red-2)" stroke-width="1.1" opacity=".97"/>' +
      '<circle cx="42" cy="36" r="6.2" fill="var(--th-blister)" stroke="var(--th-red-2)" stroke-width="1.1" opacity=".97"/>' +
      '<circle cx="24" cy="42" r="4.8" fill="var(--th-blister)" stroke="var(--th-red-2)" stroke-width="1.1" opacity=".97"/>' +
      '<circle cx="20" cy="21" r="1.3" fill="#FFFFFF" opacity=".9"/>' +
      '<circle cx="40" cy="34" r="1.5" fill="#FFFFFF" opacity=".85"/>',

    /* 모낭염 — 모낭마다 생긴 균일한 농포 */
    foll: TH_BASE +
      thFoll(22, 27, 5.6, 5.2) + thFoll(43, 31, 4.8, 4.4) + thFoll(19, 47, 4.6, 4.2) + thFoll(41, 49, 5.4, 5),

    /* 모낭염 — 면도·왁싱 자리 */
    'foll-shave': TH_BASE +
      '<ellipse cx="32" cy="34" rx="34" ry="24" fill="var(--th-red)" opacity=".09"/>' +
      thFoll(19, 31, 4.8, 4.4) + thFoll(35, 27, 4.2, 3.8) + thFoll(50, 34, 4.6, 4.2) + thFoll(27, 48, 4.4, 4) + thFoll(45, 49, 3.8, 3.4) +
      '<g fill="var(--th-plug)" opacity=".45">' +
      '<circle cx="12" cy="40" r=".9"/><circle cx="28" cy="37" r=".8"/><circle cx="41" cy="41" r=".9"/>' +
      '<circle cx="56" cy="44" r=".8"/><circle cx="16" cy="50" r=".8"/><circle cx="52" cy="23" r=".8"/></g>',

    /* 모낭염 — 등·가슴, 땀·마찰 */
    'foll-body': TH_BASE +
      '<ellipse cx="32" cy="35" rx="29" ry="25" fill="var(--th-red)" opacity=".07"/>' +
      thFoll(19, 26, 4.4, 4) + thFoll(38, 23, 3.8, 3.4) + thFoll(50, 37, 4.2, 3.8) +
      thFoll(22, 44, 4, 3.6) + thFoll(41, 49, 4.6, 4.2),

    /* 모낭염 — 크게 붓고 곪는 종기 */
    'foll-boil': TH_BASE +
      thSwelling(31, 42, 13, 10) +
      '<ellipse cx="31" cy="35" rx="6.2" ry="4.6" fill="var(--th-pus)"/>' +
      '<ellipse cx="29" cy="34" rx="1.6" ry="1" fill="#FFFFFF" opacity=".75"/>' +
      thPusDome(51, 54, 3.6, 3.2)
  };

  function thSvg(name) {
    var body = THUMBS[name];
    if (!body) return '';
    return '<span class="thumb" aria-hidden="true"><svg viewBox="0 0 64 64" role="presentation">' + body + '</svg></span>';
  }

  /* 선택지 왼쪽 — 썸네일이 있으면 그림, 없으면 기존 아이콘 */
  function thumbOrIco(o) {
    if (o && o.thumb && THUMBS[o.thumb]) return thSvg(o.thumb);
    return ico(o ? o.icon : '', 'opt-ico');
  }

  var CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l7 7-7 7"/></svg>';
  var BACKV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>';
  var CHECKV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.4 9.8 17.2 19 7.4"/></svg>';
  var MARK = '<span class="mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18"/></svg></span>';

  /* 픽셀 캐릭터 (ISOL) — 헤더·시작 카드·완료 배너 */
  var SPARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.1 7.7 7.7 2.1-7.7 2.1L12 21.8l-2.1-7.7L2.2 12l7.7-2.1z"/></svg>';

  /* ---------------- 내 캐릭터 (픽셀 아바타 12종) ----------------
     2026-12-09 — 사용자가 자기 캐릭터를 고를 수 있게.
     피부톤 4 × 헤어·모자 3 = 12종, 눈·입은 공통이고 옷 색은 헤어에 맞춥니다.
     모두 인라인 SVG(16×16 픽셀 격자)라 이미지 파일 없이 그려지고,
     기본값 'isol'은 지금까지 쓰던 실버 하트 그대로입니다.
     고른 값은 localStorage.sg_avatar 에만 저장되고, 캐릭터는 전원 무료입니다. */

  var AV_KEY = 'sg_avatar';
  var AV_PLATE = '#FBF2EE';       /* 아바타 바탕 — 다크모드에서도 캐릭터가 떠 보이게 */
  var AV_EYE = '#3A2F36', AV_GLINT = '#FFFDFB', AV_MOUTH = '#B9625F';

  var AV_SKIN = [
    { id: 'light', c: '#F8DFCB', s: '#EDC6AC', k: '#EFA9A4' },   /* 밝은 */
    { id: 'beige', c: '#EDC39F', s: '#DFAF88', k: '#DE978F' },   /* 베이지 */
    { id: 'tan',   c: '#C58A5D', s: '#AF754B', k: '#B96A5F' },   /* 구릿빛 */
    { id: 'deep',  c: '#8B5636', s: '#76452B', k: '#9A5148' }    /* 깊은 */
  ];
  var AV_HAIR = [
    { id: 'bob', hair: '#3F3239', hair2: '#2E252B', cloth: '#EFE4D9', cloth2: '#DBC9BC' },
    { id: 'bun', hair: '#8A5433', hair2: '#6F4026', cloth: '#C8D4C3', cloth2: '#AEBFA9' },
    { id: 'hat', hair: '#4A3B33', hair2: '#362B25', cloth: '#E9C2C6', cloth2: '#D3A2A8',
      hat: '#7E8C93', band: '#C99AA2' }
  ];
  var AV_SKIN_NAME = { light: '밝은', beige: '베이지', tan: '구릿빛', deep: '깊은' };
  var AV_HAIR_NAME = { bob: '단발', bun: '묶음', hat: '모자' };

  var AVATARS = [];
  (function () {
    for (var si = 0; si < AV_SKIN.length; si++) {
      for (var hi = 0; hi < AV_HAIR.length; hi++) {
        AVATARS.push({
          id: AV_SKIN[si].id + '-' + AV_HAIR[hi].id,
          skin: AV_SKIN[si],
          hair: AV_HAIR[hi],
          name: AV_SKIN_NAME[AV_SKIN[si].id] + ' ' + AV_HAIR_NAME[AV_HAIR[hi].id]
        });
      }
    }
  })();

  var avStore = null;   /* 저장값 캐시 — 매 render 마다 localStorage 를 읽지 않게 */
  var avSvgCache = {};

  function avatarById(id) {
    for (var i = 0; i < AVATARS.length; i++) if (AVATARS[i].id === id) return AVATARS[i];
    return null;
  }

  /* 저장된 캐릭터 id — 없거나 모르는 값이면 'isol'(기본).
     'photo'는 사진 data URL이 남아 있을 때만 인정합니다. */
  function avatarId() {
    if (avStore !== null) return avStore;
    var v = safeGet(AV_KEY);
    if (v === PH_ID) avStore = photoUrl() ? PH_ID : 'isol';
    else avStore = (v && avatarById(v)) ? v : 'isol';
    return avStore;
  }

  function avatarName(id) {
    if (id === PH_ID) return '내 사진';
    var a = (!id || id === 'isol') ? null : avatarById(id);
    return a ? a.name : '기본 (ISOL)';
  }

  /* 고른 캐릭터를 저장 — 저장에 실패해도 이번 화면에는 그대로 적용 */
  function setAvatar(id) {
    var v;
    if (id === PH_ID) v = photoUrl() ? PH_ID : 'isol';
    else v = (id && avatarById(id)) ? id : 'isol';
    if (v === avatarId()) return false;
    avStore = v;
    safeSet(AV_KEY, v);
    return true;
  }

  function avFill(g, x0, y0, x1, y1, c) {
    for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) g[y][x] = c;
  }

  /* 16×16 격자에 색을 칠합니다 — 같은 그림을 12종이 피부톤·헤어만 바꿔 씁니다 */
  function avCells(a) {
    var g = [], x, y;
    for (y = 0; y < 16; y++) { g.push([]); for (x = 0; x < 16; x++) g[y].push(AV_PLATE); }
    var c = a.skin.c, s = a.skin.s, k = a.skin.k, h = a.hair;

    /* 몸 — 옷 색은 헤어에 맞춤 */
    avFill(g, 5, 13, 10, 15, h.cloth);
    avFill(g, 4, 14, 11, 15, h.cloth);
    avFill(g, 3, 15, 12, 15, h.cloth);
    avFill(g, 7, 13, 8, 13, h.cloth2);
    /* 목 그늘 */
    avFill(g, 7, 12, 8, 12, s);
    /* 머리 */
    avFill(g, 5, 3, 10, 3, c);
    avFill(g, 4, 4, 11, 10, c);
    avFill(g, 5, 11, 10, 11, c);

    /* 헤어 · 모자 */
    if (h.id === 'bob') {
      avFill(g, 5, 2, 10, 2, h.hair2);
      avFill(g, 4, 3, 11, 4, h.hair);
      avFill(g, 3, 4, 3, 9, h.hair);
      avFill(g, 12, 4, 12, 9, h.hair);
      g[9][3] = h.hair2; g[9][12] = h.hair2;
    } else if (h.id === 'bun') {
      avFill(g, 7, 0, 8, 0, h.hair2);
      avFill(g, 6, 1, 9, 1, h.hair);
      avFill(g, 5, 2, 10, 2, h.hair);
      avFill(g, 4, 3, 11, 3, h.hair);
      avFill(g, 4, 4, 11, 4, h.hair2);
      avFill(g, 3, 4, 3, 6, h.hair);
      avFill(g, 12, 4, 12, 6, h.hair);
    } else {
      avFill(g, 4, 1, 11, 2, h.hat);
      avFill(g, 4, 3, 11, 3, h.band);
      avFill(g, 2, 4, 13, 4, h.hat);
      g[4][2] = h.hair2; g[4][13] = h.hair2;
      avFill(g, 3, 5, 3, 7, h.hair2);
      avFill(g, 12, 5, 12, 7, h.hair2);
    }

    /* 얼굴 — 눈·입은 12종 공통 */
    avFill(g, 5, 6, 6, 7, AV_EYE);
    avFill(g, 9, 6, 10, 7, AV_EYE);
    g[7][6] = AV_GLINT; g[7][10] = AV_GLINT;
    avFill(g, 7, 9, 8, 9, AV_MOUTH);
    g[8][4] = k; g[8][11] = k;
    return g;
  }

  /* 격자 → SVG. 한 줄에서 같은 색이 이어지는 칸은 rect 하나로 묶습니다. */
  function avSvg(a) {
    if (avSvgCache[a.id]) return avSvgCache[a.id];
    var g = avCells(a), out = [], y, x, runX, runC, cur;
    for (y = 0; y < 16; y++) {
      runX = 0; runC = g[y][0];
      for (x = 1; x <= 16; x++) {
        cur = x < 16 ? g[y][x] : null;
        if (cur !== runC) {
          out.push('<rect x="' + runX + '" y="' + y + '" width="' + (x - runX) + '" height="1" fill="' + runC + '"/>');
          runX = x; runC = cur;
        }
      }
    }
    avSvgCache[a.id] = '<svg class="av" viewBox="0 0 16 16" shape-rendering="crispEdges"' +
      ' role="img" aria-label="픽셀 캐릭터">' + out.join('') + '</svg>';
    return avSvgCache[a.id];
  }

  /* ---------------- 내 사진 → 픽셀 캐릭터 (이 기기 안에서만) ----------------
     2026-12-09 — 사용자가 사진을 올리면 12종 아바타와 같은 톤의 픽셀 캐릭터로 바꿉니다.
     사진은 FileReader → Image → canvas 로 브라우저 안에서만 처리하고,
     fetch/XHR 같은 네트워크 요청을 한 번도 쓰지 않습니다(사진은 어디로도 가지 않습니다).
     결과는 작은 PNG data URL 하나(localStorage.sg_avatar_photo)로만 저장합니다. */

  var PH_KEY = 'sg_avatar_photo';
  var PH_ID = 'photo';
  var PH_SIZES = [24, 32, 40];      /* 픽셀 굵기 — 격자 크기(클수록 섬세) */
  var PH_SIZE = 32;                 /* 기본: 보통 */
  var PH_MAX = 10240;               /* 저장하는 data URL 길이 상한 (10KB) */
  var PH_UP = 2;                    /* 격자를 2배로 키워 저장 — 기본 32×32 → 64×64 PNG */
  var PH_OUT = '#2E2A2E';           /* 굵고 어두운 1px 외곽선 */
  var PH_PLATE = '#FFFFFF';         /* 배경 — 순백 판 */
  var PH_OUT_I = 0;
  /* 싸이월드 도트 캐릭터처럼 평면 색 블록만 남깁니다.
     어두운 선 1 + 갈색 2 + 피부 3(밝음·중간·그늘) + 흰색 + 크림 + 세이지 +
     로즈 + 볼터치 — 모두 11색, 그라데이션 없음. */
  var PH_TONES = ['#2E2A2E', '#4A3B33', '#8B5636', '#C58A5D', '#EDC39F', '#F8DFCB',
                  '#FFFFFF', '#EFE4D9', '#C8D4C3', '#E9C2C6', '#E8A9B5'];
  var PH_PLATE_I = 6;               /* #FFFFFF */
  var PH_RGB = [];
  (function () {
    for (var i = 0; i < PH_TONES.length; i++) {
      var t = PH_TONES[i];
      PH_RGB.push([parseInt(t.slice(1, 3), 16), parseInt(t.slice(3, 5), 16), parseInt(t.slice(5, 7), 16)]);
    }
  })();

  var phStore = null;   /* 저장값 캐시 — 매 render 마다 localStorage 를 읽지 않게 */
  var phImg = null;     /* 방금 올린 사진 — 굵기를 바꾸면 같은 사진으로 다시 그립니다 */

  function photoSize() {
    var v = S.photoSize;
    return PH_SIZES.indexOf(v) > -1 ? v : PH_SIZE;
  }

  /* 저장된 사진 data URL — 없거나 형식이 다르면 '' */
  function photoUrl() {
    if (phStore !== null) return phStore;
    var v = safeGet(PH_KEY);
    phStore = (v && v.indexOf('data:image/png;base64,') === 0 && v.length <= PH_MAX) ? v : '';
    return phStore;
  }

  /* 사진 한 점 → 앱 팔레트 중 가장 가까운 색. 바탕 흰색은 배경 전용이라 건너뜁니다. */
  function phNearest(r, g, b) {
    var best = -1, bd = 1e12, i, p, d, dark = (r + g + b) / 3 < 34;
    for (i = 0; i < PH_RGB.length; i++) {
      if (i === PH_PLATE_I) continue;          /* 흰색은 배경 전용 — 흰 옷이 구멍 나지 않게 */
      if (i === PH_OUT_I && !dark) continue;   /* 중간 톤이 검정으로 몰리지 않게 */
      p = PH_RGB[i];
      d = (r - p[0]) * (r - p[0]) + (g - p[1]) * (g - p[1]) + (b - p[2]) * (b - p[2]);
      if (d < bd) { bd = d; best = i; }
    }
    return best < 0 ? 5 : best;
  }

  /* 사진 테두리에서 가장 넓은 색 — 배경으로 볼 기준색.
     (중간색으로 잡으면 배경+옷이 섞여 엉뚱한 색이 됩니다. 최빈 색을 씁니다.) */
  function phBorderColor(px, w, h) {
    var buckets = {}, best = null, bestN = 0, x, y, k, b;
    function add(i) {
      var r = px[i * 4], g = px[i * 4 + 1], bl = px[i * 4 + 2];
      var key = (r >> 4) + ',' + (g >> 4) + ',' + (bl >> 4);
      b = buckets[key] || (buckets[key] = { n: 0, r: 0, g: 0, b: 0 });
      b.n++;
      b.r += r;
      b.g += g;
      b.b += bl;
    }
    for (x = 0; x < w; x++) { add(x); add((h - 1) * w + x); }
    for (y = 1; y < h - 1; y++) { add(y * w); add(y * w + w - 1); }
    for (k in buckets) {
      if (buckets.hasOwnProperty(k) && buckets[k].n > bestN) { bestN = buckets[k].n; best = buckets[k]; }
    }
    return [Math.round(best.r / best.n), Math.round(best.g / best.n), Math.round(best.b / best.n)];
  }

  /* 테두리에서 이어진 배경을 크림 판으로 — 배경을 가를 수 없으면 null */
  function phCut(px, w, h) {
    var bg = phBorderColor(px, w, h), tol = 46, n = w * h, i, x, y;
    var mask = [], stack = [], cnt = 0;
    for (i = 0; i < n; i++) mask.push(false);
    function near(k) {
      return Math.abs(px[k * 4] - bg[0]) <= tol && Math.abs(px[k * 4 + 1] - bg[1]) <= tol &&
        Math.abs(px[k * 4 + 2] - bg[2]) <= tol;
    }
    for (x = 0; x < w; x++) { stack.push(x); stack.push((h - 1) * w + x); }
    for (y = 1; y < h - 1; y++) { stack.push(y * w); stack.push(y * w + w - 1); }
    while (stack.length) {
      i = stack.pop();
      if (i < 0 || i >= n || mask[i] || !near(i)) continue;
      mask[i] = true;
      cnt++;
      x = i % w;
      y = (i - x) / w;
      if (x > 0) stack.push(i - 1);
      if (x < w - 1) stack.push(i + 1);
      if (y > 0) stack.push(i - w);
      if (y < h - 1) stack.push(i + w);
    }
    /* 배경이 30% 미만이거나 사진 전체가 배경이면 가르지 않습니다 */
    if (cnt < n * 0.3 || cnt > n * 0.97) return null;
    return mask;
  }

  /* 픽셀 하나가 둘레와 달라 튀는 점을 이웃 색으로 — 그라데이션 없이 평면 색 블록만 남깁니다 */
  function phSmooth(idx, w, h) {
    var out = idx.slice(), x, y, i, k, j, best, bestN, counts, arr;
    for (y = 1; y < h - 1; y++) {
      for (x = 1; x < w - 1; x++) {
        i = y * w + x;
        if (idx[i] === PH_PLATE_I) continue;
        arr = [idx[i - 1], idx[i + 1], idx[i - w], idx[i + w],
               idx[i - w - 1], idx[i - w + 1], idx[i + w - 1], idx[i + w + 1]];
        counts = {};
        for (j = 0; j < 8; j++) counts[arr[j]] = (counts[arr[j]] || 0) + 1;
        best = idx[i];
        bestN = 0;
        for (k in counts) {
          if (counts.hasOwnProperty(k) && counts[k] > bestN) { bestN = counts[k]; best = parseInt(k, 10); }
        }
        if (bestN >= 5) out[i] = best;
      }
    }
    return out;
  }

  /* 사진 픽셀(RGBA) → 도트 격자 + 1px 외곽선 + 흰 바탕 */
  function phGrid(px, size) {
    var w = size || PH_SIZE, h = w, n = w * h, mask = phCut(px, w, h), idx = [], i, x, y, edge;
    for (i = 0; i < n; i++) {
      idx.push(mask && mask[i] ? PH_PLATE_I : phNearest(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]));
    }
    idx = phSmooth(phSmooth(idx, w, h), w, h);   /* 계단형 실루엣 — 잔점·잡색 제거 */
    for (y = 0; y < h; y++) {
      for (x = 0; x < w; x++) {
        i = y * w + x;
        if (!mask) {
          /* 배경을 못 가른 사진 — 크림 테두리 + 1px 선으로 감싸 스티커처럼 */
          if (x === 0 || y === 0 || x === w - 1 || y === h - 1) idx[i] = PH_PLATE_I;
          else if (x === 1 || y === 1 || x === w - 2 || y === h - 2) idx[i] = PH_OUT_I;
          continue;
        }
        if (idx[i] === PH_PLATE_I) continue;
        edge = x === 0 || y === 0 || x === w - 1 || y === h - 1 ||
          idx[i - 1] === PH_PLATE_I || idx[i + 1] === PH_PLATE_I ||
          idx[i - w] === PH_PLATE_I || idx[i + w] === PH_PLATE_I;
        if (edge) idx[i] = PH_OUT_I;
      }
    }
    return { w: w, h: h, tones: PH_TONES.slice(), idx: idx, cut: !!mask };
  }

  /* ---- 작은 PNG 인코더 (canvas 없이도 동작 · 테스트용) ---- */
  var PH_CRC = (function () {
    var t = [], n, c, k;
    for (n = 0; n < 256; n++) {
      c = n;
      for (k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t.push(c >>> 0);
    }
    return t;
  })();

  function phCrc(list) {
    var c = 0xFFFFFFFF, i;
    for (i = 0; i < list.length; i++) c = PH_CRC[(c ^ list[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function phAdler(list) {
    var a = 1, b = 0, i;
    for (i = 0; i < list.length; i++) { a = (a + list[i]) % 65521; b = (b + a) % 65521; }
    return ((b << 16) | a) >>> 0;
  }

  function phChunk(out, type, data) {
    var body = [], i, len = data.length, c;
    out.push((len >>> 24) & 255, (len >>> 16) & 255, (len >>> 8) & 255, len & 255);
    for (i = 0; i < 4; i++) body.push(type.charCodeAt(i));
    for (i = 0; i < len; i++) body.push(data[i] & 255);
    for (i = 0; i < body.length; i++) out.push(body[i]);
    c = phCrc(body);
    out.push((c >>> 24) & 255, (c >>> 16) & 255, (c >>> 8) & 255, c & 255);
  }

  function phPngBytes(grid) {
    var w = grid.w, h = grid.h, raw = [], y, x, i, c, len, nl, pos = 0;
    for (y = 0; y < h; y++) {
      raw.push(0);                      /* 필터 없음 */
      for (x = 0; x < w; x++) {
        c = PH_RGB[grid.idx[y * w + x]] || [255, 255, 255];
        raw.push(c[0], c[1], c[2]);
      }
    }
    var z = [0x78, 0x01];
    while (pos < raw.length) {          /* 압축 없는 deflate 블록 */
      len = Math.min(65535, raw.length - pos);
      z.push(pos + len >= raw.length ? 1 : 0);
      z.push(len & 255, (len >> 8) & 255);
      nl = (~len) & 0xFFFF;
      z.push(nl & 255, (nl >> 8) & 255);
      for (i = 0; i < len; i++) z.push(raw[pos + i]);
      pos += len;
    }
    var ad = phAdler(raw);
    z.push((ad >>> 24) & 255, (ad >>> 16) & 255, (ad >>> 8) & 255, ad & 255);

    var out = [137, 80, 78, 71, 13, 10, 26, 10];
    phChunk(out, 'IHDR', [0, 0, 0, w, 0, 0, 0, h, 8, 2, 0, 0, 0]);
    phChunk(out, 'IDAT', z);
    phChunk(out, 'IEND', []);
    return out;
  }

  var PH_B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  function phBase64(bytes) {
    var out = '', i, b0, b1, b2, has1, has2;
    for (i = 0; i < bytes.length; i += 3) {
      b0 = bytes[i];
      has1 = i + 1 < bytes.length;
      has2 = i + 2 < bytes.length;
      b1 = has1 ? bytes[i + 1] : 0;
      b2 = has2 ? bytes[i + 2] : 0;
      out += PH_B64.charAt(b0 >> 2);
      out += PH_B64.charAt(((b0 & 3) << 4) | (b1 >> 4));
      out += has1 ? PH_B64.charAt(((b1 & 15) << 2) | (b2 >> 6)) : '=';
      out += has2 ? PH_B64.charAt(b2 & 63) : '=';
    }
    return out;
  }

  function phPngUrl(grid) {
    return 'data:image/png;base64,' + phBase64(phPngBytes(grid));
  }

  /* 브라우저에서는 canvas 로 4배(128×128) — imageSmoothingEnabled=false 로 픽셀 유지 */
  function phCanvasUrl(grid) {
    if (typeof document === 'undefined' || !document.createElement) return '';
    try {
      var n = PH_UP, w = grid.w * n, h = grid.h * n, x, y, c;
      var cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      var g = cv.getContext ? cv.getContext('2d') : null;
      if (!g || !cv.toDataURL) return '';
      g.imageSmoothingEnabled = false;
      for (y = 0; y < grid.h; y++) {
        for (x = 0; x < grid.w; x++) {
          c = PH_RGB[grid.idx[y * grid.w + x]];
          g.fillStyle = 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')';
          g.fillRect(x * n, y * n, n, n);
        }
      }
      var url = cv.toDataURL('image/png');
      return (url && url.indexOf('data:image/png;base64,') === 0) ? url : '';
    } catch (e) {
      return '';
    }
  }

  /* 격자 + data URL — canvas 결과가 없거나 10KB를 넘으면 직접 인코딩 */
  function phBuild(px, size) {
    var grid = phGrid(px, size);
    var url = phCanvasUrl(grid);
    if (!url || url.length > PH_MAX) url = phPngUrl(grid);
    return { grid: grid, url: url.length <= PH_MAX ? url : '' };
  }

  /* 고른 사진을 저장 — 저장에 실패해도 이번 화면에는 그대로 적용 */
  function setPhoto(url) {
    if (!url || url.indexOf('data:image/png;base64,') !== 0 || url.length > PH_MAX) return false;
    phStore = url;
    safeSet(PH_KEY, url);
    avStore = PH_ID;
    safeSet(AV_KEY, PH_ID);
    return true;
  }

  /* 사진 아바타 지우기 — 사진을 쓰고 있었다면 기본(ISOL)로,
     다른 캐릭터를 쓰는 중이면 그 캐릭터는 그대로 둡니다. */
  function clearPhoto() {
    var wasPhoto = avatarId() === PH_ID;
    phImg = null;
    phStore = '';
    safeRemove(PH_KEY);
    if (wasPhoto) {
      avStore = 'isol';
      safeSet(AV_KEY, 'isol');
    }
  }

  function photoFail() {
    S.photoBusy = false;
    S.photoErr = '이 사진은 열 수 없어요';
    render(true);
  }

  /* 이미 디코딩된 사진 → 정사각 중앙 크롭 · 축소 · 12색 · 외곽선 */
  function photoFromImage(img, quiet) {
    var w = img.naturalWidth || img.width || 0, h = img.naturalHeight || img.height || 0;
    var size = photoSize(), side, sx, sy, px = null;
    if (!w || !h) { photoFail(); return; }
    side = Math.min(w, h);
    sx = Math.floor((w - side) / 2);
    sy = Math.floor((h - side) / 2);
    try {
      var cv = document.createElement('canvas');
      cv.width = size;
      cv.height = size;
      var g = cv.getContext('2d');
      if (!g || !g.getImageData) throw new Error('no canvas');
      g.imageSmoothingEnabled = true;
      if ('imageSmoothingQuality' in g) g.imageSmoothingQuality = 'high';
      g.fillStyle = '#FFFFFF';
      g.fillRect(0, 0, size, size);
      g.drawImage(img, sx, sy, side, side, 0, 0, size, size);
      px = g.getImageData(0, 0, size, size).data;
    } catch (e) {
      px = null;
    }
    if (!px) { photoFail(); return; }
    var built = phBuild(px, size);
    if (!built.url || !setPhoto(built.url)) { photoFail(); return; }
    S.photoBusy = false;
    S.photoErr = '';
    render(true);
    if (!quiet) showToast('사진으로 캐릭터를 만들었어요');
  }

  /* 새로고침 뒤에는 원본 사진이 없습니다 — 저장된 도트 PNG 로 굵기만 다시 맞춥니다 */
  function photoFromStored() {
    var url = photoUrl();
    if (!url || typeof Image !== 'function') return false;
    S.photoBusy = true;
    render(true);
    var img = new Image();
    img.onload = function () { phImg = img; photoFromImage(img, true); };
    img.onerror = photoFail;
    img.src = url;
    return true;
  }

  /* 파일 선택·촬영·드래그&드롭 → 이 기기 안에서만 읽습니다 */
  function photoLoad(file) {
    if (!file) return;
    S.photoErr = '';
    if (file.type && file.type.indexOf('image/') !== 0) { photoFail(); return; }
    if (typeof FileReader !== 'function') { photoFail(); return; }
    S.photoBusy = true;
    render(true);
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () { phImg = img; photoFromImage(img); };
      img.onerror = photoFail;          /* HEIC 등 브라우저가 못 여는 사진 */
      img.src = String(fr.result || '');
    };
    fr.onerror = photoFail;
    fr.readAsDataURL(file);
  }

  /* 픽셀 굵기 3단계 — 사진이 있으면 같은 사진으로 다시 그립니다 */
  function photoSetSize(size) {
    var v = parseInt(size, 10);
    if (PH_SIZES.indexOf(v) < 0) return;
    S.photoSize = v;
    S.photoErr = '';
    if (photoUrl()) {
      if (phImg) {
        S.photoBusy = true;
        render(true);
        setTimeout(function () { photoFromImage(phImg, true); }, 0);
      } else {
        photoFromStored();
      }
      return;
    }
    render(true);
  }

  /* 캐릭터 한 개의 그림 — 'isol'이면 지금까지의 실버 하트, 'photo'면 저장한 사진 */
  function mascotOf(id, cls, act, deco) {
    var inner, a = null;
    if (id === PH_ID && photoUrl()) {
      inner = '<img class="av-photo" src="' + photoUrl() + '" alt="내 사진 픽셀 캐릭터" decoding="async">';
    } else {
      a = (!id || id === 'isol' || id === PH_ID) ? null : avatarById(id);
      inner = a
        ? avSvg(a)
        : '<img src="silver-heart.jpg?v=20261208m" alt="픽셀 캐릭터" decoding="async">';
      if (a && deco) inner = inner.replace(' role="img" aria-label="픽셀 캐릭터"', ' aria-hidden="true"');
    }
    return '<span class="mascot' + (cls ? ' ' + cls : '') + '"' +
      (act ? ' role="button" tabindex="0" data-act="' + act + '" aria-label="내 캐릭터 바꾸기"' : '') +
      '>' + inner + '</span>';
  }

  function mascot(cls, act) { return mascotOf(avatarId(), cls, act, false); }

  function sparks() {
    return '<span class="spark s1">' + SPARK + '</span><span class="spark s2">' + SPARK + '</span>';
  }

  function mast() {
    return '<header class="mast mini">' +
      mastTop() +
      '</header>';
  }

  function startCard() {
    return '<section class="hero" aria-label="고민 질문 시작">' + mascot('md', 'avatar-open') +
      '<div class="hero-body"><span class="hero-eye">3 MIN SKIN CHECK</span>' +
      '<p class="hero-t">오늘 피부, 같이 골라볼까요?</p>' +
      '<p class="hero-s">성분 · 연고 · 홈케어까지 한 번에</p></div>' +
      sparks() + '</section>';
  }

  /* 시작 카드 바로 아래의 작은 글씨 링크 — 캐릭터 고르기로 들어가는 길 */
  function avatarLinkHtml() {
    var picked = avatarId() !== 'isol';
    return '<div class="avlink-row">' +
      '<button type="button" class="avlink" data-act="avatar-open">' +
      (picked ? '내 캐릭터 바꾸기' : '내 캐릭터 고르기') + '</button>' +
      '</div>';
  }

  function doneCard(sub) {
    return '<section class="done" aria-label="고민 확인 완료">' + mascot('md') +
      '<div class="done-body"><span class="done-eye">CHECK DONE</span>' +
      '<p class="done-t">고민 확인 완료</p>' +
      '<p class="done-s">' + esc(sub || '고른 답변에 맞춰 성분과 홈케어를 정리했어요') + '</p></div>' +
      sparks() + '</section>';
  }

  /* ---------------- 질문 흐름 ---------------- */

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

  /* ---------------- Q1 잠금 (무료 3 · PRO 15) --------------

     FLOW.steps.q1.groups[].pro 가 true 인 묶음은 PRO 이용권이 있어야 고를 수 있습니다.
     무료는 여드름·흔적(acne) 3개, 나머지 13묶음 23개는 PRO입니다. */

  function groupIsPro(g) {
    var gs = FLOW.steps.q1.groups || [];
    for (var i = 0; i < gs.length; i++) if (gs[i].id === g) return !!gs[i].pro;
    return false;
  }

  function concernLocked(id) {
    var o = q1Option(id);
    return !!(o && groupIsPro(o.group) && !isPro());
  }

  /* 잠긴 고민을 눌렀을 때(또는 내부 경로로 들어왔을 때) PRO 안내 화면으로 */
  function openConcernLock(id) {
    var o = q1Option(id);
    S.lockConcernId = o ? o.id : '';
    S.lockConcern = o ? o.label : '';
    S.lockHint = o ? 'concern' : '';
    S.lockQuiz = true;
    S.tab = 'pick';
    render();
  }

  /* 진입 가드 — 비PRO 상태에서 주소 해시·내부 호출로 잠긴 고민/결과에
     바로 들어오려 하면 PRO 안내로 보냅니다. */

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
    } catch (e) { /* 주소를 못 바꿔도 잠금 화면은 그대로 */ }
    return true;
  }

  function orderPicks(list) {
    var order = [];
    var opts = q1Options();
    for (var i = 0; i < opts.length; i++) order.push(opts[i].id);
    return list.slice().sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
  }

  /* 첫 선택지를 따라가며 이 스텝에서 끝까지 남은 스텝 id들 */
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

  /* 고른 고민들의 세부 질문을 순서대로 편 것 */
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
    if (!q.length) { showToast('고민을 하나 이상 골라 주세요'); return; }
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

  /* 고른 고민 하나가 도착하는 결과 id */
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

  /* ---------------- 복합 전략 · 충돌 · 루틴 ---------------- */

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

  /* ---------------- 내 제품함 ---------------- */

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

  /* 보유 제품 목록 — 저장된 키만 읽습니다 (로드 시 쓰기 없음) */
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
        id: customs[i], name: String(o.name), ing: UI.kit.custom,
        acts: acts, group: UI.kit.custom, use: o.use || '', custom: true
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

  /* 직접 추가 — 이름이 같으면 그 제품을 체크하고, 아니면 새 키로 담습니다 */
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

  /* 추천 결과와 보유 제품을 성분 계열로 이어 줍니다 */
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
      ? '<p class="kitnote-more">외 ' + (hits.length - shown.length) + '개 더 있어요</p>' : '';
    return '<section class="kitnote" aria-label="집에 있는 제품">' +
      '<div class="kitnote-top"><span class="kitnote-k">MY SHELF</span>' +
      '<h2 class="kitnote-t">집에 있는 제품 바로 쓰기</h2></div>' +
      '<ul class="kitnote-list">' + lis + '</ul>' + more +
      '<button type="button" class="kitnote-go" data-act="go-kit">제품함 보기</button>' +
      '</section>';
  }

  /* ---------------- 쿠팡 파트너스 대표 상품 ---------------- */

  /* 아마존 링크 — q(검색어)와 상품명으로 만들고 어소시에이츠 태그를 붙입니다 */
  function amzUrl(raw) {
    var v = String(raw === undefined || raw === null ? '' : raw).trim();
    if (!v) return 'https://www.amazon.com/';
    if (/^https?:\/\//i.test(v)) {
      var m = v.match(/^(https?:\/\/[^?#]*)(\?[^#]*)?(#.*)?$/i);
      var base = m ? m[1] : v;
      var query = (m && m[2]) ? m[2].replace(/^\?/, '') : '';
      var parts = [];
      query.split('&').forEach(function (kv) {
        if (!kv) return;
        if (kv.split('=')[0] === 'tag') return;
        parts.push(kv);
      });
      if (AMAZON_TAG) parts.push('tag=' + encodeURIComponent(AMAZON_TAG));
      return base + (parts.length ? '?' + parts.join('&') : '');
    }
    var url = 'https://www.amazon.com/s?k=' + encodeURIComponent(v);
    return AMAZON_TAG ? url + '&tag=' + encodeURIComponent(AMAZON_TAG) : url;
  }

  /* 고른 언어의 상품 링크 — 한국어는 쿠팡·올리브영, 영어는 아마존 */
  function shopHref(l) {
    if (!l) return '';
    if (LANG === 'en') return amzUrl(l.q || l.product || '');
    return l.url || '';
  }

  /* 22090 → 22,090원 */
  function won(n) {
    var s = String(Math.round(Number(n) || 0)), out = '';
    for (var i = 0; i < s.length; i++) {
      if (i && (s.length - i) % 3 === 0) out += ',';
      out += s.charAt(i);
    }
    return out + '원';
  }

  /* 추천 결과에 붙일 대표 상품 — 약국 전용 일반의약품 결과에는 붙이지 않습니다 */
  function shopLinksForResult(r) {
    if (!r) return [];
    if (UI.otcBadge && r.badge === UI.otcBadge) return [];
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

  /* 복합 해결책 — 고른 고민의 대표 상품을 겹치지 않게 모아 앞의 4개만 */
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

  function shopAnchor(l, cls) {
    var price = l.price ? ' <b>(' + won(l.price) + ')</b>' : '';
    return '<a class="' + cls + '" href="' + esc(shopHref(l)) + '" target="_blank" rel="noopener sponsored">' +
      '<span class="shop-top"><span class="shop-k">' + esc(UI.shop.viewOn) + '</span>' +
      '<span class="shop-ing">' + esc(l.ing) + '</span></span>' +
      '<span class="shop-t">· ' + esc(l.product) + price + '</span>' +
      '</a>';
  }

  function shopMini(l) {
    return '<a class="shop-mini" href="' + esc(shopHref(l)) + '" target="_blank" rel="noopener sponsored"' +
      ' aria-label="' + esc(l.product + UI.shop.ariaSuffix) + '">' + esc(UI.shop.mini) + '</a>';
  }

  function shopBlock(links, title) {
    if (!links || !links.length) return '';
    return '<section class="shop" aria-label="' + esc(UI.shop.blockAria) + '">' +
      '<div class="shop-head"><span class="shop-hk">' + esc(UI.shop.blockK) + '</span>' +
      '<h2 class="shop-h">' + esc(title || '이 성분 대표 상품') + '</h2></div>' +
      links.map(function (l) { return shopAnchor(l, 'shop-a'); }).join('') +
      '</section>';
  }

  /* 공정위 대가성 고지 — 쿠팡 링크가 보이는 화면 하단에 */
  function shopNoteHtml() {
    return '<p class="shop-note">' + esc(SHOP_NOTE) + '</p>';
  }

  /* 매일 홈케어 항목에 붙는 생활템 링크 — 상품명 대신 짧은 tag 로 표시 */
  function homeShopHtml(ids) {
    if (!ids || !ids.length) return '';
    var out = [];
    for (var i = 0; i < ids.length; i++) {
      var l = shopById(ids[i]);
      if (!l) continue;
      out.push('<a class="home-shop" href="' + esc(shopHref(l)) + '" target="_blank" rel="noopener sponsored"' +
        ' aria-label="' + esc(l.product + UI.shop.ariaSuffix) + '">' +
        '<i class="home-shop-k">' + esc(UI.shop.homeK) + '</i>' + esc(l.tag || l.ing) + '</a>');
    }
    return out.length ? '<em class="home-shops">' + out.join('') + '</em>' : '';
  }

  /* 결과 카드 상품 중 생활용품이 섞였는지 — 묶음 제목을 바꿀 때 */
  function anyHomeLink(links) {
    for (var i = 0; i < (links || []).length; i++) if (links[i].home) return true;
    return false;
  }

  /* 약국 연고·병원 안내가 중심인 화면엔 생활템 링크를 붙이지 않는다 */
  function noShopScreen(r) {
    if (!r) return true;
    if (r.status === 'alert') return true;
    return UI.noShopBadges.indexOf(r.badge) > -1;
  }

  /* 홈케어에 생활템 링크가 하나라도 보이면 대가성 고지를 한다 */
  function homeBaseHasShop() {
    var list = (typeof HOMECARE_BASE !== 'undefined') ? HOMECARE_BASE : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].shops && list[i].shops.length) return true;
    }
    return false;
  }

  /* ---------------- 성분 충돌 경고 ---------------- */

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
    /* 기존 일정 충돌 표도 같은 배지에 합칩니다 (이미 위에서 다룬 짝은 건너뜀) */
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
          ? '같은 날 겹치지 말고 격일로 나눠 쓰세요.'
          : '아침·저녁으로 시간을 나눠 바르세요.',
        kind: rule.kind === 'schedule' ? 'schedule' : 'care',
        pairs: [rule.a + '|' + hit]
      });
    }
    return out;
  }

  /* 충돌 주의 카드에 실제로 보이는 경고 — warnBadgeHtml과 같은 기준(최대 2개) */
  function shownWarnings(list) {
    return conflictWarnings(list || []).slice(0, 2);
  }

  /* 충돌 주의에 이미 나온 조합은 '같이 쓰면 안 됨'에서 빼서 같은 조합이 두 번 나오지 않게 합니다 */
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
      ? '<p class="warn-more">외 ' + (ws.length - shown.length) + '개 조합 더 주의</p>' : '';
    return '<section class="warn" role="alert" aria-label="성분 충돌 경고">' +
      '<div class="warn-top"><span class="warn-ic" aria-hidden="true">!</span>' +
      '<b class="warn-h">충돌 주의 · 같이 바르지 마세요</b></div>' +
      '<ul class="warn-list">' + lis + '</ul>' + more + '</section>';
  }

  /* ---------------- 루틴 · 홈케어 체크리스트 ---------------- */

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

  /* 그날 기록한 피부 상태로 루틴을 만들고, 기록이 없으면 기본 루틴 */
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

  /* 최근 기록 한 줄에 붙일 요약 — 예: '홈케어 3/5 · 아침/저녁 완료' */
  function rtSummary(date) {
    var rt = routineForDate(date);
    var am = countDone(date, 'am', rt.am);
    var pm = countDone(date, 'pm', rt.pm);
    var hc = countDone(date, 'hc', homecareItems());
    var SUM = UI.summary;
    function label(cnt, name) {
      if (!cnt.total) return '';
      if (cnt.n >= cnt.total) return SUM.done.replace('{name}', name);
      if (cnt.n > 0) return SUM.part.replace('{name}', name).replace('{n}', cnt.n).replace('{t}', cnt.total);
      return '';
    }
    var a = label(am, SUM.am), p = label(pm, SUM.pm);
    var amDone = am.total > 0 && am.n >= am.total;
    var pmDone = pm.total > 0 && pm.n >= pm.total;
    var parts = [];
    if (hc.n > 0) parts.push(SUM.home.replace('{n}', hc.n).replace('{t}', hc.total));
    if (amDone && pmDone) parts.push(SUM.all);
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

  /* 달력으로 돌아볼 수 있는 가장 이른 날 — 최근 90일 또는 기록이 있는 가장 오래된 날 */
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
      if (/크림|로션|오일|앰플|세럼|cream|lotion|oil|serum|ampoule/i.test(steps[i])) return true;
    }
    return false;
  }

  /* 저녁 마무리용 — 세럼만으로는 보습이 안 돼 크림·로션·오일을 따진다 */
  function hasCream(steps) {
    for (var i = 0; i < steps.length; i++) {
      if (/크림|로션|오일|앰플|밤$|cream|lotion|oil|balm|moisturi/i.test(steps[i])) return true;
    }
    return false;
  }

  function cap(arr, n) {
    return arr.length > n ? arr.slice(0, n) : arr;
  }

  function stripParen(s) {
    return String(s).replace(/\s*\([^)]*\)\s*$/, '');
  }

  /* 루틴 단계 이름에서 성분 계열을 짚는 말 — '격일' 표시를 정확히 붙이려고 */
  var ACT_HINTS = {
    bha: /BHA|살리실|salicylic/i,
    aha: /AHA|글리콜|락틱|glycolic|lactic/i,
    pha: /PHA|글루코노|gluconolactone/i,
    bpo: /파티마|벤조일|benzoyl|panoxyl/i,
    bakuchiol: /레티놀|바쿠치올|아다팔렌|retinol|bakuchiol|adapalene/i,
    hydroquinone: /멜라토닝|히드로퀴논|hydroquinone|ambi/i,
    vitaminc: /비타민\s*C|아스코빅|vitamin\s*c|ascorbic/i
  };

  /* 같은 날 겹치면 안 되는(일정 충돌) 단계에 '(격일)'을 붙인다 */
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
        /* 그 단계 이름이 그 성분을 말할 때만 — 보습·세안 단계는 건드리지 않음 */
        if (ACT_HINTS[key] && ACT_HINTS[key].test(e.t)) on = true;
      }
      out.push(on ? stripParen(e.t) + ' (격일)' : e.t);
    }
    return out;
  }

  function buildRoutine(list) {
    var ids = [], i;
    for (i = 0; i < list.length; i++) ids.push(list[i].id);
    if (ids.indexOf('urgent') > -1) {
      return {
        am: ['연고 씻어내기'], pm: ['피부과 진료'],
        note: '오늘은 아무것도 바르지 말고 진료부터 받으세요.'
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
    /* 두피 샴푸는 세안보다 먼저 — 머리를 감고 얼굴을 씻는 순서로 */
    pmEnt.sort(function (x, y) {
      var xs = /샴푸|shampoo/i.test(x.t) ? 0 : 1, ys = /샴푸|shampoo/i.test(y.t) ? 0 : 1;
      return xs - ys;
    });
    var am = unique(markAlternate(amEnt));
    var pm = unique(markAlternate(pmEnt));
    var amSteps = cap(am, 3);
    var pmSteps = cap(pm, 3);
    var amOut = ['미지근한 물 세안'].concat(amSteps);
    if (!hasMoist(amOut)) amOut.push('보습 크림');
    amOut.push('선크림 SPF30+');
    var pmOut;
    if (pmSteps.length && /샴푸|shampoo/i.test(pmSteps[0])) pmOut = [pmSteps[0], '세안'].concat(pmSteps.slice(1));
    else pmOut = ['세안'].concat(pmSteps);
    if (!hasCream(pmOut)) pmOut.push('보습 크림');
    var tags = conflictTags(list);
    return {
      am: amOut,
      pm: pmOut,
      note: tags.length ? tags[0].line : '따갑거나 붉어지면 바로 멈추고 보습만 하세요.'
    };
  }

  /* ---------------- 공통 조각 ---------------- */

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
      '<button type="button" class="qback"' + (canBack ? ' data-act="back"' : ' disabled') + ' aria-label="뒤로">' + BACKV + '</button>' +
      '<div class="prog" role="progressbar" aria-label="진행" aria-valuemin="1" aria-valuemax="' + p.total + '" aria-valuenow="' + p.index + '">' + segs.join('') + '</div>' +
      '<span class="step-n">' + p.index + ' / ' + p.total + '</span>' +
      '</div>';
  }

  function footNote() {
    return '<p class="foot-note">의학적 판단·처방을 대신하지 않아요. 심하게 곪거나 아물지 않으면 피부과에 가 주세요.</p>' +
      legalLinksHtml();
  }

  /* ---------------- 이용약관·환불정책 · 개인정보 처리방침 (2026-12-09 추가) ----------------

     운영자: 안이솔 · 문의: parkpureun419@gmail.com
     화면 아래 링크(footNote)와 PRO 구매 안내에서 열립니다. */

  var LEGAL_META = {
    terms: { k: 'TERMS · REFUND', h: '이용약관 · 환불정책' },
    privacy: { k: 'PRIVACY', h: '개인정보 처리방침' }
  };

  var LEGAL_CONTACT = 'parkpureun419@gmail.com';

  var LEGAL_BODY = {
    terms: [
      { h: '제1조 서비스 내용', p: [
        'ISOL SKIN GUIDE(https://anisolco.github.io/Skin-Care/)는 피부 고민을 고르면 연고·성분·홈케어·아침저녁 루틴을 정리해 주는 참고용 웹 가이드입니다. 운영은 안이솔이 하며, 문의는 ' + LEGAL_CONTACT + ' 으로 받습니다.',
        '무료로는 여드름·흔적 고민 3가지 질문과 연고·성분표(성분 54종)를 쓸 수 있습니다. PRO 이용권을 등록하면 나머지 23가지 고민 질문과 내 제품함, 내 기록(달력)을 쓸 수 있습니다.'
      ] },
      { h: '제2조 이용권 (3개월 · 오픈 특가 ' + PRO_PRICE + ')', p: [
        'PRO 이용권은 3개월(90일) ' + PRO_PRICE + '(오픈 특가, 정가 ' + PRO_LIST_PRICE + ')이며, 코드를 등록한 브라우저 1곳에서 등록한 때부터 90일 동안 열립니다.',
        '기기를 바꾸거나 브라우저 기록을 지우면 코드를 다시 등록해야 합니다. 이미 사용한 코드는 같은 기기에서 다시 등록되지 않고, 연장은 새 코드로만 됩니다.',
        '이용권 코드는 1인 1매 기준이며 제3자에게 공유하거나 판매할 수 없습니다.'
      ] },
      { h: '제3조 결제와 코드 발급', p: [
        '구매는 신청서(구글 폼)에서 카카오페이로 ' + PRO_PRICE + '(오픈 특가)를 송금하고 송금자명과 받을 이메일을 적는 순서로 진행됩니다.',
        '입금이 확인되면 신청서에 적어 주신 이메일로 이용권 코드를 보내 드립니다.'
      ] },
      { h: '제4조 청약철회 · 환불', p: [
        '이용권 코드를 보내 드리기 전에는 언제든지 전액 환불해 드립니다.',
        '코드를 입력해 활성화한 뒤에는 디지털 콘텐츠를 이미 사용한 것으로 보아 환불이 제한됩니다. 다만 서비스 오류로 열리지 않거나 정상적으로 쓸 수 없는 경우에는 남은 기간에 비례해 환불하거나 새 코드로 다시 안내해 드립니다.',
        '환불을 원하시면 ' + LEGAL_CONTACT + ' 으로 신청하실 때 적은 이메일·입금자명·송금일을 적어 보내 주세요. 내용을 확인한 뒤 환불 절차를 안내해 드립니다.'
      ] },
      { h: '제5조 서비스의 성격과 한계', p: [
        '이 서비스는 의학적 진단·처방이 아닌 성분·루틴 참고 가이드입니다. 피부 질환이 의심되거나 증상이 심하면 의료기관(피부과) 진료를 먼저 받으세요.',
        '성분·제품 정보와 가격은 판매처 사정에 따라 달라질 수 있고, 제품 구매 계약은 판매처의 약관을 따릅니다.',
        '제품 링크에는 쿠팡 파트너스 등 대가성 광고(제휴) 링크가 포함될 수 있으며, 이 경우 운영자가 일정 수수료를 받습니다. 구매 가격은 이용자에게 같습니다.'
      ] },
      { h: '제6조 서비스 변경·중단', p: [
        '운영자는 서비스 내용을 바꾸거나 중단할 수 있으며, 중요한 변경은 사이트에 미리 알립니다. 부득이하게 서비스를 중단하는 경우에는 남은 이용 기간에 대해 환불 등 상응하는 조치를 합니다.'
      ] },
      { h: '제7조 약관의 효력과 변경', p: [
        '이 약관은 2026-12-09부터 적용됩니다. 내용이 바뀌면 사이트에 공지하며, 이용에 중요한 변경은 시행 전에 알립니다.'
      ] }
    ],
    privacy: [
      { h: '1. 앱 안에서 만드는 기록', p: [
        '피부 고민 선택, 내 제품함, 기록과 루틴 체크는 서버로 전송되지 않고 이용자 기기 브라우저의 저장 공간(localStorage)에만 저장됩니다. 운영자는 그 내용을 볼 수 없습니다.',
        '브라우저 기록을 지우거나 기기를 바꾸면 함께 사라지며, 운영자가 복구해 드릴 수 없습니다.'
      ] },
      { h: '2. 이용권 구매 때 받는 정보', p: [
        'PRO 이용권을 신청하실 때 신청서(구글 폼)로 이름(또는 닉네임), 이메일(또는 연락처), 입금자명, 신청일을 받습니다.',
        '받은 정보는 입금 확인, 이용권 코드 발급, 만료와 이용 안내를 위해서만 씁니다.'
      ] },
      { h: '3. 보유 기간과 파기', p: [
        '이용권 만료와 안내가 끝나면 지체 없이 파기합니다. 전자적 파일은 복구할 수 없는 방법으로 삭제합니다.'
      ] },
      { h: '4. 제3자 제공과 처리 위탁', p: [
        '받은 정보를 마케팅이나 다른 목적으로 제3자에게 제공하지 않습니다.',
        '신청서는 Google Forms로 접수되어 Google LLC(미국) 서버에 저장됩니다. 국외 이전: 이전받는 자 Google LLC · 이전 국가 미국 · 이전 목적 신청서 접수와 보관 · 이전 방법 정보통신망을 통한 전송.'
      ] },
      { h: '5. 이용자의 권리', p: [
        '언제든지 본인 정보의 열람·정정·삭제·처리 정지를 ' + LEGAL_CONTACT + ' 으로 요청할 수 있고, 확인한 뒤 지체 없이 처리합니다.'
      ] },
      { h: '6. 쿠키와 추적', p: [
        '이 사이트는 자체 쿠키나 방문 분석 도구를 쓰지 않습니다. 제품 링크를 눌러 쿠팡으로 이동하면 쿠팡의 쿠키 정책이 적용됩니다.'
      ] },
      { h: '7. 개인정보 보호책임자', p: [
        '안이솔 · ' + LEGAL_CONTACT
      ] },
      { h: '8. 방침의 효력', p: [
        '이 방침은 2026-12-09부터 적용됩니다. 내용이 바뀌면 사이트에 공지합니다.'
      ] }
    ]
  };

  function legalLinksHtml(cls) {
    return '<p class="legal-links' + (cls ? ' ' + cls : '') + '">' +
      '<button type="button" class="legal-link" data-act="legal" data-val="terms">이용약관·환불정책</button>' +
      '<span class="legal-dot" aria-hidden="true">·</span>' +
      '<button type="button" class="legal-link" data-act="legal" data-val="privacy">개인정보 처리방침</button>' +
      '</p>';
  }

  function viewLegal(kind) {
    var koMeta = LEGAL_META[kind] || LEGAL_META.terms;
    var enMeta = (UI.legalMeta && UI.legalMeta[kind]) || '';
    var meta = { k: koMeta.k, h: (LANG === 'en' && enMeta) ? enMeta : koMeta.h };
    var body = (LANG === 'en' && UI.legal && UI.legal[kind]) ? UI.legal[kind] : (LEGAL_BODY[kind] || LEGAL_BODY.terms);
    var out = [];

    out.push('<header class="mast small">' +
      '<div class="mast-top">' + mascot('xs') +
      '<span class="wm">ISOL SKIN GUIDE</span><span class="mast-sub">' + esc(meta.k) + '</span></div>' +
      '<h1 class="mast-h">' + esc(meta.h) + '</h1>' +
      '<p class="mast-p">시행일 2026-12-09 · 운영 안이솔 · 문의 ' + esc(LEGAL_CONTACT) + '</p>' +
      '</header>');

    out.push('<section class="legal" aria-label="' + esc(meta.h) + '">');
    body.forEach(function (b) {
      out.push('<div class="legal-sec"><h2 class="legal-h">' + esc(b.h) + '</h2>' +
        b.p.map(function (t) { return '<p class="legal-p">' + esc(t) + '</p>'; }).join('') +
        '</div>');
    });
    out.push('</section>');

    out.push('<button type="button" class="pro-back" data-act="legal-back">돌아가기</button>');
    return '<div class="view legal-view">' + out.join('') + '</div>';
  }

  /* 웹 공개용 — 저장 위치 안내 (방문자 브라우저에만 저장) */
  var LOCKV = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.4" width="14" height="9.6" rx="2.4"/><path d="M8.4 10.4V8.2a3.6 3.6 0 0 1 7.2 0v2.2"/></svg>';

  function privacyNote() {
    return '<p class="privacy-note">' + LOCKV +
      '<span>모든 기록과 제품함은 내 기기(브라우저)에만 저장되며 서버로 전송되지 않습니다.</span></p>';
  }

  /* ---------------- 홈케어 (성분 옆에 '집에서 할 일') ---------------- */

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
    return '<section class="home" aria-label="홈케어">' +
      '<div class="home-top"><span class="home-k">HOME CARE</span>' +
      '<h2 class="home-h">' + esc(title || '오늘 집에서 이렇게') + '</h2></div>' +
      '<ul class="home-list">' + lis + '</ul>' +
      '</section>';
  }

  /* 매일 지키는 공통 홈케어 5 — 모든 결과 화면과 성분표 탭에 함께 */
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
    return '<section class="home base" aria-label="매일 지키는 홈케어">' +
      '<div class="home-top"><span class="home-k">EVERY DAY</span>' +
      '<h2 class="home-h">' + esc(title || '매일 지키는 홈케어 5') + '</h2></div>' +
      '<ul class="home-list">' + lis + '</ul>' +
      '</section>';
  }

  /* 복합 해결책 — 고민별 홈케어를 겹치지 않게 묶고, 앞의 6개만 */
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
    return '<section class="days" aria-label="아침 저녁 루틴">' +
      '<h2 class="days-h">아침 · 저녁 루틴</h2>' +
      '<div class="day-row"><span class="day-k">아침</span><p class="day-v">' + line(routine.am) + '</p></div>' +
      '<div class="day-row"><span class="day-k">저녁</span><p class="day-v">' + line(routine.pm) + '</p></div>' +
      (routine.note && showNote !== false ? '<p class="day-note">' + esc(routine.note) + '</p>' : '') +
      '</section>';
  }

  /* ---------------- 고민 질문 탭 ---------------- */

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
    out.push(avatarLinkHtml());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push('<h1 class="qh">' + esc(FLOW.steps.q1.q) + '</h1>');
    out.push('<p class="qsub">' + esc(FLOW.steps.q1.sub) + '</p>');
    if (!isPro() && proN) {
      out.push('<p class="pick-note">여드름·흔적 ' + freeN + '가지는 무료로 볼 수 있어요. 나머지 ' + proN +
        '가지 고민은 <b>PRO 이용권</b>으로 열려요.</p>');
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
        (locked ? ' aria-label="' + esc(o.label) + ' — PRO 이용권 필요"'
               : ' aria-pressed="' + (on ? 'true' : 'false') + '"') + '>' +
        thumbOrIco(o) +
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
      (S.picked.length ? '' : ' disabled') + '>' + S.picked.length + '개 선택 · 다음으로</button></div>');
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
      (S.picked.length > 1 ? '<em>고민 ' + (S.picked.indexOf(ask.item) + 1) + ' / ' + S.picked.length + '</em>' : '') + '</div>');
    out.push('<h1 class="qh">' + esc(step.q) + '</h1>');
    if (step.sub) out.push('<p class="qsub">' + esc(step.sub) + '</p>');
    out.push(answerChips('ask'));
    out.push('<div class="opts' + (step.options.length > 4 ? ' dense' : '') + '">');
    for (var i = 0; i < step.options.length; i++) {
      var o = step.options[i];
      var tone = (o.id === 'urgent' || o.tone === 'alert') ? ' alert' : '';
      out.push('<button type="button" class="opt' + tone + '" data-act="ans" data-step="' + esc(ask.step) + '" data-val="' + esc(o.id) + '">' +
        thumbOrIco(o) +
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

  /* 블랙헤드 vs 모공 속 털 — 눈으로 구분하는 표 (해당 결과에만) */
  function cmpHtml(r) {
    if (!r || !r.cmp) return '';
    return '<section class="cmp" aria-label="' + esc(r.cmp.head) + '">' +
      '<div class="cmp-top"><span class="cmp-k">DIFFERENCE</span>' +
      '<h2 class="cmp-h">' + esc(r.cmp.head) + '</h2></div>' +
      '<ul class="cmp-list">' + r.cmp.rows.map(function (row) {
        return '<li><b class="cmp-i">' + esc(row.k) + '</b><span class="cmp-v">' + esc(row.v) + '</span></li>';
      }).join('') + '</ul></section>';
  }

  /* ---------------- 안전 안내 (첫 화면 레드 플래그 · 연고 안전 정보) ----------------
     2026-12-08 사용자 요청: 결과 화면 상단의 레드 플래그를 없애고, 고민 질문 첫 화면
     맨 아래(세안제 · 클렌징 아래)에 피부·눈가 위험 신호를 한 장으로 한 번만 보여 줍니다. */

  function introFlagsHtml() {
    if (typeof RED_FLAGS === 'undefined' || !RED_FLAGS.skin || !RED_FLAGS.eye) return '';
    var groups = [
      { f: RED_FLAGS.skin, k: '피부과' },
      { f: RED_FLAGS.eye, k: '안과' }
    ];
    var body = groups.map(function (g) {
      return '<div class="flag-grp">' +
        '<div class="flag-grp-h"><span class="flag-grp-k">' + esc(g.k) + '</span></div>' +
        '<ul class="flags-list">' +
        g.f.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') +
        '</ul></div>';
    }).join('');
    return '<section class="flags intro" role="note" aria-label="이럴 땐 화장품·홈케어를 멈추고 진료가 먼저예요">' +
      '<div class="flags-top"><span class="flags-k">RED FLAG</span>' +
      '<b class="flags-h">이럴 땐 화장품·홈케어를 멈추고 진료가 먼저예요</b></div>' +
      body +
      '<p class="flags-sub">하나만 해당해도 오늘 안에 진료가 먼저예요. 눈은 렌즈를 빼고 비비지 말고,' +
      ' 피부는 씻어내고 아무것도 바르지 마세요.</p>' +
      '</section>';
  }

  /* 결과 카드 머리 — 배지·영문명 위에 성분(처방) 이름을 크고 굵게.
     extra.ing 이 이름 앞부분과 같으면 그 부분만 제목으로 강조합니다. */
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

  /* 결과 카드 — 추천 연고의 분류·부위·기간·주의를 한 블록으로 */
  function ointSafetyHtml(r) {
    var o = (r && r.oint) ? ointById(r.oint) : null;
    if (!o) return '';
    function row(k, v) {
      return v ? '<div class="os-row"><span class="os-k">' + esc(k) + '</span><span class="os-v">' + esc(v) + '</span></div>' : '';
    }
    return '<div class="oint-safe" role="note" aria-label="연고 안전 정보">' +
      '<div class="oint-safe-h"><span>SAFETY</span><b>연고 안전 정보</b></div>' +
      row('분류', o.cls) + row('부위', o.area) + row('기간', o.term) + row('주의', o.warn) +
      '<p class="os-foot">2주 써도 좋아지지 않거나 심해지면 진료받으세요.</p>' +
      '</div>';
  }

  function ointRulesHtml() {
    if (typeof OINT_RULES === 'undefined' || !OINT_RULES.length) return '';
    return '<section class="orules" aria-label="연고 사용 원칙">' +
      '<h2 class="orules-h">연고, 이렇게만 쓰세요</h2>' +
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
    return '<section class="rx' + tone + '" aria-label="' + esc(r.name) + ' 추천">' +
      rxHead(r) +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>추천 성분</div>' +
      '<div class="rx-v"><b class="big">' + esc(r.ing) + '</b><span class="rx-note">' + esc(r.ingNote) + '</span></div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>' + esc(r.prodK || (r.cat ? '대표 스킨케어' : '대표 약국 연고')) + '</div>' +
      '<div class="rx-v inline"><b class="prod">' + esc(r.prod) + '</b><span class="dose">' + esc(r.dose) + '</span></div>' +
      (r.alt ? '<p class="rx-alt">' + esc(r.alt) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>3</i>사용법</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (r.tip ? '<p class="rx-tip"><b>!</b>' + esc(r.tip) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item banned">' +
      '<div class="rx-k"><i>4</i>같이 쓰면 안 됨</div>' +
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
    out.push('<h1 class="qh">' + (isWash ? '세안제는 이렇게 고르세요'
      : isEye ? '눈가는 이렇게 케어하세요'
      : isIng ? '이 성분을 이렇게 쓰세요' : '이 조합으로 바르세요') + '</h1>');
    out.push('<p class="qsub">' + (isWash
      ? '지금 피부 상태에 맞춘 제형 · 성분 · 피할 것 · 세안 팁이에요.'
      : isEye ? '온찜질 · 눈꺼풀 위생 · 생활 케어가 중심이에요.'
      : isIng ? '성분 역할 · 추천 피부 · 궁합 · 주의사항을 한 장에 정리했어요.'
      : '지금 상태에 맞춘 성분 · 연고 · 홈케어예요.') + '</p>');
    out.push(answerChips('full'));
    out.push(kitBadgeHtml([item]));
    out.push(resultHtml(r));
    /* 약국 연고·병원 안내 화면에는 생활템 링크를 붙이지 않습니다 */
    var homeShop = !noShopScreen(r);
    var shops = shopLinksForResult(r);
    out.push(shopBlock(shops, isEye ? '이 케어 대표 용품' : isIng ? '이 성분 추천 제품' : (anyHomeLink(shops) ? '이 케어 대표 성분·생활템' : '')));
    /* 아래쪽 — 충돌 주의 · 아침·저녁 루틴 · 홈케어 (성분·연고·상품보다 뒤) */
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
    out.push(doneCard('고른 고민을 한 번에 정리했어요'));
    out.push('<h1 class="qh">복합 해결책</h1>');
    out.push('<p class="qsub">고른 고민 ' + list.length + '가지를 한 번에 정리했어요.</p>');
    out.push(answerChips('q1'));
    out.push(kitBadgeHtml(list));
    out.push('<section class="strat" aria-label="핵심 복합 전략">' +
      '<div class="strat-k">핵심 복합 전략</div>' +
      '<h2 class="strat-t">' + esc(strat.primary.title) + '</h2>' +
      '<ul class="strat-b">' + strat.primary.body.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      (strat.extras.length ? '<div class="strat-x">' + strat.extras.map(function (e) {
        return '<p><b>' + esc(e.title) + '</b><span>' + esc(e.short) + '</span></p>';
      }).join('') + '</div>' : '') +
      '</section>');

    /* ② 아침 / 저녁 루틴 (충돌 안내는 아래 ④·⑤에서) */
    out.push(routineHtml(routine, false));

    /* ③ 고민별 추천 */
    out.push('<section class="mix">' +
      '<h2 class="mix-h">고민별 추천</h2>' +
      list.map(mixCard).join('') +
      '</section>');

    /* ③-1 고른 고민의 쿠팡 대표 상품 */
    out.push(shopBlock(shops, '고른 고민 대표 상품'));

    /* ④ 충돌 주의 — 추천·상품 아래로 내립니다 */
    out.push(warnBadgeHtml(list));

    /* ⑤ 통합 금지 조합 */
    if (tags.length) {
      out.push('<section class="mix-bans" aria-label="같이 쓰면 안 됨">' +
        '<h2 class="mb-h">같이 쓰면 안 됨</h2>' +
        '<div class="tags">' + tags.map(function (t) {
          return '<span class="tag-x">' + esc(t.tag) + '</span>';
        }).join('') + '</div>' +
        '<p class="mb-note">' + esc(tags[0].line) + '</p>' +
        '</section>');
    }

    /* ⑥ 홈케어 — 고민마다 할 일을 겹치지 않게 모아 + 매일 지키는 5 (맨 아래) */
    out.push(homeHtml(mixHome(list), '오늘 집에서 이렇게'));
    out.push(homeBaseHtml('', false));

    out.push(actsHtml(saved, ids));
    out.push('</div>');
    out.push(footNote());
    if (shops.length) out.push(shopNoteHtml());
    return '<div class="view">' + out.join('') + '</div>';
  }

  function actsHtml(saved, ids) {
    return '<div class="acts">' +
      '<button type="button" class="btn ghost" data-act="restart">처음부터 다시 하기</button>' +
      '<button type="button" class="btn solid' + (saved ? ' done' : '') + '" data-act="save" data-val="' + esc(ids.join(',')) + '">' +
      (saved ? '오늘 기록에 저장됨' : '오늘 기록에 저장') + '</button>' +
      '</div>';
  }

  /* ---------------- ointment table tab ---------------- */

  /* ---------------- 세안제 추천 결과 카드 (고민 질문 안에서) ---------------- */

  function shopById(id) {
    for (var i = 0; i < SHOP_LINKS.length; i++) if (SHOP_LINKS[i].id === id) return SHOP_LINKS[i];
    return null;
  }

  /* ---------------- 수분 케어 성분 결과 카드 (고민 질문 안에서) ---------------- */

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

  /* 수분 케어 결과 카드 — 성분 설명 · 추천 피부 · 궁합 · 사용법 · 주의
     설명·추천 피부·궁합·주의는 성분표 PART 1(HYDRATION)과 같은 문장을 씁니다.
     추천 제품은 카드 아래 쿠팡 상품 블록에 그대로 이어집니다. */
  /* 성분 결과 카드 — 성분 설명 · 추천 피부 · 궁합 · 사용법 · 주의 (수분 · 장벽 공통 틀)
     설명·추천 피부·궁합·주의는 성분표(PART 1 HYDRATION · PART 2 BARRIER)와 같은 문장을 씁니다.
     추천 제품은 카드 아래 쿠팡 상품 블록에 그대로 이어집니다. */
  function ingredientResultHtml(r, h, cls) {
    var bans = (r.bans || []).map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('');
    var how = (r.how || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var pairs = (h && h.pairs) ? h.pairs.map(function (x) {
      return '<span class="tag-p">' + esc(x) + '</span>';
    }).join('') : '';
    return '<section class="rx ' + cls + '" aria-label="' + esc(r.name) + ' 추천">' +
      rxHead(r, { ing: h && h.name, en: h && h.en }) +
      '<b class="rx-role">' + esc(r.ingNote) + '</b>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>어떤 성분인가요</div>' +
      '<div class="rx-v">' + (h && h.desc ? '<p class="rx-desc">' + esc(h.desc) + '</p>' : '') + '</div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>추천 피부</div>' +
      '<div class="rx-v"><b class="rx-for">' + esc((h && h.for) || '대부분의 피부') + '</b></div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>3</i>함께 쓰면 좋은 성분</div>' +
      '<div class="tags">' + (pairs || '<span class="tag-p">보습 크림</span>') + '</div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>4</i>이렇게 쓰세요</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (r.tip ? '<p class="rx-tip"><b>!</b>' + esc(r.tip) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item banned">' +
      '<div class="rx-k"><i>5</i>주의할 것</div>' +
      '<div class="tags">' + bans + '</div>' +
      (h && h.note ? '<p class="rx-alt">' + esc(h.note) + '</p>' : '') +
      '</div>' +
      '</section>';
  }

  /* 수분 케어 결과 카드 (PART 1) — 설명·궁합·주의는 HYDRATION 문장 그대로 */
  function hydResultHtml(r) {
    return ingredientResultHtml(r, hydById(r.hydId), 'hyd-rx');
  }

  /* 장벽·유분 보호 결과 카드 (PART 2) — 설명·궁합·주의는 BARRIER 문장 그대로 */
  function barrierResultHtml(r) {
    return ingredientResultHtml(r, barById(r.barId), 'bar-rx');
  }

  /* 미백·색소침착 결과 카드 (PART 3) — 설명·궁합·주의는 BRIGHT 문장 그대로 */
  function brightResultHtml(r) {
    return ingredientResultHtml(r, briById(r.briId), 'bri-rx');
  }

  /* 주름·탄력 결과 카드 (PART 4) — 설명·궁합·주의는 WRINKLE 문장 그대로 */
  function wrinkleResultHtml(r) {
    return ingredientResultHtml(r, wrById(r.wrId), 'wr-rx');
  }

  /* 각질·모공 결과 카드 (PART 5) — 설명·궁합·주의는 EXFOL 문장 그대로 */
  function exfolResultHtml(r) {
    return ingredientResultHtml(r, exById(r.exId), 'ex-rx');
  }

  /* 진정·민감 결과 카드 (PART 6) — 설명·궁합·주의는 SOOTHE 문장 그대로 */
  function sootheResultHtml(r) {
    return ingredientResultHtml(r, soById(r.soId), 'so-rx');
  }

  /* 항산화·보호 결과 카드 (PART 7) — 설명·궁합·주의는 ANTIOX 문장 그대로 */
  function antioxResultHtml(r) {
    return ingredientResultHtml(r, aoById(r.aoId), 'ao-rx');
  }

  /* 세안제 결과 카드 — 추천 제형 · 도움 성분 · 피할 것 · 세안 팁
     같은 rx 카드 틀을 그대로 써서 다른 고민 결과와 모양을 맞춥니다. */
  function washResultHtml(r) {
    var bans = r.bans.map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('');
    var how = r.how.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    return '<section class="rx wash-rx" aria-label="' + esc(r.name) + ' 추천">' +
      rxHead(r) +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>추천 제형</div>' +
      '<div class="rx-v"><b class="big">' + esc(r.ing) + '</b>' +
      (r.ingNote ? '<span class="rx-note">' + esc(r.ingNote) + '</span>' : '') + '</div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>도움 성분</div>' +
      '<div class="rx-v inline"><b class="prod">' + esc(r.prod) + '</b>' +
      (r.dose ? '<span class="dose">' + esc(r.dose) + '</span>' : '') + '</div>' +
      '</div>' +
      '<div class="rx-item banned">' +
      '<div class="rx-k"><i>3</i>피할 것</div>' +
      '<div class="tags">' + bans + '</div>' +
      (r.why ? '<p class="rx-alt">' + esc(r.why) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>4</i>세안 팁</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (r.tip ? '<p class="rx-tip"><b>!</b>' + esc(r.tip) + '</p>' : '') +
      '</div>' +
      '</section>';
  }

  /* 안구건조 결과 카드 — 추천 케어법 · 케어 도구 · 피할 것 · 케어 팁
     약국·처방 제품 대신 생활 케어 중심, 같은 rx 카드 틀을 씁니다. */
  function eyeResultHtml(r) {
    var bans = r.bans.map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('');
    var how = r.how.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    return '<section class="rx eye-rx" aria-label="' + esc(r.name) + ' 케어">' +
      rxHead(r) +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>추천 케어법</div>' +
      '<div class="rx-v"><b class="big">' + esc(r.ing) + '</b>' +
      (r.ingNote ? '<span class="rx-note">' + esc(r.ingNote) + '</span>' : '') +
      (r.diff ? '<p class="rx-diff">' + esc(r.diff) + '</p>' : '') + '</div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>' + esc(r.prodK || '케어 도구') + '</div>' +
      '<div class="rx-v inline"><b class="prod">' + esc(r.prod) + '</b>' +
      (r.dose ? '<span class="dose">' + esc(r.dose) + '</span>' : '') + '</div>' +
      (r.device ? '<p class="rx-alt">' + esc(r.device) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item banned">' +
      '<div class="rx-k"><i>3</i>피할 것</div>' +
      '<div class="tags">' + bans + '</div>' +
      (r.why ? '<p class="rx-alt">' + esc(r.why) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>4</i>케어 팁</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (r.tip ? '<p class="rx-tip"><b>!</b>' + esc(r.tip) + '</p>' : '') +
      '</div>' +
      '</section>';
  }

  /* ---------------- PART 1. 보습 · 수분 공급 성분 9종 (아코디언) ----------------
     접힌 줄에 성분 이름·영문·핵심 역할 배지, 펼치면 설명·추천 피부·함께 쓰면 좋은 성분·쿠팡 링크. */
  function hydrationHtml() {
    if (typeof HYDRATION === 'undefined' || !HYDRATION.length) return '';
    var out = [];
    out.push('<section class="hyd" aria-label="보습 · 수분 공급 성분 9종">' +
      '<div class="hyd-head"><span class="hyd-k">PART 1</span>' +
      '<h2 class="hyd-h">보습 · 수분 공급 성분 9종</h2>' +
      '<p class="hyd-p">이름을 누르면 설명과 추천 제품이 열려요. 수분을 끌어오고 붙잡는 성분부터.</p></div>');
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
          '<div><span class="hyd-gk">추천 피부</span><span class="hyd-gv">' + esc(h.for) + '</span></div>' +
          '<div><span class="hyd-gk">함께 쓰면 좋은 성분</span><span class="hyd-gv">' + esc(h.pairs.join(' · ')) + '</span></div>' +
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

  /* ---------------- PART 2. 피부 장벽 · 유분 보호 성분 9종 (아코디언) ----------------
     PART 1과 같은 모양. 접힌 줄에 이름·영문·핵심 역할 배지, 펼치면 설명·추천 피부·궁합·쿠팡 링크. */
  function barrierHtml() {
    if (typeof BARRIER === 'undefined' || !BARRIER.length) return '';
    var out = [];
    out.push('<section class="bar" aria-label="피부 장벽 · 유분 보호 성분 9종">' +
      '<div class="bar-head"><span class="bar-k">PART 2</span>' +
      '<h2 class="bar-h">피부 장벽 · 유분 보호 성분 9종</h2>' +
      '<p class="bar-p">이름을 누르면 설명과 추천 제품이 열려요. 지질을 채우고 유분막으로 막는 성분.</p></div>');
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
          '<div><span class="bar-gk">추천 피부</span><span class="bar-gv">' + esc(h.for) + '</span></div>' +
          '<div><span class="bar-gk">함께 쓰면 좋은 성분</span><span class="bar-gv">' + esc(h.pairs.join(' · ')) + '</span></div>' +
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

  /* ---------------- PART 3. 미백 · 색소침착 관리 성분 9종 (아코디언) ----------------
     PART 1·2와 같은 모양. 접힌 줄에 이름·영문·핵심 역할 배지, 펼치면 설명·추천 피부·궁합·쿠팡 링크. */
  function brightHtml() {
    if (typeof BRIGHT === 'undefined' || !BRIGHT.length) return '';
    var out = [];
    out.push('<section class="bri" aria-label="미백 · 색소침착 관리 성분 9종">' +
      '<div class="bri-head"><span class="bri-k">PART 3</span>' +
      '<h2 class="bri-h">미백 · 색소침착 관리 성분 9종</h2>' +
      '<p class="bri-p">이름을 누르면 설명과 추천 제품이 열려요. 색소 생성을 막고 톤을 맑게 하는 성분.</p></div>');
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
          '<div><span class="bri-gk">추천 피부</span><span class="bri-gv">' + esc(h.for) + '</span></div>' +
          '<div><span class="bri-gk">함께 쓰면 좋은 성분</span><span class="bri-gv">' + esc(h.pairs.join(' · ')) + '</span></div>' +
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

  /* ---------------- PART 4~7. 주름·각질·진정·항산화 성분 27종 (아코디언) ----------------
     PART 1~3과 같은 모양입니다. 접힌 줄에 번호·이름·영문·핵심 역할 배지,
     펼치면 설명·추천 피부·궁합·주의·쿠팡 링크. 네 파트가 ing-* 클래스를 함께 씁니다. */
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
          '<div><span class="ing-gk">추천 피부</span><span class="ing-gv">' + esc(h.for) + '</span></div>' +
          '<div><span class="ing-gk">함께 쓰면 좋은 성분</span><span class="ing-gv">' + esc(h.pairs.join(' · ')) + '</span></div>' +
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
      key: 'wr', k: 'PART 4', title: '주름 및 탄력 관리 성분 8종',
      sub: '이름을 누르면 설명과 추천 제품이 열려요. 턴오버를 돕고 탄력을 지키는 성분.',
      arr: (typeof WRINKLE === 'undefined' ? null : WRINKLE)
    });
  }

  function exfolHtml() {
    return ingPartHtml({
      key: 'ex', k: 'PART 5', title: '각질 및 모공 관리 성분 6종',
      sub: '이름을 누르면 설명과 추천 제품이 열려요. 묵은 각질과 모공 속 피지를 정리하는 성분.',
      arr: (typeof EXFOL === 'undefined' ? null : EXFOL)
    });
  }

  function sootheHtml() {
    return ingPartHtml({
      key: 'so', k: 'PART 6', title: '진정 및 민감성 피부 관리 성분 9종',
      sub: '이름을 누르면 설명과 추천 제품이 열려요. 붉어지고 예민해진 피부를 달래는 성분.',
      arr: (typeof SOOTHE === 'undefined' ? null : SOOTHE)
    });
  }

  function antioxHtml() {
    return ingPartHtml({
      key: 'ao', k: 'PART 7', title: '항산화 및 피부 보호 성분 4종',
      sub: '이름을 누르면 설명과 추천 제품이 열려요. 산화와 외부 자극으로부터 피부를 지키는 성분.',
      arr: (typeof ANTIOX === 'undefined' ? null : ANTIOX)
    });
  }

  function viewTable() {
    var out = [];
    out.push('<header class="mast small">' +
      mastTop() +
      '<h1 class="mast-h">연고·성분표</h1>' +
      '<p class="mast-p">약국 연고와 성분을 한눈에.</p>' +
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
        '<div><span class="ong-k">언제</span><span class="ong-v">' + esc(o.when) + '</span></div>' +
        '<div><span class="ong-k">역할</span><span class="ong-v">' + esc(o.key) + '</span></div>' +
        (o.area ? '<div><span class="ong-k">바를 곳</span><span class="ong-v">' + esc(o.area) + '</span></div>' : '') +
        (o.term ? '<div><span class="ong-k">사용 기간</span><span class="ong-v">' + esc(o.term) + '</span></div>' : '') +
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
      '<h2 class="care-h">피부 고민별 대표 성분</h2>' +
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

    out.push(homeBaseHtml('매일 지키는 홈케어 5'));

    out.push('<section class="bans">' +
      '<h2 class="bans-h">같이 쓰면 안 됨</h2>' +
      BANS.map(function (b) {
        return '<div class="ban-row"><span class="ban-x">✕</span><span class="ban-txt"><span class="ban-combo"><b>' + esc(b.a) + '</b><em>+</em><b>' + esc(b.b) + '</b></span><span class="ban-why">' + esc(b.why) + '</span></span></div>';
      }).join('') +
      '</section>');

    out.push('<p class="foot-note">연고·패치는 일반의약품, 성분은 스킨케어예요. 겹쳐 쓰기 전엔 확인해 주세요.</p>');
    out.push(reviewNoteHtml());
    out.push(shopNoteHtml());
    out.push(legalLinksHtml());
    return '<div class="view">' + out.join('') + '</div>';
  }

  /* ---------------- 내 제품함 탭 ---------------- */

  function kitCheckbox(on) {
    return '<span class="kit-box">' +
      (on ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>' : '') +
      '</span>';
  }

  function kitRow(p, on) {
    var sub = p.ing + (p.use ? ' · ' + p.use : '');
    var shop = p.group === UI.kit.skincare ? shopLinkBy('kit', p.id) : null;
    var row = '<button type="button" class="kit-i' + (on ? ' on' : '') + '"' +
      ' data-act="kit" data-val="' + esc(p.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
      kitCheckbox(on) +
      '<span class="kit-body"><b>' + esc(p.name) + '</b><span>' + esc(sub) + '</span></span>' +
      '</button>';
    if (!shop) return row;
    /* 체크 버튼과 겹치지 않게 아래에 작은 링크 버튼으로 */
    return '<div class="kit-cell">' + row + shopMini(shop) + '</div>';
  }

  function kitCustomRow(p) {
    var sub = p.acts && p.acts.length ? UI.kit.custom + ' · ' + p.acts.join(' / ') : UI.kit.custom + ' · 성분 미인식';
    return '<div class="kit-c">' +
      '<span class="kit-i on custom">' + kitCheckbox(true) +
      '<span class="kit-body"><b>' + esc(p.name) + '</b><span>' + esc(sub) + '</span></span></span>' +
      '<button type="button" class="kit-del" data-act="kit-del" data-val="' + esc(p.id) + '"' +
      ' aria-label="' + esc(p.name) + ' 삭제">✕</button>' +
      '</div>';
  }

  function viewKit() {
    var owned = kitOwned();
    var counts = {};
    for (var i = 0; i < owned.length; i++) {
      var g = owned[i].group || UI.kit.custom;
      counts[g] = (counts[g] || 0) + 1;
    }
    var out = [];
    out.push('<header class="mast small">' +
      mastTop() +
      '<h1 class="mast-h">내 제품함</h1>' +
      '<p class="mast-p">집에 있는 연고·크림을 체크해 두면, 고민 결과에 바로 쓸 제품을 짚어 드려요.</p>' +
      '</header>');

    out.push(proBannerHtml());

    out.push('<div class="kit-bar"><span class="kit-count">보유 ' + owned.length + '개</span>' +
      '<span class="kit-hint">' + (owned.length ? '체크한 제품은 결과 맨 위에 떠요' : '하나라도 체크해 보세요') + '</span></div>');

    /* 보유 제품끼리 벌써 충돌하는 조합이 있으면 여기서도 경고 */
    out.push(warnBadgeHtml([]));

    var groups = [UI.kit.pharmacy, UI.kit.skincare];
    for (var gi = 0; gi < groups.length; gi++) {
      var list = [], k;
      for (k = 0; k < PRODUCTS.length; k++) {
        if ((PRODUCTS[k].group || UI.kit.skincare) === groups[gi]) list.push(PRODUCTS[k]);
      }
      if (!list.length) continue;
      out.push('<section class="kit-grp" aria-label="' + esc(groups[gi]) + '">' +
        '<div class="kit-grp-h"><b>' + esc(groups[gi]) + '</b><span>' + (counts[groups[gi]] || 0) + '/' + list.length + '</span></div>' +
        '<div class="kit-grid">' + list.map(function (p) { return kitRow(p, kitHas(p.id)); }).join('') + '</div>' +
        '</section>');
    }

    var customs = owned.filter(function (p) { return !!p.custom; });
    if (customs.length) {
      out.push('<section class="kit-grp" aria-label="직접 추가한 제품">' +
        '<div class="kit-grp-h"><b>직접 추가</b><span>' + customs.length + '개</span></div>' +
        '<div class="kit-custom">' + customs.map(kitCustomRow).join('') + '</div>' +
        '</section>');
    }

    out.push('<section class="kit-add" aria-label="제품 추가">' +
      '<label class="kit-add-k" for="kitNew">목록에 없는 제품</label>' +
      '<div class="kit-add-row">' +
      '<input id="kitNew" class="kit-input" type="text" maxlength="28" autocomplete="off"' +
      ' placeholder="예) 병풀 크림, 아젤라산 크림" value="' + esc(S.kitDraft) + '">' +
      '<button type="button" class="btn solid" data-act="kit-add">추가</button>' +
      '</div></section>');

    out.push('<p class="foot-note">제품함은 내 기기(브라우저)에만 저장돼요. 성분표는 참고용이고 처방을 대신하지 않아요.</p>');
    out.push(shopNoteHtml());
    out.push(legalLinksHtml());
    return '<div class="view">' + out.join('') + '</div>';
  }

  /* ---------------- PRO 이용권 (고민 질문 일부 · 제품함 · 내 기록 잠금) ----------------

     이용 기간은 3개월(90일)입니다. 코드를 등록한 시각을 activatedAt,
     90일 뒤를 expiresAt으로 저장하고, expiresAt이 지나면 다시 잠급니다.
     마스터 코드는 기간 제한 없이 계속 열려 있습니다.

     공개 저장소(GitHub)에 코드 원문이 남지 않도록 이 파일에는 SHA-256 해시만 둡니다.
     코드 원본은 저장소 밖(downloads/skin_guide_pro_codes.md)에서만 관리합니다.
     입력한 코드는 공백 제거 + 대문자 변환 후 해시를 비교합니다. */

  var PRO_KEY = 'sg_pro';                 /* 이 브라우저의 이용권 기록(JSON) */
  var PRO_USED_KEY = 'sg_pro_used';       /* 이 브라우저에서 이미 쓴 코드 해시 */
  var PRO_BUY_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdKUp-lNpK5C1aID9OyNCUhElJXFdWHbr5l5f0JXuoeOWem3g/viewform';  /* PRO 이용권 신청 폼(구글 폼) — 비워 두면 '준비 중' 안내 */
  var PRO_CONTACT_URL = 'https://instagram.com/minune_living';
  var PRO_CONTACT_NAME = '@minune_living';
  var PRO_TERM_DAYS = 90;                 /* 3개월 = 90일 */
  var PRO_TERM_MS = PRO_TERM_DAYS * 24 * 60 * 60 * 1000;
  var PRO_DAY_MS = 24 * 60 * 60 * 1000;
  var PRO_MSG_EXPIRED = '3개월 이용권 기간이 만료되었습니다. 새 이용권을 입력해 주세요.';
  var PRO_MSG_EXPIRED_SHORT = '이용권 기간이 만료되었어요 · 새 코드를 입력해 주세요';

  /* 판매용 90일 이용권 코드 50개의 SHA-256 해시. 코드 원문은 이 저장소에 없습니다.
     마스터 코드는 2026-12-09 폐지했습니다(공개 저장소 노출). */
  var PRO_HASHES = [
    '04f52a3db1a64f983a625f20f1edaa1e66015dbb079b56a16325357e37b26b88', '216a97ab3170b8318c4550908c1d99a079f61e2e01b1b82adf52f8ceb4fe1bbd', '2a4f7555eadce06fbb1712b320108c6926cb5325456b787ede6a3f40d0caf462', '41ee40513dceb7540a6ff09ef45a2757cb55636e40d027ea6ff6889cb445eda8',
    '44009485b26bf94df5fb3220be752d97b23079deec07dc5e008af26983fa674b', '47df4e238ab301c5bc99198dfe29b5845cd4e5ad7984a760395e38e82e9af970', '5e2edb7f958e5e23136c16c0f2ad4abe73f0005e7777452f921fb66b9052c1ee', '7c03fce3b4f43db71f4ca8933a4aabae4517ec9913bbdc42b920908866a2c8c6',
    '82377a0d47336c3a8b513f955aec1208084c32e4affdc28c0c1d169dfc6d33cc', '827b7d8aad12bfcf950cb57635fa4ff0a75e0f7dcaed9be5bb6f4e2e7a47834a', '837ee9ab3b03c55546e703c99321a3b9251d906479c56e8395172f98797a13fc', '886cc34b6d16482fafcf29e4f6cbadad7c5d5e8e5e43a1023a6b647ea748fb5a',
    '9b185060dcd5fade12c80ccd8fe513c5c4504a45631fa45b6ffc59f7f1ef495a', '9cd3fda7be844c7eda093ad25f55671e01a6521b13b73a20c290dddc1c1086fe', 'a81aa03db1f66b0aa0ec49567506091994a0c78b770dc7cb6495be0add8a2423', 'b3e438cde166d66c8a74a3e3f765ddbfa563696dccf78f43754f575ad99aa929',
    'bdbf96f8bbc24cbc609116db940728f6ddbe827092110766e01290cf6c700b46', 'd6233d3df2a07699b947fbd7146c3def61ca3671c0ab2569cad5dce63e274451', 'dfcb092ec534213be437854200ff7853b212fc4d71c8dff9532cc1c67abf6a75', 'e1c8c5f09973dcf573c97e9c09ee07a27b23440903a1d468a2b0052cd1ee9fd9',
    'b8dc7063d03b88ed64331a779a92f6031274c7a690ab541ea3442cd329d42567', 'a9b18d09d2df5084015a1b1b4b09c48cd97ae03c9a615f313cc57d08c3f89544', 'eb4ed135807166eb068233afe7e375bcc78b0fd14f2ef324b6434a535fbc70d2',
    'f0bbed1844625324aa8e02e40c5fa2e11b2f91631ca05ebad363b01f8d9bc885', 'b1d9e8e763ea278938e12e64fd4f26a461c9dcfac0dc953fa2b6dc376b9be0c2', 'bfeb72893b7660aeacfb0d8d42f89968f82d1b91234c7ca59b378df657a320ae', 'a141602c5dd051a17d6c781354a954ef0c4a47ea78c4ddb8726e0d4afcbd8095',
    '4e471c64a7441ccd612e4fe1e4795abd094e721eabb2bd86072949d3e6999c6e', '3ab6b8361ceff7ec12bc4565a9ebd0480335028a81bb011335d46c4cbf600ee0', '9da11c58c4204cd0745bb671f8ae297484b5f286a3c1e1b3ee306f4290c13c98', 'cbe7d12eea81a54c4ce753f76eccc213288a0782d1231082d140d1902e0472d5',
    'e6c94f413d8109783a7fe6d65d3263de3670be8bfd4f80fa213f23e02cd04489', 'c7094342ceaa17fffc5d26b4abca18e47caaa17325fd0242627bfc963ba6221e', '81d59dc508f60aab4b2108ca59ef3e49c6bacd28f0590ecb710cc1113387eac9', '05468980051b4715792e3841fc11044b4222b26a5c80aa1f2c0bd1e2e2fdd649',
    '4605c61df9744874df12f3ecde387a23d81ca31fcfe1cff48295d3585ab0fbca', '354ebe7ccacd8469ee57904e62634de237c6708344cb89be405bceb174fe3d1c', 'a7d5c254fff94c57a9cfa2b150b7a3cbeba9a1f3c57932fa487ef3f81dbbd749', '42c303937a5414a1749da24061b48ed92abcc3e5d39955c8b098ea8305a81159',
    'e13b13bf1756678f088683ac6a5706480da21cd1dd72ba05bef72e7e608260cd', '5e8d946587ad21d642bcde3c04b59229a36e6e0ad3e778599aa6eef488da1d63', '6f671a48c387410657c42c023d334f5a3c052686731c6f81a3f3b6cb67fa84a5', '0dd6d95d49c516dce8b39c1f338193f26d033fb59b95cc79f7c5c03cf7f13c6a',
    'b23020af1c8d959ecec6960f7fa160f54fdd9f60524382525c7efbc0e99eb172', 'b0d26fd6d1f142754b17d08dcd52219800f2c19584c3a48497adca90c57f978e', '561bf621cd9d111108407c6117c39fbfa303de777573bf620b7725a850e7569b', 'ce3335bdea564bb6536cfde37a410825de8f4c6b83c0bc3161aac72f81d7de79',
    '3383d8bf9d2b443a3ded09ad08de4033bf63ab9a67d923dde35307784af04ac3', '5255c1976a579bd4659179e74207f025cf949a6a1f456c085b88b1c9f5c4f0c7', 'df4beb632bb7894890d216084629bc736fa2e77cd5a7684f810042e8410e7240', '11f6899d22944eeb144333cb856ccfb870fa1b543aed9ee3f2cf0cb1eb082de8',
    'd4863c349155a1d4b84dfd5a0d0a0d703464c187254a14a06a958f77ebec60d1', '175b8fb243a8106a5d142729d506013463376ec8b9304405b7d10e1cbdeedb1d', '578fb9d76fce2126039c5a8c077198c4faad07d33a75e428fd8fce96ecf6edd2', 'f8fa99a0adbc07130e2bcf9efb4a906abe0a985a78acc963a10304a35e1ae632',
    '37e76daf0ca20efaaeb0740fe162369b638767000ab5ab792510b03515b3fbf9', 'f0808450cb955f001627632bd56f34f051f40b6bcdbb1d64755a722a2dffc844', 'd7b42095a502c99cbdf63f805033dbcc4886afc7198e9117bf4d6711c47c2d2c', 'eb9dd46100e0ccdfe25b6c4c0e87d0db906d1db50aea0fa9659ab117a722d7ba',
    'f9be60a5a829a76101ba55bdfa9b360131b119fe86b0cd16613c78b88c977e30', '7d25d96bfd94bd60924410fe117b8eda8ae7e7458c29956859ee6698e0b34d78', '9a2f80c8483ed8c31be8ef15e43112f5d87776f54876762ea10ab299b5ba617e', '159ef18214e5278039cc5dd436b5beb0e6d8aeb24abe0a9d8a8184bf2d84b277',
    'ce6d81b6dffca4d354dc0274a4683a742662dd23ada0bc61665d8ac20a4a456f', 'd6240997dc6ef79d805808461f12375c879b4015ae69b4800ccccfcc516fdf7d', '4aec414c30b5f3bb100a2daa0ca3c619021d8701b904bcee8948b2ac66f9490c', 'e1c1fd56b82d7205ca292a7b14748ec950f8a8ec613d3daf111412b03feb4710',
    '27930cf23d19e82d6936f46d242a994a615b4f61dbe69e307c477285ab1a1fd4', '6f3852eb67cbe6d338861f557f54c9fe4ac0d6b11cf21e0fee3f296c561f95ec', 'c84a2e0149a0ec22b0cc73cae4232b709572e93813a7f16fa059c6eb0de72dd2'
  ];

  var PRO_TITLES = { quiz: '심화 피부 고민 질문', kit: '내 제품함', log: '내 기록' };

  /* ---------------- Google Play 인앱결제 (Digital Goods API + PaymentRequest) ----------------

     일반 브라우저에서는 아무 것도 달라지지 않는다. 'getDigitalGoodsService'가 있는 환경
     (플레이 스토어에서 설치한 앱 · TWA)에서만 잠금 화면에 「Google Play로 결제」가 나타난다.
     상품은 소모성 90일 이용권 isg_pro_90d 하나. 가격은 Play Console이 정하므로 여기에 적지 않고
     getDetails()가 돌려준 값을 Intl.NumberFormat으로 그때그때 보여 준다.
     결제가 끝나면 코드 등록과 똑같은 sg_pro 키에 같은 모양({m:'term', a, e})으로 이용권을 남긴다.
     소모 처리(consume)가 실패해도 이미 준 이용권은 회수하지 않고 토큰 앞자리와 시각을 남긴다. */

  var PLAY_SKU = 'isg_pro_90d';
  var PLAY_SERVICE_ID = 'https://play.google.com/billing';
  var PLAY_METHOD = 'https://play.google.com/billing';
  var PLAY_REFUND_NOTE = '결제는 Google Play를 통해 처리되며, 환불은 Google Play 고객센터에서 요청할 수 있습니다';

  var play = { checked: false, supported: false, service: null, details: null };

  function playReady() {
    return !!(play.checked && play.supported && play.service);
  }

  function playPriceText() {
    var price = play.details && play.details.price;
    if (!price || price.value === null || price.value === undefined || price.value === '') return '';
    var value = Number(price.value);
    if (!isFinite(value)) return '';
    var currency = price.currency || 'KRW';
    try {
      return new Intl.NumberFormat('ko-KR', { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(value);
    } catch (e) {
      return (currency === 'KRW') ? value.toLocaleString('ko-KR') + '원' : (String(price.value) + ' ' + currency);
    }
  }

  /* 기능 감지 — 없거나 실패하면 supported=false로 두고 화면은 지금과 똑같이 둔다. */
  function detectPlayBilling() {
    if (typeof window === 'undefined' || !('getDigitalGoodsService' in window)) {
      play.checked = true;
      play.supported = false;
      return;
    }
    var pending;
    try {
      pending = window.getDigitalGoodsService(PLAY_SERVICE_ID);
    } catch (e) {
      play.checked = true;
      play.supported = false;
      console.warn('[play-billing] getDigitalGoodsService 예외 — 웹 결제 흐름을 그대로 씁니다', e);
      return;
    }
    if (!pending || typeof pending.then !== 'function') {
      play.checked = true;
      play.supported = false;
      return;
    }
    pending.then(function (service) {
      play.service = service || null;
      play.supported = !!(service && typeof service.consume === 'function');
      play.checked = true;
      return loadPlayDetails();
    }, function (err) {
      play.service = null;
      play.supported = false;
      play.checked = true;
      console.warn('[play-billing] 이 환경에서는 Play 결제를 쓸 수 없어요 — 웹 결제 흐름을 그대로 씁니다', err);
    }).then(function () {
      /* 잠금 화면을 열어 둔 채 감지가 끝나면 버튼만 다시 그린다(입력 중인 코드는 살린다). */
      if (!S.pro && typeof document !== 'undefined' && document.activeElement && document.activeElement.id === 'proCode') return;
      if (!S.pro) render(true);
    }, function () {
      if (!S.pro) render(true);
    });
  }

  function loadPlayDetails() {
    var service = play.service;
    if (!service || typeof service.getDetails !== 'function') return;
    var pending;
    try {
      pending = service.getDetails([PLAY_SKU]);
    } catch (e) {
      console.warn('[play-billing] getDetails 예외 — 가격 없이 버튼만 표시', e);
      return;
    }
    if (!pending || typeof pending.then !== 'function') return;
    return pending.then(function (list) {
      play.details = (list && list.length) ? list[0] : null;
    }, function (err) {
      play.details = null;
      console.warn('[play-billing] 상품 정보를 가져오지 못했어요 — 가격 없이 버튼만 표시', err);
    });
  }

  /* 코드 등록·인앱결제가 같은 마무리 단계를 타도록 한 곳에 모았다. */
  function applyUnlocked(rec, kept, toastText) {
    S.proBusy = false;
    S.pro = true;
    S.proInfo = rec;
    S.proNotice = '';
    S.proDraft = '';
    S.proMsg = '';
    S.proMsgType = '';
    S.lockHint = '';
    var pending = S.lockConcernId;
    S.lockConcern = '';
    S.lockConcernId = '';
    S.lockQuiz = false;
    if (pending) {
      S.picked = [pending];
      S.answers = {};
      S.idx = 0;
      S.stage = 'q1';
      S.tab = 'pick';
    }
    syncProBody();
    render();
    showToast(toastText);
  }

  /* 결제 성공 → 1) 이 기기에 먼저 90일 지급(만료일은 max(기존 만료일, 오늘+90일)) */
  function playGrantPro(token) {
    var t = nowMs();
    var base = 0;
    var cur = readProRecord();
    if (cur && cur.m === 'term' && cur.e > t) base = cur.e;
    var end = Math.max(base, t + PRO_TERM_MS);
    var rec = { v: 1, m: 'term', a: t, e: end, s: 'play', sku: PLAY_SKU, t: token ? String(token).slice(0, 12) : '', c: false };
    var kept = safeSet(PRO_KEY, JSON.stringify(rec));
    return { rec: rec, kept: kept };
  }

  /* 2) 그다음 consume. 실패해도 지급한 이용권은 회수하지 않고 기록만 남긴다. */
  function playConsumeToken(token, rec, response) {
    var head = token ? String(token).slice(0, 12) : '';
    function completePayment() {
      if (!response || typeof response.complete !== 'function') return;
      try { response.complete('success'); } catch (e) { /* 결제 창 정리는 실패해도 넘어간다 */ }
    }
    function done(ok, err) {
      var cur = readProRecord();
      if (cur && cur.m === 'term' && cur.e === rec.e && cur.a === rec.a) {
        cur.c = !!ok;
        if (head) cur.t = head;
        if (!ok) {
          cur.ce = new Date().toISOString() + ' ' +
            (err && (err.name || err.message) ? String(err.name || err.message) : 'consume 실패');
        }
        safeSet(PRO_KEY, JSON.stringify(cur));
        if (S.proInfo && S.proInfo.e === cur.e) S.proInfo = cur;
      }
      if (!ok) {
        console.warn('[play-billing] consume 실패 — 이용권은 그대로 두고 기록만 남깁니다 · purchaseToken 앞자리 ' +
          (head || '(없음)') + ' · ' + (err && err.message ? err.message : err), err);
      }
    }
    if (!token) { done(false, new Error('purchaseToken 없음')); completePayment(); return; }
    var pending;
    try {
      pending = play.service.consume(token);
    } catch (e) {
      done(false, e); completePayment(); return;
    }
    if (!pending || typeof pending.then !== 'function') { done(true, null); completePayment(); return; }
    pending.then(function () {
      done(true, null); completePayment();
    }, function (err) {
      done(false, err); completePayment();
    });
  }

  /* 「Google Play로 결제」 — PaymentRequest.show() → 지급 → consume */
  function playBuyPro() {
    if (S.playBusy || !playReady()) return;
    if (typeof window === 'undefined' || typeof window.PaymentRequest !== 'function') return;
    S.playBusy = true;
    S.playMsg = '';
    render(true);
    var request;
    try {
      request = new window.PaymentRequest(
        [{ supportedMethods: PLAY_METHOD, data: { sku: PLAY_SKU } }],
        { total: { label: 'Total', amount: { currency: 'KRW', value: '0' } } }
      );
    } catch (e) {
      S.playBusy = false;
      S.playMsg = '결제를 시작하지 못했어요. 잠시 뒤 다시 시도해 주세요.';
      console.warn('[play-billing] PaymentRequest 생성 실패', e);
      render(true);
      return;
    }
    request.show().then(function (response) {
      var token = (response && response.details && response.details.purchaseToken) ? String(response.details.purchaseToken) : '';
      var granted = playGrantPro(token);
      S.playBusy = false;
      S.playMsg = '';
      applyUnlocked(granted.rec, granted.kept,
        granted.kept ? 'Google Play 결제 완료 · PRO 3개월 이용권 D-' + PRO_TERM_DAYS
                     : 'Google Play 결제 완료 · 이 브라우저에는 저장하지 못했어요');
      playConsumeToken(token, granted.rec, response);
    }, function (err) {
      S.playBusy = false;
      var canceled = !!(err && (err.name === 'AbortError' || err.code === 2 || /cancel/i.test(String(err.message || ''))));
      S.playMsg = canceled ? '결제를 취소했어요. 필요할 때 다시 눌러 주세요.'
                           : '결제를 마치지 못했어요. 잠시 뒤 다시 시도해 주세요.';
      if (!canceled) console.warn('[play-billing] 결제 실패', err);
      render(true);
    });
  }

  var PRO_ICONS = {
    quiz: '<circle cx="12" cy="12" r="8.2"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.5 2.4c-.7.3-1 .9-1 1.6v.4"/><path d="M12 17v.1"/>',
    kit: '<path d="M4.6 8.4h14.8v10.2H4.6z"/><path d="M4.6 8.4 6.6 4.4h10.8l2 4"/><path d="M10 12.2h4"/>',
    log: '<rect x="4.4" y="5.6" width="15.2" height="14.4" rx="2.6"/><path d="M8.2 3.8v3.6M15.8 3.8v3.6M4.4 10.6h15.2"/><path d="M9 15l2 2 4-4"/>'
  };

  var PRO_FEATURES = [
    { tab: 'quiz', title: '심화 피부·두피·바디 고민 질문',
      body: '자극·건조·민감, 가려움·열감, 모공·결·탄력, 두피·바디, 눈·눈가, 수분·보습, 장벽·유분 보호, 미백·색소침착, 주름·탄력, 각질·모공, 진정·민감, 항산화·보호, 세안제까지 23가지 고민을 함께 골라 볼 수 있어요.' },
    { tab: 'kit', title: '내 제품함',
      body: '집에 있는 연고·크림을 등록해 두면, 고민 결과에 바로 쓸 제품을 짚어 드려요.' },
    { tab: 'log', title: '내 기록',
      body: '월간 달력에 증상 이모티콘과 그날 쓴 제품을 남겨서 흐름을 볼 수 있어요.' }
  ];

  function isPro() { return !!S.pro; }

  function syncProBody() {
    if (typeof document === 'undefined' || !document.body || !document.body.classList) return;
    if (S.pro) document.body.classList.add('is-pro');
    else document.body.classList.remove('is-pro');
  }

  function nowMs() {
    return (typeof Date !== 'undefined' && Date.now) ? Date.now() : new Date().getTime();
  }

  function isNum(v) { return typeof v === 'number' && isFinite(v) && v > 0; }

  /* 저장된 이용권 기록을 읽습니다.
     · { v:1, m:'term', a, e }   — 3개월(90일) 이용권
     · '1'                      — 기간 개념이 없던 예전 버전: 읽은 시점부터 90일로 옮깁니다.
     · m:'master'               — 폐지된 마스터 기록: 읽은 시점부터 90일 이용권으로 옮깁니다. */
  function readProRecord() {
    var raw = safeGet(PRO_KEY);
    if (!raw) return null;
    if (raw === '1') {
      var t0 = nowMs();
      var migrated = { v: 1, m: 'term', a: t0, e: t0 + PRO_TERM_MS };
      safeSet(PRO_KEY, JSON.stringify(migrated));
      return migrated;
    }
    var o = null;
    try { o = JSON.parse(raw); } catch (e) { o = null; }
    if (!o || typeof o !== 'object') return null;
    if (o.m === 'master') {
      var t1 = nowMs();
      var moved = { v: 1, m: 'term', a: t1, e: t1 + PRO_TERM_MS };
      safeSet(PRO_KEY, JSON.stringify(moved));
      return moved;
    }
    if (o.m === 'term' && isNum(o.e)) {
      var rec = { v: 1, m: 'term', a: isNum(o.a) ? o.a : o.e - PRO_TERM_MS, e: o.e };
      /* 인앱결제로 산 이용권이 남기는 표시 — 읽을 때도 그대로 살려 둔다. */
      if (o.s === 'play') { rec.s = 'play'; if (typeof o.t === 'string') rec.t = o.t; rec.c = o.c === true; if (typeof o.ce === 'string') rec.ce = o.ce; }
      return rec;
    }
    return null;
  }

  /* 남은 일수 — 오늘 포함해 올림(D-90 → D-1). 만료됐으면 0. */
  function proDaysLeft(rec) {
    if (!rec || rec.m !== 'term') return null;
    var left = rec.e - nowMs();
    return left > 0 ? Math.ceil(left / PRO_DAY_MS) : 0;
  }

  function proIsExpired(rec) {
    return !!(rec && rec.m === 'term' && rec.e <= nowMs());
  }

  /* 기록을 상태에 반영합니다. 기간이 끝났으면 pro=false + 만료 안내로 돌아갑니다. */
  function applyProRecord(rec) {
    if (rec && rec.m === 'term' && !proIsExpired(rec)) {
      S.pro = true;
      S.proInfo = rec;
      S.proNotice = '';
    } else if (proIsExpired(rec)) {
      S.pro = false;
      S.proInfo = rec;
      S.proNotice = PRO_MSG_EXPIRED;
    } else {
      S.pro = false;
      S.proInfo = null;
      S.proNotice = '';
    }
    syncProBody();
  }

  function loadPro() {
    applyProRecord(readProRecord());
  }

  /* 기간이 화면을 켜 둔 사이에 끝날 수 있으니 그릴 때마다 확인합니다.
     방금 만료됐으면 true 를 돌려 주어 바깥에서 안내를 띄울 수 있게 합니다. */
  function proCheck() {
    if (!S.pro || !S.proInfo || !proIsExpired(S.proInfo)) return false;
    applyProRecord(S.proInfo);
    return true;
  }

  /* 화면 맨 위 배너 — PRO면 남은 기간, 기간이 끝났으면 새 이용권 안내 */
  function proBannerHtml() {
    if (S.pro) return proStatusHtml();
    if (S.proNotice) return '<p class="pro-notice" role="alert">' + esc(S.proNotice) + '</p>';
    return '';
  }

  /* 남은 기간 표시 — "PRO 이용 중 (남은 기간: D-90)" */
  function proStatusHtml() {
    if (!S.pro) return '';
    var line = '<b>PRO</b> 이용 중 (남은 기간: D-' + proDaysLeft(S.proInfo) + ')';
    return '<p class="pro-status" role="status">' + line + '</p>';
  }

  /* 코드 정규화 — 앞뒤·중간 공백 제거, 대문자 (예: " sg-abcd-efgh " → "SG-ABCD-EFGH") */
  function normCode(v) {
    return String(v === undefined || v === null ? '' : v).replace(/\s+/g, '').toUpperCase();
  }

  /* 이 브라우저에서 이미 등록한 코드 해시 — 기간이 끝난 뒤 같은 코드를 다시 넣어
     90일을 또 받는 일을 막습니다. 연장은 새 코드로만 됩니다. */
  function usedCodes() {
    var raw = safeGet(PRO_USED_KEY);
    var o = null;
    try { o = raw ? JSON.parse(raw) : null; } catch (e) { o = null; }
    return (o && typeof o === 'object') ? o : {};
  }

  function codeAlreadyUsed(hex) {
    return !!usedCodes()[hex];
  }

  function markCodeUsed(hex, at) {
    var o = usedCodes();
    if (o[hex]) return false;
    o[hex] = at;
    safeSet(PRO_USED_KEY, JSON.stringify(o));
    return true;
  }

  function utf8Bytes(str) {
    var out = [], i, c, c2, cp;
    for (i = 0; i < str.length; i++) {
      c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xC0 | (c >> 6), 0x80 | (c & 63));
      else if (c >= 0xD800 && c <= 0xDBFF && i + 1 < str.length &&
               (c2 = str.charCodeAt(i + 1)) >= 0xDC00 && c2 <= 0xDFFF) {
        cp = 0x10000 + ((c - 0xD800) << 10) + (c2 - 0xDC00);
        out.push(0xF0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
        i++;
      } else {
        out.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      }
    }
    return out;
  }

  /* crypto.subtle을 못 쓰는 환경(비보안 컨텍스트)을 위한 SHA-256 대체 구현 */
  var K256 = [
    0x428A2F98, 0x71374491, 0xB5C0FBCF, 0xE9B5DBA5, 0x3956C25B, 0x59F111F1, 0x923F82A4, 0xAB1C5ED5,
    0xD807AA98, 0x12835B01, 0x243185BE, 0x550C7DC3, 0x72BE5D74, 0x80DEB1FE, 0x9BDC06A7, 0xC19BF174,
    0xE49B69C1, 0xEFBE4786, 0x0FC19DC6, 0x240CA1CC, 0x2DE92C6F, 0x4A7484AA, 0x5CB0A9DC, 0x76F988DA,
    0x983E5152, 0xA831C66D, 0xB00327C8, 0xBF597FC7, 0xC6E00BF3, 0xD5A79147, 0x06CA6351, 0x14292967,
    0x27B70A85, 0x2E1B2138, 0x4D2C6DFC, 0x53380D13, 0x650A7354, 0x766A0ABB, 0x81C2C92E, 0x92722C85,
    0xA2BFE8A1, 0xA81A664B, 0xC24B8B70, 0xC76C51A3, 0xD192E819, 0xD6990624, 0xF40E3585, 0x106AA070,
    0x19A4C116, 0x1E376C08, 0x2748774C, 0x34B0BCB5, 0x391C0CB3, 0x4ED8AA4A, 0x5B9CCA4F, 0x682E6FF3,
    0x748F82EE, 0x78A5636F, 0x84C87814, 0x8CC70208, 0x90BEFFFA, 0xA4506CEB, 0xBEF9A3F7, 0xC67178F2
  ];

  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }

  function sha256Fallback(bytes) {
    var H = [0x6A09E667, 0xBB67AE85, 0x3C6EF372, 0xA54FF53A, 0x510E527F, 0x9B05688C, 0x1F83D9AB, 0x5BE0CD19];
    var msg = bytes.slice();
    var len = msg.length;
    msg.push(0x80);
    while (msg.length % 64 !== 56) msg.push(0);
    var bits = len * 8;
    var hi = Math.floor(bits / 4294967296) >>> 0;
    var lo = bits >>> 0;
    msg.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
    msg.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);

    var w = new Array(64), i, t, a, b, c, d, e, f, g, h, s0, s1, t1, t2, ch, maj;
    for (i = 0; i < msg.length; i += 64) {
      for (t = 0; t < 16; t++) {
        w[t] = (msg[i + t * 4] << 24) | (msg[i + t * 4 + 1] << 16) |
               (msg[i + t * 4 + 2] << 8) | msg[i + t * 4 + 3];
      }
      for (t = 16; t < 64; t++) {
        s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      a = H[0]; b = H[1]; c = H[2]; d = H[3];
      e = H[4]; f = H[5]; g = H[6]; h = H[7];
      for (t = 0; t < 64; t++) {
        s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        ch = (e & f) ^ (~e & g);
        t1 = (h + s1 + ch + K256[t] + w[t]) | 0;
        s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        maj = (a & b) ^ (a & c) ^ (b & c);
        t2 = (s0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0;
        d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0;
      H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0;
      H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var hex = '';
    for (i = 0; i < 8; i++) hex += ('00000000' + (H[i] >>> 0).toString(16)).slice(-8);
    return hex;
  }

  function sha256Hex(str) {
    var bytes = utf8Bytes(str);
    var subtle = (typeof crypto !== 'undefined' && crypto && crypto.subtle) ? crypto.subtle : null;
    if (subtle && typeof subtle.digest === 'function' && typeof Promise === 'function') {
      try {
        return subtle.digest('SHA-256', new Uint8Array(bytes)).then(function (buf) {
          var arr = new Uint8Array(buf), out = '';
          for (var i = 0; i < arr.length; i++) out += (arr[i] < 16 ? '0' : '') + arr[i].toString(16);
          return out;
        }, function () { return sha256Fallback(bytes); });
      } catch (e) { /* 아래 대체 구현으로 */ }
    }
    if (typeof Promise === 'function') return Promise.resolve(sha256Fallback(bytes));
    return { then: function (fn) { fn(sha256Fallback(bytes)); } };
  }

  function submitProCode() {
    var el = (typeof document !== 'undefined' && document.getElementById) ? document.getElementById('proCode') : null;
    var raw = (el && el.value !== undefined) ? el.value : S.proDraft;
    var code = normCode(raw);
    S.proDraft = raw || '';
    if (!code) {
      S.proMsg = '이용권 코드를 입력해 주세요.';
      S.proMsgType = 'err';
      render(true);
      return;
    }
    if (S.proBusy) return;
    S.proBusy = true;
    S.proMsg = '';
    S.proMsgType = '';
    render(true);

    function fail(msg) {
      S.proBusy = false;
      S.proMsg = msg;
      S.proMsgType = 'err';
      render(true);
      var box = (typeof document !== 'undefined' && document.getElementById) ? document.getElementById('proCode') : null;
      if (box && box.focus) { try { box.focus(); } catch (e) { /* ignore */ } }
    }

    sha256Hex(code).then(function (hex) {
      if (PRO_HASHES.indexOf(hex) === -1) {
        fail('코드가 맞지 않아요. 대소문자와 붙임표(-)를 확인하고 다시 입력해 주세요.');
        return;
      }
      /* 판매용 코드는 등록 시점부터 90일. */
      var startedAt = nowMs();
      if (codeAlreadyUsed(hex)) {
        fail('이미 이 기기에서 사용한 코드예요. 기간이 끝난 뒤에는 새 이용권 코드로 등록해 주세요.');
        return;
      }
      var rec = { v: 1, m: 'term', a: startedAt, e: startedAt + PRO_TERM_MS };
      var kept = safeSet(PRO_KEY, JSON.stringify(rec));
      markCodeUsed(hex, startedAt);
      applyUnlocked(rec, kept,
        kept ? 'PRO 3개월 이용권이 열렸어요 · 남은 기간 D-' + PRO_TERM_DAYS
             : 'PRO 3개월 이용권이 열렸어요 · 이 브라우저에는 저장하지 못했어요');
    }, function () {
      fail('코드를 확인하지 못했어요. 잠시 뒤 다시 시도해 주세요.');
    });
  }

  function proBenefitsHtml(tab) {
    return '<ul class="pro-list">' + PRO_FEATURES.map(function (f) {
      var on = f.tab === tab;
      return '<li class="pro-li' + (on ? ' on' : '') + '">' +
        '<span class="pro-ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + PRO_ICONS[f.tab] + '</svg></span>' +
        '<span class="pro-tx"><b>' + esc(f.title) + '</b><span>' + esc(f.body) + '</span>' +
        (on ? '<em>지금 누른 화면</em>' : '') + '</span></li>';
    }).join('') + '</ul>';
  }

  /* 잠긴 탭을 누르면 열리는 PRO 이용권 안내 + 코드 입력 화면 */
  function viewLock(tab) {
    var title = (UI.proTitles && UI.proTitles[tab]) || 'PRO 이용권';
    var isQuiz = tab === 'quiz';
    var out = [];

    out.push('<header class="mast small">' +
      mastTop() +
      '<h1 class="mast-h">' + esc(title) + ' <span class="pro-chip">PRO</span></h1>' +
      '<p class="mast-p">' + (isQuiz ? '이 고민은 PRO 이용권으로 열려요.' : '이 화면은 PRO 이용권으로 열려요.') + '</p>' +
      '</header>');

    if (S.proNotice) {
      out.push('<p class="pro-notice" role="alert">' + esc(S.proNotice) + '</p>');
    }

    if (S.lockHint === 'save') {
      out.push('<p class="lock-hint">고민 결과를 내 기록에 남기려면 PRO 이용권이 필요해요. 코드를 등록하면 저장한 기록을 달력에서 볼 수 있어요.</p>');
    }
    if (isQuiz) {
      out.push('<p class="lock-hint">' +
        (S.lockConcern ? '‘' + esc(S.lockConcern) + '’ 고민은 ' : '') +
        'PRO 이용권으로 열려요. 무료로는 여드름·흔적 3가지 고민을 볼 수 있어요.</p>');
    }

    /* 이미 이 브라우저에 쌓아 둔 기록·제품이 있으면 이어서 볼 수 있다고 알려 줍니다 */
    if (tab === 'log' && allLogs().length) {
      out.push('<p class="lock-hint">이 브라우저에 저장해 둔 기록이 ' + allLogs().length +
        '일 있어요. 코드를 등록하면 그대로 이어서 볼 수 있어요.</p>');
    }
    if (tab === 'kit' && kitOwned().length) {
      out.push('<p class="lock-hint">이 브라우저 제품함에 담아 둔 제품이 ' + kitOwned().length +
        '개 있어요. 코드를 등록하면 그대로 이어서 쓸 수 있어요.</p>');
    }

    out.push('<section class="lock" aria-label="PRO 이용권 안내">');
    out.push('<span class="lock-badge">' + LOCKV + '</span>');
    out.push('<span class="lock-k">PRO ACCESS</span>');
    out.push('<h2 class="lock-h">' + (S.proNotice ? '새 이용권을 입력해 주세요' : 'PRO 이용권으로 열려요') + '</h2>');
    out.push('<p class="lock-p">코드를 등록하면 이 기기에서 3개월(90일) 동안 열려 있어요.</p>');
    out.push(proBenefitsHtml(tab));

    out.push('<div class="pro-code">' +
      '<label class="pro-code-k" for="proCode">이용권 코드</label>' +
      '<div class="pro-code-row">' +
      '<input id="proCode" class="pro-input" type="text" inputmode="text" autocapitalize="characters"' +
      ' autocomplete="off" autocorrect="off" spellcheck="false" maxlength="24"' +
      ' placeholder="SG-XXXX-XXXX" aria-label="이용권 코드" value="' + esc(S.proDraft) + '">' +
      '<button type="button" class="btn solid pro-submit" data-act="pro-unlock"' +
      (S.proBusy ? ' disabled' : '') + '>' + (S.proBusy ? '확인 중' : '확인') + '</button>' +
      '</div>' +
      '<p class="pro-msg' + (S.proMsgType === 'err' ? ' err' : '') + '" id="proMsg" role="status">' +
      esc(S.proMsg) + '</p>' +
      '</div>');

    out.push('<p class="pro-term">이용 기간: 3개월(90일) · 코드 1개</p>');

    out.push('<div class="pro-buy">');
    if (playReady()) {
      /* Play 결제가 가능한 앱(TWA)에서만 — 구글 폼 링크는 아래로 내린다. */
      var playPrice = playPriceText();
      out.push('<p class="pro-price">' +
        (playPrice ? '<b>' + esc(playPrice) + '</b>' : '') +
        '<span>3개월(90일) · Google Play</span></p>');
      out.push('<button type="button" class="btn solid pro-buy-btn play-buy" data-act="play-buy"' +
        (S.playBusy ? ' disabled aria-busy="true"' : '') + '>Google Play로 결제' +
        (playPrice ? ' · ' + esc(playPrice) : '') + '</button>');
      out.push('<p class="play-note">' + PLAY_REFUND_NOTE + '</p>');
      if (S.playMsg) {
        out.push('<p class="pro-msg err" role="status">' + esc(S.playMsg) + '</p>');
      }
      if (PRO_BUY_URL) {
        out.push('<a class="btn solid pro-buy-btn pro-buy-alt" href="' + esc(PRO_BUY_URL) + '" target="_blank" rel="noopener">PRO 이용권 구매 (3개월 · 오픈 특가 ' + UI.proPrice + ')</a>');
      }
    } else if (PRO_BUY_URL) {
      out.push('<p class="pro-price"><s>' + esc(UI.proListPrice) + '</s>' +
        '<b>오픈 특가 ' + esc(UI.proPrice) + '</b><span>3개월(90일)</span></p>');
      out.push('<a class="btn solid pro-buy-btn" href="' + esc(PRO_BUY_URL) + '" target="_blank" rel="noopener">PRO 이용권 구매 (3개월 · 오픈 특가 ' + UI.proPrice + ')</a>');
    } else {
      out.push('<p class="pro-buy-t">판매 페이지 준비 중</p>' +
        '<p class="pro-buy-p">코드가 있다면 위에 입력해 주세요. 이용권 문의는 인스타그램 ' +
        '<a class="pro-buy-a" href="' + esc(PRO_CONTACT_URL) + '" target="_blank" rel="noopener">' +
        esc(PRO_CONTACT_NAME) + '</a> DM으로 주세요.</p>');
    }
    out.push('</div>');

    out.push('<button type="button" class="pro-back" data-act="go-free">무료 고민 질문으로 돌아가기</button>');
    out.push('<p class="foot-note">여드름·흔적 3가지 고민 질문과 연고·성분표는 무료로 쓸 수 있어요. 코드는 이 브라우저에만 저장되니 기기를 바꾸거나 3개월(90일)이 지나면 다시 입력해 주세요.</p>');
    out.push(legalLinksHtml('pro-legal'));
    out.push('</section>');
    return '<div class="view">' + out.join('') + '</div>';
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

  /* ---------------- 내 기록 달력 ---------------- */

  /* 증상 → 이모티콘. 달력 칸·범례·선택한 날 카드가 같은 규칙을 씁니다. */
  var SYM = {
    blackhead: '🔍', red: '🔴', pus: '🔴', mild: '🔴', redness: '🔴',
    open: '🩹', healed: '🩹',
    pie: '✨', mark: '✨',
    dry: '💧', 'flake-oil': '💧', 'flake-dry': '💧', 'flake-dull': '💧',
    'dry-watery': '💧', 'dry-tight': '💧', 'dry-lift': '💧', 'dry-red': '💧',
    burn: '🌡️', barrier: '🌡️', flush: '🌡️',
    'heat-sun': '🌡️', 'heat-flush': '🌡️', 'heat-inflamed': '🌡️',
    'itch-follicle': '🌿', 'itch-dry': '🌿', 'itch-contact': '🌿',
    'cd-face': '🌿', 'cd-metal': '🌿', 'cd-hand': '🌿', 'cd-urgent': '🚨',
    'foll-shave': '🔴', 'foll-body': '🔴', 'foll-boil': '🚨', 'nodule': '🚨',
    'pore-oily': '🔍', 'pore-loose': '🔍', 'comedo-black': '🔍', 'comedo-white': '🔍',
    'wrinkle-dry': '🔍', 'wrinkle-lift': '🔍', 'pore-hair': '🔍', 'pore-hair-shave': '🔍',
    'scalp-dry': '🧴', 'scalp-oily': '🧴', 'scalp-bump': '🧴', 'scalp-folliculitis': '🧴',
    'kp-rough': '🧴', 'kp-red': '🧴', 'callus-thick': '🧴', 'heel-crack': '🧴',
    'eye-mgd': '💧', 'eye-lid': '💧',
    urgent: '🚨'
  };

  /* 새 상태 id가 늘어도 달력이 비지 않도록 고민 묶음별 기본값 */
  var SYM_CAT = {
    acne: '🔴', flake: '💧', dry: '💧', sensitive: '🌡️', heat: '🌡️',
    itch: '🌿', pore: '🔍', comedo: '🔍', wrinkle: '🔍', scalp: '🧴', body: '🧴', eye: '💧',
    rash: '🌿'
  };

  var SYM_LEGEND = [
    ['🔴', '여드름·뾰루지'], ['🩹', '터진 상처'], ['✨', '자국·색소'],
    ['🌡️', '자극·열감'], ['💧', '건조·각질'], ['🌿', '가려움'],
    ['🔍', '모공·결'], ['🧴', '두피·바디'], ['🚨', '진료 먼저']
  ];

  var STATUS_LABEL = { ok: '좋음', sensitive: '민감', worse: '나빠짐', alert: '진료 필요' };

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

  /* 그날 루틴 체크가 하나라도 있으면 달력 칸 아래 점을 찍습니다 */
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
    if (LANG === 'en') return EN_MON_LONG[Number(p[1]) - 1] + ' ' + p[0];
    return p[0] + '년 ' + Number(p[1]) + '월';
  }

  /* 일요일 시작 7열 — 앞뒤 빈칸은 null */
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
    var label = fmtDate(date);
    label += names.length ? ' · ' + names.join(', ') : ' · 기록 없음';
    if (marked) label += ' · 루틴 체크';
    var inner = '<span class="cal-n">' + Number(date.slice(8, 10)) + '</span>' +
      '<span class="cal-e">' + shown.map(function (s) { return '<i>' + s + '</i>'; }).join('') +
      (syms.length > 2 ? '<b class="p2">+' + (syms.length - 2) + '</b>' : '') +
      (syms.length > 1 ? '<b class="p1">+' + (syms.length - 1) + '</b>' : '') + '</span>' +
      (marked ? '<span class="cal-rt" aria-hidden="true"></span>' : '');
    /* 아직 오지 않은 날은 고를 수 없음 (미리 루틴 체크가 쌓이지 않게) */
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
    var wk = ['일', '월', '화', '수', '목', '금', '토'];
    var out = [];
    out.push('<section class="cal" aria-label="기록 달력">');
    out.push('<div class="cal-top">' +
      '<button type="button" class="cal-nav" data-act="cal-prev" aria-label="이전 달">' + BACKV + '</button>' +
      '<span class="cal-m">' + monthLabel(m) + '</span>' +
      '<button type="button" class="cal-nav" data-act="cal-next" aria-label="다음 달"' +
      (canNext ? '' : ' disabled') + '>' + CHEV + '</button>' +
      '<button type="button" class="cal-today' + (sel === td ? ' on' : '') + '" data-act="cal-today">오늘</button>' +
      '</div>');
    out.push('<div class="cal-w">' + wk.map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div>');
    out.push('<div class="cal-grid">' + cells + '</div>');
    out.push('<div class="cal-leg">' + SYM_LEGEND.map(function (l) {
      return '<span><em>' + l[0] + '</em>' + l[1] + '</span>';
    }).join('') + '</div>');
    out.push('</section>');
    return out.join('');
  }

  /* 그날 실제로 체크한 루틴 — 문장 한 줄씩 */
  function rtLineHtml(date) {
    var rt = routineForDate(date);
    var sum = rtSummary(date);
    var am = [], pm = [], i;
    for (i = 0; i < rt.am.length; i++) if (rtDone(date, 'am', rt.am[i])) am.push(rt.am[i]);
    for (i = 0; i < rt.pm.length; i++) if (rtDone(date, 'pm', rt.pm[i])) pm.push(rt.pm[i]);
    if (!am.length && !pm.length && !sum.hc.n) return '<p class="d-none">아직 루틴 체크가 없어요.</p>';
    var out = [];
    if (am.length) out.push('<div class="d-line"><b>아침</b>' + am.map(esc).join(' · ') + '</div>');
    if (pm.length) out.push('<div class="d-line"><b>저녁</b>' + pm.map(esc).join(' · ') + '</div>');
    if (sum.hc.n) out.push('<div class="d-line"><b>홈케어</b>' + sum.hc.n + '/' + sum.hc.total + '</div>');
    return out.join('');
  }

  /* 그날 증상에 맞는 케어 + 제품함 매칭 (이미 바른 연고는 빼고) */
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
      var careLabel = '이 고민엔 이걸 발라요';
      for (var e = 0; e < ids.length; e++) {
        var er = resultById(ids[e]);
        if (er && er.kind === 'eye') { careLabel = '이 고민엔 이렇게 케어해요'; break; }
      }
      out.push('<div class="t-label">' + careLabel + '</div>' +
        '<ul class="d-list">' + care.slice(0, 2).map(function (c) {
          return '<li><b>' + esc(c.name) + '</b>' + (c.dose ? '<span>' + esc(c.dose) + '</span>' : '') + '</li>';
        }).join('') + '</ul>');
    }
    var hits = kitMatchProducts(ids.map(function (id) { return { id: id }; }));
    if (hits.length) {
      var names = unique(hits.map(function (h) { return h.p.name; }));
      out.push('<div class="t-label">제품함에 있어요</div>' +
        '<p class="d-kit">' + names.slice(0, 3).map(esc).join(' · ') + '</p>');
    }
    return out.join('');
  }

  function ointName(id) {
    for (var i = 0; i < OINTMENTS.length; i++) if (OINTMENTS[i].id === id) return OINTMENTS[i].name;
    return id;
  }

  /* 달력에서 고른 날의 기록 — 오늘이면 바로 체크, 지난 날이면 읽기 */
  function dayCardHtml(date) {
    var rec = recordOn(date);
    var ids = stateIds(rec);
    var ong = rec ? (rec.ointments || []) : [];
    var isToday = date === todayISO();
    var status = rec ? (rec.status || 'ok') : '';
    var out = [];

    out.push('<section class="today dayrec' + (isToday ? '' : ' past') + '" aria-label="' +
      (isToday ? '오늘 체크' : fmtShort(date) + ' 기록') + '">');
    out.push('<div class="t-head"><h2>' + (isToday ? '오늘 체크' : fmtShort(date) + ' 체크') + '</h2>' +
      (isToday
        ? '<span class="t-saved' + (ids.length || ong.length ? ' on' : '') + '">' +
          (ids.length || ong.length ? '저장됨' : '탭하면 바로 저장돼요') + '</span>'
        : (rec ? '<span class="d-badge s-' + esc(status) + '">' + esc(STATUS_LABEL[status] || '기록') + '</span>'
               : '<span class="d-badge">기록 없음</span>')) +
      '</div>');
    out.push('<p class="t-sub">' + dateWithDay(date) +
      (isToday ? '<em>오늘</em>' : '<em class="past">지난 기록</em>') + '</p>');

    if (isToday) {
      var chipIds = LOG_STATES.slice();
      for (var c = 0; c < ids.length; c++) if (chipIds.indexOf(ids[c]) === -1) chipIds.push(ids[c]);
      out.push('<div class="t-label">오늘 신경 쓰이는 것 <em>(여러 개 가능)</em></div>');
      out.push('<div class="chips">' + chipIds.map(function (id) {
        var s = stateById(id);
        if (!s) return '';
        var on = ids.indexOf(id) > -1;
        return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-act="log-state" data-val="' + esc(id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(s.short) + '</button>';
      }).join('') + '</div>');
      out.push('<div class="t-label">오늘 바른 연고</div>');
      out.push('<div class="checks">' + OINTMENTS.map(function (o) {
        var on = ong.indexOf(o.id) > -1;
        return '<button type="button" class="chk' + (on ? ' on' : '') + '" data-act="log-ong" data-val="' + esc(o.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          '<span class="box">' + (on ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>' : '') + '</span>' +
          '<span class="chk-name">' + esc(o.name) + '</span></button>';
      }).join('') + '</div>');
    } else {
      out.push('<div class="t-label">이 날의 증상</div>');
      if (ids.length) {
        out.push('<div class="d-pills">' + ids.map(function (id) {
          var s = stateById(id);
          return '<span class="d-pill"><em>' + symOf(id) + '</em>' + esc(s ? s.short : id) + '</span>';
        }).join('') + '</div>');
      } else {
        out.push('<p class="d-none">이 날은 아직 기록이 없어요. 아래 루틴 체크로 바른 것만 남길 수 있어요.</p>');
      }
      if (ong.length) {
        out.push('<div class="t-label">바른 연고</div>');
        out.push('<ul class="d-list">' + ong.map(function (id) {
          return '<li><b>' + esc(ointName(id)) + '</b></li>';
        }).join('') + '</ul>');
      }
    }

    out.push('<div class="t-label">' + (isToday ? '오늘 바른 루틴' : '바른 루틴') + '</div>');
    out.push('<div class="d-rt">' + rtLineHtml(date) + '</div>');

    out.push(dayCareHtml(ids, ong));

    if (rec && rec.src === 'analysis') out.push('<p class="d-src">고민 질문에서 저장한 기록이에요.</p>');
    if (!isToday) out.push('<button type="button" class="d-go" data-act="cal-today">오늘 기록하기</button>');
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
    if (!dates.length) return '<p class="empty">아직 기록이 없어요. 오늘 하나만 눌러 보세요.</p>';
    return '<section class="recent"><h2 class="recent-h">최근 기록</h2><div class="rows">' +
      dates.map(function (d) {
        var r = logMap[d] || null;
        var ids = stateIds(r);
        var st = ids.length ? stateById(ids[0]) : null;
        var label = st ? st.name : (r && r.memo ? r.memo.slice(0, 24) : '루틴만 체크');
        if (ids.length > 1) label += ' 외 ' + (ids.length - 1);
        var extra = r && r.ointments && r.ointments.length ? '연고 ' + r.ointments.length : '';
        var sum = rtSummary(d);
        return '<div class="row row-go" data-act="cal-day" data-val="' + d + '">' +
          '<div class="row-main">' +
          '<span class="row-d">' + fmtShort(d) + '<i>' + weekdayShort(d) + '</i></span>' +
          '<span class="row-s">' + (st ? '<em class="row-e">' + symOf(ids[0]) + '</em>' : '') + esc(label) + '</span>' +
          (extra ? '<span class="row-x">' + esc(extra) + '</span>' : '') +
          '</div>' +
          (sum.text ? '<div class="row-r"><span class="row-rk">루틴</span>' + esc(sum.text) + '</div>' : '') +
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
        '<span class="rt-n">' + (full ? '완료' : cnt.n + '/' + cnt.total) + '</span></div>' +
        '<ul class="rt-list">' + lis + '</ul></div>';
    }

    out.push('<section class="rt" aria-label="루틴 홈케어 체크">');
    out.push('<div class="rt-top">' +
      '<button type="button" class="rt-arrow" data-act="rt-prev"' +
      (date > oldest ? '' : ' disabled') + ' aria-label="이전 날">' + BACKV + '</button>' +
      '<span class="rt-day">' + fmtShort(date) + ' <i>' + weekdayShort(date) + '</i>' +
      (isToday ? '<em>오늘</em>' : '<em class="past">지난 날</em>') + '</span>' +
      '<button type="button" class="rt-arrow" data-act="rt-next"' +
      (isToday ? ' disabled' : '') + ' aria-label="다음 날">' + CHEV + '</button>' +
      '</div>');
    out.push(grp('am', (isToday ? '오늘 ' : '') + '아침 루틴', rt.am, sum.am));
    out.push(grp('pm', (isToday ? '오늘 ' : '') + '저녁 루틴', rt.pm, sum.pm));
    out.push(grp('hc', '매일 지키는 홈케어 5', hc, sum.hc));
    if (rt.base) out.push('<p class="rt-note">고민 결과를 저장하면 그 고민에 맞춘 루틴으로 바뀌어요.</p>');
    else if (rt.note) out.push('<p class="rt-note">' + esc(rt.note) + '</p>');
    out.push('</section>');
    return out.join('');
  }

  /* 내 캐릭터 고르기 — 내 기록 탭의 '내 캐릭터'에서 들어옵니다 */
  function avCellHtml(id) {
    var on = avatarId() === id;
    return '<button type="button" class="avc' + (on ? ' on' : '') + '" data-act="avatar-pick" data-val="' + esc(id) + '"' +
      ' aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(avatarName(id)) + '">' +
      '<span class="avc-box">' + mascotOf(id, '', null, true) + '</span>' +
      '<span class="avc-n">' + esc(avatarName(id)) + '</span>' +
      (on ? '<span class="avc-ck" aria-hidden="true">' + CHECKV + '</span>' : '') +
      '</button>';
  }

  /* 고르기 화면 맨 위 — 내 사진으로 만들기 (사진은 이 기기 안에서만 처리) */
  function photoCardHtml() {
    var url = photoUrl(), size = photoSize(), out = [], sizes, i;
    out.push('<section class="avphoto" aria-label="내 사진으로 만들기">');
    out.push('<div class="avphoto-h"><span class="avphoto-i" aria-hidden="true">📷</span>' +
      '<b>내 사진으로 만들기</b></div>');
    out.push('<p class="avphoto-p">사진을 올리면 가운데를 정사각으로 잘라 도트 캐릭터로 그려요. ' +
      '눈·입은 사진 그대로 두고 색만 앱 톤으로 줄여요.</p>');
    out.push('<div class="avphoto-row">');
    out.push('<label class="avphoto-btn"><span>' + (url ? '다른 사진으로 바꾸기' : '사진 올리기') + '</span>' +
      '<input type="file" id="avPhotoIn" accept="image/*" aria-label="사진 고르기"></label>');
    if (url) out.push('<button type="button" class="avphoto-del" data-act="photo-remove">사진 지우기</button>');
    out.push('</div>');
    /* 픽셀 굵기 3단계 */
    sizes = [[24, '굵게'], [32, '보통'], [40, '섬세']];
    out.push('<div class="avphoto-sizes" role="group" aria-label="픽셀 굵기">');
    out.push('<span class="avphoto-sz-l">픽셀 굵기</span>');
    for (i = 0; i < sizes.length; i++) {
      out.push('<button type="button" class="avphoto-sz' + (size === sizes[i][0] ? ' on' : '') +
        '" data-act="photo-size" data-val="' + sizes[i][0] + '" aria-pressed="' +
        (size === sizes[i][0] ? 'true' : 'false') + '">' + sizes[i][1] + '</button>');
    }
    out.push('</div>');
    if (S.photoBusy) out.push('<p class="avphoto-msg" role="status">사진을 픽셀로 바꾸는 중이에요…</p>');
    else if (S.photoErr) out.push('<p class="avphoto-msg err" role="status">' + esc(S.photoErr) + '</p>');
    out.push('<p class="avphoto-fine">사진은 이 기기에서만 처리되고 어디로도 전송되지 않아요</p>');
    out.push('</section>');
    return out.join('');
  }

  function viewAvatars() {
    var out = [];
    out.push('<header class="mast small">' +
      mastTop() +
      '<h1 class="mast-h">내 캐릭터</h1>' +
      '<p class="mast-p">헤더 · 시작 카드 · 완료 배너에 함께 쓰여요</p>' +
      '</header>');
    out.push(photoCardHtml());
    out.push('<section class="avpick" aria-label="내 캐릭터">');
    out.push('<p class="avpick-p">마음에 드는 캐릭터를 누르면 바로 바뀌어요. 13가지 모두 무료예요.</p>');
    out.push('<div class="avg">');
    if (photoUrl()) out.push(avCellHtml(PH_ID));   /* 사진 아바타는 맨 앞 칸 */
    out.push(avCellHtml('isol'));
    for (var i = 0; i < AVATARS.length; i++) out.push(avCellHtml(AVATARS[i].id));
    out.push('</div>');
    out.push('</section>');
    out.push('<button type="button" class="pro-back" data-act="avatar-back">돌아가기</button>');
    out.push(privacyNote());
    return '<div class="view">' + out.join('') + '</div>';
  }

  /* 내 기록 탭 상단의 '내 캐릭터' 줄 */
  function avatarRowHtml() {
    var cur = avatarId();
    return '<section class="avrow" aria-label="내 캐릭터">' +
      '<div class="avrow-l">' + mascotOf(cur, 'avrow-m', null, true) +
      '<span class="avrow-t"><b>내 캐릭터</b><em>' + esc(avatarName(cur)) + '</em></span></div>' +
      '<button type="button" class="avrow-go" data-act="avatar-open">바꾸기</button>' +
      '</section>';
  }

  function viewLog() {
    var logs = allLogs();
    var out = [];

    out.push('<header class="mast small">' +
      mastTop() +
      '<h1 class="mast-h">내 기록</h1>' +
      '<p class="mast-p">' + dateWithDay(todayISO()) + '</p>' +
      '</header>');

    out.push(proBannerHtml());
    out.push(avatarRowHtml());

    /* 달력에서 날을 고르면 그 날 카드와 루틴 체크리스트가 따라갑니다 */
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
    if (S.avatarPick) return viewAvatars();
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
    var miss = [];
    app.innerHTML = trHtml(viewHtml(), miss);
    for (var mi = 0; mi < miss.length; mi++) TR_MISSING[miss[mi]] = true;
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
      /* 잠긴 탭은 화면 읽기 프로그램에도 PRO 이용권이 필요하다고 알립니다 */
      if (t === 'kit' || t === 'log') {
        var label = (UI.proTitles && UI.proTitles[t]) || t;
        tabs[i].setAttribute('aria-label', S.pro ? label : label + UI.proRequiredSuffix);
      }
    }
  }

  function showToast(msg) {
    var el = typeof document !== 'undefined' ? document.getElementById('toast') : null;
    if (!el) return;
    el.textContent = trHtml(msg);
    el.className = 'toast show';
    if (typeof setTimeout !== 'function') return;
    if (S.toastTimer && typeof clearTimeout === 'function') clearTimeout(S.toastTimer);
    S.toastTimer = setTimeout(function () { el.className = 'toast'; }, 2000);
  }

  function goTab(tab) {
    if (TABS.indexOf(tab) === -1) return;
    S.tab = tab;
    S.legal = '';
    S.avatarPick = false;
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

    if (act === 'lang') {
      setLang(val);
      return;
    }
    if (act === 'legal') {
      if (S.legal === val) return;
      S.legal = (val === 'privacy') ? 'privacy' : 'terms';
      render();
      return;
    }
    if (act === 'legal-back') {
      S.legal = '';
      render(true);
      return;
    }
    if (act === 'avatar-open') {
      if (S.avatarPick) return;
      S.avatarPick = true;
      render();
      return;
    }
    if (act === 'avatar-back') {
      S.avatarPick = false;
      render();
      return;
    }
    if (act === 'avatar-pick') {
      if (setAvatar(val)) {
        showToast(val === 'isol' ? '기본 캐릭터로 바꿨어요' : '캐릭터를 바꿨어요');
      }
      render(true);
      return;
    }
    if (act === 'photo-remove') {
      clearPhoto();
      render(true);
      showToast('사진을 지웠어요');
      return;
    }
    if (act === 'photo-size') {
      photoSetSize(val);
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
    if (act === 'play-buy') {
      playBuyPro();
      return;
    }
    if (act === 'go-free') {
      S.lockHint = '';
      goTab('pick');
      return;
    }
    if (act === 'save') {
      /* 무료 사용자는 내 기록(PRO)으로 안내 */
      if (!isPro()) {
        S.lockHint = 'save';
        goTab('log');
        showToast('내 기록은 PRO 이용권으로 열려요');
        return;
      }
      var ids = String(val || '').split(',').filter(function (x) { return !!x; });
      if (!ids.length) return;
      if (!saveToday({ states: ids })) { showToast('저장하지 못했어요'); return; }
      S.saved = ids;
      render();
      showToast('오늘 기록에 저장했어요');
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
      showToast('제품함에서 뺐어요');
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
      showToast(res.reason === 'storage' ? '저장하지 못했어요' : '제품 이름을 적어 주세요');
      return;
    }
    S.kitDraft = '';
    if (el) el.value = '';
    render();
    showToast(res.dup ? res.name + ' — 이미 제품함에 있어요' : res.name + ' 담았어요');
  }

  /* ---------------- boot ---------------- */

  function onInput(e) {
    var t = e && e.target;
    if (t && t.id === 'kitNew') S.kitDraft = t.value || '';
    if (t && t.id === 'proCode') S.proDraft = t.value || '';
  }

  /* 사진 파일 선택 — input[type=file] 은 화면을 다시 그려도 같은 #app 안에 있어 여기서 받습니다 */
  function onChange(e) {
    var t = e && e.target;
    if (t && t.id === 'avPhotoIn' && t.files && t.files.length) photoLoad(t.files[0]);
  }

  function onDragOver(e) {
    if (!S.avatarPick) return;
    if (e && e.preventDefault) e.preventDefault();   /* 놓을 수 있게 */
  }

  function onDrop(e) {
    if (!S.avatarPick) return;
    if (e && e.preventDefault) e.preventDefault();
    var dt = e && e.dataTransfer;
    if (dt && dt.files && dt.files.length) photoLoad(dt.files[0]);
  }

  function onKey(e) {
    var t = e && e.target;
    if (!t) return;
    if (e.key === 'Enter' || e.keyCode === 13) {
      if (t.id === 'kitNew') addFromInput();
      else if (t.id === 'proCode') submitProCode();
      else if (t.getAttribute && t.getAttribute('data-act') === 'avatar-open') {
        S.avatarPick = true;
        render();
      }
    }
  }

  function init() {
    var app = appEl();
    if (app && !app.sgBound) {
      app.sgBound = true;
      app.addEventListener('click', onClick);
      app.addEventListener('input', onInput);
      app.addEventListener('change', onChange);
      app.addEventListener('dragover', onDragOver);
      app.addEventListener('drop', onDrop);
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
    useLang(pickLang());
    applyChrome();
    loadPro();
    /* Play 결제 감지 — 일반 브라우저에서는 아무 것도 바뀌지 않는다. */
    detectPlayBilling();
    var saved = null;
    try { saved = sessionStorage.getItem(TAB_KEY); } catch (e) { saved = null; }
    if (saved && TABS.indexOf(saved) > -1) S.tab = saved;
    /* 잠금 우회 진입(주소 해시) 가드 */
    guardEntry();
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('hashchange', function () {
        if (guardEntry()) { render(); return; }
        /* 잠금 화면을 띄워 둔 채 무료 해시로 옮겨 가면 원래 화면으로 */
        if (S.lockQuiz && S.lockHint !== 'save' && !hashLockedTarget()) {
          S.lockQuiz = false;
          S.lockConcern = '';
          S.lockConcernId = '';
          S.lockHint = '';
          render();
        }
      });
    }
    /* 3개월 이용권은 화면을 켜 둔 사이에도 만료될 수 있어 주기적으로 다시 확인합니다. */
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
    i18n: {
      lang: function () { return LANG; },
      setLang: setLang,
      pick: pickLang,
      missing: function () { var out = []; for (var k in TR_MISSING) if (TR_MISSING.hasOwnProperty(k)) out.push(k); return out; },
      translate: function (s) { return trHtml(s); },
      ui: function () { return UI; },
      hasData: function (lang) { return !!(ISG && ISG[lang]); }
    },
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
      fallbackSha: function (s) { return sha256Fallback(utf8Bytes(s)); },
      buyUrl: PRO_BUY_URL,
      key: PRO_KEY,
      termDays: PRO_TERM_DAYS,
      msgExpired: PRO_MSG_EXPIRED,
      record: readProRecord,
      daysLeft: function () { return proDaysLeft(S.proInfo); },
      check: proCheck,
      status: proStatusHtml,
      lock: viewLock,
      /* Google Play 인앱결제 — 검증용 창구 */
      play: {
        sku: PLAY_SKU,
        state: function () {
          return { checked: play.checked, supported: play.supported, hasService: !!play.service,
                   busy: S.playBusy, price: playPriceText(), details: play.details };
        },
        grant: playGrantPro,
        buy: playBuyPro
      }
    },
    shop: shopLinksForResult,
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
    view: { kit: viewKit, log: viewLog, avatars: viewAvatars },
    avatar: {
      key: AV_KEY,
      list: function () { return AVATARS.slice(); },
      current: avatarId,
      name: avatarName,
      pick: function (id) { setAvatar(id); render(); return avatarId(); },
      set: setAvatar,
      reset: function () { avStore = null; },
      svg: function (id) { var a = avatarById(id); return a ? avSvg(a) : ''; },
      html: function (cls) { return mascot(cls); },
      row: avatarRowHtml,
      /* 사진 → 픽셀 캐릭터 (검사·검수용 창구) */
      photo: {
        key: PH_KEY,
        id: PH_ID,
        sizes: PH_SIZES.slice(),
        size: photoSize,
        setSize: photoSetSize,
        tones: PH_TONES.slice(),
        plate: PH_PLATE,
        outline: PH_OUT,
        grid: phGrid,
        png: phPngUrl,
        build: phBuild,
        url: photoUrl,
        set: function (url) { var k = setPhoto(url); render(); return k; },
        clear: function () { clearPhoto(); render(); },
        fail: photoFail,
        reset: function () { phStore = null; },
        loaded: function () { return !!phImg; },
        html: photoCardHtml
      }
    },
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
