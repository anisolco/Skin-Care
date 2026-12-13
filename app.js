/* ANISOL SKIN GUIDE — 피부 고민 질문 (복수 선택 · 복합 해결책)
   Q1에서 1개 이상 고르고 → 고른 고민의 세부 질문 → 마지막에 복합 해결책. */

(function () {
  'use strict';

  var LOG_PREFIX = 'sg_log_';   /* 기존 버전과 같은 키 (호환 유지) */
  var KIT_PREFIX = 'sg_kit_';   /* 내 제품함 — 제품 하나에 키 하나 */
  var RT_PREFIX = 'sg_rt_';     /* 루틴 체크 — 날짜·구역·항목 하나에 키 하나 */
  var TAB_KEY = 'sg_tab';
  var TABS = ['pick', 'table', 'kit', 'log'];
  var PRO_PRICE = '12,900원';              /* 3개월(90일) 이용권 (2026-12-11 가격 변경) */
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
      CONFLICTS = [], MIX_RULES = [], OINTMENTS = [], OINT_RULES = [], OINT_TIPS = [], REVIEW_NOTE = '', CARE = [],
      HYDRATION = [], BARRIER = [], BRIGHT = [], WRINKLE = [], EXFOL = [], SOOTHE = [], ANTIOX = [],
      BANS = [], PRODUCTS = [], ACT_WORDS = [], CONFLICT_WARN = [], SHOP_NOTE = '', NAVER_NOTE = '', SHOP_LINKS = [], COSMETIC_PICKS = [], COMPARE = [],
      ROUTINE_BASE = { am: [], pm: [] }, SYNERGY = { title: '', groups: [] };
  var actsOf = null, guessActs = null, homeOf = null, productById = null, resultById = null, stateById = null;
  var AMAZON_TAG = 'anisolskin-20';   /* 아마존 어소시에이츠 태그 */

  var S = {
    tab: 'pick',
    picked: [],      /* 고른 Q1 고민 id (Q1 순서대로) */
    answers: {},     /* stepId -> optionId */
    idx: 0,          /* 지금 보는 세부 질문 index (queue 기준) */
    stage: 'q1',     /* 'q1' | 'ask' | 'result' */
    q1cat: '',       /* Q1에서 열어 둔 카테고리 id ('' = 다섯 카테고리 첫 화면) */
    saved: [],       /* 이번 고민 질문에서 오늘 기록에 저장한 결과 id들 */
    viewDate: '',    /* 달력·루틴 체크리스트에서 보고 있는 날짜 ('' = 오늘) */
    calM: '',        /* 달력에서 보고 있는 달 'YYYY-MM' ('' = 이번 달) */
    logEdit: '',     /* 내 기록 — 메모를 고치는 날짜 ('' = 없음) */
    logDel: '',      /* 내 기록 — 지우기 확인 중인 날짜 ('' = 없음) */
    kitDraft: '',    /* 제품함 직접 추가 입력 초안 */
    hyd: '',         /* 펼친 보습 성분 id ('' = 모두 접힘) */
    bar: '',         /* 펼친 장벽 성분 id ('' = 모두 접힘) */
    bri: '',         /* 펼친 미백 성분 id ('' = 모두 접힘) */
    wr: '',          /* 펼친 주름·탄력 성분 id ('' = 모두 접힘) */
    ex: '',          /* 펼친 각질·모공 성분 id ('' = 모두 접힘) */
    so: '',          /* 펼친 진정·민감 성분 id ('' = 모두 접힘) */
    ao: '',          /* 펼친 항산화·보호 성분 id ('' = 모두 접힘) */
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
    proPage: false,  /* 무료 체험 중에도 열 수 있는 PRO 이용권 안내(코드 등록·구매) 화면 */
    prompt: false,   /* 2분 맘보기 뒤 72시간 시작 확인 시트 */
    promptOff: false,/* 이번 화면에서 확인 시트를 닫았는지 */
    freeState: '',   /* 배너 상태('preview' | 'trial' | 'idle' | 'ended' | 'pro') — 바뀔 때만 다시 그림 */
    legal: '',       /* 이용약관·개인정보 처리방침 화면 ('terms' | 'privacy' | '') */
    panel: false,    /* 맞춤 보기(글자 크기·컬러 테마) 시트를 연 상태 */
    mycKey: '',      /* 방금 담은 내 고민 조합 (같은 조합은 다시 저장하지 않음) */
    ing: false,      /* 오늘의 성분 — 자세히 보기 펼침 */
    lvDraft: null,   /* 오늘 기록 네 항목 입력 초안 (null = 저장 값 그대로) */
    toastTimer: null
  };

  /* ---------------- 방문 통계 (GoatCounter) --------------
     쿠키·개인 식별자는 쓰지 않고 퍼널 단계 이름만 셉니다.
     광고 차단기·오프라인·count.js 미로드 상태에서도 오류 없이 넘어갑니다. */
  var TRACK_SEEN = {};
  var TRACK_VIEW = '';
  var TRACK_QUEUE = [];   /* count.js가 아직 안 왔을 때(느린 3G·광고차단기) 잠시 모아 두는 이벤트 */

  function track(ev, once) {
    try {
      if (!ev) return;
      if (once && TRACK_SEEN[ev]) return;
      TRACK_SEEN[ev] = true;
      var gc = (typeof window !== 'undefined') ? window.goatcounter : null;
      if (gc && typeof gc.count === 'function') {
        gc.count({ path: ev, title: ev, event: true });
      } else if (TRACK_QUEUE.length < 20) {
        TRACK_QUEUE.push(ev);
      }
    } catch (e) { /* 통계 실패는 앱 동작에 영향을 주지 않습니다 */ }
  }

  function flushTrack() {
    try {
      var gc = (typeof window !== 'undefined') ? window.goatcounter : null;
      if (!gc || typeof gc.count !== 'function') return;
      while (TRACK_QUEUE.length) {
        var ev = TRACK_QUEUE.shift();
        gc.count({ path: ev, title: ev, event: true });
      }
    } catch (e) { /* 그대로 두고 넘어갑니다 */ }
  }

  /* 지금 화면이 바뀔 때만 단계 이벤트를 보냅니다 (다시 그릴 때 중복 0). */
  function trackView() {
    var lock = !proOpen() && (S.lockQuiz || S.tab === 'kit' || S.tab === 'log');
    var key;
    if (S.legal) key = 'legal';
    else if (lock) key = 'lock';
    else if (S.tab === 'table') key = 'table';
    else if (S.stage === 'result') key = 'result';
    else if (S.stage === 'ask') key = 'ask';
    else key = 'q1';
    if (key === TRACK_VIEW) return;
    TRACK_VIEW = key;
    if (key === 'result') track(LANG === 'en' ? 'skin-result-en' : 'skin-result-ko');
    else if (key === 'lock') track('skin-pro-wall');
  }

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
    OINTMENTS = d.OINTMENTS; OINT_RULES = d.OINT_RULES; OINT_TIPS = d.OINT_TIPS || [];
    REVIEW_NOTE = d.REVIEW_NOTE; CARE = d.CARE;
    HYDRATION = d.HYDRATION; BARRIER = d.BARRIER; BRIGHT = d.BRIGHT; WRINKLE = d.WRINKLE;
    EXFOL = d.EXFOL; SOOTHE = d.SOOTHE; ANTIOX = d.ANTIOX; BANS = d.BANS; PRODUCTS = d.PRODUCTS;
    ACT_WORDS = d.ACT_WORDS; CONFLICT_WARN = d.CONFLICT_WARN; SHOP_NOTE = d.SHOP_NOTE; NAVER_NOTE = d.NAVER_NOTE || '';
    SHOP_LINKS = d.SHOP_LINKS; COSMETIC_PICKS = d.COSMETIC_PICKS || []; COMPARE = d.COMPARE || [];
    ROUTINE_BASE = d.ROUTINE_BASE; SYNERGY = d.SYNERGY || SYNERGY; CMP_INDEX = null;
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
    d.SHOP_LINKS = SHOP_LINKS; d.SHOP_NOTE = SHOP_NOTE; d.NAVER_NOTE = NAVER_NOTE; d.REVIEW_NOTE = REVIEW_NOTE;
    d.COMPARE = COMPARE;
    d.SYNERGY = SYNERGY;
    d.OINT_RULES = OINT_RULES; d.OINT_TIPS = OINT_TIPS; d.RED_FLAGS = RED_FLAGS;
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

  /* ---------------- 맞춤 보기 — 글자 크기 3단계 · 컬러 테마 4종 (2026-12-10) ----------------
     기기마다 따로 남는 설정이라 localStorage(sg_font · sg_theme)에 저장하고,
     화면은 html의 data-fs · data-theme 으로 바꿉니다. 저장 값이 없으면 예전처럼
     기기 다크 모드 설정을 그대로 따릅니다. */
  var FONT_KEY = 'sg_font';
  var THEME_KEY = 'sg_theme';
  var FONT_LEVELS = ['md', 'lg', 'xl'];
  var THEME_LEVELS = ['pink', 'cream', 'sage', 'dark'];
  var VIEW_FONT = 'md';
  var VIEW_THEME = '';
  var THEME_PAPER = { pink: '#FAF3F0', cream: '#FBF8F2', sage: '#F4F6F1', dark: '#241C20' };

  function readPref(key, allowed) {
    var v = null;
    try { v = localStorage.getItem(key); } catch (e) { v = null; }
    return (v && allowed.indexOf(v) > -1) ? v : '';
  }

  function systemDark() {
    try {
      return !!(window && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) { return false; }
  }

  /* 화면에 실제로 적용 중인 테마 — 저장 값이 없으면 기기 설정을 따릅니다 */
  function shownTheme() {
    return VIEW_THEME || (systemDark() ? 'dark' : 'pink');
  }

  function applyView() {
    if (typeof document === 'undefined' || !document.documentElement) return;
    var h = document.documentElement;
    if (VIEW_FONT && VIEW_FONT !== 'md') h.setAttribute('data-fs', VIEW_FONT);
    else h.removeAttribute('data-fs');
    if (VIEW_THEME) h.setAttribute('data-theme', VIEW_THEME);
    else h.removeAttribute('data-theme');
    /* 주소창 색 — 고른 테마의 종이색에 맞춥니다 (저장 값이 없으면 원래 값으로) */
    if (typeof document.querySelectorAll === 'function') {
      var metas = document.querySelectorAll('meta[name="theme-color"]');
      for (var i = 0; i < metas.length; i++) {
        var meta = metas[i];
        if (!meta.getAttribute('data-base')) meta.setAttribute('data-base', meta.getAttribute('content') || '');
        meta.setAttribute('content', VIEW_THEME ? (THEME_PAPER[VIEW_THEME] || '') : meta.getAttribute('data-base'));
      }
    }
  }

  function setViewFont(val) {
    if (FONT_LEVELS.indexOf(val) === -1) return;
    VIEW_FONT = val;
    safeSet(FONT_KEY, val);
    applyView();
    render(true);
  }

  function setViewTheme(val) {
    if (THEME_LEVELS.indexOf(val) === -1) return;
    VIEW_THEME = val;
    safeSet(THEME_KEY, val);
    applyView();
    render(true);
  }

  /* 헤더 오른쪽 — EN 칩 옆의 작은 'Aa' 버튼 */
  function viewSwitch() {
    var plain = (VIEW_FONT === 'md' || VIEW_FONT === '') && !VIEW_THEME;
    return '<button type="button" class="view-btn' + (plain ? '' : ' on') + '" data-act="panel"' +
      ' aria-label="보기 설정" title="보기 설정" aria-expanded="' + (S.panel ? 'true' : 'false') + '">' +
      '<span aria-hidden="true">Aa</span></button>';
  }

  /* 맞춤 보기 시트 — 글자 크기 3단계 + 컬러 테마 4종 */
  function viewPanel() {
    function fsBtn(val, label, cls) {
      var on = (VIEW_FONT || 'md') === val;
      return '<button type="button" class="vp-opt' + (on ? ' on' : '') + '" data-act="fs" data-val="' + val +
        '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="vp-a ' + cls + '" aria-hidden="true">A</span>' + label + '</button>';
    }
    function thBtn(val, label) {
      var on = shownTheme() === val;
      return '<button type="button" class="vp-theme' + (on ? ' on' : '') + '" data-act="theme" data-val="' + val +
        '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<i class="th-dot ' + (val === 'pink' ? '' : val) + '" aria-hidden="true"></i>' +
        '<span>' + label + '</span></button>';
    }
    return '<div class="vpanel-wrap">' +
      '<div class="vpanel-scrim" data-act="panel-close"></div>' +
      '<div class="vpanel" data-act="panel-keep" role="dialog" aria-modal="true" aria-label="보기 설정">' +
      '<div class="vpanel-h"><b>보기 설정</b>' +
      '<button type="button" class="vpanel-x" data-act="panel-close" aria-label="닫기">×</button></div>' +
      '<p class="vpanel-k">글자 크기</p>' +
      '<div class="vp-fs">' + fsBtn('md', '보통', 'vp-a-md') + fsBtn('lg', '크게', 'vp-a-lg') +
      fsBtn('xl', '아주 크게', 'vp-a-xl') + '</div>' +
      '<p class="vpanel-k">컬러 테마</p>' +
      '<div class="vp-th">' + thBtn('pink', '빈티지 핑크') + thBtn('cream', '크림 화이트') +
      thBtn('sage', '세이지 그린') + thBtn('dark', '다크 모드') + '</div>' +
      '<p class="vpanel-note">고른 설정은 이 기기에 저장돼요.</p>' +
      '</div></div>';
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
    /* 로고·이름을 눌러도 첫 화면으로 — 안쪽 화면에서 되돌아오기 쉽게 (2026-12-11) */
    var t = UI.tools || { homeAria: '첫 화면으로' };
    return '<div class="mast-top">' +
      '<button type="button" class="wmbtn" data-act="go-start" aria-label="' + esc(t.homeAria) + '">' +
      headIcon() + '<span class="wm">ANISOL SKIN GUIDE</span></button>' +
      '<span class="mast-sub">피부 고민 질문</span>' +
      viewSwitch() + langSwitch() + '</div>';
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
    syncProBody();      /* 영어는 잠금이 없으니 탭 자물쇠도 함께 감춥니다 */
    syncLangLocks();    /* 언어마다 다른 잠금을 그 언어의 방침에 맞춥니다 */
    if (!opts.keepSaved) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* 저장 못 해도 화면은 바뀝니다 */ }
    }
    applyChrome();
    if (!opts.keepUrl && typeof history !== 'undefined' && history.replaceState) {
      try { history.replaceState(null, '', langUrl(lang)); } catch (e) { /* file:// 등 */ }
    }
    if (changed || opts.force) render(true);
    if (lang === 'en') track('skin-en-visit', true);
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
      /* 2026-12-12 — 붉은기·건조함·각질·트러블 네 항목 (옛 기록엔 없는 칸이라 null) */
      levels: (o.levels && typeof o.levels === 'object') ? o.levels : null,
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


  /* ---------------- 다시 찾아오는 화면 (2026-12-12)

     홈은 '연속 기록 띠 → 오늘의 성분 → 어제와 비교 → 오늘 기록' 네 가지를 고민 질문 위에
     모아 보여 주고, 내 기록 탭은 같은 네 항목(붉은기·건조함·각질·트러블)을 직접 고칠 수 있게 합니다.
     새 저장소는 만들지 않고 기존 sg_log_d{날짜} 레코드에 levels 한 칸만 더합니다. 옛 기록처럼
     levels가 없으면 없는 값으로 보고, 화면도 아는 만큼만 말합니다(모르는 값을 지어내지 않습니다). */

  var LV_KEYS = ['red', 'dry', 'flake', 'acne'];     /* 붉은기 · 건조함 · 각질 1~3, 트러블은 개수 */
  var LV_ACNE_MAX = 4;                               /* 트러블 화면 값 0~4 (4 = 4개 이상) */

  var RC_FLAME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2c3 3.2 5.6 5.9 5.6 9.1a5.6 5.6 0 0 1-11.2 0c0-3.2 2.6-5.9 5.6-9.1z"/><path d="M12 12.4c1.4 1.4 2.2 2.5 2.2 3.6a2.2 2.2 0 0 1-4.4 0c0-1.1.8-2.2 2.2-3.6z"/></svg>';
  var RC_LEAF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1L5 10.2l5.1-1.9z"/><path d="M18.4 15.6l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9z"/></svg>';

  /* 화면 문구 — ISG_UI[언어].recap (i18n.js) */
  function rc(k) {
    var m = (UI && UI.recap) || null;
    if (m && m[k] !== undefined) return m[k];
    var d = (ISG_UI.ko && ISG_UI.ko.recap) || {};
    return d[k] !== undefined ? d[k] : '';
  }

  function lvName(k) { return rc('lv_' + k); }

  function lvFill(tpl, pairs) {   /* '{n}' '{name}' '{d}' '{t}' 자리를 채웁니다 */
    var out = String(tpl || '');
    for (var i = 0; i < pairs.length; i += 2) out = out.split('{' + pairs[i] + '}').join(String(pairs[i + 1]));
    return out;
  }

  /* 레코드의 네 항목 — 범위를 벗어난 값은 버립니다 (옛 기록·깨진 값 방어) */
  function lvOf(rec) {
    var box = rec && rec.levels ? rec.levels : null, out = {};
    if (!box || typeof box !== 'object') return out;
    for (var i = 0; i < LV_KEYS.length; i++) {
      var k = LV_KEYS[i], v = box[k];
      if (v === undefined || v === null || v === '') continue;
      v = Number(v);
      if (isNaN(v)) continue;
      if (k === 'acne') {
        if (v >= 0 && v <= 20) out[k] = Math.round(v);
      } else if (v >= 1 && v <= 3) out[k] = Math.round(v);
    }
    return out;
  }

  function lvAny(lv) {
    for (var i = 0; i < LV_KEYS.length; i++) if (lv[LV_KEYS[i]] !== undefined) return true;
    return false;
  }

  /* 달력 한 칸에 쓸 표시 — 네 항목만 남긴 날도 '기록한 날'로 보이게 */
  function lvSym(lv) {
    if (lv.acne > 0 || lv.red >= 2) return '🔴';
    if (lv.dry !== undefined || lv.flake !== undefined) return '💧';
    if (lv.red !== undefined) return '🔴';
    return '';
  }

  function dayBefore(iso, n) {
    var d = parseISO(iso);
    if (isNaN(d.getTime())) return '';
    d.setDate(d.getDate() - (n || 1));
    return isoOf(d);
  }

  /* 연속 기록 — sg_log_d* 에 실제로 남은 날짜만 셉니다. 오늘 아직 안 남겼으면 어제까지 셉니다. */
  function streakInfo(logs) {
    var have = {}, i;
    for (i = 0; i < logs.length; i++) have[logs[i].date] = true;
    var td = todayISO(), n = 0, d = have[td] ? td : dayBefore(td, 1);
    while (have[d] && n < 3650) { n++; d = dayBefore(d, 1); }
    return { days: n, today: !!have[td], next: have[td] ? n : n + 1 };
  }

  /* 띠 오른쪽 점 — 최근 7일 (끝이 오늘) */
  function streakWeek(logs) {
    var have = {}, out = [], i;
    for (i = 0; i < logs.length; i++) have[logs[i].date] = true;
    for (i = 6; i >= 0; i--) out.push({ on: !!have[dayBefore(todayISO(), i)], now: i === 0 });
    return out;
  }

  /* 오늘의 성분 — data.js 성분표를 날짜로 돌립니다. 기기 시간 0시에 다음 성분으로 바뀝니다. */
  function ingPool() {
    var fams = [SOOTHE, HYDRATION, BARRIER, BRIGHT, WRINKLE, EXFOL, ANTIOX];
    var out = [], seen = {}, i, j, a, it;
    for (i = 0; i < fams.length; i++) {
      a = fams[i] || [];
      for (j = 0; j < a.length; j++) {
        it = a[j];
        if (!it || !it.id || !it.name || !it.desc) continue;
        if (seen[it.id]) continue;
        seen[it.id] = 1;
        out.push(it);
      }
    }
    return out;
  }

  function ingToday() {
    var pool = ingPool();
    if (!pool.length) return null;
    var d = new Date();
    var day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    return pool[((day % pool.length) + pool.length) % pool.length];
  }

  function clockOf(stamp) {
    var d = new Date(String(stamp || ''));
    if (isNaN(d.getTime())) return '';
    return pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  /* 오늘 레코드의 저장 시각 — '오늘 12:40 저장' */
  function savedLabel(rec) {
    var t = rec ? clockOf(rec.savedAt) : '';
    return t ? lvFill(rc('cmpSaved'), ['t', t]) : '';
  }

  /* 입력칸 기본값 — 오늘 값 → 없으면 어제 값 (항목마다 따로) */
  function lvBase() {
    var t = lvOf(logRecordAt(todayISO()));
    var y = lvOf(logRecordAt(dayBefore(todayISO(), 1)));
    var out = {}, i, k;
    for (i = 0; i < LV_KEYS.length; i++) {
      k = LV_KEYS[i];
      if (t[k] !== undefined) out[k] = t[k];
      else if (y[k] !== undefined) out[k] = y[k];
    }
    return { lv: out, today: lvAny(t), yest: lvAny(y) };
  }

  /* 같은 날짜 레코드에 levels만 더합니다 — 상태 태그·메모·제품은 그대로 둡니다 */
  function lvSave(date, lv) {
    if (!date) return false;
    var rec = logRecordAt(date);
    if (!rec) {
      rec = { id: 'd' + date, date: date, state: '', states: [], ointments: [],
        status: 'ok', symptoms: [], products: [], memo: '', src: 'daily', savedAt: '' };
    }
    var box = {}, i, k, v;
    for (i = 0; i < LV_KEYS.length; i++) {
      k = LV_KEYS[i]; v = lv[k];
      if (v === undefined || v === null || v === '') continue;
      box[k] = v;
    }
    rec.levels = box;
    if (!rec.states) rec.states = rec.state ? [rec.state] : [];
    if (!rec.symptoms) rec.symptoms = [];
    rec.savedAt = new Date().toISOString();
    return safeSet(LOG_PREFIX + 'd' + date, JSON.stringify(rec));
  }

  function lvTap(val) {
    var p = String(val || '').split(':');
    var k = p[0], v = Number(p[1]);
    if (LV_KEYS.indexOf(k) === -1 || isNaN(v)) return;
    var cur = S.lvDraft || lvBase().lv, next = {}, i, key;
    for (i = 0; i < LV_KEYS.length; i++) {
      key = LV_KEYS[i];
      if (cur[key] !== undefined) next[key] = cur[key];
    }
    if (next[k] === v) delete next[k];   /* 같은 값을 다시 누르면 지웁니다 */
    else next[k] = v;
    S.lvDraft = next;
    render(true);
  }

  function lvSaveToday() {
    var eff = S.lvDraft || lvBase().lv;
    if (!lvAny(eff)) { showToast(rc('recNeed')); return; }
    if (!lvSave(todayISO(), eff)) { showToast('저장하지 못했어요'); return; }
    S.lvDraft = null;
    render(true);
    showToast(rc('recSaved'));
  }

  /* 그 항목이 2단계 이상인 날이 오늘까지 며칠 이어졌는지 */
  function lvRunDays(k, map) {
    var n = 0, d = todayISO();
    for (var i = 0; i < 60; i++) {
      var lv = lvOf(map ? map[d] : logRecordAt(d));
      if (lv[k] === undefined || lv[k] < 2) break;
      n++;
      d = dayBefore(d, 1);
    }
    return n;
  }

  /* 관찰 — 저장된 값에서 규칙에 맞는 것만 문장으로 만듭니다. 맞는 게 없으면 아무 말도 하지 않습니다. */
  function obsText(t, y, map) {
    var out = [], i, k, n, d;
    for (i = 0; i < 3; i++) {
      k = LV_KEYS[i];
      if (t[k] === undefined || t[k] < 2) continue;
      n = lvRunDays(k, map);
      if (n >= 3) { out.push(lvFill(rc('obsStreak'), ['n', n, 'name', lvName(k)])); break; }
    }
    if (out.length < 2 && lvAny(t) && lvAny(y)) {
      for (i = 0; i < 3; i++) {
        k = LV_KEYS[i];
        if (t[k] === undefined || y[k] === undefined) continue;
        d = y[k] - t[k];
        if (!d) continue;
        out.push(lvFill(d > 0 ? rc('obsDown') : rc('obsUp'), ['name', lvName(k), 'd', Math.abs(d)]));
        break;
      }
      if (out.length < 2 && t.acne !== undefined && y.acne !== undefined && t.acne !== y.acne) {
        d = y.acne - t.acne;
        out.push(lvFill(d > 0 ? rc('obsAcneDown') : rc('obsAcneUp'), ['d', Math.abs(d)]));
      }
    }
    return out.slice(0, 2).join(' ');
  }

  /* ---- 홈: 연속 기록 띠 ---- */
  function streakStripHtml(logs) {
    var st = streakInfo(logs), week = streakWeek(logs), dots = [], i;
    var main = st.days ? lvFill(rc('streakDays'), ['n', st.days]) : rc('streakZero');
    var sub = st.days ? (st.today ? lvFill(rc('streakTodaySub'), ['n', st.days])
                                  : lvFill(rc('streakNextSub'), ['n', st.next]))
                      : rc('streakZeroSub');
    for (i = 0; i < week.length; i++) dots.push('<i class="' + (week[i].on ? 'on' : (week[i].now ? 'now' : '')) + '"></i>');
    return '<section class="rc-strip" aria-label="' + esc(rc('streakAria') + ' ' + main) + '">' +
      '<span class="rc-flame" aria-hidden="true">' + RC_FLAME + '</span>' +
      '<span class="rc-st"><b class="rc-t">' + esc(main) + '</b>' +
      '<span class="rc-s">' + esc(sub) + '</span></span>' +
      '<span class="rc-dots" aria-hidden="true">' + dots.join('') + '</span>' +
      '</section>';
  }

  /* ---- 홈: 오늘의 성분 카드 ---- */
  function ingCardHtml() {
    var it = ingToday();
    if (!it) return '';
    var tags = [], parts = String(it.for || '').split('·'), i, p;
    for (i = 0; i < parts.length && tags.length < 3; i++) {
      p = parts[i].replace(/^\s+|\s+$/g, '');
      if (p) tags.push('<span class="rc-tag">' + esc(p) + '</span>');
    }
    var pairs = (it.pairs || []).slice(0, 3).join(' · ');
    var open = !!S.ing, out = [];
    out.push('<section class="rc-ing" aria-label="' + esc(rc('ingKicker') + ' · ' + it.name) + '">');
    out.push('<div class="rc-ing-top"><span class="rc-ico" aria-hidden="true">' + RC_LEAF + '</span>' +
      '<span class="rc-ing-h"><span class="rc-k">' + esc(rc('ingKicker')) + ' · ' + esc(fmtShort(todayISO())) + '</span>' +
      '<b class="rc-nm">' + esc(it.name) + '</b>' +
      (it.en && it.en.toLowerCase && it.en.toLowerCase() !== String(it.name).toLowerCase()
        ? '<span class="rc-en">' + esc(it.en) + '</span>' : '') + '</span></div>');
    if (tags.length) out.push('<div class="rc-tags">' + tags.join('') + '</div>');
    if (it.role) out.push('<p class="rc-sum">' + esc(it.role) + '</p>');
    if (open) {
      out.push('<div class="rc-morebody">');
      out.push('<p class="rc-desc">' + esc(it.desc) + '</p>');
      if (pairs) out.push('<p class="rc-pair"><b>' + esc(rc('ingPairs')) + '</b>' + esc(pairs) + '</p>');
      if (it.note) out.push('<p class="rc-pair"><b>' + esc(rc('ingNote')) + '</b>' + esc(it.note) + '</p>');
      /* 오늘의 성분이 3제품 비교 자료와 이어져 있으면 여기서도 캐러셀로 (2026-12-13) */
      out.push(it.shop ? prcCarouselHtml(shopById(it.shop)) : '');
      out.push('</div>');
    }
    out.push('<button type="button" class="rc-toggle" data-act="ing-more" aria-expanded="' + (open ? 'true' : 'false') + '">' +
      '<span>' + esc(open ? rc('ingClose') : rc('ingMore')) + '</span>' + CHEV + '</button>');
    out.push('</section>');
    return out.join('');
  }

  /* ---- 어제와 비교 카드 (홈·내 기록 함께) ---- */
  function cmpCellHtml(k, t, y) {
    var unit = k === 'acne' ? rc('unit') : '';
    function num(v) {   /* 트러블 4개 이상은 '4+'로, 모르는 값은 '–'로 */
      if (v === undefined) return '–';
      if (k === 'acne' && v >= LV_ACNE_MAX) return LV_ACNE_MAX + rc('plus') + unit;
      return v + unit;
    }
    var d = (t[k] === undefined || y[k] === undefined) ? 0 : t[k] - y[k];
    var sign = '';
    if (d) {
      sign = '<span class="rc-d ' + (d < 0 ? 'good' : 'bad') + '">' +
        esc((d < 0 ? '▼' : '▲') + Math.abs(d) + unit) + '</span>';
    }
    return '<div class="rc-cell"><span class="rc-k2">' + esc(lvName(k)) + '</span>' +
      '<span class="rc-v"><span class="rc-old">' + esc(num(y[k])) + '</span>' +
      '<span class="rc-arrow" aria-hidden="true">→</span><b>' + esc(num(t[k])) + '</b>' + sign + '</span></div>';
  }

  function rcCmpCardHtml() {
    var map = logsMap(allLogs());
    var td = todayISO(), rec = map[td];
    var t = lvOf(rec), y = lvOf(map[dayBefore(td, 1)]);
    var hasT = lvAny(t), hasY = lvAny(y), anyLog = false, out = [], i;
    for (var dk in map) if (map.hasOwnProperty(dk)) { anyLog = true; break; }
    out.push('<section class="rc-cmp" aria-label="' + esc(rc('cmpTitle')) + '">');
    out.push('<div class="rc-cmp-h"><h2>' + esc(rc('cmpTitle')) + '</h2>' +
      (hasT && savedLabel(rec) ? '<span class="rc-saved">' + esc(savedLabel(rec)) + '</span>' : '') +
      '</div>');
    if (hasT || hasY) {
      out.push('<div class="rc-grid">');
      for (i = 0; i < LV_KEYS.length; i++) out.push(cmpCellHtml(LV_KEYS[i], t, y));
      out.push('</div>');
    }
    var note = obsText(t, y, map);
    if (note) out.push('<div class="rc-note"><b>' + esc(rc('obsK')) + '</b><span>' + esc(note) + '</span></div>');
    if (!hasT || !hasY) {
      out.push('<p class="rc-guide">' + esc(hasY ? rc('cmpNoToday') : (hasT ? rc('cmpNoYest') : (anyLog ? rc('cmpNoRecent') : rc('cmpNoBoth')))) + '</p>');
    }
    if (hasT || hasY) out.push('<p class="rc-scale">' + esc(rc('cmpScale')) + '</p>');
    out.push('</section>');
    return out.join('');
  }

  /* ---- 홈: 오늘 기록하기 버튼 ---- */
  function recCtaHtml() {
    var b = lvBase(), rec = logRecordAt(todayISO());
    var sub = b.today ? (savedLabel(rec) || rc('ctaEmpty')) : (b.yest ? rc('ctaPrefill') : rc('ctaEmpty'));
    return '<button type="button" class="rc-cta" data-act="go-log">' +
      '<span class="rc-cta-t">' + esc(b.today ? rc('ctaEdit') : rc('ctaTitle')) + '</span>' +
      '<span class="rc-cta-s">' + esc(sub) + '</span>' +
      '<span class="rc-cta-go" aria-hidden="true">' + CHEV + '</span></button>';
  }

  /* ---- 내 기록: 오늘 네 항목 입력 ---- */
  function recCardHtml() {
    var base = lvBase(), eff = S.lvDraft || base.lv;
    var rec = logRecordAt(todayISO());
    var out = [], i, j, k, top, v, lab;
    out.push('<section class="rc-rec" aria-label="' + esc(rc('recTitle')) + '">');
    out.push('<div class="rc-rec-h"><h2>' + esc(rc('recTitle')) + '<em>· ' + esc(rc('rec10')) + '</em></h2>' +
      (base.today && savedLabel(rec) ? '<span class="rc-saved">' + esc(savedLabel(rec)) + '</span>' : '') + '</div>');
    out.push('<p class="rc-rec-sub">' + esc(rc('recSub')) + '</p>');
    for (i = 0; i < LV_KEYS.length; i++) {
      k = LV_KEYS[i];
      top = k === 'acne' ? LV_ACNE_MAX : 3;
      out.push('<div class="rc-lvr"><span class="rc-lvk">' + esc(lvName(k)) + '</span><div class="rc-lvb">');
      for (j = (k === 'acne' ? 0 : 1); j <= top; j++) {
        v = j;
        lab = (k === 'acne' && j === LV_ACNE_MAX) ? LV_ACNE_MAX + rc('plus') : String(j);
        out.push('<button type="button" class="rc-lv' + (eff[k] === v ? ' on' : '') + '" data-act="lv"' +
          ' data-val="' + esc(k + ':' + v) + '" aria-pressed="' + (eff[k] === v ? 'true' : 'false') + '"' +
          ' aria-label="' + esc(lvName(k) + ' ' + lab) + '">' + esc(lab) + '</button>');
      }
      out.push('</div></div>');
    }
    out.push('<p class="rc-scale">' + esc(rc('cmpScale')) + '</p>');
    if (!base.today && base.yest) out.push('<p class="rc-prefill">' + esc(rc('prefill')) + '</p>');
    out.push('<div class="rc-rec-f"><button type="button" class="rc-save" data-act="lv-save">' + esc(rc('recSave')) + '</button></div>');
    out.push('</section>');
    return out.join('');
  }

  /* 홈에서 모아 보여 주는 네 가지 — 고민 질문 위에 놓습니다 */
  function recapHtml() {
    return '<div class="rc-wrap">' + streakStripHtml(allLogs()) + ingCardHtml() + rcCmpCardHtml() + recCtaHtml() + '</div>';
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
    pill: '<rect x="2.6" y="8.4" width="18.8" height="7.2" rx="3.6" transform="rotate(-45 12 12)" fill="currentColor" fill-opacity=".14"/><rect x="2.6" y="8.4" width="18.8" height="7.2" rx="3.6" transform="rotate(-45 12 12)"/><path d="M8.6 8.6l6.8 6.8"/>',
    shield: '<path d="M12 3.4 19 6.1v5.1c0 4.2-2.6 7.4-7 9.4-4.4-2-7-5.2-7-9.4V6.1z" fill="currentColor" fill-opacity=".12"/><path d="M12 3.4 19 6.1v5.1c0 4.2-2.6 7.4-7 9.4-4.4-2-7-5.2-7-9.4V6.1z"/><path d="M9.1 12.2l2.1 2.1 3.8-4.1"/>',
  };

  function ico(name, cls) {
    return '<span class="' + (cls || 'ico') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' +
      (ICONS[name] || ICONS.dots) + '</svg></span>';
  }

  /* ---------------- 고민 썸네일 (2026-12-09) ---------------- */

  /* ANISOL SKIN GUIDE — 고민 선택 썸네일 (인라인 SVG, 오프라인 번들)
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
  /* `맨 앞으로` — 첫 화면(5대 카테고리)으로 (2026-12-11) */
  var HOMEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.6 12 4l8 6.6V19a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 19z"/><path d="M9.7 20.4v-5.6h4.6v5.6"/></svg>';
  var CHECKV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.4 9.8 17.2 19 7.4"/></svg>';
  var MARK = '<span class="mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18"/></svg></span>';

  /* 픽셀 캐릭터 (ANISOL) — 헤더·시작 카드·완료 배너 */
  var SPARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.1 7.7 7.7 2.1-7.7 2.1L12 21.8l-2.1-7.7L2.2 12l7.7-2.1z"/></svg>';

  function mascot(cls) {
    return '<span class="mascot' + (cls ? ' ' + cls : '') + '">' +
      '<img src="silver-heart.jpg?v=20261210y" alt="픽셀 캐릭터" decoding="async"></span>';
  }

  /* 헤더 아이콘 — 거울 프레임 바깥 장식을 걷어내고 안쪽 얼굴·상반신만 확대한 크롭.
     시작/완료 카드·파비콘·PWA 아이콘·og 이미지는 거울 프레임 전체(silver-heart.jpg)를 그대로 씁니다. */
  function headIcon() {
    return '<span class="mascot xs">' +
      '<img src="silver-heart-head.jpg?v=20261210z" alt="픽셀 캐릭터" decoding="async"></span>';
  }


  function sparks() {
    return '<span class="spark s1">' + SPARK + '</span><span class="spark s2">' + SPARK + '</span>';
  }

  /* ---------------- 무료 체험 배너 · 2분 확인 (2026-12-11 사용자 지시) ----------------
     · 처음 2분: `🎁 전체 기능 2분 맘보기 중 · 남은 시간 M분 SS초`
     · 72시간 체험 중: `🎁 72시간 무료 체험 중 · 남은 시간 XX시간 XX분` + 이용권 코드 등록 버튼
     · 시작 전/닫은 뒤: `🎁 72시간 무료 체험` + `72시간 무료 시작하기` 버튼
     · 체험 끝: `무료 체험 종료 · PRO 이용권(12,900원 / $9.99)` + 이용권 보기
     2분이 지나면 확인 시트(`viewTrialAsk`)를 한 번 띄웁니다. */
  function freeHidden() {
    try { return sessionStorage.getItem(FREE_HIDE_KEY) === '1'; } catch (e) { return false; }
  }

  function trialAskDismissed() {
    try { localStorage.setItem(PROMPT_KEY, '1'); } catch (e) { /* 저장 안 돼도 이번 화면만 닫습니다 */ }
  }

  /* 남은 시간 문구 — 체험은 시간·분, 맘보기는 분·초 */
  function trialLeftText(left) {
    var f = UI.free || {};
    var hh = Math.floor(left / 3600000);
    var mm = Math.floor((left % 3600000) / 60000);
    return String(f.left || '남은 시간 {h}시간 {m}분')
      .replace('{h}', hh).replace('{m}', (mm < 10 ? '0' + mm : String(mm)));
  }

  function previewLeftText(left) {
    var f = UI.free || {};
    var mm = Math.floor(left / 60000);
    var ss = Math.floor((left % 60000) / 1000);
    return String(f.previewLeft || '남은 시간 {m}분 {s}초')
      .replace('{m}', mm).replace('{s}', (ss < 10 ? '0' + ss : String(ss)));
  }

  function freeBar() {
    var f = UI.free || {};
    if (isPro()) return '';
    if (previewOpen()) {
      return '<div class="freebar" role="status" aria-live="polite">' +
        '<p class="freebar-t"><b class="freebar-b">🎁 ' + esc(f.preview || '') + '</b>' +
        '<span class="freebar-dot" aria-hidden="true">·</span>' +
        '<span class="freebar-left" id="freeLeft" data-free-kind="preview">' + esc(previewLeftText(previewLeft())) + '</span></p>' +
        '<button type="button" class="freebar-btn" data-act="trial-start">' + esc(f.start || '') + '</button>' +
        '</div>';
    }
    if (trialOpen()) {
      return '<div class="freebar" role="status" aria-live="polite">' +
        '<p class="freebar-t"><b class="freebar-b">🎁 ' + esc(f.badge || '') + '</b>' +
        '<span class="freebar-dot" aria-hidden="true">·</span>' +
        '<span class="freebar-left" id="freeLeft" data-free-kind="trial">' + esc(trialLeftText(trialLeft())) + '</span></p>' +
        '<button type="button" class="freebar-btn" data-act="pro-page">' + esc(f.cta || '') + '</button>' +
        '</div>';
    }
    if (trialOfferable()) {
      return '<div class="freebar" role="status">' +
        '<p class="freebar-t"><b class="freebar-b">🎁 ' + esc(f.offer || '') + '</b></p>' +
        '<button type="button" class="freebar-btn" data-act="trial-start">' + esc(f.start || '') + '</button>' +
        '</div>';
    }
    if (freeHidden()) return '';
    return '<div class="freebar ended" role="status">' +
      '<p class="freebar-t"><span class="freebar-b">' +
      esc(String(f.ended || '').replace('{price}', UI.proPrice)) + '</span></p>' +
      '<button type="button" class="freebar-btn" data-act="pro-page">' + esc(f.endedCta || '') + '</button>' +
      '<button type="button" class="freebar-x" data-act="free-hide" aria-label="' + esc(f.close || '닫기') + '">×</button>' +
      '</div>';
  }

  /* 2분 확인 시트 — 시작하면 72시간, `나중에`면 무료 3종만 */
  function viewTrialAsk() {
    var t = UI.trialAsk || {};
    return '<div class="trial-ask" role="dialog" aria-modal="true" aria-labelledby="trialAskT">' +
      '<div class="trial-ask-sheet">' +
      '<span class="trial-ask-gift" aria-hidden="true">🎁</span>' +
      '<h2 class="trial-ask-t" id="trialAskT">' + esc(t.title || '') + '</h2>' +
      '<p class="trial-ask-n">' + esc(t.note || '') + '</p>' +
      '<button type="button" class="trial-ask-go" data-act="trial-start">' + esc(t.start || '') + '</button>' +
      '<button type="button" class="trial-ask-later" data-act="trial-later">' + esc(t.later || '') + '</button>' +
      '</div></div>';
  }

  /* 30초마다 남은 시간만 다시 셈 — 상태가 바뀌면(2분 종료·체험 종료) 화면을 다시 그립니다. */
  function tickFreeBar() {
    if (typeof document === 'undefined' || !document.getElementById) return;
    var state = freeState();
    if (state !== S.freeState) { S.freeState = state; render(true); return; }
    var el = document.getElementById('freeLeft');
    if (!el) return;
    if (state === 'preview') el.textContent = previewLeftText(previewLeft());
    else if (state === 'trial') el.textContent = trialLeftText(trialLeft());
  }

  function freeState() {
    if (isPro()) return 'pro';
    if (previewOpen()) return 'preview';
    if (trialOpen()) return 'trial';
    if (trialEnded()) return 'ended';
    return 'idle';
  }

  function mast() {
    return '<header class="mast mini">' +
      mastTop() +
      '</header>';
  }

  function startCard() {
    return '<section class="hero" aria-label="고민 질문 시작">' + mascot('md') +
      '<div class="hero-body"><span class="hero-eye">3 MIN SKIN CHECK</span>' +
      '<p class="hero-t">오늘 피부, 같이 골라볼까요?</p>' +
      '<p class="hero-s">성분 · 연고 · 홈케어까지 한 번에</p></div>' +
      sparks() + '</section>';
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

  /* ---------------- Q1 잠금 (무료 3 · PRO 48, 한·영 동일) --------------

     FLOW.steps.q1.groups[].pro 가 true 인 묶음은 PRO 이용권이 있어야 고를 수 있습니다.
     두 언어 모두 여드름·흔적(acne) 3개만 무료, 나머지 48개는 PRO입니다.
     (2026-12-11 사용자 지시 — 영어판도 3개월 $9.99 유료로 전환)
     판정은 아래 proOpen() 하나만 봅니다. */

  function groupIsPro(g) {
    var gs = FLOW.steps.q1.groups || [];
    for (var i = 0; i < gs.length; i++) if (gs[i].id === g) return !!gs[i].pro;
    return false;
  }

  function concernLocked(id) {
    var o = q1Option(id);
    return !!(o && groupIsPro(o.group) && !proOpen());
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
      /* 한 단계 없이 바로 결과로 가는 고민(예: 겨드랑이 착색·튼살)도 있습니다. */
      var ids = opts[i].result ? [opts[i].result] : chainResultIds(opts[i].next);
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
    if (proOpen()) return false;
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
    else { S.picked.push(id); track('skin-start', true); }   /* 진단 시작 — 첫 고민 선택 */
    S.picked = orderPicks(S.picked);
    S.saved = [];
    /* #app을 통째로 다시 그리면 안드로이드 브라우저(삼성 인터넷 등)가 스크롤을 맨 위로
       되돌립니다. 고른 카드·하단 버튼·진행 표시만 제자리에서 바꿉니다 (2026-12-10 제보). */
    if (S.stage === 'q1' && paintPick(id)) return;
    render(true);   /* 화면을 찾지 못했을 때(검사용 가짜 화면 등)만 전체를 다시 그립니다 */
  }

  /* 고른 카드 강조·버튼 문구·진행 표시만 DOM에서 부분 갱신.
     바꿀 카드를 찾았으면 true — 부르는 쪽은 화면 전체를 다시 그리지 않습니다. */
  function paintPick(id) {
    if (typeof document === 'undefined' || !document.querySelectorAll) return false;
    var rows = document.querySelectorAll('.pick-row');
    var on = S.picked.indexOf(id) > -1, hit = false, i;
    for (i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.getAttribute('data-val') !== id) continue;
      hit = true;
      if (row.classList && row.classList.toggle) row.classList.toggle('on', on);
      else {
        var cls = String(row.className || '').replace(/(^|\s)on(?=\s|$)/g, ' ');
        row.className = (on ? cls + ' on' : cls).replace(/\s+/g, ' ').replace(/^ | $/g, '');
      }
      row.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (!hit) return false;
    var btn = document.querySelector('.cta-btn');
    if (btn) {
      btn.textContent = trHtml(S.picked.length + '개 선택 · 다음으로');
      if (S.picked.length) { btn.removeAttribute('disabled'); btn.disabled = false; }
      else { btn.setAttribute('disabled', ''); btn.disabled = true; }
    }
    /* 하단 `선택 초기화`는 고른 고민이 생길 때만 — 전체를 다시 그리지 않고 제자리에서 붙였다 뗍니다 */
    var ctaEl = document.querySelector('.cta');
    if (ctaEl && (S.picked.length > 0) !== !!ctaEl.querySelector('.cta-reset')) {
      ctaEl.outerHTML = trHtml(q1CtaHtml());
    }
    var p = progress();
    var prog = document.querySelector('.qbar .prog');
    /* 단계 수가 그대로면 진행 막대는 건드리지 않습니다(화면 흔들림 최소화) */
    var maxNow = prog && prog.getAttribute ? prog.getAttribute('aria-valuemax') : null;
    if (prog && String(maxNow) !== String(p.total)) {
      var segs = [];
      for (i = 0; i < p.total; i++) segs.push('<i class="' + (i < p.index ? 'on' : '') + '"></i>');
      prog.innerHTML = segs.join('');
      prog.setAttribute('aria-valuemax', p.total);
      prog.setAttribute('aria-valuenow', p.index);
    }
    var stepN = document.querySelector('.qbar .step-n');
    if (stepN && stepN.textContent !== p.index + ' / ' + p.total) stepN.textContent = p.index + ' / ' + p.total;
    return true;
  }

  function goNext() {
    var locked = '';
    S.q1cat = '';   /* 세부 질문에 들어가면 다시 다섯 카테고리 첫 화면부터 */
    for (var li = 0; li < S.picked.length; li++) {
      if (concernLocked(S.picked[li])) { locked = S.picked[li]; break; }
    }
    if (locked) { openConcernLock(locked); return; }
    var q = queue();
    if (!q.length) {
      /* 세부 질문 없이 바로 결과가 나오는 고민만 골랐을 때 */
      if (S.picked.length) { S.saved = []; S.stage = 'result'; mycRemember(); render(); return; }
      showToast('고민을 하나 이상 골라 주세요'); return;
    }
    var first = -1;
    for (var i = 0; i < q.length; i++) {
      if (!S.answers[q[i].step]) { first = i; break; }
    }
    S.saved = [];
    if (first === -1) { S.stage = 'result'; mycRemember(); }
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
    if (at + 1 >= q.length) { S.stage = 'result'; mycRemember(); }
    else { S.stage = 'ask'; S.idx = at + 1; }
    render();
  }

  function back() {
    /* 카테고리 안에서는 `← 카테고리`와 같은 뜻 — 다섯 카테고리 첫 화면으로 */
    if (S.stage === 'q1' && S.q1cat) { S.q1cat = ''; render(); return; }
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
    S.q1cat = '';
    S.picked = [];
    S.answers = {};
    S.idx = 0;
    S.stage = 'q1';
    S.saved = [];
    S.mycKey = '';   /* 같은 고민 조합을 다시 저장할 수 있게 (2026-12-11) */
    render();
  }

  /* 홈 `고른 고민` 칩 하나 빼기 (2026-12-11)
     그 고민에 답했던 세부 질문 답변도 함께 버립니다 — 답변을 남겨 두면 같은 고민을
     다시 골랐을 때 예전 답이 그대로 되살아나 방금 고른 것처럼 동작하지 않습니다. */
  function dropPick(id) {
    var i = S.picked.indexOf(id);
    if (i < 0) return;
    S.picked.splice(i, 1);
    var steps = queueFor([id]);
    for (var k = 0; k < steps.length; k++) delete S.answers[steps[k].step];
    S.saved = [];
    S.mycKey = '';
    if (!S.picked.length) { S.answers = {}; S.idx = 0; }
    render(true);
  }

  /* `맨 앞으로` — 지금 화면에서 첫 화면(5대 카테고리)으로 돌아갑니다 (2026-12-11).
     고른 고민(S.picked)과 답변은 그대로 두어, 홈에서 이어서 고르거나 `선택 초기화`로 지울 수
     있습니다 — `선택 초기화`는 고른 것을 비우는 버튼, `처음부터 다시 하기`는 전부 지우는 버튼. */
  function goStart() {
    S.stage = 'q1';
    S.q1cat = '';
    S.idx = 0;
    render();
  }

  /* 고민 선택 화면 하단 `선택 초기화` — 지금 보던 카테고리 화면 그대로 선택만 비웁니다
     (2026-12-11). 홈의 `모두 비우기`와 달리 화면을 옮기지 않습니다. */
  function clearPicksHere() {
    S.picked = [];
    S.answers = {};
    S.idx = 0;
    S.saved = [];
    S.mycKey = '';
    S.stage = 'q1';
    render(true);
  }

  /* 홈 `모두 비우기` — 고른 고민·답변·진행 상태를 처음으로 되돌리고 홈에 그대로 머뭅니다. */
  function clearPicks() {
    S.picked = [];
    S.answers = {};
    S.idx = 0;
    S.saved = [];
    S.mycKey = '';
    S.stage = 'q1';
    S.q1cat = '';
    render(true);
  }

  /* 고른 고민 하나가 도착하는 결과 id */
  function resolveItem(itemId) {
    if (concernLocked(itemId)) return '';
    var o = q1Option(itemId);
    if (o && o.result && !o.next) return o.result;   /* 세부 질문 없는 한 단계 고민 */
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
  /* 흉터·자국 전용 제품(노스카나겔 등) — 이름으로도 한 번 더 막습니다.
     예전에 담아 둔 '직접 추가' 제품에 soothing 이 저장돼 있어도
     진행 중 염증·열린 상처 결과에는 붙지 않게 하려는 안전장치입니다. */
  var SCAR_NAME_RE = /노스카나|헤파리노이드|흉터|켈로이드|scar|heparin/i;
  function isScarName(p) {
    return SCAR_NAME_RE.test(String(p.name || '') + ' ' + String(p.ing || ''));
  }

  /* 기초 보습·진정 제품은 그 이름 속 성분을 카드가 말할 때만 이어 줍니다.
     (2026-12-11 사용자 지적: 우레아·AHA를 추천하는 팔꿈치·무릎 카드에 판테놀(B5) 크림이 떴습니다.
      전수 점검에서 펩타이드·아데노신·Q10처럼 장벽과 무관한 카드에도 같은 일이 있었습니다.) */
  var KIT_BASE = [
    { p: /판테놀|B5|panthenol/i, r: /판테놀|B5|panthenol/i },
    { p: /세라마이드|ceramide/i, r: /세라마이드|ceramide/i },
    { p: /오트밀|oat/i, r: /오트밀|oat/i },
    { p: /병풀|시카|마데카|centella|cica|madecasso/i, r: /병풀|시카|마데카|centella|cica|madecasso/i },
    { p: /알로에|aloe/i, r: /알로에|aloe/i }
  ];
  function kitBaseOk(p, r) {
    var txt = (r.ing || '') + ' ' + (r.ingNote || '') + ' ' + (r.prod || ''), links = r.shopIds || [];
    for (var s = 0; s < links.length; s++) {
      var l = shopById(links[s]);
      if (l) txt += ' ' + (l.ing || '');
    }
    for (var i = 0; i < KIT_BASE.length; i++) {
      if (!KIT_BASE[i].p.test(String(p.name || ''))) continue;
      return KIT_BASE[i].r.test(txt);
    }
    return true;
  }

  function kitMatchProducts(list) {
    var owned = kitOwned();
    var out = [], seen = {}, i, k;
    for (i = 0; i < list.length; i++) {
      var r = resultById(list[i].id);
      var ra = actsOf(r);
      if (!r || !ra.length) continue;
      for (k = 0; k < owned.length; k++) {
        var p = owned[k];
        var hit = false;
        if (isScarName(p)) {
          /* 흉터·자국 전용 제품은 아문 뒤 결과(scar)에서만 — 저장된 acts 와 관계없이 */
          if (ra.indexOf('scar') === -1) continue;
          hit = true;
        } else if (p.acts) {
          var hitAct = '';
          for (var a = 0; a < ra.length; a++) {
            if (p.acts.indexOf(ra[a]) === -1) continue;
            hit = true;
            if (!hitAct) hitAct = ra[a];
          }
          if (hit && (hitAct === 'barrier' || hitAct === 'soothing') && !kitBaseOk(p, r)) hit = false;
        }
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

  /* 테무(Temu) 제휴 상품 — 시장별 검색 주소가 아니라 제휴 단축링크 하나를 그대로 쓰고,
     가격·단가를 적지 않습니다(테무 가격은 쿠폰·지역마다 달라집니다). 버튼 문구만 시장에 맞춥니다. */
  function isTemu(l) { return !!(l && l.market === 'temu'); }
  function shopK(l) { return esc(isTemu(l) ? UI.shop.viewOnTemu : UI.shop.viewOn); }
  function shopAria(l) { return isTemu(l) ? UI.shop.ariaTemu : UI.shop.ariaSuffix; }

  /* 고른 언어의 상품 링크 — 한국어는 쿠팡·올리브영, 영어는 아마존, 테무는 두 언어 모두 같은 링크 */
  function shopHref(l) {
    if (!l) return '';
    if (isTemu(l)) return l.url || '';
    if (LANG === 'en') return amzUrl(l.amz ? 'https://www.amazon.com/dp/' + l.amz : (l.q || l.product || ''));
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

  /* 230 → 230, 1000 → 1,000 (금액이 아닌 용량·매수 표기) */
  function numFmt(n) {
    var s = String(Math.round(Number(n) || 0)), out = '';
    for (var i = 0; i < s.length; i++) {
      if (i && (s.length - i) % 3 === 0) out += ',';
      out += s.charAt(i);
    }
    return out;
  }

  /* ---------------- 제품 용량 · 10g(10ml)당 단가 (2026-12-10 사용자 요청) ----------------
     data.js SHOP_LINKS/네이버 상품의 `size`(su = ml | g) 또는 `pk`(pu = 매 | 개 | 장)는
     실제 상품 표기에서 확인한 값만 넣었습니다. 가격이 없거나 용량을 확인하지 못한
     제품(기기·도구 등)은 단가를 지어내지 않고 용량 표기만 하거나 아무것도 쓰지 않습니다. */
  function sizeLabel(l) {
    if (!l) return '';
    if (l.size && (l.su === 'ml' || l.su === 'g')) return numFmt(l.size) + l.su;
    if (l.pk && l.pu) return numFmt(l.pk) + l.pu;
    return '';
  }

  /* 가격 ÷ 용량 × 10 (또는 가격 ÷ 매수) — 확인된 값만으로 계산.
     `unit`은 쇼핑몰이 자기 페이지에 적어 둔 10ml당 가격을 그대로 받아 적은 값입니다
     (예: 올리브영 비플레인 클렌징폼 — 용량 표기와 계산 기준이 달라 사이트 표기를 그대로 씈니다). */
  function unitPrice(l) {
    if (!l) return '';
    var p = Number(l.price) || 0;
    if (!p) return '';
    if (Number(l.unit)) {
      var u = Math.round(Number(l.unit));
      if (LANG === 'en') return 'KRW ' + numFmt(u) + ' / 10ml';
      return '10ml당 약 ' + won(u);
    }
    if (l.size && (l.su === 'ml' || l.su === 'g')) {
      var v = Number(l.size) || 0;
      if (!v) return '';
      var per = Math.round(p / v * 10);
      if (LANG === 'en') return 'KRW ' + numFmt(per) + ' / 10' + l.su;
      return '10' + l.su + '당 약 ' + won(per);
    }
    if (l.pk && l.pu) {
      var c = Number(l.pk) || 0;
      if (!c) return '';
      var each = Math.round(p / c);
      if (LANG === 'en') return 'KRW ' + numFmt(each) + ' / ' + l.pu;
      return '1' + l.pu + '당 약 ' + won(each);
    }
    return '';
  }

  /* '40ml · 10ml당 약 5,523원' — 용량만 확인되면 용량만 */
  function unitLine(l) {
    var size = sizeLabel(l), unit = unitPrice(l);
    if (size && unit) return size + ' · ' + unit;
    return size || unit || '';
  }

  /* ---------------- 쇼핑몰별 가격 비교 (2026-12-11 사용자 요청) ----------------
     같은 성분을 여러 쇼핑몰이 팔면 판매처마다 ① 판매가(용량) ② 10ml(10g·1매)당 가격
     ③ 사은품 유무를 한 줄씩 보여 주고, 단가가 가장 싼 판매처를 맨 위에 '최저가'로 올립니다.
     가격·용량·사은품은 각 쇼핑몰 상품 페이지에서 확인한 값만 씈니다 (data.js `oy`·`naver`). */

  /* 이 상품을 파는 판매처 목록 — 쿠팡(대표) · 네이버 · 올리브영 · 테무 */
  function offersOf(l) {
    if (!l) return [];
    var out = [];
    if (isTemu(l)) {
      out.push({ market: 'temu', url: l.url, product: l.product, price: l.price,
        sizeText: l.sizeText, gift: l.gift === undefined ? '' : l.gift });
      return out;
    }
    if (l.url || l.q || l.amz) {
      out.push({ market: 'coupang', url: shopHref(l), product: l.product, price: l.price,
        size: l.size, su: l.su, pk: l.pk, pu: l.pu, unit: l.unit, sizeText: l.sizeText,
        gift: l.gift === undefined ? '' : l.gift });
    }
    (l.naver || []).forEach(function (n) {
      out.push({ market: 'naver', url: n.url, product: n.product, price: n.price, size: n.size,
        su: n.su, pk: n.pk, pu: n.pu, unit: n.unit, sizeText: n.sizeText, gift: n.gift, store: n.store });
    });
    (l.oy || []).forEach(function (n) {
      out.push({ market: 'oliveyoung', url: n.url, product: n.product, price: n.price, size: n.size,
        su: n.su, pk: n.pk, pu: n.pu, unit: n.unit, sizeText: n.sizeText, gift: n.gift, note: n.note });
    });
    return out;
  }

  /* 정렬·비교용 숫자 — 10ml(10g) 또는 1매당 가격 */
  function offerUnitNum(o) {
    if (!o) return Infinity;
    if (Number(o.unit)) return Number(o.unit);
    var p = Number(o.price) || 0;
    if (!p) return Infinity;
    if (o.size && (o.su === 'ml' || o.su === 'g')) {
      var v = Number(o.size) || 0;
      return v ? p / v * 10 : Infinity;
    }
    if (o.pk && o.pu) {
      var c = Number(o.pk) || 0;
      return c ? p / c : Infinity;
    }
    return Infinity;
  }

  function marketName(m) {
    var bag = (UI.shop && UI.shop.market) || {};
    return bag[m] || m;
  }

  function offerSizeText(o) {
    return (o && (o.sizeText || sizeLabel(o))) || '';
  }

  /* 테무 할인코드 — 링크 바로 아래에 코드를 크게 두고, 길게 눌러 복사할 수 있게 합니다
     (2026-12-11 사용자 요청: 신규 앱 사용자 25,000원 이상 주문 시 최대 30,000원 할인) */
  function temuCodeHtml(l) {
    if (!l || !l.code) return '';
    return '<div class="shop-code-box">' +
      '<p class="shop-code"><span class="shop-code-k">🎟️ ' + esc(UI.shop.codeK) + '</span>' +
      '<b class="shop-code-v">' + esc(l.code) + '</b>' +
      '<span class="shop-code-h">' + esc(UI.shop.codeHint) + '</span></p>' +
      '<p class="shop-code-note">' + esc(UI.shop.codeNote) + '</p>' +
      '</div>';
  }

  /* 판매처 한 줄 — 쇼핑몰명 · 판매가(용량) · 단가 · 사은품 */
  function shopOfferRow(o, isBest, withName) {
    if (!o || !o.url) return '';
    var price = Number(o.price) || 0;
    var size = offerSizeText(o), unit = unitPrice(o);
    /* 아마존(영어판 대표 판매처)에는 사은품 비교가 없습니다 — `No gift` 줄을 그리지 않습니다 (2026-12-13) */
    var showGift = !(LANG === 'en' && (o.market === 'coupang' || o.market === 'temu'));
    var gift = (o.gift === undefined) ? UI.shop.giftUnknown
      : (o.gift ? '🎁 ' + UI.shop.gift + ': ' + o.gift : UI.shop.giftNone);
    return '<a class="shop-a shop-a-row' + (isBest ? ' shop-a-best' : '') +
      (o.market === 'temu' ? ' shop-a-temu' : '') + '" href="' + esc(o.url) + '" target="_blank" rel="noopener sponsored"' +
      ' title="' + esc((o.product || '') + ' · ' + marketName(o.market)) + '"' +
      ' aria-label="' + esc((o.product || '') + ' ' + marketName(o.market) + UI.shop.ariaIn) + '">' +
      '<span class="shop-row-top">' +
      '<span class="shop-k shop-mall">' + esc(marketName(o.market)) + '</span>' +
      (isBest ? '<span class="shop-best">' + esc(UI.shop.cmpBest) + '</span>' : '') +
      (price ? '<b class="shop-price">' + won(price) + '</b>' : '') +
      (size ? '<span class="shop-size">' + esc(size) + '</span>' : '') +
      '</span>' +
      (withName && o.product ? '<span class="shop-pname">' + esc(o.product) + '</span>' : '') +
      '<span class="shop-row-sub">' +
      (unit ? '<span class="shop-u">' + esc(unit) + '</span>' : '') +
      (showGift ? '<span class="shop-gift' + (o.gift ? ' shop-gift-y' : '') + '">' + esc(gift) + '</span>' : '') +
      (o.note ? '<span class="shop-stock">' + esc(o.note) + '</span>' : '') +
      '</span>' +
      '</a>';
  }

  /* 판매처 비교 블록 — 단가가 싼 순서로, 첫 줄은 어느 쇼핑몰이 가장 싼지 */
  function shopCompareHtml(l, offs, compact, hideName) {
    var sorted = (offs || []).filter(function (o) { return o && o.url; });
    sorted.sort(function (a, b) { return offerUnitNum(a) - offerUnitNum(b); });
    if (!sorted.length) return '';
    var best = sorted[0], bestNum = offerUnitNum(best);
    /* 묶음 머리 — 판매처 행에는 쇼핑몰·가격만 있어 어떤 제품인지 알 수 없으므로
       `brief`(브랜드 + 핵심 제품명)를 위에 한 줄 적습니다 (2026-12-12 사용자 요청).
       판매처마다 용량·기획 구성이 달라도 공통으로 알아볼 수 있는 짧은 이름만 씁니다.
       큰 블록(!compact)에서는 그 옆에 성분 이름(`ing`)도 함께 붙입니다. */
    var pname = (!hideName && l && (l.brief || l.short)) ? '<b class="shop-cmp-prod">' + esc(l.brief || l.short) + '</b>' : '';
    var ingTag = (!compact && l && l.ing) ? '<span class="shop-ing">' + esc(l.ing) + '</span>' : '';
    var head = (pname || ingTag) ? '<p class="shop-cmp-name">' + pname + ingTag + '</p>' : '';
    var lead = '';
    if (!compact) {
      lead = '<p class="shop-cmp-lead">' + esc(UI.shop.cmpK);
      if (isFinite(bestNum)) {
        lead += ' · ' + esc(UI.shop.cmpBest) + ' <b>' + esc(marketName(best.market)) + '</b> ' +
          esc(unitPrice(best) || won(Number(best.price) || 0));
      }
      lead += '</p>';
    }
    return '<div class="shop-cmp' + (compact ? ' shop-cmp-sm' : '') + '">' + head + lead +
      sorted.map(function (o, i) {
        /* 판매처가 하나뿐이면 '최저가'를 붙이지 않습니다 (2026-12-12) */
        /* 영어 아마존은 가격·용량·사은품이 없어 한 줄이 비므로, 제품명을 그 줄에 널습니다 */
        return shopOfferRow(o, sorted.length > 1 && i === 0 && isFinite(offerUnitNum(o)),
          !compact || LANG === 'en');
      }).join('') + '</div>';
  }

  /* ---------------- 아마존 3제품 캐러셀 비교 (2026-12-13 사용자 요청) ----------------
     data.js의 `COMPARE`에는 성분마다 미국 아마존에서 실제 판매 중인 3제품(티트리는 2제품)의
     전성분 순서·공개 함량·제형·100ml(100g·1매)당 단가·아마존 링크·피할 피부·고르는 기준이
     들어 있습니다 (`downloads/amazon_en_3products_comparison_20261213.json` 실측).
     상품 링크에 `cmp`(비교 키)가 있는 것만 그리므로, 같은 키·필드로 자료를 넣으면
     한국어판에서도 그대로 그려집니다. 비교 자료가 없으면 예전 한 줄 상품 링크를 그대로 씁니다. */
  var CMP_INDEX = null;

  function prcIndex() {
    if (CMP_INDEX) return CMP_INDEX;
    CMP_INDEX = {};
    for (var i = 0; i < (COMPARE || []).length; i++) CMP_INDEX[COMPARE[i].key] = COMPARE[i];
    return CMP_INDEX;
  }

  function prcOf(l) {
    if (!l || !l.cmp) return null;
    var idx = prcIndex();
    return idx[l.cmp] || null;
  }

  /* 100ml(100g·1매)당 단가 — 자료에 적힌 확인값을 그대로 씁니다 */
  function prcPerText(p) {
    if (!p || !p.per100) return '';
    if (p.unit === 'pad') return p.per100 + ' / ' + UI.shop.cmpPerPadUnit;
    /* 한국어판은 자료에 '12,875원'처럼 통화까지 적혀 있어 단위를 덧붙이지 않습니다 */
    if (/원$/.test(p.per100)) return p.per100;
    return p.per100 + ' / 100 ' + (p.unit === 'g' ? 'g' : 'ml');
  }

  function prcPerLabel(p) {
    if (p && p.unit === 'pad') return UI.shop.cmpPerPad;
    if (p && p.unit === 'g') return UI.shop.cmpPerG;
    return UI.shop.cmpPer;
  }

  function prcFact(k, v, cls) {
    if (!v) return '';
    return '<span class="prc-fact">' +
      '<span class="prc-k">' + esc(k) + '</span>' +
      '<b class="prc-v' + (cls ? ' ' + cls : '') + '">' + v + '</b></span>';
  }

  /* 제품 카드 하나 — 영어는 아마존(태그 anisolskin-20), 한국어는 이미 발급된 쿠팡 링크.
     링크가 없는 제품(다른 판매처 조사값만 있는 경우)은 카드만 보여 주고 링크 줄을 뺍니다. */
  function prcCardHtml(p) {
    if (!p) return '';
    var url = p.asin
      ? 'https://www.amazon.com/dp/' + encodeURIComponent(p.asin) +
        (AMAZON_TAG ? '?tag=' + encodeURIComponent(AMAZON_TAG) : '')
      : (p.url || '');
    var nd = p.disclosed === 'not disclosed' || p.disclosed === '미공개';
    var content = '<b class="prc-v' + (nd ? ' prc-nd' : '') + '">' + esc(p.disclosed) + '</b>' +
      (p.note ? '<i class="prc-note">' + esc(p.note) + '</i>' : '');
    var posTxt = p.posText || lvFill(UI.shop.cmpInciFmt, ['p', p.pos, 'c', p.count]);
    var storeLine = (!p.asin && p.store)
      ? '<span class="prc-where">' + esc(p.store + (p.checked ? ' · ' + p.checked + UI.shop.cmpCheckedOn : '')) + '</span>'
      : '';
    var toStore = p.linkStore || p.store;
    var goTxt = p.asin ? UI.shop.viewOn : (toStore ? lvFill(UI.shop.cmpViewStore, ['s', toStore]) : UI.shop.viewOn);
    var open = url
      ? '<a class="prc-card" href="' + esc(url) + '" target="_blank" rel="noopener sponsored"' +
        ' aria-label="' + esc(p.brand + ' ' + p.name + (p.linkStore ? ' ' + p.linkStore + '에서 보기' : UI.shop.ariaSuffix)) + '">'
      : '<div class="prc-card">';
    return open +
      '<span class="prc-card-top">' +
      '<span class="prc-brand">' + esc(p.brand) + '</span>' +
      '<span class="prc-pos">' + esc(posTxt) + '</span>' +
      '</span>' +
      '<b class="prc-name">' + esc(p.name) + '</b>' +
      storeLine +
      '<span class="prc-facts">' +
      '<span class="prc-fact"><span class="prc-k">' + esc(UI.shop.cmpDisclosed) + '</span>' + content + '</span>' +
      prcFact(UI.shop.cmpTexture, esc(p.texture)) +
      prcFact(prcPerLabel(p), esc(prcPerText(p))) +
      prcFact(UI.shop.cmpPrice, esc(p.price + (p.size ? ' · ' + p.size : ''))) +
      '</span>' +
      (p.avoid ? '<span class="prc-line prc-avoid"><b>' + esc(UI.shop.cmpAvoid) + '</b>' + esc(p.avoid) + '</span>' : '') +
      (p.pick ? '<span class="prc-line prc-pick"><b>' + esc(UI.shop.cmpPick) + '</b>' + esc(p.pick) + '</span>' : '') +
      (url ? '<span class="prc-go">' + esc(goTxt) + ' →</span>' : '') +
      (url ? '</a>' : '</div>');
  }

  /* 성분 하나의 비교 블록 — 가로로 넘겨 2~3제품을 한눈에 (카드가 살짝 겹쳐 보여 넘길 곳을 알립니다) */
  function prcCarouselHtml(l) {
    var c = prcOf(l);
    if (!c || !c.products || !c.products.length) return '';
    var n = c.products.length;
    return '<div class="prc" role="group" aria-label="' + esc(c.name + ' — ' + lvFill(UI.shop.cmpCount, ['n', n])) + '">' +
      '<div class="prc-head"><b class="prc-h">' + esc(c.name) + '</b>' +
      '<span class="prc-count">' + esc(lvFill(UI.shop.cmpCount, ['n', n])) + '</span></div>' +
      (c.lead ? '<p class="prc-lead">' + esc(c.lead) + '</p>' : '') +
      '<div class="prc-track">' + c.products.map(prcCardHtml).join('') + '</div>' +
      '<p class="prc-foot"><span>' + esc(UI.shop.cmpSwipe) + '</span>' +
      '<span>' + esc(UI.shop.cmpChecked) + '</span></p>' +
      '</div>';
  }

  /* 성분 상세·추천 제품 카드의 상품 자리 — 비교 자료가 있으면 캐러셀, 없으면 예전 한 줄 링크 */
  function prcOrAnchorHtml(l) {
    if (!l) return '';
    var c = prcCarouselHtml(l);
    if (c) return c;
    return shopAnchor(l, 'shop-a') + shopDiffMoreHtml(l);
  }

  function unitHtml(l, cls) {
    var line = unitLine(l);
    return line ? '<' + (cls === 'span' ? 'span' : 'i') + ' class="shop-u">' + esc(line) + '</' + (cls === 'span' ? 'span' : 'i') + '>' : '';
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

  function shopLinkBy(field, id) {
    for (var i = 0; i < SHOP_LINKS.length; i++) {
      var bag = SHOP_LINKS[i][field];
      if (bag && bag.indexOf(id) > -1) return SHOP_LINKS[i];
    }
    return null;
  }

  /* ---------------- 네이버 쇼핑 커넥트 (2026-12-10) ----------------
     SHOP_LINKS·성분표 항목의 `naver`(배열)에 발급받은 네이버 링크를 담습니다.
     한국어 화면에서만 그리고, 쿠팡 버튼 옆에 '네이버 스토어' 버튼을 나란히 둡니다.
     영어판에는 네이버 링크를 넣지 않으므로 영어 화면에는 나오지 않습니다. */
  function hasNaver(l) { return LANG !== 'en' && !!(l && l.naver && l.naver.length); }

  /* 쿠팡 버튼 옆에 나란히 붙는 작은 네이버 버튼 (가격 표시) */
  function naverPill(o) {
    return '<a class="shop-naver" href="' + esc(o.url) + '" target="_blank" rel="noopener sponsored"' +
      ' title="' + esc(o.product + (o.store ? ' · ' + o.store : '')) + '"' +
      ' aria-label="' + esc(o.product + UI.shop.naverAria) + '">' +
      '<span class="shop-k">' + esc(UI.shop.naverK) + '</span>' +
      (o.price ? '<b>' + won(o.price) + '</b>' : '') +
      unitHtml(o) + '</a>';
  }

  /* 쿠팡 상품이 없는 성분(비사보롤) — 네이버 상품 카드 */
  function naverCard(o) {
    return '<a class="shop-naver-card" href="' + esc(o.url) + '" target="_blank" rel="noopener sponsored"' +
      ' aria-label="' + esc(o.product + UI.shop.naverAria) + '">' +
      '<span class="shop-top"><span class="shop-k">' + esc(UI.shop.naverK) + '</span>' +
      (o.store ? '<span class="shop-ing">' + esc(o.store) + '</span>' : '') + '</span>' +
      '<span class="shop-t">· ' + esc(o.product) + (o.price ? ' <b>(' + won(o.price) + ')</b>' : '') + '</span></a>';
  }

  function naverCards(list) {
    if (!hasNaver({ naver: list })) return '';
    return list.map(naverCard).join('');
  }

  function shopAnchor(l, cls) {
    if (!l) return '';
    /* 테무는 제휴 링크·가격·사은품을 한 줄로 보여 주고 바로 아래에 할인코드 (2026-12-11 사용자 요청) */
    if (isTemu(l)) return shopOfferRow(offersOf(l)[0], false, true) + temuCodeHtml(l);
    /* 두 곳 이상에서 팔면 쇼핑몰별 가격 비교 행으로 (2026-12-11 사용자 요청) */
    var offs = offersOf(l);
    /* 올리브영에만 있는 상품은 쿠팡 버튼 대신 판매처 행으로 (2026-12-12) */
    if (offs.length > 1 || (!l.url && offs.length === 1)) return shopCompareHtml(l, offs, false);
    var price = l.price ? ' <b>(' + won(l.price) + ')</b>' : '';
    var co = (l.url || l.q || l.amz) ? '<a class="' + cls + (isTemu(l) ? ' shop-a-temu' : '') + '" href="' + esc(shopHref(l)) + '" target="_blank" rel="noopener sponsored">' +
      '<span class="shop-top"><span class="shop-k">' + shopK(l) + '</span>' +
      '<span class="shop-ing">' + esc(l.ing) + '</span></span>' +
      '<span class="shop-t">· ' + esc(l.product) + price + '</span>' +
      unitHtml(l, 'span') +
      '</a>' + temuCodeHtml(l) : '';
    var nv = hasNaver(l) ? (l.naver.length > 1
      ? '<span class="shop-naver-col">' + l.naver.map(naverPill).join('') + '</span>'
      : l.naver.map(naverPill).join('')) : '';
    if (co && nv) return '<div class="shop-pair">' + co + nv + '</div>';
    if (co) return co;
    if (nv) return '<div class="shop-pair">' + nv + '</div>';
    return '';
  }

  function shopMini(l) {
    var out = '<a class="shop-mini' + (isTemu(l) ? ' shop-mini-temu' : '') + '" href="' + esc(shopHref(l)) + '" target="_blank" rel="noopener sponsored"' +
      ' aria-label="' + esc(l.product + shopAria(l)) + '">' + esc(isTemu(l) ? UI.shop.miniTemu : UI.shop.mini) + '</a>';
    if (hasNaver(l)) {
      out += '<a class="shop-mini shop-mini-naver" href="' + esc(l.naver[0].url) + '" target="_blank" rel="noopener sponsored"' +
        ' aria-label="' + esc(l.naver[0].product + UI.shop.naverAria) + '">' + esc(UI.shop.naverMini) + '</a>';
    }
    return out;
  }

  /* ---------------- 대표 상품 블록 제목 (2026-12-10 사용자 요청 · 2026-12-12 전수 점검) --------------
     `이 성분`처럼 무엇을 말하는지 알 수 없는 제목 대신, 그 카드에 실제로 붙은
     제품의 성분명을 씁니다. 상품이 둘 이상이면 **블록에 든 성분을 모두** `·`로 이어
     적습니다 — 첫 상품 이름만 쓰면 `아연 15mg 대표 상품` 안에 오메가3·판토텐산이
     들어 있는 것처럼 제목과 내용이 어긋나기 때문입니다.
     data.js의 상품에 `head`(짧은 이름)가 있으면 그것을 씁니다 — 두피·헤어·도구처럼
     성분이 아니라 제품 이름인 경우입니다.
     성분명은 제품 표기(`ing`)에서 함량·제형·수식어를 덜어 냅니다. */

  /* 성분 표기 끝에 붙는 제형·수식어 — 앞에 띄어쓰기가 있을 때만 덜어 냅니다
     (`노워시`의 `워시`처럼 단어 안쪽 글자는 건드리지 않음) */
  var SHOP_FORM_KO = /\s(바디로션|바디워시|트리트먼트|헤어팩|헤어세럼|헤어오일|헤어미스트|헤어크림|스케일러|풋크림|핸드크림|선크림|수분|보습|진정|세럼|크림|앰플|토너|로션|패드|샴푸|워시|미스트|에센스|오일|젤|밤|패치|클렌저|폼|안대|티슈|가습기|커버|타월|스팟|모공|재생|함유|베이스|바디|스틱|롤러|브러시|마사지기|토닉|rTG)$/;
  var SHOP_FORM_EN = /\s(serums?|creams?|toners?|lotions?|pads?|shampoos?|washes|wash|mists?|essences?|oils?|gels?|balms?|patches|patch|cleansers?|foams?|treatments?|masks?|tissues?|humidifiers?|covers?|towels?|spots?|body|moisturisers?|moisturizers?|ampoules?|sunscreen|sticks?|rollers?|brushes?|devices?|tonics?|rTG)$/i;
  var SHOP_ADJ_KO = /^(고함량|순한|저자극|무향|리포좀|피토|저분자|유기농|고순도|데일리)\s*/;
  var SHOP_ADJ_EN = /^(gentle|mild|light|low-?pH|high-?strength|soothing|liposomal|phyto|low-molecular|fragrance-free|daily)\s*/i;
  /* 성분이 아니라 쓰임을 말하는 낱말 — 제목에 따로 세우지 않습니다 */
  var SHOP_FILLER = /^(수분|보습|진정|재생|보호|쿨링|케어|모공|스팟|바디|얼굴|헤어|두피|water|moisture|hydration|soothing|calming|recovery|repair|care)$/i;
  /* 함량 표기 — `아연 15mg`, `비타민C 1,000mg`, `2.5~5g`, `우레아 10~20%` */
  var SHOP_DOSE = /[\d.,]+\s*(?:[~\-–]\s*[\d.,]+\s*)?(?:%|mg|mcg|μg|iu|ml|l|g)\b|[\d.,]+\s*(?:[~\-–]\s*[\d.,]+\s*)?(?:%|정|캡슐|포|병|매|개|회|분)/gi;

  function shopPlainIng(raw) {
    var v = String(raw === undefined || raw === null ? '' : raw);
    /* 짧은 괄호(`판토텐산(B5)`)는 성분 이름의 일부라 남기고, 긴 괄호 설명만 덜어 냅니다 */
    v = v.replace(/\(([^)]{5,})\)/g, ' ');
    v = v.replace(/([^\s])\s+\(/g, '$1(').replace(/\)\s+/g, ') ');
    v = v.replace(SHOP_DOSE, ' ').replace(/SPF\s*\d+\+?/gi, ' ');
    return v.replace(/\s+/g, ' ').trim();
  }

  /* 제품 하나의 성분 표기 → 성분 이름들 (`병풀·마데카소사이드` → 병풀, 마데카소사이드) */
  function shopIngNames(raw) {
    var parts = shopPlainIng(raw).split(/\s*[·+&/,]\s*/);
    var out = [], i, v, m, k;
    for (i = 0; i < parts.length; i++) {
      v = parts[i].trim();
      for (k = 0; k < 4; k++) {
        m = v.match(SHOP_FORM_KO) || v.match(SHOP_FORM_EN);
        if (!m || v.length <= m[1].length + 2) break;
        v = v.slice(0, v.length - m[1].length - 1).trim();
      }
      for (k = 0; k < 3; k++) v = v.replace(SHOP_ADJ_KO, '').replace(SHOP_ADJ_EN, '').trim();
      if (SHOP_FILLER.test(v.replace(/\(.*\)/, '').trim())) continue;
      if (v.replace(/\s/g, '').length >= 2) out.push(v);
    }
    return out;
  }

  /* 블록에 든 이름 모음 — 중복은 물론, 한쪽이 다른 쪽에 들어 있으면
     (`얼굴 괄사` ⊂ `얼굴 괄사 모양 선택`) 짧은 쪽 하나만 남깁니다 */
  function shopIngList(links, fallbackIng) {
    var names = [], i, j, list;
    function add(name) {
      var k = name.replace(/\s/g, '').toLowerCase(), at = -1;
      for (var s = 0; s < names.length; s++) {
        var sk = names[s].replace(/\s/g, '').toLowerCase();
        if (sk === k || sk.indexOf(k) > -1) return;
        if (k.indexOf(sk) > -1) at = s;
      }
      if (at > -1) names[at] = name; else names.push(name);
    }
    for (i = 0; i < (links || []).length; i++) {
      list = links[i].head ? [links[i].head] : shopIngNames(links[i].ing);
      for (j = 0; j < list.length; j++) add(list[j]);
    }
    if (!names.length && fallbackIng) {
      list = shopIngNames(fallbackIng);
      for (j = 0; j < list.length; j++) add(list[j]);
    }
    return names;
  }

  /* 블록 제목 — `아연·오메가3·판토텐산(B5) 추천 영양제`, `판테놀·세라마이드 대표 상품`.
     4가지가 넘으면 제목만 길어지므로 묶어서 말합니다(한 성분만 골라 쓰지 않음). */
  function shopTitle(r, links) {
    /* data.js에서 결과마다 제목을 따로 정한 경우 (예: 등드름 = 살리실산·징크) */
    if (r && r.shopHead) return r.shopHead;
    if (r && r.kind === 'wash') return UI.shop.titleWash;
    if (r && r.kind === 'eye') return UI.shop.titleEye;
    var names = shopIngList(links, r && r.ing);
    var kind = (r && r.kind) || '';
    var one = kind === 'inner' ? UI.shop.titleInner
      : kind === 'tool' ? UI.shop.titleTool : UI.shop.titleMain;
    if (!names.length) return UI.shop.titleFallback;
    if (names.length > 3) {
      return kind === 'inner' ? UI.shop.titleManyInner
        : kind === 'tool' ? UI.shop.titleManyTool : UI.shop.titleMany;
    }
    return names.join(UI.shop.nameJoin) + ' ' + one;
  }

  /* ---------------- 2026-12-12 이너뷰티·도구 순위 카드 (사용자 요청) ----------------
     `shopIds`에 적은 순서가 곧 순위입니다 — 이너뷰티는 특징·함량 부합도 → 복용 편의 → 가성비,
     도구는 용도 적합도 → 쓰기 편한지 → 값 순으로 골랐습니다. 건기식은 치료가 아니므로
     장점 한 줄과 순위 기준만 적고 효능·치료 표현은 쓰지 않습니다. */
  function rankChip(i) {
    var n = ['1', '2', '3'][i];
    if (!n) return '';
    return '<span class="rank-chip rank-' + n + '">' + esc('적합도 ' + n + '위') + '</span>';
  }

  function goodHtml(l) {
    return (l && l.good) ? '<p class="shop-good">' + esc(l.good) + '</p>' : '';
  }

  function rankCard(l, i, withRank) {
    var anchor = shopAnchorShort(l, true);   /* 카드 제목이 이미 제품 이름 — 비교 묶음 머리의 이름 줄은 빼기 */
    if (!anchor) return '';
    return '<div class="rank-card">' +
      '<div class="rank-head">' + (withRank ? rankChip(i) : '') +
      '<span class="rank-name">' + esc(l.brief || l.short || l.product || l.ing || '') + '</span></div>' +
      anchor + goodHtml(l) + '</div>';
  }

  function rankBlock(r, links) {
    if (!links || !links.length) return '';
    var withRank = !!(r && r.kind === 'inner');
    var out = '<div class="rank-list' + (withRank ? '' : ' rank-list-tool') + '">' +
      links.map(function (l, i) { return rankCard(l, i, withRank); }).join('') + '</div>';
    if (withRank && r.rankWhy) {
      out += '<p class="rank-why"><b>' + esc('순위 기준') + '</b>' + esc(' ' + r.rankWhy) + '</p>';
    }
    return out;
  }

  /* 제품 차이 자세히 — 대표 상품 아래에 접히는 비교 (2026-12-12)
     data.js 상품의 `diff` 배열(같은 성분 대안과의 차이)을 그대로 펼쳐 보여 줍니다.
     설명이 있는 상품에만 붙고, 없으면 아무것도 그리지 않습니다. */
  function shopDiffMoreHtml(l) {
    if (!l || !l.diff || !l.diff.length) return '';
    return '<details class="shop-more">' +
      '<summary class="shop-more-sum">' + esc('제품 차이 · 자세히') + '</summary>' +
      '<ul class="shop-more-list">' +
      l.diff.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
      '</ul></details>';
  }

  function shopBlock(links, title, diffHtml, r) {
    if (!links || !links.length) return '';
    var head = title || UI.shop.titleFallback;
    var isRank = !!(r && (r.kind === 'inner' || r.kind === 'tool'));
    /* 성분 비교 캐러셀이 들어가면 예전 두 제품 한 줄 차이(diffHtml)는 빼서 같은 말을 두 번 하지 않습니다.
       (그 차이 문구는 두 제품 기준으로 쓰인 것이라 세 제품 비교와 나란히 두면 오해를 줍니다.) */
    var cmpSeen = {}, cmpOn = false;
    var body = isRank ? rankBlock(r, links)
      : links.map(function (l) {
        var c = prcOf(l);
        if (!c) return shopAnchor(l, 'shop-a') + shopDiffMoreHtml(l);
        if (cmpSeen[c.key]) return '';   /* 한 블록에 같은 성분이 두 번 나오면 캐러셀은 한 번만 */
        cmpSeen[c.key] = true;
        cmpOn = true;
        return prcCarouselHtml(l);
      }).join('');
    return '<section class="shop" aria-label="' + esc(head) + '">' +
      '<div class="shop-head">' +
      '<h2 class="shop-h">' + esc(head) + '</h2></div>' +
      body +
      (cmpOn ? '' : (diffHtml || '')) +
      '</section>';
  }

  /* ---------------- 고민 카드마다 인기 제품 2개 + 차이 ----------------
     2026-12-10 사용자 요청: 복합 결과의 `고민별 추천` 카드 안에 그 고민에 맞는
     인기 제품 두 개를 바로 눌러 볼 수 있게 넣고, 두 제품 중 뭘 살지 한 줄로
     고르게 합니다. 상품 id는 data.js의 SHOP_LINKS에 있는 것만 씁니다(링크를
     지어내지 않음). 약국 전용 일반의약품 카드에는 링크를 붙이지 않습니다. */

  /* 이 고민 카드에 붙일 제품 두 개.
     2026-12-10 사용자 지적: 카드에 뜨는 상품은 그 고민의 `추천 성분` 제품이어야 합니다
     (예: '세라마이드 + 스쿠알란' 카드에 판테놀 밤이 나오면 안 됨). 그래서 상품 목록은
     data.js의 `shopIds` 하나만 봅니다 — 추천 성분 순서대로 적힌, 성분이 맞는 제품입니다. */
  function shopPair(r) {
    if (!r) return [];
    return cap(shopLinksForResult(r), 2);   /* 약국 전용 일반의약품은 shopLinksForResult가 빈 배열 */
  }

  /* 두 제품의 차이 한 줄 — '둘 중 하나를 고르는 같은 성분·비슷한 역할' 쌍에만.
     2026-12-10 사용자 지시: 온열 안대 + 리드 클리너, 약산성 샴푸 + 두피 토닉, 세라마이드 크림 + 스쿠알란 세럼,
     우레아 풋크림 + 바셀린처럼 용도·단계가 달라 함께 쓰는 제품에는 차이 줄을 넣지 않습니다.
     상품마다 data.js의 `vs`(상대 id → 실제 성분·후기 비교 한 줄)가 있는 쌍에만 보입니다. */
  function shopDiffLine(a, b) {
    if (!a || !b) return '';
    if (a.vs && a.vs[b.id]) return a.vs[b.id];
    if (b.vs && b.vs[a.id]) return b.vs[a.id];
    return '';
  }

  function shopDiffHtml(pair) {
    if (!pair || pair.length < 2) return '';
    var line = shopDiffLine(pair[0], pair[1]);
    if (!line) return '';
    return '<p class="shop-diff"><b>' + esc(UI.shop.diffK) + '</b>' + esc(' ' + line) + '</p>';
  }

  /* 카드 안 — 짧은 이름 + 용량·10g 단가 */
  function shopAnchorShort(l, hideName) {
    if (!l) return '';
    if (isTemu(l)) return shopOfferRow(offersOf(l)[0], false, false) + temuCodeHtml(l);
    /* 카드 안에서도 판매처가 두 곳 이상이면 단가 순 비교 행으로
       (영어는 제품명을 줄 안에 넣으므로 묶음 머리의 이름 줄은 빼 중복을 막습니다) */
    var offs = offersOf(l);
    if (offs.length > 1 || (!l.url && offs.length === 1)) return shopCompareHtml(l, offs, true, hideName || LANG === 'en');
    var price = l.price ? ' <b>(' + won(l.price) + ')</b>' : '';
    var co = '<a class="shop-a shop-a-sm' + (isTemu(l) ? ' shop-a-temu' : '') + '" href="' + esc(shopHref(l)) + '" target="_blank" rel="noopener sponsored"' +
      ' aria-label="' + esc((l.short || l.product) + shopAria(l)) + '">' +
      '<span class="shop-k">' + shopK(l) + '</span>' +
      '<span class="shop-t">' + esc(l.short || l.product) + price + '</span>' +
      unitHtml(l, 'span') +
      '</a>' + temuCodeHtml(l);
    if (!hasNaver(l)) return co;
    /* 네이버 상품이 둘이면 세로로 쌓아 쿠팡 버튼 폭을 지킵니다 */
    var nv = l.naver.length > 1
      ? '<span class="shop-naver-col shop-naver-col-sm">' + l.naver.map(naverPill).join('') + '</span>'
      : l.naver.map(naverPill).join('');
    return '<div class="shop-pair shop-pair-sm">' + co + nv + '</div>';
  }

  /* 제품 설명 — 성분·사용감·민감도·후기 포인트 (data.js `desc`) */
  function shopDescHtml(l) {
    if (!l || !l.desc) return '';
    return '<p class="shop-desc">' + esc(l.desc) + '</p>';
  }

  /* 고민 카드 안의 한 줄 상품 — 비교 자료가 있으면 '제품 비교' 접기를 함께 붙입니다 (2026-12-13)
     고민 카드마다 캐러셀을 펼쳐 두면 카드가 너무 길어져, 여기서는 접어 두고 누를 때만 보입니다. */
  function prcMoreHtml(l) {
    var c = prcOf(l);
    if (!c) return '';
    var n = c.products.length;
    return '<details class="prc-more"><summary class="prc-more-sum">' +
      esc(lvFill(UI.shop.cmpOpen, ['n', n])) + '</summary>' +
      prcCarouselHtml(l) + '</details>';
  }

  /* 상품 하나 = 버튼(쿠팡 + 네이버) + 바로 아래 설명 */
  function shopItemHtml(l) {
    var anchor = shopAnchorShort(l);
    if (!anchor) return '';
    return '<div class="shop-row">' + anchor + shopDescHtml(l) + prcMoreHtml(l) + '</div>';
  }


  /* 고민별 추천 카드 안의 상품 블록 */
  function mixShopHtml(r) {
    var pair = shopPair(r);
    if (!pair.length) return '';
    return '<div class="shop" role="group" aria-label="' + esc(UI.shop.cardAria) + '">' +
      '<div class="shop-head">' +
      '<b class="shop-h">' + esc(UI.shop.pickTitle) + '</b></div>' +
      pair.map(shopItemHtml).join('') +
      shopDiffHtml(pair) +
      '</div>';
  }

  /* ---------------- 증상별 시너지 기본 기초 (2026-12-10, 2026-12-13 세안제 추가) ----------------
     결과 카드에 `그 증상·성분과 함께 쓰면 시너지가 나는` 세안제 + 수분 세럼 + 보습 크림을
     한 벌로 붙이고, 왜 함께 쓰면 좋은지 두 줄로 설명합니다.
     카드에 이미 보여 준 대표 상품(`taken`)과 같은 제품은 건너뛰고 다음 후보를 씁니다 —
     같은 제품이 한 화면에 두 번 나오지 않게 하기 위해서입니다. */

  function synTitle() { return (SYNERGY && SYNERGY.title) || ''; }

  function synGroups() { return (SYNERGY && SYNERGY.groups) || []; }

  /* 결과 id 목록 → 그 고민들이 쓰는 시너지 묶음 (고른 순서대로, 중복 없이) */
  function synergyGroupsOf(ids) {
    var out = [], seen = {}, G = synGroups(), i, g;
    for (i = 0; i < (ids || []).length; i++) {
      for (g = 0; g < G.length; g++) {
        if (seen[G[g].key]) continue;
        if ((G[g].ids || []).indexOf(ids[i]) > -1) { seen[G[g].key] = true; out.push(G[g]); }
      }
    }
    return out;
  }

  function synergiesFor(r) { return r ? synergyGroupsOf([r.id]) : []; }

  /* 세안제 자리 제한 — 세안제는 얼굴 고민 카드에만 붙입니다.
     세안제 자체를 고르는 결과(kind 'wash', 릴스 세안제 10종 'cos-cleanser')와 눈가 결과에는
     같은 성격의 상품이 이미 대표 상품으로 있어 중복이 되므로 세안제 자리를 비웁니다.
     바디·두피·헤어 고민은 얼굴 세안제가 맞지 않아 역시 붙이지 않습니다. */
  function synCleanserAllow(results) {
    for (var i = 0; i < (results || []).length; i++) {
      var r = results[i];
      if (!r) continue;
      if (r.kind === 'wash' || r.kind === 'eye' || r.id === 'cos-cleanser') return { cleanser: false };
      if (partOf(r) !== 'face') return { cleanser: false };
    }
    return null;
  }

  /* 묶음 하나의 제품 — 세안 → 수분 세럼 → 보습 크림 순서.
     taken 에 없는 첫 후보만 (없으면 그 자리는 비웁니다). allow[slot] === false 면 그 자리는 건너뜁니다. */
  function synergyItems(group, taken, allow) {
    var out = [], slots = ['cleanser', 'serum', 'cream'], s, i, cands, link;
    for (s = 0; s < slots.length; s++) {
      if (allow && allow[slots[s]] === false) continue;
      cands = group[slots[s]] || [];
      for (i = 0; i < cands.length; i++) {
        if (taken[cands[i].id]) continue;
        link = shopById(cands[i].id);
        if (!link) continue;
        taken[cands[i].id] = true;
        out.push({ link: link, role: cands[i].role || '' });
        break;
      }
    }
    return out;
  }

  /* 왜 시너지가 나는지 — 두 줄 */
  function synWhyHtml(lines) {
    if (!lines || !lines.length) return '';
    var out = [], i;
    for (i = 0; i < lines.length; i++) out.push('<span class="syn-l">' + esc(lines[i]) + '</span>');
    return '<p class="syn-why">' + out.join('') + '</p>';
  }

  /* 제품 역할 라벨 — `수분 세럼 · 저분자 히알루론산`을 [작은 역할 이름] + [큰 성분명]으로.
     2026-12-10 사용자 요청: 성분을 작은 회색 알약이 아니라 크고 굵게 보여 줍니다. */
  function synRoleHtml(role) {
    if (!role) return '';
    var v = String(role), cut = v.indexOf('·'), cap = '', ing = v.trim();
    if (cut > -1) {
      cap = v.slice(0, cut).trim();
      ing = v.slice(cut + 1).trim();
    }
    return '<p class="syn-cap">' +
      (cap ? '<span class="syn-role">' + esc(cap) + '</span>' : '') +
      '<b class="syn-ing">' + esc(ing) + '</b></p>';
  }

  /* 블록 하나 — 묶음이 여럿이면 묶음 이름을 붙여 차례로 (opts.allow 는 자리별 on/off) */
  function synergyBlockHtml(groups, takenIds, limit, opts) {
    var taken = {}, rows = [], name, items, i, max = limit || 9, allow = (opts && opts.allow) || null;
    for (i = 0; i < (takenIds || []).length; i++) taken[takenIds[i]] = true;
    for (i = 0; i < (groups || []).length && rows.length < max; i++) {
      items = synergyItems(groups[i], taken, allow);
      if (!items.length) continue;
      rows.push({ g: groups[i], items: items });
    }
    if (!rows.length || !synTitle()) return '';
    var body = '', many = rows.length > 1;
    for (i = 0; i < rows.length; i++) {
      name = many ? '<p class="syn-g">' + esc(rows[i].g.name || '') + '</p>' : '';
      body += name + synWhyHtml(rows[i].g.why) + rows[i].items.map(function (it) {
        return '<div class="syn-item">' + synRoleHtml(it.role) +
          '<div class="shop-row">' + shopAnchorShort(it.link) + shopDescHtml(it.link) + '</div>' +
          '</div>';
      }).join('');
    }
    return '<section class="shop syn" aria-label="' + esc(synTitle()) + '">' +
      '<div class="shop-head">' +
      '<h2 class="shop-h">' + esc(synTitle()) + '</h2></div>' + body + '</section>';
  }

  /* 루틴의 수분·보습 단계에 붙일 증상별 제형 힌트 (고른 얼굴 고민의 첫 묶음 기준) */
  function routineHint(ids) {
    var gs = synergyGroupsOf(ids), h = {}, i;
    for (i = 0; i < gs.length; i++) {
      if (gs[i].hydTxt && !h.hyd) h.hyd = gs[i].hydTxt;
      if (gs[i].moTxt && !h.mo) h.mo = gs[i].moTxt;
    }
    return h;
  }

  /* 공정위 대가성 고지 — 쿠팡 링크가 보이는 화면 하단에 */
  function shopNoteHtml() {
    /* 쿠팡 파트너스 고지 + 네이버 쇼핑 커넥트 고지를 한 블록에 이어 씁니다 */
    return '<p class="shop-note">' + esc(SHOP_NOTE) +
      (NAVER_NOTE ? '<br>' + esc(NAVER_NOTE) : '') + '</p>';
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

  /* 결과 화면은 그 결과에 추천된 성분끼리만 봅니다(withKit 없음).
     제품함에 담아 둔 제품 성분까지 섞는 것은 제품함 탭의 경고에서만 합니다. */
  function actsInPlay(list, withKit) {
    var acts = {}, i, k, a;
    for (i = 0; i < list.length; i++) {
      var ra = actsOf(resultById(list[i].id));
      for (a = 0; a < ra.length; a++) acts[ra[a]] = true;
    }
    if (!withKit) return acts;
    var owned = kitOwned();
    for (i = 0; i < owned.length; i++) {
      var pa = owned[i].acts || [];
      for (k = 0; k < pa.length; k++) acts[pa[k]] = true;
    }
    return acts;
  }

  function conflictWarnings(list, withKit) {
    var acts = actsInPlay(list || [], withKit);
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
  function shownWarnings(list, withKit) {
    return conflictWarnings(list || [], withKit).slice(0, 2);
  }

  /* 충돌 주의에 이미 나온 조합은 '같이 쓰면 안 됨'에서 빼서 같은 조합이 두 번 나오지 않게 합니다 */
  function banTagsAfterWarnings(list, withKit) {
    var ws = shownWarnings(list, withKit);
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

  function warnBadgeHtml(list, withKit) {
    var ws = conflictWarnings(list || [], withKit);
    if (!ws.length) return '';
    var shown = shownWarnings(list, withKit);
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

  /* ---------------- 내 제품함 → 아침·저녁 루틴 (2026-12-12) ----------------
     제품함(sg_kit_)에 담아 둔 제품을 오늘 루틴 순서 안에 넣습니다.
     순서는 기존 규칙 그대로 — 세안 → 토너·각질 → 수분 → 눈가 → 보습 → 연고 → 오일 → 선크림.
     이름·성분으로 단계를 알 수 없는 제품은 '기타'로 밀지 않고 `단계 확인 필요`에 모아
     사용자가 직접 고르게 합니다 (고른 단계는 sg_kstage_ 에 제품별로 저장). */

  var KIT_STAGE_KEY = 'sg_kstage_';
  var KIT_STAGE_RANK = { cleanse: 10, exfol: 20, hyd: 30, eye: 35, moist: 40, oint: 50, oil: 60, sun: 70 };
  var KIT_STAGE_LABEL = {
    cleanse: '세안 단계', exfol: '토너·각질 단계', hyd: '수분 단계', eye: '눈가 단계',
    moist: '보습 단계', oint: '연고 단계', oil: '오일 단계', sun: '선크림 단계'
  };
  /* 단계 확인 필요 — 사용자가 직접 고르는 버튼 (루틴 순서대로) */
  var KIT_STAGE_CHOICES = [
    { st: 'cleanse', t: '세안' }, { st: 'exfol', t: '토너·각질' }, { st: 'hyd', t: '수분' },
    { st: 'eye', t: '눈가' }, { st: 'moist', t: '보습' }, { st: 'oint', t: '연고' },
    { st: 'oil', t: '오일' }, { st: 'sun', t: '선크림' }
  ];
  /* 이름만으로는 겔·연고를 가르기 어려운 기본 제품은 제품 id로 한 번 더 짚어 둡니다 */
  var KIT_STAGE_BY_ID = {
    acnon: 'oint', acrin: 'oint', patima: 'oint', sevita: 'oint', azelia: 'oint',
    melatoning: 'oint', noscarna: 'oint', 'acne-patch': 'oint',
    panthenol: 'moist', cica: 'moist', ceramide: 'moist', oat: 'moist',
    'bha-toner': 'exfol', 'aha-toner': 'exfol', 'pha-toner': 'exfol',
    niacinamide: 'hyd', retinol: 'hyd', vitc: 'hyd', aloe: 'hyd', 'ha-serum': 'hyd'
  };
  /* 제품 이름 → 단계. 기존 STEP_RULES와 같은 차례로 봅니다 */
  var KIT_STAGE_RULES = [
    { st: 'sun', re: /선크림|자외선 ?차단|sunscreen|spf/i },
    { st: 'cleanse', re: /세안|클렌징|클렌저|폼|미온수|미지근한|cleans|cleanser|foam/i },
    { st: 'oint', re: /연고|애크논|파티마|아젤리아|아젤라산|멜라토닝|세비타비|패치|살리실산|히드로퀴논|벤조일|ointment|patch|benzoyl|hydroquinone|salicylic|azelaic/i },
    { st: 'eye', re: /아이크림|eye ?cream/i },
    { st: 'moist', re: /크림|로션|밤$|버터|cream|lotion|balm|butter|moistur/i, not: /토너|패드|필링|toner|pad|exfoli/i },
    { st: 'exfol', re: /토너|패드|필링|각질|BHA|AHA|PHA|LHA|toner|pad|exfoli/i },
    { st: 'hyd', re: /세럼|앰플|에센스|로션|(^|[^아])젤|수분|serum|ampoule|essence|lotion|(^|[^a])gel|hydrat/i },
    { st: 'oil', re: /오일|스쿠알란|바셀린|oil|squalane|petrolat/i }
  ];
  /* 이름으로 못 알아볼 때만 — 성분 계열이 분명한 것만 단계를 짚습니다 */
  var KIT_ACT_STAGE = [
    { st: 'oint', acts: ['nsaid', 'bpo', 'hydroquinone', 'azelaic', 'scar', 'patch'] },
    { st: 'moist', acts: ['barrier', 'soothing'] },
    { st: 'hyd', acts: ['ha'] }
  ];
  /* '수분 단계 · 세럼'의 제형 낱말 */
  var KIT_FORM_RULES = [
    [/선크림|자외선 ?차단|sunscreen|spf/i, '선크림'],
    [/아이크림|eye ?cream/i, '아이크림'],
    [/클렌저|클렌징|폼|cleanser|foam/i, '클렌저'],
    [/토너|패드|toner|pad/i, '토너'],
    [/앰플|ampoule/i, '앰플'],
    [/세럼|serum/i, '세럼'],
    [/에센스|essence/i, '에센스'],
    [/로션|lotion/i, '로션'],
    [/크림|cream/i, '크림'],
    [/젤|겔|gel/i, '젤'],
    [/오일|oil/i, '오일'],
    [/연고|ointment/i, '연고'],
    [/패치|patch/i, '패치'],
    [/밤$|버터|balm|butter/i, '밤']
  ];
  var KIT_FORM_RE = /크림|로션|세럼|앰플|에센스|토너|패드|젤|겔|오일|연고|패치|버터|클렌저|클렌징|폼|선크림|아이크림|cream|lotion|serum|ampoule|essence|toner|pad|gel|oil|ointment|patch|balm|butter|cleanser|foam|sunscreen|spf/gi;

  function kitStageOf(p) {
    var saved = safeGet(KIT_STAGE_KEY + p.id);
    if (saved && KIT_STAGE_LABEL[saved]) return saved;
    if (!p.custom && KIT_STAGE_BY_ID[p.id]) return KIT_STAGE_BY_ID[p.id];
    var n = p.name || '', i, k;
    for (i = 0; i < KIT_STAGE_RULES.length; i++) {
      var rule = KIT_STAGE_RULES[i];
      if (rule.not && rule.not.test(n)) continue;
      if (rule.re.test(n)) return rule.st;
    }
    var acts = p.acts || [];
    for (i = 0; i < KIT_ACT_STAGE.length; i++) {
      for (k = 0; k < KIT_ACT_STAGE[i].acts.length; k++) {
        if (acts.indexOf(KIT_ACT_STAGE[i].acts[k]) > -1) return KIT_ACT_STAGE[i].st;
      }
    }
    return '';
  }

  function kitFormWord(p) {
    var n = p.name || '';
    for (var i = 0; i < KIT_FORM_RULES.length; i++) if (KIT_FORM_RULES[i][0].test(n)) return KIT_FORM_RULES[i][1];
    return '';
  }

  /* 그 단계에 왜 들어갔는지 한 줄 — 예: '수분 단계 · 세럼' */
  function kitWhy(p, st) {
    var label = KIT_STAGE_LABEL[st] || '', form = kitFormWord(p);
    if (!form || label.indexOf(form) > -1) return label;
    return label + ' · ' + form;
  }

  /* 시간대 규칙 (2026-12-12) — `use` 문구만으로는 히드로퀴논(멜라토닝)·과산화벤조일(파티마겔)처럼
     밤 1회인 연고를 아침 줄에 넣게 됩니다. 제품 id → 안내 문구 → 제품 이름 순으로 읽습니다. */
  var KIT_WHEN_BY_ID = {
    melatoning: 'pm', acrin: 'pm', patima: 'pm', azelia: 'pm', 'acne-patch': 'pm',
    retinol: 'pm', 'aha-toner': 'pm',
    /* 영어판 제품함 id — 같은 시간대 규칙을 씁니다 (2026-12-12) */
    bpo: 'pm', sa2: 'pm', azelaic: 'pm', hydroquinone: 'pm', adapalene: 'pm'
  };
  var KIT_WHEN_PM_NAME = /멜라토닝|히드로퀴논|레티놀|레티날|아다팔렌|디페린|AHA|글리콜|락틱|hydroquinone|retin|adapalene/i;
  var KIT_WHEN_AM_NAME = /선크림|자외선 ?차단|sunscreen|spf/i;

  function kitWhenOf(p) {
    if (!p) return '';
    if (!p.custom && KIT_WHEN_BY_ID[p.id]) return KIT_WHEN_BY_ID[p.id];
    var u = String(p.use || '');
    if (/밤에만|밤만|밤\s?1번|밤\s?한\s?번|저녁에만|저녁|night|pm only/i.test(u)) return 'pm';
    if (/아침에만|아침만|morning|am only/i.test(u)) return 'am';
    if (/아침/.test(u) && !/밤|저녁/.test(u)) return 'am';
    var n = String(p.name || '');
    if (KIT_WHEN_PM_NAME.test(n)) return 'pm';
    if (KIT_WHEN_AM_NAME.test(n)) return 'am';
    return '';
  }

  /* 어느 부위 제품인지 — 얼굴 줄에 섞으면 안 되는 이름만 갈라 둡니다 */
  function kitPartOf(p) {
    var n = p.name || '';
    if (/샴푸|두피|스케일러|토닉|scalp|shampoo|tonic/i.test(n)) return 'scalp';
    if (/헤어|컨디셔너|린스|트리트먼트|hair|conditioner|rinse/i.test(n)) return 'hair';
    if (/바디|핸드|풋|뒤꿈치|발꿈치|데오|샤워|워시|스크럽|body|hand|foot|deo|shower|wash|scrub/i.test(n)) return 'body';
    return 'face';
  }

  function kitNormName(s) {
    return String(s || '').replace(/\([^)]*\)/g, '').replace(/[\s·・,%~+]+/g, '').toLowerCase();
  }

  function kitCore(s) {
    return kitNormName(s).replace(KIT_FORM_RE, '');
  }

  /* 기본 뼈대로 채워 넣은 단계는 같은 단계의 내 제품이 있으면 그 이름으로 바꿔 보여 줍니다 */
  var KIT_PLACEHOLDER = { hyd: /^수분 세럼(\(|$)/, moist: /^보습 크림(\(|$)/, sun: /^선크림/ };

  function kitTakesStep(step, it) {
    if (typeof step !== 'string' || !step) return false;
    if (stepRank(step) !== KIT_STAGE_RANK[it.st]) return false;
    var s = kitNormName(step), n = kitNormName(it.p.name);
    if (n && (s === n || s.indexOf(n) > -1 || n.indexOf(s) > -1)) return true;
    var sc = kitCore(step), nc = kitCore(it.p.name);
    if (sc.length > 1 && nc.length > 1 && (sc.indexOf(nc) > -1 || nc.indexOf(sc) > -1)) return true;
    return !!(KIT_PLACEHOLDER[it.st] && KIT_PLACEHOLDER[it.st].test(step));
  }

  /* 루틴 한 줄 — 기존 단계 순서는 그대로 두고, 내 제품을 제 단계 자리에 넣습니다.
     2026-12-12: 같은 단계의 기본 줄이 이미 있으면 내 제품이 그 자리를 대신합니다
     (세라마이드 크림 → 장벽 크림 → 판테놀 크림처럼 크림이 2~3개 이어지던 문제). */
  function kitMixLine(steps, items) {
    var left = items.slice(), out = [], taken = {}, rankTaken = {}, i, k, it, r;
    function push(it, at) {
      r = KIT_STAGE_RANK[it.st];
      out.push({ t: it.p.name, why: it.why, kit: true, st: it.st, a: it.p.acts || [], r: r, i: at });
      rankTaken[r] = true;
    }
    /* 1) 이름·단계가 맞는 자리 — 내 제품이 그 기본 줄을 대신합니다 */
    for (i = 0; i < steps.length; i++) {
      for (k = 0; k < left.length; k++) {
        if (!kitTakesStep(steps[i], left[k])) continue;
        push(left[k], i);
        taken[i] = true;
        left.splice(k, 1);
        break;
      }
    }
    /* 2) 남은 내 제품 — 같은 단계의 빈 기본 줄을 차지합니다 */
    for (k = left.length - 1; k >= 0; k--) {
      it = left[k];
      for (i = 0; i < steps.length; i++) {
        if (taken[i] || stepRank(steps[i]) !== KIT_STAGE_RANK[it.st]) continue;
        push(it, i);
        taken[i] = true;
        left.splice(k, 1);
        break;
      }
    }
    /* 3) 기본 줄 — 내 제품이 차지한 단계의 나머지 기본 줄은 겹치지 않게 뺍니다 */
    for (i = 0; i < steps.length; i++) {
      if (taken[i]) continue;
      r = stepRank(steps[i]);
      if (rankTaken[r]) continue;
      out.push({ t: steps[i], r: r, i: i });
    }
    /* 4) 자리를 못 찾은 내 제품은 제 단계 순서에 붙입니다 */
    for (k = 0; k < left.length; k++) push(left[k], steps.length + k);
    out.sort(function (a, b) { return a.r - b.r || a.i - b.i; });
    return out;
  }

  /* 같은 단계 내 제품이 여럿이면 한꺼번에 다 바르지 않도록 한 줄로 묶습니다 (2026-12-12)
     — 연고·토너처럼 강한 단계는 2종부터, 수분 세럼은 3종부터 1종 고르기로 접습니다. */
  var KIT_FOLD_AT = { cleanse: 2, exfol: 2, hyd: 3, eye: 2, moist: 2, oint: 2, oil: 2, sun: 2 };
  var KIT_FOLD_TITLE = {
    cleanse: '세안 N종 · 하루 1종만',
    exfol: '토너·각질 N종 · 한 번에 1종만',
    hyd: '수분 N종 · 1~2종만',
    eye: '눈가 N종 · 1종만',
    moist: '보습 크림 N종 · 1종만',
    oint: '연고 N종 · 필요한 곳에 1종만',
    oil: '오일 N종 · 1종만',
    sun: '자외선 차단 N종 · 1종만'
  };

  var KIT_FOLD_TITLE_EN = {
    cleanse: 'N cleansers · one a day',
    exfol: 'N toners/exfoliants · one at a time',
    hyd: 'N serums · one or two',
    eye: 'N eye products · pick one',
    moist: 'N creams · pick one',
    oint: 'N treatments · one where it is needed',
    oil: 'N oils · pick one',
    sun: 'N sunscreens · pick one'
  };

  function kitFoldTitle(st, n) {
    var en = (typeof LANG !== 'undefined' && LANG === 'en');
    var tpl = (en ? (KIT_FOLD_TITLE_EN[st] || 'N products · pick one')
                  : (KIT_FOLD_TITLE[st] || (KIT_STAGE_LABEL[st] + ' N종 · 1종만')));
    return tpl.replace('N', n);
  }

  function kitStepHits(it, racts) {
    var a = (it && it.a) || [], i;
    for (i = 0; i < a.length; i++) if (racts && racts[a[i]]) return true;
    return false;
  }

  function kitFoldLine(line, racts) {
    if (!line || line.length < 2) return line;
    var i, k, bySt = {}, order = [];
    for (i = 0; i < line.length; i++) {
      var s = line[i];
      if (!s || typeof s === 'string' || !s.kit || s.fold || !s.st) continue;
      if (!bySt[s.st]) { bySt[s.st] = []; order.push(s.st); }
      bySt[s.st].push(i);
    }
    for (k = 0; k < order.length; k++) {
      var st = order[k], idx = bySt[st], at = KIT_FOLD_AT[st] || 2;
      if (idx.length < at) continue;
      var hits = [], rest = [];
      for (i = 0; i < idx.length; i++) {
        var it = line[idx[i]];
        if (kitStepHits(it, racts)) hits.push(it.t); else rest.push(it.t);
      }
      var names = hits.concat(rest);
      line[idx[0]] = {
        kit: true, fold: true, st: st, r: KIT_STAGE_RANK[st], i: line[idx[0]].i,
        t: kitFoldTitle(st, idx.length),
        why: (hits.length ? ((typeof LANG !== 'undefined' && LANG === 'en' ? "For today's concern: " : '오늘 고민엔 ') + hits[0] + ' — ') : '') + names.join(' · ')
      };
      for (i = 1; i < idx.length; i++) line[idx[i]] = null;
    }
    var out = [];
    for (i = 0; i < line.length; i++) if (line[i]) out.push(line[i]);
    return out;
  }

  /* 루틴 객체에 내 제품을 얹습니다 — 제품함이 비어 있으면 지금 그대로 돌려줍니다 */
  function kitRoutine(routine) {
    var out = { am: routine.am, pm: routine.pm, parts: routine.parts, ask: [], used: 0 };
    var owned = kitOwned(), i, k, m;
    if (!owned.length || routine.urgent) return out;
    /* 이 루틴이 고른 고민의 성분 계열 — 흉터 전용 제품을 가려내는 데 씁니다 */
    var racts = {}, rids = routine.ids || [];
    for (i = 0; i < rids.length; i++) {
      var ra = actsOf(resultById(rids[i]));
      for (m = 0; m < ra.length; m++) racts[ra[m]] = true;
    }
    var pool = { face: [], scalp: [], hair: [], body: [] };
    for (i = 0; i < owned.length; i++) {
      var p = owned[i], st = kitStageOf(p);
      if (!st) { out.ask.push(p); continue; }
      /* 흉터·자국 전용 제품은 아문 뒤(scar) 결과에서만 — 진행 중 염증·열린 상처 루틴에는 넣지 않습니다 */
      if (isScarName(p) && !racts.scar) continue;
      pool[kitPartOf(p)].push({ p: p, st: st, why: kitWhy(p, st), when: kitWhenOf(p) });
      out.used++;
    }
    var byKey = {}, order = [];
    if (routine.parts) {
      for (i = 0; i < routine.parts.length; i++) {
        var pr = routine.parts[i];
        byKey[pr.key] = { key: pr.key, am: pr.am.slice(), pm: pr.pm.slice() };
        order.push(pr.key);
      }
    } else {
      var only = (routine.partKeys && routine.partKeys.length) ? routine.partKeys[0] : 'face';
      byKey[only] = { key: only, am: routine.am.slice(), pm: routine.pm.slice() };
      order.push(only);
    }
    /* 오늘 루틴에 없는 부위의 제품은 그 부위 줄을 하나 더 만들어 넣습니다
       (얼굴 루틴에 바디 로션을 섞지 않으려고) */
    var extra = false;
    for (i = 0; i < PART_KEYS.length; i++) {
      k = PART_KEYS[i];
      if (!pool[k].length || byKey[k]) continue;
      byKey[k] = { key: k, am: [], pm: [] };
      order.push(k);
      extra = true;
    }
    for (i = 0; i < order.length; i++) {
      k = order[i];
      var rowObj = byKey[k], items = pool[k] || [], amIt = [], pmIt = [], n;
      for (n = 0; n < items.length; n++) {
        var it = items[n], amOk = true, pmOk = true;
        /* 선크림은 아침 단계 — 저녁 줄에는 넣지 않습니다 */
        if (it.st === 'sun') pmOk = false;
        /* 제품 안내의 시간 규칙 — '밤에만'은 아침 줄에 넣지 않고, '아침'은 저녁 줄에 넣지 않습니다 */
        if (it.when === 'pm') amOk = false;
        if (it.when === 'am') pmOk = false;
        if (amOk) amIt.push(it);
        if (pmOk) pmIt.push(it);
      }
      rowObj.am = kitFoldLine(kitMixLine(rowObj.am, amIt), racts);
      rowObj.pm = kitFoldLine(kitMixLine(rowObj.pm, pmIt), racts);
    }
    var parts = [];
    for (i = 0; i < order.length; i++) {
      var pv = byKey[order[i]];
      if (pv.am.length || pv.pm.length) parts.push(pv);
    }
    if (!extra && !routine.parts && parts.length === 1) {
      out.am = parts[0].am;
      out.pm = parts[0].pm;
      out.parts = undefined;
      return out;
    }
    out.parts = parts;
    return out;
  }

  /* 단계 하나 — 내 제품만 배지와 '어느 단계 · 무슨 제형' 한 줄을 함께 보여 줍니다 */
  function stepKitHtml(s) {
    if (!s || typeof s === 'string') return esc(s);
    if (!s.kit) return esc(s.t);
    return '<span class="stepkit">' +
      '<span class="stepkit-top"><i class="stepkit-tag">내 제품</i>' +
      '<b class="stepkit-n">' + esc(s.t) + '</b></span>' +
      (s.why ? '<span class="stepkit-w">' + esc(s.why) + '</span>' : '') + '</span>';
  }

  /* 화살표는 뒤 단계와 함께 줄을 바뀝니다 — 좁은 화면에서 `→`만 줄 끝에 남지 않게.
     내 제품이 하나도 없는 줄은 예전 그대로(문자열 + 화살표) 그립니다. */
  function stepJoinHtml(steps) {
    var anyKit = false, out = [], i, inner;
    for (i = 0; i < steps.length; i++) {
      if (steps[i] && typeof steps[i] !== 'string' && steps[i].kit) anyKit = true;
    }
    if (!anyKit) {
      return steps.map(function (s) { return esc(typeof s === 'string' ? s : s.t); }).join('<i class="arw">→</i>');
    }
    for (i = 0; i < steps.length; i++) {
      inner = stepKitHtml(steps[i]);
      out.push('<span class="stp">' + (i ? '<i class="arw">→</i>' : '') + inner + '</span>');
    }
    return out.join('');
  }

  /* 단계를 알 수 없는 제품 — 기타로 밀지 않고 여기서 직접 고르게 합니다 */
  function kitAskHtml(ask) {
    if (!ask || !ask.length) return '';
    var rows = ask.map(function (p) {
      var btns = KIT_STAGE_CHOICES.map(function (c) {
        return '<button type="button" data-act="kit-stage" data-val="' + esc(p.id + '|' + c.st) + '">' + esc(c.t) + '</button>';
      }).join('');
      return '<div class="kitask-i"><b class="kitask-n">' + esc(p.name) + '</b>' +
        '<span class="kitask-b">' + btns + '</span></div>';
    }).join('');
    return '<div class="kitask">' +
      '<p class="kitask-k">단계 확인 필요 <span>' + ask.length + '개</span></p>' +
      '<p class="kitask-p">이름·성분만으로는 어느 단계인지 알 수 없어요. 어디에 넣을지 골라 주세요.</p>' +
      rows + '</div>';
  }

  /* 루틴 화면의 내 제품 충돌 — 결과 성분끼리 이미 보여 준 경고는 빼고 남은 것만 */
  function kitRoutineWarnings(list) {
    if (!kitOwned().length) return [];
    var base = conflictWarnings(list || [], false), seen = {}, out = [], i, all;
    for (i = 0; i < base.length; i++) seen[base[i].tag] = true;
    all = conflictWarnings(list || [], true);
    for (i = 0; i < all.length; i++) if (!seen[all[i].tag]) out.push(all[i]);
    return out;
  }

  function kitWarnHtml(list) {
    var ws = kitRoutineWarnings(list);
    if (!ws.length) return '';
    var lis = ws.slice(0, 2).map(function (w) {
      return '<li><b class="rtwarn-tag">' + esc(w.tag) + '</b>' +
        '<span class="rtwarn-why">' + esc(w.why) + '</span>' +
        '<em class="rtwarn-tip">' + esc(w.tip) + '</em></li>';
    }).join('');
    return '<section class="rtwarn" role="alert" aria-label="내 제품 충돌 경고">' +
      '<div class="rtwarn-top"><span class="rtwarn-ic" aria-hidden="true">!</span>' +
      '<b class="rtwarn-h">내 제품 충돌 주의 · 같이 바르지 마세요</b></div>' +
      '<ul class="rtwarn-list">' + lis + '</ul></section>';
  }

  /* ---------------- 루틴 · 홈케어 체크리스트 ---------------- */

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

  /* ---------------- 부위(얼굴·두피·바디) 나누기 (2026-12-10) --------------

     결과마다 부위를 정해 두고, 고른 고민이 두 부위 이상에 걸치면 루틴을
     부위별 줄로 나눠 보여 줍니다. 한 부위만 골랐을 때는 예전처럼
     아침·저녁 두 줄 그대로입니다. */

  var PART_KEYS = ['face', 'scalp', 'hair', 'body'];

  /* 목록에 없는 결과는 cat을 보고, 그것도 아니면 얼굴로 봅니다. */
  var PART_IDS = {
    scalp: ['scalp-dry', 'scalp-oily', 'scalp-bump', 'scalp-folliculitis',
      'scalp-greasy', 'scalp-tight', 'scalp-hairloss', 'scalp-heat'],
    hair: ['hair-dry', 'hair-damaged', 'hair-frizzy', 'hair-flat',
      'hair-heat', 'hair-shine', 'hair-color', 'hair-tangle', 'hair-static'],
    body: ['kp-rough', 'kp-red', 'callus-thick', 'heel-crack', 'underarm-dark',
      'cellulite', 'stretch-red', 'stretch-white', 'foll-body', 'cd-hand', 'cd-metal', 'wash-body']
  };

  function partOf(r) {
    if (!r) return 'face';
    var i;
    for (i = 0; i < PART_IDS.hair.length; i++) if (PART_IDS.hair[i] === r.id) return 'hair';
    for (i = 0; i < PART_IDS.scalp.length; i++) if (PART_IDS.scalp[i] === r.id) return 'scalp';
    for (i = 0; i < PART_IDS.body.length; i++) if (PART_IDS.body[i] === r.id) return 'body';
    if (r.cat === 'hair') return 'hair';
    if (r.cat === 'scalp') return 'scalp';
    if (r.cat === 'body') return 'body';
    return 'face';
  }

  function partLabel(key) {
    var P = UI.part || {};
    if (P[key]) return P[key];
    return key === 'scalp' ? '두피' : key === 'hair' ? '헤어' : key === 'body' ? '바디' : '얼굴';
  }

  /* 한 줄 안의 순서 — 세안 → 각질·수분 토너 → 수분 세럼·로션 → 보습 크림
     → 연고·국소 → 오일 덮기 → 선크림. 위에서부터 먼저 맞는 규칙을 씁니다. */
  var STEP_RULES = [
    { r: 70, re: /선크림|자외선 ?차단|sunscreen|spf/i },
    { r: 10, re: /세안|클렌징|미온수|미지근한|cleans|cleanser/i },
    /* 연고·국소는 이름에 '크림'이 있어도 국소로 — 토너·세럼보다 뒤 */
    { r: 50, re: /연고|애크논|파티마|아젤리아|아젤라산|멜라토닝|세비타비|패치|살리실산|히드로퀴논|벤조일|ointment|patch|benzoyl|hydroquinone|salicylic|azelaic/i },
    /* 아이크림은 수분(세럼) 뒤·보습 크림 앞 — 눈가 전용 단계로 따로 (2026-12-11) */
    { r: 35, re: /아이크림|eye ?cream/i },
    /* '진정 크림 + PHA'처럼 크림이 먼저 나오는 단계는 보습으로 */
    { r: 40, re: /크림|로션|밤$|버터|cream|lotion|balm|butter|moistur/i, not: /토너|패드|필링|toner|pad|exfoli/i },
    { r: 20, re: /토너|패드|필링|각질|BHA|AHA|PHA|LHA|toner|pad|exfoli/i },
    { r: 30, re: /세럼|앰플|에센스|로션|(^|[^아])젤|수분|serum|ampoule|essence|lotion|(^|[^a])gel|hydrat/i },
    { r: 60, re: /오일|스쿠알란|바셀린|oil|squalane|petrolat/i }
  ];

  function stepRank(t) {
    for (var i = 0; i < STEP_RULES.length; i++) {
      var rule = STEP_RULES[i];
      if (rule.not && rule.not.test(t)) continue;
      if (rule.re.test(t)) return rule.r;
    }
    return 45;   /* 이름을 못 알아본 단계는 크림과 연고 사이 */
  }

  function orderSteps(steps) {
    var box = [], i;
    for (i = 0; i < steps.length; i++) box.push({ t: steps[i], r: stepRank(steps[i]), i: i });
    box.sort(function (a, b) { return a.r - b.r || a.i - b.i; });
    var out = [];
    for (i = 0; i < box.length; i++) out.push(box[i].t);
    return out;
  }

  /* 수분을 채우는 단계 — 각질 토너만으로는 부족하고 세럼·앰플·로션·젤까지 봅니다 */
  function hasHydration(steps) {
    for (var i = 0; i < steps.length; i++) {
      if (/수분|히알루론|세럼|앰플|에센스|로션|(^|[^아])젤|hydrat|serum|ampoule|essence|lotion|(^|[^a])gel/i.test(steps[i])) return true;
    }
    return false;
  }

  /* 보습을 덮는 단계 — '오일 덮기'는 마무리라서 보습으로 치지 않습니다 */
  function hasMoisture(steps) {
    for (var i = 0; i < steps.length; i++) {
      if (/크림|로션|밤$|버터|cream|lotion|balm|butter|moistur/i.test(steps[i]) &&
          !/오일|oil|아이크림|eye ?cream/i.test(steps[i])) return true;
    }
    return false;
  }

  /* 단계 하나가 문자열이거나 { t, why, kit } 객체일 수 있습니다 (제품함 제품) */
  function stepText(s) { return typeof s === 'string' ? s : ((s && s.t) || ''); }
  function joined(steps) { return steps.map(stepText).join(' '); }

  function hasSunscreen(steps) { return /선크림|sunscreen|spf/i.test(joined(steps)); }
  function hasShampoo(steps) { return /샴푸|shampoo/i.test(joined(steps)); }
  function hasWash(steps) { return /^(샤워|바디워시|약산성 바디워시)|바디워시|body ?wash|^shower/i.test(joined(steps)); }

  /* 얼굴 — 세안 → (각질·수분 토너) → 수분 → 보습 → 연고 → 오일 → 선크림
     기본 뼈대(수분 → 보습 → 아침 선크림)는 어떤 조합에서도 빠지지 않습니다. */
  /* 결과 루틴에 이미 물세안이 있으면('미온수 세안'·'약산성 폼' 등) 기본 세안을 또 붙이지 않습니다.
     오일 세안은 앞 단계라 따로 봅니다. (2026-12-12 — '미지근한 물 세안 + 미온수 세안' 중복) */
  function hasWaterCleanse(steps) {
    for (var i = 0; i < steps.length; i++) {
      var t = steps[i];
      if (/오일|oil/i.test(t)) continue;
      if (/세안|클렌징|클렌저|폼|cleans|foam/i.test(t)) return true;
    }
    return false;
  }

  function faceLine(isAm, steps, hint) {
    var seq = orderSteps(steps.slice());
    /* 2026-12-10 — 고른 고민에 맞는 제형을 단계 이름에 함께 적습니다
       (예: 수분 세럼(저분자 히알루론산) · 보습 크림(가벼운 젤크림)) */
    if (!hasHydration(seq)) seq.push((hint && hint.hyd) || '수분 세럼');
    if (!hasMoisture(seq)) seq.push((hint && hint.mo) || '보습 크림');
    seq = orderSteps(seq);
    /* 선크림은 늘 같은 이름으로 마지막에 한 번만 */
    var out = [], i;
    for (i = 0; i < seq.length; i++) if (!/^(선크림|sunscreen)/i.test(seq[i])) out.push(seq[i]);
    if (isAm) {
      if (!hasSunscreen(out)) out.push('선크림 SPF50+ PA++++');
      if (!hasWaterCleanse(out)) out.unshift('미지근한 물 세안');
    } else if (!hasWaterCleanse(out)) {
      out.unshift('세안');
    }
    return orderSteps(out);
  }

  /* 두피 — 샴푸(또는 두피 토너) 흐름 하나 */
  /* 두피·헤어 한 줄 — 샴푸 → 헹구는 트리트먼트·헤어팩 → 두피 토너·에센스
     → 노워시 미스트 → 세럼·오일. 머릿결 고민(2026-12-10)이 함께 들어와도
     바르는 순서가 뒤섞이지 않게 합니다. */
  var HAIR_RULES = [
    /* 스케일러는 샴푸 전에 문지르는 단계 — 두피 고민 4종(2026-12-10)이 들어오며 앞으로 옮겼습니다 */
    { r: 5, re: /스케일러|scaler|스케일링|scalp ?scrub/i },
    { r: 10, re: /샴푸|shampoo/i },
    /* 노워시 트리트먼트·디탱글링 미스트는 헹구지 않고 바르는 단계 — 트리트먼트 뒤, 미스트와 같은 자리 */
    { r: 45, re: /노워시|leave-?in/i },
    { r: 20, re: /트리트먼트|헤어팩|헤어 ?마스크|컨디셔너|린스|treatment|hair ?mask|conditioner|\brinse\b/i },
    { r: 30, re: /두피 ?토너|스케일러|두피 ?에센스|토닉|scaler|scalp ?tonic|scalp ?essence/i },
    { r: 40, re: /미스트|mist/i },
    /* 헤어 고민 5종(2026-12-10): 크림 → 오일, 잔머리 스틱은 맨 마무리 */
    { r: 45, re: /헤어 ?크림|헤어크림|크림|cream/i },
    { r: 50, re: /세럼|에센스|오일|serum|essence|oil/i },
    { r: 60, re: /스틱|픽서|stick|fixer/i }
  ];

  function hairRank(t) {
    for (var i = 0; i < HAIR_RULES.length; i++) if (HAIR_RULES[i].re.test(t)) return HAIR_RULES[i].r;
    return 35;
  }

  /* 두피와 헤어를 따로 보여 줄 때 헤어 줄은 샴푸 없이 시작합니다
     (두피 줄이 이미 샴푸로 시작하므로 같은 샴푸가 두 번 나오지 않게) — noShampoo */
  function scalpLine(isAm, steps, noShampoo) {
    var seq = steps.slice(), box = [], i;
    if (!isAm && !noShampoo && !hasShampoo(seq)) seq.unshift('샴푸');
    for (i = 0; i < seq.length; i++) box.push({ t: seq[i], r: hairRank(seq[i]), i: i });
    box.sort(function (a, b) { return a.r - b.r || a.i - b.i; });
    var out = [];
    for (i = 0; i < box.length; i++) out.push(box[i].t);
    return out;
  }

  /* 바디 — 샤워 → 스크럽·패드 → 미스트·세럼 → 크림·로션 → 스팟·데오 (2026-12-10 밤)
     고른 바디 고민이 여러 개여도 단계가 뒤섞이지 않게 순서만 맞춥니다. */
  var BODY_RULES = [
    { r: 50, re: /데오|스팟|파우더|deo|spot|powder/i },
    { r: 10, re: /스크럽|패드|필링|각질 ?액|닦아|엑스폴리|scrub|pad|peel|liquid|exfoli/i },
    { r: 40, re: /크림|로션|버터|오일|젤|밤|cream|lotion|butter|oil|gel|balm/i },
    { r: 30, re: /미스트|세럼|앰플|토너|mist|serum|ampoule|toner/i },
    { r: 5, re: /샤워|워시|shower|wash/i }
  ];

  function bodyRank(t) {
    for (var i = 0; i < BODY_RULES.length; i++) if (BODY_RULES[i].re.test(t)) return BODY_RULES[i].r;
    return 35;
  }

  function bodyLine(isAm, steps) {
    var seq = steps.slice(), box = [], i;
    if (!isAm && !hasWash(seq)) seq.unshift('샤워');
    for (i = 0; i < seq.length; i++) box.push({ t: seq[i], r: bodyRank(seq[i]), i: i });
    box.sort(function (a, b) { return a.r - b.r || a.i - b.i; });
    var out = [];
    for (i = 0; i < box.length; i++) out.push(box[i].t);
    return out;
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

  /* 같은 날 겹치면 안 되는(일정 충돌) 성분 — 고른 고민 전체를 한 번에 봅니다 */
  function clashActs(entries) {
    var acts = {}, clash = {}, i;
    for (i = 0; i < entries.length; i++) {
      var ea = entries[i].acts || (entries[i].act ? [entries[i].act] : []);
      for (var m = 0; m < ea.length; m++) acts[ea[m]] = true;
    }
    for (i = 0; i < CONFLICTS.length; i++) {
      var rule = CONFLICTS[i];
      if (rule.kind !== 'schedule' || !acts[rule.a]) continue;
      for (var k = 0; k < rule.b.length; k++) {
        if (acts[rule.b[k]]) { clash[rule.a] = true; clash[rule.b[k]] = true; }
      }
    }
    return clash;
  }

  /* 같은 날 겹치는 단계에만 '(격일)'을 붙입니다 */
  function altText(e, clash) {
    var list = e.acts || (e.act ? [e.act] : []);
    for (var n = 0; n < list.length; n++) {
      var key = list[n];
      if (!clash[key]) continue;
      /* 그 단계 이름이 그 성분을 말할 때만 — 보습·세안 단계는 건드리지 않음 */
      if (ACT_HINTS[key] && ACT_HINTS[key].test(e.t)) return stripParen(e.t) + ' (격일)';
    }
    return e.t;
  }

  function uniqTexts(entries, clash) {
    var out = [], i;
    for (i = 0; i < entries.length; i++) out.push(altText(entries[i], clash));
    return unique(out);
  }

  function buildRoutine(list) {
    var ids = [], i;
    for (i = 0; i < list.length; i++) ids.push(list[i].id);
    if (ids.indexOf('urgent') > -1) {
      return {
        am: ['연고 씻어내기'], pm: ['피부과 진료'],
        note: '오늘은 아무것도 바르지 말고 진료부터 받으세요.', urgent: true, ids: ids
      };
    }

    /* ① 고른 고민의 단계를 부위별로 모읍니다 */
    var bucket = { face: { am: [], pm: [] }, scalp: { am: [], pm: [] }, hair: { am: [], pm: [] }, body: { am: [], pm: [] } };
    var allAm = [], allPm = [];
    for (i = 0; i < list.length; i++) {
      var r = resultById(list[i].id);
      if (!r) continue;
      var part = partOf(r), ra = actsOf(r), a, p;
      if (r.am) for (a = 0; a < r.am.length; a++) {
        var ea = { t: r.am[a], acts: ra };
        bucket[part].am.push(ea);
        allAm.push(ea);
      }
      if (r.pm) for (p = 0; p < r.pm.length; p++) {
        var ep = { t: r.pm[p], acts: ra };
        bucket[part].pm.push(ep);
        allPm.push(ep);
      }
    }
    /* 격일 표시는 고른 고민 전체를 놓고 한 번에 — 부위가 달라도 같은 성분이면 겹칩니다 */
    var clashAm = clashActs(allAm), clashPm = clashActs(allPm);

    /* ② 부위마다 자기 줄을 만듭니다 (고른 단계는 부위마다 3개까지) */
    var parts = [], byKey = {};
    var hint = routineHint(ids);
    for (i = 0; i < PART_KEYS.length; i++) {
      var key = PART_KEYS[i], b = bucket[key];
      /* 바디는 샤워 → 각질 → 미스트·세럼 → 크림 → 데오 다섯 단계까지 남깁니다 */
      var partLim = (key === 'body') ? 5 : 3;
      var amSteps = cap(uniqTexts(b.am, clashAm), partLim);
      var pmSteps = cap(uniqTexts(b.pm, clashPm), partLim);
      if (!amSteps.length && !pmSteps.length) continue;
      /* 두피 줄이 함께 있으면 헤어 줄은 샴푸 없이(두피 줄에서 한 번만 감기) */
      var noWash = key === 'hair' && !!byKey.scalp;
      var item = {
        key: key,
        am: key === 'face' ? faceLine(true, amSteps, hint)
          : key === 'scalp' ? scalpLine(true, amSteps)
          : key === 'hair' ? scalpLine(true, amSteps) : bodyLine(true, amSteps),
        pm: key === 'face' ? faceLine(false, pmSteps, hint)
          : key === 'scalp' ? scalpLine(false, pmSteps)
          : key === 'hair' ? scalpLine(false, pmSteps, noWash) : bodyLine(false, pmSteps)
      };
      parts.push(item);
      byKey[key] = item;
    }

    /* ③ 기록·체크리스트가 쓰는 한 줄 — 아침은 얼굴부터, 저녁은 머리 → 얼굴 → 몸 */
    var amFlat = [], pmFlat = [], order = ['face', 'scalp', 'hair', 'body'];
    for (i = 0; i < order.length; i++) if (byKey[order[i]]) amFlat = amFlat.concat(byKey[order[i]].am);
    order = ['scalp', 'hair', 'face', 'body'];
    for (i = 0; i < order.length; i++) if (byKey[order[i]]) pmFlat = pmFlat.concat(byKey[order[i]].pm);
    if (!parts.length) {
      amFlat = ROUTINE_BASE.am.slice();
      pmFlat = ROUTINE_BASE.pm.slice();
    }

    var tags = conflictTags(list);
    var out = {
      am: amFlat,
      pm: pmFlat,
      note: tags.length ? tags[0].line : '따갑거나 붉어지면 바로 멈추고 보습만 하세요.',
      ids: ids,
      partKeys: parts.map(function (p) { return p.key; })
    };
    /* 두 부위 이상이면 화면에서 부위별 줄로 나눠 보여 줍니다 */
    if (parts.length > 1) out.parts = parts;
    return out;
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
    /* 카테고리 안에서는 뒤로 버튼이 `← 카테고리`가 됩니다 (2026-12-10) */
    var inCat = S.stage === 'q1' && !!S.q1cat;
    /* 첫 화면에서는 숨기고, 카테고리·질문·결과 화면에서는 `맨 앞으로` (2026-12-11) */
    var t = UI.tools || { home: '맨 앞으로', homeAria: '첫 화면으로' };
    var homeBtn = (S.stage === 'q1' && !S.q1cat) ? '' :
      '<button type="button" class="qhome" data-act="go-start" aria-label="' + esc(t.homeAria) + '">' +
      HOMEV + '<span>' + esc(t.home) + '</span></button>';
    return '<div class="qbar">' +
      '<button type="button" class="qback' + (inCat ? ' qback-cat' : '') + '"' +
      (inCat ? ' data-act="q1cat-back"' : (canBack ? ' data-act="back"' : ' disabled')) +
      ' aria-label="' + (inCat ? '카테고리' : '뒤로') + '">' + BACKV +
      (inCat ? '<span>카테고리</span>' : '') + '</button>' +
      '<div class="prog" role="progressbar" aria-label="진행" aria-valuemin="1" aria-valuemax="' + p.total + '" aria-valuenow="' + p.index + '">' + segs.join('') + '</div>' +
      '<span class="step-n">' + p.index + ' / ' + p.total + '</span>' +
      homeBtn +
      '</div>';
  }

  /* 의료법·약사법 — 결과 화면 하단 고지 영역에 딱 한 번만 두는 고정 문구 */
  function medNotice() {
    return '<p class="foot-note foot-med">' + esc(UI.medNotice) + '</p>';
  }

  /* 검은망고 · 드림보트 등록 배지 (2026-12-11 / 2026-12-12) — 한국어 첫 화면 푸터 맨 아래
     (이용약관·개인정보 줄 다음)에만 작게 달고, 영어 화면에서는 감춥니다. 링크의 ?ref=skin-guide 와
     로고 이미지는 검은망고 쪽 '공유 유입' 집계용이라 그대로 둡니다. */
  function mangoBadgeHtml() {
    if (LANG === 'en') return '';
    return '<div class="mango-badge-wrap">' +
      '<a class="mango-badge" href="https://www.mangomarket.ai.kr/service/skin-guide?ref=skin-guide"' +
      ' target="_blank" rel="noopener">' +
      '<img class="mango-mark" src="https://www.mangomarket.ai.kr/assets/img/bm/logo-mark-320.png?v=88"' +
      ' alt="" width="18" height="18" loading="lazy" decoding="async">' +
      '<span class="mango-txt"><span class="mango-k">FEATURED ON</span>' +
      '<span class="mango-n">검은망고</span></span>' +
      '<span class="mango-app">ANISOL SKIN GUIDE</span>' +
      '</a>' +
      '<a class="mango-badge mango-badge-boat" href="https://dreamboat.kr/discover/isol-skin-guide-acne-ointment"' +
      ' target="_blank" rel="noopener noreferrer">' +
      '<span class="mango-txt"><span class="mango-k">FEATURED ON</span>' +
      '<span class="mango-n">드림보트</span></span>' +
      '</a></div>';
  }

  /* skipMedical=true 이면 의료 문구를 빼고 법적 링크만 — 결과 화면은 medNotice()가 대신합니다 */
  function footNote(skipMedical) {
    return (skipMedical ? '' : '<p class="foot-note">의학적 판단·처방을 대신하지 않아요. 심하게 곪거나 아물지 않으면 피부과에 가 주세요.</p>') +
      legalLinksHtml();
  }

  /* ---------------- 이용약관·환불정책 · 개인정보 처리방침 (2026-12-09 추가) ----------------

     운영자: ANISOL · 문의: parkpureun419@gmail.com
     화면 아래 링크(footNote)와 PRO 구매 안내에서 열립니다. */

  var LEGAL_META = {
    terms: { k: 'TERMS · REFUND', h: '이용약관 · 환불정책' },
    privacy: { k: 'PRIVACY', h: '개인정보 처리방침' }
  };

  var LEGAL_CONTACT = 'parkpureun419@gmail.com';

  var LEGAL_BODY = {
    terms: [
      { h: '제1조 서비스 내용', p: [
        'ANISOL SKIN GUIDE(https://anisolco.github.io/Skin-Care/)는 피부 고민을 고르면 연고·성분·홈케어·아침저녁 루틴을 정리해 주는 참고용 웹 가이드입니다. 운영은 ANISOL이 하며, 문의는 ' + LEGAL_CONTACT + ' 으로 받습니다.',
        '무료로는 여드름·흔적 고민 3가지 질문과 연고·성분표(성분 54종)를 쓸 수 있습니다. PRO 이용권을 등록하면 나머지 58가지 고민 질문과 내 제품함, 내 기록(달력)을 쓸 수 있습니다.'
      ] },
      { h: '제2조 이용권 (3개월 · ' + PRO_PRICE + ')', p: [
        'PRO 이용권은 3개월(90일) ' + PRO_PRICE + '이며, 코드를 등록한 브라우저 1곳에서 등록한 때부터 90일 동안 열립니다.',
        '기기를 바꾸거나 브라우저 기록을 지우면 코드를 다시 등록해야 합니다. 이미 사용한 코드는 같은 기기에서 다시 등록되지 않고, 연장은 새 코드로만 됩니다.',
        '이용권 코드는 1인 1매 기준이며 제3자에게 공유하거나 판매할 수 없습니다.'
      ] },
      { h: '제3조 결제와 코드 발급', p: [
        '구매는 신청서(구글 폼)에서 카카오페이로 ' + PRO_PRICE + '을 송금하고 송금자명과 받을 이메일을 적는 순서로 진행됩니다.',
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
        '제품 링크에는 쿠팡 파트너스·네이버 쇼핑 커넥트 등 대가성 광고(제휴) 링크가 포함될 수 있으며, 이 경우 운영자가 일정 수수료를 받습니다. 구매 가격은 이용자에게 같습니다.'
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
        'PRO 이용권을 신청하실 때 신청서(구글 폼)로 이름, 이메일(코드를 보내 드릴 주소), 연락처(휴대전화 번호), 입금자명을 받습니다.',
        '수집·이용 목적은 이용권 발급(입금 확인·코드 발송)과 고객 응대이며, 그 밖의 목적으로는 쓰지 않습니다.'
      ] },
      { h: '3. 보유 기간과 파기', p: [
        '받은 정보는 이용권 발급과 고객 응대가 끝나는 때(이용권 만료 시점)까지 보관하고, 그 뒤에는 지체 없이 파기합니다. 전자적 파일은 복구할 수 없는 방법으로 삭제합니다.'
      ] },
      { h: '4. 제3자 제공과 처리 위탁', p: [
        '받은 정보를 마케팅이나 다른 목적으로 제3자에게 제공하지 않습니다.',
        '신청서는 Google Forms로 접수되어 Google LLC(미국) 서버에 저장됩니다. 국외 이전: 이전받는 자 Google LLC · 이전 국가 미국 · 이전 목적 신청서 접수와 보관 · 이전 방법 정보통신망을 통한 전송.'
      ] },
      { h: '5. 이용자의 권리', p: [
        '언제든지 본인 정보의 열람·정정·삭제·처리 정지를 ' + LEGAL_CONTACT + ' 으로 요청할 수 있고, 확인한 뒤 지체 없이 처리합니다.'
      ] },
      { h: '6. 쿠키와 추적 · 방문 통계', p: [
        '이 사이트는 쿠키를 쓰지 않습니다. 방문 통계는 쿠키나 개인 식별자 없이 GoatCounter(goatcounter.com)로 페이지 경로와 단계별 이벤트만 익명 집계하며, 이름·이메일·IP 원문처럼 개인을 알아볼 수 있는 정보는 저장하지 않습니다. 제품 링크를 눌러 쿠팡·네이버·아마존으로 이동하면 그 판매처의 쿠키 정책이 적용됩니다.'
      ] },
      { h: '7. 개인정보 보호책임자 · 판매자 정보', p: [
        '상호 ANISOL · 대표 박건민 · ' + LEGAL_CONTACT + ' · 010-4059-9485',
        '사업자등록번호는 발급 확인 후 추가로 기재합니다.'
      ] },
      { h: '8. 방침의 효력', p: [
        '이 방침은 2026-12-10부터 적용됩니다. 내용이 바뀌면 사이트에 공지합니다.'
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
      '<div class="mast-top">' + headIcon() +
      '<span class="wm">ANISOL SKIN GUIDE</span><span class="mast-sub">' + esc(meta.k) + '</span>' +
      viewSwitch() + '</div>' +
      '<h1 class="mast-h">' + esc(meta.h) + '</h1>' +
      '<p class="mast-p">시행일 2026-12-10 · 운영 ANISOL · 문의 ' + esc(LEGAL_CONTACT) + '</p>' +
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
    /* 제품함에 담아 둔 제품을 같은 순서 안에 얹습니다 (비어 있으면 그대로) */
    var RT = kitRoutine(routine);
    function line(steps) {
      return stepJoinHtml(steps);
    }
    /* 부위별 줄 — 얼굴·두피·바디를 작은 칩으로 나눠 보여 줍니다 */
    function partRows(kind, parts) {
      var rows = [];
      for (var i = 0; i < parts.length; i++) {
        rows.push('<div class="day-part"><span class="part-chip p-' + parts[i].key + '">' +
          esc(partLabel(parts[i].key)) + '</span>' +
          '<p class="day-v">' + line(parts[i][kind]) + '</p></div>');
      }
      return '<div class="day-parts">' + rows.join('') + '</div>';
    }
    function row(kind, name, flat) {
      var many = [], i, use = flat;
      if (RT.parts) {
        for (i = 0; i < RT.parts.length; i++) {
          if (RT.parts[i][kind].length) many.push(RT.parts[i]);
        }
      }
      if (many.length > 1) return '<div class="day-row"><span class="day-k">' + name + '</span>' + partRows(kind, many) + '</div>';
      if (many.length === 1) use = many[0][kind];
      if (!use.length) return '';
      return '<div class="day-row"><span class="day-k">' + name + '</span><p class="day-v">' + line(use) + '</p></div>';
    }
    /* 선크림 안내는 실제로 보이는 아침 줄에서 봅니다 */
    var sun = false, si;
    if (RT.parts) {
      for (si = 0; si < RT.parts.length; si++) if (hasSunscreen(RT.parts[si].am)) sun = true;
    } else sun = hasSunscreen(RT.am);
    return '<section class="days" aria-label="아침 저녁 루틴">' +
      '<h2 class="days-h">아침 · 저녁 루틴</h2>' +
      row('am', '아침', RT.am) +
      row('pm', '저녁', RT.pm) +
      (sun ? '<p class="day-note sun">선크림은 얼굴에 손가락 두 마디 길이만큼 넉넉히, 2~3시간마다 덧바르세요.</p>' : '') +
      kitWarnHtml(routine.ids) +
      kitAskHtml(RT.ask) +
      (RT.used ? '<p class="day-note kit">제품함에 담아 둔 내 제품으로 순서를 맞췄어요. 다른 제품은 제품함에서 담아 두면 여기에도 함께 나와요.</p>' : '') +
      (routine.note && showNote !== false ? '<p class="day-note">' + esc(routine.note) + '</p>' : '') +
      '</section>';
  }

  /* ---------------- 고민 질문 탭 ---------------- */

  /* ---------------- 첫 화면 — 다섯 카테고리 (2026-12-10) ----------------
     서른두 고민을 한 목록에 늘어놓지 않고 피부 · 바디 · 두피 · 헤어 · 관리 다섯 카드로
     먼저 나눕니다. 카드를 누르면 그 안의 고민만 보이고 `← 카테고리`로 돌아옵니다.
     고른 고민(S.picked)은 카테고리를 오가도 그대로 남아, 피부에서 하나 바디에서 하나를
     골라도 하단 버튼 하나로 함께 이어집니다. 카테고리 정의는 data.js의
     FLOW.steps.q1.categories (한·영 각각)에 있습니다. */

  function q1Cats() { return FLOW.steps.q1.categories || []; }

  function q1Cat(id) {
    var cs = q1Cats();
    for (var i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i];
    return null;
  }

  /* 카테고리에 들어가는 고민 — Q1 차례 그대로 */
  function catOptions(cat) {
    var opts = q1Options(), out = [], i, k;
    if (!cat) return opts;
    var groups = cat.groups || [], ids = cat.options || [];
    /* 2026-12-12 — 묶음 순서(categories.groups)대로 늘어놓습니다.
       Q1 options 순서는 예전 그대로 두고(검사·기존 순서 보존) 화면만 묶음 차례를 따릅니다. */
    if (ids.length) {
      for (i = 0; i < ids.length; i++) {
        for (k = 0; k < opts.length; k++) if (opts[k].id === ids[i]) { out.push(opts[k]); break; }
      }
      return out;
    }
    for (i = 0; i < groups.length; i++) {
      for (k = 0; k < opts.length; k++) if (opts[k].group === groups[i] && out.indexOf(opts[k]) === -1) out.push(opts[k]);
    }
    return out;
  }

  function catPickedN(cat) {
    var list = catOptions(cat), n = 0;
    for (var i = 0; i < list.length; i++) if (S.picked.indexOf(list[i].id) > -1) n++;
    return n;
  }

  /* 카테고리 안의 고민이 모두 PRO 잠금이면 카드에 PRO 표시 (한국어 무료 사용자) */
  function catAllLocked(cat) {
    if (proOpen()) return false;
    var list = catOptions(cat);
    for (var i = 0; i < list.length; i++) if (!concernLocked(list[i].id)) return false;
    return list.length > 0;
  }

  function catCardHtml(cat) {
    var total = catOptions(cat).length, on = catPickedN(cat);
    var flag = '';
    if (on) flag = '<span class="cat-sel">' + on + '개 선택</span>';
    else if (catAllLocked(cat)) flag = '<span class="cat-pro">' + LOCKV + ' PRO</span>';
    return '<button type="button" class="catcard' + (on ? ' on' : '') + '" data-act="q1cat" data-val="' + esc(cat.id) + '">' +
      flag +
      '<span class="cat-emoji" aria-hidden="true">' + esc(cat.emoji || '') + '</span>' +
      '<span class="cat-name">' + esc(cat.label) + '</span>' +
      (cat.hint ? '<span class="cat-hint">' + esc(cat.hint) + '</span>' : '') +
      '<span class="cat-n">' + total + '가지 고민</span>' +
      (cat.badge ? '<span class="cat-badge">' + esc(cat.badge) + '</span>' : '') +
      '</button>';
  }

  /* 고민 목록 — 한 카테고리 안에 묶음이 둘 이상일 때만 묶음 이름을 붙입니다
     (바디·두피·헤어는 '두피 · 바디 케어' 묶음을 나눈 것이라 이름이 겹칩니다). */
  function pickRowsHtml(list) {
    var groups = [], seen = {}, i, o, on, locked;
    for (i = 0; i < list.length; i++) {
      var g = list[i].group;
      if (g && !seen[g]) { seen[g] = 1; groups.push(g); }
    }
    var many = groups.length > 1, lastGroup = '', out = [];
    for (i = 0; i < list.length; i++) {
      o = list[i];
      if (many && o.group && o.group !== lastGroup) {
        lastGroup = o.group;
        out.push('<div class="pick-group">' + esc(groupLabel(o.group)) +
          (groupIsPro(o.group) && !proOpen() ? '<span class="grp-pro">' + LOCKV + ' PRO</span>' : '') + '</div>');
      }
      on = S.picked.indexOf(o.id) > -1;
      locked = concernLocked(o.id);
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
    return '<div class="opts dense picklist">' + out.join('') + '</div>';
  }

  /* 하단 고정 바 — 고른 고민이 있으면 `선택 초기화`를 왼쪽에 붙입니다 (2026-12-11).
     누르면 S.picked 가 비고 체크·개수 표시가 바로 0개로 돌아갑니다. */
  function q1CtaHtml() {
    var t = UI.tools || { reset: '선택 초기화', resetAria: '고른 고민 모두 초기화' };
    var on = S.picked.length > 0;
    return '<div class="cta' + (on ? ' two' : '') + '">' +
      (on ? '<button type="button" class="cta-reset" data-act="pick-reset" aria-label="' + esc(t.resetAria) + '">' +
        esc(t.reset) + '</button>' : '') +
      '<button type="button" class="cta-btn" data-act="next"' +
      (on ? '' : ' disabled') + '>' + S.picked.length + '개 선택 · 다음으로</button></div>';
  }

  /* 홈 상단 `고른 고민` — 칩을 탭해 하나씩 빼고, `모두 비우기`로 한 번에 (2026-12-11).
     결과를 본 뒤 홈으로 돌아와도 예전 선택이 쌓여 있지 않게 직접 정리할 수 있습니다. */
  function homePicksHtml() {
    if (!S.picked.length) return '';
    var t = UI.chips || { title: '고른 고민', remove: '빼기', clear: '모두 비우기', clearAria: '고른 고민 모두 비우기' };
    var out = [], i, name;
    for (i = 0; i < S.picked.length; i++) {
      name = q1Short(S.picked[i]);
      out.push('<button type="button" class="pick pick-x" data-act="unpick" data-val="' + esc(S.picked[i]) + '"' +
        ' aria-label="' + esc(name + ' — ' + t.remove) + '">' + esc(name) +
        '<span class="pick-xm" aria-hidden="true">×</span></button>');
    }
    out.push('<button type="button" class="picks-clear" data-act="unpick-all" aria-label="' + esc(t.clearAria) + '">' +
      esc(t.clear) + '</button>');
    return '<div class="picks home-picks"><span class="picks-k">' + esc(t.title) + '</span>' + out.join('') + '</div>';
  }

  function viewQ1Home() {
    var opts = q1Options(), cats = q1Cats(), cards = [];
    var freeN = 0, proN = 0, i;
    for (i = 0; i < opts.length; i++) {
      if (groupIsPro(opts[i].group)) proN++; else freeN++;
    }
    var out = [];
    out.push(mast());
    out.push(proBannerHtml());
    out.push(startCard());
    out.push(recapHtml());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push('<h1 class="qh">' + esc(FLOW.steps.q1.q) + '</h1>');
    out.push('<p class="qsub">' + esc(FLOW.steps.q1.sub) + '</p>');
    if (!proOpen() && proN) {
      out.push('<p class="pick-note">여드름·흔적 ' + freeN + '가지는 무료로 볼 수 있어요. 나머지 ' + proN +
        '가지 고민은 <b>PRO 이용권</b>으로 열려요.</p>');
    }
    out.push(homePicksHtml());
    for (i = 0; i < cats.length; i++) cards.push(catCardHtml(cats[i]));
    out.push('<p class="cat-lead">먼저 카테고리를 골라 주세요</p>');
    out.push('<div class="catgrid">' + cards.join('') + '</div>');
    out.push('</div>');
    out.push(introFlagsHtml());
    out.push(q1CtaHtml());
    out.push(footNote());
    out.push(mangoBadgeHtml());
    return '<div class="view has-cta">' + out.join('') + '</div>';
  }

  function viewQ1Cat(cat) {
    var out = [];
    out.push(mast());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push('<h1 class="qh"><span class="qh-emoji" aria-hidden="true">' + esc(cat.emoji || '') + '</span>' +
      esc(cat.label) + '</h1>');
    out.push('<p class="qsub">' + esc(FLOW.steps.q1.sub) + '</p>');
    out.push(pickRowsHtml(catOptions(cat)));
    out.push('</div>');
    out.push(q1CtaHtml());
    out.push(footNote());
    return '<div class="view has-cta">' + out.join('') + '</div>';
  }

  function viewQ1() {
    var cat = S.q1cat ? q1Cat(S.q1cat) : null;
    return cat ? viewQ1Cat(cat) : viewQ1Home();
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

  /* 대체 가능 약국 연고 — 같은 성분·함량으로 허가된 일반의약품 (2026-12-13)
     o.altOint: [{ same: '같은 함량 · …', names: ['제품', …] }], o.altOintNote: '…' */
  function altOintHtml(o) {
    var a = (o && o.altOint) ? o.altOint : null;
    if (!a || !a.length) return '';
    var rows = '';
    for (var i = 0; i < a.length; i++) {
      var names = (a[i].names || []).join(' · ');
      if (!names) continue;
      rows += '<span class="oa-row">' +
        (a[i].same ? '<span class="oa-same">' + esc(a[i].same) + '</span>' : '') +
        '<span class="oa-names">' + esc(names) + '</span></span>';
    }
    if (!rows) return '';
    return '<div class="oint-alt" role="note" aria-label="대체 가능 약국 연고">' +
      '<b class="oa-h">대체 가능 연고</b>' + rows +
      (o.altOintNote ? '<span class="oa-note">' + esc(o.altOintNote) + '</span>' : '') +
      '</div>';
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

  /* 연고별 바르는 순서 · 흡수 팁 (2026-12-10) */
  function ointTipById(id) {
    if (typeof OINT_TIPS === 'undefined' || !OINT_TIPS.length) return null;
    for (var i = 0; i < OINT_TIPS.length; i++) if (OINT_TIPS[i].id === id) return OINT_TIPS[i];
    return null;
  }

  /* 결과 카드 팁 — 그 고민에 걸린 연고의 바르는 팁을 기존 팁 뒤에 붙입니다. */
  function tipWithOint(r) {
    var base = (r && r.tip) ? r.tip : '';
    var o = (r && r.oint) ? ointTipById(r.oint) : null;
    var add = (o && o.tip) ? o.tip : '';
    if (!add || add === base) return base;
    return base ? base + ' ' + add : add;
  }

  /* 성분표 — 약국 연고 20종(한국어, 전문의약품 1 포함)·17종(영어) 바르는 순서 · 흡수 시간 */
  function ointTipsHtml() {
    if (typeof OINT_TIPS === 'undefined' || !OINT_TIPS.length) return '';
    return '<section class="otips" aria-label="연고 바르는 순서와 흡수 시간">' +
      '<h2 class="otips-h">연고 바르는 순서 · 흡수 시간</h2>' +
      '<p class="otips-sub">바른 뒤 충분히 보송하게 말린 다음 보습제·선크림을 올리세요.</p>' +
      '<div class="otips-list">' + OINT_TIPS.map(function (t) {
        return '<article class="otips-i"><b class="otips-n">' + esc(t.name) + '</b>' +
          '<p class="otips-t">' + esc(t.tip) + '</p></article>';
      }).join('') + '</div></section>';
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

  /* ---------------- 여행지 약국 쇼핑 팁 (2026-12-11) ----------------
     한국어판: 한국에선 처방인데 현지 약국에서 살 수 있는 성분.
     영어판: 미국에선 처방·판매 금지인데 한국 약국에서 바로 사는 성분.
     근거 — FDA 2016-07-08 Differin Gel 0.1% OTC 승인, 영국 BNFC Lyclear(법적 구분 P),
     호주 약국 처방 없이 판매, 식약처 허가정보(오메크린·신신퍼메트린 전문의약품),
     히드로퀴논 OTC 퇴출(2020-09-23), 시클로피록스 8% 미국 처방. */

  function tripTipHtml() {
    if (LANG === 'ko') {
      return '<section class="trip" aria-label="해외 여행 약국 쇼핑 팁">' +
        '<h2 class="trip-h"><em aria-hidden="true">✈️</em>해외 여행 가면 약국에서 살 수 있어요</h2>' +
        '<p class="trip-sub">한국에선 처방전이 필요한데, 현지 약국에서 처방 없이 살 수 있는 것들이에요. 여행 기념 쇼핑 리스트처럼 봐 주세요.</p>' +
        '<div class="trip-list">' +
        '<div class="trip-i"><span class="trip-c">🇺🇸 미국</span><span class="trip-x"><b>아다팔렌 0.1% (디페린겔)</b><span>CVS·월그린·타깃에서 Differin Gel로 · 2016년 FDA가 OTC로 승인</span></span></div>' +
        '<div class="trip-i"><span class="trip-c">🇬🇧 영국</span><span class="trip-x"><b>퍼메트린 5% (오메크린)</b><span>Lyclear Dermal Cream · 약국 P등급이라 약사에게 물어보고 처방전 없이</span></span></div>' +
        '<div class="trip-i"><span class="trip-c">🇦🇺 호주</span><span class="trip-x"><b>퍼메트린 5% (오메크린)</b><span>Lyclear · 약국에서 처방 없이 살 수 있어요(옴 치료)</span></span></div>' +
        '</div>' +
        '<p class="trip-back">반대도 있어요 — 한국 약국에선 그냥 사는 <b>히드로퀴논 2%(멜라토닝)</b>·<b>무피로신(에스로반)</b>·<b>시클로피록스 8% 네일라카(풀케어)</b>는 미국에선 처방이에요.</p>' +
        '<p class="trip-foot">현지 규정은 나라마다 달라요. 전문의약품 해외직구·구매대행은 국내에서 불법이고 부작용 피해 구제도 못 받아요. 여행지에서도 약사에게 먼저 물어보고 소량만, 처음엔 좁은 부위에 테스트하세요.</p>' +
        '</section>';
    }
    return '<section class="trip" aria-label="Pharmacy souvenir tips for a trip to Korea">' +
      '<h2 class="trip-h"><em aria-hidden="true">✈️</em>Planning a trip to Korea? Pharmacy souvenir tip!</h2>' +
      '<p class="trip-sub">These need a prescription in the US — or are banned from US OTC shelves — but in Korea you can just pick them up at a pharmacy. Yes, really: one for you, one for the friend who keeps asking what to buy in Seoul.</p>' +
      '<div class="trip-list">' +
      '<div class="trip-i"><span class="trip-c">RX IN US</span><span class="trip-x"><b>Mupirocin 2% (Esroban)</b><span>OTC at any Korean pharmacy · 10 days max</span></span></div>' +
      '<div class="trip-i"><span class="trip-c">BANNED</span><span class="trip-x"><b>Hydroquinone 2% (Melatoning)</b><span>US OTC sales ended in 2020 · OTC in Korea</span></span></div>' +
      '<div class="trip-i"><span class="trip-c">OTC</span><span class="trip-x"><b>Dexpanthenol 5% (Bepanthen)</b><span>No steroid, no antibiotic — the gentle healing ointment</span></span></div>' +
      '<div class="trip-i"><span class="trip-c">OTC</span><span class="trip-x"><b>Noscarna gel</b><span>Heparin + allantoin scar gel for raised or acne scars</span></span></div>' +
      '<div class="trip-i"><span class="trip-c">RX IN US</span><span class="trip-x"><b>Ciclopirox 8% nail lacquer (Fullcare)</b><span>OTC in Korea for fungal nails · 6–12 months</span></span></div>' +
      '</div>' +
      '<p class="trip-back">Going the other way — <b>adapalene 0.1%</b> (Differin) is OTC here in the US but needs a prescription in Korea.</p>' +
      '<p class="trip-foot">Rules travel with the country, not the ingredient: ask the pharmacist, buy a small amount, and read the label. Ordering prescription drugs from overseas into Korea is illegal — treat this as a shopping tip for your trip, not a way to import.</p>' +
      '</section>';
  }

  function resultHtml(r) {
    if (r.kind === 'wash') return washResultHtml(r);
    if (r.kind === 'cosmetics') return cosmeticsResultHtml(r);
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
    var tipTxt = tipWithOint(r);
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
      altOintHtml(r) +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>3</i>사용법</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (tipTxt ? '<p class="rx-tip"><b>!</b>' + esc(tipTxt) + '</p>' : '') +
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
    var isCos = r.kind === 'cosmetics';
    var isEye = r.kind === 'eye';
    var isHyd = r.kind === 'hyd';
    var isBar = r.kind === 'bar';
    var isBri = r.kind === 'bri';
    var isWr = r.kind === 'wr';
    var isEx = r.kind === 'ex';
    var isSo = r.kind === 'so';
    var isAo = r.kind === 'ao';
    var isInner = r.kind === 'inner';
    var isIng = isHyd || isBar || isBri || isWr || isEx || isSo || isAo;
    out.push('<h1 class="qh">' + (isInner ? '이너뷰티는 이렇게 챙기세요'
      : isCos ? '화장품은 이렇게 고르세요'
      : isWash ? '세안제는 이렇게 고르세요'
      : isEye ? '눈가는 이렇게 케어하세요'
      : isIng ? '이 성분을 이렇게 쓰세요' : '이 조합으로 바르세요') + '</h1>');
    out.push('<p class="qsub">' + (isInner
      ? '먹는 보조 · 식후 복용 · 과다 복용 주의'
      : isCos ? '릴스에서 고른 제품 · 바르는 법 · 피할 것을 한 장에 정리했어요.'
      : isWash ? '지금 피부 상태에 맞춘 제형 · 성분 · 피할 것 · 세안 팁이에요.'
      : isEye ? '온찜질 · 눈꺼풀 위생 · 생활 케어가 중심이에요.'
      : isIng ? '성분 역할 · 추천 피부 · 궁합 · 주의사항을 한 장에 정리했어요.'
      : '지금 상태에 맞춘 성분 · 연고 · 홈케어예요.') + '</p>');
    out.push(answerChips('full'));
    out.push(kitBadgeHtml([item]));
    out.push(safetyTopHtml(r));
    out.push(resultHtml(r));
    /* 약국 연고·병원 안내 화면에는 생활템 링크를 붙이지 않습니다 */
    var homeShop = !noShopScreen(r);
    var shops = shopLinksForResult(r);
    out.push(shopBlock(shops, shopTitle(r, shops), shopDiffHtml(shops), r));
    /* 그 증상·성분과 함께 쓰면 시너지 나는 세안제 + 수분 세럼 + 보습 크림 (대표 상품과 겹치지 않게) */
    var synHtml = (r.status === 'alert') ? '' : synergyBlockHtml(synergiesFor(r),
      shops.map(function (l) { return l.id; }), null, { allow: synCleanserAllow([r]) });
    out.push(synHtml);
    /* 아래쪽 — 충돌 주의 · 아침·저녁 루틴 · 홈케어 (성분·연고·상품보다 뒤) */
    out.push(warnBadgeHtml([item]));
    /* 이너뷰티(먹는 보조)는 바르는 루틴이 없어 아침·저녁 루틴을 그리지 않습니다 */
    if (!isWash && !isEye && !isCos && r.kind !== 'inner') out.push(routineHtml(routine));
    out.push(homeHtml(homesOf(r.id)));
    out.push(homeBaseHtml('', homeShop));
    out.push(actsHtml(saved, [r.id]));
    out.push('</div>');
    out.push(medNotice());
    out.push(footNote(true));
    if (shops.length || synHtml || isCos || (homeShop && homeBaseHasShop())) out.push(shopNoteHtml());
    return '<div class="view">' + out.join('') + '</div>';
  }

  function mixCard(item) {
    var r = resultById(item.id);
    if (!r) return '';
    var ban = r.bans.length ? '<p class="mix-ban"><i>✕</i>' + esc(r.bans[0]) + '</p>' : '';
    var tipTxt = tipWithOint(r);
    var tip = tipTxt ? '<p class="mix-tip"><b>!</b>' + esc(tipTxt) + '</p>' : '';
    return '<article class="mix-i">' +
      '<div class="mix-head"><span class="mix-tag">' + esc(q1Short(item.item)) + '</span>' +
      '<b class="mix-name">' + esc(r.name) + '</b></div>' +
      '<p class="mix-ing"><b>' + esc(r.ing) + '</b>' + esc(' — ' + r.ingNote) + '</p>' +
      '<p class="mix-prod">' + esc(r.prod) + '<em>' + esc(r.dose) + '</em></p>' +
      (r.oint && ointById(r.oint) ? '<p class="mix-safe">' + esc(ointById(r.oint).cls) + ' · ' + esc(ointById(r.oint).term) + '</p>' : '') +
      ban +
      tip +
      mixShopHtml(r) +
      '</article>';
  }

  /* 결과 카드 맨 위 안전 안내 — 2026-12-12 안전·일관성 개선.
     flag  : 홍조·열감·가려움처럼 번질 수 있는 결과의 RED FLAG (한 줄, 카드 최상단)
     caution: 레티놀·히드로퀴논처럼 임신·수유·장기 사용 주의가 있는 결과의 경고
     성분표 안에만 있던 주의를 결과 화면에서도 바로 보이게 합니다. */
  function safetyTopHtml(r) {
    if (!r) return '';
    var out = '';
    if (r.flag) {
      out += '<section class="rx-flag" role="alert">' +
        '<b class="rx-flag-k">RED FLAG</b>' +
        '<span class="rx-flag-t">' + esc(r.flag) + '</span></section>';
    }
    if (r.caution) {
      out += '<p class="rx-caution"><b>!</b>' + esc(r.caution) + '</p>';
    }
    return out;
  }

  function viewResultMix(list) {
    var ctx = ruleCtx(list);
    var strat = strategyFor(ctx);
    var tags = banTagsAfterWarnings(list);
    var routine = buildRoutine(list);
    var ids = list.map(function (x) { return x.id; });
    var saved = sameSet(S.saved, ids);
    /* 2026-12-10 — 상품은 각 고민 카드 안에 두 개씩 들어가므로, 화면 아래에 따로
       떨어진 `고른 고민 대표 상품` 박스는 두지 않습니다(중복·길어짐 방지). */
    var cardShop = false;
    var out = [];

    out.push(mast());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push(doneCard('고른 고민을 한 번에 정리했어요'));
    out.push('<h1 class="qh">복합 해결책</h1>');
    out.push('<p class="qsub">고른 고민 ' + list.length + '가지를 한 번에 정리했어요.</p>');
    out.push(answerChips('q1'));
    out.push(kitBadgeHtml(list));
    /* 고른 고민 중 위험 신호·주의가 있는 카드가 있으면 맨 위에 한 번 모아 보여 줍니다 */
    var mixFlags = [];
    for (var fi = 0; fi < list.length; fi++) {
      var fr = resultById(list[fi].id);
      if (fr && fr.flag) mixFlags.push(fr.flag);
    }
    if (mixFlags.length) {
      out.push('<section class="rx-flag" role="alert">' +
        '<b class="rx-flag-k">RED FLAG</b>' +
        '<span class="rx-flag-t">' + esc(mixFlags[0]) + '</span></section>');
    }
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

    /* ③ 고민별 추천 — 카드마다 그 고민의 인기 제품 2개 + 차이 (mixShopHtml) */
    out.push('<section class="mix">' +
      '<h2 class="mix-h">고민별 추천</h2>' +
      list.map(mixCard).join('') +
      '</section>');

    /* ③-1 함께 쓰면 시너지 나는 기본 기초 — 고른 얼굴 고민을 합쳐 한 번만 */
    var faceIds = [], faceResults = [], seenId = {}, cardIds = [], ci2, rr2, pp2;
    for (ci2 = 0; ci2 < list.length; ci2++) {
      rr2 = resultById(list[ci2].id);
      if (!rr2 || seenId[rr2.id] || partOf(rr2) !== 'face') continue;
      seenId[rr2.id] = true;
      faceIds.push(rr2.id);
      faceResults.push(rr2);
      pp2 = shopPair(rr2);
      for (var pi2 = 0; pi2 < pp2.length; pi2++) cardIds.push(pp2[pi2].id);
    }
    /* 복합은 카드마다 제품이 이미 있어, 앞의 두 묶음(세안·세럼·크림 최대 여섯 개)만 붙입니다 */
    var synHtml = faceIds.length
      ? synergyBlockHtml(synergyGroupsOf(faceIds), cardIds, 2, { allow: synCleanserAllow(faceResults) })
      : '';
    out.push(synHtml);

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
    out.push(medNotice());
    out.push(footNote(true));
    /* 카드에 상품 링크가 하나라도 보이면 공정위 고지를 한 번 붙입니다 */
    for (var ci = 0; ci < list.length; ci++) {
      if (shopPair(resultById(list[ci].id)).length) { cardShop = true; break; }
    }
    if (cardShop || synHtml) out.push(shopNoteHtml());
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

  /* 🧴 추천 화장품 결과 카드 (2026-12-12) — 릴스에서 고른 완성 제품 목록.
     성분-제품 검사(SHOP_LINKS) 밖에 있는 COSMETIC_PICKS를 씁니다. */
  function cosmeticById(id) {
    if (typeof COSMETIC_PICKS === 'undefined' || !COSMETIC_PICKS) return null;
    for (var i = 0; i < COSMETIC_PICKS.length; i++) if (COSMETIC_PICKS[i].id === id) return COSMETIC_PICKS[i];
    return null;
  }

  function cosmeticsResultHtml(r) {
    var ids = r.picks || [], picks = [], i;
    for (i = 0; i < ids.length; i++) { var p = cosmeticById(ids[i]); if (p) picks.push(p); }
    var bans = (r.bans || []).map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('');
    var how = (r.how || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var rows = picks.map(function (p) { return shopAnchor(p, 'shop-a'); }).join('');
    var cautions = picks.filter(function (p) { return !!(p && p.note); }).map(function (p) {
      return '<p class="shop-diff"><b>' + esc(p.head) + '</b>' + esc(' ' + p.note) + '</p>';
    }).join('');
    return '<section class="rx cosmetic-rx" aria-label="' + esc(r.name) + ' 추천">' +
      rxHead(r) +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>추천 제품</div>' +
      '<div class="rx-v"><b class="big">' + esc(r.ing) + '</b>' +
      (r.ingNote ? '<span class="rx-note">' + esc(r.ingNote) + '</span>' : '') + '</div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>바르는 법</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (r.tip ? '<p class="rx-tip"><b>!</b>' + esc(r.tip) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item banned">' +
      '<div class="rx-k"><i>3</i>피할 것</div>' +
      '<div class="tags">' + bans + '</div>' +
      (r.why ? '<p class="rx-alt">' + esc(r.why) + '</p>' : '') +
      '</div>' +
      '<section class="shop" aria-label="' + esc(r.shopHead || UI.shop.titleFallback) + '">' +
      '<div class="shop-head"><h2 class="shop-h">' + esc(r.shopHead || UI.shop.titleFallback) + '</h2></div>' +
      rows + cautions +
      '</section>' +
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
          (l ? '<div class="hyd-shop">' + prcOrAnchorHtml(l) + '</div>' : '') +
          naverCards(h.naver) +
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
          (l ? '<div class="bar-shop">' + prcOrAnchorHtml(l) + '</div>' : '') +
          naverCards(h.naver) +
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
          (l ? '<div class="bri-shop">' + prcOrAnchorHtml(l) + '</div>' : '') +
          naverCards(h.naver) +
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
          (l ? '<div class="ing-shop">' + prcOrAnchorHtml(l) + '</div>' : '') +
          naverCards(h.naver) +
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

  /* 연고 카드 한 장 — 일반의약품과 전문의약품을 나눠 그릴 때 같이 씁니다.
     2026-12-12 안전·일관성 개선 — 디페린겔(아다팔렌 0.1%)은 한국에서 전문의약품이라
     일반의약품 목록과 섞지 않고 처방 구획에 따로 두고 배지를 붙입니다. */
  function ongCard(o) {
    return '<article class="ong' + (o.id === 'patch' ? ' soft' : '') + (o.rx ? ' rx' : '') + '">' +
      '<div class="ong-top"><h2 class="ong-name">' + esc(o.name) + '</h2>' +
      (o.rx ? '<span class="ong-rx-tag">전문의약품 · 처방</span>' : '') +
      '<span class="ong-use">' + esc(o.use) + '</span></div>' +
      '<p class="ong-ing">' + esc(o.ing) + '</p>' +
      (o.cls ? '<span class="ong-cls">' + esc(o.cls) + '</span>' : '') +
      '<div class="ong-grid">' +
      '<div><span class="ong-k">언제</span><span class="ong-v">' + esc(o.when) + '</span></div>' +
      '<div><span class="ong-k">역할</span><span class="ong-v">' + esc(o.key) + '</span></div>' +
      (o.area ? '<div><span class="ong-k">바를 곳</span><span class="ong-v">' + esc(o.area) + '</span></div>' : '') +
      (o.term ? '<div><span class="ong-k">사용 기간</span><span class="ong-v">' + esc(o.term) + '</span></div>' : '') +
      '</div>' +
      (o.warn ? '<p class="ong-warn"><b>!</b>' + esc(o.warn) + '</p>' : '') +
      altOintHtml(o) +
      (o.ban !== '—' ? '<p class="ong-ban"><i>✕</i>' + esc(o.ban) + '</p>' : '') +
      '</article>';
  }

  function viewTable() {
    var out = [];
    out.push('<header class="mast small">' +
      mastTop() +
      '<h1 class="mast-h">연고·성분표</h1>' +
      '<p class="mast-p">약국 연고와 성분을 한눈에.</p>' +
      '</header>');

    out.push(proBannerHtml());

    /* 일반의약품과 전문의약품을 한 목록에 섞지 않습니다 — 2026-12-12 안전 개선 */
    var otcList = [], rxList = [], oi;
    for (oi = 0; oi < OINTMENTS.length; oi++) (OINTMENTS[oi].rx ? rxList : otcList).push(OINTMENTS[oi]);
    out.push('<div class="ong-list">');
    for (oi = 0; oi < otcList.length; oi++) out.push(ongCard(otcList[oi]));
    out.push('</div>');
    if (rxList.length) {
      out.push('<div class="ong-rx-h" role="note">' +
        '<b>전문의약품 · 의사 처방 필요</b>' +
        '<span>약국에서 바로 살 수 없어요. 처방 없이 다른 연고와 섞어 쓰지 마세요.</span></div>');
      out.push('<div class="ong-list rx">');
      for (oi = 0; oi < rxList.length; oi++) out.push(ongCard(rxList[oi]));
      out.push('</div>');
    }

    out.push(ointTipsHtml());

    out.push(ointRulesHtml());

    out.push(tripTipHtml());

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
          naverCards(c.naver) +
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

    /* 충돌 검사는 직접 입력한 이름이 아니라 '체크한 제품'으로만 돌아간다는 안내 — 2026-12-12 */
    out.push('<p class="kit-note">체크한 제품끼리 같이 쓰면 안 되는 조합을 자동으로 검사해요. 이름을 입력해 찾는 방식이 아니에요.</p>');

    /* 보유 제품끼리 벌써 충돌하는 조합이 있으면 여기서도 경고 — 이 탭만 제품함 성분까지 봅니다 */
    out.push(warnBadgeHtml([], true));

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
  var PRO_CONTACT_MAIL = 'parkpureun419@gmail.com';   /* 영어권 이용권 문의 */
  var PRO_TERM_DAYS = 90;                 /* 3개월 = 90일 */
  var PRO_TERM_MS = PRO_TERM_DAYS * 24 * 60 * 60 * 1000;
  var PRO_DAY_MS = 24 * 60 * 60 * 1000;

  /* ---------------- 무료 체험 (2026-12-11 사용자 지시) ----------------
     흐름: 처음 열면 2분 동안 전체를 그냥 보여 주고(firstSeenAt만 기록) → 2분이 지나면
     `지금부터 72시간 무료 사용을 시작하시겠습니까?` 확인을 띄웁니다. 시작을 누른 순간을
     trialStartedAt으로 저장해 그때부터 72시간 전체 무료, 72시간이 지나면 배포 없이
     그대로 유료 잠금으로 돌아갑니다. 시작하지 않고 닫으면 기존 무료 3종만 열리고,
     잠금 화면·배너에서 언제든 다시 시작할 수 있습니다. 이용권을 등록한 사람은 계속 PRO.
     시각은 기기 시계를 쓰므로 기기 시계를 되돌리면 다시 열리지만, 서버 없이 도는 정적
     사이트라 이 점은 감수합니다. */
  var FIRST_KEY = 'isg_first_seen_at';      /* 처음 연 시각(ms) — 1회만 기록 */
  var TRIAL_KEY = 'isg_trial_started_at';   /* 무료 체험을 시작한 시각(ms) — 시작 버튼을 누를 때 1회 */
  var PROMPT_KEY = 'sg_trial_prompt';       /* 2분 뒤 확인을 `나중에`로 닫았는지(브라우저 단위) */
  var PREVIEW_MS = 2 * 60 * 1000;           /* 처음 2분 맘보기 */
  var TRIAL_MS = 72 * 60 * 60 * 1000;       /* 72시간 */
  var FREE_HIDE_KEY = 'sg_free_hide';       /* 체험 종료 배너 접기(탭 단위) */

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
      /* 결제 통화 그대로 표시 — 한국어 화면은 원, 영어 화면은 달러(센트까지) */
      return new Intl.NumberFormat(LANG === 'en' ? 'en-US' : 'ko-KR',
        { style: 'currency', currency: currency }).format(value);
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
    S.proPage = false;
    var pending = S.lockConcernId;
    S.lockConcern = '';
    S.lockConcernId = '';
    S.lockQuiz = false;
    if (pending) {
      S.picked = [pending];
      S.answers = {};
      S.idx = 0;
      S.stage = 'q1';
      S.q1cat = '';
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
      body: '자극·건조·민감, 가려움·열감, 모공·결·탄력, 두피·바디, 눈·눈가, 흉터·자국, 수분·보습, 장벽·유분 보호, 미백·색소침착, 주름·탄력, 각질·모공, 진정·민감, 항산화·보호, 이너뷰티, 세안제, 디바이스, 추천 화장품까지 58가지 고민을 함께 골라 볼 수 있어요.' },
    { tab: 'kit', title: '내 제품함',
      body: '집에 있는 연고·크림을 등록해 두면, 고민 결과에 바로 쓸 제품을 짚어 드려요.' },
    { tab: 'log', title: '내 기록',
      body: '월간 달력에 증상 이모티콘과 그날 쓴 제품을 남겨서 흐름을 볼 수 있어요.' }
  ];

  function isPro() { return !!S.pro; }

  /* 처음 연 시각 — 없으면 지금을 1회 기록하고, 있으면 그대로 씁니다. */
  function firstSeen() {
    var v = Number(safeGet(FIRST_KEY));
    if (v > 0 && isFinite(v)) return v;
    var t = nowMs();
    safeSet(FIRST_KEY, String(t));
    return t;
  }

  /* 처음 2분 맘보기 — 아직 체험을 시작하지 않은 사람만 */
  function previewLeft() { return firstSeen() + PREVIEW_MS - nowMs(); }
  function previewOpen() { return !isPro() && !trialStarted() && previewLeft() > 0; }

  /* 체험 시작 시각 — 시작 버튼을 누를 때만 기록합니다(0이면 아직 시작 안 함). */
  function trialStarted() {
    var v = Number(safeGet(TRIAL_KEY));
    return (v > 0 && isFinite(v)) ? v : 0;
  }

  /* 체험 남은 시간(ms) — 시작하지 않았거나 끝났으면 0 이하 */
  function trialLeft() { return trialStarted() ? trialStarted() + TRIAL_MS - nowMs() : 0; }

  /* 무료 체험 중인가 — 이용권 등록자는 isPro()로 이미 열려 있어 체험과 무관합니다. */
  function trialOpen() { return !isPro() && trialStarted() > 0 && trialLeft() > 0; }

  /* 체험 기간이 끝난 상태(이용권 미등록) */
  function trialEnded() { return !isPro() && trialStarted() > 0 && trialLeft() <= 0; }

  /* 아직 체험을 시작할 수 있는 상태 — 맘보기 뒤 닫혔거나, 맘보기 중에도 */
  function trialOfferable() { return !isPro() && !trialStarted(); }

  function startTrial() {
    if (trialStarted() || isPro()) return;
    safeSet(TRIAL_KEY, String(nowMs()));
    S.prompt = false;
    render();
  }

  /* 2분 확인을 `나중에`로 닫았는지 */
  function promptDismissed() {
    try { return localStorage.getItem(PROMPT_KEY) === '1'; } catch (e) { return false; }
  }

  /* 2분이 지난 뒤 확인 팝업을 띄울 차례인가 */
  function trialAskDue() {
    if (typeof S === 'undefined') return false;
    return !isPro() && !trialStarted() && previewLeft() <= 0 && !promptDismissed() && !S.promptOff;
  }

  /* 이 화면에서 PRO 잠금이 열려 있는지.
     한국어·영어 모두 코드 등록이나 Google Play 인앱결제로 산 이용권(isPro) 하나로 판정하고,
     이용권이 없어도 처음 2분 맘보기나 시작한 72시간 무료 체험(trialOpen)이면 엽니다.
     잠금과 관계된 판정은 모두 이 함수를 거리게 해 두 언어가 서로 새지 않게 합니다. */
  function proOpen() { return isPro() || previewOpen() || trialOpen(); }

  /* 언어를 바꿀 때 잠금 상태를 새 방침에 맞춥니다.
     두 언어의 잠금 규칙이 같아졌으므로, 이용권 없이 골라 둔 PRO 고민이 남아 있으면 걷어 내고
     질문 첫 화면으로 돌려 놓습니다(잠금을 벗어나는 길을 만들지 않기 위해서입니다). */
  function syncLangLocks() {
    var kept = [], dropped = false;
    for (var i = 0; i < S.picked.length; i++) {
      if (concernLocked(S.picked[i])) { dropped = true; continue; }
      kept.push(S.picked[i]);
    }
    if (!dropped) return;
    S.picked = kept;
    S.answers = {};
    S.idx = 0;
    S.stage = 'q1';
    S.saved = [];
    S.lockQuiz = false;
    S.lockHint = '';
    S.lockConcern = '';
    S.lockConcernId = '';
  }

  function syncProBody() {
    if (typeof document === 'undefined' || !document.body || !document.body.classList) return;
    /* is-pro 는 탭의 자물쇠 표시를 감추는 데도 쓰입니다 — 영어는 잠금이 없으니 함께 감춥니다. */
    if (proOpen()) document.body.classList.add('is-pro');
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
    var isPlans = tab === 'pro';   /* 무료 체험 중에 열리는 이용권 안내 — 잠금이 아니라 미리 등록 */
    var out = [];

    out.push('<header class="mast small">' +
      mastTop() +
      '<h1 class="mast-h">' + esc(title) + ' <span class="pro-chip">PRO</span></h1>' +
      '<p class="mast-p">' + (isPlans
        ? (trialOpen() ? '무료 체험 중에도 이용권 코드를 미리 등록해 둘 수 있어요.'
          : (trialOfferable() ? '72시간 무료로 먼저 써 보고 결정해도 돼요.' : '이 화면은 PRO 이용권으로 열려요.'))
        : (isQuiz ? '이 고민은 PRO 이용권으로 열려요.' : '이 화면은 PRO 이용권으로 열려요.')) + '</p>' +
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
    if (isPlans && trialOpen()) {
      out.push('<p class="lock-hint">지금은 72시간 무료 체험이라 코드 없이도 모든 고민·기능이 열려 있어요. 체험이 끝난 뒤에도 이어서 쓰려면 코드를 등록해 두세요.</p>');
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
    out.push('<h2 class="lock-h">' + (S.proNotice ? '새 이용권을 입력해 주세요' : (isPlans && trialOpen() ? '이용권 코드 미리 등록' : 'PRO 이용권으로 열려요')) + '</h2>');
    out.push('<p class="lock-p">코드를 등록하면 이 기기에서 3개월(90일) 동안 열려 있어요.</p>');
    /* 2026-12-11 — 아직 체험을 시작하지 않았다면 잠금 화면에서도 바로 72시간 시작 */
    if (trialOfferable()) {
      out.push('<button type="button" class="btn solid trial-cta" data-act="trial-start">🎁 ' +
        esc((UI.free || {}).start || '') + '</button>');
      out.push('<p class="trial-cta-n">' + esc((UI.trialAsk || {}).note || '') + '</p>');
    }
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
        '<span>' + esc(UI.proTerm) + ' · Google Play</span></p>');
      out.push('<button type="button" class="btn solid pro-buy-btn play-buy" data-act="play-buy"' +
        (S.playBusy ? ' disabled aria-busy="true"' : '') + '>Google Play로 결제' +
        (playPrice ? ' · ' + esc(playPrice) : '') + '</button>');
      out.push('<p class="play-note">' + PLAY_REFUND_NOTE + '</p>');
      if (S.playMsg) {
        out.push('<p class="pro-msg err" role="status">' + esc(S.playMsg) + '</p>');
      }
      if (LANG !== 'en' && PRO_BUY_URL) {
        out.push('<a class="btn solid pro-buy-btn pro-buy-alt" data-act="buy" href="' + esc(PRO_BUY_URL) + '" target="_blank" rel="noopener">PRO 이용권 구매 (3개월 · ' + UI.proPrice + ')</a>');
      }
    } else if (LANG === 'en') {
      /* 영어판은 해외 송금 폼이 없어 Google Play 인앱결제와 코드 등록으로 안내합니다. */
      out.push('<p class="pro-price"><b>' + esc(UI.proPrice) + '</b><span>' + esc(UI.proTerm) + '</span></p>');
      out.push('<p class="pro-buy-t">' + esc(UI.proBuyTitle) + '</p>' +
        '<p class="pro-buy-p">' + esc(UI.proBuyNote) + ' ' +
        '<a class="pro-buy-a" href="mailto:' + esc(PRO_CONTACT_MAIL) + '">' + esc(PRO_CONTACT_MAIL) + '</a>.</p>');
    } else if (PRO_BUY_URL) {
      out.push('<p class="pro-price"><b>' + esc(UI.proPrice) + '</b><span>' + esc(UI.proTerm) + '</span></p>');
      out.push('<a class="btn solid pro-buy-btn" data-act="buy" href="' + esc(PRO_BUY_URL) + '" target="_blank" rel="noopener">PRO 이용권 구매 (3개월 · ' + UI.proPrice + ')</a>');
    } else {
      out.push('<p class="pro-buy-t">판매 페이지 준비 중</p>' +
        '<p class="pro-buy-p">코드가 있다면 위에 입력해 주세요. 이용권 문의는 인스타그램 ' +
        '<a class="pro-buy-a" href="' + esc(PRO_CONTACT_URL) + '" target="_blank" rel="noopener">' +
        esc(PRO_CONTACT_NAME) + '</a> DM으로 주세요.</p>');
    }
    out.push('</div>');

    out.push('<button type="button" class="pro-back" data-act="go-free">' + (isPlans ? '돌아가기' : '무료 고민 질문으로 돌아가기') + '</button>');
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
    'eye-mgd': '💧', 'eye-lid': '💧', 'eye-wrinkle': '💧',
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

  /* 2026-12-10 — 달력은 지난 기록을 한눈에 보는 자리로만 남깁니다.
     날짜를 눌러 증상을 고치던 '오늘 체크'는 없앴고, 대신 아래 '내 현재 고민'이
     고민 질문에서 고른 상태를 모아 케어 순서를 만들어 줍니다. */
  function calCellHtml(date, rec, td) {
    if (!date) return '<span class="cal-b" aria-hidden="true"></span>';
    var ids = stateIds(rec);
    var syms = unique(ids.map(symOf));
    var lv = lvOf(rec);
    if (!syms.length) { var lvs = lvSym(lv); if (lvs) syms = [lvs]; }
    var shown = syms.slice(0, 2);
    var marked = rtMarked(date);
    var future = date > td;
    var cls = 'cal-c' + (date === td ? ' today' : '') +
      (syms.length ? ' has' : '') + (future ? ' fut' : '');
    var names = [];
    for (var i = 0; i < ids.length; i++) {
      var st = stateById(ids[i]);
      names.push(st ? st.name : ids[i]);
    }
    var label = fmtDate(date);
    if (!names.length && lvAny(lv)) {
      var lvn = [];
      for (var li = 0; li < LV_KEYS.length; li++) if (lv[LV_KEYS[li]] !== undefined) lvn.push(lvName(LV_KEYS[li]));
      names = lvn;
    }
    label += names.length ? ' · ' + names.join(', ') : ' · 기록 없음';
    if (marked) label += ' · 루틴 체크';
    var inner = '<span class="cal-n">' + Number(date.slice(8, 10)) + '</span>' +
      '<span class="cal-e">' + shown.map(function (s) { return '<i>' + s + '</i>'; }).join('') +
      (syms.length > 2 ? '<b class="p2">+' + (syms.length - 2) + '</b>' : '') +
      (syms.length > 1 ? '<b class="p1">+' + (syms.length - 1) + '</b>' : '') + '</span>' +
      (marked ? '<span class="cal-rt" aria-hidden="true"></span>' : '');
    return '<span class="' + cls + '" role="img" aria-label="' + esc(label) + '">' + inner + '</span>';
  }

  function calHtml(logs) {
    var m = calMonth();
    var map = logsMap(logs);
    var td = todayISO();
    var canNext = m < td.slice(0, 7);
    var cells = monthCells(m).map(function (d) { return calCellHtml(d, d ? map[d] : null, td); }).join('');
    var wk = ['일', '월', '화', '수', '목', '금', '토'];
    var out = [];
    out.push('<section class="cal" aria-label="기록 달력">');
    out.push('<div class="cal-top">' +
      '<button type="button" class="cal-nav" data-act="cal-prev" aria-label="이전 달">' + BACKV + '</button>' +
      '<span class="cal-m">' + monthLabel(m) + '</span>' +
      '<button type="button" class="cal-nav" data-act="cal-next" aria-label="다음 달"' +
      (canNext ? '' : ' disabled') + '>' + CHEV + '</button>' +
      '</div>');
    out.push('<div class="cal-w">' + wk.map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div>');
    out.push('<div class="cal-grid">' + cells + '</div>');
    out.push('<div class="cal-leg">' + SYM_LEGEND.map(function (l) {
      return '<span><em>' + l[0] + '</em>' + l[1] + '</span>';
    }).join('') + '</div>');
    out.push('</section>');
    return out.join('');
  }

  /* 내 기록 — 날짜 하루의 기록 찾기 (날짜별 키 → 전체 기록 순서) */
  function logRecordAt(date) {
    var raw = safeGet(LOG_PREFIX + 'd' + date);
    if (raw) {
      try { var r0 = normRecord(JSON.parse(raw)); if (r0) return r0; } catch (e) { /* skip */ }
    }
    var logs = allLogs();
    for (var i = 0; i < logs.length; i++) if (logs[i].date === date) return logs[i];
    return null;
  }

  /* 날짜 기록의 메모만 고칩니다 — 기록이 없던 날이면 메모만 있는 기록을 만듭니다 */
  function logSetMemo(date, text) {
    if (!date) return false;
    var rec = logRecordAt(date) || {
      id: 'd' + date, date: date, state: '', states: [], ointments: [],
      status: 'ok', symptoms: [], products: [], memo: '', src: 'daily', savedAt: ''
    };
    rec.memo = String(text === undefined || text === null ? '' : text).replace(/\s+/g, ' ').trim().slice(0, 120);
    rec.savedAt = new Date().toISOString();
    return safeSet(LOG_PREFIX + 'd' + date, JSON.stringify(rec));
  }

  /* 그날 기록 지우기 — 같은 날짜의 기록 키와 루틴 체크를 함께 지웁니다.
     다른 날짜 기록은 건드리지 않습니다 (2026-12-12 사용자 요청). */
  function logDelete(date) {
    if (!date) return false;
    var keys = allKeys(LOG_PREFIX), i;
    for (i = 0; i < keys.length; i++) {
      if (keys[i] === LOG_PREFIX + 'd' + date) { safeRemove(keys[i]); continue; }
      var raw = safeGet(keys[i]);
      if (!raw) continue;
      var rec = null;
      try { rec = normRecord(JSON.parse(raw)); } catch (e) { rec = null; }
      if (rec && rec.date === date) safeRemove(keys[i]);
    }
    var rt = allKeys(RT_PREFIX + date + '_'), k;
    for (k = 0; k < rt.length; k++) safeRemove(rt[k]);
    return true;
  }

  function recentHtml(logs) {
    var logMap = logsMap(logs);
    var dates = [], ri;
    for (ri = 0; ri < logs.length; ri++) dates.push(logs[ri].date);
    var rtOnly = rtDates();
    for (ri = 0; ri < rtOnly.length; ri++) dates.push(rtOnly[ri]);
    dates = unique(dates).sort(function (a, b) { return a < b ? 1 : a > b ? -1 : 0; }).slice(0, 7);
    if (!dates.length) return '<p class="empty">아직 기록이 없어요. 고민 결과를 저장하면 여기에 쌓여요.</p>';
    return '<section class="recent"><h2 class="recent-h">최근 기록</h2><div class="rows">' +
      dates.map(function (d) {
        var r = logMap[d] || null;
        var ids = stateIds(r);
        var st = ids.length ? stateById(ids[0]) : null;
        var lvv = lvOf(r), lvn = [];
        for (var lk = 0; lk < LV_KEYS.length; lk++) if (lvv[LV_KEYS[lk]] !== undefined) lvn.push(lvName(LV_KEYS[lk]));
        var label = st ? st.name : (r && r.memo ? r.memo.slice(0, 24) : (lvn.length ? lvn.slice(0, 2).join(' · ') : '루틴만 체크'));
        if (ids.length > 1) label += ' 외 ' + (ids.length - 1);
        var extra = r && r.ointments && r.ointments.length ? '연고 ' + r.ointments.length : '';
        var sum = rtSummary(d);
        var isEdit = S.logEdit === d, isDel = S.logDel === d;
        var memo = (r && r.memo) ? String(r.memo) : '';
        var acts = '<div class="row-acts">' +
          (isEdit
            ? '<div class="row-form"><label class="row-fl" for="logMemo">메모</label>' +
              '<input id="logMemo" class="row-input" type="text" maxlength="120" value="' + esc(memo) + '" placeholder="그날 피부·쓴 제품 메모">' +
              '<button type="button" class="row-b solid" data-act="log-memo" data-val="' + esc(d) + '">저장</button>' +
              '<button type="button" class="row-b" data-act="log-edit-cancel">취소</button></div>'
            : '<button type="button" class="row-b" data-act="log-edit" data-val="' + esc(d) + '" aria-label="' + esc(fmtShort(d) + ' 기록 고치기') + '">수정</button>') +
          (isDel
            ? '<div class="row-form"><span class="row-q">이 날 기록을 지울까요?</span>' +
              '<button type="button" class="row-b danger" data-act="log-del-ok" data-val="' + esc(d) + '">삭제</button>' +
              '<button type="button" class="row-b" data-act="log-del-cancel">취소</button></div>'
            : '<button type="button" class="row-b" data-act="log-del" data-val="' + esc(d) + '" aria-label="' + esc(fmtShort(d) + ' 기록 지우기') + '">삭제</button>') +
          '</div>';
        return '<div class="row' + ((isEdit || isDel) ? ' open' : '') + '">' +
          '<div class="row-main">' +
          '<span class="row-d">' + fmtShort(d) + '<i>' + weekdayShort(d) + '</i></span>' +
          '<span class="row-s">' + (st ? '<em class="row-e">' + symOf(ids[0]) + '</em>' : '') + esc(label) + '</span>' +
          (extra ? '<span class="row-x">' + esc(extra) + '</span>' : '') +
          '</div>' +
          (sum.text ? '<div class="row-r"><span class="row-rk">루틴</span>' + esc(sum.text) + '</div>' : '') +
          (memo && !isEdit ? '<p class="row-memo">' + esc(memo) + '</p>' : '') +
          acts +
          '</div>';
      }).join('') +
      '</div></section>';
  }

  /* ---------------- 내 고민 · 맞춤 케어 순서 (2026-12-10) ----------------

     고민 질문에서 결과 화면까지 가면 그 답이 가리키는 결과 id와 고른 고민(Q1)을
     sg_my_concerns 에 한 줄씩 쌓아 둡니다. 내 기록 탭은 그 목록을 '내 현재 고민'
     으로 보여 주고, '해결됨'을 누르면 그 줄을 지워서 아래 케어 순서를 남은 고민
     으로 다시 조합합니다. */

  var MYC_KEY = 'sg_my_concerns';
  var MYC_MAX = 20;                    /* 쌓아 두는 최대 줄 수 */
  var CARE_KINDS = { eye: 1, hyd: 1, bar: 1, bri: 1, wr: 1, ex: 1, so: 1, ao: 1 };

  /* 내 기록 탭 새 문구 — ISG_UI[언어].mycare */
  function mc(key) {
    var m = (UI && UI.mycare) || (ISG_UI.ko && ISG_UI.ko.mycare) || {};
    return m[key] || '';
  }

  function mycId(r) { return String(r[0]); }

  function mycLoad() {
    var raw = safeGet(MYC_KEY), box = null, out = [], i, j;
    try { box = raw ? JSON.parse(raw) : null; } catch (e) { box = null; }
    if (!box || !box.items) return out;
    for (i = 0; i < box.items.length; i++) {
      var it = box.items[i], ids = [];
      if (!it || !it.r || !it.r.length) continue;
      for (j = 0; j < it.r.length; j++) if (resultById(it.r[j])) ids.push(it.r[j]);
      if (!ids.length) continue;
      out.push({ r: ids, q: it.q || [], at: it.at || '' });
    }
    return out;
  }

  function mycSave(items) {
    var out = [], seen = {}, i;
    for (i = 0; i < items.length; i++) {
      var k = mycId(items[i].r);
      if (seen[k]) continue;
      seen[k] = 1;
      out.push(items[i]);
    }
    /* 넘치면 오래된 줄부터 버리고 최근 것만 남깁니다 */
    if (out.length > MYC_MAX) out = out.slice(out.length - MYC_MAX);
    return safeSet(MYC_KEY, JSON.stringify({ v: 1, items: out }));
  }

  /* 결과 화면에 닿을 때마다 한 번 — 같은 조합이면 다시 쓰지 않습니다 */
  function mycRemember() {
    var list = resolvedList();
    if (!list.length) return;
    var ids = [], key = '', i;
    for (i = 0; i < list.length; i++) ids.push(list[i].id);
    key = ids.join(',');
    if (S.mycKey === key) return;
    S.mycKey = key;
    var items = mycLoad(), have = {}, changed = false;
    for (i = 0; i < items.length; i++) have[mycId(items[i].r)] = true;
    for (i = 0; i < list.length; i++) {
      if (have[list[i].id]) continue;
      items.push({ r: [list[i].id], q: [list[i].item], at: todayISO() });
      have[list[i].id] = true;
      changed = true;
    }
    if (changed) mycSave(items);
  }

  function mycDrop(id) {
    var items = mycLoad(), keep = [], i;
    for (i = 0; i < items.length; i++) if (mycId(items[i].r) !== id) keep.push(items[i]);
    mycSave(keep);
    S.mycKey = '';
  }

  /* 결과 → 다섯 영역. 물어본 다섯 카테고리(피부 · 바디 · 두피 · 헤어 · 관리)와 같은 이름을 씁니다 */
  function myAreaOf(id) {
    var r = resultById(id);
    if (!r) return 'skin';
    if (CARE_KINDS[r.kind]) return 'care';
    /* 머릿결 고민(hair-*)은 헤어 영역 — 두피와 따로 세어 케어 순서를 나눕니다 */
    if (/^hair-/.test(r.id) || r.cat === 'hair') return 'hair';
    var p = partOf(r);
    return p === 'scalp' ? 'scalp' : p === 'hair' ? 'hair' : p === 'body' ? 'body' : 'skin';
  }

  function areaMeta(id) {
    var c = q1Cat(id);
    return { label: c ? c.label : id, emoji: c ? (c.emoji || '') : '' };
  }

  /* 그 영역 고민들의 아침·저녁 단계만 모읍니다 */
  function areaSteps(ids, sec) {
    var out = [], i, k;
    for (i = 0; i < ids.length; i++) {
      var r = resultById(ids[i]);
      if (!r) continue;
      var arr = (sec === 'am' ? r.am : r.pm) || [], ra = actsOf(r);
      for (k = 0; k < arr.length; k++) out.push({ t: arr[k], acts: ra });
    }
    return out;
  }

  /* 영역별 아침·저녁 순서 — 기존 루틴 규칙(세안 → 수분 → 보습 → 연고 → 오일 → 선크림)을
     그대로 쓰고, 관리 영역만 세안·선크림 없이 성분 겹침 순서만 남깁니다. */
  function areaRoutine(area, ids, others) {
    var amE = areaSteps(ids, 'am'), pmE = areaSteps(ids, 'pm');
    var clashAm = clashActs(amE), clashPm = clashActs(pmE);
    /* 두피·헤어 영역은 샴푸·트리트먼트·미스트·오일까지 단계가 많아 4개까지 남깁니다 */ 
    var lim = (area === 'care' || area === 'scalp' || area === 'hair') ? 4 : (area === 'body') ? 5 : 3;
    var amT = cap(uniqTexts(amE, clashAm), lim);
    var pmT = cap(uniqTexts(pmE, clashPm), lim);
    if (area === 'skin') return { am: faceLine(true, amT), pm: faceLine(false, pmT) };
    if (area === 'scalp') return { am: amT, pm: scalpLine(false, pmT) };
    /* 헤어 영역 — 두피 영역이 함께 있으면 샴푸는 두피 줄에서 한 번만 */
    if (area === 'hair') return { am: amT, pm: scalpLine(false, pmT, (others || []).indexOf('scalp') > -1) };
    if (area === 'body') return { am: amT, pm: bodyLine(false, pmT) };
    return { am: orderSteps(unique(amT)), pm: orderSteps(unique(pmT)) };
  }

  function firstSentence(t) {
    var m = String(t).match(/^[^.!?]*[.!?]/);
    return m ? m[0] : String(t);
  }

  function actsIn(ids) {
    var acts = {}, i, k;
    for (i = 0; i < ids.length; i++) {
      var ra = actsOf(resultById(ids[i])) || [];
      for (k = 0; k < ra.length; k++) acts[ra[k]] = true;
    }
    return acts;
  }

  /* 이 영역 고민의 성분이 걸린 '같은 날 겹치면 안 되는' 줄 —
     상대가 다른 영역(관리 ↔ 피부)에 있어도 놓치지 않도록 남은 고민 전체로 봅니다 */
  function areaConflicts(ids, allIds) {
    var mine = actsIn(ids), out = [], tags = conflictTags(allIds.map(function (id) { return { id: id }; }));
    for (var i = 0; i < tags.length; i++) {
      var pair = String((tags[i].pairs && tags[i].pairs[0]) || '').split('|');
      if (mine[pair[0]] || mine[pair[1]]) out.push(tags[i].line);
    }
    return out;
  }

  function areaTips(area, ids, allIds) {
    var tips = [], seen = {}, i, j;
    function add(t) {
      t = String(t || '').trim();
      if (!t || seen[t] || tips.length >= 4) return;
      seen[t] = 1;
      tips.push(t);
    }
    var tags = areaConflicts(ids, allIds);
    for (i = 0; i < tags.length; i++) add(tags[i]);

    if (area === 'skin') {
      /* 눈가 잔주름·다크서클 — 아이크림은 눈가 뼈 라인에 쌀알만큼, 레티날은 저녁만 */
      for (i = 0; i < ids.length; i++) {
        if (ids[i] !== 'eye-wrinkle') continue;
        add(mc('eyeCream'));
        add(mc('nightLine'));
      }
      /* 약국 연고는 바른 뒤 말리는 시간이 다음 단계를 정합니다 */
      for (i = 0; i < ids.length; i++) {
        var r = resultById(ids[i]);
        if (!r || !r.oint) continue;
        for (j = 0; j < OINT_TIPS.length; j++) {
          if (OINT_TIPS[j].id === r.oint) {
            add(OINT_TIPS[j].name + ' — ' + firstSentence(OINT_TIPS[j].tip));
          }
        }
      }
    }
    if (area === 'body') add(mc('bodyFast'));
    if (area === 'care') {
      var hasEye = false, joined = '';
      for (i = 0; i < ids.length; i++) {
        var cr = resultById(ids[i]);
        if (cr && cr.kind === 'eye') hasEye = true;
      }
      joined = areaRoutine('care', ids).pm.join(' ');
      add(mc('layer'));
      if (hasEye) add(mc('eyeLine'));
      if (/레티놀|레티날|AHA|BHA|PHA|멜라토닝|바쿠치올|retinol|retinal|glycolic|lactic|salicylic|hydroquinone|bakuchiol/i.test(joined)) {
        add(mc('nightLine'));
      }
    }
    /* 고민마다 '이건 피해요' 첫 줄 */
    for (i = 0; i < ids.length; i++) {
      var rr = resultById(ids[i]);
      if (!rr || !rr.bans || !rr.bans.length) continue;
      add(mc('avoid') + ' · ' + rr.bans[0]);
    }
    return tips;
  }

  function areaHtml(area, ids, allIds, live) {
    var meta = areaMeta(area), rt = areaRoutine(area, ids, live), tips = areaTips(area, ids, allIds);
    var out = [];
    out.push('<section class="co co-' + area + '">');
    out.push('<div class="co-h"><span class="co-e" aria-hidden="true">' + esc(meta.emoji) + '</span>' +
      '<h3>' + esc(meta.label) + '</h3><span class="co-n">' + ids.length + '</span></div>');
    var days = [['am', rt.am], ['pm', rt.pm]];
    for (var d = 0; d < days.length; d++) {
      if (!days[d][1].length) continue;
      out.push('<div class="co-day"><span class="co-k">' + esc(mc(days[d][0])) + '</span>' +
        '<p class="co-l">' + days[d][1].map(function (st, i) {
          return (i ? '<b aria-hidden="true">→</b>' : '') + '<i>' + esc(st) + '</i>';
        }).join('') + '</p></div>');
    }
    if (tips.length) {
      out.push('<ul class="co-tips">' + tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>');
    }
    out.push('</section>');
    return out.join('');
  }

  function myConcernsHtml() {
    var items = mycLoad(), out = [], i;
    out.push('<section class="myc" aria-label="' + esc(mc('title')) + '">');
    out.push('<div class="sect-h"><h2>' + esc(mc('title')) + '</h2>' +
      (items.length ? '<span class="sect-n">' + items.length + '</span>' : '') + '</div>');
    if (!items.length) {
      out.push('<p class="myc-empty">' + esc(mc('empty')) + '</p>');
      out.push('<button type="button" class="myc-go" data-act="go-pick">' + esc(mc('go')) + '</button>');
      out.push('</section>');
      return out.join('');
    }
    out.push('<p class="sect-sub">' + esc(mc('sub')) + '</p>');
    out.push('<ul class="myc-list">');
    for (i = items.length - 1; i >= 0; i--) {
      var r = resultById(items[i].r[0]);
      if (!r) continue;
      var area = myAreaOf(r.id), meta = areaMeta(area);
      out.push('<li class="myc-i">' +
        '<div class="myc-main">' +
        '<span class="myc-area">' + esc(meta.emoji) + ' ' + esc(meta.label) + '</span>' +
        '<b class="myc-name">' + esc(r.name) + '</b>' +
        '<span class="myc-prod">' + esc(r.prod) + (r.dose ? ' · ' + esc(r.dose) : '') + '</span>' +
        '</div>' +
        '<button type="button" class="myc-done" data-act="myc-done" data-val="' + esc(mycId(items[i].r)) + '"' +
        ' aria-label="' + esc(mc('doneAria')) + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>' +
        esc(mc('done')) + '</button></li>');
    }
    out.push('</ul></section>');
    return out.join('');
  }

  function careOrderHtml() {
    var items = mycLoad(), ids = [], by = {}, live = [], i;
    var AREAS = ['skin', 'scalp', 'hair', 'body', 'care'];
    for (i = 0; i < AREAS.length; i++) by[AREAS[i]] = [];
    for (i = 0; i < items.length; i++) {
      var id = items[i].r[0];
      by[myAreaOf(id)].push(id);
      ids.push(id);
    }
    for (i = 0; i < AREAS.length; i++) if (by[AREAS[i]].length) live.push(AREAS[i]);
    if (!live.length) return '';
    var out = [];
    out.push('<section class="careo" aria-label="' + esc(mc('orderTitle')) + '">');
    out.push('<div class="sect-h"><h2>' + esc(mc('orderTitle')) + '</h2></div>');
    out.push('<p class="sect-sub">' + esc(mc('orderSub').split('{n}').join(String(ids.length))) + '</p>');
    for (i = 0; i < live.length; i++) out.push(areaHtml(live[i], by[live[i]], ids, live));
    out.push('</section>');
    return out.join('');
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

    /* 오늘 네 항목 입력 → 어제와 비교 → 달력 순서 (2026-12-12) */
    out.push(recCardHtml());
    out.push(rcCmpCardHtml());

    /* 달력은 지난 기록을 한눈에 보는 자리 — 그 아래로 내 고민과 케어 순서가 이어집니다 */
    out.push(calHtml(logs));
    out.push(myConcernsHtml());
    out.push(careOrderHtml());
    out.push(recentHtml(logs));

    out.push(privacyNote());
    out.push(footNote());
    return '<div class="view">' + out.join('') + '</div>';
  }

  /* ---------------- render ---------------- */

  function viewHtml() {
    if (S.legal) return viewLegal(S.legal);
    if (S.proPage) return viewLock('pro');
    if (S.tab === 'table') return viewTable();
    if (S.lockQuiz && !proOpen()) return viewLock('quiz');
    if (S.tab === 'kit') return proOpen() ? viewKit() : viewLock('kit');
    if (S.tab === 'log') return proOpen() ? viewLog() : viewLock('log');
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
    trackView();
    S.freeState = freeState();
    syncProBody();   /* 체험 시작·종료 때도 탭의 자물쇠 표시를 함께 맞춥니다 */
    S.prompt = trialAskDue();
    var miss = [];
    app.innerHTML = freeBar() + trHtml(viewHtml() + (S.panel ? viewPanel() : '') + (S.prompt ? viewTrialAsk() : ''), miss);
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
        tabs[i].setAttribute('aria-label', proOpen() ? label : label + (UI.proRequiredSuffix || ''));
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
    S.proPage = false;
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
    if (act === 'panel') {
      S.panel = !S.panel;
      render(true);
      return;
    }
    if (act === 'panel-close') {
      S.panel = false;
      render(true);
      return;
    }
    if (act === 'panel-keep') return;
    if (act === 'pro-page') {
      /* 무료 체험 배너 — 체험 중에도 코드 등록·구매 안내를 열 수 있게 */
      S.legal = '';
      S.lockQuiz = false;
      S.lockHint = '';
      S.proPage = true;
      render();
      return;
    }
    if (act === 'free-hide') {
      try { sessionStorage.setItem(FREE_HIDE_KEY, '1'); } catch (e) { /* 저장 안 돼도 이번 화면만 감춥니다 */ }
      render(true);
      return;
    }
    if (act === 'trial-start') {
      startTrial();
      return;
    }
    if (act === 'trial-later') {
      S.prompt = false;
      S.promptOff = true;
      trialAskDismissed();
      render(true);
      return;
    }
    if (act === 'fs') {
      setViewFont(val);
      return;
    }
    if (act === 'theme') {
      setViewTheme(val);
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
    if (act === 'q1cat') {
      if (S.stage !== 'q1') restart();
      S.q1cat = q1Cat(val) ? val : '';
      render();
      return;
    }
    if (act === 'q1cat-back') {
      S.q1cat = '';
      render();
      return;
    }
    if (act === 'go-start') {
      goStart();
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
    if (act === 'unpick') {
      dropPick(val);
      return;
    }
    if (act === 'unpick-all') {
      clearPicks();
      return;
    }
    if (act === 'pick-reset') {
      clearPicksHere();
      return;
    }
    if (act === 'pro-unlock') {
      submitProCode();
      return;
    }
    if (act === 'play-buy') {
      track('skin-pay-click');
      playBuyPro();
      return;
    }
    if (act === 'buy') {
      track('skin-pay-click');     /* 이용권 구매(구글 폼) — 링크는 그대로 열립니다 */
      return;
    }
    if (act === 'go-free') {
      S.lockHint = '';
      S.proPage = false;
      goTab('pick');
      return;
    }
    if (act === 'save') {
      /* 무료 사용자는 내 기록(PRO)으로 안내 — 2026-12-11부터 두 언어 모두 무료 3 · PRO 48 */
      if (!proOpen()) {
        S.lockHint = 'save';
        goTab('log');
        showToast('내 기록은 PRO 이용권으로 열려요');
        return;
      }
      var ids = String(val || '').split(',').filter(function (x) { return !!x; });
      if (!ids.length) return;
      if (!saveToday({ states: ids })) { showToast('저장하지 못했어요'); return; }
      S.saved = ids;
      render(true);
      showToast('오늘 기록에 저장했어요');
      return;
    }
    if (act === 'ing-more') {
      S.ing = !S.ing;
      render(true);
      return;
    }
    if (act === 'go-log') {
      if (!proOpen()) S.lockHint = 'save';
      goTab('log');
      return;
    }
    if (act === 'lv') {
      lvTap(val);
      return;
    }
    if (act === 'lv-save') {
      lvSaveToday();
      return;
    }
    if (act === 'myc-done') {
      mycDrop(val);
      render(true);
      showToast(mc('toastDone'));
      return;
    }
    /* 내 기록 — 날짜별 기록 수정·삭제 (2026-12-12 사용자 요청) */
    if (act === 'log-edit') {
      S.logEdit = (S.logEdit === val) ? '' : val;
      S.logDel = '';
      render(true);
      return;
    }
    if (act === 'log-edit-cancel') {
      S.logEdit = '';
      render(true);
      return;
    }
    if (act === 'log-memo') {
      var mbox = (typeof document !== 'undefined' && document.getElementById) ? document.getElementById('logMemo') : null;
      logSetMemo(val, mbox ? mbox.value : '');
      S.logEdit = '';
      render(true);
      showToast('메모를 고쳐 두었어요');
      return;
    }
    if (act === 'log-del') {
      S.logDel = (S.logDel === val) ? '' : val;
      S.logEdit = '';
      render(true);
      return;
    }
    if (act === 'log-del-cancel') {
      S.logDel = '';
      render(true);
      return;
    }
    if (act === 'log-del-ok') {
      logDelete(val);
      S.logDel = '';
      S.logEdit = '';
      render(true);
      showToast('그날 기록을 지웠어요');
      return;
    }
    if (act === 'go-pick') {
      goTab('pick');
      restart();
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
      render(true);
      return;
    }
    if (act === 'kit-add') {
      addFromInput();
      return;
    }
    if (act === 'kit-del') {
      kitRemove(val);
      render(true);
      showToast('제품함에서 뺐어요');
      return;
    }
    /* 단계 확인 필요 — 사용자가 고른 단계를 제품별로 저장합니다 (2026-12-12) */
    if (act === 'kit-stage') {
      var kb = String(val || '').split('|');
      if (kb.length === 2 && KIT_STAGE_LABEL[kb[1]]) {
        safeSet(KIT_STAGE_KEY + kb[0], kb[1]);
        render(true);
        showToast('단계를 정했어요');
      }
      return;
    }
    if (act === 'go-kit') {
      goTab('kit');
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
    render(true);
    showToast(res.dup ? res.name + ' — 이미 제품함에 있어요' : res.name + ' 담았어요');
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
    useLang(pickLang());
    applyChrome();
    firstSeen();   /* 처음 연 시각을 1회 기록 — 이때부터 2분 맘보기 */
    VIEW_FONT = readPref(FONT_KEY, FONT_LEVELS) || 'md';
    VIEW_THEME = readPref(THEME_KEY, THEME_LEVELS);
    applyView();
    if (LANG === 'en') {
      /* 영어권 트래픽 — 경로(/en)와 별도로 이벤트로도 남깁니다. count.js가 늦게 와도 놓치지 않게 load 뒤에 보냅니다. */
      if (typeof window !== 'undefined' && window.addEventListener) {
        window.addEventListener('load', function () { track('skin-en-visit', true); });
      } else {
        track('skin-en-visit', true);
      }
    }
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('load', function () { setTimeout(flushTrack, 300); });
    } else if (typeof setTimeout === 'function') {
      setTimeout(flushTrack, 1200);
    }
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
        /* 무료 체험 남은 시간 — 30초마다 다시 세고, 상태가 바뀌면 다시 그림 */
        window.setInterval(tickFreeBar, 30000);
        /* 2분 맘보기가 끝나는 순간 72시간 시작 확인을 띄웁니다 */
        if (!trialStarted() && !isPro() && previewLeft() > 0) {
          window.setTimeout(function () { if (!trialStarted() && !isPro()) render(true); }, previewLeft() + 80);
        }
      }
      if (typeof document !== 'undefined' && document.addEventListener) {
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden && S.pro && proCheck()) render(true);
          if (!document.hidden && !S.pro) tickFreeBar();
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
    trial: {
      firstKey: FIRST_KEY,
      key: TRIAL_KEY,
      previewMs: PREVIEW_MS,
      trialMs: TRIAL_MS,
      firstSeen: firstSeen,
      startedAt: trialStarted,
      leftMs: trialLeft,
      previewOpen: previewOpen,
      open: trialOpen,
      ended: trialEnded,
      offerable: trialOfferable,
      start: startTrial
    },
    goTab: goTab,
    viewHtml: viewHtml,
    toggle: togglePick,
    paintPick: paintPick,
    next: goNext,
    choose: choose,
    back: back,
    restart: restart,
    unpick: dropPick,
    unpickAll: clearPicks,
    progress: progress,
    queue: queue,
    resolved: resolvedList,
    routine: function () { return buildRoutine(resolvedList()); },
    /* 검수용 — 결과 id 목록으로 바로 루틴을 만들어 봅니다 (2026-12-10) */
    routineForIds: function (ids) {
      var list = [];
      for (var i = 0; i < (ids || []).length; i++) list.push({ id: ids[i] });
      return buildRoutine(list);
    },
    partOf: function (id) { return partOf(resultById(id)); },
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
      match: kitMatchProducts,
      /* 검수용 — 제품이 어느 루틴 단계로 들어가는지 · 루틴에 얹은 결과 (2026-12-12) */
      stage: kitStageOf,
      why: kitWhy,
      part: kitPartOf,
      when: kitWhenOf,
      rank: stepRank,
      stageRank: KIT_STAGE_RANK,
      foldAt: KIT_FOLD_AT,
      stageSet: function (id, st) { return (KIT_STAGE_LABEL[st] ? safeSet(KIT_STAGE_KEY + id, st) : false); },
      stageClear: function (id) { return safeRemove(KIT_STAGE_KEY + id); },
      routine: function (rt) { return kitRoutine(rt); },
      html: function (rt) { return routineHtml(rt); },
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
    /* 검수용 — 고민 카드의 인기 제품 2개 + 차이 (2026-12-10) */
    pair: shopPair,
    card: mixCard,
    shopNote: shopNoteHtml,
    routineFor: routineForDate,
    recordOn: recordOn,
    rtSummary: rtSummary,
    rtDone: rtDone,
    cal: {
      html: calHtml,
      month: calMonth,
      shiftMonth: monthShift,
      cells: monthCells,
      sym: symOf,
      legend: function () { return SYM_LEGEND.slice(); },
      label: function (st) { return STATUS_LABEL[st] || ''; }
    },
    view: { kit: viewKit, log: viewLog },
    /* 검수용 — 다시 찾아오는 화면 (2026-12-12) */
    recap: {
      html: recapHtml,
      text: rc,
      strip: function () { return streakStripHtml(allLogs()); },
      card: function () { return recCardHtml(); },
      cmp: function () { return rcCmpCardHtml(); },
      streak: function () { return streakInfo(allLogs()); },
      week: function () { return streakWeek(allLogs()); },
      levels: function (date) { return lvOf(logRecordAt(date || todayISO())); },
      save: function (lv) { return lvSave(todayISO(), lv); },
      tap: lvTap,
      saveDraft: lvSaveToday,
      base: lvBase,
      observation: function () {
        var map = logsMap(allLogs());
        return obsText(lvOf(map[todayISO()]), lvOf(map[dayBefore(todayISO(), 1)]), map);
      },
      ingredient: function () {
        var it = ingToday();
        return it ? { id: it.id, name: it.name, en: it.en, n: ingPool().length } : null;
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
      COMPARE: COMPARE,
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
