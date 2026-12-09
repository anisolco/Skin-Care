/* ISOL SKIN GUIDE — 피부 고민 질문 (복수 선택 · 복합 해결책)
   Q1에서 고민을 여러 개 고르면 세부 질문을 차례로 → 마지막에 복합 해결책.
   짧은 문장만 담습니다. 의학적 판단·처방을 대신하지 않습니다. */

/* ---------------- 질문 흐름 (스텝별 1문항 + 선택지) ---------------- */

var FLOW = {
  start: 'q1',
  steps: {
    /* Q1 — 복수 선택 (체크 토글) */
    q1: {
      q: '현재 피부 상태가 어떠신가요?',
      sub: '해당되는 고민을 모두 골라 주세요 (1개 이상)',
      multi: true,
      /* 목록이 길어져 열다섯 묶음으로 나눕니다 (id 순서는 그대로)
         pro: true 인 묶음은 PRO 이용권이 있어야 고를 수 있습니다.
         무료는 여드름·흔적(acne) 3개뿐이고, 나머지 25개는 PRO입니다.
         '눈 · 눈가 케어'는 안구건조 항목 하나만 놓은 독립 묶음,
         '수분 · 보습 성분'은 수분 케어 성분 9종으로 들어가는 독립 묶음,
         '장벽 · 유분 보호 성분'은 장벽·유분 보호 성분 9종으로 들어가는 독립 묶음,
         '미백 · 색소침착 관리 성분'은 미백·색소침착 관리 성분 9종으로 들어가는 독립 묶음,
         '주름 · 탄력 관리 성분'·'각질 · 모공 관리 성분'·'진정 · 민감 피부 성분'·'항산화 · 보호 성분'은
         PART 4~7 성분 8·6·9·4종으로 들어가는 독립 묶음,
         맨 아래 '세안제 · 클렌징'은 세안제 항목 하나만 따로 놓은 독립 묶음입니다. */
      groups: [
        { id: 'acne', label: '여드름 · 흔적' },
        { id: 'rash', label: '발진 · 모낭 트러블', pro: true },
        { id: 'care', label: '자극 · 건조 · 민감', pro: true },
        { id: 'itch', label: '가려움 · 열감', pro: true },
        { id: 'pore', label: '모공 · 결 · 탄력', pro: true },
        { id: 'body', label: '두피 · 바디 케어', pro: true },
        { id: 'eye', label: '눈 · 눈가 케어', pro: true },
        { id: 'hyd', label: '수분 · 보습 성분', pro: true },
        { id: 'barrier', label: '장벽 · 유분 보호 성분', pro: true },
        { id: 'brite', label: '미백 · 색소침착 관리 성분', pro: true },
        { id: 'wr', label: '주름 · 탄력 관리 성분', pro: true },
        { id: 'ex', label: '각질 · 모공 관리 성분', pro: true },
        { id: 'so', label: '진정 · 민감 피부 성분', pro: true },
        { id: 'ao', label: '항산화 · 보호 성분', pro: true },

        { id: 'wash', label: '세안제 · 클렌징', pro: true }
      ],
      options: [
        { id: 'up', label: '여드름이 올라와요', short: '여드름 올라옴', icon: 'dots', thumb: 'red', group: 'acne', next: 'q2a' },
        { id: 'torn', label: '여드름이 터졌어요', short: '터진 상처', icon: 'drop', thumb: 'wound', group: 'acne', next: 'q2b' },
        { id: 'scar', label: '여드름 자국·색소', short: '자국·색소', icon: 'mark', thumb: 'scar', group: 'acne', next: 'q2c' },
        { id: 'contactderm', label: '닿은 자리만 경계 지어 붉고 따가워요', short: '접촉성 피부염', icon: 'blush', thumb: 'cd', group: 'rash', next: 'q2cd' },
        { id: 'follic', label: '모낭마다 작은 뾰루지가 반복돼요', short: '모낭염', icon: 'dots', thumb: 'foll', group: 'rash', next: 'q2fo' },
        { id: 'sting', label: '연고 바르면 따가워요', short: '연고 따가움', icon: 'spark', group: 'care', next: 'q2d' },
        { id: 'flake', label: '각질이 들떠요', short: '각질', icon: 'flake', group: 'care', next: 'q2e' },
        { id: 'dryskin', label: '건조하고 속이 당겨요', short: '건조·속당김', icon: 'dry', group: 'care', next: 'q2f' },
        { id: 'sensitive', label: '붉어지고 민감해요', short: '붉고 민감', icon: 'blush', group: 'care', next: 'q2g' },
        { id: 'itchy', label: '피부가 간질간질해요', short: '간질간질', icon: 'itch', group: 'itch', next: 'q2h' },
        { id: 'heat', label: '피부에 열이 나요', short: '열감', icon: 'heat', group: 'itch', next: 'q2i' },
        { id: 'pore', label: '모공·피지가 신경 쓰여요', short: '모공·피지', icon: 'pores', group: 'pore', next: 'q2j' },
        { id: 'comedo', label: '블랙헤드·화이트헤드가 있어요', short: '블랙·화이트', icon: 'dots', group: 'pore', next: 'q2k' },
        { id: 'wrinkle', label: '주름·탄력이 신경 쓰여요', short: '주름·탄력', icon: 'line', group: 'pore', next: 'q2l' },
        { id: 'peachfuzz', label: '모공 속 털이 신경 쓰여요', short: '모공 속 털', icon: 'fuzz', group: 'pore', next: 'q2m' },
        { id: 'dandruff', label: '두피 비듬·각질이 있어요', short: '두피 비듬', icon: 'scalp', group: 'body', next: 'q2n' },
        { id: 'scalpacne', label: '두피에 뾰루지·모낭염이 나요', short: '두피 뾰루지', icon: 'bump', group: 'body', next: 'q2o' },
        { id: 'kp', label: '팔다리 모공각화증(닭살)이 있어요', short: '모공각화증', icon: 'dots', group: 'body', next: 'q2p' },
        { id: 'callus', label: '발바닥 굳은살·뒤꿈치가 갈라져요', short: '굳은살', icon: 'foot', group: 'body', next: 'q2q' },
        { id: 'eyedry', label: '눈이 뻑뻑하고 건조해요 (안구건조)', short: '안구건조 케어', icon: 'eye', group: 'eye', next: 'q2ed' },
        { id: 'hydcare', label: '수분·보습, 어떤 성분이 맞을까요?', short: '수분 성분 고르기', icon: 'drop', group: 'hyd', next: 'q2hd' },
        { id: 'barcare', label: '장벽·유분 보호, 어떤 성분이 맞을까요?', short: '장벽 성분 고르기', icon: 'shield', group: 'barrier', next: 'q2br' },
        { id: 'brightcare', label: '미백·색소침착, 어떤 성분이 맞을까요?', short: '미백 성분 고르기', icon: 'mark', group: 'brite', next: 'q2bri' },
        { id: 'wrcare', label: '주름·탄력, 어떤 성분이 맞을까요?', short: '주름 성분 고르기', icon: 'line', group: 'wr', next: 'q2wr' },
        { id: 'excare', label: '각질·모공, 어떤 성분이 맞을까요?', short: '각질 성분 고르기', icon: 'flake', group: 'ex', next: 'q2ex' },
        { id: 'socare', label: '진정·민감, 어떤 성분이 맞을까요?', short: '진정 성분 고르기', icon: 'blush', group: 'so', next: 'q2so' },
        { id: 'aocare', label: '항산화·보호, 어떤 성분이 맞을까요?', short: '항산화 성분 고르기', icon: 'shield', group: 'ao', next: 'q2ao' },
        { id: 'wash', label: '세안제 뭐사야하나요?', short: '세안제 추천', icon: 'foam', group: 'wash', next: 'q2w' }
      ]
    },

    /* Q2-A — 올라온 여드름의 모습 */
    q2a: {
      q: '여드름이 어떤 모습인가요?',
      sub: '제일 많은 모양 하나를 골라 주세요.',
      options: [
        { id: 'blackhead', label: '좁쌀·블랙헤드', short: '좁쌀·블랙헤드', icon: 'dots', thumb: 'comedo', next: 'q3a' },
        { id: 'red', label: '붓고 아픈 빨간 뾰루지', short: '빨간 뾰루지', icon: 'bump', thumb: 'papule', next: 'q3a' },
        { id: 'pus', label: '노란 고름·화농성', short: '고름·화농성', icon: 'pus', thumb: 'pustule', next: 'q3a' },
        { id: 'nodule', label: '딱딱하고 아픈 결절·낭종', short: '결절·낭종', icon: 'bump', thumb: 'nodule', hint: '크게 붓고 오래가요', result: 'nodule' },
        { id: 'mild', label: '살짝 올라온 예민 트러블', short: '예민 트러블', icon: 'spark', thumb: 'mild', hint: '가렵고 오돌토돌하면 모낭염 의심', next: 'q3a' }
      ]
    },

    /* Q3-A — 예민도·붉은기 유무 */
    q3a: {
      q: '피부 예민도나 붉은기도 같이 있나요?',
      sub: '볼·이마까지 전체가 붉거나 따가운지 봐 주세요.',
      options: [
        {
          id: 'no', label: '아니요, 그 부위만 신경 쓰여요', short: '그 부위만', icon: 'ring',
          map: { from: 'q2a', to: { blackhead: 'blackhead', red: 'red', pus: 'pus', mild: 'mild' } }
        },
        { id: 'yes', label: '네, 전체적으로 붉고 예민해요', short: '전체 붉고 예민', icon: 'spark', result: 'redness' }
      ]
    },

    /* Q2-B — 터진 상처의 상태 */
    q2b: {
      q: '지금 상처 상태는 어떤가요?',
      sub: '피가 나는지, 막 닫혔는지만 봐 주세요.',
      options: [
        { id: 'open', label: '피·진물이 나는 열린 상처', short: '열린 상처', icon: 'drop', result: 'open' },
        { id: 'closed', label: '상처가 막 닫힌 직후', short: '막 닫힘', icon: 'ring', hint: '딱지가 떨어진 뒤', result: 'healed' }
      ]
    },

    /* Q2-C — 자국 색 */
    q2c: {
      q: '자국이 무슨 색인가요?',
      sub: '눌러도 색이 그대로면 갈색 쪽이에요.',
      options: [
        { id: 'pie', label: '붉은 자국 (PIE)', short: '붉은 자국', icon: 'ring', hint: '볼·이마가 붉게', result: 'pie' },
        { id: 'pih', label: '갈색·어두운 자국 (PIH)', short: '갈색 자국', icon: 'mark', hint: '갈색·검은 자국', result: 'mark' }
      ]
    },

    /* Q2-CD — 접촉성 피부염: 무엇이 닿았는지 (2026-12-09 추가)
       여드름과 헷갈리기 쉬운 '경계가 또렷한 홍반'을 원인별로 나눕니다. */
    q2cd: {
      q: '붉어진 부위가 어디이고, 무엇이 닿았나요?',
      sub: '경계가 또렷하고 가렵거나 따가우면 접촉성 피부염 쪽이에요.',
      options: [
        { id: 'face', label: '새 화장품·향·마스크를 쓴 뒤 얼굴이 붉어요', short: '화장품 접촉', icon: 'blush', thumb: 'cd-face', hint: '볼·턱에 경계진 발진', result: 'cd-face' },
        { id: 'metal', label: '금속·시계·밴드 닿는 자리만 붉어요', short: '금속 접촉', icon: 'ring', thumb: 'cd-metal', hint: '귀·손목·허리에 띠 모양', result: 'cd-metal' },
        { id: 'hand', label: '세제·비누·물을 자주 만져 손이 갈라져요', short: '손·세제', icon: 'dry', thumb: 'cd-hand', hint: '손등·손가락 사이', result: 'cd-hand' },
        { id: 'blister', label: '물집·진물이 생겼거나 눈가가 부었어요', short: '물집·부기', icon: 'alert', thumb: 'cd-blister', tone: 'alert', hint: '오늘 진료가 먼저', result: 'cd-urgent' }
      ]
    },

    /* Q2-FO — 모낭염: 어디서 반복되는지 (2026-12-09 추가)
       모낭마다 하나씩, 비슷한 크기로 올라오는 농포 — 면도·땀·마찰이 악화 요인입니다. */
    q2fo: {
      q: '작은 뾰루지가 어디서 반복되나요?',
      sub: '모낭마다 하나씩, 비슷한 크기로 올라오고 가려운 편이에요.',
      options: [
        { id: 'shave', label: '면도·왁싱한 턱·목·다리에 모낭마다 올라와요', short: '면도 자리', icon: 'bump', thumb: 'foll-shave', hint: '면도 2~3일 뒤', result: 'foll-shave' },
        { id: 'body', label: '등·가슴·엉덩이에 땀과 마찰로 반복돼요', short: '등·가슴', icon: 'dots', thumb: 'foll-body', hint: '운동·습한 옷 뒤', result: 'foll-body' },
        { id: 'boil', label: '한 곳이 크게 붓고 곪아요', short: '큰 종기', icon: 'alert', thumb: 'foll-boil', tone: 'alert', hint: '2~3일 안에 진료', result: 'foll-boil' }
      ]
    },

    /* Q2-D — 연고 자극의 정도 */
    q2d: {
      q: '불편한 정도가 어떤가요?',
      sub: '심하면 연고를 씻어내고 진료가 먼저예요.',
      options: [
        { id: 'dry', label: '살짝 건조·각질', short: '건조·각질', icon: 'drop', result: 'dry' },
        { id: 'burn', label: '따갑고 붉고 열감', short: '따갑고 열감', icon: 'spark', result: 'burn' },
        { id: 'urgent', label: '물집·심한 가려움·붓기', short: '물집·붓기', icon: 'alert', hint: '지금 씻어내기', result: 'urgent' }
      ]
    },

    /* Q2-E — 각질의 종류 */
    q2e: {
      q: '어떤 각질인가요?',
      sub: '각질이 생기는 곳과 느낌을 떠올려 주세요.',
      options: [
        { id: 'oily', label: '유분 많고 T존·코 주변 각질', short: 'T존 각질', icon: 'dots', hint: '블랙헤드·피지 동반', result: 'flake-oil' },
        { id: 'white', label: '건조해서 하얗게 뜨는 각질', short: '하얀 각질', icon: 'flake', hint: '당김 동반', result: 'flake-dry' },
        { id: 'rough', label: '피부결이 거칠고 칙칙한 각질', short: '거친 각질', icon: 'mark', result: 'flake-dull' }
      ]
    },

    /* Q2-F — 건조함의 종류 */
    q2f: {
      q: '어떤 건조함인가요?',
      sub: '속이 당기는지, 겉이 갈라지는지 봐 주세요.',
      options: [
        { id: 'watery', label: '속은 당기는데 겉은 번들거림', short: '수부지', icon: 'drop', hint: '수부지', result: 'dry-watery' },
        { id: 'tight', label: '전체적으로 땅기고 갈라지는 건성', short: '땅기는 건성', icon: 'dry', result: 'dry-tight' },
        { id: 'lift', label: '탄력이 떨어지고 잔주름이 늘었어요', short: '탄력·잔주름', icon: 'line', hint: '주름·탄력', result: 'dry-lift' },
        { id: 'red', label: '세안 직후 붉어지고 예민한 건조', short: '예민한 건조', icon: 'blush', result: 'dry-red' }
      ]
    },

    /* Q2-G — 붉은기의 종류 */
    q2g: {
      q: '어떤 붉은기인가요?',
      sub: '열이 오르는지, 장벽이 상한 건지 봐 주세요.',
      options: [
        { id: 'flush', label: '열감이 오르고 홍조가 쉽게 생김', short: '열감 홍조', icon: 'heat', result: 'flush' },
        { id: 'barrier', label: '장벽이 무너져 따갑고 붉음', short: '장벽 손상', icon: 'ring', hint: '따갑고 붉음', result: 'barrier' }
      ]
    },

    /* Q2-W — 세안제 추천 (피부 상태 5가지) */
    q2w: {
      q: '지금 피부 상태가 어떤 편인가요?',
      sub: '세안제는 지금 피부에 맞는 제형부터 고르면 돼요.',
      options: [
        { id: 'oily', label: '여드름 · 지성 · T존 피지', short: '지성·T존', icon: 'dots', hint: '약산성 젤·폼', result: 'wash-oily' },
        { id: 'dry', label: '건조 · 각질 들뜸 · 속당김', short: '건조·속당김', icon: 'dry', hint: '밀크·크림 · pH 5.5', result: 'wash-dry' },
        { id: 'sensitive', label: '민감 · 붉어짐 · 가려움 · 열감', short: '민감·붉음', icon: 'blush', hint: '무향 젤 · 노워시', result: 'wash-sensitive' },
        { id: 'blackhead', label: '블랙헤드 · 모공 · 선크림 세정', short: '블랙헤드·모공', icon: 'pores', hint: '오일 + 2차 폼', result: 'wash-blackhead' },
        { id: 'body', label: '몸(등드름·모공각화증) · 두피', short: '몸·두피', icon: 'scalp', hint: '바디워시 · 샴푸', result: 'wash-body' }
      ]
    },

    /* Q2-HD — 수분 케어 성분 9종 (성분 이름 대신 고민 문장으로 고르기)
       성분표 PART 1의 9종과 같은 성분입니다. 고른 결과(hyd-*)는 카드에서
       설명·추천 피부·궁합·주의사항·쿠팡 추천 제품으로 이어집니다. */
    q2hd: {
      q: '지금 피부에 필요한 수분 케어는요?',
      sub: '성분 9가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'ha', label: '속이 당기고 당장 수분을 꽉 채우고 싶어요', short: '히알루론산', icon: 'drop', hint: '수분 자석 · 속건조 채움', result: 'hyd-ha' },
        { id: 'glycerin', label: '무난하고 순하게 촉촉한 기본 보습이 필요해요', short: '글리세린', icon: 'drop', hint: '주변 수분을 끌어당기는 기본 습윤제', result: 'hyd-glycerin' },
        { id: 'panthenol', label: '피부가 예민하고 따가워서 장벽 진정이 먼저예요', short: '판테놀', icon: 'spark', hint: '비타민 B5 전환 · 장벽 & 진정', result: 'hyd-panthenol' },
        { id: 'betaglucan', label: '붉어지고 예민한데 수분과 진정을 같이 챙기고 싶어요', short: '베타글루칸', icon: 'ring', hint: '귀리·효모 유래 다당류 · 보습+진정', result: 'hyd-betaglucan' },
        { id: 'urea', label: '피부가 거칠고 각질이 일어나 매끈하게 정리하고 싶어요', short: '우레아', icon: 'flake', hint: '천연보습인자 · 저농도 보습·고농도 각질 연화', result: 'hyd-urea' },
        { id: 'sodiumpca', label: '겉은 번들거리거나 금방 건조해져 수분 유지력이 부족해요', short: '소듐PCA', icon: 'dry', hint: '천연보습인자 구성 · 각질층 수분 유지', result: 'hyd-sodiumpca' },
        { id: 'trehalose', label: '바르고 나면 수분이 금방 날아가서 오래 붙잡고 싶어요', short: '트레할로오스', icon: 'drop', hint: '당류 성분 · 수분 증발 보호', result: 'hyd-trehalose' },
        { id: 'propanediol', label: '끈적임 없이 산뜻하게 발리고 흡수가 잘 되는 걸 원해요', short: '프로판다이올', icon: 'spark', hint: '보습제 겸 용매 · 발림성 & 전달력 개선', result: 'hyd-propanediol' },
        { id: 'butyleneglycol', label: '가볍고 촉촉한 스킨·토너 타입으로 결을 정돈하고 싶어요', short: '부틸렌글라이콜', icon: 'ring', hint: '촉촉한 사용감 · 원료 용해·분산', result: 'hyd-butyleneglycol' }
      ]
    },

    /* Q2-BR — 장벽·유분 보호 성분 9종 (성분 이름 대신 고민 문장으로 고르기)
       성분표 PART 2의 9종과 같은 성분입니다. 고른 결과(barrier-*)는 카드에서
       설명·추천 피부·궁합·주의사항·쿠팡 추천 제품으로 이어집니다. */
    q2br: {
      q: '지금 피부에 필요한 장벽·유분 보호는요?',
      sub: '성분 9가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'ceramide', label: '피부 장벽이 무너지고 예민해서 각질층부터 탄탄하게 채우고 싶어요', short: '세라마이드', icon: 'shield', hint: '각질층 지질 채움 · 무너진 장벽 복구', result: 'barrier-ceramide' },
        { id: 'cholesterol', label: '세라마이드와 함께 무너진 피부 보호막의 지질 균형을 맞추고 싶어요', short: '콜레스테롤', icon: 'ring', hint: '장벽 3대 지질 축 · 보호막 탄력 보완', result: 'barrier-cholesterol' },
        { id: 'fattyacids', label: '피부가 거칠고 푸석해서 장벽 지질과 부드러운 결을 함께 챙기고 싶어요', short: '지방산', icon: 'line', hint: '지질 구조 구성 · 거친 피부 결 유연화', result: 'barrier-fattyacids' },
        { id: 'squalane', label: '무겁고 끈적이지 않는 가벼운 유분막으로 수분 증발만 막고 싶어요', short: '스쿠알란', icon: 'drop', hint: '가벼운 유분막 · 끈적임 적은 에몰리언트', result: 'barrier-squalane' },
        { id: 'shea', label: '피부가 아주 건조하고 거칠어서 진하고 풍부한 유분 보호가 필요해요', short: '시어버터', icon: 'flake', hint: '풍부한 식물성 유분 · 극건조 보습막', result: 'barrier-shea' },
        { id: 'phytosphingosine', label: '민감해진 피부의 장벽 컨디션과 균형을 함께 다독이고 싶어요', short: '피토스핑고신', icon: 'spark', hint: '세라마이드 전구 지질 · 장벽 & 컨디션 케어', result: 'barrier-phytosphingosine' },
        { id: 'petrolatum', label: '피부가 갈라지고 극도로 건조해 수분이 날아가지 않게 꽉 막아 주고 싶어요', short: '페트롤라툼', icon: 'alert', hint: '강력한 밀폐 보호막 · 수분 손실 차단', result: 'barrier-petrolatum' },
        { id: 'mineraloil', label: '자극 걱정 적은 순한 오일 막으로 거칠고 건조한 피부를 감싸고 싶어요', short: '미네랄오일', icon: 'drop', hint: '안정적인 오일 보호막 · 정제 유분 보습', result: 'barrier-mineraloil' },
        { id: 'dimethicone', label: '피부 표면을 매끄럽게 감싸면서 화장품 발림성과 보호막을 높이고 싶어요', short: '디메치콘', icon: 'line', hint: '매끄러운 실리콘 보호막 · 발림성 & 피부결', result: 'barrier-dimethicone' }
      ]
    },

    /* Q2-BRI — 미백·색소침착 관리 성분 9종 (성분 이름 대신 고민 문장으로 고르기)
       성분표 PART 3의 9종과 같은 성분입니다. 고른 결과(bright-*)는 카드에서
       설명·추천 피부·궁합·주의사항·쿠팡 추천 제품으로 이어집니다. */
    q2bri: {
      q: '지금 피부에 필요한 미백·색소침착 케어는요?',
      sub: '성분 9가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'vitaminc', label: '피부톤이 칙칙하고 탄력도 떨어져서 항산화랑 미백을 같이 챙기고 싶어요', short: '비타민C', icon: 'spark', hint: '강력 항산화 · 멜라닌 억제 & 피부톤', result: 'bright-vitaminc' },
        { id: 'niacinamide', label: '잡티 미백은 물론 피지 조절과 피부 장벽까지 한 번에 관리하고 싶어요', short: '나이아신아마이드', icon: 'mark', hint: '멜라닌 이동 억제 · 피지 & 장벽 멀티 케어', result: 'bright-niacinamide' },
        { id: 'arbutin', label: '눈에 띄는 잡티와 기미를 자극 적은 미백 성분으로 집중 관리하고 싶어요', short: '알파알부틴', icon: 'mark', hint: '티로시나아제 억제 · 잡티 & 기미 집중', result: 'bright-arbutin' },
        { id: 'tranexamic', label: '기미랑 트러블 지나간 뒤 남은 색소침착이 잘 안 옅어져요', short: '트라넥사믹', icon: 'line', hint: '염증 신호 차단 · 기미 & 자국 케어', result: 'bright-tranexamic' },
        { id: 'azelaic', label: '여드름이 올라오면서 붉은 자국과 색소침착이 같이 남아요', short: '아젤라익애씨드', icon: 'bump', hint: '각질 정상화 & 항염 · 여드름 붉은 자국', result: 'bright-azelaic' },
        { id: 'kojic', label: '전반적으로 칙칙한 피부톤과 잡티·색소침착을 맑게 개선하고 싶어요', short: '코직애씨드', icon: 'dry', hint: '멜라닌 효소 억제 · 칙칙한 피부톤 개선', result: 'bright-kojic' },
        { id: 'glutathione', label: '피부가 쉽게 칙칙해지고 피로해 보여 항산화 톤 케어가 필요해요', short: '글루타티온', icon: 'ring', hint: '체내 항산화 물질 · 산화 스트레스 방어', result: 'bright-glutathione' },
        { id: 'bisabolol', label: '피부가 민감해서 자극 없는 성분으로 진정과 피부톤 관리를 같이 하고 싶어요', short: '비사보롤', icon: 'blush', hint: '카모마일 유래 진정 · 민감 피부 톤 케어', result: 'bright-bisabolol' },
        { id: 'butylresorcinol', label: '깊고 짙은 기미와 국소 색소침착을 타깃으로 확실하게 관리하고 싶어요', short: '4-부틸레조시놀', icon: 'pores', hint: '고효율 효소 억제 · 짙은 기미 & 색소', result: 'bright-butylresorcinol' }
      ]
    },

    /* Q2-WR — 주름·탄력 관리 성분 8종 (성분 이름 대신 고민 문장으로 고르기)
       성분표 PART 4의 8종과 같은 성분입니다. 고른 결과(wr-*)는 카드에서
       설명·추천 피부·궁합·주의사항·쿠팡 추천 제품으로 이어집니다. */
    q2wr: {
      q: '지금 피부에 필요한 주름·탄력 케어는요?',
      sub: '성분 8가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'retinol', label: '잔주름과 피부결을 정석대로 관리하고 싶어요', short: '레티놀', icon: 'line', hint: '비타민 A 유도체 · 턴오버 & 주름·피부결', result: 'wr-retinol' },
        { id: 'retinal', label: '주름과 광노화를 더 빠르게 잡고 싶어요', short: '레티날', icon: 'spark', hint: '활성형 직전 비타민 A · 빠른 주름·광노화 케어', result: 'wr-retinal' },
        { id: 'retinylp', label: '처음이라 자극 적은 비타민 A로 시작하고 싶어요', short: '레티닐팔미테이트', icon: 'ring', hint: '순한 비타민 A 계열 · 초기 안티에이징', result: 'wr-retinylp' },
        { id: 'peptide', label: '탄력과 피부 컨디션을 함께 끌어올리고 싶어요', short: '펩타이드', icon: 'drop', hint: '아미노산 단백질 조각 · 탄력 & 컨디션', result: 'wr-peptide' },
        { id: 'adenosine', label: '주름 개선 기능성 성분으로 확실하게 가고 싶어요', short: '아데노신', icon: 'shield', hint: '주름 개선 기능성 고시 · 세포 신호 전달', result: 'wr-adenosine' },
        { id: 'bakuchiol', label: '레티놀이 따가워서 순한 대안이 필요해요', short: '바쿠치올', icon: 'flake', hint: '식물 유래 레티놀 대안 · 탄력·피부결', result: 'wr-bakuchiol' },
        { id: 'vitamine', label: '건조하고 노화된 피부를 항산화로 지키고 싶어요', short: '비타민 E', icon: 'blush', hint: '지용성 항산화 · 지질 산화 억제 & 보호', result: 'wr-vitamine' },
        { id: 'ferulic', label: '광노화와 칙칙한 톤을 항산화로 함께 챙기고 싶어요', short: '페룰릭애씨드', icon: 'mark', hint: '식물성 항산화 · 비타민 C·E 시너지', result: 'wr-ferulic' }
      ]
    },

    /* Q2-EX — 각질·모공 관리 성분 6종 (성분표 PART 5와 같은 6종) */
    q2ex: {
      q: '지금 피부에 필요한 각질·모공 케어는요?',
      sub: '성분 6가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'salicylic', label: '모공 속 피지와 블랙헤드가 신경 쓰여요', short: '살리실릭애씨드', icon: 'pores', hint: '지용성 BHA · 모공 속 피지 & 블랙헤드', result: 'ex-salicylic' },
        { id: 'glycolic', label: '묵은 각질과 거친 피부결을 확실히 정리하고 싶어요', short: '글라이콜릭애씨드', icon: 'spark', hint: '저분자 수용성 AHA · 묵은 각질 & 피부결', result: 'ex-glycolic' },
        { id: 'lactic', label: '건조한데 각질이 일어 보습까지 같이 챙기고 싶어요', short: '락틱애씨드', icon: 'dry', hint: '보습 겸용 AHA · 부드러운 각질 정돈', result: 'ex-lactic' },
        { id: 'mandelic', label: '자극 적은 각질 케어로 피부결만 다듬고 싶어요', short: '만델릭애씨드', icon: 'ring', hint: '큰 분자 AHA · 완만한 각질 & 피부결', result: 'ex-mandelic' },
        { id: 'pha', label: 'AHA가 따가워서 민감성도 쓸 수 있는 각질 케어가 필요해요', short: 'PHA', icon: 'shield', hint: '수분 유지 각질 케어 · 민감성 AHA 대안', result: 'ex-pha' },
        { id: 'lha', label: '모공 주변 각질과 피지를 부드럽게 정리하고 싶어요', short: 'LHA', icon: 'dots', hint: '살리실산 유래 지용성 · 모공 주변 각질', result: 'ex-lha' }
      ]
    },

    /* Q2-SO — 진정·민감 피부 관리 성분 9종 (성분표 PART 6과 같은 9종) */
    q2so: {
      q: '지금 피부에 필요한 진정·민감 케어는요?',
      sub: '성분 9가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'centella', label: '붉어지고 예민해진 피부를 대표 진정 원료로 달래고 싶어요', short: '병풀추출물', icon: 'blush', hint: '대표 진정 원료 · 컨디션 회복 & 장벽', result: 'so-centella' },
        { id: 'madecassoside', label: '자극받은 부위를 병풀 핵심 성분으로 진정시키고 싶어요', short: '마데카소사이드', icon: 'ring', hint: '병풀 핵심 성분 · 자극 진정 & 보호', result: 'so-madecassoside' },
        { id: 'asiaticoside', label: '무너진 피부 컨디션과 회복을 함께 챙기고 싶어요', short: '아시아티코사이드', icon: 'spark', hint: '병풀 유효 성분 · 회복 & 피부 컨디션', result: 'so-asiaticoside' },
        { id: 'allantoin', label: '건조하고 자극받은 피부를 편안하게 보호하고 싶어요', short: '알란토인', icon: 'shield', hint: '피부 보호 & 진정 · 건조·자극 완화', result: 'so-allantoin' },
        { id: 'greentea', label: '지성인데 민감해서 진정과 피지 관리를 같이 하고 싶어요', short: '녹차추출물', icon: 'drop', hint: '카테킨 폴리페놀 · 항산화·진정·피지', result: 'so-greentea' },
        { id: 'oatmeal', label: '아주 건조하고 가려운 피부를 귀리 보호막으로 달래고 싶어요', short: '오트밀', icon: 'dry', hint: '미세 귀리 보호막 · 극건조·가려움 완화', result: 'so-oatmeal' },
        { id: 'aloe', label: '열이 오르고 건조한 피부를 시원하게 진정시키고 싶어요', short: '알로에베라', icon: 'heat', hint: '다당류 수분 공급 · 열감·건조 진정', result: 'so-aloe' },
        { id: 'licorice', label: '붉은 톤과 칙칙한 색소를 진정 성분으로 같이 관리하고 싶어요', short: '감초추출물', icon: 'mark', hint: '진정 + 멜라닌 억제 · 붉은 톤 케어', result: 'so-licorice' },
        { id: 'bisabolol', label: '카모마일 진정 성분으로 붉은 피부를 보호하고 싶어요', short: '비사보롤', icon: 'blush', hint: '카모마일 진정 · 붉은·자극 피부 보호', result: 'so-bisabolol' }
      ]
    },

    /* Q2-AO — 항산화·피부 보호 성분 4종 (성분표 PART 7과 같은 4종) */
    q2ao: {
      q: '지금 피부에 필요한 항산화·보호 케어는요?',
      sub: '성분 4가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'q10', label: '노화와 탄력 저하를 세포 에너지부터 방어하고 싶어요', short: '코엔자임 Q10', icon: 'shield', hint: '세포 에너지·항산화 · 노화·탄력 방어', result: 'ao-q10' },
        { id: 'resveratrol', label: '산화 스트레스로 칙칙해진 피부를 관리하고 싶어요', short: '레스베라트롤', icon: 'ring', hint: '포도 폴리페놀 · 산화 스트레스 방어', result: 'ao-resveratrol' },
        { id: 'astaxanthin', label: '광노화와 자외선 자극을 강하게 방어하고 싶어요', short: '아스타잔틴', icon: 'heat', hint: '해양 카로티노이드 · 강력 광노화 방어', result: 'ao-astaxanthin' },
        { id: 'catechin', label: '외부 환경과 트러블을 폴리페놀로 방어하고 싶어요', short: '녹차 카테킨', icon: 'drop', hint: '대표 폴리페놀 · 외부 환경·트러블 방어', result: 'ao-catechin' }
      ]
    },

    /* Q2-H — 간지러움의 양상 */
    q2h: {
      q: '어떤 간지러움인가요?',
      sub: '올라오는지, 당기는지, 닿은 뒤인지 봐 주세요.',
      options: [
        { id: 'bumps', label: '톡톡 올라오며 간지러워요', short: '톡톡 올라옴', icon: 'dots', hint: '가렵고 오돌토돌 = 모낭염 의심', result: 'itch-follicle' },
        { id: 'tight', label: '당기고 건조하며 간지러워요', short: '당기며 가려움', icon: 'dry', hint: '건조·장벽 손상', result: 'itch-dry' },
        { id: 'contact', label: '새 화장품·마스크 닿은 뒤 간지러워요', short: '접촉 후 가려움', icon: 'alert', hint: '접촉피부염 의심', result: 'itch-contact' }
      ]
    },

    /* Q2-J — 넓어진 모공의 양상 */
    q2j: {
      q: '넓어진 모공이 어떤 모양인가요?',
      sub: '피지가 많은 편인지, 탄력이 떨어져 처진 건지 봐 주세요.',
      options: [
        { id: 'oily', label: '코·T존이 번들거리고 모공에 피지가 차요', short: '피지형 모공', icon: 'dots', hint: '유분·피지형', result: 'pore-oily' },
        { id: 'loose', label: '볼 모공이 세로로 길고 처져 보여요', short: '처진 세로 모공', icon: 'line', hint: '탄력 저하형', result: 'pore-loose' }
      ]
    },

    /* Q2-K — 블랙헤드 / 화이트헤드 구분 */
    q2k: {
      q: '어떤 좁쌀인가요?',
      sub: '까맣게 박혀 있는지, 살색으로 오돌토돌한지 봐 주세요.',
      options: [
        { id: 'black', label: '코·T존에 까맣게 박힌 블랙헤드', short: '블랙헤드', icon: 'dots', thumb: 'black', hint: '열린 모공 · 피지', result: 'comedo-black' },
        { id: 'white', label: '턱·볼에 살색으로 오돌토돌한 화이트헤드', short: '화이트헤드', icon: 'bump', thumb: 'white', hint: '닫힌 모공 · 좁쌀', result: 'comedo-white' }
      ]
    },

    /* Q2-L — 주름의 양상 */
    q2l: {
      q: '주름이 어디에 어떻게 보이나요?',
      sub: '마르면 더 보이는지, 처져서 보이는지 봐 주세요.',
      options: [
        { id: 'linedry', label: '눈가·입가가 마르면 잔주름이 보여요', short: '건조 잔주름', icon: 'line', hint: '수분 부족형', result: 'wrinkle-dry' },
        { id: 'sag', label: '볼·팔자 주름이 처지고 모공도 길어졌어요', short: '처진 탄력', icon: 'ring', hint: '탄력·모공 주름', result: 'wrinkle-lift' }
      ]
    },

    /* Q2-M — 모공 속 털 (블랙헤드와 헷갈리기 쉬움) */
    q2m: {
      q: '모공 속 털이 어떻게 보이나요?',
      sub: '블랙헤드와 헷갈리기 쉬워요. 짜도 그대로면 털이에요.',
      options: [
        { id: 'fuzz', label: '코·볼에 까만 점처럼 보이는데 짜도 안 나와요', short: '잔털·속모증', icon: 'fuzz', hint: '피지가 아니라 털', result: 'pore-hair' },
        { id: 'shade', label: '면도한 자리가 거뭇하고 모공이 도드라져요', short: '면도 자국', icon: 'mark', hint: '털자리 · 모공', result: 'pore-hair-shave' }
      ]
    },

    /* Q2-I — 열감의 양상 */
    q2i: {
      q: '열이 오르는 상황은 어떤가요?',
      sub: '언제 달아오르는지 떠올려 주세요.',
      options: [
        { id: 'outside', label: '야외·자외선·운동 후 달아오름', short: '야외·운동 후', icon: 'heat', result: 'heat-sun' },
        { id: 'indoor', label: '실내 히터·홍조로 화끈거림', short: '화끈거림', icon: 'blush', hint: '쉽게 붉어지고 뜨거움', result: 'heat-flush' },
        { id: 'inflamed', label: '여드름·염증 부위가 뜨거움', short: '염증 부위 열감', icon: 'bump', hint: '욱신거리고 뜨거움', result: 'heat-inflamed' }
      ]
    },

    /* Q2-N — 두피 비듬의 종류 (2026-12-06 추가) */
    q2n: {
      q: '두피 비듬이 어떤 모양인가요?',
      sub: '하얗고 마른지, 노랗고 기름진지 봐 주세요.',
      options: [
        { id: 'white', label: '하얀 가루처럼 마른 비듬', short: '마른 비듬', icon: 'flake', hint: '건조한 두피', result: 'scalp-dry' },
        { id: 'yellow', label: '노랗고 기름진 비듬·각질', short: '기름진 비듬', icon: 'drop', hint: '지루성 두피', result: 'scalp-oily' }
      ]
    },

    /* Q2-O — 두피 뾰루지의 모습 */
    q2o: {
      q: '두피 뾰루지가 어떤 모습인가요?',
      sub: '크게 붓는지, 작게 반복되는지 봐 주세요.',
      options: [
        { id: 'big', label: '붓고 아픈 큰 뾰루지가 생겨요', short: '큰 뾰루지', icon: 'bump', hint: '곪을 수 있어요', result: 'scalp-bump' },
        { id: 'repeat', label: '오돌토돌 작은 뾰루지가 반복돼요', short: '반복 모낭염', icon: 'dots', hint: '모낭염 의심', result: 'scalp-folliculitis' }
      ]
    },

    /* Q2-P — 팔다리 모공각화증의 모습 */
    q2p: {
      q: '팔다리 닭살이 어떤 모습인가요?',
      sub: '오돌토돌한지, 붉은기·색소가 같이 있는지 봐 주세요.',
      options: [
        { id: 'rough', label: '오돌토돌하고 거친 각질', short: '거친 각질형', icon: 'dots', result: 'kp-rough' },
        { id: 'red', label: '붉은기·갈색 자국이 같이 보여요', short: '붉은기·색소', icon: 'mark', result: 'kp-red' }
      ]
    },

    /* Q2-Q — 발바닥 굳은살 / 뒤꿈치 갈라짐 */
    q2q: {
      q: '발이 어떤 상태인가요?',
      sub: '두껍게 굳었는지, 갈라져서 따가운지 봐 주세요.',
      options: [
        { id: 'thick', label: '발바닥이 두껍게 굳었어요', short: '두꺼운 굳은살', icon: 'foot', result: 'callus-thick' },
        { id: 'crack', label: '뒤꿈치가 하얗게 갈라지고 따가워요', short: '갈라진 뒤꿈치', icon: 'dry', result: 'heel-crack' }
      ]
    },

    /* Q2-ED — 안구건조 케어 (2026-12-07 추가)
       기름막 부족(온찜질)과 눈꺼풀 위생(세정) 중 어느 쪽이 더 불편한지로 나눕니다. */
    q2ed: {
      q: '어떤 쪽이 더 신경 쓰이시나요?',
      sub: '아침·밤에 뻑뻑한지, 화면 볼 때 피로한지 떠올려 주세요.',
      options: [
        { id: 'mgd', label: '아침·밤 뻑뻑하고 눈이 시림 (마이봄샘·기름막 부족)', short: '뻑뻑·시림', icon: 'heat', hint: '온찜질 중심', result: 'eye-mgd' },
        { id: 'lid', label: '오후·화면 볼 때 잦은 피로·눈곱·충혈 (눈꺼풀 세정·건조 환경)', short: '피로·눈곱', icon: 'eye', hint: '눈꺼풀 세정', result: 'eye-lid' }
      ]
    }
  }
};

/* ---------------- 결과 (질문 끝에 도착하는 카드) ----------------
   act  : 성분 계열 (충돌 판별용)
   am/pm: 복합 루틴에 들어갈 한 단계 (짧게) */

var RESULTS = [
  {
    id: 'blackhead', name: '좁쌀·블랙헤드', short: '좁쌀', badge: '일반의약품', status: 'ok',
    act: 'bha',
    oint: 'acrin',
    ing: '살리실산 2%',
    ingNote: '모공 입구의 각질·피지를 녹여 비워요',
    prod: '애크린겔', dose: '하루 1번 · 저녁',
    how: ['세안 후 좁쌀 부위에만 얇게', '건조하면 이틀에 1번으로 줄이기'],
    bans: ['파티마겔 + 같은 날', '레티노이드 + 같은 날'],
    tip: '가렵고 오돌토돌하면 모낭염일 수 있어요 — 토너 패드·밀키 토너·시트 마스크는 피하세요.',
    am: [], pm: ['좁쌀에 살리실산 (격일)']
  },
  {
    id: 'red', name: '붓고 아픈 빨간 뾰루지', short: '빨간 뾰루지', badge: '일반의약품', status: 'worse',
    act: 'nsaid',
    oint: 'acnon',
    ing: '이부프로펜피코놀 + IPMP',
    ingNote: '부은 염증을 가라앉히고 균 번식을 막아요',
    prod: '애크논 크림', dose: '뾰루지에만 콕',
    how: ['붉게 솟은 곳에만 얇게', '얼굴 전체에는 바르지 않기'],
    bans: ['열린 상처 + 애크논', '눈·입 주위 + 애크논'],
    am: ['뾰루지에 애크논 (콕)'], pm: []
  },
  {
    id: 'pus', name: '노란 고름·화농성', short: '고름', badge: '일반의약품', status: 'worse',
    act: 'bpo',
    oint: 'patima',
    ing: '벤조일퍼옥사이드 2.5%',
    ingNote: '산소로 여드름균을 줄여 고름을 가라앉혀요',
    prod: '파티마겔 2.5%', dose: '밤 1번',
    how: ['고름 올라온 곳에만 콕', '베개·옷·수건 탈색 주의'],
    bans: ['애크린겔 + 파티마겔', '레티노이드 + 파티마겔'],
    am: [], pm: ['고름에 파티마겔 (밤)']
  },
  {
    id: 'mild', name: '살짝 올라온 예민 트러블', short: '예민 트러블', badge: '일반의약품', status: 'sensitive',
    act: 'niacinamide',
    oint: 'sevita',
    ing: '니코틴산아미드 4%',
    ingNote: '자극 적게 피지와 붉은기를 진정해요',
    prod: '세비타비겔', dose: '하루 2번',
    how: ['살짝 올라온 부위에 얇게', '따가우면 하루 1번으로 줄이기'],
    bans: ['열린 상처 + 세비타비', '중증 여드름 + 이것만'],
    tip: '가렵고 오돌토돌하면 모낭염일 수 있어요 — 토너 패드·밀키 토너·시트 마스크는 피하세요.',
    am: ['트러블에 세비타비'], pm: []
  },
  {
    id: 'redness', name: '여드름 + 전체 붉은기', short: '붉은기', badge: '일반의약품', status: 'sensitive',
    act: 'azelaic',
    oint: 'azelia',
    ing: '아젤라산 20%',
    ingNote: '여드름·각질·붉은기를 한 번에 정리해요',
    prod: '아젤리아 크림', dose: '하루 2번',
    how: ['붉은기와 여드름 부위에 얇게', '처음엔 따가울 수 있어 하루 1번부터'],
    bans: ['애크린겔 + 아젤리아', '필링 + 아젤리아'],
    alt: '따가우면 니코틴산아미드 4% · 세비타비겔',
    am: ['아젤리아 (얇게)'], pm: ['아젤리아 (얇게)']
  },
  {
    id: 'open', name: '피·진물 나는 열린 상처', short: '열린 상처', badge: '패치', status: 'worse',
    act: 'patch',
    oint: 'patch',
    ing: '하이드로콜로이드 패치',
    ingNote: '진물을 흡수하고 세균을 막아 아물게 해요',
    prod: '여드름 패치', dose: '12~24시간',
    how: ['상처에 붙이고 진물 차면 바로 교체', '이 부위엔 여드름 연고 금지!'],
    bans: ['열린 상처 + 여드름 연고 전부', '손 + 짜기·딱지 떼기'],
    tip: '열린 상처엔 스테로이드 연고를 바르지 마세요 — 감염을 가려 더 번질 수 있어요.',
    am: ['터진 곳에 패치'], pm: ['패치 교체']
  },
  {
    id: 'healed', name: '막 닫힌 상처', short: '막 닫힘', badge: '보습 + 차단', status: 'ok',
    act: 'barrier',
    ing: '판테놀 · 세라마이드',
    ingNote: '새로 닫힌 장벽을 채워 자리 잡게 해요',
    prod: '판테놀 크림', dose: '하루 2번 · 얇게',
    how: ['닫힌 부위에 얇게 바르고 덮어 두기', '낮에는 선크림 SPF30+ 꼭'],
    bans: ['여드름 연고 + 이 부위', '각질 제거 + 바로 다음 날'],
    am: ['판테놀 크림'], pm: ['판테놀 크림']
  },
  {
    id: 'pie', name: '붉은 자국 (PIE)', short: '붉은 자국', badge: '보습 + 차단', status: 'ok',
    act: 'soothing',
    shopIds: ['madecassoside', 'sun-cream'],
    ing: '진정 보습 (병풀·판테놀)',
    ingNote: '염증이 남은 자국 — 진정·차단이 먼저예요',
    prod: '병풀·판테놀 크림', dose: '하루 2번',
    how: ['붉은 자국에 보습제를 얇게', '낮에는 선크림 SPF30+ 꼭'],
    bans: ['색소 연고 + 붉은 자국 (효과 없음)', '각질 제거 + 매일'],
    alt: '색소 연고는 지금 효과 없어요 · 선크림이 먼저',
    am: ['보습 크림'], pm: ['병풀 크림']
  },
  {
    id: 'mark', name: '갈색·어두운 자국 (PIH)', short: '갈색 자국', badge: '일반의약품', status: 'ok',
    act: 'hydroquinone',
    oint: 'melatoning',
    ing: '히드로퀴논 2% + 선크림',
    ingNote: '멜라닌 색소를 막아 자국을 옅게 해요',
    prod: '멜라토닝 크림', dose: '하루 2번 · 자국에만',
    how: ['낮에는 선크림 SPF30+ 필수', '2개월 써도 그대로면 진료'],
    bans: ['멜라토닝 + 각질 제거', '자국 + 선크림 없이 외출'],
    am: ['멜라토닝'], pm: ['멜라토닝']
  },
  {
    id: 'dry', name: '살짝 건조·각질', short: '건조·각질', badge: '보습', status: 'sensitive',
    act: 'barrier',
    ing: '세라마이드 · 판테놀',
    ingNote: '벗겨진 각질 사이를 채워 당김을 줄여요',
    prod: '세라마이드 보습 크림', dose: '하루 2번',
    how: ['연고는 이틀에 1번으로 줄이기', '세안 후 3분 안에 보습제 얇게'],
    bans: ['연고 + 각질 제거 같은 날', '스크럽 + 레티노이드'],
    am: ['세라마이드 크림'], pm: ['세라마이드 크림']
  },
  {
    id: 'burn', name: '따갑고 붉고 열감', short: '따갑고 열감', badge: '연고 중단', status: 'worse',
    act: 'barrier',
    ing: '장벽 회복 4총사',
    ingNote: '세라마이드·판테놀·히알루론산·스쿠알란으로 채워요',
    prod: '세라마이드 장벽 크림', dose: '하루 2~3번',
    how: ['여드름 연고는 일단 멈추기', '미지근한 물로 씻고 바로 보습'],
    bans: ['연고 + 보습 겹쳐 바르기', '필링·각질 제거 + 2주'],
    am: ['장벽 크림'], pm: ['장벽 크림'],
    hold: true
  },
  {
    id: 'urgent', name: '물집·심한 가려움·붓기', short: '물집·붓기', badge: '진료 필요', status: 'alert', tone: 'alert',
    act: 'none',
    ing: '지금은 성분보다 진료가 먼저',
    ingNote: '물집·심한 가려움·붓기는 접촉피부염 신호일 수 있어요',
    prod: '피부과 진료', dose: '오늘 안에',
    how: ['미지근한 물로 연고를 씻어내기', '씻은 뒤 아무것도 바르지 말고 진료'],
    bans: ['연고 + 계속 바르기', '따뜻한 물·사우나'],
    tip: '물집·진물엔 스테로이드 연고를 임의로 바르지 말고, 진료 때 지금까지 바른 연고를 알려 주세요.',
    am: ['연고 씻어내기'], pm: ['피부과 진료']
  },
  {
    id: 'flake-oil', name: '유분 많은 T존 각질', short: 'T존 각질', badge: '각질 케어', status: 'ok', cat: 'flake',
    act: 'bha',
    ing: 'BHA(살리실산) · LHA',
    ingNote: '모공 속 피지와 묵은 각질을 녹여 정돈해요',
    prod: 'BHA 토너·세럼', dose: '주 2~3회 · 저녁',
    how: ['T존·코 주변에만 얇게', '레티놀·비타민C는 같은 날 금지'],
    bans: ['BHA + 레티놀 같은 날', 'BHA + 스크럽 같은 날'],
    am: [], pm: ['T존 BHA (주 2~3회)']
  },
  {
    id: 'flake-dry', name: '하얗게 뜨는 각질', short: '하얀 각질', badge: '순한 각질 케어', status: 'sensitive', cat: 'flake',
    act: 'pha',
    shopIds: ['pha-toner', 'lha-pad'],
    ing: 'PHA(글루코노락톤) + 세라마이드',
    ingNote: '자극 없이 각질만 정돈하고 보습막을 채워요',
    prod: 'PHA 토너 + 세라마이드 크림', dose: '주 2~3회 · 밤',
    how: ['하얗게 뜬 부위에 부드럽게', '바른 뒤 보습 크림으로 덮기'],
    bans: ['스크럽 + PHA 같은 날', '고농도 AHA + 건조 각질'],
    am: [], pm: ['PHA 토너 (주 2~3회)']
  },
  {
    id: 'flake-dull', name: '거칠고 칙칙한 각질', short: '거친 각질', badge: '결·광채', status: 'ok', cat: 'flake',
    act: 'aha',
    shopIds: ['aha-toner', 'sun-cream'],
    ing: 'AHA(글리콜산·락틱산)',
    ingNote: '표면 묵은 각질을 정돈해 결·광채를 살려요',
    prod: 'AHA 토너·세럼', dose: '주 2~3회 · 밤만',
    how: ['밤에만 얇게 펴 바르기', '다음 날 아침 선크림 SPF30+'],
    bans: ['AHA + 레티놀 같은 날', 'AHA + 낮 사용'],
    am: [], pm: ['AHA 토너 (주 2~3회)']
  },
  {
    id: 'dry-watery', name: '수부지 (속당김·번들거림)', short: '수부지', badge: '수분 보습', status: 'sensitive', cat: 'dry',
    act: 'ha',
    ing: '히알루론산 + 판테놀 B5',
    ingNote: '가벼운 수분을 끌어당겨 속당김을 풀어요',
    prod: '수분 세럼 + 판테놀 로션', dose: '하루 2번',
    how: ['세안 직후 마르기 전에 바르기', '위에 보습제로 꼭 덮어 두기'],
    bans: ['알코올 토너 + 수부지', '히알루론산 + 보습제 없이'],
    am: ['수분 세럼 + 로션'], pm: ['수분 세럼 + 로션']
  },
  {
    id: 'dry-tight', name: '땅기고 갈라지는 건성', short: '땅기는 건성', badge: '장벽 보습', status: 'sensitive', cat: 'dry',
    act: 'barrier',
    shopIds: ['panthenol', 'ceramide', 'squalane'],
    ing: '세라마이드 + 스쿠알란',
    ingNote: '장벽 틈새를 메우고 수분 증발을 막아요',
    prod: '세라마이드 크림 + 스쿠알란 오일', dose: '하루 2~3번',
    how: ['마지막 단계에서 얇게 덮어 주기', '각질 제거는 2주 쉬기'],
    bans: ['스쿠알란 + 유분 많은 T존', '각질 제거 + 건성 매일'],
    am: ['세라마이드 크림'], pm: ['스쿠알란 오일 덮기']
  },
  {
    id: 'dry-lift', name: '탄력 저하·잔주름 동반 건조', short: '탄력·잔주름', badge: '주름·탄력', status: 'sensitive', cat: 'dry',
    act: 'bakuchiol',
    ing: '바쿠치올 + EGF',
    ingNote: '순한 레티놀 대안 + 회복 단백질로 탄력·보습을 같이',
    prod: '바쿠치올 세럼 + EGF 크림', dose: '하루 2번',
    how: ['밤에 바쿠치올, 아침엔 EGF 크림 얇게', '레티놀·산 성분과는 같은 날 피하기'],
    bans: ['레티놀 + 바쿠치올 같은 날', '각질 제거 + 바쿠치올 같은 날'],
    am: ['EGF 크림'], pm: ['바쿠치올 세럼']
  },
  {
    id: 'dry-red', name: '세안 뒤 붉고 예민한 건조', short: '예민한 건조', badge: '진정 보습', status: 'sensitive', cat: 'dry',
    act: 'soothing',
    ing: '마데카소사이드 + 판테놀',
    ingNote: '자극받은 피부를 진정하고 수분 장벽을 회복해요',
    prod: '병풀·판테놀 진정 크림', dose: '하루 2번',
    how: ['세안 후 붉은 부위에 얇게', '향료 없는 제품으로 바르기'],
    bans: ['향료 제품 + 예민 부위', '고함량 산 성분 + 같은 날'],
    am: ['진정 크림'], pm: ['진정 크림']
  },
  {
    id: 'flush', name: '열감 오르는 홍조', short: '열감 홍조', badge: '홍조 케어', status: 'sensitive', cat: 'sensitive',
    act: 'azelaic',
    ing: '아젤라산 10~20% + 병풀',
    ingNote: '붉은기·열감을 진정하고 피부 톤을 골라요',
    prod: '아젤라산 크림 + 병풀 세럼', dose: '하루 1~2번',
    how: ['붉어지는 부위에 얇게', '처음엔 하루 1번부터'],
    bans: ['뜨거운 물 세안 + 홍조', '고함량 AHA·BHA + 홍조'],
    am: ['아젤라산 (얇게)'], pm: ['병풀 세럼']
  },
  {
    id: 'barrier', name: '무너진 장벽 (따갑고 붉음)', short: '장벽 손상', badge: '장벽 회복', status: 'worse', cat: 'sensitive',
    act: 'barrier',
    shopIds: ['panthenol', 'ceramide', 'egf-cream'],
    ing: '판테놀 + 세라마이드 + 마데카소사이드',
    ingNote: '무너진 장벽을 지키고 진정에 집중해요',
    prod: '장벽 크림 + 진정 앰플', dose: '하루 2~3번',
    how: ['레티놀·비타민C는 잠시 중단', '미지근한 물로 씻고 바로 보습'],
    bans: ['레티놀·비타민C + 지금', '각질 제거 + 2주'],
    am: ['장벽 크림'], pm: ['진정 앰플 + 장벽 크림'],
    hold: true
  },

  /* ---- 가려움 (간질간질) ---- */
  {
    id: 'itch-follicle', name: '간지러운 좁쌀 (모낭염 의심)', short: '가려운 좁쌀', badge: '일반의약품', status: 'sensitive', cat: 'itch',
    act: 'niacinamide', prodK: '대표 약국 연고',
    oint: 'sevita',
    ing: '니코틴산아미드 4%',
    ingNote: '자극 적게 피지와 붉은기를 진정해요',
    prod: '세비타비겔', dose: '하루 2번',
    how: ['가려운 부위에만 얇게', '따가우면 하루 1번으로 줄이기'],
    bans: ['토너 패드·밀키 토너', '시트 마스크 + 밀폐'],
    tip: '3일 써도 톡톡 올라오면 모낭염일 수 있어 피부과 상담이 좋아요.',
    am: ['가려운 곳에 세비타비'], pm: []
  },
  {
    id: 'itch-dry', name: '건조·장벽 손상 간지러움', short: '건조 가려움', badge: '장벽 보습', status: 'sensitive', cat: 'itch',
    act: 'barrier',
    ing: '세라마이드 + 판테놀',
    ingNote: '벗겨진 장벽을 채워 가려움을 줄여요',
    prod: '세라마이드 크림', dose: '하루 2~3번',
    how: ['씻고 3분 안에 얇게 덮기', '각질 제거·레티놀은 잠시 쉬기'],
    bans: ['스크럽 + 각질 제거', '향 강한 제품 + 지금'],
    am: ['세라마이드 크림'], pm: ['세라마이드 크림']
  },
  {
    id: 'itch-contact', name: '접촉 후 간지러움 (의심)', short: '접촉 후 가려움', badge: '중단 + 진정', status: 'worse', cat: 'itch',
    act: 'soothing',
    ing: '병풀·판테놀 진정 크림',
    ingNote: '자극받은 부위를 진정하고 장벽을 덮어요',
    prod: '병풀·판테놀 크림', dose: '하루 2번 · 얇게',
    how: ['새 제품은 바로 중단', '붓기·물집이면 피부과 진료'],
    bans: ['새 화장품 + 계속 사용', '향료·에센셜 오일'],
    tip: '2주 안에 새 제품을 더하지 말고, 번지면 진료를 먼저 받으세요. 스테로이드 연고는 진물·물집·감염이 있으면 바르지 마세요.',
    am: ['진정 크림'], pm: ['진정 크림']
  },

  /* ---- 접촉성 피부염 (2026-12-09 추가) ----
     여드름과 구별점: 경계가 또렷한 홍반·가려움·따가움, 모낭 중심 고름 아님. */
  {
    id: 'cd-face', name: '접촉성 피부염 · 화장품', short: '접촉성 피부염', badge: '중단 + 진정', status: 'worse', cat: 'itch',
    act: 'soothing',
    shopIds: ['panthenol', 'madecassoside', 'ceramide', 'cleanser-dry'],
    ing: '판테놀 + 마데카소사이드',
    ingNote: '원인 제품을 끊고 붉은기·따가움을 가라앉혀요',
    prod: '시카 보습 크림', dose: '하루 2번 · 얇게',
    how: ['새 화장품·향·마스크는 바로 중단', '미온수로 씻고 3분 안에 진정 크림'],
    bans: ['의심 제품 + 계속 사용', '향료·에센셜 오일 제품'],
    tip: '원인 물질을 끊는 게 절반이에요. 번지거나 진물이 나면 스테로이드 연고를 임의로 바르지 말고 피부과 진료를 먼저 받으세요.',
    am: ['미온수 세안'], pm: ['진정 크림'],
    cmp: {
      head: '여드름과 이렇게 달라요',
      rows: [
        { k: '경계', v: '넓게 번지고 경계가 또렷' },
        { k: '느낌', v: '가렵고 따갑고 화끈거림' },
        { k: '시작', v: '새 제품·마스크 닿은 뒤' },
        { k: '중심', v: '모낭·고름 없이 판처럼 붉음' }
      ]
    }
  },
  {
    id: 'cd-metal', name: '접촉성 피부염 · 금속', short: '금속 접촉', badge: '중단 + 진정', status: 'worse', cat: 'itch',
    act: 'barrier',
    shopIds: ['panthenol', 'vaseline', 'ceramide'],
    ing: '판테놀 + 바셀린 막',
    ingNote: '땀·마찰을 막고 자극받은 자리를 덮어요',
    prod: '판테놀 밤 + 바셀린', dose: '하루 2번',
    how: ['시계·벨트·장신구를 바로 빼기', '땀 닦고 그 자리에만 얇게'],
    bans: ['같은 금속 + 다시 착용', '문지르기·각질 제거'],
    tip: '니켈·코발트는 땀과 만나면 더 자극해요. 2주 넘게 남으면 패치 검사가 가능한 피부과 상담을 권해요.',
    am: [], pm: ['판테놀 밤'],
    cmp: {
      head: '여드름과 이렇게 달라요',
      rows: [
        { k: '모양', v: '닿은 물건 모양대로 띠·원형' },
        { k: '부위', v: '귀·손목·허리처럼 닿는 곳' },
        { k: '느낌', v: '가렵고 따가움' },
        { k: '원인', v: '금속·고무·향료 접촉' }
      ]
    }
  },
  {
    id: 'cd-hand', name: '접촉성 피부염 · 손', short: '손 접촉', badge: '중단 + 진정', status: 'worse', cat: 'itch',
    act: 'barrier',
    shopIds: ['panthenol', 'ceramide', 'cleanser-dry', 'vaseline'],
    ing: '판테놀 + 세라마이드',
    ingNote: '물·세제로 벗겨진 손 피부 장벽을 채워요',
    prod: '무향 핸드크림', dose: '하루 3~5번',
    how: ['설거지·세탁은 고무장갑(면 안감)', '손 씻고 3분 안에 크림 덮기'],
    bans: ['뜨거운 물 + 세제 함께', '알코올 소독제 반복 사용'],
    tip: '손은 물·세제에 계속 닿아 잘 낫지 않아요. 2주 써도 갈라지고 아프면 피부과 진료를 받으세요.',
    am: ['무향 핸드크림'], pm: ['핸드크림 + 장갑'],
    cmp: {
      head: '여드름과 이렇게 달라요',
      rows: [
        { k: '부위', v: '손등·손가락 사이가 먼저' },
        { k: '모양', v: '붉고 갈라지고 각질이 일어남' },
        { k: '느낌', v: '따갑고 쓰라림' },
        { k: '원인', v: '세제·비누·물·장갑' }
      ]
    }
  },
  {
    id: 'cd-urgent', name: '접촉성 피부염 · 물집', short: '물집·부기', badge: '진료 필요', status: 'alert', tone: 'alert',
    cat: 'itch', act: 'none',
    ing: '지금은 성분보다 진료가 먼저',
    ingNote: '물집·진물·눈가 부기는 진료가 먼저예요',
    prod: '피부과 진료', dose: '오늘 안에',
    how: ['미온수로 씻고 아무것도 바르지 않기', '원인 제품을 챙겨 진료 때 보여 주기'],
    bans: ['연고 임의로 바르기', '뜨거운 물·사우나'],
    tip: '입술·눈가가 붓거나 숨쉬기 불편하면 119에 바로 연락하세요. 진물엔 스테로이드 연고를 임의로 바르지 마세요.',
    am: ['연고 씻어내기'], pm: ['피부과 진료']
  },

  /* ---- 모낭염 (2026-12-09 추가) ----
     여드름과 구별점: 모낭마다 하나씩 균일한 농포, 면도·땀·마찰·습기에서 악화. */
  {
    id: 'foll-shave', name: '모낭염 · 면도 자리', short: '면도 모낭염', badge: '자극 중단', status: 'sensitive', cat: 'acne',
    act: 'soothing',
    shopIds: ['shave-gel', 'panthenol', 'cleanser-acne', 'niacinamide'],
    ing: '나이아신아마이드 + 판테놀',
    ingNote: '모낭 주변 붉은기와 자극을 가라앉혀요',
    prod: '진정 젤 + 무향 보습', dose: '하루 2번',
    how: ['면도·왁싱은 3~5일 쉬기', '재개하면 한 방향으로 한 번만'],
    bans: ['왁싱·털 뽑기 + 지금', '면도 + 각질 제거 같은 날'],
    tip: '면도 자리 뾰루지가 3일 넘게 커지거나 곪으면 약국 연고보다 피부과 상담이 먼저예요.',
    am: [], pm: ['진정 젤'],
    cmp: {
      head: '여드름과 이렇게 달라요',
      rows: [
        { k: '분포', v: '모낭마다 하나씩 균일하게' },
        { k: '중심', v: '한가운데로 털이 지나감' },
        { k: '느낌', v: '가렵고 따가움' },
        { k: '악화', v: '면도·마찰·땀에 심해짐' }
      ]
    }
  },
  {
    id: 'foll-body', name: '모낭염 · 등·가슴', short: '몸 모낭염', badge: '자극 중단', status: 'sensitive', cat: 'acne',
    act: 'soothing',
    shopIds: ['body-wash', 'cleanser-acne', 'niacinamide', 'face-towel'],
    ing: '약산성 바디 클렌저 + 나이아신아마이드',
    ingNote: '땀·마찰로 자극받은 모낭을 순하게 씻어요',
    prod: '약산성 바디워시', dose: '하루 1번',
    how: ['운동 뒤 30분 안에 샤워', '통기성 옷, 꽉 끼는 옷 피하기'],
    bans: ['때수건·거친 스크럽', '기름진 로션 + 등·가슴'],
    tip: '땀과 마찰이 원인이면 씻는 습관만 바꿔도 좋아져요. 2주 넘게 반복되면 피부과 상담을 권해요.',
    am: [], pm: ['약산성 바디워시'],
    cmp: {
      head: '여드름과 이렇게 달라요',
      rows: [
        { k: '분포', v: '등·가슴에 같은 크기로 여럿' },
        { k: '중심', v: '모낭마다 고름 머리' },
        { k: '느낌', v: '가렵고 따가움' },
        { k: '악화', v: '땀·습한 옷·마찰' }
      ]
    }
  },
  {
    id: 'foll-boil', name: '모낭염 · 큰 종기', short: '붓는 종기', badge: '진료 권장', status: 'alert', cat: 'acne',
    act: 'none',
    ing: '짠다고 해결되지 않아요',
    ingNote: '큰 종기는 처방이 필요할 수 있어요',
    prod: '피부과·외과 진료', dose: '2~3일 안에',
    how: ['손대지 말고 마른 거즈로 덮기', '열감·발열이 있으면 오늘 진료'],
    bans: ['손으로 짜기', '뜨거운 찜질 반복'],
    tip: '큰 종기(종기증)는 항생제 처방이 필요할 수 있어요. 짜면 균이 퍼져 위험하니 손대지 마세요.',
    am: [], pm: ['진료 예약']
  },

  /* ---- 결절·낭종 여드름 (2026-12-09 추가) ---- */
  {
    id: 'nodule', name: '딱딱한 결절·낭종 여드름', short: '결절·낭종', badge: '진료 권장', status: 'worse', cat: 'acne',
    act: 'soothing',
    ing: '병풀·판테놀 진정 크림',
    ingNote: '깊은 염증은 바르는 것만으로 빠지지 않아요',
    prod: '진정 크림 (진료 전까지)', dose: '하루 2번',
    how: ['손대지 말고 그대로 두기', '찬 팩 5분으로 통증·열감 덜기'],
    bans: ['손으로 짜기·압출', '고함량 산·레티놀 + 지금'],
    tip: '딱딱하고 아픈 결절·낭종은 흉터를 남기기 쉬워 주사·절개 처방이 필요할 수 있어요. 피부과 진료를 받으세요.',
    am: [], pm: ['진정 크림']
  },

  /* ---- 열감 (달아오름) ---- */
  {
    id: 'heat-sun', name: '야외·운동 후 달아오름', short: '야외 후 열감', badge: '쿨링 + 진정', status: 'sensitive', cat: 'heat',
    act: 'soothing',
    shopIds: ['madecassoside', 'allantoin', 'sun-cream', 'cotton-pad'],
    ing: '병풀·마데카소사이드',
    ingNote: '열 오른 피부를 빠르게 진정해요',
    prod: '진정 젤·병풀 세럼', dose: '열 오를 때마다',
    how: ['차가운 물수건으로 2~3분 식히기', '얼음은 직접 대지 않기'],
    bans: ['얼음 + 피부에 직접', '뜨거운 물 세안 + 열감'],
    am: [], pm: ['진정 젤 얇게']
  },
  {
    id: 'heat-flush', name: '히터·홍조로 화끈거림', short: '화끈거림', badge: '홍조 진정', status: 'sensitive', cat: 'heat',
    act: 'soothing',
    ing: '판테놀 + 마데카소사이드',
    ingNote: '화끈거리는 홍조를 가라앉히고 장벽을 덮어요',
    prod: '진정 크림', dose: '하루 2번',
    how: ['붉어질 때마다 얇게 덮기', '따가우면 미온수로 씻어내기'],
    bans: ['뜨거운 물·사우나', '고함량 산 + 홍조 부위'],
    am: ['진정 크림'], pm: ['진정 크림']
  },
  {
    id: 'heat-inflamed', name: '염증 부위가 뜨거움', short: '염증 열감', badge: '일반의약품', status: 'worse', cat: 'heat',
    act: 'nsaid', prodK: '대표 약국 연고',
    oint: 'acnon',
    ing: '이부프로펜피코놀 + IPMP',
    ingNote: '뜨겁게 부은 염증을 가라앉혀요',
    prod: '애크논 크림', dose: '뜨거운 곳에만 콕',
    how: ['열 오른 뾰루지에만 얇게', '얼굴 전체에는 바르지 않기'],
    bans: ['얼굴 전체 + 애크논', '눈·입 주위 + 애크논'],
    tip: '붓기가 커지고 열이 나면 집에서 짜지 말고 진료받으세요.',
    am: ['뜨거운 부위에 애크논 (콕)'], pm: []
  },

  /* ---- 모공 · 결 · 탄력 (2026-12-06 추가) ---- */
  {
    id: 'pore-oily', name: '피지로 넓어진 모공', short: '피지형 모공', badge: '피지·모공 케어', status: 'ok', cat: 'pore',
    act: 'niacinamide', acts: ['niacinamide', 'bha'],
    shopIds: ['niacinamide', 'bha', 'cleansing-oil', 'pillowcase'],
    ing: '나이아신아마이드 + BHA',
    ingNote: '피지를 줄이고 모공 입구 각질을 비워요',
    prod: '나이아신아마이드 세럼', dose: '하루 2번 · BHA는 주 2회',
    how: ['T존·코에 세럼을 얇게 펴 바르기', 'BHA는 저녁에 주 2~3회만'],
    bans: ['BHA + 레티놀 같은 날', '손으로 짜서 피지 빼기'],
    tip: '피지가 계속 차오르면 레티놀로 모공 벽을 다스려요.',
    am: ['나이아신아마이드 세럼'], pm: ['T존 BHA (주 2~3회)']
  },
  {
    id: 'pore-loose', name: '처진 세로 모공', short: '세로 모공', badge: '탄력·모공', status: 'sensitive', cat: 'pore',
    act: 'bakuchiol', acts: ['bakuchiol', 'niacinamide'],
    shopIds: ['bakuchiol', 'niacinamide'],
    ing: '저자극 레티놀 · 바쿠치올',
    ingNote: '모공 벽을 채워 늘어진 모공을 조여요',
    prod: '레티놀 시카 모공 앰플', dose: '밤 1번 · 이틀에 하루부터',
    how: ['볼 모공에 얇게 펴 바르기', '첫 2주는 이틀에 1번만'],
    bans: ['레티놀 + BHA 같은 날', '낮에 바르고 선크림 없이'],
    tip: '레티놀은 밤에만 쓰고 다음 날 선크림을 꼭 바르세요.',
    am: [], pm: ['레티놀 모공 앰플 (격일)']
  },
  {
    id: 'comedo-black', name: 'T존 블랙헤드', short: '블랙헤드', badge: '각질·피지 케어', status: 'ok', cat: 'comedo',
    act: 'bha', acts: ['bha', 'niacinamide'],
    shopIds: ['bha', 'niacinamide', 'cleansing-oil'],
    ing: 'BHA (살리실산 2%)',
    ingNote: '모공 입구의 산화된 피지를 녹여 비워요',
    prod: 'BHA 세럼 (살리실산 2%)', dose: '주 2~3회 · 저녁',
    how: ['코·T존에만 화장솜으로 얇게', '바르고 3분 뒤 보습제 덮기'],
    bans: ['BHA + 레티놀 같은 날', '코팩 뜯기 + 손 압출'],
    alt: '약국 애크린겔(살리실산 2%)도 같은 계열이에요',
    tip: '짜도 피지가 아니라 털이면 모공 속 털이에요.',
    am: [], pm: ['T존 BHA 세럼 (주 2~3회)']
  },
  {
    id: 'comedo-white', name: '닫힌 화이트헤드', short: '화이트헤드', badge: '닫힌 좁쌀 케어', status: 'sensitive', cat: 'comedo',
    act: 'pha', acts: ['pha', 'azelaic'],
    shopIds: ['azelaic', 'niacinamide', 'pha-toner'],
    ing: 'PHA + 아젤라산',
    ingNote: '자극 없이 묵은 각질을 풀어 좁쌀을 가라앉혀요',
    prod: 'PHA 토너 · 아젤라산 크림', dose: 'PHA 주 2회 · 아젤라는 밤',
    how: ['턱·볼 좁쌀에 부드럽게 펴 바르기', '따가우면 아젤라는 하루 1번부터'],
    bans: ['바늘로 찔러 짜기', 'PHA + AHA 같은 날'],
    tip: '좁쌀은 짜면 흉터·모낭염이 되기 쉬워 손대지 마세요.',
    am: ['아젤라산 (얇게)'], pm: ['PHA 토너 (주 2회)']
  },
  {
    id: 'wrinkle-dry', name: '건조한 잔주름', short: '건조 잔주름', badge: '보습·탄력', status: 'ok', cat: 'wrinkle',
    act: 'barrier', acts: ['barrier', 'ha'],
    shopIds: ['ceramide', 'panthenol', 'sun-cream', 'humidifier'],
    ing: '세라마이드 + 히알루론산',
    ingNote: '마른 각질 사이를 채워 잔주름을 덜 보이게 해요',
    prod: '세라마이드 크림 + 수분 세럼', dose: '하루 2~3번 · 얇게',
    how: ['세안 후 3분 안에 수분 세럼부터', '눈가·입가는 크림으로 한 번 더'],
    bans: ['각질 제거 + 눈가·입가', '향 강한 제품 + 눈가'],
    tip: '마르면 깊어 보이는 주름은 보습으로 먼저 달라져요.',
    am: ['수분 세럼 + 크림'], pm: ['크림 한 번 더 덮기']
  },
  {
    id: 'wrinkle-lift', name: '처진 탄력·모공 주름', short: '처진 탄력', badge: '탄력·주름', status: 'ok', cat: 'wrinkle',
    act: 'bakuchiol', acts: ['bakuchiol', 'barrier'],
    shopIds: ['bakuchiol', 'sun-cream', 'egf-cream'],
    ing: '저자극 레티놀 · 펩타이드',
    ingNote: '처진 볼·팔자 주름에 탄력을 채워요',
    prod: '레티놀 시카 모공 앰플 + EGF 크림', dose: '밤 1번 · 이틀에 하루부터',
    how: ['볼·팔자 방향으로 위로 펴 바르기', '다음 날 아침 선크림 SPF30+'],
    bans: ['레티놀 + BHA 같은 날', '낮 레티놀 + 야외 활동'],
    tip: '탄력은 하루아침에 안 바뀌어요 — 3개월은 꾸준히.',
    am: ['EGF 크림'], pm: ['레티놀 모공 앰플 (격일)']
  },
  {
    id: 'pore-hair', name: '모공 속 털 (잔털·속모증)', short: '모공 속 털', badge: '구분이 먼저', status: 'sensitive', cat: 'pore',
    act: 'pha', acts: ['pha', 'soothing'],
    shopIds: ['panthenol', 'bha', 'cleansing-oil', 'face-towel'],
    ing: 'PHA · 약한 BHA 연화',
    ingNote: '모공 입구 각질을 풀어 털이 덜 도드라지게',
    prod: 'PHA 토너 + 오일 클렌저', dose: 'PHA 주 2회 · 오일 1분',
    how: ['오일 클렌저로 1분 부드럽게 유화', '미온수로 헹구고 바로 보습'],
    bans: ['쪽집게·핀셋으로 뽑기', '코팩·손 압출로 뜯기'],
    cmp: {
      head: '블랙헤드 vs 모공 속 털',
      rows: [
        { k: '블랙헤드', v: '짜면 피지가 나오고 모공이 비어요' },
        { k: '모공 속 털', v: '짜거나 뜯어도 그대로, 모공만 커져요' },
        { k: '확인법', v: '밝은 빛에 비스듬히 대면 털이 보여요' }
      ]
    },
    tip: '짜거나 코팩으로 뜯어도 피지가 아니라 털이라 안 빠지고 모공만 커져요.',
    am: [], pm: ['오일 세안 → PHA (주 2회)']
  },
  {
    id: 'pore-hair-shave', name: '면도 자국·거뭇한 털자리', short: '면도 자국', badge: '털자리 케어', status: 'sensitive', cat: 'pore',
    act: 'soothing', acts: ['soothing', 'pha'],
    shopIds: ['madecassoside', 'panthenol', 'shave-gel'],
    ing: '판테놀 + 마데카소사이드',
    ingNote: '면도로 예민해진 털자리 모공을 진정해요',
    prod: '진정 크림 + 순한 PHA 토너', dose: '면도 후 · PHA 주 2회',
    how: ['면도 직후엔 진정 크림만 얇게', '다음 날부터 PHA 토너 주 2회'],
    bans: ['면도 직후 + 각질 제거', '뽑기·왁싱 + 같은 날'],
    tip: '거뭇한 건 털자리가 비쳐 보이는 경우가 많아 뽑기보다 진정이 먼저예요.',
    am: ['진정 크림'], pm: ['진정 크림 + PHA (주 2회)']
  },

  /* ---- 두피 · 바디 케어 (2026-12-06 추가) ---- */
  {
    id: 'scalp-dry', name: '마른 하얀 비듬 (건조 두피)', short: '마른 비듬', badge: '두피 보습', status: 'sensitive', cat: 'scalp',
    act: 'scalpbarrier', acts: ['scalpbarrier'],
    shopIds: ['acid-shampoo'],
    ing: '약산성 샴푸 + 판테놀 두피 토닉',
    ingNote: '두피 유분을 빼앗지 않고 수분을 채워 각질을 줄여요',
    prod: '약산성 샴푸 · 두피 수분 토닉', prodK: '두피 스킨케어', dose: '샴푸 하루 1번 · 토닉 매일',
    how: ['미온수로 거품 내어 1분 안에 헹구기', '두피에 수분 토닉을 3~4방울'],
    bans: ['뜨거운 물 + 두피', '두피 스크럽 + 매일'],
    tip: '긁어서 각질을 떼면 상처·모낭염이 되기 쉬워요.',
    am: [], pm: ['두피 샴푸 (미온수 1분)']
  },
  {
    id: 'scalp-oily', name: '기름지고 노란 비듬 (지루성 두피)', short: '기름진 비듬', badge: '약국 샴푸', status: 'worse', cat: 'scalp',
    act: 'ketoconazole', acts: ['ketoconazole', 'scalpbha'],
    shopIds: [],
    ing: '케토코나졸 샴푸 (니조랄 등)',
    ingNote: '비듬 원인 곰팡이를 줄여 노란 각질·가려움을 잡아요',
    prod: '약국 케토코나졸 샴푸', prodK: '약국 샴푸', dose: '주 2~3회',
    how: ['거품 내어 두피에 3~5분 두었다 헹구기', '쓰는 날은 일반 샴푸 대신 한 번만'],
    bans: ['얼굴·목에 거품 묻히기', '매일 쓰기 (두피 건조)'],
    alt: '아연 피리치온·살리실산 샴푸도 같은 계열이에요',
    tip: '2~4주 써도 그대로면 피부과에서 두피를 확인받으세요.',
    am: [], pm: ['케토코나졸 샴푸 (주 2~3회)']
  },
  {
    id: 'scalp-bump', name: '붓고 아픈 두피 뾰루지', short: '큰 뾰루지', badge: '진료 권장', status: 'worse', cat: 'scalp',
    act: 'scalpcare', acts: ['scalpcare', 'scalpbha'],
    shopIds: [],
    ing: '약국·병원 외용액 (항생제 등)',
    ingNote: '곪은 모낭의 염증을 가라앉혀요 — 성분은 진료 후에',
    prod: '피부과 진료 · 처방 외용액', prodK: '병원·약국 외용액', dose: '진료 후 안내대로',
    how: ['손대지 말고 그대로 두기', '린스·오일은 두피에 닿지 않게'],
    bans: ['손으로 짜거나 긁기', '머리 감고 젖은 채 두기'],
    tip: '붓기가 커지고 열이 나면 짜지 말고 진료받으세요. 항생제 외용액은 처방 기간만 쓰고 단독으로 오래 바르지 마세요.',
    am: [], pm: ['두피 진정 샴푸 (순하게)']
  },
  {
    id: 'scalp-folliculitis', name: '반복되는 두피 모낭염', short: '반복 모낭염', badge: '두피 각질 케어', status: 'sensitive', cat: 'scalp',
    act: 'scalpbha', acts: ['scalpbha', 'scalpbarrier'],
    shopIds: ['bha', 'dandruff-shampoo'],
    ing: '살리실산(BHA) 두피 토너',
    ingNote: '모공 입구 각질과 피지를 비워 반복되는 뾰루지를 줄여요',
    prod: '두피 BHA 토너·외용액', prodK: '약국·두피 외용액', dose: '주 2~3회 · 두피에만',
    how: ['샴푸 후 두피에만 살짝 발라 주기', '린스·오일은 모발 끝에만'],
    bans: ['얼굴·등에 묻히기', '손으로 딱지 떼기'],
    alt: '얼굴용 BHA는 두피에 화장솜으로 얇게만 · 약국 두피 외용액이 먼저',
    tip: '베개커버를 자주 갈고 감은 뒤 두피까지 바로 말리세요.',
    am: [], pm: ['두피 BHA 토너 (주 2~3회)']
  },
  {
    id: 'kp-rough', name: '오돌토돌 모공각화증 (닭살)', short: '모공각화증', badge: '바디 각질 케어', status: 'ok', cat: 'body',
    act: 'urea', acts: ['urea', 'barrier'],
    shopIds: ['urea-lotion', 'ceramide'],
    ing: '우레아 10% + 락틱애씨드(AHA)',
    ingNote: '굳은 각질을 불려 풀고 세라마이드로 보습을 채워요',
    prod: '우레아 10% 바디로션', prodK: '바디 케어', dose: '하루 1~2번 · 샤워 후',
    how: ['샤워 후 3분 안에 팔다리에 펴 바르기', '붉은 부위엔 우레아 없이 보습만'],
    bans: ['때수건·거친 스크럽', '손으로 오돌토돌 뜯기'],
    tip: '우레아 10%는 얼굴에 쓰지 말고 팔다리에만 바르세요.',
    am: [], pm: ['우레아 바디로션 (샤워 후 3분)']
  },
  {
    id: 'kp-red', name: '붉은기 동반 모공각화증', short: '붉은기 각화증', badge: '순한 바디 각질', status: 'sensitive', cat: 'body',
    act: 'bodyacid', acts: ['bodyacid', 'barrier'],
    shopIds: ['ceramide', 'panthenol'],
    ing: 'PHA·락틱애씨드(AHA) + 세라마이드',
    ingNote: '자극 적은 PHA·락틱으로 각질을 풀고 붉은기를 진정해요',
    prod: 'PHA·락틱 바디로션', prodK: '바디 케어', dose: '하루 1번 · 밤',
    how: ['샤워 후 붉은 부위에 얇게 펴 바르기', '따가우면 이틀에 1번으로 줄이기'],
    bans: ['고함량 우레아 + 붉은 부위', '때수건·거친 스크럽'],
    tip: '붉은기가 심하면 각질제보다 진정 보습을 먼저 하세요.',
    am: [], pm: ['PHA·락틱 바디로션 (얇게)']
  },
  {
    id: 'callus-thick', name: '두꺼운 발바닥 굳은살', short: '두꺼운 굳은살', badge: '풋케어', status: 'ok', cat: 'body',
    act: 'urea', acts: ['urea'],
    shopIds: ['urea-foot'],
    ing: '우레아 10~20% 풋크림',
    ingNote: '두꺼운 각질을 불려 얇게 만들고 갈라짐을 막아요',
    prod: '고함량 우레아 풋크림', prodK: '풋크림', dose: '하루 1~2번',
    how: ['미온수 족욕 5분 뒤 촉촉할 때 바르기', '크림 위에 면양말 신고 자기'],
    bans: ['마른 발에 칼·면도날 깎기', '과한 버퍼로 매일 밀기'],
    tip: '당뇨가 있으면 발 각질을 직접 깎지 말고 진료받으세요.',
    am: [], pm: ['우레아 풋크림 + 면양말']
  },
  {
    id: 'heel-crack', name: '갈라진 뒤꿈치', short: '갈라진 뒤꿈치', badge: '풋 보습', status: 'sensitive', cat: 'body',
    act: 'occlusive', acts: ['occlusive', 'urea'],
    shopIds: ['urea-foot', 'vaseline'],
    ing: '우레아 풋크림 + 바셀린',
    ingNote: '우레아로 각질을 풀고 바셀린으로 수분을 가둬요',
    prod: '우레아 풋크림 + 바셀린', prodK: '풋크림', dose: '하루 2번',
    how: ['족욕 후 크림을 두껍게, 위에 바셀린', '면양말 신고 30분 두기'],
    bans: ['갈라진 틈 벌려 뜯기', '마른 발에 칼로 각질 깎기'],
    tip: '틈이 깊어 피가 나거나 아물지 않으면 진료받으세요.',
    am: [], pm: ['우레아 크림 + 바셀린 덮기']
  },
  {
    id: 'wash-oily', name: '여드름 · 지성 · T존 피지 세안제', short: '세안제 · 지성', badge: '세안제 가이드', status: 'ok', kind: 'wash', cat: 'pore',
    act: 'cleanser-oily',
    shopIds: ['cleanser-acne'],
    ing: '약산성~중성 젤·약산성 폼',
    ingNote: '아미노산계 계면활성제로 순하게',
    prod: '살리실산(BHA) 소량 · 판테놀 · 녹차·병풀', dose: '하루 2회 · 30초',
    how: ['거품은 손에서 충분히 낸 뒤 T존부터', '30초 안에 헹구고 미온수로 마무리'],
    bans: ['당기는 강한 알칼리성 폼', '알갱이 스크럽 · 뜨거운 물'],
    why: '장벽이 무너지면 피지가 더 올라와요',
    tip: '세안 후 3분 안에 수분 크림으로 덮어 주세요.',
    am: [], pm: []
  },
  {
    id: 'wash-dry', name: '건조 · 각질 들뜸 · 속당김 세안제', short: '세안제 · 건조', badge: '세안제 가이드', status: 'sensitive', kind: 'wash', cat: 'dry',
    act: 'cleanser-dry',
    shopIds: ['cleanser-dry'],
    ing: '약산성 pH 5.5 밀크·크림 클렌저',
    ingNote: '거품이 거의 없는 제형',
    prod: '글리세린 · 세라마이드 · 히알루론산', dose: '하루 1~2회',
    how: ['저녁은 30초, 아침은 미온수만', '수건으로 눌러 물기만 닦기'],
    bans: ['잦은 이중 세안 · 뜨거운 물', '세정력 센 거품형 폼'],
    why: '장벽 지질까지 씻겨 속당김이 심해져요',
    tip: '물기가 마르기 전 3분 안에 보습제를 펴 발라요.',
    am: [], pm: []
  },
  {
    id: 'wash-sensitive', name: '민감 · 붉어짐 · 열감 세안제', short: '세안제 · 민감', badge: '세안제 가이드', status: 'sensitive', kind: 'wash', cat: 'heat',
    act: 'cleanser-sensitive',
    shopIds: ['cleanser-dry'],
    ing: '무향 · 무색소 약산성 젤',
    ingNote: '거품 적은 젤 · 노워시 워터도 가능',
    prod: '판테놀 · 마데카소사이드 · 알란토인', dose: '하루 1회',
    how: ['거품을 얹어 20초만, 문지르지 않기', '물은 32~34도로 맞추기'],
    bans: ['멘톨 · 시트러스·라벤더 향', 'AHA/BHA 고함량 세안제'],
    why: '손 마찰과 향료가 붉은기를 키워요',
    tip: '씻고 나서 수건은 눌러서 물기만 닦아 주세요.',
    am: [], pm: []
  },
  {
    id: 'wash-blackhead', name: '블랙헤드 · 모공 · 선크림 세정', short: '세안제 · 모공', badge: '세안제 가이드', status: 'ok', kind: 'wash', cat: 'pore',
    act: 'cleanser-pore',
    shopIds: ['cleansing-oil'],
    ing: '클렌징 오일 + 약산성 2차 폼',
    ingNote: '선크림·화장한 날 밤에만',
    prod: '호호바·해바라기씨 오일 · PHA·LHA', dose: '밤 1회',
    how: ['마른 손에 오일 2~3펌프, 30초 유화', '2차 세안은 10초면 충분해요'],
    bans: ['미네랄오일 고함량 오일', '코팩 · 물리적 스크럽'],
    why: '모공을 막는 오일은 오히려 좁쌀을 늘려요',
    tip: '선크림 안 바른 날은 오일 없이 폼만 써도 돼요.',
    am: [], pm: []
  },
  {
    id: 'wash-body', name: '몸 · 두피 세안제', short: '세안제 · 몸·두피', badge: '세안제 가이드', status: 'ok', kind: 'wash', cat: 'body',
    act: 'cleanser-body',
    shopIds: ['body-wash', 'acid-shampoo', 'dandruff-shampoo'],
    ing: '약산성 바디워시 · 두피 샴푸',
    ingNote: '부위별로 따로 고르세요',
    prod: '몸 판테놀·세라미드 / 두피 아연·살리실산', dose: '하루 1회',
    how: ['몸은 거품 낸 손으로 30초', '두피는 2~3분 두었다 헹구기'],
    bans: ['거친 때수건 · 샤워볼', '린스를 두피에 남기기'],
    why: '문지르면 모공 주변이 더 붉어져요',
    tip: '씻고 나서 물기를 바로 닦고 3분 안에 보습해요.',
    am: [], pm: []
  },
  {
    id: 'eye-mgd', name: '아침·밤 뻑뻑한 안구건조 (온찜질 케어)', short: '뻑뻑한 눈', badge: '눈가 케어 가이드', status: 'sensitive', kind: 'eye', cat: 'eye',
    act: 'eyecare',
    shopIds: ['eye-warm-mask', 'eye-lid-cleanser'],
    ing: '40도 온찜질 10~15분',
    ingNote: '찜질로 굳은 기름을 녹여 눈물의 기름층을 채워요',
    diff: '마이봄샘 기능장애(MGD)로 기름막이 모자라 눈물이 빨리 마르는 쪽이에요. 눈물 양 자체가 부족한 건성형 안구건조와는 원인이 달라요.',
    device: '온열 안대는 제품마다 권장 온도·시간이 달라요 — 표시된 범위(보통 40~45도·10~15분)를 지키고, 잠들 때나 눈을 누른 채로 쓰지 마세요.',
    prod: '온열 안대 + 리드 클리너', prodK: '케어 도구', dose: '하루 1~2회 · 아침·밤',
    how: ['온열 안대는 40도로 10~15분 찜질', '찜질 뒤 면봉으로 눈꺼풀 테두리만 닦기', '바람·히터는 눈에 직접 쐬지 않기'],
    bans: ['수돗물로 눈꺼풀 씻어내기', '눈 비비기 · 뜨거운 찜질'],
    why: '눈물 기름층이 부족하면 밤새 눈이 마르고 아침에 뻑뻑해져요',
    tip: '무방부제 1회용 인공눈물은 약국·처방 영역이라 링크를 붙이지 않았어요. 눈곱이 심하거나 시력이 흐려지면 안과 진료가 먼저예요.',
    am: [], pm: []
  },
  {
    id: 'eye-lid', name: '오후·화면 볼 때 피로한 눈 (눈꺼풀 세정)', short: '피로·눈곱', badge: '눈가 케어 가이드', status: 'sensitive', kind: 'eye', cat: 'eye',
    act: 'eyecare',
    shopIds: ['eye-warm-mask', 'eye-lid-cleanser'],
    ing: '눈꺼풀 세정 + 환경 케어',
    ingNote: '속눈썹 뿌리 노폐물·눈곱을 닦아 자극을 줄여요',
    diff: '마이봄샘 기름막보다 눈꺼풀 위생과 건조한 환경이 원인인 경우예요. 안구건조증과 겹쳐 생기기도 해요.',
    device: '온열 안대를 같이 쓴다면 제품 권장 온도·시간을 지키고, 렌즈를 뺀 뒤 10~15분까지만 하세요.',
    prod: '리드 클리너 + 온열 안대', prodK: '케어 도구', dose: '하루 1번 · 저녁',
    how: ['리드 클리너로 속눈썹 뿌리를 닦기', '20분마다 먼 곳 보며 완전 깜빡임 5회', '실내 습도는 45~50%로 맞추기'],
    bans: ['방부제 다회용 안약 남용', '눈 비비기 · 수돗물 세안'],
    why: '눈꺼풀에 쌓인 노폐물과 건조한 실내 공기가 피로를 키워요',
    tip: '무방부제 1회용 인공눈물은 약국·처방 영역이라 쿠팡 링크로 연결하지 않았어요. 충혈·눈곱이 2주 넘게 계속되면 안과 진료를 받으세요.',
    am: [], pm: []
  },

  /* ---- 2026-12-08 수분 케어 성분 9종 (Q2-HD → 결과) ----
     성분표 PART 1(HYDRATION)의 9종과 같은 성분입니다. 설명·추천 피부·궁합·주의는
     hydId 로 HYDRATION에서 그대로 끌어와 카드와 성분표가 같은 말을 하게 했습니다. */
  {
    id: 'hyd-ha', name: '히알루론산 수분 케어', short: '히알루론산', badge: '수분 케어 성분', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'ha', act: 'ha',
    shopIds: ['ha-serum'],
    ing: '히알루론산', ingNote: '수분 자석 · 속건조 채움',
    prod: '토리든 다이브인 저분자 히알루론산 세럼', dose: '세안 후 2~3방울',
    how: ['물기가 남았을 때 바로 얇게 펴 바르기', '위에 크림을 덮어 수분을 가두기'],
    bans: ['히알루론산만 바르고 덮지 않기', '건조한 실내에서 하루 한 번만 바르기'],
    tip: '바른 뒤 보습제로 꼭 덮어 주세요. 마르면 오히려 더 당겨요.',
    am: ['수분 세럼', '보습 크림'], pm: ['수분 세럼', '보습 크림']
  },
  {
    id: 'hyd-glycerin', name: '글리세린 기본 보습', short: '글리세린', badge: '수분 케어 성분', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'glycerin', act: 'glycerin',
    shopIds: ['glycerin-serum'],
    ing: '글리세린', ingNote: '주변 수분을 끌어당기는 기본 습윤제',
    prod: 'APLB 글리세린 비타민C 앰플 세럼', dose: '하루 2번 얇게',
    how: ['샤워 직후 물기 있는 피부에 바르기', '얇게 두 번 나눠 덧바르기'],
    bans: ['고농도 글리세린만 단독으로 바르기', '뜨거운 물로 씻고 바로 바르기'],
    tip: '습도가 낮은 겨울엔 그 위에 크림을 한 번 더 덮어 주세요.',
    am: ['수분 세럼', '보습 크림'], pm: ['보습 크림']
  },
  {
    id: 'hyd-panthenol', name: '판테놀 장벽 진정', short: '판테놀', badge: '수분 케어 성분', status: 'sensitive', kind: 'hyd', cat: 'dry',
    hydId: 'panthenol', act: 'barrier',
    shopIds: ['panthenol'],
    ing: '판테놀', ingNote: '비타민 B5 전환 · 장벽 & 진정',
    prod: '라로슈포제 뉴 시카플라스트 밤 B5+ 크림', dose: '하루 2번 얇게',
    how: ['따갑고 붉은 부위에 얇게 펴 바르기', '흡수되면 한 번 더 덧바르기'],
    bans: ['향료 들어간 제품과 같이 쓰기', '따가운데 각질 제거까지 겹치기'],
    tip: '향료 들어간 제품은 피하고, 따가우면 미온수로 씻어내세요.',
    am: ['판테놀 크림'], pm: ['판테놀 크림']
  },
  {
    id: 'hyd-betaglucan', name: '베타글루칸 보습·진정', short: '베타글루칸', badge: '수분 케어 성분', status: 'sensitive', kind: 'hyd', cat: 'dry',
    hydId: 'betaglucan', act: 'betaglucan',
    shopIds: ['betaglucan'],
    ing: '베타글루칸', ingNote: '귀리·효모 유래 다당류 · 보습+진정',
    prod: '아이유닉 베타글루칸 파워 모이스처 세럼', dose: '하루 2번',
    how: ['붉은 부위에 먼저 얇게 바르기', '그 위에 보습 크림으로 덮기'],
    bans: ['진정만 믿고 각질 제거 계속하기', '새 제품을 같은 주에 둘 쓰기'],
    tip: '붉은기가 3일 넘게 번지면 진료를 먼저 받으세요.',
    am: ['수분 세럼', '보습 크림'], pm: ['수분 세럼', '보습 크림']
  },
  {
    id: 'hyd-urea', name: '우레아 각질·보습', short: '우레아', badge: '수분 케어 성분', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'urea', act: 'urea',
    shopIds: ['urea-lotion'],
    ing: '우레아', ingNote: '천연보습인자 · 저농도 보습·고농도 각질 연화',
    prod: '파마라인 우레아 10% 바디밀크', dose: '하루 2번 · 팔다리',
    how: ['10% 제품은 팔다리·발에만 바르기', '샤워 후 3분 안에 두껍게 바르기'],
    bans: ['10~20% 제품을 얼굴에 바르기', '갈라진 틈을 손으로 뜯기'],
    tip: '얼굴엔 5% 이하만, 각질이 심하면 저녁에 한 번 더 바르세요.',
    am: ['보습 로션'], pm: ['우레아 로션']
  },
  {
    id: 'hyd-sodiumpca', name: '소듐PCA 수분 유지', short: '소듐PCA', badge: '수분 케어 성분', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'sodiumpca', act: 'sodiumpca',
    shopIds: ['sodium-pca'],
    ing: '소듐PCA', ingNote: '천연보습인자 구성 · 각질층 수분 유지',
    prod: '세타필 데일리 하이드레이팅 로션', dose: '하루 2번',
    how: ['세안 후 마르기 전에 얇게 펴 바르기', '번들거리는 T존엔 양을 줄이기'],
    bans: ['알코올 토너로 먼저 닦아내기', '보습 없이 선크림만 바르기'],
    tip: '겉번들·속당김엔 수분 로션을 먼저, 크림은 볼에만 얇게요.',
    am: ['수분 로션', '보습 크림'], pm: ['수분 로션', '보습 크림']
  },
  {
    id: 'hyd-trehalose', name: '트레할로오스 수분 유지', short: '트레할로오스', badge: '수분 케어 성분', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'trehalose', act: 'trehalose',
    shopIds: ['trehalose'],
    ing: '트레할로오스', ingNote: '당류 성분 · 수분 증발 보호',
    prod: '오브네쥬 트레할로스 보습 앰플', dose: '하루 2번',
    how: ['마른 피부에 2~3방울 발라 펴기', '바로 위에 크림으로 덮어 주기'],
    bans: ['앰플만 바르고 덮지 않기', '난방 바람 맞으며 그대로 두기'],
    tip: '건조한 실내에선 앰플 뒤 크림을 꼭 덮어 주세요.',
    am: ['수분 앰플', '보습 크림'], pm: ['수분 앰플', '보습 크림']
  },
  {
    id: 'hyd-propanediol', name: '프로판다이올 산뜻 보습', short: '프로판다이올', badge: '수분 케어 성분', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'propanediol', act: 'propanediol',
    shopIds: ['propanediol'],
    ing: '프로판다이올', ingNote: '보습제 겸 용매 · 발림성 & 전달력 개선',
    prod: '닥터지 더모이스처 배리어디 인텐스 크림', dose: '하루 2번',
    how: ['산뜻하게 얇게 펴 바르기', '끈적이면 볼부터 먼저 바르기'],
    bans: ['끈적임 싫어 보습을 건너뛰기', '여러 제품을 한 번에 겹쳐 바르기'],
    tip: '끈적임이 싫으면 크림을 볼에만 얇게 펴 발라 보세요.',
    am: ['수분 크림'], pm: ['수분 크림']
  },
  {
    id: 'hyd-butyleneglycol', name: '부틸렌글라이콜 토너', short: '부틸렌글라이콜', badge: '수분 케어 성분', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'butyleneglycol', act: 'butyleneglycol',
    shopIds: ['butylene-glycol'],
    ing: '부틸렌글라이콜', ingNote: '촉촉한 사용감 · 원료 용해·분산',
    prod: '라운드랩 독도 토너', dose: '하루 2번',
    how: ['세안 후 토너를 손으로 눌러 바르기', '흡수되면 보습 크림으로 덮기'],
    bans: ['토너만 바르고 보습을 생략하기', '화장솜으로 문질러 닦아내기'],
    tip: '결을 정돈할 땐 문지르지 말고 손으로 눌러 흡수시키세요.',
    am: ['토너', '보습 크림'], pm: ['토너', '보습 크림']
  }
  ,
  /* ---- 2026-12-08 장벽·유분 보호 성분 9종 (Q2-BR → 결과) ----
     성분표 PART 2(BARRIER)의 9종과 같은 성분입니다. 설명·추천 피부·궁합·주의는
     barId 로 BARRIER에서 그대로 끌어와 카드와 성분표가 같은 말을 하게 했습니다. */
  {
    id: 'barrier-ceramide', name: '세라마이드 장벽 복구', short: '세라마이드', badge: '장벽·유분 보호 성분', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'ceramide', act: 'barrier',
    shopIds: ['ceramide'],
    ing: '세라마이드', ingNote: '각질층 지질 채움 · 무너진 장벽 복구',
    prod: '일리윤 세라마이드 아토 집중크림', dose: '하루 2번 · 세안 후 3분',
    how: ['세안 후 3분 안에 얇게 펴 바르기', '건조한 부위엔 한 번 더 덧바르기'],
    bans: ['각질 제거와 같은 날 겹쳐 바르기', '향 강한 제품과 같이 쓰기'],
    tip: '장벽이 무너졌을 땐 레티놀·각질 제거를 먼저 멈추세요.',
    am: ['세라마이드 크림'], pm: ['세라마이드 크림']
  },
  {
    id: 'barrier-cholesterol', name: '콜레스테롤 지질 균형', short: '콜레스테롤', badge: '장벽·유분 보호 성분', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'cholesterol', act: 'barrier',
    shopIds: ['cholesterol'],
    ing: '콜레스테롤', ingNote: '장벽 3대 지질 축 · 보호막 탄력 보완',
    prod: '원픽플렉스 세지콜 지질 원액', dose: '하루 2번 · 크림 전 단계',
    how: ['세라마이드 제품과 겹쳐 얇게 바르기', '크림 바르기 전에 2~3방울 펴기'],
    bans: ['지질 원액만 바르고 크림 생략하기', '여러 지질 제품을 한 번에 겹치기'],
    tip: '세라마이드·지방산과 3:1:1 균형으로 같이 쓰면 좋아요.',
    am: ['지질 원액', '보습 크림'], pm: ['지질 원액', '보습 크림']
  },
  {
    id: 'barrier-fattyacids', name: '지방산 결 유연화', short: '지방산', badge: '장벽·유분 보호 성분', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'fattyacids', act: 'barrier',
    shopIds: ['fatty-acids'],
    ing: '지방산(리놀레산)', ingNote: '지질 구조 구성 · 거친 피부 결 유연화',
    prod: '아로마티카 유기농 로즈힙 오일', dose: '밤에 2~3방울',
    how: ['크림에 1~2방울 섞어 펴 바르기', '거친 볼·입가에만 얇게 바르기'],
    bans: ['오일을 얼굴 전체에 듬뿍 바르기', '개봉 6개월 넘긴 오일 쓰기'],
    tip: '오일은 개봉 후 6개월 안에, 산패하면 바로 버리세요.',
    am: ['보습 크림'], pm: ['오일 1방울 + 크림']
  },
  {
    id: 'barrier-squalane', name: '스쿠알란 가벼운 유분막', short: '스쿠알란', badge: '장벽·유분 보호 성분', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'squalane', act: 'barrier',
    shopIds: ['squalane'],
    ing: '스쿠알란', ingNote: '가벼운 유분막 · 끈적임 적은 에몰리언트',
    prod: '에스네이처 아쿠아 스쿠알란 세럼', dose: '하루 2번',
    how: ['수분 세럼 뒤에 얇게 펴 바르기', '번들거리면 T존은 생략하기'],
    bans: ['끈적임 싫어 유분 단계 건너뛰기', '오일을 여러 겹 겹쳐 바르기'],
    tip: '수분 세럼 위에 얇게 덮으면 끈적임 없이 유분막이 생겨요.',
    am: ['수분 세럼', '스쿠알란'], pm: ['수분 세럼', '스쿠알란', '보습 크림']
  },
  {
    id: 'barrier-shea', name: '시어버터 극건조 보습막', short: '시어버터', badge: '장벽·유분 보호 성분', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'shea', act: 'barrier',
    shopIds: ['shea-butter'],
    ing: '시어버터', ingNote: '풍부한 식물성 유분 · 극건조 보습막',
    prod: '더바디샵 시어 바디 버터', dose: '하루 2번 · 팔다리',
    how: ['샤워 후 3분 안에 두껍게 바르기', '얼굴엔 손끝에 남은 양만 바르기'],
    bans: ['얼굴에 두껍게 바르고 자기', '등드름 부위에 듬뿍 바르기'],
    tip: '얼굴에 쓰면 볼만 소량, 팔다리는 넉넉히 발라도 좋아요.',
    am: ['보습 로션'], pm: ['시어버터 버터']
  },
  {
    id: 'barrier-phytosphingosine', name: '피토스핑고신 장벽 케어', short: '피토스핑고신', badge: '장벽·유분 보호 성분', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'phytosphingosine', act: 'barrier',
    shopIds: ['phytosphingosine'],
    ing: '피토스핑고신', ingNote: '세라마이드 전구 지질 · 장벽 & 컨디션 케어',
    prod: '셀퓨전씨 약산성 패리어 크림', dose: '하루 2번',
    how: ['세안 후 마르기 전에 얇게 바르기', '예민한 볼부터 먼저 펴 바르기'],
    bans: ['따가운데 각질 제거까지 겹치기', '새 제품을 같은 주에 둘 쓰기'],
    tip: '붉은기가 3일 넘게 번지면 진료를 먼저 받으세요.',
    am: ['장벽 크림'], pm: ['장벽 크림']
  },
  {
    id: 'barrier-petrolatum', name: '페트롤라툼 밀폐 보호', short: '페트롤라툼', badge: '장벽·유분 보호 성분', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'petrolatum', act: 'occlusive',
    shopIds: ['vaseline'],
    ing: '페트롤라툼(바셀린)', ingNote: '강력한 밀폐 보호막 · 수분 손실 차단',
    prod: '바세린 프로텍팅 젤리 멀티밤', dose: '갈라진 곳에 하루 2번',
    how: ['보습 크림 위에 얇게 덮어 주기', '갈라진 곳엔 두껍게 바르기'],
    bans: ['얼굴 전체에 두껍게 바르기', '여드름·뾰루지 위에 덮기'],
    tip: '얼굴 전체엔 얇게, 갈라진 부위에만 두껍게 바르세요.',
    am: ['보습 크림'], pm: ['보습 크림', '바셀린']
  },
  {
    id: 'barrier-mineraloil', name: '미네랄오일 순한 오일막', short: '미네랄오일', badge: '장벽·유분 보호 성분', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'mineraloil', act: 'occlusive',
    shopIds: ['mineral-oil'],
    ing: '미네랄오일', ingNote: '안정적인 오일 보호막 · 정제 유분 보습',
    prod: '존슨즈베이비 오일', dose: '하루 1~2번',
    how: ['물기 있는 피부에 손으로 펴 바르기', '샤워 후 마른 곳부터 얇게'],
    bans: ['얼굴에 다량 발라 번들거리게', '향료 센 오일을 예민한 얼굴에'],
    tip: '향이 부담되면 무향 베이비 오일로 바꿔 보세요.',
    am: ['보습 로션'], pm: ['베이비 오일']
  },
  {
    id: 'barrier-dimethicone', name: '디메치콘 매끈 보호막', short: '디메치콘', badge: '장벽·유분 보호 성분', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'dimethicone', act: 'barrier',
    shopIds: ['dimethicone'],
    ing: '디메치콘', ingNote: '매끄러운 실리콘 보호막 · 발림성 & 피부결',
    prod: '피지오겔 데일리 모이스쳐 테라피 크림', dose: '하루 2번',
    how: ['세안 후 얇게 펴 발라 흡수시키기', '화장 전엔 결을 따라 펴 바르기'],
    bans: ['실리콘 제품 위에 산 성분 겹치기', '씻지 않고 하루 넘게 두기'],
    tip: '실리콘 막은 얇게, 밤엔 미온수로 깨끗이 씻어내세요.',
    am: ['보습 크림'], pm: ['보습 크림']
  }
  ,
  /* ---- 2026-12-08 미백·색소침착 관리 성분 9종 (Q2-BRI → 결과) ----
     성분표 PART 3(BRIGHT)의 9종과 같은 성분입니다. 설명·추천 피부·궁합·주의는
     briId 로 BRIGHT에서 그대로 끌어와 카드와 성분표가 같은 말을 하게 했습니다. */
  {
    id: 'bright-vitaminc', name: '비타민 C 항산화 미백', short: '비타민C', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'vitaminc', act: 'vitaminc',
    shopIds: ['vitaminc'],
    ing: '비타민C', ingNote: '강력 항산화 · 멜라닌 억제 & 피부톤',
    prod: '코스알엑스 비타민C 23 세럼', dose: '아침 · 2~3방울',
    how: ['세안 후 마른 피부에 2~3방울', '바른 뒤 선크림을 꼭 덮기'],
    bans: ['비타민C 위에 각질 제거 겹치기', '빛에 오래 둔 제품 쓰기'],
    tip: '아침 비타민C는 선크림과 같이 써야 자국이 안 생겨요.',
    am: ['비타민C 세럼', '보습 크림'], pm: ['보습 크림']
  },
  {
    id: 'bright-niacinamide', name: '나이아신아마이드 잡티·피지', short: '나이아신아마이드', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'niacinamide', act: 'niacinamide',
    shopIds: ['niacinamide'],
    ing: '나이아신아마이드', ingNote: '멜라닌 이동 억제 · 피지 & 장벽 멀티 케어',
    prod: '디오디너리 나이아신아마이드 10%', dose: '하루 2번',
    how: ['볼·이마에 얇게 펴 바르기', '처음엔 하루 1번 소량부터'],
    bans: ['고농도 제품을 여러 개 겹치기', '따가운데 각질 제거까지 하기'],
    tip: '10%가 따가우면 5% 제품부터 시작하세요.',
    am: ['나이아신아마이드 세럼', '보습 크림'], pm: ['나이아신아마이드 세럼', '보습 크림']
  },
  {
    id: 'bright-arbutin', name: '알파알부틴 잡티 집중', short: '알파알부틴', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'arbutin', act: 'niacinamide',
    shopIds: ['alpha-arbutin'],
    ing: '알파알부틴', ingNote: '티로시나아제 억제 · 잡티 & 기미 집중',
    prod: '코스알엑스 알파 알부틴 2 세럼', dose: '하루 2번 · 잡티에만',
    how: ['잡티·기미 부위에 얇게 바르기', '낮에는 선크림으로 마무리'],
    bans: ['잡티 부위를 문질러 바르기', '낮에만 바르고 선크림 생략하기'],
    tip: '색소는 자외선에 되돌아가요. 선크림이 절반이에요.',
    am: ['알부틴 세럼', '보습 크림'], pm: ['알부틴 세럼', '보습 크림']
  },
  {
    id: 'bright-tranexamic', name: '트라넥사믹애씨드 기미·자국', short: '트라넥사믹애씨드', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'tranexamic', act: 'niacinamide',
    shopIds: ['tranexamic'],
    ing: '트라넥사믹애씨드', ingNote: '염증 신호 차단 · 기미 & 자국 케어',
    prod: '코스드바하 TT 트라넥삼산 10% 앰플', dose: '하루 2번',
    how: ['기미·자국 부위에 얇게 펴기', '붉은기가 있으면 양을 줄이기'],
    bans: ['자극 있는 부위에 겹쳐 바르기', '앰플만 바르고 보습 생략하기'],
    tip: '기미는 최소 8주는 꾸준히 발라야 보여요.',
    am: ['토닝 앰플', '보습 크림'], pm: ['토닝 앰플', '보습 크림']
  },
  {
    id: 'bright-azelaic', name: '아젤라익애씨드 여드름 자국', short: '아젤라익애씨드', badge: '미백·색소침착 성분', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'azelaic', act: 'azelaic',
    shopIds: ['azelaic'],
    ing: '아젤라익애씨드', ingNote: '각질 정상화 & 항염 · 여드름 붉은 자국',
    prod: '함익병 아제라인산 크림', dose: '하루 1~2번',
    how: ['자국 부위에 얇게만 바르기', '처음엔 이틀에 1번부터'],
    bans: ['따가울 때 양을 늘리기', 'AHA·BHA와 같은 날 겹치기'],
    tip: '따가우면 보습제를 먼저 바르고 그 위에 얇게요.',
    am: ['보습 크림'], pm: ['아젤라산 크림', '보습 크림']
  },
  {
    id: 'bright-kojic', name: '코직애씨드 톤 개선', short: '코직애씨드', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'kojic', act: 'niacinamide',
    shopIds: ['kojic-acid'],
    ing: '코직애씨드', ingNote: '멜라닌 효소 억제 · 칙칙한 피부톤 개선',
    prod: '메디큐브 코직애씨드 터메릭 세럼', dose: '하루 1~2번',
    how: ['칙칙한 볼·이마에 얇게 바르기', '낮에는 선크림을 꼭 덧바르기'],
    bans: ['민감한 날에도 그대로 바르기', '각질 제거와 같은 날 겹치기'],
    tip: '민감한 피부는 하루 1번부터 시작하세요.',
    am: ['톤 세럼', '보습 크림'], pm: ['톤 세럼', '보습 크림']
  },
  {
    id: 'bright-glutathione', name: '글루타티온 톤 케어', short: '글루타티온', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'glutathione', act: 'niacinamide',
    shopIds: ['glutathione'],
    ing: '글루타티온', ingNote: '체내 항산화 물질 · 산화 스트레스 방어',
    prod: '넘버즈인 5번 글루타치온C 앰플', dose: '하루 2번',
    how: ['세안 후 얼굴 전체에 얇게', '위에 보습 크림으로 덮어 두기'],
    bans: ['앰플만 바르고 보습 생략하기', '밤늦게 자며 항산화만 믿기'],
    tip: '잠과 자외선 차단이 같이 가야 톤이 맑아져요.',
    am: ['글루타티온 앰플', '보습 크림'], pm: ['글루타티온 앰플', '보습 크림']
  },
  {
    id: 'bright-bisabolol', name: '알파비사보롤 진정 톤 케어', short: '비사보롤', badge: '미백·색소침착 성분', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'bisabolol', act: 'soothing',
    shopIds: [],
    ing: '알파비사보롤', ingNote: '카모마일 유래 진정 · 민감 피부 톤 케어',
    prod: '비사보롤 함유 진정 크림', dose: '하루 2번',
    how: ['예민한 부위에 얇게 펴 바르기', '새 제품은 3일에 하나만'],
    bans: ['향 강한 제품과 같이 쓰기', '따가운데 각질 제거 겹치기'],
    tip: '비사보롤은 원료로 유통돼요. 전성분에 든 진정 크림을 고르세요.',
    am: ['진정 크림'], pm: ['진정 크림']
  },
  {
    id: 'bright-butylresorcinol', name: '4-부틸레조시놀 색소 집중', short: '4-부틸레조시놀', badge: '미백·색소침착 성분', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'butylresorcinol', act: 'soothing',
    shopIds: [],
    ing: '4-부틸레조시놀', ingNote: '고효율 효소 억제 · 짙은 기미 & 색소',
    prod: '색소침착 기능성 크림', dose: '국소에 하루 1번',
    how: ['짙은 기미·색소에만 소량 바르기', '자극이 생기면 바로 멈추기'],
    bans: ['얼굴 전체에 넓게 바르기', '다른 미백 제품과 겹쳐 바르기'],
    tip: '국소 색소용이에요. 자극이 생기면 진료를 먼저 받으세요.',
    am: ['보습 크림'], pm: ['색소 크림', '보습 크림']
  }
  ,
  /* ---- 2026-12-08 주름 및 탄력 관리 성분 8종 (Q2-WR → 결과, 전체 28~35번) ----
     성분표 PART 4(WRINKLE)의 8종과 같은 성분입니다. 설명·추천 피부·궁합·주의는
     wrId 로 WRINKLE에서 그대로 끌어와 카드와 성분표가 같은 말을 하게 했습니다. */
  {
    id: 'wr-retinol', name: '레티놀 주름·턴오버', short: '레티놀', badge: '주름·탄력 성분', status: 'sensitive', kind: 'wr', cat: 'wrinkle',
    wrId: 'retinol', act: 'bakuchiol',
    shopIds: ['retinol'],
    ing: '레티놀', ingNote: '비타민 A 유도체 · 턴오버 & 주름·피부결',
    prod: '디오디너리 레티놀 0.3% 에멀전', dose: '밤 · 주 2~3회',
    how: ['세안 후 보습제를 먼저 얇게 바르기', '그 위에 콩알만큼만 올려 펴기'],
    bans: ['AHA·BHA와 같은 날 겹치기', '낮에 바르고 그대로 외출하기'],
    tip: '따갑거나 벗겨지면 일주일 쉬고 다시 주 2회부터 시작하세요.',
    am: ['보습 크림'], pm: ['레티놀 앰플', '보습 크림']
  },
  {
    id: 'wr-retinal', name: '레티날 빠른 주름 케어', short: '레티날', badge: '주름·탄력 성분', status: 'sensitive', kind: 'wr', cat: 'wrinkle',
    wrId: 'retinal', act: 'bakuchiol',
    shopIds: ['retinal'],
    ing: '레티날', ingNote: '활성형 직전 비타민 A · 빠른 주름·광노화 케어',
    prod: '더마팩토리 레티날 시카 앰플', dose: '밤 · 주 1~2회',
    how: ['세안 후 완전히 마르면 소량만 바르기', '위에 보습 크림을 두껍게 덮기'],
    bans: ['첫날부터 매일 바르기', '각질 제거와 같은 날 쓰기'],
    tip: '레티놀보다 빨리 오르는 만큼 주 1~2회로 시작하세요.',
    am: ['보습 크림'], pm: ['레티날 앰플', '보습 크림']
  },
  {
    id: 'wr-retinylp', name: '레티닐팔미테이트 초기 케어', short: '레티닐팔미테이트', badge: '주름·탄력 성분', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'retinylp', act: 'bakuchiol',
    shopIds: [],
    ing: '레티닐팔미테이트', ingNote: '순한 비타민 A 계열 · 초기 안티에이징',
    prod: '레티닐팔미테이트 함유 안티에이징 크림', dose: '하루 1~2번',
    how: ['얼굴 전체에 얇게 펴 바르기', '눈가·입가는 한 번 더 덧바르기'],
    bans: ['고농도 레티놀 제품과 겹치기', '낮에 바르고 선크림 생략하기'],
    tip: '레티닐팔미테이트는 단독 원료로도 팔려요. 전성분에 든 크림을 고르세요.',
    am: ['안티에이징 크림'], pm: ['안티에이징 크림']
  },
  {
    id: 'wr-peptide', name: '펩타이드 탄력 케어', short: '펩타이드', badge: '주름·탄력 성분', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'peptide', act: 'barrier',
    shopIds: ['peptide'],
    ing: '펩타이드', ingNote: '아미노산 단백질 조각 · 탄력 & 컨디션',
    prod: '코스알엑스 더 6 펩타이드 세럼', dose: '하루 2번 · 3~4방울',
    how: ['세안 후 얼굴 전체에 3~4방울', '볼·팔자 부위는 한 번 더'],
    bans: ['세럼만 바르고 보습 생략하기', '여러 펩타이드 제품 겹쳐 바르기'],
    tip: '펩타이드는 꾸준히 발라야 보여요. 8주는 이어서 써 보세요.',
    am: ['펩타이드 세럼', '보습 크림'], pm: ['펩타이드 세럼', '보습 크림']
  },
  {
    id: 'wr-adenosine', name: '아데노신 주름 기능성', short: '아데노신', badge: '주름·탄력 성분', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'adenosine', act: 'barrier',
    shopIds: ['adenosine'],
    ing: '아데노신', ingNote: '주름 개선 기능성 고시 · 세포 신호 전달',
    prod: 'APLB 아데노신 비타민C 앰플 세럼', dose: '하루 1~2번',
    how: ['눈가·입가 주름에 얇게 펴기', '위에 보습 크림으로 덮기'],
    bans: ['기능성 표시 없는 제품과 헷갈리기', '각질 제거와 같은 날 겹치기'],
    tip: '아데노신은 국내 주름 개선 기능성 고시 성분이에요.',
    am: ['아데노신 세럼', '보습 크림'], pm: ['아데노신 세럼', '보습 크림']
  },
  {
    id: 'wr-bakuchiol', name: '바쿠치올 순한 탄력 케어', short: '바쿠치올', badge: '주름·탄력 성분', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'bakuchiol', act: 'bakuchiol',
    shopIds: ['bakuchiol-b5'],
    ing: '바쿠치올', ingNote: '식물 유래 레티놀 대안 · 탄력·피부결',
    prod: '더마팩토리 바쿠치올 5% 앰플', dose: '밤 · 하루 1번',
    how: ['세안 후 얼굴 전체에 얇게', '흡수되면 보습 크림으로 덮기'],
    bans: ['레티놀과 같은 날 같이 바르기', 'AHA·BHA와 겹쳐 바르기'],
    tip: '레티놀이 따가웠다면 바쿠치올부터 시작해 보세요.',
    am: ['보습 크림'], pm: ['바쿠치올 앰플', '보습 크림']
  },
  {
    id: 'wr-vitamine', name: '비타민 E 항산화 보호', short: '비타민 E', badge: '주름·탄력 성분', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'vitamine', act: 'barrier',
    shopIds: ['vitamin-e'],
    ing: '비타민 E', ingNote: '지용성 항산화 · 지질 산화 억제 & 보호',
    prod: '텐제로 토코페롤 비타민E 앰플', dose: '하루 1~2번 · 소량',
    how: ['건조한 볼·입가에 1~2방울', '비타민C 세럼 뒤에 얹어 주기'],
    bans: ['오일을 얼굴 전체에 두껍게 바르기', '트러블 부위에 넉넉히 바르기'],
    tip: '지용성이라 마지막 단계에 소량만 얇게 펴세요.',
    am: ['비타민C 세럼', '보습 크림'], pm: ['비타민E 오일', '보습 크림']
  },
  {
    id: 'wr-ferulic', name: '페룰릭애씨드 항산화 시너지', short: '페룰릭애씨드', badge: '주름·탄력 성분', status: 'sensitive', kind: 'wr', cat: 'wrinkle',
    wrId: 'ferulic', act: 'vitaminc',
    shopIds: ['ferulic'],
    ing: '페룰릭애씨드', ingNote: '식물성 항산화 · 비타민 C·E 시너지',
    prod: '더마팩토리 퓨어 비타민 C E 페룰릭 앰플', dose: '아침 · 2~3방울',
    how: ['세안 후 마른 피부에 2~3방울', '바른 뒤 선크림을 꼭 덮기'],
    bans: ['각질 제거와 같은 날 겹치기', '빛에 오래 둔 앰플 쓰기'],
    tip: '페룰릭은 비타민C·E와 같이 쓸 때 항산화가 오래가요.',
    am: ['페룰릭 앰플', '보습 크림'], pm: ['보습 크림']
  },
  /* ---- 2026-12-08 각질 및 모공 관리 성분 6종 (Q2-EX → 결과, 전체 36~41번) ---- */
  {
    id: 'ex-salicylic', name: '살리실릭애씨드 모공 피지', short: '살리실릭애씨드', badge: '각질·모공 성분', status: 'sensitive', kind: 'ex', cat: 'pore',
    exId: 'salicylic', act: 'bha',
    shopIds: ['bha'],
    ing: '살리실릭애씨드', ingNote: '지용성 BHA · 모공 속 피지 & 블랙헤드',
    prod: '폴라초이스 스킨 퍼펙팅 바하 리퀴드', dose: '저녁 · 주 2~3회',
    how: ['화장솜에 적셔 T존만 닦아내기', '흡수되면 보습 크림으로 덮기'],
    bans: ['매일 얼굴 전체에 닦아내기', '낮에 바르고 선크림 생략하기'],
    tip: 'BHA는 저녁에 주 2~3회부터. 다음 날 선크림이 필수예요.',
    am: ['보습 크림'], pm: ['BHA 토너', '보습 크림']
  },
  {
    id: 'ex-glycolic', name: '글라이콜릭애씨드 각질 결', short: '글라이콜릭애씨드', badge: '각질·모공 성분', status: 'sensitive', kind: 'ex', cat: 'pore',
    exId: 'glycolic', act: 'aha',
    shopIds: ['aha-toner'],
    ing: '글라이콜릭애씨드', ingNote: '저분자 수용성 AHA · 묵은 각질 & 피부결',
    prod: '디오디너리 글리코릭 애시드 7% 토너', dose: '밤 · 주 2회',
    how: ['저녁 세안 후 화장솜으로 얇게', '다음 날 아침 선크림 두껍게'],
    bans: ['레티놀·바쿠치올과 같은 날 쓰기', '각질을 손으로 벗기기'],
    tip: '분자가 작아 빠르게 작용해요. 주 2회를 넘기지 마세요.',
    am: ['보습 크림', '선크림'], pm: ['AHA 토너', '보습 크림']
  },
  {
    id: 'ex-lactic', name: '락틱애씨드 보습 각질', short: '락틱애씨드', badge: '각질·모공 성분', status: 'ok', kind: 'ex', cat: 'pore',
    exId: 'lactic', act: 'aha',
    shopIds: ['lactic'],
    ing: '락틱애씨드', ingNote: '보습 겸용 AHA · 부드러운 각질 정돈',
    prod: '디오디너리 랙틱 애시드 5% + HA 세럼', dose: '밤 · 주 2~3회',
    how: ['저녁에 볼·이마에 2~3방울', '위에 보습 크림을 두껍게'],
    bans: ['건조한 날에도 그대로 바르기', '같은 날 다른 AHA와 겹치기'],
    tip: '보습을 같이 주는 AHA라 건성 피부에 잘 맞아요.',
    am: ['보습 크림'], pm: ['락틱 세럼', '보습 크림']
  },
  {
    id: 'ex-mandelic', name: '만델릭애씨드 완만 각질', short: '만델릭애씨드', badge: '각질·모공 성분', status: 'ok', kind: 'ex', cat: 'pore',
    exId: 'mandelic', act: 'aha',
    shopIds: ['mandelic'],
    ing: '만델릭애씨드', ingNote: '큰 분자 AHA · 완만한 각질 & 피부결',
    prod: '디오디너리 만델릭 애시드 10% HA 세럼', dose: '밤 · 주 1~2회',
    how: ['저녁에 얇게 펴 바르기', '처음엔 주 1회로 시작하기'],
    bans: ['매일 바르기', 'AHA·BHA 제품과 같은 날 겹치기'],
    tip: '분자가 커서 천천히 작용해요. 주 1회부터 늘려 보세요.',
    am: ['보습 크림'], pm: ['만델릭 세럼', '보습 크림']
  },
  {
    id: 'ex-pha', name: 'PHA 순한 각질 케어', short: 'PHA', badge: '각질·모공 성분', status: 'ok', kind: 'ex', cat: 'pore',
    exId: 'pha', act: 'pha',
    shopIds: ['pha-toner'],
    ing: 'PHA', ingNote: '수분 유지 각질 케어 · 민감성 AHA 대안',
    prod: '이니스프리 화산송이 PHA 토너', dose: '하루 1~2번',
    how: ['세안 후 화장솜으로 결대로', '흡수되면 보습 크림으로 덮기'],
    bans: ['AHA·BHA와 같은 날 겹치기', '따가운데 양을 늘리기'],
    tip: 'AHA가 따가웠다면 PHA부터 시작해 보세요.',
    am: ['PHA 토너', '보습 크림'], pm: ['PHA 토너', '보습 크림']
  },
  {
    id: 'ex-lha', name: 'LHA 모공 주변 각질', short: 'LHA', badge: '각질·모공 성분', status: 'sensitive', kind: 'ex', cat: 'pore',
    exId: 'lha', act: 'bha',
    shopIds: ['lha-pad'],
    ing: 'LHA', ingNote: '살리실산 유래 지용성 · 모공 주변 각질',
    prod: '아비브 그린 LHA 모공 패드', dose: '저녁 · 주 2~3회',
    how: ['패드로 코·T존만 부드럽게', '문지르지 말고 눌러 닦기'],
    bans: ['볼 전체를 문질러 닦기', '각질 제품과 같은 날 겹치기'],
    tip: 'LHA는 살리실산 계열이에요. BHA와 같은 날 겹치지 마세요.',
    am: ['보습 크림'], pm: ['LHA 패드', '보습 크림']
  },
  /* ---- 2026-12-08 진정 및 민감성 피부 관리 성분 9종 (Q2-SO → 결과, 전체 42~50번) ---- */
  {
    id: 'so-centella', name: '병풀추출물 진정·장벽', short: '병풀추출물', badge: '진정·민감 성분', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'centella', act: 'soothing',
    shopIds: ['madecassoside'],
    ing: '병풀추출물', ingNote: '대표 진정 원료 · 컨디션 회복 & 장벽',
    prod: '센텔리안24 타임리버스 제로 마데카 크림', dose: '하루 2번',
    how: ['붉은 부위에 얇게 펴 바르기', '따가우면 냉장 보관해 바르기'],
    bans: ['향료 강한 제품과 같이 쓰기', '진정만 믿고 각질 제거하기'],
    tip: '붉은기가 3일 넘게 번지면 진료를 먼저 받으세요.',
    am: ['시카 크림'], pm: ['시카 크림']
  },
  {
    id: 'so-madecassoside', name: '마데카소사이드 자극 진정', short: '마데카소사이드', badge: '진정·민감 성분', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'madecassoside', act: 'soothing',
    shopIds: ['madecassoside'],
    ing: '마데카소사이드', ingNote: '병풀 핵심 성분 · 자극 진정 & 보호',
    prod: '센텔리안24 타임리버스 제로 마데카 크림', dose: '하루 2번',
    how: ['자극받은 부위에 먼저 바르기', '그 위에 보습 크림으로 덮기'],
    bans: ['새 제품을 같은 주에 둘 쓰기', '따가운데 문질러 바르기'],
    tip: '시카 제품은 전성분에 마데카소사이드가 있는지 보세요.',
    am: ['시카 크림'], pm: ['시카 크림']
  },
  {
    id: 'so-asiaticoside', name: '아시아티코사이드 회복 케어', short: '아시아티코사이드', badge: '진정·민감 성분', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'asiaticoside', act: 'soothing',
    shopIds: [],
    ing: '아시아티코사이드', ingNote: '병풀 유효 성분 · 회복 & 피부 컨디션',
    prod: '시카(병풀) 진정 크림', dose: '하루 2번',
    how: ['민감한 부위에 얇게 펴기', '흡수되면 한 번 더 덧바르기'],
    bans: ['원료 파우더를 얼굴에 바로 쓰기', '피부가 예민할 때 각질 제거하기'],
    tip: '아시아티코사이드는 원료로 많이 유통돼요. 시카 크림의 전성분에서 확인하세요.',
    am: ['시카 크림'], pm: ['시카 크림']
  },
  {
    id: 'so-allantoin', name: '알란토인 진정·보호', short: '알란토인', badge: '진정·민감 성분', status: 'ok', kind: 'so', cat: 'sensitive',
    soId: 'allantoin', act: 'soothing',
    shopIds: ['allantoin'],
    ing: '알란토인', ingNote: '피부 보호 & 진정 · 건조·자극 완화',
    prod: '엘릭서랩 엑소 베리어 진정 크림', dose: '하루 2번',
    how: ['건조하고 자극받은 부위에 바르기', '벗겨진 곳엔 얇게 여러 번'],
    bans: ['열린 상처에 두껍게 덮기', '향료 있는 제품과 겹쳐 쓰기'],
    tip: '알란토인은 진정 크림·연고에 널리 들어가는 성분이에요.',
    am: ['진정 크림'], pm: ['진정 크림']
  },
  {
    id: 'so-greentea', name: '녹차추출물 항산화 진정', short: '녹차추출물', badge: '진정·민감 성분', status: 'ok', kind: 'so', cat: 'sensitive',
    soId: 'greentea', act: 'soothing',
    shopIds: ['green-tea'],
    ing: '녹차추출물', ingNote: '카테킨 폴리페놀 · 항산화·진정·피지',
    prod: '이니스프리 그린티 씨드 히알루론산 세럼', dose: '하루 2번',
    how: ['세안 후 얼굴 전체에 얇게', '피지 많은 T존은 양을 줄이기'],
    bans: ['녹차 원료 가루를 그대로 얼굴에 쓰기', '진정만 믿고 트러블을 짜기'],
    tip: '녹차는 진정과 피지 컨디션을 같이 챙길 때 좋아요.',
    am: ['녹차 세럼', '보습 크림'], pm: ['녹차 세럼', '보습 크림']
  },
  {
    id: 'so-oatmeal', name: '오트밀 극건조·가려움', short: '오트밀', badge: '진정·민감 성분', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'oatmeal', act: 'soothing',
    shopIds: ['oatmeal'],
    ing: '오트밀', ingNote: '미세 귀리 보호막 · 극건조·가려움 완화',
    prod: '아비노 스킨 릴리프 로션', dose: '하루 2~3번',
    how: ['샤워 후 3분 안에 두껍게', '가려운 부위엔 덧발라 주기'],
    bans: ['향료 있는 로션으로 대신하기', '긁은 자리를 문지르기'],
    tip: '콜로이달 오트밀은 향료 없는 제품으로 골라 주세요.',
    am: ['오트밀 로션'], pm: ['오트밀 로션']
  },
  {
    id: 'so-aloe', name: '알로에베라 열감·수분 진정', short: '알로에베라', badge: '진정·민감 성분', status: 'ok', kind: 'so', cat: 'sensitive',
    soId: 'aloe', act: 'soothing',
    shopIds: ['aloe'],
    ing: '알로에베라', ingNote: '다당류 수분 공급 · 열감·건조 진정',
    prod: '아로마티카 수딩 알로에 베라 젤', dose: '필요할 때 얇게',
    how: ['열 오른 부위에 얇게 펴기', '흡수되면 보습 크림으로 덮기'],
    bans: ['젤만 바르고 마르게 두기', '알코올 많은 젤 쓰기'],
    tip: '젤은 수분만 주니 위에 크림을 꼭 덮어 주세요.',
    am: ['수분 젤', '보습 크림'], pm: ['수분 젤', '보습 크림']
  },
  {
    id: 'so-licorice', name: '감초추출물 붉은 톤 진정', short: '감초추출물', badge: '진정·민감 성분', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'licorice', act: 'soothing',
    shopIds: ['licorice'],
    ing: '감초추출물', ingNote: '진정 + 멜라닌 억제 · 붉은 톤 케어',
    prod: '잇츠스킨 감초수딩 히알루론 앰플', dose: '하루 2번',
    how: ['붉은 볼·자국 부위에 얇게', '낮에는 선크림까지 챙기기'],
    bans: ['자극 있는 부위에 겹쳐 바르기', '색소 부위를 문질러 바르기'],
    tip: '붉은 톤과 자국을 같이 볼 때 좋아요. 선크림이 절반이에요.',
    am: ['감초 앰플', '보습 크림'], pm: ['감초 앰플', '보습 크림']
  },
  {
    id: 'so-bisabolol', name: '비사보롤 붉은 피부 보호', short: '비사보롤', badge: '진정·민감 성분', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'bisabolol', act: 'soothing',
    shopIds: [],
    ing: '비사보롤', ingNote: '카모마일 진정 · 붉은·자극 피부 보호',
    prod: '비사보롤 함유 진정 크림', dose: '하루 2번',
    how: ['붉어지고 자극받은 부위에 얇게', '새 제품은 3일에 하나만'],
    bans: ['향 강한 제품과 같이 쓰기', '따가운데 각질 제거 겹치기'],
    tip: '비사보롤은 원료로 유통돼요. 전성분에 든 진정 크림을 고르세요.',
    am: ['진정 크림'], pm: ['진정 크림']
  },
  /* ---- 2026-12-08 항산화 및 피부 보호 성분 4종 (Q2-AO → 결과, 전체 51~54번) ---- */
  {
    id: 'ao-q10', name: '코엔자임 Q10 노화 방어', short: '코엔자임 Q10', badge: '항산화·보호 성분', status: 'ok', kind: 'ao', cat: 'wrinkle',
    aoId: 'q10', act: 'barrier',
    shopIds: ['coq10'],
    ing: '코엔자임 Q10', ingNote: '세포 에너지·항산화 · 노화·탄력 방어',
    prod: 'APLB 코엔자임Q10 레티놀 앰플 세럼', dose: '하루 1~2번',
    how: ['세안 후 얼굴 전체에 2~3방울', '위에 보습 크림으로 덮기'],
    bans: ['레티놀 제품과 같은 날 겹치기', '앰플만 바르고 마르게 두기'],
    tip: 'Q10은 항산화와 탄력 관리를 같이 볼 때 좋아요.',
    am: ['Q10 세럼', '보습 크림'], pm: ['Q10 세럼', '보습 크림']
  },
  {
    id: 'ao-resveratrol', name: '레스베라트롤 산화 방어', short: '레스베라트롤', badge: '항산화·보호 성분', status: 'sensitive', kind: 'ao', cat: 'wrinkle',
    aoId: 'resveratrol', act: 'barrier',
    shopIds: ['resveratrol'],
    ing: '레스베라트롤', ingNote: '포도 폴리페놀 · 산화 스트레스 방어',
    prod: '디오디너리 레스베라트롤 3% 세럼', dose: '밤 · 2~3방울',
    how: ['저녁에 얼굴 전체에 2~3방울', '위에 보습 크림으로 덮기'],
    bans: ['밝은 곳에 두고 오래 쓰기', '비타민C와 같은 날 겹쳐 바르기'],
    tip: '빛과 열에 약해요. 서늘한 곳에 두고 3개월 안에 쓰세요.',
    am: ['보습 크림'], pm: ['레스베라트롤 세럼', '보습 크림']
  },
  {
    id: 'ao-astaxanthin', name: '아스타잔틴 광노화 방어', short: '아스타잔틴', badge: '항산화·보호 성분', status: 'ok', kind: 'ao', cat: 'wrinkle',
    aoId: 'astaxanthin', act: 'barrier',
    shopIds: ['astaxanthin'],
    ing: '아스타잔틴', ingNote: '해양 카로티노이드 · 강력 광노화 방어',
    prod: '성분에디터 액티브 마린 아스타잔틴 캡슐 세럼', dose: '하루 1~2번',
    how: ['아침에 2~3방울 바르기', '바른 뒤 선크림을 꼭 덮기'],
    bans: ['자외선 차단을 아스타잔틴에 맡기기', '색 진한 제품을 흰 옷에 묻히기'],
    tip: '항산화 성분이지 자외선 차단제가 아니에요. 선크림은 따로요.',
    am: ['아스타잔틴 세럼', '보습 크림'], pm: ['보습 크림']
  },
  {
    id: 'ao-catechin', name: '녹차 카테킨 트러블 방어', short: '녹차 카테킨', badge: '항산화·보호 성분', status: 'ok', kind: 'ao', cat: 'wrinkle',
    aoId: 'catechin', act: 'soothing',
    shopIds: ['catechin'],
    ing: '녹차 카테킨', ingNote: '대표 폴리페놀 · 외부 환경·트러블 방어',
    prod: '이즈앤트리 그린티 프레쉬 세럼', dose: '하루 2번',
    how: ['세안 후 얼굴 전체에 얇게', '피지 많은 부위엔 한 번 더'],
    bans: ['트러블을 짜고 그 위에 바르기', '녹차 가루를 그대로 얼굴에 쓰기'],
    tip: '카테킨 함량을 표기한 제품이 관리하기 쉬워요.',
    am: ['녹차 세럼', '보습 크림'], pm: ['녹차 세럼', '보습 크림']
  }
];

/* ---------------- 레드 플래그 — 병원 진료가 먼저인 신호 ----------------
   결과 화면 맨 위에 띄웁니다. 하나만 해당해도 홈케어·연고보다 진료가 먼저입니다. */

var RED_FLAGS = {
  skin: {
    k: 'RED FLAG',
    t: '이럴 땐 연고·홈케어를 멈추고 피부과 진료',
    items: [
      '38도 이상 발열이 나요',
      '붉은기·부종이 빠르게 번져요',
      '심한 통증, 고름·진물이 악화돼요',
      '물집·수포가 생겼어요'
    ],
    sub: '하나만 해당해도 오늘 안에 진료가 먼저예요. 연고는 씻어내고 아무것도 바르지 마세요.'
  },
  eye: {
    k: 'RED FLAG',
    t: '이럴 땐 온찜질을 멈추고 안과 진료',
    items: [
      '눈이 아프고 이물감이 심해요',
      '시력이 흐려지거나 달라 보여요',
      '심한 충혈·분비물(눈곱)이 늘었어요'
    ],
    sub: '하나라도 해당하면 오늘 안에 안과 진료를 받으세요. 렌즈는 빼고 눈을 비비지 마세요.'
  }
};

/* 내 기록 탭의 '오늘 제일 신경 쓰이는 것' 칩 */
var LOG_STATES = ['blackhead', 'red', 'pus', 'nodule', 'mild', 'redness', 'open', 'mark', 'flake-dry', 'dry-watery', 'flush', 'itch-follicle', 'cd-face', 'foll-shave', 'foll-body', 'heat-flush', 'pore-oily', 'comedo-black', 'wrinkle-dry', 'pore-hair', 'scalp-dry', 'scalp-oily', 'kp-rough', 'callus-thick', 'eye-mgd', 'eye-lid'];

function resultById(id) {
  for (var i = 0; i < RESULTS.length; i++) {
    if (RESULTS[i].id === id) return RESULTS[i];
  }
  return null;
}

/* 결과가 건드리는 성분 계열 전체 — 주 성분(act) + 함께 쓰는 계열(acts) */
function actsOf(r) {
  if (!r) return [];
  if (r.acts && r.acts.length) return r.acts.slice();
  return (r.act && r.act !== 'none') ? [r.act] : [];
}

/* 기존 기록(sg_log_*)의 state id도 그대로 찾아진다 */
function stateById(id) {
  return resultById(id);
}

/* ---------------- 홈케어 수칙 (결과 id별 3줄) ----------------
   성분·연고만으로는 안 되는 실전 행동. 앱은 결과 화면과 복합 해결책에 함께 보여 줍니다. */

var HOME = {
  blackhead: ['손으로 짜지 말고 패드로 문지르지 않기', '베개커버를 주 1회 갈기', '클렌징은 30초, 미온수로'],
  red: ['만지지 말고 그대로 두기', '뾰루지엔 생리식염수 팩 5분', '베개커버는 매일 갈기'],
  pus: ['짠 뒤엔 손 씻고 다시 만지지 않기', '베개커버는 매일 갈기', '더 붓거나 열나면 진료'],
  mild: ['토너 패드·밀키 토너·시트팩 피하기', '물기만 살짝 닦고 바로 보습', '새 제품은 3일에 하나만'],
  redness: ['붉은 부위는 문지르지 않기', '낮에는 선크림 SPF30+', '새 제품은 3일에 하나만'],
  open: ['손대지 말고 패치만 붙이기', '진물 차면 패치 바로 교체', '사우나·운동은 하루 쉬기'],
  healed: ['딱지는 떼지 말고 기다리기', '그 부위만 자외선 차단 철저히', '보습제는 하루 2번 얇게'],
  pie: ['낮 선크림, 모자·양산 함께', '자국은 손대지 않기', '새 각질 제품은 추가하지 않기'],
  mark: ['선크림은 실내에서도 바르기', '자외선 강한 11~15시 피하기', '2개월 써도 그대로면 진료'],
  dry: ['보습제는 하루 2~3번 얇게 덧바르기', '각질은 손으로 벗기지 않기', '새 각질 제품은 넣지 않기'],
  burn: ['연고는 씻어내고 아무것도 안 바르기', '생리식염수 냉장 팩으로 진정', '물집이 생기면 진료'],
  urgent: ['미온수로 남은 연고 씻어내기', '긁거나 문지르지 않기', '오늘 안에 피부과 진료'],
  'flake-oil': ['T존은 손으로 짜지 않기', '클렌징 오일 과하게 쓰지 않기', '각질 제거는 주 2~3회까지만'],
  'flake-dry': ['각질은 벗기지 말고 불려서 씻기', '각질 위에 보습제를 덮어 두기', '레티놀·스크럽은 잠시 쉬기'],
  'flake-dull': ['각질 케어는 밤에만 하기', '문지르는 클렌징은 자제', '주 2~3회 넘기지 않기'],
  'dry-watery': ['알코올 토너는 쓰지 않기', '기름진 세안제로 두 번 씻기', '수분 세럼 위에 크림으로 덮기'],
  'dry-tight': ['보습제를 두껍게, 하루 2~3번', '각질은 2주간 건드리지 않기', '목욕은 10분 이내로'],
  'dry-lift': ['밤 11시 전에 자기', '낮 선크림이 주름 예방 1순위', '새 제품은 3일에 하나만'],
  'dry-red': ['향료 없는 제품만 쓰기', '붉어지면 바로 씻어내기', '새 제품은 2주 뒤에 하나씩'],
  flush: ['뜨거운 물·사우나·찜질방 피하기', '술·매운 음식은 잠시 줄이기', '열 오르면 목·손목부터 식히기'],
  barrier: ['레티놀·비타민C·각질 제거 중단', '새 제품은 2주 뒤에 하나씩', '따가우면 미온수로 씻어내기'],
  'itch-follicle': ['토너 패드·밀키 토너·시트팩 피하기', '베개커버를 바꾸고 세탁하기', '가려워도 긁지 말고 보습만'],
  'itch-dry': ['각질 제거·레티놀 잠시 중단', '보습제는 하루 2~3번 두껍게', '긁은 자리는 보습제로 덮기'],
  'itch-contact': ['새 화장품은 바로 중단', '미온수로 부드럽게 씻어내기', '2주간 새 제품 추가하지 않기'],
  'cd-face': ['새것부터 하나씩 빼서 원인 찾기', '씻을 때 문지르지 말고 미온수로', '2주간 새 화장품 사지 않기'],
  'cd-metal': ['시계·벨트·장신구는 그 자리에 두기', '땀나면 바로 닦고 말리기', '같은 금속은 다시 차지 않기'],
  'cd-hand': ['설거지·세탁은 고무장갑 끼고 하기', '손 씻은 뒤 3분 안에 크림 바르기', '향 강한 주방세제는 순한 것으로'],
  'cd-urgent': ['연고는 씻어내고 아무것도 안 바르기', '원인 제품을 봉투에 담아 두기', '오늘 안에 피부과 진료'],
  'foll-shave': ['면도·왁싱은 3~5일 쉬기', '면도기는 매번 새것으로 쓰기', '면도 뒤 알코올·향 제품 금지'],
  'foll-body': ['운동 뒤 30분 안에 씻기', '땀에 젖은 옷은 바로 갈아입기', '때수건 대신 손으로 씻기'],
  'foll-boil': ['손대지 말고 마른 거즈로 덮기', '열감·발열 있으면 오늘 진료', '찜질은 미지근하게 짧게만'],
  'nodule': ['손으로 짜거나 압출하지 않기', '찬 팩은 5분씩만 대기', '진료 때 바른 연고 알려 주기'],
  'heat-sun': ['귀가 후 바로 미지근하게 씻기', '냉장 알로에·수분젤 얇게', '선크림은 2~3시간마다 덧바르기'],
  'heat-flush': ['히터 바람 피하고 실온 20~22도', '술·매운 음식은 잠시 줄이기', '목·손목을 차갑게 해 열 내리기'],
  'heat-inflamed': ['뾰루지는 손대지 않기', '생리식염수 냉장 팩으로 5분', '붓고 열 나면 짜지 말고 진료'],
  'pore-oily': ['손으로 짜서 피지 빼지 않기', 'T존은 세안 30초, 미온수로', '베개커버를 주 1회 갈기'],
  'pore-loose': ['볼 모공은 위로 밀어 바르기', '낮 선크림이 모공 처짐 예방', '새 레티놀은 이틀에 1번부터'],
  'comedo-black': ['코팩·손 압출로 뜯지 않기', 'BHA는 저녁에 주 2~3회만', '코 주변은 세안 30초로 짧게'],
  'comedo-white': ['바늘·손으로 짜지 않기', '따뜻한 물로 1분 불려 씻기', '새 각질 제품은 3일에 하나만'],
  'wrinkle-dry': ['세안 후 3분 안에 보습 먼저', '눈가·입가는 크림 한 번 더', '겨울엔 가습기로 습도 챙기기'],
  'wrinkle-lift': ['볼은 위로, 턱은 아래로 밀기', '밤 11시 전에 자기', '낮 선크림이 주름 예방 1순위'],
  'pore-hair': ['짜거나 쪽집게로 뽑지 않기', '오일 클렌저 1분 유화 후 미온수', '밝은 빛에 비춰 털인지 보기'],
  'pore-hair-shave': ['면도는 같은 방향으로 한 번만', '면도 직후엔 각질 제거 금지', '뽑기·왁싱은 2주 쉬기'],
  'scalp-dry': ['샴푸는 미온수, 1분 안에 헹구기', '두피는 손끝으로만 문지르기', '감은 뒤 두피까지 바로 말리기'],
  'scalp-oily': ['샴푸 거품은 두피에 3~5분 두기', '린스는 모발 끝에만 바르기', '베개커버를 주 1회 갈기'],
  'scalp-bump': ['뾰루지는 짜거나 긁지 않기', '감은 뒤 두피까지 바로 말리기', '모자·헤드셋은 오늘 쉬기'],
  'scalp-folliculitis': ['린스·오일은 두피에 닿지 않게', '베개커버를 주 2회 갈기', '샴푸 후 두피까지 바로 말리기'],
  'kp-rough': ['때수건·거친 스크럽 금지', '샤워 후 3분 안에 바디로션', '오돌토돌 손으로 뜯지 않기'],
  'kp-red': ['뜨거운 물·사우나 피하기', '샤워 후 3분 안에 얇게 바르기', '각질제는 이틀에 1번부터'],
  'callus-thick': ['마른 발에 칼·면도날 금지', '미온수 족욕 후 크림 바르기', '크림 위에 면양말 신고 자기'],
  'wash-oily': ['거품은 손에서 충분히 내기', 'T존부터 30초 안에 헹구기', '세안 후 3분 안에 보습하기'],
  'wash-dry': ['아침은 미온수 물세안만 하기', '저녁 세안은 30초로 짧게', '3분 안에 보습제 바르기'],
  'wash-sensitive': ['향료 없는 세안제만 쓰기', '물은 32~34도로 맞추기', '씻고 3분 안에 진정 보습'],
  'wash-blackhead': ['선크림 바른 날만 오일 세안', '오일은 마른 손에 2~3펌프', '2차 세안은 10초로 짧게'],
  'wash-body': ['때수건 대신 손으로 씻기', '샤워 후 3분 안에 보습', '린스는 귀 아래 머리끝에만'],
  'eye-mgd': ['온찜질은 40도 안팎으로 15분까지', '찜질 뒤엔 눈꺼풀 테두리만 닦기', '히터 바람이 눈에 닿지 않게 하기'],
  'eye-lid': ['20분마다 먼 곳 보고 깜빡이기', '눈 화장은 저녁에 깨끗이 지우기', '습도 45~50%로 건조함 막기'],
  'heel-crack': ['갈라진 틈 손으로 뜯지 않기', '족욕 후 바셀린 덮고 양말', '맨발로 마른 바닥 다니지 않기'],
  'hyd-ha': ['세안 후 물기 있을 때 바로 바르기', '위에 크림으로 덮어 가두기', '건조한 실내에선 한 번 더'],
  'hyd-glycerin': ['샤워 후 3분 안에 바르기', '얇게 두 번 나눠 바르기', '겨울엔 크림으로 한 번 더'],
  'hyd-panthenol': ['향료 없는 제품만 쓰기', '따가우면 바로 씻어내기', '새 제품은 2주에 하나만'],
  'hyd-betaglucan': ['붉은 부위부터 얇게 바르기', '각질 제거는 잠시 쉬기', '3일 넘게 번지면 진료'],
  'hyd-urea': ['10% 제품은 팔다리·발에만', '샤워 후 3분 안에 두껍게', '갈라진 틈 손으로 뜯지 않기'],
  'hyd-sodiumpca': ['세안 후 마르기 전에 바르기', 'T존은 양을 줄이기', '알코올 토너 쓰지 않기'],
  'hyd-trehalose': ['앰플 뒤에 크림으로 덮기', '난방 바람 직접 맞지 않기', '실내 습도 45~50% 유지'],
  'hyd-propanediol': ['볼부터 얇게 펴 바르기', '보습 건너뛰지 않기', '제품은 한 번에 하나만'],
  'hyd-butyleneglycol': ['토너는 손으로 눌러 바르기', '토너만 바르고 끝내지 않기', '화장솜으로 문지르지 않기'],
  'barrier-ceramide': ['세안 후 3분 안에 얇게 바르기', '레티놀·각질 제거는 잠시 쉬기', '난방 바람 직접 맞지 않기'],
  'barrier-cholesterol': ['지질 제품은 세라마이드와 같이', '새 제품은 2주에 하나만 추가', '향 강한 제품은 피하기'],
  'barrier-fattyacids': ['오일은 개봉 6개월 안에 쓰기', '산패한 냄새 나면 바로 버리기', '여드름 부위엔 소량만 바르기'],
  'barrier-squalane': ['세럼 뒤에 얇게 한 겹만 덮기', 'T존은 번들거리면 생략하기', '겨울엔 크림으로 한 번 더'],
  'barrier-shea': ['샤워 후 3분 안에 두껍게', '얼굴엔 볼만 소량 바르기', '등드름 부위엔 바르지 않기'],
  'barrier-phytosphingosine': ['향료 없는 제품만 쓰기', '따가우면 바로 씻어내기', '3일 넘게 붉으면 진료'],
  'barrier-petrolatum': ['얼굴 전체엔 얇게만 덮기', '갈라진 틈 손으로 뜯지 않기', '여드름 부위엔 덮지 않기'],
  'barrier-mineraloil': ['물기 있을 때 손으로 펴 바르기', '얼굴엔 소량, 몸엔 넉넉히', '향 있는 오일은 얼굴에 피하기'],
  'barrier-dimethicone': ['밤엔 미온수로 깨끗이 씻기', '산 성분과 같은 날 겹치지 않기', '얇게 펴 발라 흡수시키기'],
  'bright-vitaminc': ['비타민C는 아침에, 선크림까지', '세럼은 냉장 보관하기', '개봉 후 3개월 안에 쓰기'],
  'bright-niacinamide': ['처음엔 하루 1번 소량부터', '따가우면 5% 제품으로 바꾸기', '산 성분과 같은 날 겹치지 않기'],
  'bright-arbutin': ['잡티는 자외선 차단이 먼저', '알부틴은 8주는 꾸준히', '새 미백 제품은 하나만'],
  'bright-tranexamic': ['자국은 손대지 말고 바르기', '낮 선크림·모자 함께', '2개월 써도 그대로면 진료'],
  'bright-azelaic': ['아침·저녁 나눠 얇게', '따가우면 보습 먼저', 'AHA·BHA는 잠시 쉬기'],
  'bright-kojic': ['민감한 날엔 한 번만 바르기', '낮 선크림 꼭 덧바르기', '자극되면 바로 씻어내기'],
  'bright-glutathione': ['밤 11시 전에 자기', '선크림은 실내에서도', '흡연·음주는 톤에 손해'],
  'bright-bisabolol': ['향료 없는 제품만 쓰기', '따가우면 미온수로 씻기', '새 제품은 3일에 하나만'],
  'bright-butylresorcinol': ['국소에만 소량 바르기', '자극되면 바로 멈추기', '2개월째 그대로면 진료'],
  'wr-retinol': ['밤에만, 보습제를 먼저 바르기', '레티놀 다음 날은 선크림 두껍게', '따가우면 일주일 쉬기'],
  'wr-retinal': ['주 1~2회부터 소량으로', 'AHA·BHA와 같은 날 피하기', '바른 날은 보습 크림 두껍게'],
  'wr-retinylp': ['고농도 레티놀과 겹치지 않기', '낮 선크림이 주름 예방 1순위', '눈가·입가는 얇게 한 번 더'],
  'wr-peptide': ['세럼 뒤에 보습 크림으로 덮기', '8주는 꾸준히 이어 쓰기', '새 제품은 2주에 하나만'],
  'wr-adenosine': ['눈가·입가 주름에 집중해서', '각질 제거와 같은 날은 피하기', '낮 선크림은 실내에서도'],
  'wr-bakuchiol': ['밤에만 얇게 바르기', '레티놀과 같은 날 겹치지 않기', '새 제품은 3일에 하나만'],
  'wr-vitamine': ['마지막 단계에 소량만', '비타민C 뒤에 얹어 쓰기', '오일은 개봉 6개월 안에'],
  'wr-ferulic': ['아침에 바르고 선크림까지', '앰플은 냉장 보관하기', '각질 제거와 같은 날은 피하기'],
  'ex-salicylic': ['저녁에 주 2~3회만', '다음 날 선크림 꼭 바르기', '코 주변은 문지르지 않기'],
  'ex-glycolic': ['주 2회 넘기지 않기', '레티놀과 같은 날 피하기', '다음 날 선크림 두껍게'],
  'ex-lactic': ['처음엔 주 2회부터', '바른 뒤 보습 크림 두껍게', '따가우면 바로 씻어내기'],
  'ex-mandelic': ['주 1회부터 시작하기', '다른 AHA와 겹치지 않기', '민감한 날은 건너뛰기'],
  'ex-pha': ['아침에도 쓸 수 있어요', 'AHA·BHA와 같은 날 피하기', '각질은 손으로 벗기지 않기'],
  'ex-lha': ['T존만 부드럽게 닦기', 'BHA와 같은 날 겹치지 않기', '패드는 밀봉해 서늘하게'],
  'so-centella': ['붉은 부위는 문지르지 않기', '향료 없는 제품만 쓰기', '3일 넘게 번지면 진료'],
  'so-madecassoside': ['자극받은 부위부터 바르기', '새 제품은 2주에 하나만', '따가우면 미온수로 씻기'],
  'so-asiaticoside': ['원료 파우더는 얼굴에 직접 쓰지 않기', '시카 크림 전성분으로 확인하기', '따가우면 바로 멈추기'],
  'so-allantoin': ['벗겨진 곳엔 얇게 여러 번', '향료 있는 제품은 피하기', '열린 상처엔 덮지 않기'],
  'so-greentea': ['T존은 양을 줄이기', '진정만 믿고 짜지 않기', '새 제품은 3일에 하나만'],
  'so-oatmeal': ['샤워 후 3분 안에 두껍게', '가려우면 덧발라 주기', '긁은 자리는 문지르지 않기'],
  'so-aloe': ['젤 위에 크림으로 덮기', '열 오르면 냉장 보관해 바르기', '알코올 많은 젤은 피하기'],
  'so-licorice': ['낮 선크림·모자 함께', '색소 부위는 문지르지 않기', '2개월 써도 그대로면 진료'],
  'so-bisabolol': ['향료 없는 제품만 쓰기', '따가우면 미온수로 씻기', '새 제품은 3일에 하나만'],
  'ao-q10': ['아침·저녁 얇게 바르기', '레티놀과 같은 날은 피하기', '앰플 뒤 보습 크림으로 덮기'],
  'ao-resveratrol': ['서늘한 곳에 보관하기', '개봉 후 3개월 안에 쓰기', '비타민C와 시간 나눠 쓰기'],
  'ao-astaxanthin': ['선크림은 따로 꼭 바르기', '색 진한 제품은 소량만', '아침에 바르고 외출하기'],
  'ao-catechin': ['트러블은 짜지 않기', '카테킨 함량 표기 제품으로', '새 제품은 3일에 하나만'],
};

/* 매일 지키는 공통 홈케어 — 고민별 수칙과 같이 모든 결과 화면과 성분표 탭에 보입니다.
   t: 한 줄 제목, d: 이유·방법 한 줄 */
var HOMECARE_BASE = [
  {
    t: '얼음 대신 생리식염수 냉장 팩',
    d: '얼음은 모세혈관 자극·홍조 악화 · 약국 생리식염수를 화장솜에 적셔 냉장 5~10분',
    shops: ['cotton-pad']
  },
  {
    t: '미온수 1분 세안, 아침은 물세안',
    d: '뜨거운 물은 장벽 지질 손상·유분 폭발 · 미지근하거나 약간 시원하게 1분 이내'
  },
  {
    t: '수건 대신 키친타월, 베개에 수건',
    d: '젖은 욕실 수건 대신 일회용으로 톡톡 · 베개 위 깨끗한 수건을 매일 덮고 자기',
    shops: ['face-towel', 'pillowcase']
  },
  {
    t: '실내 습도 45~50% 유지',
    d: '겨울 난방으로 건조할 땐 가습기나 젖은 수건으로 습도 유지',
    shops: ['humidifier']
  },
  {
    t: '세안 후 3분 안에 얇게 두 번',
    d: '고농축 앰플·오일 줄이고 수분·판테놀 크림을 얇게 2번 나눠 바르기'
  }
];

function homeOf(id) {
  return HOME[id] || [];
}

/* ---------------- 성분 충돌 (복합 해결책 ①·④) ----------------
   a·b: act 이름. 둘 다 선택되면 '같은 날 겹치지 마세요' 태그.
   line: 루틴 아래에 붙는 한 줄 안내 (첫 번째로 걸린 것만 사용) */

var CONFLICTS = [
  { a: 'bha', b: ['bpo'], kind: 'schedule', tag: '살리실산 × 파티마겔', line: '살리실산과 파티마겔은 같은 날 쓰지 말고 격일로 나눠 쓰세요.' },
  { a: 'aha', b: ['bha', 'pha'], kind: 'schedule', tag: 'AHA × BHA·PHA', line: 'AHA와 BHA·PHA는 같은 날 겹치지 말고 하루 하나만 쓰세요.' },
  { a: 'bha', b: ['pha'], kind: 'schedule', tag: 'BHA × PHA', line: 'BHA와 PHA는 같은 날 겹치지 말고 하루 하나만 쓰세요.' },
  { a: 'pha', b: ['bpo'], kind: 'schedule', tag: 'PHA × 파티마겔', line: '각질 토너와 파티마겔은 같은 날 피하고 격일로 쓰세요.' },
  { a: 'aha', b: ['bpo'], kind: 'schedule', tag: 'AHA × 파티마겔', line: '각질 토너와 파티마겔은 같은 날 피하고 격일로 쓰세요.' },
  { a: 'hydroquinone', b: ['bha', 'aha', 'pha'], kind: 'schedule', tag: '멜라토닝 × 각질 제거', line: '멜라토닝과 각질 제거는 같은 날 금지, 밤에도 겹치지 마세요.' },
  { a: 'bakuchiol', b: ['bha', 'aha', 'pha'], kind: 'schedule', tag: '바쿠치올 × 각질 제거', line: '바쿠치올과 각질 제거는 같은 날 피하고 격일로 나누세요.' },
  { a: 'azelaic', b: ['bha', 'aha', 'bpo'], tag: '아젤라산 × 산·연고', line: '아젤라산과 산·연고는 아침·저녁으로 시간을 나눠 바르세요.' },
  { a: 'nsaid', b: ['bpo'], tag: '애크논 × 파티마겔', line: '애크논과 파티마겔은 한 부위에 겹쳐 바르지 마세요.' },
  { a: 'patch', b: ['bha', 'aha', 'pha', 'bpo', 'nsaid', 'azelaic', 'niacinamide', 'hydroquinone'], tag: '패치 × 연고', line: '열린 상처엔 어떤 연고도 바르지 말고 패치만 붙이세요.' }
];

/* ---------------- 복합 전략 규칙 (위에서부터 우선) ----------------
   c.has(q1 id) · c.hasRes(결과 id) · c.actCount([act,...]) */

var MIX_RULES = [
  {
    id: 'urgent',
    test: function (c) { return c.hasRes('urgent'); },
    title: '지금은 진료가 먼저예요',
    body: ['물집·심한 붓기는 접촉피부염 신호일 수 있어요.', '연고는 전부 멈추고 미지근한 물로 씻어내세요.'],
    short: '오늘은 연고·산 모두 중단'
  },
  {
    id: 'open-wound',
    test: function (c) { return c.hasRes('open') && c.otherThan('open'); },
    title: '터진 곳은 패치로만 막으세요',
    body: ['진물 나는 부위엔 어떤 연고도 바르지 마세요.', '안 터진 부위에만 연고를 톡톡 발라 주세요.'],
    short: '열린 상처엔 연고 금지, 패치만'
  },
  {
    id: 'scalp-separate',
    test: function (c) {
      return (c.has('dandruff') || c.has('scalpacne')) &&
        (c.has('up') || c.has('torn') || c.has('flake') || c.has('comedo') || c.has('pore'));
    },
    title: '두피 약은 얼굴에 닿지 않게',
    body: ['두피 샴푸·토닉이 얼굴·등에 닿으면 따가울 수 있어요.', '얼굴 각질제와 두피 제품은 따로, 손도 씻고 쓰세요.'],
    short: '두피 제품은 얼굴·등에 닿지 않게'
  },
  {
    id: 'body-separate',
    test: function (c) {
      return (c.has('kp') || c.has('callus')) &&
        (c.has('up') || c.has('flake') || c.has('comedo') || c.has('pore') || c.has('wrinkle') || c.has('dryskin'));
    },
    title: '바디 각질제는 얼굴과 따로',
    body: ['우레아·락틱 바디로션은 얼굴에 바르지 마세요.', '얼굴 AHA·BHA와는 다른 제품으로 나눠 쓰세요.'],
    short: '얼굴·바디 각질제 구분'
  },
  {
    id: 'hair-vs-plug',
    test: function (c) { return c.has('peachfuzz') && (c.has('comedo') || c.has('pore') || c.has('up')); },
    title: '털은 짜도 안 빠져요',
    body: ['블랙헤드와 모공 속 털은 케어가 달라요.', '뽑기·코팩은 멈추고 연화·진정부터 하세요.'],
    short: '뽑지 말고 구분 → 연화·진정'
  },
  {
    id: 'dry-flake',
    test: function (c) { return c.has('dryskin') && c.has('flake'); },
    title: '각질은 벗기지 말고 불려서',
    body: ['PHA로 주 2회만, 그 뒤엔 보습으로 덮어요.', '스크럽은 지금은 쉬어 주세요.'],
    short: '각질 제거는 주 2회만'
  },
  {
    id: 'barrier',
    test: function (c) {
      return (c.has('up') || c.has('flake')) && (c.has('sting') || c.has('sensitive') || c.has('dryskin'));
    },
    title: '장벽 보호가 먼저예요',
    body: ['보습·진정으로 피부를 채운 뒤에 연고를 써요.', '여드름 연고·각질 케어는 주 2회 이하, 국소로만.'],
    short: '연고·각질은 주 2회 이하, 국소만'
  },
  {
    id: 'retinol-acne',
    test: function (c) { return c.has('wrinkle') && (c.has('up') || c.has('flake') || c.has('comedo') || c.has('pore')); },
    title: '레티놀과 산은 격일로 나눠요',
    body: ['레티놀·바쿠치올은 밤에만, BHA·AHA는 다른 날에.', '같은 날 겹치면 따갑고 각질이 늘어요.'],
    short: '레티놀 밤 · 산은 격일'
  },
  {
    id: 'pore-clear-tighten',
    test: function (c) { return c.has('pore') && c.has('comedo'); },
    title: '비우는 날과 조이는 날을 나눠요',
    body: ['BHA로 모공을 비우는 날, 레티놀로 조이는 날을 나눠요.', '같은 날 겹치면 자극만 커져요.'],
    short: '비우기와 조이기는 격일로'
  },
  {
    id: 'acid',
    test: function (c) { return c.actCount(['bha', 'aha', 'pha', 'bpo']) > 1; },
    title: '산·연고는 하루에 하나만',
    body: ['AHA·BHA·여드름 연고는 같은 날 겹치지 마세요.', '저녁마다 하나씩, 나머지는 격일로 돌려 쓰세요.'],
    short: '산 성분은 격일로 나눠서'
  },
  {
    id: 'pigment',
    test: function (c) { return c.has('scar') && (c.has('up') || c.has('flake') || c.has('torn')); },
    title: '낮엔 선크림이 1순위',
    body: ['미백·각질 케어는 밤에만, 낮엔 겹치지 마세요.', '자국엔 선크림 SPF30+를 아끼지 않기.'],
    short: '자국은 밤 케어 + 아침 선크림'
  },
  {
    id: 'acne-red',
    test: function (c) { return c.has('sensitive') && c.has('up'); },
    title: '아젤라산 하나로 두 가지',
    body: ['여드름과 붉은기를 같이 잡을 땐 아젤라산.', '연고를 겹쳐 바르지 말고 하나만 골라요.'],
    short: '여드름 + 붉은기는 아젤라산 하나로'
  },
  {
    id: 'contact-stop',
    test: function (c) { return c.hasRes('itch-contact') || c.hasRes('cd-face') || c.hasRes('cd-metal') || c.hasRes('cd-hand') || c.hasRes('cd-urgent'); },
    title: '새 제품은 먼저 끊으세요',
    body: ['원인일 수 있는 화장품·마스크는 바로 중단해요.', '붓기·물집·진물이 있으면 오늘 진료가 먼저예요.'],
    short: '의심 제품 중단 → 진정 보습'
  },
  {
    id: 'follicle-hands-off',
    test: function (c) { return c.hasRes('foll-shave') || c.hasRes('foll-body') || c.hasRes('foll-boil'); },
    title: '모낭염은 마찰·자극부터 빼세요',
    body: ['면도·왁싱·스크럽을 멈추고 씻은 뒤 바로 말려요.', '항생 연고는 약국·피부과 안내대로만 짧게 쓰세요.'],
    short: '면도·스크럽 중단, 씻고 바로 말리기'
  },
  {
    id: 'heat-itch',
    test: function (c) { return c.has('heat') && c.has('itchy'); },
    title: '먼저 식히고, 긁지 마세요',
    body: ['차가운 물수건으로 2~3분 식힌 뒤 보습만 발라요.', '얼음을 직접 대거나 손으로 긁으면 더 예민해져요.'],
    short: '쿨링 → 보습 → 손대지 않기'
  },
  {
    id: 'itch-active',
    test: function (c) {
      return c.has('itchy') && (c.has('flake') || c.has('up') || c.has('sting') || c.has('dryskin'));
    },
    title: '가려울 땐 자극부터 빼기',
    body: ['각질 제거·레티놀·고함량 비타민C는 잠시 멈춰요.', '베개커버를 바꾸고 미온수로 1분 안에 씻어요.'],
    short: '각질·레티놀·비타민C 잠시 중단'
  },
  {
    id: 'heat-acne',
    test: function (c) { return c.has('heat') && (c.has('up') || c.has('torn')); },
    title: '열 오른 여드름은 진정이 먼저',
    body: ['뜨거운 부위엔 연고를 겹치지 말고 하나만 발라요.', '차가운 물수건으로 식힌 뒤 국소에만 바르세요.'],
    short: '열감 있는 여드름은 진정 후 국소 연고'
  },
  {
    id: 'body-wash-first',
    test: function (c) { return c.has('dandruff') || c.has('scalpacne') || c.has('kp') || c.has('callus'); },
    title: '씻고 3분 안이 승부처',
    body: ['샤워 후 물기를 살짝만 닦고 3분 안에 바르세요.', '발은 족욕 후 촉촉할 때 크림을 두껍게 덮어요.'],
    short: '씻고 3분 안에 보습'
  },
  {
    id: 'base',
    test: function (c) { return true; },
    title: '한 번에 다 쓰지 않기',
    body: ['새 제품은 3일에 하나씩만 추가해요.', '따갑거나 붉어지면 바로 멈추기.'],
    short: '새 제품은 3일에 하나씩'
  }
];

/* ---------------- 약국 연고 성분표 (탭 2) ---------------- */

var OINTMENTS = [
  {
    id: 'acrin',
    name: '애크린겔',
    ing: '살리실산 2%',
    when: '좁쌀·블랙헤드',
    use: '하루 1번',
    key: '모공 속 각질·피지를 녹여 배출',
    ban: '파티마겔·레티노이드',
    cls: '비스테로이드 · 각질제거제',
    area: '얼굴 국소 · 눈가 X',
    term: '2~4주 단기',
    warn: '건조·따가움 · 오래 도포하면 자극'
  },
  {
    id: 'acnon',
    name: '애크논 크림',
    ing: '이부프로펜피코놀 3% + IPMP 1%',
    when: '붉고 아픈 뾰루지',
    use: '뾰루지에만',
    key: '붉은 염증 진정 + 여드름균 억제',
    ban: '아스피린 알레르기·열린 상처',
    cls: '비스테로이드 소염제',
    area: '뾰루지 국소 · 눈·입 주위 X',
    term: '2주 이내 단기',
    warn: '아스피린 알레르기 주의 · 자극'
  },
  {
    id: 'patima',
    name: '파티마겔 2.5%',
    ing: '벤조일퍼옥사이드 2.5%',
    when: '고름·화농성',
    use: '밤 1번',
    key: '산소로 여드름균을 직접 제거',
    ban: '애크린겔·레티노이드',
    cls: '항균제(벤조일퍼옥사이드) · 항생제 아님',
    area: '얼굴 국소 · 눈가 X',
    term: '2~4주 · 단독 장기 X',
    warn: '건조·각질·탈색 · 임신 중엔 상담'
  },
  {
    id: 'sevita',
    name: '세비타비겔',
    ing: '니코틴산아미드 4%',
    when: '예민한 트러블',
    use: '하루 2번',
    key: '자극 적게 피지·붉은기 진정',
    ban: '열린 상처',
    cls: '비스테로이드 · 비타민B3 유도체',
    area: '얼굴 OK · 눈가 X',
    term: '4주 단기 후 재평가',
    warn: '따가움 드묾 · 열린 상처엔 X'
  },
  {
    id: 'azelia',
    name: '아젤리아 크림',
    ing: '아젤라산 20%',
    when: '여드름 + 붉은기',
    use: '하루 2번',
    key: '여드름균·각질·붉은기 복합 케어',
    ban: '애크린겔·필링',
    cls: '비스테로이드 · 디카르복실산',
    area: '얼굴 국소 · 눈가 X',
    term: '8주까지 · 그 뒤 재평가',
    warn: '초기 따가움·붉어짐'
  },
  {
    id: 'melatoning',
    name: '멜라토닝 크림',
    ing: '히드로퀴논 2%',
    when: '갈색 자국',
    use: '하루 2번',
    key: '멜라닌 색소 생성 억제로 자국 완화',
    ban: '각질 제거·필링',
    cls: '미백제(히드로퀴논) · 스테로이드 아님',
    area: '자국에만 · 눈가 X',
    term: '2개월까지만',
    warn: '장기 사용 시 갈색 침착 · 자극'
  },
  {
    id: 'patch',
    name: '여드름 패치',
    ing: '하이드로콜로이드',
    when: '터진 상처',
    use: '12~24시간',
    key: '진물 흡수 + 외부 자극·세균 차단',
    ban: '—',
    cls: '의료기기 · 하이드로콜로이드',
    area: '터진 부위 · 눈가 X',
    term: '12~24시간마다 교체',
    warn: '진물 많거나 붓고 열나면 진료'
  }
];

/* ---------------- 연고 사용 원칙 (탭 2 안전 안내) ----------------
   미국피부과학회(AAD) 2024 여드름 진료지침·대한피부과학회 지침의 공통 원칙만 한 줄씩 옮겼습니다.
   항생제·스테로이드는 이 목록에 없는 처방·약국 연고라도 같은 원칙이 적용됩니다. */

var OINT_RULES = [
  { k: '항생제', v: '단독으로 오래 바르면 내성 위험 — 벤조일퍼옥사이드와 함께 쓰고 기간은 처방대로 짧게' },
  { k: '스테로이드', v: '진물·고름·무좀 등 감염 부위와 열린 상처엔 바르지 않기 — 병을 가려 키울 수 있어요' },
  { k: '얼굴·눈가', v: '약한 등급만 1~2주 단기 — 피부 위축·모세혈관 확장, 눈가에 오래 쓰면 안과 상담' },
  { k: '사용 기간', v: '2주 써도 그대로거나 심해지면 진료 — 같은 연고를 몇 달씩 이어 바르지 않기' }
];

/* 근거·검토일 — 연고·성분표 하단 고지 */
var REVIEW_NOTE = '참고 기준: 미국피부과학회(AAD)·대한피부과학회 가이드라인 등 · 최종 검토일: 2026-12-08';

/* ---------------- 피부 고민별 대표 성분 (탭 2 아래) ---------------- */

var CARE = [
  {
    id: 'bha', name: 'BHA · 살리실산', for: 'T존·모공 각질',
    key: '모공 속 피지·묵은 각질을 녹여 정돈',
    note: '주 2~3회 · 레티놀·비타민C 같은 날 금지'
  },
  {
    id: 'lha', name: 'LHA', for: '민감한 모공 각질',
    key: 'BHA보다 자극 적게 모공을 비워요',
    note: '주 2~3회 · 따가우면 바로 중단'
  },
  {
    id: 'pha', name: 'PHA · 글루코노락톤', for: '하얀 건조 각질',
    key: '자극 없이 표면 각질만 정돈',
    note: '주 2~3회 · 스크럽은 같이 쓰지 않기'
  },
  {
    id: 'aha', name: 'AHA · 글리콜산·락틱산', for: '거칠고 칙칙한 결',
    key: '표면 각질을 정돈해 결·광채 개선',
    note: '밤에만 · 다음 날 선크림 필수'
  },
  {
    id: 'ha', name: '히알루론산', for: '속당김·수부지',
    key: '수분을 끌어당겨 채워 줘요',
    note: '바른 뒤 보습제로 꼭 덮기'
  },
  {
    id: 'panthenol', name: '판테놀 (B5)', for: '붉고 예민한 수분 부족',
    key: '진정 + 수분 장벽 회복',
    note: '향료 들어간 제품은 피하기'
  },
  {
    id: 'ceramide', name: '세라마이드', for: '건성·무너진 장벽',
    key: '장벽 틈새를 채워 수분 증발 차단',
    note: '세안 후 3분 안에 바르기'
  },
  {
    id: 'squalane', name: '스쿠알란', for: '갈라지는 건성',
    key: '피지와 비슷한 기름으로 막을 덮어요',
    note: '유분 많은 부위엔 얇게만'
  },
  {
    id: 'madecassoside', name: '마데카소사이드', for: '붉어지고 따가움',
    key: '병풀 유래 성분으로 자극받은 피부 진정',
    note: '고함량 산 성분과 겹쳐 바르지 않기'
  },
  {
    id: 'bakuchiol', name: '바쿠치올', for: '주름·탄력',
    key: '레티놀보다 순한 식물 유래 성분으로 탄력을 도와요',
    note: '밤에만 · 레티놀·산 성분과 같은 날 금지'
  },
  {
    id: 'egf', name: 'EGF', for: '보습·피부 회복',
    key: '피부 세포 성장 관련 단백질 — 회복·보습 크림으로',
    note: '바쿠치올 다음 단계에서 보습 크림으로 덮기'
  },
  {
    id: 'oatmeal', name: '콜로이달 오트밀', for: '가려움·건조',
    key: '귀리 유래 성분으로 가려움을 진정',
    note: '미온수 세안 뒤 5분 안에 보습'
  },
  {
    id: 'allantoin', name: '알란토인·비스아볼롤', for: '따갑고 가려운 진정',
    key: '자극받은 피부를 가라앉혀요',
    note: '향료 없는 진정 크림으로'
  },
  {
    id: 'aloe', name: '알로에', for: '열 오른 피부',
    key: '수분·쿨링으로 열감을 낮춰요',
    note: '냉장 보관 후 얇게, 얼음 대신'
  },
  {
    id: 'urea', name: '우레아 (10~20%)', for: '모공각화증·굳은살',
    key: '굳은 각질을 불려 부드럽게 하고 보습까지',
    note: '팔다리·발에만 · 얼굴엔 쓰지 않기'
  },
  {
    id: 'lactic', name: '락틱애씨드 (AHA)', for: '붉은기 있는 모공각화증',
    key: '자극 적은 산으로 각질을 풀고 수분을 끌어당겨요',
    note: '샤워 후 3분 안에 · 갈라진 상처엔 피하기'
  },
  {
    id: 'ketoconazole', name: '케토코나졸', for: '지루성 두피 비듬',
    key: '비듬 원인 곰팡이를 줄여요',
    note: '약국 샴푸 · 주 2~3회 3~5분 방치'
  },
  {
    id: 'zincpyrithione', name: '아연 피리치온·살리실산', for: '기름진 비듬·두피 각질',
    key: '비듬균과 묵은 각질을 함께 정돈해요',
    note: '두피에만 · 얼굴·목에 닿지 않게'
  },
  {
    id: 'vaseline', name: '바셀린 (오클루시브)', for: '갈라진 뒤꿈치',
    key: '수분이 빠져나가지 않게 막아요',
    note: '크림 위에 얇게 덮고 면양말'
  }
];

/* ---------------- PART 1. 보습 · 수분 공급 성분 9종 (2026-12-08) ----------------
   사용자가 보낸 PART 1 설명 9종. role = 핵심 역할 한 줄(카드 헤더 배지),
   desc = 설명, for = 추천 피부, pairs = 함께 쓰면 좋은 성분, shop = SHOP_LINKS id.
   히알루론산·판테놀·우레아는 기존 대표 상품(ha-serum·panthenol·urea-lotion)에 그대로 연결합니다. */
var HYDRATION = [
  {
    id: 'ha', name: '히알루론산', en: 'Hyaluronic Acid',
    role: '수분 자석 · 속건조 채움',
    for: '건성 · 복합성 · 속건조',
    desc: '피부 보습의 대표 성분. 수분을 끌어당겨 채우고, 분자 크기와 제형에 따라 피부에 작용하는 방식이 달라져요.',
    pairs: ['글리세린', '판테놀', '세라마이드'],
    note: '바른 뒤 보습제로 꼭 덮어 주세요.',
    shop: 'ha-serum'
  },
  {
    id: 'glycerin', name: '글리세린', en: 'Glycerin',
    role: '주변 수분을 끌어당기는 기본 습윤제',
    for: '모든 피부',
    desc: '화장품에 가장 널리 쓰이는 보습 성분. 공기와 피부 주변의 수분을 끌어당겨 각질층 수분 함량을 높이고, 피부를 부드럽게 유지하는 데 도움을 줘요.',
    pairs: ['히알루론산', '세라마이드'],
    shop: 'glycerin-serum'
  },
  {
    id: 'panthenol', name: '판테놀', en: 'Panthenol',
    role: '비타민 B5 전환 · 장벽 & 진정',
    for: '건성 · 민감성 · 장벽 손상',
    desc: '피부에서 비타민 B5인 판토텐산으로 전환돼요. 수분 유지와 피부 장벽 기능 개선을 돕고, 건조하거나 자극받은 피부를 진정시키는 데 쓰여요.',
    pairs: ['세라마이드', '마데카소사이드'],
    note: '향료 들어간 제품은 피하기',
    shop: 'panthenol'
  },
  {
    id: 'betaglucan', name: '베타글루칸', en: 'Beta-Glucan',
    role: '귀리·효모 유래 다당류 · 보습+진정',
    for: '건성 · 민감성',
    desc: '귀리나 효모 등에서 얻는 다당류 성분. 피부에 수분을 공급하면서 장벽 관리와 진정을 함께 도와요.',
    pairs: ['판테놀', '히알루론산'],
    shop: 'betaglucan'
  },
  {
    id: 'urea', name: '우레아', en: 'Urea',
    role: '천연보습인자 · 저농도 보습·고농도 각질 연화',
    for: '건성 · 거친 피부 · 각질 많은 피부',
    desc: '각질층에 자연적으로 존재하는 천연보습인자 성분. 낮은 농도에서는 수분 유지에, 높은 농도에서는 각질을 부드럽게 하는 작용이 강해져요.',
    pairs: ['글리세린', '세라마이드'],
    note: '10~20% 제품은 팔다리·발에만, 얼굴엔 쓰지 않기',
    shop: 'urea-lotion'
  },
  {
    id: 'sodiumpca', name: '소듐PCA', en: 'Sodium PCA',
    role: '천연보습인자 구성 · 각질층 수분 유지',
    for: '건성 · 속건조',
    desc: '피부의 천연보습인자(NMF)를 구성하는 성분 중 하나. 수분을 끌어당기고 각질층의 촉촉함을 유지하는 데 도움을 줘요.',
    pairs: ['히알루론산', '글리세린'],
    shop: 'sodium-pca'
  },
  {
    id: 'trehalose', name: '트레할로오스', en: 'Trehalose',
    role: '당류 성분 · 수분 증발 보호',
    for: '건성 · 민감성',
    desc: '수분 유지와 피부 보호를 위해 화장품에 활용되는 당류 성분. 피부가 건조해지는 것을 줄이고 보습감을 유지하는 데 도움을 줘요.',
    pairs: ['히알루론산', '판테놀'],
    shop: 'trehalose'
  },
  {
    id: 'propanediol', name: '프로판다이올', en: 'Propanediol',
    role: '보습제 겸 용매 · 발림성 & 전달력 개선',
    for: '대부분의 피부',
    desc: '보습제이자 용매 역할을 하는 성분. 화장품의 발림성과 사용감을 개선하고, 피부의 수분 유지에도 도움을 줘요.',
    pairs: ['글리세린', '히알루론산'],
    shop: 'propanediol'
  },
  {
    id: 'butyleneglycol', name: '부틸렌글라이콜', en: 'Butylene Glycol',
    role: '촉촉한 사용감 · 원료 용해·분산',
    for: '대부분의 피부',
    desc: '수분을 유지하는 보습 성분이면서 다른 원료를 녹이고 분산시키는 용매 역할도 해요. 세럼과 토너 등 다양한 화장품에 들어가요.',
    pairs: ['히알루론산', '나이아신아마이드'],
    shop: 'butylene-glycol'
  }
];

/* ---------------- PART 2. 피부 장벽 · 유분 보호 성분 9종 (2026-12-08) ----------------
   사용자가 보낸 PART 2 설명 9종. role = 핵심 역할 한 줄(카드 헤더 배지),
   desc = 설명, for = 추천 피부, pairs = 함께 쓰면 좋은 성분, shop = SHOP_LINKS id.
   세라마이드·스쿠알란·페트롤라툼(바셀린)은 기존 대표 상품(ceramide·squalane·vaseline)에 그대로 연결합니다. */
var BARRIER = [
  {
    id: 'ceramide', name: '세라마이드', en: 'Ceramide',
    role: '각질층 지질 채움 · 무너진 장벽 복구',
    for: '건성 · 민감성 · 장벽 손상 피부',
    desc: '피부 각질층을 구성하는 주요 지질 성분으로 세포 사이 지질 구조를 보완하고 수분 증발을 줄여 줍니다.',
    pairs: ['콜레스테롤', '지방산', '판테놀'],
    note: '세안 후 3분 안에 얇게, 하루 2번',
    shop: 'ceramide'
  },
  {
    id: 'cholesterol', name: '콜레스테롤', en: 'Cholesterol',
    role: '장벽 3대 지질 축 · 보호막 탄력 보완',
    for: '건성 · 장벽 손상 피부',
    desc: '세라마이드, 지방산과 함께 피부 장벽의 지질 구조를 구성하는 핵심 지질 성분으로 보호막을 보완하고 수분 손실을 줄여 줍니다.',
    pairs: ['세라마이드', '지방산'],
    shop: 'cholesterol'
  },
  {
    id: 'fattyacids', name: '지방산', en: 'Fatty Acids',
    role: '지질 구조 구성 · 거친 피부 결 유연화',
    for: '건성 · 거친 피부',
    desc: '리놀레산·올레산·스테아릭애씨드 등이 대표적이며 피부 장벽 지질 구조를 구성하고 피부를 부드럽게 유지합니다.',
    pairs: ['세라마이드', '콜레스테롤'],
    note: '오일은 개봉 후 6개월 안에 쓰기',
    shop: 'fatty-acids'
  },
  {
    id: 'squalane', name: '스쿠알란', en: 'Squalane',
    role: '가벼운 유분막 · 끈적임 적은 에몰리언트',
    for: '건성 · 복합성 · 수분 부족 피부',
    desc: '피부 표면을 부드럽게 하고 수분 증발을 줄여 주는 에몰리언트 성분으로, 끈적임이 비교적 적어 다양한 피부 타입에 활용됩니다.',
    pairs: ['세라마이드', '히알루론산'],
    shop: 'squalane'
  },
  {
    id: 'shea', name: '시어버터', en: 'Shea Butter',
    role: '풍부한 식물성 유분 · 극건조 보습막',
    for: '건성 · 극건성 피부',
    desc: '식물성 지방 성분으로 피부 표면을 부드럽게 감싸고 수분 증발을 줄여 건조하고 거친 피부를 보호합니다.',
    pairs: ['세라마이드', '글리세린'],
    note: '얼굴엔 볼만 소량, 팔다리는 넉넉히',
    shop: 'shea-butter'
  },
  {
    id: 'phytosphingosine', name: '피토스핑고신', en: 'Phytosphingosine',
    role: '세라마이드 전구 지질 · 장벽 & 컨디션 케어',
    for: '민감성 · 건성 피부',
    desc: '피부 지질과 관련된 성분으로 세라마이드 구조와 연관이 있으며 피부 장벽과 컨디션을 관리하는 화장품에 쓰입니다.',
    pairs: ['세라마이드', '콜레스테롤'],
    shop: 'phytosphingosine'
  },
  {
    id: 'petrolatum', name: '페트롤라툼', en: 'Petrolatum',
    role: '강력한 밀폐 보호막 · 수분 손실 차단',
    for: '극건성 · 손상된 피부',
    desc: '피부 표면에 강력한 보호막을 형성해 수분 손실을 크게 줄여 주어 건조하거나 갈라진 피부 보호에 효과적입니다.',
    pairs: ['글리세린', '판테놀'],
    note: '얼굴 전체엔 얇게, 갈라진 곳에만 두껍게',
    shop: 'vaseline'
  },
  {
    id: 'mineraloil', name: '미네랄오일', en: 'Mineral Oil',
    role: '안정적인 오일 보호막 · 정제 유분 보습',
    for: '건성 · 극건성 피부',
    desc: '피부 표면에 유분막을 형성해 수분 증발을 줄이고 피부를 부드럽게 유지하며, 정제된 화장품용은 일반적으로 안전성이 높습니다.',
    pairs: ['글리세린', '세라마이드'],
    shop: 'mineral-oil'
  },
  {
    id: 'dimethicone', name: '디메치콘', en: 'Dimethicone',
    role: '매끄러운 실리콘 보호막 · 발림성 & 피부결',
    for: '건성 · 민감성 · 거친 피부',
    desc: '피부 표면에 얇은 보호막을 형성해 수분 손실을 줄이고 화장품 발림성을 개선해 피부를 부드럽게 만드는 대표 성분입니다.',
    pairs: ['글리세린', '판테놀'],
    shop: 'dimethicone'
  }
];

/* ---------------- PART 3. 미백 · 색소침착 관리 성분 9종 (2026-12-08) ----------------
   사용자가 보낸 PART 3 설명 9종. role = 핵심 역할 한 줄, desc = 설명,
   for = 추천 피부, pairs = 함께 쓰면 좋은 성분, shop = SHOP_LINKS id (없으면 링크 없음).
   비타민C·나이아신아마이드·아젤라익애씨드는 기존 대표 상품(vitaminc·niacinamide·azelaic)에 연결합니다. */
var BRIGHT = [
  {
    id: 'vitaminc', name: '비타민 C', en: 'Vitamin C',
    role: '강력 항산화 · 멜라닌 억제 & 피부톤',
    for: '잡티 · 칙칙함 · 탄력 저하 피부',
    desc: '강력한 항산화 성분으로 멜라닌 생성 과정에 관여하고 콜라겐 합성에도 도움을 주어 칙칙한 피부톤·색소침착·노화 관리에 활용됩니다.',
    pairs: ['비타민 E', '페룰릭애씨드'],
    note: '아침에 바르고 선크림 꼭 덮기',
    shop: 'vitaminc'
  },
  {
    id: 'niacinamide', name: '나이아신아마이드', en: 'Niacinamide',
    role: '멜라닌 이동 억제 · 피지 & 장벽 멀티 케어',
    for: '복합성 · 지성 · 잡티 피부',
    desc: '비타민 B3의 한 형태로 멜라노좀의 각질형성세포 이동을 억제하고 피부 장벽 기능과 피지 관리에도 도움을 줍니다.',
    pairs: ['세라마이드', '비타민 C', '판테놀'],
    shop: 'niacinamide'
  },
  {
    id: 'arbutin', name: '알파알부틴', en: 'Alpha-Arbutin',
    role: '티로시나아제 억제 · 잡티 & 기미 집중',
    for: '잡티 · 기미 고민 피부',
    desc: '멜라닌 생성에 관여하는 티로시나아제 활성을 억제해 칙칙한 피부톤과 색소침착 관리에 사용됩니다.',
    pairs: ['나이아신아마이드', '비타민 C'],
    note: '고농도는 자극될 수 있어 소량부터',
    shop: 'alpha-arbutin'
  },
  {
    id: 'tranexamic', name: '트라넥사믹애씨드', en: 'Tranexamic Acid',
    role: '염증 신호 차단 · 기미 & 자국 케어',
    for: '기미 · 잡티 · 색소침착 피부',
    desc: '피부 색소 생성과 관련된 염증 신호 경로에 작용해 기미와 염증 후 색소침착 관리에 활용됩니다.',
    pairs: ['나이아신아마이드', '알파알부틴'],
    shop: 'tranexamic'
  },
  {
    id: 'azelaic', name: '아젤라익애씨드', en: 'Azelaic Acid',
    role: '각질 정상화 & 항염 · 여드름 붉은 자국',
    for: '여드름 · 홍조 · 색소침착 피부',
    desc: '각질 형성 정상화를 돕고 항염 및 티로시나아제 억제 작용을 해 여드름과 붉은 자국, 염증 후 색소침착 관리에 활용됩니다.',
    pairs: ['나이아신아마이드', '판테놀'],
    note: '처음엔 이틀에 1번, 소량부터',
    shop: 'azelaic'
  },
  {
    id: 'kojic', name: '코직애씨드', en: 'Kojic Acid',
    role: '멜라닌 효소 억제 · 칙칙한 피부톤 개선',
    for: '칙칙함 · 색소침착 피부',
    desc: '멜라닌 생성에 관여하는 티로시나아제 활성을 억제해 잡티와 색소침착 관리 제품에 활용됩니다.',
    pairs: ['나이아신아마이드', '판테놀'],
    note: '민감한 피부엔 하루 1번부터',
    shop: 'kojic-acid'
  },
  {
    id: 'glutathione', name: '글루타티온', en: 'Glutathione',
    role: '체내 항산화 물질 · 산화 스트레스 방어',
    for: '칙칙한 피부 · 항산화 관리 목적',
    desc: '체내에도 존재하는 항산화 물질로 산화 스트레스로부터 세포를 보호하며 화장품에서 피부톤 관리 성분으로 사용됩니다.',
    pairs: ['비타민 C', '비타민 E'],
    shop: 'glutathione'
  },
  {
    id: 'bisabolol', name: '알파비사보롤', en: 'Bisabolol',
    role: '카모마일 유래 진정 · 민감 피부 톤 케어',
    for: '민감성 · 칙칙한 피부',
    desc: '카모마일 등에 존재하는 성분으로 피부 진정·항염 작용이 알려져 있으며 피부톤 개선 기능성 원료로도 활용됩니다.',
    pairs: ['판테놀', '병풀추출물'],
    note: '완제품은 진정 크림의 전성분에서 찾기'
  },
  {
    id: 'butylresorcinol', name: '4-부틸레조시놀', en: '4-Butylresorcinol',
    role: '고효율 효소 억제 · 짙은 기미 & 색소',
    for: '색소침착 · 기미 고민 피부',
    desc: '멜라닌 생성에 관여하는 티로시나아제 등의 효소 작용을 억제해 기미와 잡티 관리 화장품에 활용됩니다.',
    pairs: ['판테놀', '세라마이드'],
    note: '국소 색소엔 소량만, 자극 확인 후'
  }
];

/* ---------------- PART 4. 주름 및 탄력 관리 성분 8종 (2026-12-08) ----------------
   사용자가 보낸 PART 4 설명 8종(전체 28~35번). role = 핵심 역할 한 줄(카드 헤더 배지),
   desc = 설명, for = 추천 피부, pairs = 함께 쓰면 좋은 성분, shop = SHOP_LINKS id (없으면 링크 없음).
   레티놀은 기존 대표 상품(이니스프리 레티놀 시카 앰플)에 연결하고, 나머지는 이번에 새로 발급했습니다. */
var WRINKLE = [
  {
    id: 'retinol', name: '레티놀', en: 'Retinol',
    role: '비타민 A 유도체 · 턴오버 & 주름·피부결',
    for: '잔주름 · 탄력 저하',
    desc: '비타민 A의 대표 유도체로 피부 세포의 턴오버를 도와 잔주름과 피부결을 관리하는 성분이에요. 자극이 있을 수 있어 소량부터 주 2회씩 늘려요.',
    pairs: ['세라마이드', '판테놀'],
    note: '밤에만, 임신·수유 중엔 피하기',
    shop: 'retinol'
  },
  {
    id: 'retinal', name: '레티날', en: 'Retinal',
    role: '활성형 직전 비타민 A · 빠른 주름·광노화 케어',
    for: '탄력 저하 · 잔주름',
    desc: '레티놀보다 한 단계 활성에 가까운 비타민 A로, 전환 단계가 짧아 주름·광노화 관리에 더 빠르게 작용해요. 대신 자극도 빨리 올 수 있어요.',
    pairs: ['세라마이드', '판테놀'],
    note: '처음엔 주 1~2회, 소량부터',
    shop: 'retinal'
  },
  {
    id: 'retinylp', name: '레티닐팔미테이트', en: 'Retinyl Palmitate',
    role: '순한 비타민 A 계열 · 초기 안티에이징',
    for: '초기 안티에이징',
    desc: '레티놀보다 순한 비타민 A 에스터로 초기 안티에이징 제품에 많이 들어가요. 효과는 완만하지만 자극이 적어 입문용으로 쓰여요.',
    pairs: ['세라마이드', '글리세린'],
    note: '단독보다 크림·에센스 전성분으로'
  },
  {
    id: 'peptide', name: '펩타이드', en: 'Peptide',
    role: '아미노산 단백질 조각 · 탄력 & 컨디션',
    for: '탄력 저하 · 잔주름',
    desc: '아미노산이 몇 개 붙은 단백질 조각으로 피부 컨디션과 탄력 관리를 돕는 성분이에요. 종류가 많아 제품의 펩타이드 조합을 보세요.',
    pairs: ['나이아신아마이드', '히알루론산'],
    shop: 'peptide'
  },
  {
    id: 'adenosine', name: '아데노신', en: 'Adenosine',
    role: '주름 개선 기능성 고시 · 세포 신호 전달',
    for: '잔주름 · 탄력 저하',
    desc: '주름 개선 기능성 화장품의 고시 원료로, 세포 신호 전달을 통해 탄력과 주름 관리를 도와요. 국내 기능성 심사 기준에 들어 있는 성분이에요.',
    pairs: ['펩타이드', '세라마이드'],
    shop: 'adenosine'
  },
  {
    id: 'bakuchiol', name: '바쿠치올', en: 'Bakuchiol',
    role: '식물 유래 레티놀 대안 · 탄력·피부결',
    for: '탄력 저하 · 피부결',
    desc: '식물에서 유래한 레티놀 대안 성분으로 탄력과 피부결을 관리해요. 레티놀보다 자극이 적어 예민한 피부도 시도하기 쉬워요.',
    pairs: ['히알루론산', '세라마이드'],
    note: '레티놀과 같은 날 겹치지 않기',
    shop: 'bakuchiol-b5'
  },
  {
    id: 'vitamine', name: '비타민 E', en: 'Tocopherol',
    role: '지용성 항산화 · 지질 산화 억제 & 보호',
    for: '건성 · 노화 고민',
    desc: '지용성 항산화 성분으로 피부 지질이 산화되는 것을 막아 보호막을 지켜요. 비타민 C·페룰릭애씨드와 함께 쓰면 항산화가 더 오래가요.',
    pairs: ['비타민 C', '페룰릭애씨드'],
    note: '오일 캡슐은 개봉 후 서늘한 곳에',
    shop: 'vitamin-e'
  },
  {
    id: 'ferulic', name: '페룰릭애씨드', en: 'Ferulic Acid',
    role: '식물성 항산화 · 비타민 C·E 시너지',
    for: '광노화 · 칙칙함',
    desc: '식물 세포벽에 있는 항산화 성분으로 비타민 C·E를 안정시키고 시너지를 내요. 광노화와 칙칙한 톤 관리에 쓰여요.',
    pairs: ['비타민 C', '비타민 E'],
    shop: 'ferulic'
  }
];

/* ---------------- PART 5. 각질 및 모공 관리 성분 6종 (2026-12-08) ----------------
   사용자가 보낸 PART 5 설명 6종(전체 36~41번). 살리실릭·글라이콜릭·PHA·LHA는 기존 대표 상품에 연결합니다. */
var EXFOL = [
  {
    id: 'salicylic', name: '살리실릭애씨드', en: 'Salicylic Acid',
    role: '지용성 BHA · 모공 속 피지 & 블랙헤드',
    for: '지성 · 블랙헤드 · 여드름',
    desc: '지용성 BHA로 모공 속 피지와 각질을 녹여 블랙헤드·좁쌀 관리에 쓰여요. 지성·여드름 피부의 대표 각질 성분이에요.',
    pairs: ['판테놀', '나이아신아마이드'],
    note: '저녁에 주 2~3회부터, 낮엔 선크림',
    shop: 'bha'
  },
  {
    id: 'glycolic', name: '글라이콜릭애씨드', en: 'Glycolic Acid',
    role: '저분자 수용성 AHA · 묵은 각질 & 피부결',
    for: '칙칙함 · 거친 피부결',
    desc: '분자가 작은 수용성 AHA로 묵은 각질을 빠르게 정리해 피부결을 매끈하게 해요. 그만큼 자극이 있어 소량부터 써요.',
    pairs: ['히알루론산', '판테놀'],
    note: '밤에만, 다음 날 선크림 필수',
    shop: 'aha-toner'
  },
  {
    id: 'lactic', name: '락틱애씨드', en: 'Lactic Acid',
    role: '보습 겸용 AHA · 부드러운 각질 정돈',
    for: '건성 · 거친 피부',
    desc: 'AHA 중에서도 보습을 함께 주는 성분으로 각질을 부드럽게 정돈하고 당김을 덜해요. 건성·거친 피부에 잘 맞아요.',
    pairs: ['세라마이드', '글리세린'],
    note: '민감하면 5% 이하부터',
    shop: 'lactic'
  },
  {
    id: 'mandelic', name: '만델릭애씨드', en: 'Mandelic Acid',
    role: '큰 분자 AHA · 완만한 각질 & 피부결',
    for: '피부결 · 칙칙함',
    desc: '분자가 커서 천천히 스며드는 AHA로, 자극이 비교적 완만해 각질과 피부결을 부드럽게 관리해요.',
    pairs: ['판테놀', '히알루론산'],
    note: '처음엔 주 1회부터',
    shop: 'mandelic'
  },
  {
    id: 'pha', name: 'PHA', en: 'Polyhydroxy Acid',
    role: '수분 유지 각질 케어 · 민감성 AHA 대안',
    for: '건성 · 민감성 · 거친 피부',
    desc: '분자가 큰 다당류 유래 각질 케어 성분으로, 수분을 끌어당기면서 각질을 정돈해요. AHA가 따가운 피부의 대안이에요.',
    pairs: ['판테놀', '세라마이드'],
    shop: 'pha-toner'
  },
  {
    id: 'lha', name: 'LHA', en: 'Capryloyl Salicylic Acid',
    role: '살리실산 유래 지용성 · 모공 주변 각질',
    for: '지성 · 모공 · 피부결',
    desc: '살리실산에서 유래한 지용성 각질 케어 성분으로, 모공 주변의 묵은 각질과 피지를 부드럽게 정리해요.',
    pairs: ['판테놀', '나이아신아마이드'],
    shop: 'lha-pad'
  }
];

/* ---------------- PART 6. 진정 및 민감성 피부 관리 성분 9종 (2026-12-08) ----------------
   사용자가 보낸 PART 6 설명 9종(전체 42~50번). 병풀·마데카소사이드(같은 시카 크림)·알란토인·오트밀·알로에는
   기존 대표 상품에 연결하고, 비사보롤은 PART 3 알파비사보롤처럼 링크 없이 안내 문구만 씁니다. */
var SOOTHE = [
  {
    id: 'centella', name: '병풀추출물', en: 'Centella Asiatica Extract',
    role: '대표 진정 원료 · 컨디션 회복 & 장벽',
    for: '민감성 · 붉어진 피부',
    desc: '병풀의 대표 진정 원료로 자극받은 피부의 컨디션 회복과 장벽 관리를 도와요. 시카 크림의 핵심 성분이에요.',
    pairs: ['판테놀', '세라마이드'],
    shop: 'madecassoside'
  },
  {
    id: 'madecassoside', name: '마데카소사이드', en: 'Madecassoside',
    role: '병풀 핵심 성분 · 자극 진정 & 보호',
    for: '민감성 · 자극받은 피부',
    desc: '병풀에 들어 있는 핵심 성분 중 하나로 자극을 진정시키고 피부를 보호하는 데 쓰여요.',
    pairs: ['판테놀', '알란토인'],
    shop: 'madecassoside'
  },
  {
    id: 'asiaticoside', name: '아시아티코사이드', en: 'Asiaticoside',
    role: '병풀 유효 성분 · 회복 & 피부 컨디션',
    for: '민감성 · 장벽 관리',
    desc: '병풀의 유효 성분으로 피부 회복과 컨디션 관리를 도와요. 마데카소사이드와 함께 시카 제품에 자주 들어가요.',
    pairs: ['마데카소사이드', '판테놀'],
    note: '전성분에 시카·병풀 제품으로 확인'
  },
  {
    id: 'allantoin', name: '알란토인', en: 'Allantoin',
    role: '피부 보호 & 진정 · 건조·자극 완화',
    for: '민감성 · 건성',
    desc: '피부를 보호하고 진정시키는 성분으로 건조하고 자극받은 피부를 편안하게 해요. 진정 크림·연고에 널리 쓰여요.',
    pairs: ['판테놀', '베타글루칸'],
    shop: 'allantoin'
  },
  {
    id: 'greentea', name: '녹차추출물', en: 'Green Tea Extract',
    role: '카테킨 폴리페놀 · 항산화·진정·피지',
    for: '지성 · 민감성 · 트러블',
    desc: '카테킨 폴리페놀이 풍부한 항산화 진정 원료로, 피지와 트러블이 있는 피부의 컨디션 관리에 쓰여요.',
    pairs: ['나이아신아마이드', '판테놀'],
    shop: 'green-tea'
  },
  {
    id: 'oatmeal', name: '오트밀', en: 'Colloidal Oatmeal',
    role: '미세 귀리 보호막 · 극건조·가려움 완화',
    for: '극건성 · 민감성',
    desc: '미세하게 간 귀리가 피부에 보호막을 만들어 극건조와 가려움을 완화해요. 아토피·민감 피부 로션의 대표 성분이에요.',
    pairs: ['세라마이드', '판테놀'],
    note: '향료 없는 콜로이달 오트밀 제품으로',
    shop: 'oatmeal'
  },
  {
    id: 'aloe', name: '알로에베라', en: 'Aloe Vera',
    role: '다당류 수분 공급 · 열감·건조 진정',
    for: '열감 · 건조 고민',
    desc: '다당류가 풍부해 수분을 공급하고 열감·건조를 진정시켜요. 수분젤·진정 젤의 기본 성분이에요.',
    pairs: ['히알루론산', '판테놀'],
    shop: 'aloe'
  },
  {
    id: 'licorice', name: '감초추출물', en: 'Licorice Root Extract',
    role: '진정 + 멜라닌 억제 · 붉은 톤 케어',
    for: '민감성 · 칙칙함 · 색소침착',
    desc: '감초에서 얻은 진정 성분으로 멜라닌 생성을 억제해 붉은 톤과 색소침착 관리에 함께 쓰여요.',
    pairs: ['나이아신아마이드', '판테놀'],
    note: '전성분에 디글리시리제이트로 표기되기도',
    shop: 'licorice'
  },
  {
    id: 'bisabolol', name: '비사보롤', en: 'Bisabolol',
    role: '카모마일 진정 · 붉은·자극 피부 보호',
    for: '민감성 · 붉은 피부',
    desc: '카모마일에 들어 있는 진정 성분으로 붉어지고 자극받은 피부를 보호해요. 향료가 아닌 진정 원료예요.',
    pairs: ['알란토인', '판테놀'],
    note: '완제품은 진정 크림의 전성분에서 찾기'
  }
];

/* ---------------- PART 7. 항산화 및 피부 보호 성분 4종 (2026-12-08) ----------------
   사용자가 보낸 PART 7 설명 4종(전체 51~54번). 네 성분 모두 이번에 새로 발급한 상품에 연결합니다. */
var ANTIOX = [
  {
    id: 'q10', name: '코엔자임 Q10', en: 'Coenzyme Q10',
    role: '세포 에너지·항산화 · 노화·탄력 방어',
    for: '노화 · 탄력 저하',
    desc: '세포 에너지 대사와 항산화에 관여하는 성분으로 노화와 탄력 저하를 방어해요. 나이 들수록 줄어 피부 관리에 쓰여요.',
    pairs: ['비타민 E', '비타민 C'],
    shop: 'coq10'
  },
  {
    id: 'resveratrol', name: '레스베라트롤', en: 'Resveratrol',
    role: '포도 폴리페놀 · 산화 스트레스 방어',
    for: '노화 · 칙칙함',
    desc: '포도 껍질 등에 있는 폴리페놀로 산화 스트레스를 막아 노화와 칙칙한 톤을 관리해요.',
    pairs: ['비타민 C', '비타민 E'],
    note: '빛과 열에 약해 서늘한 곳에 보관',
    shop: 'resveratrol'
  },
  {
    id: 'astaxanthin', name: '아스타잔틴', en: 'Astaxanthin',
    role: '해양 카로티노이드 · 강력 광노화 방어',
    for: '노화 · 광노화',
    desc: '해양 미세조류에서 얻는 카로티노이드로 자외선·산화 스트레스로부터 피부를 방어해요.',
    pairs: ['비타민 E', '스쿠알란'],
    note: '주황빛이 강해 소량씩',
    shop: 'astaxanthin'
  },
  {
    id: 'catechin', name: '녹차 카테킨', en: 'Green Tea Catechin',
    role: '대표 폴리페놀 · 외부 환경·트러블 방어',
    for: '지성 · 트러블 · 노화',
    desc: '녹차의 대표 폴리페놀로 외부 환경 자극과 트러블을 방어하고 피지 컨디션을 도와요.',
    pairs: ['나이아신아마이드', '판테놀'],
    note: '카테킨 함량 표기 제품이 좋아요',
    shop: 'catechin'
  }
];

/* 절대 같이 쓰면 안 되는 조합 */
var BANS = [
  { a: '애크린겔', b: '파티마겔', why: '건조·각질·따가움 겹침' },
  { a: '애크린겔', b: '레티노이드·아다팔렌', why: '자극 누적' },
  { a: '파티마겔', b: '레티노이드', why: '자극 + 효과 감소' },
  { a: '멜라토닝', b: '각질 제거·필링', why: '색소 부위 자극' },
  { a: '열린 상처', b: '여드름 연고 전부', why: '염증·흉터 악화' },
  { a: 'AHA', b: '레티놀', why: '자극 누적·각질 심해짐' },
  { a: 'BHA', b: '레티놀·바쿠치올', why: '같은 날 겹치면 건조·자극' },
  { a: '아젤라산', b: 'BHA·AHA', why: '따가움·붉은기 겹침' },
  { a: 'BHA', b: '고농도 비타민C', why: '같은 날 자극이 겹침' },
  { a: 'AHA·BHA', b: '다음 날 선크림 없음', why: '색소 침착·붉어짐' },
  { a: '우레아·락틱 바디로션', b: '얼굴', why: '부위별 제품을 나누기' },
  { a: '두피 샴푸·토닉', b: '얼굴·등에 남기', why: '닿으면 따갑고 건조해져요' },
  { a: '굳은살 깎기', b: '마른 발', why: '상처·감염 위험이 커요' }
];

/* ---------------- 내 제품함 (집에 있는 연고·크림) ----------------
   acts: 결과 카드의 act 와 같은 이름 — 보유 제품과 추천 성분을 이어 줍니다.
   group: 제품함에서 묶어 보여 줄 이름, use: 한 줄 용도 */

var PRODUCTS = [
  { id: 'acnon', name: '애크논 크림', ing: '이부프로펜피코놀', acts: ['nsaid'], group: '약국 연고', use: '붓고 아픈 뾰루지에 콕' },
  { id: 'acrin', name: '애크린겔', ing: '살리실산 2%', acts: ['bha'], group: '약국 연고', use: '좁쌀·블랙헤드에 얇게' },
  { id: 'patima', name: '파티마겔 2.5%', ing: '벤조일퍼옥사이드', acts: ['bpo'], group: '약국 연고', use: '고름 올라온 곳에 밤 1번' },
  { id: 'sevita', name: '세비타비겔', ing: '니코틴산아미드 4%', acts: ['niacinamide'], group: '약국 연고', use: '예민한 트러블에 하루 2번' },
  { id: 'azelia', name: '아젤리아 크림', ing: '아젤라산 20%', acts: ['azelaic'], group: '약국 연고', use: '여드름 + 붉은기에' },
  { id: 'melatoning', name: '멜라토닝 크림', ing: '히드로퀴논 2%', acts: ['hydroquinone'], group: '약국 연고', use: '갈색 자국에 자국만' },
  { id: 'noscarna', name: '노스카나겔', ing: '헤파리노이드', acts: ['soothing'], group: '약국 연고', use: '닫힌 흉터·자국에' },
  { id: 'acne-patch', name: '여드름 패치', ing: '하이드로콜로이드', acts: ['patch'], group: '약국 연고', use: '터진 상처에 붙이기' },
  { id: 'panthenol', name: '판테놀(B5) 크림', ing: '판테놀', acts: ['barrier'], group: '스킨케어', use: '건조·따가운 곳에 하루 2번' },
  { id: 'cica', name: '병풀·시카 크림', ing: '마데카소사이드', acts: ['soothing'], group: '스킨케어', use: '붉어지고 따가운 곳에' },
  { id: 'ceramide', name: '세라마이드 장벽 크림', ing: '세라마이드', acts: ['barrier'], group: '스킨케어', use: '세안 후 3분 안에 얇게' },
  { id: 'bha-toner', name: 'BHA 토너·세럼', ing: '살리실산', acts: ['bha'], group: '스킨케어', use: 'T존·모공에 주 2~3회' },
  { id: 'aha-toner', name: 'AHA 토너·세럼', ing: '글리콜산·락틱산', acts: ['aha'], group: '스킨케어', use: '밤에만 주 2~3회' },
  { id: 'pha-toner', name: 'PHA 토너', ing: '글루코노락톤', acts: ['pha'], group: '스킨케어', use: '하얀 각질에 부드럽게' },
  { id: 'niacinamide', name: '나이아신아마이드 세럼', ing: '니코틴산아미드', acts: ['niacinamide'], group: '스킨케어', use: '피지·붉은기에 하루 2번' },
  { id: 'retinol', name: '레티놀·바쿠치올 세럼', ing: '레티놀·바쿠치올', acts: ['bakuchiol'], group: '스킨케어', use: '밤에만, 산 성분과 격일' },
  { id: 'vitc', name: '고함량 비타민C 세럼', ing: '아스코빅애씨드', acts: ['vitaminc'], group: '스킨케어', use: '아침에 바르고 선크림' },
  { id: 'oat', name: '콜로이달 오트밀 로션', ing: '귀리 추출물', acts: ['soothing', 'barrier'], group: '스킨케어', use: '가렵고 건조할 때 하루 2번' },
  { id: 'aloe', name: '알로에·수분젤', ing: '알로에·히알루론산', acts: ['soothing', 'ha'], group: '스킨케어', use: '열 오를 때 얇게' },
  { id: 'ha-serum', name: '히알루론산 수분 세럼', ing: '히알루론산', acts: ['ha'], group: '스킨케어', use: '세안 직후 마르기 전에' }
];

function productById(id) {
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
  return null;
}

/* 직접 추가한 제품 이름에서 성분 계열을 짚어 냅니다 (충돌·추천 연결용) */
var ACT_WORDS = [
  { act: 'bha', re: /살리실|BHA|베타인살리실/i },
  { act: 'aha', re: /AHA|글리콜|락틱|젖산/i },
  { act: 'pha', re: /PHA|글루코노/i },
  { act: 'bpo', re: /벤조일|과산화|파티마/i },
  { act: 'nsaid', re: /이부프로펜|애크논/i },
  { act: 'azelaic', re: /아젤라/i },
  { act: 'niacinamide', re: /나이아신|니코틴/i },
  { act: 'hydroquinone', re: /히드로퀴논|멜라토닝/i },
  { act: 'bakuchiol', re: /레티놀|바쿠치올|아다팔렌|레티노이드/i },
  { act: 'vitaminc', re: /비타민\s*C|아스코빅/i },
  { act: 'barrier', re: /판테놀|세라마이드|장벽|스쿠알란/i },
  { act: 'soothing', re: /병풀|시카|마데카|알로에|오트밀|진정|노스카나/i },
  { act: 'ha', re: /히알루론|수분|아쿠아/i },
  { act: 'patch', re: /패치/i }
];

function guessActs(name) {
  var s = String(name || ''), out = [];
  for (var i = 0; i < ACT_WORDS.length; i++) {
    if (ACT_WORDS[i].re.test(s) && out.indexOf(ACT_WORDS[i].act) === -1) out.push(ACT_WORDS[i].act);
  }
  return out;
}

/* ---------------- 성분 충돌 경고 (결과 상단 빨간 배지) ----------------
   a·b 중 양쪽에서 하나씩이라도 성분 계열이 겹치면 경고.
   why: 이유 한 줄, tip: 격일·아침/저녁 분리 팁 */

var CONFLICT_WARN = [
  {
    a: ['bha', 'aha'], b: ['bakuchiol'],
    tag: 'BHA·AHA × 레티놀/바쿠치올',
    why: '각질 제거와 레티놀이 겹치면 건조·자극이 커져요.',
    tip: '격일로 나눠 쓰고, 같은 날엔 하나만 바르세요.'
  },
  {
    a: ['bpo'], b: ['bakuchiol'],
    tag: '파티마겔 × 레티놀/바쿠치올',
    why: '과산화벤조일이 레티노이드 효과를 떨어뜨려요.',
    tip: '아침 파티마겔 · 밤 레티놀처럼 시간을 나누세요.'
  },
  {
    a: ['bpo'], b: ['bha', 'aha', 'vitaminc'],
    tag: '파티마겔 × 산·비타민C',
    why: '건조·따가움이 겹쳐 장벽이 상해요.',
    tip: '같은 날 겹치지 말고 격일로 나눠 쓰세요.'
  },
  {
    a: ['azelaic'], b: ['aha', 'bha'],
    tag: '아젤라산 × 강한 각질제거',
    why: '따가움·붉은기가 겹쳐 피부가 예민해져요.',
    tip: '아침·저녁으로 나눠 얇게만 바르세요.'
  },
  {
    a: ['vitaminc'], b: ['aha', 'bha'],
    tag: '고함량 비타민C × AHA·BHA',
    why: '산 성분이 같은 날 겹치면 자극이 커져요.',
    tip: '아침 비타민C, 밤 각질 제거로 나누세요.'
  }
];

/* ---------------- 쿠팡 파트너스 대표 상품 (탭 2·탭 3·결과 화면) ----------------
   2026-12-06 발급 14종 + 2026-12-07 발급 11종 + 2026-12-07 추가 발급 5종 + 2026-12-08 홈케어·모공털 생활템 5종
   + 2026-12-08 보습·수분 공급 성분 6종 + 2026-12-08 장벽·유분 보호 성분 6종
   + 2026-12-08 미백·색소침착 관리 성분 4종
   + 2026-12-08 주름·각질·진정·항산화 성분(PART 4~7) 15종 = 단축링크 66종.
   가격은 발급 시점 기준입니다.
   생활템 5종은 HOMECARE_BASE(매일 지키는 홈케어)와 모공 속 털·면도 자국·열감·피지형 모공·건조 잔주름
   결과 카드에만 붙습니다(성분이 아니라 생활용품이라 care·kit 에는 넣지 않음).
   신규 11종: 히알루론산 세럼·EGF 재생 크림·스쿠알란·알란토인 진정 크림·비타민C 세럼·AHA 토너·PHA 토너·
   LHA 모공 패드·블랙헤드 클렌징 오일·순한 선크림·지루성 두피 샴푸(살리실산).
   링크 생성이 제한된 상품(헤드앤숄더 등)은 피해 같은 성분의 대체 상품으로 골랐습니다.
   약국 전용 일반의약품(애크논·애크린겔·파티마겔·세비타비겔·아젤리아·멜라토닝·노스카나 등)은
   쿠팡에서 팔지 않으므로 링크를 붙이지 않습니다. (여드름 패치만 일반 제품으로 연결)
   두피·바디 4종은 파트너스 링크 생성이 제한된 상품(우레온 우레아 바디로션·라보에이치·닥터포헤어 샴푸)을
   피해, 각 성분을 실제로 담은 상품 중 평점·후기가 많은 것으로 골랐습니다.
   추가 5종은 세안제 3종(여드름·지성 젤 폼, 순한 밀크 클렌저, 등드름 SA 바디워시)과
   안구건조 케어 2종(무선 온열 안대, 아이클린 리드클리너)이며, 무방부제 1회용 인공눈물은
   약국·처방 영역이라 링크를 붙이지 않았습니다.
   acts: 결과 카드의 act 와 같은 계열 · care: 성분표(CARE) id · kit: 제품함(PRODUCTS) id */

var SHOP_NOTE = '이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다. · 가격은 2026-12-08 기준이며 변동될 수 있습니다.';

var SHOP_LINKS = [
  {
    id: 'panthenol', ing: '판테놀',
    product: '라로슈포제 뉴 시카플라스트 밤 B5+ 크림, 40ml, 1개',
    price: 22090, url: 'https://link.coupang.com/a/jfXX9jVbOu',
    acts: ['barrier'], care: ['panthenol'], kit: ['panthenol'], hyd: ['panthenol']
  },
  {
    id: 'madecassoside', ing: '병풀·마데카소사이드',
    product: '센텔리안24 타임리버스 제로 마데카 크림, 80ml, 1개',
    price: 11800, url: 'https://link.coupang.com/a/jfYfcLMgGi',
    so: ['centella', 'madecassoside'],
    acts: ['soothing'], care: ['madecassoside'], kit: ['cica']
  },
  {
    id: 'ceramide', ing: '세라마이드',
    product: '일리윤 세라마이드 아토 집중크림, 230ml, 1개',
    price: 11900, url: 'https://link.coupang.com/a/jfYgMDYXnw',
    acts: ['barrier'], care: ['ceramide'], kit: ['ceramide']
  },
  {
    id: 'niacinamide', ing: '나이아신아마이드',
    product: '디오디너리 나이아신아마이드 10% + 징크 1% 에센스, 60ml, 1개',
    price: 14250, url: 'https://link.coupang.com/a/jfYigg0MEK',
    acts: ['niacinamide'], care: [], kit: ['niacinamide']
  },
  {
    id: 'bha', ing: 'BHA (살리실산)',
    product: '폴라초이스 스킨 퍼펙팅 바하 리퀴드 엑스폴리언트 각질제거제, 118ml, 1개',
    price: 31900, url: 'https://link.coupang.com/a/jfYkdpbJ7I',
    ex: ['salicylic'],
    acts: ['bha'], care: ['bha'], kit: ['bha-toner']
  },
  {
    id: 'bakuchiol', ing: '바쿠치올·저자극 레티놀',
    product: '이니스프리 레티놀 시카 모공 흔적 앰플, 30ml, 1개',
    price: 20590, url: 'https://link.coupang.com/a/jfYlN3SnS0',
    acts: ['bakuchiol'], care: ['bakuchiol'], kit: ['retinol']
  },
  {
    id: 'oatmeal', ing: '콜로이드 오트밀',
    product: '아비노 스킨 릴리프 로션, 532ml, 1개',
    price: 16920, url: 'https://link.coupang.com/a/jfYnt1hrOu',
    so: ['oatmeal'],
    acts: [], care: ['oatmeal'], kit: ['oat']
  },
  {
    id: 'azelaic', ing: '아젤라산',
    product: '함익병 아제라인산 붉은기 여드름 크림, 20g, 1개',
    price: 10660, url: 'https://link.coupang.com/a/jfYprHNR1g',
    acts: ['azelaic'], care: [], kit: []
  },
  {
    id: 'aloe', ing: '알로에·수분 진정 젤',
    product: '아로마티카 수딩 알로에 베라 젤, 500ml, 1개',
    price: 10700, url: 'https://link.coupang.com/a/jfYrkVzoo8',
    so: ['aloe'],
    acts: [], care: ['aloe'], kit: ['aloe']
  },
  {
    id: 'patch', ing: '하이드로콜로이드 스팟 패치',
    product: '이지덤 뷰티 스팟패치, 42개입, 1개',
    price: 7190, url: 'https://link.coupang.com/a/jfYsZPuayG',
    acts: ['patch'], care: [], kit: []
  },
  {
    id: 'urea-lotion', ing: '우레아 10% 바디로션',
    product: '파마라인 우레아 10% 바디밀크, 500g, 1개',
    price: 23800, url: 'https://link.coupang.com/a/jf6Nex3OVg',
    acts: ['urea'], care: ['urea'], kit: [], hyd: ['urea']
  },
  {
    id: 'urea-foot', ing: '우레아 9.8% 풋크림',
    product: '더마비 우레아 9.8 풋크림, 80ml, 1개',
    price: 6800, url: 'https://link.coupang.com/a/jf6ajtWYcS',
    acts: ['urea'], care: ['urea'], kit: []
  },
  {
    id: 'vaseline', ing: '바셀린 (오클루시브)',
    product: '바세린 프로텍팅 젤리 멀티밤, 오리지널, 100ml, 2개',
    price: 4330, url: 'https://link.coupang.com/a/jf6b9FN2t2',
    acts: ['occlusive'], care: ['vaseline'], kit: []
  },
  {
    id: 'acid-shampoo', ing: '약산성 두피 샴푸',
    product: '편강율 약산성 두피 샴푸, 500ml, 1개',
    price: 13620, url: 'https://link.coupang.com/a/jf6hQU5FGT',
    acts: ['scalpbarrier'], care: [], kit: []
  },
  {
    id: 'ha-serum', ing: '히알루론산 수분 세럼',
    product: '토리든 다이브인 저분자 히알루론산 세럼, 50ml, 1개',
    price: 14490, url: 'https://link.coupang.com/a/jgBlMYs5mK',
    acts: ['ha'], care: ['ha'], kit: ['ha-serum'], hyd: ['ha']
  },
  {
    id: 'egf-cream', ing: 'EGF 재생·보습 크림',
    product: '피부과 EGF 자생크림 그링드 어성초 시카 크림, 80ml, 1개',
    price: 19400, url: 'https://link.coupang.com/a/jgBnxSE4I0',
    acts: [], care: ['egf'], kit: []
  },
  {
    id: 'squalane', ing: '스쿠알란 보습',
    product: '에스네이처 아쿠아 스쿠알란 세럼, 70ml, 1개',
    price: 19360, url: 'https://link.coupang.com/a/jgBo8Ak8Mm',
    acts: [], care: ['squalane'], kit: []
  },
  {
    id: 'allantoin', ing: '알란토인 진정 크림',
    product: '엘릭서랩 엑소 베리어 엑토인 크림, 50g, 1개',
    price: 13500, url: 'https://link.coupang.com/a/jgBqNUevrU',
    so: ['allantoin'],
    acts: ['soothing'], care: ['allantoin'], kit: []
  },
  {
    id: 'vitaminc', ing: '고함량 비타민C 세럼',
    product: '코스알엑스 어드밴스드 더 비타민C 23 세럼, 20ml, 1개',
    price: 17130, url: 'https://link.coupang.com/a/jgBsv4xhls',
    acts: ['vitaminc'], care: [], kit: ['vitc']
  },
  {
    id: 'aha-toner', ing: 'AHA 토너',
    product: '디오디너리 글리코릭 애시드 7% 엑스폴리에이팅 토너, 100ml, 1개',
    price: 11300, url: 'https://link.coupang.com/a/jgBt6OME6S',
    ex: ['glycolic'],
    acts: ['aha'], care: ['aha'], kit: ['aha-toner']
  },
  {
    id: 'pha-toner', ing: 'PHA 토너',
    product: '이니스프리 화산송이 파하 모공 매끈결 토너, 170ml, 1개',
    price: 9070, url: 'https://link.coupang.com/a/jgBvCsyyC4',
    ex: ['pha'],
    acts: ['pha'], care: ['pha'], kit: ['pha-toner']
  },
  {
    id: 'lha-pad', ing: 'LHA 모공 패드',
    product: '아비브 그린 LHA 모공 패드 클리어 터치, 70매입, 230ml, 1개',
    price: 14680, url: 'https://link.coupang.com/a/jgBxmqs8OW',
    ex: ['lha'],
    acts: [], care: ['lha'], kit: []
  },
  {
    id: 'cleansing-oil', ing: '블랙헤드 클렌징 오일',
    product: '한스킨 클렌징오일 앤 블랙헤드 PHA, 300ml, 1개',
    price: 18390, url: 'https://link.coupang.com/a/jgBy7BdQxo',
    acts: [], care: [], kit: []
  },
  {
    id: 'sun-cream', ing: '순한 선크림 SPF50+',
    product: '라운드랩 1025 독도 선크림 SPF 50+ PA++++, 50ml, 1개',
    price: 13990, url: 'https://link.coupang.com/a/jgBAL95MqG',
    acts: [], care: [], kit: []
  },
  {
    id: 'dandruff-shampoo', ing: '지루성 두피 샴푸',
    product: '메르필 지루성 두피 약산성 샴푸, 310ml, 1개',
    price: 13630, url: 'https://link.coupang.com/a/jgBGx5mydw',
    acts: [], care: ['zincpyrithione'], kit: []
  },
  {
    id: 'cleanser-acne', ing: '여드름·지성 약산성 젤 클렌저',
    product: '닥터지 약산성 클렌징 젤 폼, 200ml, 1개',
    price: 11330, url: 'https://link.coupang.com/a/jh51TnV1Wu',
    acts: [], care: [], kit: []
  },
  {
    id: 'cleanser-dry', ing: '건조·속당김·민감용 순한 밀크 클렌저',
    product: '세타필 젠틀 스킨 클렌저, 473ml, 1개',
    price: 9490, url: 'https://link.coupang.com/a/jh5SMKWkjQ',
    acts: [], care: [], kit: []
  },
  {
    id: 'body-wash', ing: '등드름·모공각화증 각질제거 바디워시',
    product: '세타필 등드름 각질제거 SA 바디워시, 473ml, 1개',
    price: 17760, url: 'https://link.coupang.com/a/jh5Ts34poW',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-warm-mask', ing: '마이봄샘 온찜질용 온열 안대',
    product: '모레아 C타입 무선 온열 안대 (충전기 포함 구성), gray, MOR01',
    price: 36800, url: 'https://link.coupang.com/a/jh5XP841Bc',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-lid-cleanser', ing: '눈꺼풀 세정 티슈·리드 클리너',
    product: '바이오옵틱스 아이클린 리드클리너 눈꺼풀세정제 30p, 60ml, 1개',
    price: 14690, url: 'https://link.coupang.com/a/jh5Yzp0SiW',
    acts: [], care: [], kit: []
  },

  /* ---- 2026-12-08 홈케어·모공털 생활템 5종 ----
     home: true → 결과 카드에서 '성분' 대신 '생활템'으로 묶어 보여 줍니다. */
  {
    id: 'face-towel', ing: '일회용 순면 페이스 타월', tag: '일회용 타월', home: true,
    product: '탐사 일회용 순면 페이스타올, 100매입, 2개',
    price: 9120, url: 'https://link.coupang.com/a/jig780dL52',
    acts: [], care: [], kit: []
  },
  {
    id: 'cotton-pad', ing: '순면 5겹 화장솜', tag: '5겹 화장솜', home: true,
    product: '비타할로 5겹 멀티 화장솜, 80개입, 2개',
    price: 5740, url: 'https://link.coupang.com/a/jiheVQGA7o',
    acts: [], care: [], kit: []
  },
  {
    id: 'humidifier', ing: '탁상용 미니 가습기', tag: '미니 가습기', home: true,
    product: '홈플래닛 무드 라이팅 미스트 분사 USB 미니 가습기 600ml, 화이트, LLD-J261',
    price: 9990, url: 'https://link.coupang.com/a/jihgwZNLYy',
    acts: [], care: [], kit: []
  },
  {
    id: 'pillowcase', ing: '순면 베개커버', tag: '베개커버', home: true,
    product: '퓨리리 지퍼형 순면 양면 베개커버 2p',
    price: 10900, url: 'https://link.coupang.com/a/jihh1wsYKq',
    acts: [], care: [], kit: []
  },
  {
    id: 'shave-gel', ing: '순한 저자극 쉐이빙 젤', tag: '쉐이빙 젤', home: true,
    product: '질레트 정품 시리즈젤 센서티브 스킨 쉐이빙 젤, 195g, 1개',
    price: 5890, url: 'https://link.coupang.com/a/jihjDHDrVs',
    acts: [], care: [], kit: []
  },

  /* ---- 2026-12-08 보습·수분 공급 성분 6종 (36~41번) ----
     성분 이름이 제품명에 있거나, 전성분·공식 설명에서 그 성분이 앞쪽에 오는 제품으로 골랐습니다.
     hyd: 보습 9종(HYDRATION) id */
  {
    id: 'glycerin-serum', ing: '글리세린 앰플 세럼', hyd: ['glycerin'],
    product: 'APLB 글리세린 비타민C 앰플 세럼, 40ml, 1개',
    price: 16680, url: 'https://link.coupang.com/a/jjch8mySmO',
    acts: [], care: [], kit: []
  },
  {
    id: 'betaglucan', ing: '베타글루칸 보습 세럼', hyd: ['betaglucan'],
    product: '아이유닉 베타글루칸 파워 모이스처 세럼, 50ml, 1개',
    price: 20910, url: 'https://link.coupang.com/a/jjckBRBUfB',
    acts: [], care: [], kit: []
  },
  {
    id: 'sodium-pca', ing: '소듐PCA 함유 보습 로션', hyd: ['sodiumpca'],
    product: '세타필 데일리 하이드레이팅 로션, 1개, 88ml',
    price: 17480, url: 'https://link.coupang.com/a/jjcsnJVW0q',
    acts: [], care: [], kit: []
  },
  {
    id: 'trehalose', ing: '트레할로오스 보습 앰플', hyd: ['trehalose'],
    product: '[정품] 오브네쥬 10중 히알루론산 트레할로스 보습 앙퓨제 앰플 모공 탄력 세럼 에센스/PDRN 장벽회복 수분진정 고보습 앰플, 1개, 50ml',
    price: 10990, url: 'https://link.coupang.com/a/jjct3gGn36',
    acts: [], care: [], kit: []
  },
  {
    id: 'butylene-glycol', ing: '부틸렌글라이콜 베이스 토너', hyd: ['butyleneglycol'],
    product: '라운드랩 독도 토너, 500ml, 1개',
    price: 12300, url: 'https://link.coupang.com/a/jjcv8IFoXc',
    acts: [], care: [], kit: []
  },
  {
    id: 'propanediol', ing: '프로판다이올 베이스 보습 크림', hyd: ['propanediol'],
    product: '닥터지 더모이스처 배리어디 인텐스 크림, 100ml, 1개',
    price: 13130, url: 'https://link.coupang.com/a/jjcw2Q4zmu',
    acts: [], care: [], kit: []
  },
  {
    id: 'cholesterol', ing: '콜레스테롤',
    product: '원픽플렉스 세지콜 세라마이드 콜레스테롤 지방산 혼합 원액 지질 장벽 케어 수분 속건조, 1개, 30ml',
    price: 16800, url: 'https://link.coupang.com/a/jjtICjweFo',
    acts: [], care: [], kit: []
  },
  {
    id: 'fatty-acids', ing: '리놀레산(지방산) 로즈힙 오일',
    product: '아로마티카 유기농 로즈힙 오일, 30ml, 1개',
    price: 18600, url: 'https://link.coupang.com/a/jjtOqSlpym',
    acts: [], care: [], kit: []
  },
  {
    id: 'shea-butter', ing: '시어버터',
    product: '더바디샵 시어 바디 버터, 200ml, 1개',
    price: 29600, url: 'https://link.coupang.com/a/jjtJuEB9z2',
    acts: [], care: [], kit: []
  },
  {
    id: 'phytosphingosine', ing: '피토스핑고신',
    product: '셀퓨전씨 약산성 패리어 크림, 55ml, 1개',
    price: 20000, url: 'https://link.coupang.com/a/jjtNhii2RE',
    acts: [], care: [], kit: []
  },
  {
    id: 'mineral-oil', ing: '미네랄오일',
    product: '존슨즈베이비 오일, 500ml, 1개',
    price: 10490, url: 'https://link.coupang.com/a/jjtKiMLK4O',
    acts: [], care: [], kit: []
  },
  {
    id: 'dimethicone', ing: '디메치콘',
    product: '피지오겔 데일리 모이스쳐 테라피 페이셜 크림, 150ml, 1개',
    price: 21670, url: 'https://link.coupang.com/a/jjtK9DSMzk',
    acts: [], care: [], kit: []
  }
,
  {
    id: 'tranexamic', ing: '트라넥사믹애씨드',
    product: '코스드바하 공식 TT 트라넥삼산 10% 미백 앰플 세럼 30ml 잡티 색소침착, 1개',
    price: 13820, url: 'https://link.coupang.com/a/jjtZIZGZPw',
    acts: [], care: [], kit: []
  },
  {
    id: 'alpha-arbutin', ing: '알파알부틴',
    product: '코스알엑스 더 알파 알부틴 2 디스컬러레이션 케어 세럼, 50ml, 1개',
    price: 15170, url: 'https://link.coupang.com/a/jjt0yfPpvM',
    acts: [], care: [], kit: []
  },
  {
    id: 'kojic-acid', ing: '코직애씨드',
    product: '메디큐브 코직 애씨드 터메릭 나이아신아마이드 세럼, 1개, 30ml',
    price: 17590, url: 'https://link.coupang.com/a/jjt1ma6Oia',
    acts: [], care: [], kit: []
  },
  {
    id: 'glutathione', ing: '글루타티온',
    product: '넘버즈인 5번 글루타치온C 흔적 앰플, 30ml, 1개',
    price: 17600, url: 'https://link.coupang.com/a/jjt2eEq5YG',
    acts: [], care: [], kit: []
  },
  {
    id: 'retinol', ing: '레티놀',
    product: '디오디너리 레티놀 0.3% 에멀전, 1개, 30ml',
    price: 17500, url: 'https://link.coupang.com/a/jjwOsrPdsq',
    acts: [], care: [], kit: [],
    wr: ['retinol']
  },
  {
    id: 'retinal', ing: '레티날',
    product: '더마팩토리 레티날 시카 앰플, 30ml, 1개',
    price: 11210, url: 'https://link.coupang.com/a/jjvN7QiRu8',
    acts: [], care: [], kit: [],
    wr: ['retinal']
  },
  {
    id: 'bakuchiol-b5', ing: '바쿠치올',
    product: '더마팩토리 바쿠치올 5% 앰플, 20ml, 1개',
    price: 15450, url: 'https://link.coupang.com/a/jjvPiNMulg',
    acts: [], care: [], kit: [],
    wr: ['bakuchiol']
  },
  {
    id: 'peptide', ing: '펩타이드',
    product: '코스알엑스 더 6 펩타이드 스킨 부스터 세럼, 150ml, 1개',
    price: 14370, url: 'https://link.coupang.com/a/jjvP3ACE1s',
    acts: [], care: [], kit: [],
    wr: ['peptide']
  },
  {
    id: 'adenosine', ing: '아데노신',
    product: 'APLB 아데노신 비타민C 앰플 세럼, 40ml, 1개',
    price: 19670, url: 'https://link.coupang.com/a/jjvQVVwnoi',
    acts: [], care: [], kit: [],
    wr: ['adenosine']
  },
  {
    id: 'vitamin-e', ing: '비타민 E (토코페롤)',
    product: '텐제로 토코페롤 비타민E 앰플, 1개, 50ml',
    price: 7900, url: 'https://link.coupang.com/a/jjvRP6Sk3M',
    acts: [], care: [], kit: [],
    wr: ['vitamine']
  },
  {
    id: 'ferulic', ing: '페룰릭애씨드',
    product: '더마팩토리 퓨어 비타민 C E 페룰릭 앰플, 22ml, 1개',
    price: 11450, url: 'https://link.coupang.com/a/jjvSAlJ2Iu',
    acts: [], care: [], kit: [],
    wr: ['ferulic']
  },
  {
    id: 'lactic', ing: '락틱애씨드',
    product: '디오디너리 랙틱 애시드 5% + HA 세럼, 1개, 30ml',
    price: 15300, url: 'https://link.coupang.com/a/jjvTOih8mG',
    acts: [], care: [], kit: [],
    ex: ['lactic']
  },
  {
    id: 'mandelic', ing: '만델릭애씨드',
    product: '디오디너리 만델릭 애시드 10% HA 세럼, 30ml, 1개',
    price: 14800, url: 'https://link.coupang.com/a/jjvUzhtmiO',
    acts: [], care: [], kit: [],
    ex: ['mandelic']
  },
  {
    id: 'green-tea', ing: '녹차추출물',
    product: '이니스프리 그린티 씨드 히알루론산 세럼, 80ml, 1개',
    price: 18950, url: 'https://link.coupang.com/a/jjvVCXVeJE',
    acts: [], care: [], kit: [],
    so: ['greentea']
  },
  {
    id: 'catechin', ing: '녹차 카테킨',
    product: '이즈앤트리 그린티 프레쉬 세럼, 50ml, 1개',
    price: 19900, url: 'https://link.coupang.com/a/jjvWsXDCYm',
    acts: [], care: [], kit: [],
    so: ['catechin'], ao: ['catechin']
  },
  {
    id: 'licorice', ing: '감초추출물',
    product: '잇츠스킨 감초수딩 히알루론 앰플, 1개, 30ml',
    price: 13500, url: 'https://link.coupang.com/a/jjvXwR02iO',
    acts: [], care: [], kit: [],
    so: ['licorice']
  },
  {
    id: 'coq10', ing: '코엔자임 Q10',
    product: 'APLB 코엔자임Q10 레티놀 앰플 세럼, 40ml, 1개',
    price: 19670, url: 'https://link.coupang.com/a/jjvYlcuPMi',
    acts: [], care: [], kit: [],
    ao: ['q10']
  },
  {
    id: 'resveratrol', ing: '레스베라트롤',
    product: '디오디너리 레스베라트롤 3％ 페룰릭 애시드 3％ 세럼, 30ml, 1개',
    price: 15800, url: 'https://link.coupang.com/a/jjvZlekyya',
    acts: [], care: [], kit: [],
    ao: ['resveratrol']
  },
  {
    id: 'astaxanthin', ing: '아스타잔틴',
    product: '성분에디터 액티브 마린 아스타잔틴 캡슐 세럼, 30ml, 1개',
    price: 8670, url: 'https://link.coupang.com/a/jjv0s1s9XV',
    acts: [], care: [], kit: [],
    ao: ['astaxanthin']
  }
];

/* 고민 질문 기록이 없는 날의 기본 루틴 */
var ROUTINE_BASE = {
  am: ['미지근한 물 세안', '보습 크림', '선크림 SPF30+'],
  pm: ['세안', '보습 크림']
};
