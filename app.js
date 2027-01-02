/* ANISOL SKIN GUIDE — 피부 고민 질문 (복수 선택 · 복합 해결책)
   Q1에서 1개 이상 고르고 → 고른 고민의 세부 질문 → 마지막에 복합 해결책. */

(function () {
  'use strict';

  var LOG_PREFIX = 'sg_log_';   /* 기존 버전과 같은 키 (호환 유지) */
  var KIT_PREFIX = 'sg_kit_';   /* 내 제품함 — 제품 하나에 키 하나 */
  var RT_PREFIX = 'sg_rt_';     /* 루틴 체크 — 날짜·구역·항목 하나에 키 하나 */
  var ORDER_KEY = 'sg_order';   /* 「이 순서 저장」 — 고민 하나의 5단계 순서(제품·보유·오늘 체크) 한 덩어리 */
  var ORDER_SEL_KEY = 'sg_order_sel';   /* 2026-12-31 결과 화면에서 단계별로 고른 '내 순서' 제품 초안 (루틴 키 → { 단계: [제품…] }) */
  var TAB_KEY = 'sg_tab';
  var TABS = ['pick', 'table', 'kit', 'log'];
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
      ROUTINE_BASE = { am: [], pm: [] }, SYNERGY = { title: '', groups: [] }, BODY_WASH = null,
      DAISO = null;   /* 다이소 카테고리 (한국어판 전용 · 2026-12-28) — ko 자료에만 있습니다 */
  var actsOf = null, guessActs = null, homeOf = null, productById = null, resultById = null, stateById = null;
  var AMAZON_TAG = 'anisolskin-20';   /* 아마존 어소시에이츠 태그 */

  var S = {
    tab: 'pick',
    picked: [],      /* 고른 Q1 고민 id (Q1 순서대로) */
    answers: {},     /* stepId -> optionId */
    idx: 0,          /* 지금 보는 세부 질문 index (queue 기준) */
    stage: 'q1',     /* 'q1' | 'ask' | 'result' */
    q1cat: '',       /* Q1에서 열어 둔 카테고리 id ('' = 다섯 카테고리 첫 화면) */
    tbl: '',          /* 연고·성분표 탭에서 고른 1차 카테고리 ('' = 8개 버튼만 있는 1단계) */
    toint: '',        /* 연고·성분표 탭에서 고른 연고 id ('' = 아직 안 고름) */
    tblQ: '',         /* 연고·성분표 1단계 검색어 (2026-12-22) */
    tblSrc: '',       /* 검색 결과에서 상세로 들어오면 'search' — 뒤로가기가 검색 결과로 돌아감 */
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
    legal: '',       /* 이용약관·개인정보 처리방침 화면 ('terms' | 'privacy' | '') */
    panel: false,    /* 맞춤 보기(글자 크기·컬러 테마) 시트를 연 상태 */
    mycKey: '',      /* 방금 담은 내 고민 조합 (같은 조합은 다시 저장하지 않음) */
    ing: false,      /* 오늘의 성분 — 자세히 보기 펼침 */
    comboOpen: {},   /* 복합 고민 통합 루틴 — 줄별 「자세히 보기」 추천 제품 펼침 (키 → true) */
    ordPick: '',     /* 오늘 바를 순서 — 제품 바꾸기 열어 둔 단계 번호 ('' = 닫힘) */
    ordAdd: '',      /* 결과 화면 — 「없는 제품 직접 추가」 입력을 열어 둔 단계 번호 ('' = 닫힘) */
    ordAddText: '',  /* 그 입력 초안 */
    lvDraft: null,   /* 오늘 기록 네 항목 입력 초안 (null = 저장 값 그대로) */
    deep: '',        /* 바로가기 딥링크 — 펼쳐 보여 줄 COMPARE 키 ('' = 없음, 2026-12-30) */
    deepHit: -1,     /* 바로가기 — 비교 카드 안에서 강조할 제품 index (-1 = 없음) */
    deepItem: '',    /* 주소의 ?item= 값 (언어를 바꿔도 다시 찾도록 보관) */
    deepAsin: '',    /* 주소의 ?asin= 값 */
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
    var key;
    if (S.legal) key = 'legal';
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
    BODY_WASH = d.BODY_WASH || null;
    DAISO = d.DAISO || null;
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
    d.BODY_WASH = BODY_WASH;
    d.DAISO = DAISO;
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

  /* ---------------- 맞춤 보기 — 글자 크기 3단계 · 컬러 테마 3종 (2026-12-10 · 2027-01-02 3종 정리) ----------------
     기기마다 따로 남는 설정이라 localStorage(sg_font · sg_theme)에 저장하고,
     화면은 html의 data-fs · data-theme 으로 바꿉니다. 컬러 테마는
     ① 핑크 픽셀(예전 기본 빈티지 핑크 픽셀) ② 에디토리얼 키치(기본) ③ 골드 쉬머 글라스 3종이며,
     저장 값이 없거나 예전 cream·sage·dark 값이 남아 있으면 기본값 kitsch(에디토리얼 키치)로 엽니다. */
  var FONT_KEY = 'sg_font';
  var THEME_KEY = 'sg_theme';
  var FONT_LEVELS = ['md', 'lg', 'xl'];
  var THEME_LEVELS = ['pink', 'kitsch', 'shimmer'];
  var DEFAULT_THEME = 'kitsch';
  var VIEW_FONT = 'md';
  var VIEW_THEME = '';
  var THEME_PAPER = { pink: '#FAF3F0', kitsch: '#FBF6EB', shimmer: '#ECDBC2' };

  function readPref(key, allowed) {
    var v = null;
    try { v = localStorage.getItem(key); } catch (e) { v = null; }
    return (v && allowed.indexOf(v) > -1) ? v : '';
  }

  /* 화면에 실제로 적용 중인 테마 — 저장 값이 없거나 쓸 수 없는 값이면 기본 kitsch */
  function shownTheme() {
    return VIEW_THEME || DEFAULT_THEME;
  }

  function applyView() {
    if (typeof document === 'undefined' || !document.documentElement) return;
    var h = document.documentElement;
    if (VIEW_FONT && VIEW_FONT !== 'md') h.setAttribute('data-fs', VIEW_FONT);
    else h.removeAttribute('data-fs');
    /* data-theme 은 항상 붙입니다 — 기기 다크 모드(@media)가 고른 테마를 덮지 않게 */
    h.setAttribute('data-theme', shownTheme());
    /* 주소창 색 — 고른 테마의 종이색에 맞춥니다 */
    if (typeof document.querySelectorAll === 'function') {
      var metas = document.querySelectorAll('meta[name="theme-color"]');
      for (var i = 0; i < metas.length; i++) {
        var meta = metas[i];
        if (!meta.getAttribute('data-base')) meta.setAttribute('data-base', meta.getAttribute('content') || '');
        meta.setAttribute('content', THEME_PAPER[shownTheme()] || meta.getAttribute('data-base'));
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

  /* 맞춤 보기 시트 — 글자 크기 3단계 + 컬러 테마 3종 (핑크 픽셀 · 에디토리얼 키치 · 골드 쉬머 글라스) */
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
        '<i class="th-dot ' + (val === 'kitsch' ? '' : val) + '" aria-hidden="true"></i>' +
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
      '<div class="vp-th">' + thBtn('pink', '핑크 픽셀') + thBtn('kitsch', '에디토리얼 키치') +
      thBtn('shimmer', '골드 쉬머 글라스') + '</div>' +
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
    if (!opts.keepSaved) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* 저장 못 해도 화면은 바뀝니다 */ }
    }
    applyChrome();
    if (!opts.keepUrl && typeof history !== 'undefined' && history.replaceState) {
      try { history.replaceState(null, '', langUrl(lang)); } catch (e) { /* file:// 등 */ }
    }
    /* 바로가기 화면이면 바뀐 언어 자료에서 같은 비교 카드를 다시 찾습니다 (그 언어에 없으면 홈으로) */
    if (S.deep) {
      if (!prcOf({ cmp: S.deep })) { deepClose(); }
      else if (S.deepItem || S.deepAsin) {
        var dr = deepResolve(S.deep, S.deepItem, S.deepAsin);
        if (dr.key === S.deep) S.deepHit = dr.hit;
      }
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
      /* 오늘의 성분도 '자세히 보기'에서 그 성분의 제품을 보여 줍니다 (2026-12-14 사용자 지적).
         3제품 비교 자료가 있으면 캐러셀, 단일 대표 상품만 있으면 그 상품 링크 카드,
         쿠팡 상품이 없는 성분(비사보롤)은 네이버 상품 카드가 나옵니다. */
      out.push(prcOrAnchorHtml(shopById(it.shop)));
      out.push(naverCards(it.naver));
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

  /* 홈에서 모아 보여 주는 카드 — 고민 질문 위에 놓습니다.
     2026-12-17 사용자 요청: 연속 기록 띠·어제와 비교·오늘 기록 버튼은 첫 화면에서 빼고
     `오늘의 성분`만 남깁니다(기록 기능 자체는 내 기록 탭에 그대로). */
  function recapHtml() {
    var ing = ingCardHtml();
    if (!ing) return '';
    return '<div class="rc-wrap">' + ing + '</div>';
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

  /* 대표 로고 — 테마에 따라 그림을 바꿉니다.
     핑크 픽셀: 예전 빈티지 핑크 픽셀 테마의 픽셀 캐릭터(거울 프레임 silver-heart.jpg · 헤더 크롭 silver-heart-head.jpg)
     에디토리얼 키치·골드 쉬머 글라스: 2026-12-30 볼드 산세리프 크림 스미어 로고 */
  var SPARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.1 7.7 7.7 2.1-7.7 2.1L12 21.8l-2.1-7.7L2.2 12l7.7-2.1z"/></svg>';

  function mascot(cls) {
    var pink = shownTheme() === 'pink';
    return '<span class="mascot' + (cls ? ' ' + cls : '') + '">' +
      '<img src="' + (pink ? 'silver-heart.jpg?v=20270102i' : 'logo-anisol-skin.png?v=20270102i') + '" alt="' +
      (pink ? '픽셀 캐릭터' : 'ANISOL SKIN 로고') + '" decoding="async"></span>';
  }

  /* 헤더 아이콘 — 핑크 픽셀은 픽셀 캐릭터 얼굴 크롭, 나머지는 크림 스미어 크롭(logo-anisol-skin-mark.png).
     시작/완료 카드·파비콘·PWA 아이콘·og 이미지는 로고 전체(full / 크롭)를 그대로 씁니다. */
  function headIcon() {
    var pink = shownTheme() === 'pink';
    return '<span class="mascot xs">' +
      '<img src="' + (pink ? 'silver-heart-head.jpg?v=20270102i' : 'logo-anisol-skin-mark.png?v=20270102i') + '" alt="' +
      (pink ? '픽셀 캐릭터' : 'ANISOL SKIN 로고') + '" decoding="async"></span>';
  }


  function sparks() {
    return '<span class="spark s1">' + SPARK + '</span><span class="spark s2">' + SPARK + '</span>';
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
    S.q1cat = '';   /* 세부 질문에 들어가면 다시 다섯 카테고리 첫 화면부터 */
    var q = queue();
    if (!q.length) {
      /* 세부 질문 없이 바로 결과가 나오는 고민만 골랐을 때 */
      if (S.picked.length) { S.saved = []; S.stage = 'result'; S.comboOpen = {}; mycRemember(); render(); return; }
      showToast('고민을 하나 이상 골라 주세요'); return;
    }
    var first = -1;
    for (var i = 0; i < q.length; i++) {
      if (!S.answers[q[i].step]) { first = i; break; }
    }
    S.saved = [];
    if (first === -1) { S.stage = 'result'; S.comboOpen = {}; mycRemember(); }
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
    if (at + 1 >= q.length) { S.stage = 'result'; S.comboOpen = {}; mycRemember(); }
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
    if (S.deep) deepClose();
    S.q1cat = '';
    S.picked = [];
    S.answers = {};
    S.idx = 0;
    S.stage = 'q1';
    S.saved = [];
    S.comboOpen = {};
    S.ordAdd = '';
    S.ordAddText = '';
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
    if (S.deep) { deepClose(); S.tab = 'pick'; }
    S.stage = 'q1';
    S.q1cat = '';
    S.idx = 0;
    S.ordAdd = '';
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
    /* 영어권 표기는 숫자와 단위 사이에 띄어 씁니다(250 ml) — 2026-12-23 iHerb USD 행 */
    var sp = LANG === 'en' ? ' ' : '';
    if (l.size && (l.su === 'ml' || l.su === 'g')) return numFmt(l.size) + sp + l.su;
    if (l.pk && l.pu) return numFmt(l.pk) + sp + l.pu;
    return '';
  }

  /* 달러 금액 — 영어판 iHerb 가격·단가 (2026-12-23). $23.00 · $0.92 */
  function usd(n) {
    var v = Math.round((Number(n) || 0) * 100) / 100;
    return '$' + v.toFixed(2);
  }

  /* 가격 ÷ 용량 × 10 (또는 가격 ÷ 매수) — 확인된 값만으로 계산.
     `unit`은 쇼핑몰이 자기 페이지에 적어 둔 10ml당 가격을 그대로 받아 적은 값입니다
     (예: 올리브영 비플레인 클렌징폼 — 용량 표기와 계산 기준이 달라 사이트 표기를 그대로 씈니다). */
  function unitPrice(l) {
    if (!l) return '';
    var p = Number(l.price) || 0;
    if (!p) return '';
    /* iHerb 영어판(USD)은 달러 소수 둘째 자리로 단가를 씁니다 ($0.92 / 10 ml) */
    var isUsd = l.cur === 'USD';
    if (Number(l.unit)) {
      if (isUsd) {
        var ud = Number(l.unit);
        return LANG === 'en' ? usd(ud) + ' / 10 ml' : '10ml당 약 ' + usd(ud);
      }
      var u = Math.round(Number(l.unit));
      if (LANG === 'en') return 'KRW ' + numFmt(u) + ' / 10ml';
      return '10ml당 약 ' + won(u);
    }
    if (l.size && (l.su === 'ml' || l.su === 'g')) {
      var v = Number(l.size) || 0;
      if (!v) return '';
      if (isUsd) {
        var perd = p / v * 10;
        return LANG === 'en' ? usd(perd) + ' / 10 ' + l.su : '10' + l.su + '당 약 ' + usd(perd);
      }
      var per = Math.round(p / v * 10);
      if (LANG === 'en') return 'KRW ' + numFmt(per) + ' / 10' + l.su;
      return '10' + l.su + '당 약 ' + won(per);
    }
    if (l.pk && l.pu) {
      var c = Number(l.pk) || 0;
      if (!c) return '';
      if (isUsd) {
        var eachd = p / c;
        return LANG === 'en' ? usd(eachd) + ' / ' + l.pu : '1' + l.pu + '당 약 ' + usd(eachd);
      }
      var each = Math.round(p / c);
      if (LANG === 'en') return 'KRW ' + numFmt(each) + ' / ' + l.pu;
      return '1' + l.pu + '당 약 ' + won(each);
    }
    return '';
  }

  /* 판매가 표시 — 원화는 `22,438원`, 영어판 iHerb(USD)은 `$23.00` (2026-12-23) */
  function offerPriceText(o) {
    var p = Number(o && o.price) || 0;
    if (!p) return '';
    if (o.cur === 'USD') return usd(p);
    return won(p);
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
    /* 2026-12-23 iHerb 제휴(Impact) — 딥링크는 data.js `ih`(url · product · note).
       2026-12-23 밤 — 실제 상품 페이지에서 확인한 판매가·용량·단가·배송 안내를 함께 넣습니다.
       한국어 `ih`는 kr.iherb.com 원화(price), 영어 `ih`는 www.iherb.com 달러(cur: 'USD'). */
    if (l.ih) {
      out.push({ market: 'iherb', url: l.ih.url, product: l.ih.product || l.product, price: l.ih.price,
        cur: l.ih.cur, size: l.ih.size, su: l.ih.su, pk: l.ih.pk, pu: l.ih.pu, ship: l.ih.ship, note: l.ih.note });
    }
    /* 2026-12-23 — 제휴 링크가 아직 없는 제품의 실제 판매 페이지(일반 링크). data.js `gen` 배열.
       쿠팡 파트너스·올리브영 쿠레이터 링크를 지어내지 않고, 화면에도 `일반 링크`로 표시합니다. */
    (l.gen || []).forEach(function (n) {
      out.push({ market: 'plain', store: n.store || '', url: n.url, product: n.product, price: n.price, size: n.size,
        su: n.su, pk: n.pk, pu: n.pu, unit: n.unit, sizeText: n.sizeText,
        gift: n.gift === undefined ? '' : n.gift });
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

  /* 판매처 표시 이름 — 일반 링크(`plain`)는 그 판매처 이름(예: 올리브영·마켓컬리·스트로베리넷)을 그대로 */
  function offerMarket(o) {
    if (o && o.market === 'plain') return o.store || marketName('plain');
    return marketName(o && o.market);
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
    /* iHerb 제휴 행에는 사은품 정보가 없어 그 줄을 그리지 않습니다 (2026-12-23) */
    var showGift = o.market !== 'iherb' && !(LANG === 'en' && (o.market === 'coupang' || o.market === 'temu'));
    var gift = (o.gift === undefined) ? UI.shop.giftUnknown
      : (o.gift ? '🎁 ' + UI.shop.gift + ': ' + o.gift : UI.shop.giftNone);
    var mName = offerMarket(o), isPlain = o.market === 'plain';
    return '<a class="shop-a shop-a-row' + (isBest ? ' shop-a-best' : '') +
      (o.market === 'temu' ? ' shop-a-temu' : '') + (isPlain ? ' shop-a-plain' : '') +
      '" href="' + esc(o.url) + '" target="_blank" rel="' + (isPlain ? 'noopener' : 'noopener sponsored') + '"' +
      ' title="' + esc((o.product || '') + ' · ' + mName) + '"' +
      ' aria-label="' + esc((o.product || '') + ' ' + mName + UI.shop.ariaIn) + '">' +
      '<span class="shop-row-top">' +
      '<span class="shop-k shop-mall">' + esc(mName) + '</span>' +
      (isPlain ? '<span class="shop-plain">' + esc(UI.shop.plainK) + '</span>' : '') +
      (isBest ? '<span class="shop-best">' + esc(UI.shop.cmpBest) + '</span>' : '') +
      (price ? '<b class="shop-price">' + esc(offerPriceText(o)) + '</b>' : '') +
      (size ? '<span class="shop-size">' + esc(size) + '</span>' : '') +
      '</span>' +
      (withName && o.product ? '<span class="shop-pname">' + esc(o.product) + '</span>' : '') +
      '<span class="shop-row-sub">' +
      (unit ? '<span class="shop-u">' + esc(unit) + '</span>' : '') +
      (o.market === 'iherb' && o.ship ? '<span class="shop-ship">' + esc(o.ship) + '</span>' : '') +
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
    /* 2026-12-23 — '최저가'는 단가를 확인한 판매처가 둘 이상일 때만 붙입니다.
       영어판 아마존 행에는 가격이 없어 iHerb만 가격이 있는 경우가 많은데, 그때 iHerb를
       '최저가'라고 하면 비교하지 않은 것과 다르지 않습니다. */
    var priced = sorted.filter(function (o) { return isFinite(offerUnitNum(o)); });
    var comparable = priced.length > 1;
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
      if (comparable) {
        lead += ' · ' + esc(UI.shop.cmpBest) + ' <b>' + esc(offerMarket(priced[0])) + '</b> ' +
          esc(unitPrice(priced[0]) || offerPriceText(priced[0]));
      }
      lead += '</p>';
    }
    return '<div class="shop-cmp' + (compact ? ' shop-cmp-sm' : '') + '">' + head + lead +
      sorted.map(function (o, i) {
        /* 판매처가 하나뿐이면 '최저가'를 붙이지 않습니다 (2026-12-12) */
        /* 영어 아마존은 가격·용량·사은품이 없어 한 줄이 비므로, 제품명을 그 줄에 널습니다 */
        /* iHerb 행은 제품명을 그 줄에 널어 어떤 상품인지 바로 보이게 합니다 (2026-12-23) */
        return shopOfferRow(o, comparable && i === 0 && isFinite(offerUnitNum(o)),
          !compact || LANG === 'en' || o.market === 'iherb');
      }).join('') + '</div>';
  }

  /* ---------------- 아마존 3제품 캐러셀 비교 (2026-12-13 사용자 요청) ----------------
     data.js의 `COMPARE`에는 성분마다 미국 아마존에서 실제 판매 중인 3제품(티트리는 2제품)의
     전성분 순서·공개 함량·제형·10ml(10g·1매)당 단가·아마존 링크·피할 피부·고르는 기준이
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

  /* 10ml(10g·1매)당 단가 — 자료에 적힌 확인값(판매가 ÷ 용량 × 10)을 그대로 씁니다.
     2026-12-14 사용자 지시: 위쪽 쇼핑몰별 비교가 10ml당이라, 카드도 예전 100ml 기준에서 10ml당으로 통일했습니다. */
  function prcPerText(p) {
    if (!p || !p.per10) return '';
    /* 단위는 라벨(`10ml당`·`10g당`·`1매당` / `Per 10 ml`)에 있으므로 값만 적습니다.
       (2026-12-14: 영어 카드가 `Per 10 ml · $3.29 / 10 ml`처럼 단위를 두 번 쓰던 것을 고쳤습니다) */
    return p.per10;
  }

  function prcPerLabel(p) {
    if (p && p.unit === 'pad') return UI.shop.cmpPerPad;
    if (p && p.unit === 'g') return UI.shop.cmpPerG;
    return UI.shop.cmpPer;
  }

  function prcFact(k, v, cls, factCls) {
    if (!v) return '';
    /* factCls(2027-01-02): shimmer 테마에서 10ml당 단가 행만 골라 강조하려고 붙이는 행 클래스 `prc-per` */
    return '<span class="prc-fact' + (factCls ? ' ' + factCls : '') + '">' +
      '<span class="prc-k">' + esc(k) + '</span>' +
      '<b class="prc-v' + (cls ? ' ' + cls : '') + '">' + v + '</b></span>';
  }

  /* 제품 카드 하나 — 영어는 아마존(태그 anisolskin-20), 한국어는 이미 발급된 쿠팡 링크.
     링크가 없는 제품(다른 판매처 조사값만 있는 경우)은 카드만 보여 주고 링크 줄을 뺍니다.
     2026-12-16: 올리브영 병행 가격(altUrl)이 있는 제품은 카드 안에 쿠팡·올리브영 가격/단가를
     나란히 보여 주고, 카드 하단에 두 판매처 버튼을 따로 둡니다. altUrl이 없는 카드는 전과 같습니다. */
  function prcCardHtml(p, rankIdx, hit) {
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
    /* 2026-12-23 적합성 랭킹 — 비교 카드도 자료의 순서(적합도 순)대로 1위·2위… 배지를 달고,
       옆의 `고를 때`·`기대 효과` 줄이 그 이유를 맡습니다. */
    var head = '<span class="prc-card-top">' +
      '<span class="prc-card-id">' + (hit ? '<span class="prc-hit-tag">' + esc(UI.shop.cmpHit || '이 제품') + '</span>' : '') +
      (rankIdx !== undefined && rankIdx !== null ? fitBadge(rankIdx) : '') +
      '<span class="prc-brand">' + esc(p.brand) + '</span></span>' +
      '<span class="prc-pos">' + esc(posTxt) + '</span>' +
      '</span>' +
      '<b class="prc-name">' + esc(p.name) + '</b>' +
      storeLine;
    var facts = '<span class="prc-facts">' +
      '<span class="prc-fact"><span class="prc-k">' + esc(UI.shop.cmpDisclosed) + '</span>' + content + '</span>' +
      prcFact(UI.shop.cmpTexture, esc(p.texture));
    var lines =
      (p.effect ? '<span class="prc-line prc-effect"><b>' + esc(UI.shop.cmpEffect) + '</b>' + esc(p.effect) + '</span>' : '') +
      (p.feel ? '<span class="prc-line prc-feel"><b>' + esc(UI.shop.cmpFeel) + '</b>' + esc(p.feel) + '</span>' : '') +
      (p.avoid ? '<span class="prc-line prc-avoid"><b>' + esc(UI.shop.cmpAvoid) + '</b>' + esc(p.avoid) + '</span>' : '') +
      (p.pick ? '<span class="prc-line prc-pick"><b>' + esc(UI.shop.cmpPick) + '</b>' + esc(p.pick) + '</span>' : '');

    /* 2026-12-16: 올리브영 병행 가격 비교 카드 — 링크가 둘이라 카드 전체를 <a>로 감싸지 않습니다 */
    if (p.altUrl) {
      var altStore = p.altStore || '';
      var cpNum = parseInt(String(p.per10 || '').replace(/[^0-9]/g, ''), 10);
      var altNum = parseInt(String(p.altPer10 || '').replace(/[^0-9]/g, ''), 10);
      var altSold = /일시품절/.test(p.altNote || '');
      var cpWin = !!(cpNum && altNum && cpNum <= altNum);
      var altWin = !!(cpNum && altNum && altNum < cpNum && !altSold);
      var winTxt = UI.shop.cmpCheaper || '';
      var cpRow = '<span class="prc-dual-row' + (cpWin ? ' is-win' : '') + '">' +
        '<span class="prc-dual-store">' + esc(p.store || '') +
        (cpWin ? ' <em class="prc-dual-win">' + esc(winTxt) + '</em>' : '') + '</span>' +
        '<b class="prc-dual-price">' + esc(p.price + (p.size ? ' · ' + p.size : '')) + '</b>' +
        '<span class="prc-dual-per">' + esc(prcPerLabel(p) + ' ' + prcPerText(p)) + '</span>' +
        '</span>';
      var altRow = '<span class="prc-dual-row' + (altWin ? ' is-win' : '') + (altSold ? ' is-soldout' : '') + '">' +
        '<span class="prc-dual-store">' + esc(altStore) +
        (altWin ? ' <em class="prc-dual-win">' + esc(winTxt) + '</em>' : '') + '</span>' +
        '<b class="prc-dual-price">' + esc(p.altPrice + (p.altSize ? ' · ' + p.altSize : '')) + '</b>' +
        '<span class="prc-dual-per">' + esc(prcPerLabel(p) + ' ' + p.altPer10) + '</span>' +
        (p.altNote ? '<span class="prc-dual-note">' + esc(p.altNote) + '</span>' : '') +
        '</span>';
      var cpGo = lvFill(UI.shop.cmpViewStore, ['s', p.linkStore || p.store || '']);
      var altGo = lvFill(UI.shop.cmpViewStore, ['s', altStore]);
      return '<div class="prc-card prc-dual' + (hit ? ' is-hit' : '') + '">' + head +
        facts + '</span>' +
        '<span class="prc-dual-cmp" role="group" aria-label="' + esc(UI.shop.cmpPriceCmp || '') + '">' + cpRow + altRow + '</span>' +
        lines +
        '<span class="prc-btns">' +
        (url ? '<a class="prc-btn prc-btn-cp" href="' + esc(url) + '" target="_blank" rel="noopener sponsored"' +
          ' aria-label="' + esc(p.brand + ' ' + p.name + ' ' + cpGo) + '">' + esc(cpGo) + ' →</a>' : '') +
        '<a class="prc-btn prc-btn-oy" href="' + esc(p.altUrl) + '" target="_blank" rel="noopener sponsored"' +
          ' aria-label="' + esc(p.brand + ' ' + p.name + ' ' + altGo) + '">' + esc(altGo) + ' →</a>' +
        '</span>' +
        '</div>';
    }

    var open = url
      ? '<a class="prc-card' + (hit ? ' is-hit' : '') + '" href="' + esc(url) + '" target="_blank" rel="noopener sponsored"' +
        ' aria-label="' + esc(p.brand + ' ' + p.name + (p.linkStore ? ' ' + p.linkStore + '에서 보기' : UI.shop.ariaSuffix)) + '">'
      : '<div class="prc-card' + (hit ? ' is-hit' : '') + '">';
    return open + head +
      facts +
      prcFact(prcPerLabel(p), esc(prcPerText(p)), '', 'prc-per') +
      prcFact(UI.shop.cmpPrice, esc(p.price + (p.size ? ' · ' + p.size : ''))) +
      '</span>' +
      (p.altNone ? '<span class="prc-alt-none">' + esc(p.altNone) + '</span>' : '') +
      lines +
      (url ? '<span class="prc-go">' + esc(goTxt) + ' →</span>' : '') +
      (url ? '</a>' : '</div>');
  }

  /* 성분 하나의 비교 블록 — 가로로 넘겨 2~3제품을 한눈에 (카드가 살짝 겹쳐 보여 넘길 곳을 알립니다) */
  function prcCarouselHtml(l, hitIdx) {
    var c = prcOf(l);
    if (!c || !c.products || !c.products.length) return '';
    var n = c.products.length;
    return '<div class="prc" role="group" aria-label="' + esc(c.name + ' — ' + lvFill(UI.shop.cmpCount, ['n', n])) + '">' +
      '<div class="prc-head"><b class="prc-h">' + esc(c.name) + '</b>' +
      '<span class="prc-count">' + esc(lvFill(UI.shop.cmpCount, ['n', n])) +
      (n >= 2 ? ' · ' + esc(comboPick('성분 적합도 순', 'by ingredient fit')) : '') + '</span></div>' +
      (c.lead ? '<p class="prc-lead">' + esc(c.lead) + '</p>' : '') +
      (UI.shop && UI.shop.cmpInciNote ? '<p class="prc-lead prc-inci">' + esc(UI.shop.cmpInciNote) + '</p>' : '') +
      '<div class="prc-track">' + c.products.map(function (p, i) {
        return prcCardHtml(p, n >= 2 ? i : undefined, hitIdx === i);
      }).join('') + '</div>' +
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

  /* extraHtml — 대표 상품 아래에 같은 카드 안으로 이어 붙일 내용(시너지 기본 기초 서브 카드, 2026-12-23) */
  function shopBlock(links, title, diffHtml, r, extraHtml) {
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
      (extraHtml || '') +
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

  /* 같은 제품이 다른 상품 id 로 들어 있는 경우(예: `bha` = `toner-paulas-bha` = `toner-exfol-bha`)가 있어
     taken 에 상품 id 와 함께 링크 URL 도 표시합니다 — 한 화면에 같은 제품·같은 링크가 두 번 나오지 않게. */
  function shopLinkTaken(taken, l) {
    if (!l) return true;
    if (taken[l.id]) return true;
    var i;
    if (l.url && taken['u:' + l.url]) return true;
    if (l.oy) for (i = 0; i < l.oy.length; i++) if (l.oy[i] && l.oy[i].url && taken['u:' + l.oy[i].url]) return true;
    if (l.naver) for (i = 0; i < l.naver.length; i++) if (l.naver[i] && l.naver[i].url && taken['u:' + l.naver[i].url]) return true;
    if (l.amz && taken['amz:' + l.amz]) return true;
    return false;
  }

  function shopMarkTaken(taken, l) {
    if (!l) return;
    taken[l.id] = true;
    var i;
    if (l.url) taken['u:' + l.url] = true;
    if (l.oy) for (i = 0; i < l.oy.length; i++) if (l.oy[i] && l.oy[i].url) taken['u:' + l.oy[i].url] = true;
    if (l.naver) for (i = 0; i < l.naver.length; i++) if (l.naver[i] && l.naver[i].url) taken['u:' + l.naver[i].url] = true;
    if (l.amz) taken['amz:' + l.amz] = true;
  }

  /* 묶음 하나의 제품 — 세안 → 토너 → 수분 세럼 → 보습 크림 순서.
     taken 에 없는 첫 후보만 (없으면 그 자리는 비웁니다). allow[slot] === false 면 그 자리는 건너뜁니다. */
  function synergyItems(group, taken, allow) {
    /* 2026-12-22 토너 칸 추가 — 세안 → 토너 → 세럼 → 크림 */
    var out = [], slots = ['cleanser', 'toner', 'serum', 'cream'], s, i, cands, link;
    for (s = 0; s < slots.length; s++) {
      if (allow && allow[slots[s]] === false) continue;
      cands = group[slots[s]] || [];
      for (i = 0; i < cands.length; i++) {
        link = shopById(cands[i].id);
        if (!link) continue;
        if (taken[cands[i].id] || shopLinkTaken(taken, link)) continue;
        shopMarkTaken(taken, link);
        out.push({ link: link, role: cands[i].role || '', eff: cands[i].eff || link.effect || '' });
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

  /* 기본 기초 줄 — 제목·별도 카드 없이 추천 카드 안에 이어 붙입니다 (2026-12-23 두 번째 요청).
     `함께 쓰면 시너지 나는 기본 기초` 제목과 별도 카드(.syn-sub)는 없앴고, 단일 결과의 대표 상품
     카드(.shop) 안과 고민별 추천 카드(.mix-i) 안에 얇은 구분선 아래
     세안 → 토너 → 수분 세럼 → 보습 크림(토너는 효과 한 줄)을 줄로 놓습니다.
     taken : 이미 화면에 보여 준 제품 id 맵({id:true}) — 겹치는 항목은 다음 후보로 바뀝니다.
             이 함수가 고른 제품도 taken 에 바로 표시해 뒤에 그리는 카드에서 같은 제품이 다시 나오지 않게 합니다.
     opts.allow   : 자리별 on/off (세안제 자리)
     opts.why     : 왜 함께 쓰면 좋은지 한두 줄 (기본 포함, false 면 뺍니다)
     opts.whySeen : 같은 묶음의 why 를 한 화면에 한 번만 그리기 위한 기록 맵
     opts.limit   : 묶음 최대 개수 (기본 9) */
  function synergyInlineHtml(groups, taken, opts) {
    if (!taken) taken = {};
    var rows = [], items, i, max = (opts && opts.limit) || 9, allow = (opts && opts.allow) || null;
    var whyOn = !opts || opts.why !== false, whySeen = opts && opts.whySeen;
    for (i = 0; i < (groups || []).length && rows.length < max; i++) {
      items = synergyItems(groups[i], taken, allow);
      if (!items.length) continue;
      rows.push({ g: groups[i], items: items });
    }
    if (!rows.length) return '';
    var body = '';
    for (i = 0; i < rows.length; i++) {
      var why = '';
      if (whyOn && rows[i].g.why && rows[i].g.why.length && (!whySeen || !whySeen[rows[i].g.key])) {
        if (whySeen) whySeen[rows[i].g.key] = true;
        why = synWhyHtml(rows[i].g.why);
      }
      body += why + rows[i].items.map(function (it) {
        return '<div class="syn-item">' + synRoleHtml(it.role) +
          (it.eff ? '<p class="syn-eff"><b>' + esc(UI.shop.effK) + '</b>' + esc(it.eff) + '</p>' : '') +
          '<div class="shop-row">' + shopAnchorShort(it.link) + '</div>' +
          '</div>';
      }).join('');
    }
    return '<div class="syn syn-inline" role="group" aria-label="' + esc(comboPick('기본 루틴', 'Basic routine')) + '">' +
      body + '</div>';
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
      '<b class="warn-h">충돌 주의 · 같이 바르면 자극이 커질 수 있어요</b></div>' +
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
    var pool = { face: [], scalp: [], hair: [], body: [], lip: [] };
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

  var PART_KEYS = ['face', 'scalp', 'hair', 'body', 'lip', 'daiso'];

  /* 목록에 없는 결과는 cat을 보고, 그것도 아니면 얼굴로 봅니다. */
  var PART_IDS = {
    scalp: ['scalp-dry', 'scalp-oily', 'scalp-bump', 'scalp-folliculitis',
      'scalp-greasy', 'scalp-tight', 'scalp-hairloss', 'scalp-heat'],
    hair: ['hair-dry', 'hair-damaged', 'hair-frizzy', 'hair-flat',
      'hair-heat', 'hair-shine', 'hair-color', 'hair-tangle', 'hair-static'],
    body: ['kp-rough', 'kp-red', 'callus-thick', 'heel-crack', 'underarm-dark',
      'cellulite', 'stretch-red', 'stretch-white', 'foll-body', 'cd-hand', 'cd-metal', 'wash-body'],
    /* 2026-12-25 — 입술 · 립 고민 5갈래는 얼굴 5단계 루틴(세안~마무리) 밖의 별도 부위로 둡니다 */
    lip: ['lip-dry-peel', 'lip-blister-herpes', 'lip-corner-cheilitis', 'lip-bumps-fordyce', 'lip-uv-tint-lines'],
    /* 2026-12-28 — 다이소 카테고리 8갈래(한국어판 전용)도 얼굴 5단계 루틴 밖의 별도 부위입니다 */
    daiso: ['daiso-acne', 'daiso-tone', 'daiso-barrier', 'daiso-pore', 'daiso-soothe', 'daiso-sun', 'daiso-cleanser', 'daiso-exfol']
  };

  function partOf(r) {
    if (!r) return 'face';
    var i;
    for (i = 0; i < PART_IDS.hair.length; i++) if (PART_IDS.hair[i] === r.id) return 'hair';
    for (i = 0; i < PART_IDS.scalp.length; i++) if (PART_IDS.scalp[i] === r.id) return 'scalp';
    for (i = 0; i < PART_IDS.body.length; i++) if (PART_IDS.body[i] === r.id) return 'body';
    for (i = 0; i < PART_IDS.lip.length; i++) if (PART_IDS.lip[i] === r.id) return 'lip';
    for (i = 0; i < PART_IDS.daiso.length; i++) if (PART_IDS.daiso[i] === r.id) return 'daiso';
    if (r.cat === 'hair') return 'hair';
    if (r.cat === 'scalp') return 'scalp';
    if (r.cat === 'body') return 'body';
    if (r.cat === 'lip') return 'lip';
    if (r.cat === 'daiso') return 'daiso';
    return 'face';
  }

  function partLabel(key) {
    var P = UI.part || {};
    if (P[key]) return P[key];
    return key === 'scalp' ? '두피' : key === 'hair' ? '헤어' : key === 'body' ? '바디' : key === 'daiso' ? '다이소' : '얼굴';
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
    var bucket = { face: { am: [], pm: [] }, scalp: { am: [], pm: [] }, hair: { am: [], pm: [] }, body: { am: [], pm: [] }, lip: { am: [], pm: [] }, daiso: { am: [], pm: [] } };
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
          : key === 'hair' ? scalpLine(true, amSteps)
          : (key === 'lip' || key === 'daiso') ? orderSteps(amSteps) : bodyLine(true, amSteps),
        pm: key === 'face' ? faceLine(false, pmSteps, hint)
          : key === 'scalp' ? scalpLine(false, pmSteps)
          : key === 'hair' ? scalpLine(false, pmSteps, noWash)
          : (key === 'lip' || key === 'daiso') ? orderSteps(pmSteps) : bodyLine(false, pmSteps)
      };
      parts.push(item);
      byKey[key] = item;
    }

    /* ③ 기록·체크리스트가 쓰는 한 줄 — 아침은 얼굴부터, 저녁은 머리 → 얼굴 → 몸 */
    var amFlat = [], pmFlat = [], order = ['face', 'scalp', 'hair', 'body', 'lip', 'daiso'];
    for (i = 0; i < order.length; i++) if (byKey[order[i]]) amFlat = amFlat.concat(byKey[order[i]].am);
    order = ['scalp', 'hair', 'face', 'body', 'lip', 'daiso'];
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
    /* 결과·복합 화면 하단 공통 고지 — 의료 문구 + 임신·수유·복용약·피부 질환 주의 (2026-12-15) */
    return '<p class="foot-note foot-med">' + esc(UI.medNotice) + '</p>' +
      (UI.medSafety ? '<p class="foot-note foot-med foot-safety">' + esc(UI.medSafety) + '</p>' : '');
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

  /* ---------------- 이용약관 · 개인정보 처리방침 (2026-12-09 추가 · 2026-12-14 전면 무료 반영) ----------------

     운영자: ANISOL · 문의: parkpureun419@gmail.com
     화면 아래 링크(footNote)와 제품함·내 기록 아래에서 열립니다. */

  var LEGAL_META = {
    terms: { k: 'TERMS', h: '이용약관' },
    privacy: { k: 'PRIVACY', h: '개인정보 처리방침' }
  };

  var LEGAL_CONTACT = 'parkpureun419@gmail.com';

  var LEGAL_BODY = {
    terms: [
      { h: '제1조 서비스 내용', p: [
        'ANISOL SKIN GUIDE(https://anisolco.github.io/Skin-Care/)는 피부 고민을 고르면 연고·성분·홈케어·아침저녁 루틴을 정리해 주는 참고용 웹 가이드입니다. 운영은 ANISOL이 하며, 문의는 ' + LEGAL_CONTACT + ' 으로 받습니다.',
        '앱의 모든 화면 — 61가지 고민 질문, 연고·성분표, 내 제품함, 내 기록(달력) — 을 로그인 없이 무료로 쓸 수 있고, 기능 제한은 없습니다.'
      ] },
      { h: '제2조 서비스의 성격과 한계', p: [
        '이 서비스는 의학적 진단·처방이 아닌 성분·루틴 참고 가이드입니다. 피부 질환이 의심되거나 증상이 심하면 의료기관(피부과) 진료를 먼저 받으세요.',
        '성분·제품 정보와 가격은 판매처 사정에 따라 달라질 수 있고, 제품 구매 계약은 판매처의 약관을 따릅니다.',
        '제품 링크에는 쿠팡 파트너스·네이버 쇼핑 커넥트 등 대가성 광고(제휴) 링크가 포함될 수 있으며, 이 경우 운영자가 일정 수수료를 받습니다. 구매 가격은 이용자에게 같습니다.'
      ] },
      { h: '제3조 서비스 변경·중단', p: [
        '운영자는 서비스 내용을 바꾸거나 중단할 수 있으며, 중요한 변경은 사이트에 미리 알립니다.'
      ] },
      { h: '제4조 약관의 효력과 변경', p: [
        '이 약관은 2026-12-14부터 적용됩니다. 내용이 바뀌면 사이트에 공지하며, 이용에 중요한 변경은 시행 전에 알립니다.'
      ] }
    ],
    privacy: [
      { h: '1. 앱 안에서 만드는 기록', p: [
        '피부 고민 선택, 내 제품함, 기록과 루틴 체크는 서버로 전송되지 않고 이용자 기기 브라우저의 저장 공간(localStorage)에만 저장됩니다. 운영자는 그 내용을 볼 수 없습니다.',
        '브라우저 기록을 지우거나 기기를 바꾸면 함께 사라지며, 운영자가 복구해 드릴 수 없습니다.'
      ] },
      { h: '2. 따로 받는 개인정보', p: [
        '앱은 회원가입이 없어 이름·이메일·전화번호를 받지 않습니다.',
        '문의 메일을 보내실 때 적어 주신 주소와 내용은 답변 목적으로만 쓰고, 답변이 끝나면 지체 없이 파기합니다.'
      ] },
      { h: '3. 제3자 제공과 처리 위탁', p: [
        '받은 정보를 마케팅이나 다른 목적으로 제3자에게 제공하지 않습니다.',
        '문의 메일은 Google LLC(미국) 서비스로 주고받습니다. 국외 이전: 이전받는 자 Google LLC · 이전 국가 미국 · 이전 목적 문의 응대 · 이전 방법 정보통신망을 통한 전송.',
        '페이지는 GitHub Pages(GitHub, Inc., 미국)로 전송되며, 앱 자체는 기록을 서버로 보내지 않습니다.'
      ] },
      { h: '4. 이용자의 권리', p: [
        '언제든지 본인 정보의 열람·정정·삭제·처리 정지를 ' + LEGAL_CONTACT + ' 으로 요청할 수 있고, 확인한 뒤 지체 없이 처리합니다.'
      ] },
      { h: '5. 쿠키와 추적 · 방문 통계', p: [
        '이 사이트는 쿠키를 쓰지 않습니다. 방문 통계는 쿠키나 개인 식별자 없이 GoatCounter(goatcounter.com)로 페이지 경로와 단계별 이벤트만 익명 집계하며, 이름·이메일·IP 원문처럼 개인을 알아볼 수 있는 정보는 저장하지 않습니다. 제품 링크를 눌러 쿠팡·네이버·아마존으로 이동하면 그 판매처의 쿠키 정책이 적용됩니다.'
      ] },
      { h: '6. 개인정보 보호책임자 · 운영자 정보', p: [
        '상호 ANISOL · 대표 박건민 · ' + LEGAL_CONTACT + ' · 010-4059-9485',
        '사업자등록번호는 발급 확인 후 추가로 기재합니다.'
      ] },
      { h: '7. 방침의 효력', p: [
        '이 방침은 2026-12-14부터 적용됩니다. 내용이 바뀌면 사이트에 공지합니다.'
      ] }
    ]
  };

  function legalLinksHtml(cls) {
    return '<p class="legal-links' + (cls ? ' ' + cls : '') + '">' +
      '<button type="button" class="legal-link" data-act="legal" data-val="terms">이용약관</button>' +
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
      '<p class="mast-p">시행일 2026-12-14 · 운영 ANISOL · 문의 ' + esc(LEGAL_CONTACT) + '</p>' +
      '</header>');

    out.push('<section class="legal" aria-label="' + esc(meta.h) + '">');
    body.forEach(function (b) {
      out.push('<div class="legal-sec"><h2 class="legal-h">' + esc(b.h) + '</h2>' +
        b.p.map(function (t) { return '<p class="legal-p">' + esc(t) + '</p>'; }).join('') +
        '</div>');
    });
    out.push('</section>');

    out.push('<button type="button" class="back-btn" data-act="legal-back">돌아가기</button>');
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

  function catCardHtml(cat) {
    var total = catOptions(cat).length, on = catPickedN(cat);
    var flag = '';
    if (on) flag = '<span class="cat-sel">' + on + '개 선택</span>';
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
    var groups = [], seen = {}, i, o, on;
    for (i = 0; i < list.length; i++) {
      var g = list[i].group;
      if (g && !seen[g]) { seen[g] = 1; groups.push(g); }
    }
    var many = groups.length > 1, lastGroup = '', out = [];
    for (i = 0; i < list.length; i++) {
      o = list[i];
      if (many && o.group && o.group !== lastGroup) {
        lastGroup = o.group;
        out.push('<div class="pick-group">' + esc(groupLabel(o.group)) + '</div>');
      }
      on = S.picked.indexOf(o.id) > -1;
      out.push('<button type="button" class="opt pick-row' + (on ? ' on' : '') + '"' +
        ' data-act="toggle" data-val="' + esc(o.id) + '"' +
        ' aria-pressed="' + (on ? 'true' : 'false') + '">' +
        thumbOrIco(o) +
        '<span class="opt-body"><span class="opt-label">' + esc(o.label) + '</span></span>' +
        '<span class="ckbox" aria-hidden="true">' + CHECKV + '</span>' +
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
    var cats = q1Cats(), cards = [], i;
    var out = [];
    out.push(mast());
    /* 2026-12-17 사용자 요청 — 첫 화면에서 `오늘 피부, 같이 골라볼까요?`(시작 카드),
       `오늘 첫 기록 남기기`(연속 기록 띠)·`어제와 비교`·`오늘 기록하기 · 10초`를 걷어 냈습니다.
       `오늘의 성분` 카드는 그대로 두고, 내 기록 탭의 기록·달력·어제와 비교 기능도 그대로입니다. */
    out.push(recapHtml());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push('<h1 class="qh">' + esc(FLOW.steps.q1.q) + '</h1>');
    out.push('<p class="qsub">' + esc(FLOW.steps.q1.sub) + '</p>');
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
    out.push('<p class="qsub">' + esc(cat.sub || FLOW.steps.q1.sub) + '</p>');
    /* 카테고리 상단 안내 — 다이소 카테고리처럼 별도 고지가 필요한 곳에 한 줄 (2026-12-28) */
    if (cat.note) out.push('<p class="cat-note">' + esc(cat.note) + '</p>');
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
    /* 카드마다 제목을 바꿉니다 (2026-12-14 — 열린 상처·모낭염의 무피로신처럼 '대체'가 아니라
       '이럴 때만' 안내인 경우). 제목이 없으면 예전 문구 그대로입니다. */
    var head = (o && o.altOintHead) ? o.altOintHead
      : (LANG === 'en' ? 'Same-ingredient alternatives' : '대체 가능 연고');
    var rows = '';
    for (var i = 0; i < a.length; i++) {
      var names = (a[i].names || []).join(' · ');
      if (!names) continue;
      rows += '<span class="oa-row">' +
        (a[i].same ? '<span class="oa-same">' + esc(a[i].same) + '</span>' : '') +
        '<span class="oa-names">' + esc(names) + '</span></span>';
    }
    if (!rows) return '';
    return '<div class="oint-alt" role="note" aria-label="' + esc(head) + '">' +
      '<b class="oa-h">' + esc(head) + '</b>' + rows +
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

  /* 성분표 — 고른 연고 하나에 해당되는 바르는 순서 · 흡수 시간만 (2026-12-17 사용자 요청)
     data.js의 OINT_TIPS에 그 연고 팁이 있으면 그 문장을, 없으면 연고 카드에 이미 있는
     하루 횟수·바를 곳·사용 기간을 한 줄로 이어 보여 줍니다(새 문장을 만들지 않음). */
  function ointTipsHtml(o) {
    if (!o) return '';
    var t = UI.tbl || {}, tip = ointTipById(o.id), seq = [];
    if (o.use) seq.push(o.use);
    if (o.area) seq.push(o.area);
    if (o.term) seq.push(o.term);
    return '<section class="otips" aria-label="' + esc(t.orderAria || '연고 바르는 순서와 흡수 시간') + '">' +
      '<h2 class="otips-h">' + esc(t.orderH || '연고 바르는 순서 · 흡수 시간') + '</h2>' +
      '<p class="otips-sub">' + esc(t.orderSub || '바른 뒤 충분히 보송하게 말린 다음 보습제·선크림을 올리세요.') + '</p>' +
      '<div class="otips-list"><article class="otips-i">' +
      '<b class="otips-n">' + esc(o.name) + '</b>' +
      (tip ? '<p class="otips-t">' + esc(tip.tip) + '</p>'
        : (seq.length ? '<p class="otips-seq">' + esc(seq.join(' · ')) + '</p>' : '')) +
      '</article></div></section>';
  }

  /* 연고 하나에 해당되는 사용 원칙만 — 성분 분류(cls)·성분·이름 글자로 맞춥니다 */
  function ointRuleHit(o, x) {
    var k = String(x.k || ''), cls = String(o.cls || ''), hay = [o.cls, o.ing, o.name].join(' ');
    var steroid = /스테로이드|steroid/i.test(cls) &&
      !/비스테로이드|non-steroid|스테로이드 없음|no steroid|not a steroid|스테로이드 아님/i.test(cls);
    if (/^(항생제|Antibiotics)/i.test(k)) return /항생제|antibiotic/i.test(cls) && !/항생제 아님|not an antibiotic/i.test(cls);
    if (/^(스테로이드|Steroids)/i.test(k)) return steroid;
    if (/^(얼굴|Face and eyes)/i.test(k)) return steroid;
    if (/리도멕스|프레드니솔론|prednisolone/i.test(k)) return /리도멕스|프레드니솔론|prednisolone/i.test(hay);
    if (/나라별|Rx by country/i.test(k)) {
      return /처방|prescription/i.test(cls) || /히드로퀴논|무피로신|아다팔렌|hydroquinone|mupirocin|adapalene/i.test(hay);
    }
    if (/사용 기간|Duration/i.test(k)) return true;
    return false;
  }

  function ointRulesHtml(o) {
    if (typeof OINT_RULES === 'undefined' || !OINT_RULES.length) return '';
    var t = UI.tbl || {};
    var list = OINT_RULES.filter(function (x) { return !o || ointRuleHit(o, x); });
    if (!list.length) return '';
    return '<section class="orules" aria-label="' + esc(t.rulesAria || '연고 사용 원칙') + '">' +
      '<h2 class="orules-h">' + esc(t.rulesH || '연고, 이렇게만 쓰세요') + '</h2>' +
      '<ul class="orules-list">' + list.map(function (x) {
        return '<li><b>' + esc(x.k) + '</b>' + esc(x.v) + '</li>';
      }).join('') + '</ul></section>';
  }

  function reviewNoteHtml() {
    if (typeof REVIEW_NOTE === 'undefined') return '';
    return '<p class="review-note">' + esc(REVIEW_NOTE) + '</p>';
  }

  /* ---------------- 여행지 약국 쇼핑 팁 — 고른 연고에 해당되는 것만 (2026-12-17 사용자 요청) ----------------
     한국어판: 한국에선 처방인데 현지 약국에서 살 수 있는 성분.
     영어판: 미국에선 처방·판매 금지인데 한국 약국에서 바로 사는 성분.
     근거 — FDA 2016-07-08 Differin Gel 0.1% OTC 승인, 영국 BNFC Lyclear(법적 구분 P),
     호주 약국 처방 없이 판매, 식약처 허가정보(오메크린·신신퍼메트린 전문의약품),
     히드로퀴논 OTC 퇴출(2020-09-23), 시클로피록스 8% 미국 처방. */

  var TRIP = {
    ko: {
      h: '해외 여행 가면 약국에서 살 수 있어요',
      aria: '해외 여행 약국 쇼핑 팁',
      sub: '한국에선 처방전이 필요한데, 현지 약국에서 처방 없이 살 수 있는 것들이에요. 여행 기념 쇼핑 리스트처럼 봐 주세요.',
      items: [
        { c: '🇺🇸 미국', t: '아다팔렌 0.1% (디페린겔)',
          d: 'CVS·월그린·타깃에서 Differin Gel로 · 2016년 FDA가 OTC로 승인', m: /아다팔렌|디페린/ },
        { c: '🇬🇧 영국', t: '퍼메트린 5% (오메크린)',
          d: 'Lyclear Dermal Cream · 약국 P등급이라 약사에게 물어보고 처방전 없이', m: /퍼메트린|오메크린/ },
        { c: '🇦🇺 호주', t: '퍼메트린 5% (오메크린)',
          d: 'Lyclear · 약국에서 처방 없이 살 수 있어요(옴 치료)', m: /퍼메트린|오메크린/ }
      ],
      backIntro: '반대도 있어요 — 한국 약국에선 그냥 사는 ',
      backOutro: ' 미국에선 처방이에요.',
      back: [
        { label: '히드로퀴논 2%(멜라토닝)은', m: /히드로퀴논|멜라토닝/ },
        { label: '무피로신(에스로반)은', m: /무피로신|에스로반|베아로반|박트란/ },
        { label: '시클로피록스 8% 네일라카(풀케어)는', m: /시클로피록스|풀케어/ }
      ],
      foot: '현지 규정은 나라마다 달라요. 전문의약품 해외직구·구매대행은 국내에서 불법이고 부작용 피해 구제도 못 받아요. 여행지에서도 약사에게 먼저 물어보고 소량만, 처음엔 좁은 부위에 테스트하세요.'
    },
    en: {
      h: 'Planning a trip to Korea? Pharmacy souvenir tip!',
      aria: 'Pharmacy souvenir tips for a trip to Korea',
      sub: 'These need a prescription in the US — or are banned from US OTC shelves — but in Korea you can just pick them up at a pharmacy. Yes, really: one for you, one for the friend who keeps asking what to buy in Seoul.',
      items: [
        { c: 'RX IN US', t: 'Mupirocin 2% (Esroban)',
          d: 'OTC at any Korean pharmacy · 10 days max', m: /mupirocin|esroban|bactroban/i },
        { c: 'BANNED', t: 'Hydroquinone 2% (Melatoning)',
          d: 'US OTC sales ended in 2020 · OTC in Korea', m: /hydroquinone|melatoning/i },
        { c: 'OTC', t: 'Dexpanthenol 5% (Bepanthen)',
          d: 'No steroid, no antibiotic — the gentle healing ointment', m: /dexpanthenol|bepanthen/i },
        { c: 'OTC', t: 'Noscarna gel',
          d: 'Heparin + allantoin scar gel for raised or acne scars', m: /noscarna/i },
        { c: 'RX IN US', t: 'Ciclopirox 8% nail lacquer (Fullcare)',
          d: 'OTC in Korea for fungal nails · 6–12 months', m: /ciclopirox|fullcare/i }
      ],
      backIntro: 'Going the other way — ',
      backOutro: ' is OTC here in the US but needs a prescription in Korea.',
      back: [
        { label: 'adapalene 0.1% (Differin)', m: /adapalene|differin/i }
      ],
      foot: 'Rules travel with the country, not the ingredient: ask the pharmacist, buy a small amount, and read the label. Ordering prescription drugs from overseas into Korea is illegal — treat this as a shopping tip for your trip, not a way to import.'
    }
  };

  function tripTipHtml(o) {
    if (!o) return '';
    var D = TRIP[LANG === 'en' ? 'en' : 'ko'];
    var hay = String(o.name || '') + ' ' + String(o.ing || '');
    var items = D.items.filter(function (x) { return x.m.test(hay); });
    var backs = D.back.filter(function (x) { return x.m.test(hay); });
    if (!items.length && !backs.length) return '';
    var out = ['<section class="trip" aria-label="' + esc(D.aria) + '">'];
    out.push('<h2 class="trip-h"><em aria-hidden="true">✈️</em>' + esc(D.h) + '</h2>');
    if (items.length) {
      out.push('<p class="trip-sub">' + esc(D.sub) + '</p>');
      out.push('<div class="trip-list">' + items.map(function (x) {
        return '<div class="trip-i"><span class="trip-c">' + esc(x.c) + '</span>' +
          '<span class="trip-x"><b>' + esc(x.t) + '</b><span>' + esc(x.d) + '</span></span></div>';
      }).join('') + '</div>');
    }
    if (backs.length) {
      out.push('<p class="trip-back">' + esc(D.backIntro) + '<b>' +
        esc(backs.map(function (x) { return x.label; }).join(' · ')) + '</b>' + esc(D.backOutro) + '</p>');
    }
    out.push('<p class="trip-foot">' + esc(D.foot) + '</p>');
    out.push('</section>');
    return out.join('');
  }

  /* ---------------- 다이소 카테고리 (한국어판 전용 · 2026-12-28) ----------------
     다이소는 공식 제휴(수수료) 프로그램이 없어 수수료 없는 다이소몰 공식 상품 링크로만 연결합니다.
     제품·가격·재고는 2026-12-28 다이소몰 확인 기준이고, 자료는 data.js ko 전용 `DAISO`에만 있습니다.
     카드에는 기존 제품 카드 관례대로 제품명·용량·가격(10ml·10g·1매당 단가)·핵심 성분·어떤 고민에·
     사용법·주의점을 담고, 링크는 일반 링크(rel="noopener", 제휴 아님)로 엽니다. */
  function daisoGroup(r) {
    if (!DAISO || !DAISO.groups || !r) return null;
    for (var i = 0; i < DAISO.groups.length; i++) if (DAISO.groups[i].id === r.id) return DAISO.groups[i];
    return null;
  }

  function daisoUnit(p) {
    if (!p) return '';
    var price = Number(p.price) || 0;
    if (!price) return '';
    if (p.sizeVal && (p.su === 'ml' || p.su === 'g')) {
      var v = Number(p.sizeVal) || 0;
      if (v) return '10' + p.su + '당 약 ' + won(Math.round(price / v * 10));
    }
    if (p.pk && p.pu) {
      var c = Number(p.pk) || 0;
      if (c) return '1' + p.pu + '당 약 ' + won(Math.round(price / c));
    }
    return '';
  }

  function daisoShopUrl(p) {
    if (!p) return '';
    if (p.url) return p.url;
    return p.pdNo ? ('https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=' + encodeURIComponent(p.pdNo)) : '';
  }

  function daisoCardHtml(p) {
    if (!p) return '';
    var unit = daisoUnit(p), url = daisoShopUrl(p);
    var facts = [
      ['핵심 성분', p.ing, ''],
      ['어떤 고민에', p.use, ''],
      ['이렇게', p.how, ''],
      ['주의', p.caution, ' ds-warn']
    ].map(function (row) {
      if (!row[1]) return '';
      return '<div class="ds-fact' + row[2] + '"><dt>' + esc(row[0]) + '</dt><dd>' + esc(row[1]) + '</dd></div>';
    }).join('');
    return '<article class="ds-card">' +
      '<div class="ds-top"><span class="ds-brand">' + esc(p.brand || '다이소') + '</span>' +
      '<span class="ds-size">' + esc(p.size || '') + '</span></div>' +
      '<h3 class="ds-name">' + esc(p.name) + '</h3>' +
      '<p class="ds-price"><b>' + won(p.price) + '</b>' +
      (unit ? '<span class="ds-unit">' + esc(unit) + '</span>' : '') +
      (p.rating ? '<span class="ds-rate">★ ' + esc(p.rating) + ' (' + numFmt(p.reviews || 0) + ')</span>' : '') +
      '</p>' +
      '<dl class="ds-facts">' + facts + '</dl>' +
      (p.note ? '<p class="ds-note-line">' + esc(p.note) + '</p>' : '') +
      (url ? '<a class="ds-go" href="' + esc(url) + '" target="_blank" rel="noopener"' +
        ' title="다이소몰 품번 ' + esc(p.pdNo || '') + ' · 2026-12-28 확인"' +
        ' aria-label="' + esc((p.brand || '') + ' ' + p.name + ' 다이소몰에서 보기') + '">' +
        '<span>다이소몰에서 보기</span><b>' + won(p.price) + ' →</b></a>' : '') +
      '</article>';
  }

  function daisoResultHtml(r) {
    var g = daisoGroup(r);
    if (!g) return '';
    var prods = g.products || [];
    var cards = prods.map(daisoCardHtml).join('');
    var how = (g.how || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var bans = (g.bans || []).map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('');
    return '<section class="rx ds-rx" aria-label="' + esc(r.name) + ' 추천">' +
      rxHead(r) +
      '<p class="ds-notice">' + esc(DAISO.note) + '</p>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>다이소 추천 제품 ' + prods.length + '종' +(g.lead ? ' · ' + esc(g.lead) : '') + '</div>' +
      '<div class="ds-list">' + cards + '</div>' +
      '</div>' +
      '<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>이렇게 쓰세요</div>' +
      '<ul class="rx-how">' + how + '</ul>' +
      (g.tip ? '<p class="rx-tip"><b>!</b>' + esc(g.tip) + '</p>' : '') +
      '</div>' +
      '<div class="rx-item banned">' +
      '<div class="rx-k"><i>3</i>이건 피하세요</div>' +
      '<div class="tags">' + bans + '</div>' +
      '</div>' +
      '</section>';
  }

  function resultHtml(r) {
    /* 2026-12-28 — 다이소 카테고리(한국어판 전용)는 전용 제품 카드로 */
    if (r.kind === 'daiso' && DAISO) return daisoResultHtml(r);
    /* 2026-12-17 — 바디 건조함 · 바디워시는 네 영역 새 화면으로 */
    if (r.id === 'body-dry-wash' && BODY_WASH) return bodyWashResultHtml(r);
    if (r.kind === 'wash') return washResultHtml(r);
    if (r.kind === 'toner') return tonerResultHtml(r);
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
      '<div class="rx-k"><i>4</i>같이 쓰면 피할 것</div>' +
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
    /* 2026-12-28 — 다이소 카테고리(한국어판 전용)에서 고민을 2개 이상 골랐을 때:
       복합 루틴 화면은 얼굴 5단계가 없으면 고민별 카드를 그러지 못해, 고민마다 다이소 제품 카드를 차례로 보여 줍니다. */
    if (DAISO && list.every(function (x) { var rr = resultById(x.id); return rr && rr.kind === 'daiso'; })) return viewDaisoMix(list);
    return viewResultMix(list);
  }

  /* 다이소 고민 2개 이상 — 고민마다 제품 카드 4종이 붙은 결과 카드를 차례로 */
  function viewDaisoMix(list) {
    var out = [], i, r, ids = [];
    for (i = 0; i < list.length; i++) ids.push(list[i].id);
    out.push(mast());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push(doneCard('고른 고민에 맞춰 다이소 제품을 골랐어요'));
    out.push('<h1 class="qh">다이소에서 이걸로 골라 보세요</h1>');
    out.push('<p class="qsub">고른 고민 ' + list.length + '가지의 다이소 제품을 차례로 정리했어요 · 다이소몰에서 2026-12-28 현재 판매 중인 제품만 골랐어요.</p>');
    out.push(answerChips('full'));
    for (i = 0; i < list.length; i++) {
      r = resultById(list[i].id);
      if (!r) continue;
      out.push(safetyTopHtml(r));
      out.push(daisoResultHtml(r));
    }
    out.push(homeHtml(mixHome(list), '오늘 집에서 이렇게'));
    out.push(homeBaseHtml('', false));
    out.push(actsHtml(sameSet(S.saved, ids), ids));
    out.push('</div>');
    out.push(medNotice());
    out.push(footNote(true));
    return '<div class="view">' + out.join('') + '</div>';
  }

  function viewResultOne(item) {
    var r = resultById(item.id);
    if (!r) return viewAsk();
    var saved = sameSet(S.saved, [r.id]);
    var isDs = r.kind === 'daiso' && !!DAISO;   /* 다이소 카테고리 (한국어판 전용 · 2026-12-28) */
    var out = [];
    out.push(mast());
    out.push('<div class="quiz">');
    out.push(barHtml());
    out.push(doneCard(isDs ? '고른 고민에 맞춰 다이소 제품을 골랐어요' : ''));
    var isWash = r.kind === 'wash';
    var isToner = r.kind === 'toner';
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
    var isBW = !!BODY_WASH && r.id === 'body-dry-wash';
    out.push('<h1 class="qh">' + (isDs ? '다이소에서 이걸로 골라 보세요'
      : isInner ? '이너뷰티는 이렇게 챙기세요'
      : isCos ? '화장품은 이렇게 고르세요'
      : isWash ? '세안제는 이렇게 고르세요'
      : isToner ? '토너는 이렇게 고르세요'
      : isEye ? '눈가는 이렇게 케어하세요'
      : isBW ? BODY_WASH.head
      : isIng ? '이 성분을 이렇게 쓰세요' : '이 조합으로 바르세요') + '</h1>');
    out.push('<p class="qsub">' + (isDs
      ? '다이소몰에서 2026-12-28 현재 판매 중인 제품만 골랐어요 · 가격·재고는 달라질 수 있어요.'
      : isInner
      ? '먹는 보조 · 식후 복용 · 과다 복용 주의'
      : isCos ? '릴스에서 고른 제품 · 바르는 법 · 피할 것을 한 장에 정리했어요.'
      : isWash ? '지금 피부 상태에 맞춘 제형 · 성분 · 피할 것 · 세안 팁이에요.'
      : isToner ? '지금 피부 상태에 맞춘 토너 제형 · 핵심 효과 · 성분 · 피할 것 · 사용 팁이에요.'
      : isEye ? '온찜질 · 눈꺼풀 위생 · 생활 케어가 중심이에요.'
      : isBW ? BODY_WASH.sub
      : isIng ? '성분 역할 · 추천 피부 · 궁합 · 주의사항을 한 장에 정리했어요.'
      : '지금 상태에 맞춘 성분 · 연고 · 홈케어예요.') + '</p>');
    out.push(answerChips('full'));
    out.push(kitBadgeHtml([item]));
    out.push(safetyTopHtml(r));
    /* 2026-12-23 사용자 요청 — 단일 얼굴 고민에도 같은 5단계 루틴(1. 세안 → 5. 마무리)을 맨 위에 놓고,
       그 고민의 추천 제품·연고·비교 카드를 단계 안에 넣습니다. 아래 따로 붙이던 대표 상품 카드와
       기본 기초 줄은 루틴과 겹치므로 얼굴 고민에선 그리지 않습니다.
       몸·두피·헤어·눈가·이너뷰티·도구·화장품 결과는 예전 화면 그대로입니다. */
    var faceRoutine = isFaceRoutineResult(r);
    var routineHtml = faceRoutine ? comboRoutineHtml([item]) : '';
    /* 2026-12-25 — 이 순서 저장 카드를 5단계 루틴 바로 위에 (원래 펼친 결과 화면 그대로) */
    if (routineHtml) out.push(orderSaveHtml([item]));
    if (routineHtml) out.push(routineHtml);
    out.push(resultHtml(r));
    /* 약국 연고·병원 안내 화면에는 생활템 링크를 붙이지 않습니다.
       다이소 카테고리(한국어판 전용)에는 쿠팡 등 다른 제휴 상품이 섞이지 않도록 생활템 링크를 붙이지 않습니다. */
    var homeShop = !noShopScreen(r) && !isDs;
    /* 바디 건조함 · 바디워시는 ④ 성분 비교 제품 안에서 가격을 비교하므로
       화면 아래 대표 상품 블록을 또 붙이지 않습니다 (2026-12-17). */
    var selfCompare = (r.id === 'body-dry-wash' && BODY_WASH);
    var shops = selfCompare ? [] : shopLinksForResult(r);
    var synTaken = {}, synHtml = '', shopHtml = '';
    if (!routineHtml) {
      /* 그 증상·성분과 함께 쓰는 기본 기초(세안·토너·세럼·크림) — 제목·별도 카드 없이 대표 상품
         카드 안에 얇은 구분선 아래 줄로 이어 붙입니다 (2026-12-23 사용자 요청). 대표 상품과 겹치지 않게
         taken 을 넘겨 다음 후보를 고릅니다. */
      for (var si = 0; si < shops.length; si++) shopMarkTaken(synTaken, shops[si]);
      synHtml = (r.status === 'alert' || selfCompare || partOf(r) !== 'face') ? '' : synergyInlineHtml(synergiesFor(r), synTaken,
        { allow: synCleanserAllow([r]) });
      shopHtml = shopBlock(shops, shopTitle(r, shops), shopDiffHtml(shops), r, synHtml);
    }
    if (shopHtml) out.push(shopHtml);
    /* 대표 상품 링크가 없어 카드가 비면(약국 일반의약품 등) 제목 없이 기본 기초 줄만 작게 따로 */
    else if (synHtml) out.push('<section class="syn-solo">' + synHtml + '</section>');
    /* 아래쪽 — 충돌 주의 · 홈케어 (성분·연고·상품보다 뒤)
       2026-12-17 사용자 요청으로 결과 화면의 아침 · 저녁 루틴은 그리지 않습니다. */
    out.push(warnBadgeHtml([item]));
    out.push(homeHtml(homesOf(r.id)));
    out.push(homeBaseHtml('', homeShop));
    out.push(actsHtml(saved, [r.id]));
    out.push('</div>');
    out.push(medNotice());
    out.push(footNote(true));
    if (shops.length || synHtml || isCos || (homeShop && homeBaseHasShop()) ||
      (routineHtml && comboShownShopIds([item]).length)) out.push(shopNoteHtml());
    return '<div class="view">' + out.join('') + '</div>';
  }

  /* 고민 카드 하단의 기본 기초 줄 — 얼굴 고민이고 그 고민의 기본 기초 묶음이 있을 때만.
     제목·별도 카드 없이 항목 줄만 카드 안에 붙입니다. usedIds 는 화면 전체에서 이미 보여 준 제품
     (모든 카드의 대표 제품 · 복합 고민 통합 루틴 자세히 보기 · 앞 카드의 기본 기초 줄)이라
     겹치는 제품은 다음 후보로 바뀌고, 남는 항목이 없으면 구분선도 그리지 않습니다. */
  function mixSynHtml(r, usedIds, whyShown) {
    if (!r || partOf(r) !== 'face' || r.status === 'alert') return '';
    var groups = synergiesFor(r);
    if (!groups.length) return '';
    return synergyInlineHtml(groups, usedIds, { allow: synCleanserAllow([r]), whySeen: whyShown, limit: 1 });
  }

  function mixCard(item, usedIds, whyShown) {
    var r = resultById(item.id);
    if (!r) return '';
    var ban = r.bans.length ? '<p class="mix-ban"><i>✕</i>' + esc(r.bans[0]) + '</p>' : '';
    var tipTxt = tipWithOint(r);
    var tip = tipTxt ? '<p class="mix-tip"><b>!</b>' + esc(tipTxt) + '</p>' : '';
    var syn = mixSynHtml(r, usedIds || {}, whyShown || {});
    return '<article class="mix-i">' +
      '<div class="mix-head"><span class="mix-tag">' + esc(q1Short(item.item)) + '</span>' +
      '<b class="mix-name">' + esc(r.name) + '</b></div>' +
      '<p class="mix-ing"><b>' + esc(r.ing) + '</b>' + esc(' — ' + r.ingNote) + '</p>' +
      '<p class="mix-prod">' + esc(r.prod) + '<em>' + esc(r.dose) + '</em></p>' +
      (r.oint && ointById(r.oint) ? '<p class="mix-safe">' + esc(ointById(r.oint).cls) + ' · ' + esc(ointById(r.oint).term) + '</p>' : '') +
      ban +
      tip +
      mixShopHtml(r) +
      syn +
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

  /* ---------------- 복합 고민 통합 루틴 (세안 → 토너 → 세럼 → 크림 → 마무리) (2026-12-21) ----------------
     고른 피부 고민을 한 줄기 5단계로 합칩니다.
     - 고민별 actsOf·CONFLICTS·BANS를 읽어 단계별 성분과 이유를 조립
     - 충돌 성분은 아침/저녁 분리 · 격일 교대 · 진정 우선 보류 배지로 표시
     - 바디·두피·헤어·이너뷰티·도구·화장품 결과만 고르면 얼굴 루틴을 만들지 않습니다. */

  function comboPick(ko, en) { return LANG === 'en' ? en : ko; }

  var COMBO_SKIP_KINDS = { inner: true, tool: true, cosmetics: true, eye: true };

  function isFaceRoutineResult(r) {
    if (!r) return false;
    if (COMBO_SKIP_KINDS[r.kind || '']) return false;
    if (r.cat === 'inner' || r.cat === 'tool' || r.cat === 'eye') return false;
    return partOf(r) === 'face';
  }

  /* 2026-12-23 사용자 요청 — 「고민별 추천」을 5단계 루틴 안으로 옮기며, 고민마다 붙어 있는
     SHOP_LINKS 제품을 어느 단계에서 보여 줄지 정합니다.
     표에 있는 id 는 표대로, 없으면 제품 이름·성분의 말로 찾습니다.
     1 세안·클렌징 / 2 토너·첫 수분 / 3 세럼·집중 케어 / 4 크림·보습·장벽 / 5 마무리·선크림 / 연고 */
  var COMBO_SHOP_STEP = {
    /* 1. 세안 · 클렌징 */
    'cleanser-beplain': 1, 'cleanser-dry': 1, 'cleanser-estra': 1, 'cleanser-acne': 1,
    'cleansing-oil': 1, 'micellar': 1, 'shave-gel': 1,
    /* 2. 토너 · 첫 수분 */
    'bha': 2, 'lha-pad': 2, 'pha-toner': 2, 'aha-toner': 2, 'butylene-glycol': 2,
    'toner-dokdo': 2, 'toner-torriden-ha': 2, 'toner-bringgreen-hyd': 2,
    'toner-anua-heartleaf': 2, 'toner-numbuzin-toner': 2, 'toner-skin1004-centella': 2,
    'toner-aestura-capsule': 2, 'toner-laneige-creamskin': 2, 'toner-illiyoon-skin': 2,
    'toner-paulas-bha': 2, 'toner-innisfree-bha': 2, 'toner-bringgreen-teatree': 2,
    'toner-exfol-pha': 2, 'toner-exfol-aha': 2, 'toner-exfol-bha': 2,
    /* 3. 세럼 · 집중 케어 */
    'niacinamide': 3, 'panthenol': 3, 'madecassoside': 3, 'ha-serum': 3, 'lactic': 3,
    'bakuchiol': 3, 'retinol': 3, 'retinal': 3, 'peptide': 3, 'adenosine': 3,
    'glycerin-serum': 3, 'betaglucan': 3, 'trehalose': 3, 'cholesterol': 3,
    'vitaminc': 3, 'alpha-arbutin': 3, 'tranexamic': 3, 'kojic-acid': 3, 'glutathione': 3,
    'vitamin-e': 3, 'ferulic': 3, 'coq10': 3, 'resveratrol': 3, 'astaxanthin': 3,
    'green-tea': 3, 'catechin': 3, 'licorice': 3, 'aloe': 3, 'mandelic': 3,
    /* 4. 크림 · 보습·장벽 */
    'ceramide': 4, 'squalane': 4, 'egf-cream': 4, 'urea-lotion': 4, 'sodium-pca': 4,
    'propanediol': 4, 'fatty-acids': 4, 'shea-butter': 4, 'phytosphingosine': 4,
    'vaseline': 4, 'mineral-oil': 4, 'dimethicone': 4, 'oatmeal': 4, 'allantoin': 4,
    /* 5. 마무리 · 선크림 / 연고 */
    'sun-cream': 5, 'patch': 5,
    /* 2026-12-25 신규 쿠팡 파트너스 링크 17종 — 클렌징 5 · 선크림 5 · 세럼 3 · 립케어 1 · 등드름 미스트 1 */
    'cleansing-oil-beplain': 1, 'cleansing-oil-anua': 1, 'cleansing-oil-manyo': 1, 'cleansing-balm-banila': 1,
    'cleansing-milk-makeprem': 1,
    'sun-drg-greenmild': 5, 'sun-avene-mineral': 5, 'sun-dermab-mild': 5, 'sun-cellfusion-laser': 5, 'sun-skin1004-waterfit': 5,
    'serum-medicube-pdrn': 3, 'serum-nanorecipe-panthenol': 3, 'serum-sidmool-ectoin': 3,
    'body-mist-acnes': 3,
    /* 2026-12-28 EN scar care shop ids — silicone scar gel on step 5, adapalene on step 3 */
    'siliconegel': 5, 'adapalene': 3
  };

  function comboShopStep(l) {
    if (!l) return 0;
    var hit = COMBO_SHOP_STEP[l.id];
    if (hit) return hit;
    var hay = [l.id || '', l.ing || '', l.head || '', l.short || '', l.brief || '', l.product || ''].join(' ');
    var acts = l.acts || [];
    if (acts.indexOf('patch') > -1 || /선크림|sunscreen|spf/i.test(hay)) return 5;
    if (/cleanser|micellar|cleansing|클렌저|클렌징|세안|쉐이빙|shaving|shave/i.test(hay)) return 1;
    if (/toner|토너|패드|\bpad\b/i.test(hay)) return 2;
    if (/세럼|앰플|에센스|serum|ampoule|essence|레티놀|바쿠치올|나이아신|판테놀|병풀|마데카소사이드/i.test(hay)) return 3;
    if (/크림|로션|밤|버터|오일|cream|lotion|balm|butter|oil|세라마이드|ceramide/i.test(hay)) return 4;
    return 3;
  }

  /* 연고·성분만 있는 고민(제품 링크가 없는 고민)을 단계로 맞출 때 쓰는 기본값 */
  function comboActStep(act) {
    var map = { bha: 2, aha: 2, pha: 2, lha: 2, barrier: 4, occlusive: 4, urea: 4, ceramide: 4,
      bpo: 5, nsaid: 5, azelaic: 5, hydroquinone: 5, patch: 5 };
    return map[act] || 3;
  }

  /* 고민 하나의 핵심 정보(card)를 5단계 안으로 나눠 담습니다 —
     · 제품 링크: 제품 분류(comboShopStep)에 맞는 단계의 prods 로 (같은 링크면 한 번만, chips 에 고민 이름)
     · 약국 연고(r.oint): 5. 마무리 단계의 otc 카드로
     · 고민의 글이 담긴 카드(추천 성분·사용법·피할 것·팁): 중심 단계(primary)에 concerns 로 한 번 */
  function comboPickPlan(face, facePairs) {
    var byStep = {}, s, i, j;
    for (s = 1; s <= 5; s++) byStep[s] = { prods: [], otc: [], concerns: [] };
    for (i = 0; i < face.length; i++) {
      var r = face[i], it = facePairs[i] || {}, q;
      var chip = r.short || r.name || '';
      var tag = it.item ? q1Short(it.item) : '';
      var links = shopLinksForResult(r);
      var stepLinks = {}, firstStep = 0;
      for (j = 0; j < links.length; j++) {
        s = comboShopStep(links[j]) || 3;
        if (!stepLinks[s]) stepLinks[s] = [];
        stepLinks[s].push(links[j]);
        if (!firstStep) firstStep = s;
      }
      var primary = r.oint ? 5 : (firstStep || comboActStep(r.act) || 3);
      byStep[primary].concerns.push({
        id: r.id, item: it.item || '', chip: chip, tag: tag, name: r.name || '',
        ing: r.ing || '', ingNote: r.ingNote || '',
        prod: r.prod || '', dose: r.dose || '',
        how: (r.how || []).slice(), ban: (r.bans && r.bans[0]) || '',
        tip: tipWithOint(r) || '', flag: r.flag || '', caution: r.caution || '',
        alt: r.alt || '', altOintHead: r.altOintHead || '', altOintNote: r.altOintNote || '',
        altOint: r.altOint || null, ointId: r.oint || '', primary: primary
      });
      for (s in stepLinks) {
        if (!Object.prototype.hasOwnProperty.call(stepLinks, s)) continue;
        var box = byStep[s].prods, arr = stepLinks[s];
        for (j = 0; j < arr.length; j++) {
          var lk = arr[j], hit = null;
          for (q = 0; q < box.length; q++) if (shopLinkTaken(box[q].taken, lk)) { hit = box[q]; break; }
          if (hit) {
            if (hit.chips.indexOf(chip) === -1) hit.chips.push(chip);
            if (hit.rids.indexOf(r.id) === -1) hit.rids.push(r.id);
          } else {
            var tk = {};
            shopMarkTaken(tk, lk);
            box.push({ link: lk, chips: [chip], rids: [r.id], taken: tk });
          }
        }
      }
      if (r.oint) {
        var o = ointById(r.oint);
        if (o) {
          var oc = byStep[5].otc, oh = null;
          for (j = 0; j < oc.length; j++) if (oc[j].o.id === o.id) { oh = oc[j]; break; }
          if (oh) { if (oh.chips.indexOf(chip) === -1) oh.chips.push(chip); }
          else oc.push({ o: o, chips: [chip], rid: r.id });
        }
      }
    }
    return byStep;
  }

  var COMBO_BADGE_T = {
    ko: { am: '아침', pm: '저녁', both: '아침·저녁', alt: '격일 교대', split: '아침·저녁 분리',
      hold: '보류 · 진정 먼저', spot: '국소만', sun: '낮 필수', daily: '매일', every2: '주 2~3회' },
    en: { am: 'AM', pm: 'PM', both: 'AM · PM', alt: 'Alternate days', split: 'Split AM / PM',
      hold: 'Hold · calm first', spot: 'Spot only', sun: 'AM essential', daily: 'Daily', every2: '2–3× a week' }
  };

  /* 2026-12-21 통합 루틴 카드 맨 위 「핵심 성분 · 역할」 요약.
     단계별 lines[].keys 에 성분 키를 달아 두면, 5단계에 실제로 나온 것만 순서대로 추려
     이름 + 짧은 역할을 보여 줍니다. tier: 0 유효 성분 → 1 장벽·진정 → 2 수분 → 3 자외선 차단.
     자외선 차단은 다른 성분이 3개 미만일 때만 채우고, 6개를 넘으면 tier 순으로 6개를 고른 뒤
     등장 순서대로 다시 놓습니다. */
  var COMBO_KEYS = {
    salicylic: { ko: '살리실산(BHA)', en: 'Salicylic acid (BHA)', rko: '모공 속 피지·각질 녹이기', ren: 'Dissolves oil · flakes in pores', tier: 0 },
    pha: { ko: 'PHA(글루코노락톤)', en: 'PHA (gluconolactone)', rko: '순하게 각질 정돈', ren: 'Gently loosens flakes', tier: 0 },
    aha: { ko: 'AHA(글라이콜릭)', en: 'AHA (glycolic acid)', rko: '각질 녹여 결 정돈', ren: 'Loosens flakes · smooths texture', tier: 0 },
    nsaid: { ko: '이부프로펜피코놀', en: 'Ibuprofen piconol', rko: '붓고 아픈 뾰루지 진정', ren: 'Soothes swollen, painful bumps', tier: 0 },
    bpo: { ko: '벤조일퍼옥사이드', en: 'Benzoyl peroxide', rko: '붉은 뾰루지 · 고름 항균', ren: 'Fights bacteria on red, pus bumps', tier: 0 },
    azelaic: { ko: '아젤라산', en: 'Azelaic acid', rko: '염증성 여드름 · 붉은기', ren: 'Inflammatory acne · redness', tier: 0 },
    vitaminc: { ko: '비타민C', en: 'Vitamin C', rko: '칙칙함 · 색소 항산화', ren: 'Brightens · antioxidant', tier: 0 },
    niacinamide: { ko: '나이아신아마이드', en: 'Niacinamide', rko: '피지 · 모공 · 색소 정돈', ren: 'Oil · pores · pigment', tier: 0 },
    tranexamic: { ko: '트라넥삼산', en: 'Tranexamic acid', rko: '색소 자국 옅게', ren: 'Fades pigment marks', tier: 0 },
    arbutin: { ko: '알파알부틴', en: 'Alpha-arbutin', rko: '색소 자국 옅게', ren: 'Fades pigment marks', tier: 0 },
    kojic: { ko: '코직애씨드', en: 'Kojic acid', rko: '색소 자국 옅게', ren: 'Fades pigment marks', tier: 0 },
    glutathione: { ko: '글루타티온', en: 'Glutathione', rko: '색소 자국 옅게', ren: 'Fades pigment marks', tier: 0 },
    butylresorcinol: { ko: '4-부틸레조시놀', en: '4-Butylresorcinol', rko: '색소 자국 옅게', ren: 'Fades pigment marks', tier: 0 },
    hydroquinone: { ko: '히드로퀴논', en: 'Hydroquinone', rko: '색소 자국 집중 케어', ren: 'Targeted pigment care', tier: 0 },
    retinoid: { ko: '레티놀·바쿠치올', en: 'Retinol · bakuchiol', rko: '탄력 · 모공 벽 케어', ren: 'Firms · refines pores', tier: 0 },
    peptide: { ko: '펩타이드·아데노신', en: 'Peptide · adenosine', rko: '탄력 · 잔주름 케어', ren: 'Firmness · fine lines', tier: 0 },
    antioxidant: { ko: '비타민E·코엔자임 Q10', en: 'Vitamin E · CoQ10', rko: '산화 · 광노화 방어', ren: 'Antioxidant · photoaging shield', tier: 0 },
    ceramide: { ko: '세라마이드', en: 'Ceramide', rko: '장벽 지질 채우기', ren: 'Refills barrier lipids', tier: 1 },
    panthenol: { ko: '판테놀', en: 'Panthenol', rko: '진정 · 보습', ren: 'Calms · moisturizes', tier: 1 },
    madecassoside: { ko: '병풀(마데카소사이드)', en: 'Centella (madecassoside)', rko: '붉은기 · 자극 진정', ren: 'Calms redness · irritation', tier: 1 },
    betaglucan: { ko: '베타글루칸', en: 'Beta-glucan', rko: '속수분 · 진정', ren: 'Inner hydration · calms', tier: 1 },
    ha: { ko: '히알루론산', en: 'Hyaluronic acid', rko: '속수분 채우기', ren: 'Draws in water', tier: 2 },
    glycerin: { ko: '글리세린', en: 'Glycerin', rko: '수분 끌어당기기', ren: 'Humectant hydration', tier: 2 },
    squalane: { ko: '스쿠알란', en: 'Squalane', rko: '수분 잠금 · 밀폐', ren: 'Seals in moisture', tier: 2 },
    sunscreen: { ko: '선크림 SPF50+', en: 'Sunscreen SPF 50+', rko: '자외선 차단', ren: 'UV protection', tier: 3 }
  };

  /* 2026-12-21 사용자 요청 — 통합 루틴 각 줄의 「자세히 보기」 추천 제품.
     새 제품·링크·가격을 지어내지 않고 data.js에 이미 검증돼 붙어 있는 자료만 씁니다.
     · prods 토큰이 SHOP_LINKS id면 그 제품(쿠팡·올리브영 oy.run·네이버 / 영어판 아마존)
     · `otc:<id>`면 OINTMENTS의 약국 일반의약품 — 기존 앱 규칙대로 쇼핑 링크는 붙이지 않고
       성분·때·쓰는 법·주의만 보여 줍니다.
     · `alt-bright`는 링크가 아직 없는 4-부틸레조시놀 줄에서 같은 목적의 색소 세럼을 대신 보여 줍니다. */
  var COMBO_KEY_SHOP = {
    salicylic: 'bha', pha: 'pha-toner', aha: 'aha-toner',
    vitaminc: 'vitaminc', niacinamide: 'niacinamide', tranexamic: 'tranexamic',
    arbutin: 'alpha-arbutin', kojic: 'kojic-acid', glutathione: 'glutathione',
    retinoid: 'bakuchiol', peptide: 'peptide', antioxidant: 'vitamin-e',
    ceramide: 'ceramide', panthenol: 'panthenol', madecassoside: 'madecassoside',
    betaglucan: 'betaglucan', ha: 'ha-serum', glycerin: 'glycerin-serum',
    squalane: 'squalane', sunscreen: 'sun-cream'
  };
  /* 약국 연고 — 언어별 OINTMENTS id. 영어판엔 이부프로펜피코놀 연고가 없어 bpo로 맞춥니다 */
  var COMBO_OINT = {
    ko: { bpo: 'patima', nsaid: 'acnon', azelaic: 'azelia', hydroquinone: 'melatoning', patch: 'patch' },
    en: { bpo: 'bpo', nsaid: 'bpo', azelaic: 'azelaic', hydroquinone: 'hydroquinone', patch: 'patch' }
  };
  var COMBO_BRIGHT_ALT = ['tranexamic', 'alpha-arbutin', 'niacinamide'];

  /* ---------------- 2026-12-23 성분 적합성 랭킹 («적합성 랭킹으로 순위 매겨서 넣어줘. 다른 곳도») ----------------
     단계별 추천 박스(「이 단계 추천 제품」 · 「이 단계 고민 추천」)와 3제품 비교 카드에 제품이 2개 이상이면
     가격순이 아니라 그 고민·단계에 맞는 **성분 적합도** 순으로 정렬하고, 각 제품 카드에 `1위`·`2위`… 배지와
     한 줄 이유를 붙입니다. 값은 [제품 id, 한국어 이유, English reason] 이며 배열 순서가 곧 순위입니다.
     프로필에 없는 제품(고민별 대표 제품 등)은 FIT_STEP_FALLBACK[단계]의 기본 순서로 이어 붙이고, 이유는
     그 제품의 `feel`을 씁니다. */
  var FIT_PROFILES = {
    /* ── 1. 세안 · 클렌징 ── */
    'cl-dry': [
      ['cleanser-dmt', '무향·15성분 초미니멀 아미노산계', 'Fragrance-free · 15-ingredient amino-acid gel'],
      ['cleanser-toleriane', '무향·8성분 초저자극 노린스', 'Fragrance-free · 8-ingredient no-rinse lotion'],
      ['cleanser-avene', '무향 노린스 · 온천수 진정', 'Fragrance-free no-rinse · thermal water'],
      ['cleanser-cerave-hyd', '세라마이드 3종 장벽 보습', '3 ceramides · barrier hydration'],
      ['cleanser-estra', '무향 약산성 폼 · 진정', 'Fragrance-free low-pH foam'],
      ['cleanser-dry', '밀크 타입 순한 클렌저', 'Gentle milk cleanser'],
      ['micellar', '노린스 1차 미셀라 워터', 'No-rinse micellar water'],
      ['cleanser-acne', '약산성 젤 폼 · 피지 세정', 'Low-pH gel foam · oil control']
    ],
    'cl-dry-acne': [
      ['cleanser-dmt', '무향·15성분 초미니멀 아미노산계', 'Fragrance-free · 15-ingredient amino-acid gel'],
      ['cleanser-estra', '무향 약산성 폼 · 진정', 'Fragrance-free low-pH foam'],
      ['cleanser-cerave-hyd', '세라마이드 3종 장벽 보습', '3 ceramides · barrier hydration'],
      ['cleanser-toleriane', '무향·8성분 초저자극 노린스', 'Fragrance-free · 8-ingredient no-rinse lotion'],
      ['cleanser-avene', '무향 노린스 · 온천수 진정', 'Fragrance-free no-rinse · thermal water'],
      ['cleanser-beplain', '녹두 약산성 폼 · 피지 정돈', 'Mung bean low-pH foam'],
      ['cleanser-acne', '약산성 젤 폼 · 피지 세정', 'Low-pH gel foam · oil control'],
      ['cleanser-dry', '밀크 타입 순한 클렌저', 'Gentle milk cleanser'],
      ['micellar', '노린스 1차 미셀라 워터', 'No-rinse micellar water'],
      ['cleansing-oil-beplain', '무향 녹두 오일 · 건조+트러블 1차 세안', 'Fragrance-free mung bean oil · dry + acne first cleanse']
    ],
    'cl-oily': [
      ['cleanser-beplain', '녹두 약산성 폼 · 피지 정돈', 'Mung bean low-pH foam'],
      ['cleanser-acne', '약산성 젤 폼 · 피지 세정', 'Low-pH gel foam · oil control'],
      ['cleanser-estra', '무향 약산성 폼 · 진정', 'Fragrance-free low-pH foam'],
      ['cleanser-dry', '밀크 타입 순한 클렌저', 'Gentle milk cleanser'],
      /* 2026-12-25 신규 클렌징 오일·밤 4종 — 무향 순한 오일부터, 향료·에센셜오일 든 제품은 뒤로 */
      ['cleansing-oil-beplain', '무향 녹두 오일 · 1차 세안', 'Fragrance-free mung bean oil · first cleanse'],
      ['cleansing-balm-banila', '클렌징 밤 · 진한 선크림·피지 녹이기', 'Cleansing balm · melts sunscreen & oil'],
      ['cleansing-oil-anua', '어성초 오일 · 향료 6번째 주의', 'Heartleaf cleansing oil · fragrance 6th'],
      ['cleansing-oil-manyo', '식물성 오일 16종 · 향 성분 주의', '16 plant oils · fragrance allergens']
    ],
    /* ── 2. 토너 · 첫 수분 ── */
    'tn-hyd': [
      ['butylene-glycol', '부틸렌글라이콜 수분 · 500ml 대용량', 'Butylene glycol · 500 ml'],
      ['toner-torriden-ha', '저분자 히알루론산 5종 + 판테놀', '5 low-molecular HA + panthenol'],
      ['toner-bringgreen-hyd', '판테놀·베타글루칸 진정 수분', 'Panthenol · beta-glucan'],
      ['toner-dokdo', '부틸렌글라이콜 수분 · 500ml 대용량', 'Butylene glycol · 500 ml'],
      ['toner-isntree-ha', '히알루론산 5종 수분 토너', '5 hyaluronic acids'],
      ['toner-haru-hyalu', '흑미 히알루론산 · 무향·무알코올', 'Black rice HA · fragrance-free']
    ],
    'tn-soothe': [
      ['toner-anua-heartleaf', '어성초 77% 진정·수분', 'Heartleaf 77% · soothing'],
      ['toner-numbuzin-toner', '약모밀·병풀·감초 진정', 'Heartleaf · centella · licorice'],
      ['toner-skin1004-centella', '병풀 토닝 · 진정', 'Centella toning'],
      ['toner-etude-soonjung', 'pH 5.5 무향 진정 토너', 'pH 5.5 · fragrance-free'],
      ['toner-skin1004-toning', '병풀 토닝 · 진정', 'Centella toning']
    ],
    'tn-soothe-follic': [
      ['toner-anua-heartleaf', '어성초 77% 진정·수분', 'Heartleaf 77% · soothing'],
      ['toner-skin1004-centella', '병풀 토닝 · 진정', 'Centella toning'],
      ['toner-bringgreen-hyd', '판테놀·베타글루칸 진정 수분', 'Panthenol · beta-glucan'],
      ['toner-etude-soonjung', 'pH 5.5 무향 진정 토너', 'pH 5.5 · fragrance-free'],
      ['toner-skin1004-toning', '병풀 토닝 · 진정', 'Centella toning']
    ],
    'tn-oily': [
      ['toner-bringgreen-teatree', '티트리 5번째·판테놀 8번째 진정', 'Tea tree 5th · panthenol 8th'],
      ['toner-innisfree-bha', '비자 BHA 약산성 결 정돈', 'Bija BHA low-pH toner'],
      ['toner-cosrx-ahabha', 'AHA+BHA 가벼운 각질 토너', 'AHA/BHA clarifying toner'],
      ['toner-somebymi', 'AHA·BHA·PHA 매일 각질 토너', 'AHA·BHA·PHA daily clarifying toner'],
      ['toner-paulas-bha', 'BHA 2% 각질·모공 집중', '2% BHA · pores']
    ],
    'tn-acid': [
      ['pha-toner', 'PHA(글루코노락톤) 순하게 각질 정돈', 'PHA (gluconolactone) · gentle flakes'],
      ['aha-toner', 'AHA(글라이콜릭) 각질 녹여 결 정돈', 'AHA (glycolic) · smooths texture'],
      ['bha', 'BHA(살리실산 0.5%) 모공 속 피지', 'BHA 2% · pores and oil']
    ],
    /* ── 3. 세럼 · 집중 케어 ── */
    'se-base-hyd': [
      /* 영어판 ha-serum 상품은 The Ordinary HA 2% + B5 — 한국어판(웰라쥬 7종) 수치를 쓰면 안 됩니다 */
      ['ha-serum', '히알루론산 7종 + 아데노신', 'Hyaluronic acid 2% + B5'],
      ['betaglucan', '베타글루칸 보습·진정', 'Beta-glucan · soothing moisture']
    ],
    'se-base-soothe': [
      /* 영어판 madecassoside 상품은 SKIN1004 병풀 앰플 — 병풀 함량이 공개되지 않아 한국어판 닥터지(40.4%) 수치를 쓰면 안 됩니다 */
      ['madecassoside', '병풀 40.4% 진정 크림', 'Light centella · calming ampoule'],
      ['panthenol', '판테놀+마데카소사이드 재생', 'Panthenol + madecassoside repair']
    ],
    'se-base-soothe-dry': [
      ['ha-serum', '히알루론산 7종 + 판테놀', 'Hyaluronic acid 2% + B5'],
      ['panthenol', '판테놀+마데카소사이드 재생', 'Panthenol + madecassoside repair'],
      ['betaglucan', '베타글루칸 보습·진정', 'Beta-glucan · soothing moisture']
    ],
    'se-vitaminc': [
      ['vitaminc', '비타민C 23% 고함량', '23% vitamin C serum'],
      ['vitamin-e', '비타민E 항산화', 'Vitamin E antioxidant'],
      ['ferulic', '비타민C·E 항산화 시너지', 'C + E ferulic antioxidant']
    ],
    'se-bright': [
      ['niacinamide', '피지·모공·색소 고함량 무향', 'High-strength oil & mark serum'],
      ['tranexamic', '기미·자국 집중 세럼', 'Focused on dark spots'],
      ['alpha-arbutin', '알부틴 잡티 톤 세럼', 'Arbutin for uneven tone'],
      ['kojic-acid', '코직애씨드 톤 세럼', 'Kojic acid tone serum'],
      ['glutathione', '글루타치온 톤 앰플', 'Glutathione brightening ampoule']
    ],
    'se-bakuchiol': [
      ['bakuchiol', '바쿠치올 5% 순한 탄력', '5% bakuchiol · gentle firming'],
      ['retinol', '레티놀 시카 · 모공 흔적', 'Retinol 0.3% emulsion · texture and lines']
    ],
    'se-peptide': [
      ['peptide', '펩타이드 탄력·결', 'Peptide · firmness'],
      ['serum-medicube-pdrn', 'PDRN 1.03%·나이아신·아데노신 · 펩타이드 5종은 1ppm 소량', 'PDRN 1.03% · niacinamide · adenosine · peptides 1ppm each'],
      ['adenosine', '아데노신 주름 기능성', 'Adenosine · fine lines']
    ],
    'se-antiox': [
      ['vitamin-e', '비타민E 항산화', 'Vitamin E antioxidant'],
      ['coq10', '코엔자임 Q10 노화 방어', 'Coenzyme Q10 · aging defence'],
      ['resveratrol', '레스베라트롤 산화 방어', 'Resveratrol antioxidant']
    ],
    'se-default': [
      ['ha-serum', '히알루론산 7종 + 판테놀', 'Hyaluronic acid 2% + B5'],
      ['panthenol', '판테놀+마데카소사이드 재생', 'Panthenol + madecassoside repair']
    ],
    /* ── 4. 크림 · 보습·장벽 ── */
    'cr-dry-acne': [
      ['gel-cream', '논코메도제닉 젤크림 · 가벼움', 'Non-comedogenic gel cream'],
      ['ceramide', '세라마이드 장벽 크림', 'Ceramide barrier cream'],
      ['cholesterol', '콜레스테롤 지질 균형', 'Cholesterol lipid balance']
    ],
    'cr-dry-barrier': [
      ['ceramide', '세라마이드 장벽 크림 · 대용량', 'Ceramide barrier cream · large size'],
      ['cholesterol', '콜레스테롤 지질 균형', 'Cholesterol lipid balance'],
      ['fatty-acids', '리놀레산 로즈힙 오일', 'Linoleic rosehip oil']
    ],
    'cr-oily': [
      ['gel-cream', '오일 없는 가벼운 젤크림', 'Light oil-free gel cream'],
      ['panthenol', '판테놀·마데카소사이드 재생', 'Panthenol + madecassoside repair'],
      ['ceramide', '세라마이드 장벽 크림', 'Ceramide barrier cream']
    ],
    'cr-soothe': [
      /* 영어판 madecassoside 상품은 SKIN1004 병풀 앰플 — 병풀 함량이 공개되지 않아 한국어판 닥터지(40.4%) 수치를 쓰면 안 됩니다 */
      ['madecassoside', '병풀 40.4% 진정 크림', 'Light centella · calming ampoule'],
      ['panthenol', '판테놀·마데카소사이드 재생', 'Panthenol + madecassoside repair'],
      ['soothing', '무향 저자극 수딩 크림', 'Fragrance-free soothing cream']
    ],
    'cr-default': [
      ['panthenol', '판테놀·마데카소사이드 재생', 'Panthenol + madecassoside repair'],
      ['ceramide', '세라마이드 장벽 크림', 'Ceramide barrier cream'],
      ['soothing', '무향 저자극 수딩 크림', 'Fragrance-free soothing cream']
    ],
    /* ── 5. 마무리 · 선크림 / 연고 ── */
    'fn-sun': [
      /* 2026-12-25 신규 선크림 5종 + 독도 선크림 — 무향·무기자차부터, 향료 있거나 혼합자차인 제품은 뒤로 */
      ['sun-drg-greenmild', '무향·무에탄올 · 징크 주 필터+보조 필터 · 병풀·엑토인', 'Fragrance-free · zinc main + booster filter · centella · ectoin'],
      ['sun-avene-mineral', '100% 무기·무향 · 온천수 톤업', '100% mineral · fragrance-free · toning'],
      ['sun-dermab-mild', '무향 저가 · 징크 무기자차+보조 필터', 'Fragrance-free low-cost · zinc + booster filter'],
      ['sun-cream', '무향·무에탄올 수분 유기자차 · 매일', 'Chemical SPF 60 milk · light finish · contains alcohol denat.'],
      ['sun-skin1004-waterfit', '무향 유기자차 4필터 · 나이아신·병풀', 'Fragrance-free 4-filter chemical · niacinamide · centella'],
      ['sun-cellfusion-laser', '혼합자차 · 향료 있음', 'Hybrid filters · contains fragrance']
    ],
    'fn-patch': [
      ['patch', '진물 흡수 하이드로콜로이드', 'Hydrocolloid spot patch']
    ],
    'fn-squalane': [
      ['squalane', '가벼운 스쿠알란 오일', 'Light squalane oil']
    ]
  };
  /* 프로필에 없는 제품(예: 고민별 대표 제품)을 이어 붙이는 단계별 기본 순서 */
  var FIT_STEP_FALLBACK = {
    1: ['cleanser-dmt', 'cleanser-toleriane', 'cleanser-avene', 'cleanser-cerave-hyd', 'cleanser-estra',
      'cleanser-dry', 'micellar', 'cleanser-beplain', 'cleanser-acne', 'cleansing-oil', 'shave-gel', 'bha',
      'cleansing-oil-beplain', 'cleansing-balm-banila', 'cleansing-oil-anua', 'cleansing-oil-manyo', 'cleansing-milk-makeprem'],
    2: ['toner-anua-heartleaf', 'toner-numbuzin-toner', 'toner-skin1004-centella', 'butylene-glycol',
      'toner-torriden-ha', 'toner-bringgreen-hyd', 'toner-dokdo', 'toner-isntree-ha', 'toner-haru-hyalu',
      'toner-etude-soonjung', 'toner-skin1004-toning', 'toner-bringgreen-teatree', 'toner-innisfree-bha',
      'toner-cosrx-ahabha', 'toner-somebymi', 'toner-paulas-bha', 'toner-aestura-capsule',
      'toner-laneige-creamskin', 'toner-illiyoon-skin', 'toner-cerave-hydrating', 'toner-pyunkangyul',
      'toner-exfol-pha', 'toner-exfol-aha', 'toner-exfol-bha', 'pha-toner', 'aha-toner', 'lha-pad', 'bha'],
    3: ['ha-serum', 'madecassoside', 'panthenol', 'niacinamide', 'tranexamic', 'alpha-arbutin', 'vitaminc',
      'betaglucan', 'bakuchiol', 'retinol', 'peptide', 'adenosine', 'vitamin-e', 'ferulic', 'coq10',
      'resveratrol', 'kojic-acid', 'glutathione', 'azelaic', 'soothing', 'glycerin-serum', 'aloe',
      'serum-medicube-pdrn', 'serum-nanorecipe-panthenol', 'serum-sidmool-ectoin'],
    4: ['ceramide', 'panthenol', 'gel-cream', 'madecassoside', 'cholesterol', 'fatty-acids', 'squalane',
      'soothing', 'egf-cream', 'allantoin'],
    5: ['sun-cream', 'sun-drg-greenmild', 'sun-avene-mineral', 'sun-dermab-mild', 'sun-cellfusion-laser',
      'sun-skin1004-waterfit', 'patch', 'squalane']
  };

  var FIT_INDEX = null;
  function fitProfile(name) {
    if (!FIT_INDEX) {
      FIT_INDEX = {};
      for (var k in FIT_PROFILES) {
        if (!Object.prototype.hasOwnProperty.call(FIT_PROFILES, k)) continue;
        var order = [], why = {}, arr = FIT_PROFILES[k];
        for (var i = 0; i < arr.length; i++) {
          order.push(arr[i][0]);
          why[arr[i][0]] = { ko: arr[i][1], en: arr[i][2] };
        }
        FIT_INDEX[k] = { order: order, why: why };
      }
    }
    return name ? (FIT_INDEX[name] || null) : null;
  }

  /* 한 제품의 한 줄 적합 이유 — 프로필에 있으면 그 이유, 없으면 제품의 `feel` */
  function fitWhy(profileName, id, stepN) {
    var p = fitProfile(profileName);
    if (p && p.why[id]) return LANG === 'en' ? p.why[id].en : p.why[id].ko;
    var l = shopById(id);
    if (!l) return '';
    return l.feel || l.ing || '';
  }

  /* 제품 id 배열을 프로필 순서 → 단계 기본 순서로 안정 정렬합니다 */
  function fitRankIds(list, profileName, stepN) {
    if (!list || list.length < 2) return (list || []).slice();
    var p = fitProfile(profileName), fb = FIT_STEP_FALLBACK[Number(stepN) || 0] || [], idx = {}, i;
    if (p) for (i = 0; i < p.order.length; i++) if (idx[p.order[i]] === undefined) idx[p.order[i]] = i;
    var base = p ? p.order.length : 0;
    for (i = 0; i < fb.length; i++) if (idx[fb[i]] === undefined) idx[fb[i]] = base + i;
    var pos = {};
    for (i = 0; i < list.length; i++) pos[list[i]] = i;
    return list.slice().sort(function (a, b) {
      var ia = idx[a] === undefined ? 9e9 : idx[a], ib = idx[b] === undefined ? 9e9 : idx[b];
      if (ia !== ib) return ia - ib;
      return pos[a] - pos[b];
    });
  }

  /* 적합도 순위 배지 — KO `1위`, EN `Rank #1` */
  function fitBadge(i) {
    var n = i + 1, cls = n <= 3 ? String(n) : 'n';
    return '<span class="fit-rank fit-' + cls + '">' + esc(LANG === 'en' ? 'Rank #' + n : n + '위') + '</span>';
  }

  /* 배지 + 한 줄 이유 */
  function fitRowHtml(i, why) {
    return '<p class="fit-row">' + fitBadge(i) +
      (why ? '<span class="fit-why">' + esc(why) + '</span>' : '') + '</p>';
  }

  /* 박스 제목 옆에 붙는 작은 안내 — 순서가 가격이 아니라 성분 적합도라는 것 */
  function fitNoteHtml() {
    return '<span class="fit-note">' + esc(comboPick('성분 적합도 순', 'in order of ingredient fit')) + '</span>';
  }

  function comboOintById(id) {
    for (var i = 0; i < OINTMENTS.length; i++) if (OINTMENTS[i].id === id) return OINTMENTS[i];
    return null;
  }

  function comboOtcId(act) {
    var m = COMBO_OINT[LANG === 'en' ? 'en' : 'ko'];
    return m[act] || '';
  }

  function comboKeyShops(keys) {
    var out = [], i, id;
    for (i = 0; i < (keys || []).length; i++) {
      id = COMBO_KEY_SHOP[keys[i]];
      if (id && out.indexOf(id) === -1) out.push(id);
    }
    return out;
  }

  /* 실제로 그릴 수 있는 토큰만 남기고 최대 lim개(기본 3개) 제품으로 맞춥니다.
     2026-12-23 — 1단계 세안제는 민감·건조 세안제 8종을 함께 순위로 보여 주도록 더 큰 lim를 넘깁니다. */
  function comboFitProds(list, lim) {
    lim = lim || 3;
    var out = [], n = 0, i, j, tok, rem;
    for (i = 0; i < (list || []).length && n < lim; i++) {
      tok = list[i];
      if (!tok) continue;
      if (tok === 'alt-bright') {
        rem = 0;
        for (j = 0; j < COMBO_BRIGHT_ALT.length && n + rem < lim; j++) if (shopById(COMBO_BRIGHT_ALT[j])) rem++;
        if (!rem) continue;
        out.push(tok); n += rem;
        continue;
      }
      if (tok.indexOf('otc:') === 0) {
        if (!comboOintById(tok.slice(4))) continue;
        out.push(tok); n++;
        continue;
      }
      if (!shopById(tok) || out.indexOf(tok) > -1) continue;
      out.push(tok); n++;
    }
    return out;
  }

  /* 색소 세럼 줄 — 키를 제품 id로. 링크 없는 4-부틸레조시놀은 같은 목적 세럼으로 대신합니다 */
  function comboBrightProds(keys) {
    var out = [], alt = false, i, id;
    for (i = 0; i < (keys || []).length; i++) {
      if (keys[i] === 'butylresorcinol') { alt = true; continue; }
      id = COMBO_KEY_SHOP[keys[i]];
      if (id && out.indexOf(id) === -1) out.push(id);
    }
    if (alt) out.push('alt-bright');
    return out;
  }

  /* 약국 연고 줄 — 고른 고민의 `oint`(data.js RESULTS) 가운데 여드름 연고만 추립니다 */
  function comboIsAcneOint(o) {
    return !!(o && /벤조일퍼옥사이드|이부프로펜|아젤라산|benzoyl|ibuprofen|azelaic/i.test(o.ing || ''));
  }

  function comboSpotProds(face) {
    var out = [], seen = {}, i, oid, da, j;
    for (i = 0; i < face.length; i++) {
      oid = face[i] && face[i].oint;
      if (!oid || seen[oid]) continue;
      if (!comboIsAcneOint(comboOintById(oid))) continue;
      seen[oid] = true; out.push('otc:' + oid);
      if (out.length >= 3) break;
    }
    if (!out.length) {
      da = LANG === 'en' ? ['bpo', 'azelaic'] : ['acnon', 'patima'];
      for (j = 0; j < da.length; j++) if (comboOintById(da[j])) out.push('otc:' + da[j]);
    }
    return out;
  }

  function comboOtcCardHtml(o, stepN, ordSel) {
    if (!o) return '';
    var meta = [o.ing, o.when, o.use].filter(function (x) { return !!x; }).join(' · ');
    return '<div class="cp-item cp-otc">' +
      '<div class="cp-otc-top"><span class="cp-otc-k">' + esc(comboPick('약국 · 일반의약품', 'Pharmacy · OTC')) + '</span>' +
      '<b class="cp-otc-name">' + esc(o.name) + '</b></div>' +
      (meta ? '<p class="cp-otc-ing">' + esc(meta) + '</p>' : '') +
      (o.key ? '<p class="cp-otc-key">' + esc(o.key) + '</p>' : '') +
      (o.warn ? '<p class="cp-otc-warn">' + esc(o.warn) + '</p>' : '') +
      (stepN ? ordPickToggleHtml(stepN, 'o:' + o.id, ordSel) : '') +
      '</div>';
  }

  /* 줄 하나의 추천 제품 패널 — 링크 제품 + 약국 연고.
     2026-12-23 — 링크 제품이 2개 이상이면 그 줄의 `fit` 프로필(성분 적합도) 순으로 정렬하고
     1위·2위… 배지와 한 줄 이유를 붙입니다. 약국 연고는 순위 대상이 아니며 제품 뒤에 둡니다. */
  function comboProdsHtml(ln, stepN, cmpSeen, cmpSkip, ordSel) {
    cmpSeen = cmpSeen || {};
    cmpSkip = cmpSkip || {};
    var prods = (ln && ln.prods) ? ln.prods : comboKeyShops(ln && ln.keys);
    if (!prods || !prods.length) return '';
    var i, j, tok, l, o, otcN = 0, seen = {};
    var shopIds = [], otcToks = [], altOn = false, altNote = '';
    for (i = 0; i < prods.length; i++) {
      tok = prods[i];
      if (!tok) continue;
      if (tok === 'alt-bright') { altOn = true; continue; }
      if (tok.indexOf('otc:') === 0) { otcToks.push(tok); continue; }
      if (shopById(tok) && shopIds.indexOf(tok) === -1) shopIds.push(tok);
    }
    if (altOn) {
      altNote = '<p class="cp-note">' + esc(comboPick(
        '4-부틸레조시놀 제품 링크는 아직 없어요. 같은 색소 케어 세럼을 대신 보여 드려요.',
        'No product link for 4-butylresorcinol yet — here are serums for the same pigment-care goal.')) + '</p>';
      for (j = 0; j < COMBO_BRIGHT_ALT.length && shopIds.length < 3; j++) {
        l = shopById(COMBO_BRIGHT_ALT[j]);
        if (!l || shopIds.indexOf(l.id) > -1) continue;
        shopIds.push(l.id);
      }
    }
    var sorted = fitRankIds(shopIds, ln && ln.fit, stepN);
    var ranked = sorted.length >= 2;
    var items = '';
    for (i = 0; i < sorted.length; i++) {
      l = shopById(sorted[i]);
      if (!l || seen[l.id]) continue;
      seen[l.id] = true;
      /* 2026-12-25 — 비교 카드(cmp)가 있는 제품은 같은 카드를 한 번만 접어서 붙입니다 (신규 선크림 6종·클렌징 5종 등).
         고민 추천 박스에 같은 비교 키가 이미 나오면(cmpSkip) 이 패널에서는 건너뜁니다. */
      var moreCmp = '';
      if (l.cmp && !cmpSeen[l.cmp] && !cmpSkip[l.cmp]) { cmpSeen[l.cmp] = true; moreCmp = prcMoreHtml(l); }
      items += '<div class="cp-item' + (ordSel && ordSel[String(stepN)] && ordSel[String(stepN)]['p:' + l.id] ? ' picked' : '') + '">' +
        (ranked ? fitRowHtml(i, fitWhy(ln && ln.fit, sorted[i], stepN)) : '') +
        shopAnchorShort(l) + shopDescHtml(l) + ordPickToggleHtml(stepN, 'p:' + l.id, ordSel) + moreCmp + '</div>';
    }
    for (i = 0; i < otcToks.length; i++) {
      o = comboOintById(otcToks[i].slice(4));
      if (!o) continue;
      items += comboOtcCardHtml(o, stepN, ordSel);
      otcN++;
    }
    if (!items) return '';
    /* 2026-12-23 — 극민감·붉은기 랭킹에서 에센셜오일 든 클렌저를 뺀 이유를 숨기지 않고 적어 둡니다 */
    var eoNote = (ln && (ln.fit === 'cl-dry' || ln.fit === 'cl-dry-acne'))
      ? '<p class="cp-note cp-eo-note">' + esc(comboPick(
        '독도 클렌저·독도 밀크·메이크프렘 클렌징 밀크는 캐모마일·베르가못·로즈마리 같은 에센셜 오일이 들어 있어 극민감·붉은기 순위에서는 뺐어요.',
        'Dokdo Cleanser, Dokdo Milk and Make P:rem Cleansing Milk contain essential oils (chamomile, bergamot, rosemary), so they are left out of the ultra-sensitive redness ranking.')) + '</p>'
      : '';
    return '<div class="combo-prods">' +
      '<p class="cp-head">' + esc(comboPick('이 단계 추천 제품', 'Recommended for this step')) +
      (ranked ? fitNoteHtml() : '') +
      (otcN ? '<span class="cp-otc-note">' + esc(comboPick('약국 일반의약품은 쇼핑 링크를 붙이지 않아요', 'OTC medicines have no shopping link')) + '</span>' : '') +
      '</p>' + altNote + items + eoNote + '</div>';
  }

  /* 복합 고민 통합 루틴의 단계별 추천 제품(「자세히 보기」 패널)에 실제로 그려지는 SHOP_LINKS id.
     2026-12-23 — 아래 `고민별 추천` 의 시너지 기본 기초가 위 통합 루틴과 같은 제품을 또 보여 주지
     않도록, comboProdsHtml 과 같은 규칙(줄마다 최대 3개 · alt-bright 확장 · 약국 연고는 링크 없음)으로
     그려지는 제품 id 만 추립니다. */
  function comboShownShopIds(list) {
    var co = comboRoutine(list), out = [], seen = {}, i, j, s, l, ln, prods, count, tok, lk, rem, pp;
    if (!co) return out;
    function add(id) {
      if (!id || seen[id]) return false;
      seen[id] = true; out.push(id); return true;
    }
    for (s = 0; s < co.steps.length; s++) {
      /* 2026-12-23 — 단계 안 「고민별 추천」 제품(고민의 shopIds)도 화면에 보이는 제품입니다 */
      pp = co.steps[s].pickProds || [];
      for (i = 0; i < pp.length; i++) add(pp[i].link && pp[i].link.id);
      for (l = 0; l < co.steps[s].lines.length; l++) {
        ln = co.steps[s].lines[l];
        prods = (ln && ln.prods) ? ln.prods : comboKeyShops(ln && ln.keys);
        count = 0;
        for (i = 0; prods && i < prods.length && count < 3; i++) {
          tok = prods[i];
          if (tok === 'alt-bright') {
            rem = 3 - count;
            for (j = 0; j < COMBO_BRIGHT_ALT.length && rem > 0; j++) {
              lk = shopById(COMBO_BRIGHT_ALT[j]);
              if (!lk || !add(lk.id)) continue;
              count++; rem--;
            }
            continue;
          }
          if (tok.indexOf('otc:') === 0) { count++; continue; }
          lk = shopById(tok);
          if (!lk || !add(lk.id)) continue;
          count++;
        }
      }
    }
    return out;
  }

  function comboHighlights(steps) {
    var seen = {}, list = [], i, j, keys;
    for (i = 0; i < steps.length; i++) {
      for (j = 0; j < steps[i].lines.length; j++) {
        keys = steps[i].lines[j].keys || [];
        for (var k = 0; k < keys.length; k++) {
          if (!COMBO_KEYS[keys[k]] || seen[keys[k]] || keys[k] === 'sunscreen') continue;
          seen[keys[k]] = true;
          list.push({ k: keys[k], i: list.length });
        }
      }
    }
    /* 성분이 3개 미만이면 맨 마지막 단계의 자외선 차단을 더해 세 줄을 채웁니다 */
    if (list.length < 3 && !seen.sunscreen) list.push({ k: 'sunscreen', i: list.length });
    if (list.length > 6) {
      var pick = list.slice().sort(function (a, b) {
        var ta = COMBO_KEYS[a.k].tier, tb = COMBO_KEYS[b.k].tier;
        return ta !== tb ? ta - tb : a.i - b.i;
      }).slice(0, 6);
      pick.sort(function (a, b) { return a.i - b.i; });
      list = pick;
    }
    return list.map(function (x) { return x.k; });
  }

  /* BANS의 제품·성분 이름(한·영)을 고민 acts 키로 맞춥니다 */
  function comboBanActs(s) {
    s = String(s || '');
    var out = [];
    function add(a) { if (out.indexOf(a) === -1) out.push(a); }
    if (/AHA/i.test(s)) add('aha');
    if (/BHA/i.test(s)) add('bha');
    if (/레티놀|바쿠치올|레티노이드|retinol|retinoid|bakuchiol/i.test(s)) add('bakuchiol');
    if (/파티마|벤조일|benzoyl|peroxide/i.test(s)) add('bpo');
    if (/멜라토닝|히드로퀴논|hydroquinone/i.test(s)) add('hydroquinone');
    if (/아젤라산|azelaic/i.test(s)) add('azelaic');
    if (/애크린|애크논|이부프로펜|ibuprofen|nsaid/i.test(s)) add('nsaid');
    if (/비타민\s*C|vitamin\s*c|ascorbic/i.test(s)) add('vitaminc');
    if (/각질\s*제거|필링|exfoli/i.test(s)) { add('aha'); add('bha'); add('pha'); }
    return out;
  }

  /* 고른 고민의 act 집합에서 일정 충돌(alt)과 동시 사용 주의(split)를 뽑습니다.
     CONFLICTS의 schedule 규칙과 BANS의 같은 날 겹침을 함께 봅니다. */
  function comboConflictMap(acts) {
    var alt = {}, split = {}, i, k, m, aa, bb, ha, hb;
    for (i = 0; i < CONFLICTS.length; i++) {
      var rule = CONFLICTS[i];
      if (!acts[rule.a]) continue;
      for (k = 0; k < rule.b.length; k++) {
        if (!acts[rule.b[k]]) continue;
        if (rule.kind === 'schedule') { alt[rule.a] = true; alt[rule.b[k]] = true; }
        else { split[rule.a] = true; split[rule.b[k]] = true; }
      }
    }
    if (typeof BANS !== 'undefined' && BANS && BANS.length) {
      for (i = 0; i < BANS.length; i++) {
        aa = comboBanActs(BANS[i].a); bb = comboBanActs(BANS[i].b);
        ha = false; hb = false;
        for (m = 0; m < aa.length; m++) if (acts[aa[m]]) ha = true;
        for (m = 0; m < bb.length; m++) if (acts[bb[m]]) hb = true;
        if (!ha || !hb) continue;
        for (m = 0; m < aa.length; m++) if (acts[aa[m]]) alt[aa[m]] = true;
        for (m = 0; m < bb.length; m++) if (acts[bb[m]]) alt[bb[m]] = true;
      }
    }
    return { alt: alt, split: split };
  }

  function comboRoutine(list) {
    var i, k, q;
    var face = [], facePairs = [];
    for (i = 0; i < list.length; i++) {
      var rr = resultById(list[i].id);
      if (isFaceRoutineResult(rr)) { face.push(rr); facePairs.push(list[i]); }
    }
    if (!face.length) return null;

    var acts = {}, ids = {}, kinds = {}, worse = false, alert = false;
    var concerns = [], seenC = {};
    for (i = 0; i < face.length; i++) {
      var r = face[i], ra = actsOf(r);
      ids[r.id] = true;
      if (r.kind) kinds[r.kind] = true;
      if (r.status === 'worse') worse = true;
      if (r.status === 'alert' || r.id === 'urgent') alert = true;
      var cname = r.short || r.name;
      if (cname && !seenC[cname]) { seenC[cname] = true; concerns.push(cname); }
      for (k = 0; k < ra.length; k++) acts[ra[k]] = true;
    }
    /* 2026-12-23 사용자 요청 — 진료가 먼저인 고민(상태 alert)이 섞여도 통합 루틴을 건너뛰지 않습니다.
       (예: 여드름 올라옴 + 자국·색소 + 모낭염 큰 종기 + 열감) 진료 안내는 위의 RED FLAG·카드가 맡고,
       통합 루틴은 토너 → 세럼 → 크림 → 마무리 순서로 저자극 진정·보습 위주로 계속 보여 줍니다. */
    function hasAct(a) { return !!acts[a]; }
    function anyAct(arr) { for (var x = 0; x < arr.length; x++) if (acts[arr[x]]) return true; return false; }
    function anyId(arr) { for (var x = 0; x < arr.length; x++) if (ids[arr[x]]) return true; return false; }

    /* 모낭염(면도·몸·큰 종기·가려운 좁쌀) — 기존 모낭염 안전 규칙:
       토너 패드·밀키 토너·시트 마스크·무거운 오일을 피하고 진정·저자극 위주로 추천합니다. */
    var follic = anyId(['itch-follicle', 'foll-shave', 'foll-body', 'foll-boil']);

    var dry = !!kinds.hyd || !!kinds.bar ||
      anyId(['dry-watery', 'dry-tight', 'dry-lift', 'dry-red', 'itch-dry', 'flake-dry', 'wrinkle-dry']) ||
      anyAct(['ha', 'glycerin', 'betaglucan', 'sodiumpca', 'trehalose', 'propanediol', 'butyleneglycol', 'occlusive']);
    var oily = !!kinds.ex ||
      anyId(['blackhead', 'red', 'pus', 'mild', 'nodule', 'redness', 'open', 'heat-inflamed',
        'comedo-black', 'comedo-white', 'pore-oily', 'pore-hair', 'pore-hair-shave', 'flake-oil',
        'itch-follicle', 'foll-shave']) ||
      anyAct(['bha', 'bpo', 'nsaid', 'azelaic', 'patch']);
    var acne = anyId(['blackhead', 'red', 'pus', 'mild', 'nodule', 'redness', 'open', 'heat-inflamed',
      'comedo-black', 'comedo-white', 'pore-oily', 'pore-hair', 'pore-hair-shave', 'itch-follicle', 'foll-shave']) ||
      anyAct(['bha', 'bpo', 'nsaid', 'azelaic', 'patch']);
    var soothing = !!kinds.so ||
      anyId(['redness', 'flush', 'barrier', 'burn', 'dry-red', 'heat-sun', 'heat-flush', 'heat-sudden',
        'heat-inflamed', 'cd-face', 'cd-metal', 'cd-hand', 'itch-contact', 'itch-heat', 'itch-dry',
        'itch-follicle', 'nodule', 'foll-shave', 'foll-body', 'pie']) ||
      anyAct(['soothing', 'panthenol']) || (worse && anyAct(['soothing', 'barrier', 'panthenol']));
    if (follic) soothing = true;
    /* 장벽 손상은 그 결과 자체가 진정·장벽 계열이면서 worse(심함)일 때만 — 다른 고민의 act가 섞여
       과하게 보류 배지가 붙지 않게 합니다 */
    var barrierBroken = anyId(['barrier', 'burn', 'dry-red', 'itch-contact', 'itch-dry', 'itch-heat',
      'cd-face', 'cd-metal', 'cd-hand', 'foll-shave', 'nodule']);
    if (!barrierBroken) {
      for (i = 0; i < face.length; i++) {
        var bfr = face[i], bfActs = actsOf(bfr);
        if (bfr.status === 'worse' && (bfActs.indexOf('soothing') > -1 || bfActs.indexOf('barrier') > -1 || bfActs.indexOf('panthenol') > -1)) {
          barrierBroken = true; break;
        }
      }
    }
    var bright = !!kinds.bri || anyId(['pie', 'mark', 'scar-raised']) ||
      anyAct(['hydroquinone', 'vitaminc', 'tranexamic', 'arbutin', 'kojic', 'glutathione', 'butylresorcinol']);
    var retinoid = !!kinds.wr || anyId(['wrinkle-dry', 'wrinkle-lift', 'pore-loose', 'dry-lift']) ||
      anyAct(['bakuchiol', 'peptide', 'adenosine']);
    var exfol = !!kinds.ex || anyId(['flake-oil', 'flake-dry', 'flake-dull', 'comedo-black', 'comedo-white', 'pore-hair']) ||
      anyAct(['aha', 'bha', 'pha']);
    var oint = anyAct(['bpo', 'nsaid', 'azelaic', 'patch']);
    var spot = oint || anyId(['red', 'pus', 'open', 'heat-inflamed', 'nodule', 'redness']);
    var antioxidant = !!kinds.ao || anyAct(['q10', 'resveratrol', 'astaxanthin', 'vitamine']);
    var veryDry = anyId(['dry-tight', 'barrier-squalane', 'barrier-shea', 'barrier-petrolatum', 'barrier-mineraloil']) ||
      anyAct(['occlusive']);
    var conflict = comboConflictMap(acts);
    var BT = COMBO_BADGE_T[LANG === 'en' ? 'en' : 'ko'];
    function badge(kk) { return { k: kk, t: BT[kk] }; }
    function txtBadge(kk, t) { return { k: kk, t: t }; }
    function actBadges(actKey, baseKinds) {
      var out = [], x;
      /* 진정 우선 보류면 시간 배지 대신 보류 배지만 — '아침'과 '보류'가 함께 붙어 헷갈리지 않게 */
      if (barrierBroken && /^(bha|aha|pha|bakuchiol|vitaminc|hydroquinone|bpo|nsaid|azelaic)$/.test(actKey)) {
        return [badge('hold')];
      }
      if (baseKinds) for (x = 0; x < baseKinds.length; x++) out.push(badge(baseKinds[x]));
      if (conflict.split[actKey]) out.push(badge('split'));
      if (conflict.alt[actKey]) out.push(badge('alt'));
      return out;
    }

    var steps = [];

    /* ---------- 1. 세안 ---------- */
    var washRes = null;
    for (i = 0; i < face.length; i++) if (face[i].kind === 'wash') { washRes = face[i]; break; }
    var drySens = dry || barrierBroken || soothing;
    var l1 = { combo: '', why: '', eff: '', badges: [], keys: [], prods: [], fit: '' };
    if (drySens && acne) {
      l1.combo = comboPick('약산성 아미노산 클렌저 (밀크·젤)', 'Low-pH amino-acid cleanser (milk or gel)');
      l1.why = comboPick('건조·장벽은 지키고 피지는 부드럽게 씻어내요', 'Protects the dry barrier while rinsing oil gently');
      l1.eff = comboPick('건조·장벽 보호 · 피지 부드럽게 세정', 'Protects the dry barrier · gently melts oil');
      l1.badges = [txtBadge('am', comboPick('아침 미온수', 'AM water only')),
        txtBadge('pm', comboPick('저녁 약산성 클렌저', 'PM low-pH cleanser'))];
      l1.fit = 'cl-dry-acne';
      l1.prods = ['cleanser-dmt', 'cleanser-estra', 'cleanser-cerave-hyd', 'cleanser-toleriane', 'cleanser-avene',
        'cleanser-beplain', 'cleanser-acne', 'cleanser-dry', 'micellar',
        'cleansing-oil-beplain'];
    } else if (acne || oily) {
      l1.combo = comboPick('약산성 젤 클렌저 (+ 살리실산 0.5% 주 2~3회)', 'Low-pH gel cleanser (+ 0.5% salicylic, 2–3× a week)');
      l1.why = comboPick('피지·각질은 녹이고 피부 산도는 지켜요', 'Melts oil and dead skin without stripping the acid mantle');
      l1.eff = comboPick('피지·각질 세정 · 약산성 pH 지키기', 'Clears oil and flakes · keeps the acid mantle');
      l1.badges = [txtBadge('am', comboPick('아침 미온수', 'AM water only')),
        txtBadge('pm', comboPick('저녁 젤 클렌저', 'PM gel cleanser'))];
      l1.keys = ['salicylic'];
      l1.fit = 'cl-oily';
      /* 2026-12-25 — 신규 클렌징 오일·밤 4종을 1차 세안 선택지로 함께 둡니다 */
      l1.prods = ['cleanser-beplain', 'cleanser-acne', 'cleanser-estra', 'cleanser-dry',
        'cleansing-oil-beplain', 'cleansing-balm-banila', 'cleansing-oil-anua', 'cleansing-oil-manyo'];
    } else if (drySens) {
      l1.combo = comboPick('약산성 밀크·크림 클렌저 (무향)', 'Low-pH milk or cream cleanser (fragrance-free)');
      l1.why = comboPick('피지막을 남겨 세안 뒤 당김을 줄여요', 'Leaves the skin’s oil film intact so it does not feel tight after washing');
      l1.eff = comboPick('피지막 보존 · 세안 후 당김 완화', 'Keeps the oil film · less tightness after washing');
      l1.badges = [txtBadge('am', comboPick('아침 미온수', 'AM water only')),
        txtBadge('pm', comboPick('저녁 약산성 클렌저', 'PM low-pH cleanser'))];
      l1.fit = 'cl-dry';
      /* 2026-12-23 — 민감·건조·붉은기 세안제 4종(피지오겔 DMT · 라로슈포제 똘러리앙 더모 · 아벤느 똘레랑스 ·
         세라비 하이드레이팅)을 기존 3종(세타필 · 에스트라 · 바이오더마)과 함께 두고 적합도 순으로 정렬합니다. */
      l1.prods = ['cleanser-dmt', 'cleanser-toleriane', 'cleanser-avene', 'cleanser-cerave-hyd',
        'cleanser-estra', 'cleanser-dry', 'micellar', 'cleanser-acne'];
    } else {
      l1.combo = comboPick('약산성 젤 클렌저', 'Low-pH gel cleanser');
      l1.why = comboPick('자극 없이 가볍게 씻어요', 'A gentle, low-irritation wash');
      l1.eff = comboPick('자극 없이 가볍게 세정', 'A gentle, low-irritation cleanse');
      l1.badges = [badge('both')];
      l1.fit = 'cl-oily';
      l1.prods = ['cleanser-beplain', 'cleanser-acne', 'cleanser-estra', 'cleanser-dry',
        'cleansing-oil-beplain', 'cleansing-balm-banila', 'cleansing-oil-anua', 'cleansing-oil-manyo'];
    }
    if (washRes) {
      if (washRes.ing) l1.combo = washRes.ing;
      if (washRes.ingNote) l1.why = washRes.ingNote;
      if (washRes.effect) l1.eff = washRes.effect;
      l1.keys = [];
      l1.prods = (washRes.shopIds || []).slice();
    }
    /* 2026-12-23 사용자 요청 — 통합 루틴을 다시 `1. 세안 → 2. 토너 → 3. 세럼 → 4. 크림 → 5. 마무리`
       5단계로 되돌리고, 맨 위 세안 팁 한 줄 대신 1단계로 정식 편입합니다(단일 고민도 같은 5단계). */
    steps.push({ n: '1', title: comboPick('세안 · 클렌징', 'Cleanser · gentle wash'), lines: [l1], fit: l1.fit });

    /* ---------- 2. 토너 · 첫 수분 ---------- */
    var acidAct = hasAct('pha') ? 'pha' : (hasAct('bha') ? 'bha' : (hasAct('aha') ? 'aha' : ''));
    var acidOk = !!acidAct && oily && !barrierBroken && !oint && !follic;
    var acidName = acidAct === 'pha' ? comboPick('PHA(글루코노락톤) 토너', 'PHA (gluconolactone) toner')
      : acidAct === 'aha' ? comboPick('AHA(글라이콜릭) 토너', 'AHA (glycolic) toner')
      : comboPick('BHA(살리실산 0.5%) 토너', 'BHA (2% salicylic) toner');
    var acidWhy = acidAct === 'pha' ? comboPick('각질을 부드럽게 녹여 결을 정돈해요', 'Gently loosens flakes and smooths texture')
      : comboPick('모공 속 피지·각질을 녹여 정돈해요', 'Dissolves sebum and dead skin inside pores');
    var l2 = { combo: '', why: '', eff: '', badges: [], keys: [], prods: [], fit: '' };
    var acidShown = false;
    var acidKey = acidAct === 'bha' ? 'salicylic' : acidAct;
    var acidProds = [COMBO_KEY_SHOP[acidKey] || 'bha'];
    /* 2026-12-22 — 2단계 「토너 · 첫 수분」 추천 제품을 세럼이 아니라 실제 토너(SHOP_LINKS)로.
       언어마다 있는 토너 id 가 달라서 LANG 으로 고릅니다. */
    function comboList(ko, en) { return LANG === 'en' ? en : ko; }
    var tonerHydProds = comboList(['butylene-glycol', 'toner-torriden-ha', 'toner-bringgreen-hyd'],
      ['toner-dokdo', 'toner-isntree-ha', 'toner-haru-hyalu']);
    var tonerSootheProds = comboList(['toner-anua-heartleaf', 'toner-numbuzin-toner', 'toner-skin1004-centella'],
      ['toner-anua-heartleaf', 'toner-etude-soonjung', 'toner-skin1004-toning']);
    /* 모낭염 — 토너 패드·밀키 토너(패드 증정 포함)를 피한 진정 토너만 */
    var tonerFollicProds = comboList(['toner-anua-heartleaf', 'toner-skin1004-centella', 'toner-bringgreen-hyd'],
      ['toner-anua-heartleaf', 'toner-etude-soonjung', 'toner-skin1004-toning']);
    var tonerOilyProds = comboList(['toner-bringgreen-teatree', 'toner-innisfree-bha', 'toner-paulas-bha'],
      ['toner-cosrx-ahabha', 'toner-somebymi', 'toner-paulas-bha']);
    var acidEff = acidAct === 'pha'
      ? comboPick('묵은 각질 정돈 · 자극 적게', 'Loosens built-up flakes · gentle')
      : comboPick('묵은 각질 정돈 · 모공 막힘 완화', 'Loosens built-up flakes · clears clogged pores');
    if (barrierBroken || soothing) {
      l2.combo = comboPick('어성초·병풀 진정 토너', 'Heartleaf · centella calming toner');
      l2.why = comboPick('수분과 진정을 먼저 채워 장벽을 달래요', 'Hydrates and calms first to settle the barrier');
      l2.eff = comboPick('열감·자극 진정 · 약산성 pH 정돈', 'Calms heat and irritation · balances pH');
      l2.badges = [badge('both')];
      l2.keys = ['madecassoside', 'panthenol'];
      l2.fit = follic ? 'tn-soothe-follic' : 'tn-soothe';
      l2.prods = (follic ? tonerFollicProds : tonerSootheProds).slice();
    } else if (dry || kinds.hyd) {
      l2.combo = comboPick('히알루론산 + 글리세린 토너', 'Hyaluronic acid + glycerin toner');
      l2.why = comboPick('세안 직후 수분을 먼저 끌어당겨요', 'Draws water in right after cleansing');
      l2.eff = comboPick('세안 후 증발 막기 · 수분 길 열기', 'Stops moisture loss after cleansing · opens the water channel');
      l2.badges = [badge('both')];
      l2.keys = ['ha', 'glycerin'];
      l2.fit = 'tn-hyd';
      l2.prods = tonerHydProds.slice();
    } else if (acidOk) {
      l2.combo = acidName; l2.why = acidWhy; l2.badges = actBadges(acidAct, ['pm', 'every2']); acidShown = true;
      l2.eff = acidEff;
      l2.keys = [acidKey];
      l2.fit = 'tn-acid';
      l2.prods = acidProds.slice();
    } else if (oily) {
      l2.combo = comboPick('약산성 티트리·BHA 토너', 'Low-pH tea tree · BHA toner');
      l2.why = comboPick('수분을 먼저 채워 피지 분비를 줄여요', 'Replenishing water first helps curb oil');
      l2.eff = comboPick('피지·유분 밸런스 · 가벼운 결 정돈', 'Balances oil · smooths light texture');
      l2.badges = [badge('both')];
      l2.fit = 'tn-oily';
      l2.prods = tonerOilyProds.slice();
    } else {
      l2.combo = comboPick('히알루론산 + 판테놀 토너', 'Hyaluronic acid + panthenol toner');
      l2.why = comboPick('첫 수분을 채워 다음 단계 흡수를 도와요', 'First moisture helps the next steps absorb');
      l2.eff = comboPick('세안 후 증발 막기 · 수분 길 열기', 'Stops moisture loss after cleansing · opens the water channel');
      l2.badges = [badge('both')];
      l2.keys = ['ha', 'panthenol'];
      l2.fit = 'tn-hyd';
      l2.prods = tonerHydProds.slice();
    }
    /* 토너 가이드 결과를 함께 골랐으면 그 상태의 토너 3종과 효과를 2단계에 그대로 올립니다 */
    if (!acidShown) {
      for (i = 0; i < face.length; i++) {
        if (face[i].kind === 'toner' && face[i].shopIds && face[i].shopIds.length) {
          l2.prods = face[i].shopIds.slice();
          l2.fit = face[i].id === 'toner-soothing' ? 'tn-soothe' : (face[i].id === 'toner-oily' ? 'tn-oily' : 'tn-hyd');
          if (face[i].effect) l2.eff = face[i].effect;
          break;
        }
      }
    }
    if (barrierBroken || oint) {
      l2.badges.push(txtBadge('hold', barrierBroken
        ? comboPick('각질 토너 제외 — 장벽이 먼저', 'No exfoliating toner — barrier first')
        : comboPick('각질 토너 제외 — 연고 쓰는 동안', 'No exfoliating toner — while using ointment')));
    }
    if (follic) {
      l2.badges.push(txtBadge('hold', comboPick('토너 패드·밀키 토너 제외', 'No toner pads or milky toners')));
    }
    var step2Lines = [l2];
    if (acidOk && !acidShown) {
      step2Lines.push({ combo: acidName, why: acidWhy, eff: acidEff, badges: actBadges(acidAct, ['pm', 'every2']), keys: [acidKey], prods: acidProds.slice() });
    }
    steps.push({ n: '2', title: comboPick('토너 · 첫 수분', 'Toner · first hydration'), lines: step2Lines, fit: l2.fit });

    /* ---------- 3. 세럼 · 집중 케어 ---------- */
    var step3Lines = [];
    if (soothing || barrierBroken || dry || kinds.hyd || anyAct(['ha', 'betaglucan', 'panthenol'])) {
      var baseCombo, baseWhy, baseEff, baseKeys, baseFit;
      if ((soothing || barrierBroken) && dry) {
        baseCombo = comboPick('히알루론산·베타글루칸 + 판테놀 세럼', 'Hyaluronic acid · beta-glucan + panthenol serum');
        baseWhy = comboPick('속당김은 채우고 붉은기·자극은 함께 진정해요', 'Quenches tightness while calming redness and irritation');
        baseEff = comboPick('속당김 충전 · 붉은기·자극 진정', 'Replenishes inner dryness · calms redness and irritation');
        baseKeys = ['ha', 'betaglucan', 'panthenol'];
        baseFit = 'se-base-soothe-dry';
      } else if (soothing || barrierBroken) {
        baseCombo = comboPick('병풀(마데카소사이드) + 판테놀 세럼', 'Centella (madecassoside) + panthenol serum');
        baseWhy = comboPick('붉은기·자극을 가라앉히고 장벽 회복을 도와요', 'Calms redness and irritation and supports barrier repair');
        baseEff = comboPick('붉은기·자극 진정 · 장벽 회복 보조', 'Calms redness and irritation · supports barrier repair');
        baseKeys = ['madecassoside', 'panthenol'];
        baseFit = 'se-base-soothe';
      } else {
        baseCombo = comboPick('히알루론산 + 베타글루칸 세럼', 'Hyaluronic acid + beta-glucan serum');
        baseWhy = comboPick('속당김을 채우고 다음 단계 흡수를 도와요', 'Quenches inner tightness and helps the next layers absorb');
        baseEff = comboPick('속수분 충전 · 다음 단계 흡수 도움', 'Fills inner hydration · helps the next layers absorb');
        baseKeys = ['ha', 'betaglucan'];
        baseFit = 'se-base-hyd';
      }
      step3Lines.push({ combo: baseCombo, why: baseWhy, eff: baseEff, badges: [badge('both')], keys: baseKeys, prods: comboKeyShops(baseKeys), fit: baseFit });
    }

    var niac = hasAct('niacinamide'), hasTxa = hasAct('tranexamic'), hasArb = hasAct('arbutin');
    var hasKojic = hasAct('kojic'), hasGlut = hasAct('glutathione'), hasBres = hasAct('butylresorcinol');
    if (hasAct('hydroquinone')) {
      step3Lines.push({ combo: comboPick('히드로퀴논 2% (자국에만)', 'Hydroquinone 2% (marks only)'),
        why: comboPick('색소 자국 집중 케어 — 밤에만, 다음 날 선크림 필수', 'Targeted pigment care — PM only, with sunscreen the next morning'),
        eff: comboPick('색소 자국 집중 케어 · 밤 전용', 'Targeted pigment care · PM only'),
        badges: actBadges('hydroquinone', ['pm']), keys: ['hydroquinone'],
        prods: ['otc:' + comboOtcId('hydroquinone'), 'sun-cream'] });
    } else if (hasAct('vitaminc')) {
      step3Lines.push({ combo: comboPick('비타민C 10~15% 세럼', 'Vitamin C 10–15% serum'),
        why: comboPick('칙칙함·색소에 항산화로 아침부터 챙겨요', 'Antioxidant brightening from the morning on'),
        eff: comboPick('칙칙함·색소 항산화 케어', 'Brightening antioxidant care'),
        badges: actBadges('vitaminc', ['am']), keys: ['vitaminc'], prods: ['vitaminc', 'vitamin-e', 'ferulic'], fit: 'se-vitaminc' });
    } else if (niac || hasTxa || hasArb || hasKojic || hasGlut || hasBres) {
      var bParts = [], bPartsEn = [], bKeys = [];
      if (niac) { bParts.push('나이아신아마이드'); bPartsEn.push('Niacinamide'); bKeys.push('niacinamide'); }
      if (hasTxa) { bParts.push('트라넥삼산'); bPartsEn.push('Tranexamic acid'); bKeys.push('tranexamic'); }
      if (hasArb) { bParts.push('알파알부틴'); bPartsEn.push('Alpha-arbutin'); bKeys.push('arbutin'); }
      if (hasKojic) { bParts.push('코직애씨드'); bPartsEn.push('Kojic acid'); bKeys.push('kojic'); }
      if (hasGlut) { bParts.push('글루타티온'); bPartsEn.push('Glutathione'); bKeys.push('glutathione'); }
      if (hasBres) { bParts.push('4-부틸레조시놀'); bPartsEn.push('4-Butylresorcinol'); bKeys.push('butylresorcinol'); }
      var names = (LANG === 'en' ? bPartsEn : bParts).slice(0, 2).join(' + ') + comboPick(' 세럼', ' serum');
      var bdgs = [badge('both')], added = {};
      for (q = 0; q < bKeys.length; q++) {
        if (conflict.split[bKeys[q]] && !added.split) { bdgs.push(badge('split')); added.split = 1; }
        if (conflict.alt[bKeys[q]] && !added.alt) { bdgs.push(badge('alt')); added.alt = 1; }
      }
      step3Lines.push({ combo: names,
        why: comboPick('피지·모공·색소를 한 번에 정돈해요', 'Sorts oil, pores and pigment in one step'),
        eff: comboPick('피지·모공·색소 정돈', 'Sorts oil, pores and pigment'),
        badges: bdgs, keys: bKeys.slice(), prods: comboBrightProds(bKeys), fit: 'se-bright' });
    }

    if (hasAct('bpo')) {
      step3Lines.push({ combo: comboPick('벤조일퍼옥사이드 2.5% (뾰루지에만)', 'Benzoyl peroxide 2.5% (bumps only)'),
        why: comboPick('붉은 뾰루지·고름에 국소로 — 마른 뒤에만', 'Only on red or pus-filled bumps, after the skin dries'),
        eff: comboPick('붉은 뾰루지·고름 항균 (국소)', 'Fights bacteria on red, pus bumps (spot)'),
        badges: actBadges('bpo', ['pm', 'spot']), keys: ['bpo'], prods: ['otc:' + comboOtcId('bpo')] });
    }
    if (hasAct('nsaid')) {
      step3Lines.push({ combo: comboPick('이부프로펜피코놀 (뾰루지에만 콕)', 'Ibuprofen piconol (dab on the bump)'),
        why: comboPick('붓고 아픈 뾰루지에만 국소로', 'Only on swollen, painful bumps'),
        eff: comboPick('붓고 아픈 뾰루지 진정 (국소)', 'Soothes swollen, painful bumps (spot)'),
        badges: actBadges('nsaid', ['am', 'spot']), keys: ['nsaid'], prods: ['otc:' + comboOtcId('nsaid')] });
    }
    if (hasAct('azelaic')) {
      step3Lines.push({ combo: comboPick('아젤라산 20% (얇게)', 'Azelaic acid 10% (thin layer)'),
        why: comboPick('염증성 여드름과 붉은기를 함께 케어해요', 'Treats inflammatory acne and redness together · 15–20% requires a prescription (Rx) in the US'),
        eff: comboPick('염증성 여드름·붉은기 케어', 'Inflammatory acne · redness'),
        badges: actBadges('azelaic', ['both']), keys: ['azelaic'],
        prods: shopById('azelaic') ? ['azelaic'] : ['otc:' + comboOtcId('azelaic')] });
    }
    if (hasAct('bakuchiol')) {
      step3Lines.push({ combo: comboPick('저자극 레티놀·바쿠치올 세럼', 'Gentle retinol · bakuchiol serum'),
        why: comboPick('탄력·모공 벽을 천천히 케어 — 다음 날 아침 선크림 필수', 'Slowly firms and refines pore walls — sunscreen next morning'),
        eff: comboPick('탄력·모공 벽 저자극 케어', 'Gentle firmness · pore-wall care'),
        badges: actBadges('bakuchiol', ['pm', 'every2']), keys: ['retinoid'], prods: ['bakuchiol', 'retinol'], fit: 'se-bakuchiol' });
    } else if (hasAct('peptide') || hasAct('adenosine')) {
      step3Lines.push({ combo: comboPick('펩타이드·아데노신 세럼', 'Peptide · adenosine serum'),
        why: comboPick('탄력·잔주름을 부드럽게 케어해요', 'Gently cares for firmness and fine lines'),
        eff: comboPick('탄력·잔주름 케어', 'Firmness · fine lines'),
        badges: [badge('both')], keys: ['peptide'], prods: ['peptide', 'adenosine', 'serum-medicube-pdrn'], fit: 'se-peptide' });
    }
    if (antioxidant) {
      step3Lines.push({ combo: comboPick('비타민E·코엔자임 Q10 항산화 세럼', 'Vitamin E · CoQ10 antioxidant serum'),
        why: comboPick('산화·광노화로부터 피부를 지켜요', 'Shields skin from oxidation and photoaging'),
        eff: comboPick('산화·광노화 방어', 'Antioxidant · photoaging shield'),
        badges: [badge('am')], keys: ['antioxidant'], prods: ['vitamin-e', 'coq10', 'resveratrol'], fit: 'se-antiox' });
    }
    if (!step3Lines.length) {
      step3Lines.push({ combo: comboPick('히알루론산 + 판테놀 세럼', 'Hyaluronic acid + panthenol serum'),
        why: comboPick('수분을 채워 다음 단계를 받쳐 줘요', 'Adds moisture and preps the next layers'),
        eff: comboPick('수분 충전 · 다음 단계 받침', 'Adds moisture · preps next layers'),
        badges: [badge('both')], keys: ['ha', 'panthenol'], prods: ['ha-serum', 'panthenol'], fit: 'se-default' });
    }
    /* 2단계처럼 3단계에도 대표 프로필을 두어 「이 단계 고민 추천」 제품도 같은 순서로 정렬합니다 */
    var step3Fit = '';
    for (i = 0; i < step3Lines.length; i++) if (step3Lines[i].fit) { step3Fit = step3Lines[i].fit; break; }
    steps.push({ n: '3', title: comboPick('세럼 · 집중 케어', 'Serum · targeted care'), lines: step3Lines, fit: step3Fit });

    /* ---------- 4. 크림 · 장벽 보습 ---------- */
    var dryBarrier = dry || barrierBroken || !!kinds.bar || anyAct(['barrier', 'panthenol']);
    var l4 = { combo: '', why: '', eff: '', badges: [], keys: [], prods: [], fit: '' };
    if (dryBarrier && (oily || acne)) {
      l4.combo = comboPick('세라마이드 + 콜레스테롤 + 지방산 (논코메도제닉 젤크림)', 'Ceramide + cholesterol + fatty acids (non-comedogenic gel cream)');
      l4.why = comboPick('장벽 지질은 채우되 모공을 막지 않는 가벼운 제형이에요', 'Refills barrier lipids in a light formula that does not clog pores');
      l4.eff = comboPick('장벽 지질 충전 · 모공 안 막는 가벼운 젤크림', 'Refills barrier lipids · light, non-comedogenic gel cream');
      l4.keys = ['ceramide'];
      l4.fit = 'cr-dry-acne';
      l4.prods = ['gel-cream', 'ceramide', 'cholesterol'];
    } else if (dryBarrier) {
      l4.combo = comboPick('세라마이드 + 콜레스테롤 + 지방산 크림', 'Ceramide + cholesterol + fatty acids cream');
      l4.why = comboPick('피부 지질 비율(3:1:1)로 장벽을 닫아요', 'Seals the barrier with skin’s 3:1:1 lipid ratio');
      l4.eff = comboPick('장벽 지질 3:1:1로 마무리', 'Seals the barrier with a 3:1:1 lipid ratio');
      l4.keys = ['ceramide'];
      l4.fit = 'cr-dry-barrier';
      l4.prods = ['ceramide', 'cholesterol', 'fatty-acids'];
    } else if (oily || acne) {
      l4.combo = comboPick('판테놀 + 세라마이드 논코메도제닉 젤크림', 'Panthenol + ceramide non-comedogenic gel cream');
      l4.why = comboPick('트러블 피부를 막지 않는 가벼운 장벽 보습이에요', 'Light barrier hydration that does not block acne-prone skin');
      l4.eff = comboPick('가벼운 장벽 보습 · 트러블 부담 적게', 'Light barrier hydration · easy on acne-prone skin');
      l4.keys = ['panthenol', 'ceramide'];
      l4.fit = 'cr-oily';
      l4.prods = ['gel-cream', 'panthenol', 'ceramide'];
    } else if (soothing) {
      l4.combo = comboPick('병풀 + 판테놀 진정 크림', 'Centella + panthenol calming cream');
      l4.why = comboPick('붉은기·자극을 감싸 듯 진정해요', 'Cushions and calms redness and irritation');
      l4.eff = comboPick('붉은기·자극 진정 마무리', 'Calms redness and irritation');
      l4.keys = ['madecassoside', 'panthenol'];
      l4.fit = 'cr-soothe';
      l4.prods = ['madecassoside', 'panthenol', 'soothing'];
    } else {
      l4.combo = comboPick('판테놀 + 세라마이드 보습 크림', 'Panthenol + ceramide moisturizer');
      l4.why = comboPick('수분을 가두고 장벽을 편안하게 유지해요', 'Locks in moisture and keeps the barrier comfortable');
      l4.eff = comboPick('수분 잠금 · 장벽 보호', 'Locks in moisture · protects the barrier');
      l4.keys = ['panthenol', 'ceramide'];
      l4.fit = 'cr-default';
      l4.prods = ['panthenol', 'ceramide', 'soothing'];
    }
    l4.badges = [badge('both')];
    steps.push({ n: '4', title: comboPick('크림 · 보습·장벽', 'Cream · moisture & barrier'), lines: [l4], fit: l4.fit });

    /* ---------- 5. 마무리 · 스팟 / 자외선 차단 ---------- */
    var step5Lines = [];
    var sunNeed = bright || retinoid || exfol || anyAct(['bha', 'aha', 'pha']);
    step5Lines.push({
      combo: comboPick('선크림 SPF50+ PA++++', 'Sunscreen SPF 50+ PA++++'),
      why: sunNeed
        ? comboPick('미백·레티놀·각질 성분을 쓰면 낮 차단이 필수예요', 'Essential daytime protection when using brightening, retinoid or exfoliating actives')
        : comboPick('자외선으로 자국·노화가 깊어지지 않게 막아요', 'Prevents marks and aging from deepening under UV'),
      eff: sunNeed
        ? comboPick('자외선 차단 · 색소·자국 악화 방지', 'UV protection · keeps marks from deepening')
        : comboPick('자외선 차단 · 자국·노화 악화 방지', 'UV protection · prevents marks and aging from deepening'),
      badges: [txtBadge('sun', comboPick('아침 필수', 'AM essential'))], keys: ['sunscreen'],
      prods: ['sun-cream', 'sun-drg-greenmild', 'sun-avene-mineral', 'sun-dermab-mild', 'sun-cellfusion-laser', 'sun-skin1004-waterfit'], fit: 'fn-sun'
    });
    if (anyAct(['patch']) || ids.open) {
      step5Lines.push({
        combo: comboPick('진물·터진 곳: 하이드로콜로이드 패치 → 마른 뾰루지: 연고를 좁게 콕', 'Oozing open spot: hydrocolloid patch → dry bump: dab ointment only'),
        why: comboPick('열린 상처엔 연고를 바르지 말고 패치로 덮어요', 'Never put acne ointment on an open wound — cover it with a patch'),
        eff: comboPick('진물 흡수 · 열린 상처 보호', 'Absorbs oozing · shields the open spot'),
        badges: [txtBadge('spot', comboPick('국소', 'Spot'))], prods: ['patch'], fit: 'fn-patch'
      });
    } else if (spot) {
      step5Lines.push({
        combo: comboPick('뾰루지엔 연고를 면봉으로 좁게 콕', 'Dab ointment on the bump with a cotton swab'),
        why: comboPick('얇게 펴 바르지 말고 해당 부위에만 — 마른 뒤 보습·선크림', 'Not across the face — only on the spot, after it dries'),
        eff: comboPick('뾰루지 국소 케어', 'Spot-only care for the bump'),
        badges: [txtBadge('spot', comboPick('국소', 'Spot'))], prods: comboSpotProds(face)
      });
    }
    if (veryDry && !follic) {   /* 모낭염에는 무거운 오일을 얹지 않습니다 */
      step5Lines.push({
        combo: comboPick('스쿠알란 오일 1~2방울', 'Squalane oil, 1–2 drops'),
        why: comboPick('저녁 마지막에 건조한 부위에 덮어 수분을 가둬요', 'Seal dry spots last at night to lock moisture in'),
        eff: comboPick('건조 부위 수분 잠금', 'Seals moisture into dry spots'),
        badges: [badge('pm')], keys: ['squalane'], prods: ['squalane'], fit: 'fn-squalane'
      });
    }
    steps.push({ n: '5', title: comboPick('마무리 · 선크림 / 연고', 'Finish · sunscreen / ointment'), lines: step5Lines, fit: step5Lines[0].fit || '' });

    /* 안내 — 충돌한 조합과 우선순위를 짧게 */
    var notes = [];
    var ctags = conflictTags(facePairs);
    if (ctags.length) {
      var tagNames = [];
      for (i = 0; i < ctags.length && i < 3; i++) tagNames.push(ctags[i].tag);
      notes.push(comboPick('겹침 주의: ' + tagNames.join(' · ') + ' — 배지대로 나눠 쓰세요.',
        'Watch overlaps: ' + tagNames.join(' · ') + ' — split them as the badges show.'));
    } else if (conflict.alt && Object.keys && Object.keys(conflict.alt).length) {
      notes.push(comboPick('충돌하는 성분은 아침·저녁 또는 격일로 나눠 담았어요.',
        'Conflicting actives are split across AM/PM or alternate days.'));
    } else if (conflict.split && Object.keys && Object.keys(conflict.split).length) {
      notes.push(comboPick('겹치면 자극이 커지는 성분은 아침·저녁으로 나눠 담았어요.',
        'Actives that add irritation together are split between AM and PM.'));
    }
    if (barrierBroken) {
      notes.push(comboPick('장벽이 예민한 상태예요 — 진정·보습을 먼저 하고, 각질·레티놀·연고는 진정된 뒤 국소로만 쓰세요.',
        'Your barrier is reactive — calm and moisturize first, then add exfoliants, retinoids and ointment only locally once it settles.'));
    }
    if (list.length > face.length) {
      notes.push(comboPick('얼굴 고민 기준으로 합쳤어요. 바디·두피·헤어 고민은 아래 카드를 따로 참고하세요.',
        'Built from your face concerns. See the cards below for body, scalp and hair.'));
    }
    if (follic) {
      notes.push(comboPick('모낭염이 있으면 토너 패드·밀키 토너·시트 마스크·무거운 오일은 피하세요.',
        'With folliculitis, skip toner pads, milky toners, sheet masks and heavy oils.'));
    }
    if (alert) {
      notes.push(comboPick('진료가 먼저인 고민이 섞여 있어요 — 위의 진료 안내를 먼저 확인하고, 이 루틴은 저자극 진정·보습 위주로만 참고하세요.',
        'One concern needs a doctor first — check the care note above and use this routine only as gentle soothing and moisturizing.'));
    }
    notes.push(comboPick('따갑거나 붉어지면 바로 멈추고 보습만 하세요.', 'Stop at once if it stings or turns red and go back to plain moisturizer only.'));

    /* 2026-12-23 사용자 요청 — `고민별 추천` 카드를 없애고 고민의 핵심 정보·제품·연고를
       각 단계 안으로 직접 옮깁니다. 단계마다 같은 제품(같은 링크, 다른 id 포함)은 한 번만
       보여 주고 어느 고민 때문인지 칩(고민 short)으로 표시합니다.
       ① 고민별 추천 제품·연고를 먼저 전역으로 잡고 ② 단계 순서대로 줄의 「자세히 보기」 제품에서
       겹치는 링크·연고를 빼서, 한 화면에 같은 제품이 두 번 나오지 않게 합니다. */
    var pickPlan = comboPickPlan(face, facePairs);
    var seenLink = {}, seenOtc = {};
    function markLink(l) {
      if (!l) return true;
      if (shopLinkTaken(seenLink, l)) return true;
      shopMarkTaken(seenLink, l);
      return false;
    }
    for (i = 0; i < steps.length; i++) {
      var sp = pickPlan[steps[i].n] || { prods: [], otc: [], concerns: [] };
      steps[i].pickProds = sp.prods;
      steps[i].pickOtc = sp.otc;
      steps[i].pickConcerns = sp.concerns;
      for (k = 0; k < sp.prods.length; k++) markLink(sp.prods[k].link);
      for (k = 0; k < sp.otc.length; k++) seenOtc[sp.otc[k].o.id] = true;
    }
    for (i = 0; i < steps.length; i++) {
      for (k = 0; k < steps[i].lines.length; k++) {
        var lnFit = steps[i].lines[k];
        /* 2026-12-23 — 1단계 세안제는 여러 종을 함께 순위로 보여 주도록 lim 9 (다른 단계는 3개 그대로)
           2026-12-25 — 1단계 세안제는 신규 클렌징 5종까지 12종, 5단계 선크림은 독도+신규 5종 6종까지 */
        var fitted = comboFitProds(lnFit.prods || comboKeyShops(lnFit.keys), steps[i].n === '1' ? 12 : (steps[i].n === '5' ? 6 : 3));
        var keep = [], tok, lk, j, oid, ab;
        for (j = 0; j < fitted.length; j++) {
          tok = fitted[j];
          if (tok === 'alt-bright') {
            var anyAlt = false;
            for (ab = 0; ab < COMBO_BRIGHT_ALT.length; ab++) {
              lk = shopById(COMBO_BRIGHT_ALT[ab]);
              if (lk && !shopLinkTaken(seenLink, lk)) { shopMarkTaken(seenLink, lk); anyAlt = true; }
            }
            if (anyAlt) keep.push(tok);
            continue;
          }
          if (tok.indexOf('otc:') === 0) {
            oid = tok.slice(4);
            if (seenOtc[oid]) continue;
            seenOtc[oid] = true;
            keep.push(tok);
            continue;
          }
          lk = shopById(tok);
          if (!lk || markLink(lk)) continue;
          keep.push(tok);
        }
        lnFit.prods = keep;
      }
    }

    var isSingle = list.length === 1;
    return {
      single: isSingle,
      eyebrow: isSingle ? 'SKINCARE ROUTINE' : 'COMBO ROUTINE',
      title: isSingle ? comboPick('맞춤 스킨케어 루틴', 'Your skincare routine')
        : comboPick('복합 고민 통합 루틴', 'Combined routine'),
      sub: isSingle ? comboPick('세안 → 토너 → 세럼 → 크림 → 마무리', 'Cleanser → toner → serum → cream → finish')
        : comboPick('세안 → 토너 → 세럼 → 크림 → 마무리 · 고른 고민을 한 줄로 합쳤어요',
          'Cleanser → toner → serum → cream → finish · your concerns merged into one flow'),
      aria: isSingle ? comboPick('맞춤 스킨케어 루틴 (세안 → 마무리)', 'Your skincare routine (cleanse → finish)')
        : comboPick('복합 고민 통합 루틴 (세안 → 마무리)', 'Combined routine (cleanse → finish)'),
      concerns: concerns,
      keys: comboHighlights(steps),
      steps: steps,
      notes: notes
    };
  }

  /* 2026-12-23 — 각 단계 안 「이 단계 고민 추천」: 고민별 추천 제품(같은 제품은 한 번만, 어느 고민 때문인지
     칩으로 표시), 약국 연고 카드(5단계), 그리고 고민 카드의 핵심 정보(추천 성분·대표 제품·사용법·
     피할 것·팁)를 그 고민의 중심 단계에 한 번 놓습니다. 단일 고민에서는 카드 정보는 resultHtml 이
     맡으므로 제품·연고만 보여 줍니다. */
  function comboPickChips(chips) {
    var out = '', i;
    for (i = 0; i < (chips || []).length; i++) out += '<span class="cc-chip">' + esc(chips[i]) + '</span>';
    return out ? '<div class="cc-chips">' + out + '</div>' : '';
  }

  function comboConcernNoteHtml(c) {
    var out = '<article class="cpk-c">';
    out += '<div class="cpk-chead">' + comboPickChips([c.chip]) +
      (c.tag ? '<span class="mix-tag">' + esc(c.tag) + '</span>' : '') +
      '<b class="cpk-cname">' + esc(c.name) + '</b></div>';
    if (c.ing) out += '<p class="cpk-ing"><b>' + esc(c.ing) + '</b>' + (c.ingNote ? '<span>' + esc(c.ingNote) + '</span>' : '') + '</p>';
    if (c.prod) out += '<p class="cpk-prod"><b>' + esc(c.prod) + '</b>' + (c.dose ? '<em>' + esc(c.dose) + '</em>' : '') + '</p>';
    if (c.how && c.how.length) out += '<ul class="cpk-how">' + c.how.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    if (c.altOint && c.altOint.length) out += altOintHtml(c);
    if (c.ban) out += '<p class="cpk-ban"><i>✕</i>' + esc(c.ban) + '</p>';
    if (c.alt) out += '<p class="cpk-alt">' + esc(c.alt) + '</p>';
    if (c.tip) out += '<p class="cpk-tip"><b>!</b>' + esc(c.tip) + '</p>';
    if (c.flag) out += '<p class="cpk-flag"><b class="cpk-flag-k">RED FLAG</b>' + esc(c.flag) + '</p>';
    if (c.caution) out += '<p class="cpk-caution"><b>!</b>' + esc(c.caution) + '</p>';
    out += '</article>';
    return out;
  }

  function comboStepPicksHtml(st, co, cmpSeen, ordSel) {
    cmpSeen = cmpSeen || {};
    var prods = st.pickProds || [], otc = st.pickOtc || [], notes = (co.single ? [] : (st.pickConcerns || []));
    if (!prods.length && !otc.length && !notes.length) return '';
    var out = [], i, idBy = {}, ids = [];
    for (i = 0; i < prods.length; i++) { idBy[prods[i].link.id] = prods[i]; ids.push(prods[i].link.id); }
    /* 2026-12-23 적합성 랭킹 — 고민별 추천 제품이 2개 이상이면 그 단계의 fit 프로필(성분 적합도) 순으로
       정렬하고 1위·2위… 배지 + 한 줄 이유를 답니다. */
    var sorted = fitRankIds(ids, st.fit, st.n);
    var ranked = sorted.length >= 2;
    out.push('<div class="combo-pickbox">');
    out.push('<p class="cpk-h">' + esc(comboPick('이 단계 고민 추천', 'Picked for your concerns')) +
      (ranked ? fitNoteHtml() : '') + '</p>');
    /* 2026-12-23 사용자 요청 — 고민·성분 설명 카드를 먼저 읽고 아래에서 제품을 보도록 순서를 바꿨습니다.
       (전: 제품 카드 → 약국 연고 카드 → 고민 설명 / 후: 고민 설명 → 제품 카드 → 약국 연고 카드) */
    for (i = 0; i < notes.length; i++) out.push(comboConcernNoteHtml(notes[i]));
    for (i = 0; i < sorted.length; i++) {
      var pp = idBy[sorted[i]];
      if (!pp) continue;
      /* 같은 비교 카드(cmp)는 한 화면에서 한 번만 접어 보여 줍니다 (2026-12-25) */
      var morePick = '';
      if (pp.link.cmp && !cmpSeen[pp.link.cmp]) { cmpSeen[pp.link.cmp] = true; morePick = prcMoreHtml(pp.link); }
      out.push('<div class="cpk-i' + (ordSel && ordSel[String(st.n)] && ordSel[String(st.n)]['p:' + pp.link.id] ? ' picked' : '') + '">' +
        (ranked ? fitRowHtml(i, fitWhy(st.fit, sorted[i], st.n)) : '') +
        comboPickChips(pp.chips) +
        '<div class="shop-row">' + shopAnchorShort(pp.link) + shopDescHtml(pp.link) + morePick + '</div>' +
        ordPickToggleHtml(st.n, 'p:' + pp.link.id, ordSel) +
        '</div>');
    }
    for (i = 0; i < otc.length; i++) {
      out.push('<div class="cpk-i cpk-otc">' + comboPickChips(otc[i].chips) + comboOtcCardHtml(otc[i].o, st.n, ordSel) + '</div>');
    }
    out.push('</div>');
    return out.join('');
  }

  function comboRoutineHtml(list) {
    var co = comboRoutine(list);
    if (!co) return '';
    var i, l, b, s, n;
    /* 2026-12-25 — 같은 비교 카드(cmp)가 「이 단계 고민 추천」과 「이 단계 추천 제품」 패널에 두 번 열리지 않도록
       먼저 고민 추천에 나올 비교 키를 표시해 두고 두 박스가 함께 씁니다 (신규 클렌징·선크림·세럼 비교 카드). */
    var comboCmpSeen = {}, comboCmpPicks = {};
    for (i = 0; i < co.steps.length; i++) {
      var pk0 = co.steps[i].pickProds || [];
      for (var pi0 = 0; pi0 < pk0.length; pi0++) if (pk0[pi0].link && pk0[pi0].link.cmp) comboCmpPicks[pk0[pi0].link.cmp] = true;
    }
    /* 2026-12-31 — 단계별 「내 순서 선택」 표시. 결과 화면에서 고른 제품(초안)이나 저장된 같은 순서의 선택을 단계마다 표시합니다 */
    var ordSel = {};
    for (i = 0; i < co.steps.length; i++) {
      var opk = ordStepSel(list, co.steps[i].n), omk = {};
      for (var oi = 0; oi < opk.length; oi++) if (opk[oi] && opk[oi].key) omk[opk[oi].key] = true;
      ordSel[String(co.steps[i].n)] = omk;
    }
    var picks = [];
    for (i = 0; i < co.concerns.length; i++) picks.push('<span class="combo-pick">' + esc(co.concerns[i]) + '</span>');
    /* 카드 상단 「핵심 성분 · 역할」 — 아래 5단계에 실제로 나온 성분만 이름 + 짧은 역할로 먼저 보여 줍니다 */
    var keyItems = '';
    for (i = 0; i < (co.keys || []).length; i++) {
      var K = COMBO_KEYS[co.keys[i]];
      if (!K) continue;
      keyItems += '<li class="combo-key">' +
        '<b class="combo-key-n">' + esc(comboPick(K.ko, K.en)) + '</b>' +
        '<span class="combo-key-r">' + esc(comboPick(K.rko, K.ren)) + '</span>' +
        '</li>';
    }
    var keysHtml = keyItems ? '<div class="combo-keys">' +
      '<div class="combo-keys-h">' + esc(comboPick('핵심 성분 · 역할', 'Key ingredients · what they do')) + '</div>' +
      '<ul class="combo-keys-list">' + keyItems + '</ul>' +
      '</div>' : '';
    var stepsHtml = '';
    for (s = 0; s < co.steps.length; s++) {
      var st = co.steps[s], lines = '';
      for (l = 0; l < st.lines.length; l++) {
        var ln = st.lines[l], bs = '';
        for (b = 0; b < ln.badges.length; b++) {
          bs += '<span class="cbd cbd-' + esc(ln.badges[b].k) + '">' + esc(ln.badges[b].t) + '</span>';
        }
        var pid = 'cp-' + s + '-' + l;
        var pOpen = !!(S.comboOpen && S.comboOpen[pid]);
        var panel = comboProdsHtml(ln, st.n, comboCmpSeen, comboCmpPicks, ordSel);
        var moreHtml = '';
        if (panel) {
          var moreTxt = pOpen ? comboPick('접기', 'Hide') : comboPick('자세히 보기', 'See products');
          moreHtml = '<button type="button" class="combo-more-btn' + (pOpen ? ' on' : '') + '"' +
            ' data-act="combo-more" data-val="' + esc(pid) + '" aria-expanded="' + (pOpen ? 'true' : 'false') + '"' +
            (pOpen ? ' aria-controls="' + esc(pid) + '"' : '') +
            ' aria-label="' + esc(ln.combo + ' — ' + moreTxt) + '">' +
            '<span class="combo-more-t">' + esc(moreTxt) + '</span>' +
            '<i class="combo-more-ico" aria-hidden="true">' + (pOpen ? '▴' : '▾') + '</i></button>' +
            (pOpen ? '<div class="combo-prods-wrap" id="' + esc(pid) + '">' + panel + '</div>' : '');
        }
        lines += '<div class="combo-line">' +
          (bs ? '<div class="combo-bdgs">' + bs + '</div>' : '') +
          '<b class="combo-ing">' + esc(ln.combo) + '</b>' +
          (ln.eff ? '<p class="combo-eff"><b>' + esc(comboPick('효과', 'Effect')) + '</b>' + esc(ln.eff) + '</p>' : '') +
          '<p class="combo-why">' + esc(ln.why) + '</p>' +
          moreHtml +
          '</div>';
      }
      stepsHtml += '<li class="combo-step">' +
        '<span class="combo-n" aria-hidden="true">' + esc(st.n) + '</span>' +
        '<div class="combo-body"><div class="combo-t">' + esc(st.title) + '</div>' + lines + comboStepPicksHtml(st, co, comboCmpSeen, ordSel) + ordStepSelHtml(list, st) + '</div></li>';
    }
    var notes = '';
    for (n = 0; n < co.notes.length; n++) notes += '<p class="combo-note">' + esc(co.notes[n]) + '</p>';
    return '<section class="combo" aria-label="' + esc(co.aria) + '">' +
      '<div class="combo-top">' +
      '<span class="combo-k">' + esc(co.eyebrow || '') + '</span>' +
      '<h2 class="combo-h">' + esc(co.title) + '</h2>' +
      '<p class="combo-sub">' + esc(co.sub) + '</p>' +
      '<div class="combo-picks">' + picks.join('') + '</div>' +
      '</div>' +
      keysHtml +
      '<ol class="combo-steps">' + stepsHtml + '</ol>' +
      '<div class="combo-foot">' + notes + '</div>' +
      '</section>';
  }

  function viewResultMix(list) {
    var ctx = ruleCtx(list);
    var strat = strategyFor(ctx);
    var tags = banTagsAfterWarnings(list);
    var ids = list.map(function (x) { return x.id; });
    var saved = sameSet(S.saved, ids);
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
    /* 2026-12-21 사용자 요청 — 복합 고민을 '세안 → 토너 → 세럼 → 크림 → 마무리' 통합 루틴 한 장으로 (개별 카드 위) */
    var mixRoutineHtml = comboRoutineHtml(list);
    /* 2026-12-25 — 이 순서 저장 카드를 통합 5단계 루틴 바로 위에 */
    if (mixRoutineHtml) out.push(orderSaveHtml(list));
    out.push(mixRoutineHtml);
    out.push('<section class="strat" aria-label="핵심 복합 전략">' +
      '<div class="strat-k">핵심 복합 전략</div>' +
      '<h2 class="strat-t">' + esc(strat.primary.title) + '</h2>' +
      '<ul class="strat-b">' + strat.primary.body.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      (strat.extras.length ? '<div class="strat-x">' + strat.extras.map(function (e) {
        return '<p><b>' + esc(e.title) + '</b><span>' + esc(e.short) + '</span></p>';
      }).join('') + '</div>' : '') +
      '</section>');

    /* 2026-12-23 사용자 요청(2차) — 아래에 따로 있던 「고민별 추천」 섹션을 없애고,
       고민마다의 핵심 정보(고민 라벨·추천 성분/연고·대표 제품·3제품 비교·충돌 경고·사용법)는
       위 5단계 루틴의 알맞은 단계 안(comboStepPicksHtml)으로 옮겼습니다.
       아침·저녁 루틴은 2026-12-17 사용자 요청대로 그리지 않습니다. */

    /* 2026-12-28 — 복합 고민 중 다이소 카테고리(한국어판 전용) 결과가 섞여 있으면 다이소 제품 카드를 따로 붙입니다 */
    if (DAISO) {
      for (var di = 0; di < list.length; di++) {
        var dr = resultById(list[di].id);
        if (dr && dr.kind === 'daiso') {
          out.push(safetyTopHtml(dr));
          out.push(daisoResultHtml(dr));
        }
      }
    }

    /* ④ 충돌 주의 — 루틴 아래에 둡니다 */
    out.push(warnBadgeHtml(list));

    /* ⑤ 통합 금지 조합 */
    if (tags.length) {
      out.push('<section class="mix-bans" aria-label="같은 날 겹치면 자극이 커질 수 있음">' +
        '<h2 class="mb-h">같은 날 겹치면 자극이 커질 수 있음</h2>' +
        '<div class="tags">' + tags.map(function (t) {
          return '<span class="tag-x">' + esc(t.tag) + '</span>';
        }).join('') + '</div>' +
        '<p class="mb-note">' + esc(tags[0].line) + '</p>' +
        '<p class="mb-note">' + esc('자극·건조가 걱정되면 초보자는 격일이나 아침·저녁으로 나눠 쓰세요. 아다팔렌+벤조일퍼옥사이드처럼 의료진 처방 아래 함께 쓰는 조합도 있고, 트레티노인 등 일부 제형은 벤조일퍼옥사이드와 동시에 바르면 안정성이 떨어질 수 있어요.') + '</p>' +
        '</section>');
    }

    /* ⑥ 홈케어 — 고민마다 할 일을 겹치지 않게 모아 + 매일 지키는 5 (맨 아래) */
    out.push(homeHtml(mixHome(list), '오늘 집에서 이렇게'));
    out.push(homeBaseHtml('', false));

    out.push(actsHtml(saved, ids));
    out.push('</div>');
    out.push(medNotice());
    out.push(footNote(true));
    /* 루틴 안에 상품 링크가 하나라도 보이면 공정위 고지를 한 번 붙입니다 */
    if (comboShownShopIds(list).length) out.push(shopNoteHtml());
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

  /* ---------------- 바디 건조함 · 바디워시 결과 화면 (2026-12-17 사용자 요청) ----------------
     요청서 3·4·6장의 네 영역만 순서대로 그립니다.
       ① 추천 성분 — 성분별 역할 · 추천 이유를 따로
       ② 추천 바디워시 — 핵심 성분 + 시너지 성분 + 성분 조합의 장점
       ③ 효과적인 사용법 — 물 온도 · 시간 · 세정 방법 · 세정 후
       ④ 성분 비교 제품 — 제품명·핵심 성분·함량·시너지·함량·효능·제형·10ml당·판매가
     기존 `① vs ②` 나열은 없앴고, 함량·가격은 data.js BODY_WASH 에 적힌 값만 그대로 쒸니다.
     공개되지 않은 함량은 `미공개`, 확인하지 못한 가격은 `확인 불가`로 보입니다. */
  function bodyWashResultHtml(r) {
    var b = BODY_WASH;
    if (!b) return washResultHtml(r);
    var cols = b.prodCols || {};
    function unknown() { return cols.unknown || '확인 불가'; }
    function row(k, v) {
      if (!v) return '';
      return '<div class="bw-row"><span class="bw-k">' + esc(k) + '</span>' +
        '<span class="bw-v">' + esc(v) + '</span></div>';
    }
    var out = [];
    out.push('<section class="rx bw-rx" aria-label="' + esc(r.name) + ' 추천">' + rxHead(r));

    /* ① 추천 성분 */
    out.push('<div class="rx-item">' +
      '<div class="rx-k"><i>1</i>추천 성분</div>' +
      (b.ingHead ? '<b class="bw-sub">' + esc(b.ingHead) + '</b>' : '') +
      (b.ingSub ? '<p class="bw-lead">' + esc(b.ingSub) + '</p>' : '') +
      '<div class="bw-ings">' + (b.ingredients || []).map(function (x) {
        return '<article class="bw-ing">' +
          '<div class="bw-ing-top"><b class="bw-ing-n">' + esc(x.name) + '</b>' +
          (x.en ? '<span class="bw-ing-en">' + esc(x.en) + '</span>' : '') + '</div>' +
          row(UI.tbl.role, x.role) + row(UI.tbl.why, x.why) +
          '</article>';
      }).join('') + '</div>' +
      '</div>');

    /* ② 추천 바디워시 — 성분 조합 */
    out.push('<div class="rx-item">' +
      '<div class="rx-k"><i>2</i>' + esc(UI.tbl.washK) + '</div>' +
      (b.washHead ? '<b class="bw-sub">' + esc(b.washHead) + '</b>' : '') +
      (b.washLead ? '<p class="bw-lead">' + esc(b.washLead) + '</p>' : '') +
      '<div class="bw-combos">' + (b.wash || []).map(function (w) {
        return '<article class="bw-combo">' +
          '<b class="bw-combo-n">' + esc(w.combo) + '</b>' +
          '<div class="bw-combo-tags">' +
          (w.core ? '<span class="bw-tag core">' + esc(UI.tbl.coreK + ' · ' + w.core) + '</span>' : '') +
          (w.synergy ? '<span class="bw-tag syn">' + esc(UI.tbl.synK + ' · ' + w.synergy) + '</span>' : '') +
          '</div>' +
          '<ul class="bw-combo-l">' + (w.lines || []).map(function (l) {
            return '<li><b>' + esc(l.k) + '</b>' + esc(l.v) + '</li>';
          }).join('') + '</ul>' +
          (w.why ? '<p class="bw-combo-w"><b>' + esc(UI.tbl.whyK) + '</b>' + esc(w.why) + '</p>' : '') +
          '</article>';
      }).join('') + '</div>' +
      '</div>');

    /* ③ 효과적인 사용법 */
    out.push('<div class="rx-item">' +
      '<div class="rx-k"><i>3</i>' + esc(UI.tbl.howK) + '</div>' +
      (b.howSub ? '<p class="bw-lead">' + esc(b.howSub) + '</p>' : '') +
      '<ul class="bw-how">' + (b.how || []).map(function (x) {
        return '<li><b class="bw-how-k">' + esc(x.k) + '</b><span class="bw-how-v">' + esc(x.v) + '</span></li>';
      }).join('') + '</ul>' +
      (r.tip ? '<p class="rx-tip"><b>!</b>' + esc(r.tip) + '</p>' : '') +
      '</div>');

    /* ④ 성분 비교 제품 추천 */
    out.push('<div class="rx-item">' +
      '<div class="rx-k"><i>4</i>' + esc(UI.tbl.prodK) + '</div>' +
      (b.prodSub ? '<p class="bw-lead">' + esc(b.prodSub) + '</p>' : '') +
      '<div class="bw-prods">' + (b.products || []).map(function (p) {
        var price = p.price || unknown();
        var per = p.per10 || unknown();
        var url = p.asin ? ('https://www.amazon.com/dp/' + encodeURIComponent(p.asin) +
            (AMAZON_TAG ? '?tag=' + encodeURIComponent(AMAZON_TAG) : ''))
          : (p.url || (LANG === 'en' ? amzUrl(p.q || p.name) : ''));
        var alt = p.altUrl || '';
        var go = LANG === 'en' ? 'View on Amazon' : lvFill(UI.shop.cmpViewStore, ['s', p.linkStore || p.store || '']);
        var altGo = LANG === 'en' ? 'View on ' + (p.altStore || 'store') : lvFill(UI.shop.cmpViewStore, ['s', p.altStore || '']);
        return '<article class="bw-prod">' +
          '<div class="bw-prod-top">' +
          '<span class="bw-brand">' + esc(p.brand) + '</span>' +
          '<b class="bw-pname">' + esc(p.name) + '</b>' +
          (p.checked ? '<span class="bw-checked">' + esc((p.store || '') + ' · ' + p.checked + UI.shop.cmpCheckedOn) + '</span>' : '') +
          '</div>' +
          '<div class="bw-money">' +
          '<span class="bw-mp"><em class="bw-mk">' + esc(cols.price || '') + '</em><b>' + esc(price) + '</b>' + (p.size ? '<em>· ' + esc(p.size) + '</em>' : '') + '</span>' +
          '<span class="bw-mper">' + esc((cols.per10 || '10ml당') + ' ' + per) + '</span>' +
          '</div>' +
          row(cols.core, p.core) + row(cols.corePct, p.corePct) +
          row(cols.synergy, p.synergy) + row(cols.synergyPct, p.synergyPct) +
          row(cols.effect, p.effect) + row(cols.texture, p.texture) +
          (p.pick ? '<p class="bw-pick"><b>' + esc(cols.pick || '') + '</b>' + esc(p.pick) + '</p>' : '') +
          '<span class="prc-btns">' +
          (url ? '<a class="prc-btn prc-btn-cp" href="' + esc(url) + '" target="_blank" rel="noopener sponsored"' +
            ' aria-label="' + esc(p.brand + ' ' + p.name + ' ' + go) + '">' + esc(go) + ' →</a>' : '') +
          (alt ? '<a class="prc-btn prc-btn-oy" href="' + esc(alt) + '" target="_blank" rel="noopener"' +
            ' aria-label="' + esc(p.brand + ' ' + p.name + ' ' + altGo) + '">' + esc(altGo) + ' →</a>' : '') +
          '</span>' +
          '</article>';
      }).join('') + '</div>' +
      (SHOP_NOTE ? '<p class="bw-note">' + esc(SHOP_NOTE) + '</p>' : '') +
      '</div>');

    /* 기존 자료 보존 — 팔리지 않는 제품·조합은 그대로 아래에 */
    if (r.bans && r.bans.length) {
      out.push('<div class="rx-item banned">' +
        '<div class="rx-k"><i>5</i>' + esc(UI.tbl.avoidK) + '</div>' +
        '<div class="tags">' + r.bans.map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('') + '</div>' +
        '</div>');
    }
    out.push('</section>');
    return out.join('');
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

  /* 피부 상태별 토너 추천 결과 카드 (2026-12-22) — 세안제 가이드와 같은 rx 카드 틀.
     맨 위에 핵심 효과 한 줄(배지 + 설명), 그 아래 추천 제형 · 도움 성분 · 피할 것 · 토너 사용 팁 4칸.
     대표 3제품 비교 카드는 결과 화면의 shopBlock(shopIds → cmp 캐러셀)이 그대로 그립니다. */
  function tonerResultHtml(r) {
    var bans = r.bans.map(function (x) { return '<span class="tag-x">' + esc(x) + '</span>'; }).join('');
    var how = r.how.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    return '<section class="rx toner-rx" aria-label="' + esc(r.name) + ' 추천">' +
      rxHead(r) +
      (r.effect ? '<div class="toner-eff"><span class="toner-eff-k">' + esc(UI.shop.tonerEff) + '</span>' +
        '<b class="toner-eff-v">' + esc(r.effect) + '</b>' +
        (r.effectNote ? '<span class="toner-eff-n">' + esc(r.effectNote) + '</span>' : '') + '</div>' : '') +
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
      '<div class="rx-k"><i>4</i>토너 사용 팁</div>' +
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

  /* ---------------- 바로가기(딥링크) — ?cmp= · ?item= · ?asin= (2026-12-30) ----------------
     쇼츠·릴스 설명의 주소로 들어오면 앱을 열자마자 그 성분·제품 비교 카드를 펼쳐 보여 줍니다.
     · ?cmp=<COMPARE 키>   예) ?cmp=toner-hydration · ?cmp=ceramide · ?cmp=retinol
     · ?item=<제품·성분 id 또는 브랜드/제품명>   예) ?item=toner-dokdo · ?item=retinol
     · ?asin=<아마존 ASIN>   예) ?asin=B08FM1DL19
     값이 없거나 자료에 없는 값이면 기존 홈 화면 그대로 열립니다.
     언어는 ?lang=ko|en, 또는 /Skin-Care/en/?… 경로(en/index.html 이 ?lang=en 으로 넘김)로 정해집니다. */

  function deepRaw(name) {
    var q = '';
    try { q = String(location.search || ''); } catch (e) { return ''; }
    var m = q.match(new RegExp('[?&]' + name + '=([^&#]*)', 'i'));
    if (!m) return '';
    var v = m[1].replace(/\+/g, ' ');
    try { v = decodeURIComponent(v); } catch (e) { /* 인코딩이 깨져 있어도 원문 그대로 */ }
    return String(v || '').trim();
  }

  function deepNorm(v) {
    return String(v === undefined || v === null ? '' : v).toLowerCase().replace(/\s+/g, ' ').trim();
  }

  /* 문자열 하나가 어떤 COMPARE 키를 가리키는지 — 키·이름(한·영 이름 모두)으로 찾습니다 */
  function deepCmpKey(raw) {
    var q = deepNorm(raw);
    if (!q) return '';
    var i, c, packs = [COMPARE], other;
    for (i = 0; i < COMPARE.length; i++) if (deepNorm(COMPARE[i].key) === q) return COMPARE[i].key;
    var slug = deepNorm(q.replace(/[\s_]+/g, '-'));
    for (i = 0; i < COMPARE.length; i++) if (deepNorm(COMPARE[i].key) === slug) return COMPARE[i].key;
    /* 지금 언어에 없는 이름은 다른 언어 자료의 이름으로 찾아 같은 키를 씁니다 */
    if (typeof ISG !== 'undefined' && ISG && ISG.ko && ISG.en) {
      other = LANG === 'en' ? ISG.ko : ISG.en;
      if (other && other.d && other.d.COMPARE) packs.push(other.d.COMPARE);
    }
    for (var k = 0; k < packs.length; k++) {
      for (i = 0; i < packs[k].length; i++) {
        c = packs[k][i];
        if (!prcIndex()[c.key]) continue;
        var n = deepNorm(c.name);
        if (q.length >= 2 && n && (n === q || n.indexOf(q) > -1 || q.indexOf(n) > -1)) return c.key;
      }
    }
    return '';
  }

  /* 성분표(연고·성분표 탭) 성분 중 id 또는 이름이 맞는 것 */
  function deepIngFind(raw) {
    var q = deepNorm(raw);
    if (!q) return null;
    var k, i, arr, h, n, en;
    for (k = 0; k < TBL_KEYS.length; k++) {
      if (TBL_KEYS[k] === 'oint') continue;
      arr = tblArr(TBL_KEYS[k]);
      for (i = 0; i < arr.length; i++) if (deepNorm(arr[i].id) === q) return { cat: TBL_KEYS[k], item: arr[i] };
    }
    for (k = 0; k < TBL_KEYS.length; k++) {
      if (TBL_KEYS[k] === 'oint') continue;
      arr = tblArr(TBL_KEYS[k]);
      for (i = 0; i < arr.length; i++) {
        h = arr[i]; n = deepNorm(h.name); en = deepNorm(h.en || '');
        if (q.length >= 2 && ((n && n === q) || (en && en === q))) return { cat: TBL_KEYS[k], item: h };
      }
    }
    return null;
  }

  /* 그 비교 카드(COMPARE 키)에 해당하는 성분표 성분 — 「성분 자세히 보기」 버튼에 씁니다 */
  function deepIngForCmp(key) {
    if (!key) return null;
    var k, i, arr, h, lk;
    for (k = 0; k < TBL_KEYS.length; k++) {
      if (TBL_KEYS[k] === 'oint') continue;
      arr = tblArr(TBL_KEYS[k]);
      for (i = 0; i < arr.length; i++) {
        h = arr[i];
        lk = h.shop ? shopById(h.shop) : null;
        if (lk && lk.cmp === key) return { cat: TBL_KEYS[k], item: h };
      }
    }
    return null;
  }

  /* 상품 링크(SHOP_LINKS)에서 id → 없으면 이름으로 찾기 */
  function deepLinkFind(raw) {
    var q = deepNorm(raw);
    if (!q) return null;
    var i, j, l, names, nm;
    for (i = 0; i < SHOP_LINKS.length; i++) if (deepNorm(SHOP_LINKS[i].id) === q) return SHOP_LINKS[i];
    for (i = 0; i < SHOP_LINKS.length; i++) {
      l = SHOP_LINKS[i];
      if (!l.cmp) continue;
      names = [l.short, l.product, l.brief, l.q, l.ing];
      for (j = 0; j < names.length; j++) {
        nm = deepNorm(names[j]);
        if (nm && q.length >= 3 && (nm === q || nm.indexOf(q) > -1 || q.indexOf(nm) > -1)) return l;
      }
    }
    return null;
  }

  /* 비교 카드 안에서 그 상품 링크가 몇 번째 제품인지 (asin · 링크 · 이름 순) */
  function deepHitOfLink(c, link) {
    if (!c || !link) return -1;
    var i, p;
    for (i = 0; i < c.products.length; i++) {
      p = c.products[i];
      if (link.amz && p.asin && String(p.asin).toUpperCase() === String(link.amz).toUpperCase()) return i;
      if (link.url && p.url && p.url === link.url) return i;
      if (link.url && p.altUrl && p.altUrl === link.url) return i;
      /* 2026-12-31 — 쿠팡 link.url 없이 올리브영 oy 배열만 있는 제품도 ?item=<id> 로 그 카드를 강조 */
      if (link.oy) for (var k = 0; k < link.oy.length; k++) {
        if (link.oy[k] && link.oy[k].url && (p.url === link.oy[k].url || p.altUrl === link.oy[k].url)) return i;
      }
    }
    var ln = deepNorm([link.short, link.product, link.brief, link.q].filter(Boolean).join(' '));
    if (ln) {
      for (i = 0; i < c.products.length; i++) {
        p = c.products[i];
        var pn = deepNorm((p.brand || '') + ' ' + (p.name || ''));
        if (pn && (pn === ln || pn.indexOf(ln) > -1 || ln.indexOf(pn) > -1)) return i;
      }
    }
    return -1;
  }

  /* 비교 카드 안에서 브랜드·제품명에 그 낱말이 든 제품이 몇 번째인지 */
  function deepHitOfText(c, raw) {
    if (!c) return -1;
    var q = deepNorm(raw);
    if (!q) return -1;
    var i, p, pn, bn;
    for (i = 0; i < c.products.length; i++) {
      p = c.products[i];
      bn = deepNorm(p.brand || '');
      pn = deepNorm((p.brand || '') + ' ' + (p.name || ''));
      if (pn === q || bn === q || (pn && pn.indexOf(q) > -1) || (q.length >= 3 && pn && q.indexOf(pn) > -1)) return i;
    }
    return -1;
  }

  /* ?cmp= · ?item= · ?asin= 을 비교 키 하나(+ 강조할 제품 index)로 풀어 줍니다 */
  function deepResolve(cmpRaw, itemRaw, asinRaw) {
    var out = { key: '', hit: -1 }, i, j, c, lk, idx = prcIndex();
    if (cmpRaw) out.key = deepCmpKey(cmpRaw);

    var asin = String(asinRaw || '').trim().toUpperCase();
    var it = String(itemRaw || '').trim();
    if (!asin && /^B0[A-Z0-9]{8}$/.test(it.toUpperCase())) asin = it.toUpperCase();

    if (asin) {
      for (i = 0; i < COMPARE.length; i++) {
        c = COMPARE[i];
        for (j = 0; j < c.products.length; j++) {
          if (String(c.products[j].asin || '').toUpperCase() !== asin) continue;
          if (!out.key) out.key = c.key;
          if (out.key === c.key) out.hit = j;
        }
        if (out.hit > -1) break;
      }
      if (!out.key) {
        for (i = 0; i < SHOP_LINKS.length; i++) {
          lk = SHOP_LINKS[i];
          if (!lk.cmp || String(lk.amz || '').toUpperCase() !== asin) continue;
          out.key = deepCmpKey(lk.cmp);
          if (out.key) {
            out.hit = deepHitOfLink(idx[out.key], lk);
            if (out.hit < 0) out.hit = deepHitOfText(idx[out.key], [lk.short, lk.product].filter(Boolean).join(' '));
          }
          break;
        }
      }
    }

    if (it && !out.key) {
      out.key = deepCmpKey(it);
      if (!out.key) {
        for (i = 0; i < COMPARE.length; i++) {
          j = deepHitOfText(COMPARE[i], it);
          if (j > -1) { out.key = COMPARE[i].key; out.hit = j; break; }
        }
      }
      if (!out.key) {
        lk = deepLinkFind(it);
        if (lk && lk.cmp) { out.key = deepCmpKey(lk.cmp); if (out.key) out.hit = deepHitOfLink(idx[out.key], lk); }
      }
      if (!out.key) {
        var ing = deepIngFind(it);
        lk = ing && ing.item.shop ? shopById(ing.item.shop) : null;
        if (lk && lk.cmp) { out.key = deepCmpKey(lk.cmp); if (out.key) out.hit = deepHitOfLink(idx[out.key], lk); }
      }
      if (!out.key) {
        /* 고민 결과 id → 그 결과의 상품 링크 가운데 첫 비교 카드 */
        var r = (typeof resultById === 'function') ? resultById(it) : null;
        if (r && r.shopIds) {
          for (i = 0; i < r.shopIds.length; i++) {
            lk = shopById(r.shopIds[i]);
            if (lk && lk.cmp) { out.key = deepCmpKey(lk.cmp); if (out.key) out.hit = deepHitOfLink(idx[out.key], lk); break; }
          }
        }
      }
    }

    /* 키는 정해졌는데 강조할 제품이 아직 없으면 ?item= 값으로 한 번 더 찾습니다 */
    if (out.key && out.hit < 0 && idx[out.key] && it) {
      out.hit = deepHitOfText(idx[out.key], it);
      if (out.hit < 0) { lk = deepLinkFind(it); if (lk) out.hit = deepHitOfLink(idx[out.key], lk); }
    }
    return out;
  }

  /* 앱을 열 때 주소의 바로가기 값을 읽어 화면 상태로 옮깁니다 */
  function deepFromUrl() {
    var cmpRaw = deepRaw('cmp'), itemRaw = deepRaw('item'), asinRaw = deepRaw('asin');
    if (!cmpRaw && !itemRaw && !asinRaw) return;
    var r = deepResolve(cmpRaw, itemRaw, asinRaw);
    if (!r.key || !prcOf({ cmp: r.key })) return;   /* 모르는 값이면 기존 홈 그대로 */
    S.deep = r.key;
    S.deepHit = r.hit;
    S.deepItem = itemRaw;
    S.deepAsin = asinRaw;
    S.tab = 'pick';
    S.legal = '';
  }

  /* 주소에서 cmp·item·asin 꼬리표만 떼어 냅니다 (홈으로 돌아갈 때) */
  function deepUrlClear() {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      var href = String(location.href || '');
      var hash = '', hAt = href.indexOf('#');
      if (hAt > -1) { hash = href.slice(hAt); href = href.slice(0, hAt); }
      var qAt = href.indexOf('?');
      if (qAt === -1) return;
      var base = href.slice(0, qAt), q = href.slice(qAt + 1), keep = [];
      q.split('&').forEach(function (kv) {
        if (!kv) return;
        if (/^(cmp|item|asin)=/i.test(kv)) return;
        keep.push(kv);
      });
      history.replaceState(null, '', base + (keep.length ? '?' + keep.join('&') : '') + hash);
    } catch (e) { /* file:// 등에서는 그대로 둡니다 */ }
  }

  /* 바로가기 화면에서 빠져나오기 — 상태를 지우고 주소 꼬리표도 정리합니다 */
  function deepClose() {
    S.deep = '';
    S.deepHit = -1;
    S.deepItem = '';
    S.deepAsin = '';
    deepUrlClear();
  }

  /* 강조한 제품 카드로 스크롤 (가로 캐러셀 안에서도 보이도록) */
  function deepPaint() {
    if (typeof document === 'undefined') return;
    var run = function () {
      var el = document.querySelector('#app .prc-card.is-hit');
      if (!el) return;
      try { el.scrollIntoView({ block: 'center', inline: 'center' }); }
      catch (e) { try { el.scrollIntoView(); } catch (e2) { /* ignore */ } }
    };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(function () { requestAnimationFrame(run); });
    else if (typeof setTimeout === 'function') setTimeout(run, 60);
  }

  /* 바로가기 화면 — 비교 카드 하나를 펼쳐 보여 줍니다 */
  function viewDeep() {
    var c = prcOf({ cmp: S.deep });
    if (!c) return '';
    var d = UI.deep || {};
    var hit = (S.deepHit >= 0 && S.deepHit < c.products.length) ? S.deepHit : -1;
    var out = [];
    out.push('<header class="mast small">' +
      mastTop() +
      '<h1 class="mast-h">' + esc(d.head || '제품 비교') + '</h1>' +
      (d.sub ? '<p class="mast-p">' + esc(d.sub) + '</p>' : '') +
      '</header>');
    out.push('<section class="deepsec">');
    out.push('<div class="tblnav"><button type="button" class="tblback" data-act="deep-home">' + esc(d.home || '← 홈으로') + '</button></div>');
    out.push('<article class="deepcard" aria-label="' + esc(c.name) + '">' + prcCarouselHtml({ cmp: c.key }, hit) + '</article>');
    var ing = deepIngForCmp(c.key);
    if (ing) {
      out.push('<button type="button" class="deepmore" data-act="deep-ing" data-val="' + esc(ing.cat + ':' + ing.item.id) + '">' +
        esc(lvFill(d.more || '{name} 성분 자세히 보기 →', ['name', ing.item.name])) + '</button>');
    }
    /* 하단 제휴 고지·참고 기준·의학 면책·약관은 한 블록으로 묶습니다 — shimmer 테마에서
       프로스트 크림 박스 하나로 감싸 배경 광채와 분리하고(2027-01-02), 다른 테마는 그대로입니다. */
    out.push('<div class="deep-foot">' + shopNoteHtml() + reviewNoteHtml() + footNote() + '</div>');
    out.push('</section>');
    return '<div class="view deep-view">' + out.join('') + '</div>';
  }

  /* ---------------- 연고·성분표 탭 — 8개 1차 카테고리 (2026-12-17 사용자 요청) --------------
     ① 연고: 기존 OINTMENTS·ointTips·ointRules·tripTip 그대로 보존 (새 화장품 제휴 링크를 붙이지 않음)
     ②~⑧ 화장품 성분: data.js의 성분표 7벌을 그대로 써서 카테고리 → 성분 → 상세로 들어갑니다.
     성분 상세에는 역할·작용 원리·추천 피부·시너지 성분·병용 주의·관련 제품(쿠팡·올리브영)이 나옵니다. */

  var TBL_KEYS = ['oint', 'hyd', 'bar', 'bri', 'wr', 'ex', 'so', 'ao'];

  function tblCats() { return (UI.tbl && UI.tbl.cats) || []; }

  function tblCat(id) {
    var cs = tblCats();
    for (var i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i];
    return cs[0] || null;
  }

  function tblKey() {
    return TBL_KEYS.indexOf(S.tbl) > -1 ? S.tbl : '';
  }

  function tblArr(key) {
    if (key === 'hyd') return HYDRATION;
    if (key === 'bar') return BARRIER;
    if (key === 'bri') return BRIGHT;
    if (key === 'wr') return WRINKLE;
    if (key === 'ex') return EXFOL;
    if (key === 'so') return SOOTHE;
    if (key === 'ao') return ANTIOX;
    return [];
  }

  /* 성분 이름 ↔ 성분표 항목 — 궁합(시너지) 성분을 눌러 바로 옮겨 갈 때 */
  function ingByName(name) {
    for (var k = 0; k < TBL_KEYS.length; k++) {
      var arr = tblArr(TBL_KEYS[k]);
      for (var i = 0; i < arr.length; i++) {
        if (arr[i].name === name) return { cat: TBL_KEYS[k], item: arr[i] };
      }
    }
    return null;
  }

  /* 그 성분과 같은 날 겹치면 피하라는 기존 BANS 문장 (병용 주의) */
  function ingBans(name) {
    var out = [], n = String(name || '').replace(/\s*\(.*?\)\s*/g, '');
    if (!n) return out;
    for (var i = 0; i < BANS.length; i++) {
      var a = String(BANS[i].a || ''), b = String(BANS[i].b || '');
      if (a.indexOf(n) > -1 || b.indexOf(n) > -1 || n.indexOf(a) > -1 || n.indexOf(b) > -1) out.push(BANS[i]);
    }
    return out;
  }

  /* ---------------- 연고·성분표 탭 — 3단계 드릴다운 (2026-12-17 사용자 요청) --------------
     1단계: 8개 카테고리 버튼만 (S.tbl = '')
     2단계: 고른 카테고리의 목록만 (연고 선택 리스트 / 성분 선택 리스트)
     3단계: 고른 연고·성분 하나의 상세 (연고: 설명·바르는 순서·홈케어 5·피할 조합 / 성분: 역할·원리·시너지·주의·제품)
     ① 연고는 기존 OINTMENTS·ointTips·ointRules·tripTip 데이터를 그대로 쓰고, 고른 연고 것만 골라 보여 줍니다.
     새 화장품 제휴 링크를 붙이지 않습니다. */

  /* 3단계에서 고른 항목 — 연고는 S.toint, 성분은 카테고리별 S[hyd]… */
  function tblSel(key) {
    if (key === 'oint') return S.toint || '';
    return S[key] || '';
  }

  function tblClearSel() {
    S.toint = '';
    for (var i = 0; i < TBL_KEYS.length; i++) S[TBL_KEYS[i]] = '';
    S.tblSrc = '';
  }

  /* ---------------- 연고·성분표 검색 (2026-12-22 사용자 요청) ----------------
     1단계 화면 맨 위의 검색창에서 화장품 성분 54종과 약국 연고 전체를 한 번에 찾습니다.
     공백·기호·대소문자를 무시한 부분 일치로 이름 → 영문/INCI → 별칭·약어 → 핵심 역할 →
     소속 카테고리 순으로 가까운 결과를 위에 둡니다. */

  /* 데이터에 없는 통용 이름·약어 — id 기준이라 한국어·영어 화면 모두에서 찾을 수 있습니다 */
  var TBL_ALIAS = {
    ha: ['히알루론', '히아루론산', 'hyaluron', 'hyaluronate', 'HA'],
    glycerin: ['글리세롤', 'glycerol'],
    panthenol: ['덱스판테놀', 'dexpanthenol', '판토텐산', '비타민 B5', 'vitamin B5', 'B5'],
    betaglucan: ['베타 글루칸', 'beta glucan'],
    urea: ['요소', '카바마이드', 'carbamide'],
    sodiumpca: ['소듐 피씨에이', 'PCA'],
    trehalose: ['트레할로스'],
    propanediol: ['프로판디올'],
    butyleneglycol: ['부틸렌 글라이콜', 'butylene glycol'],
    ceramide: ['세라마이드'],
    cholesterol: ['콜레스테롤'],
    fattyacids: ['지방산', 'fatty acid'],
    squalane: ['스쿠알렌', 'squalene'],
    shea: ['시어 버터', 'shea'],
    phytosphingosine: ['피토스핑고신'],
    petrolatum: ['바세린', 'vaseline', 'petroleum jelly'],
    mineraloil: ['미네랄 오일', '광물유'],
    dimethicone: ['디메티콘', '실리콘 오일', 'silicone oil'],
    vitaminc: ['아스코빅애씨드', '아스코르빅애씨드', 'ascorbic acid', 'ascorbyl', '비타민C'],
    niacinamide: ['나이아신', '니코틴산아미드', 'nicotinamide', '비타민 B3', 'vitamin B3', 'B3'],
    arbutin: ['알부틴', 'alpha arbutin'],
    tranexamic: ['트라넥삼산', 'tranexamic', 'TXA'],
    azelaic: ['아젤라익애씨드', '아젤라산', '아젤라익', 'azelaic'],
    kojic: ['코직산', 'kojic'],
    glutathione: ['글루타치온', 'L-glutathione'],
    bisabolol: ['비사보롤', '알파비사보롤', 'alpha-bisabolol'],
    butylresorcinol: ['부틸레조시놀', '4-부틸레조시놀', 'butylresorcinol'],
    retinol: ['비타민 A', 'vitamin A', '비타민A'],
    retinal: ['레티날데하이드', 'retinaldehyde'],
    retinylp: ['레티닐 팔미테이트', 'retinyl palmitate'],
    peptide: ['펩타이드'],
    adenosine: ['아데노신'],
    bakuchiol: ['바쿠치올'],
    vitamine: ['토코페롤', 'tocopherol', '비타민E', 'vitamin E'],
    ferulic: ['페룰릭산', '페룰산'],
    salicylic: ['살리실산', '살리실릭산', 'BHA', 'beta hydroxy acid'],
    glycolic: ['글리콜산', '글라이콜산', 'AHA', 'alpha hydroxy acid'],
    lactic: ['젖산', '락틱산', 'AHA', 'alpha hydroxy acid'],
    mandelic: ['만델릭산', 'AHA', 'alpha hydroxy acid'],
    pha: ['폴리하이드록시산', '글루코노락톤', 'gluconolactone'],
    lha: ['카프릴로일살리실산', 'capryloyl salicylic acid'],
    centella: ['병풀', '시카', 'cica', 'centella'],
    madecassoside: ['시카', 'cica'],
    asiaticoside: ['시카', 'cica'],
    allantoin: ['알란토인'],
    greentea: ['녹차', '그린티', 'green tea'],
    oatmeal: ['귀리', '오트', 'oat', 'oatmeal'],
    aloe: ['알로에'],
    licorice: ['감초', 'licorice'],
    q10: ['코엔자임', '코엔자임Q10', 'coenzyme', 'CoQ10', '유비퀴논', 'ubiquinone'],
    resveratrol: ['레스베라트롤'],
    astaxanthin: ['아스타잔틴'],
    catechin: ['카테킨', 'EGCG']
  };

  /* 공백·기호·대소문자를 무시하고 맞추기 위한 정규화 (한국어·영어 모두) */
  function tblNorm(v) {
    return String(v === undefined || v === null ? '' : v).toLowerCase()
      .replace(/[\s\u00B7\-_.,\/\\()+%~·•'"‘’“”:;]+/g, '');
  }

  function tblQn() { return tblNorm(S.tblQ); }

  /* 문자열 하나가 검색어를 담고 있으면 0에 가까운 점수, 없으면 99 */
  function tblHit(q, text, base) {
    var n = tblNorm(text);
    if (!n) return 99;
    var at = n.indexOf(q);
    if (at === -1) return 99;
    if (at === 0) return base + (n.length === q.length ? 0 : 1);
    return base + 2;
  }

  function tblIngScore(q, cat, h) {
    var best = tblHit(q, h.name, 0), n, i;
    n = tblHit(q, h.en, 3); if (n < best) best = n;
    n = tblHit(q, h.id, 6); if (n < best) best = n;
    var al = TBL_ALIAS[h.id];
    if (al) for (i = 0; i < al.length; i++) { n = tblHit(q, al[i], 6); if (n < best) best = n; }
    n = tblHit(q, h.key, 9); if (n < best) best = n;
    if (cat) {
      /* 카테고리 이름 끝의 '성분'은 모든 곳에 붙어 있어 빼고 맞춥니다 */
      n = tblHit(q, String(cat.label || '').replace(/\s*성분\s*$/, '').replace(/\s*ingredients\s*$/i, ''), 12);
      if (n < best) best = n;
      n = tblHit(q, cat.hint, 14); if (n < best) best = n;
    }
    return best;
  }

  function tblOintScore(q, o) {
    var best = tblHit(q, o.name, 0), n, i, j, alts = o.altOint || [];
    n = tblHit(q, o.ing, 3); if (n < best) best = n;
    n = tblHit(q, o.id, 6); if (n < best) best = n;
    for (i = 0; i < alts.length; i++) {
      n = tblHit(q, alts[i].same, 8); if (n < best) best = n;
      var names = alts[i].names || [];
      for (j = 0; j < names.length; j++) { n = tblHit(q, names[j], 7); if (n < best) best = n; }
    }
    n = tblHit(q, o.when, 11); if (n < best) best = n;
    n = tblHit(q, o.key, 12); if (n < best) best = n;
    n = tblHit(q, o.cls, 14); if (n < best) best = n;
    return best;
  }

  /* 검색 결과 — 성분(7개 카테고리)과 연고를 한 목록에 모아 가까운 순으로 */
  function tblSearchList(q) {
    var out = [], i, k, ord = 0;
    if (!q) return out;
    for (k = 0; k < TBL_KEYS.length; k++) {
      var key = TBL_KEYS[k], cat = tblCat(key);
      if (key === 'oint') {
        for (i = 0; i < OINTMENTS.length; i++) {
          var o = OINTMENTS[i], os = tblOintScore(q, o);
          if (os < 99) out.push({ kind: 'oint', key: 'oint', id: o.id, name: o.name, sub: o.ing || '', note: o.key || '', rx: !!o.rx, cat: cat, score: os, ord: ord++ });
        }
      } else {
        var arr = tblArr(key);
        for (i = 0; i < arr.length; i++) {
          var h = arr[i], is = tblIngScore(q, cat, h);
          if (is < 99) out.push({ kind: 'ing', key: key, id: h.id, name: h.name, sub: h.en || '', note: h.key || h.role || '', rx: false, cat: cat, score: is, ord: ord++ });
        }
      }
    }
    out.sort(function (a, b) { return (a.score - b.score) || (a.ord - b.ord); });
    return out;
  }

  function tblFind(key, id) {
    var i, arr;
    if (key === 'oint') {
      for (i = 0; i < OINTMENTS.length; i++) if (OINTMENTS[i].id === id) return OINTMENTS[i];
      return null;
    }
    arr = tblArr(key);
    for (i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }

  var TBL_ICO_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="M15.6 15.6 20 20"/></svg>';

  /* 1단계 맨 위 검색창 — X 버튼은 검색어가 있을 때만 보입니다 */
  function tblSearchBoxHtml() {
    var t = UI.tbl || {}, q = S.tblQ || '';
    return '<div class="tblsearch" role="search">' +
      '<span class="tblsearch-ico" aria-hidden="true">' + TBL_ICO_SEARCH + '</span>' +
      '<input id="tblSearch" class="tblsearch-in" type="text" inputmode="search" enterkeyhint="search"' +
      ' autocomplete="off" autocapitalize="off" spellcheck="false"' +
      ' aria-label="' + esc(t.searchAria || t.searchPh || '') + '"' +
      ' placeholder="' + esc(t.searchPh || '') + '" value="' + esc(q) + '">' +
      '<button type="button" id="tblSearchX" class="tblsearch-x" data-act="tbl-q-clear"' +
      ' aria-label="' + esc(t.searchClear || '') + '"' + (q ? '' : ' hidden') + '>×</button>' +
      '</div>';
  }

  /* 검색 결과 카드 한 장 — 성분은 소속 카테고리, 연고는 '연고'(처방이면 전문의약품 표시) */
  function tblResRow(r) {
    var t = UI.tbl || {}, over = r.cat ? r.cat.label : '';
    if (r.kind === 'oint' && r.rx) over = (over || '') + (over ? ' · ' : '') + (t.rxTag || '');
    return '<button type="button" class="tblres-row' + (r.rx ? ' rx' : '') + '" data-act="tbl-res"' +
      ' data-val="' + esc(r.key + ':' + r.id) + '"' +
      ' aria-label="' + esc(r.name + ' — ' + r.note) + '">' +
      '<span class="tblres-main">' +
      (over ? '<span class="tblres-cat">' + esc(over) + '</span>' : '') +
      '<span class="tblres-t"><b>' + esc(r.name) + '</b>' + (r.sub && tblNorm(r.sub) !== tblNorm(r.name) ? '<em>' + esc(r.sub) + '</em>' : '') + '</span>' +
      (r.note ? '<span class="tblres-k">' + esc(r.note) + '</span>' : '') +
      '</span>' +
      '<span class="tblres-go" aria-hidden="true">' + CHEV + '</span>' +
      '</button>';
  }

  function tblSearchOutHtml(qn) {
    var t = UI.tbl || {}, list = tblSearchList(qn), out = [], i;
    if (!list.length) {
      return '<div class="tblres-empty" role="status">' +
        '<p class="tblres-empty-t">' + esc(t.searchEmpty || '') + '</p>' +
        '<p class="tblres-empty-s">' + esc(t.searchEmptySub || '') + '</p>' +
        '</div>';
    }
    out.push('<p class="tblres-count" role="status">' + esc(lvFill((list.length === 1 && t.searchCountOne) ? t.searchCountOne : (t.searchCount || '{n}'), ['n', list.length])) + '</p>');
    out.push('<div class="tblres">');
    for (i = 0; i < list.length; i++) out.push(tblResRow(list[i]));
    out.push('</div>');
    return out.join('');
  }

  /* 검색어가 바뀔 때 — 입력창은 그대로 두고 결과 영역과 카테고리 목록만 바꿉니다 */
  function tblSearchPaint() {
    if (typeof document === 'undefined' || !document.getElementById) return;
    var qn = tblQn(), out = document.getElementById('tblSearchOut'),
        cats = document.getElementById('tblCatsWrap'), x = document.getElementById('tblSearchX');
    if (cats) { if (qn) cats.setAttribute('hidden', ''); else cats.removeAttribute('hidden'); }
    if (x) { if (S.tblQ) x.removeAttribute('hidden'); else x.setAttribute('hidden', ''); }
    if (!out) return;
    if (qn) { out.innerHTML = trHtml(tblSearchOutHtml(qn)); out.removeAttribute('hidden'); }
    else { out.innerHTML = ''; out.setAttribute('hidden', ''); }
  }

  function tblBackHtml(withList) {
    var t = UI.tbl || {};
    /* 2단계 — 전체 카테고리 버튼은 상단 대신 화면 오른쪽 아래 플로팅 버튼으로 (2026-12-20 사용자 요청) */
    if (!withList) return '';
    var fromSearch = S.tblSrc === 'search' && !!tblQn();
    return '<div class="tblnav">' +
      '<button type="button" class="tblback" data-act="tbl-back">' + esc(fromSearch ? (t.backSearch || t.backList) : t.backList) + '</button>' +
      '<button type="button" class="tblback" data-act="tbl-home">' + esc(t.backCats) + '</button>' +
      '</div>';
  }

  /* 2단계 화면 오른쪽 아래 — 전체 카테고리로 돌아가는 플로팅 버튼 */
  function tblFabHtml() {
    var t = UI.tbl || {};
    return '<button type="button" class="tblback tblfab" data-act="tbl-home">' + esc(t.backCats) + '</button>';
  }

  /* 1단계 — 8개 카테고리 선택 버튼만 (번호 없이 큰 1열 카드, 2026-12-20) */
  function tblCatsHtml() {
    var t = UI.tbl || {}, cats = tblCats(), out = [], i;
    out.push('<nav class="tblcats" aria-label="' + esc(t.head || '연고·성분표') + '">');
    for (i = 0; i < cats.length; i++) {
      out.push('<button type="button" class="tblcat" data-act="tbl" data-val="' + esc(cats[i].id) + '">' +
        '<span class="tblcat-b"><b>' + esc(cats[i].label) + '</b>' +
        '<span class="tblcat-h">' + esc(cats[i].hint || '') + '</span></span>' +
        '<span class="tblcat-go" aria-hidden="true">' + CHEV + '</span>' +
        '</button>');
    }
    out.push('</nav>');
    return out.join('');
  }

  /* 2단계 — 연고 하나 고르는 줄 (이름·성분·한 줄 요약만) */
  function ongPickRow(o) {
    return '<button type="button" class="ongrow' + (o.rx ? ' rx' : '') + '" data-act="tbl-oint" data-val="' + esc(o.id) + '"' +
      ' aria-label="' + esc(o.name + ' — ' + o.key) + '">' +
      '<span class="ongrow-t"><b>' + esc(o.name) + '</b>' +
      (o.rx ? '<span class="ong-rx-tag">' + esc(UI.tbl.rxTag) + '</span>' : '') +
      '<em>' + esc(o.ing) + '</em></span>' +
      '<span class="ongrow-k">' + esc(o.key) + '</span></button>';
  }

  function tblOintListHtml() {
    var t = UI.tbl || {}, out = [], otc = [], rx = [], i;
    out.push(tblBackHtml(false));
    out.push('<div class="tblhead"><span class="tblk">' + esc(t.catK) + '</span>' +
      '<h2 class="tblh">' + esc(tblCat('oint').label) + '</h2>' +
      '<p class="tblp">' + esc(tblCat('oint').hint) + ' — ' + esc(t.ointPick) + '</p></div>');
    /* 일반의약품과 전문의약품을 한 목록에 섞지 않습니다 — 2026-12-12 안전 개선 */
    for (i = 0; i < OINTMENTS.length; i++) (OINTMENTS[i].rx ? rx : otc).push(OINTMENTS[i]);
    out.push('<div class="ongpick">');
    for (i = 0; i < otc.length; i++) out.push(ongPickRow(otc[i]));
    out.push('</div>');
    if (rx.length) {
      out.push('<div class="ong-rx-h" role="note">' +
        '<b>' + esc(t.rxK) + '</b><span>' + esc(t.rxNote) + '</span></div>');
      out.push('<div class="ongpick rx">');
      for (i = 0; i < rx.length; i++) out.push(ongPickRow(rx[i]));
      out.push('</div>');
    }
    out.push(tblFabHtml());
    return out.join('');
  }

  /* 2단계 — 성분 하나 고르는 목록 (이름·영문·핵심 역할만)
     2026-12-20 사용자 요청 — 긴 한 줄 설명 대신 data.js의 key(핵심 역할 키워드)를 짧게 강조.
     3단계 상세의 h.role 원문은 그대로 둡니다. */
  function tblIngListHtml(key) {
    var t = UI.tbl || {}, cat = tblCat(key), arr = tblArr(key), out = [], i, h;
    out.push(tblBackHtml(false));
    out.push('<div class="tblhead"><span class="tblk">' + esc(t.catK) + '</span>' +
      '<h2 class="tblh">' + esc(cat.label) + '</h2>' +
      '<p class="tblp">' + esc(lvFill(t.count, ['n', arr.length]) + ' · ' + cat.hint + ' — ' + t.pick) + '</p></div>');
    out.push('<div class="ingpick">');
    for (i = 0; i < arr.length; i++) {
      h = arr[i];
      out.push('<button type="button" class="ingchip" data-act="tbl-' + esc(key) + '" data-val="' + esc(h.id) + '"' +
        ' aria-label="' + esc(h.name + ' — ' + (h.key || h.role)) + '">' +
        '<b>' + esc(h.name) + '</b>' +
        (h.en ? '<em>' + esc(h.en) + '</em>' : '') +
        '<span class="ingchip-role">' + esc(h.key || h.role) + '</span>' +
        '</button>');
    }
    out.push('</div>');
    out.push(tblFabHtml());
    return out.join('');
  }

  /* 3단계 — 연고 하나의 상세 (기존 ongCard 그대로 + 그 연고 것만 고른 안내) */
  function tblOintDetailHtml(o) {
    var t = UI.tbl || {}, out = [];
    out.push(tblBackHtml(true));
    out.push('<div class="tblhead"><span class="tblk">' + esc(t.catK) + ' · ' +
      esc(tblCat('oint').label) + '</span></div>');
    out.push('<div class="ong-list">' + ongCard(o) + '</div>');
    out.push(ointTipsHtml(o));
    out.push(ointRulesHtml(o));
    out.push(tripTipHtml(o));
    out.push(homeBaseHtml('매일 지키는 홈케어 5'));
    out.push(bansHtml(o));
    out.push('<p class="foot-note">' + esc(t.foot) + '</p>');
    out.push(shopNoteHtml());
    out.push(reviewNoteHtml());
    out.push(legalLinksHtml());
    return out.join('');
  }

  /* 이 연고와 겹치는 금지 조합인지 — 이름·성분 글자로 봅니다 */
  function banHitsOint(b, o) {
    var a = String(b.a || ''), bb = String(b.b || ''), i, t;
    if (o.name && (a.indexOf(o.name) > -1 || bb.indexOf(o.name) > -1)) return true;
    var toks = String(o.ing || '').split(/\s*\+\s*/);
    for (i = 0; i < toks.length; i++) {
      t = toks[i].replace(/\(.*?\)/g, '').replace(/[0-9][0-9.,~–\-]*\s*(%|mg\/g|mg\/ml|mg|ml|g)?/g, '').trim();
      if (t.length < 2) continue;
      if (a.indexOf(t) > -1 || bb.indexOf(t) > -1) return true;
    }
    /* 이름·성분 글자로는 안 걸리는 묶음 조합 — 연고 종류로 맞춥니다 */
    var hay = [o.name, o.key, o.when, o.cls].join(' ');
    var pair = a + ' ' + bb;
    if (/여드름 연고|acne treatment/i.test(pair) && /여드름|acne/i.test(hay)) return true;
    if (/각질 제거|Exfoliation|peels/i.test(pair) && /각질제거|각질용해|keratolytic/i.test(String(o.cls || ''))) return true;
    return false;
  }

  /* 같은 조합 목록 — 이 연고와 겹치는 줄을 위에 표시 (2026-12-17) */
  function bansHtml(o) {
    var t = UI.tbl || {}, rel = [], rest = [], i;
    for (i = 0; i < BANS.length; i++) (banHitsOint(BANS[i], o) ? rel : rest).push(BANS[i]);
    function row(b, on) {
      return '<div class="ban-row' + (on ? ' on' : '') + '"><span class="ban-x">✕</span>' +
        '<span class="ban-txt"><span class="ban-combo"><b>' + esc(b.a) + '</b><em>+</em><b>' + esc(b.b) + '</b>' +
        (on ? '<em class="ban-on">' + esc(t.banOn) + '</em>' : '') + '</span>' +
        '<span class="ban-why">' + esc(b.why) + '</span></span></div>';
    }
    return '<section class="bans">' +
      '<h2 class="bans-h">' + esc(t.bansH) + '</h2>' +
      rel.map(function (b) { return row(b, true); }).join('') +
      rest.map(function (b) { return row(b, false); }).join('') +
      '</section>';
  }

  /* 3단계 — 성분 하나의 상세 (기존 성분 카드 그대로) */
  function tblIngDetailHtml(key, h) {
    var t = UI.tbl, l = h.shop ? shopById(h.shop) : null;
    var bans = ingBans(h.name), out = [];
    var warnList = bans.map(function (b) {
      return '<li><b>' + esc(b.a) + '</b><em>+</em><b>' + esc(b.b) + '</b><span>' + esc(b.why) + '</span></li>';
    }).join('');
    var pairs = (h.pairs || []).map(function (p) {
      var hit = ingByName(p);
      if (!hit) return '<span class="ingpair">' + esc(p) + '</span>';
      return '<button type="button" class="ingpair go" data-act="tbl-ing" data-val="' + esc(hit.cat + ':' + hit.item.id) + '">' +
        esc(p) + CHEV + '</button>';
    }).join('');
    out.push(tblBackHtml(true));
    out.push('<div class="tblhead"><span class="tblk">' + esc(t.catK) + ' · ' +
      esc(tblCat(key).label) + '</span></div>');
    out.push('<article class="ingcard" aria-label="' + esc(h.name) + '">');
    out.push('<div class="ingcard-top"><b class="ingcard-n">' + esc(h.name) + '</b>' +
      (h.en ? '<em class="ingcard-en">' + esc(h.en) + '</em>' : '') + '</div>');
    out.push('<p class="ingcard-role">' + esc(h.role) + '</p>');
    if (h.desc) out.push('<div class="bw-row"><span class="bw-k">' + esc(t.desc) + '</span><span class="bw-v">' + esc(h.desc) + '</span></div>');
    if (h['for']) out.push('<div class="bw-row"><span class="bw-k">' + esc(t.forK) + '</span><span class="bw-v">' + esc(h['for']) + '</span></div>');
    if (pairs) out.push('<div class="bw-row"><span class="bw-k">' + esc(t.syn) + '</span><span class="bw-v ingpairs">' + pairs + '</span></div>');
    if (warnList || h.note) {
      out.push('<div class="bw-row is-warn"><span class="bw-k">' + esc(t.warn) + '</span>' +
        '<span class="bw-v">' + (h.note ? '<p class="ingnote"><b>!</b>' + esc(h.note) + '</p>' : '') +
        (warnList ? '<ul class="ingbans">' + warnList + '</ul>' : '') + '</span></div>');
    }
    out.push('<div class="ingcard-shop"><b class="ingcard-k">' + esc(t.prod) + '</b>' +
      prcOrAnchorHtml(l) + naverCards(h.naver) + oyLinksHtml(l) + '</div>');
    out.push('</article>');
    out.push(shopNoteHtml());
    out.push(reviewNoteHtml());
    out.push(legalLinksHtml());
    return out.join('');
  }

  /* 올리브영 병행 가격 — 쿠팡 링크가 발급된 성분은 올리브영 단축링크(oy.run)도 함께
     보여 주어 3제품 캐러셀 옆에서 쿠팡·올리브영 가격을 나란히 볼 수 있게 합니다.
     영어판에는 올리브영을 싣지 않습니다(아마존 링크만). (2026-12-17) */
  function oyLinksHtml(l) {
    if (!l || LANG === 'en' || !l.oy || !l.oy.length) return '';
    return '<div class="ingcard-oy">' + l.oy.map(function (o) {
      var price = o.price ? won(o.price) : '';
      return '<a class="oy-link" href="' + esc(o.url) + '" target="_blank" rel="noopener sponsored"' +
        ' aria-label="' + esc(o.product + ' — ' + UI.tbl.oyAria) + '">' +
        '<span class="oy-k">' + esc(UI.tbl.oyK) + '</span>' +
        '<span class="oy-t">' + esc(o.product) + (price ? '<b>' + price + '</b>' : '') + '</span></a>';
    }).join('') + '</div>';
  }

  function viewTable() {
    var t = UI.tbl || {}, key = tblKey(), out = [];
    out.push('<header class="mast small">' +
      mastTop() +
      '<h1 class="mast-h">' + esc(t.head || '연고·성분표') + '</h1>' +
      '<p class="mast-p">' + esc(t.sub || '약국 연고와 성분을 한눈에.') + '</p>' +
      '</header>');

    if (!key) {
      var qn = tblQn();
      out.push('<section class="tblsec">' + tblSearchBoxHtml() +
        '<div id="tblSearchOut" class="tblsearch-out"' + (qn ? '' : ' hidden') + '>' + (qn ? tblSearchOutHtml(qn) : '') + '</div>' +
        '<div id="tblCatsWrap"' + (qn ? ' hidden' : '') + '>' + tblCatsHtml() + '</div>' +
        '</section>');
    } else if (key === 'oint') {
      var o = S.toint ? ointById(S.toint) : null;
      out.push('<section class="tblsec' + (o ? '' : ' has-fab') + '">' + (o ? tblOintDetailHtml(o) : tblOintListHtml()) + '</section>');
    } else {
      var arr = tblArr(key), sel = tblSel(key), h = null, i;
      for (i = 0; i < arr.length; i++) if (arr[i].id === sel) { h = arr[i]; break; }
      out.push('<section class="tblsec' + (h ? '' : ' has-fab') + '">' + (h ? tblIngDetailHtml(key, h) : tblIngListHtml(key)) + '</section>');
    }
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

  /* ---------------- 2026-12-25 「이 순서 저장」 · 「오늘 바를 순서」 ----------------
     사용자 요청: 세안제부터 마무리까지 추천된 제품을 그 순서 그대로 저장해 두고,
     내가 가진/쓰는 제품을 골라 매일 그 순서를 보며 체크할 수 있게.
     · 결과 화면(단일·복합) — 「이 순서 저장」 버튼 → 고민 이름 + 5단계(세안→…→마무리)
       단계별 추천 제품·설명·사용 시점을 sg_order 한 덩어리로 저장 (한·영 두 벌 문구를 함께 저장)
     · 제품함(viewKit) 최상단 — 「오늘 바를 순서」 카드: 단계별 제품(바꾸기·직접 입력),
       보유 중 토글, 오늘 날짜(YYYY-MM-DD) 기준 발랐어요 체크 + 진행률
     · 오늘 체크는 기존 루틴 체크 키(sg_rt_<날짜>_ord_<단계>)를 써서 날짜가 바뀌면 자동으로 새로 시작하고,
       저장한 순서·고른 제품은 그대로 남습니다. */

  function orderKeyOf(list) {
    return (list || []).map(function (x) { return x && x.id ? x.id : String(x || ''); })
      .filter(function (x) { return !!x; }).join(',');
  }

  function orderGet() {
    var raw = safeGet(ORDER_KEY), o = null;
    if (!raw) return null;
    try { o = JSON.parse(raw); } catch (e) { o = null; }
    if (!o || !o.steps || !o.steps.length) return null;
    return o;
  }

  function ordText(v, lang) {
    if (v && typeof v === 'object') return v[lang || LANG] || v.ko || v.en || '';
    return (v === undefined || v === null) ? '' : String(v);
  }

  function ordStepOf(o, n) {
    for (var i = 0; i < o.steps.length; i++) if (String(o.steps[i].n) === String(n)) return o.steps[i];
    return null;
  }

  function ordShopName(l) {
    return l ? (l.brief || l.short || l.product || '') : '';
  }

  /* 한 언어의 5단계 루틴을 저장용 자료로 — 그 언어 상태(useLang)에서 comboRoutine(list)을 불러 만듭니다.
     단계마다 후보 제품을 「이 단계 고민 추천」(적합도 순) → 줄별 추천 → 약국 연고 순으로 모으고,
     첫 후보를 기본 제품(defKey)으로 둡니다. */
  function ordSnapFor(list, lang) {
    var co = comboRoutine(list);
    if (!co || !co.steps || co.steps.length < 5) return null;
    var steps = [], s, i, j, st, ln, tok, lk, oo, o;
    for (s = 0; s < co.steps.length; s++) {
      st = co.steps[s];
      var cands = [], seen = {};
      function addCand(c) {
        if (!c || !c.key || seen[c.key]) return;
        seen[c.key] = true;
        cands.push(c);
      }
      var pp = st.pickProds || [], ids = [], byId = {};
      for (i = 0; i < pp.length; i++) {
        if (pp[i] && pp[i].link) { ids.push(pp[i].link.id); byId[pp[i].link.id] = pp[i]; }
      }
      var sorted = fitRankIds(ids, st.fit, st.n);
      for (i = 0; i < sorted.length; i++) {
        lk = byId[sorted[i]].link;
        addCand({ key: 'p:' + lk.id, type: 'prod', id: lk.id, name: ordShopName(lk),
          why: fitWhy(st.fit, sorted[i], st.n), when: '' });
      }
      var whens = [];
      for (i = 0; i < st.lines.length; i++) {
        ln = st.lines[i];
        var bs = [];
        for (j = 0; j < (ln.badges || []).length; j++) {
          if (ln.badges[j] && ln.badges[j].t) bs.push(ln.badges[j].t);
        }
        for (j = 0; j < bs.length; j++) if (whens.indexOf(bs[j]) === -1) whens.push(bs[j]);
        var prods = ln.prods || [];
        for (j = 0; j < prods.length; j++) {
          tok = prods[j];
          if (!tok || tok === 'alt-bright') continue;
          if (tok.indexOf('otc:') === 0) {
            oo = comboOintById(tok.slice(4));
            if (oo) addCand({ key: 'o:' + oo.id, type: 'otc', id: oo.id, name: oo.name || '',
              why: oo.key || '', when: bs.join(' · ') });
            continue;
          }
          lk = shopById(tok);
          if (lk) addCand({ key: 'p:' + lk.id, type: 'prod', id: lk.id, name: ordShopName(lk),
            why: fitWhy(st.fit, tok, st.n) || ln.why || '', when: bs.join(' · ') });
        }
      }
      var po = st.pickOtc || [];
      for (i = 0; i < po.length; i++) {
        o = po[i] && po[i].o;
        if (o) addCand({ key: 'o:' + o.id, type: 'otc', id: o.id, name: o.name || '',
          why: o.key || '', when: whens.join(' · ') });
      }
      var l0 = st.lines[0] || {};
      steps.push({
        n: String(st.n),
        title: st.title || '',
        line: l0.combo || '',
        lineWhy: l0.why || '',
        when: whens.join(' · '),
        cands: cands,
        defKey: cands.length ? cands[0].key : ''
      });
    }
    return { lang: lang, steps: steps };
  }

  /* 고민 이름 — 한·영 두 벌 (결과 id로 그 언어 자료에서 찾습니다) */
  function ordTitleFor(list, lang) {
    var pack = (typeof ISG_DATA !== 'undefined' && ISG_DATA) ? ISG_DATA[lang] : null;
    if (!pack || !pack.f || !pack.f.resultById) return '';
    var names = [], i, r;
    for (i = 0; i < list.length; i++) {
      r = pack.f.resultById(list[i].id);
      if (!r) continue;
      names.push(list.length === 1 ? (r.name || '') : (r.short || r.name || ''));
    }
    if (!names.length) return '';
    if (list.length === 1) return names[0];
    var base = lang === 'en' ? 'Combined plan' : '복합 해결책';
    return base + ' · ' + names.slice(0, 2).join(' · ') +
      (names.length > 2 ? (lang === 'en' ? ' +' + (names.length - 2) : ' 외 ' + (names.length - 2)) : '');
  }

  /* 한·영 스냅샷을 합쳐 저장용 순서를 만듭니다 */
  function orderBuild(list) {
    var cur = LANG, other = cur === 'ko' ? 'en' : 'ko';
    var a = ordSnapFor(list, cur);
    if (!a) return null;
    var b = null;
    try {
      useLang(other);
      b = ordSnapFor(list, other);
    } catch (e) { b = null; }
    finally { useLang(cur); }
    var steps = [], i, j, sa, sb, c, m;
    for (i = 0; i < a.steps.length; i++) {
      sa = a.steps[i];
      sb = (b && b.steps[i]) ? b.steps[i] : null;
      var map = {}, cands = [];
      function take(lang, sc) {
        for (var k = 0; k < sc.cands.length; k++) {
          var cc = sc.cands[k];
          m = map[cc.key];
          if (!m) {
            m = map[cc.key] = { key: cc.key, type: cc.type, id: cc.id, name: {}, why: {}, when: {} };
            cands.push(m);
          }
          if (!m.name[lang]) m.name[lang] = cc.name || '';
          if (!m.why[lang]) m.why[lang] = cc.why || '';
          if (!m.when[lang]) m.when[lang] = cc.when || '';
        }
      }
      take(cur, sa);
      if (sb) take(other, sb);
      function pair(v1, v2) {
        var o = {};
        o[cur] = v1 || '';
        if (sb) o[other] = v2 || '';
        if (!o.ko) o.ko = o.en || '';
        if (!o.en) o.en = o.ko || '';
        return o;
      }
      var dk = {};
      dk[cur] = sa.defKey || '';
      if (sb && sb.defKey) dk[other] = sb.defKey;
      if (!dk.ko) dk.ko = dk.en || '';
      if (!dk.en) dk.en = dk.ko || '';
      steps.push({
        n: sa.n,
        title: pair(sa.title, sb ? sb.title : ''),
        line: pair(sa.line, sb ? sb.line : ''),
        lineWhy: pair(sa.lineWhy, sb ? sb.lineWhy : ''),
        when: pair(sa.when, sb ? sb.when : ''),
        defKey: dk,
        cands: cands,
        choice: null,
        owned: true
      });
    }
    return {
      v: 1,
      key: orderKeyOf(list),
      ids: list.map(function (x) { return x.id; }),
      savedAt: new Date().toISOString(),
      title: { ko: ordTitleFor(list, 'ko'), en: ordTitleFor(list, 'en') },
      steps: steps
    };
  }

  /* 오늘 체크 키 — 기존 RT_PREFIX 를 그대로 써서 날짜가 바뀌면 자동으로 새로 시작합니다 */
  function ordCheckKey(date, n) { return RT_PREFIX + date + '_ord_' + n; }
  function ordChecked(date, n) { return safeGet(ordCheckKey(date, n)) === '1'; }

  function ordToggleCheck(n) {
    var date = todayISO(), k = ordCheckKey(date, n);
    if (safeGet(k) === '1') safeRemove(k);
    else safeSet(k, '1');
    return true;
  }

  function ordProgress(o, date) {
    var n = 0, i;
    var d = date || todayISO();
    for (i = 0; i < (o ? o.steps.length : 0); i++) if (ordChecked(d, o.steps[i].n)) n++;
    return { n: n, total: o ? o.steps.length : 0 };
  }

  function ordClearChecks() {
    var keys = allKeys(RT_PREFIX), i;
    for (i = 0; i < keys.length; i++) {
      if (/^\d{4}-\d{2}-\d{2}_ord_/.test(keys[i].slice(RT_PREFIX.length))) safeRemove(keys[i]);
    }
  }

  /* ---- 2026-12-31 「이 순서 저장」 단계별 내 제품 고르기 · 없는 제품 직접 추가 ------------
     사용자 요청: "이 순서저장은 아래 제품에서 선택해서 내순서가 저장되게하고 제품이 없는 경우
     사용자가 추가할수있게해줘."
     · 결과 화면 5단계 루틴의 추천 제품 카드마다 「내 순서 선택」 토글 (한 단계에 여러 개 가능)
     · 단계마다 「없는 제품 직접 추가」 — 추천 제품이 없거나 접혀 있어도 늘 보입니다
     · 고른 제품은 sg_order_sel[루틴키] 초안에 바로 저장되고, 「이 순서 저장」을 누르면
       sg_order 의 steps[n].picks(여러 개) + choice(첫 번째)로 함께 저장됩니다
     · 예전 저장본(choice 하나만 있는 형식)은 ordPicksOf 가 그대로 읽습니다. */

  function ordSelAll() {
    var raw = safeGet(ORDER_SEL_KEY), m = null;
    if (!raw) return {};
    try { m = JSON.parse(raw); } catch (e) { m = null; }
    return (m && typeof m === 'object' && !(m instanceof Array)) ? m : {};
  }

  function ordSelDraft(key) {
    var m = ordSelAll(), d = m[key];
    return (d && typeof d === 'object') ? d : null;
  }

  function ordSelWrite(key, sel) {
    var m = ordSelAll(), any = false, k;
    for (k in sel) if (Object.prototype.hasOwnProperty.call(sel, k)) { any = true; break; }
    if (any) m[key] = sel; else delete m[key];
    return safeSet(ORDER_SEL_KEY, JSON.stringify(m));
  }

  function ordSelDrop(key) {
    var m = ordSelAll();
    if (m[key]) { delete m[key]; return safeSet(ORDER_SEL_KEY, JSON.stringify(m)); }
    return true;
  }

  /* 저장된 순서의 한 단계에 담긴 내 제품 목록 (예전 형식 choice 하나도 그대로 읽습니다) */
  function ordPicksOf(st) {
    if (!st) return [];
    if (st.picks && st.picks.length) return st.picks.slice();
    if (st.picks) return [];
    if (st.choice) return [st.choice];
    return [];
  }

  /* 결과 화면 단계 하나의 지금 선택 — 저장 전 초안이 있으면 초안, 없으면 저장된 같은 순서의 그 단계 */
  function ordStepSel(list, n) {
    n = String(n);
    var key = orderKeyOf(list), d = ordSelDraft(key);
    if (d && Object.prototype.hasOwnProperty.call(d, n)) return (d[n] || []).slice();
    var o = orderGet();
    if (o && o.key === key) {
      var st = ordStepOf(o, n);
      if (st) return ordPicksOf(st);
    }
    return [];
  }

  /* 토글할 때 초안의 출발점 — 이미 초안이 있으면 복사, 없으면 저장된 같은 순서의 선택을 씨앗으로 */
  function ordSelStart(list) {
    var key = orderKeyOf(list), d = ordSelDraft(key), sel = {}, k, i;
    if (d) {
      for (k in d) if (Object.prototype.hasOwnProperty.call(d, k)) sel[k] = (d[k] || []).slice();
      return sel;
    }
    var o = orderGet();
    if (o && o.key === key) {
      for (i = 0; i < o.steps.length; i++) sel[String(o.steps[i].n)] = ordPicksOf(o.steps[i]).slice();
    }
    return sel;
  }

  function ordSelToggle(list, n, pick) {
    if (!pick || !pick.key) return false;
    n = String(n);
    var key = orderKeyOf(list), sel = ordSelStart(list), arr, at = -1, i;
    if (!sel[n]) sel[n] = [];
    arr = sel[n].slice();
    for (i = 0; i < arr.length; i++) if (arr[i] && arr[i].key === pick.key) { at = i; break; }
    if (at > -1) arr.splice(at, 1); else arr.push(pick);
    sel[n] = arr;
    return ordSelWrite(key, sel);
  }

  function ordSelAddPick(list, n, pick) {
    if (!pick || !pick.key) return false;
    n = String(n);
    var key = orderKeyOf(list), sel = ordSelStart(list), arr, i;
    if (!sel[n]) sel[n] = [];
    arr = sel[n].slice();
    for (i = 0; i < arr.length; i++) if (arr[i] && arr[i].key === pick.key) return true;
    arr.push(pick);
    sel[n] = arr;
    return ordSelWrite(key, sel);
  }

  function ordSelRemove(list, n, pkey) {
    n = String(n);
    var key = orderKeyOf(list), sel = ordSelStart(list);
    if (!sel[n]) sel[n] = [];
    sel[n] = sel[n].filter(function (x) { return x && x.key !== pkey; });
    return ordSelWrite(key, sel);
  }

  /* 결과 화면에서 고른 제품의 전체 개수 (DAILY ORDER 카드 「현재 N개 선택」) */
  function ordSelCount(list) {
    var co = comboRoutine(list), n = 0, i;
    if (!co || !co.steps) return 0;
    for (i = 0; i < co.steps.length; i++) n += ordStepSel(list, co.steps[i].n).length;
    return n;
  }

  /* 'p:<제품 id>' · 'o:<연고 id>' → 저장용 선택 객체 */
  function ordPickFromKey(ckey) {
    var s = String(ckey || ''), at = s.indexOf(':');
    if (at < 1) return null;
    var typ = s.slice(0, at), id = s.slice(at + 1);
    if (typ === 'p') {
      var l = shopById(id);
      if (!l) return null;
      var nm = ordShopName(l) || l.short || l.product || '';
      return { key: 'p:' + id, type: 'prod', id: id, name: { ko: nm, en: nm }, why: {}, when: {} };
    }
    if (typ === 'o') {
      var o = comboOintById(id);
      if (!o) return null;
      return { key: 'o:' + id, type: 'otc', id: id, name: { ko: o.name || '', en: o.name || '' }, why: {}, when: {} };
    }
    return null;
  }

  function ordCustomPick(name) {
    var clean = String(name === undefined || name === null ? '' : name).replace(/\s+/g, ' ').trim().slice(0, 40);
    if (!clean) return null;
    return { key: 'c:' + hashStr(clean), type: 'custom', id: '', name: { ko: clean, en: clean }, why: {}, when: {} };
  }

  /* 저장 직전 — 초안의 가벼운 선택 객체를 새로 만든 후보(cands: 한·영 이름·이유·시점)에 맞춰 채웁니다 */
  function ordResolvePicks(bs, picks) {
    var out = [], i, j, m, dup;
    for (i = 0; i < picks.length; i++) {
      var pk = picks[i];
      if (!pk || !pk.key) continue;
      m = null;
      for (j = 0; j < bs.cands.length; j++) if (bs.cands[j].key === pk.key) { m = bs.cands[j]; break; }
      if (!m) m = pk;
      dup = false;
      for (j = 0; j < out.length; j++) if (out[j].key === m.key) { dup = true; break; }
      if (!dup) out.push(m);
    }
    return out;
  }

  function orderSave(list) {
    var built = orderBuild(list);
    if (!built) return false;
    var prev = orderGet(), i, ps, n, raw, picks;
    var same = !!(prev && prev.key === built.key);
    var d = ordSelDraft(built.key);
    for (i = 0; i < built.steps.length; i++) {
      var bs = built.steps[i];
      n = String(bs.n);
      ps = same ? ordStepOf(prev, n) : null;
      raw = null;
      if (d && Object.prototype.hasOwnProperty.call(d, n)) raw = d[n] || [];
      else if (ps) raw = ordPicksOf(ps);
      picks = raw ? ordResolvePicks(bs, raw) : [];
      bs.picks = picks;
      bs.choice = picks.length ? picks[0] : null;
      bs.owned = ps ? ps.owned !== false : true;
    }
    if (!same && prev) ordClearChecks();   /* 다른 고민의 순서로 바뀌면 오늘 체크도 새로 */
    var ok = safeSet(ORDER_KEY, JSON.stringify(built));
    if (ok) ordSelDrop(built.key);   /* 저장했으니 초안은 비움 — 같은 선택은 저장된 순서에서 다시 읽습니다 */
    return ok;
  }

  function orderClear() {
    ordClearChecks();
    safeRemove(ORDER_KEY);
    S.ordPick = '';
    S.ordAdd = '';
    return true;
  }

  function ordToggleOwn(n) {
    var o = orderGet();
    if (!o) return false;
    var st = ordStepOf(o, n);
    if (!st) return false;
    st.owned = st.owned === false ? true : false;
    return safeSet(ORDER_KEY, JSON.stringify(o));
  }

  function ordCurrent(st) {
    var pk = ordPicksOf(st);
    return pk.length ? pk[0] : null;
  }

  /* 제품함 「제품 고르기·바꾸기」 — 저장된 순서의 한 단계에 제품을 더하거나 뺍니다 (여러 개 가능) */
  function ordOrderTogglePick(n, ckey) {
    var o = orderGet(), st = o ? ordStepOf(o, n) : null;
    if (!st) return false;
    var pk = null, i, cands = st.cands || [];
    for (i = 0; i < cands.length; i++) if (cands[i].key === ckey) { pk = cands[i]; break; }
    if (!pk) pk = ordPickFromKey(ckey);
    if (!pk) return false;
    var arr = ordPicksOf(st), at = -1;
    for (i = 0; i < arr.length; i++) if (arr[i].key === pk.key) { at = i; break; }
    if (at > -1) arr.splice(at, 1); else arr.push(pk);
    st.picks = arr;
    st.choice = arr.length ? arr[0] : null;
    st.owned = true;
    return safeSet(ORDER_KEY, JSON.stringify(o));
  }

  function ordOrderAddCustom(n, name) {
    var o = orderGet(), st = o ? ordStepOf(o, n) : null;
    if (!st) return false;
    var pk = ordCustomPick(name);
    if (!pk) return false;
    var arr = ordPicksOf(st), i, has = false;
    for (i = 0; i < arr.length; i++) if (arr[i].key === pk.key) { has = true; break; }
    if (!has) arr.push(pk);
    st.picks = arr;
    st.choice = arr.length ? arr[0] : null;
    st.owned = true;
    return safeSet(ORDER_KEY, JSON.stringify(o));
  }

  function ordOrderRemovePick(n, pkey) {
    var o = orderGet(), st = o ? ordStepOf(o, n) : null;
    if (!st) return false;
    var arr = ordPicksOf(st).filter(function (x) { return x && x.key !== pkey; });
    st.picks = arr;
    st.choice = arr.length ? arr[0] : null;
    return safeSet(ORDER_KEY, JSON.stringify(o));
  }

  /* 예전 이름 — 검수·호환용 (하나 고르기 → 이제 토글·추가) */
  function ordSetChoice(n, key) { return ordOrderTogglePick(n, key); }
  function ordSetCustom(n, name) { return ordOrderAddCustom(n, name); }

  /* 결과 화면 — 추천 제품 카드마다 붙는 「내 순서 선택」 토글 버튼 */
  function ordPickToggleHtml(stepN, ckey, sel) {
    var on = !!(sel && sel[String(stepN)] && sel[String(stepN)][ckey]);
    return '<div class="ord-pickrow"><button type="button" class="ord-pickb' + (on ? ' on' : '') + '"' +
      ' data-act="ord-sel" data-val="' + esc(String(stepN) + '|' + ckey) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
      (on ? '✓ ' + esc(comboPick('선택됨', 'Selected')) : '<i aria-hidden="true">+</i> ' + esc(comboPick('내 순서 선택', 'Select'))) +
      '</button></div>';
  }

  /* 결과 화면 — 단계마다 보이는 내 순서 요약 + 「없는 제품 직접 추가」 */
  function ordStepSelHtml(list, st) {
    var n = String(st.n), picks = ordStepSel(list, n), open = (S.ordAdd === n), out = [];
    var cntTxt = picks.length
      ? comboPick(picks.length + '개 선택', picks.length + ' selected')
      : comboPick('아직 선택 없음', 'None picked yet');
    out.push('<div class="ord-step' + (picks.length ? ' has' : '') + '">');
    out.push('<div class="ord-step-top"><span class="ord-step-k">' + esc(comboPick('내 순서 · 이 단계', 'My order · this step')) + '</span>' +
      '<span class="ord-step-cnt">' + esc(cntTxt) + '</span></div>');
    if (picks.length) {
      out.push('<ul class="ord-chips">');
      for (var i = 0; i < picks.length; i++) {
        var pk = picks[i];
        if (!pk) continue;
        var nm = ordText(pk.name, LANG) || pk.id || comboPick('제품', 'Product');
        var isCus = pk.type === 'custom';
        out.push('<li class="ord-chip' + (isCus ? ' custom' : '') + '">' +
          '<span class="ord-chip-t">' + esc(nm) + '</span>' +
          (isCus ? '<em class="ord-chip-tag">' + esc(comboPick('직접 추가', 'Custom')) + '</em>' : '') +
          '<button type="button" class="ord-chip-x" data-act="ord-sel-rm" data-val="' + esc(n + '|' + pk.key) + '"' +
          ' aria-label="' + esc(nm + ' ' + comboPick('빼기', 'remove')) + '">×</button></li>');
      }
      out.push('</ul>');
    } else {
      out.push('<p class="ord-step-hint">' + esc(comboPick('위 추천 제품에서 「내 순서 선택」을 누르거나, 없는 제품은 직접 추가해 보세요.', 'Tap “Select” on a recommended product above, or add your own.')) + '</p>');
    }
    out.push('<button type="button" class="ord-add-tog' + (open ? ' on' : '') + '" data-act="ord-add-tog" data-val="' + esc(n) + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
      (open ? '▴ ' : '+ ') + esc(comboPick('없는 제품 직접 추가', 'Add my own product')) + '</button>');
    if (open) {
      out.push('<div class="ord-add-row">' +
        '<input id="ordAdd-' + esc(n) + '" class="ord-add-in" type="text" maxlength="40" autocomplete="off"' +
        ' placeholder="' + esc(comboPick('제품명 입력 (예: 집에 쓰는 수분크림)', 'Product name (e.g. my moisturizer)')) + '"' +
        ' value="' + esc(S.ordAddText || '') + '">' +
        '<button type="button" class="ord-add-b" data-act="ord-add-go" data-val="' + esc(n) + '">' + esc(comboPick('추가', 'Add')) + '</button>' +
        '</div>');
    }
    out.push('</div>');
    return out.join('');
  }

  /* 결과 화면의 「이 순서 저장」 카드 — 원래 펼친 5단계 루틴(맞춤 스킨케어 루틴) 바로 위에 슬림하게.
     단일 고민은 viewResultOne, 복합 고민은 viewResultMix에서 루틴 카드 앞에 붙입니다. */
  function orderSaveHtml(list) {
    var key = orderKeyOf(list);
    var o = orderGet();
    var same = !!(o && o.key === key);
    var cnt = ordSelCount(list);
    var cntTxt = comboPick('현재 ' + cnt + '개 선택', cnt + ' selected');
    var pickTip = comboPick('아래 단계에서 내 제품을 고르거나 직접 추가해 저장하세요', 'Pick or add your own products in the steps below, then save');
    var updTip = comboPick('아래 단계에서 내 제품을 고르거나 직접 추가해 순서를 업데이트하세요', 'Pick or add your own products in the steps below to update the order');
    var out = [];
    out.push('<section class="ord-save' + (same ? ' on' : '') + '" aria-label="' + esc(comboPick('이 순서 저장', 'Save this order')) + '">');
    out.push('<div class="ord-save-top"><span class="ord-save-k">DAILY ORDER</span>' +
      '<span class="ord-save-seq">' + esc(comboPick('세안 → 토너 → 세럼 → 크림 → 마무리', 'Cleanse → toner → serum → cream → finish')) + '</span></div>');
    if (same) {
      out.push('<p class="ord-save-t">' + esc(comboPick('제품함에 이 순서가 저장돼 있어요', 'This order is saved in My Shelf')) + '</p>');
    } else if (o) {
      out.push('<p class="ord-save-s">' + esc(comboPick('제품함에 다른 순서가 저장돼 있어요. 저장하면 이 순서로 바뀌어요.', 'Another order is saved in My Shelf. Saving will replace it.')) + '</p>');
    }
    out.push('<p class="ord-save-s ord-save-help">' + esc(same ? updTip : pickTip) +
      ' <b class="ord-save-cnt">(' + esc(cntTxt) + ')</b></p>');
    out.push('<div class="ord-save-btns">');
    if (same) {
      out.push('<button type="button" class="ord-b solid" data-act="ord-view">' + esc(comboPick('저장된 순서 보기', 'View saved order')) + '</button>');
      out.push('<button type="button" class="ord-b" data-act="ord-save" data-val="' + esc(key) + '">' + esc(comboPick('순서 업데이트', 'Update order')) + '</button>');
    } else {
      out.push('<button type="button" class="ord-b solid" data-act="ord-save" data-val="' + esc(key) + '">' + esc(comboPick('이 순서 저장', 'Save this order')) + '</button>');
      if (o) out.push('<button type="button" class="ord-b" data-act="ord-view">' + esc(comboPick('저장된 순서 보기', 'View saved order')) + '</button>');
    }
    out.push('</div></section>');
    return out.join('');
  }

  function ordChooserHtml(st) {
    var picks = ordPicksOf(st), on = {}, i;
    for (i = 0; i < picks.length; i++) if (picks[i] && picks[i].key) on[picks[i].key] = true;
    var out = ['<div class="torder-choose">'];
    out.push('<p class="torder-choose-h">' + esc(comboPick('이 단계 제품 고르기 · 여러 개 선택할 수 있어요', 'Pick products for this step · you can pick more than one')) + '</p>');
    out.push('<div class="torder-opts">');
    for (i = 0; i < st.cands.length; i++) {
      var c = st.cands[i], sel = !!on[c.key];
      var nm = ordText(c.name, LANG) || c.id || '';
      out.push('<button type="button" class="torder-opt' + (sel ? ' on' : '') + '" data-act="ord-select"' +
        ' data-val="' + esc(st.n + '|' + c.key) + '" aria-pressed="' + (sel ? 'true' : 'false') + '">' +
        '<b>' + (sel ? '✓ ' : '') + esc(nm) + '</b>' +
        (c.type === 'otc' ? '<em>' + esc(comboPick('약국 연고', 'OTC treatment')) + '</em>' : '') + '</button>');
    }
    out.push('</div>');
    out.push('<div class="torder-custom"><label class="torder-cl" for="ordNew-' + esc(st.n) + '">' +
      esc(comboPick('없는 제품 직접 추가', 'Add my own product')) + '</label>' +
      '<div class="torder-crow"><input id="ordNew-' + esc(st.n) + '" class="torder-input" type="text" maxlength="40" autocomplete="off"' +
      ' placeholder="' + esc(comboPick('제품명 입력 (예: 집에 쓰는 수분크림)', 'Product name (e.g. my moisturizer)')) + '">' +
      '<button type="button" class="ord-b solid" data-act="ord-custom" data-val="' + esc(st.n) + '">' +
      esc(comboPick('추가', 'Add')) + '</button></div></div>');
    out.push('</div>');
    return out.join('');
  }

  /* 제품함(viewKit) 최상단 — 「오늘 바를 순서」 카드 */
  function orderTodayHtml() {
    var o = orderGet(), today = todayISO(), i;
    var out = ['<section class="torder" aria-label="' + esc(comboPick('오늘 바를 순서', 'Today’s order')) + '">'];
    if (!o) {
      out.push('<div class="torder-top">' +
        '<div class="torder-headrow"><span class="torder-k">TODAY’S ORDER</span></div>' +
        '<h2 class="torder-h">' + esc(comboPick('오늘 바를 순서', 'Today’s order')) + '</h2>' +
        '<p class="torder-empty">' + esc(comboPick('아직 저장한 순서가 없어요. 고민 결과 화면에서 「이 순서 저장」을 누르면 세안부터 마무리까지 5단계가 여기에 담겨요.',
          'No saved order yet. Tap “Save this order” on a result and your five steps from cleanse to finish show up here.')) + '</p>' +
        '<button type="button" class="ord-b solid torder-go" data-act="go-pick">' +
        esc(comboPick('고민 질문 하러 가기', 'Go to the concern check')) + '</button>' +
        '</div>');
      out.push('</section>');
      return out.join('');
    }
    var prog = ordProgress(o, today);
    out.push('<div class="torder-top">' +
      '<div class="torder-headrow"><span class="torder-k">TODAY’S ORDER</span>' +
      '<span class="torder-date">' + esc(comboPick('오늘 · ', 'Today · ') + fmtDate(today)) + '</span></div>' +
      '<h2 class="torder-h">' + esc(comboPick('오늘 바를 순서', 'Today’s order')) + '</h2>' +
      '<p class="torder-sub">' + esc(ordText(o.title, LANG)) + '</p>' +
      '<div class="torder-prog-row"><span class="torder-prog">' + esc(prog.n + ' / ' + prog.total + ' ' + comboPick('완료', 'done')) + '</span>' +
      '<span class="torder-prog-n">' + esc(comboPick('바르고 나면 오른쪽 동그라미를 눌러 체크', 'Tap the circle after you apply')) + '</span></div>' +
      '<div class="torder-bar" role="progressbar" aria-label="' + esc(comboPick('오늘 완료', 'Done today')) + '" aria-valuemin="0" aria-valuemax="' + prog.total + '" aria-valuenow="' + prog.n + '">' +
      '<i style="width:' + Math.round(prog.total ? prog.n / prog.total * 100 : 0) + '%"></i></div>' +
      '<div class="torder-acts">' +
      '<button type="button" class="torder-act" data-act="go-pick">' + esc(comboPick('다른 고민으로 바꾸기', 'Change order')) + '</button>' +
      '<button type="button" class="torder-act" data-act="ord-clear">' + esc(comboPick('순서 비우기', 'Clear order')) + '</button>' +
      '</div></div>');
    out.push('<ol class="torder-list">');
    for (i = 0; i < o.steps.length; i++) {
      var st = o.steps[i], picks = ordPicksOf(st), done = ordChecked(today, st.n), owned = st.owned !== false;
      var stepTitle = ordText(st.title, LANG);
      var lineTxt = ordText(st.line, LANG);
      var first = picks.length ? picks[0] : null;
      var why = first ? ordText(first.why, LANG) : '';
      var when = (first && first.when ? ordText(first.when, LANG) : '') || ordText(st.when, LANG);
      var openCh = (S.ordPick === st.n);
      out.push('<li class="torder-step' + (done ? ' done' : '') + '">' +
        '<span class="torder-n" aria-hidden="true">' + esc(st.n) + '</span>' +
        '<div class="torder-body">' +
        '<span class="torder-st">' + esc(stepTitle) + '</span>');
      if (picks.length) {
        /* 2026-12-31 — 이 단계에서 고른 내 제품(추천에서 고른 것 · 직접 추가)을 모두 보여 줍니다 */
        out.push('<ul class="torder-picks">');
        for (var pi = 0; pi < picks.length; pi++) {
          var pk = picks[pi];
          if (!pk) continue;
          var pnm = ordText(pk.name, LANG) || pk.id || comboPick('제품', 'Product');
          var isCus = pk.type === 'custom';
          out.push('<li class="torder-pick' + (isCus ? ' custom' : '') + '">' +
            '<b class="torder-prod">' + esc(pnm) + '</b>' +
            '<span class="torder-tag' + (isCus ? ' custom' : '') + '">' + esc(isCus ? comboPick('직접 추가', 'Custom') : comboPick('내 제품', 'My pick')) + '</span>' +
            '<button type="button" class="torder-x" data-act="ord-krm" data-val="' + esc(st.n + '|' + pk.key) + '"' +
            ' aria-label="' + esc(pnm + ' ' + comboPick('삭제', 'remove')) + '">×</button></li>');
        }
        out.push('</ul>');
      } else {
        /* 고른 제품이 없는 단계 — 단계의 일반 추천 문구를 그대로 보여 줍니다 */
        out.push('<b class="torder-prod">' + esc(lineTxt || comboPick('추천 제품 없음', 'No product')) + '</b>');
        out.push('<span class="torder-why">' + esc(comboPick('아직 내 제품을 고르지 않았어요 · 아래 「제품 고르기·추가」에서 고르거나 직접 추가하세요', 'No product picked yet · use “Pick · add” below to choose or add one')) + '</span>');
      }
      out.push((why ? '<span class="torder-why">' + esc(why) + '</span>' : '') +
        (when ? '<span class="torder-when">' + esc(when) + '</span>' : '') +
        '<div class="torder-tools">' +
        '<button type="button" class="torder-own' + (owned ? ' on' : '') + '" data-act="ord-own" data-val="' + esc(st.n) + '"' +
        ' aria-pressed="' + (owned ? 'true' : 'false') + '">' + (owned ? '✓ ' : '') + esc(comboPick(owned ? '보유 중' : '아직 없음', owned ? 'Using' : 'Not yet')) + '</button>' +
        '<button type="button" class="torder-chg" data-act="ord-pick" data-val="' + esc(st.n) + '"' +
        ' aria-expanded="' + (openCh ? 'true' : 'false') + '">' +
        esc(openCh ? comboPick('닫기', 'Close') : (picks.length ? comboPick('제품 바꾸기·추가', 'Change · add') : comboPick('제품 고르기·추가', 'Pick · add'))) + '</button>' +
        '</div>' +
        (openCh ? ordChooserHtml(st) : '') +
        '</div>' +
        '<button type="button" class="torder-check' + (done ? ' on' : '') + '" data-act="ord-check" data-val="' + esc(st.n) + '"' +
        ' aria-pressed="' + (done ? 'true' : 'false') + '" aria-label="' + esc(stepTitle + ' · ' + comboPick(done ? '완료' : '발랐어요', done ? 'Done' : 'Mark done')) + '">' +
        '<span class="torder-checkbox">' + (done ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>' : '') + '</span>' +
        '<span class="torder-check-l">' + esc(comboPick(done ? '완료' : '발랐어요', done ? 'Done' : 'Applied')) + '</span>' +
        '</button></li>');
    }
    out.push('</ol></section>');
    return out.join('');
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

    /* 2026-12-25 — 「오늘 바를 순서」를 제품함 최상단에 */
    out.push(orderTodayHtml());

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

  /* ---------------- 전면 무료 (2026-12-14 사용자 지시) ----------------

     잠금·과금 관련 코드와 안내 문구를 모두 걷어냈습니다. 첫 화면부터 8개 카테고리·61가지 고민·
     결과 카드·성분표·제품함·내 기록을 제한 없이 씁니다. 예전에 이 브라우저에 남은 저장값은
     읽지도 지우지도 않고 그대로 둡니다 — 내 기록·제품함 키가 예전과 같아 이어서 보입니다. */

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
      /* 2026-12-23 — Q1에서 없앤 세안·토너 선택지 id('wash'·'toner')가 예전 저장값의 q 에 남아 있어도
         화면 표시에는 q 를 쓰지 않으므로, 지금 Q1에 있는 선택지 id 만 남겨 둡니다 (표시·초기화 오류 방지). */
      var qs = [];
      for (j = 0; j < (it.q || []).length; j++) if (q1Option(it.q[j])) qs.push(it.q[j]);
      out.push({ r: ids, q: qs, at: it.at || '' });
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
    return p === 'scalp' ? 'scalp' : p === 'hair' ? 'hair' : p === 'body' ? 'body' : p === 'lip' ? 'lip' : p === 'daiso' ? 'daiso' : 'skin';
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
    var AREAS = ['skin', 'lip', 'daiso', 'scalp', 'hair', 'body', 'care'];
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

    /* 2026-12-31 사용자 요청("오늘 기록 빼기") — 오늘 네 항목 입력(오늘 기록 · 10초)과 그 아래
       어제와 비교 카드를 내 기록 탭에서 뺐습니다. 달력이 맨 위에 오고, 지난 기록·달력·내 고민·
       케어 순서·최근 기록은 그대로입니다. 저장된 sg_log_d* 기록은 지우지 않습니다. */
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
    if (S.deep) {
      if (prcOf({ cmp: S.deep })) return viewDeep();
      S.deep = ''; S.deepHit = -1;
    }
    if (S.tab === 'table') return viewTable();
    if (S.tab === 'kit') return viewKit();
    if (S.tab === 'log') return viewLog();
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
    var y = 0;
    if (keepScroll && typeof window !== 'undefined') y = window.scrollY || 0;
    trackView();
    var miss = [];
    app.innerHTML = trHtml(viewHtml() + (S.panel ? viewPanel() : ''), miss);
    for (var mi = 0; mi < miss.length; mi++) TR_MISSING[miss[mi]] = true;
    syncNav();
    if (S.deep) deepPaint();   /* 바로가기로 강조한 제품 카드로 스크롤 */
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
    if (S.deep) deepClose();
    S.tab = tab;
    S.legal = '';
    S.ordPick = '';
    S.ordAdd = '';
    /* 연고·성분표 탭은 늘 8개 카테고리 첫 화면에서 시작합니다 (2026-12-17) · 검색어도 비웁니다 (2026-12-22) */
    if (tab === 'table') { S.tbl = ''; S.tblQ = ''; tblClearSel(); }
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
    /* 바로가기 화면 — 홈으로 / 성분표의 그 성분 상세로 (2026-12-30) */
    if (act === 'deep-home') {
      deepClose();
      S.tab = 'pick';
      S.legal = '';
      S.stage = 'q1';
      S.q1cat = '';
      try { sessionStorage.setItem(TAB_KEY, S.tab); } catch (e) { /* ignore */ }
      render();
      return;
    }
    if (act === 'deep-ing') {
      var dv = String(val || '').split(':');
      if (dv.length === 2 && TBL_KEYS.indexOf(dv[0]) > -1) {
        deepClose();
        S.tab = 'table';
        S.legal = '';
        S.tbl = dv[0];
        S[dv[0]] = dv[1];
        S.tblSrc = '';
        try { sessionStorage.setItem(TAB_KEY, 'table'); } catch (e) { /* ignore */ }
        render();
      }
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
    if (act === 'save') {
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
    if (act === 'combo-more') {
      if (!S.comboOpen) S.comboOpen = {};
      S.comboOpen[val] = !S.comboOpen[val];
      render(true);
      return;
    }
    /* 2026-12-25 「이 순서 저장」 · 「오늘 바를 순서」 */
    if (act === 'ord-save') {
      var oids = String(val || '').split(',').filter(function (x) { return !!x; });
      if (!oids.length) return;
      var olist = oids.map(function (id) { return { item: '', id: id }; });
      if (!orderSave(olist)) { showToast(comboPick('저장하지 못했어요', 'Could not save')); return; }
      S.ordPick = '';
      render(true);
      showToast(comboPick('이 순서를 저장했어요', 'Order saved'));
      return;
    }
    if (act === 'ord-view') {
      goTab('kit');
      return;
    }
    if (act === 'ord-clear') {
      orderClear();
      render(true);
      showToast(comboPick('저장한 순서를 비웠어요', 'Saved order cleared'));
      return;
    }
    if (act === 'ord-own') {
      ordToggleOwn(val);
      render(true);
      return;
    }
    if (act === 'ord-check') {
      ordToggleCheck(val);
      render(true);
      var oo = orderGet();
      if (oo) {
        var pr = ordProgress(oo, todayISO());
        if (pr.total && pr.n >= pr.total) showToast(comboPick('오늘 순서를 다 바랐어요!', 'You finished today’s order!'));
      }
      return;
    }
    if (act === 'ord-pick') {
      S.ordPick = (S.ordPick === val) ? '' : val;
      render(true);
      return;
    }
    /* 2026-12-31 — 결과 화면 단계별 「내 순서 선택」 토글 · 직접 추가 · 빼기 */
    if (act === 'ord-sel') {
      var ls = resolvedList(), s1 = String(val || ''), b1 = s1.indexOf('|');
      if (ls.length && b1 > 0) {
        var pk1 = ordPickFromKey(s1.slice(b1 + 1));
        if (pk1 && ordSelToggle(ls, s1.slice(0, b1), pk1)) render(true);
      }
      return;
    }
    if (act === 'ord-sel-rm') {
      var ls2 = resolvedList(), s2 = String(val || ''), b2 = s2.indexOf('|');
      if (ls2.length && b2 > 0 && ordSelRemove(ls2, s2.slice(0, b2), s2.slice(b2 + 1))) render(true);
      return;
    }
    if (act === 'ord-add-tog') {
      var an = String(val || '');
      if (S.ordAdd === an) S.ordAdd = '';
      else { S.ordAdd = an; S.ordAddText = ''; }
      render(true);
      return;
    }
    if (act === 'ord-add-go') {
      ordAddGoFromInput(val);
      return;
    }
    if (act === 'ord-select') {
      var sv = String(val || ''), sb = sv.indexOf('|');
      if (sb > 0 && ordOrderTogglePick(sv.slice(0, sb), sv.slice(sb + 1))) render(true);
      return;
    }
    if (act === 'ord-custom') {
      var cin = (typeof document !== 'undefined' && document.getElementById) ? document.getElementById('ordNew-' + val) : null;
      if (ordOrderAddCustom(val, cin ? cin.value : '')) {
        render(true);
        showToast(comboPick('내 순서에 추가했어요', 'Added to your order'));
      } else {
        showToast(comboPick('제품 이름을 적어 주세요', 'Type a product name'));
      }
      return;
    }
    if (act === 'ord-krm') {
      var kv = String(val || ''), kb = kv.indexOf('|');
      if (kb > 0 && ordOrderRemovePick(kv.slice(0, kb), kv.slice(kb + 1))) render(true);
      return;
    }
    if (act === 'go-log') {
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
    /* 연고·성분표 — 1단계 카테고리 고르기 → 2단계 목록 (2026-12-17 3단계 드릴다운) */
    if (act === 'tbl') {
      if (TBL_KEYS.indexOf(val) > -1) {
        S.tbl = val;
        tblClearSel();
        render();
      }
      return;
    }
    /* 1단계 검색 결과 → 그 성분·연고의 3단계 상세로 바로 (2026-12-22) */
    if (act === 'tbl-res') {
      var rs = String(val || '').split(':');
      if (rs.length === 2 && TBL_KEYS.indexOf(rs[0]) > -1 && tblFind(rs[0], rs[1])) {
        tblClearSel();
        S.tbl = rs[0];
        if (rs[0] === 'oint') S.toint = rs[1]; else S[rs[0]] = rs[1];
        S.tblSrc = 'search';
        render();
      }
      return;
    }
    /* 검색창 X 버튼 — 검색어를 지우고 카테고리 목록으로 (화면 전체를 다시 그리지 않음) */
    if (act === 'tbl-q-clear') {
      S.tblQ = '';
      var qbox = (typeof document !== 'undefined' && document.getElementById) ? document.getElementById('tblSearch') : null;
      if (qbox) { qbox.value = ''; try { qbox.focus(); } catch (e) { /* ignore */ } }
      tblSearchPaint();
      return;
    }
    /* 2단계 목록에서 연고 하나 고르기 → 3단계 상세 */
    if (act === 'tbl-oint') {
      if (val) {
        S.tbl = 'oint';
        S.toint = val;
        render();
      }
      return;
    }
    /* 3단계 → 같은 카테고리 목록으로 (검색에서 들어왔으면 검색 결과로 돌아감, 2026-12-22) */
    if (act === 'tbl-back') {
      var bk = tblKey();
      if (bk && S.tblSrc === 'search' && tblQn()) {
        S.tbl = '';
        tblClearSel();
        render();
        return;
      }
      S.toint = '';
      if (bk) S[bk] = '';
      S.tblSrc = '';
      render();
      return;
    }
    /* 2·3단계 → 8개 카테고리 처음 화면으로 (검색어도 비움) */
    if (act === 'tbl-home') {
      S.tbl = '';
      S.tblQ = '';
      tblClearSel();
      render();
      return;
    }
    /* 2단계 목록에서 성분 하나 고르기 → 3단계 상세 — tbl-hyd · tbl-bar · … */
    if (act.indexOf('tbl-') === 0 && act !== 'tbl-ing') {
      var tk = act.slice(4);
      if (TBL_KEYS.indexOf(tk) > -1 && val) {
        S.tbl = tk;
        S[tk] = val;
        render();
      }
      return;
    }
    /* 궁합(시너지) 성분 눌러 그 성분 상세로 옮겨 가기 — '카테고리:성분 id' */
    if (act === 'tbl-ing') {
      var tv = String(val || '').split(':');
      if (tv.length === 2 && TBL_KEYS.indexOf(tv[0]) > -1) {
        S.tbl = tv[0];
        S[tv[0]] = tv[1];
        render();
      }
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

  /* 2026-12-31 결과 화면 — 「없는 제품 직접 추가」 입력값을 그 단계의 내 순서에 추가 */
  function ordAddGoFromInput(n) {
    var el = (typeof document !== 'undefined' && document.getElementById) ? document.getElementById('ordAdd-' + n) : null;
    var raw = el ? el.value : S.ordAddText;
    var pk = ordCustomPick(raw);
    if (!pk) { showToast(comboPick('제품 이름을 적어 주세요', 'Type a product name')); return; }
    var ls = resolvedList();
    if (!ls.length) return;
    if (ordSelAddPick(ls, n, pk)) {
      S.ordAdd = '';
      S.ordAddText = '';
      render(true);
      showToast(comboPick('내 순서에 추가했어요', 'Added to your order'));
    }
  }

  /* ---------------- boot ---------------- */

  function onInput(e) {
    var t = e && e.target;
    if (t && t.id === 'kitNew') S.kitDraft = t.value || '';
    /* 결과 화면 「없는 제품 직접 추가」 입력 초안 (2026-12-31) */
    if (t && t.id && t.id.indexOf('ordAdd-') === 0) S.ordAddText = t.value || '';
    /* 연고·성분표 검색 — 글자가 바뀔 때마다 결과를 바로 갱신 (2026-12-22) */
    if (t && t.id === 'tblSearch') { S.tblQ = t.value || ''; tblSearchPaint(); }
  }

  function onKey(e) {
    var t = e && e.target;
    if (!t) return;
    if (e.key === 'Enter' || e.keyCode === 13) {
      if (t.id === 'kitNew') addFromInput();
      if (t.id && t.id.indexOf('ordAdd-') === 0) ordAddGoFromInput(t.id.slice(7));
      if (t.id && t.id.indexOf('ordNew-') === 0) {
        var kn = t.id.slice(7);
        if (ordOrderAddCustom(kn, t.value || '')) {
          render(true);
          showToast(comboPick('내 순서에 추가했어요', 'Added to your order'));
        } else {
          showToast(comboPick('제품 이름을 적어 주세요', 'Type a product name'));
        }
      }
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
    var saved = null;
    try { saved = sessionStorage.getItem(TAB_KEY); } catch (e) { saved = null; }
    if (saved && TABS.indexOf(saved) > -1) S.tab = saved;
    deepFromUrl();   /* ?cmp= · ?item= · ?asin= 바로가기 (없거나 모르는 값이면 그대로 홈) */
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
    /* 검수용 — 복합 고민 통합 루틴과 줄별 추천 제품(prods)을 결과 id 목록으로 만들어 봅니다 (2026-12-21) */
    comboForIds: function (ids) {
      var list = [];
      for (var i = 0; i < (ids || []).length; i++) list.push({ id: ids[i] });
      return comboRoutine(list);
    },
    /* 검수용 — 성분 하나의 제품 블록(오늘의 성분 '자세히 보기'와 같은 HTML)을 그려 봅니다 (2026-12-14) */
    ingProduct: function (ing) {
      return prcOrAnchorHtml(shopById(ing && ing.shop)) + naverCards(ing && ing.naver);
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
    /* 검수용 — 「이 순서 저장」 · 「오늘 바를 순서」 (2026-12-25) */
    order: {
      get: orderGet,
      save: function (ids) {
        var list = (ids || []).map(function (id) { return { item: '', id: id }; });
        return orderSave(list);
      },
      clear: orderClear,
      html: orderTodayHtml,
      saveHtml: orderSaveHtml,
      progress: function (date) { return ordProgress(orderGet(), date); },
      check: ordToggleCheck,
      checked: ordChecked,
      own: ordToggleOwn,
      current: function (n) { var o = orderGet(), st = o ? ordStepOf(o, n) : null; return st ? ordCurrent(st) : null; },
      setChoice: ordSetChoice,
      setCustom: ordSetCustom,
      /* 2026-12-31 단계별 여러 제품 선택 */
      picks: function (n) { var o = orderGet(), st = o ? ordStepOf(o, n) : null; return st ? ordPicksOf(st) : []; },
      togglePick: ordOrderTogglePick,
      addCustom: ordOrderAddCustom,
      removePick: ordOrderRemovePick,
      stepSel: ordStepSel,
      selCount: ordSelCount,
      selToggle: ordSelToggle,
      selAdd: ordSelAddPick,
      selRemove: ordSelRemove,
      selDrop: ordSelDrop
    },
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
