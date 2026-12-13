/* ANISOL SKIN GUIDE — 한·영 통합 UI 문구 (2026-12-09)

   1) ISG_UI[언어]  : 화면 코드가 직접 쓰는 값 (탭 제목, 가격 표기, 잠금 배지 이름 등)
   2) ISG_I18N.en   : 한국어 화면 코드에 박힌 문구를 영어로 바꾸는 사전·규칙
                      - dict : 완전히 같은 문구(공백 제외) → 영어
                      - fmt  : 숫자가 섞인 문구(날짜·개수·가격) → 영어 (맞지 않으면 null)
                      - subs : 문장 안에 섞여 있는 낱말 → 영어 (마지막 안전망)

   한국어로 볼 때는 이 파일을 쓰지 않으므로 한국어 화면은 예전 그대로입니다. */

var ISG_UI = {
  ko: {
    kit: { pharmacy: '약국 연고', skincare: '스킨케어', custom: '직접 추가' },
    /* 쿠팡에서 약사 상담이 필요한 일반의약품은 링크를 붙이지 않습니다 */
    noShopBadges: ['일반의약품', '약국 샴푸', '진료 필요', '진료 권장', '연고 중단'],
    otcBadge: '일반의약품',
    proTitles: { quiz: '심화 피부 고민 질문', kit: '내 제품함', log: '내 기록' },
    /* 홈 `고른 고민` 칩 — 탭해 하나씩 빼기·모두 비우기 (2026-12-11) */
    chips: { title: '고른 고민', remove: '빼기', clear: '모두 비우기', clearAria: '고른 고민 모두 비우기' },
    /* 고민 선택 화면 도구 — 선택 초기화 · 맨 앞으로 (2026-12-11) */
    tools: { reset: '선택 초기화', resetAria: '고른 고민 모두 초기화', home: '맨 앞으로', homeAria: '첫 화면으로' },
    proPrice: '12,900원',
    proTerm: '3개월(90일)',
    summary: { am: '아침', pm: '저녁', part: '{name} {n}/{t}', done: '{name} 완료', all: '아침/저녁 완료', home: '홈케어 {n}/{t}' },
    /* 루틴을 부위별로 나눌 때의 칩 이름 (2026-12-10) */
    part: { face: '얼굴', scalp: '두피', hair: '헤어', body: '바디' },
    /* 내 기록 탭 — 내 현재 고민 · 4개 영역 맞춤 케어 순서 (2026-12-10) */
    mycare: {
      title: '내 현재 고민',
      sub: '고민 질문에서 고른 상태예요. 해결되면 ‘해결됨’을 눌러 지워요. 케어 순서도 바로 바뀌어요.',
      empty: '고민 질문에서 내 상태를 고르면 여기에 나만의 케어 순서가 자동으로 쌓여요.',
      go: '고민 질문 하러 가기',
      done: '해결됨',
      doneAria: '해결됨으로 지우기',
      toastDone: '해결됨으로 지웠어요',
      orderTitle: '나만의 케어 순서',
      orderSub: '남은 고민 {n}개로 피부 · 두피 · 헤어 · 바디 · 관리 순서를 다시 맞췄어요.',
      am: '아침',
      pm: '저녁',
      avoid: '이건 피해요',
      bodyFast: '샤워 뒤 물기는 살짝만 닦고 3분 안에 발라요.',
      layer: '수분 → 세럼 → 보습 크림 순서로 얇은 것부터 올려요.',
      eyeLine: '눈가는 온찜질 5~10분 → 눈꺼풀 닦기 → 인공눈물 순서로 하고, 눈가에는 각질 제거·레티노이드를 바르지 않아요.',
      eyeCream: '아이크림은 눈가 뼈 라인을 따라 쌀알 크기만큼 톡톡, 레티날 아이크림은 저녁에만 발라요.',
      nightLine: '레티놀·각질 성분은 저녁에만 바르고 다음 날 아침 선크림까지 챙겨요.'
    },
    /* 다시 찾아오는 화면 — 연속 기록 · 오늘의 성분 · 어제와 비교 · 오늘 기록 (2026-12-12) */
    recap: {
      lv_red: '붉은기', lv_dry: '건조함', lv_flake: '각질', lv_acne: '트러블',
      streakDays: '{n}일 연속 기록 중',
      streakTodaySub: '오늘 기록까지 {n}일째예요',
      streakNextSub: '오늘 기록하면 {n}일째예요',
      streakZero: '오늘 첫 기록 남기기',
      streakZeroSub: '10초면 기록이 쌓여요',
      streakAria: '연속 기록',
      ingKicker: "TODAY'S INGREDIENT",
      ingMore: '자세히 보기',
      ingClose: '접기',
      ingPairs: '같이 쓰면 좋아요',
      ingNote: '사용 팁',
      cmpTitle: '어제와 비교',
      cmpSaved: '오늘 {t} 저장',
      cmpScale: '1 적음 · 2 보통 · 3 심함 · 트러블은 개수',
      cmpNoYest: '어제 기록이 없어 오늘 값만 보여요. 내일부터 어제와 비교돼요.',
      cmpNoToday: '오늘 기록을 남기면 어제와 비교해 드려요.',
      cmpNoBoth: '아직 기록이 없어요. 오늘 기록하면 내일부터 어제와 비교로 보여 드려요.',
      cmpNoRecent: '어제·오늘 기록이 없어 비교할 수 없어요. 오늘 기록하면 내일부터 보여 드려요.',
      obsK: '관찰',
      obsStreak: '{n}일째 {name} 2단계 이상이에요.',
      obsDown: '어제보다 {name} {d}단계 내려갔어요.',
      obsUp: '어제보다 {name} {d}단계 올라갔어요.',
      obsAcneDown: '어제보다 트러블 {d}개 줄었어요.',
      obsAcneUp: '어제보다 트러블 {d}개 늘었어요.',
      ctaTitle: '오늘 기록하기 · 10초',
      ctaEdit: '오늘 기록 고치기 · 10초',
      ctaPrefill: '어제 값이 미리 채워져 있어요',
      ctaEmpty: '10초면 끝나요',
      recTitle: '오늘 기록',
      rec10: '10초',
      recSub: '네 항목만 고르면 끝나요',
      recSave: '오늘 기록 저장',
      recSaved: '오늘 기록을 저장했어요',
      recNeed: '한 항목 이상 골라 주세요',
      prefill: '어제 값이 미리 채워져 있어요. 그대로 저장해도 되고, 바뀐 곳만 고쳐도 돼요.',
      unit: '개',
      plus: '+'
    },
    shop: { viewOn: '쿠팡에서 보기', mini: '쿠팡 보기', blockK: 'COUPANG', blockAria: '쿠팡 대표 상품', homeK: '쿠팡', ariaSuffix: ' 쿠팡에서 보기',
      /* 테무(Temu) 제휴 상품 — 시장마다 버튼 문구가 다릎니다 (2026-12-11) */
      viewOnTemu: '테무에서 보기', miniTemu: '테무 보기', ariaTemu: ' 테무에서 보기',
      /* 쇼핑몰별 가격 비교 행 (2026-12-11 사용자 요청) */
      market: { coupang: '쿠팡', naver: '네이버 스토어', oliveyoung: '올리브영', temu: '테무' },
      cmpK: '가격 비교', cmpBest: '최저가', gift: '사은품', giftNone: '사은품 없음',
      giftUnknown: '사은품 확인 전', ariaIn: '에서 보기',
      /* 성분별 3제품 캐러셀 비교 (2026-12-13) — 자료가 들어오면 한국어판도 같은 카드로 그립니다 */
      cmpCount: '{n}개 제품', cmpInciFmt: '전성분 {p}번째 / 총 {c}개', cmpDisclosed: '공개 함량', cmpTexture: '제형',
      cmpPer: '100ml당', cmpPerG: '100g당', cmpPerPad: '1매당', cmpPerPadUnit: '매',
      cmpPrice: '판매가', cmpAvoid: '피할 피부', cmpPick: '고를 때',
      cmpSwipe: '옆으로 넘겨 모두 보기', cmpChecked: '가격 확인 2026-12-12·13',
      cmpCheckedOn: ' 확인', cmpViewStore: '{s}에서 보기',
      cmpOpen: '{n}개 제품 비교',
      /* 테무 할인코드 (2026-12-11 사용자 요청) */
      codeK: '테무 할인코드', codeHint: '길게 눌러 복사',
      codeNote: '신규 앱 사용자 · 25,000원 이상 주문 시 최대 30,000원 할인. Temu 앱에서 상품을 담고 결제할 때 코드를 입력하세요.',
      naverK: '네이버 스토어', naverMini: '네이버', naverAria: ' 네이버 스토어에서 보기',
      pickTitle: '이 고민 인기 제품', diffK: '차이', cardAria: '이 고민 인기 제품 두 개',
      /* 대표 상품 블록 제목 — 블록에 든 성분을 모두 적습니다 (2026-12-12 전수 점검)
         4가지가 넘으면 한 성분만 골라 쓰지 않고 묶어서 말합니다. */
      titleMain: '대표 상품', titleWash: '세안제 대표 상품', titleEye: '이 케어 대표 용품',
      titleFallback: '대표 상품', nameJoin: '·',
      titleMany: '추천 성분 대표 상품', titleInner: '추천 영양제', titleManyInner: '추천 성분 영양제',
      titleTool: '추천 도구', titleManyTool: '추천 도구·용품' },
    proRequiredSuffix: ' — PRO 이용권 필요',
    /* 72시간 무료 체험 배너 (2026-12-11 사용자 지시) — 체험 중에는 머리 위에 남은 시간을 보여 줍니다 */
    free: { preview: '전체 기능 2분 맛보기 중', previewLeft: '남은 시간 {m}분 {s}초',
      badge: '72시간 무료 체험 중', left: '남은 시간 {h}시간 {m}분', cta: '이용권 코드 등록',
      start: '72시간 무료 시작하기', offer: '72시간 무료 체험 · 모든 고민 열기',
      ended: '무료 체험 종료 · PRO 이용권 {price}으로 전체 열기', endedCta: 'PRO 이용권 보기', close: '배너 닫기' },
    trialAsk: { title: '지금부터 72시간 무료 사용을 시작하시겠습니까?',
      note: '72시간 무료 사용 이후에는 유료로 전환됩니다.',
      start: '72시간 무료 시작하기', later: '나중에' },
    /* 의료법·약사법 안전선 — 결과 화면 하단 고지 영역에 한 번만 표시 */
    medNotice: '본 가이드는 화장품·성분 정보 참고용이며 의료적 진단·치료·처방이 아닙니다. 증상이 지속되거나 악화되면 피부과 전문의·약사와 상담하세요.',
    legalMeta: { terms: '이용약관 · 환불정책', privacy: '개인정보 처리방침' },
    meta: {
      title: 'ANISOL SKIN GUIDE — 61가지 피부 고민, 성분 54종 가이드',
      description: '여드름·건조·모공·두피·바디·이너뷰티까지 61가지 피부 고민을 고르면 약국 연고 20종·성분 54종·홈케어·아침저녁 루틴을 3분 만에 정리해 주는 가이드. 여드름·흔적 3가지와 성분표는 무료, 기록은 내 기기(브라우저)에만 저장됩니다.',
      ogLocale: 'ko_KR',
      tabbar: ['고민 질문', '연고·성분표', '제품함', '내 기록'],
      navAria: '주요 메뉴'
    }
  },

  en: {
    kit: { pharmacy: 'OTC actives', skincare: 'Skincare', custom: 'Added by you' },
    /* 미국판은 일반의약품 성분도 아마존에서 살 수 있어 링크를 그대로 둡니다 */
    noShopBadges: ['See a doctor today', 'Doctor recommended', 'Pharmacy shampoo', 'Stop the treatment'],
    otcBadge: '',
    proTitles: { quiz: 'Advanced skin concerns', kit: 'My Shelf', log: 'My Log' },
    /* 홈 `고른 고민` 칩 — 탭해 하나씩 빼기·모두 비우기 (2026-12-11) */
    chips: { title: 'Picked', remove: 'Remove', clear: 'Clear all', clearAria: 'Clear all picked concerns' },
    /* 고민 선택 화면 도구 — 선택 초기화 · 맨 앞으로 (2026-12-11) */
    tools: { reset: 'Reset', resetAria: 'Reset all picked concerns', home: 'Home', homeAria: 'Back to the first screen' },
    /* 2026-12-11 — 영어판도 무료 3개 + 나머지 48개 PRO, 3개월 $9.99 */
    proPrice: '$9.99',
    proTerm: '3 months (90 days)',
    proBuyTitle: 'How to buy',
    proBuyNote: 'Payment is handled by Google Play in-app purchase, which opens with the Google Play release. If you already have a pass code, enter it above. Questions, or want to buy before then? Email',
    summary: { am: 'Morning', pm: 'Evening', part: '{name} {n}/{t}', done: '{name} done', all: 'Morning & evening done', home: 'Home care {n}/{t}' },
    part: { face: 'Face', scalp: 'Scalp', hair: 'Hair', body: 'Body' },
    mycare: {
      title: 'My concerns now',
      sub: 'These are the states you picked in the concern questions. Tap Done once it clears up and the care order below is recalculated.',
      empty: 'Pick your states in the concern questions and your own care order builds up here automatically.',
      go: 'Go to the concern questions',
      done: 'Done',
      doneAria: 'Mark as resolved and remove',
      toastDone: 'Removed as resolved',
      orderTitle: 'My care order',
      orderSub: 'Rebuilt for the remaining {n} concerns — skin, scalp, hair, body and care & actives.',
      am: 'Morning',
      pm: 'Evening',
      avoid: 'Avoid this',
      bodyFast: 'Pat the water off lightly after a shower and apply within 3 minutes.',
      layer: 'Go thin to thick: hydrating → serum → moisturiser.',
      eyeLine: 'For the eyes: warm compress 5–10 min → clean the lids → artificial tears. Keep exfoliants and retinoids off the eye area.',
      eyeCream: 'Tap eye cream along the orbital bone, no more than a grain of rice; retinal eye cream is for the evening only.',
      nightLine: 'Retinol and exfoliating acids go on at night only, with sunscreen the next morning.'
    },
    /* 다시 찾아오는 화면 — 연속 기록 · 오늘의 성분 · 어제와 비교 · 오늘 기록 (2026-12-12) */
    recap: {
      lv_red: 'Redness', lv_dry: 'Dryness', lv_flake: 'Flaking', lv_acne: 'Breakouts',
      streakDays: '{n}-day streak',
      streakTodaySub: 'Today makes {n} in a row',
      streakNextSub: 'Log today for {n} in a row',
      streakZero: 'Start today’s first log',
      streakZeroSub: 'Ten seconds is enough',
      streakAria: 'Streak',
      ingKicker: "TODAY'S INGREDIENT",
      ingMore: 'See details',
      ingClose: 'Hide',
      ingPairs: 'Good with',
      ingNote: 'Tip',
      cmpTitle: 'Yesterday vs today',
      cmpSaved: 'Saved today {t}',
      cmpScale: '1 mild · 2 moderate · 3 severe · breakouts counted',
      cmpNoYest: 'No log yesterday, so only today’s values are shown. The comparison starts tomorrow.',
      cmpNoToday: 'Log today and this card compares it with yesterday.',
      cmpNoBoth: 'No logs yet. Log today and from tomorrow this card compares the two days.',
      cmpNoRecent: 'No log for yesterday or today, so there is nothing to compare yet. Log today and it starts tomorrow.',
      obsK: 'NOTE',
      obsStreak: '{name} has been 2 or above for {n} days.',
      obsDown: '{name} down {d} from yesterday.',
      obsUp: '{name} up {d} from yesterday.',
      obsAcneDown: 'Breakouts {d} fewer than yesterday.',
      obsAcneUp: 'Breakouts {d} more than yesterday.',
      ctaTitle: 'Log today · 10 sec',
      ctaEdit: 'Edit today’s log · 10 sec',
      ctaPrefill: 'Yesterday’s values are filled in',
      ctaEmpty: 'Takes about 10 seconds',
      recTitle: 'Today’s log',
      rec10: '10 sec',
      recSub: 'Pick the four items and save',
      recSave: 'Save today’s log',
      recSaved: 'Today’s log saved',
      recNeed: 'Pick at least one item',
      prefill: 'Yesterday’s values are filled in. Save as they are, or change only what moved.',
      unit: '',
      plus: '+'
    },
    shop: { viewOn: 'View on Amazon', mini: 'Amazon', blockK: 'AMAZON', blockAria: 'Amazon picks', homeK: 'Amazon', ariaSuffix: ' on Amazon',
      viewOnTemu: 'View on Temu', miniTemu: 'Temu', ariaTemu: ' on Temu',
      /* 영어판의 대표 판매처는 아마존입니다 — 비교 행이 'Coupang'으로 보이지 않게 (2026-12-12) */
      market: { coupang: 'Amazon', naver: 'Naver', oliveyoung: 'Olive Young', temu: 'Temu' },
      cmpK: 'Price check', cmpBest: 'Lowest', gift: 'Gift', giftNone: 'No gift',
      giftUnknown: 'Gift not checked', ariaIn: ' on',
      /* 성분별 3제품 캐러셀 비교 (2026-12-13) */
      cmpCount: '{n} products', cmpInciFmt: 'INCI No.{p} of {c}', cmpDisclosed: 'Disclosed', cmpTexture: 'Texture',
      cmpPer: 'Per 100 ml', cmpPerG: 'Per 100 g', cmpPerPad: 'Per pad', cmpPerPadUnit: 'pad',
      cmpPrice: 'Price', cmpAvoid: 'Avoid', cmpPick: 'Pick',
      cmpSwipe: 'Swipe to see all', cmpChecked: 'Prices checked 2026-12-13',
      cmpCheckedOn: ' checked', cmpViewStore: 'View on {s}',
      cmpOpen: 'Compare {n} products',
      codeK: 'Temu discount code', codeHint: 'press and hold to copy',
      codeNote: 'New Temu app users · up to ₩30,000 off orders over ₩25,000. Enter the code at checkout in the Temu app.',
      naverK: 'Naver', naverMini: 'Naver', naverAria: ' on Naver',
      pickTitle: 'Popular picks for this concern', diffK: 'Difference', cardAria: 'Two popular picks for this concern',
      titleMain: 'picks', titleWash: 'Cleanser picks', titleEye: 'Eye care picks',
      titleFallback: 'Key products', nameJoin: ' · ',
      titleMany: 'Top ingredient picks', titleInner: 'supplement picks', titleManyInner: 'Top supplement picks',
      titleTool: 'tool picks', titleManyTool: 'tool and product picks' },
    medNotice: 'For cosmetic & skincare reference only. Not medical diagnosis, treatment, or prescription. Consult a dermatologist if symptoms persist.',
    proRequiredSuffix: ' — PRO pass needed',
    free: { preview: '2-minute full preview', previewLeft: '{m}m {s}s left',
      badge: '72-hour free trial', left: '{h}h {m}m left', cta: 'Register a pass code',
      start: 'Start 72-hour free trial', offer: '72-hour free trial · unlock everything',
      ended: 'Free trial ended · Unlock everything with a PRO pass ({price})', endedCta: 'See the PRO pass', close: 'Dismiss banner' },
    trialAsk: { title: 'Start your 72-hour free trial now?',
      note: 'Paid PRO access ($9.99 / 90 days) is required after the 72-hour trial.',
      start: 'Start 72-hour free trial', later: 'Later' },
    legalMeta: { terms: 'Terms · Refunds', privacy: 'Privacy Policy' },
    meta: {
      title: 'ANISOL SKIN GUIDE — Skin concern guide: 61 concerns, 54 ingredients',
      description: 'Pick from 60 skin, body, scalp and hair concerns and get 17 OTC ointments, 54 ingredients, home care and a morning/evening routine in one 3-minute guide. Three acne concerns and the ingredient reference are free.',
      ogLocale: 'en_US',
      tabbar: ['Concerns', 'Ingredients', 'My Shelf', 'My Log'],
      navAria: 'Main menu'
    },
    /* 영어판 이용약관·개인정보 처리방침 — 2026-12-11부터 영어판도 무료 3개 + PRO 이용권($9.99)입니다. */
    legal: {
      terms: [
        { h: '1. What this service is', p: [
          'ANISOL SKIN GUIDE (https://anisolco.github.io/Skin-Care/?lang=en) is a reference web guide that gathers ointments, ingredients, home care and a morning/evening routine for the skin concern you pick. It is run by ANISOL, and enquiries go to parkpureun419@gmail.com.',
          'Free of charge you can use the three acne and mark concerns and the ointment and ingredient reference (54 ingredients). With a PRO pass you also get the other 58 concern questions, My Shelf and My Log (calendar).'
        ] },
        { h: '2. The pass (3 months · US$9.99)', p: [
          'The PRO pass lasts 3 months (90 days) and costs US$9.99. It opens for 90 days from the moment you register the code, in that one browser.',
          'If you change device or clear your browser data you have to register the code again. A code you have already used cannot be registered twice on the same device, and an extension needs a new code.',
          'One code per person. Codes may not be shared with or sold to anyone else.'
        ] },
        { h: '3. Payment and code delivery', p: [
          'Payment is handled by Google Play in-app purchase inside the ANISOL SKIN GUIDE app. The same pass can also be arranged by email: write to parkpureun419@gmail.com and we send the payment steps and, once payment is confirmed, the pass code.',
          'The pass code goes to the email address you give us. Google Play payments and refunds follow Google Play’s own terms.',
          'The price is shown in your local currency at checkout where Google Play handles the payment; US$9.99 is the reference price.'
        ] },
        { h: '4. Withdrawal and refunds', p: [
          'You can cancel for a full refund at any time before we send the pass code.',
          'After you register and activate a code, the digital content counts as used and refunds are limited. If the service fails to open or cannot be used normally, we refund pro rata for the remaining period or issue a new code.',
          'A purchase made through Google Play is refunded through Google Play support. For anything else, email parkpureun419@gmail.com with the email address, the name you paid under and the payment date.'
        ] },
        { h: '5. Nature and limits of the service', p: [
          'This is a reference guide to ingredients and routines, not medical diagnosis or prescription. If a skin condition is suspected or symptoms are severe, see a doctor (dermatologist) first.',
          'Ingredient and product information and prices can change with the seller, and any purchase contract follows the seller’s terms.',
          'Product links may include paid or affiliate links such as Amazon Associates, for which the operator receives a small commission. The price you pay is the same.'
        ] },
        { h: '6. Changes and suspension', p: [
          'The operator may change or stop the service and will announce important changes on the site in advance. If the service has to stop, we refund or otherwise compensate the remaining period.'
        ] },
        { h: '7. Effect and changes of these terms', p: [
          'These terms apply from 2026-12-11. Changes are posted on the site, and important changes are announced before they take effect.'
        ] }
      ],
      privacy: [
        { h: '1. Records you make in the app', p: [
          'Your concern choices, My Shelf, records and routine checks are never sent to a server; they are stored only in your device’s browser storage (localStorage). The operator cannot see them.',
          'They disappear if you clear your browser data or change device, and the operator cannot restore them.'
        ] },
        { h: '2. Information collected when you buy a pass', p: [
          'When you buy a PRO pass by email we collect your name (or nickname), email address, the name you paid under and the request date. We use it only to confirm the payment, issue the pass code and guide you on expiry and use.',
          'A purchase made through Google Play is processed by Google; we receive only the purchase confirmation and the pass status, not your card details.'
        ] },
        { h: '3. Retention and deletion', p: [
          'We delete it without delay once the pass has expired and no further guidance is needed. Electronic files are deleted in a way that cannot be recovered.'
        ] },
        { h: '4. Third parties and processors', p: [
          'We do not provide the information to third parties for marketing or any other purpose.',
          'Payments made through Google Play are processed by Google LLC (USA) under its own policy. Our email is handled by Google LLC (USA). Overseas transfer: recipient Google LLC · country USA · purpose payment processing and correspondence · method transmission over the information network.',
          'The pages are served by GitHub Pages (GitHub, Inc., USA); the app itself sends no records to it.'
        ] },
        { h: '5. Your rights', p: [
          'You can ask to view, correct, delete or stop processing your information at any time at parkpureun419@gmail.com, and we act without delay after checking.'
        ] },
        { h: '6. Cookies and tracking', p: [
          'This site uses no cookies of its own and no visitor analytics. If you follow a product link to Amazon, that seller’s cookie policy applies.'
        ] },
        { h: '6. Privacy contact · Seller information', p: [
          'Business name ANISOL · Representative Park Geonmin · parkpureun419@gmail.com · +82 10-4059-9485',
          'Business registration number: to be added once issued.'
        ] },
        { h: '7. Effect of this policy', p: [
          'This policy applies from 2026-12-09. Changes are posted on the site.'
        ] }
      ]
    }
  }
};

/* 영어 화면 문구 사전 — app.js에 박힌 한국어를 그대로 열쇠로 씁니다.
   한국어로 볼 때는 쓰이지 않습니다. */
var ISG_EN_DICT = {
  /* ---- 첫 화면 4대 카테고리 (2026-12-10) ---- */
  '카테고리': 'Categories',
  '먼저 카테고리를 골라 주세요': 'Pick a category first',
  '고른 고민': 'Picked',
  '무료 3종 포함': 'Includes 3 free',

  /* ---- 머리 · 공통 ---- */
  '피부 고민 질문': 'Skin concerns',
  '고민 질문': 'Concerns',
  '연고·성분표': 'Ingredients',
  '제품함': 'My Shelf',
  '내 제품함': 'My Shelf',
  '내 기록': 'My Log',
  '고민 질문 시작': 'Start the skin check',
  '고민 확인 완료': 'All checked',
  '오늘 피부, 같이 골라볼까요?': 'Shall we look at your skin today?',
  '성분 · 연고 · 홈케어까지 한 번에': 'Ingredients, ointment and home care in one go',
  '고른 답변에 맞춰 성분과 홈케어를 정리했어요': 'Your answers are turned into ingredients and home care',
  '픽셀 캐릭터': 'Pixel character',
  '(여러 개 가능)': '(choose any number)',
  '뒤로': 'Back',
  '진행': 'Progress',
  '한국어': '한국어',
  '한국어로 보기': '한국어로 보기',

  /* ---- 맞춤 보기 · 글자 크기 · 컬러 테마 (2026-12-10) ---- */
  '보기 설정': 'Display',
  '글자 크기': 'Text size',
  '보통': 'Normal',
  '크게': 'Large',
  '아주 크게': 'XL',
  '컬러 테마': 'Theme',
  '빈티지 핑크': 'Vintage pink',
  '크림 화이트': 'Cream white',
  '세이지 그린': 'Sage green',
  '다크 모드': 'Dark',
  '닫기': 'Close',
  '고른 설정은 이 기기에 저장돼요.': 'Your display settings are saved on this device.',
  '의학적 판단·처방을 대신하지 않아요. 심하게 곪거나 아물지 않으면 피부과에 가 주세요.':
    'This does not replace medical judgement or a prescription. If it is badly infected or will not heal, see a dermatologist.',

  /* ---- 안전 안내 ---- */
  '이럴 땐 화장품·홈케어를 멈추고 진료가 먼저예요': 'Stop the skincare and home care and see a doctor first',
  '피부과': 'Dermatology',
  '안과': 'Eye doctor',
  '하나만 해당해도 오늘 안에 진료가 먼저예요. 눈은 렌즈를 빼고 비비지 말고, 피부는 씻어내고 아무것도 바르지 마세요.':
    'If even one applies, a visit today comes first. Take out contact lenses and do not rub your eyes; wash the skin and put nothing on it.',

  /* ---- 결과 카드 ---- */
  '이너뷰티는 이렇게 챙기세요': 'How to take inner-beauty supplements',
  '먹는 보조 · 식후 복용 · 과다 복용 주의': 'Supplements · take with food · do not exceed the dose',
  '이 조합으로 바르세요': 'Use them together like this',
  '지금 상태에 맞춘 성분 · 연고 · 홈케어예요.': 'Ingredients, ointment and home care for how your skin is today.',
  '세안제는 이렇게 고르세요': 'How to choose a cleanser',
  '화장품은 이렇게 고르세요': 'How to choose these products',
  '릴스에서 고른 제품 · 바르는 법 · 피할 것을 한 장에 정리했어요.': 'The products we picked, how to apply them and what to avoid.',
  '추천 제품': 'Our pick',
  '바르는 법': 'How to apply',
  '눈가는 이렇게 케어하세요': 'How to care for your eyes',
  '이 성분을 이렇게 쓰세요': 'How to use this ingredient',
  '지금 피부 상태에 맞춘 제형 · 성분 · 피할 것 · 세안 팁이에요.': 'Texture, ingredients, what to avoid and cleansing tips for your skin today.',
  '온찜질 · 눈꺼풀 위생 · 생활 케어가 중심이에요.': 'Warm compresses, eyelid hygiene and daily care come first.',
  '성분 역할 · 추천 피부 · 궁합 · 주의사항을 한 장에 정리했어요.': 'Role, skin type, pairings and cautions on one card.',
  '추천 성분': 'Ingredient',
  '대표 약국 연고': 'OTC treatment',
  '대표 스킨케어': 'Skincare pick',
  '사용법': 'How to use',
  '같이 쓰면 안 됨': 'Do not combine',
  '(격일)': '(every other night)',
  'SAFETY': 'SAFETY',
  '연고 안전 정보': 'Treatment safety',
  '분류': 'Class',
  '부위': 'Where',
  '기간': 'How long',
  '주의': 'Cautions',
  '2주 써도 좋아지지 않거나 심해지면 진료받으세요.': 'If it is not better after two weeks, or gets worse, see a doctor.',
  '연고 사용 원칙': 'How to use ointments',
  '연고, 이렇게만 쓰세요': 'Use ointments only like this',
  '연고 바르는 순서 · 흡수 시간': 'Application order · drying time',
  '연고 바르는 순서와 흡수 시간': 'Application order and drying time',
  '바른 뒤 충분히 보송하게 말린 다음 보습제·선크림을 올리세요.':
    'Let it dry fully before moisturizer or sunscreen goes on top.',
  '피부 고민별 대표 성분': 'Key ingredients by concern',
  '어떤 성분인가요': 'What it is',
  '추천 피부': 'Best for',
  '함께 쓰면 좋은 성분': 'Pairs well with',
  '이렇게 쓰세요': 'How to use it',
  '주의할 것': 'Watch out for',
  '추천 제형': 'Best texture',
  '도움 성분': 'Helpful ingredients',
  '피할 것': 'Avoid',
  '세안 팁': 'Cleansing tips',
  '추천 케어법': 'Care routine',
  '케어 팁': 'Care tips',

  /* ---- 홈케어 · 루틴 ---- */
  '오늘 집에서 이렇게': 'At home today',
  'HOME CARE': 'HOME CARE',
  '홈케어': 'Home care',
  '매일 지키는 홈케어': 'Everyday home care',
  '매일 지키는 홈케어 5': 'Five everyday home care habits',
  '아침 · 저녁 루틴': 'Morning & evening routine',
  '아침 저녁 루틴': 'Morning and evening routine',
  '아침': 'Morning',
  '저녁': 'Evening',
  '미지근한 물 세안': 'Lukewarm water cleanse',
  '보습 크림': 'Moisturising cream',
  '세안': 'Cleanse',
  '선크림 SPF50+ PA++++': 'Sunscreen SPF50+ PA++++',
  '샴푸': 'Shampoo',
  '샤워': 'Shower',
  '수분 세럼': 'Hydrating serum',
  '따갑거나 붉어지면 바로 멈추고 보습만 하세요.': 'If it stings or goes red, stop and only moisturise.',
  '여드름·흔적': 'Acne & marks',

  /* ---- 제품함 ---- */
  '집에 있는 연고·크림을 체크해 두면, 고민 결과에 바로 쓸 제품을 짚어 드려요.':
    'Tick the ointments and creams you already own and your result will point to them first.',
  '집에 있는 연고·크림을 등록해 두면, 고민 결과에 바로 쓸 제품을 짚어 드려요.':
    'Add the ointments and creams you already own and your result will point to them first.',
  '체크한 제품은 결과 맨 위에 떠요': 'Ticked products show at the top of your result',
  '하나라도 체크해 보세요': 'Tick at least one',
  '직접 추가': 'Added by you',
  '직접 추가한 제품': 'Products you added',
  '성분 미인식': 'ingredients not recognised',
  '목록에 없는 제품': 'A product not on the list',
  '예) 병풀 크림, 아젤라산 크림': 'e.g. cica cream, azelaic acid cream',
  '추가': 'Add',
  '제품 추가': 'Add a product',
  '제품함은 내 기기(브라우저)에만 저장돼요. 성분표는 참고용이고 처방을 대신하지 않아요.':
    'My Shelf is stored only in your browser. The ingredient reference is for guidance and does not replace a prescription.',

  /* ---- 성분표 ---- */
  '약국 연고와 성분을 한눈에.': 'Ointments and ingredients at a glance.',
  '보습 · 수분 공급 성분 9종': 'Hydrating ingredients (9)',
  '피부 장벽 · 유분 보호 성분 9종': 'Barrier and oil protection ingredients (9)',
  '미백 · 색소침착 관리 성분 9종': 'Brightening and dark spot ingredients (9)',
  '주름 및 탄력 관리 성분 8종': 'Wrinkle and firmness ingredients (8)',
  '각질 및 모공 관리 성분 6종': 'Exfoliating and pore ingredients (6)',
  '진정 및 민감성 피부 관리 성분 9종': 'Soothing ingredients for sensitive skin (9)',
  '항산화 및 피부 보호 성분 4종': 'Antioxidant and protective ingredients (4)',
  '이름을 누르면 설명과 추천 제품이 열려요. 수분을 끌어오고 붙잡는 성분부터.':
    'Tap a name for the description and picks. Start with ingredients that draw water in and hold it.',
  '이름을 누르면 설명과 추천 제품이 열려요. 지질을 채우고 유분막으로 막는 성분.':
    'Tap a name for the description and picks. Ingredients that refill lipids and seal with oil.',
  '이름을 누르면 설명과 추천 제품이 열려요. 색소 생성을 막고 톤을 맑게 하는 성분.':
    'Tap a name for the description and picks. Ingredients that block pigment and clear the tone.',
  '이름을 누르면 설명과 추천 제품이 열려요. 턴오버를 돕고 탄력을 지키는 성분.':
    'Tap a name for the description and picks. Ingredients that help turnover and hold firmness.',
  '이름을 누르면 설명과 추천 제품이 열려요. 묵은 각질과 모공 속 피지를 정리하는 성분.':
    'Tap a name for the description and picks. Ingredients that clear dead flakes and pore oil.',
  '이름을 누르면 설명과 추천 제품이 열려요. 붉어지고 예민해진 피부를 달래는 성분.':
    'Tap a name for the description and picks. Ingredients that calm red, reactive skin.',
  '이름을 누르면 설명과 추천 제품이 열려요. 산화와 외부 자극으로부터 피부를 지키는 성분.':
    'Tap a name for the description and picks. Ingredients that defend skin from oxidation and outside stress.',
  '언제': 'When',
  '역할': 'Role',
  '바를 곳': 'Where',
  '사용 기간': 'How long',
  '연고·패치는 일반의약품, 성분은 스킨케어예요. 겹쳐 쓰기 전엔 확인해 주세요.':
    'Ointments and patches are OTC medicines; ingredients are skincare. Check before layering them.',

  /* ---- 상품 ---- */
  '이 성분 대표 상품': 'Picks for this ingredient',
  '이 성분 추천 제품': 'Products for this ingredient',
  '이 케어 대표 용품': 'Picks for this care',
  '이 케어 대표 성분·생활템': 'Picks and household items for this care',
  '고른 고민 대표 상품': 'Picks for your concerns',
  /* 제품 차이 자세히 — 대표 상품 아래 접히는 비교 (2026-12-12) */
  '제품 차이 · 자세히': 'How it differs',

  /* ---- 복합 해결책 ---- */
  '복합 해결책': 'Combined plan',
  '핵심 복합 전략': 'Combined strategy',
  '고민별 추천': 'By concern',
  '같이 쓰면 안 됨': 'Do not combine',
  '충돌 주의 · 같이 바르지 마세요': 'Conflict check · do not layer these',
  '충돌 주의': 'Conflict check',
  '외': 'and',

  /* ---- 버튼 · 저장 ---- */
  '처음부터 다시 하기': 'Start over',
  '오늘 기록에 저장': 'Save to today’s log',
  '오늘 기록에 저장됨': 'Saved to today’s log',
  '탭하면 바로 저장돼요': 'Tap to save straight away',

  /* ---- 내 기록 ---- */
  '기록 달력': 'Log calendar',
  '오늘 체크': 'Today',
  '오늘 신경 쓰이는 것': 'What bothered you today',
  '오늘 바른 루틴': 'Routine you followed',
  '오늘 바른 연고': 'Treatment you used',
  '오늘': 'Today',
  '이전 날': 'Previous day',
  '다음 날': 'Next day',
  '이전 달': 'Previous month',
  '다음 달': 'Next month',
  '최근 기록': 'Recent',
  '루틴 홈케어 체크': 'Routine and home care',
  '루틴만 체크': 'Routine only',
  '오늘 아침 루틴': 'Morning routine today',
  '오늘 저녁 루틴': 'Evening routine today',
  '아직 기록이 없어요. 고민 결과를 저장하면 여기에 쌓여요.': 'No records yet. Save a result and it builds up here.',
  '아직 루틴 체크가 없어요.': 'No routine checks yet.',
  '고민 결과를 저장하면 그 고민에 맞춘 루틴으로 바뀌어요.': 'Save a result and the routine switches to that concern.',
  '월간 달력에 증상 이모티콘과 그날 쓴 제품을 남겨서 흐름을 볼 수 있어요.':
    'Mark the symptom and the products you used on a monthly calendar to see the pattern.',
  '여드름·뾰루지': 'Acne · bumps',
  '터진 상처': 'Popped spot',
  '자국·색소': 'Marks · pigment',
  '자극·열감': 'Irritation · heat',
  '건조·각질': 'Dry · flaky',
  '가려움': 'Itching',
  '모공·결': 'Pores · texture',
  '두피·바디': 'Scalp · body',
  '진료 먼저': 'See a doctor',
  '일': 'Sun',
  '월': 'Mon',
  '화': 'Tue',
  '수': 'Wed',
  '목': 'Thu',
  '금': 'Fri',
  '토': 'Sat',

  /* ---- PRO 이용권 · 잠금 화면 (2026-12-11 — 영어판도 유료 전환) ---- */
  'PRO 이용권': 'PRO pass',
  'PRO 이용권 안내': 'About the PRO pass',
  'PRO 이용권으로 열려요': 'Opens with a PRO pass',
  'PRO 이용권으로 열려요. 무료로는 여드름·흔적 3가지 고민을 볼 수 있어요.':
    'Opens with a PRO pass. For free you can use the three acne and mark concerns.',
  '이 화면은 PRO 이용권으로 열려요.': 'This screen opens with a PRO pass.',
  '이 고민은 PRO 이용권으로 열려요.': 'This concern opens with a PRO pass.',
  '코드를 등록하면 이 기기에서 3개월(90일) 동안 열려 있어요.':
    'Register a code and it opens on this device for 3 months (90 days).',
  '이용 기간: 3개월(90일) · 코드 1개': 'Term: 3 months (90 days) · one code',
  '이용권 코드': 'Pass code',
  '확인': 'Check',
  '확인 중': 'Checking',
  '지금 누른 화면': 'The screen you came from',
  '심화 피부 고민 질문': 'Advanced skin concerns',
  '심화 피부·두피·바디 고민 질문': 'Advanced skin, scalp and body concerns',
  '자극·건조·민감, 가려움·열감, 모공·결·탄력, 두피·바디, 눈·눈가, 흉터·자국, 수분·보습, 장벽·유분 보호, 미백·색소침착, 주름·탄력, 각질·모공, 진정·민감, 항산화·보호, 이너뷰티, 세안제, 디바이스, 추천 화장품까지 58가지 고민을 함께 골라 볼 수 있어요.':
    'Irritation and dryness, itching and heat, pores and firmness, scalp and body, eyes, hydration, barrier and oil, brightening, wrinkles, exfoliating, soothing, antioxidants, scars and cleansers — 58 concerns you can pick together.',
  '집에 있는 연고·크림을 등록해 두면, 고민 결과에 바로 쓸 제품을 짚어 드려요.':
    'Add the creams you already own, and each concern result points to what to use first.',
  '월간 달력에 증상 이모티콘과 그날 쓴 제품을 남겨서 흐름을 볼 수 있어요.':
    'Log a symptom emoji and what you applied each day and see the pattern on a monthly calendar.',
  '여드름·흔적 3가지 고민 질문과 연고·성분표는 무료로 쓸 수 있어요. 코드는 이 브라우저에만 저장되니 기기를 바꾸거나 3개월(90일)이 지나면 다시 입력해 주세요.':
    'The three acne and mark concerns and the ingredient reference are free. The code is stored only in this browser, so register it again if you change device or after 3 months (90 days).',
  '고민 결과를 내 기록에 남기려면 PRO 이용권이 필요해요. 코드를 등록하면 저장한 기록을 달력에서 볼 수 있어요.':
    'Saving a result to My Log needs a PRO pass. Register a code and your saved records appear in the calendar.',
  '무료 고민 질문으로 돌아가기': 'Back to the free concerns',
  '이용권 코드를 입력해 주세요.': 'Enter your pass code.',
  '코드가 맞지 않아요. 대소문자와 붙임표(-)를 확인하고 다시 입력해 주세요.':
    'That code does not match. Check the capitals and the hyphens (-) and try again.',
  '이미 이 기기에서 사용한 코드예요. 기간이 끝난 뒤에는 새 이용권 코드로 등록해 주세요.':
    'This code has already been used on this device. Once it ends, register a new pass code.',
  '새 이용권을 입력해 주세요': 'Enter a new pass',
  'PRO 이용권 코드를 확인하는 중이에요': 'Checking your PRO code',
  '내 기록은 PRO 이용권으로 열려요': 'My Log opens with a PRO pass',
  '이용권 기간이 만료되었어요 · 새 코드를 입력해 주세요': 'Your pass has expired · enter a new code',
  '3개월 이용권 기간이 만료되었습니다. 새 이용권을 입력해 주세요.': 'Your 3-month pass has expired. Enter a new pass code.',
  '코드를 확인하지 못했어요. 잠시 뒤 다시 시도해 주세요.': 'We could not check the code. Please try again in a moment.',
  '판매 페이지 준비 중': 'Sales page coming soon',
  '코드가 있다면 위에 입력해 주세요. 이용권 문의는 인스타그램': 'If you have a code, enter it above. For pass questions, message',
  ' DM으로 주세요.': ' on Instagram.',
  '결제는 Google Play를 통해 처리되며, 환불은 Google Play 고객센터에서 요청할 수 있습니다':
    'Payment is handled by Google Play; refunds can be requested from Google Play support.',
  'Google Play로 결제': 'Pay with Google Play',
  'Google Play 결제 완료 · 이 브라우저에는 저장하지 못했어요':
    'Google Play payment complete · could not be saved in this browser',
  'PRO 3개월 이용권이 열렸어요 · 이 브라우저에는 저장하지 못했어요':
    'Your 3-month PRO pass is open · could not be saved in this browser',
  '결제를 시작하지 못했어요. 잠시 뒤 다시 시도해 주세요.':
    'Payment could not start. Please try again in a moment.',
  '결제를 취소했어요. 필요할 때 다시 눌러 주세요.': 'Payment cancelled. Tap again whenever you like.',
  '결제를 마치지 못했어요. 잠시 뒤 다시 시도해 주세요.': 'Payment did not go through. Please try again in a moment.',

  /* ---- 내 기록·달력 ---- */
  '이 날의 증상': 'Symptoms that day',
  '기록 없음': 'No record',
  '바른 루틴': 'Routine',
  '아침 루틴': 'Morning routine',
  '저녁 루틴': 'Evening routine',
  '이 날은 아직 기록이 없어요. 아래 루틴 체크로 바른 것만 남길 수 있어요.':
    'Nothing logged that day yet. Use the routine check below to save just what you applied.',
  '지난 기록': 'Past record',
  '지난 날': 'Past day',
  '오늘 기록하기': 'Log today',
  '좋음': 'Good',
  '민감': 'Sensitive',
  '나빠짐': 'Worse',
  '진료 필요': 'See a doctor',
  '기록': 'Logged',
  '고민 질문에서 저장한 기록이에요.': 'Saved from your concern check.',
  '이 고민엔 이걸 발라요': 'For this concern, apply this',
  '이 고민엔 이렇게 케어해요': 'For this concern, care like this',
  '제품함에 있어요': 'In My Shelf',

  /* ---- 제품함 ---- */
  '집에 있는 제품': 'Products you own',
  '집에 있는 제품 바로 쓰기': 'Use what you already own',
  '대부분의 피부': 'Most skin types',
  '케어 도구': 'Care tool',

  /* ---- 알림(토스트) ---- */
  '고민을 하나 이상 골라 주세요': 'Pick at least one concern',
  '오늘 기록에 저장했어요': 'Saved to today’s log',
  '저장하지 못했어요': 'could not be saved',
  '저장됨': 'Saved',
  '제품함에서 뺐어요': 'Removed from My Shelf',
  '제품 이름을 적어 주세요': 'Type a product name',
  ' — 이미 제품함에 있어요': ' — already in My Shelf',
  ' 담았어요': ' added',
  '완료': 'done',

  /* ---- 루틴 기본 문구 ---- */
  '연고 씻어내기': 'Rinse the ointment off',
  '피부과 진료': 'Dermatology visit',
  '오늘은 아무것도 바르지 말고 진료부터 받으세요.': 'Put nothing on today — see a doctor first.',
  '같은 날 겹치지 말고 격일로 나눠 쓰세요.': 'Do not use both on the same day; alternate days.',

  /* ---- 이용약관 진입 ---- */
  '으로 열려요.': '.',
  '고른 고민을 한 번에 정리했어요': 'All your concerns in one plan',
  '성분 충돌 경고': 'Ingredient conflict warning',
  '아침·저녁으로 시간을 나눠 바르세요.': 'Split them between morning and evening.',
  '필요': 'needed',
  '이용약관·환불정책': 'Terms · Refunds',
  '개인정보 처리방침': 'Privacy Policy',
  '돌아가기': 'Back',
  '모든 기록과 제품함은 내 기기(브라우저)에만 저장되며 서버로 전송되지 않습니다.':
    'All records and My Shelf are stored only on your device (browser) and are never sent to a server.',

  /* ---- 2026-12-12 안전·일관성 개선 ---- */
  '전문의약품 · 처방': 'Prescription only',
  '전문의약품 · 의사 처방 필요': 'Prescription medicine — a doctor is needed',
  '약국에서 바로 살 수 없어요. 처방 없이 다른 연고와 섞어 쓰지 마세요.':
    'You cannot buy it over the counter. Do not mix it with other ointments without a prescription.',
  '체크한 제품끼리 같이 쓰면 안 되는 조합을 자동으로 검사해요. 이름을 입력해 찾는 방식이 아니에요.':
    'The check runs on the products you tick — it does not search by a name you type.',
  '선크림은 얼굴에 손가락 두 마디 길이만큼 넉넉히, 2~3시간마다 덧바르세요.':
    'Use two finger-lengths of sunscreen for the whole face, and reapply every 2–3 hours.',
  '수정': 'Edit',
  '삭제': 'Delete',
  '메모': 'Note',
  '저장': 'Save',
  '이 날 기록을 지울까요?': 'Delete this day’s record?',
  '그날 기록을 지웠어요': 'That day’s record was deleted',
  '메모를 고쳐 두었어요': 'Your note was updated',
  '그날 피부·쓴 제품 메모': 'Note on your skin and products that day',
  ' 기록 고치기': ' edit record',
  ' 기록 지우기': ' delete record',

  /* ---- 제품함 → 루틴 (2026-12-12) ---- */
  '내 제품': 'My product',
  '단계 확인 필요': 'Step unclear',
  '이름·성분만으로는 어느 단계인지 알 수 없어요. 어디에 넣을지 골라 주세요.':
    'The name and ingredients do not tell us the step. Choose where it goes.',
  '제품함에 담아 둔 내 제품으로 순서를 맞췄어요. 다른 제품은 제품함에서 담아 두면 여기에도 함께 나와요.':
    'The order uses the products in My Shelf. Tick more products there to see them here too.',
  '내 제품 충돌 주의 · 같이 바르지 마세요': 'My products clash · do not apply together',
  '단계를 정했어요': 'Step saved',
  '세안 단계': 'Cleansing step',
  '토너·각질 단계': 'Toner & exfoliation step',
  '수분 단계': 'Hydration step',
  '눈가 단계': 'Eye step',
  '보습 단계': 'Moisture step',
  '연고 단계': 'Treatment step',
  '오일 단계': 'Oil step',
  '선크림 단계': 'Sunscreen step',
  '토너·각질': 'Toner/exfol',
  '수분': 'Hydration',
  '눈가': 'Eye',
  '보습': 'Moisture',
  '연고': 'Treatment',
  '오일': 'Oil',
  '선크림': 'Sunscreen'
};

var ISG_I18N = (function () {
  'use strict';

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var EDGE_DAYS = { '일': 'Sunday', '월': 'Monday', '화': 'Tuesday', '수': 'Wednesday', '목': 'Thursday', '금': 'Friday', '토': 'Saturday' };

  /* 사전 낱말을 문장 안에서도 바꿀 수 있게 긴 것부터 정렬해 둡니다 */
  var sorted = null;
  function pairs() {
    if (sorted) return sorted;
    sorted = [];
    for (var k in ISG_EN_DICT) {
      if (!ISG_EN_DICT.hasOwnProperty(k)) continue;
      if (k.length < 2 || ISG_EN_DICT[k] === k) continue;
      sorted.push([k, ISG_EN_DICT[k]]);
    }
    sorted.sort(function (a, b) { return b[0].length - a[0].length; });
    return sorted;
  }

  function fmt(s) {
    var m;
    /* 달력·기록 */
    if ((m = s.match(/^(\d+)월 (\d+)일 (\S)요일$/))) {
      return (EDGE_DAYS[m[3]] || m[3]) + ', ' + MONTHS[Number(m[1]) - 1] + ' ' + Number(m[2]);
    }
    if ((m = s.match(/^(\d+)월 (\d+)일$/))) return MONTHS[Number(m[1]) - 1] + ' ' + Number(m[2]);
    /* Q1 · 세부 질문 */
    if ((m = s.match(/^(\d+)개 선택 · 다음으로$/))) return m[1] + ' selected · Next';
    if ((m = s.match(/^(\d+)개 선택$/))) return m[1] + ' picked';
    if ((m = s.match(/^(\d+)가지 고민$/))) return m[1] + (m[1] === '1' ? ' concern' : ' concerns');
    if ((m = s.match(/^고민 (\d+) \/ (\d+)$/))) return 'Concern ' + m[1] + ' of ' + m[2];
    if ((m = s.match(/^외 (\d+)개 더 있어요$/))) return 'and ' + m[1] + ' more';
    if ((m = s.match(/^고른 고민 (\d+)가지를 한 번에 정리했어요\.$/))) return 'All ' + m[1] + ' concerns in one plan.';
    if ((m = s.match(/^(\d{2})\.(\d{2}) 체크$/))) return m[1] + '.' + m[2] + ' checked';
    if ((m = s.match(/^외 (\d+)개 조합 더 주의$/))) return 'and ' + m[1] + ' more pairs to watch';
    /* 가격 — 상품 가격(원)·이용권 구매 문구 */
    if ((m = s.match(/^([\d,]+)원$/))) return '₩' + m[1];
    if ((m = s.match(/^\(([\d,]+)원\)$/))) return '(₩' + m[1] + ')';
    if ((m = s.match(/^PRO 이용권 구매 \(3개월 · (.+)\)$/))) return 'Buy a PRO pass (3 months · ' + m[1] + ')';
    /* 이용권·잠금 */
    if ((m = s.match(/^PRO 3개월 이용권이 열렸어요 · 남은 기간 D-(\d+)$/))) return 'Your 3-month PRO pass is open · D-' + m[1] + ' left';
    if ((m = s.match(/^Google Play 결제 완료 · PRO 3개월 이용권 D-(\d+)$/))) return 'Google Play payment complete · PRO for ' + m[1] + ' days';
    if ((m = s.match(/^PRO 이용권으로 열려요 · D-(\d+)$/))) return 'PRO pass · D-' + m[1];
    if ((m = s.match(/^이용 중 \(남은 기간: D-(\d+)\)$/))) return 'active (D-' + m[1] + ' left)';
    if ((m = s.match(/^이 브라우저에 저장해 둔 기록이 (\d+)일 있어요\. 코드를 등록하면 그대로 이어서 볼 수 있어요\.$/))) {
      return 'You have ' + m[1] + ' day(s) of records in this browser. Register a code to pick them up where you left off.';
    }
    if ((m = s.match(/^이 브라우저 제품함에 담아 둔 제품이 (\d+)개 있어요\. 코드를 등록하면 그대로 이어서 쓸 수 있어요\.$/))) {
      return 'You have ' + m[1] + ' product(s) in My Shelf in this browser. Register a code to keep using them.';
    }
    /* 잠금 화면 — “고민 이름”이 앞에 붙은 안내 문장 */
    if ((m = s.match(/^‘(.+)’ 고민은 PRO 이용권으로 열려요\. 무료로는 여드름·흔적 \d+가지 고민을 볼 수 있어요\.$/))) {
      return 'The “' + m[1] + '” concern opens with a PRO pass. For free you can use the three acne and mark concerns.';
    }
    if ((m = s.match(/^여드름·흔적 (\d+)가지는 무료로 볼 수 있어요\. 나머지 (\d+)가지 고민은$/))) {
      return 'The ' + m[1] + ' acne and mark concerns are free. The other ' + m[2] + ' open with a ';
    }
    /* 개수 */
    if ((m = s.match(/^보유 (\d+)개$/))) return m[1] + ' owned';
    if ((m = s.match(/^(\d+)개$/))) return m[1];
    /* 제품함 → 루틴 단계 안내 — "수분 단계 · 세럼" (2026-12-12) */
    if ((m = s.match(/^(세안|토너·각질|수분|눈가|보습|연고|오일|선크림) 단계 · (.+)$/))) {
      var ST_EN = { '세안': 'Cleansing', '토너·각질': 'Toner & exfoliation', '수분': 'Hydration',
        '눈가': 'Eye', '보습': 'Moisture', '연고': 'Treatment', '오일': 'Oil', '선크림': 'Sunscreen' };
      var FORM_EN = { '세럼': 'serum', '크림': 'cream', '토너': 'toner', '로션': 'lotion', '젤': 'gel',
        '앰플': 'ampoule', '에센스': 'essence', '오일': 'oil', '연고': 'ointment', '패치': 'patch',
        '밤': 'balm', '선크림': 'sunscreen', '클렌저': 'cleanser', '아이크림': 'eye cream' };
      return ST_EN[m[1]] + ' step · ' + (FORM_EN[m[2]] || m[2]);
    }
    if ((m = s.match(/^‘(.+)’ 고민은$/))) return 'The “' + m[1] + '” concern';
    if ((m = s.match(/^(.+) 삭제$/))) return 'Delete ' + m[1];
    if ((m = s.match(/^시행일 ([\d-]+) · 운영 (.+) · 문의 (.+)$/))) {
      return 'Effective ' + m[1] + ' · Operated by ' + m[2] + ' · Contact ' + m[3];
    }
    return null;
  }

  function applySubs(s) {
    var out = s, i;
    /* 긴 문장 조각(SUBS)을 먼저, 그다음 사전 낱말 */
    for (i = 0; i < SUBS.length; i++) out = out.split(SUBS[i][0]).join(SUBS[i][1]);
    var list = pairs();
    for (i = 0; i < list.length; i++) out = out.split(list[i][0]).join(list[i][1]);
    return out;
  }

  /* 문장 안에 섞여 사전에 없는 조각 — 특수 치환 (긴 것부터) */
  var SUBS = [
    [' — PRO 이용권 필요', ' — PRO pass needed'],
    [' 추천', ' — guidance'],
    [' 케어', ' — care'],
    [' · 기록 없음', ' · no record'],
    [' · 루틴 체크', ' · routine checked'],
    [' (격일)', ' (every other night)']
  ];

  return {
    en: {
      dict: ISG_EN_DICT,
      fmt: fmt,
      applySubs: applySubs,
      monthNames: MONTHS,
      dayNames: EDGE_DAYS
    }
  };
})();
