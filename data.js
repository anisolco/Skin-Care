/* ANISOL SKIN GUIDE — 한·영 통합 데이터 (2026-12-09)
   한국어판(쿠팡 파트너스 + 올리브영)과 영어판(아마존 어소시에이츠)을 한 파일에 담았습니다.
   app.js가 고른 언어의 자료만 꺼내 씁니다. 자료 구조는 두 언어가 같고,
   상품 링크·가격·통화 표기만 언어마다 다릅니다.

   var ISG_DATA = { ko: {d: {...}, f: {...}}, en: {d: {...}, f: {...}} };
   d: 질문 흐름·결과·성분·상품 등 자료, f: 자료를 찾는 함수(그 언어의 자료를 봅니다)
   (검사 스크립트가 한국어 부분만 떼어 비교할 수 있게 ISG-DATA:KO:BEGIN/END 표시를 둡니다.) */

var ISG_DATA = (function () {
  'use strict';

  var ko = (function () {
/* ISG-DATA:KO:BEGIN */
/* ANISOL SKIN GUIDE — 피부 고민 질문 (복수 선택 · 복합 해결책)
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
         '눈 · 눈가 케어'는 안구건조 항목 하나만 놓은 독립 묶음,
         '수분 · 보습 성분'은 수분 케어 성분 9종으로 들어가는 독립 묶음,
         '장벽 · 유분 보호 성분'은 장벽·유분 보호 성분 9종으로 들어가는 독립 묶음,
         '미백 · 색소침착 관리 성분'은 미백·색소침착 관리 성분 9종으로 들어가는 독립 묶음,
         '주름 · 탄력 관리 성분'·'각질 · 모공 관리 성분'·'진정 · 민감 피부 성분'·'항산화 · 보호 성분'은
         PART 4~7 성분 8·6·9·4종으로 들어가는 독립 묶음,
         2026-12-23 — Q1의 '세안제 · 클렌징'·'토너 · 첫 수분' 묶음과 각 항목은 없앴습니다.
         세안제·토너 추천은 각 피부 고민 결과 카드 안의 기본 기초 줄(SYNERGY)에서 보여 줍니다. */
      groups: [
        { id: 'acne', label: '여드름 · 흔적' },
        { id: 'rash', label: '발진 · 모낭 트러블' },
        { id: 'scar', label: '흉터 · 자국 케어' },
        { id: 'care', label: '자극 · 건조 · 민감' },
        { id: 'itch', label: '가려움 · 열감' },
        { id: 'pore', label: '모공 · 결 · 탄력' },
        { id: 'body', label: '두피 · 바디 케어' },
        { id: 'eye', label: '눈 · 눈가 케어' },
        { id: 'eyeskin', label: '눈가 잔주름 · 다크서클' },
        { id: 'hyd', label: '수분 · 보습 성분' },
        { id: 'barrier', label: '장벽 · 유분 보호 성분' },
        { id: 'brite', label: '미백 · 색소침착 관리 성분' },
        { id: 'wr', label: '주름 · 탄력 관리 성분' },
        { id: 'ex', label: '각질 · 모공 관리 성분' },
        { id: 'so', label: '진정 · 민감 피부 성분' },
        { id: 'ao', label: '항산화 · 보호 성분' },

        { id: 'inner', label: '이너뷰티 · 피부 영양제' },

        { id: 'tools', label: '뷰티 디바이스 · 도구' }
      ],
      /* 2026-12-10 첫 화면 — 다섯 카테고리(피부 · 바디 · 두피 · 헤어 · 관리).
         카드를 누르면 그 카테고리의 고민 목록이 열리고, `← 카테고리`로 돌아옵니다.
         groups 는 묶음 단위로 들어가는 카테고리, options 는 묶음 하나를 나눌 때
         (두피 · 바디 케어 묶음 → 바디 / 두피 / 헤어) 고민 id 로 지정합니다.
         목록에 없는 id 는 그 판에 항목이 없으므로 그냥 건너뜁니다.
         2026-12-10 밤 — 한 카드에 묶여 있던 `두피·헤어`를 `두피`(비듬·뾰루지)와
         `헤어`(머릿결 4종) 두 카드로 나눠 다섯 카드가 됩니다. */
      categories: [
        { id: 'skin', label: '피부', emoji: '🫧', hint: '얼굴 · 여드름 · 세안', groups: ['acne', 'rash', 'scar', 'care', 'itch', 'pore', 'eyeskin'] },
        { id: 'body', label: '바디', emoji: '🧴', hint: '몸 · 팔다리 · 발', options: ['body-dry', 'kp', 'body-bacne', 'underarm', 'body-elbows', 'callus',
          'body-ingrown', 'body-odor', 'stretchred', 'stretchwhite', 'cellulite'] },
        { id: 'scalp', label: '두피', emoji: '💆', hint: '비듬 · 기름 · 건조 · 탈모 · 열감', options: ['dandruff', 'scalpacne', 'scalp-greasy', 'scalp-tight', 'scalp-hairloss', 'scalp-heat'] },
        { id: 'hair', label: '헤어', emoji: '💇', hint: '푸석 · 손상 · 열 · 윤기 · 엉킴',
          options: ['hair-dry', 'hair-damaged', 'hair-frizzy', 'hair-flat',
                    'hair-heat', 'hair-shine', 'hair-color', 'hair-tangle', 'hair-static'] },
        { id: 'care', label: '관리', emoji: '✨', hint: '성분 · 눈가 · 루틴', groups: ['eye', 'hyd', 'barrier', 'brite', 'wr', 'ex', 'so', 'ao'] },
        { id: 'inner', label: '이너뷰티', emoji: '💊', hint: '피부 영양제 · 식이',
          options: ['inneracne', 'innerdry', 'innertone', 'innerlift'] },
        /* 2026-12-11 사용자 확정 — 바르는 성분과 분리한 도구·기기 카테고리.
           테무 괄사는 성분 대표 상품에서 빼고 이 카드 안에만 둡니다. */
        { id: 'tools', label: '뷰티 디바이스 · 도구', emoji: '🛠️', hint: '괄사 · 쿨러 · 두피 브러시',
          options: ['guasha-face', 'guasha-body', 'cooling-tool', 'scalp-brush'] }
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
        { id: 'underarm', label: '겨드랑이·사타구니가 어두워요', short: '접힌 부위 착색', icon: 'mark', group: 'body', hint: '마찰·제모 자국', result: 'underarm-dark' },
        { id: 'cellulite', label: '허벅지·엉덩이가 울퉁불퉁해요 (셀룰라이트)', short: '셀룰라이트', icon: 'pores', group: 'body', hint: '피하지방 결', result: 'cellulite' },
        { id: 'stretchred', label: '튼살이 붉거나 보라색이에요 (초기)', short: '붉은 튼살', icon: 'line', group: 'body', hint: '최근에 생김', result: 'stretch-red' },
        { id: 'stretchwhite', label: '튼살이 흰색·살색으로 오래됐어요', short: '흰 튼살', icon: 'line', group: 'body', hint: '오래된 흉터 조직', result: 'stretch-white' },
        { id: 'body-bacne', label: '등·가슴에 여드름(등드름)이 올라와요', short: '등드름·가슴드름', icon: 'bump', group: 'body', hint: '땀·마찰 뒤 반복', next: 'q2bb' },
        { id: 'body-elbows', label: '팔꿈치·무릎이 까맣고 각질이 일어요', short: '팔꿈치·무릎', icon: 'mark', group: 'body', hint: '색소·두꺼운 각질', result: 'body-elbows' },
        { id: 'body-dry', label: '몸이 건조해요', short: '바디 건조함', icon: 'dry', group: 'body', hint: '겨울·샤워 뒤 당김', result: 'body-dry' },
        { id: 'body-odor', label: '땀·체취·겨드랑이 냄새가 신경 쓰여요', short: '땀·체취', icon: 'drop', group: 'body', hint: '데오도란트·데오 세정', result: 'body-odor' },
        { id: 'body-ingrown', label: '제모·면도한 자리에 붉은 뾰루지가 반복돼요', short: '인그로운 헤어', icon: 'fuzz', group: 'body', hint: '면도·왁싱 뒤', result: 'body-ingrown' },
        { id: 'hair-dry', label: '푸석하고 건조한 머릿결이에요', short: '푸석한 머릿결', icon: 'dry', group: 'body', hint: '수분·윤기 부족', result: 'hair-dry' },
        { id: 'hair-damaged', label: '염색·탈색·열 손상모예요', short: '손상모', icon: 'line', group: 'body', hint: '끊어짐·갈라짐', result: 'hair-damaged' },
        { id: 'hair-frizzy', label: '부스스하고 엉키는 반곱슬이에요', short: '부스스 반곱슬', icon: 'fuzz', group: 'body', hint: '습기·정전기', result: 'hair-frizzy' },
        { id: 'hair-flat', label: '힘없이 축 처지는 가는 모발이에요', short: '가늘고 처짐', icon: 'spark', group: 'body', hint: '볼륨 부족·금방 떡짐', result: 'hair-flat' },
        { id: 'hair-heat', label: '고데기·드라이 열 손상이 걱정돼요', short: '열 손상 보호', icon: 'heat', group: 'body', hint: '히트 프로텍트', result: 'hair-heat' },
        { id: 'hair-shine', label: '머릿결에 윤기가 없고 칙칙해요', short: '윤기·칙칙함', icon: 'spark', group: 'body', hint: '광택·윤기', result: 'hair-shine' },
        { id: 'hair-color', label: '염색·탈색한 머리가 노랗게 빠져요', short: '물빠짐·노란기', icon: 'drop', group: 'body', hint: '컬러 유지', result: 'hair-color' },
        { id: 'hair-tangle', label: '머리가 심하게 엉켜 빗질에 끊겨요', short: '엉킴·끊어짐', icon: 'fuzz', group: 'body', hint: '디탱글링', result: 'hair-tangle' },
        { id: 'hair-static', label: '겨울에 정전기로 잔머리가 들떠요', short: '정전기·잔머리', icon: 'spark', group: 'body', hint: '안티 스태틱', result: 'hair-static' },
        { id: 'scalp-greasy', label: '두피가 기름지고 떡져요 (정수리 냄새)', short: '기름·떡짐', icon: 'drop', group: 'body', hint: '피지·냄새', result: 'scalp-greasy' },
        { id: 'scalp-tight', label: '두피가 건조하고 당기거나 가려워요', short: '건조·가려움', icon: 'dry', group: 'body', hint: '당김·각질', result: 'scalp-tight' },
        { id: 'scalp-hairloss', label: '머리카락이 많이 빠져요 (탈모 고민)', short: '머리카락 빠짐', icon: 'line', group: 'body', hint: '가르마·정수리', result: 'scalp-hairloss' },
        { id: 'scalp-heat', label: '두피가 뜨겁고 붉어요', short: '두피 열감', icon: 'heat', group: 'body', hint: '열감·붉음', result: 'scalp-heat' },
        { id: 'eyedry', label: '눈이 뻑뻑하고 건조해요 (안구건조)', short: '안구건조 케어', icon: 'eye', group: 'eye', next: 'q2ed' },
        { id: 'eye-wrinkle', label: '눈가 잔주름·다크서클이 신경 쓰여요', short: '눈가 잔주름·다크서클', icon: 'eye', group: 'eyeskin', hint: '붓기·칙칙함·잔주름', result: 'eye-wrinkle' },
        { id: 'hydcare', label: '수분·보습, 어떤 성분이 맞을까요?', short: '수분 성분 고르기', icon: 'drop', group: 'hyd', next: 'q2hd' },
        { id: 'barcare', label: '장벽·유분 보호, 어떤 성분이 맞을까요?', short: '장벽 성분 고르기', icon: 'shield', group: 'barrier', next: 'q2br' },
        { id: 'brightcare', label: '미백·색소침착, 어떤 성분이 맞을까요?', short: '미백 성분 고르기', icon: 'mark', group: 'brite', next: 'q2bri' },
        { id: 'wrcare', label: '주름·탄력, 어떤 성분이 맞을까요?', short: '주름 성분 고르기', icon: 'line', group: 'wr', next: 'q2wr' },
        { id: 'excare', label: '각질·모공, 어떤 성분이 맞을까요?', short: '각질 성분 고르기', icon: 'flake', group: 'ex', next: 'q2ex' },
        { id: 'socare', label: '진정·민감, 어떤 성분이 맞을까요?', short: '진정 성분 고르기', icon: 'blush', group: 'so', next: 'q2so' },
        { id: 'aocare', label: '항산화·보호, 어떤 성분이 맞을까요?', short: '항산화 성분 고르기', icon: 'shield', group: 'ao', next: 'q2ao' },
        /* 2026-12-11 이너뷰티 4트랙 */
        { id: 'inneracne', label: '영양제로 여드름·피지를 같이 챙기고 싶어요', short: '여드름 영양제', icon: 'pill', group: 'inner', hint: '아연·오메가3', result: 'inner-acne' },
        { id: 'innerdry', label: '영양제로 건조·장벽을 채우고 싶어요', short: '건조 영양제', icon: 'pill', group: 'inner', hint: '세라마이드·히알루론산', result: 'inner-dry' },
        { id: 'innertone', label: '영양제로 기미·칙칙함을 챙기고 싶어요', short: '기미 영양제', icon: 'pill', group: 'inner', hint: '비타민C·E', result: 'inner-tone' },
        { id: 'innerlift', label: '영양제로 탄력·주름을 챙기고 싶어요', short: '탄력 영양제', icon: 'pill', group: 'inner', hint: '콜라겐·비타민C', result: 'inner-lift' },
        { id: 'guasha-face', label: '크림·오일 바른 뒤 괄사로 눈가·얼굴 붓기를 쓸어내리고 싶어요', short: '얼굴 괄사', icon: 'ring', group: 'tools', hint: '붓기·결 정리', result: 'tool-guasha-face' },
        { id: 'guasha-body', label: '허벅지·엉덩이 셀룰라이트 결을 괄사로 부드럽게 밀고 싶어요', short: '바디 괄사', icon: 'line', group: 'tools', hint: '셀룰라이트·붓기', result: 'tool-guasha-body' },
        { id: 'cooling-tool', label: '열감·붓기를 냉찜질 쿨러로 가라앉히고 싶어요', short: '냉찜질 쿨러', icon: 'heat', group: 'tools', hint: '열감·붓기 진정', result: 'tool-cooling' },
        { id: 'scalp-brush', label: '두피 마사지 브러시로 감을 때 두피를 시원하게 하고 싶어요', short: '두피 브러시', icon: 'shield', group: 'tools', hint: '두피 세정·마사지', result: 'tool-scalp-brush' },
        { id: 'scar-raised', label: '자국이 1주 넘게 붉거나 볼록해요', short: '볼록한 흉터', icon: 'line', group: 'scar', hint: '1주 이상 된 흉터', result: 'scar-raised' }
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
        { id: 'closed', label: '상처가 막 닫힌 직후', short: '상처 아뭄 직후', icon: 'ring', hint: '딱지가 떨어진 뒤', result: 'healed' }
      ]
    },

    /* Q2-BB — 등드름: 곰팡이(말라세지아)인지 염증인지 (2026-12-12) */
    q2bb: {
      q: '등드름이 어떤 양상인가요?',
      sub: '가렵고 같은 크기로 여럿인지, 붉고 아프게 곪는지 봐 주세요.',
      options: [
        { id: 'malassezia', label: '가렵고 같은 크기로 여럿 · 땀 뒤 반복', short: '가려운 등드름', icon: 'itch', hint: '말라세지아 의심', result: 'body-bacne-malassezia' },
        { id: 'inflamed', label: '붉고 아프게 곪는 편', short: '곪는 등드름', icon: 'pus', hint: '세균성 염증', result: 'body-bacne' }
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
        { id: 'barrier', label: '물·순한 크림만 닿아도 따갑고 화끈거림 (장벽 약화)', short: '장벽 손상', icon: 'ring', result: 'barrier' }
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

    /* Q2-TN — 토너 추천 (피부 상태 5가지, 2026-12-22) */
    q2tn: {
      q: '지금 토너가 필요한 피부 상태는요?',
      sub: '토너는 지금 피부에 맞는 제형부터 고르면 돼요.',
      options: [
        { id: 'hydrate', label: '속이 당기고 건조해요 — 수분 · 속건조', short: '수분·속건조', icon: 'drop', hint: '히알루론산 · 베타글루칸 · 글리세린', result: 'toner-hydration' },
        { id: 'soothe', label: '붉어지고 열감이 있어요 — 진정 · 홍조 · 민감', short: '진정·홍조·민감', icon: 'blush', hint: '시카 · 판테놀 · 어성초', result: 'toner-soothing' },
        { id: 'barrier', label: '건조하고 장벽이 약해요 — 장벽 · 극건성', short: '장벽·극건성', icon: 'shield', hint: '세라마이드 · 판테놀 · 밀키', result: 'toner-barrier' },
        { id: 'oily', label: '번들거리고 트러블이 올라와요 — 지성 · 트러블 · 모공', short: '지성·트러블·모공', icon: 'pores', hint: '나이아신아마이드 · 약산성 · 살리실산', result: 'toner-oily' },
        { id: 'exfol', label: '각질이 들뜨고 결이 거칠어요 — 각질 · 거친 결', short: '각질·거친 결', icon: 'flake', hint: 'PHA · AHA · BHA', result: 'toner-exfol' }
      ]
    },

    /* Q2-HD — 수분 케어 성분 9종 (성분 이름 대신 고민 문장으로 고르기)
       성분표 PART 1의 9종과 같은 성분입니다. 고른 결과(hyd-*)는 카드에서
       설명·추천 피부·궁합·주의사항·쿠팡 추천 제품으로 이어집니다. */
    q2hd: {
      q: '지금 피부에 필요한 수분 케어는요?',
      sub: '성분 9가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'ha', label: '속이 당기고 당장 수분을 꽉 채우고 싶어요', short: '히알루론산', icon: 'drop', hint: "수분을 끌어당겨 겉과 속의 당김을 채워요", result: 'hyd-ha' },
        { id: 'glycerin', label: '무난하고 순하게 촉촉한 기본 보습이 필요해요', short: '글리세린', icon: 'drop', hint: "공기와 피부 속 수분을 끌어당기는 기본 보습제예요", result: 'hyd-glycerin' },
        { id: 'panthenol', label: '피부가 예민하고 따가워서 장벽 진정이 먼저예요', short: '판테놀', icon: 'spark', hint: "피부 속에서 비타민 B5로 바뀌어 진정과 보습을 도와요", result: 'hyd-panthenol' },
        { id: 'betaglucan', label: '붉어지고 예민한데 수분과 진정을 같이 챙기고 싶어요', short: '베타글루칸', icon: 'ring', hint: "귀리·효모에서 온 다당류로 수분을 잡고 진정해요", result: 'hyd-betaglucan' },
        { id: 'urea', label: '피부가 거칠고 각질이 일어나 매끈하게 정리하고 싶어요', short: '우레아', icon: 'flake', hint: "저농도는 수분을 잡고 10% 이상은 두꺼운 각질을 풀어요", result: 'hyd-urea' },
        { id: 'sodiumpca', label: '겉은 번들거리거나 금방 건조해져 수분 유지력이 부족해요', short: '소듐PCA', icon: 'dry', hint: "피부가 스스로 만드는 보습인자로 각질층 수분을 붙잡아요", result: 'hyd-sodiumpca' },
        { id: 'trehalose', label: '바르고 나면 수분이 금방 날아가서 오래 붙잡고 싶어요', short: '트레할로오스', icon: 'drop', hint: "당류 보습제로 수분이 날아가는 걸 늦춰요", result: 'hyd-trehalose' },
        { id: 'propanediol', label: '끈적임 없이 산뜻하게 발리고 흡수가 잘 되는 걸 원해요', short: '프로판다이올', icon: 'spark', hint: "수분을 끌어당기고 다른 성분이 잘 스미게 도와요", result: 'hyd-propanediol' },
        { id: 'butyleneglycol', label: '가볍고 촉촉한 스킨·토너 타입으로 결을 정돈하고 싶어요', short: '부틸렌글라이콜', icon: 'ring', hint: "촉촉한 사용감을 주고 원료를 잘 녹여 퍼지게 해요", result: 'hyd-butyleneglycol' }
      ]
    },

    /* Q2-BR — 장벽·유분 보호 성분 9종 (성분 이름 대신 고민 문장으로 고르기)
       성분표 PART 2의 9종과 같은 성분입니다. 고른 결과(barrier-*)는 카드에서
       설명·추천 피부·궁합·주의사항·쿠팡 추천 제품으로 이어집니다. */
    q2br: {
      q: '지금 피부에 필요한 장벽·유분 보호는요?',
      sub: '성분 9가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'ceramide', label: '피부 장벽이 무너지고 예민해서 각질층부터 탄탄하게 채우고 싶어요', short: '세라마이드', icon: 'shield', hint: "각질층 지질을 채워 무너진 장벽을 다시 세워요", result: 'barrier-ceramide' },
        { id: 'cholesterol', label: '세라마이드와 함께 무너진 피부 보호막의 지질 균형을 맞추고 싶어요', short: '콜레스테롤', icon: 'ring', hint: "세라마이드·지방산과 함께 장벽 지질의 한 축을 채워요", result: 'barrier-cholesterol' },
        { id: 'fattyacids', label: '피부가 거칠고 푸석해서 장벽 지질과 부드러운 결을 함께 챙기고 싶어요', short: '지방산', icon: 'line', hint: "지질 구조를 이루어 거친 피부 결을 부드럽게 해요", result: 'barrier-fattyacids' },
        { id: 'squalane', label: '무겁고 끈적이지 않는 가벼운 유분막으로 수분 증발만 막고 싶어요', short: '스쿠알란', icon: 'drop', hint: "피부 유분과 비슷한 가벼운 막으로 수분을 잡아요", result: 'barrier-squalane' },
        { id: 'shea', label: '피부가 아주 건조하고 거칠어서 진하고 풍부한 유분 보호가 필요해요', short: '시어버터', icon: 'flake', hint: "풍부한 식물성 유분으로 극건조 피부를 덮어요", result: 'barrier-shea' },
        { id: 'phytosphingosine', label: '민감해진 피부의 장벽 컨디션과 균형을 함께 다독이고 싶어요', short: '피토스핑고신', icon: 'spark', hint: "세라마이드가 되는 재료로 장벽과 컨디션을 도와요", result: 'barrier-phytosphingosine' },
        { id: 'petrolatum', label: '피부가 갈라지고 극도로 건조해 수분이 날아가지 않게 꽉 막아 주고 싶어요', short: '페트롤라툼', icon: 'alert', hint: "수분이 새지 않게 가장 강하게 덮는 밀폐막이에요", result: 'barrier-petrolatum' },
        { id: 'mineraloil', label: '자극 걱정 적은 순한 오일 막으로 거칠고 건조한 피부를 감싸고 싶어요', short: '미네랄오일', icon: 'drop', hint: "자극 적고 안정적인 오일막으로 수분 증발을 막아요", result: 'barrier-mineraloil' },
        { id: 'dimethicone', label: '피부 표면을 매끄럽게 감싸면서 화장품 발림성과 보호막을 높이고 싶어요', short: '디메치콘', icon: 'line', hint: "매끈한 실리콘 막을 만들어 발림성과 피부결을 좋게 해요", result: 'barrier-dimethicone' }
      ]
    },

    /* Q2-BRI — 미백·색소침착 관리 성분 9종 (성분 이름 대신 고민 문장으로 고르기)
       성분표 PART 3의 9종과 같은 성분입니다. 고른 결과(bright-*)는 카드에서
       설명·추천 피부·궁합·주의사항·쿠팡 추천 제품으로 이어집니다. */
    q2bri: {
      q: '지금 피부에 필요한 미백·색소침착 케어는요?',
      sub: '성분 9가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'vitaminc', label: '피부톤이 칙칙하고 탄력도 떨어져서 항산화랑 미백을 같이 챙기고 싶어요', short: '비타민C', icon: 'spark', hint: "항산화 보조 성분으로 멜라닌 생성과 톤을 돕고, 자외선 차단은 따로 챙겨요", result: 'bright-vitaminc' },
        { id: 'niacinamide', label: '잡티 미백은 물론 피지 조절과 피부 장벽까지 한 번에 관리하고 싶어요', short: '나이아신아마이드', icon: 'mark', hint: "멜라닌 이동을 막고 피지·장벽까지 함께 챙겨요", result: 'bright-niacinamide' },
        { id: 'arbutin', label: '눈에 띄는 잡티와 기미를 자극 적은 미백 성분으로 집중 관리하고 싶어요', short: '알파알부틴', icon: 'mark', hint: "티로시나아제를 억제해 잡티·기미를 옅게 해요", result: 'bright-arbutin' },
        { id: 'tranexamic', label: '기미랑 트러블 지나간 뒤 남은 색소침착이 잘 안 옅어져요', short: '트라넥사믹', icon: 'line', hint: "색소 침착 신호를 케어해 기미·붉은 자국 톤을 정돈해요", result: 'bright-tranexamic' },
        { id: 'azelaic', label: '여드름이 올라오면서 붉은 자국과 색소침착이 같이 남아요', short: '여드름 자국·톤', icon: 'bump', hint: "붉은 자국은 나이아신아마이드, 색소는 트라넥삼산·알파알부틴이 나눠 맡아요", result: 'bright-azelaic' },
        { id: 'kojic', label: '전반적으로 칙칙한 피부톤과 잡티·색소침착을 맑게 개선하고 싶어요', short: '코직애씨드', icon: 'dry', hint: "멜라닌을 만드는 효소를 억제해 칙칙한 톤을 밝혀요", result: 'bright-kojic' },
        { id: 'glutathione', label: '피부가 쉽게 칙칙해지고 피로해 보여 항산화 톤 케어가 필요해요', short: '글루타티온', icon: 'ring', hint: "체내 항산화 물질로 산화 스트레스에서 피부를 지켜요", result: 'bright-glutathione' },
        { id: 'bisabolol', label: '피부가 민감해서 자극 없는 성분으로 진정과 피부톤 관리를 같이 하고 싶어요', short: '비사보롤', icon: 'blush', hint: "카모마일 유래 진정 성분으로 민감한 피부 톤을 가라앉혀요", result: 'bright-bisabolol' },
        { id: 'butylresorcinol', label: '깊고 짙은 기미와 국소 색소침착을 타깃으로 확실하게 관리하고 싶어요', short: '4-부틸레조시놀', icon: 'pores', hint: "멜라닌 효소를 강하게 억제해 짙은 기미·색소에 써요", result: 'bright-butylresorcinol' }
      ]
    },

    /* Q2-WR — 주름·탄력 관리 성분 8종 (성분 이름 대신 고민 문장으로 고르기)
       성분표 PART 4의 8종과 같은 성분입니다. 고른 결과(wr-*)는 카드에서
       설명·추천 피부·궁합·주의사항·쿠팡 추천 제품으로 이어집니다. */
    q2wr: {
      q: '지금 피부에 필요한 주름·탄력 케어는요?',
      sub: '성분 8가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'retinol', label: '잔주름과 피부결을 정석대로 관리하고 싶어요', short: '레티놀', icon: 'line', hint: "비타민 A 유도체로 턴오버를 올려 주름·피부결을 개선해요", result: 'wr-retinol' },
        { id: 'retinal', label: '주름과 광노화를 더 빠르게 잡고 싶어요', short: '레티날', icon: 'spark', hint: "비타민 A 전환 단계가 짧은 레티노이드 — 실제 효과·자극은 농도와 제형에 따라 달라요", result: 'wr-retinal' },
        { id: 'retinylp', label: '처음이라 자극 적은 비타민 A로 시작하고 싶어요', short: '레티닐팔미테이트', icon: 'ring', hint: "순한 비타민 A 에스터 — 주름 개선 근거는 제한적이에요", result: 'wr-retinylp' },
        { id: 'peptide', label: '탄력과 피부 컨디션을 함께 끌어올리고 싶어요', short: '펩타이드', icon: 'drop', hint: "아미노산 조각으로 탄력과 피부 컨디션을 채워요", result: 'wr-peptide' },
        { id: 'adenosine', label: '주름 개선 기능성 성분으로 확실하게 가고 싶어요', short: '아데노신', icon: 'shield', hint: "세포에 신호를 보내 주름 개선을 돕는 기능성 성분이에요", result: 'wr-adenosine' },
        { id: 'bakuchiol', label: '레티놀이 따가워서 순한 대안이 필요해요', short: '바쿠치올', icon: 'flake', hint: "자극 적은 식물 유래 레티놀 대안으로 탄력·결을 도와요", result: 'wr-bakuchiol' },
        { id: 'vitamine', label: '건조하고 노화된 피부를 항산화로 지키고 싶어요', short: '비타민 E', icon: 'blush', hint: "지용성 항산화로 지질이 산화되는 걸 막아요", result: 'wr-vitamine' },
        { id: 'ferulic', label: '광노화와 칙칙한 톤을 항산화로 함께 챙기고 싶어요', short: '페룰릭애씨드', icon: 'mark', hint: "식물성 항산화로 비타민 C·E가 오래 일하게 도와요", result: 'wr-ferulic' }
      ]
    },

    /* Q2-EX — 각질·모공 관리 성분 6종 (성분표 PART 5와 같은 6종) */
    q2ex: {
      q: '지금 피부에 필요한 각질·모공 케어는요?',
      sub: '성분 6가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'salicylic', label: '모공 속 피지와 블랙헤드가 신경 쓰여요', short: '살리실릭애씨드', icon: 'pores', hint: "지용성 BHA로 모공 속 피지와 블랙헤드를 녹여요", result: 'ex-salicylic' },
        { id: 'glycolic', label: '묵은 각질과 거친 피부결을 확실히 정리하고 싶어요', short: '글라이콜릭애씨드', icon: 'spark', hint: "저분자 수용성 AHA로 묵은 각질을 빠르게 정돈해요", result: 'ex-glycolic' },
        { id: 'lactic', label: '건조한데 각질이 일어 보습까지 같이 챙기고 싶어요', short: '락틱애씨드', icon: 'dry', hint: "보습을 겸하는 AHA로 부드럽게 각질을 정돈해요", result: 'ex-lactic' },
        { id: 'mandelic', label: '자극 적은 각질 케어로 피부결만 다듬고 싶어요', short: '만델릭애씨드', icon: 'ring', hint: "분자가 큰 AHA로 자극 적게 천천히 각질을 풀어요", result: 'ex-mandelic' },
        { id: 'pha', label: 'AHA가 따가워서 민감성도 쓸 수 있는 각질 케어가 필요해요', short: 'PHA', icon: 'shield', hint: "수분을 잡으면서 각질을 풀어 민감성 피부에 맞아요", result: 'ex-pha' },
        { id: 'lha', label: '모공 주변 각질과 피지를 부드럽게 정리하고 싶어요', short: 'LHA', icon: 'dots', hint: "살리실산에서 온 지용성 각질제로 모공 주변을 정돈해요", result: 'ex-lha' }
      ]
    },

    /* Q2-SO — 진정·민감 피부 관리 성분 9종 (성분표 PART 6과 같은 9종) */
    q2so: {
      q: '지금 피부에 필요한 진정·민감 케어는요?',
      sub: '성분 9가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'centella', label: '붉어지고 예민해진 피부를 대표 진정 원료로 달래고 싶어요', short: '병풀추출물', icon: 'blush', hint: "병풀의 대표 진정 원료로 자극받은 피부 회복을 도와요", result: 'so-centella' },
        { id: 'madecassoside', label: '자극받은 부위를 병풀 핵심 성분으로 진정시키고 싶어요', short: '마데카소사이드', icon: 'ring', hint: "병풀의 핵심 성분으로 자극을 진정하고 피부를 보호해요", result: 'so-madecassoside' },
        { id: 'asiaticoside', label: '무너진 피부 컨디션과 회복을 함께 챙기고 싶어요', short: '아시아티코사이드', icon: 'spark', hint: "병풀의 유효 성분으로 회복과 피부 컨디션을 도와요", result: 'so-asiaticoside' },
        { id: 'allantoin', label: '건조하고 자극받은 피부를 편안하게 보호하고 싶어요', short: '알란토인', icon: 'shield', hint: "피부를 덮어 보호하고 건조·자극을 진정 케어해요", result: 'so-allantoin' },
        { id: 'greentea', label: '지성인데 민감해서 진정과 피지 관리를 같이 하고 싶어요', short: '녹차추출물', icon: 'drop', hint: "카테킨 폴리페놀로 항산화·진정·피지 조절을 함께 해요", result: 'so-greentea' },
        { id: 'oatmeal', label: '아주 건조하고 가려운 피부를 귀리 보호막으로 달래고 싶어요', short: '오트밀', icon: 'dry', hint: "귀리 가루가 보호막을 만들어 극건조·건조 불편감을 눅여 줘요", result: 'so-oatmeal' },
        { id: 'aloe', label: '열이 오르고 건조한 피부를 시원하게 진정시키고 싶어요', short: '알로에베라', icon: 'heat', hint: "다당류 수분으로 열감과 건조를 시원하게 진정해요", result: 'so-aloe' },
        { id: 'licorice', label: '붉은 톤과 칙칙한 색소를 진정 성분으로 같이 관리하고 싶어요', short: '감초추출물', icon: 'mark', hint: "진정과 멜라닌 억제를 함께 해 붉은 톤을 가라앉혀요", result: 'so-licorice' },
        { id: 'bisabolol', label: '카모마일 진정 성분으로 붉은 피부를 보호하고 싶어요', short: '비사보롤', icon: 'blush', hint: "카모마일 진정 성분으로 붉고 예민한 피부를 보호해요", result: 'so-bisabolol' }
      ]
    },

    /* Q2-AO — 항산화·피부 보호 성분 4종 (성분표 PART 7과 같은 4종) */
    q2ao: {
      q: '지금 피부에 필요한 항산화·보호 케어는요?',
      sub: '성분 4가지의 역할을 고민 문장으로 바꿨어요. 제일 가까운 하나를 골라 주세요.',
      options: [
        { id: 'q10', label: '노화와 탄력 저하를 세포 에너지부터 방어하고 싶어요', short: '코엔자임 Q10', icon: 'shield', hint: "세포 에너지 대사를 돕고 항산화로 노화·탄력 저하를 막아요", result: 'ao-q10' },
        { id: 'resveratrol', label: '산화 스트레스로 칙칙해진 피부를 관리하고 싶어요', short: '레스베라트롤', icon: 'ring', hint: "포도 폴리페놀로 산화 스트레스에서 피부를 지켜요", result: 'ao-resveratrol' },
        { id: 'astaxanthin', label: '광노화와 자외선 자극을 강하게 방어하고 싶어요', short: '아스타잔틴', icon: 'heat', hint: "항산화 보조 성분 — 자외선 차단을 대신하지 못해요", result: 'ao-astaxanthin' },
        { id: 'catechin', label: '외부 환경과 트러블을 폴리페놀로 방어하고 싶어요', short: '녹차 카테킨', icon: 'drop', hint: "녹차의 대표 폴리페놀로 외부 자극과 트러블을 막아요", result: 'ao-catechin' }
      ]
    },

    /* Q2-H — 간지러움의 양상 */
    q2h: {
      q: '어떤 간지러움인가요?',
      sub: '올라오는지, 당기는지, 닿은 뒤인지 봐 주세요.',
      options: [
        { id: 'bumps', label: '톡톡 올라오며 간지러워요', short: '톡톡 올라옴', icon: 'dots', hint: '가렵고 오돌토돌 = 모낭염 의심', result: 'itch-follicle' },
        { id: 'tight', label: '당기고 건조하며 간지러워요', short: '당기며 가려움', icon: 'dry', hint: '건조·장벽 손상', result: 'itch-dry' },
        { id: 'contact', label: '새 화장품·마스크 닿은 뒤 간지러워요', short: '접촉 후 가려움', icon: 'alert', hint: '접촉피부염 의심', result: 'itch-contact' },
        { id: 'heatrash', label: '땀·더위 뒤 가렵고 따가워요', short: '땀띠·열 가려움', icon: 'heat', hint: '땀띠·열 가려움', result: 'itch-heat' }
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
        { id: 'inflamed', label: '여드름·염증 부위가 뜨거움', short: '염증 부위 열감', icon: 'bump', hint: '욱신거리고 뜨거움', result: 'heat-inflamed' },
        { id: 'sudden', label: '이유 없이 갑자기 뜨겁고 달아올라요', short: '이유 없는 열감', icon: 'heat', hint: '자극·햇빛 없이 갑자기 오름', result: 'heat-sudden' }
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
    shopIds: ['bha'],
    ing: '살리실산 2%',
    ingNote: "모공 입구의 각질과 피지를 녹여 좁쌀을 비워요",
    prod: '애크린겔', dose: '하루 1번 · 저녁',
    how: ['세안 후 좁쌀 부위에만 얇게', '건조하면 이틀에 1번으로 줄이기'],
    bans: ['파티마겔 + 같은 날', '레티노이드 + 같은 날'],
    altOint: [{ same: '살리실산 2%', names: ['클리어틴겔'] }],
    tip: '가렵고 오돌토돌하면 모낭염일 수 있어요 — 토너 패드·밀키 토너·시트 마스크는 피하세요.',
    am: [], pm: ['좁쌀에 살리실산 (격일)']
  },
  {
    id: 'red', name: '붓고 아픈 빨간 뾰루지', short: '빨간 뾰루지', badge: '일반의약품', status: 'worse',
    act: 'nsaid',
    oint: 'acnon',
    shopIds: [],
    ing: '이부프로펜피코놀 + IPMP',
    ingNote: "이부프로펜은 부은 염증을, IPMP는 균 번식을 막아요",
    prod: '애크논 크림', dose: '뾰루지에만 콕',
    how: ['붉게 솟은 곳에만 얇게', '얼굴 전체에는 바르지 않기'],
    bans: ['열린 상처 + 애크논', '눈·입 주위 + 애크논'],
    /* 대체 가능 약국 연고 (2026-12-13) — 식약처 허가상태 '정상'인 일반의약품만 넣습니다.
       함량은 모두 이부프로펜피코놀 30mg/g이고, IPMP만 10mg/g(같은 함량)과 3mg/g(순한 항균)으로 나뉩니다. */
    altOint: [
      { same: '같은 함량 · 이부프로펜피코놀 30mg + IPMP 10mg/g', names: ['더블아크네 크림', '아크클리어 크림'] },
      { same: 'IPMP 3mg/g · 항균 작용이 순한 같은 성분', names: ['큐아크네 크림', '이지톡 크림', '클리어틴이부더블스팟톡크림'] }
    ],
    altOintNote: '성분은 같아도 첨가제·향이 달라 약사에게 확인하세요.',
    am: ['뾰루지에 애크논 (콕)'], pm: []
  },
  {
    id: 'pus', name: '노란 고름·화농성', short: '고름', badge: '일반의약품', status: 'worse',
    act: 'bpo',
    oint: 'patima',
    shopIds: [],
    ing: '벤조일퍼옥사이드 2.5%',
    ingNote: "산소를 내보내 여드름균을 줄여 고름을 가라앉혀요",
    prod: '파티마겔 2.5%', dose: '밤 1번',
    how: ['고름 올라온 곳에만 콕', '베개·옷·수건 탈색 주의'],
    bans: ['애크린겔 + 파티마겔', '레티노이드 + 파티마겔'],
    altOint: [{ same: '과산화벤조일 2.5%', names: ['아크덤겔'] }],
    am: [], pm: ['고름에 파티마겔 (밤)']
  },
  {
    id: 'mild', name: '살짝 올라온 예민 트러블', short: '예민 트러블', badge: '일반의약품', status: 'sensitive',
    act: 'niacinamide',
    oint: 'sevita',
    shopIds: ['niacinamide'],
    ing: '니코틴산아미드 4%',
    ingNote: "피지를 줄이고 붉은기를 진정해 자극이 적어요",
    prod: '세비타비겔', dose: '하루 2번',
    how: ['살짝 올라온 부위에 얇게', '따가우면 하루 1번으로 줄이기'],
    bans: ['열린 상처 + 세비타비', '중증 여드름 + 이것만'],
    tip: '가렵고 오돌토돌하면 모낭염일 수 있어요 — 토너 패드·밀키 토너·시트 마스크는 피하세요.',
    am: ['트러블에 세비타비'], pm: []
  },
  {
    id: 'redness', name: '여드름 + 전체 붉은기', short: '붉은기', badge: '일반의약품', status: 'sensitive',
    flag: '번지는 홍조 · 부기 · 물집 · 38도 이상 발열이면 아무것도 바르지 말고 오늘 진료받으세요.',
    act: 'azelaic',
    oint: 'azelia',
    ing: '아젤라산 20%',
    ingNote: "각질을 고르게 정리하고 염증·붉은기를 함께 줄여요",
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
    shopIds: ['patch'],
    ing: '하이드로콜로이드 패치',
    ingNote: "진물을 흡수하고 세균·자극을 막아 아물게 해요",
    prod: '여드름 패치', dose: '진물 샐 때만 교체',
    /* 2026-12-14 — 진물·2차 세균 감염이 의심될 때만 무피로신을 단기로 (패치로 덮으면 균이 갇힘) */
    altOintHead: '진물·2차 세균 감염이 의심될 때 · 단기',
    altOint: [{ same: '무피로신 2% · 10일까지', names: ['에스로반연고', '베아로반연고', '박트란연고'] }],
    altOintNote: '고름·노란 딱지가 끼고 붉은기가 번지면 약사·의사와 상의한 뒤, 패치로 덮지 말고 씻어낸 뒤 얇게 하루 2~3번 — 10일을 넘기지 마세요. 열이 나거나 붓기가 번지면 진료가 먼저예요.',
    how: ['진물 새면 바로 교체 · 기본 2~3일 붙여 두기', '이 부위엔 여드름 연고를 바르지 않기'],
    bans: ['열린 상처 + 여드름 연고 전부', '손 + 짜기·딱지 떼기'],
    tip: '열린 상처엔 스테로이드 연고를 바르지 마세요 — 감염을 가려 더 번질 수 있어요. 세균 2차 감염(고름·노란 딱지·번지는 붉은기)이 의심되면 약사·의사와 상의해 무피로신 2%(에스로반연고)를 10일 이내로만 쓰세요. 일반 여드름에는 내성 위험 때문에 항생제 연고를 단독으로 쓰지 않아요.',
    am: ['터진 곳에 패치'], pm: ['패치 교체']
  },
  {
    id: 'healed', name: '막 닫힌 상처', short: '상처 아뭄 직후', badge: '보습 + 차단', status: 'ok',
    act: 'barrier',
    /* 딱지가 떨어진 뒤(아문 뒤)라야 흉터 연고(scar)가 붙습니다 */
    acts: ['barrier', 'scar'],
    shopIds: ['panthenol', 'ceramide'],
    ing: '판테놀 · 세라마이드 + 스티모린',
    ingNote: "판테놀은 진정을, 세라마이드는 새 장벽을, 스티모린은 재생을 도와요",
    prod: '판테놀 크림 + 스티모린에스크림', dose: '하루 2번 · 얇게',
    how: ['닫힌 부위에 얇게 바르고 덮어 두기', '낮에는 선크림 SPF50+ PA++++ 꼭'],
    oint: 'stimorin',
    alt: '더 깊거나 오래된 상처엔 이지에프새살연고(EGF·냉장 보관) · 리쥬비넥스크림(PDRN)을 약사와 상의',
    bans: ['여드름 연고 + 이 부위', '각질 제거 + 바로 다음 날'],
    am: ['판테놀 크림'], pm: ['판테놀 크림']
  },
  {
    id: 'scar-raised', name: '1주 넘은 붉거나 볼록한 흉터', short: '볼록한 흉터', badge: '흉터 케어', status: 'sensitive', cat: 'scar',
    act: 'scar',
    shopIds: [],
    ing: '실리콘 흉터 겔',
    ingNote: "실리콘 막이 수분을 잡고 흉터가 볼록해지는 걸 막아요",
    prod: '실리콘 흉터 겔 (겔·시트)', dose: '하루 12시간 이상',
    how: ['아문 부위에 얇게 덮고 8~12주 유지', '붉기·크기가 커지면 진료 먼저'],
    bans: ['열린 상처·감염 부위에 붙이기', '계속 긁거나 문지르기'],
    tip: '1주가 지나도 붉고 볼록하게 솟거나 커지면 비후성 흉터·켈로이드일 수 있어 피부과 진료가 먼저예요. 실리콘 겔은 아문 뒤부터 하루 12시간 이상, 8~12주 붙여 두세요.',
    am: [], pm: ['흉터에 실리콘 겔 (얇게)']
  },
  {
    id: 'pie', name: '붉은 자국 (PIE)', short: '붉은 자국', badge: '보습 + 차단', status: 'ok',
    act: 'soothing',
    /* 아문 자리의 붉은 자국 — 흉터·자국 연고(scar)까지는 여기서만 */
    acts: ['soothing', 'scar'],
    shopIds: ['madecassoside', 'panthenol'],
    ing: '진정 보습 (병풀·판테놀)',
    ingNote: "병풀은 남은 붉은기를, 판테놀은 자국을 덮어 진해지지 않게 해요",
    prod: '병풀·판테놀 크림', dose: '하루 2번',
    how: ['붉은 자국에 보습제를 얇게', '낮에는 선크림 SPF50+ PA++++ 꼭'],
    bans: ['색소 연고 + 붉은 자국 (효과 없음)', '각질 제거 + 매일'],
    alt: '색소 연고는 지금 효과 없어요 · 선크림이 먼저',
    am: ['보습 크림'], pm: ['병풀 크림']
  },
  {
    id: 'mark', name: '갈색·어두운 자국 (PIH)', short: '갈색 자국', badge: '일반의약품', status: 'ok',
    act: 'hydroquinone',
    oint: 'melatoning',
    shopIds: ['sun-cream'],
    ing: '히드로퀴논 2% + 선크림',
    ingNote: "히드로퀴논은 색소 생성을, 선크림은 자외선을 막아요",
    prod: '멜라토닝 크림', dose: '밤 1번 · 자국에만',
    how: ['밤에 자국에만 면봉으로 얇게', '낮엔 선크림 SPF50+, 2~3시간마다 덧바르기'],
    bans: ['멜라토닝 + 각질 제거', '자국 + 선크림 없이 외출'],
    caution: '제품 첨부문서의 사용 기간을 먼저 확인하세요 — 장기 사용 시 자극과 외인성 오크로노시스(영구 색소 침착) 위험이 있어 의사·약사 상담이 필요해요 · 임신·수유 중 사용 금지',
    am: [], pm: ['멜라토닝 (밤)']
  },
  {
    id: 'dry', name: '살짝 건조·각질', short: '건조·각질', badge: '보습', status: 'sensitive',
    act: 'barrier',
    shopIds: ['ceramide', 'panthenol'],
    ing: '세라마이드 · 판테놀',
    ingNote: "세라마이드가 틈을 메우고 판테놀이 당김을 달래요",
    prod: '세라마이드 보습 크림', dose: '하루 2번',
    how: ['연고는 이틀에 1번으로 줄이기', '세안 후 3분 안에 보습제 얇게'],
    bans: ['연고 + 각질 제거 같은 날', '스크럽 + 레티노이드'],
    am: ['세라마이드 크림'], pm: ['세라마이드 크림']
  },
  {
    id: 'burn', name: '따갑고 붉고 열감', short: '따갑고 열감', badge: '연고 중단', status: 'worse',
    act: 'barrier',
    shopIds: ['ceramide', 'panthenol', 'ha-serum'],
    ing: '장벽 회복 4총사',
    ingNote: "세라마이드·판테놀은 장벽을, 히알루론산·스쿠알란은 수분과 유분을 채워요",
    prod: '세라마이드 장벽 크림', dose: '하루 2~3번',
    how: ['여드름 연고는 일단 멈추기', '미지근한 물로 씻고 바로 보습'],
    bans: ['연고 + 보습 겹쳐 바르기', '필링·각질 제거 + 2주'],
    am: ['장벽 크림'], pm: ['장벽 크림'],
    hold: true
  },
  {
    id: 'urgent', name: '물집·심한 가려움·붓기', short: '물집·붓기', badge: '진료 필요', status: 'alert', tone: 'alert',
    act: 'none',
    shopIds: [],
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
    shopIds: ['bha', 'lha-pad'],
    ing: 'BHA(살리실산) · LHA',
    ingNote: "BHA가 모공 속 피지를, LHA가 묵은 각질을 녹여요",
    prod: 'BHA 토너·세럼', dose: '주 2~3회 · 저녁',
    how: ['T존·코 주변에만 얇게', '레티놀·비타민C는 같은 날 피하기'],
    bans: ['BHA + 레티놀 같은 날', 'BHA + 스크럽 같은 날'],
    am: [], pm: ['T존 BHA (주 2~3회)']
  },
  {
    id: 'flake-dry', name: '하얗게 뜨는 각질', short: '하얀 각질', badge: '순한 각질 케어', status: 'sensitive', cat: 'flake',
    act: 'pha',
    shopIds: ['pha-toner', 'ceramide'],
    ing: 'PHA(글루코노락톤) + 세라마이드',
    ingNote: "PHA는 상대적으로 순한 편이라 각질을 부드럽게 풀고, 세라마이드가 보습막을 채워요",
    prod: 'PHA 토너 + 세라마이드 크림', dose: '주 2~3회 · 밤',
    how: ['하얗게 뜬 부위에 부드럽게', '바른 뒤 보습 크림으로 덮기'],
    bans: ['스크럽 + PHA 같은 날', '고농도 AHA + 건조 각질'],
    am: [], pm: ['PHA 토너 (주 2~3회)']
  },
  {
    id: 'flake-dull', name: '거칠고 칙칙한 각질', short: '거친 각질', badge: '결·광채', status: 'ok', cat: 'flake',
    act: 'aha',
    shopIds: ['aha-toner', 'lactic'],
    ing: 'AHA(글리콜산·락틱산)',
    ingNote: "작은 AHA가 표면 각질을 벗겨 결을 매끈하고 밝게 해요",
    prod: 'AHA 토너·세럼', dose: '주 2~3회 · 밤만',
    how: ['밤에만 얇게 펴 바르기', '다음 날 아침 선크림 SPF50+ PA++++'],
    bans: ['AHA + 레티놀 같은 날', 'AHA + 낮 사용'],
    am: [], pm: ['AHA 토너 (주 2~3회)']
  },
  {
    id: 'dry-watery', name: '수부지 (속당김·번들거림)', short: '수부지', badge: '수분 보습', status: 'sensitive', cat: 'dry',
    act: 'ha',
    shopIds: ['ha-serum', 'panthenol'],
    ing: '히알루론산 + 판테놀 B5',
    ingNote: "히알루론산이 속수분을 끌어오고 판테놀이 당김을 진정해요",
    prod: '수분 세럼 + 판테놀 로션', dose: '하루 2번',
    how: ['세안 직후 마르기 전에 바르기', '위에 보습제로 꼭 덮어 두기'],
    bans: ['알코올 토너 + 수부지', '히알루론산 + 보습제 없이'],
    am: ['수분 세럼 + 로션'], pm: ['수분 세럼 + 로션']
  },
  {
    id: 'dry-tight', name: '땅기고 갈라지는 건성', short: '땅기는 건성', badge: '장벽 보습', status: 'sensitive', cat: 'dry',
    act: 'barrier',
    shopIds: ['ceramide', 'squalane'],
    ing: '세라마이드 + 스쿠알란',
    ingNote: "세라마이드가 장벽 틈을 메우고 스쿠알란이 증발을 막아요",
    prod: '세라마이드 크림 + 스쿠알란 오일', dose: '하루 2~3번',
    how: ['마지막 단계에서 얇게 덮어 주기', '각질 제거는 2주 쉬기'],
    bans: ['스쿠알란 + 유분 많은 T존', '각질 제거 + 건성 매일'],
    am: ['세라마이드 크림'], pm: ['스쿠알란 오일 덮기']
  },
  {
    id: 'dry-lift', name: '탄력 저하·잔주름 동반 건조', short: '탄력·잔주름', badge: '주름·탄력', status: 'sensitive', cat: 'dry',
    act: 'bakuchiol',
    shopIds: ['bakuchiol', 'egf-cream'],
    ing: '바쿠치올 + EGF',
    ingNote: "바쿠치올은 탄력을, EGF는 회복을 맡아 순하게 채워요",
    prod: '바쿠치올 세럼 + EGF 크림', dose: '하루 2번',
    how: ['밤에 바쿠치올, 아침엔 EGF 크림 얇게', '레티놀·산 성분과는 같은 날 피하기'],
    bans: ['레티놀 + 바쿠치올 같은 날', '각질 제거 + 바쿠치올 같은 날'],
    am: ['EGF 크림'], pm: ['바쿠치올 세럼']
  },
  {
    id: 'dry-red', name: '세안 뒤 붉고 예민한 건조', short: '예민한 건조', badge: '진정 보습', status: 'sensitive', cat: 'dry',
    act: 'soothing',
    shopIds: ['madecassoside', 'panthenol'],
    ing: '마데카소사이드 + 판테놀',
    ingNote: "마데카소사이드가 붉은기를, 판테놀이 수분 장벽을 회복해요",
    prod: '병풀·판테놀 진정 크림', dose: '하루 2번',
    how: ['세안 후 붉은 부위에 얇게', '향료 없는 제품으로 바르기'],
    bans: ['향료 제품 + 예민 부위', '고함량 산 성분 + 같은 날'],
    am: ['진정 크림'], pm: ['진정 크림']
  },
  {
    id: 'flush', name: '열감 오르는 홍조', short: '열감 홍조', badge: '홍조 케어', status: 'sensitive', cat: 'sensitive',
    flag: '번지는 홍조 · 부기 · 물집 · 38도 이상 발열이면 아무것도 바르지 말고 오늘 진료받으세요.',
    act: 'panthenol',
    shopIds: ['panthenol', 'madecassoside'],
    ing: '판테놀 + 병풀',
    ingNote: "판테놀이 수분 장벽을, 병풀이 열감을 가라앉혀요",
    prod: '판테놀 크림 + 병풀 세럼', dose: '하루 1~2번',
    how: ['붉어지는 부위에 얇게', '처음엔 하루 1번부터'],
    bans: ['뜨거운 물 세안 + 홍조', '고함량 AHA·BHA + 홍조'],
    am: ['판테놀 크림 (얇게)'], pm: ['병풀 세럼']
  },
  {
    id: 'barrier', name: '무너진 장벽 (따갑고 붉음)', short: '장벽 손상', badge: '장벽 회복', status: 'worse', cat: 'sensitive',
    act: 'barrier',
    shopIds: ['panthenol', 'ceramide', 'madecassoside'],
    ing: '판테놀 + 세라마이드 + 마데카소사이드',
    ingNote: "세라마이드는 장벽을 채우고 판테놀·마데카소사이드는 진정해요",
    prod: '장벽 크림 + 진정 앰플', dose: '하루 2~3번',
    how: ['레티놀·비타민C는 잠시 중단', '미지근한 물로 씻고 바로 보습'],
    bans: ['레티놀·비타민C + 지금', '각질 제거 + 2주'],
    am: ['장벽 크림'], pm: ['진정 앰플 + 장벽 크림'],
    hold: true
  },

  /* ---- 가려움 (간질간질) ---- */
  {
    id: 'itch-follicle', name: '간지러운 좁쌀 (모낭염 의심)', short: '가려운 좁쌀', badge: '일반의약품', status: 'sensitive', cat: 'itch',
    flag: '번지는 홍조 · 부기 · 물집 · 38도 이상 발열이면 아무것도 바르지 말고 오늘 진료받으세요.',
    act: 'niacinamide', prodK: '대표 스킨케어',
    shopIds: ['niacinamide'],
    ing: '니코틴산아미드 4%',
    ingNote: "피지를 줄이고 모낭 주변 붉은기를 진정해요",
    prod: '나이아신아마이드 4% 세럼', dose: '하루 2번',
    how: ['가려운 부위에만 얇게', '따가우면 하루 1번으로 줄이기'],
    bans: ['토너 패드·밀키 토너', '시트 마스크 + 밀폐'],
    tip: '3일 써도 톡톡 올라오면 모낭염일 수 있어 피부과 상담이 좋아요.',
    am: ['가려운 곳에 세비타비'], pm: []
  },
  {
    id: 'itch-dry', name: '건조·장벽 손상 간지러움', short: '건조 가려움', badge: '장벽 보습 + 이치논', status: 'sensitive', cat: 'itch',
    flag: '번지는 홍조 · 부기 · 물집 · 38도 이상 발열이면 아무것도 바르지 말고 오늘 진료받으세요.',
    act: 'barrier',
    oint: 'ichinon',
    shopIds: ['ceramide', 'panthenol'],
    ing: '세라마이드 + 판테놀',
    ingNote: "세라마이드가 벗겨진 장벽을 채워 가려움을 줄여요",
    prod: '세라마이드 크림', dose: '하루 2~3번',
    how: ['씻고 3분 안에 얇게 덮기', '각질 제거·레티놀은 잠시 쉬기'],
    bans: ['스크럽 + 각질 제거', '향 강한 제품 + 지금'],
    alt: '가려움이 심하면 더마큐(약한 스테로이드) 3~5일 → 그래도 심하면 락티케어 1%를 약사와 상의 · 2개 겹쳐 바르지 않기',
    am: ['세라마이드 크림'], pm: ['세라마이드 크림', '가려운 곳 이치논 (얇게)']
  },
  {
    id: 'itch-contact', name: '접촉 후 간지러움 (의심)', short: '접촉 후 가려움', badge: '중단 + 진정', status: 'worse', cat: 'itch',
    flag: '번지는 홍조 · 부기 · 물집 · 38도 이상 발열이면 아무것도 바르지 말고 오늘 진료받으세요.',
    act: 'soothing',
    shopIds: ['madecassoside', 'panthenol'],
    ing: '병풀·판테놀 진정 크림',
    ingNote: "병풀·판테놀이 자극받은 부위를 진정하고 장벽을 덮어요",
    prod: '병풀·판테놀 크림', dose: '하루 2번 · 얇게',
    how: ['새 제품은 바로 중단', '붓기·물집이면 피부과 진료'],
    bans: ['새 화장품 + 계속 사용', '향료·에센셜 오일'],
    tip: '2주 안에 새 제품을 더하지 말고, 번지면 진료를 먼저 받으세요. 스테로이드 연고는 진물·물집·감염이 있으면 바르지 마세요.',
    am: ['진정 크림'], pm: ['진정 크림']
  },

  /* ---- 접촉성 피부염 (2026-12-09 추가) ----
     여드름과 구별점: 경계가 또렷한 홍반·가려움·따가움, 모낭 중심 고름 아님. */
  {
    id: 'itch-heat', name: '땀·열로 가렵고 따가움', short: '땀띠 가려움', badge: '일반의약품', status: 'sensitive', cat: 'itch',
    flag: '번지는 홍조 · 부기 · 물집 · 38도 이상 발열이면 아무것도 바르지 말고 오늘 진료받으세요.',
    act: 'soothing',
    oint: 'restamin',
    shopIds: [],
    ing: '디펜히드라민 2% + 산화아연 10%',
    ingNote: "항히스타민이 가려움을, 산화아연이 짓무름을 막아요",
    prod: '레스타민코와파우더크림', dose: '하루 수회 · 얇게',
    how: ['땀·열 오른 부위에 얇게', '5~6일 써도 그대로면 진료'],
    bans: ['얼굴·눈가에 바르기', '스테로이드 연고와 겹쳐 바르기'],
    tip: '향료가 있어 얼굴엔 쓰지 마세요. 스테로이드 연고를 따로 받았다면 2개를 겹쳐 바르지 말고 하나만 고르세요.',
    am: ['땀띠 부위에 레스타민 (얇게)'], pm: []
  },
  {
    id: 'cd-face', name: '접촉성 피부염 · 화장품', short: '접촉성 피부염', badge: '중단 + 진정', status: 'worse', cat: 'itch',
    act: 'soothing',
    shopIds: ['panthenol', 'madecassoside'],
    ing: '판테놀 + 마데카소사이드',
    ingNote: "판테놀·마데카소사이드가 붉은기와 따가움을 가라앉혀요",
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
    shopIds: ['panthenol', 'vaseline'],
    ing: '판테놀 + 바셀린 막',
    ingNote: "바셀린 막이 땀·마찰을 막고 판테놀이 자극을 가라앉혀요",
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
    shopIds: ['panthenol', 'ceramide'],
    ing: '판테놀 + 세라마이드',
    ingNote: "판테놀이 진정하고 세라마이드가 씻겨나간 손 장벽을 채워요",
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
    shopIds: [],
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
    shopIds: ['niacinamide', 'panthenol', 'shave-gel'],
    ing: '나이아신아마이드 + 판테놀',
    ingNote: "나이아신아마이드가 붉은기를, 판테놀이 자극을 가라앉혀요",
    prod: '진정 젤 + 무향 보습', dose: '하루 2번',
    /* 2026-12-14 — 세균성 모낭염·2차 감염일 때만 무피로신 단기 (내성 때문에 10일 이내) */
    altOintHead: '세균성으로 곪을 때 · 단기',
    altOint: [{ same: '무피로신 2% · 10일까지', names: ['에스로반연고', '베아로반연고', '박트란연고'] }],
    altOintNote: '모낭마다 노란 고름이 잡히고 붉게 번질 때만 하루 2~3번 얇게, 10일 이내로. 넓게 바르면 내성·자극이 생겨요.',
    how: ['면도·왁싱은 3~5일 쉬기', '재개하면 한 방향으로 한 번만'],
    bans: ['왁싱·털 뽑기 + 지금', '면도 + 각질 제거 같은 날'],
    tip: '면도 자리 뾰루지가 곪고 노란 고름이 잡히면 약사·의사와 상의해 무피로신(에스로반)을 10일 이내로만 쓰세요. 3일 넘게 커지거나 번지면 피부과 상담이 먼저예요.',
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
    act: 'niacinamide',
    shopIds: ['body-wash', 'niacinamide', 'body-mist'],
    ing: '약산성 바디 클렌저 + 나이아신아마이드',
    ingNote: "약산성 클렌저가 순하게 씻고 나이아신아마이드가 붉은기를 눌러요",
    prod: '약산성 바디워시', dose: '하루 1번',
    /* 2026-12-14 — 세균성 모낭염·2차 감염일 때만 무피로신 단기 (등·가슴은 넓어서 더 조심) */
    altOintHead: '세균성으로 곪을 때 · 단기',
    altOint: [{ same: '무피로신 2% · 10일까지', names: ['에스로반연고', '베아로반연고', '박트란연고'] }],
    altOintNote: '모낭마다 노란 고름이 잡힐 때만 하루 2~3번 얇게, 10일 이내로. 등·가슴처럼 넓은 부위엔 바르지 말고 진료를 받으세요.',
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
    shopIds: [],
    ing: '짠다고 해결되지 않아요',
    ingNote: "큰 종기는 처방이 필요할 수 있어요 — 짜면 더 번져요",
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
    /* 진행 중 염증 — 진정(soothing)과 보습 장벽(barrier)만. 흉터 연고(scar)는 붙지 않습니다 */
    acts: ['soothing', 'barrier'],
    shopIds: ['madecassoside', 'panthenol'],
    ing: '병풀·판테놀 진정 크림',
    ingNote: "병풀·판테놀은 진정까지만 — 깊은 결절은 진료가 필요해요",
    prod: '진정 크림 (진료 전까지)', dose: '하루 2번',
    how: ['손대지 말고 그대로 두기', '찬 팩 5분으로 통증·열감 덜기'],
    bans: ['손으로 짜기·압출', '고함량 산·레티놀 + 지금'],
    tip: '딱딱하고 아픈 결절·낭종은 흉터를 남기기 쉬워 주사·절개 처방이 필요할 수 있어요. 피부과 진료를 받으세요.',
    am: [], pm: ['진정 크림']
  },

  /* ---- 열감 (달아오름) ---- */
  {
    id: 'heat-sun', name: '야외·운동 후 달아오름', short: '야외 후 열감', badge: '쿨링 + 진정', status: 'sensitive', cat: 'heat',
    flag: '번지는 홍조 · 부기 · 물집 · 38도 이상 발열이면 아무것도 바르지 말고 오늘 진료받으세요.',
    act: 'soothing',
    shopIds: ['madecassoside'],
    ing: '병풀·마데카소사이드',
    ingNote: "병풀·마데카소사이드가 열 오른 피부를 빠르게 진정해요",
    prod: '진정 젤·병풀 세럼', dose: '열 오를 때마다',
    how: ['차가운 물수건으로 2~3분 식히기', '얼음은 직접 대지 않기'],
    bans: ['얼음 + 피부에 직접', '뜨거운 물 세안 + 열감'],
    am: [], pm: ['진정 젤 얇게']
  },
  {
    id: 'heat-flush', name: '히터·홍조로 화끈거림', short: '화끈거림', badge: '홍조 진정', status: 'sensitive', cat: 'heat',
    flag: '번지는 홍조 · 부기 · 물집 · 38도 이상 발열이면 아무것도 바르지 말고 오늘 진료받으세요.',
    act: 'soothing',
    shopIds: ['panthenol', 'madecassoside'],
    ing: '판테놀 + 마데카소사이드',
    ingNote: "판테놀·마데카소사이드가 화끈거리는 홍조를 가라앉혀요",
    prod: '진정 크림', dose: '하루 2번',
    how: ['붉어질 때마다 얇게 덮기', '따가우면 미온수로 씻어내기'],
    bans: ['뜨거운 물·사우나', '고함량 산 + 홍조 부위'],
    am: ['진정 크림'], pm: ['진정 크림']
  },
  {
    id: 'heat-inflamed', name: '염증 부위가 뜨거움', short: '염증 열감', badge: '일반의약품', status: 'worse', cat: 'heat',
    flag: '번지는 홍조 · 부기 · 물집 · 38도 이상 발열이면 아무것도 바르지 말고 오늘 진료받으세요.',
    act: 'nsaid', prodK: '대표 약국 연고',
    oint: 'acnon',
    shopIds: [],
    ing: '이부프로펜피코놀 + IPMP',
    ingNote: "이부프로펜피코놀이 뜨겁게 부은 염증을 가라앉혀요",
    prod: '애크논 크림', dose: '뜨거운 곳에만 콕',
    how: ['열 오른 뾰루지에만 얇게', '얼굴 전체에는 바르지 않기'],
    bans: ['얼굴 전체 + 애크논', '눈·입 주위 + 애크논'],
    altOint: [
      { same: '같은 함량 · 이부프로펜피코놀 30mg + IPMP 10mg/g', names: ['더블아크네 크림', '아크클리어 크림'] },
      { same: 'IPMP 3mg/g · 항균 작용이 순한 같은 성분', names: ['큐아크네 크림', '이지톡 크림', '클리어틴이부더블스팟톡크림'] }
    ],
    altOintNote: '성분은 같아도 첨가제·향이 달라 약사에게 확인하세요.',
    tip: '붓기가 커지고 열이 나면 집에서 짜지 말고 진료받으세요.',
    am: ['뜨거운 부위에 애크논 (콕)'], pm: []
  },
  {
    id: 'heat-sudden', name: '이유 없이 갑자기 달아오름', short: '이유 없는 열감', badge: '저자극 진정', status: 'sensitive', cat: 'heat',
    flag: '번지는 홍조 · 부기 · 물집 · 38도 이상 발열이면 아무것도 바르지 말고 오늘 진료받으세요.',
    act: 'soothing', acts: ['soothing'],
    shopIds: ['panthenol', 'madecassoside'],
    ing: '판테놀 + 마데카소사이드',
    ingNote: "판테놀·마데카소사이드가 오르는 열감을 진정하고 식혀요",
    prod: '저자극 진정 크림', dose: '열 오를 때마다 · 하루 2~3번',
    how: ['열이 오르면 찬 물수건으로 2~3분', '향·알코올 없는 진정 크림 얇게'],
    bans: ['얼음·멘톨로 급히 식히기', '고농도 산·알코올 + 지금'],
    tip: '얼음 직접 대기나 멘톨·알코올·고농도 산은 피하세요. 이유 없는 열감이 몇 주째 반복되거나 어지럼·두근거림·발열이 함께 오면 피부과나 내과 진료를 받으세요.',
    am: ['진정 크림'], pm: ['진정 크림']
  },

  /* ---- 모공 · 결 · 탄력 (2026-12-06 추가) ---- */
  {
    id: 'pore-oily', name: '피지로 넓어진 모공', short: '피지형 모공', badge: '피지·모공 케어', status: 'ok', cat: 'pore',
    act: 'niacinamide', acts: ['niacinamide', 'bha'],
    shopIds: ['niacinamide', 'bha'],
    ing: '나이아신아마이드 + BHA',
    ingNote: "나이아신아마이드는 피지를, BHA는 모공 각질을 줄여요",
    prod: '나이아신아마이드 세럼', dose: '하루 2번 · BHA는 주 2회',
    how: ['T존·코에 세럼을 얇게 펴 바르기', 'BHA는 저녁에 주 2~3회만'],
    bans: ['BHA + 레티놀 같은 날', '손으로 짜서 피지 빼기'],
    tip: '피지가 계속 차오르면 레티놀로 모공 벽을 다스려요.',
    am: ['나이아신아마이드 세럼'], pm: ['T존 BHA (주 2~3회)']
  },
  {
    id: 'pore-loose', name: '처진 세로 모공', short: '세로 모공', badge: '탄력·모공', status: 'sensitive', cat: 'pore',
    caution: '임신·수유 중엔 쓰지 마세요 · 민감한 피부는 주 1~2회 소량부터',
    act: 'bakuchiol', acts: ['bakuchiol'],
    shopIds: ['retinol'],
    ing: '저자극 레티놀 · 바쿠치올',
    ingNote: "레티놀이 콜라겐을 채우고 바쿠치올이 순하게 받쳐요",
    prod: '레티놀 시카 모공 앰플', dose: '밤 1번 · 이틀에 하루부터',
    how: ['볼 모공에 얇게 펴 바르기', '첫 2주는 이틀에 1번만'],
    bans: ['레티놀 + BHA 같은 날', '낮에 바르고 선크림 없이'],
    tip: '레티놀은 밤에만 쓰고 다음 날 선크림을 꼭 바르세요.',
    am: [], pm: ['레티놀 모공 앰플 (격일)']
  },
  {
    id: 'comedo-black', name: 'T존 블랙헤드', short: '블랙헤드', badge: '각질·피지 케어', status: 'ok', cat: 'comedo',
    act: 'bha', acts: ['bha'],
    shopIds: ['bha'],
    ing: 'BHA (살리실산 0.5%)',
    ingNote: "산화된 피지를 녹여 검은 좁쌀을 비워요",
    prod: 'BHA 세럼 (살리실산 0.5%)', dose: '주 2~3회 · 저녁',
    how: ['코·T존에만 화장솜으로 얇게', '바르고 3분 뒤 보습제 덮기'],
    bans: ['BHA + 레티놀 같은 날', '코팩 뜯기 + 손 압출'],
    alt: '약국 애크린겔(살리실산 2%)도 같은 계열이에요',
    tip: '짜도 피지가 아니라 털이면 모공 속 털이에요.',
    am: [], pm: ['T존 BHA 세럼 (주 2~3회)']
  },
  {
    id: 'comedo-white', name: '닫힌 화이트헤드', short: '화이트헤드', badge: '닫힌 좁쌀 케어', status: 'sensitive', cat: 'comedo',
    act: 'pha', acts: ['pha', 'niacinamide'],
    shopIds: ['pha-toner', 'niacinamide'],
    ing: 'PHA + 나이아신아마이드',
    ingNote: "PHA가 묵은 각질을 풀고 나이아신아마이드가 좁쌀·피지를 케어해요",
    prod: 'PHA 토너 · 나이아신아마이드 세럼', dose: 'PHA 주 2회 · 나이아신은 매일',
    how: ['턱·볼 좁쌀에 부드럽게 펴 바르기', '따가우면 나이아신은 하루 1번부터'],
    bans: ['바늘로 찔러 짜기', 'PHA + AHA 같은 날'],
    tip: '좁쌀은 짜면 흉터·모낭염이 되기 쉬워 손대지 마세요.',
    am: ['나이아신아마이드 세럼 (얇게)'], pm: ['PHA 토너 (주 2회)']
  },
  {
    id: 'wrinkle-dry', name: '건조한 잔주름', short: '건조 잔주름', badge: '보습·탄력', status: 'ok', cat: 'wrinkle',
    act: 'barrier', acts: ['barrier', 'ha'],
    shopIds: ['ceramide', 'ha-serum'],
    ing: '세라마이드 + 히알루론산',
    ingNote: "히알루론산이 수분을 채워 잔주름이 덜 보이게 해요",
    prod: '세라마이드 크림 + 수분 세럼', dose: '하루 2~3번 · 얇게',
    how: ['세안 후 3분 안에 수분 세럼부터', '눈가·입가는 크림으로 한 번 더'],
    bans: ['각질 제거 + 눈가·입가', '향 강한 제품 + 눈가'],
    tip: '마르면 깊어 보이는 주름은 보습으로 먼저 달라져요.',
    am: ['수분 세럼 + 크림'], pm: ['크림 한 번 더 덮기']
  },
  {
    id: 'wrinkle-lift', name: '처진 탄력·모공 주름', short: '처진 탄력', badge: '탄력·주름', status: 'ok', cat: 'wrinkle',
    caution: '임신·수유 중엔 쓰지 마세요 · 민감한 피부는 주 1~2회 소량부터',
    act: 'bakuchiol', acts: ['bakuchiol', 'barrier'],
    shopIds: ['retinol', 'peptide', 'egf-cream'],
    ing: '저자극 레티놀 · 펩타이드',
    ingNote: "레티놀이 콜라겐을, 펩타이드가 탄력 기반을 채워요",
    prod: '레티놀 시카 모공 앰플 + EGF 크림', dose: '밤 1번 · 이틀에 하루부터',
    how: ['볼·팔자 방향으로 위로 펴 바르기', '다음 날 아침 선크림 SPF50+ PA++++'],
    bans: ['레티놀 + BHA 같은 날', '낮 레티놀 + 야외 활동'],
    tip: '탄력은 하루아침에 안 바뀌어요 — 3개월은 꾸준히.',
    am: ['EGF 크림'], pm: ['레티놀 모공 앰플 (격일)']
  },
  {
    id: 'pore-hair', name: '모공 속 털 (잔털·속모증)', short: '모공 속 털', badge: '구분이 먼저', status: 'sensitive', cat: 'pore',
    act: 'pha', acts: ['pha'],
    shopIds: ['cleansing-oil-beplain', 'pha-toner', 'bha'],
    ing: 'PHA · 약한 BHA 연화',
    ingNote: "PHA·BHA가 모공 입구 각질을 풀어 털이 덜 도드라져요",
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
    shopIds: ['panthenol', 'madecassoside', 'pha-toner', 'shave-gel'],
    ing: '판테놀 + 마데카소사이드',
    ingNote: "판테놀·마데카소사이드가 면도로 예민해진 모공을 진정해요",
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
    shopIds: ['acid-shampoo', 'scalp-tonic'],
    ing: '약산성 샴푸 + 판테놀 두피 토닉',
    ingNote: "약산성 샴푸가 유분을 지키고 판테놀이 두피 수분을 채워요",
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
    shopIds: ['bha', 'scalp-scaler', 'scalp-tonic'],
    ing: '살리실산(BHA) 두피 토너',
    ingNote: '모공 입구 각질과 피지를 비워 반복되는 뾰루지를 줄여요',
    prod: '두피 BHA 토너·외용액', prodK: '약국·두피 외용액', dose: '주 2~3회 · 두피에만',
    how: ['샴푸 후 두피에만 살짝 발라 주기', '린스·오일은 모발 끝에만'],
    bans: ['얼굴·등에 묻히기', '손으로 딱지 떼기', '에탄올 1번째 토닉은 따가우면 중단'],
    alt: '얼굴용 BHA는 두피에 화장솜으로 얇게만 · 약국 두피 외용액이 먼저',
    tip: '베개커버를 자주 갈고 감은 뒤 두피까지 바로 말리세요.',
    am: [], pm: ['두피 BHA 토너 (주 2~3회)']
  },
  /* ---- 두피 고민 4종 (2026-12-10 밤 · 사용자가 넣기로 고른 항목) ---- */
  {
    id: 'scalp-greasy', name: '기름지고 떡지는 두피 (정수리 냄새)', short: '기름·떡짐', badge: '딥클렌징', status: 'ok', cat: 'scalp',
    act: 'scalpbha', acts: ['scalpbha', 'scalpbarrier'],
    shopIds: ['tea-tree-shampoo', 'scalp-salt-scaler'],
    ing: '살리실산(BHA) · 아연PCA · 티트리',
    ingNote: "BHA·아연PCA가 피지를, 티트리가 냄새 원인을 줄여요",
    prod: '딥클렌징 샴푸 + 두피 스케일러', prodK: '두피 클렌징', dose: '샴푸 하루 1번 · 스케일러 주 1~2회',
    how: ['미지근한 물로 두피까지 충분히 적시기', '샴푸 거품을 두피에 2~3분 두었다 헹구기'],
    bans: ['뜨거운 물로 감기', '기름진 린스·오일을 두피에 바르기'],
    alt: '아연 피리치온 샴푸도 같은 계열이에요',
    tip: '하루 만에 다시 떡지면 저녁에 한 번 더 감고, 베개커버를 주 1~2회 갈아 주세요.',
    am: [], pm: ['티트리 딥클렌징 샴푸', '두피 스케일러 (주 1~2회)']
  },
  {
    id: 'scalp-tight', name: '건조하고 당기는 두피 (가려움)', short: '건조·가려움', badge: '두피 보습', status: 'sensitive', cat: 'scalp',
    act: 'scalpbarrier', acts: ['scalpbarrier'],
    shopIds: ['cica-shampoo', 'scalp-moist-ampoule'],
    ing: '판테놀 · 세라마이드 · 병풀',
    ingNote: "판테놀·세라마이드가 수분을 잡고 병풀이 당김을 달래요",
    prod: '약산성 진정 샴푸 + 두피 보습 앰플', prodK: '두피 스킨케어', dose: '샴푸 하루 1번 · 앰플 매일',
    how: ['미온수로 거품 내어 1분 안에 헹구기', '물기 있는 두피에 보습 앰플을 3~4방울'],
    bans: ['뜨거운 물 + 두피 스크럽', '감고 나서 젖은 채로 두기'],
    tip: '가려워도 손톱으로 긁지 말고 손끝으로만 문지른 뒤 바로 말리세요.',
    am: [], pm: ['약산성 진정 샴푸', '두피 보습 앰플']
  },
  {
    id: 'scalp-hairloss', name: '머리카락이 빠지는 탈모 고민', short: '머리카락 빠짐', badge: '탈모증상완화 기능성', status: 'sensitive', cat: 'scalp',
    act: 'scalpcare', acts: ['scalpcare'],
    shopIds: ['ryo-hairloss-shampoo', 'laboh-tonic'],
    ing: '덱스판테놀 · 살리실산 · 나이아신아마이드 · 카페인',
    ingNote: "카페인·판테놀 등 탈모완화 기능성 성분이 두피 환경을 도와요",
    prod: '탈모증상완화 기능성 샴푸 + 두피강화 토닉', prodK: '기능성 두피 케어', dose: '샴푸 하루 1번 · 토닉 아침·저녁',
    how: ['거품을 두피에 3분 두었다가 헹구기', '마른 두피 가르마·정수리에 토닉 3~4방울'],
    bans: ['뿌리까지 무거운 오일·왁스', '머리 감고 젖은 채로 자기'],
    alt: '기능성 제품은 유전성 탈모의 진행 자체를 막지는 못해요',
    tip: '하루 100가닥 이상 빠지거나 동전 모양으로 비면(원형 탈모) 피부과 진료를 먼저 받으세요. 보통 3~6개월은 써 봐야 달라집니다. 변성알코올·멘톨이 든 세럼(닥터포헤어 씨크닝)이 따끔하면 가벼운 토닉(닥터포헤어 헤어토닉)이나 기존 토닉세럼(라보에이치)으로 바꾸세요.',
    am: ['두피 토닉 (가르마·정수리)'], pm: ['탈모증상완화 샴푸', '두피 토닉']
  },
  {
    id: 'scalp-heat', name: '뜨겁고 붉은 두피 (열감)', short: '두피 열감', badge: '쿨링·진정', status: 'sensitive', cat: 'scalp',
    act: 'scalpsoothe', acts: ['scalpsoothe'],
    shopIds: ['cooling-scalp-mist', 'scalp-spa-tonic'],
    ing: '멘톨 · 알란토인 · 알로에',
    ingNote: "멘톨이 열을 내리고 알란토인·알로에가 붉은 두피를 진정해요",
    prod: '쿨링 두피 미스트 + 진정 두피 토닉', prodK: '두피 진정', dose: '미스트 수시 · 토닉 하루 1~2번',
    how: ['두피에서 15cm 떨어져 미스트 2~3번', '샴푸 뒤 물기 있는 두피에 토닉 3~4방울'],
    bans: ['뜨거운 물·고온 드라이', '모자 쓴 채 오래 두기'],
    tip: '붉은 반점이 번지거나 진물이 나면 제품보다 피부과 진료가 먼저예요.',
    am: [], pm: ['진정 두피 토닉', '쿨링 두피 미스트']
  },
  /* ---- 머릿결 (2026-12-10 추가) ---- */
  {
    id: 'hair-dry', name: '푸석하고 건조한 머릿결', short: '푸석한 머릿결', badge: '수분·윤기', status: 'ok', cat: 'scalp',
    act: 'hairhydra', acts: ['hairhydra'],
    shopIds: ['hair-mist', 'argan-oil'],
    ing: '판테놀 + 아르간 오일 (노워시 미스트·가벼운 오일)',
    ingNote: "판테놀이 물기를 붙잡고 아르간 오일이 마른 끝을 덮어요",
    prod: '노워시 수분 미스트 + 가벼운 아르간 오일', prodK: '헤어 케어', dose: '샤워 후 3분 · 머리끝 위주',
    how: ['타월 드라이 후 머리끝 위주로 미스트 3~4번', '오일은 손바닥에 1~2펌프만 펴서 끝부분에'],
    bans: ['뿌리까지 오일 바르기 (떡짐)', '뜨거운 드라이 + 오일 반복'],
    tip: '푸석함은 유분보다 수분이 모자란 경우가 많아, 오일보다 미스트를 먼저 바르세요.',
    am: [], pm: ['미스트 (타월 드라이 후)', '오일 1펌프 (머리끝만)']
  },
  {
    id: 'hair-damaged', name: '염색·탈색·열 손상모', short: '손상모', badge: '단백질·케라틴', status: 'sensitive', cat: 'scalp',
    act: 'hairprotein', acts: ['hairprotein'],
    shopIds: ['unove-treatment', 'jsoop-pack'],
    ing: '케라틴·단백질·아미노산 트리트먼트',
    ingNote: "케라틴·단백질이 갈라지고 끊어진 모발 표면을 채워요",
    prod: '고영양 단백질 트리트먼트·헤어팩', prodK: '헤어 트리트먼트', dose: '주 2~3회 · 3~5분 두기',
    how: ['샴푸 후 물기를 짜고 귀 아래부터 트리트먼트', '3~5분 두었다 미온수로 헹구기'],
    bans: ['두피에 트리트먼트 바르기', '젖은 머리에 고온 드라이'],
    tip: '이미 갈라진 끝은 붙지 않아요 — 2~3개월마다 끝을 정리하고 그 사이를 단백질로 채우세요.',
    am: [], pm: ['단백질 트리트먼트 (주 2~3회)']
  },
  {
    id: 'hair-frizzy', name: '부스스하고 엉키는 반곱슬', short: '부스스 반곱슬', badge: '스무딩 코팅', status: 'ok', cat: 'scalp',
    act: 'hairsmooth', acts: ['hairsmooth'],
    shopIds: ['miseenscene-serum', 'camellia-oil'],
    ing: '실리콘 코팅 세럼 + 동백 오일',
    ingNote: "실리콘 코팅이 습기·정전기를 막고 동백 오일이 윤기를 더해요",
    prod: '스무딩 헤어 세럼·오일', prodK: '헤어 에센스', dose: '하루 1번 · 젖은 끝에 소량',
    how: ['타월 드라이 후 세럼 1~2펌프를 끝에만', '정전기 심한 날은 마른 머리에 소량만 덧바르기'],
    bans: ['뿌리에 세럼 바르기', '빗질 전에 오일 많이 붓기'],
    tip: '습한 날엔 세럼, 건조한 날엔 오일이 덜 끈적여요 — 한 번에 많이 바르면 오히려 뭉쳐요.',
    am: ['세럼 소량 (마른 끝)'], pm: ['세럼·오일 (타월 드라이 후)']
  },
  {
    id: 'hair-flat', name: '힘없이 축 처지는 가는 모발', short: '가늘고 처짐', badge: '볼륨·뿌리', status: 'ok', cat: 'scalp',
    act: 'hairroot', acts: ['hairroot'],
    shopIds: ['caffeine-shampoo', 'root-essence'],
    ing: '카페인·바이오틴 샴푸 + 로즈마리 뿌리 에센스',
    ingNote: "카페인·로즈마리가 뿌리를 세우고 무게를 덜어 볼륨을 살려요",
    prod: '볼륨 샴푸 + 뿌리 에센스', prodK: '헤어 볼륨 케어', dose: '샴푸 하루 1번 · 에센스는 드라이 전',
    how: ['샴푸는 두피 중심으로, 린스는 귀 아래에만', '드라이 전 뿌리에 에센스 3~4방울, 아래에서 위로 말리기'],
    bans: ['뿌리에 무거운 오일·왁스', '머리 감고 젖은 채로 자기'],
    tip: '가라앉는 건 대개 유분과 무게 때문이에요 — 뿌리를 말리고 가벼운 제품만 쓰세요.',
    am: [], pm: ['볼륨 샴푸', '뿌리 에센스 (드라이 전)']
  },
  /* ---- 헤어 고민 5종 (2026-12-10 밤 · 사용자가 넣기로 고른 항목) ---- */
  {
    id: 'hair-heat', name: '고데기·드라이 열 손상 보호', short: '열 손상 보호', badge: '히트 프로텍트', status: 'ok', cat: 'hair',
    act: 'heatshield', acts: ['heatshield'],
    shopIds: ['heat-mist', 'heat-essence'],
    ing: '아미노산·실리콘 히트 프로텍트 + 판테놀',
    ingNote: "아미노산·실리콘이 열을 막고 판테놀이 손상된 큐티클을 달래요",
    prod: '히트 프로텍트 미스트 + 열 보호 에센스', prodK: '헤어 열 보호', dose: '열기구 전 매번 · 마른 뒤',
    how: ['타월 드라이 후 미스트 3~4번 뿌리기', '1~2분 말린 뒤 고데기·드라이 사용'],
    bans: ['젖은 머리에 바로 고데기', '열 보호 없이 200도 이상'],
    tip: '열 보호제는 손상을 줄여 줄 뿐 되돌리지는 않아요 — 180도 아래, 같은 자리 2~3초만.',
    am: ['열 보호 미스트 (드라이 전)'], pm: []
  },
  {
    id: 'hair-shine', name: '윤기 없이 칙칙한 머릿결', short: '칙칙한 머릿결', badge: '광택·윤기', status: 'ok', cat: 'hair',
    act: 'hairgloss', acts: ['hairgloss'],
    shopIds: ['silk-gloss-oil', 'argan-oil'],
    ing: '실크 단백질·아르간 광택 오일',
    ingNote: "실크 단백질이 큐티클을 코팅해 빛 반사를 살려요",
    prod: '실크·아르간 광택 오일', prodK: '헤어 오일', dose: '하루 1번 · 마른 끝에 1펌프',
    how: ['마른 머리 끝에 1펌프, 겉면만 펴 바르기', '빗으로 한 번 정돈해 광택 고르게'],
    bans: ['뿌리에 오일 발라 떡지게', '하루 2펌프 넘게 바르기'],
    tip: '윤기는 유분보다 큐티클을 눕히는 게 먼저 — 미온수 헹굼과 찬 바람 마무리가 도와요.',
    am: ['광택 오일 1펌프 (끝만)'], pm: []
  },
  {
    id: 'hair-color', name: '염색·탈색 물빠짐과 노란기', short: '물빠짐·노란기', badge: '컬러 유지', status: 'ok', cat: 'hair',
    act: 'colorcare', acts: ['colorcare'],
    shopIds: ['purple-shampoo', 'color-treatment'],
    ing: '보색(퍼플) 샴푸 + 컬러 케어 트리트먼트',
    ingNote: "보라 색소가 노란기를 중화하고 트리트먼트가 색 빠짐을 늦춰요",
    prod: '퍼플 보색 샴푸 + 컬러 트리트먼트', prodK: '컬러 케어', dose: '퍼플 샴푸 주 2~3회 · 트리트먼트 매번',
    how: ['퍼플 샴푸는 3~5분 두었다 헹구기', '일반 샴푸와 번갈아 주 2~3회'],
    bans: ['뜨거운 물·고온 드라이로 헹구기', '퍼플 샴푸를 매일 쓰기'],
    tip: '탈색모는 물만 닿아도 노랗게 돌아요 — 염색 뒤 2주는 3일에 1번, 그 뒤엔 주 1~2회.',
    am: [], pm: ['보색 샴푸 (주 2~3회)', '컬러 케어 트리트먼트']
  },
  {
    id: 'hair-tangle', name: '심하게 엉키고 빗질에 끊기는 모발', short: '엉킴·끊어짐', badge: '디탱글링', status: 'ok', cat: 'hair',
    act: 'detangle', acts: ['detangle'],
    shopIds: ['detangle-mist', 'leavein-treatment'],
    ing: '디탱글링 미스트 + 노워시 트리트먼트',
    ingNote: "윤활 성분이 마찰을 줄여 빗이 걸리지 않게 풀어 줘요",
    prod: '디탱글링 미스트 + 노워시 트리트먼트', prodK: '헤어 엉킴 케어', dose: '젖은 모발 · 빗질 전',
    how: ['엉킨 부위에 미스트를 넉넉히 뿌리기', '넓은 살 빗으로 끝부터 천천히'],
    bans: ['젖은 머리에 촘촘한 빗질', '엉킨 채로 드라이 하기'],
    tip: '젖은 모발은 힘이 30% 약해요 — 빗질은 트리트먼트 바른 상태에서 끝부터.',
    am: [], pm: ['디탱글링 미스트 (빗질 전)', '노워시 트리트먼트']
  },
  {
    id: 'hair-static', name: '겨울철 정전기·잔머리 들뜸', short: '정전기·잔머리', badge: '안티 스태틱', status: 'ok', cat: 'hair',
    act: 'antistatic', acts: ['antistatic'],
    shopIds: ['flyaway-stick', 'anti-static-cream'],
    ing: '잔머리 픽서 스틱 + 안티스태틱 크림',
    ingNote: "보습·오일막이 정전기를 막고 들뜬 잔머리를 눌러요",
    prod: '잔머리 픽서 스틱 + 헤어 크림', prodK: '헤어 스타일링', dose: '스틱은 마무리 · 크림은 아침 소량',
    how: ['마른 잔머리에 스틱을 2~3번 쓸기', '크림은 손에 펴서 겉면만 눌러 정돈'],
    bans: ['물만 뿌려 누르기 (다시 들뜸)', '뿌리에 크림 덧바르기'],
    tip: '정전기는 건조할수록 심해져요 — 실내 습도 40~60%, 금속 빗 대신 나무 빗.',
    am: ['잔머리 스틱 (마무리)'], pm: []
  },
  {
    id: 'kp-rough', name: '오돌토돌 모공각화증 (닭살)', short: '모공각화증', badge: '바디 각질 케어', status: 'ok', cat: 'body',
    act: 'urea', acts: ['urea', 'barrier'],
    shopIds: ['urea-lotion', 'lactic-body', 'ceramide'],
    ing: '우레아 10% + 락틱애씨드(AHA)',
    ingNote: "우레아가 각질을 불리고 락틱이 결을 정돈, 세라마이드가 보습을 채워요",
    prod: '우레아 10% 바디로션', prodK: '바디 케어', dose: '하루 1~2번 · 샤워 후',
    how: ['샤워 후 3분 안에 팔다리에 펴 바르기', '붉은 부위엔 우레아 없이 보습만'],
    bans: ['때수건·거친 스크럽', '손으로 오돌토돌 뜯기'],
    tip: '우레아 10%는 얼굴에 쓰지 말고 팔다리에만 바르세요.',
    am: [], pm: ['우레아 바디로션 (샤워 후 3분)']
  },
  {
    id: 'kp-red', name: '붉은기 동반 모공각화증', short: '붉은기 각화증', badge: '순한 바디 각질', status: 'sensitive', cat: 'body',
    act: 'bodyacid', acts: ['bodyacid', 'barrier'],
    shopIds: ['pha-toner', 'lactic', 'ceramide'],
    ing: 'PHA·락틱애씨드(AHA) + 세라마이드',
    ingNote: "PHA·락틱이 각질을 부드럽게 풀고 세라마이드가 보습을 채워요",
    prod: 'PHA·락틱 바디로션', prodK: '바디 케어', dose: '하루 1번 · 밤',
    how: ['샤워 후 붉은 부위에 얇게 펴 바르기', '따가우면 이틀에 1번으로 줄이기'],
    bans: ['고함량 우레아 + 붉은 부위', '때수건·거친 스크럽'],
    tip: '붉은기가 심하면 각질제보다 진정 보습을 먼저 하세요.',
    am: [], pm: ['PHA·락틱 바디로션 (얇게)']
  },
  {
    id: 'callus-thick', name: '두꺼운 발바닥 굳은살', short: '두꺼운 굳은살', badge: '풋케어', status: 'ok', cat: 'body',
    act: 'urea', acts: ['urea'],
    shopIds: ['urea-foot', 'urea-foot-nella'],
    ing: '우레아 10~20% 풋크림',
    ingNote: "우레아가 두꺼운 각질을 불려 얇게 하고 갈라짐을 막아요",
    prod: '고함량 우레아 풋크림', prodK: '풋크림', dose: '하루 1~2번',
    how: ['미온수 족욕 5분 뒤 촉촉할 때 바르기', '크림 위에 면양말 신고 자기'],
    bans: ['마른 발에 칼·면도날 깎기', '과한 버퍼로 매일 밀기'],
    tip: '당뇨가 있으면 발 각질을 직접 깎지 말고 진료받으세요.',
    am: [], pm: ['우레아 풋크림 + 면양말']
  },
  {
    id: 'heel-crack', name: '갈라진 뒤꿈치', short: '갈라진 뒤꿈치', badge: '풋 보습', status: 'sensitive', cat: 'body',
    act: 'occlusive', acts: ['occlusive', 'urea'],
    shopIds: ['urea-foot', 'vaseline', 'urea-foot-nella'],
    ing: '우레아 풋크림 + 바셀린',
    ingNote: "우레아가 각질을 풀고 바셀린이 수분을 가둬 갈라짐을 막아요",
    prod: '우레아 풋크림 + 바셀린', prodK: '풋크림', dose: '하루 2번',
    how: ['족욕 후 크림을 두껍게, 위에 바셀린', '면양말 신고 30분 두기'],
    bans: ['갈라진 틈 벌려 뜯기', '마른 발에 칼로 각질 깎기'],
    tip: '틈이 깊어 피가 나거나 아물지 않으면 진료받으세요.',
    am: [], pm: ['우레아 크림 + 바셀린 덮기']
  },
  {
    id: 'underarm-dark', name: '겨드랑이·사타구니 착색', short: '접힌 부위 착색', badge: '바디 색소 케어', status: 'sensitive', cat: 'body',
    act: 'niacinamide', acts: ['niacinamide', 'aha'],
    shopIds: ['niacinamide', 'alpha-arbutin', 'tranexamic', 'tranexamic-body'],
    ing: '나이아신아마이드 · 알부틴 · 트라넥사민산 + 저농도 락틱(5%)',
    ingNote: "나이아신아마이드·알부틴·트라넥사민산이 색소를 막고 락틱이 각질을 정돈해요",
    prod: '나이아신아마이드 세럼 + 락틱 5% 세럼', prodK: '바디 케어', dose: '하루 1번 · 밤',
    how: ['씻고 완전히 말린 뒤 접힌 부위에 얇게', '락틱은 주 2~3회부터, 따가우면 보습만', '제모는 3~5일 쉬고 자극 적은 방법으로'],
    caution: '약국 조합 — 세비타비겔 아침·저녁, 따가우면 아젤리아를 바디로션에 소량 섞기 · 최소 6주는 써 보고 재평가 · 아문 뒤에만 · 임신·수유 중이거나 12세 이하엔 쓰지 마세요',
    bans: ['사타구니·접힌 부위에 고농도 산·레티놀', '향 강한 데오도런트·거친 스크럽', '가려운데 보습만 하고 미루기'],
    tip: '접힌 부위에 고농도 산·레티놀은 쓰지 마세요. 가렵고 각질이 겹치면 곰팡이(진균) 감염일 수 있어 피부과 진료가 먼저예요.',
    alt: '진균 감염이 의심되면 미백 제품보다 진료가 먼저예요.',
    am: [], pm: ['나이아신아마이드 세럼 (접힌 부위 얇게)']
  },
  {
    id: 'cellulite', name: '셀룰라이트(울퉁불퉁한 결)', short: '셀룰라이트', badge: '바디 결 케어', status: 'ok', cat: 'body',
    caution: '임신·수유 중엔 쓰지 마세요 · 민감한 피부는 주 1~2회 소량부터',
    act: 'bakuchiol', acts: ['bakuchiol'],
    shopIds: ['retinol', 'caffeine-body'],
    ing: '카페인 크림(일시적 결·보습) · 레티놀(제품에 따라, 근거 제한적) · 마사지',
    ingNote: "카페인은 붓기와 결을 잠깐 가라앉히는 정도이고, 레티놀도 결을 크게 바꾸지는 못해요",
    prod: '카페인 바디 크림 또는 레티놀 바디 로션', prodK: '바디 케어', dose: '하루 1~2번 · 마사지 3분',
    how: ['샤워 후 허벅지·엉덩이를 위로 쓸어 올리듯 3분', '레티놀은 밤에 주 2~3회부터', '근력 운동과 체중 관리를 같이 하기'],
    bans: ['크림만 믿고 운동·식사를 그대로 두기', '강한 흡입·거친 마사지', '레티놀을 낮에 바르기'],
    tip: '크림으로 완전히 없어지지 않아요. 보습과 마사지로 결이 조금 나아지는 정도예요. 통증이 있거나 한쪽만 붓고 단단해지면 진료를 받으세요.',
    am: [], pm: ['카페인 크림 + 마사지 3분']
  },
  {
    id: 'stretch-red', name: '붉은 튼살(초기)', short: '붉은 튼살', badge: '흉터 조직 케어', status: 'sensitive', cat: 'body',
    caution: '임신·수유 중엔 쓰지 마세요 · 민감한 피부는 주 1~2회 소량부터',
    act: 'bakuchiol', acts: ['bakuchiol', 'soothing', 'barrier'],
    shopIds: ['retinol', 'madecassoside', 'panthenol', 'bio-oil'],
    ing: '화장품 레티놀 + 센텔라·판테놀',
    ingNote: "화장품 레티놀은 결을 조금 돕는 정도이고, 센텔라·판테놀이 붉은기를 진정해요",
    prod: '레티놀 바디 로션 + 시카 크림', prodK: '바디 케어', dose: '레티놀 주 2~3회 · 보습 하루 3번',
    how: ['붉은 튼살엔 레티놀을 밤에 얇게, 주 2~3회부터', '센텔라·판테놀 보습을 하루 2~3번 덧바르기', '생긴 뒤 빨리 시작할수록 낫지만, 화장품 효과는 제한적이에요'],
    bans: ['붉을 때 스크럽·거친 마사지', '레티놀을 낮에 바르기', '아직 붉은데 미용 시술부터 찾기'],
    tip: '붉은(초기) 튼살이 흰(오래된) 튼살보다 반응이 나은 편이에요. 다만 레티놀 바디 로션 같은 국소 화장품의 개선 효과는 제한적이고, 의학적 치료 근거는 전문의 처방 트레티노인이나 시술 쪽이에요. 넓게 번지거나 고민되면 피부과 상담을 권해요.',
    am: [], pm: ['레티놀 로션 (주 2~3회) + 시카 크림']
  },
  {
    id: 'stretch-white', name: '흰 튼살(오래된)', short: '흰 튼살', badge: '바디 보습', status: 'ok', cat: 'body',
    act: 'barrier', acts: ['barrier'],
    shopIds: ['shea-butter', 'ceramide', 'stretch-cream'],
    ing: '보습(시어버터·세라마이드) + 마사지',
    ingNote: "시어버터·세라마이드는 결만 부드럽게 — 흰 튼살은 거의 안 없어져요",
    prod: '시어버터·세라마이드 바디 크림', prodK: '바디 케어', dose: '하루 2번 · 마사지 2분',
    how: ['샤워 후 크림을 두껍게, 위로 쓸어 올리듯', '건조하면 더 자주 덧바르기', '레이저·미세침은 시술 영역 — 피부과 상담'],
    bans: ['크림으로 없애려고 강한 각질 제거', '비싼 크림만 반복 구매하기', '시술 후 관리를 혼자 판단하기'],
    tip: '흰 튼살은 크림으로 거의 없어지지 않아요. 레이저·미세침도 완전한 제거는 아니고 시술 영역이라, 시술 전 피부과 상담이 필요합니다.',
    am: [], pm: ['시어버터 바디 크림 + 마사지 2분']
  },
  /* ---- 바디 고민 5종 (2026-12-10 밤 · 사용자가 넣기로 고른 항목) ---- */
  {
    id: 'body-bacne', name: '등·가슴 여드름(등드름)', short: '등드름·가슴드름', badge: '바디 트러블 케어', status: 'sensitive', cat: 'body',
    act: 'bodybha', acts: ['bodybha'],
    shopIds: ['body-wash', 'body-mist'],
    ing: '살리실산(BHA) + 징크·나이아신아마이드',
    ingNote: "BHA가 피지·각질을 씻고 징크·나이아신아마이드가 붉은기를 눌러요",
    prod: '살리실산(BHA) 바디워시', prodK: '바디 케어', dose: '하루 1번 · 샤워 때',
    how: ['샤워할 때 등·가슴에 1~2분 두었다 헹구기', '운동 뒤엔 30분 안에 씻고 옷 갈아입기'],
    bans: ['등드름 손으로 짜거나 때수건 밀기', '땀에 젖은 옷 오래 입기'],
    tip: '등드름은 땀·마찰과 샴푸·린스 잔여물로 반복돼요. 크고 아픈 결절이 여러 개면 피부과 진료가 먼저예요.',
    am: [], pm: ['등드름 BHA 바디워시 (1~2분)']
  },
  {
    id: 'body-bacne-malassezia', name: '등드름 · 말라세지아 의심', short: '가려운 등드름', badge: '약국 샴푸', status: 'sensitive', cat: 'body',
    act: 'soothing',
    shopIds: [],
    ing: '케토코나졸 2% (니조랄 2%액)',
    ingNote: "곰팡이(말라세지아)를 줄여 가렵고 같은 크기 뾰루지를 가라앉혀요",
    prod: '니조랄 2%액', prodK: '대표 약국 샴푸', dose: '주 2회 · 3~5분',
    how: ['샴푸처럼 거품 내 몸에 3~5분 두기', '일반 바디워시와 번갈아 주 2회'],
    bans: ['얼굴·머리카락에 쓰기', '매일 쓰기'],
    tip: '가렵고 같은 크기 뾰루지가 땀 뒤 반복되면 말라세지아(곰팡이)일 수 있어요. 2~4주 써도 그대로면 피부과 진료를 받으세요.',
    am: [], pm: ['니조랄 2%액 (주 2회 · 3~5분)']
  },
  {
    id: 'body-elbows', name: '팔꿈치·무릎 색소침착·각질', short: '팔꿈치·무릎', badge: '바디 색소·각질', status: 'sensitive', cat: 'body',
    act: 'bodyacid', acts: ['bodyacid'],
    shopIds: ['urea-lotion', 'lactic-body'],
    ing: '우레아 10% + 락틱애씨드(AHA)',
    ingNote: "우레아가 두꺼운 각질을 불리고 락틱이 색소를 천천히 옅게 해요",
    prod: '우레아 10% 바디로션', prodK: '바디 케어', dose: '하루 1~2번 · 샤워 후',
    how: ['샤워 후 3분 안에 팔꿈치·무릎에 두껍게', '일주일에 한 번만 부드럽게 문지르기'],
    bans: ['마른 팔꿈치에 거친 스크럽·칼', '각질을 손으로 뜯거나 긁기'],
    tip: '색소는 각질이 정리되고 보습이 유지돼야 천천히 옅어져요. 얼굴용 미백 제품을 몸에 바르면 따가울 수 있어요.',
    caution: '약국 조합 — 유리아(우레아)+아젤리아를 섞어 바르고 6주 뒤 재평가 · 아문 뒤에만 · 임신·수유 중이거나 12세 이하엔 쓰지 마세요',
    am: [], pm: ['우레아 바디로션 (팔꿈치·무릎 두껍게)']
  },
  {
    id: 'body-dry', name: '바디 극건조·뱀살·가려움', short: '바디 극건조', badge: '고보습 바디 케어', status: 'sensitive', cat: 'body',
    shopHead: '세라마이드·오트밀 대표 상품',
    act: 'barrier', acts: ['barrier'],
    shopIds: ['ceramide', 'oatmeal'],
    ing: '세라마이드 + 콜로이드 오트밀·시어버터',
    ingNote: "세라마이드가 장벽을 채우고 오트밀·시어버터가 가려움을 달래요",
    prod: '세라마이드 고보습 바디크림', prodK: '바디 케어', dose: '하루 2번 · 샤워 후',
    how: ['샤워 후 물기를 살짝만 닦고 3분 안에', '종아리·허벅지 뱀살엔 한 번 더 덧바르기'],
    bans: ['뜨거운 물·때수건·거친 스크럽', '향 강한 로션·알코올 토너'],
    tip: '심한 건조함과 가려움이 해마다 겨울에 반복되면 피부과 진료를 받아 보세요.',
    am: [], pm: ['고보습 바디크림 (샤워 후 3분)']
  },
  {
    id: 'body-odor', name: '땀·체취·겨드랑이 냄새', short: '땀·체취', badge: '데오 케어', status: 'ok', cat: 'body',
    act: 'deodorant', acts: ['deodorant', 'bodyacid'],
    shopIds: ['deo-stick', 'body-wash-deo', 'aha-toner'],
    ing: '무향 데오도란트 + 데오리셋 바디워시',
    ingNote: "데오도란트가 냄새 균을, 바디워시가 땀을 씻고 AHA 토너가 각질을 정돈해요",
    prod: '무향 데오도란트 스틱', prodK: '바디 케어', dose: '하루 1~2번 · 씻고 마른 뒤',
    how: ['씻고 완전히 말린 뒤 겨드랑이에 얇게', '겨드랑이 각질은 AHA 토너로 주 2회만'],
    bans: ['향 강한 데오도란트로 냄새 덮기', '겨드랑이에 거친 스크럽·면도날'],
    tip: '냄새가 갑자기 심해지거나 겨드랑이에 단단한 멍울·통증이 있으면 진료를 받아 보세요.',
    am: [], pm: ['무향 데오도란트 (마른 겨드랑이)']
  },
  {
    id: 'body-ingrown', name: '제모·면도 후 인그로운 헤어', short: '인그로운 헤어', badge: '제모 후 진정', status: 'sensitive', cat: 'body',
    act: 'bodybha', acts: ['bodybha', 'soothing'],
    shopIds: ['bha', 'pha-toner', 'aloe'],
    ing: 'BHA·PHA 각질 정돈 + 알로에·판테놀',
    ingNote: "BHA·PHA가 묻힌 털을 올리고 알로에·판테놀이 붉은 자리를 진정해요",
    prod: 'BHA 2% 각질 액', prodK: '바디 케어', dose: '주 2~3회 · 밤',
    how: ['제모 48시간 뒤부터 붉은 자리에 얇게', '다음 날은 알로에 젤로 진정만 하기'],
    bans: ['면도·왁싱 직후 각질 제거', '뾰루지 짜거나 털 파고 들추기'],
    tip: '자주 반복되면 면도를 그만두고 전기면도·제모크림으로 바꿔 보세요. 붓고 곪는 자리가 크면 피부과 진료가 먼저예요.',
    am: [], pm: ['BHA 각질 액 (주 2~3회) 또는 알로에 젤']
  },
  {
    id: 'wash-oily', name: '여드름 · 지성 · T존 피지 세안제', short: '세안제 · 지성', badge: '세안제 가이드', status: 'ok', kind: 'wash', cat: 'pore',
    act: 'cleanser-oily',
    shopIds: ['cleanser-beplain'],
    ing: '약산성~중성 젤·약산성 폼',
    ingNote: "약산성 아미노산계 세정은 피지를 덜 벗겨 당김을 줄여요",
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
    ingNote: "밀크·크림 클렌저는 거품 없이 씻고 수분막을 남겨요",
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
    shopIds: ['cleanser-estra'],
    ing: '무향 · 무색소 약산성 젤',
    ingNote: "무향 약산성 젤은 순한 편이라 씻고 나서 덜 따갑고, 노워시 워터도 괜찮아요",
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
    shopIds: ['cleansing-oil', 'micellar', 'cleanser-acne'],
    ing: '1차 세안 + 약산성 2차 폼',
    ingNote: "오일이 선크림을 녹이고, 미셀라 워터나 약산성 폼으로 한 번 더 씻어요",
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
    shopIds: ['body-wash', 'acid-shampoo'],
    ing: '약산성 바디워시 · 두피 샴푸',
    ingNote: "바디는 약산성 워시, 두피는 샴푸로 따로 씻어요",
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
    ingNote: "40도 찜질이 굳은 기름을 녹여 눈물의 기름층을 채워요",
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
    shopIds: ['eye-lid-cleanser', 'eye-warm-mask'],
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
  {
    id: 'eye-wrinkle', name: '눈가 잔주름·다크서클 (아이크림 케어)', short: '눈가 잔주름·다크서클', badge: '눈가 케어 가이드', status: 'ok', cat: 'eye',
    caution: '임신·수유 중엔 쓰지 마세요 · 눈가 민감성 피부는 주 1~2회 소량부터',
    shopHead: '카페인 · 레티날 대표 상품',
    act: 'retinal',
    acts: ['retinal'],
    shopIds: ['eye-caffeine-cream', 'eye-retinal-cream'],
    ing: '카페인·나이아신아마이드 + 레티날',
    ingNote: "카페인이 붓기·칙칙함을, 레티날이 잔주름·탄력을 맡아요",
    alt: '아침은 카페인 아이크림(붓기·톤), 저녁은 레티날 아이크림(잔주름·탄력) — 시간대를 나눠 쓰는 조합이에요.',
    prod: '카페인 아이크림 + 레티날 아이크림', dose: '아침·저녁 따로',
    how: ['눈가 뼈 라인을 따라 쌀알 크기만큼 톡톡', '레티날 아이크림은 저녁에만, 다음 날 아침 선크림'],
    bans: ['눈꺼풀·눈 안쪽에 바르기', '레티날 아이크림 낮 사용'],
    why: '눈가 피부는 0.5mm로 얇아 많은 양이 밀리고 자극이 돼요',
    tip: '한 달 써도 접힌 주름이 깊어지거나 다크서클이 짙어지면 피부과 상담이 먼저예요.',
    am: ['아이크림(카페인·눈가 톡톡)'], pm: ['아이크림(레티날·눈가 톡톡)']
  },

  /* ---- 2026-12-08 수분 케어 성분 9종 (Q2-HD → 결과) ----
     성분표 PART 1(HYDRATION)의 9종과 같은 성분입니다. 설명·추천 피부·궁합·주의는
     hydId 로 HYDRATION에서 그대로 끌어와 카드와 성분표가 같은 말을 하게 했습니다. */
  {
    id: 'hyd-ha', name: '히알루론산 수분 케어', short: '히알루론산', badge: '수분 케어 성분', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'ha', act: 'ha',
    shopIds: ['ha-serum'],
    ing: '히알루론산', ingNote: "수분을 끌어당겨 겉과 속의 당김을 채워요",
    prod: '웰라쥬 리얼 히알루로닉 블루 앰플', dose: '세안 후 2~3펌프',
    how: ['물기가 남았을 때 바로 얇게 펴 바르기', '위에 크림을 덮어 수분을 가두기'],
    bans: ['히알루론산만 바르고 덮지 않기', '건조한 실내에서 하루 한 번만 바르기'],
    tip: '바른 뒤 보습제로 꼭 덮어 주세요. 마르면 오히려 더 당겨요.',
    am: ['수분 세럼', '보습 크림'], pm: ['수분 세럼', '보습 크림']
  },
  {
    id: 'hyd-glycerin', name: '글리세린 기본 보습', short: '글리세린', badge: '수분 케어 성분', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'glycerin', act: 'glycerin',
    shopIds: ['glycerin-serum'],
    ing: '글리세린', ingNote: "공기와 피부 속 수분을 끌어당기는 기본 보습제예요",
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
    ing: '판테놀', ingNote: "피부 속에서 비타민 B5로 바뀌어 진정과 보습을 도와요",
    prod: '에스트라 에이시카365 리페어 크림', dose: '하루 2번 얇게',
    how: ['따갑고 붉은 부위에 얇게 펴 바르기', '흡수되면 한 번 더 덧바르기', 'D-판테놀 75% 원액은 1~2방울 희석하고 패치 테스트 먼저'],
    bans: ['향료 들어간 제품과 같이 쓰기', '따가운데 각질 제거까지 겹치기'],
    tip: '향료 들어간 제품은 피하고, 따가우면 미온수로 씻어내세요. D-판테놀 75% 원액은 그대로 바르지 말고 1~2방울 희석해 패치 테스트 후 쓰세요.',
    am: ['판테놀 크림'], pm: ['판테놀 크림']
  },
  {
    id: 'hyd-betaglucan', name: '베타글루칸 보습·진정', short: '베타글루칸', badge: '수분 케어 성분', status: 'sensitive', kind: 'hyd', cat: 'dry',
    hydId: 'betaglucan', act: 'betaglucan',
    shopIds: ['ampoule-n-centella-shot'],
    ing: '베타글루칸', ingNote: "귀리·효모에서 온 다당류로 수분을 잡고 진정해요",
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
    ing: '우레아', ingNote: "저농도는 수분을 잡고 10% 이상은 두꺼운 각질을 풀어요",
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
    ing: '소듐PCA', ingNote: "피부가 스스로 만드는 보습인자로 각질층 수분을 붙잡아요",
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
    ing: '트레할로오스', ingNote: "당류 보습제로 수분이 날아가는 걸 늦춰요",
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
    ing: '프로판다이올', ingNote: "수분을 끌어당기고 다른 성분이 잘 스미게 도와요",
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
    ing: '부틸렌글라이콜', ingNote: "촉촉한 사용감을 주고 원료를 잘 녹여 퍼지게 해요",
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
    ing: '세라마이드', ingNote: "각질층 지질을 채워 무너진 장벽을 다시 세워요",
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
    ing: '콜레스테롤', ingNote: "세라마이드·지방산과 함께 장벽 지질의 한 축을 채워요",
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
    ing: '지방산(리놀레산)', ingNote: "지질 구조를 이루어 거친 피부 결을 부드럽게 해요",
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
    ing: '스쿠알란', ingNote: "피부 유분과 비슷한 가벼운 막으로 수분을 잡아요",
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
    ing: '시어버터', ingNote: "풍부한 식물성 유분으로 극건조 피부를 덮어요",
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
    ing: '피토스핑고신', ingNote: "세라마이드가 되는 재료로 장벽과 컨디션을 도와요",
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
    ing: '페트롤라툼(바셀린)', ingNote: "수분이 새지 않게 가장 강하게 덮는 밀폐막이에요",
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
    ing: '미네랄오일', ingNote: "자극 적고 안정적인 오일막으로 수분 증발을 막아요",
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
    ing: '디메치콘', ingNote: "매끈한 실리콘 막을 만들어 발림성과 피부결을 좋게 해요",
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
    ing: '비타민C', ingNote: "항산화 보조 성분으로 멜라닌 생성과 톤을 돕고, 자외선 차단은 따로 챙겨요",
    prod: '코스알엑스 비타민C 23 세럼', dose: '아침 · 2~3방울',
    how: ['세안 후 마른 피부에 2~3방울', '바른 뒤 선크림을 꼭 덮기'],
    bans: ['비타민C 위에 각질 제거 겹치기', '빛에 오래 둔 제품 쓰기'],
    tip: '자외선 차단은 기본 관리예요. 비타민 C는 항산화 보조로 쓰고, 낮엔 선크림을 꼭 덮으세요.',
    am: ['비타민C 세럼', '보습 크림'], pm: ['보습 크림']
  },
  {
    id: 'bright-niacinamide', name: '나이아신아마이드 잡티·피지', short: '나이아신아마이드', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'niacinamide', act: 'niacinamide',
    shopIds: ['niacinamide'],
    ing: '나이아신아마이드', ingNote: "멜라닌 이동을 막고 피지·장벽까지 함께 챙겨요",
    prod: '더마팩토리 나이아신아마이드 20%', dose: '하루 1번 소량부터',
    how: ['볼·이마에 얇게 펴 바르기', '처음엔 하루 1번 소량부터'],
    bans: ['고농도 제품을 여러 개 겹치기', '따가운데 각질 제거까지 하기'],
    tip: '나이아신아마이드는 보통 2~5% 농도의 근거가 가장 잘 알려져 있어요. 20% 같은 고농도는 따끔할 수 있으니 하루 1번 소량부터 시작하세요.',
    am: ['나이아신아마이드 세럼', '보습 크림'], pm: ['나이아신아마이드 세럼', '보습 크림']
  },
  {
    id: 'bright-arbutin', name: '알파알부틴 잡티 집중', short: '알파알부틴', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'arbutin', act: 'arbutin', acts: ['arbutin'],
    shopIds: ['alpha-arbutin'],
    ing: '알파알부틴', ingNote: "티로시나아제를 억제해 잡티·기미를 옅게 해요",
    prod: '코스알엑스 알파 알부틴 2 세럼', dose: '하루 2번 · 잡티에만',
    how: ['잡티·기미 부위에 얇게 바르기', '낮에는 선크림으로 마무리'],
    bans: ['잡티 부위를 문질러 바르기', '낮에만 바르고 선크림 생략하기'],
    tip: '색소는 자외선에 되돌아가요. 선크림이 절반이에요.',
    am: ['알부틴 세럼', '보습 크림'], pm: ['알부틴 세럼', '보습 크림']
  },
  {
    id: 'bright-tranexamic', name: '트라넥사믹애씨드 기미·자국', short: '트라넥사믹애씨드', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'tranexamic', act: 'tranexamic', acts: ['tranexamic'],
    shopIds: ['tranexamic'],
    ing: '트라넥사믹애씨드', ingNote: "색소 침착 신호를 케어해 기미·붉은 자국 톤을 정돈해요",
    prod: '코스드바하 TT 트라넥삼산 10% 앰플', dose: '하루 2번',
    how: ['기미·자국 부위에 얇게 펴기', '붉은기가 있으면 양을 줄이기'],
    bans: ['자극 있는 부위에 겹쳐 바르기', '앰플만 바르고 보습 생략하기'],
    tip: '기미는 최소 8주는 꾸준히 발라야 보여요.',
    am: ['토닝 앰플', '보습 크림'], pm: ['토닝 앰플', '보습 크림']
  },
  {
    id: 'bright-azelaic', name: '나이아신아마이드 · 트라넥삼산 · 알파알부틴 (여드름 자국 · 붉은기)', short: '여드름 자국', badge: '미백·색소침착 성분', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'azelaic', act: 'niacinamide',
    shopIds: ['niacinamide', 'tranexamic', 'alpha-arbutin'],
    ing: '나이아신아마이드 + 트라넥삼산 + 알파알부틴',
    ingNote: "붉은 자국은 나이아신아마이드, 색소는 트라넥삼산·알파알부틴이 나눠 맡아요",
    prod: '더마팩토리 나이아신 20% · 코스드바하 트라넥삼산 10% · 코스알엑스 알파알부틴 2%', dose: '하루 1~2번',
    how: ['자국 부위에 얇게 펴 바르기', '처음엔 하나씩, 주 2~3번부터'],
    bans: ['따가울 때 양을 늘리기', 'AHA·BHA와 같은 날 겹치기'],
    tip: '아젤라익애씨드는 국내 화장품 사용 금지 원료라, 국내에서는 이 세 성분 조합으로 관리해요.',
    am: ['나이아신아마이드 세럼'], pm: ['트라넥삼산·알파알부틴 세럼', '보습 크림']
  },
  {
    id: 'bright-kojic', name: '코직애씨드 톤 개선', short: '코직애씨드', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'kojic', act: 'kojic', acts: ['kojic'],
    shopIds: ['kojic-acid'],
    ing: '코직애씨드', ingNote: "멜라닌을 만드는 효소를 억제해 칙칙한 톤을 밝혀요",
    prod: '메디큐브 코직애씨드 터메릭 세럼', dose: '하루 1~2번',
    how: ['칙칙한 볼·이마에 얇게 바르기', '낮에는 선크림을 꼭 덧바르기'],
    bans: ['민감한 날에도 그대로 바르기', '각질 제거와 같은 날 겹치기'],
    tip: '민감한 피부는 하루 1번부터 시작하세요.',
    am: ['톤 세럼', '보습 크림'], pm: ['톤 세럼', '보습 크림']
  },
  {
    id: 'bright-glutathione', name: '글루타티온 톤 케어', short: '글루타티온', badge: '미백·색소침착 성분', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'glutathione', act: 'glutathione', acts: ['glutathione'],
    shopIds: ['glutathione'],
    ing: '글루타티온', ingNote: "체내 항산화 물질로 산화 스트레스에서 피부를 지켜요",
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
    ing: '알파비사보롤', ingNote: "카모마일 유래 진정 성분으로 민감한 피부 톤을 가라앉혀요",
    prod: '비사보롤 함유 진정 크림', dose: '하루 2번',
    how: ['예민한 부위에 얇게 펴 바르기', '새 제품은 3일에 하나만'],
    bans: ['향 강한 제품과 같이 쓰기', '따가운데 각질 제거 겹치기'],
    tip: '비사보롤은 원료로 유통돼요. 전성분에 든 진정 크림을 고르세요.',
    am: ['진정 크림'], pm: ['진정 크림']
  },
  {
    id: 'bright-butylresorcinol', name: '4-부틸레조시놀 색소 집중', short: '4-부틸레조시놀', badge: '미백·색소침착 성분', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'butylresorcinol', act: 'butylresorcinol', acts: ['butylresorcinol'],
    shopIds: [],
    ing: '4-부틸레조시놀', ingNote: "멜라닌 효소를 강하게 억제해 짙은 기미·색소에 써요",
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
    caution: '임신·수유 중엔 쓰지 마세요 · 민감한 피부는 주 1~2회 소량부터',
    wrId: 'retinol', act: 'bakuchiol',
    shopIds: ['retinol'],
    ing: '레티놀', ingNote: "비타민 A 유도체로 턴오버를 올려 주름·피부결을 개선해요",
    prod: '이니스프리 레티놀 시카 모공 흔적 앰플', dose: '밤 · 주 2~3회',
    how: ['세안 후 보습제를 먼저 얇게 바르기', '그 위에 콩알만큼만 올려 펴기'],
    bans: ['AHA·BHA와 같은 날 겹치기', '낮에 바르고 그대로 외출하기'],
    tip: '따갑거나 벗겨지면 일주일 쉬고 다시 주 2회부터 시작하세요.',
    am: ['보습 크림'], pm: ['레티놀 앰플', '보습 크림']
  },
  {
    id: 'wr-retinal', name: '레티날 빠른 주름 케어', short: '레티날', badge: '주름·탄력 성분', status: 'sensitive', kind: 'wr', cat: 'wrinkle',
    caution: '임신·수유 중엔 쓰지 마세요 · 민감한 피부는 주 1~2회 소량부터',
    wrId: 'retinal', act: 'bakuchiol',
    shopIds: ['retinal'],
    ing: '레티날', ingNote: "비타민 A 전환 단계가 짧은 레티노이드 — 실제 효과·자극은 농도와 제형에 따라 달라요",
    prod: '더마팩토리 레티날 시카 앰플', dose: '밤 · 주 1~2회',
    how: ['세안 후 완전히 마르면 소량만 바르기', '위에 보습 크림을 두껍게 덮기'],
    bans: ['첫날부터 매일 바르기', '각질 제거와 같은 날 쓰기'],
    tip: '전환 단계가 짧은 대신 자극이 빨리 올 수 있어 주 1~2회 소량으로 시작하세요.',
    am: ['보습 크림'], pm: ['레티날 앰플', '보습 크림']
  },
  {
    id: 'wr-retinylp', name: '레티닐팔미테이트 초기 케어', short: '레티닐팔미테이트', badge: '주름·탄력 성분', status: 'ok', kind: 'wr', cat: 'wrinkle',
    caution: '임신·수유 중엔 쓰지 마세요 · 민감한 피부는 주 1~2회 소량부터',
    wrId: 'retinylp', act: 'bakuchiol',
    shopIds: [],
    ing: '레티닐팔미테이트', ingNote: "순한 비타민 A 에스터 — 주름 개선 근거는 제한적이에요",
    prod: '레티닐팔미테이트 함유 안티에이징 크림', dose: '제품 표기대로(보통 하루 1~2회)',
    how: ['얼굴 전체에 얇게 펴 바르기', '눈가·입가는 한 번 더 덧바르기'],
    bans: ['고농도 레티놀 제품과 겹치기', '낮에 바르고 선크림 생략하기'],
    tip: '레티닐팔미테이트는 단독 원료로도 팔려요. 전성분에 든 크림을 고르고, 주름 치료 성분처럼 기대하기보다 순한 보조 성분으로 보세요.',
    am: ['안티에이징 크림'], pm: ['안티에이징 크림']
  },
  {
    id: 'wr-peptide', name: '펩타이드 탄력 케어', short: '펩타이드', badge: '주름·탄력 성분', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'peptide', act: 'peptide', acts: ['peptide'],
    shopIds: ['peptide'],
    ing: '펩타이드', ingNote: "아미노산 조각으로 탄력과 피부 컨디션을 채워요",
    prod: '코스알엑스 더 6 펩타이드 세럼', dose: '하루 2번 · 3~4방울',
    how: ['세안 후 얼굴 전체에 3~4방울', '볼·팔자 부위는 한 번 더'],
    bans: ['세럼만 바르고 보습 생략하기', '여러 펩타이드 제품 겹쳐 바르기'],
    tip: '펩타이드는 꾸준히 발라야 보여요. 8주는 이어서 써 보세요.',
    am: ['펩타이드 세럼', '보습 크림'], pm: ['펩타이드 세럼', '보습 크림']
  },
  {
    id: 'wr-adenosine', name: '아데노신 주름 기능성', short: '아데노신', badge: '주름·탄력 성분', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'adenosine', act: 'adenosine', acts: ['adenosine'],
    shopIds: ['adenosine'],
    ing: '아데노신', ingNote: "세포에 신호를 보내 주름 개선을 돕는 기능성 성분이에요",
    prod: 'APLB 아데노신 비타민C 앰플 세럼', dose: '하루 1~2번',
    how: ['눈가·입가 주름에 얇게 펴기', '위에 보습 크림으로 덮기'],
    bans: ['기능성 표시 없는 제품과 헷갈리기', '각질 제거와 같은 날 겹치기'],
    tip: '아데노신은 국내 주름 개선 기능성 고시 성분이에요.',
    am: ['아데노신 세럼', '보습 크림'], pm: ['아데노신 세럼', '보습 크림']
  },
  {
    id: 'wr-bakuchiol', name: '바쿠치올 순한 탄력 케어', short: '바쿠치올', badge: '주름·탄력 성분', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'bakuchiol', act: 'bakuchiol',
    shopIds: ['bakuchiol'],
    ing: '바쿠치올', ingNote: "자극 적은 식물 유래 레티놀 대안으로 탄력·결을 도와요",
    prod: '더마팩토리 바쿠치올 5% 앰플', dose: '밤 · 하루 1번',
    how: ['세안 후 얼굴 전체에 얇게', '흡수되면 보습 크림으로 덮기'],
    bans: ['레티놀과 같은 날 같이 바르기', 'AHA·BHA와 겹쳐 바르기'],
    tip: '레티놀이 따가웠다면 바쿠치올부터 시작해 보세요.',
    am: ['보습 크림'], pm: ['바쿠치올 앰플', '보습 크림']
  },
  {
    id: 'wr-vitamine', name: '비타민 E 항산화 보호', short: '비타민 E', badge: '주름·탄력 성분', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'vitamine', act: 'vitamine', acts: ['vitamine'],
    shopIds: ['vitamin-e'],
    ing: '비타민 E', ingNote: "지용성 항산화로 지질이 산화되는 걸 막아요",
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
    ing: '페룰릭애씨드', ingNote: "식물성 항산화로 비타민 C·E가 오래 일하게 도와요",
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
    ing: '살리실릭애씨드', ingNote: "지용성 BHA로 모공 속 피지와 블랙헤드를 녹여요",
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
    ing: '글라이콜릭애씨드', ingNote: "저분자 수용성 AHA로 묵은 각질을 빠르게 정돈해요",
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
    ing: '락틱애씨드', ingNote: "보습을 겸하는 AHA로 부드럽게 각질을 정돈해요",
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
    ing: '만델릭애씨드', ingNote: "분자가 큰 AHA로 자극 적게 천천히 각질을 풀어요",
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
    ing: 'PHA', ingNote: "수분을 잡으면서 각질을 풀어 민감성 피부에 맞아요",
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
    ing: 'LHA', ingNote: "살리실산에서 온 지용성 각질제로 모공 주변을 정돈해요",
    prod: '아비브 그린 LHA 모공 패드', dose: '저녁 · 주 2~3회',
    how: ['패드로 코·T존만 부드럽게', '문지르지 말고 눌러 닦기'],
    bans: ['볼 전체를 문질러 닦기', '각질 제품과 같은 날 겹치기'],
    tip: 'LHA는 살리실산 계열이에요. BHA와 같은 날 겹치면 자극이 커지기 쉬워요.',
    am: ['보습 크림'], pm: ['LHA 패드', '보습 크림']
  },
  /* ---- 2026-12-08 진정 및 민감성 피부 관리 성분 9종 (Q2-SO → 결과, 전체 42~50번) ---- */
  {
    id: 'so-centella', name: '병풀추출물 진정·장벽', short: '병풀추출물', badge: '진정·민감 성분', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'centella', act: 'soothing',
    shopIds: ['madecassoside'],
    ing: '병풀추출물', ingNote: "병풀의 대표 진정 원료로 자극받은 피부 회복을 도와요",
    prod: '닥터지 레드 블레미쉬 시카 수딩 크림', dose: '하루 2번',
    how: ['붉은 부위에 얇게 펴 바르기', '따가우면 냉장 보관해 바르기'],
    bans: ['향료 강한 제품과 같이 쓰기', '진정만 믿고 각질 제거하기'],
    tip: '붉은기가 3일 넘게 번지면 진료를 먼저 받으세요.',
    am: ['시카 크림'], pm: ['시카 크림']
  },
  {
    id: 'so-madecassoside', name: '마데카소사이드 자극 진정', short: '마데카소사이드', badge: '진정·민감 성분', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'madecassoside', act: 'soothing',
    shopIds: ['madecassoside'],
    ing: '마데카소사이드', ingNote: "병풀의 핵심 성분으로 자극을 진정하고 피부를 보호해요",
    prod: '닥터지 레드 블레미쉬 시카 수딩 크림', dose: '하루 2번',
    how: ['자극받은 부위에 먼저 바르기', '그 위에 보습 크림으로 덮기'],
    bans: ['새 제품을 같은 주에 둘 쓰기', '따가운데 문질러 바르기'],
    tip: '시카 제품은 전성분에 마데카소사이드가 있는지 보세요.',
    am: ['시카 크림'], pm: ['시카 크림']
  },
  {
    id: 'so-asiaticoside', name: '아시아티코사이드 회복 케어', short: '아시아티코사이드', badge: '진정·민감 성분', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'asiaticoside', act: 'soothing',
    shopIds: ['madecassoside'],
    ing: '아시아티코사이드', ingNote: "병풀의 유효 성분으로 회복과 피부 컨디션을 도와요",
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
    ing: '알란토인', ingNote: "피부를 덮어 보호하고 건조·자극을 진정 케어해요",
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
    ing: '녹차추출물', ingNote: "카테킨 폴리페놀로 항산화·진정·피지 조절을 함께 해요",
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
    ing: '오트밀', ingNote: "귀리 가루가 보호막을 만들어 극건조·건조 불편감을 눅여 줘요",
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
    ing: '알로에베라', ingNote: "다당류 수분으로 열감과 건조를 시원하게 진정해요",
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
    ing: '감초추출물', ingNote: "진정과 멜라닌 억제를 함께 해 붉은 톤을 가라앉혀요",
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
    ing: '비사보롤', ingNote: "카모마일 진정 성분으로 붉고 예민한 피부를 보호해요",
    prod: '비사보롤 함유 진정 크림', dose: '하루 2번',
    how: ['붉어지고 자극받은 부위에 얇게', '새 제품은 3일에 하나만'],
    bans: ['향 강한 제품과 같이 쓰기', '따가운데 각질 제거 겹치기'],
    tip: '비사보롤은 원료로 유통돼요. 전성분에 든 진정 크림을 고르세요.',
    am: ['진정 크림'], pm: ['진정 크림']
  },
  /* ---- 2026-12-08 항산화 및 피부 보호 성분 4종 (Q2-AO → 결과, 전체 51~54번) ---- */
  {
    id: 'ao-q10', name: '코엔자임 Q10 노화 방어', short: '코엔자임 Q10', badge: '항산화·보호 성분', status: 'ok', kind: 'ao', cat: 'wrinkle',
    caution: '레티놀이 든 제품이면 임신·수유 중엔 쓰지 마세요 · 민감한 피부는 소량부터',
    aoId: 'q10', act: 'q10', acts: ['q10'],
    shopIds: ['coq10'],
    ing: '코엔자임 Q10', ingNote: "세포 에너지 대사를 돕고 항산화로 노화·탄력 저하를 막아요",
    prod: 'APLB 코엔자임Q10 레티놀 앰플 세럼', dose: '하루 1~2번',
    how: ['세안 후 얼굴 전체에 2~3방울', '위에 보습 크림으로 덮기'],
    bans: ['레티놀 제품과 같은 날 겹치기', '앰플만 바르고 마르게 두기'],
    tip: 'Q10은 항산화와 탄력 관리를 같이 볼 때 좋아요.',
    am: ['Q10 세럼', '보습 크림'], pm: ['Q10 세럼', '보습 크림']
  },
  {
    id: 'ao-resveratrol', name: '레스베라트롤 산화 방어', short: '레스베라트롤', badge: '항산화·보호 성분', status: 'sensitive', kind: 'ao', cat: 'wrinkle',
    aoId: 'resveratrol', act: 'resveratrol', acts: ['resveratrol'],
    shopIds: ['resveratrol'],
    ing: '레스베라트롤', ingNote: "포도 폴리페놀로 산화 스트레스에서 피부를 지켜요",
    prod: '디오디너리 레스베라트롤 3% 세럼', dose: '밤 · 2~3방울',
    how: ['저녁에 얼굴 전체에 2~3방울', '위에 보습 크림으로 덮기'],
    bans: ['밝은 곳에 두고 오래 쓰기', '비타민C와 같은 날 겹쳐 바르기'],
    tip: '빛과 열에 약해요. 서늘한 곳에 두고 3개월 안에 쓰세요.',
    am: ['보습 크림'], pm: ['레스베라트롤 세럼', '보습 크림']
  },
  {
    id: 'ao-astaxanthin', name: '아스타잔틴 광노화 방어', short: '아스타잔틴', badge: '항산화·보호 성분', status: 'ok', kind: 'ao', cat: 'wrinkle',
    aoId: 'astaxanthin', act: 'astaxanthin', acts: ['astaxanthin'],
    shopIds: ['astaxanthin'],
    ing: '아스타잔틴', ingNote: "항산화 보조 성분 — 자외선 차단을 대신하지 못해요",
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
    ing: '녹차 카테킨', ingNote: "녹차의 대표 폴리페놀로 외부 자극과 트러블을 막아요",
    prod: '이즈앤트리 그린티 프레쉬 세럼', dose: '하루 2번',
    how: ['세안 후 얼굴 전체에 얇게', '피지 많은 부위엔 한 번 더'],
    bans: ['트러블을 짜고 그 위에 바르기', '녹차 가루를 그대로 얼굴에 쓰기'],
    tip: '카테킨 함량을 표기한 제품이 관리하기 쉬워요.',
    am: ['녹차 세럼', '보습 크림'], pm: ['녹차 세럼', '보습 크림']
  },
  /* ---- 2026-12-11 이너뷰티(피부 영양제) 4트랙 ----
     건강기능식품은 의약품이 아니고 치료가 아닙니다. 복용 시점(식후)·과다 복용 주의를 함께 적고,
     제휴 링크는 검증된 곳이 없어 붙이지 않았습니다(추후 쿠팡·아이허브 링크를 shopIds로 연결). */
  {
    id: 'inner-acne', name: '이너뷰티 — 여드름·피지', short: '여드름 영양제', badge: '이너뷰티 · 여드름', status: 'ok', cat: 'inner', kind: 'inner',
    act: 'inner', acts: [],
    shopIds: ['zinc-bio', 'omega3-kirkland', 'omega3-sr', 'b5-jarrow'],
    rankWhy: '근거가 상대적으로 탄탄한 아연 → 오메가3(보조) → 판토텐산(B5, 근거 제한적) 순으로 두고, 아연 함량이 15~30mg인지 · 1일 1회로 끝나는지 · 1일 비용이 싼지 비교했어요.',
    ing: '아연 15~30mg · 오메가3 · 판토텐산(B5)',
    ingNote: '아연은 염증성 여드름에 보조 근거가 있고, 오메가3는 염증 반응 균형을 도와요',
    prod: '아연 15~30mg · 오메가3 · 판토텐산', prodK: '영양제', dose: '아연은 식후 1일 1회',
    how: ['아연은 공복에 먹으면 속이 쓰려요. 꼭 식후에', '비오틴·B12·유청단백질은 피지가 늘 수 있어요'],
    bans: ['아연을 공복에 고함량으로 먹기', '고함량 비오틴을 습관처럼 먹기'],
    caution: '보조적인 건강정보 참고용이에요 · 판토텐산(B5) 고용량이 여드름을 개선한다는 근거는 제한적이고, 아연도 연구마다 결과가 갈려요 · 임신 준비·임신 중에는 고용량 비타민A(레티놀) 제품을 피하고, 영양제는 복용 전 전문의·약사와 상의하세요',
    tip: '영양제는 치료가 아니에요. 8주를 넘겨도 그대로면 피부과 상담이 먼저예요. 아연은 하루 35mg(한국인 상한섭취량)을 넘기지 말고, 3개월 넘게 고함량으로 먹으면 구리가 부족해질 수 있어요.',
    am: [], pm: []
  },
  {
    id: 'inner-dry', name: '이너뷰티 — 건조·장벽', short: '건조 영양제', badge: '이너뷰티 · 장벽', status: 'ok', cat: 'inner', kind: 'inner',
    act: 'inner', acts: [],
    shopIds: ['ceramide-phyto', 'ha-nutricost', 'omega3-kirkland', 'omega3-sr'],
    rankWhy: '세라마이드·히알루론산 → 오메가3 순으로 두고, 실제로 담았는지 · 1일 1회로 끝나는지 · 1일 비용이 싼지 비교했어요.',
    ing: '식물성 세라마이드 · 저분자 히알루론산 · 오메가3',
    ingNote: '세라마이드는 장벽 재료, 히알루론산은 수분을 붙잡아요',
    prod: '피토세라마이드 · 저분자 히알루론산 · 오메가3', prodK: '영양제', dose: '세라마이드 1일 1회',
    how: ['세라마이드는 지용성이라 식후에 먹어요', '히알루론산은 물 한 컵과 함께 드세요'],
    bans: ['물 없이 마시기', '여러 제품을 한꺼번에 겹쳐 먹기'],
    caution: '보조적인 건강정보 참고용이에요 · 먹는 보습 성분의 근거는 제한적이고 개인차가 커요 · 임신 준비·임신 중에는 고용량 비타민A(레티놀) 제품을 피하고, 영양제는 복용 전 전문의·약사와 상의하세요',
    tip: '먹는 보습은 바르는 보습을 대신하지 못해요. 당김이 심하면 보습 크림을 먼저 늘리세요. 세라마이드·히알루론산은 8~12주 꾸준히 먹은 연구가 있어요.',
    am: [], pm: []
  },
  {
    id: 'inner-tone', name: '이너뷰티 — 기미·항산화', short: '기미 영양제', badge: '이너뷰티 · 항산화', status: 'ok', cat: 'inner', kind: 'inner',
    act: 'inner', acts: [],
    shopIds: ['vitc-cgn', 'vitc-koryo', 'vitae-cgn', 'vitc-sola-oy', 'gluta-lipo'],
    rankWhy: '비타민C와 비타민E(근거 상대적 탄탄)를 위에, 글루타치온(근거 제한적)을 아래에 두고, 1일 1회로 끝나는지 · 1일 비용이 싼지 비교했어요.',
    ing: '비타민C 500~1,000mg + 비타민E · 글루타치온',
    ingNote: '비타민C와 E는 함께 먹을 때 항산화가 더 오래가요',
    prod: '비타민C + 비타민E · 글루타치온', prodK: '영양제', dose: '식후 1일 1회 · 2~3개월',
    how: ['비타민C는 속이 쓰리면 식후에 드세요', '비타민E는 지용성이라 식사와 함께'],
    bans: ['고함량 비타민C를 공복에 먹기', '자외선 차단 없이 영양제만 믿기'],
    caution: '보조적인 건강정보 참고용이에요 · 먹는 글루타치온의 미백 효과는 연구마다 결과가 달라 근거가 제한적이에요 · 임신 준비·임신 중에는 고용량 비타민A(레티놀) 제품을 피하고, 영양제는 복용 전 전문의·약사와 상의하세요',
    tip: '기미는 자외선 차단이 먼저예요. 영양제는 보조이고 2~3개월은 꾸준히 먹어야 해요. 신장 질환이 있으면 고함량 비타민C는 의사와 상의하세요.',
    am: [], pm: []
  },
  {
    id: 'inner-lift', name: '이너뷰티 — 탄력·주름', short: '탄력 영양제', badge: '이너뷰티 · 탄력', status: 'ok', cat: 'inner', kind: 'inner',
    act: 'inner', acts: [],
    shopIds: ['collagen-cgn', 'collagen-everfit-oy', 'vitc-koryo'],
    rankWhy: '저분자 콜라겐 2.5~5g과 비타민C 배합 → 8~12주 꾸준히 먹을 수 있는 1일 1회인지 → 1일 비용이 싼지 순서로 비교했어요.',
    ing: '저분자 콜라겐 펩타이드 2.5~5g + 비타민C',
    ingNote: '콜라겐 합성에는 비타민C가 함께 필요해요',
    prod: '저분자 콜라겐 펩타이드 + 비타민C', prodK: '영양제', dose: '1일 2.5~5g · 8~12주',
    how: ['콜라겐은 시간보다 꾸준함이 중요해요', '비타민C와 같이 먹으면 도움이 돼요'],
    bans: ['콜라겐만 먹고 자외선 차단 빼기', '3개월 안에 효과 없다고 중단하기'],
    caution: '보조적인 건강정보 참고용이에요 · 먹는 콜라겐의 주름·탄력 개선은 연구마다 결과가 갈려요(8~12주 꾸준히 먹은 연구를 모은 메타분석에서는 탄력·수분이 조금 나아졌지만, 질 높은 연구만 보면 효과가 분명하지 않다는 분석도 있어요) · 임신 준비·임신 중에는 고용량 비타민A(레티놀) 제품을 피하고, 영양제는 복용 전 전문의·약사와 상의하세요',
    tip: '먹는 콜라겐은 8~12주 꾸준히 먹을 때 탄력 수치가 조금 나아졌다는 연구가 있어요. 다만 개인차가 크고, 흡연과 자외선은 그 효과를 지워요.',
    am: [], pm: []
  },

  {
    id: 'tool-guasha-face', name: '얼굴·눈가 괄사 붓기 마사지', short: '얼굴 괄사',
    badge: '디바이스 케어', status: 'ok', cat: 'tool', kind: 'tool',
    act: 'massage', acts: ['massage'],
    shopIds: ['gua-sha', 'gua-sha-face', 'gua-sha-face-oy'],
    ing: '스테인리스 괄사 + 크림·오일',
    ingNote: '크림·오일로 마찰을 줄이고 림프 방향으로 가볍게 쓸어요',
    prod: '스테인리스 괄사 보드 + 수분 크림',
    prodK: '뷰티 도구',
    dose: '하루 1회 · 3~5분',
    how: ['크림·오일 바른 뒤 턱선에서 귀밑으로 쓸기', '눈가는 뼈 라인 바깥으로만 짧게'],
    bans: ['여드름·상처·장벽 약한 부위는 피하기', '세게 누르거나 왕복 문지르지 않기'],
    tip: '괄사는 성분이 아니라 도구예요. 붓기는 잠시 가라앉는 정도이고, 한쪽만 붓거나 통증·발진이 있으면 진료를 먼저 받으세요.',
    am: [], pm: ['괄사 마사지 3분 (크림 뒤)']
  },
  {
    id: 'tool-guasha-body', name: '바디 괄사 셀룰라이트 마사지', short: '바디 괄사',
    badge: '디바이스 케어', status: 'ok', cat: 'body', kind: 'tool',
    act: 'massage', acts: ['massage'],
    shopIds: ['gua-sha', 'gua-sha-body', 'gua-sha-body-oy', 'caffeine-body'],
    ing: '괄사 + 카페인 바디 크림',
    ingNote: '카페인 크림이 붓기를 잠깐 가라앉히고 괄사가 결을 밀어요',
    prod: '스테인리스 괄사 + 카페인 바디 크림',
    prodK: '바디 케어',
    dose: '하루 1회 · 3분',
    how: ['샤워 뒤 크림 바르고 허벅지를 위로 쓸기', '엉덩이·옆구리는 바깥에서 안쪽으로'],
    bans: ['멍이 들 정도로 세게 밀지 않기', '정맥류·피부염 부위에는 쓰지 않기'],
    tip: '셀룰라이트는 괄사로 완전히 없어지지 않아요. 운동·식사와 함께할 때 결이 조금 나아지는 정도예요. 통증이 오래가면 진료를 받으세요.',
    am: [], pm: ['바디 괄사 3분 + 카페인 크림']
  },
  {
    id: 'tool-cooling', name: '냉찜질 진정 쿨러 (열감·붓기)', short: '냉찜질 쿨러',
    badge: '디바이스 케어', status: 'sensitive', cat: 'tool', kind: 'tool',
    act: 'cooling', acts: ['cooling'],
    shopIds: ['cooling-roller'],
    ing: '젤 쿨러 냉찜질 5~10분',
    ingNote: '차가운 젤이 열감과 일시적인 붓기를 가라앉혀요',
    prod: '냉장 보관 젤 쿨러',
    prodK: '뷰티 도구',
    dose: '하루 1~2회 · 5~10분',
    how: ['냉장고에 둔 젤 쿨러를 천에 싸서 대기', '한 자리에 10분을 넘기지 않기'],
    bans: ['얼음을 피부에 직접 대지 않기', '열 오른 피부에 바로 차갑게 하지 않기'],
    tip: '냉찜질은 열감·붓기를 잠시 가라앉히는 방법이에요. 부기가 2주 넘게 가라앉지 않거나 통증이 있으면 진료를 먼저 받으세요. 대표 상품 링크를 아래에 붙였어요.',
    am: ['수분 세럼', '보습 크림'], pm: ['수분 세럼', '보습 크림']
  },
  {
    id: 'tool-scalp-brush', name: '두피 마사지 브러시 (감을 때)', short: '두피 브러시',
    badge: '디바이스 케어', status: 'ok', cat: 'scalp', kind: 'tool',
    act: 'scalpmassage', acts: ['scalpmassage'],
    shopIds: ['scalp-brush-shop'],
    ing: '실리콘 두피 브러시 사용법',
    ingNote: '손끝보다 고르게 누르되 젖은 머리에 세게 문지르지 않아요',
    prod: '실리콘 두피 마사지 브러시',
    prodK: '뷰티 도구',
    dose: '샴푸할 때 1분',
    how: ['샴푸 거품 낸 뒤 원을 그리듯 가볍게 누르기', '젖은 머리는 엉키므로 세게 문지르지 않기'],
    bans: ['두피 상처·뾰루지 위에 대지 않기', '브러시를 물기 있는 채로 두지 않기'],
    tip: '두피 마사지 브러시는 세정·마사지 도구예요. 비듬·뾰루지·탈모가 함께 있으면 두피 고민을 먼저 골라 보세요. 대표 상품 링크를 아래에 붙였어요.',
    am: [], pm: []
  },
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
var LOG_STATES = ['blackhead', 'red', 'pus', 'nodule', 'mild', 'redness', 'open', 'mark', 'flake-dry', 'dry-watery', 'flush', 'itch-follicle', 'cd-face', 'foll-shave', 'foll-body', 'heat-flush', 'pore-oily', 'comedo-black', 'wrinkle-dry', 'pore-hair', 'scalp-dry', 'scalp-oily', 'kp-rough', 'callus-thick', 'eye-mgd', 'eye-lid', 'eye-wrinkle'];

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
  redness: ['붉은 부위는 문지르지 않기', '낮에는 선크림 SPF50+ PA++++', '새 제품은 3일에 하나만'],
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
  'heat-sudden': ['열 오르면 시원한 곳에서 2~3분 쉬기', '스트레스·수면 부족부터 살펴보기', '찬 물수건은 목·손목에만 짧게'],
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
  'scalp-greasy': ['샴푸 거품은 두피에 2~3분 두기', '린스·오일은 모발 끝에만', '베개커버를 주 1~2회 갈기'],
  'scalp-tight': ['샴푸는 미온수, 1분 안에 헹구기', '손끝으로만 문지르고 바로 말리기', '실내 습도를 40~60%로 두기'],
  'scalp-hairloss': ['가르마 위치를 조금씩 바꾸기', '머리 묶을 때 너무 당기지 않기', '밤 11시 전에 자기'],
  'scalp-heat': ['모자·헤드셋은 한 시간마다 벗어 두기', '드라이는 찬 바람으로 마무리', '열 오르면 목·손목을 차갑게'],
  'hair-dry': ['린스는 귀 아래 머리끝에만', '샤워 후 3분 안에 미스트', '드라이는 중온·찬 바람으로 마무리'],
  'hair-damaged': ['트리트먼트는 두피가 아니라 모발에만', '열 도구는 180도 아래로', '2~3개월마다 갈라진 끝 정리'],
  'hair-frizzy': ['젖은 머리는 눌러서 물기 빼기', '세럼은 끝에만 소량', '빗은 넓은 살 빗으로 아래부터'],
  'hair-flat': ['린스·오일은 뿌리에 닿지 않게', '뿌리는 아래에서 위로 말리기', '잘 때 머리 묶지 말고 베개에 올리기'],
  'hair-heat': ['열기구는 180도 아래로', '열 보호제는 마른 모발에 먼저', '같은 자리에 3초 이상 대지 않기'],
  'hair-shine': ['미온수로 헹구고 찬 바람 마무리', '오일은 끝에만 한 펌프', '과한 드라이·매직은 주 2회까지'],
  'hair-color': ['염색 뒤 첫 헹굼은 미지근한 물', '퍼플 샴푸는 주 1~2회', '자외선·열에 색이 빨리 빠져요'],
  'hair-tangle': ['빗은 끝부터 넓은 살로', '젖은 머리는 눌러서 물기 빼기', '엉킨 채로 드라이하지 않기'],
  'hair-static': ['실내 습도 40~60% 유지', '금속 빗 대신 나무 빗 쓰기', '니트 벗을 때 머리를 감싸기'],
  'kp-rough': ['때수건·거친 스크럽 금지', '샤워 후 3분 안에 바디로션', '오돌토돌 손으로 뜯지 않기'],
  'kp-red': ['뜨거운 물·사우나 피하기', '샤워 후 3분 안에 얇게 바르기', '각질제는 이틀에 1번부터'],
  'callus-thick': ['마른 발에 칼·면도날 금지', '미온수 족욕 후 크림 바르기', '크림 위에 면양말 신고 자기'],
  'underarm-dark': ['씻고 접힌 부위까지 잘 말리기', '마찰 적은 헐렁한 옷 입기', '제모는 3~5일 쉬고 진정부터 하기'],
  'cellulite': ['샤워 후 위로 쓸어 올리듯 3분 마사지', '레티놀은 밤에 주 2~3회부터', '근력 운동과 체중 관리 같이 하기'],
  'stretch-red': ['레티놀은 밤에 주 2~3회 얇게', '센텔라·판테놀 보습을 하루 2~3번', '생긴 뒤 빨리 시작, 다만 화장품 효과는 제한적'],
  'stretch-white': ['샤워 후 크림을 두껍게, 위로 밀어 올리기', '건조하면 바로 덧바르기', '레이저·미세침은 피부과 상담 뒤에'],
  'body-bacne': ['운동 뒤 30분 안에 샤워하기', '땀에 젖은 옷은 바로 갈아입기', '등은 손으로만 씻고 때수건 금지'],
  'itch-heat': ['찬물 샤워 뒤 땀에 젖은 옷 바로 갈아입기', '땀띠는 바람에 말리고 덮지 않기', '열·붓기가 번지면 오늘 진료'],
  'scar-raised': ['실리콘 겔은 하루 12시간 이상 붙여 두기', '흉터는 긁거나 문지르지 않기', '붉고 볼록하게 커지면 피부과 진료'],
  'body-bacne-malassezia': ['운동 뒤 30분 안에 씻고 옷 갈아입기', '약국 샴푸는 주 2회, 일반 바디워시와 번갈아', '4주 써도 그대로면 피부과 진료'],
  'body-elbows': ['샤워 후 3분 안에 로션 바르기', '팔꿈치·무릎은 크림 덮어 두기', '각질은 손으로 뜯지 않기'],
  'body-dry': ['샤워는 미지근한 물로 10분 안에', '물기를 살짝만 닦고 3분 안에 크림', '가려우면 긁지 말고 한 번 더 덧바르기'],
  'body-odor': ['샤워 뒤 겨드랑이까지 잘 말리기', '데오도란트는 마른 피부에 바르기', '같은 옷 이틀 연속 입지 않기'],
  'body-ingrown': ['면도는 같은 방향으로 한 번만', '면도 직후 각질 제거·스크럽 금지', '붉은 자리는 짜지 말고 진정만'],
  'wash-oily': ['거품은 손에서 충분히 내기', 'T존부터 30초 안에 헹구기', '세안 후 3분 안에 보습하기'],
  'wash-dry': ['아침은 미온수 물세안만 하기', '저녁 세안은 30초로 짧게', '3분 안에 보습제 바르기'],
  'wash-sensitive': ['향료 없는 세안제만 쓰기', '물은 32~34도로 맞추기', '씻고 3분 안에 진정 보습'],
  'wash-blackhead': ['선크림 바른 날만 오일 세안', '오일은 마른 손에 2~3펌프', '2차 세안은 10초로 짧게'],
  'wash-body': ['때수건 대신 손으로 씻기', '샤워 후 3분 안에 보습', '린스는 귀 아래 머리끝에만'],
  'eye-mgd': ['온찜질은 40도 안팎으로 15분까지', '찜질 뒤엔 눈꺼풀 테두리만 닦기', '히터 바람이 눈에 닿지 않게 하기'],
  'eye-lid': ['20분마다 먼 곳 보고 깜빡이기', '눈 화장은 저녁에 깨끗이 지우기', '습도 45~50%로 건조함 막기'],
  'eye-wrinkle': ['아이크림은 눈가 뼈 라인에 쌀알 크기만큼', '레티날 아이크림은 저녁에만, 낮엔 선크림', '한 달 써도 짙어지면 피부과 상담'],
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
  'bright-vitaminc': ['비타민C는 아침 항산화 보조로', '낮 선크림이 자국 관리의 기본', '개봉 후 3개월 안에 쓰기'],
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
  'inner-acne': ['단 음료·유제품은 줄이기', '베개·수건은 자주 빨기', '8주 넘어도 그대로면 진료'],
  'inner-dry': ['물을 하루 1.5L 이상 마시기', '난방 습도 45~50%로 두기', '당기면 크림부터 늘리기'],
  'inner-tone': ['낮 선크림은 절대 빼지 않기', '영양제는 2~3개월 꾸준히', '새 자국은 진료로 확인하기'],
  'inner-lift': ['금연·자외선 차단이 먼저', '8~12주는 꾸준히 먹기', '단백질은 끼니마다 챙기기'],
  'tool-guasha-face': ['크림·오일 바른 뒤에만 괄사', '눈가는 짧게 한 방향으로', '여드름·상처 부위는 건너뛰기'],
  'tool-guasha-body': ['샤워 뒤 크림 바르고 3분', '멍이 들면 3일 쉬기', '운동·식사와 함께하기'],
  'tool-cooling': ['젤 쿨러는 냉장 보관하기', '얼음은 천에 싸서 대기', '한 자리에 10분 넘기지 않기'],
  'tool-scalp-brush': ['샴푸할 때 1분만 가볍게', '브러시는 씻어 말려 보관', '두피 상처엔 쓰지 않기'],
};

/* 매일 지키는 공통 홈케어 — 고민별 수칙과 같이 모든 결과 화면과 성분표 탭에 보입니다.
   t: 한 줄 제목, d: 이유·방법 한 줄 */
var HOMECARE_BASE = [
  {
    t: '얼음 대신 생리식염수 냉장 팩',
    d: '멸균 약국 생리식염수만 화장솜에 적셔 5~10분 · 개봉 후 당일 폐기 · 마르면 바로 떼기',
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
  { a: 'bha', b: ['bpo'], kind: 'schedule', tag: '살리실산 × 파티마겔', line: '살리실산과 파티마겔은 같은 날 겹치면 자극·건조가 커지기 쉬워요. 초보자는 격일로 나눠 쓰세요.' },
  { a: 'aha', b: ['bha', 'pha'], kind: 'schedule', tag: 'AHA × BHA·PHA', line: 'AHA와 BHA·PHA는 같은 날 겹치면 자극이 커지기 쉬워요. 초보자는 하루 하나만, 격일로 나눠 쓰세요.' },
  { a: 'bha', b: ['pha'], kind: 'schedule', tag: 'BHA × PHA', line: 'BHA와 PHA는 같은 날 겹치면 자극이 커지기 쉬워요. 하루 하나만 쓰는 게 편해요.' },
  { a: 'pha', b: ['bpo'], kind: 'schedule', tag: 'PHA × 파티마겔', line: '각질 토너와 파티마겔은 같은 날 겹치면 건조해지기 쉬워요. 초보자는 격일로 쓰세요.' },
  { a: 'aha', b: ['bpo'], kind: 'schedule', tag: 'AHA × 파티마겔', line: '각질 토너와 파티마겔은 같은 날 겹치면 건조해지기 쉬워요. 초보자는 격일로 쓰세요.' },
  { a: 'hydroquinone', b: ['bha', 'aha', 'pha'], kind: 'schedule', tag: '멜라토닝 × 각질 제거', line: '멜라토닝과 각질 제거는 같은 날 겹치면 자극이 커져요. 밤에도 나눠 쓰세요.' },
  { a: 'bakuchiol', b: ['bha', 'aha', 'pha'], kind: 'schedule', tag: '바쿠치올 × 각질 제거', line: '바쿠치올과 각질 제거는 같은 날 겹치면 자극이 커지기 쉬워요. 격일로 나누세요.' },
  { a: 'azelaic', b: ['bha', 'aha', 'bpo'], tag: '아젤라산 × 산·연고', line: '아젤라산과 산·연고는 아침·저녁으로 시간을 나눠 바르세요.' },
  { a: 'nsaid', b: ['bpo'], tag: '애크논 × 파티마겔', line: '애크논과 파티마겔은 한 부위에 겹쳐 바르지 마세요.' },
  { a: 'patch', b: ['bha', 'aha', 'pha', 'bpo', 'nsaid', 'azelaic', 'niacinamide', 'hydroquinone'], tag: '패치 × 연고', line: '열린 상처엔 여드름 연고를 바르지 말고 패치로 덮으세요. 세균 2차 감염이 의심되면 약사·의사와 상의해 무피로신을 10일 이내로만.' }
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
    body: ['진물 나는 부위엔 여드름 연고를 바르지 마세요. 세균 2차 감염이 의심되면 약사·의사와 상의해 무피로신(에스로반)을 10일 이내로만.', '안 터진 부위에만 연고를 톡톡 발라 주세요.'],
    short: '열린 상처엔 여드름 연고 금지, 패치로'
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
    body: ['AHA·BHA·여드름 연고를 같은 날 겹치면 자극·건조가 커지기 쉬워요.', '초보자는 하나씩 격일로 돌려 쓰세요. 아다팔렌+벤조일퍼옥사이드처럼 처방으로 함께 쓰는 조합도 있어요.'],
    short: '산 성분은 격일로 나눠서'
  },
  {
    id: 'pigment',
    test: function (c) { return c.has('scar') && (c.has('up') || c.has('flake') || c.has('torn')); },
    title: '낮엔 선크림이 1순위',
    body: ['미백·각질 케어는 밤에만, 낮엔 겹치지 마세요.', '자국엔 선크림 SPF50+ PA++++를 아끼지 않기.'],
    short: '자국은 밤 케어 + 아침 선크림'
  },
  {
    id: 'acne-red',
    test: function (c) { return c.has('sensitive') && c.has('up'); },
    title: '여드름 자국은 세 성분으로 나눠서',
    body: ['여드름과 붉은 자국을 같이 볼 땐 나이아신아마이드·트라넥삼산·알파알부틴 조합.', '연고를 겹쳐 바르지 말고 하나만 골라요.'],
    short: '여드름 + 붉은 자국은 세 성분 조합으로'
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
    warn: '건조·따가움 · 오래 도포하면 자극',
    altOint: [{ same: '살리실산 2%', names: ['클리어틴겔'] }]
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
    warn: '아스피린 알레르기 주의 · 자극',
    altOint: [
      { same: '같은 함량 · 이부프로펜피코놀 30mg + IPMP 10mg/g', names: ['더블아크네 크림', '아크클리어 크림'] },
      { same: 'IPMP 3mg/g · 항균 작용이 순한 같은 성분', names: ['큐아크네 크림', '이지톡 크림', '클리어틴이부더블스팟톡크림'] }
    ],
    altOintNote: '성분은 같아도 첨가제·향이 달라 약사에게 확인하세요.'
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
    warn: '건조·각질·탈색 · 임신 중엔 상담',
    altOint: [{ same: '과산화벤조일 2.5%', names: ['아크덤겔'] }]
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
    id: 'adapalene',
    rx: true,
    name: '디페린겔 0.1%',
    ing: '아다팔렌 0.1%',
    when: '반복되는 좁쌀·면포',
    use: '밤 1번',
    key: '모공 각질화를 정상으로 되돌려 새 면포를 막아요',
    ban: '산 성분·벤조일퍼옥사이드 같은 날',
    cls: '레티노이드 · 전문의약품(처방)',
    area: '얼굴 전체 얇게 · 눈·입가 X',
    term: '8~12주 쓰고 평가',
    warn: '임신 중 금기 · 미국은 OTC, 한국은 처방'
  },
  {
    id: 'melatoning',
    name: '멜라토닝 크림',
    ing: '히드로퀴논 2%',
    when: '갈색 자국',
    use: '밤 1번',
    key: '멜라닌 색소 생성 억제로 자국 완화',
    ban: '각질 제거·필링',
    cls: '미백제(히드로퀴논) · 스테로이드 아님 · 국내 일반의약품(미국은 처방 전용)',
    area: '자국에만 · 눈가 X',
    term: '2개월 써도 그대로면 중단 · 사용 기간은 제품 첨부문서 기준(제품마다 다름)',
    warn: '장기 사용 시 자극·외인성 오크로노시스(영구 색소 침착) 위험 — 의사·약사 상담 · 사용 기간은 첨부문서 기준 · 임신·수유 중 사용 금지 · 자외선차단 필수'
  },
  {
    id: 'fucidin',
    name: '후시딘연고',
    ing: '퓨시드산나트륨 2%',
    when: '상처·모낭염 2차 감염(약사·의사 확인 후)',
    use: '하루 1~2번',
    key: '포도상구균·연쇄구균을 억제해 상처 감염을 막아요',
    ban: '눈꺼풀 안쪽·안과용',
    cls: '국소 항생제 · 일반의약품',
    area: '상처·모낭염 부위 · 눈가 X',
    term: '1주까지만',
    warn: '길게 쓰면 내성 · 넓게 바르지 않기 · 일반 여드름엔 단독 사용하지 않기(임상 근거 없음)'
  },
  {
    id: 'esroban',
    name: '에스로반연고',
    ing: '무피로신 2%',
    when: '진물·화상 2차 감염(약사·의사 확인 후)',
    use: '하루 2~3번',
    key: 'MRSA까지 넓게 잡는 국소 항생 연고',
    ban: '장기 도포·넓은 부위',
    cls: '국소 항생제 · 일반의약품',
    area: '상처 부위 · 눈가 X',
    term: '10일까지',
    warn: '내성 주의 · 일반 여드름엔 단독 사용하지 않기 · 같은 성분은 미국에서 처방',
    altOint: [{ same: '무피로신 2%', names: ['베아로반연고', '박트란연고'] }]
  },
  {
    id: 'ichinon',
    name: '이치논크림',
    ing: '헤파리노이드 3mg/g + 디펜히드라민 10mg/g + 알란토인 2mg/g',
    when: '건조해서 가려움',
    use: '하루 1~수회',
    key: '보습(헤파리노이드)과 항히스타민으로 건조 가려움을 달래요',
    ban: '아토피 피부염 병력·출혈성 질환·5세 이하·상처·짓무른 곳',
    cls: '일반의약품 · 스테로이드 없음',
    area: '건조한 얼굴·몸 국소 · 점막 X',
    term: '2주 써도 그대로면 중단',
    warn: '아토피 피부염 병력이 있으면 쓰지 마세요 · 눈·입술·상처엔 X'
  },
  {
    id: 'restamin',
    name: '레스타민코와파우더크림',
    ing: '디펜히드라민 2% + 산화아연 10% + 글리시레틴산',
    when: '땀띠·열 가려움',
    use: '하루 수회',
    key: '항히스타민+산화아연으로 땀띠·열 가려움을 가라앉혀요',
    ban: '눈·점막·상처·얼굴 넓은 부위',
    cls: '일반의약품 · 스테로이드 없음 · 향료 있음',
    area: '몸(땀띠·벌레물림) · 얼굴 X',
    term: '5~6일 써도 그대로면 중단',
    warn: '향료가 있어 얼굴·민감한 부위엔 쓰지 마세요'
  },
  {
    id: 'demaq',
    name: '더마큐연고',
    ing: '히드로코르티손아세테이트 0.5% + 디펜히드라민 + 산화아연',
    when: '습진·땀띠·붓고 가려움',
    use: '하루 2~3회',
    key: '약한 스테로이드 + 항히스타민 복합으로 염증·가려움을 함께',
    ban: '무좀·수두·화농 부위·얼굴 넓은 부위',
    cls: '약한 스테로이드(7등급) · 일반의약품',
    area: '좁은 부위만 · 눈가 X',
    term: '3~5일, 길어도 2주',
    warn: '스테로이드 2개 겹쳐 바르지 마세요 · 3~5일 써도 차도 없으면 중단 후 진료 · 임신 중엔 넓게·오래 쓰지 않기'
  },
  {
    id: 'stimorin',
    name: '스티모린에스크림',
    ing: '소맥추출수성액 150mg/g',
    when: '얕게 까진 상처·재생',
    use: '하루 2회',
    key: '소맥 유래 성분으로 얕은 미란의 재생을 도와요',
    ban: '감염·진물 많은 상처·눈',
    cls: '일반의약품 · 항생제·스테로이드 없음',
    area: '얕게 깐 부위 · 눈 X',
    term: '상처 아물 때까지',
    warn: '오래 쓰면 감작·오염 위험 · 곪거나 열나는 상처엔 진료 먼저'
  },
  {
    id: 'bepanthen',
    name: '비판텐연고',
    ing: '덱스판테놀 5%',
    when: '자극·건조·화상 재생',
    use: '하루 1~수번',
    key: '항생제·스테로이드 없이 재생을 도와요',
    ban: '감염·진물 심한 상처',
    cls: '재생·보호제 · 일반의약품',
    area: '얼굴 OK · 눈 접촉 X',
    term: '상처 아물 때까지',
    warn: '감염성·삼출성 피부엔 X · 소량씩 얇게(두껍게 바르면 밀릴 수 있어요)'
  },
  {
    id: 'lacti',
    name: '락티케어에취씨로션 1%',
    ing: '히드로코르티손 1%',
    when: '습진·가려움·벌레물림',
    use: '하루 1~3번',
    key: '약한 스테로이드로 붉은기·가려움을 진정',
    ban: '무좀·농가진·헤르페스 부위',
    cls: '약한 스테로이드(7단계) · 일반의약품',
    area: '얼굴은 1~2주만 · 넓게 X',
    term: '7일 이내',
    warn: '오래 쓰면 피부 얇아짐 · 감염 부위 X'
  },
  {
    id: 'lamisil',
    name: '라미실크림 1%',
    ing: '테르비나핀 1%',
    when: '무좀·완선',
    use: '하루 1~2번',
    key: '진균 세포막을 깨 살균 — 기간이 가장 짧아요',
    ban: '얼굴·두피·손발톱',
    cls: '항진균제 · 일반의약품',
    area: '발·사타구니 · 눈가 X',
    term: '1~4주(부위별)',
    warn: '좋아져도 기간 채우기 · 재발 잦음'
  },
  {
    id: 'canesten',
    name: '카네스텐크림',
    ing: '클로트리마졸 1%',
    when: '무좀·칸디다',
    use: '하루 2~3번',
    key: '곰팡이 세포막을 막아 증식을 억제',
    ban: '눈·점막',
    cls: '항진균제 · 일반의약품',
    area: '발·사타구니',
    term: '3~4주',
    warn: '임부·2세 이하 상의 · 콘돔 효율 저하'
  },
  {
    id: 'acyclovir',
    name: '아시클로버크림 5%',
    ing: '아시클로버 5%',
    when: '구순포진(입술 물집)',
    use: '4시간마다 하루 5번',
    key: '바이러스 증식 억제 — 따끔할 때 바로',
    ban: '눈·입안 점막',
    cls: '항바이러스제 · 일반의약품',
    area: '입술 물집에만',
    term: '5일(필요 시 5일 더)',
    warn: '면봉·장갑 사용 · 늦게 바르면 효과↓'
  },
  {
    id: 'urea',
    name: '유리아크림',
    ing: '우레아 20%',
    when: '각질·모공각화증·발바닥',
    use: '하루 1~수번',
    key: '묵은 각질을 녹여 매끈하게',
    ban: '얼굴 직접·상처·점막',
    cls: '각질용해제(우레아) · 일반의약품',
    area: '팔꿈치·발뒤꿈치 · 얼굴 X',
    term: '2~4주',
    warn: '얼굴엔 희석 · 스테로이드와 함께 쓰면 흡수↑'
  },
  {
    id: 'patch',
    name: '여드름 패치',
    ing: '하이드로콜로이드',
    when: '터진 상처',
    use: '진물 샐 때만 교체',
    key: '진물 흡수 + 외부 자극·세균 차단',
    ban: '—',
    cls: '의료기기 · 하이드로콜로이드',
    area: '터진 부위 · 눈가 X',
    term: '기본 2~3일 습윤 유지 · 진물 차면 교체',
    warn: '진물 많거나 붓고 열나면 진료'
  }
];

/* ---------------- 연고 바르는 순서 · 흡수 팁 (2026-12-10) ----------------
   스팟 연고를 바른 뒤 얼마나 보송하게 말린 다음 보습제·선크림을 올리는지.
   id는 OINTMENTS와 같고, 노스카나겔은 성분표에 없어 여기서만 다룹니다. */

var OINT_TIPS = [
  {
    id: 'acnon', name: '애크논 크림',
    tip: '아침엔 기초 후 스팟만 얇게 바르고 1~2분 흡수시킨 뒤 보습제를 올리세요. 선크림은 문지르지 말고 톡톡 두드려 얹어요.'
  },
  {
    id: 'acrin', name: '애크린겔',
    tip: '밤에 하루 1번이 좋아요. 세안 후 물기를 닦고 스팟만 얇게 바른 뒤 3~5분 말린 다음 보습제를 올리세요. 낮에 발랐다면 선크림은 꼭 챙기세요.'
  },
  {
    id: 'patima', name: '파티마겔 2.5%',
    tip: '밤에만 하루 1번. 세안 후 물기를 빼고 스팟만 아주 얇게 바른 뒤 5~10분 완전히 말린 다음 보습제를 올리세요. 덜 마른 채 자면 베개·옷이 탈색될 수 있어요.'
  },
  {
    id: 'sevita', name: '세비타비겔',
    tip: '아침·저녁 토너·세럼 다음 단계에 얇게 바르고 1~2분 흡수시킨 뒤 크림·선크림을 올리세요.'
  },
  {
    id: 'azelia', name: '아젤리아 크림',
    tip: '세안 후 물기가 완전히 마른 피부에 소량만 얇게 바르고 3~5분 흡수시킨 뒤 보습제·선크림을 올리세요. 물기가 남아 있으면 더 따가워요.'
  },
  {
    id: 'melatoning', name: '멜라토닝 크림',
    tip: '밤에만 하루 1번. 갈색 자국에만 면봉으로 얇게 바르고 3분 흡수시킨 뒤 보습제를 올리세요. 낮에는 선크림 SPF50+ PA++++를 충분히 바르고 2~3시간마다 덧바르세요 — 자외선에 닿으면 다시 착색될 수 있어요. 제품 첨부문서의 사용 기간을 확인하고(제품마다 달라요), 장기 사용 시 자극·오크로노시스 위험이 있어 의사·약사와 상담하세요. 임신·수유 중에는 쓰지 마세요.'
  },
  {
    id: 'bepanthen', name: '비판텐연고',
    tip: '소량씩 얇게 펴 바르세요. 두껍게 올리면 밀리고 끈적여 옷·베개에 묻고, 그 아래 자극이 가려질 수 있어요. 넓은 부위는 보습 크림처럼 얇게, 갈라진 부위만 한 번 더 덧바르세요.'
  },
  {
    id: 'noscarna', name: '노스카나겔',
    tip: '닫힌 흉터에만 하루 2~3회. 기초 후 1~2분 톡톡 흡수시킨 뒤 선크림을 얹으세요. 열린 상처에는 바르지 마세요.'
  }
];

/* ---------------- 연고 사용 원칙 (탭 2 안전 안내) ----------------
   미국피부과학회(AAD) 2024 여드름 진료지침·대한피부과학회 지침의 공통 원칙만 한 줄씩 옮겼습니다.
   항생제·스테로이드는 이 목록에 없는 처방·약국 연고라도 같은 원칙이 적용됩니다. */

var OINT_RULES = [
  { k: '항생제', v: '단독으로 오래 바르면 내성 위험 — 벤조일퍼옥사이드와 함께 쓰고 기간은 처방대로 짧게' },
  { k: '스테로이드', v: '진물·고름·무좀 등 감염 부위와 열린 상처엔 바르지 않기 — 병을 가려 키울 수 있어요' },
  { k: '얼굴·눈가', v: '약한 등급만 1~2주 단기 — 피부 위축·모세혈관 확장, 눈가에 오래 쓰면 안과 상담' },
  { k: '리도멕스', v: '프레드니솔론 0.3%는 2021년부터 전문의약품 — 약국에서 처방 없이 살 수 없어요' },
  { k: '나라별', v: '같은 성분도 나라마다 처방 여부가 달라요 — 여행지에서도 성분표와 약사 안내를 먼저 확인' },
  { k: '사용 기간', v: '2주 써도 그대로거나 심해지면 진료 — 같은 연고를 몇 달씩 이어 바르지 않기' }
];

/* 근거·검토일 — 연고·성분표 하단 고지 */
var REVIEW_NOTE = '참고 기준: 미국피부과학회(AAD)·대한피부과학회 가이드라인, 식약처 의약품안전나라 허가정보, 미국 FDA 라벨 등 · 최종 검토일: 2026-12-11';

/* ---------------- 피부 고민별 대표 성분 (탭 2 아래) ---------------- */

var CARE = [
  {
    id: 'bha', name: 'BHA · 살리실산', for: 'T존·모공 각질',
    key: '모공 속 피지·묵은 각질을 녹여 정돈',
    note: '주 2~3회 · 레티놀·비타민C는 같은 날 피하기(자극)'
  },
  {
    id: 'lha', name: 'LHA', for: '민감한 모공 각질',
    key: 'BHA보다 자극 적게 모공을 비워요',
    note: '주 2~3회 · 따가우면 바로 중단'
  },
  {
    id: 'pha', name: 'PHA · 글루코노락톤', for: '하얀 건조 각질',
    key: '상대적으로 순하게 표면 각질을 정돈',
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
    note: '밤에만 · 레티놀·산 성분은 같은 날 피하기'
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
    role: "수분을 끌어당겨 겉과 속의 당김을 채워요",
    key: '수분 충전',
    for: '건성 · 복합성 · 속건조',
    desc: '피부 보습의 대표 성분. 수분을 끌어당겨 채우고, 분자 크기와 제형에 따라 피부에 작용하는 방식이 달라져요.',
    pairs: ['글리세린', '판테놀', '세라마이드'],
    note: '바른 뒤 보습제로 꼭 덮어 주세요.',
    shop: 'ha-serum'
  },
  {
    id: 'glycerin', name: '글리세린', en: 'Glycerin',
    role: "공기와 피부 속 수분을 끌어당기는 기본 보습제예요",
    key: '기본 보습',
    for: '모든 피부',
    desc: '화장품에 가장 널리 쓰이는 보습 성분. 공기와 피부 주변의 수분을 끌어당겨 각질층 수분 함량을 높이고, 피부를 부드럽게 유지하는 데 도움을 줘요.',
    pairs: ['히알루론산', '세라마이드'],
    shop: 'glycerin-serum'
  },
  {
    id: 'panthenol', name: '판테놀', en: 'Panthenol',
    role: "피부 속에서 비타민 B5로 바뀌어 진정과 보습을 도와요",
    key: '진정 · 보습',
    for: '건성 · 민감성 · 장벽 손상',
    desc: '피부에서 비타민 B5인 판토텐산으로 전환돼요. 수분 유지와 피부 장벽 기능 개선을 돕고, 건조하거나 자극받은 피부를 진정시키는 데 쓰여요.',
    pairs: ['세라마이드', '마데카소사이드'],
    note: '향료 들어간 제품은 피하기',
    shop: 'panthenol'
  },
  {
    id: 'betaglucan', name: '베타글루칸', en: 'Beta-Glucan',
    role: "귀리·효모에서 온 다당류로 수분을 잡고 진정해요",
    key: '수분 · 진정',
    for: '건성 · 민감성',
    desc: '귀리나 효모 등에서 얻는 다당류 성분. 피부에 수분을 공급하면서 장벽 관리와 진정을 함께 도와요.',
    pairs: ['판테놀', '히알루론산'],
    shop: 'ampoule-n-centella-shot'
  },
  {
    id: 'urea', name: '우레아', en: 'Urea',
    role: "저농도는 수분을 잡고 10% 이상은 두꺼운 각질을 풀어요",
    key: '보습 · 각질',
    for: '건성 · 거친 피부 · 각질 많은 피부',
    desc: '각질층에 자연적으로 존재하는 천연보습인자 성분. 낮은 농도에서는 수분 유지에, 높은 농도에서는 각질을 부드럽게 하는 작용이 강해져요.',
    pairs: ['글리세린', '세라마이드'],
    note: '10~20% 제품은 팔다리·발에만, 얼굴엔 쓰지 않기',
    shop: 'urea-lotion'
  },
  {
    id: 'sodiumpca', name: '소듐PCA', en: 'Sodium PCA',
    role: "피부가 스스로 만드는 보습인자로 각질층 수분을 붙잡아요",
    key: '수분 유지',
    for: '건성 · 속건조',
    desc: '피부의 천연보습인자(NMF)를 구성하는 성분 중 하나. 수분을 끌어당기고 각질층의 촉촉함을 유지하는 데 도움을 줘요.',
    pairs: ['히알루론산', '글리세린'],
    shop: 'sodium-pca'
  },
  {
    id: 'trehalose', name: '트레할로오스', en: 'Trehalose',
    role: "당류 보습제로 수분이 날아가는 걸 늦춰요",
    key: '수분 지속',
    for: '건성 · 민감성',
    desc: '수분 유지와 피부 보호를 위해 화장품에 활용되는 당류 성분. 피부가 건조해지는 것을 줄이고 보습감을 유지하는 데 도움을 줘요.',
    pairs: ['히알루론산', '판테놀'],
    shop: 'trehalose'
  },
  {
    id: 'propanediol', name: '프로판다이올', en: 'Propanediol',
    role: "수분을 끌어당기고 다른 성분이 잘 스미게 도와요",
    key: '보습 · 흡수',
    for: '대부분의 피부',
    desc: '보습제이자 용매 역할을 하는 성분. 화장품의 발림성과 사용감을 개선하고, 피부의 수분 유지에도 도움을 줘요.',
    pairs: ['글리세린', '히알루론산'],
    shop: 'propanediol'
  },
  {
    id: 'butyleneglycol', name: '부틸렌글라이콜', en: 'Butylene Glycol',
    role: "촉촉한 사용감을 주고 원료를 잘 녹여 퍼지게 해요",
    key: '촉촉 · 용해',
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
    role: "각질층 지질을 채워 무너진 장벽을 다시 세워요",
    key: '장벽 강화',
    for: '건성 · 민감성 · 장벽 손상 피부',
    desc: '피부 각질층을 구성하는 주요 지질 성분으로 세포 사이 지질 구조를 보완하고 수분 증발을 줄여 줍니다.',
    pairs: ['콜레스테롤', '지방산', '판테놀'],
    note: '세안 후 3분 안에 얇게, 하루 2번',
    shop: 'ceramide'
  },
  {
    id: 'cholesterol', name: '콜레스테롤', en: 'Cholesterol',
    role: "세라마이드·지방산과 함께 장벽 지질의 한 축을 채워요",
    key: '장벽 지질',
    for: '건성 · 장벽 손상 피부',
    desc: '세라마이드, 지방산과 함께 피부 장벽의 지질 구조를 구성하는 핵심 지질 성분으로 보호막을 보완하고 수분 손실을 줄여 줍니다.',
    pairs: ['세라마이드', '지방산'],
    shop: 'cholesterol'
  },
  {
    id: 'fattyacids', name: '지방산', en: 'Fatty Acids',
    role: "지질 구조를 이루어 거친 피부 결을 부드럽게 해요",
    key: '장벽 · 결',
    for: '건성 · 거친 피부',
    desc: '리놀레산·올레산·스테아릭애씨드 등이 대표적이며 피부 장벽 지질 구조를 구성하고 피부를 부드럽게 유지합니다.',
    pairs: ['세라마이드', '콜레스테롤'],
    note: '오일은 개봉 후 6개월 안에 쓰기',
    shop: 'fatty-acids'
  },
  {
    id: 'squalane', name: '스쿠알란', en: 'Squalane',
    role: "피부 유분과 비슷한 가벼운 막으로 수분을 잡아요",
    key: '수분 잠금',
    for: '건성 · 복합성 · 수분 부족 피부',
    desc: '피부 표면을 부드럽게 하고 수분 증발을 줄여 주는 에몰리언트 성분으로, 끈적임이 비교적 적어 다양한 피부 타입에 활용됩니다.',
    pairs: ['세라마이드', '히알루론산'],
    shop: 'squalane'
  },
  {
    id: 'shea', name: '시어버터', en: 'Shea Butter',
    role: "풍부한 식물성 유분으로 극건조 피부를 덮어요",
    key: '극건조 보호',
    for: '건성 · 극건성 피부',
    desc: '식물성 지방 성분으로 피부 표면을 부드럽게 감싸고 수분 증발을 줄여 건조하고 거친 피부를 보호합니다.',
    pairs: ['세라마이드', '글리세린'],
    note: '얼굴엔 볼만 소량, 팔다리는 넉넉히',
    shop: 'shea-butter'
  },
  {
    id: 'phytosphingosine', name: '피토스핑고신', en: 'Phytosphingosine',
    role: "세라마이드가 되는 재료로 장벽과 컨디션을 도와요",
    key: '장벽 원료',
    for: '민감성 · 건성 피부',
    desc: '피부 지질과 관련된 성분으로 세라마이드 구조와 연관이 있으며 피부 장벽과 컨디션을 관리하는 화장품에 쓰입니다.',
    pairs: ['세라마이드', '콜레스테롤'],
    shop: 'phytosphingosine'
  },
  {
    id: 'petrolatum', name: '페트롤라툼', en: 'Petrolatum',
    role: "수분이 새지 않게 가장 강하게 덮는 밀폐막이에요",
    key: '강력 밀폐',
    for: '극건성 · 손상된 피부',
    desc: '피부 표면에 강력한 보호막을 형성해 수분 손실을 크게 줄여 주어 건조하거나 갈라진 피부 보호에 효과적입니다.',
    pairs: ['글리세린', '판테놀'],
    note: '얼굴 전체엔 얇게, 갈라진 곳에만 두껍게',
    shop: 'vaseline'
  },
  {
    id: 'mineraloil', name: '미네랄오일', en: 'Mineral Oil',
    role: "자극 적고 안정적인 오일막으로 수분 증발을 막아요",
    key: '오일 밀폐',
    for: '건성 · 극건성 피부',
    desc: '피부 표면에 유분막을 형성해 수분 증발을 줄이고 피부를 부드럽게 유지하며, 정제된 화장품용은 일반적으로 안전성이 높습니다.',
    pairs: ['글리세린', '세라마이드'],
    shop: 'mineral-oil'
  },
  {
    id: 'dimethicone', name: '디메치콘', en: 'Dimethicone',
    role: "매끈한 실리콘 막을 만들어 발림성과 피부결을 좋게 해요",
    key: '발림 · 결',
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
    role: "항산화 보조 성분으로 멜라닌 생성과 톤을 돕고, 자외선 차단은 따로 챙겨요",
    key: '미백 · 항산화',
    for: '잡티 · 칙칙함 · 탄력 저하 피부',
    desc: '항산화 보조 성분으로 멜라닌 생성 과정에 관여하고 콜라겐 합성도 돕는 것으로 알려져 있어, 칙칙한 톤·색소침착 관리에 함께 쓰입니다. 자외선 차단을 대신하지는 못해요.',
    pairs: ['비타민 E', '페룰릭애씨드'],
    note: '아침엔 항산화 보조로, 자외선 차단은 기본 관리',
    shop: 'vitaminc'
  },
  {
    id: 'niacinamide', name: '나이아신아마이드', en: 'Niacinamide',
    role: "멜라닌 이동을 막고 피지·장벽까지 함께 챙겨요",
    key: '색소 · 피지',
    for: '복합성 · 지성 · 잡티 피부',
    desc: '비타민 B3의 한 형태로 멜라노좀의 각질형성세포 이동을 억제하고 피부 장벽 기능과 피지 관리에도 도움을 줍니다. 보통 2~5% 농도의 근거가 가장 잘 알려져 있고, 20% 같은 고농도는 자극 가능성이 있어 주의가 필요해요.',
    pairs: ['세라마이드', '비타민 C', '판테놀'],
    shop: 'niacinamide'
  },
  {
    id: 'arbutin', name: '알파알부틴', en: 'Alpha-Arbutin',
    role: "티로시나아제를 억제해 잡티·기미를 옅게 해요",
    key: '잡티 · 기미',
    for: '잡티 · 기미 고민 피부',
    desc: '멜라닌 생성에 관여하는 티로시나아제 활성을 억제해 칙칙한 피부톤과 색소침착 관리에 사용됩니다.',
    pairs: ['나이아신아마이드', '비타민 C'],
    note: '고농도는 자극될 수 있어 소량부터',
    shop: 'alpha-arbutin'
  },
  {
    id: 'tranexamic', name: '트라넥사믹애씨드', en: 'Tranexamic Acid',
    role: "색소 침착 신호를 케어해 기미·붉은 자국 톤을 정돈해요",
    key: '기미 · 자국',
    for: '기미 · 잡티 · 색소침착 피부',
    desc: '피부 색소 생성과 관련된 경로에 작용해 기미와 색소침착 부위의 톤 케어에 활용됩니다.',
    pairs: ['나이아신아마이드', '알파알부틴'],
    shop: 'tranexamic'
  },
  {
    id: 'azelaic', name: '나이아신아마이드 · 트라넥삼산 · 알파알부틴', en: 'Niacinamide · Tranexamic Acid · Alpha-Arbutin',
    role: "붉은 자국은 나이아신아마이드, 색소는 트라넥삼산·알파알부틴이 나눠 맡아요",
    key: '자국 · 색소',
    for: '여드름 자국 · 붉은기 · 톤 불균일 피부',
    desc: '붉은 자국은 나이아신아마이드가 피지·톤을, 색소 침착은 트라넥삼산과 알파알부틴이 나눠 케어하는 조합입니다.',
    pairs: ['판테놀', '병풀'],
    note: '아젤라익애씨드는 국내 화장품 사용 금지 원료라, 국내에서는 나이아신아마이드·트라넥삼산·알파알부틴 조합으로 관리해요.',
    shop: 'niacinamide'
  },
  {
    id: 'kojic', name: '코직애씨드', en: 'Kojic Acid',
    role: "멜라닌을 만드는 효소를 억제해 칙칙한 톤을 밝혀요",
    key: '미백 · 톤',
    for: '칙칙함 · 색소침착 피부',
    desc: '멜라닌 생성에 관여하는 티로시나아제 활성을 억제해 잡티와 색소침착 관리 제품에 활용됩니다.',
    pairs: ['나이아신아마이드', '판테놀'],
    note: '민감한 피부엔 하루 1번부터',
    shop: 'kojic-acid'
  },
  {
    id: 'glutathione', name: '글루타티온', en: 'Glutathione',
    role: "체내 항산화 물질로 산화 스트레스에서 피부를 지켜요",
    key: '항산화 보호',
    for: '칙칙한 피부 · 항산화 관리 목적',
    desc: '체내에도 존재하는 항산화 물질로 산화 스트레스로부터 세포를 보호하며 화장품에서 피부톤 관리 성분으로 사용됩니다.',
    pairs: ['비타민 C', '비타민 E'],
    shop: 'glutathione'
  },
  {
    id: 'bisabolol', name: '알파비사보롤', en: 'Bisabolol',
    role: "카모마일 유래 진정 성분으로 민감한 피부 톤을 가라앉혀요",
    key: '진정 · 톤',
    for: '민감성 · 칙칙한 피부',
    desc: '카모마일 등에 존재하는 성분으로 피부 진정 작용이 알려져 있으며 피부톤 개선 기능성 원료로도 활용됩니다.',
    pairs: ['판테놀', '병풀추출물'],
    note: '완제품은 진정 크림의 전성분에서 찾기',
    naver: [
      { url: 'https://naver.me/FyAr3SS3', product: '에스네이처 아쿠아 스쿠알란 수분 크림 60ml (+60ml+미니거울 증정) 기획', price: 22800, store: '시손느파세' },
      { url: 'https://naver.me/GcApXSiw', product: '리쥬란 힐러 뉴트리티브 재생 보습 영양크림 50ml', price: 39400, store: '여우비랜드' }
    ]
  },
  {
    id: 'butylresorcinol', name: '4-부틸레조시놀', en: '4-Butylresorcinol',
    role: "멜라닌 효소를 강하게 억제해 짙은 기미·색소에 써요",
    key: '짙은 색소',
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
    role: "비타민 A 유도체로 턴오버를 올려 주름·피부결을 개선해요",
    key: '주름 · 탄력',
    for: '잔주름 · 탄력 저하',
    desc: '비타민 A의 대표 유도체로 피부 세포의 턴오버를 도와 잔주름과 피부결을 관리하는 성분이에요. 자극이 있을 수 있어 소량부터 주 2회씩 늘려요.',
    pairs: ['세라마이드', '판테놀'],
    note: '밤에만, 임신·수유 중엔 피하기',
    shop: 'retinol'
  },
  {
    id: 'retinal', name: '레티날', en: 'Retinal',
    role: "비타민 A 전환 단계가 짧은 레티노이드 — 실제 효과·자극은 농도와 제형에 따라 달라요",
    key: '주름 · 턴오버',
    for: '탄력 저하 · 잔주름',
    desc: '레티놀보다 활성형에 한 단계 가까운 비타민 A로, 전환 단계는 짧아요. 다만 실제 효과와 자극은 제품 농도·제형에 따라 달라서, 처음엔 자극이 빨리 올 수 있어 소량부터 써요.',
    pairs: ['세라마이드', '판테놀'],
    note: '처음엔 주 1~2회, 소량부터',
    shop: 'retinal'
  },
  {
    id: 'retinylp', name: '레티닐팔미테이트', en: 'Retinyl Palmitate',
    role: "순한 비타민 A 에스터 — 주름 개선 근거는 제한적이에요",
    key: '순한 비타민A',
    for: '초기 안티에이징',
    desc: '레티놀보다 순한 비타민 A 에스터로 안티에이징 제품에 많이 들어가요. 자극이 적은 대신 주름 개선 효과를 본 연구는 제한적이라, 순한 보조 성분으로 보고 제품별 차이를 확인하세요.',
    pairs: ['세라마이드', '글리세린'],
    note: '단독보다 크림·에센스 전성분으로'
  },
  {
    id: 'peptide', name: '펩타이드', en: 'Peptide',
    role: "아미노산 조각으로 탄력과 피부 컨디션을 채워요",
    key: '탄력 케어',
    for: '탄력 저하 · 잔주름',
    desc: '아미노산이 몇 개 붙은 단백질 조각으로 피부 컨디션과 탄력 관리를 돕는 성분이에요. 종류가 많아 제품의 펩타이드 조합을 보세요.',
    pairs: ['나이아신아마이드', '히알루론산'],
    shop: 'peptide'
  },
  {
    id: 'adenosine', name: '아데노신', en: 'Adenosine',
    role: "세포에 신호를 보내 주름 개선을 돕는 기능성 성분이에요",
    key: '주름 개선',
    for: '잔주름 · 탄력 저하',
    desc: '주름 개선 기능성 화장품의 고시 원료로, 세포 신호 전달을 통해 탄력과 주름 관리를 도와요. 국내 기능성 심사 기준에 들어 있는 성분이에요.',
    pairs: ['펩타이드', '세라마이드'],
    shop: 'adenosine'
  },
  {
    id: 'bakuchiol', name: '바쿠치올', en: 'Bakuchiol',
    role: "자극 적은 식물 유래 레티놀 대안으로 탄력·결을 도와요",
    key: '식물성 레티놀',
    for: '탄력 저하 · 피부결',
    desc: '식물에서 유래한 레티놀 대안 성분으로 탄력과 피부결을 관리해요. 레티놀보다 자극이 적어 예민한 피부도 시도하기 쉬워요.',
    pairs: ['히알루론산', '세라마이드'],
    note: '레티놀과 같은 날 겹치지 않기',
    shop: 'bakuchiol'
  },
  {
    id: 'vitamine', name: '비타민 E', en: 'Tocopherol',
    role: "지용성 항산화로 지질이 산화되는 걸 막아요",
    key: '지용성 항산화',
    for: '건성 · 노화 고민',
    desc: '지용성 항산화 성분으로 피부 지질이 산화되는 것을 막아 보호막을 지켜요. 비타민 C·페룰릭애씨드와 함께 쓰면 항산화가 더 오래가요.',
    pairs: ['비타민 C', '페룰릭애씨드'],
    note: '오일 캡슐은 개봉 후 서늘한 곳에',
    shop: 'vitamin-e'
  },
  {
    id: 'ferulic', name: '페룰릭애씨드', en: 'Ferulic Acid',
    role: "식물성 항산화로 비타민 C·E가 오래 일하게 도와요",
    key: '항산화 보조',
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
    role: "지용성 BHA로 모공 속 피지와 블랙헤드를 녹여요",
    key: '모공 · 피지',
    for: '지성 · 블랙헤드 · 여드름',
    desc: '지용성 BHA로 모공 속 피지와 각질을 녹여 블랙헤드·좁쌀 관리에 쓰여요. 지성·여드름 피부의 대표 각질 성분이에요.',
    pairs: ['판테놀', '나이아신아마이드'],
    note: '저녁에 주 2~3회부터, 낮엔 선크림',
    shop: 'bha'
  },
  {
    id: 'glycolic', name: '글라이콜릭애씨드', en: 'Glycolic Acid',
    role: "저분자 수용성 AHA로 묵은 각질을 빠르게 정돈해요",
    key: '묵은 각질',
    for: '칙칙함 · 거친 피부결',
    desc: '분자가 작은 수용성 AHA로 묵은 각질을 빠르게 정리해 피부결을 매끈하게 해요. 그만큼 자극이 있어 소량부터 써요.',
    pairs: ['히알루론산', '판테놀'],
    note: '밤에만, 다음 날 선크림 필수',
    shop: 'aha-toner'
  },
  {
    id: 'lactic', name: '락틱애씨드', en: 'Lactic Acid',
    role: "보습을 겸하는 AHA로 부드럽게 각질을 정돈해요",
    key: '보습 · 각질',
    for: '건성 · 거친 피부',
    desc: 'AHA 중에서도 보습을 함께 주는 성분으로 각질을 부드럽게 정돈하고 당김을 덜해요. 건성·거친 피부에 잘 맞아요.',
    pairs: ['세라마이드', '글리세린'],
    note: '민감하면 5% 이하부터',
    shop: 'lactic'
  },
  {
    id: 'mandelic', name: '만델릭애씨드', en: 'Mandelic Acid',
    role: "분자가 큰 AHA로 자극 적게 천천히 각질을 풀어요",
    key: '순한 각질',
    for: '피부결 · 칙칙함',
    desc: '분자가 커서 천천히 스며드는 AHA로, 자극이 비교적 완만해 각질과 피부결을 부드럽게 관리해요.',
    pairs: ['판테놀', '히알루론산'],
    note: '처음엔 주 1회부터',
    shop: 'mandelic'
  },
  {
    id: 'pha', name: 'PHA', en: 'Polyhydroxy Acid',
    role: "수분을 잡으면서 각질을 풀어 민감성 피부에 맞아요",
    key: '수분 · 각질',
    for: '건성 · 민감성 · 거친 피부',
    desc: '분자가 큰 다당류 유래 각질 케어 성분으로, 수분을 끌어당기면서 각질을 정돈해요. AHA가 따가운 피부의 대안이에요.',
    pairs: ['판테놀', '세라마이드'],
    shop: 'pha-toner'
  },
  {
    id: 'lha', name: 'LHA', en: 'Capryloyl Salicylic Acid',
    role: "살리실산에서 온 지용성 각질제로 모공 주변을 정돈해요",
    key: '모공 각질',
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
    role: "병풀의 대표 진정 원료로 자극받은 피부 회복을 도와요",
    key: '자극 진정',
    for: '민감성 · 붉어진 피부',
    desc: '병풀의 대표 진정 원료로 자극받은 피부의 컨디션 회복과 장벽 관리를 도와요. 시카 크림의 핵심 성분이에요.',
    pairs: ['판테놀', '세라마이드'],
    shop: 'madecassoside'
  },
  {
    id: 'madecassoside', name: '마데카소사이드', en: 'Madecassoside',
    role: "병풀의 핵심 성분으로 자극을 진정하고 피부를 보호해요",
    key: '진정 · 보호',
    for: '민감성 · 자극받은 피부',
    desc: '병풀에 들어 있는 핵심 성분 중 하나로 자극을 진정시키고 피부를 보호하는 데 쓰여요.',
    pairs: ['판테놀', '알란토인'],
    shop: 'madecassoside'
  },
  {
    id: 'asiaticoside', name: '아시아티코사이드', en: 'Asiaticoside',
    role: "병풀의 유효 성분으로 회복과 피부 컨디션을 도와요",
    key: '피부 회복',
    for: '민감성 · 장벽 관리',
    desc: '병풀의 유효 성분으로 피부 회복과 컨디션 관리를 도와요. 마데카소사이드와 함께 시카 제품에 자주 들어가요.',
    pairs: ['마데카소사이드', '판테놀'],
    note: '전성분에 시카·병풀 제품으로 확인',
    shop: 'madecassoside'
  },
  {
    id: 'allantoin', name: '알란토인', en: 'Allantoin',
    role: "피부를 덮어 보호하고 건조·자극을 진정 케어해요",
    key: '보호 · 진정',
    for: '민감성 · 건성',
    desc: '피부를 보호하고 진정시키는 성분으로 건조하고 자극받은 피부를 편안하게 해요. 진정 크림·연고에 널리 쓰여요.',
    pairs: ['판테놀', '베타글루칸'],
    shop: 'allantoin'
  },
  {
    id: 'greentea', name: '녹차추출물', en: 'Green Tea Extract',
    role: "카테킨 폴리페놀로 항산화·진정·피지 조절을 함께 해요",
    key: '항산화 · 진정',
    for: '지성 · 민감성 · 트러블',
    desc: '카테킨 폴리페놀이 풍부한 항산화 진정 원료로, 피지와 트러블이 있는 피부의 컨디션 관리에 쓰여요.',
    pairs: ['나이아신아마이드', '판테놀'],
    shop: 'green-tea'
  },
  {
    id: 'oatmeal', name: '오트밀', en: 'Colloidal Oatmeal',
    role: "귀리 가루가 보호막을 만들어 극건조·건조 불편감을 눅여 줘요",
    key: '건조 진정',
    for: '극건성 · 민감성',
    desc: '미세하게 간 귀리가 피부에 보호막을 만들어 극건조와 건조로 인한 불편감을 편안하게 해요. 민감·건조 피부 보습 로션의 대표 성분이에요.',
    pairs: ['세라마이드', '판테놀'],
    note: '향료 없는 콜로이달 오트밀 제품으로',
    shop: 'oatmeal'
  },
  {
    id: 'aloe', name: '알로에베라', en: 'Aloe Vera',
    role: "다당류 수분으로 열감과 건조를 시원하게 진정해요",
    key: '열감 진정',
    for: '열감 · 건조 고민',
    desc: '다당류가 풍부해 수분을 공급하고 열감·건조를 진정시켜요. 수분젤·진정 젤의 기본 성분이에요.',
    pairs: ['히알루론산', '판테놀'],
    shop: 'aloe'
  },
  {
    id: 'licorice', name: '감초추출물', en: 'Licorice Root Extract',
    role: "진정과 멜라닌 억제를 함께 해 붉은 톤을 가라앉혀요",
    key: '진정 · 미백',
    for: '민감성 · 칙칙함 · 색소침착',
    desc: '감초에서 얻은 진정 성분으로 멜라닌 생성을 억제해 붉은 톤과 색소침착 관리에 함께 쓰여요.',
    pairs: ['나이아신아마이드', '판테놀'],
    note: '전성분에 디글리시리제이트로 표기되기도',
    shop: 'licorice'
  },
  {
    id: 'bisabolol', name: '비사보롤', en: 'Bisabolol',
    role: "카모마일 진정 성분으로 붉고 예민한 피부를 보호해요",
    key: '붉은기 진정',
    for: '민감성 · 붉은 피부',
    desc: '카모마일에 들어 있는 진정 성분으로 붉어지고 자극받은 피부를 보호해요. 향료가 아닌 진정 원료예요.',
    pairs: ['알란토인', '판테놀'],
    note: '완제품은 진정 크림의 전성분에서 찾기',
    naver: [
      { url: 'https://naver.me/FyAr3SS3', product: '에스네이처 아쿠아 스쿠알란 수분 크림 60ml (+60ml+미니거울 증정) 기획', price: 22800, store: '시손느파세' },
      { url: 'https://naver.me/GcApXSiw', product: '리쥬란 힐러 뉴트리티브 재생 보습 영양크림 50ml', price: 39400, store: '여우비랜드' }
    ]
  }
];

/* ---------------- PART 7. 항산화 및 피부 보호 성분 4종 (2026-12-08) ----------------
   사용자가 보낸 PART 7 설명 4종(전체 51~54번). 네 성분 모두 이번에 새로 발급한 상품에 연결합니다. */
var ANTIOX = [
  {
    id: 'q10', name: '코엔자임 Q10', en: 'Coenzyme Q10',
    role: "세포 에너지 대사를 돕고 항산화로 노화·탄력 저하를 막아요",
    key: '항산화 · 탄력',
    for: '노화 · 탄력 저하',
    desc: '세포 에너지 대사와 항산화에 관여하는 성분으로 노화와 탄력 저하를 방어해요. 나이 들수록 줄어 피부 관리에 쓰여요.',
    pairs: ['비타민 E', '비타민 C'],
    shop: 'coq10'
  },
  {
    id: 'resveratrol', name: '레스베라트롤', en: 'Resveratrol',
    role: "포도 폴리페놀로 산화 스트레스에서 피부를 지켜요",
    key: '항산화 방어',
    for: '노화 · 칙칙함',
    desc: '포도 껍질 등에 있는 폴리페놀로 산화 스트레스를 막아 노화와 칙칙한 톤을 관리해요.',
    pairs: ['비타민 C', '비타민 E'],
    note: '빛과 열에 약해 서늘한 곳에 보관',
    shop: 'resveratrol'
  },
  {
    id: 'astaxanthin', name: '아스타잔틴', en: 'Astaxanthin',
    role: "항산화 보조 성분 — 자외선 차단을 대신하지 못해요",
    key: '항산화 보조',
    for: '노화 · 광노화',
    desc: '해양 미세조류에서 얻는 카로티노이드로 산화 스트레스 완화를 돕는 항산화 보조 성분이에요. 자외선 차단제를 대신하지는 못해요.',
    pairs: ['비타민 E', '스쿠알란'],
    note: '주황빛이 강해 소량씩',
    shop: 'astaxanthin'
  },
  {
    id: 'catechin', name: '녹차 카테킨', en: 'Green Tea Catechin',
    role: "녹차의 대표 폴리페놀로 외부 자극과 트러블을 막아요",
    key: '트러블 방어',
    for: '지성 · 트러블 · 노화',
    desc: '녹차의 대표 폴리페놀로 외부 환경 자극과 트러블을 방어하고 피지 컨디션을 도와요.',
    pairs: ['나이아신아마이드', '판테놀'],
    note: '카테킨 함량 표기 제품이 좋아요',
    shop: 'catechin'
  }
];

/* ---------------- 증상별 시너지 기본 기초 (2026-12-10, 2026-12-13 세안제 추가) ----------------
   결과 카드마다 `그 증상·성분과 함께 쓰면 시너지가 나는` 세안제 + 수분 세럼 + 보습 크림을
   한 벌로 붙입니다. ids = 이 묶음을 쓰는 결과 id, cleanser/serum/cream = 상품 id 후보
   (앞에서부터, 카드의 대표 상품과 같은 제품이면 다음 후보), why = 왜 함께 쓰면 시너지가
   나는지 두 줄, hydTxt/moTxt = 루틴의 `수분 세럼`·`보습 크림` 표기에 붙는 증상별 제형
   힌트입니다. cleanser 는 얼굴 고민 카드에만 붙고, 세안제 자체를 고르는 결과(kind 'wash')와
   바디·두피·헤어·눈가 고민에는 붙지 않습니다(app.js synCleanserAllow).
   2026-12-23 — `함께 쓰면 시너지 나는 기본 기초` 제목·별도 카드를 없애고, 각 고민 카드 안
   기본 기초 줄로만 보여 줍니다 (title 없음). */
var SYNERGY = {
  groups: [
    {
      key: 'trouble', name: '트러블 · 좁쌀 · 지성 · 모공',
      ids: ['blackhead', 'red', 'pus', 'mild', 'redness', 'flake-oil', 'pore-oily', 'open',
        'comedo-black', 'comedo-white', 'itch-follicle', 'foll-shave', 'pore-hair',
        'pore-hair-shave', 'heat-inflamed', 'nodule'],
      why: [
        '살리실산·벤조일퍼옥사이드처럼 피지를 줄이는 성분은 수분까지 빼앗기 쉬워요.',
        '약산성 폼으로 30초만 씻고 수분 세럼을 채운 뒤 젤크림으로 얇게 덮어요.'
      ],
      cleanser: [
        { id: 'cleanser-beplain', role: '세안 · 여드름·지성 약산성 폼' },
        { id: 'cleanser-acne', role: '세안 · 약산성 젤 클렌저' }
      ],
      serum: [
        { id: 'ha-serum', role: '수분 세럼 · 저분자 히알루론산' },
        { id: 'green-tea', role: '수분 세럼 · 녹차 히알루론산' }
      ],
      cream: [
        { id: 'gel-cream', role: '보습 크림 · 논코메도제닉 젤크림' },
        { id: 'dimethicone', role: '보습 크림 · 가벼운 페이셜 크림' }
      ],
      hydTxt: '수분 세럼(저분자 히알루론산)', moTxt: '보습 크림(가벼운 젤크림)'
    },
    {
      key: 'barrier', name: '건조 · 장벽 · 각질 · 레티놀/산',
      ids: ['dry', 'flake-dry', 'flake-dull', 'dry-tight', 'dry-watery', 'dry-lift', 'dry-red',
        'barrier', 'itch-dry', 'healed', 'wrinkle-dry',
        'hyd-ha', 'hyd-glycerin', 'hyd-panthenol', 'hyd-betaglucan', 'hyd-urea',
        'hyd-sodiumpca', 'hyd-trehalose', 'hyd-propanediol', 'hyd-butyleneglycol',
        'barrier-ceramide', 'barrier-cholesterol', 'barrier-fattyacids', 'barrier-squalane',
        'barrier-shea', 'barrier-phytosphingosine', 'barrier-petrolatum', 'barrier-mineraloil',
        'barrier-dimethicone',
        'ex-salicylic', 'ex-glycolic', 'ex-lactic', 'ex-mandelic', 'ex-pha', 'ex-lha',
        'wr-retinol', 'wr-retinal', 'wr-retinylp'],
      why: [
        '건조하거나 레티놀·AHA·BHA를 쓸 땐 각질층이 얇아져 수분이 먼저 빠져요.',
        '밀크 클렌저로 당기지 않게 씻고 판테놀 세럼·세라마이드 크림으로 막을 채워요.'
      ],
      cleanser: [
        { id: 'cleanser-dry', role: '세안 · 순한 밀크 클렌저' },
        { id: 'cleanser-estra', role: '세안 · 무향 약산성 폼' }
      ],
      serum: [
        { id: 'betaglucan', role: '수분 세럼 · 베타글루칸' },
        { id: 'ha-serum', role: '수분 세럼 · 저분자 히알루론산' }
      ],
      cream: [
        { id: 'ceramide', role: '보습 크림 · 세라마이드 장벽 크림' },
        { id: 'propanediol', role: '보습 크림 · 장벽 인텐스 크림' }
      ],
      hydTxt: '수분 세럼(판테놀·베타글루칸)', moTxt: '보습 크림(세라마이드)'
    },
    {
      key: 'soothe', name: '민감 · 홍조 · 열감',
      ids: ['flush', 'heat-sun', 'heat-flush', 'heat-sudden', 'cd-face', 'itch-contact', 'burn', 'pie',
        'itch-heat', 'so-centella', 'so-madecassoside', 'so-asiaticoside', 'so-allantoin', 'so-greentea',
        'so-oatmeal', 'so-aloe', 'so-licorice', 'so-bisabolol'],
      why: [
        '열감·붉은기는 장벽이 예민해져 아무것도 못 바르게 되기 쉬워요.',
        '무향 약산성 폼으로 20초만 씻고 병풀·아줄렌 세럼 뒤 무향 크림으로 덮어요.'
      ],
      cleanser: [
        { id: 'cleanser-estra', role: '세안 · 무향 순한 약산성 폼' },
        { id: 'cleanser-dry', role: '세안 · 순한 밀크 클렌저' }
      ],
      serum: [
        { id: 'azulene', role: '수분 세럼 · 아줄렌 진정' },
        { id: 'licorice', role: '수분 세럼 · 감초 수딩' }
      ],
      cream: [
        { id: 'soothing', role: '보습 크림 · 무향 저자극 진정' },
        { id: 'allantoin', role: '보습 크림 · 알란토인 진정' }
      ],
      hydTxt: '수분 세럼(아줄렌·병풀)', moTxt: '보습 크림(무향 저자극)'
    },
    {
      key: 'tone', name: '색소 · 미백 · 탄력',
      ids: ['mark', 'wrinkle-lift', 'pore-loose', 'scar-raised', 'eye-wrinkle',
        'bright-vitaminc', 'bright-niacinamide', 'bright-arbutin', 'bright-tranexamic',
        'bright-azelaic', 'bright-kojic', 'bright-glutathione', 'bright-bisabolol',
        'bright-butylresorcinol',
        'wr-peptide', 'wr-adenosine', 'wr-bakuchiol', 'wr-vitamine', 'wr-ferulic',
        'ao-q10', 'ao-resveratrol', 'ao-astaxanthin', 'ao-catechin'],
      why: [
        '나이아신아마이드·비타민C·레티놀은 톤은 고르게 하지만 건조하고 따가워요.',
        '자극 적은 약산성 폼으로 씻고 세럼으로 흡수를 돕고 장벽 크림으로 덮어요.'
      ],
      cleanser: [
        { id: 'cleanser-acne', role: '세안 · 약산성 젤 클렌저' },
        { id: 'cleanser-beplain', role: '세안 · 약산성 폼' }
      ],
      serum: [
        { id: 'niacinamide', role: '수분 세럼 · 나이아신아마이드' },
        { id: 'ha-serum', role: '수분 세럼 · 저분자 히알루론산' }
      ],
      cream: [
        { id: 'propanediol', role: '보습 크림 · 가벼운 장벽 크림' },
        { id: 'dimethicone', role: '보습 크림 · 가벼운 페이셜 크림' }
      ],
      hydTxt: '수분 세럼(나이아신아마이드)', moTxt: '보습 크림(가벼운 장벽 크림)'
    }
  ]
};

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
  { id: 'acrin', name: '애크린겔', ing: '살리실산 2%', acts: ['bha'], group: '약국 연고', use: '좁쌀·블랙헤드에 밤 1번' },
  { id: 'patima', name: '파티마겔 2.5%', ing: '벤조일퍼옥사이드', acts: ['bpo'], group: '약국 연고', use: '고름 올라온 곳에 밤 1번' },
  { id: 'sevita', name: '세비타비겔', ing: '니코틴산아미드 4%', acts: ['niacinamide'], group: '약국 연고', use: '예민한 트러블에 하루 2번' },
  { id: 'azelia', name: '아젤리아 크림', ing: '아젤라산 20%', acts: ['azelaic'], group: '약국 연고', use: '여드름 + 붉은기에 밤 1번' },
  { id: 'melatoning', name: '멜라토닝 크림', ing: '히드로퀴논 2%', acts: ['hydroquinone'], group: '약국 연고', use: '갈색 자국에 자국만 · 밤 1번' },
  /* 노스카나겔(헤파리노이드·알란토인·덱스판테놀)은 흉터 연고 — 진행 중인 여드름·결절·낭종·
     화농성 트러블과 열린 상처에는 붙지 않도록 'soothing'이 아니라 'scar' 계열로 둡니다. */
  { id: 'noscarna', name: '노스카나겔', ing: '헤파리노이드', acts: ['scar'], group: '약국 연고', use: '닫힌 흉터·자국에' },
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
  { act: 'soothing', re: /병풀|시카|마데카|알로에|오트밀|진정/i },
  /* 흉터·자국 전용 — 진행 중 염증·열린 상처에는 붙이지 않습니다 */
  { act: 'scar', re: /노스카나|헤파리노이드|흉터|켈로이드/i },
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
    tip: '초보자는 격일로 나눠 쓰세요.'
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
  },
  {
    a: ['hydroquinone'], b: ['bakuchiol'],
    tag: '멜라토닝 × 레티놀/바쿠치올',
    why: '히드로퀴논과 레티노이드를 같은 날 겹치면 자극과 색소 반동 위험이 커져요.',
    tip: '격일로 나누고, 같은 부위엔 하나만 얇게 바르세요.'
  },
  {
    a: ['hydroquinone'], b: ['bpo'],
    tag: '멜라토닝 × 파티마겔',
    why: '벤조일퍼옥사이드가 히드로퀴논을 산화시켜 자극이 커질 수 있어요.',
    tip: '아침 파티마겔 · 밤 멜라토닝처럼 시간을 나누세요.'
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

var SHOP_NOTE = '이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다. · 올리브영 쇼핑 큐레이터 활동으로도 구매 시 일정액의 수수료를 제공받습니다. · 테무(Temu) 제휴 활동으로도 구매 시 일정액의 수수료를 제공받습니다. · iHerb 제휴(어필리에이트) 활동으로도 구매 시 일정액의 수수료를 제공받습니다. · 가격은 2026-12-12 기준이며 변동될 수 있습니다. · 올리브영 가격은 2026-12-11에 확인했습니다. · 이너뷰티·디바이스 도구 가격은 2026-12-12에 확인했습니다. · iHerb 가격은 2026-12-24에 확인했습니다(kr.iherb.com 원화 기준).';
/* 네이버 쇼핑 커넥트 대가성 고지 — 한국어 화면에서만 씁니다(영어판은 빈 문자열). */
var NAVER_NOTE = '네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.';

var SHOP_LINKS = [
  {
    id: 'panthenol', cmp: 'panthenol', ing: '판테놀',
    short: '에이시카365 크림', feel: '무향 약산성 재생 크림',
    brief: '에스트라 에이시카365 리페어 크림',
    desc: '판테놀에 마데카소사이드·아시아티코사이드, 나이아신아마이드·PHA까지. 무향·무알코올 pH4.5 약산성이라 지성·여드름 피부도 가볍게 바르는 재생 크림.',
    size: 60, su: 'ml',
    vs: { 'ceramide': "에이시카365는 판테놀·마데카소사이드로 진정과 장벽 재생을 함께 챙기고, 세라마이드 크림은 230ml 대용량으로 얼굴·몸 매일 — 재생엔 에이시카365, 매일 보습엔 세라마이드.", 'madecassoside': "에이시카365는 판테놀 12번째에 병풀 성분까지 더해 장벽 재생을 같이 보고, 닥터지 시카 수딩크림은 병풀 40.4%로 붉은기·열감에 집중 — 재생까지면 에이시카365, 붉은기·열감엔 시카 수딩." },
    diff: [
      '에이시카365는 전성분 36개 중 판테놀이 12번째, 라로슈 B5+는 33개 중 6번째예요. 판테놀 양만 보면 라로슈가 더 앞이에요.',
      '앞쪽을 보면 에이시카는 나이아신아마이드(5번째)가 먼저 와서 ‘미백+판테놀’ 크림이고, 라로슈는 시어버터(5번째)가 먼저 와서 ‘기름 먹인 재생 밤’이에요.',
      '에이시카는 물 베이스 크림이라 다음 단계 화장이 밀리지 않고, 라로슈는 꺼덕한 밤이라 얼굴에 얇게만 펴발라야 해요.',
      '라로슈에는 병풀잎추출물(12번째)이 들어 있지만 마데카소사이드는 뒤쪽이고, 두 제품 모두 향료가 없어요.',
      '100ml 기준 에이시카 약 3만 1천원, 라로슈 약 5만 9천원으로 두 배 차이예요.',
      '지성·여드름이 반복되면 에이시카, 건조하고 각질이 일어나거나 시술 후 재생이 필요하면 라로슈가 맞아요.'
    ],
    product: '에스트라 에이시카365 리페어 크림 pH4.5, 60ml, 1개',
    price: 18800, url: 'https://link.coupang.com/a/jo4NVJ5GYC',
    oy: [{ url: 'https://oy.run/7d1xgN3gduLEVR', product: '에스트라 에이시카365 리페어 크림 pH4.5 60ml 기획(+크림 20ml+마스크 2매)', price: 21900, size: 60, su: 'ml', gift: '크림 20ml · 마스크 2매' }],
    acts: ['barrier'], care: ['panthenol'], kit: ['panthenol'], hyd: ['panthenol']
  },
  {
    id: 'madecassoside', cmp: 'centella', ing: '병풀·마데카소사이드',
    head: '병풀',
    short: '닥터지 시카 수딩크림', feel: '병풀 40.4% 진정 크림',
    brief: '닥터지 레드 블레미쉬 시카 수딩 크림',
    desc: '병풀추출물이 40.4%로 전성분 첫 번째예요. 정제수보다 병풀이 먼저 오는 드문 제품으로, 붉은기·열감이 올라올 때 되직하게 바르는 무향 시카 크림.',
    size: 100, su: 'ml',
    diff: [
      '닥터지 시카 수딩 크림은 병풀추출물이 40.4%로 전성분 첫 번째예요. 정제수보다 병풀이 먼저 나오는 드문 제품이에요.',
      '같은 닥터지 클리어 수딩 크림(2세대·성분 37개)은 병풀잎 22번째, 병풀추출물 34번째, 마데카소사이드 32번째예요. 실제 중심은 나이아신아마이드(5번째)+판테놀(13번째)이에요.',
      '센텔리안24는 물 대신 병풀잎수를 첫 번째로 썼지만 CICA 유효성분(아시아티코사이드·마데카식애씨드)은 30번째 이후로 적어요. 제라늄·라벤더·오렌지 같은 향 오일도 들어 있어요.',
      '셋 다 젤크림인데 시카 수딩이 가장 되직하고, 클리어 수딩이 가장 가볍고, 센텔리안24는 오일감이 조금 더 있어요.',
      '100ml 값은 27,600원 / 20,900원 / 16,960원 순이에요.',
      '붉은기·열감이 핵심이면 시카 수딩, 향 없는 가벼운 진정이면 클리어 수딩, 가격이 먼저면 센텔리안24(향에 예민하면 피하세요)예요.'
    ],
    product: '닥터지 레드 블레미쉬 시카 수딩 크림, 50ml, 2개',
    price: 27600, url: 'https://link.coupang.com/a/jp6zP91exw',
    oy: [{ url: 'https://oy.run/EXRw5f0X2ZmzbG', product: '닥터지 레드블레미쉬 클리어 수딩크림 EX 70ml 기획(+30ml+세럼 10ml×2)', price: 25600, size: 100, su: 'ml', sizeText: '70ml+30ml', gift: '세럼 10ml×2' }],
    so: ['centella', 'madecassoside', 'asiaticoside'],
    acts: ['soothing'], care: ['madecassoside'], kit: ['cica']
  },
  {
    id: 'ceramide', cmp: 'ceramide', ing: '세라마이드',
    short: '세라마이드 크림', feel: '매일 바르는 장벽 크림',
    brief: '일리윤 세라마이드 아토 크림',
    desc: '세라마이드 CPP-40 7,622ppm에 세라마이드엔피를 더한 무향·무에탄올 크림. 끈적임이 적어 얼굴·몸에 매일 바르기 좋아요.',
    size: 230, su: 'ml',
    diff: [
      '일리윤은 세라마이드엔피 0.76%(CPP-40 7,622ppm)를 16번째에 넣었고, 토니모리는 세라마이드엔피 0.0005%(22번째)예요. 양 차이가 1,500배쯤 나요.',
      '일리윤은 향료가 아예 없고, 토니모리는 레몬·라벤더·제라늄 오일과 리모넨·리날롤이 들어 있어요.',
      '일리윤은 크림(얼굴·몸), 토니모리는 로션(에멀전)이라 토니모리가 더 묽고 빨리 흡수돼요. 둘 다 끈적임은 적어요.',
      '일리윤은 무향에 피토스핑고신·마데카소사이드가 뒤쪽에 소량 들어 있어요. 공개된 전성분 45개에는 콜레스테롤·스쿠알란이 보이지 않아 장벽 지질 3종을 갖췄다고 단정하지 않아요.',
      '100ml 값은 5,783원 / 3,683원이에요.',
      '건조하고 당기면 일리윤, 몸까지 넉넉히 바르고 향이 괜찮으면 토니모리예요.'
    ],
    product: '일리윤 세라마이드 아토 집중크림, 230ml, 1개',
    price: 13300, url: 'https://link.coupang.com/a/jfYgMDYXnw',
    oy: [{ url: 'https://oy.run/GYWPdwHju3BWyq', product: '일리윤 세라마이드 아토 집중크림 150ml', price: 9900, size: 150, su: 'ml', gift: ''}],
    naver: [
      { url: 'https://naver.me/FP8PlPma', product: '일리윤 세라마이드 아토 인텐시브 바디로션 350ml', price: 15300, store: '아모레퍼시픽몰', size: 350, su: 'ml'},
      { url: 'https://naver.me/5qLZrZFy', product: '에스트라 아토베리어365 로션 플러스 180ml 2개 + 바디로션 50ml 2개', price: 69000, store: '홍콩픽샵', size: 460, su: 'ml'}
    ],
    acts: ['barrier'], care: ['ceramide'], kit: ['ceramide']
  },
  {
    id: 'niacinamide', cmp: 'niacinamide', ing: '나이아신아마이드',
    short: '더마팩토리 나이아신 20%', feel: '고함량 무향 세럼',
    brief: '더마팩토리 나이아신아마이드 20% 세럼',
    desc: '나이아신아마이드 20%가 2번째, 성분은 10개뿐인 무향·무알코올 세럼이에요. 20%는 따가울 수 있어 하루 1번 소량부터, 장미꽃수 베이스라 향이 거의 없어요.',
    size: 80, su: 'ml',
    vs: { 'alpha-arbutin': "더마팩토리 나이아신 20%는 피지·넓은 톤, 알파알부틴 세럼은 접힌 부위 국소 착색 — 넓게 톤 정리엔 나이아신, 점처럼 진한 자국엔 알부틴." },
    diff: [
      '더마팩토리는 나이아신아마이드가 20%로 2번째, 디오디너리는 10%에 징크 1%를 4번째에 더했어요.',
      '더마팩토리는 성분이 10개뿐이고 향료·알코올이 없어 실패 위험이 적고, 디오디너리는 페녹시에탄올·클로페네신 보존제가 들어 있어요.',
      '둘 다 물처럼 가벼운 세럼이에요. 20%는 처음 바를 때 따끔할 수 있어 하루 한 번 소량부터 시작해요.',
      '더마팩토리는 장미꽃수를 바탕으로 써서 향이 거의 없고, 디오디너리는 징크 때문에 살짝 뻑뻑한 마무리예요.',
      '100ml 값은 12,875원 / 23,333원이에요. (디오디너리 60ml 14,000원)',
      '가성비·고함량이면 더마팩토리, 피지와 번들거림을 같이 잡고 싶으면 디오디너리예요.'
    ],
    product: '더마팩토리 나이아신아마이드 20% 세럼, 80ml, 1개',
    price: 10300, url: 'https://link.coupang.com/a/jp6BMMGIzk',
    oy: [{ url: 'https://oy.run/jKmXapPhcVL6hH', product: '더마팩토리 나이아신아마이드 20% 세럼 80ml (한글에디션)', price: 14000, size: 80, su: 'ml', note: '일시품절 · 재입고 시 구매 가능' }],
    acts: ['niacinamide'], care: [], kit: ['niacinamide']
  },
  {
    id: 'bha', cmp: 'bha', ing: 'BHA (살리실산)',
    short: '폴라초이스 BHA 각질제거액', feel: '모공 각질·피지를 닦는 액',
    brief: '폴라초이스 BHA 각질제거액',
    desc: '살리실산 0.5% 액상 토너(국내 표기). 모공 피지·블랙헤드를 비우지만 민감하면 따가워 주 2~3회부터, 판테놀로 진정.',
    size: 118, su: 'ml',
    vs: { 'scalp-scaler': "폴라초이스 BHA는 매일 모공 피지를 닦는 토너, 라보에이치 스케일러는 샴푸 전 주 1~2회 각질·냄새용 — 매일엔 토너, 묵은 각질엔 스케일러.", 'lha-pad': "폴라초이스 BHA는 모공을 비우는 0.5% 액, 아비브 LHA 패드는 매일 닦는 저자극 패드 — 묵은 각질·블랙헤드엔 BHA, 매일 순하게엔 패드." },
    diff: [
      '폴라초이스는 살리실산이 0.5%(6번째)로 표기돼 있어요. ‘2%’로 알려져 있지만 국내 화장품은 0.5%까지만 넣을 수 있어요.',
      '이니스프리 비자 토너는 살리실산이 15번째로 아주 적고, 대신 변성알코올이 2번째예요. 향 오일도 10종 넘게 들어 있어요.',
      '코스알엑스는 살리실산 대신 베타인살리실레이트(살리실산을 순하게 만든 형태) 4%를 3번째에 넣었고 향료가 없지만, 공식 판매가 중단(단종)돼 지금은 재고·해외구매로만 구할 수 있어요.',
      '제형은 폴라초이스·코스알엑스가 물 같은 액, 이니스프리는 닦아 쓰는 워터 토너예요. 이니스프리는 화장솜 마찰이 더해져요.',
      '100ml 값은 24,898원 / 3,776원 / 27,554원이에요.',
      '모공·피지를 확실히 비우려면 폴라초이스, 매일 싸게 닦아 쓰면 이니스프리(알코올·향이 부담되면 피하세요)예요. 코스알엑스는 단종이라 참고로만 알아 두세요.'
    ],
    product: '폴라초이스 스킨 퍼펙팅 바하 리퀴드 엑스폴리언트 각질제거제, 118ml, 1개',
    price: 29380, url: 'https://link.coupang.com/a/jfYkdpbJ7I',
    oy: [{ url: 'https://oy.run/VHLy8OPHLnj1MM', product: '폴라초이스 스킨퍼펙팅 바하 리퀴드 엑스폴리언트 118ml', price: 31200, size: 118, su: 'ml', gift: ''}],
    ex: ['salicylic'],
    acts: ['bha'], care: ['bha'], kit: ['bha-toner']
  },
  {
    id: 'bakuchiol', cmp: 'bakuchiol', ing: '바쿠치올',
    head: '바쿠치올',
    short: '바쿠치올 5% 앰플', feel: '순한 탄력 앰플',
    brief: '더마팩토리 바쿠치올 5% 앰플',
    desc: '바쿠치올 5% 앰플. 20ml에 바쿠치올 1g이 들고 성분 4번째라 함량을 믿고 쓸 수 있어요. 무향·비피다발효물 베이스의 로션 타입으로, 레티놀 없이 탄력을 보고 싶거나 레티놀이 따가운 날 밤에 대신 쓰기 좋아요.',
    size: 20, su: 'ml',
    product: '더마팩토리 바쿠치올 5% 앰플, 20ml, 1개',
    price: 15450, url: 'https://link.coupang.com/a/jjvPiNMulg',
    diff: [
      '바쿠치올 함량이 5%와 0.25%로 20배 차이예요. 더마팩토리는 20ml에 바쿠치올 1g, 코스알엑스는 50ml에 0.125g이 들어 있어요.',
      '더마팩토리는 바쿠치올이 성분 4번째이고 비피다발효물 베이스의 로션 타입 튜브예요. 코스알엑스는 바쿠치올이 14번째이고 펩타이드 6종을 더한 묽은 세럼이라 제형과 쓰임이 달라요.',
      '코스알엑스는 변성알코올이 16번째라 알코올에 예민하면 피하고, 더마팩토리는 무향이지만 실리콘이 2종 들어 있어요.',
      '10ml당 값은 더마팩토리 약 7,725원, 코스알엑스 약 5,600원이에요. 다만 바쿠치올 1g당으로 보면 더마팩토리 약 1만 5,450원, 코스알엑스 약 22만 4,000원이에요.',
      '바쿠치올 자체를 보려면 더마팩토리, 펩타이드·수분까지 함께 원하면 코스알엑스예요.'
    ],
    acts: ['bakuchiol'], care: ['bakuchiol'], kit: ['retinol'], wr: ['bakuchiol']
  },
  {
    id: 'oatmeal', ing: '콜로이드 오트밀',
    short: '아비노 오트밀 로션', feel: '가려운 극건조 로션',
    brief: '아비노 오트밀 로션',
    desc: '콜로이드 오트밀 베이스의 도톰한 로션. 가렵고 당기는 극건조 피부에 향 없이 넉넉히 바르기 좋고, 얼굴보다 몸에 잘 맞아요.',
    size: 532, su: 'ml',
    vs: { 'ceramide': "아비노 오트밀 로션은 가렵고 당기는 몸에 향 없이 넉넉히, 세라마이드 크림은 얼굴·몸 모두 매일 얇게 — 얼굴까지 함께 건조하면 세라마이드, 몸만 가렵고 당기면 오트밀." },
    product: '아비노 스킨 릴리프 로션, 532ml, 1개',
    price: 16920, url: 'https://link.coupang.com/a/jfYnt1hrOu',
    so: ['oatmeal'],
    acts: [], care: ['oatmeal'], kit: ['oat']
  },
  {
    id: 'aloe', ing: '알로에·수분 진정 젤',
    short: '알로에 수딩젤', feel: '열감 내리는 수분 젤',
    brief: '아로마티카 알로에 수딩젤',
    desc: '알로에베라잎즙 96% 수딩젤. 무향·무에탄올이라 열감 오를 때 냉장 보관해 얇게 바르고, 마르면 크림으로 덮어 주세요.',
    size: 500, su: 'ml',
    product: '아로마티카 수딩 알로에 베라 젤, 500ml, 1개',
    price: 10700, url: 'https://link.coupang.com/a/jfYrkVzoo8',
    oy: [{url: 'https://oy.run/ew60Ynxh7n7raj', product: '아로마티카 수딩 알로에 베라 젤 500ml', price: 19000, size: 500, su: 'ml', gift: ''}],

    so: ['aloe'],
    acts: [], care: ['aloe'], kit: ['aloe']
  },
  {
    id: 'patch', ing: '하이드로콜로이드 스팟 패치',
    short: '이지덤 스팟패치', feel: '진물 흡수 스팟패치',
    brief: '이지덤 스팟패치',
    desc: '하이드로콜로이드 스팟패치. 진물 나는 뾰루지를 덮어 흡수하고 손대지 않게 막아 주며, 42매입이라 부담이 적어요.',
    pk: 42, pu: '매',
    product: '이지덤 뷰티 스팟패치, 42개입, 1개',
    price: 7190, url: 'https://link.coupang.com/a/jfYsZPuayG',
    oy: [{ url: 'https://oy.run/Cw1FT2QgGj852F', product: '케어플러스 상처 커버 스팟 패치 102매 어워즈 기획(+24매+흔적 22매)', price: 5900, pk: 148, pu: '매', gift: '기획 세트(+24매 · 흔적 22매 포함)'}],
    acts: ['patch'], care: [], kit: []
  },
  {
    id: 'urea-lotion', ing: '우레아 10% 바디로션',
    short: '우레아 10% 로션', feel: '각질 부드럽게 하는 바디로션',
    brief: '파마라인 우레아 10% 로션',
    desc: '우레아 10% 바디밀크 500g. 팔·다리 각질을 불려 매일 바르기 좋고, 얼굴엔 쓰지 말고 샤워 후 3분 안에 두껍게.',
    size: 500, su: 'g',
    vs: { 'lactic-body': "우레아 10% 로션은 매일 순하게, 엠락틴 12%는 묵은 각질을 빨리 벗기는 대신 따가울 수 있어 — 오래 순하게엔 우레아, 빨리 매끈해지려면 엠락틴(주 3~4회부터)." },
    product: '파마라인 우레아 10% 바디밀크, 500g, 1개',
    price: 23800, url: 'https://link.coupang.com/a/jf6Nex3OVg',
    acts: ['urea'], care: ['urea'], kit: [], hyd: ['urea']
  },
  {
    id: 'urea-foot', ing: '우레아 9.8% 풋크림',
    short: '우레아 풋크림', feel: '갈라진 발 전용 크림',
    brief: '더마비 우레아 9.8 풋크림',
    desc: '우레아 9.8% 풋크림. 갈라진 뒤꿈치에 두껍게 바르고 양말을 신으면 다음 날 부드러워지며, 후기 3천 건대의 스테디셀러예요.',
    size: 80, su: 'ml',
    vs: { 'urea-foot-nella': "더마비 우레아 9.8%는 80ml로 뒤꿈치만, 넬라 우레아 10%는 100ml로 굳은살에 넉넉히 — 성분은 거의 같아 용량과 가격으로 고르세요." },
    product: '더마비 우레아 9.8 풋크림, 80ml, 1개',
    price: 6800, url: 'https://link.coupang.com/a/jf6ajtWYcS',
    acts: ['urea'], care: ['urea'], kit: []
  },
  {
    id: 'vaseline', ing: '바셀린 (오클루시브)',
    short: '바세린 젤리', feel: '밀폐해서 막는 젤',
    brief: '바세린 프로텍팅 젤리',
    desc: '페트롤라툼 100% 젤리. 크림 위에 얇게 덮어 수분을 막고, 갈라진 발·입술에 소량 — 얼굴 전체엔 무거워요.',
    size: 200, su: 'ml',
    product: '바세린 프로텍팅 젤리 멀티밤, 오리지널, 100ml, 2개',
    price: 4330, url: 'https://link.coupang.com/a/jf6b9FN2t2',
    acts: ['occlusive'], care: ['vaseline'], kit: []
  },
  {
    id: 'acid-shampoo', ing: '약산성 두피 샴푸',
    head: '약산성 샴푸',
    short: '약산성 두피 샴푸', feel: '매일 쓰는 순한 샴푸',
    brief: '편강율 약산성 두피 샴푸',
    desc: '약산성 두피 샴푸. 매일 써도 당김이 적어 민감·건조 두피에 맞고, 미온수로 1분 안에 헹궈 두피 열을 줄이세요.',
    size: 500, su: 'ml',
    product: '편강율 약산성 두피 샴푸, 500ml, 1개',
    price: 13620, url: 'https://link.coupang.com/a/jf6hQU5FGT',
    acts: ['scalpbarrier'], care: [], kit: []
  },
  {
    id: 'ha-serum', cmp: 'hyaluronic-acid', ing: '히알루론산 수분 세럼',
    short: '웰라쥬 히알루론 앰플', feel: '대용량 수분 앰플',
    brief: '웰라쥬 리얼 히알루로닉 블루 앰플',
    desc: '히알루론산 7종에 판테놀 6번째, 아데노신(주름개선 기능성)까지 담은 무향 앰플이에요. 100ml라 펌프로 듬뿍 쓰기 좋고, 위에 크림을 덮어야 오래가요.',
    size: 100, su: 'ml',
    diff: [
      '둘 다 판테놀이 6번째예요. 웰라쥬는 히알루론산 7종을, 토리든은 5종을 넣었어요.',
      '웰라쥬는 아데노신(주름개선 기능성)이 19번째에 있어 ‘기능성 화장품’이고, 토리든은 세라마이드·마데카소사이드가 소량 더 들어 있어요.',
      '둘 다 향료·에탄올이 없는 물 같은 세럼이지만, 웰라쥬가 100ml라 펌프로 듬뿍 쓰기 좋아요.',
      '토리든은 50ml라 세안 직후 두세 방울만 쓰는 사람에게 맞아요.',
      '100ml 값은 웰라쥬 17,670원, 토리든 29,780원이에요.',
      '매일 여러 번 겹쳐 바르면 웰라쥬, 소량만 얇게 쓰고 크림으로 덮으면 토리든이에요.'
    ],
    product: '웰라쥬 리얼 히알루로닉 블루 앰플, 100ml, 1개',
    price: 17670, url: 'https://link.coupang.com/a/jp6DkYJTnE',
    oy: [{ url: 'https://oy.run/HgvWGeanxrunR7', product: '웰라쥬 리얼 히알루로닉 블루 100 앰플 75ml 더블 기획(+리필+크림+PDRN원데이)', price: 32900, unit: 1567, sizeText: '75ml 더블 기획', gift: '리필 · 크림 · PDRN 원데이' }],
    acts: ['ha'], care: ['ha'], kit: ['ha-serum'], hyd: ['ha']
  },
  {
    id: 'egf-cream', ing: 'EGF 재생·보습 크림',
    short: 'EGF 재생 크림', feel: '재생까지 챙기는 보습 크림',
    brief: '그링드 어성초 시카 크림',
    desc: 'EGF·어성초·시카를 담은 재생 보습 크림. 자극 뒤 붉은기와 건조를 함께 달래며, 상처가 열려 있으면 먼저 진료받으세요.',
    size: 80, su: 'ml',
    product: '피부과 EGF 자생크림 그링드 어성초 시카 크림, 80ml, 1개',
    price: 19400, url: 'https://link.coupang.com/a/jgBnxSE4I0',
    acts: [], care: ['egf'], kit: []
  },
  {
    id: 'squalane', cmp: 'squalane', ing: '스쿠알란 보습',
    short: '스쿠알란 세럼', feel: '가벼운 유분 세럼',
    brief: '에스네이처 스쿠알란 세럼',
    desc: '스쿠알란 세럼. 피부 유분과 비슷해 끈적임이 적고, 크림 뒤 마지막 단계에 2~3방울 덮으면 건조가 덜해요.',
    size: 70, su: 'ml',
    product: '에스네이처 아쿠아 스쿠알란 세럼, 70ml, 1개',
    price: 19360, url: 'https://link.coupang.com/a/jgBo8Ak8Mm',
    oy: [{url: 'https://oy.run/Yjk025flRR4ekC', product: '에스네이처 아쿠아 스쿠알란 세럼 50ml 기획', price: 15900, size: 50, su: 'ml', sizeText: '50ml 기획', gift: '수분크림 10ml', unit: 3180}],
    naver: [{ url: 'https://naver.me/GsBthNXu', product: '에스네이처 아쿠아 스쿠알란 세럼 50ml', price: 21110, store: '아비트라몰', size: 50, su: 'ml'}],
    acts: [], care: ['squalane'], kit: []
  },
  {
    id: 'allantoin', ing: '알란토인 진정 크림',
    short: '엑토인 진정 크림', feel: '보호막을 덧대는 크림',
    brief: '엘릭서랩 엑토인 크림',
    desc: '알란토인·엑토인 진정 크림. 보호막을 덧대 자극받은 피부를 달래며, 향이 강한 제품과 겹치지 말고 한 겹만 발라요.',
    size: 50, su: 'g',
    product: '엘릭서랩 엑소 베리어 엑토인 크림, 50g, 1개',
    price: 13500, url: 'https://link.coupang.com/a/jgBqNUevrU',
    so: ['allantoin'],
    acts: ['soothing'], care: ['allantoin'], kit: []
  },
  {
    id: 'vitaminc', cmp: 'vitamin-c', ing: '고함량 비타민C 세럼',
    short: '비타민C 23 세럼', feel: '톤·산화 방어 세럼',
    brief: '코스알엑스 비타민C 23 세럼',
    desc: '비타민C 23% 세럼. 톤과 산화 방어에 강하지만 자극이 있을 수 있어 저녁 소량부터, 개봉 뒤엔 냉장 보관하세요.',
    size: 20, su: 'ml',
    product: '코스알엑스 어드밴스드 더 비타민C 23 세럼, 20ml, 1개',
    price: 17130, url: 'https://link.coupang.com/a/jgBsv4xhls',
    oy: [{url: 'https://oy.run/aov1bZKkKS54ZU', product: '코스알엑스 어드밴스드 더 비타민C 23 세럼 20g', price: 22500, size: 20, su: 'g', gift: ''}],

    acts: ['vitaminc'], care: [], kit: ['vitc']
  },
  {
    id: 'aha-toner', cmp: 'aha', ing: 'AHA 토너',
    short: '글리콜릭 토너', feel: '결 정돈 각질 토너',
    brief: '디오디너리 글리콜릭 토너',
    desc: '글리콜릭애씨드 7% 토너. 묵은 각질과 결을 정돈하지만 건조해지기 쉬워 주 2회부터, 다음 날 선크림은 필수예요.',
    size: 100, su: 'ml',
    vs: { 'lactic': "글리콜릭 7% 토너는 결·광채가 빠르지만 건조해지기 쉽고, 락틱 5% 세럼은 히알루론산을 더해 촉촉 — 기름진 두꺼운 각질엔 글리콜릭, 건조·민감엔 락틱." },
    diff: [
      '디오디너리는 글라이콜릭애씨드(AHA) 7%가 2번째예요. 토너 한 제품에 각질 성분이 이만큼 앞에 오는 경우는 드물어요.',
      '나드는 AHA(시트릭애씨드)는 적고 PHA(글루코노락톤)가 중심이라 훨씬 순해요.',
      '디오디너리는 향료가 없지만 산 성분이라 바른 뒤 따끔할 수 있고, 다음 날 자외선차단이 필수예요.',
      '나드는 판테놀·세라마이드가 들어 있고 패드로 닦아 내는 방식이라 물리 마찰이 더해져요.',
      '10ml당 값은 1,130원 / 564원이에요.',
      '각질이 두껍고 기름지면 디오디너리, 민감·건조해서 매일 순하게 정돈하려면 나드예요.'
    ],
    product: '디오디너리 글리코릭 애시드 7% 엑스폴리에이팅 토너, 100ml, 1개',
    price: 11300, url: 'https://link.coupang.com/a/jgBt6OME6S',
    oy: [{url: 'https://oy.run/32O15RqIPlPehM', product: '디오디너리 글리코릭 애시드 7% 엑스폴리에이팅 토너 100ml', price: 11300, size: 100, su: 'ml', gift: ''}],

    ex: ['glycolic'],
    acts: ['aha'], care: ['aha'], kit: ['aha-toner']
  },
  {
    id: 'pha-toner', cmp: 'pha', ing: 'PHA 토너',
    short: 'PHA 토너', feel: '자극 적은 각질 토너',
    brief: '이니스프리 PHA 토너',
    desc: 'PHA 토너. 분자가 커 자극이 적어 민감·건조 피부도 매일 닦아 쓰기 좋고, 표면 각질만 부드럽게 정돈해요.',
    size: 170, su: 'ml',
    vs: { 'lactic': "PHA 토너는 표면만 부드럽게 매일, 락틱 5% 세럼은 촉촉하게 각질을 풀어 — 붉은기가 있으면 PHA, 각질이 두껍고 당기면 락틱.", 'bha': "PHA 토너는 건조·민감 피부의 매일 각질 정돈, 폴라초이스 BHA는 모공 속 피지를 비우는 액 — 건조·민감엔 PHA, 모공·블랙헤드엔 BHA." },
    diff: [
      '이니스프리는 글루코노락톤(PHA)이 1%(10,000ppm)로 5번째예요. 숫자가 라벨에 적혀 있어 농도를 설명하기 쉬워요.',
      '에스트라는 글루코노락톤이 6번째지만 판테놀·병풀 계열이 함께 들어 진정까지 챙겨요.',
      '나드는 글루코노락톤이 19번째로 적고, 판테놀과 세라마이드 3종이 더 들어 있어요.',
      '이니스프리만 파우더층이 가라앉는 2층 제형이라 쓰기 전에 흔들어야 하고, 나드는 화장솜 대신 패드로 문질러요.',
      '이니스프리·나드는 향료가 없고, 에스트라도 무향이에요. 100ml 값은 5,335원 / 8,655원 / 7,071원이에요.',
      '지성·모공이면 이니스프리, 민감해서 진정까지 같이 원하면 에스트라, 손 안 대고 닦아 쓰고 싶으면 나드예요.'
    ],
    product: '이니스프리 화산송이 파하 모공 매끈결 토너, 170ml, 1개',
    price: 9070, url: 'https://link.coupang.com/a/jgBvCsyyC4',
    ex: ['pha'],
    acts: ['pha'], care: ['pha'], kit: ['pha-toner']
  },
  {
    id: 'lha-pad', cmp: 'lha', ing: 'LHA 모공 패드',
    short: 'LHA 모공 패드', feel: '모공 주변 닦는 패드',
    brief: '아비브 LHA 모공 패드',
    desc: '살리실산 0.45%+LHA 10ppm 무향·무알코올 패드. 닦거나 5~10분 붙여 매일 순하게 모공 주변을 정돈해요.',
    pk: 70, pu: '매',
    product: '아비브 그린 LHA 모공 패드 클리어 터치, 70매입, 230ml, 1개',
    price: 14680, url: 'https://link.coupang.com/a/jgBxmqs8OW',
    oy: [{url: 'https://oy.run/b1TdpDwo0i8ZnA', product: '아비브 패드 골라담기 — LHA 옵션(70매)', price: 15120, pk: 70, pu: '매', gift: '', note: '골라담기 상품 — LHA 옵션을 직접 골라야 해요'}],

    ex: ['lha'],
    acts: [], care: ['lha'], kit: []
  },
  {
    id: 'cleanser-beplain', ing: '여드름·지성 약산성 폼', head: '약산성 폼',
    short: '비플레인 녹두 폼', feel: '촉촉하게 씻는 약산성 폼',
    brief: '비플레인 녹두 약산성 클렌징폼',
    desc: '녹두 추출물을 넣은 약산성 폼. 거품이 부드럽고 씻은 뒤 당김이 적어 지성·민감 피부의 2차 세안에 맞아요. 30초 안에 헹구세요.',
    size: 200, su: 'ml',
    product: '비플레인 녹두 약산성 클렌징폼 120ml + 80ml 기획세트, 200ml, 1세트',
    price: 15440, url: 'https://link.coupang.com/a/jo5xXdc2qi',
    oy: [{url: 'https://oy.run/iHxQ1M1oSyVFOs', product: '비플레인 녹두 약산성 클렌징폼 160ml 어워즈 기획(+폼 20ml+밀크밤 3ml×3)', price: 24500, size: 160, su: 'ml', sizeText: '160ml 기획', gift: '폼 20ml · 밀크밤 3ml×3'}],
    acts: [], care: [], kit: []
  },
  {
    id: 'cleanser-estra', ing: '민감·붉은기 진정 약산성 폼', head: '젠틀 포밍',
    short: '에스트라 아토베리어365 폼', feel: '무향 순한 약산성 폼',
    brief: '에스트라 아토베리어365 젠틀 포밍클렌저',
    desc: '향료를 넣지 않은 약산성 포밍 클렌저. 붉어지고 예민한 날 거품을 얹어 20초만 씻어 내기 좋은 순한 세안제예요.',
    size: 150, su: 'ml',
    product: '에스트라 아토베리어365 젠틀 포밍클렌저, 150ml, 1개',
    price: 12400, url: 'https://link.coupang.com/a/jo5wy6S9pQ',
    oy: [{url: 'https://oy.run/Q43i31RYPSesqX', product: '에스트라 아토베리어365 포밍 클렌저 150ml+150ml 리필 기획', price: 24900, size: 300, su: 'ml', sizeText: '150ml+150ml', gift: '', unit: 830}],
    acts: [], care: [], kit: []
  },
  {
    id: 'micellar', ing: '미셀라 클렌징 워터', head: '미셀라 워터',
    short: '바이오더마 센시비오 H2O', feel: '닦아 내는 1차 세안',
    brief: '바이오더마 센시비오 H2O',
    desc: '선크림과 노폐물을 닦아 내는 1차 세안용 워터. 클렌징 오일이 부담스러운 날 마른 손에 화장솜으로 30초만 닦아 내세요.',
    size: 500, su: 'ml',
    product: '바이오더마 센시비오 H2O, 500ml, 1개',
    price: 13580, url: 'https://link.coupang.com/a/jo5tAFjoaG',
    oy: [{url: 'https://oy.run/UPGiXYN7e5yT38', product: '바이오더마 센시비오 H2O 500ml', price: 17960, size: 500, su: 'ml', gift: '', unit: 359}],
    acts: [], care: [], kit: []
  },
  {
    id: 'cleansing-oil', ing: '블랙헤드 클렌징 오일',
    head: '클렌징 오일',
    short: '블랙헤드 클렌징 오일', feel: '선크림·피지 녹이는 오일',
    brief: '한스킨 블랙헤드 클렌징 오일',
    desc: 'PHA를 더한 클렌징 오일. 선크림·피지를 녹여 내고 물로 깨끗이 씻기며, 블랙헤드가 많은 코·턱에 30초 문지르세요.',
    size: 300, su: 'ml',
    product: '한스킨 클렌징오일 앤 블랙헤드 PHA, 300ml, 1개',
    price: 18390, url: 'https://link.coupang.com/a/jgBy7BdQxo',
    acts: [], care: [], kit: []
  },
  {
    id: 'sun-cream', ing: '순한 선크림 SPF50+',
    head: '선크림',
    short: '독도 선크림', feel: '매일 바르는 자외선 차단',
    brief: '라운드랩 독도 선크림',
    desc: '유기자차 SPF50+ PA++++. 무향·무에탄올 수분 제형이라 매일 얼굴에 바르기 좋고, 두 시간마다 덧바르세요.',
    size: 50, su: 'ml',
    product: '라운드랩 1025 독도 선크림 SPF 50+ PA++++, 50ml, 1개',
    price: 13990, url: 'https://link.coupang.com/a/jgBAL95MqG',
    naver: [{ url: 'https://naver.me/FRoSTJz5', product: '라운드랩 자작나무 수분 선크림 50ml (+50ml+톤업 선세럼 30ml)', price: 25800, store: '시손느파세', size: 100, su: 'ml', gift: '톤업 선세럼 30ml'}],
    oy: [{ url: 'https://oy.run/tOQT0peT92PvhC', product: '라운드랩 자작나무 수분 선크림 50ml 기획(+크림 20ml)', price: 17500, size: 50, su: 'ml', gift: '자작나무 크림 20ml'}],
    acts: [], care: [], kit: []
  },
  {
    id: 'dandruff-shampoo', ing: '지루성 두피 샴푸',
    head: '지루성 샴푸',
    short: '메르필 지루성 샴푸', feel: '비듬·각질 두피용 샴푸',
    brief: '메르필 지루성 샴푸',
    desc: '지루성 두피용 약산성 샴푸. 비듬·각질과 냄새를 겨냥해 주 2~3회, 거품을 3~5분 두고 헹구면 더 좋아요.',
    size: 310, su: 'ml',
    product: '메르필 지루성 두피 약산성 샴푸, 310ml, 1개',
    price: 13630, url: 'https://link.coupang.com/a/jgBGx5mydw',
    acts: [], care: ['zincpyrithione'], kit: []
  },
  {
    id: 'cleanser-acne', ing: '여드름·지성 약산성 젤 클렌저',
    head: '약산성 젤 클렌저',
    short: '약산성 젤 폼', feel: '피지 씻는 젤 클렌저',
    brief: '닥터지 약산성 젤 폼',
    desc: '약산성 젤 폼. 피지를 씻어 내면서도 당김이 적어 지성·여드름 피부의 매일 세안에 맞고, 30초 안에 헹구세요.',
    size: 200, su: 'ml',
    product: '닥터지 약산성 클렌징 젤 폼, 200ml, 1개',
    price: 11330, url: 'https://link.coupang.com/a/jh51TnV1Wu',
    /* 올리브영은 160ml 기획(+폼 20ml·밀크밤 3ml×3)이고, 사이트가 매기는 10ml당 가격은 766원입니다 */
    oy: [{url: 'https://oy.run/9qD2Qnl6uZM4P3', product: '닥터지 약산성 클렌징 젤 폼 200ml+100ml 증정기획', price: 17500, size: 300, su: 'ml', sizeText: '200ml+100ml', gift: '', unit: 583}],
    acts: [], care: [], kit: []
  },
  {
    id: 'cleanser-dry', ing: '건조·속당김·민감용 순한 밀크 클렌저',
    head: '밀크 클렌저',
    short: '세타필 클렌저', feel: '속당김 적은 밀크 클렌저',
    brief: '세타필 젠틀 클렌저',
    desc: '밀크 타입 순한 클렌저. 거품 없이 닦아 내 속당김이 적고, 건조·민감 피부의 아침 세안이나 물 세안이 따가울 때 좋아요.',
    size: 473, su: 'ml',
    product: '세타필 젠틀 스킨 클렌저, 473ml, 1개',
    price: 9490, url: 'https://link.coupang.com/a/jh5SMKWkjQ',
    oy: [{url: 'https://oy.run/ZqqwDI1g59M6zj', product: '세타필 젠틀 스킨 클렌저 473ml', price: 19500, size: 473, su: 'ml', gift: ''}],

    acts: [], care: [], kit: []
  },
  /* 2026-12-23 — 민감·건조·붉은기(장벽 예민) 세안제 4종 추가.
     제휴 링크가 없어 실제 판매 페이지 주소를 `gen`(일반 링크)에 담습니다 — 쿠팡 파트너스·올리브영
     쿠레이터 링크를 지어내지 않습니다. 가격·용량은 2026-12-23 각 판매 페이지에서 확인한 값입니다. */
  {
    id: 'cleanser-dmt', ing: '무향·15성분 초미니멀 아미노산계 클렌징 젤', head: '아미노산 젤',
    short: '피지오겔 DMT 클렌징 젤', feel: '무향·15성분 초미니멀 아미노산계',
    brief: '피지오겔 DMT 클렌징 젤',
    desc: '전성분 15개 초미니멀 젤. 무향·에센셜오일 Free, 소듐코코일알라니네이트·글루타메이트 아미노산계 세정에 글리세린·세라마이드NP·스쿠알란을 담았어요. 약산성(pH 4.5~5.5)이라 세안 뒤 당김이 적어요.',
    size: 150, su: 'ml',
    product: '피지오겔 DMT 클렌징 젤, 150ml, 1개',
    price: 16000, url: 'https://link.coupang.com/a/jK0JGH1d9g',
    gen: [
      {store: '올리브영', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000145526', product: '피지오겔 DMT 클렌징 젤 150ml', price: 19500, size: 150, su: 'ml', gift: ''}
    ],
    acts: [], care: [], kit: []
  },
  {
    id: 'cleanser-toleriane', ing: '무향·8성분 초저자극 노린스 클렌저', head: '노린스 더모 클렌저',
    short: '라로슈포제 똘러리앙 더모 클렌저', feel: '무향·8성분 초저자극 노린스',
    brief: '라로슈포제 똘러리앙 더모 클렌저',
    desc: '전성분 8개(정제수·에틸헥실팔미테이트·글리세린 등)의 초저자극 로션. 무향이고 헹구지 않고 화장솜으로 닦아 내 마찰과 자극을 줄여요. 국내 정식 판매가 아닌 해외직구 상품이라 배송 기간이 길어요.',
    size: 200, su: 'ml',
    product: '라로슈포제 똘러리앙 더모 클렌저, 200ml, 1개',
    price: 32300, url: 'https://link.coupang.com/a/jK0VtQ1vEq',
    acts: [], care: [], kit: []
  },
  {
    id: 'cleanser-avene', ing: '무향 노린스 · 온천수 진정 클렌저', head: '똘레랑스 젠틀',
    short: '아벤느 똘레랑스 익스트림리 젠틀 클렌저', feel: '무향 노린스 · 온천수 진정',
    brief: '아벤느 똘레랑스 익스트림리 젠틀 클렌저',
    desc: '아벤느 온천수에 디센시노즈(포스트바이오틱)와 코코-글루코사이드를 담은 무향 노린스 젤 로션. 헹굼 없이 닦아 내고 눈·입술에도 쓸 수 있어요. 해외직구 상품이라 배송 기간이 길어요.',
    size: 200, su: 'ml',
    product: '아벤느 똘레랑스 익스트림리 젠틀 클렌저, 200ml, 1개',
    price: 34900, url: 'https://link.coupang.com/a/jK0ZF0zYCy',
    acts: [], care: [], kit: []
  },
  {
    id: 'cleanser-cerave-hyd', ing: '무향·세라마이드 3종 로션 클렌저', head: '하이드레이팅 클렌저',
    short: '세라비 하이드레이팅 클렌저', feel: '무향 로션 · 세라마이드 3종 장벽 보습',
    brief: '세라비 하이드레이팅 클렌저',
    desc: '세라마이드 3종(NP·AP·EOP)+콜레스테롤+피토스핑고신+히알루론산을 담은 무향 비거품 로션 클렌저. 건조·민감 피부의 세안 뒤 당김을 줄여요.',
    size: 236, su: 'ml',
    product: '세라비 하이드레이팅 클렌저, 236ml, 1개',
    price: 19270, url: 'https://link.coupang.com/a/jK0ESrcsKa',
    acts: [], care: [], kit: []
  },
  {
    id: 'body-wash', ing: '등드름·모공각화증 각질제거 바디워시',
    head: '등드름 바디워시',
    short: 'SA 바디워시', feel: '피지·각질 씻는 바디워시',
    brief: '세타필 SA 바디워시',
    desc: '살리실산을 더한 바디워시. 등·가슴 피지와 팔뚝 닭살을 씻어 내고, 1~2분 두었다 헹구면 각질이 덜 쌓여요.',
    size: 473, su: 'ml',
    vs: { 'body-mist': "세타필 SA는 샤워할 때 등 전체를 씻어 내는 BHA 워시, 낫포유는 샤워 뒤 손이 안 닿는 등에 뿌리는 BHA 미스트 — 등 전체가 고르게 올라오면 워시, 가운데 몇 개만 반복되면 미스트." },
    product: '세타필 등드름 각질제거 SA 바디워시, 473ml, 1개',
    price: 17760, url: 'https://link.coupang.com/a/jh5Ts34poW',
    oy: [{url: 'https://oy.run/agW8q0GwAHyeWb', product: '세타필 각질제거 SA 워시 473ml (+29ml 증정)', price: 18500, size: 473, su: 'ml', gift: '29ml 증정'}],

    acts: [], care: [], kit: []
  },
  {
    id: 'eye-warm-mask', ing: '마이봄샘 온찜질용 온열 안대',
    head: '온열 안대',
    short: '온열 안대', feel: '마이봄샘 온찜질 도구',
    brief: '모레아 무선 온열 안대',
    desc: '충전식 무선 온열 안대. 전자레인지 없이 따뜻한 온찜질로 마이봄샘 기름을 녹여, 10분씩 하루 1~2회 눈이 뻑뻑할 때.',
    product: '모레아 C타입 무선 온열 안대 (충전기 포함 구성), gray, MOR01',
    price: 36800, url: 'https://link.coupang.com/a/jh5XP841Bc',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-lid-cleanser', ing: '눈꺼풀 세정 티슈·리드 클리너',
    head: '리드 클리너',
    short: '리드 클리너', feel: '눈꺼풀 위생 티슈',
    brief: '아이클린 리드클리너',
    desc: '눈꺼풀 세정제. 속눈썹 뿌리의 눈곱·화장 잔여물을 닦아 다래끼·눈꺼풀 염증을 줄이며, 눈에 직접 넣지 마세요.',
    pk: 30, pu: '매',
    product: '바이오옵틱스 아이클린 리드클리너 눈꺼풀세정제 30p, 60ml, 1개',
    price: 14690, url: 'https://link.coupang.com/a/jh5Yzp0SiW',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-caffeine-cream', cmp: 'caffeine', ing: '카페인·나이아신아마이드',
    short: '라네즈 아이크림', feel: '아침 붓기·톤 크림',
    brief: '라네즈 워터뱅크 아이크림',
    desc: '카페인·나이아신아마이드·글루타치온에 저분자 히알루론산을 담았어요. 눈가 붓기와 다크서클 완화를 인체적용시험으로 확인한 크림이에요. 다만 전성분 39번째에 향료가 있어 향에 예민하면 눈가에 바르기 전에 팔 안쪽에 먼저 테스트하세요.',
    size: 25, su: 'ml',
    product: '라네즈 워터뱅크 블루히알루로닉 아이크림, 25ml, 1개',
    price: 24300, url: 'https://link.coupang.com/a/jm6WhgtMJg',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-retinal-cream', ing: '레티날·인삼',
    short: '조선미녀 레티날 아이크림', feel: '저녁 잔주름·탄력 크림',
    brief: '조선미녀 레티날 아이크림',
    desc: '레티날과 인삼 추출물을 담은 부드러운 크림이에요. 눈가 잔주름·탄력에 쓰고, 처음엔 주 2~3회 저녁에만 소량부터 발라요.',
    size: 30, su: 'ml',
    product: '조선미녀 눈가탄력 레티날 인삼 아이크림, 30ml, 1개',
    price: 12400, url: 'https://link.coupang.com/a/jm6XKceJhc',
    oy: [{url: 'https://oy.run/ahUDUJP4tiZYhe', product: '조선미녀 인삼아이크림 30ml', price: 13900, size: 30, su: 'ml', gift: '', unit: 4633}],
    acts: [], care: [], kit: []
  },

  /* ---- 2026-12-08 홈케어·모공털 생활템 5종 ----
     home: true → 결과 카드에서 '성분' 대신 '생활템'으로 묶어 보여 줍니다. */
  {
    id: 'face-towel', ing: '일회용 순면 페이스 타월', tag: '일회용 타월', home: true,
    head: '페이스 타월',
    short: '일회용 페이스타월', feel: '위생용 일회용 타월',
    brief: '탐사 일회용 페이스타월',
    desc: '일회용 순면 타월. 물기·세균 묻은 수건 대신 한 장씩 써서 여드름·트러블 반복을 줄이고, 100매입 2개로 오래 써요.',
    pk: 200, pu: '매',
    product: '탐사 일회용 순면 페이스타올, 100매입, 2개',
    price: 9120, url: 'https://link.coupang.com/a/jig780dL52',
    acts: [], care: [], kit: []
  },
  {
    id: 'cotton-pad', ing: '순면 5겹 화장솜', tag: '5겹 화장솜', home: true,
    head: '화장솜',
    short: '5겹 화장솜', feel: '결 관리용 화장솜',
    brief: '비타할로 5겹 화장솜',
    desc: '5겹 화장솜. 두툼해 토너를 적셔 닦아도 밀리지 않고, 한 장을 갈라 쓰면 두 배로 오래 써요.',
    pk: 160, pu: '개',
    product: '비타할로 5겹 멀티 화장솜, 80개입, 2개',
    price: 5740, url: 'https://link.coupang.com/a/jiheVQGA7o',
    acts: [], care: [], kit: []
  },
  {
    id: 'humidifier', ing: '탁상용 미니 가습기', tag: '미니 가습기', home: true,
    head: '미니 가습기',
    short: '미니 가습기', feel: '건조한 방 습도 채우기',
    brief: '홈플래닛 미니 가습기',
    desc: '600ml USB 미니 가습기. 책상 옆에서 건조한 방 습도를 40~60%로 올려 주고, 물은 매일 갈아 세균 번식을 막으세요.',
    product: '홈플래닛 무드 라이팅 미스트 분사 USB 미니 가습기 600ml, 화이트, LLD-J261',
    price: 9990, url: 'https://link.coupang.com/a/jihgwZNLYy',
    acts: [], care: [], kit: []
  },
  {
    id: 'pillowcase', ing: '순면 베개커버', tag: '베개커버', home: true,
    head: '베개커버',
    short: '베개커버', feel: '베개 위생 관리',
    brief: '퓨리리 순면 베개커버',
    desc: '지퍼형 순면 베개커버 2장. 일주일에 두 번 갈아 주면 뺨·턱 트러블이 줄고, 지퍼라 베개가 밀리지 않아요.',
    pk: 2, pu: '장',
    product: '퓨리리 지퍼형 순면 양면 베개커버 2p',
    price: 10900, url: 'https://link.coupang.com/a/jihh1wsYKq',
    acts: [], care: [], kit: []
  },
  {
    id: 'shave-gel', ing: '순한 저자극 쉐이빙 젤', tag: '쉐이빙 젤', home: true,
    head: '쉐이빙 젤',
    short: '쉐이빙 젤', feel: '면도 자극 줄이는 젤',
    brief: '질레트 센서티브 젤',
    desc: '민감 피부용 쉐이빙 젤. 면도날이 피부에 덜 끌리게 막을 만들어 자극·붉은기를 줄이며, 면도 뒤엔 무향 보습제를 바르세요.',
    size: 195, su: 'g',
    product: '질레트 정품 시리즈젤 센서티브 스킨 쉐이빙 젤, 195g, 1개',
    price: 5890, url: 'https://link.coupang.com/a/jihjDHDrVs',
    acts: [], care: [], kit: []
  },

  /* ---- 2026-12-08 보습·수분 공급 성분 6종 (36~41번) ----
     성분 이름이 제품명에 있거나, 전성분·공식 설명에서 그 성분이 앞쪽에 오는 제품으로 골랐습니다.
     hyd: 보습 9종(HYDRATION) id */
  {
    id: 'glycerin-serum', ing: '글리세린 앰플 세럼', hyd: ['glycerin'],
    short: '글리세린 앰플', feel: '기본 보습 앰플',
    brief: 'APLB 글리세린 앰플',
    desc: '글리세린·비타민C 앰플. 물을 붙잡는 기본 보습에 톤 케어를 더했고, 세안 직후 2~3방울이면 충분해요.',
    size: 40, su: 'ml',
    product: 'APLB 글리세린 비타민C 앰플 세럼, 40ml, 1개',
    price: 16680, url: 'https://link.coupang.com/a/jjch8mySmO',
    acts: [], care: [], kit: []
  },
  {
    id: 'betaglucan', ing: '베타글루칸 보습 세럼', hyd: ['betaglucan'],
    short: '베타글루칸 세럼', feel: '보습·진정 세럼',
    brief: '아이유닉 베타글루칸 세럼',
    desc: '베타글루칸 보습 세럼. 점도가 있어 피부에 오래 붙어 건조·자극받은 날 수분 진정용으로 좋고, 한 번에 2방울이면 넉넉해요.',
    size: 50, su: 'ml',
    product: '아이유닉 베타글루칸 파워 모이스처 세럼, 50ml, 1개',
    price: 20910, url: 'https://link.coupang.com/a/jjckBRBUfB',
    acts: [], care: [], kit: []
  },
  {
    id: 'sodium-pca', ing: '소듐PCA 함유 보습 로션', hyd: ['sodiumpca'],
    short: '소듐PCA 로션', feel: '수분 붙잡는 로션',
    brief: '세타필 하이드레이팅 로션',
    desc: '소듐PCA를 담은 수분 로션. 피부 천연 보습인자와 비슷해 흡수가 빠르고, 지성·복합성 데일리 보습에 부담이 적어요.',
    size: 88, su: 'ml',
    product: '세타필 데일리 하이드레이팅 로션, 1개, 88ml',
    price: 17480, url: 'https://link.coupang.com/a/jjcsnJVW0q',
    acts: [], care: [], kit: []
  },
  {
    id: 'trehalose', ing: '트레할로오스 보습 앰플', hyd: ['trehalose'],
    short: '트레할로스 앰플', feel: '수분 오래 잡는 앰플',
    brief: '오브네쥬 트레할로스 앰플',
    desc: '트레할로스 앰플. 수분이 날아가지 않게 덮어 주는 당류 보습으로, 앰플 뒤 크림을 꼭 발라 잠가 주세요.',
    size: 50, su: 'ml',
    product: '[정품] 오브네쥬 10중 히알루론산 트레할로스 보습 앙퓨제 앰플 모공 탄력 세럼 에센스/PDRN 장벽회복 수분진정 고보습 앰플, 1개, 50ml',
    price: 10990, url: 'https://link.coupang.com/a/jjct3gGn36',
    acts: [], care: [], kit: []
  },
  {
    id: 'butylene-glycol', ing: '부틸렌글라이콜 베이스 토너', hyd: ['butyleneglycol'],
    short: '독도 토너', feel: '산뜻한 수분 토너',
    brief: '라운드랩 독도 토너',
    desc: '부틸렌글라이콜 베이스 수분 토너. 산뜻하게 스며 500ml 대용량이라 화장솜 팩·레이어링에 넉넉히 쓰기 좋아요.',
    size: 500, su: 'ml',
    product: '라운드랩 독도 토너, 500ml, 1개',
    price: 12300, url: 'https://link.coupang.com/a/jjcv8IFoXc',
    oy: [{url: 'https://oy.run/KgNRi0t13p7TBH', product: '라운드랩 1025 독도 토너 500ml 어워즈 한정기획(+토너 200ml+드롭세럼 20ml)', price: 28900, size: 700, su: 'ml', gift: '토너 200ml + 드롭세럼 20ml'}],

    acts: [], care: [], kit: []
  },
  {
    id: 'propanediol', ing: '프로판다이올 베이스 보습 크림', hyd: ['propanediol'],
    short: '배리어디 크림', feel: '산뜻하게 스미는 보습 크림',
    brief: '닥터지 배리어디 크림',
    desc: '프로판다이올 베이스 보습 크림. 끈적임 없이 스미는 제형이라 지성·복합성도 겨울에 매일 바르기 좋아요.',
    size: 100, su: 'ml',
    product: '닥터지 더모이스처 배리어디 인텐스 크림, 100ml, 1개',
    price: 13130, url: 'https://link.coupang.com/a/jjcw2Q4zmu',
    oy: [{url: 'https://oy.run/G1XeQsy56Q6kFD', product: '닥터지 더모이스처 배리어 D 인텐스 크림 100ml 기획 3종', price: 22800, size: 100, su: 'ml', gift: '기획 3종', note: '일시품절 · 재입고 시 구매 가능'}],

    acts: [], care: [], kit: []
  },
  {
    id: 'cholesterol', ing: '콜레스테롤',
    short: '세지콜 지질 앰플', feel: '지질 균형 맞추는 앰플',
    brief: '원픽플렉스 세지콜 앰플',
    desc: '세라마이드·콜레스테롤·지방산을 함께 담은 지질 원액. 장벽이 얇게 느껴질 때 크림 전에 2~3방울 발라요.',
    size: 30, su: 'ml',
    product: '원픽플렉스 세지콜 세라마이드 콜레스테롤 지방산 혼합 원액 지질 장벽 케어 수분 속건조, 1개, 30ml',
    price: 16800, url: 'https://link.coupang.com/a/jjtICjweFo',
    acts: [], care: [], kit: []
  },
  {
    id: 'fatty-acids', ing: '리놀레산(지방산) 로즈힙 오일',
    head: '리놀레산',
    short: '로즈힙 오일', feel: '결 유연하게 하는 오일',
    brief: '아로마티카 로즈힙 오일',
    desc: '리놀레산이 많은 로즈힙 오일. 거친 결을 유연하게 하고, 크림에 1~2방울 섞거나 마지막에 얇게 덮어요.',
    size: 30, su: 'ml',
    product: '아로마티카 유기농 로즈힙 오일, 30ml, 1개',
    price: 18600, url: 'https://link.coupang.com/a/jjtOqSlpym',
    acts: [], care: [], kit: []
  },
  {
    id: 'shea-butter', ing: '시어버터',
    short: '시어 버터', feel: '극건조 바디 버터',
    brief: '더바디샵 시어 버터',
    desc: '시어버터 바디 버터. 극건조한 팔꿈치·종아리에 두껍게 발라 막을 만들고, 유분감이 커 여름엔 소량만 쓰세요.',
    size: 200, su: 'ml',
    product: '더바디샵 시어 바디 버터, 200ml, 1개',
    price: 29600, url: 'https://link.coupang.com/a/jjtJuEB9z2',
    acts: [], care: [], kit: []
  },
  {
    id: 'phytosphingosine', ing: '피토스핑고신',
    short: '패리어 크림', feel: '장벽 다지는 크림',
    brief: '셀퓨전씨 패리어 크림',
    desc: '피토스핑고신을 담은 약산성 장벽 크림. 세라마이드 전구 지질로 장벽을 다져, 붉어지고 당기는 날 매일 바르기 좋아요.',
    size: 55, su: 'ml',
    product: '셀퓨전씨 약산성 패리어 크림, 55ml, 1개',
    price: 20000, url: 'https://link.coupang.com/a/jjtNhii2RE',
    acts: [], care: [], kit: []
  },
  {
    id: 'mineral-oil', ing: '미네랄오일',
    short: '베이비 오일', feel: '순한 오일막',
    brief: '존슨즈베이비 오일',
    desc: '미네랄오일 베이비 오일. 목욕 후 물기 있는 피부에 발라 수분을 막고, 얼굴보다 몸·아기 피부에 맞아요.',
    size: 500, su: 'ml',
    product: '존슨즈베이비 오일, 500ml, 1개',
    price: 10490, url: 'https://link.coupang.com/a/jjtKiMLK4O',
    acts: [], care: [], kit: []
  },
  {
    id: 'dimethicone', ing: '디메치콘',
    short: '피지오겔 크림', feel: '매끈하게 덮는 크림',
    brief: '피지오겔 페이셜 크림',
    desc: '디메치콘을 담은 보습 크림. 매끈하게 덮어 발림성이 좋고 당김이 적어, 건조·민감 피부 데일리로 무난해요.',
    size: 150, su: 'ml',
    product: '피지오겔 데일리 모이스쳐 테라피 페이셜 크림, 150ml, 1개',
    price: 21670, url: 'https://link.coupang.com/a/jjtK9DSMzk',
    acts: [], care: [], kit: []
  }
,
  {
    id: 'tranexamic', cmp: 'tranexamic-acid', ing: '트라넥사믹애씨드',
    short: '트라넥삼산 세럼', feel: '기미·자국 집중 세럼',
    brief: '코스드바하 트라넥삼산 세럼',
    desc: '트라넥삼산 10% 앰플. 기미·자국이 신경 쓰이는 부위에 하루 2번 얇게 바르고, 자외선 차단을 함께 해야 유지돼요.',
    size: 30, su: 'ml',
    product: '코스드바하 공식 TT 트라넥삼산 10% 미백 앰플 세럼 30ml 잡티 색소침착, 1개',
    price: 13820, url: 'https://link.coupang.com/a/jjtZIZGZPw',
    acts: [], care: [], kit: []
  },
  {
    id: 'alpha-arbutin', cmp: 'alpha-arbutin', ing: '알파알부틴',
    short: '알파알부틴 세럼', feel: '잡티 톤 집중 세럼',
    brief: '코스알엑스 알파알부틴 세럼',
    desc: '알파알부틴 2% 세럼. 색소 침착 부위에 집중해 얇게 바르고, 나이아신아마이드와 함께 쓰면 톤 정리에 좋아요.',
    size: 50, su: 'ml',
    product: '코스알엑스 더 알파 알부틴 2 디스컬러레이션 케어 세럼, 50ml, 1개',
    price: 15170, url: 'https://link.coupang.com/a/jjt0yfPpvM',
    oy: [{url: 'https://oy.run/Jh0coXvkPw0zH4', product: '코스알엑스 더 알파-알부틴 세럼 50ml (+펩타이드 세럼 30ml)', price: 19500, size: 50, su: 'ml', gift: '펩타이드 세럼 30ml'}],

    acts: [], care: [], kit: []
  },
  {
    id: 'kojic-acid', ing: '코직애씨드',
    short: '코직 세럼', feel: '톤 균일하게 하는 세럼',
    brief: '메디큐브 코직 세럼',
    desc: '코직애씨드·나이아신아마이드 세럼. 칙칙한 톤과 자국을 함께 보며, 산 성분과 같은 날 겹쳐 바르지 마세요.',
    size: 30, su: 'ml',
    product: '메디큐브 코직 애씨드 터메릭 나이아신아마이드 세럼, 1개, 30ml',
    price: 17590, url: 'https://link.coupang.com/a/jjt1ma6Oia',
    acts: [], care: [], kit: []
  },
  {
    id: 'glutathione', ing: '글루타티온',
    short: '글루타치온 앰플', feel: '톤을 맑게 하는 앰플',
    brief: '넘버즈인 글루타치온 앰플',
    desc: '글루타치온·비타민C 앰플. 흔적과 칙칙한 톤을 겨냥하며, 산화되기 쉬우니 뚜껑을 꼭 닫고 서늘한 곳에 두세요.',
    size: 30, su: 'ml',
    product: '넘버즈인 5번 글루타치온C 흔적 앰플, 30ml, 1개',
    price: 17600, url: 'https://link.coupang.com/a/jjt2eEq5YG',
    oy: [{url: 'https://oy.run/Id3SI0clBbyd0n', product: '넘버즈인 5번 글루타치온C 흔적 앰플 30ml 기획(+패드 6매)', price: 18500, size: 30, su: 'ml', gift: '패드 6매'}],

    acts: [], care: [], kit: []
  },
  {
    id: 'retinol', cmp: 'retinol', ing: '레티놀',
    short: '이니스프리 레티놀 시카 앰플', feel: '순한 레티놀 앰플',
    brief: '이니스프리 레티놀 시카 모공 흔적 앰플',
    desc: '레티놀 0.03%(1,000IU/g)에 레티날·HPR을 조금씩 더한 3종 구성이고, 나이아신 2%·병풀잎수로 자극을 눌렀어요. 무향, 저녁에만, 다음 날 자외선 차단은 필수예요.',
    size: 30, su: 'ml',
    diff: [
      '디오디너리는 레티놀이 0.3%로 6번째예요. 이니스프리는 0.03%(1,000IU/g) 22번째에 레티날·HPR을 조금씩 더한 3종 구성이에요.',
      '그래서 세기는 디오디너리가 10배 강하고, 이니스프리는 나이아신 2%·병풀잎수로 자극을 눌렀어요. 세기를 낮춘 교체예요.',
      '둘 다 향료·에탄올이 없어요. 디오디너리는 크림처럼 되직한 에멀전, 이니스프리는 앰플처럼 묽어요.',
      '이니스프리는 주 2~3회부터, 디오디너리는 주 2회부터 시작하고 둘 다 다음 날 자외선차단이 필요해요.',
      '100ml 값은 이니스프리 약 6만 9,800원(30ml 20,950원), 디오디너리 약 5만원(30ml 15,000원)이에요.',
      '레티놀을 처음 쓰거나 매일 쓰고 싶으면 이니스프리, 이미 적응해서 세게 가고 싶으면 디오디너리예요.'
    ],
    product: '이니스프리 레티놀 시카 모공 흔적 앰플, 30ml, 1개',
    price: 20950, url: 'https://link.coupang.com/a/jp6E2Qbuwf',
    oy: [{ url: 'https://oy.run/s0VZaMS82ham0n', product: '이니스프리 레티놀 시카 모공 흔적 앰플 30ml 더블 기획(1+1)', price: 27900, size: 60, su: 'ml', sizeText: '30ml×2 (1+1)', gift: '' }],
    acts: [], care: [], kit: [],
    wr: ['retinol']
  },
  {
    id: 'retinal', ing: '레티날',
    short: '레티날 시카 앰플', feel: '빠르게 쓰는 주름 앰플',
    brief: '더마팩토리 레티날 시카 앰플',
    desc: '레티날 앰플. 레티놀보다 빠르게 작용하는 대신 자극이 있어, 밤에 주 2회부터 시카로 진정하며 늘려 가세요.',
    size: 30, su: 'ml',
    product: '더마팩토리 레티날 시카 앰플, 30ml, 1개',
    price: 11210, url: 'https://link.coupang.com/a/jjvN7QiRu8',
    acts: [], care: [], kit: [],
    wr: ['retinal']
  },
  {
    id: 'peptide', cmp: 'peptides', ing: '펩타이드',
    short: '6 펩타이드 세럼', feel: '피부 결 탄력 올리는 세럼',
    brief: '코스알엑스 6 펩타이드 세럼',
    desc: '6종 펩타이드 부스터. 물처럼 가벼워 세안 뒤 첫 단계로 붓고, 크림으로 덮어 결·탄력을 관리하세요.',
    size: 150, su: 'ml',
    product: '코스알엑스 더 6 펩타이드 스킨 부스터 세럼, 150ml, 1개',
    price: 14370, url: 'https://link.coupang.com/a/jjvP3ACE1s',
    oy: [{url: 'https://oy.run/r4GWW9t1oCzY57', product: '코스알엑스 더 6 펩타이드 스킨 부스터 세럼 150ml 기획(+30ml)', price: 23000, size: 180, su: 'ml', gift: '30ml 추가'}],

    acts: [], care: [], kit: [],
    wr: ['peptide']
  },
  {
    id: 'adenosine', ing: '아데노신',
    short: '아데노신 앰플', feel: '주름 기능성 앰플',
    brief: 'APLB 아데노신 앰플',
    desc: '아데노신·비타민C 앰플. 주름 개선 기능성 성분을 담아 잔주름 부위에 바르고, 낮엔 선크림을 함께 챙기세요.',
    size: 40, su: 'ml',
    product: 'APLB 아데노신 비타민C 앰플 세럼, 40ml, 1개',
    price: 19670, url: 'https://link.coupang.com/a/jjvQVVwnoi',
    acts: [], care: [], kit: [],
    wr: ['adenosine']
  },
  {
    id: 'vitamin-e', ing: '비타민 E (토코페롤)',
    short: '비타민E 앰플', feel: '건조·산화 막는 앰플',
    brief: '텐제로 비타민E 앰플',
    desc: '토코페롤 비타민E 앰플. 지질 산화를 막아 건조·노화 방어에 좋고, 비타민C 뒤에 발라 시너지를 내요.',
    size: 50, su: 'ml',
    product: '텐제로 토코페롤 비타민E 앰플, 1개, 50ml',
    price: 7900, url: 'https://link.coupang.com/a/jjvRP6Sk3M',
    acts: [], care: [], kit: [],
    wr: ['vitamine']
  },
  {
    id: 'ferulic', ing: '페룰릭애씨드',
    short: '비타민C·E 페룰릭 앰플', feel: '항산화 시너지 앰플',
    brief: '더마팩토리 비타민C·E 앰플',
    desc: '비타민C·E·페룰릭 앰플. 세 항산화 성분을 함께 담아 낮 산화 방어에 좋고, 개봉 뒤엔 빨리 쓰세요.',
    size: 22, su: 'ml',
    product: '더마팩토리 퓨어 비타민 C E 페룰릭 앰플, 22ml, 1개',
    price: 11450, url: 'https://link.coupang.com/a/jjvSAlJ2Iu',
    acts: [], care: [], kit: [],
    wr: ['ferulic']
  },
  {
    id: 'lactic', ing: '락틱애씨드',
    short: '락틱 5% 세럼', feel: '보습 겸한 각질 세럼',
    brief: '디오디너리 락틱 5% 세럼',
    desc: '락틱애씨드 5%+히알루론산 세럼. 보습을 겸해 각질을 부드럽게 풀어, 건성·거친 결에 밤 주 2~3회.',
    size: 30, su: 'ml',
    product: '디오디너리 랙틱 애시드 5% + HA 세럼, 1개, 30ml',
    price: 15300, url: 'https://link.coupang.com/a/jjvTOih8mG',
    acts: [], care: [], kit: [],
    ex: ['lactic']
  },
  {
    id: 'mandelic', ing: '만델릭애씨드',
    short: '만델릭 10% 세럼', feel: '완만한 각질 세럼',
    brief: '디오디너리 만델릭 10% 세럼',
    desc: '만델릭애씨드 10% 세럼. 분자가 커 자극이 완만해 민감 피부도 주 1~2회부터 시도할 수 있어요.',
    size: 30, su: 'ml',
    product: '디오디너리 만델릭 애시드 10% HA 세럼, 30ml, 1개',
    price: 14800, url: 'https://link.coupang.com/a/jjvUzhtmiO',
    acts: [], care: [], kit: [],
    ex: ['mandelic']
  },
  {
    id: 'green-tea', ing: '녹차추출물',
    short: '그린티 세럼', feel: '항산화 수분 세럼',
    brief: '이니스프리 그린티 세럼',
    desc: '녹차추출물·히알루론산 세럼. 산뜻한 수분에 항산화를 더해 아침 저자극 진정 세럼으로 쓰기 좋아요.',
    size: 80, su: 'ml',
    product: '이니스프리 그린티 씨드 히알루론산 세럼, 80ml, 1개',
    price: 18950, url: 'https://link.coupang.com/a/jjvVCXVeJE',
    oy: [{url: 'https://oy.run/dLgxlyd2O8ZKLT', product: '이니스프리 그린티 씨드 히알루론산 수분 세럼 80ml 기획(+25ml)', price: 23200, size: 105, su: 'ml', gift: '25ml 추가'}],

    acts: [], care: [], kit: [],
    so: ['greentea']
  },
  {
    id: 'catechin', ing: '녹차 카테킨',
    short: '그린티 프레쉬 세럼', feel: '트러블 방어 세럼',
    brief: '이즈앤트리 그린티 세럼',
    desc: '녹차 카테킨 세럼. 피지·트러블 방어에 초점을 둔 묽은 제형으로, 지성 피부가 아침에 가볍게 쓰기 좋아요.',
    size: 50, su: 'ml',
    product: '이즈앤트리 그린티 프레쉬 세럼, 50ml, 1개',
    price: 19900, url: 'https://link.coupang.com/a/jjvWsXDCYm',
    acts: [], care: [], kit: [],
    so: ['catechin'], ao: ['catechin']
  },
  {
    id: 'licorice', ing: '감초추출물',
    short: '감초 수딩 앰플', feel: '붉은기 가라앉히는 앰플',
    brief: '잇츠스킨 감초 수딩 앰플',
    desc: '감초추출물·히알루론 앰플. 붉은기와 칙칙함을 함께 달래며, 민감해진 날 진정 앰플로 얇게 펴 바르세요.',
    size: 30, su: 'ml',
    product: '잇츠스킨 감초수딩 히알루론 앰플, 1개, 30ml',
    price: 13500, url: 'https://link.coupang.com/a/jjvXwR02iO',
    acts: [], care: [], kit: [],
    so: ['licorice']
  },
  {
    id: 'coq10', ing: '코엔자임 Q10',
    short: 'Q10 앰플', feel: '노화 방어 앰플',
    brief: 'APLB 코엔자임Q10 앰플',
    desc: '코엔자임Q10·레티놀 앰플. 노화 방어와 탄력을 함께 보되 레티놀이 들어 있어 밤에만, 낮엔 선크림 필수.',
    size: 40, su: 'ml',
    product: 'APLB 코엔자임Q10 레티놀 앰플 세럼, 40ml, 1개',
    price: 19670, url: 'https://link.coupang.com/a/jjvYlcuPMi',
    acts: [], care: [], kit: [],
    ao: ['q10']
  },
  {
    id: 'resveratrol', ing: '레스베라트롤',
    short: '레스베라트롤 세럼', feel: '산화 방어 세럼',
    brief: '디오디너리 레스베라트롤 세럼',
    desc: '레스베라트롤 3%+페룰릭애씨드 3% 세럼. 묽은 오일 타입이라 크림에 섞거나 마지막에 2~3방울 발라요.',
    size: 30, su: 'ml',
    product: '디오디너리 레스베라트롤 3％ 페룰릭 애시드 3％ 세럼, 30ml, 1개',
    price: 15800, url: 'https://link.coupang.com/a/jjvZlekyya',
    acts: [], care: [], kit: [],
    ao: ['resveratrol']
  },
  {
    id: 'astaxanthin', ing: '아스타잔틴',
    short: '아스타잔틴 앰플', feel: '광노화 방어 앰플',
    brief: '성분에디터 아스타잔틴 앰플',
    desc: '아스타잔틴 캡슐 세럼. 광노화 방어에 초점을 둔 붉은빛 캡슐 제형으로, 밤에 소량 펴 바르고 낮엔 차단하세요.',
    size: 30, su: 'ml',
    product: '성분에디터 액티브 마린 아스타잔틴 캡슐 세럼, 30ml, 1개',
    price: 8670, url: 'https://link.coupang.com/a/jjv0s1s9XV',
    acts: [], care: [], kit: [],
    ao: ['astaxanthin']
  },
  /* ---- 2026-12-10 바디·헤어 전용 10종 (두피 스케일러·토닉, 등드름 미스트, 락틱·우레아, 튼살·셀룰라이트·착색) ---- */
  {
    id: 'scalp-scaler', ing: '두피 스케일러',
    head: '두피 스케일러',
    short: '라보에이치 스케일러', feel: '지성·각질 두피 주 1~2회',
    brief: '라보에이치 스칼프 스케일러',
    desc: '씨솔트·살리실산 스케일러. 샴푸 전 두피에 2~3분 문질러 헹구면 묵은 각질·냄새가 덜해지고, 주 1~2회면 충분해요.',
    size: 208, su: 'g',
    product: '라보에이치 두피강화 클리닉 스칼프 스케일러, 208g, 1개',
    price: 12560, url: 'https://link.coupang.com/a/jlyij0Qfm0',
    oy: [{url: 'https://oy.run/xEv8wsQDrJBAZ9', product: '라보에이치 두피강화클리닉 스케일러 208g', price: 14900, size: 208, su: 'g', gift: '', unit: 716}],
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-tonic', ing: '두피 진정 시카 토닉',
    head: '시카 두피 토닉',
    short: '라운드랩 소나무 토닉', feel: '건조·민감 두피 수분 진정',
    brief: '라운드랩 소나무 토닉',
    desc: '소나무·시카 두피 토닉. 건조하고 예민한 두피에 수분을 채워 당김을 줄이고, 샴푸 후 물기를 뺀 두피에 뿌려 두드려요.',
    size: 100, su: 'ml',
    product: '라운드랩 소나무 진정 시카 두피 헤어토닉, 100ml, 1개',
    price: 12800, url: 'https://link.coupang.com/a/jlyheRwh0m',
    oy: [{url: 'https://oy.run/uKypopI2kaOzzs', product: '라운드랩 소나무 진정 시카 두피 토닉 100ml 기획', price: 15900, size: 100, su: 'ml', sizeText: '100ml 기획', gift: '샴푸 50ml', unit: 1590}],
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-tonic-teatree', cmp: 'tea-tree', ing: '지성 두피 티트리 토닉',
    head: '티트리 두피 토닉',
    short: '아로마티카 티트리 토닉', feel: '지성·비듬 두피 가볍게',
    brief: '아로마티카 티트리 토닉',
    desc: '티트리 퓨리파잉 토닉. 지성·비듬 두피의 냄새와 열감을 가볍게 잡고, 뿌린 뒤 드라이로 시원하게 말리면 더 산뜻해요. 다만 전성분 1번째가 에탄올이라 건조하거나 예민한 두피는 주의하세요.',
    size: 100, su: 'ml',
    product: '아로마티카 티트리 퓨리파잉 토닉, 100ml, 1개',
    price: 11190, url: 'https://link.coupang.com/a/jlyjaT6qNo',
    oy: [{url: 'https://oy.run/eCM94rmrzs2O6K', product: '아로마티카 티트리 퓨리파잉 토닉 100ml', price: 13800, size: 100, su: 'ml', gift: '', unit: 1380}],
    acts: [], care: [], kit: []
  },
  {
    id: 'body-mist', ing: '등드름 BHA 바디 미스트',
    head: '등드름 BHA 미스트',
    short: '낫포유 바디미스트', feel: '샤워 뒤 등·가슴에 뿌리는 BHA',
    brief: '낫포유 클리어 바디미스트',
    desc: '만델릭·베타인살리실레이트·LHA를 담은 분사형 미스트. 등·가슴에 뿌려 피지·트러블을 겨냥하지만 에탄올이 있어 민감하면 따끔해요.',
    size: 200, su: 'ml',
    product: '낫포유 클리어 바디미스트, 200ml, 1개',
    price: 17900, url: 'https://link.coupang.com/a/jlyj9tVgw8',
    acts: [], care: [], kit: []
  },
  {
    id: 'lactic-body', ing: '락틱애씨드 12% 바디로션',
    short: '엠락틴 12% 로션', feel: '닭살·거친 각질 집중',
    brief: '엠락틴 12% 바디로션',
    desc: '락틱애씨드 12% 로션. 팔뚝·허벅지 닭살과 거친 각질에 빠르게 작용하지만 따가울 수 있어 주 3~4회부터.',
    size: 225, su: 'g',
    product: '엠락틴 락틱애씨드 데일리 릴리프 12% 각질개선 고보습 젖산로션, 1개, 225g',
    price: 24890, url: 'https://link.coupang.com/a/jlykZ6VJ6G',
    acts: [], care: [], kit: []
  },
  {
    id: 'urea-foot-nella', ing: '우레아 10% 풋크림',
    short: '넬라 우레아 풋크림', feel: '굳은살·뒤꿈치 데일리',
    brief: '넬라 우레아 10% 풋크림',
    desc: '우레아 10% 풋크림 100ml. 더마비와 성분이 비슷하면서 용량이 커 굳은살·뒤꿈치에 넉넉히 발라도 부담이 적어요.',
    size: 100, su: 'ml',
    product: '넬라 우레아 10 풋크림, 1개, 100ml',
    price: 9410, url: 'https://link.coupang.com/a/jlylR0LyaO',
    acts: [], care: [], kit: []
  },
  {
    id: 'bio-oil', ing: '바이오오일 (튼살·보습)',
    head: '바이오오일',
    short: '바이오오일', feel: '붉은 튼살 마사지 오일',
    brief: '바이오오일 스킨케어 오일',
    desc: '붉은 튼살 마사지 오일. 비타민A·E와 식물성 오일로 보습하며 하루 2번 돌리듯 마사지하고, 임신 중엔 성분 확인부터.',
    size: 200, su: 'ml',
    product: '바이오오일 스킨케어 오일, 200ml, 1개',
    price: 28500, url: 'https://link.coupang.com/a/jlymJcT84O',
    webOnly: true,
    acts: [], care: [], kit: []
  },
  {
    id: 'stretch-cream', ing: '튼살크림 (세라마이드)',
    head: '튼살크림',
    short: '일리윤 튼살크림', feel: '흰 튼살 두껍게 보습',
    brief: '일리윤 튼살크림',
    desc: '세라마이드 튼살크림. 흰 튼살은 흔적을 옅게 하기보다 보습을 두껍게 유지하는 게 핵심이라, 하루 2번 넉넉히.',
    size: 330, su: 'ml',
    product: '일리윤 튼살크림, 330ml, 1개',
    price: 26300, url: 'https://link.coupang.com/a/jlyny6Tf7Q',
    webOnly: true,
    acts: [], care: [], kit: []
  },
  {
    id: 'caffeine-body', ing: '카페인·나이아신아마이드 바디로션',
    short: 'APLB 카페인 로션', feel: '셀룰라이트 마사지용',
    brief: 'APLB 카페인 바디로션',
    desc: '카페인·나이아신아마이드 로션. 허벅지·종아리 셀룰라이트 부위에 마사지하듯 발라 흡수를 돕고, 꾸준히 발라야 해요.',
    size: 300, su: 'ml',
    product: 'APLB 카페인 나이아신아마이드 바디로션, 1개, 300ml',
    price: 16240, url: 'https://link.coupang.com/a/jlyoC2Zv1o',
    webOnly: true,
    acts: [], care: [], kit: []
  },
  {
    id: 'tranexamic-body', ing: '트라넥삼산·나이아신아마이드 바디로션',
    short: 'APLB 트라넥삼산 로션', feel: '접힌 부위 착색 바디 케어',
    brief: 'APLB 트라넥삼산 로션',
    desc: '트라넥삼산·나이아신아마이드 로션. 겨드랑이·사타구니처럼 접히는 부위 착색에 바르고, 자극이 있으면 격일로.',
    size: 300, su: 'ml',
    product: 'APLB 트라넥삼산 나이아신아마이드 바디로션, 300ml, 1개',
    price: 20300, url: 'https://link.coupang.com/a/jlypFlc24y',
    webOnly: true,
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-10 바디 고민 5종 전용 2종 (땀·체취) ---- */
  {
    id: 'deo-stick', ing: '무향 미네랄 데오도란트 스틱',
    head: '데오도란트',
    short: '크리스탈 데오 스틱', feel: '겨드랑이 무향 데오도란트',
    brief: '크리스탈 데오도란트 스틱',
    desc: '무향 미네랄 데오도란트 스틱 40g. 씻고 완전히 말린 겨드랑이에 두세 번 굴려 바르고, 향·알루미늄 없이 냄새만 잡아요.',
    size: 40, su: 'g',
    product: '크리스탈 데오드란트 40g 무향 미니스틱, 1개',
    price: 6900, url: 'https://link.coupang.com/a/jm4ZbBNVi8',
    acts: [], care: [], kit: []
  },
  {
    id: 'body-wash-deo', ing: '데오리셋 바디워시',
    head: '데오 바디워시',
    short: '랩신 제로시스', feel: '땀·체취 씻어 내는 워시',
    brief: '랩신 제로시스 바디워시',
    desc: '땀·체취용 데오리셋 바디워시 500ml. 겨드랑이·가슴·발을 거품으로 씻고 1분 안에 헹구면 냄새 원인 균과 피지가 덜 남아요.',
    size: 500, su: 'ml',
    product: '랩신 제로시스 데오리셋 바디워시, 1개, 500ml',
    price: 10900, url: 'https://link.coupang.com/a/jm41DsaZwG',
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-10 헤어 고민 5종 전용 7종 + 기존 아르간 오일 1종 (열·윤기·컬러·엉킴·정전기) ---- */
  {
    id: 'heat-mist', ing: '히트 프로텍트 미스트',
    head: '히트 프로텍트 미스트',
    short: '토코보 히트 프루프', feel: '드라이·고데기 전 뿌리는 미스트',
    brief: '토코보 히트 프루프 미스트',
    desc: '아미노산·실리콘 히트 프로텍트 미스트 100ml. 젖은 모발에 뿌려 1~2분 말린 뒤 열기구를 쓰면 큐티클 손상이 덜해요.',
    size: 100, su: 'ml',
    product: '토코보 히트 프루프 헤어 미스트 02 마이 디폴트, 100ml, 1개',
    price: 10710, url: 'https://link.coupang.com/a/jm5VTEk7l6',
    vs: { 'heat-essence': "토코보는 드라이 전 뿌리는 가벼운 미스트, 미센트01은 젖은 끝에 펴 바르는 에센스입니다 — 고데기만 쓸 땐 미스트, 열기구를 자주 쓰면 에센스." },
    acts: [], care: [], kit: []
  },
  {
    id: 'heat-essence', ing: '열 보호 헤어 에센스',
    head: '열 보호 에센스',
    short: '미센트01 헤어에센스', feel: '열기구 전 소량 펴 바르는 에센스',
    brief: '미센트01 헤어에센스',
    desc: '열보호 표기 헤어 에센스 200ml. 고데기·드라이 전 모발에 소량 펴 바르고, 젖은 채로 열기구를 대지 않게 마른 뒤 쓰세요.',
    size: 200, su: 'ml',
    product: '미센트01 헤어에센스 헤어미스트 열보호 헤어케어 미용실전용제품, 1개, 200ml',
    price: 15500, url: 'https://link.coupang.com/a/jm5Xt1Mace',
    acts: [], care: [], kit: []
  },
  {
    id: 'silk-gloss-oil', ing: '실크 단백질 광택 오일',
    head: '실크 광택 오일',
    short: '실크테라피 오리지널', feel: '마른 끝에 윤기 한 펌프',
    brief: '실크테라피 오리지널 에센스',
    desc: '실크 단백질 광택 에센스 130ml. 마른 모발 끝에 1~2펌프만 발라 큐티클을 코팅하고, 칙칙한 겉면을 매끈하게 정돈해 윤기를 살려요.',
    size: 130, su: 'ml',
    product: '실크테라피 오리지널 헤어에센스, 130ml, 1개',
    price: 18900, url: 'https://link.coupang.com/a/jm5Y3iDaQC',
    oy: [{url: 'https://oy.run/IU4WrPZCg4kOfe', product: '실크테라피 에센스 150mL 챠미키티 대용량 에디션', price: 23900, size: 150, su: 'ml', gift: '', unit: 1593}],
    vs: { 'argan-oil': "실크테라피는 실크 단백질 코팅으로 광택이 오래가고, 하라즈 아르간은 가볍게 스며들어 끈적임이 적어요 — 중요한 날엔 실크, 매일 가볍게는 아르간." },
    acts: [], care: [], kit: []
  },
  {
    id: 'purple-shampoo', ing: '보색(퍼플) 샴푸',
    head: '퍼플 샴푸',
    short: '파놀라 노옐로우', feel: '노란기 잡는 보라색 샴푸',
    brief: '파놀라 노옐로우 샴푸',
    desc: '노옐로우 보색샴푸 1L. 보라 색소가 탈색모의 노란기를 중화하고, 3~5분 두었다 헹구되 매일보다 주 2~3회 일반 샴푸와 번갈아 쓰세요.',
    size: 1000, su: 'ml',
    product: '파놀라 노옐로우 보색샴푸, 1L, 1개',
    price: 16140, url: 'https://link.coupang.com/a/jm52Z2qebY',
    acts: [], care: [], kit: []
  },
  {
    id: 'color-treatment', ing: '컬러 케어 트리트먼트',
    head: '컬러 트리트먼트',
    short: '헤어플러스 컬러본드', feel: '염색모 색 유지 보색 트리트먼트',
    brief: '헤어플러스 컬러본드 트리트먼트',
    desc: '보라 피그먼트 컬러 트리트먼트 300ml. 염색·탈색모의 노란기를 중화하며 단백질로 채우고, 샴푸 후 2~3분 두었다 헹구세요.',
    size: 300, su: 'ml',
    product: '헤어플러스 컬러본드 보색 트리트먼트, 1개, 300ml',
    price: 15100, url: 'https://link.coupang.com/a/jm54rB7v7R',
    acts: [], care: [], kit: []
  },
  {
    id: 'detangle-mist', ing: '디탱글링 노워시 미스트',
    head: '디탱글링 미스트',
    short: '미쟝센 엉킴제로', feel: '젖은 머리 빗질 전에 뿌리기',
    brief: '미쟝센 엉킴제로 미스트',
    desc: '엉킴 해소 노워시 트리트먼트 미스트 150ml. 타월 드라이 후 엉킨 부위에 뿌리고 넓은 살 빗으로 끝부터 빗으면 끊어짐 없이 풀려요.',
    size: 150, su: 'ml',
    product: '미쟝센 퍼펙트 엉킴제로 노워시 트리트먼트 헤어에센스, 150ml, 1개',
    price: 7770, url: 'https://link.coupang.com/a/jm5500eI2e',
    vs: { 'leavein-treatment': "미쟝센 엉킴제로는 엉킨 부분에 뿌려 바로 빗질하는 데 특화, 실크테라피 노워시는 단백질·오일로 젖은 모발 전체를 코팅합니다 — 엉킴이 심하면 미쟝센, 손상모를 함께 보려면 실크테라피." },
    acts: [], care: [], kit: []
  },
  {
    id: 'leavein-treatment', ing: '노워시 트리트먼트 (단백질·오일)',
    head: '노워시 트리트먼트',
    short: '실크테라피 노워시', feel: '샴푸 뒤 뿌리고 마는 노워시',
    brief: '실크테라피 노워시 트리트먼트',
    desc: '젖은 모발에 뿌려 마는 노워시 트리트먼트 200ml. 단백질과 오일이 모발을 코팅해 엉킴·정전기를 줄이고 드라이 시간도 짧아져요.',
    size: 200, su: 'ml',
    product: '실크테라피 노워시 트리트먼트, 200ml, 1개',
    price: 17520, url: 'https://link.coupang.com/a/jm5ZMSFxQW',
    oy: [{url: 'https://oy.run/wzfJXgRexiZIpD', product: '실크테라피 실크노워시 트리트먼트 200ml', price: 24900, size: 200, su: 'ml', gift: '', unit: 1245}],
    acts: [], care: [], kit: []
  },
  {
    id: 'flyaway-stick', ing: '잔머리 픽서 스틱',
    head: '잔머리 픽서',
    short: '아임핑키 잔머리 스틱', feel: '마무리 잔머리 눌러 붙이기',
    brief: '아임핑키 잔머리 스틱',
    desc: '잔머리 픽서 스틱 왁스 20g. 마른 머리 잔머리에 쓱쓱 문질러 눌러 붙이고, 기름지지 않게 소량만 써야 떡지지 않아요.',
    size: 20, su: 'g',
    product: '아임핑키 잔머리 스틱 왁스, 20g, 1개',
    price: 12250, url: 'https://link.coupang.com/a/jm57jCBgui',
    vs: { 'anti-static-cream': "아임핑키 스틱은 들뜬 잔머리만 콕 찍어 고정하고, 실크테라피 크림은 정전기로 부스스한 겉면을 전체적으로 눌러 줍니다 — 몇 가닥만 뜨면 스틱, 하루 종일 부스스하면 크림." },
    acts: [], care: [], kit: []
  },
  {
    id: 'anti-static-cream', ing: '프리즈 컨트롤 헤어 크림',
    head: '프리즈 컨트롤 크림',
    short: '실크테라피 프리즈 크림', feel: '정전기·부스스함 눌러 주는 크림',
    brief: '실크테라피 프리즈 크림',
    desc: '정전기·부스스함용 헤어 크림 에센스. 마른 머리에 소량 펴 바르면 수분 밸런스를 맞춰 들뜬 잔머리와 겉면을 차분하게 정돈해요.',
    size: 300, su: 'ml',
    product: '실크테라피 프리즈 컨트롤 헤어 크림 에센스, 2개, 150ml',
    price: 38880, url: 'https://link.coupang.com/a/jm51r0CmKy',
    oy: [{url: 'https://oy.run/161F18LGe02V80', product: '실크테라피 프리즈컨트롤 헤어크림 150ml', price: 24000, size: 150, su: 'ml', gift: '', unit: 1600}],
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-10 두피 고민 4종 전용 8종 (기름·건조·탈모·열감) ---- */
  {
    id: 'tea-tree-shampoo', cmp: 'tea-tree', ing: '티트리 퓨리파잉 샴푸',
    head: '티트리 샴푸',
    short: '아로마티카 티트리 샴푸', feel: '지성·냄새 두피 매일 세정',
    brief: '아로마티카 티트리 샴푸',
    desc: '티트리 퓨리파잉 샴푸. 지성 두피의 피지·냄새를 매일 세정으로 잡고, 미온수로 1분 안에 헹궈 열과 냄새를 줄이세요.',
    size: 400, su: 'ml',
    product: '아로마티카 티트리 퓨리파잉 샴푸, 400ml, 1개',
    price: 14200, url: 'https://link.coupang.com/a/jmPyKARmoK',
    oy: [{url: 'https://oy.run/6KqrQxSTUIyjEP', product: '아로마티카 티트리 퓨리파잉 샴푸 400ml 더블/듀오 기획', price: 27900, size: 800, su: 'ml', sizeText: '400ml×2', gift: '', unit: 349}],
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-salt-scaler', ing: '씨솔트 두피 스케일러',
    head: '씨솔트 두피 스케일러',
    short: '닥터포헤어 씨솔트', feel: '샴푸 전 주 1~2회 각질·피지',
    brief: '닥터포헤어 씨솔트 스케일러',
    desc: '씨솔트 두피 스케일러. 샴푸 전 주 1~2회 두피에 문질러 각질·피지를 벗기고, 긁지 말고 손끝으로 원을 그리세요.',
    size: 250, su: 'g',
    product: '닥터포헤어 딥 클렌징 씨솔트 두피 스케일러, 250g, 1개',
    price: 16900, url: 'https://link.coupang.com/a/jmPwwJ3NJY',
    acts: [], care: [], kit: []
  },
  {
    id: 'cica-shampoo', ing: '약산성 시카 진정 샴푸',
    head: '시카 샴푸',
    short: '라운드랩 소나무 샴푸', feel: '건조·가려운 두피 순하게',
    brief: '라운드랩 소나무 샴푸',
    desc: '약산성 시카 샴푸. 건조하고 가려운 두피를 순하게 씻어 당김을 줄이고, 두피에 거품을 30초 두었다 헹구세요.',
    size: 400, su: 'ml',
    product: '라운드랩 소나무 진정 시카 샴푸, 1개, 400ml',
    price: 15900, url: 'https://link.coupang.com/a/jmPBlC1xcW',
    oy: [{url: 'https://oy.run/5EyFkj5ERV2lNX', product: '라운드랩 소나무 진정 시카 샴푸 400ml', price: 16900, size: 400, su: 'ml', gift: '', unit: 423}],
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-moist-ampoule', ing: '두피 보습 앰플',
    head: '두피 보습 앰플',
    short: '두피부 드라이 앰플', feel: '건조 두피 수분 잠금',
    brief: '두피부 드라이 앰플',
    desc: '두피 보습 드라이 앰플. 샴푸 후 물기를 살짝 뺀 두피에 뿌려 수분을 잠그고, 끈적임 없이 마무리되는 타입이에요.',
    size: 250, su: 'ml',
    product: '두피부 스칼프 모이스처라이징 드라이 앰플, 250ml, 1개',
    price: 23860, url: 'https://link.coupang.com/a/jmPD1yTmRU',
    acts: [], care: [], kit: []
  },
  {
    id: 'ryo-hairloss-shampoo', ing: '탈모증상완화 기능성 샴푸',
    head: '탈모 샴푸',
    short: '려 함빛 샴푸', feel: '기능성 샴푸 매일',
    brief: '려 함빛 샴푸',
    desc: '탈모증상완화 기능성 샴푸. 손상모 영양까지 겸해 매일 쓰기 좋고, 두피에 거품을 1~2분 두었다 미온수로 헹구세요.',
    size: 960, su: 'ml',
    product: '려 함빛 극손상 앤 영양 탈모증상완화 샴푸 플로럴 파우더리향, 480ml, 2개',
    price: 14610, url: 'https://link.coupang.com/a/jmPF6ZRN36',
    acts: [], care: [], kit: []
  },
  {
    id: 'laboh-tonic', ing: '두피강화 토닉세럼',
    head: '두피 토닉세럼',
    short: '라보에이치 토닉세럼', feel: '가르마·정수리 뿌리 케어',
    brief: '라보에이치 토닉세럼',
    desc: '두피강화 토닉세럼. 가르마·정수리 뿌리에 1~2ml씩 발라 두드리고, 드라이 전에 써서 흡수를 돕는 제품이에요.',
    size: 100, su: 'ml',
    product: '라보에이치 두피강화클리닉 토닉세럼, 100ml, 1개',
    price: 14900, url: 'https://link.coupang.com/a/jmPHHdthJY',
    oy: [{url: 'https://oy.run/Bm8fTvHGnZ9ynk', product: '라보에이치 두피강화클리닉 앰플토닉 100ml', price: 25000, size: 100, su: 'ml', gift: '', unit: 2500}],
    acts: [], care: [], kit: []
  },
  {
    id: 'cooling-scalp-mist', ing: '쿨링 두피 미스트',
    head: '쿨링 두피 미스트',
    short: '제이숲 쿨링 미스트', feel: '열 오를 때 수시로',
    brief: '제이숲 쿨링 두피 미스트',
    desc: '두피 쿨링 미스트. 열이 오르고 땀이 찰 때 두피에 수시로 뿌려 열감을 낮추고, 뿌린 뒤 손끝으로 가볍게 두드려요.',
    size: 200, su: 'ml',
    product: '제이숲 카밍 세라 두피 쿨링 미스트 헤어 스프레이, 200ml, 1개',
    price: 13860, url: 'https://link.coupang.com/a/jmPI4AQJ2q',
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-spa-tonic', ing: '헤드스파 진정 토닉',
    head: '진정 두피 토닉',
    short: '쿤달 두피 토닉', feel: '샴푸 뒤 붉은 두피 진정',
    brief: '쿤달 헤드스파 토닉',
    desc: '헤드스파 진정 토닉. 샴푸 뒤 붉어진 두피에 수분과 진정을 더하고, 뿌린 뒤 드라이로 시원하게 마무리하면 좋아요.',
    size: 100, su: 'ml',
    product: '쿤달 헤드 스파 앤 스칼프 케어 토닉, 100ml, 1개',
    price: 10900, url: 'https://link.coupang.com/a/jmPKngfbdQ',
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-10 머릿결 전용 8종 (푸석·손상모·반곱슬·가느다란 모발) ---- */
  {
    id: 'hair-mist', ing: '판테놀 노워시 수분 미스트',
    head: '판테놀 미스트',
    short: '미샤 데미지드 미스트', feel: '타월 드라이 뒤 뿌리는 수분 미스트',
    brief: '미샤 데미지드 헤어 미스트',
    desc: '판테놀 노워시 수분 미스트. 타월 드라이 뒤 모발에 뿌려 헹구지 않고 수분을 채우며, 끝이 뻣뻣한 날 여러 번 뿌려도 돼요.',
    size: 200, su: 'ml',
    product: '미샤 데미지드 헤어 테라피 미스트, 200ml, 1개',
    price: 5180, url: 'https://link.coupang.com/a/jmCNgZjoS4',
    acts: [], care: [], kit: []
  },
  {
    id: 'argan-oil', ing: '아르간 오일 헤어세럼',
    head: '아르간 오일',
    short: '하라즈 아르간 오일', feel: '끝부분에 1~2펌프 가볍게',
    brief: '하라즈 아르간 오일 세럼',
    desc: '아르간 오일 헤어 세럼. 모발 끝에 1~2펌프만 발라 윤기를 더하고, 뿌리까지 바르면 금방 무거워지니 끝부분만.',
    size: 100, su: 'ml',
    product: '하라즈 아르간 오일 헤어 세럼, 100ml, 1개',
    price: 5900, url: 'https://link.coupang.com/a/jmCN0riyFo',
    acts: [], care: [], kit: []
  },
  {
    id: 'unove-treatment', ing: '단백질·아미노산 트리트먼트',
    head: '단백질 트리트먼트',
    short: '어노브 딥 데미지 EX', feel: '끊어진 손상모 3~5분 집중 케어',
    brief: '어노브 딥 데미지 EX',
    desc: '단백질·아미노산 트리트먼트. 끊어진 손상모에 3~5분 두고 헹구면 결이 정돈되고, 매일보다 주 2~3회가 적당해요.',
    size: 320, su: 'ml',
    product: '어노브 딥 데미지 트리트먼트 EX 320ml, 1개',
    price: 17200, url: 'https://link.coupang.com/a/jmCLGaslrg',
    oy: [{url: 'https://oy.run/sNX1Rzg7E7jE3i', product: '어노브 딥 데미지 리페어 헤어 마스크 320ml 더블/듀오 기획', price: 29800, size: 640, su: 'ml', sizeText: '320ml×2', gift: '', unit: 466}],
    vs: { 'jsoop-pack': "어노브는 320ml 고농축으로 끊어진 끝 집중 케어, 제이숲은 1L 대용량으로 매일 두껍게 — 손상이 심한 끝엔 어노브, 매일 넉넉히엔 제이숲." },
    acts: [], care: [], kit: []
  },
  {
    id: 'jsoop-pack', ing: '케라틴 헤어팩(대용량)',
    head: '케라틴 헤어팩',
    short: '제이숲 케라틴 팩', feel: '매일 두껍게 바르는 1L 팩',
    brief: '제이숲 실크 케라틴 헤어팩',
    desc: '케라틴 헤어팩 1L 대용량. 매일 두껍게 발라도 부담이 없어 손상모가 심한 시기에 좋고, 3분 두고 헹구세요.',
    size: 1000, su: 'ml',
    product: '제이숲 실크 케라틴 헤어팩 트리트먼트 피오니향, 1L, 1개',
    price: 19920, url: 'https://link.coupang.com/a/jmCMy819I4',
    acts: [], care: [], kit: []
  },
  {
    id: 'miseenscene-serum', ing: '실리콘 스무딩 세럼',
    head: '실리콘 세럼',
    short: '미쟝센 퍼펙트 세럼', feel: '엉킨 끝을 코팅해 매끈하게',
    brief: '미쟝센 퍼펙트 세럼',
    desc: '실리콘 스무딩 세럼. 엉킨 끝을 코팅해 매끈하게 정리하고, 소량만 발라야 겉도는 느낌이 적어요.',
    size: 80, su: 'ml',
    product: '미쟝센 퍼펙트 오리지널 헤어 세럼, 80ml, 1개',
    price: 8480, url: 'https://link.coupang.com/a/jmCJsZgJTp',
    oy: [{url: 'https://oy.run/cldlH1wa3EihZ4', product: '미쟝센 퍼펙트 오리지널 세럼 110ml 더블기획', price: 18700, size: 220, su: 'ml', sizeText: '110ml×2', gift: '15ml + 헤어마스크 30ml', unit: 850}],
    vs: { 'camellia-oil': "미쟝센 세럼은 엉킨 끝을 코팅해 바로 매끈, 동백 오일은 가볍게 퍼져 부스스한 겉면에 — 엉킴이 심하면 세럼, 무게 없이 정전기만 잡으려면 동백." },
    acts: [], care: [], kit: []
  },
  {
    id: 'camellia-oil', ing: '동백 오일',
    head: '동백 오일',
    short: '제주바담 동백 오일', feel: '가볍게 퍼지는 식물성 오일',
    brief: '제주바담 동백 오일',
    desc: '동백 오일. 아르간보다 가볍게 퍼져 뻣뻣한 모발에 소량 발라도 부담이 적고, 끝부분에 1~2방울이면 충분해요.',
    size: 100, su: 'ml',
    product: '제주바담 동백 헤어오일, 1개, 100ml',
    price: 9720, url: 'https://link.coupang.com/a/jmCKT55dSK',
    acts: [], care: [], kit: []
  },
  {
    id: 'caffeine-shampoo', ing: '카페인 볼륨 샴푸',
    head: '카페인 샴푸',
    short: '힐링버드 볼륨 샴푸', feel: '뿌리를 세우는 1L 볼륨 샴푸',
    brief: '힐링버드 카페인 볼륨 샴푸',
    desc: '카페인·PDRN 볼륨 샴푸 1L. 뿌리를 세워 힘없는 모발에 볼륨을 주고, 두피에 거품을 1분 두었다 헹구면 더 개운해요.',
    size: 1000, su: 'ml',
    product: '힐링버드 카페인 PDRN 루트 볼륨 샴푸, 1개, 1L',
    price: 17900, url: 'https://link.coupang.com/a/jmCHGUSEGi',
    acts: [], care: [], kit: []
  },
  {
    id: 'root-essence', ing: '로즈마리 뿌리 에센스',
    head: '로즈마리 에센스',
    short: '아로마티카 루트 에센스', feel: '드라이 전 뿌리에 가볍게',
    brief: '아로마티카 로즈마리 루트 에센스',
    desc: '로즈마리 뿌리 에센스. 드라이 전 뿌리에 가볍게 발라 볼륨과 두피 컨디션을 챙기고, 끈적임 없이 마무리돼요.',
    size: 100, su: 'ml',
    product: '아로마티카 로즈마리 루트 인핸서 두피 에센스, 100ml, 1개',
    price: 11730, url: 'https://link.coupang.com/a/jmCIyQyVl6',
    oy: [{url: 'https://oy.run/8tNeNOj31cZkpd', product: '아로마티카 로즈마리 루트인핸서 100ml', price: 21000, size: 100, su: 'ml', gift: '', unit: 2100}],
    acts: [], care: [], kit: []
  }
,  {
    id: 'gel-cream', ing: '논코메도제닉 수딩 젤크림',
    head: '수딩 젤크림',
    short: '에스네이처 젤크림', feel: '오일 없이 가벼운 젤크림',
    brief: '에스네이처 수딩 젤크림',
    desc: '오일 없이 물처럼 퍼지는 젤크림. 피지·좁쌀 부위에도 모공을 막지 않고 수분 세럼 위에 얇게 덮기 좋아요.',
    size: 80, su: 'ml',
    product: '에스네이처 아쿠아 오아시스 수분 젤크림, 1개, 80ml',
    price: 17700, url: 'https://link.coupang.com/a/jmXz4EwJ76',
    acts: [], care: [], kit: []
  },
  {
    id: 'azulene', ing: '아줄렌 진정 앰플',
    short: '마몽드 아줄렌 앰플', feel: '열감 내리는 수분 진정 앰플',
    brief: '마몽드 아줄렌 앰플',
    desc: '아줄렌에 병풀·판테놀을 더한 물 같은 진정 앰플. 붉은기·열감이 올라올 때 부담 없이 수분을 채우는 편이에요.',
    size: 50, su: 'ml',
    product: '마몽드 카밍 샷 아줄렌 흔적 수분앰플, 50ml, 1개',
    price: 16500, url: 'https://link.coupang.com/a/jmXylenw0y',
    oy: [{url: 'https://oy.run/MMJtFYCDsWYvV9', product: '마몽드 카밍 샷 아줄렌 흔적 수분앰플 50ml 기획', price: 24000, size: 50, su: 'ml', gift: ''}],

    acts: [], care: [], kit: []
  },
  {
    id: 'soothing', ing: '무향 저자극 진정 크림',
    head: '진정 크림',
    short: '에스트라 수딩크림', feel: '향료 없는 수딩 크림',
    brief: '에스트라 수딩크림',
    desc: '향료 없이 만든 저자극 수딩 크림. 세라마이드·판테놀로 붉고 예민한 날에도 얇게 바르기 좋아요.',
    size: 80, su: 'ml',
    product: '에스트라 아토베리어 365 하이드로 수딩크림, 1개, 80ml',
    price: 20340, url: 'https://link.coupang.com/a/jmXB06YFtA',
    oy: [{url: 'https://oy.run/UTHyWmdfpdBgHe', product: '에스트라 아토베리어365 하이드로 수딩크림 80ml 기획(+10ml+클렌징폼 30g)', price: 29700, size: 90, su: 'ml', gift: '수딩크림 10ml + 클렌징폼 30g'}],

    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-11 테무(Temu) 제휴 — 스테인리스 괄사 마사지기 (눈가·얼굴·전신) ----
     쿠팡·네이버와 달리 상품 주소가 제휴 단축링크 하나뿐이라 `market: 'temu'`로 구분합니다.
     테무 가격은 쿠폰·지역·앱/웹에 따라 달라져 고정값을 적지 않습니다(가격 표기 없음). */
  {
    id: 'gua-sha', ing: '스테인리스 괄사 마사지기', market: 'temu', tool: true,
    head: '스테인리스 괄사',
    short: '스테인리스 괄사', feel: '눈가·얼굴·바디 마사지 도구',
    brief: 'NILIYA 스테인리스 괄사',
    desc: '스테인리스 물고기형 괄사 하나로 눈가·턱선·허벅지를 쓸어 붓기와 결을 정리해요. 크림이나 오일을 바른 뒤 가볍게, 피부가 붉거나 따가우면 그날은 건너뛰세요.',
    product: 'NILIYA 스테인리스 물고기형 괄사 보드, 1개 (눈가·얼굴·전신)',
    price: 5414, sizeText: '1개',
    code: 'rfa068198',
    url: 'https://temu.to/k/gyofyvykubo',
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-12 이너뷰티(먹는 영양제) 대표 상품 — 쿠팡 파트너스 · 올리브영 큐레이터 실발급 ----
     가격·구성은 2026-12-12 발급 화면에서 확인한 값입니다. 건강기능식품은 치료가 아니며
     식후 복용·과다 복용 주의 문구는 결과 카드에 그대로 둡니다. */
  {
    id: 'zinc-bio', ing: '아연 15mg', inner: true,
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fsolaray-bio-zinc-15-mg-100-vegcaps%2F23606&partnerpropertyid=9292943', product: 'Solaray, Bio Zinc, 15 mg, 100 VegCaps', price: 6789, pk: 100, pu: '캡슐', ship: '₩40,000 이상 무료배송' },
    short: '아연 15mg 100캡슐', feel: '단일 아연 · 1일 1캡슐',
    brief: 'Solaray 아연 15mg',
    good: '아연 15mg 한 알 · 1일 1캡슐 · 100일분',
    desc: '아연만 담은 단일 제품이에요. 상한(35mg)까지 여유가 있어 아연을 처음 시작할 때 부담이 적고, 1일 1캡슐이라 다른 영양제와 겹치기 쉬워요.',
    product: 'Solaray Bio Zinc 15mg 베지캡슐, 100정, 1개',
    price: 13320, pk: 100, pu: '캡슐',
    url: 'https://link.coupang.com/a/joO735cC6K',
    acts: [], care: [], kit: []
  },
  {
    id: 'b5-jarrow', ing: '판토텐산(B5) 500mg', inner: true,
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fjarrow-formulas-pantothenic-acid-b5-100-veggie-caps%2F276&partnerpropertyid=9292943', product: 'Jarrow Formulas, Pantothenic Acid B5, 500 mg, 100 Veggie Caps', price: 19427, pk: 100, pu: '정', ship: '₩40,000 이상 무료배송' },
    short: '판토텐산 500mg 100정', feel: 'B5 단일 · 1일 1정',
    brief: '재로우 판토텐산 B5',
    good: '판토텐산(B5) 500mg 단일 · 1일 1정 · 100일분',
    desc: '비타민B5(판토텐산)만 담은 단일 제품이에요. 피지·장벽 관리용으로 B5만 따로 챙기고 싶을 때, 다른 B군과 함량이 겹치지 않게 먹기 좋아요. 다만 고용량 B5가 여드름을 개선한다는 근거는 아직 제한적이에요.',
    product: '재로우 판토텐산 B5 500mg 캡슐, 100정, 1개',
    price: 19160, pk: 100, pu: '정',
    url: 'https://link.coupang.com/a/joO9x3iCHc',
    acts: [], care: [], kit: []
  },
  {
    id: 'gluta-lipo', ing: '리포좀 글루타치온 600mg', inner: true,
    short: '글루타치온 600mg 60정', feel: '리포좀 · 1일 1정',
    brief: '리포좀 글루타치온 600mg',
    good: '리포좀 글루타치온 600mg · 1일 1정 · 60일분',
    desc: '리포좀 형태로 감싼 글루타치온 600mg을 한 정에 담았어요. 2개월 치라 꾸준히 먹어 보기 좋고, 비타민C와 함께 먹는 조합으로 많이 씁니다. 다만 먹는 글루타치온은 흡수율과 임상 결과가 엇갈려 보조로 보는 게 안전해요.',
    product: '글루타치온 정 리포좀 600mg x 60정, 1개',
    price: 21900, pk: 60, pu: '정',
    url: 'https://link.coupang.com/a/joPqHXRkpE',
    acts: [], care: [], kit: []
  },
  {
    id: 'vitc-koryo', ing: '비타민C 1,000mg', inner: true,
    short: '비타민C 1000 40병', feel: '한 병에 1,000mg · 40일분',
    brief: '고려은단 비타민C 1000',
    good: '비타민C 1,000mg 한 병 · 40일분 · 물 없이 마시는 액상',
    desc: '100ml 한 병에 비타민C 1,000mg이 든 액상형이에요. 정으로 삼키기 어려울 때 물 없이 마실 수 있고, 40병이라 하루 한 병씩 40일 분이에요.',
    product: '고려은단 비타민C 1000 플러스, 100ml, 40개',
    price: 18400, pk: 40, pu: '병',
    url: 'https://link.coupang.com/a/joOOKvk6s8',
    acts: [], care: [], kit: []
  },
  {
    id: 'vitc-sola-oy', ing: '비타민C 젤리 스틱', inner: true,
    head: '비타민C',
    short: '비타민C 젤리스틱 10포', feel: '젤리 · 10포(10일분)',
    brief: '고려은단 쏠라C 젤리스틱',
    good: '젤리 스틱 10포 · 물 없이 한 포 · 10일분',
    desc: '올리브영에서만 파는 고려은단 젤리 스틱이에요. 10포라 여행·출장에 챙기기 좋고, 가볍게 비타민C를 시작할 때 부담이 적어요.',
    product: '고려은단 최고심 비타민C 쏠라C 젤리스틱 10포 (10일분)',
    price: 9900, pk: 10, pu: '포',
    oy: [{ url: 'https://oy.run/jUO0UjC3e58SUn', product: '고려은단 최고심 비타민C 쏠라C 젤리스틱 10포 (10일분)', price: 9900, pk: 10, pu: '포', gift: '' }],
    acts: [], care: [], kit: []
  },
  {
    id: 'ceramide-phyto', ing: '피토세라마이드 350mg', inner: true,
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fsports-research-phytoceramides-mini-gels-350-mg-30-softgels%2F72052&partnerpropertyid=9292943', product: 'Sports Research, Phytoceramides Mini-Gels, 350 mg, 30 Softgels', price: 29406, pk: 30, pu: '정', ship: '₩40,000 이상 무료배송' },
    short: '피토세라마이드 30정', feel: '식물성 세라마이드 · 1일 1정',
    brief: '스포츠리서치 피토세라마이드',
    good: '식물성(피토)세라마이드 350mg · 1일 1정 · 30일분',
    desc: '밀·쌀에서 뽑은 식물성 세라마이드를 350mg 담았어요. 먹는 보습은 바르는 보습을 대신하지 못하니, 크림을 먼저 늘린 뒤 보조로 쓰는 쪽이 좋아요.',
    product: '스포츠리서치 피토세라마이드 스킨 하이드레이션 350mg 소프트젤, 30정, 1개',
    price: 30060, pk: 30, pu: '정',
    url: 'https://link.coupang.com/a/joPbibeGt2',
    acts: [], care: [], kit: []
  },
  {
    id: 'ha-nutricost', ing: '히알루론산 100mg', inner: true,
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fnutricost-hyaluronic-acid-100-mg-120-capsules%2F128923&partnerpropertyid=9292943', product: 'Nutricost, Hyaluronic Acid, 100 mg, 120 Capsules', price: 16443, pk: 120, pu: '정', ship: '₩40,000 이상 무료배송' },
    short: '히알루론산 100mg 120정', feel: '저분자 · 1일 1정',
    brief: '뉴트리코스트 히알루론산',
    good: '히알루론산 100mg · 1일 1정 · 120일분',
    desc: '히알루론산 100mg을 한 정에 담아 4개월 치로 구성했어요. 물을 충분히 마시는 것과 함께 챙길 때 의미가 있고, 1일 1정이라 먹는 순서를 만들기 쉬워요.',
    product: '뉴트리코스트 히알루론산 100mg 캡슐, 120정, 1개',
    price: 17940, pk: 120, pu: '정',
    url: 'https://link.coupang.com/a/joPcQYarlY',
    acts: [], care: [], kit: []
  },
  {
    id: 'collagen-everfit-oy', ing: '저분자 콜라겐 + 비타민C', inner: true,
    head: '저분자 콜라겐',
    short: '에버핏 콜라겐 60포 2통', feel: '저분자 콜라겐+비오틴+C · 120일분',
    brief: '에버핏 저분자 콜라겐',
    good: '저분자 콜라겐에 비오틴·비타민C까지 한 포 · 120일분',
    desc: '저분자 콜라겐에 비오틴과 비타민C를 함께 담은 스틱형이에요. 콜라겐 합성에는 비타민C가 필요해서 따로 챙길 품목이 줄고, 60포 2통이면 4개월분이에요. 비오틴이 들어 있으니 다른 비오틴 제품과 겹치지 않게 확인하세요.',
    product: '에버핏 저분자 콜라겐 비오틴 비타민C 60포 2통 (4개월분)',
    price: 31900, pk: 120, pu: '포',
    oy: [{ url: 'https://oy.run/vs5plSt6aTyUti', product: '에버핏 저분자 콜라겐 비오틴 비타민C 60포 2통 (4개월분)', price: 31900, pk: 120, pu: '포', gift: '' }],
    acts: [], care: [], kit: []
  },
  {
    id: 'omega3-kirkland', ing: '오메가3 rTG', inner: true,
    head: '오메가3',
    short: '커클랜드 오메가3 180정', feel: 'rTG 오메가3 · 1일 1캡슐',
    brief: '커클랜드 오메가3',
    good: 'rTG 오메가3 대용량 180정 · 1일 1캡슐 · 180일분',
    desc: 'EPA·DHA를 rTG 형태로 담은 180정 대용량이에요. 아연과 함께 챙기는 조합으로 많이 먹고, 혈전약을 먹는다면 의사와 먼저 상의하세요.',
    product: '커클랜드 시그니춰 슈퍼 오메가3 rTG 대용량, 180정, 1개',
    price: 28240, pk: 180, pu: '캡슐',
    url: 'https://link.coupang.com/a/joQJdrHPie',
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-24 이너뷰티 검증 보강 — iHerb 제휴(Impact) 4종 ----
     kr.iherb.com 원화 1회 구매가 · 용량 · 1회(1캡슐·1정)당 단가는 2026-12-24에 상품 페이지에서 확인했습니다.
     같은 상품의 www.iherb.com(달러) 페이지도 함께 확인해 링크(`u=`)가 실제로 열리는 상품입니다.
     (CollagenUP 64903 · Gold C 240캡슐 61865 · Sunflower Vitamin E 90정 76864 · Sports Research Omega-3 120캡슐 109322) */
  {
    id: 'collagen-cgn', ing: '저분자 콜라겐 + 비타민C', inner: true,
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fcalifornia-gold-nutrition-collagenup-hydrolyzed-marine-collagen-peptides-with-hyaluronic-acid-unflavored-7-26-oz-206-g%2F64903&partnerpropertyid=9292943', product: 'California Gold Nutrition, CollagenUP, Hydrolyzed Marine Collagen Peptides with Hyaluronic Acid, Unflavored, 7.26 oz (206 g)', price: 23878, pk: 41, pu: '회', ship: '₩40,000 이상 무료배송' },
    head: '저분자 콜라겐',
    short: 'CGN 콜라겐UP 206g 41회분', feel: '저분자 해양 콜라겐 5g · 1일 1스쿱',
    brief: 'CGN 콜라겐UP',
    good: '저분자 콜라겐 5g + 히알루론산 60mg + 비타민C 90mg · 1일 1스쿱 · 41일분',
    desc: '1스쿱(5g)에 저분자 해양 콜라겐 펩타이드 5g, 히알루론산 60mg, 비타민C 90mg이 들어 있어요. 비오틴은 넣지 않았고, 물이나 음료에 타서 하루 한 번 드시면 돼요.',
    product: 'California Gold Nutrition CollagenUP 저분자 해양 콜라겐 펩타이드 206g',
    price: 23878, pk: 41, pu: '회',
    acts: [], care: [], kit: []
  },
  {
    id: 'vitc-cgn', ing: '비타민C 1,000mg', inner: true,
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fcalifornia-gold-nutrition-gold-c-usp-grade-vitamin-c-1-000-mg-240-veggie-capsules%2F61865&partnerpropertyid=9292943', product: 'California Gold Nutrition, Gold C, USP Grade Vitamin C, 1,000 mg, 240 Veggie Capsules', price: 21082, pk: 240, pu: '캡슐', ship: '₩40,000 이상 무료배송' },
    head: '비타민C',
    short: 'Gold C 1,000mg 240캡슐', feel: 'USP 등급 비타민C · 1일 1캡슐',
    brief: 'CGN 골드C 1,000mg',
    good: '비타민C 1,000mg 한 캡슐 · 1일 1캡슐 · 240일분',
    desc: 'USP 등급 비타민C(아스코르브산) 1,000mg을 한 캡슐에 담았어요. 하루 한 캡슐로 8개월 치라 1일 비용이 가장 싼 편이고, 액상·젤리 대신 알약을 선호할 때 좋아요.',
    product: 'California Gold Nutrition Gold C 비타민C 1,000mg 240 베지캡슐',
    price: 21082, pk: 240, pu: '캡슐',
    acts: [], care: [], kit: []
  },
  {
    id: 'vitae-cgn', ing: '비타민E 400 IU', inner: true,
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fcalifornia-gold-nutrition-sunflower-vitamin-e-with-mixed-tocopherols-400-iu-90-veggie-softgels%2F76864&partnerpropertyid=9292943', product: 'California Gold Nutrition, Sunflower Vitamin E with Mixed Tocopherols, 400 IU, 90 Veggie Softgels', price: 27049, pk: 90, pu: '정', ship: '₩40,000 이상 무료배송' },
    head: '비타민E',
    short: '비타민E 400IU 90정', feel: '해바라기 유래 천연 비타민E · 1일 1정',
    brief: 'CGN 해바라기 비타민E',
    good: '천연 비타민E 400IU + 혼합 토코페롤 · 1일 1정 · 90일분',
    desc: '해바라기에서 얻은 천연 비타민E(d-알파 토코페롤) 400IU에 혼합 토코페롤을 더했어요. 지용성이라 식사와 함께 하루 한 정만 드시면 돼요.',
    product: 'California Gold Nutrition 해바라기 비타민E 400IU 90 소프트젤',
    price: 27049, pk: 90, pu: '정',
    acts: [], care: [], kit: []
  },
  {
    id: 'omega3-sr', ing: '오메가3 rTG 1,055mg', inner: true,
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fsports-research-omega-3-fish-oil-triple-strength-120-softgels%2F109322&partnerpropertyid=9292943', product: 'Sports Research, Omega-3 Fish Oil, Triple Strength, 120 Softgels', price: 50577, pk: 120, pu: '캡슐', ship: '₩40,000 이상 무료배송' },
    head: '오메가3',
    short: '스포츠리서치 오메가3 120캡슐', feel: 'rTG 오메가3 1,055mg · 1일 1캡슐',
    brief: '스포츠리서치 트리플 오메가3',
    good: 'EPA 690mg + DHA 310mg · rTG · 1일 1캡슐 · 120일분',
    desc: '한 캡슐에 EPA 690mg·DHA 310mg(오메가3 총 1,055mg)을 rTG 형태로 담았어요. 120캡슐이라 하루 한 캡슐로 4개월 치고, 혈전약을 먹는다면 의사와 먼저 상의하세요.',
    product: 'Sports Research 트리플 스트렝스 오메가3 120 소프트젤',
    price: 50577, pk: 120, pu: '캡슐',
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-12 뷰티 디바이스·도구 — 쿠팡 파트너스 · 올리브영 큐레이터 실발급 ---- */
  {
    id: 'gua-sha-face', ing: '얼굴 괄사', tool: true,
    head: '얼굴 괄사',
    short: '얼굴 괄사', feel: '턱선·볼 라인용 작은 괄사',
    brief: '브링백 얼굴 괄사',
    good: '작은 곡선 날 · 얼굴 라인 3~5분 · 1개',
    desc: '턱선과 볼 라인에 맞춘 작은 괄사예요. 크림·오일을 바른 뒤 귀밑 방향으로만 짧게 쓸고, 여드름·상처 부위는 피하세요.',
    product: '브링백 얼굴 괄사 마사지기 림프 브이라인 리프팅, 1개, 로즈골드',
    price: 5210, pk: 1, pu: '개',
    url: 'https://link.coupang.com/a/joO3gMqU7E',
    acts: [], care: [], kit: []
  },
  {
    id: 'gua-sha-face-oy', ing: '얼굴 괄사 (모양 선택)', tool: true,
    head: '얼굴 괄사',
    short: '필리밀리 괄사', feel: '눈가·볼 모양 골라 담기',
    brief: '필리밀리 괄사',
    good: '눈가·볼 모양을 골라 담는 괄사 · 1개',
    desc: '올리브영에서 눈가·볼·턱선 모양 중 하나를 골라 담는 괄사예요. 부위별로 모양이 달라 손이 가는 곳에 맞춰 고를 수 있어요.',
    product: '필리밀리 괄사 골라담기 택1',
    price: 7200, pk: 1, pu: '개',
    oy: [{ url: 'https://oy.run/LMnYCybdGK2Mpg', product: '필리밀리 괄사 골라담기 택1', price: 7200, pk: 1, pu: '개', gift: '' }],
    acts: [], care: [], kit: []
  },
  {
    id: 'gua-sha-body', ing: '바디 괄사', tool: true,
    head: '바디 괄사',
    short: '바디 괄사 2개', feel: '전신·허벅지용 큰 괄사',
    brief: '리빙빈 바디 괄사',
    good: '전신용 큰 날 · 2개 세트 · 1개당 2,745원',
    desc: '허벅지·팔처럼 넓은 부위를 쓸기 좋은 큰 괄사 2개 세트예요. 오일을 바르고 림프 방향으로만 부드럽게, 멍이 잘 드는 편이면 약하게 하세요.',
    product: '리빙빈 전신 경락 바디 페이스 괄사, 2개, 크림화이트',
    price: 5490, pk: 2, pu: '개',
    url: 'https://link.coupang.com/a/joO36nK41A',
    acts: [], care: [], kit: []
  },
  {
    id: 'gua-sha-body-oy', ing: '바디 괄사 (손 모양)', tool: true,
    head: '바디 괄사',
    short: 'SNPE 도깨비손', feel: '손 모양 지압 괄사',
    brief: 'SNPE 도깨비손',
    good: '손 모양 돌기로 지압까지 · 림프 마사지',
    desc: '손 모양 돌기가 달린 지압형 괄사예요. 넓게 쓸어내리는 괄사와 달리 눌러 주는 느낌이 있어 승모근·종아리에 쓰기 좋아요.',
    product: 'SNPE 도깨비손 림프 지압 괄사 마사지기',
    price: 55800, pk: 1, pu: '개',
    oy: [{ url: 'https://oy.run/lgdsyJgC78OIbS', product: 'SNPE 도깨비손 림프 지압 괄사 마사지기', price: 55800, pk: 1, pu: '개', gift: '' }],
    acts: [], care: [], kit: []
  },
  {
    id: 'cooling-roller', ing: '아이스 롤러', tool: true,
    head: '아이스 롤러',
    short: '아이스 페이스롤러', feel: '스테인리스 냉찜질 롤러',
    brief: '이티앤코 아이스 롤러',
    good: '스테인리스 헤드 · 냉동실 보관 뒤 5~10분',
    desc: '스테인리스 헤드를 냉동실에 두고 쓰는 아이스 롤러예요. 얼굴 전체를 굴려 열감을 잠시 가라앉히고, 한 자리에 오래 대지 마세요.',
    product: '이티앤코 304 스테인리스 아이스 페이스롤러, 블랙, 1개',
    price: 7900, pk: 1, pu: '개',
    url: 'https://link.coupang.com/a/joO5Bdj2n6',
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-brush-shop', ing: '두피 브러시', tool: true,
    head: '두피 브러시',
    short: '두피 샴푸 브러쉬', feel: '실리콘 돌기 · 샴푸 마사지',
    brief: '닥터포헤어 샴푸 브러쉬',
    good: '말랑한 실리콘 돌기 · 샴푸할 때 1분 · 1개',
    desc: '샴푸 거품 위에서 두피를 원을 그리듯 눌러 주는 실리콘 브러시예요. 손톱보다 고르게 세정되고, 두피 상처·뾰루지가 있으면 쓰지 마세요.',
    product: '닥터포헤어 두피모공 각질 딥클렌징 스칼프 엑스폴리에이티 샴푸 브러쉬, 1개',
    price: 10900, pk: 1, pu: '개',
    url: 'https://link.coupang.com/a/joO1pksjoi',
    oy: [{ url: 'https://oy.run/2FwRb8FsWErNAB', product: '닥터포헤어 스칼프 엑스폴리에이터 샴푸 브러쉬', price: 11300, pk: 1, pu: '개', gift: '' }],
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-22 토너 추천 가이드 — 피부 상태별 토너 15종 ----
     수분·진정·장벽·지성·각질 5개 상태마다 3제품. 쿠팡 파트너스 링크가 있는 제품(독도 토너·폴라초이스 BHA·
     이니스프리 PHA·디오디너리 AHA·이니스프리 비자 BHA)은 기존 파트너스 링크를 그대로 쓰고, 새 제품은 올리브영·
     공식몰의 실제 상품 페이지(2026-12-22 확인)를 `oy` 로 넣었습니다(파트너스 단축링크 없음 — 일반 상품 URL).
     `cmp` = 상태별 3제품 비교 카드 키(COMPARE). `effect`/`feel` = 기대 효과 · 체감·주의 한 줄(2026-12-22 사용자 요청). */
  {
    id: 'toner-dokdo', cmp: 'toner-hydration', ing: '부틸렌글라이콜 수분 토너',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fround-lab-1025-dokdo-toner-16-9-fl-oz-500-ml%2F144755&partnerpropertyid=9292943', product: 'Round Lab, 1025 Dokdo Toner, 500 ml', price: 30850, size: 500, su: 'ml', ship: '₩40,000 이상 무료배송' },
    head: '수분 토너',
    short: '라운드랩 독도 토너', feel: '부틸렌글라이콜·글리세린 산뜻 수분',
    brief: '라운드랩 1025 독도 토너',
    desc: '산뜻하게 스며드는 수분 토너예요. 효과: 부틸렌글라이콜·글리세린이 물을 끌어당겨 세안 직후 증발을 막아요. 체감: 지성·수부지도 부담 없이 레이어링하기 좋고, 건조가 심하면 위에 보습 크림으로 덮어 주세요.',
    size: 500, su: 'ml',
    product: '라운드랩 독도 토너, 500ml, 1개',
    price: 12300, url: 'https://link.coupang.com/a/jjcv8IFoXc',
    oy: [{ url: 'https://oy.run/KgNRi0t13p7TBH', product: '라운드랩 1025 독도 토너 500ml 어워즈 한정기획(+토너 200ml+드롭세럼 20ml)', price: 28900, size: 700, su: 'ml', gift: '토너 200ml + 드롭세럼 20ml' }],
    effect: '세안 후 수분을 채워 속건조·당김을 덜어요',
    feelPoint: '지성·수부지도 부담 없이 레이어링 · 건조가 심하면 위에 크림으로 덮기',
    acts: ['toner-hydration'], care: [], kit: []
  },
  {
    id: 'toner-torriden-ha', cmp: 'toner-hydration', ing: '히알루론산 수분 토너',
    head: '수분 토너',
    short: '토리든 다이브인 토너', feel: '저분자 히알루론산 5종 · 400ml 기획',
    brief: '토리든 다이브인 저분자 히알루론산 토너',
    desc: '저분자 히알루론산 5종(전성분 9~13번째)과 판테놀·엑토인을 담은 수분 토너예요. 효과: 세안 직후 속건조를 채워요. 체감: 끈적임 적은 워터 토너라 수부지·지성도 레이어링하기 편해요.',
    size: 400, su: 'ml',
    product: '토리든 다이브인 저분자 히알루론산 토너 300ml 기획 (+100ml)',
    price: 21000,
    oy: [{ url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000258293', product: '토리든 다이브인 저분자 히알루론산 토너 300ml 기획 (+100ml)', price: 21000, size: 400, su: 'ml', gift: '100ml 증정' }],
    effect: '저분자 히알루론산 5종으로 세안 직후 속건조를 채워요',
    feelPoint: '끈적임 적어 수부지·지성 레이어링에 편해요 · 건조한 날엔 2~3회 겹쳐 바르기',
    acts: ['toner-hydration'], care: [], kit: []
  },
  {
    id: 'toner-bringgreen-hyd', cmp: 'toner-hydration', ing: '대나무 히알루론산 수분 토너',
    head: '수분 토너',
    short: '브링그린 대나무 토너', feel: '판테놀·베타글루칸 · 500ml',
    brief: '브링그린 대나무 히알루 수분 토너',
    desc: '왕대수액·소듐하이알루로네이트·베타-글루칸·판테놀을 담은 수분 토너예요. 효과: 수분을 잡고 약한 붉은기를 함께 달래요. 체감: 물처럼 가벼워 2~3번 레이어링하기 좋아요.',
    size: 500, su: 'ml',
    product: '브링그린 대나무 히알루 수분 토너 500ml',
    price: 27000,
    oy: [{ url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000188048', product: '브링그린 대나무 히알루 수분 토너 500ml', price: 27000, size: 500, su: 'ml', gift: '' }],
    effect: '판테놀·베타글루칸이 수분을 잡고 약한 붉은기를 함께 달래요',
    feelPoint: '물처럼 가벼워 2~3번 레이어링하기 좋아요 · 향료·에탄올 없음',
    acts: ['toner-hydration'], care: [], kit: []
  },
  {
    id: 'toner-anua-heartleaf', cmp: 'toner-soothing', ing: '어성초 진정 수분 토너',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fanua-heartleaf-77-soothing-toner-8-45-fl-oz-250-ml%2F154842&partnerpropertyid=9292943', product: 'Anua, Heartleaf 77% Soothing Toner, 250 ml', price: 22438, size: 250, su: 'ml', ship: '₩40,000 이상 무료배송' },
    head: '진정 토너',
    short: '아누아 어성초 77 토너', feel: '어성초수 77% · 350ml',
    brief: '아누아 어성초 77 히알루론산 수분 진정 토너',
    desc: '약모밀(어성초)꽃/잎/줄기수가 77%로 전성분 1번째예요. 효과: 어성초 77%가 열감·붉은기를 가라앉히고 약산성 pH로 피부 결을 정돈해요. 체감: 끈적임 없이 가벼워 수부지·지성도 부담 없어요 — 어성초에 알레르기가 있으면 패치 테스트부터.',
    size: 350, su: 'ml',
    product: '아누아 어성초 77 히알루론산 수분 진정 토너 350ml',
    price: 22800,
    oy: [{ url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000252696', product: '아누아 어성초 77 히알루론산 수분 진정 토너 350ml', price: 22800, size: 350, su: 'ml', gift: '' }],
    effect: '어성초 77%가 열감·붉은기를 가라앉히고 약산성 pH로 결을 정돈해요',
    feelPoint: '끈적임 없이 가벼워 수부지·지성도 부담 없어요 · 어성초 알레르기가 있으면 패치 테스트',
    acts: ['toner-soothing'], care: [], kit: []
  },
  {
    id: 'toner-numbuzin-toner', cmp: 'toner-soothing', ing: '어성초·병풀·감초 진정 토너',
    head: '진정 토너',
    short: '넘버즈인 1번 청초토너', feel: '약모밀·병풀·감초 추출물 · 300ml',
    brief: '넘버즈인 1번 진정 맑게담은 청초토너',
    desc: '약모밀(어성초)·병풀·감초뿌리 추출물을 한 번에 담은 진정 토너예요. 효과: 붉은기와 열감을 진정하고 피부를 맑게 정돈해요. 체감: 산뜻해 수부지·트러블 피부 데일리로 좋아요.',
    size: 300, su: 'ml',
    product: '넘버즈인 1번 진정 맑게담은 청초토너 300ml 기획 (+1번 패드 10매 증정)',
    price: 16900,
    oy: [{ url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000177757', product: '넘버즈인 1번 진정 맑게담은 청초토너 300ml 기획 (+1번 패드 10매 증정)', price: 16900, size: 300, su: 'ml', gift: '1번 패드 10매' }],
    effect: '약모밀·병풀·감초 추출물이 붉은기와 열감을 진정하고 피부를 맑게 정돈해요',
    feelPoint: '도톰하지 않고 산뜻해 수부지·트러블 피부 데일리로 좋아요 · 향료·에탄올 없음',
    acts: ['toner-soothing'], care: [], kit: []
  },
  {
    id: 'toner-skin1004-centella', cmp: 'toner-soothing', ing: '병풀·나이아신 토닝 토너',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fskin1004-madagascar-centella-toning-toner-7-1-fl-oz-210-ml%2F108346&partnerpropertyid=9292943', product: 'SKIN1004, Madagascar Centella Toning Toner, 210 ml', price: 20495, size: 210, su: 'ml', ship: '₩40,000 이상 무료배송' },
    head: '진정·토닝 토너',
    short: '스킨1004 센텔라 토닝토너', feel: '병풀추출물 3번째 · 210ml',
    brief: '스킨1004 마다가스카르 센텔라 토닝토너',
    desc: '병풀추출물 3번째, 나이아신아마이드 5번째의 토닝 토너(미백·주름 2중 기능성)예요. 효과: 병풀추출물이 붉은기를 달래고 나이아신아마이드·약한 PHA가 칙칙한 톤을 정돈해요. 체감: 묽은 물 토너로 무향·무에탄올이라 매일 닦기 편해요.',
    size: 210, su: 'ml',
    product: '스킨1004 마다가스카르 센텔라 토닝토너 210ml',
    price: 17850,
    oy: [{ url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000161571', product: '스킨1004 마다가스카르 센텔라 토닝토너 210ml', price: 17850, size: 210, su: 'ml', gift: '' }],
    effect: '병풀추출물이 붉은기를 달래고 나이아신아마이드·PHA가 칙칙한 톤을 정돈해요',
    feelPoint: '묽은 물 토너로 무향·무에탄올 — PHA가 아주 약해 매일 닦기 편해요',
    acts: ['toner-soothing'], care: [], kit: []
  },
  {
    id: 'toner-aestura-capsule', cmp: 'toner-barrier', ing: '세라마이드 장벽 캡슐 토너',
    head: '장벽 토너',
    short: '에스트라 아토베리어365 캡슐 토너', feel: '세라마이드·콜레스테롤 캡슐 · 300ml',
    brief: '에스트라 아토베리어365 캡슐 토너',
    desc: '세라마이드·콜레스테롤·지방산 장벽 캡슐이 뜬 약산성 PHA 워터 토너예요. 효과: 장벽 지질을 채우고 묽은 각질을 부드럽게 정돈해요. 체감: 캡슐이 녹아들며 크림 전 단계 보습이 잡혀요 — 세안 직후 당김이 클 때 잘 맞아요.',
    size: 300, su: 'ml',
    product: '에스트라 아토베리어365 캡슐 토너 300ml',
    price: 30000,
    oy: [{ url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000254908', product: '에스트라 아토베리어365 캡슐 토너 300ml', price: 30000, size: 300, su: 'ml', gift: '' }],
    effect: '세라마이드·콜레스테롤·지방산 캡슐이 장벽 지질을 채우고 약산성 PHA가 결을 정돈해요',
    feelPoint: '캡슐이 녹아들며 크림 전 단계 보습이 잡혀요 · 세안 직후 당김이 클 때 잘 맞아요',
    acts: ['toner-barrier'], care: [], kit: []
  },
  {
    id: 'toner-laneige-creamskin', cmp: 'toner-barrier', ing: '세라펩타이드 밀키 토너',
    head: '장벽 토너',
    short: '라네즈 세라펩타이드 크림스킨', feel: '세라마이드·펩타이드 밀키 · 170ml',
    brief: '라네즈 세라펩타이드 크림스킨',
    desc: '크림을 녹인 듯한 밀키 토너예요. 효과: 세라마이드엔피·펩타이드가 장벽을 채우고 스쿠알란·메도우폼씨오일이 보습막을 만들어요. 체감: 극건조·장벽 약화에 좋고, 지성 단독엔 다소 무거워요.',
    size: 170, su: 'ml',
    product: '라네즈 크림 스킨 170ml 단품기획 (+50ml)',
    price: 26400,
    oy: [{ url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000211003', product: '라네즈 크림 스킨 170ml 단품기획 (+50ml)', price: 26400, size: 170, su: 'ml', gift: '50ml 증정' }],
    effect: '세라마이드·펩타이드가 장벽을 채우고 밀키한 보습막을 만들어요',
    feelPoint: '물처럼 흐르지 않는 밀키 제형 — 극건조·장벽 약화에 좋고, 지성 단독엔 다소 무거워요',
    acts: ['toner-barrier'], care: [], kit: []
  },
  {
    id: 'toner-illiyoon-skin', cmp: 'toner-barrier', ing: '세라마이드 속보습 스킨',
    head: '장벽 토너',
    short: '일리윤 세라마이드 속보습 스킨', feel: '세라마이드엔피 45ppm · 250ml',
    brief: '일리윤 세라마이드 아토 속보습 스킨',
    desc: '세라마이드엔피 45ppm과 피토스핑고신을 담은 쫀쫀한 밀키 스킨이에요. 효과: 장벽을 채우고 글리세린·베타인이 속보습을 유지해요. 체감: 끈적임은 적지만 다이메티콘이 들어 있어 지성 단독엔 가볍게 쓰세요.',
    size: 250, su: 'ml',
    product: '일리윤 세라마이드 아토 속보습 스킨 250ml',
    price: 18400,
    oy: [{ url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000221823', product: '일리윤 세라마이드 아토 속보습 스킨 250ml', price: 18400, size: 250, su: 'ml', gift: '' }],
    effect: '세라마이드엔피·피토스핑고신이 장벽을 채우고 글리세린·베타인이 속보습을 유지해요',
    feelPoint: '쫀쫀하지만 끈적임은 적어요 · 다이메티콘이 들어 있어 지성 단독엔 가볍게',
    acts: ['toner-barrier'], care: [], kit: []
  },
  {
    id: 'toner-paulas-bha', cmp: 'toner-oily', ing: 'BHA(살리실산 0.5%) 토너',
    head: '지성 토너',
    short: '폴라초이스 BHA 리퀴드', feel: '살리실산 0.5% · 118ml',
    brief: '폴라초이스 스킨 퍼펙팅 바하 리퀴드',
    desc: '살리실산 0.5% 액상 토너(국내 표기)예요. 효과: 모공 속 피지·각질을 녹여 트러블과 유분을 덜어요. 체감: 효과가 빠르지만 건조·따가움이 올 수 있어 주 2~3회부터, 판테놀로 진정하세요.',
    size: 118, su: 'ml',
    product: '폴라초이스 스킨 퍼펙팅 바하 리퀴드 엑스폴리언트 각질제거제, 118ml, 1개',
    price: 29380, url: 'https://link.coupang.com/a/jfYkdpbJ7I',
    oy: [{ url: 'https://oy.run/VHLy8OPHLnj1MM', product: '폴라초이스 스킨퍼펙팅 바하 리퀴드 엑스폴리언트 118ml', price: 31200, size: 118, su: 'ml', gift: '' }],
    effect: '살리실산 0.5%가 모공 속 피지·각질을 녹여 막힌 모공을 비워요',
    feelPoint: '효과가 빠르지만 건조·따가움이 올 수 있어요 · 주 2~3회부터, 판테놀로 진정',
    acts: ['toner-oily'], care: [], kit: []
  },
  {
    id: 'toner-innisfree-bha', cmp: 'toner-oily', ing: '비자 BHA 약산성 토너',
    head: '지성 토너',
    short: '이니스프리 비자 BHA 스킨', feel: '살리실산(0.5% 이하) · 170ml',
    brief: '이니스프리 비자 바하 트러블 스킨',
    desc: '살리실산(BHA)이 15번째에 든 닦아 쓰는 워터 토너예요. 효과: 피지·각질을 부드럽게 정돈해요. 체감: 변성알코올이 2번째이고 향 오일이 10여 종 — 알코올·향에 예민하면 피하고 건조한 날은 건너뛰세요.',
    size: 170, su: 'ml',
    product: '이니스프리 비자 바하 트러블 스킨, 170ml, 1개',
    price: 6330, url: 'https://link.coupang.com/a/js0Oo4qReC',
    effect: '살리실산(BHA)이 피지·각질을 부드럽게 정돈해요',
    feelPoint: '변성알코올 2번째·향 오일 10여 종 — 알코올·향에 예민하면 피하고 건조한 날은 건너뛰세요',
    acts: ['toner-oily'], care: [], kit: []
  },
  {
    id: 'toner-bringgreen-teatree', cmp: 'toner-oily', ing: '티트리 시카 진정 토너',
    head: '지성 토너',
    short: '브링그린 티트리 시카 토너', feel: '티트리추출물 5번째 · 500ml',
    brief: '브링그린 티트리 시카 수딩 토너',
    desc: '티트리추출물이 5번째, 판테놀 8번째, 병풀추출물 16번째예요. 효과: 피지와 트러블을 가라앉히고 가벼운 결을 정돈해요. 체감: 수부지·지성에 산뜻해요 — 티트리잎오일이 들어 있어 향·에센셜오일에 예민하면 패치 테스트부터.',
    size: 500, su: 'ml',
    product: '브링그린 티트리 시카 수딩 토너 500ml',
    price: 18200,
    oy: [{ url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000189181', product: '브링그린 티트리 시카 수딩 토너 500ml', price: 18200, size: 500, su: 'ml', gift: '' }],
    effect: '티트리추출물·베타인살리실레이트가 피지와 트러블을 가라앉히고 가벼운 결을 정돈해요',
    feelPoint: '수부지·지성에 산뜻해요 · 티트리잎오일이 들어 있어 향·에센셜오일에 예민하면 패치 테스트',
    acts: ['toner-oily'], care: [], kit: []
  },
  {
    id: 'toner-exfol-pha', cmp: 'toner-exfol', ing: 'PHA(글루코노락톤) 토너',
    head: '각질 토너',
    short: '이니스프리 화산송이 PHA 토너', feel: '글루코노락톤 1% · 170ml',
    brief: '이니스프리 화산송이 PHA 토너',
    desc: '글루코노락톤(PHA) 1%가 전성분 5번째예요. 효과: 표면 각질만 부드럽게 정돈해 자극이 적어요. 체감: 무향·무알코올 2층 제형 — 흔들어 쓰고 건성 단독이면 당겨요.',
    size: 170, su: 'ml',
    product: '이니스프리 화산송이 파하 모공 매끈결 토너, 170ml, 1개',
    price: 9070, url: 'https://link.coupang.com/a/jgBvCsyyC4',
    effect: '글루코노락톤 1%가 표면 각질을 부드럽게 정돈해요',
    feelPoint: '무향·무알코올 2층 제형 — 흔들어 쓰고 민감·건조 피부는 주 2~3회부터, 건성 단독이면 당겨요',
    acts: ['toner-exfol'], care: [], kit: []
  },
  {
    id: 'toner-exfol-aha', cmp: 'toner-exfol', ing: 'AHA(글라이콜릭) 토너',
    head: '각질 토너',
    short: '디오디너리 글리콜릭 토너', feel: '글라이콜릭애씨드 7% · 100ml',
    brief: '디오디너리 글리콜릭 토너',
    desc: '글라이콜릭애씨드(AHA) 7%가 전성분 2번째예요. 효과: 묵은 각질과 거친 결을 빠르게 정돈해요. 체감: 무향 물 토너지만 산이 앞이라 따끔할 수 있어 주 2회부터, 다음 날 선크림은 필수예요.',
    size: 100, su: 'ml',
    product: '디오디너리 글리코릭 애시드 7% 엑스폴리에이팅 토너, 100ml, 1개',
    price: 11300, url: 'https://link.coupang.com/a/jgBt6OME6S',
    oy: [{ url: 'https://oy.run/32O15RqIPlPehM', product: '디오디너리 글리코릭 애시드 7% 엑스폴리에이팅 토너 100ml', price: 11300, size: 100, su: 'ml', gift: '' }],
    effect: '글라이콜릭애씨드 7%가 묵은 각질과 거친 결을 빠르게 정돈해요',
    feelPoint: '무향 물 토너지만 산이 앞이라 따끔할 수 있어요 — 주 2회부터, 다음 날 선크림 필수',
    acts: ['toner-exfol'], care: [], kit: []
  },
  {
    id: 'toner-exfol-bha', cmp: 'toner-exfol', ing: 'BHA(살리실산 0.5%) 토너',
    head: '각질 토너',
    short: '폴라초이스 BHA 리퀴드', feel: '살리실산 0.5% · 118ml',
    brief: '폴라초이스 스킨 퍼펙팅 바하 리퀴드',
    desc: '살리실산(BHA) 0.5%가 전성분 6번째예요. 효과: 모공 속 피지·각질을 녹여 막힌 모공을 비워요. 체감: 모공·블랙헤드엔 효과가 빠르지만 건조·따가움이 올 수 있어 주 2~3회부터 쓰세요.',
    size: 118, su: 'ml',
    product: '폴라초이스 스킨 퍼펙팅 바하 리퀴드 엑스폴리언트 각질제거제, 118ml, 1개',
    price: 29380, url: 'https://link.coupang.com/a/jfYkdpbJ7I',
    oy: [{ url: 'https://oy.run/VHLy8OPHLnj1MM', product: '폴라초이스 스킨퍼펙팅 바하 리퀴드 엑스폴리언트 118ml', price: 31200, size: 118, su: 'ml', gift: '' }],
    effect: '살리실산 0.5%가 모공 속 피지·각질을 녹여 막힌 모공을 비워요',
    feelPoint: '모공·블랙헤드엔 효과가 빠르지만 건조·따가움이 올 수 있어요 · 주 2~3회부터',
    acts: ['toner-exfol'], care: [], kit: []
  },
];

/* 한국어판 3제품 실측 비교 (2026-12-12·13 확인) — 성분마다 3~4제품.
   전성분 순서·공개 함량·제형·10ml(10g)당 단가·피할 피부·고르는 기준은
   downloads/전성분_한국어_최소3제품_비교분석_20261213.json 의 확인값 그대로입니다.
   상품 링크(url)는 이미 발급된 쿠팡 파트너스 링크가 있는 제품에만 넣었습니다.
   아젤라익애씨드는 국내 화장품 사용 금지 원료라 빼고 나이아신아마이드·트라넥삼산·알파알부틴으로 안내합니다. */
/* 한국어판 3제품 실측 비교 (2026-12-12·13 확인) — 성분마다 3~4제품.
   전성분 순서·공개 함량·제형·10ml(10g)당 단가·피할 피부·고르는 기준은
   downloads/전성분_한국어_최소3제품_비교분석_20261213.json 의 확인값 그대로입니다.
   상품 링크(url)는 이미 발급된 쿠팡 파트너스 링크가 있는 제품에만 넣었습니다.
   아젤라익애씨드는 국내 화장품 사용 금지 원료라 빼고 나이아신아마이드·트라넥삼산·알파알부틴으로 안내합니다. */
var COMPARE = [
  {
    key: 'squalane', name: '스쿠알란',
    lead: '이름이 같아도 공개 함량이 1%·15%·100%로 100배 차이 — \'스쿠알란\'이 아니라 공개 함량과 제형을 보고 고른다.',
    products: [
      { brand: '에스네이처', name: '에스네이처 아쿠아 스쿠알란 세럼', size: '70ml', price: '19,360원', store: '쿠팡', checked: '2026-12-13', per10: '2,766원', unit: 'ml', posText: '전성분 17번째 / 총 30개', disclosed: '미공개', note: '리뉴얼 전 28개 표기 판매처도 있음', texture: '워터베이스 수분 세럼(정제수 1번째)', avoid: '유분막이 목적이면 부적합', pick: '유분 부담 없이 수분 마무리, 10ml당 2,766원', url: 'https://link.coupang.com/a/jgBo8Ak8Mm', linkStore: '쿠팡' },
      { brand: '에스네이처', name: '에스네이처 아쿠아 스쿠알란 수분크림', size: '60ml', price: '13,590원', store: '쿠팡', checked: '2026-12-14', per10: '2,265원', unit: 'ml', posText: '전성분 2번째 / 총 27개', disclosed: '15%', note: '150,000ppm, 제조사 공개', texture: '수분 크림(젤크림 성격)', avoid: '지성 T존 단독은 답답할 수 있음', pick: '속건조+유분 균형, 아데노신 주름 개선 기능성', url: 'https://link.coupang.com/a/jsZ8QRZP52', linkStore: '쿠팡' },
      { brand: '디오디너리(The Ordinary)', name: '디오디너리 100% 플랜트-디라이브드 스쿠알란', size: '30ml', price: '15,800원', store: '쿠팡', checked: '2026-12-14', per10: '5,267원', unit: 'ml', posText: '전성분 1번째 / 총 1개', disclosed: '100%', note: '', texture: '순수 오일(워터프리)', avoid: '오일 트러블이 잘 나는 피부·다중 도포', pick: '갈라지는 극건성의 마무리 유분막', url: 'https://link.coupang.com/a/jsZ5v5YQns', linkStore: '쿠팡' },
      { brand: '더페이스샵', name: '더페이스샵 올티밋 히알루로닉 스쿠알란 1% 크림', size: '50ml', price: '13,530원', store: '쿠팡', checked: '2026-12-14', per10: '2,706원', unit: 'ml', posText: '전성분 10번째 / 총 31개', disclosed: '1%', note: '라벨 표기 · 폴리메틸실세스퀴옥세인·탄화수소 오일 포함', texture: '가벼운 수분 크림(젤크림처럼 발림)', avoid: '실리콘·탄화수소 오일 회피, 극건조', pick: '가볍고 저렴한 데일리 크림', url: 'https://link.coupang.com/a/js0ckXe9GC', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'centella', name: '병풀·마데카소사이드',
    lead: '셋 다 \'병풀\'이지만 닥터지 시카 수딩만 병풀추출물이 물보다 앞(40.4%)이고, 나머지 둘은 병풀이나 마데카소사이드가 전성분표 뒤쪽에 적혀 있다.',
    products: [
      { brand: '닥터지', name: '닥터지 레드 블레미쉬 시카 수딩 크림', size: '50ml×2 (100ml)', price: '27,600원', store: '쿠팡', checked: '2026-12-13', per10: '2,760원', unit: 'ml', posText: '전성분 1번째 / 총 34개', disclosed: '병풀추출물 40.4%', note: '병풀잎 7.76%·병풀뿌리 7.76% · 마데카소사이드 91ppm(28번째), 판테놀 17번째', texture: '젤크림', avoid: '건성 단독, 실리콘 프리 원할 때(실리콘 4종)', pick: '붉은기·열감 중심, 병풀이 물보다 앞', url: 'https://link.coupang.com/a/jp6zP91exw', linkStore: '쿠팡' },
      { brand: '닥터지', name: '닥터지 레드 블레미쉬 클리어 수딩 크림', size: '70ml+30ml (100ml)', price: '20,900원', store: '쿠팡', checked: '2026-12-14', per10: '2,090원', unit: 'ml', posText: '전성분 병풀잎 22번째·병풀 34번째 / 총 37개', disclosed: '미공개', note: '마데카소사이드 32번째(2세대 표기)', texture: '수분 젤', avoid: '병풀 함량을 기대할 때, 극건조', pick: '나이아신 5번째·판테놀 13번째의 가벼운 진정', url: 'https://link.coupang.com/a/js0fkprose', linkStore: '쿠팡' },
      { brand: '센텔리안24', name: '센텔리안24 마데카 파워 부스팅 어드밴스드 크림', size: '50ml', price: '8,480원', store: '쿠팡', checked: '2026-12-14', per10: '1,696원', unit: 'ml', posText: '전성분 1번째(병풀잎수) / 총 68개', disclosed: '미공개', note: '아시아티코사이드 30·마데카식애씨드 31·아시아틱애씨드 33번째', texture: '시어버터·올리브오일 베이스 크림', avoid: '향 예민(제라늄·라벤더·오렌지·두송 오일 4종), 지성의 여름', pick: '가격 우선, 아데노신 주름 기능성', url: 'https://link.coupang.com/a/js0DJoygKW', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'panthenol', name: '판테놀',
    lead: '판테놀은 라벨 %가 공개되는 성분 — 10%(아토팜 2번째) / 6번째(라로슈) / 12번째(에이시카)로 갈리고, 제형이 밤이면 지성엔 답답하다.',
    products: [
      { brand: '에스트라', name: '에스트라 에이시카365 리페어 크림 pH4.5', size: '60ml', price: '18,800원', store: '쿠팡', checked: '2026-12-13', per10: '3,133원', unit: 'ml', posText: '전성분 12번째 / 총 36개', disclosed: '미공개', note: '', texture: '물 베이스 크림(무향·무알코올, pH4.5 표방)', avoid: '각질·극건조 단독, 밤 타입 원할 때', pick: '붉고 예민한 지성의 데일리 크림', url: 'https://link.coupang.com/a/jo4NVJ5GYC', linkStore: '쿠팡' },
      { brand: '라로슈포제', name: '라로슈포제 뉴 시카플라스트 밤 B5+', size: '40ml', price: '23,760원', store: '쿠팡', checked: '2026-12-14', per10: '5,940원', unit: 'ml', posText: '전성분 6번째 / 총 33개', disclosed: '미공개', note: '시어버터 5번째, 병풀잎 12번째', texture: '밤(오인트먼트)', avoid: '지성·여드름(시어버터·왁스가 답답), ml당 부담', pick: '건조·각질·시술 후 재생용 막', url: 'https://link.coupang.com/a/jsZKFwXFqS', linkStore: '쿠팡' },
      { brand: '아토팜', name: '아토팜 판테놀 크림', size: '100ml', price: '22,130원', store: '쿠팡', checked: '2026-12-14', per10: '2,213원', unit: 'ml', posText: '전성분 2번째 / 총 43개', disclosed: '10%', note: '향 오일: 살비아 29·소두구씨 30·광곽향 31·멕시칸주니퍼 32·두송열매 36·캐모마일꽃 37번째. 올리브영 80ml 28,500원(정가 38,000)이면 10ml당 3,563원', texture: '세테아릴알코올·시어버터·호호바씨오일의 되직한 크림(밤에 가까움)', avoid: '향 예민(향 오일 6종)', pick: '판테놀 10%를 2만원대에, 대신 향 오일 감수', url: 'https://link.coupang.com/a/js0E5tkPDw', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'ceramide', name: '세라마이드',
    lead: '공개 함량이 0.76%(일리윤) vs 0.51%(아누아) vs 미공개(에스트라) — \'몇 종\'보다 실제 NP 함량과 10ml당 값으로 고른다.',
    products: [
      { brand: '일리윤', name: '일리윤 세라마이드 아토 집중크림', size: '230ml', price: '13,300원', store: '쿠팡', checked: '2026-12-13', per10: '578원', unit: 'ml', posText: '전성분 16번째 / 총 개수 미기재', disclosed: '세라마이드엔피 0.76%', note: 'CPP-40 7,622ppm · 판테놀 18번째, 피토스핑고신 41·마데카소사이드 42번째; 출처가 45개·49개를 함께 적어 총 개수는 미기재', texture: '되직한 크림, 무향', avoid: '산뜻한 젤 원할 때, 향 있는 제품 원할 때', pick: '가성비·무향 최저 단가', url: 'https://link.coupang.com/a/jfYgMDYXnw', linkStore: '쿠팡' },
      { brand: '에스트라', name: '에스트라 아토베리어365 크림', size: '80ml', price: '28,500원', store: '쿠팡', checked: '2026-12-14', per10: '3,563원', unit: 'ml', posText: '전성분 25번째 / 총 42개', disclosed: '미공개', note: '유사 세라마이드 2종 11·17번째, 콜레스테롤 19번째, 스쿠알란 6번째', texture: '오일·실리콘 다수 크림, 무향', avoid: '지성·여름, 가격', pick: '세라마이드 4종+콜레스테롤을 한 번에', url: 'https://link.coupang.com/a/js0GFaVuiy', linkStore: '쿠팡' },
      { brand: '아누아', name: '아누아 3 세라마이드 판테놀 모이스처 베리어 크림', size: '100ml', price: '29,000원', store: '공식몰', checked: '2026-12-14', per10: '2,900원', unit: 'ml', posText: '전성분 22번째 / 총 67개', disclosed: '세라마이드엔피 0.51%', note: 'G마켓 25,670원이면 10ml당 2,567원', texture: '물 베이스 크림, 무향, 실리콘 3종', avoid: '세라마이드 3종 고함량 기대(AP·EOP는 0.01ppb)', pick: '판테놀 5%(2번째)까지 같이 챙기기', url: 'https://anua.kr/product/3-%EC%84%B8%EB%9D%BC%EB%A7%88%EC%9D%B4%EB%93%9C-%ED%8C%90%ED%85%8C%EB%86%80-%EB%AA%A8%EC%9D%B4%EC%8A%A4%EC%B2%98-%EB%B2%A0%EB%A6%AC%EC%96%B4-%ED%81%AC%EB%A6%BC/363/', linkStore: '공식몰' },
    ]
  },
  {
    key: 'hyaluronic-acid', name: '히알루론산',
    lead: '웰라쥬·토리든은 둘 다 HA 1,000ppm만 공개(구성이 사실상 같음) — 싸이닉만 HA 5종을 각각 ppm으로 밝힌다.',
    products: [
      { brand: '웰라쥬', name: '웰라쥬 리얼 히알루로닉 블루 앰플', size: '100ml', price: '17,670원', store: '쿠팡', checked: '2026-12-25', per10: '1,767원', unit: 'ml', posText: '전성분 14번째(소듐하이알루로네이트) / 총 개수 미기재', disclosed: '1,000ppm', note: 'HA 7종 · 판테놀 6번째, 아데노신 19번째', texture: '펌프 대용량 앰플, 무향', avoid: '히알루론산 고농도 기대(0.1%)', pick: '매일 듬뿍 바르는 대용량, 아데노신 주름 기능성', url: 'https://link.coupang.com/a/jp6DkYJTnE', linkStore: '쿠팡' },
      { brand: '토리든', name: '토리든 다이브인 저분자 히알루론산 세럼', size: '50ml', price: '14,750원', store: '쿠팡', checked: '2026-12-14', per10: '2,950원', unit: 'ml', posText: '전성분 8번째(저분자 HA) / 총 개수 미기재', disclosed: '1,000ppm', note: 'HA 5종 · 판테놀 6번째, 세라마이드엔피 23번째', texture: '소용량 세럼', avoid: '대용량·가성비 우선, 매일 듬뿍', pick: '두세 방울만 얇게, 세라마이드·마데카소사이드 소량 추가', url: 'https://link.coupang.com/a/js0H5DVmU0', linkStore: '쿠팡' },
      { brand: '싸이닉', name: '싸이닉 히아루론산 앰플 세럼', size: '50ml×2 (100ml)', price: '19,400원', store: '쿠팡', checked: '2026-12-14', per10: '1,940원', unit: 'ml', posText: '전성분 7·8·10·20·21번째 / 총 27~28개', disclosed: 'HA 5종 각각 공개: 600.25ppm·301.5ppm·0.005ppm·5ppm·3ppm', note: '하이알루로닉애씨드 0.005ppm(10번째)까지 공개 — 이름만 있는 성분이 섞여 있음을 보여 주는 사례', texture: '묽은 수분 앰플, 무향, 미백·주름 2중 기능성', avoid: '고농도 기대', pick: '함량을 눈으로 확인, 최저가 12,900원이면 10ml당 1,290원', url: 'https://link.coupang.com/a/js0JL7olEW', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'niacinamide', name: '나이아신아마이드',
    lead: '20%(더마팩토리) / 15%(코스알엑스) / 10%+징크(디오디너리) — 세기가 아니라 견딜 수 있는 농도로 고른다.',
    products: [
      { brand: '더마팩토리', name: '더마팩토리 나이아신아마이드 20% 세럼', size: '80ml', price: '10,300원', store: '쿠팡', checked: '2026-12-13', per10: '1,288원', unit: 'ml', posText: '전성분 2번째 / 총 10개', disclosed: '20%', note: '', texture: '장미꽃수 베이스, 무향·무알코올', avoid: '20%가 처음(따끔할 수 있음), 피지 컨트롤(징크 없음)', pick: '가성비·고함량', url: 'https://link.coupang.com/a/jp6BMMGIzk', linkStore: '쿠팡' },
      { brand: '디오디너리(The Ordinary)', name: '디오디너리 나이아신아마이드 10% + 징크 1%', size: '60ml', price: '15,400원', store: '쿠팡', checked: '2026-12-14', per10: '2,567원', unit: 'ml', posText: '전성분 2번째 / 총 개수 미기재', disclosed: '나이아신 10%·징크피씨에이 1%', note: '징크피씨에이 4번째', texture: '물 세럼', avoid: '건조·민감(징크가 뻑뻑함)', pick: '피지·번들거림까지 같이', url: 'https://link.coupang.com/a/jsZVNN36iq', linkStore: '쿠팡' },
      { brand: '코스알엑스', name: '코스알엑스 더 나이아신아마이드 15 세럼', size: '20ml', price: '17,070원', store: '쿠팡', checked: '2026-12-14', per10: '8,535원', unit: 'ml', posText: '전성분 3번째 / 총 15개', disclosed: '15%', note: '쿠팡 17,070원이면 10ml당 8,535원', texture: '묽은 물 세럼, 무향·무알코올', avoid: '가격·대용량', pick: '20%가 따가웠던 사람의 중간 세기, 아세틸글루코사민 5·징크 7번째', url: 'https://link.coupang.com/a/js0LqBe2jQ', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'retinol', name: '레티놀',
    lead: '세기와 10ml당 값이 반대로 움직인다 — 0.03%(6,420원) / 0.3%(5,000원) / 0.5%(4,733원).',
    products: [
      { brand: '이니스프리', name: '이니스프리 레티놀 시카 모공 흔적 앰플', size: '30ml', price: '20,950원', store: '쿠팡', checked: '2026-12-25', per10: '6,983원', unit: 'ml', posText: '전성분 22번째 / 총 개수 미기재', disclosed: '레티놀 0.03%(1,000IU/g)+레티날 0.005%+HPR 0.005%', note: '나이아신 2%가 4번째, 병풀잎수 5번째', texture: '무향 앰플', avoid: '빠른 효과 기대, 매일 고강도', pick: '처음 쓰는 레티놀(진정 성분 함께, 리뷰 1.4만)', url: 'https://link.coupang.com/a/jp6E2Qbuwf', linkStore: '쿠팡' },
      { brand: '디오디너리(The Ordinary)', name: '디오디너리 레티놀 0.3% 에멀전', size: '30ml', price: '15,000원', store: '쿠팡', checked: '2026-12-14', per10: '5,000원', unit: 'ml', posText: '전성분 6번째 / 총 개수 미기재', disclosed: '0.3%', note: '비사보롤 7번째', texture: '캡슐화 에멀전, 무향·무알코올', avoid: '레티놀 첫 사용, 임신·수유 중', pick: '입문에서 중간으로 넘어가는 단계', url: 'https://link.coupang.com/a/jsZYDv5sWW', linkStore: '쿠팡' },
      { brand: '디오디너리(The Ordinary)', name: '디오디너리 레티놀 0.5% 인 스쿠알란', size: '30ml', price: '14,200원', store: '쿠팡', checked: '2026-12-14', per10: '4,733원', unit: 'ml', posText: '전성분 4번째 / 총 8개', disclosed: '0.5%', note: 'BHT 함유', texture: '스쿠알란 오일 베이스', avoid: '레티놀 입문자, 지성·오일 부담', pick: '이미 적응한 사람의 마무리', url: 'https://link.coupang.com/a/jsZ02JFfPg', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'bha', name: 'BHA(살리실릭애씨드)',
    lead: '국내 상한이 0.5%라 셋 다 0.5% 이하 — 값이 6분의 1인 제품은 살리실산이 15번째이고 변성알코올이 2번째다.',
    products: [
      { brand: '폴라초이스', name: '폴라초이스 스킨 퍼펙팅 바하 리퀴드', size: '118ml', price: '29,380원', store: '쿠팡', checked: '2026-12-13', per10: '2,490원', unit: 'ml', posText: '전성분 6번째 / 총 21개', disclosed: '살리실릭애씨드 0.5%', note: '흰버드나무껍질추출물 0.5%(7번째)', texture: '무향 물 타입', avoid: '아스피린(살리실산) 알레르기, 건조·민감', pick: '모공·피지를 확실히, 나이아신 약 3%(3번째)', url: 'https://link.coupang.com/a/jfYkdpbJ7I', linkStore: '쿠팡' },
      { brand: '이니스프리', name: '이니스프리 비자 바하 트러블 스킨', size: '170ml', price: '6,330원', store: '쿠팡', checked: '2026-12-14', per10: '372원', unit: 'ml', posText: '전성분 15번째 / 총 개수 미기재', disclosed: '미공개', note: '0.5% 이하', texture: '닦아 쓰는 워터 토너', avoid: '알코올·향 예민, 건조 피부', pick: '매일 싸게 닦아 쓰기(변성알코올 2번째·향 오일 10여 종)', url: 'https://link.coupang.com/a/js0Oo4qReC', linkStore: '쿠팡' },
      { brand: '시드물', name: '시드물 바하 블랙헤드 클리어 토너', size: '200ml', price: '14,800원', store: '공식몰', checked: '2026-12-14', per10: '740원', unit: 'ml', posText: '전성분 11번째 / 총 11개', disclosed: '살리실릭애씨드 0.5%', note: '편백수·녹차·쇠비름·황금·모란 추출물, 알지닌으로 pH 조정', texture: '약산성 워터 토너(pH 3.4~3.8 표시), 향료 없음', avoid: '보습·진정 기대(성분 11개)', pick: '성분표 최소·0.5% 라벨 확인, 10ml당 740원', url: 'https://www.sidmool.com/shop/shopdetail.html?branduid=183', linkStore: '공식몰' },
    ]
  },
  {
    key: 'pha', name: 'PHA(글루코노락톤)',
    lead: '1%(이니스프리)와 10%(더마팩토리) — 값은 10ml당 533원·800원으로 1.5배 차이고, PHA를 \'순한 각질\'로 넉넉히 쓰려면 10% 쪽이다.',
    products: [
      { brand: '이니스프리', name: '이니스프리 화산송이 파하 모공 매끈결 토너', size: '170ml', price: '9,070원', store: '쿠팡', checked: '2026-12-13', per10: '534원', unit: 'ml', posText: '전성분 5번째 / 총 15개', disclosed: '글루코노락톤 1%', note: '10,000ppm', texture: '2층 제형(흔들어 사용), 무향·무알코올', avoid: '흔들기 번거로움, 건성 단독', pick: '모공·피지 데일리 토너', url: 'https://link.coupang.com/a/jgBvCsyyC4', linkStore: '쿠팡' },
      { brand: '나드', name: '나드 약산성 필링 토너 패드', size: '140ml·70매', price: '7,900원', store: '쿠팡', checked: '2026-12-14', per10: '564원', unit: 'ml', posText: '전성분 19번째 / 총 48개', disclosed: '미공개', note: '판테놀 16·시트릭애씨드 21·세라마이드 3종 43·47·48번째', texture: '무향 패드형', avoid: '문지르는 마찰이 싫을 때, PHA 고함량 기대', pick: '건조 없이 손 안 대고 닦아 쓰기', url: 'https://link.coupang.com/a/js0PYTaLFA', linkStore: '쿠팡' },
      { brand: '더마팩토리', name: '더마팩토리 글루코노락톤 10% 트리트먼트', size: '150ml', price: '12,000원', store: '쿠팡', checked: '2026-12-14', per10: '800원', unit: 'ml', posText: '전성분 2번째 / 총 13개', disclosed: '글루코노락톤 10%', note: '자작나무수액 1번째', texture: '물 타입 트리트먼트(토너처럼 사용), 무향', avoid: '10%가 처음(주 2~3회부터)', pick: 'PHA를 넉넉히, 10ml당 800원', url: 'https://link.coupang.com/a/js00hcmfmM', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'aha', name: 'AHA(글라이콜릭애씨드)',
    lead: '7%가 2~4번째, 8.05%가 2번째 — 값은 11,300원·12,600원·48,000원으로 4배 차이인데 농도 차이는 1%p다.',
    products: [
      { brand: '디오디너리(The Ordinary)', name: '디오디너리 글리콜릭애씨드 7% 토너', size: '100ml', price: '11,300원', store: '쿠팡', checked: '2026-12-13', per10: '1,130원', unit: 'ml', posText: '전성분 2번째 / 총 개수 미기재', disclosed: '7%', note: '', texture: '무향 물 토너', avoid: '민감·건조, 자외선 차단 못 하는 시기', pick: '가성비 입문', url: 'https://link.coupang.com/a/jgBt6OME6S', linkStore: '쿠팡' },
      { brand: '폴라초이스', name: '폴라초이스 8% 아하 젤 각질제거제', size: '100ml', price: '47,200원', store: '쿠팡', checked: '2026-12-14', per10: '4,720원', unit: 'ml', posText: '전성분 2번째 / 총 15개', disclosed: '글라이콜릭애씨드 8.05%', note: '판테놀 8번째, 알로에·녹차', texture: '무향 젤, 씻어내지 않는 타입', avoid: '가격(디오디너리의 4배), 민감 피부', pick: '젤 타입 8%', url: 'https://link.coupang.com/a/js0RkIh6Si', linkStore: '쿠팡' },
      { brand: '코스알엑스', name: '코스알엑스 아하 7 화이트헤드 파워 리퀴드', size: '100ml', price: '12,800원', store: '쿠팡', checked: '2026-12-14', per10: '1,280원', unit: 'ml', posText: '전성분 4번째 / 총 11개', disclosed: '글라이콜릭애씨드 7%', note: '사과수 78% · 에누리 12,600원(배송비 3,000 별도)이면 10ml당 1,260원. 무신사 35% 할인 10,200원(12-13). 일부 해외 표기는 정제수를 빼고 10개로 적음', texture: '액상 에센스 토너, 무향·무알코올', avoid: '매일 사용(주 2~3회 권장), 민감 피부', pick: '사과수 베이스·나이아신 2%·판테놀 함께', url: 'https://link.coupang.com/a/js0MT68DK0', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'vitamin-c', name: '비타민C(아스코빅애씨드)',
    lead: '이름은 같아도 23% 원액 / 8%+알부틴 / 유도체 소량(62개 중 37번째) — %가 적힌 두 제품만 \'몇 %\'로 말할 수 있다.',
    products: [
      { brand: '코스알엑스', name: '코스알엑스 어드밴스드 더 비타민C 23 세럼', size: '20ml', price: '17,130원', store: '쿠팡', checked: '2026-12-25', per10: '8,565원', unit: 'ml', posText: '전성분 2번째 / 총 30개', disclosed: '아스코빅애씨드 23%', note: '다이메티콘 4번째', texture: '묽은 수분 세럼(판테놀 5·스쿠알란 7·카페인 9번째)', avoid: '장벽이 무너진 날, 각질제거·레티놀과 같은 날', pick: '확실한 고함량(미백·주름 2중)', url: 'https://link.coupang.com/a/jgBsv4xhls', linkStore: '쿠팡' },
      { brand: '구달', name: '구달 청귤 비타C 잡티케어 세럼 알파', size: '30ml+10ml×2 (50ml)', price: '21,900원', store: '쿠팡', checked: '2026-12-14', per10: '4,380원', unit: 'ml', posText: '전성분 31·37·42번째(유도체 3종) / 총 62개', disclosed: '미표기', note: '유도체 3종 · 에센셜오일 5종(베르가모트 29·라벤더 36·레몬 38·오렌지 39·일랑일랑 41번째)', texture: '62개 성분의 물 토너형 세럼(탄제린추출물 2번째)', avoid: '향·에센셜오일 예민, 고함량 기대', pick: '매일 순한 톤 케어(미백 기능성)', url: 'https://link.coupang.com/a/js01MLSs68', linkStore: '쿠팡' },
      { brand: '디오디너리(The Ordinary)', name: '디오디너리 아스코빅애씨드 8% + 알파알부틴 2%', size: '30ml', price: '15,200원', store: '정가', checked: '2026-12-14', per10: '5,067원', unit: 'ml', posText: '전성분 2번째 / 총 3개', disclosed: '아스코빅애씨드 8%·알파알부틴 2%', note: '', texture: '워터프리 프로판다이올 베이스', avoid: '번들거림·오일감이 싫은 지성, 따가움을 못 견디는 피부', pick: '성분 최소(3개)·알부틴까지', url: 'https://link.coupang.com/a/js1bC118aO', linkStore: '쿠팡 검색' },
    ]
  },
  {
    key: 'tranexamic-acid', name: '트라넥사믹애씨드',
    lead: '10% 단일(코스드바하) / 4% 배합(넘버즈인) / 합계 13%(더마팩토리) — \'몇 %\'만 보고 고르면 안 된다.',
    products: [
      { brand: '코스드바하', name: '코스드바하 TT 트라넥삼산 10% 앰플 세럼', size: '30ml', price: '13,820원', store: '쿠팡', checked: '2026-12-13', per10: '4,607원', unit: 'ml', posText: '전성분 2번째 / 총 30개', disclosed: '트라넥사믹애씨드 10%', note: '무향, 세테아릴알코올 24·다이메티콘 28번째(자극 성분 아님)', texture: '로션처럼 되직한 세럼', avoid: '10% 단일 산이 처음인 민감 피부, 보습을 이것 하나로', pick: '10%를 저렴하게', url: 'https://link.coupang.com/a/jjtZIZGZPw', linkStore: '쿠팡' },
      { brand: '넘버즈인', name: '넘버즈인 5번 글루타치온C 흔적 앰플', size: '30ml', price: '17,600원', store: '쿠팡', checked: '2026-12-25', per10: '5,867원', unit: 'ml', posText: '전성분 5번째 / 총 47개', disclosed: '나이아신 5%·판테놀 5%·TXA 4%·3-O-에틸아스코빅애씨드 0.2%·글루타티온 0.01%', note: '알파-알부틴 14·비피다발효용해물 15·세라마이드엔피 33번째', texture: '유분감 있는 세럼(시어버터 12번째)', avoid: '유분감이 부담인 지성·여름, 5% 나이아신이 따가운 피부', pick: '함량이 전부 적힌 배합(미백 기능성)', url: 'https://link.coupang.com/a/jjt2eEq5YG', linkStore: '쿠팡' },
      { brand: '더마팩토리', name: '더마팩토리 나이아신 트라넥삼산 13% 세럼', size: '30ml', price: '6,050원', store: '쿠팡', checked: '2026-12-14', per10: '2,017원', unit: 'ml', posText: '전성분 6번째 / 총 25개', disclosed: '제품명 합계 13%(나이아신+TXA), 개별 함량 미확인', note: '비타민C 유도체(에칠아스코빌에텔) 9·글루타티온 24번째', texture: '비타민나무열매수 1번째의 산뜻한 세럼', avoid: '13% 고농도 나이아신이 붉어짐으로 이어지는 민감 피부', pick: '최저가·짧은 성분표(개별 함량은 확인 전)', url: 'https://link.coupang.com/a/js0YEO1rP2', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'alpha-arbutin', name: '알파알부틴',
    lead: '2%(코스알엑스·디오디너리)와 5%(코스드바하) — 농도가 2.5배인데 10ml당 값은 코스드바하가 더 싸다.',
    products: [
      { brand: '코스알엑스', name: '코스알엑스 더 알파-알부틴 2 디스컬러레이션 케어 세럼', size: '50ml', price: '15,170원', store: '쿠팡', checked: '2026-12-25', per10: '3,034원', unit: 'ml', posText: '전성분 7번째 / 총 38개', disclosed: '알파-알부틴 2%', note: '글루타티온 38·페룰릭애씨드 31·마데카소사이드 23번째', texture: '물 베이스 세럼', avoid: '에탄올 예민(14번째), 건조해서 알코올 세럼이 따가운 피부', pick: '자국·톤을 여러 각도로(나이아신 4·TXA 5·글루코사민 6번째)', url: 'https://link.coupang.com/a/jjt0yfPpvM', linkStore: '쿠팡' },
      { brand: '디오디너리(The Ordinary)', name: '디오디너리 알파 알부틴 2% + HA', size: '60ml', price: '30,300원', store: '쿠팡', checked: '2026-12-14', per10: '5,050원', unit: 'ml', posText: '전성분 2번째 / 총 15개', disclosed: '알파-알부틴 2%', note: '에르고티오네인·하이드롤라이즈드소듐하이알루로네이트', texture: '물 베이스 묽은 세럼, 무향·무에탄올·무실리콘', avoid: '보존제 예민, 보습은 얇음', pick: '알코올 없이 알부틴만', url: 'https://link.coupang.com/a/js0SXANb0C', linkStore: '쿠팡' },
      { brand: '코스드바하', name: '코스드바하 알파 알부틴 5% 세럼', size: '30ml', price: '12,540원', store: '쿠팡', checked: '2026-12-14', per10: '4,180원', unit: 'ml', posText: '전성분 3번째 / 총 32개', disclosed: '알파-알부틴 5%', note: '배송비 포함 14,200원이면 10ml당 4,733원', texture: '약간 유연한 세럼(아이소노닐아이소노나노에이트 4번째)', avoid: '5%가 처음(격일부터)', pick: '농도 2.5배, 판테놀·병풀·세라마이드 함께', url: 'https://link.coupang.com/a/js0UhG5v08', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'bakuchiol', name: '바쿠치올',
    lead: '5%(더마팩토리) / 2,000ppm=0.2%(닥터지) / 0.25%(코스알엑스) — 20배 차이라 \'바쿠치올 세럼\'으로 묶으면 안 된다.',
    products: [
      { brand: '더마팩토리', name: '더마팩토리 바쿠치올 5% 앰플', size: '20ml', price: '15,450원', store: '쿠팡', checked: '2026-12-25', per10: '7,725원', unit: 'ml', posText: '전성분 4번째 / 총 33개', disclosed: '바쿠치올 5%', note: '20ml에 1g · 정제수 15번째, 아데노신 24번째(주름), 실리콘 2종', texture: '비피다발효용해물 베이스 로션 타입 튜브', avoid: '5% 고함량이 따갑거나 붉어지는 피부, 실리콘 없는 제형', pick: '바쿠치올 자체를 보기', url: 'https://link.coupang.com/a/jjvPiNMulg', linkStore: '쿠팡' },
      { brand: '코스알엑스', name: '코스알엑스 더 블루 펩타이드 바쿠치올 플럼프 글로우 세럼', size: '50ml', price: '21,420원', store: '올리브영', checked: '2026-12-14', per10: '4,284원', unit: 'ml', posText: '전성분 14번째 / 총 39개', disclosed: '바쿠치올 0.25%·카퍼트라이펩타이드-1 0.5%', note: '펩타이드 6종, 나이아신 5번째(약 2%), HA 6종', texture: '펩타이드 베이스 묽은 세럼', avoid: '알코올 예민(변성알코올 16번째), 바쿠치올 고함량 기대', pick: '펩타이드·수분까지 한 병에(주름 기능성 보고)', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000255624', linkStore: '올리브영' },
      { brand: '닥터지', name: '닥터지 바쿠치올 포어젯 세럼', size: '30ml', price: '21,930원', store: '쿠팡', checked: '2026-12-14', per10: '7,310원', unit: 'ml', posText: '전성분 17번째 / 총 53개', disclosed: '바쿠치올 2,000ppm', note: '0.2% · 나이아신 3·판테놀 11·아데노신 31번째; W컨셉 고시는 54개·순서 일부 다름', texture: '유화 크림 타입 세럼(메틸트라이메티콘·스쿠알란), 미백·주름 2중', avoid: '바쿠치올 고함량 기대(더마팩토리 5%)', pick: '모공·피부결까지 함께', url: 'https://link.coupang.com/a/js0VFACGdM', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'lha', name: 'LHA(카프릴로일살리실릭애씨드)',
    lead: '10ppm(아비브) / 500ppm(몰바니) / 미표기 5번째(제로이드) — ppm이 적힌 둘만 양을 말할 수 있다.',
    products: [
      { brand: '아비브', name: '아비브 그린 LHA 모공 패드 클리어 터치', size: '230ml·70매', price: '14,680원', store: '쿠팡', checked: '2026-12-25', per10: '638원', unit: 'ml', posText: '전성분 34번째 / 총 35개', disclosed: 'LHA 10ppm(0.001%)·살리실릭애씨드 0.45%', note: '', texture: '7cm 엠보 패드(닦거나 5~10분 붙임), 무향·무에탄올·무실리콘', avoid: '패드 마찰이 부담인 민감 피부, 살리실산 알레르기, 임신·수유 중', pick: '매일 닦아 쓰는 모공 정돈(미백·주름 2중)', url: 'https://link.coupang.com/a/jgBxmqs8OW', linkStore: '쿠팡' },
      { brand: '제로이드', name: '제로이드 핌프로브 토너', size: '200ml', price: '27,200원', store: '쿠팡', checked: '2026-12-14', per10: '1,360원', unit: 'ml', posText: '전성분 5번째 / 총 15개', disclosed: '미공개', note: '글라이콜릭 6·락틱 7·시트릭 8번째, 징크피씨에이 12번째', texture: '물 토너, 산 4종(LHA+글라이콜릭·락틱·시트릭)', avoid: '산 4종이 부담인 건성·민감(매일 쓰면 당김), 살리실산 알레르기', pick: '짧은 성분표 토너', url: 'https://link.coupang.com/a/js03ir8bmK', linkStore: '쿠팡' },
      { brand: '몰바니', name: '몰바니 저자극 LHA 율피 젤 클렌저', size: '200ml', price: '22,710원', store: '쿠팡', checked: '2026-12-14', per10: '1,136원', unit: 'ml', posText: '전성분 19번째 / 총 44개', disclosed: '카프릴로일살리실릭애씨드 0.05%', note: '500ppm', texture: '씻어내는 젤 클렌저(밤껍질가루 각질)', avoid: '향 예민(향료 44번째), 문지르는 제형이 부담인 피부', pick: '세안 단계에서 LHA', url: 'https://link.coupang.com/a/js04PgwK9A', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'peptides', name: '펩타이드',
    lead: '\'6종·13종\'보다 총량 — 코스알엑스는 5ppm대 2종, 디오디너리는 0.04%대 1종, 네오젠은 16,500ppb 1종+25ppb 12종이다.',
    products: [
      { brand: '코스알엑스', name: '코스알엑스 더 6 펩타이드 스킨 부스터 세럼', size: '150ml', price: '14,370원', store: '쿠팡', checked: '2026-12-25', per10: '958원', unit: 'ml', posText: '전성분 7~12번째 / 총 44개', disclosed: '아세틸헥사펩타이드-8 5ppm·카퍼트라이펩타이드-1 5ppm·sh-폴리펩타이드-121 1.98ppm·그 외 0.3~0.02ppm', note: '나이아신 6번째, 아미노산 8종 15~21번째', texture: '물처럼 가벼운 첫 단계 부스터', avoid: '펩타이드 고함량 기대(ppm 단위)', pick: '매일 첫 단계, 대용량·최저 단가(미백·주름 2중)', url: 'https://link.coupang.com/a/jjvP3ACE1s', linkStore: '쿠팡' },
      { brand: '디오디너리(The Ordinary)', name: '디오디너리 멀티-펩타이드 + HA 세럼', size: '30ml', price: '29,700원', store: '쿠팡', checked: '2026-12-14', per10: '9,900원', unit: 'ml', posText: '전성분 4~10번째 / 총 51개', disclosed: '아세틸헥사펩타이드-8 0.0028%·펜타펩타이드-18 0.0014%·팔미토일트라이펩타이드-38 0.0008%·다이펩타이드 0.04%·그 외 0.0002~0.0003%', note: '무향, 피이지-40하이드로제네이티드캐스터오일(향료 아님·유화제)', texture: '살짝 끈적한 세럼(HA 2종 0.101%·0.05%)', avoid: '끈적임·겹겹 바르기를 싫어하는 지성', pick: '펩타이드+HA를 한 병에', url: 'https://link.coupang.com/a/js0W6U9ScC', linkStore: '쿠팡' },
      { brand: '네오젠', name: '네오젠 리얼 펩타이드 세럼', size: '30ml', price: '19,900원', store: '쿠팡', checked: '2026-12-14', per10: '6,633원', unit: 'ml', posText: '전성분 23번째 외 33~44번째 / 총 44개', disclosed: '팔미토일트라이펩타이드-5 16,500ppb', note: '0.0016%), 아세틸헥사펩타이드-8 등 12종 각 25ppb(0.0000025% · 나이아신 5번째, 하이드록시에틸우레아·다이에톡시에틸석시네이트 등 44개', texture: '쫀쫀한 수분 세럼, 무향(향료 표기 없음)', avoid: '펩타이드 고함량 기대, 종 수만 보는 경우', pick: '13종 표기·미백·주름 기능성, 최저 14,200원이면 10ml당 4,733원', url: 'https://link.coupang.com/a/js06g1jwqa', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'caffeine', name: '카페인',
    lead: '카페인이 19번째(라네즈 크림) / 2번째·5%(디오디너리) / 7번째·20,000ppm(아이오페) — 눈가 크림인지 세럼인지가 먼저다.',
    products: [
      { brand: '라네즈', name: '라네즈 워터뱅크 블루 히알루로닉 아이크림', size: '25ml', price: '24,300원', store: '쿠팡', checked: '2026-12-25', per10: '9,720원', unit: 'ml', posText: '전성분 19번째 / 총 53개', disclosed: '미공개', note: '나이아신 13번째, 향료 39번째(리모넨·시트랄·리날룰 등), 글루타치온 51번째', texture: '실리콘·오일이 많은 크림(다이메티콘 3·메틸트라이메티콘 7·페닐트라이메티콘 9번째)', avoid: '향료·실리콘 예민, 눈가가 얇고 예민해 크림이 무거운 사람', pick: '붓기·톤을 크림으로 함께(미백 기능성)', url: 'https://link.coupang.com/a/jm6WhgtMJg', linkStore: '쿠팡' },
      { brand: '디오디너리(The Ordinary)', name: '디오디너리 카페인 솔루션 5% + EGCG 아이 세럼', size: '30ml', price: '14,000원', store: '쿠팡', checked: '2026-12-14', per10: '4,667원', unit: 'ml', posText: '전성분 2번째 / 총 25개', disclosed: '카페인 5%', note: '', texture: '물처럼 묽은 아이 세럼, 무향', avoid: '눈가 건조가 심한 사람(크림막 없음), 보존제 예민', pick: '카페인 5%만 얇게', url: 'https://link.coupang.com/a/jsZ2RXFdfg', linkStore: '쿠팡' },
      { brand: '아이오페', name: '아이오페 PDRN 카페인샷', size: '30ml', price: '28,190원', store: '쿠팡', checked: '2026-12-14', per10: '9,397원', unit: 'ml', posText: '전성분 7번째 / 총 29개', disclosed: '카페인 20,000ppm', note: '2% · PDRN 38% 표방(전성분에 PDRN 명칭은 확인 안 됨), 나이아신 5·아데노신 15번째. 50ml 55,200원이면 10ml당 11,040원', texture: '수분 앰플, 무향·무에탄올·무실리콘', avoid: '가격(소용량)', pick: '고함량 카페인+미백·주름 기능성', url: 'https://link.coupang.com/a/js07LnLavI', linkStore: '쿠팡' },
    ]
  },
  {
    key: 'tea-tree', name: '티트리(두피)',
    lead: '티트리잎오일이 2,000ppm(토닉)·2,860ppm(아로마티카 샴푸)·10ppm(케라시스) — 200~286배 차이고, 토닉은 에탄올이 1번째다.',
    products: [
      { brand: '아로마티카', name: '아로마티카 티트리 퓨리파잉 토닉', size: '100ml', price: '11,190원', store: '쿠팡', checked: '2026-12-25', per10: '1,119원', unit: 'ml', posText: '전성분 4번째 / 총 33개', disclosed: '티트리잎오일 2,000ppm·티트리잎추출물 26ppm', note: '살리실릭애씨드 8번째, 리모넨·시트랄·리날룰', texture: '뿌리는 워터 토닉(에탄올 1번째, 멘톨 13·페퍼민트오일 3번째)', avoid: '두피가 건조·민감(에탄올 1번째), 얼굴에 뿌리면 따가움', pick: '하루 종일 산뜻하게(탈모 증상 완화 기능성)', url: 'https://link.coupang.com/a/jlyjaT6qNo', linkStore: '쿠팡' },
      { brand: '아로마티카', name: '아로마티카 티트리 퓨리파잉 샴푸', size: '400ml', price: '14,200원', store: '쿠팡', checked: '2026-12-25', per10: '355원', unit: 'ml', posText: '전성분 11번째 / 총 41개', disclosed: '티트리잎오일 2,860ppm·티트리잎추출물 31.3ppm', note: '살리실릭애씨드 21번째, 리모넨·에탄올·아이소프로필알코올', texture: '샴푸(소듐C14-16올레핀설포네이트 2번째)', avoid: '두피 건조·염증 있는 날(세정력 강함), 향 예민', pick: '세정까지(탈모 증상 완화 기능성)', url: 'https://link.coupang.com/a/jmPyKARmoK', linkStore: '쿠팡' },
      { brand: '케라시스(애경)', name: '케라시스 티트리 오일 샴푸', size: '1L×2 (2L)', price: '14,120원', store: '쿠팡', checked: '2026-12-14', per10: '71원', unit: 'ml', posText: '전성분 26번째 / 총 33개', disclosed: '티트리잎오일 10ppm', note: '티트리잎오일 10ppm은 아로마티카 토닉의 200분의 1. 1L 단품 최저 12,240원(에누리)·쿠팡 로켓 1L 8,900원(12-13, 10ml당 89원)', texture: '샴푸(약산성 pH6.5 표방, 멘톨 19번째)', avoid: '향 예민(향료 23번째), 두피 건조', pick: '대용량 가성비(2L 17,580원, 10ml당 88원)', url: 'https://link.coupang.com/a/js09jy5oTk', linkStore: '쿠팡' },
    ]
  },
  /* ---- 2026-12-22 토너 추천 가이드 — 피부 상태별 3제품 비교 ---- */
  {
    key: 'toner-hydration', name: '수분 · 속건조 토너 3종',
    lead: "수분 토너는 '히알루론산' 한 줄이 아니라 조성과 용량 — 500ml 대용량(독도) / 저분자 HA 5종(토리든 다이브인) / 베타글루칸·판테놀(브링그린)으로 고른다.",
    products: [
      { brand: '라운드랩', name: '라운드랩 1025 독도 토너', size: '500ml', price: '12,300원', store: '쿠팡', checked: '2026-12-08', per10: '246원', unit: 'ml', posText: '전성분 2번째(부틸렌글라이콜) / 총 16개', disclosed: '미공개', note: '글리세린 3 · 판테놀 12 · 알란토인 14번째, 무향', texture: '산뜻한 워터 토너', avoid: '유분막이 필요한 극건조 단독', pick: '500ml 대용량, 10ml당 246원', url: 'https://link.coupang.com/a/jjcv8IFoXc', linkStore: '쿠팡', effect: '세안 후 수분을 채워 속건조·당김을 덜어요', feel: '지성·수부지도 부담 없이 레이어링 · 건조가 심하면 위에 크림으로 덮기' },
      { brand: '토리든', name: '토리든 다이브인 저분자 히알루론산 토너 300ml 기획 (+100ml)', size: '300ml+100ml (400ml)', price: '21,000원', store: '올리브영', checked: '2026-12-22', per10: '525원', unit: 'ml', posText: '전성분 9~13번째(히알루론산 5종) / 총 23개', disclosed: '미공개', note: '판테놀 8 · 엑토인 14 · 베타인 6 · 트레할로오스 18번째, 향료 표기 없음', texture: '산뜻한 워터 토너', avoid: '유분막이 필요한 극건조 단독', pick: 'HA 5종 + 판테놀 8번째, 기획 400ml 21,000원(10ml당 525원)', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000258293', linkStore: '올리브영', effect: '저분자 히알루론산 5종으로 세안 직후 속건조를 채워요', feel: '끈적임 적어 수부지·지성 레이어링에 편해요 · 건조한 날엔 2~3회 겹쳐 바르기' },
      { brand: '브링그린', name: '브링그린 대나무 히알루 수분 토너', size: '500ml', price: '27,000원', store: '올리브영', checked: '2026-12-22', per10: '540원', unit: 'ml', posText: '전성분 8번째(소듐하이알루로네이트) / 총 15개', disclosed: '미공개', note: '판테놀 5 · 왕대수액 6 · 알란토인 10 · 베타-글루칸 12번째, 무향·무알코올', texture: '물처럼 가벼운 워터 토너', avoid: '에센스 같은 점도·고보습 원할 때', pick: '판테놀·알란토인·베타글루칸 함께, 500ml 27,000원(10ml당 540원)', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000188048', linkStore: '올리브영', effect: '판테놀·베타글루칸이 수분을 잡고 약한 붉은기를 함께 달래요', feel: '물처럼 가벼워 2~3번 레이어링하기 좋아요 · 향료·에탄올 없음' },
    ]
  },
  {
    key: 'toner-soothing', name: '진정 · 홍조 · 민감 토너 3종',
    lead: '어성초(아누아 77%) · 병풀+어성초+감초(넘버즈인) · 병풀+나이아신(스킨1004) — 진정 성분의 위치와 무향·에탄올 여부로 고른다.',
    products: [
      { brand: '아누아', name: '아누아 어성초 77 히알루론산 수분 진정 토너', size: '350ml', price: '22,800원', store: '올리브영', checked: '2026-12-22', per10: '651원', unit: 'ml', posText: '전성분 1번째(약모밀꽃/잎/줄기수 77%) / 총 30개', disclosed: '약모밀수 77%', note: '판테놀 15 · 알란토인 17 · 소듐하이알루로네이트 18 · 징크피씨에이 21번째, 무향', texture: '산뜻한 워터 토너', avoid: '어성초·식물 추출물 알레르기', pick: '어성초수 77%가 1번째, 350ml 22,800원', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000252696', linkStore: '올리브영', altUrl: 'https://link.coupang.com/a/jK1PdbwGKj', altStore: '쿠팡', altPrice: '14,740원', altPer10: '용량 미확인', altNote: '로켓배송 · 77+ 리뉴얼(용량 미확인)', effect: '어성초 77%가 열감·붉은기를 가라앉히고 약산성 pH로 결을 정돈해요', feel: '끈적임 없이 가벼워 수부지·지성도 부담 없어요 · 어성초 알레르기가 있으면 패치 테스트' },
      { brand: '넘버즈인', name: '넘버즈인 1번 진정 맑게담은 청초토너 300ml 기획', size: '300ml', price: '16,900원', store: '올리브영', checked: '2026-12-22', per10: '563원', unit: 'ml', posText: '전성분 8번째(약모밀추출물) / 총 19개', disclosed: '미공개', note: '감초뿌리 7 · 병풀 10 · 알란토인 13 · 판테놀 18번째, 향료·에탄올 없음', texture: '촉촉한 워터 토너', avoid: '각질 제거·미백 기능성 기대', pick: '어성초·병풀·감초 추출물을 한 번에, 300ml 16,900원(10ml당 563원)', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000177757', linkStore: '올리브영', effect: '약모밀·병풀·감초 추출물이 붉은기와 열감을 진정하고 피부를 맑게 정돈해요', feel: '도톰하지 않고 산뜻해 수부지·트러블 피부 데일리로 좋아요 · 향료·에탄올 없음' },
      { brand: '스킨1004', name: '스킨1004 마다가스카르 센텔라 토닝토너', size: '210ml', price: '17,850원', store: '올리브영', checked: '2026-12-22', per10: '850원', unit: 'ml', posText: '전성분 3번째(병풀추출물) / 총 15개', disclosed: '미공개(미백·주름 2중 기능성)', note: '나이아신아마이드 5 · 글루코노락톤 7 · 아데노신 9번째, 무향·무에탄올', texture: '산뜻한 물 토너', avoid: '레이저·시술 직후, 산 성분이 따가운 날', pick: '병풀추출물 3번째 + 나이아신 5번째, 210ml 17,850원', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000161571', linkStore: '올리브영', effect: '병풀추출물이 붉은기를 달래고 나이아신아마이드·PHA가 칙칙한 톤을 정돈해요', feel: '묽은 물 토너로 무향·무에탄올 — PHA가 아주 약해 매일 닦기 편해요' },
    ]
  },
  {
    key: 'toner-barrier', name: '장벽 · 극건성 토너 3종',
    lead: "밀키·캡슐 토너는 '크림 같은 보습막'이 핵심 — 지질 캡슐(에스트라) / 세라펩타이드 밀키(라네즈) / 세라마이드 45ppm(일리윤)으로 고른다.",
    products: [
      { brand: '에스트라', name: '에스트라 아토베리어365 캡슐 토너', size: '300ml', price: '30,000원', store: '올리브영', checked: '2026-12-22', per10: '1,000원', unit: 'ml', posText: '전성분 19번째(세라마이드엔피) / 총 27개', disclosed: '미공개', note: '글루코노락톤 6 · 콜레스테롤 23 · 스핑고리피드 24 · 소듐하이알루로네이트 25번째', texture: '캡슐이 떠 있는 약산성 워터 토너', avoid: '지성 단독 · PHA가 따가는 날', pick: '세라마이드·콜레스테롤·지방산 장벽 캡슐, 300ml 30,000원', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000254908', linkStore: '올리브영', effect: '세라마이드·콜레스테롤·지방산 캡슐이 장벽 지질을 채우고 약산성 PHA가 결을 정돈해요', feel: '캡슐이 녹아들며 크림 전 단계 보습이 잡혀요 · 세안 직후 당김이 클 때 잘 맞아요' },
      { brand: '라네즈', name: '라네즈 세라펩타이드 크림스킨 170ml 단품기획 (+50ml)', size: '170ml(+50ml)', price: '26,400원', store: '올리브영', checked: '2026-12-22', per10: '1,553원', unit: 'ml', posText: '전성분 23번째(세라마이드엔피) / 총 26개', disclosed: '미공개', note: '메도우폼씨오일 4 · 스쿠알란 7 · 하이알루로닉애씨드 20 · 펩타이드 26번째, 무향', texture: '크림을 녹인 밀키 토너', avoid: '지성 단독(무거움) · 향 있는 제품 원할 때', pick: '세라마이드엔피 + 펩타이드 밀키 토너, 170ml 26,400원', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000211003', linkStore: '올리브영', effect: '세라마이드·펩타이드가 장벽을 채우고 밀키한 보습막을 만들어요', feel: '물처럼 흐르지 않는 밀키 제형 — 극건조·장벽 약화에 좋고, 지성 단독엔 다소 무거워요' },
      { brand: '일리윤', name: '일리윤 세라마이드 아토 속보습 스킨', size: '250ml', price: '18,400원', store: '올리브영', checked: '2026-12-22', per10: '736원', unit: 'ml', posText: '세라마이드엔피 45ppm(전성분 후반부) / 총 32개', disclosed: '세라마이드엔피 45ppm', note: '글리세린 2 · 다이메티콘 3 · 인삼수 · 베타인 · 알란토인 · 피토스핑고신', texture: '에센스처럼 쫀쫀한 밀키 스킨', avoid: '지성 단독(다이메티콘·오일감)', pick: '세라마이드엔피 45ppm + 피토스핑고신, 250ml 18,400원', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000221823', linkStore: '올리브영', effect: '세라마이드엔피·피토스핑고신이 장벽을 채우고 글리세린·베타인이 속보습을 유지해요', feel: '쫀쫀하지만 끈적임은 적어요 · 다이메티콘이 들어 있어 지성 단독엔 가볍게' },
    ]
  },
  {
    key: 'toner-oily', name: '지성 · 트러블 · 모공 토너 3종',
    lead: '살리실산(BHA) 세기와 알코올·향 유무로 고른다 — 폴라초이스 0.5% 액 / 이니스프리 비자(알코올 2번째) / 브링그린 티트리(무알코올 계열·500ml).',
    products: [
      { brand: '폴라초이스', name: '폴라초이스 스킨 퍼펙팅 바하 리퀴드', size: '118ml', price: '29,380원', store: '쿠팡', checked: '2026-12-13', per10: '2,490원', unit: 'ml', posText: '전성분 6번째 / 총 21개', disclosed: '살리실릭애씨드 0.5%', note: '흰버드나무껍질추출물 0.5%(7번째), 무향', texture: '무향 물 타입', avoid: '아스피린(살리실산) 알레르기, 건조·민감', pick: '모공·피지를 확실히, 나이아신 약 3%(3번째)', url: 'https://link.coupang.com/a/jfYkdpbJ7I', linkStore: '쿠팡', effect: '살리실산 0.5%가 모공 속 피지·각질을 녹여 막힌 모공을 비워요', feel: '효과가 빠르지만 건조·따가움이 올 수 있어요 · 주 2~3회부터, 판테놀로 진정' },
      { brand: '이니스프리', name: '이니스프리 비자 바하 트러블 스킨', size: '170ml', price: '6,330원', store: '쿠팡', checked: '2026-12-14', per10: '372원', unit: 'ml', posText: '전성분 15번째 / 총 개수 미기재', disclosed: '미공개', note: '0.5% 이하 · 변성알코올 2번째 · 향 오일 10여 종', texture: '닦아 쓰는 워터 토너', avoid: '알코올·향 예민, 건조 피부', pick: '매일 싸게 닦아 쓰기(10ml당 372원)', url: 'https://link.coupang.com/a/js0Oo4qReC', linkStore: '쿠팡', effect: '살리실산(BHA)이 피지·각질을 부드럽게 정돈해요', feel: '변성알코올 2번째·향 오일 10여 종 — 알코올·향에 예민하면 피하고 건조한 날은 건너뛰세요' },
      { brand: '브링그린', name: '브링그린 티트리 시카 수딩 토너', size: '500ml', price: '18,200원', store: '올리브영', checked: '2026-12-22', per10: '364원', unit: 'ml', posText: '전성분 5번째(티트리추출물) / 총 17개', disclosed: '미공개', note: '티트리잎수 6 · 판테놀 8 · 베타인살리실레이트 15 · 병풀추출물 16번째 · 티트리잎오일 13번째', texture: '산뜻한 약산성 워터 토너', avoid: '티트리·에센셜오일 예민, 건조한 날 단독', pick: '티트리추출물 5번째, 500ml 18,200원(10ml당 364원)', url: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000189181', linkStore: '올리브영', effect: '티트리추출물·베타인살리실레이트가 피지와 트러블을 가라앉히고 가벼운 결을 정돈해요', feel: '수부지·지성에 산뜻해요 · 티트리잎오일이 들어 있어 향·에센셜오일에 예민하면 패치 테스트' },
    ]
  },
  {
    key: 'toner-exfol', name: '각질 · 거친 결 토너 3종 (PHA · AHA · BHA)',
    lead: '자극 적은 PHA(글루코노락톤 1%) → 글라이콜릭 7% AHA → 0.5% BHA 순으로 세기를 고른다 — 쓰는 날 다음 날 아침은 선크림이 필수예요.',
    products: [
      { brand: '이니스프리', name: '이니스프리 화산송이 파하 모공 매끈결 토너', size: '170ml', price: '9,070원', store: '쿠팡', checked: '2026-12-13', per10: '534원', unit: 'ml', posText: '전성분 5번째 / 총 15개', disclosed: '글루코노락톤 1%', note: '10,000ppm, 무향·무알코올', texture: '2층 제형(흔들어 사용)', avoid: '흔들기 번거로움, 건성 단독', pick: 'PHA 입문 · 모공·피지 데일리 토너', url: 'https://link.coupang.com/a/jgBvCsyyC4', linkStore: '쿠팡', effect: '글루코노락톤 1%가 표면 각질을 부드럽게 정돈해요', feel: '무향·무알코올 2층 제형 — 흔들어 쓰고 민감·건조 피부는 주 2~3회부터, 건성 단독이면 당겨요' },
      { brand: '디오디너리(The Ordinary)', name: '디오디너리 글리콜릭애씨드 7% 토너', size: '100ml', price: '11,300원', store: '쿠팡', checked: '2026-12-13', per10: '1,130원', unit: 'ml', posText: '전성분 2번째 / 총 개수 미기재', disclosed: '7%', note: '', texture: '무향 물 토너', avoid: '민감·건조, 자외선 차단 못 하는 시기', pick: '가성비 입문 · 묵은 각질·결 정돈', url: 'https://link.coupang.com/a/jgBt6OME6S', linkStore: '쿠팡', effect: '글라이콜릭애씨드 7%가 묵은 각질과 거친 결을 빠르게 정돈해요', feel: '무향 물 토너지만 산이 앞이라 따끔할 수 있어요 — 주 2회부터, 다음 날 선크림 필수' },
      { brand: '폴라초이스', name: '폴라초이스 스킨 퍼펙팅 바하 리퀴드', size: '118ml', price: '29,380원', store: '쿠팡', checked: '2026-12-13', per10: '2,490원', unit: 'ml', posText: '전성분 6번째 / 총 21개', disclosed: '살리실릭애씨드 0.5%', note: '흰버드나무껍질추출물 0.5%(7번째), 무향', texture: '무향 물 타입', avoid: '아스피린(살리실산) 알레르기, 건조·민감', pick: '모공·블랙헤드엔 BHA, 주 2~3회부터', url: 'https://link.coupang.com/a/jfYkdpbJ7I', linkStore: '쿠팡', effect: '살리실산 0.5%가 모공 속 피지·각질을 녹여 막힌 모공을 비워요', feel: '모공·블랙헤드엔 효과가 빠르지만 건조·따가움이 올 수 있어요 · 주 2~3회부터' },
    ]
  },
];

/* 고민 질문 기록이 없는 날의 기본 루틴 */
var ROUTINE_BASE = {
  am: ['미지근한 물 세안', '보습 크림', '선크림 SPF50+ PA++++'],
  pm: ['세안', '보습 크림']
};

/* ---------------- 2026-12-12 🧴 추천 화장품 (릴스 @hee.__ni) ----------------
   성분이 아니라 완성된 제품을 고르는 묶음입니다. 다른 고민은 '성분 → 대표 상품' 구조라
   제품만 있는 목록을 SHOP_LINKS에 넣으면 pair_check(모든 결과의 상품은 그 결과의 추천
   성분 제품)가 깨집니다. 세안제를 독립 묶음으로 둔 것과 같은 이유로, 홈 카테고리 하나와
   전용 배열 COSMETIC_PICKS로 둡니다. 링크는 모두 쿠팡 파트너스 단축 링크(2026-12-12 발급). */

FLOW.steps.q1.groups.push({ id: 'cosmetic', label: '🧴 추천 화장품' });

FLOW.steps.q1.categories.push({ id: 'cosmetic', label: '추천 화장품', emoji: '🧴', hint: '파데프리 · 톤업 선크림', options: ['cosmetic-pick'] });

FLOW.steps.q1.options.push({ id: 'cosmetic-pick', label: '파데프리·톤업 선크림 뭐 살까요?', short: '파데프리·톤업 선크림', icon: 'shield', group: 'cosmetic', hint: '진균성·세균성·둘 다 · 세안제', next: 'q2cp' });

FLOW.steps.q2cp = {
  q: '지금 트러블에 맞는 화장품을 골라 볼까요?',
  sub: '진균성(곰팡이)과 세균성(모낭염)은 고르는 제품이 달라서, 두 갈래와 세안제 목록을 한 번에 열어 두었어요.',
  options: [
    { id: 'toneup-fungal', label: '가렵고 같은 크기로 여럿 나요 (진균성 의심)', short: '선크림 · 진균성', icon: 'itch', hint: '말라세지아 의심', result: 'cos-fungal' },
    { id: 'toneup-bacterial', label: '붉고 아프게 곪아요 (세균성)', short: '선크림 · 세균성', icon: 'pus', hint: '모낭염·세균성', result: 'cos-bacterial' },
    { id: 'toneup-both', label: '둘 다 해당되는 것 같아요', short: '선크림 · 둘 다', icon: 'spark', hint: '6종이 겹쳐요', result: 'cos-both' },
    { id: 'cleanser-list', label: '세안제 10종을 모아서 보고 싶어요', short: '세안제 10종', icon: 'foam', hint: '1차 2 · 2차 7', result: 'cos-cleanser' }
  ]
};

RESULTS.push(
  {
    id: 'cos-fungal', name: '모낭염 · 곰팡이(진균성) 파데프리 선크림', short: '선크림 · 진균성', badge: '🧴 추천 화장품', status: 'ok', kind: 'cosmetics', cat: 'pore',
    act: 'cosmetic', shopIds: [],
    picks: ['aou-toneup', 'chosungirl-tinted', 'manyo-padefree', 'forestseoul-vegan', 'starlike-padefree', 'sikmulnara-cover', 'nume-collagen', 'ckd-greenpropolis', 'cosnori-toneup'],
    shopHead: '진균성 트러블에 고른 파데프리·톤업 선크림 9종',
    ing: '가볍게 마무리되는 파데프리 선크림',
    ingNote: "땀·습기와 무거운 오일이 악화 요인이라 가볍게 밀착되는 제품부터 골랐어요",
    prod: '파데프리·톤업 선크림 9종', dose: '하루 2~3번 얇게',
    how: ['선크림은 하루 2~3번, 얇게 덧바르기', '땀 흘린 뒤엔 미온수로 가볍게 씻고 다시 바르기'],
    bans: ['향 강한 제품 · 무거운 오일 베이스', '같은 수건·베개커버 돌려 쓰기'],
    why: '피지와 땀이 남은 채 두꺼운 베이스를 덮으면 모낭이 막혀요',
    tip: '가렵고 같은 크기로 여럿 올라오면 피부과 진료가 먼저예요. 진균성은 일반 여드름 연고가 잘 듣지 않습니다.',
    am: [], pm: []
  },
  {
    id: 'cos-bacterial', name: '모낭염 · 세균성 파데프리 선크림', short: '선크림 · 세균성', badge: '🧴 추천 화장품', status: 'ok', kind: 'cosmetics', cat: 'pore',
    act: 'cosmetic', shopIds: [],
    picks: ['aou-toneup', 'chosungirl-tinted', 'manyo-padefree', 'forestseoul-vegan', 'starlike-padefree', 'sikmulnara-cover', 'anua-matte', 'laneige-waterbank', 'abib-glutathiosome', 'beplain-sunmuse', 'chasingrabbit-glow'],
    shopHead: '세균성 트러블에 고른 파데프리·톤업 선크림 11종',
    ing: '얇게 밀착되는 파데프리·톤업 선크림',
    ingNote: "두꺼운 베이스가 악화 요인이라 한 겹으로 끝나는 제품을 골랐어요",
    prod: '파데프리·톤업 선크림 11종', dose: '하루 2~3번 얇게',
    how: ['베이스는 얇게 한 겹만 바르기', '씻을 때 문지르지 말고 30초 안에 헹구기'],
    bans: ['두꺼운 파운데이션 · 밀폐되는 베이스', '손으로 짜거나 만지기'],
    why: '베이스가 두꺼우면 모공이 막혀 염증이 반복돼요',
    tip: '붉고 아프게 곪는 자리가 커지면 피부과 진료를 먼저 받으세요.',
    am: [], pm: []
  },
  {
    id: 'cos-both', name: '모낭염 · 진균성·세균성 둘 다 파데프리 선크림', short: '선크림 · 둘 다', badge: '🧴 추천 화장품', status: 'ok', kind: 'cosmetics', cat: 'pore',
    act: 'cosmetic', shopIds: [],
    picks: ['aou-toneup', 'chosungirl-tinted', 'manyo-padefree', 'forestseoul-vegan', 'starlike-padefree', 'sikmulnara-cover'],
    shopHead: '진균성·세균성 어느 쪽이어도 무난한 6종',
    ing: '어느 쪽이어도 무난한 파데프리 선크림',
    ingNote: "두 갈래에 모두 이름이 오른 제품부터 쓰면 안전해요",
    prod: '파데프리·톤업 선크림 6종', dose: '하루 2~3번 얇게',
    how: ['새 제품은 3일에 하나씩만 바꾸기', '한 겹 얇게 바르고 땀은 바로 닦기'],
    bans: ['향 강한 제품 · 두꺼운 베이스', '여러 제품을 한꺼번에 바꾸기'],
    why: '어느 쪽이 원인인지 모를 때 여러 제품을 바꾸면 원인을 못 찾아요',
    tip: '2주 써도 반복되면 피부과에서 진균·세균 검사를 받아 보세요.',
    am: [], pm: []
  },
  {
    id: 'cos-cleanser', name: '모낭염 세안제 10종 모아보기', short: '세안제 10종', badge: '🧴 추천 화장품', status: 'ok', kind: 'cosmetics', cat: 'pore',
    act: 'cosmetic', shopIds: [],
    picks: ['molvany-milk', 'bioderma-micellar', 'esnature-rice', 'beplain-mung', 'ragom-gel', 'bttr-milkfoam', 'estra-atobarrier', 'zeroid-foam', 'roundlab-birch'],
    shopHead: '1차 2종 · 2차 7종 세안제',
    ing: '1차는 밀크·미셀라, 2차는 약산성 폼',
    ingNote: "클렌징 오일 대신 1차는 밀크·미셀라 워터로 가는 편이 좋아요",
    prod: '세안제 9종(링크) · 프리메라 3C 팩폼은 쿠팡에 없음', dose: '1차 30초 · 2차 30초',
    how: ['1차는 마른 손에 밀크·미셀라로 30초', '2차는 거품을 충분히 낸 뒤 30초 안에 헹구기'],
    bans: ['클렌징 오일 과다 사용', '뜨거운 물 · 때수건으로 문지르기'],
    why: '오일을 오래 두르면 유화제가 모낭에 남아 트러블이 반복돼요',
    tip: '프리메라 3C 히알루론산 스파클링 팩폼은 쿠팡 파트너스 검색에 제품이 없어 링크를 붙이지 못했어요.',
    am: [], pm: []
  }
);

HOME['cos-fungal'] = ['선크림은 얇게, 하루 2~3번', '땀 흘린 뒤 바로 닦고 다시 바르기', '베개커버·수건은 자주 갈기'];
HOME['cos-bacterial'] = ['베이스는 한 겹만 바르기', '씻을 때 문지르지 않기', '곪는 자리는 손대지 않기'];
HOME['cos-both'] = ['새 제품은 3일에 하나만', '한 겹 얇게, 땀은 바로 닦기', '2주 반복되면 진료'];
HOME['cos-cleanser'] = ['1차는 밀크·미셀라로 30초', '2차는 거품 내 30초 안에 헹구기', '세안 뒤 3분 안에 보습'];

var COSMETIC_PICKS = [
  {
    id: 'aou-toneup', ing: '톤업 크림(자차 없음)', head: '에이오유',
    product: '에이오유 톤업 뽀용 크림 01 화이트, 100ml, 1개',
    brief: '에이오유 톤업 뽀용 크림',
    desc: '톤업과 커버를 한 번에 하는 크림이에요. 다만 자외선 차단 기능이 없어서 선크림을 따로 발라야 해요.',
    price: 18890, size: 100, su: 'ml',
    url: 'https://link.coupang.com/a/jo56mZ0ht6',
    note: '자외선 차단 기능이 없어 선크림을 따로 발라야 해요.',
    acts: [], care: [], kit: []
  },
  {
    id: 'chosungirl-tinted', ing: '틴티드 선크림 SPF50+', head: '조선미녀',
    product: '조선미녀 데이스크린 틴티드 선크림 21W, 40ml, 1개',
    brief: '조선미녀 데이스크린 21W',
    desc: 'SPF50+ PA++++ 틴티드 선크림. 얇게 펴 발라 피부톤만 정돈하는 파데프리 베이스로 쓰기 좋아요.',
    price: 16000, size: 40, su: 'ml',
    url: 'https://link.coupang.com/a/jo58IiPbsO',
    note: '15C·21W·23N·25W·29N 다섯 색 중 21W로 연결했어요.',
    acts: [], care: [], kit: []
  },
  {
    id: 'manyo-padefree', ing: '파데프리 선크림', head: '마녀공장',
    product: '마녀공장 파데프리 선크림, 50ml, 1개',
    brief: '마녀공장 파데프리 선크림',
    desc: '가볍게 스며들어 파운데이션 없이 한 겹으로 마무리되는 선크림이에요. 모공이 막히는 느낌이 적어요.',
    price: 12820, size: 50, su: 'ml',
    url: 'https://link.coupang.com/a/jo6ayrWmIe',
    note: '릴스의 모이스처 타입은 쿠팡에 따로 없어 이 제품으로 봅니다.',
    acts: [], care: [], kit: []
  },
  {
    id: 'forestseoul-vegan', ing: '비건 파데프리 선크림', head: '포레스트 서울',
    product: '포레스트 서울 비건 파데프리 선크림, 80ml, 1개',
    brief: '포레스트 서울 비건 파데프리',
    desc: '비건 처방의 파데프리 선크림. 80ml라 얼굴·목까지 넉넉히 바르기 좋고 백탁이 적은 편이에요.',
    price: 20900, size: 80, su: 'ml',
    url: 'https://link.coupang.com/a/jo6TDLGc56',
    acts: [], care: [], kit: []
  },
  {
    id: 'starlike-padefree', ing: '톤업 선크림 SPF50+', head: '스타라이크',
    product: '스타라이크 파데프리 톤업 선크림, 50ml, 1개',
    brief: '스타라이크 파데프리 톤업',
    desc: '무기자차 톤업 선크림. 보송하게 마무리되고 잡티를 살짝 가려 파데프리 베이스로 쓰기 좋아요.',
    price: 16500, size: 50, su: 'ml',
    url: 'https://link.coupang.com/a/jo6Yi6AsAC',
    acts: [], care: [], kit: []
  },
  {
    id: 'sikmulnara-cover', ing: '톤업 커버 선크림', head: '식물나라',
    product: '식물나라 뽀얀쌀 생기 톤업 커버 선크림, 50ml, 1개',
    brief: '식물나라 뽀얀쌀 톤업 커버',
    desc: '쌀 추출물을 넣은 톤업 커버 선크림. 톤을 화사하게 올려 주지만 두껍게 바르면 밀릴 수 있어요.',
    price: 11170, size: 50, su: 'ml',
    url: 'https://link.coupang.com/a/jo608mWnLw',
    acts: [], care: [], kit: []
  },
  {
    id: 'nume-collagen', ing: '콜라겐 톤업 선크림', head: '누메',
    product: '누메 파데프리 콜라겐 톤업 선크림, 50ml, 1개',
    brief: '누메 파데프리 콜라겐 톤업',
    desc: '콜라겐을 넣은 촉촉한 톤업 선크림. 건조한 날 파데프리 베이스로 쓰기 좋아요.',
    price: 24320, size: 50, su: 'ml',
    url: 'https://link.coupang.com/a/jo62Bg7Auy',
    acts: [], care: [], kit: []
  },
  {
    id: 'ckd-greenpropolis', ing: '커버 선크림', head: 'CKD',
    product: 'CKD 그린프로폴리스 올커버리 선크림, 40ml, 1개',
    brief: 'CKD 그린프로폴리스 올커버리',
    desc: '프로폴리스를 넣은 커버 선크림. 붉은 자리를 살짝 덮어 주면서 한 겹으로 마무리돼요.',
    price: 11880, size: 40, su: 'ml',
    url: 'https://link.coupang.com/a/jo64wu1UZw',
    note: '같은 상품에 40ml 2개 21,900원 구성도 있어요.',
    acts: [], care: [], kit: []
  },
  {
    id: 'cosnori-toneup', ing: '톤업 선베이스', head: '코스노리',
    product: '코스노리 유어 스킨 드레스 톤업 베이스 50ml, 포슬린',
    brief: '코스노리 유어 스킨 드레스',
    desc: '톤업 베이스로 쓰는 비건 제품. 포슬린 색이 붉은기를 눌러 주고 메이크업 밀착을 도와요.',
    price: 19000, size: 50, su: 'ml',
    url: 'https://link.coupang.com/a/jo656G2F6O',
    note: '포슬린·아이스·스노우 중 포슬린으로 연결했어요.',
    acts: [], care: [], kit: []
  },
  {
    id: 'anua-matte', ing: '톤업 커버', head: '아누아',
    product: '아누아 매트 벗 글로우 커버베이지, 50ml, 1개',
    brief: '아누아 매트 벗 글로우 커버',
    desc: '매트하게 마무리되는 커버 베이지. 유분이 많은 날 파데프리 대신 한 겹 바르기 좋아요.',
    price: 17190, size: 50, su: 'ml',
    url: 'https://link.coupang.com/a/jo67EWtLC8',
    acts: [], care: [], kit: []
  },
  {
    id: 'laneige-waterbank', ing: '톤업 선크림', head: '라네즈',
    product: '라네즈 워터뱅크 블루 톤업 선크림, 50ml, 1개',
    brief: '라네즈 워터뱅크 블루 톤업',
    desc: '블루 톤으로 붉은기를 정돈하는 톤업 선크림. 수분 장벽을 함께 챙겨 건조한 날에도 편해요.',
    price: 16650, size: 50, su: 'ml',
    url: 'https://link.coupang.com/a/jo7aD7fBe0',
    acts: [], care: [], kit: []
  },
  {
    id: 'abib-glutathiosome', ing: 'CC 선크림', head: '아비브',
    product: '아비브 글루타치온좀 CC 선크림 토닝, 50ml, 1개',
    brief: '아비브 글루타치온좀 CC 토닝',
    desc: 'CC 제형으로 톤을 고르게 맞추는 선크림. 나이아신아마이드와 세라마이드가 함께 들어 있어요.',
    price: 14900, size: 50, su: 'ml',
    url: 'https://link.coupang.com/a/jo7b87kZgG',
    acts: [], care: [], kit: []
  },
  {
    id: 'beplain-sunmuse', ing: '톤업·코렉팅 선크림', head: '비플레인',
    product: '비플레인 선뮤즈 톤업 앤 코렉팅 선크림, 50ml, 1개',
    brief: '비플레인 선뮤즈 톤업',
    desc: '보라 톤으로 노란기를 정돈하는 혼합자차 선크림. 촉촉하게 발려 파데프리 베이스로 좋아요.',
    price: 15890, size: 50, su: 'ml',
    url: 'https://link.coupang.com/a/jo7dARO3c4',
    acts: [], care: [], kit: []
  },
  {
    id: 'chasingrabbit-glow', ing: '톤업 선', head: '체이싱래빗',
    product: '체이싱래빗 올어바웃 글로우 톤업 선, 70ml, 1개',
    brief: '체이싱래빗 올어바웃 글로우',
    desc: '윤기를 더하는 톤업 선. 70ml라 얼굴·목까지 넉넉히 바를 수 있고 광택이 은은해요.',
    price: 26880, size: 70, su: 'ml',
    url: 'https://link.coupang.com/a/jo7fkuTFe0',
    acts: [], care: [], kit: []
  },
  {
    id: 'molvany-milk', ing: '1차 밀크 클렌저', head: '몰바니',
    product: '몰바니 프로틴 딥 밀크 클렌저, 200ml, 1개',
    brief: '몰바니 프로틴 딥 밀크',
    desc: '단백질 성분의 밀크 클렌저. 오일 대신 1차 세안으로 쓰고, 2차는 약산성 폼으로 마무리하세요.',
    price: 21090, size: 200, su: 'ml',
    url: 'https://link.coupang.com/a/jo7g2dhm4i',
    acts: [], care: [], kit: []
  },
  {
    id: 'bioderma-micellar', ing: '1차 미셀라 워터', head: '바이오더마',
    product: '바이오더마 센시비오 H2O, 500ml, 1개',
    brief: '바이오더마 센시비오 H2O',
    desc: '선크림과 노폐물을 닦아 내는 1차 세안용 워터. 마른 손에 화장솜으로 30초만 닦아 내세요.',
    price: 13580, size: 500, su: 'ml',
    url: 'https://link.coupang.com/a/jo5tAFjoaG',
    acts: [], care: [], kit: []
  },
  {
    id: 'esnature-rice', ing: '2차 약산성 폼', head: '에스네이처',
    product: '에스네이처 아쿠아 라이스 약산성 클렌징폼, 160ml, 1개',
    brief: '에스네이처 아쿠아 라이스',
    desc: '쌀 추출물을 넣은 약산성 폼. 부드러운 거품이 촉촉하게 씻어 2차 세안에 부담이 적어요.',
    price: 14000, size: 160, su: 'ml',
    url: 'https://link.coupang.com/a/jo7inVTs7g',
    acts: [], care: [], kit: []
  },
  {
    id: 'beplain-mung', ing: '2차 약산성 폼', head: '비플레인',
    product: '비플레인 녹두 약산성 클렌징폼 120ml + 80ml, 200ml, 1세트',
    brief: '비플레인 녹두 약산성',
    desc: '녹두 추출물을 넣은 약산성 폼. 거품이 부드럽고 씻은 뒤 당김이 적어 매일 쓰기 좋아요.',
    price: 15440, size: 200, su: 'ml',
    url: 'https://link.coupang.com/a/jo5xXdc2qi',
    acts: [], care: [], kit: []
  },
  {
    id: 'ragom-gel', ing: '2차 젤 클렌저', head: '라곰',
    product: '라곰 셀럽 젤 투 워터 클렌저, 170ml, 1개',
    brief: '라곰 셀럽 젤 투 워터',
    desc: '젤이 물처럼 풀리는 클렌저. 미온수로 30초만 씻어 내고 바로 보습으로 넘어가세요.',
    price: 14000, size: 170, su: 'ml',
    url: 'https://link.coupang.com/a/jo6K3XvrQi',
    acts: [], care: [], kit: []
  },
  {
    id: 'bttr-milkfoam', ing: '2차 밀크 투 폼', head: 'bttr',
    product: 'bttr 하이드라 베어리 클렌징 밀크 투 폼, 150g, 1개',
    brief: 'bttr 하이드라 베어리',
    desc: '밀크가 거품으로 바뀌는 클렌저. 건조한 날 1·2차 세안을 한 번에 끝내고 싶을 때 맞아요.',
    price: 27400, size: 150, su: 'g',
    url: 'https://link.coupang.com/a/jo7kFFTqDs',
    acts: [], care: [], kit: []
  },
  {
    id: 'estra-atobarrier', ing: '2차 약산성 폼', head: '에스트라',
    product: '에스트라 아토베리어365 젠틀 포밍클렌저, 150ml, 1개',
    brief: '에스트라 아토베리어365 폼',
    desc: '향료를 넣지 않은 약산성 폼. 붉어지고 예민한 날 거품을 얹어 20초만 씻어 내기 좋아요.',
    price: 12400, size: 150, su: 'ml',
    url: 'https://link.coupang.com/a/jo5wy6S9pQ',
    acts: [], care: [], kit: []
  },
  {
    id: 'zeroid-foam', ing: '2차 뽀득 폼', head: '제로이드',
    product: '제로이드 포밍 클렌저, 240ml, 1개',
    brief: '제로이드 포밍 클렌저',
    desc: '피지와 노폐물을 뽀득하게 씻어 내는 폼. 유분이 많은 날 2차 세안으로 쓰고 30초 안에 헹구세요.',
    price: 21890, size: 240, su: 'ml',
    url: 'https://link.coupang.com/a/jo5vjEjY1Q',
    acts: [], care: [], kit: []
  },
  {
    id: 'roundlab-birch', ing: '2차 수분 클렌저', head: '라운드랩',
    product: '라운드랩 자작나무 수분 클렌저, 150ml, 1개',
    brief: '라운드랩 자작나무 수분',
    desc: '자작나무 수액을 넣은 수분 클렌저. 세안 뒤 당김이 적어 건조한 날 2차 세안에 어울려요.',
    price: 13470, size: 150, su: 'ml',
    url: 'https://link.coupang.com/a/jo7mHKIh7k',
    acts: [], care: [], kit: []
  }
];
/* ===== 2026-12-16 바디 2·3차 카테고리(고민 → 로션/바디워시) · 성분 비교 · 제휴 링크 (생성 패치) ===== */
(function () {
  var QB = FLOW.steps;
  var Q1N = {"underarm":"q3underarm","cellulite":"q3cellulite","stretchred":"q3stretchred","stretchwhite":"q3stretchwhite","body-elbows":"q3elbows","body-dry":"q3dry","body-odor":"q3odor","body-ingrown":"q3ingrown"};
  var i, o;
  for (i = 0; i < QB.q1.options.length; i++) { o = QB.q1.options[i]; if (Q1N[o.id]) { o.next = Q1N[o.id]; delete o.result; } }
  var Q2N = {"q2p":{"rough":"q3kp","red":"q3kp"},"q2q":{"thick":"q3callus","crack":"q3callus"},"q2bb":{"malassezia":"q3bb","inflamed":"q3bb"}};
  Object.keys(Q2N).forEach(function (sid) { var st = QB[sid]; if (!st) return; for (var k = 0; k < st.options.length; k++) { var op = st.options[k]; if (Q2N[sid][op.id]) { op.next = Q2N[sid][op.id]; delete op.result; } } });
  var Q3 = {"q3kp":{"q":"어떤 타입으로 관리할까요?","sub":"닭살(모공각화증)을 로션·크림으로 바를지, 바디워시로 씻어 낼지 골라 주세요.","options":[{"id":"lotion","label":"🧴 바디 로션 · 크림","short":"로션·크림","icon":"dry","map":{"to":{"rough":"body-kp-rough-lotion","red":"body-kp-red-lotion"},"from":"q2p"}},{"id":"wash","label":"🧼 바디 워시 · 클렌저","short":"바디워시","icon":"foam","map":{"to":{"rough":"body-kp-rough-wash","red":"body-kp-red-wash"},"from":"q2p"}}]},"q3callus":{"q":"어떤 타입으로 관리할까요?","sub":"발 굳은살을 풋크림으로 덮을지, 풋워시·스크럽으로 불려 씻을지 골라 주세요.","options":[{"id":"lotion","label":"🧴 풋크림 · 우레아 크림","short":"풋크림","icon":"dry","map":{"to":{"thick":"body-callus-thick-lotion","crack":"body-heel-crack-lotion"},"from":"q2q"}},{"id":"wash","label":"🧼 풋워시 · 각질 스크럽","short":"풋워시","icon":"foam","map":{"to":{"thick":"body-callus-thick-wash","crack":"body-heel-crack-wash"},"from":"q2q"}}]},"q3bb":{"q":"어떤 타입으로 관리할까요?","sub":"등드름을 로션·미스트로 남길지, 바디워시로 씻어 낼지 골라 주세요.","options":[{"id":"lotion","label":"🧴 바디 로션 · 미스트","short":"로션·미스트","icon":"dry","map":{"to":{"malassezia":"body-bacne-malassezia-lotion","inflamed":"body-bacne-lotion"},"from":"q2bb"}},{"id":"wash","label":"🧼 바디 워시 · 클렌저","short":"바디워시","icon":"foam","map":{"to":{"malassezia":"body-bacne-malassezia-wash","inflamed":"body-bacne-wash"},"from":"q2bb"}}]},"q3underarm":{"q":"어떤 타입으로 관리할까요?","sub":"접힌 부위 착색을 로션으로 얇게 바를지, 바디워시로 각질을 정돈할지 골라 주세요.","options":[{"id":"lotion","label":"🧴 바디 로션 · 크림","short":"로션·크림","icon":"dry","result":"body-underarm-dark-lotion"},{"id":"wash","label":"🧼 바디 워시 · 클렌저","short":"바디워시","icon":"foam","result":"body-underarm-dark-wash"}]},"q3cellulite":{"q":"어떤 타입으로 관리할까요?","sub":"셀룰라이트 부위를 로션·오일 마사지로 할지, 바디워시로 씻으며 할지 골라 주세요.","options":[{"id":"lotion","label":"🧴 바디 로션 · 오일","short":"로션·오일","icon":"dry","result":"body-cellulite-lotion"},{"id":"wash","label":"🧼 바디 워시 · 클렌저","short":"바디워시","icon":"foam","result":"body-cellulite-wash"}]},"q3stretchred":{"q":"어떤 타입으로 관리할까요?","sub":"붉은 튼살에 로션·크림을 덮을지, 바디워시로 부드럽게 씻을지 골라 주세요.","options":[{"id":"lotion","label":"🧴 바디 로션 · 크림","short":"로션·크림","icon":"dry","result":"body-stretch-red-lotion"},{"id":"wash","label":"🧼 바디 워시 · 클렌저","short":"바디워시","icon":"foam","result":"body-stretch-red-wash"}]},"q3stretchwhite":{"q":"어떤 타입으로 관리할까요?","sub":"흰 튼살에 로션·크림을 두껍게 덮을지, 바디워시로 씻을지 골라 주세요.","options":[{"id":"lotion","label":"🧴 바디 로션 · 크림","short":"로션·크림","icon":"dry","result":"body-stretch-white-lotion"},{"id":"wash","label":"🧼 바디 워시 · 클렌저","short":"바디워시","icon":"foam","result":"body-stretch-white-wash"}]},"q3elbows":{"q":"어떤 타입으로 관리할까요?","sub":"팔꿈치·무릎 각질을 로션·크림으로 불릴지, 바디워시로 씻어 낼지 골라 주세요.","options":[{"id":"lotion","label":"🧴 바디 로션 · 크림","short":"로션·크림","icon":"dry","result":"body-elbows-lotion"},{"id":"wash","label":"🧼 바디 워시 · 클렌저","short":"바디워시","icon":"foam","result":"body-elbows-wash"}]},"q3dry":{"q":"어떤 타입으로 관리할까요?","sub":"건조한 피부에 로션·크림을 덮을지, 바디워시로 순하게 씻을지 골라 주세요.","options":[{"id":"lotion","label":"🧴 바디 로션 · 크림","short":"로션·크림","icon":"dry","result":"body-dry-lotion"},{"id":"wash","label":"🧼 바디 워시 · 클렌저","short":"바디워시","icon":"foam","result":"body-dry-wash"}]},"q3odor":{"q":"어떤 타입으로 관리할까요?","sub":"땀·체취를 데오도란트로 막을지, 데오 바디워시로 씻어 낼지 골라 주세요.","options":[{"id":"lotion","label":"🧴 데오도란트 스틱 · 롤온","short":"데오스틱","icon":"dry","result":"body-odor-lotion"},{"id":"wash","label":"🧼 데오 바디워시 · 클렌저","short":"데오워시","icon":"foam","result":"body-odor-wash"}]},"q3ingrown":{"q":"어떤 타입으로 관리할까요?","sub":"제모 후 붉은 자리에 진정 로션·젤을 바를지, 바디워시로 씻어 낼지 골라 주세요.","options":[{"id":"lotion","label":"🧴 진정 젤 · 로션","short":"진정 젤·로션","icon":"dry","result":"body-ingrown-lotion"},{"id":"wash","label":"🧼 바디 워시 · 클렌저","short":"바디워시","icon":"foam","result":"body-ingrown-wash"}]}};
  for (var k3 in Q3) QB[k3] = Q3[k3];
  var OLD = ["kp-rough","kp-red","callus-thick","heel-crack","body-bacne","body-bacne-malassezia","underarm-dark","cellulite","stretch-red","stretch-white","body-elbows","body-dry","body-odor","body-ingrown"];
  for (i = RESULTS.length - 1; i >= 0; i--) { if (OLD.indexOf(RESULTS[i].id) > -1) RESULTS.splice(i, 1); }
  OLD.forEach(function (id) { delete HOME[id]; });
  var NEWR = [{"id":"body-kp-rough-lotion","name":"오돌토돌 모공각화증(닭살) · 로션","short":"닭살 · 로션","badge":"바디 각질 케어","status":"ok","cat":"body","act":"urea","acts":["urea","barrier"],"shopIds":["body-kp-rough-lotion"],"shopHead":"닭살 로션·크림 3종 성분 비교","ing":"우레아 10%·락틱애씨드(AHA) 로션","ingNote":"우레아·락틱이 각질을 불리고 세라마이드가 보습을 채워요","prod":"우레아 10% 바디로션","prodK":"바디 로션","dose":"하루 1~2번 · 샤워 후","how":["샤워 후 3분 안에 팔다리에 펴 바르기","우레아 10%는 얼굴에 쓰지 않기","락틱 12%는 따가우면 주 3~4회부터"],"bans":["때수건·거친 스크럽","손으로 오돌토돌 뜯기"],"tip":"우레아 10%는 얼굴에 쓰지 말고 팔다리에만. 붉은 부위엔 각질제보다 무향 보습을 먼저 바르세요.","am":[],"pm":["우레아 바디로션 (샤워 후 3분)"]},{"id":"body-kp-rough-wash","name":"오돌토돌 모공각화증(닭살) · 바디워시","short":"닭살 · 바디워시","badge":"바디 각질 워시","status":"ok","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-kp-rough-wash"],"shopHead":"닭살 바디워시 3종 성분 비교","ing":"살리실산(BHA)·AHA 바디워시","ingNote":"살리실산이 모공 입구 각질·피지를 씻고 AHA가 결을 정돈해요","prod":"BHA 각질 바디워시","prodK":"바디워시","dose":"하루 1번 · 샤워 때","how":["거품을 내 팔다리에 1~2분 두었다 헹구기","더운물·때수건은 피하기","같은 날 각질제 로션은 한 부위만"],"bans":["상처·붉은 부위에 BHA 워시","거친 스크럽 매일"],"tip":"씻는 단계에서 각질을 녹이는 워시는 1~2분 두었다 헹굴 때 효과가 있어요. 붉은 부위가 따가우면 무향 워시로 바꾸세요.","am":[],"pm":["BHA 바디워시 (1~2분 두었다 헹구기)"]},{"id":"body-kp-red-lotion","name":"붉은기 동반 모공각화증 · 로션","short":"붉은기 닭살 · 로션","badge":"순한 바디 각질","status":"sensitive","cat":"body","act":"bodyacid","acts":["bodyacid","barrier"],"shopIds":["body-kp-red-lotion"],"shopHead":"붉은기 닭살 로션·크림 3종 성분 비교","ing":"PHA·락틱(AHA)+세라마이드 로션","ingNote":"PHA·락틱이 각질을 부드럽게 풀고 세라마이드·오트밀이 보습을 채워요","prod":"PHA·락틱 바디로션","prodK":"바디 로션","dose":"하루 1번 · 밤","how":["샤워 후 붉은 부위에 얇게 펴 바르기","따가우면 이틀에 1번으로 줄이기","향 없는 제품만 쓰기"],"bans":["고함량 우레아 + 붉은 부위","때수건·거친 스크럽"],"tip":"붉은기가 심하면 각질제보다 진정 보습을 먼저 하세요. 따가움이 3일 넘게 이어지면 병원도 고려하세요.","am":[],"pm":["PHA·락틱 로션 (붉은 부위 얇게)"]},{"id":"body-kp-red-wash","name":"붉은기 동반 모공각화증 · 바디워시","short":"붉은기 닭살 · 바디워시","badge":"순한 바디 세정","status":"sensitive","cat":"body","act":"soothing","acts":["soothing","barrier"],"shopIds":["body-kp-red-wash"],"shopHead":"붉은기 닭살 바디워시 3종 성분 비교","ing":"무향 약산성 클렌저","ingNote":"자극 적은 무향 약산성 클렌저로 씻고 붉은기·장벽을 지켜요","prod":"무향 약산성 클렌저","prodK":"바디워시","dose":"하루 1번 · 미지근한 물","how":["미지근한 물로 10분 안에 씻기","물기를 살짝만 닦고 3분 안에 보습","새 제품은 2주에 하나씩"],"bans":["고함량 우레아·산 워시 + 붉은 부위","뜨거운 물·때수건"],"tip":"붉어지고 따가운 날엔 거품 적은 무향 클렌저로 짧게 씻고, 보습을 바로 덮어 주세요.","am":[],"pm":["무향 약산성 클렌저 (짧게)"]},{"id":"body-bacne-lotion","name":"등·가슴 여드름(등드름) · 로션·미스트","short":"등드름 · 로션","badge":"바디 트러블 케어","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-bacne-lotion"],"shopHead":"등드름 로션·미스트 3종 성분 비교","ing":"나이아신아마이드·살리실산(+) 로션·미스트","ingNote":"나이아신아마이드·살리실산이 피지·각질을 정리하고 붉은기를 눌러요","prod":"등드름 로션·미스트","prodK":"바디 로션","dose":"하루 1번 · 샤워 후","how":["샤워 후 3분 안에 얇게 펴 바르기","운동 뒤엔 30분 안에 씻고 옷 갈아입기","향·멘톨에 따가우면 무향으로"],"bans":["등드름 손으로 짜거나 때수건 밀기","땀에 젖은 옷 오래 입기"],"tip":"등드름은 땀·마찰과 샴푸·린스 잔여물로 반복돼요. 크고 아픈 결절이 여러 개면 피부과 진료가 먼저예요.","am":[],"pm":["등드름 로션·미스트 (샤워 후)"]},{"id":"body-bacne-wash","name":"등·가슴 여드름(등드름) · 바디워시","short":"등드름 · 바디워시","badge":"바디 트러블 워시","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-bacne-wash"],"shopHead":"등드름 바디워시 3종 성분 비교","ing":"살리실산(BHA)·약산성 바디워시","ingNote":"BHA가 피지·각질을 씻고 약산성 처방이 피부 결을 편하게 해요","prod":"살리실산(BHA) 바디워시","prodK":"바디워시","dose":"하루 1번 · 샤워 때","how":["등·가슴에 거품을 내 1~2분 두었다 헹구기","운동 뒤엔 30분 안에 씻고 옷 갈아입기","린스·샴푸 잔여물은 마지막에 꼭 헹구기"],"bans":["등드름 손으로 짜거나 때수건 밀기","향·멘톨 자극이 심한 워시 매일"],"tip":"등드름은 땀·마찰과 샴푸·린스 잔여물로 반복돼요. 크고 아픈 결절이 여러 개면 피부과 진료가 먼저예요.","am":[],"pm":["등드름 BHA 바디워시 (1~2분)"]},{"id":"body-bacne-malassezia-lotion","name":"등드름 · 말라세지아 의심 · 로션","short":"가려운 등드름 · 로션","badge":"바디 보습 보조","status":"sensitive","cat":"body","act":"soothing","acts":["soothing","barrier"],"shopIds":["body-bacne-malassezia-lotion"],"shopHead":"말라세지아 의심 등드름 로션 3종 성분 비교","ing":"무향 세라마이드·오트밀 로션","ingNote":"자극 적은 무향 보습으로 장벽을 지켜요 — 항진균 치료를 대신하지 않아요","prod":"무향 보습 로션","prodK":"바디 로션","dose":"하루 1~2번 · 샤워 후","how":["약국 케토코나졸 샴푸(주 2회)와 번갈아 무향 보습","운동 뒤 30분 안에 씻고 옷 갈아입기","2~4주 써도 그대로면 피부과 진료"],"bans":["향 강한 로션·오일","등드름 손으로 짜기"],"tip":"가렵고 같은 크기 뾰루지가 땀 뒤 반복되면 말라세지아(곰팡이)일 수 있어요. 2~4주 써도 그대로면 피부과 진료를 받으세요.","am":[],"pm":["무향 보습 로션 (샤워 후)"]},{"id":"body-bacne-malassezia-wash","name":"등드름 · 말라세지아 의심 · 바디워시","short":"가려운 등드름 · 워시","badge":"약국 샴푸 보조","status":"sensitive","cat":"body","act":"soothing","acts":["soothing","bodybha"],"shopIds":["body-bacne-malassezia-wash"],"shopHead":"말라세지아 의심 등드름 워시 3종 성분 비교","ing":"티트리·살리실산 워시(보조)","ingNote":"티트리·살리실산이 피지·각질을 씻어 내지만 항진균 치료를 대신하지 않아요","prod":"티트리·살리실산 워시","prodK":"바디워시","dose":"주 2~3회 · 약국 샴푸와 번갈아","how":["니조랄 2%액(케토코나졸)은 주 2회 3~5분 두기","그 사이에 티트리·살리실산 워시로 씻기","2~4주 써도 그대로면 피부과 진료"],"bans":["케토코나졸 매일 쓰기","얼굴·머리카락에 쓰기"],"tip":"가렵고 같은 크기 뾰루지가 땀 뒤 반복되면 말라세지아(곰팡이)일 수 있어요. 2~4주 써도 그대로면 피부과 진료를 받으세요.","am":[],"pm":["케토코나졸 샴푸 (주 2회 · 3~5분)"]},{"id":"body-callus-thick-lotion","name":"두꺼운 발바닥 굳은살 · 풋크림","short":"굳은살 · 풋크림","badge":"풋케어","status":"ok","cat":"body","act":"urea","acts":["urea"],"shopIds":["body-callus-thick-lotion"],"shopHead":"굳은살 풋크림 3종 성분 비교","ing":"우레아 10% 풋크림","ingNote":"우레아가 두꺼운 각질을 불려 얇게 하고 갈라짐을 막아요","prod":"우레아 10% 풋크림","prodK":"풋크림","dose":"하루 1~2번","how":["미온수 족욕 5분 뒤 촉촉할 때 바르기","크림 위에 면양말 신고 자기","주 1회만 부드럽게 파일"],"bans":["마른 발에 칼·면도날 깎기","과한 버퍼로 매일 밀기"],"tip":"당뇨가 있으면 발 각질을 직접 깎지 말고 진료받으세요.","am":[],"pm":["우레아 풋크림 + 면양말"]},{"id":"body-callus-thick-wash","name":"두꺼운 발바닥 굳은살 · 풋워시","short":"굳은살 · 풋워시","badge":"풋 각질 워시","status":"ok","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-callus-thick-wash"],"shopHead":"굳은살 풋워시·스크럽 3종 성분 비교","ing":"락틱·글라이콜릭·살리실산 풋워시","ingNote":"AHA·BHA가 굳은 각질을 불려 씻어 내고, 알갱이는 주 1~2회만","prod":"AHA·BHA 풋워시","prodK":"풋워시","dose":"주 2~3회 · 샤워 때","how":["발을 물에 3분 불린 뒤 워시로 씻기","알갱이 스크럽은 주 1~2회만 부드럽게","씻은 뒤 우레아 풋크림을 두껍게"],"bans":["마른 발에 칼·면도날 깎기","갈라진 상처에 스크럽"],"tip":"당뇨가 있으면 발 각질을 직접 깎지 말고 진료받으세요. 갈라진 상처엔 스크럽을 쓰지 마세요.","am":[],"pm":["AHA·BHA 풋워시 (주 2~3회)"]},{"id":"body-heel-crack-lotion","name":"갈라진 뒤꿈치 · 풋크림","short":"뒤꿈치 · 풋크림","badge":"풋 보습","status":"sensitive","cat":"body","act":"occlusive","acts":["occlusive","urea"],"shopIds":["body-heel-crack-lotion"],"shopHead":"갈라진 뒤꿈치 풋크림 3종 성분 비교","ing":"우레아 풋크림 + 바세린","ingNote":"우레아가 각질을 풀고 바세린이 수분을 가둬 갈라짐을 막아요","prod":"우레아 풋크림 + 바세린","prodK":"풋크림","dose":"하루 2번","how":["족욕 후 크림을 두껍게, 위에 바셀린","면양말 신고 30분 두기","갈라진 틈은 벌려 뜯지 않기"],"bans":["갈라진 틈 벌려 뜯기","마른 발에 칼로 각질 깎기"],"tip":"틈이 깊어 피가 나거나 아물지 않으면 진료받으세요.","am":[],"pm":["우레아 크림 + 바세린 덮기"]},{"id":"body-heel-crack-wash","name":"갈라진 뒤꿈치 · 바디워시","short":"뒤꿈치 · 바디워시","badge":"풋 순한 세정","status":"sensitive","cat":"body","act":"soothing","acts":["soothing","barrier"],"shopIds":["body-heel-crack-wash"],"shopHead":"갈라진 뒤꿈치 바디워시 3종 성분 비교","ing":"무향 약산성 클렌저","ingNote":"각질 스크럽 대신 무향 약산성 클렌저로 자극 없이 씻어요","prod":"무향 약산성 클렌저","prodK":"바디워시","dose":"하루 1번 · 미지근한 물","how":["미지근한 물로 10분 안에 씻기","물기를 살짝만 닦고 3분 안에 우레아 크림","갈라진 상처엔 스크럽 금지"],"bans":["뜨거운 물·때수건","갈라진 부위 스크럽·버퍼"],"tip":"틈이 깊어 피가 나거나 아물지 않으면 진료받으세요.","am":[],"pm":["무향 약산성 클렌저 (짧게)"]},{"id":"body-underarm-dark-lotion","name":"겨드랑이·사타구니 착색 · 로션","short":"접힌 부위 착색 · 로션","badge":"바디 색소 케어","status":"sensitive","cat":"body","act":"niacinamide","acts":["niacinamide","aha"],"shopIds":["body-underarm-dark-lotion"],"shopHead":"접힌 부위 착색 로션 3종 성분 비교","ing":"트라넥삼산·나이아신아마이드 로션","ingNote":"트라넥삼산·나이아신아마이드가 색소를 막고 각질을 정돈해요","prod":"트라넥삼산·나이아신 로션","prodK":"바디 로션","dose":"하루 1번 · 밤","how":["씻고 완전히 말린 뒤 접힌 부위에 얇게","따가우면 보습만","제모는 3~5일 쉬고 자극 적은 방법으로"],"bans":["사타구니·접힌 부위에 고농도 산·레티놀","향 강한 데오·거친 스크럽"],"tip":"접힌 부위에 고농도 산·레티놀은 쓰지 마세요. 가렵고 각질이 겹치면 곰팡이(진균) 감염일 수 있어 피부과 진료가 먼저예요.","am":[],"pm":["트라넥삼산·나이아신 로션 (접힌 부위 얇게)"]},{"id":"body-underarm-dark-wash","name":"겨드랑이·사타구니 착색 · 바디워시","short":"접힌 부위 착색 · 워시","badge":"바디 색소 세정","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-underarm-dark-wash"],"shopHead":"접힌 부위 착색 바디워시 3종 성분 비교","ing":"살리실산 0.5% 약산성 워시","ingNote":"살리실산이 두꺼운 각질을 부드럽게 정돈해 색소 침착이 덜 쌓이게 해요","prod":"살리실산 약산성 워시","prodK":"바디워시","dose":"하루 1번 · 샤워 때","how":["거품을 내 접힌 부위에 30초만 두고 헹구기","씻은 뒤 완전히 말리기","마찰 적은 헐렁한 옷 입기"],"bans":["거친 스크럽·면도날","향 강한 데오로 덮기"],"tip":"접힌 부위에 고농도 산·레티놀은 쓰지 마세요. 가렵고 각질이 겹치면 곰팡이(진균) 감염일 수 있어 피부과 진료가 먼저예요.","am":[],"pm":["살리실산 약산성 워시 (접힌 부위 30초)"]},{"id":"body-cellulite-lotion","name":"셀룰라이트 · 로션·오일","short":"셀룰라이트 · 로션","badge":"바디 결 케어","status":"ok","cat":"body","act":"caffeine","acts":["caffeine"],"shopIds":["body-cellulite-lotion"],"shopHead":"셀룰라이트 로션·오일 3종 성분 비교","ing":"카페인·나이아신 로션 + 마사지 오일","ingNote":"카페인은 붓기와 결을 잠깐 가라앉히는 정도이고, 보습·마사지가 보조예요","prod":"카페인 바디 로션 + 마사지 오일","prodK":"바디 로션","dose":"하루 1~2번 · 마사지 3분","how":["샤워 후 허벅지·엉덩이를 위로 쓸어 올리듯 3분","근력 운동과 체중 관리를 같이 하기","크림만 믿지 않기"],"bans":["크림만 믿고 운동·식사를 그대로 두기","강한 흡입·거친 마사지"],"tip":"크림으로 완전히 없어지지 않아요. 보습과 마사지로 결이 조금 나아지는 정도예요. 통증이 있거나 한쪽만 붓고 단단해지면 진료를 받으세요.","am":[],"pm":["카페인 로션 + 마사지 3분"]},{"id":"body-cellulite-wash","name":"셀룰라이트 · 바디워시","short":"셀룰라이트 · 워시","badge":"바디 결 세정","status":"ok","cat":"body","act":"caffeine","acts":["caffeine","bodybha"],"shopIds":["body-cellulite-wash"],"shopHead":"셀룰라이트 바디워시 3종 성분 비교","ing":"카페인·살리실산 워시","ingNote":"카페인·살리실산이 든 워시로 씻으며 마사지하고, 각질을 정돈해요","prod":"카페인·살리실산 바디워시","prodK":"바디워시","dose":"하루 1번 · 샤워 때","how":["허벅지·엉덩이를 위로 쓸어 올리듯 문지르기","씻은 뒤 보습 로션으로 마사지 3분","근력 운동과 체중 관리를 같이 하기"],"bans":["크림·워시만 믿고 운동·식사를 그대로 두기","강한 흡입·거친 마사지"],"tip":"워시로 완전히 없어지지 않아요. 보습과 마사지로 결이 조금 나아지는 정도예요. 통증이 있거나 한쪽만 붓고 단단해지면 진료를 받으세요.","am":[],"pm":["카페인 워시 + 마사지"]},{"id":"body-elbows-lotion","name":"팔꿈치·무릎 색소침착·각질 · 로션","short":"팔꿈치·무릎 · 로션","badge":"바디 색소·각질","status":"sensitive","cat":"body","act":"bodyacid","acts":["bodyacid"],"shopIds":["body-elbows-lotion"],"shopHead":"팔꿈치·무릎 로션 3종 성분 비교","ing":"우레아 10%·락틱(AHA) 로션","ingNote":"우레아가 두꺼운 각질을 불리고 락틱이 색소를 천천히 옅게 해요","prod":"우레아 10% 바디로션","prodK":"바디 로션","dose":"하루 1~2번 · 샤워 후","how":["샤워 후 3분 안에 팔꿈치·무릎에 두껍게","일주일에 한 번만 부드럽게 문지르기","향 없는 제품으로"],"bans":["마른 팔꿈치에 거친 스크럽·칼","각질을 손으로 뜯거나 긁기"],"tip":"색소는 각질이 정리되고 보습이 유지돼야 천천히 옅어져요. 얼굴용 미백 제품을 몸에 바르면 따가울 수 있어요.","am":[],"pm":["우레아 바디로션 (팔꿈치·무릎 두껍게)"]},{"id":"body-elbows-wash","name":"팔꿈치·무릎 색소침착·각질 · 바디워시","short":"팔꿈치·무릎 · 워시","badge":"바디 각질 워시","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-elbows-wash"],"shopHead":"팔꿈치·무릎 바디워시 3종 성분 비교","ing":"살리실산(BHA) 바디워시","ingNote":"BHA가 두꺼운 각질을 녹여 색소가 덜 쌓이게 하고, 문지르는 횟수는 줄여요","prod":"BHA 각질 바디워시","prodK":"바디워시","dose":"하루 1번 · 샤워 때","how":["거품을 내 팔꿈치·무릎에 1~2분 두었다 헹구기","주 1회만 부드럽게 문지르기","씻은 뒤 3분 안에 보습"],"bans":["마른 팔꿈치에 거친 스크럽·칼","각질을 손으로 뜯기"],"tip":"색소는 각질이 정리되고 보습이 유지돼야 천천히 옅어져요. 얼굴용 미백 제품을 몸에 바르면 따가울 수 있어요.","am":[],"pm":["BHA 바디워시 (팔꿈치·무릎 1~2분)"]},{"id":"body-dry-lotion","name":"바디 건조함 · 로션","short":"바디 건조 · 로션","badge":"고보습 바디 케어","status":"sensitive","cat":"body","act":"barrier","acts":["barrier"],"shopIds":["body-dry-lotion"],"shopHead":"바디 건조 로션 4종 성분 비교","ing":"① 오트밀(진정) → ② 세라마이드(장벽) → ③ 시어버터(밀폐)","ingNote":"가벼운 당김·가려움은 오트밀, 하얀 각질·장벽 손상은 세라마이드, 심하게 갈라지는 건조함은 시어버터로 단계별·정도별로 채워요","prod":"단계별 무향 고보습 로션·크림","prodK":"바디 로션","dose":"하루 2번 · 샤워 후 3분 안","how":["1단계 · 오트밀(가벼운 건조·가려움): 샤워 직후 당기고 가려울 때 가장 먼저 달래기","2단계 · 세라마이드(중간 건조·장벽): 무너진 피부 장벽과 하얀 각질에 매일 3분 안 보습","3단계 · 시어버터(심한 건조): 종아리·허벅지 갈라진 곳에 마지막 막으로 덧바르기","물기는 살짝만 닦고 바르며 향 없는 제품만 쓰기"],"bans":["뜨거운 물·때수건·거친 스크럽","향 강한 로션·알코올 토너"],"tip":"심한 건조함과 가려움이 해마다 겨울에 반복되면 피부과 진료를 받아 보세요.","am":[],"pm":["고보습 바디크림 (샤워 후 3분)"]},{"id":"body-dry-wash","name":"바디 건조함 · 바디워시","short":"바디 건조 · 워시","badge":"저자극 세정","status":"sensitive","cat":"body","act":"barrier","acts":["barrier"],"shopIds":["body-dry-wash"],"shopHead":"바디 건조 바디워시 3종 성분 비교","ing":"무향 약산성 클렌저 — 가벼운 건조함은 젤, 심한 건조함은 무거품 크림","ingNote":"가벼운 건조함은 무향 약산성 젤로 충분하고, 씻자마자 따갑고 갈라지는 심한 건조함은 거품 없는 크림 클렌저로 피지막을 남겨요","prod":"건조 정도별 무향 약산성 워시·클렌저","prodK":"바디워시","dose":"하루 1번 · 미지근한 물 10분 안","how":["일반 건조: 무향 약산성 젤 워시로 미지근한 물 10분 안에 씻기","심한 건조: 거품 없는 무향 크림 클렌저로 손으로만 가볍게 씻기","물기를 살짝만 닦고 3분 안에 로션·크림 바로 덮기"],"bans":["뜨거운 물·때수건·거친 스크럽","향 강한 워시·알코올 토너"],"tip":"심한 건조함과 가려움이 해마다 겨울에 반복되면 피부과 진료를 받아 보세요.","am":[],"pm":["무향 약산성 클렌저 (짧게)"]},{"id":"body-odor-lotion","name":"땀·체취·겨드랑이 냄새 · 데오도란트","short":"땀·체취 · 데오","badge":"데오 케어","status":"ok","cat":"body","act":"deodorant","acts":["deodorant"],"shopIds":["body-odor-lotion"],"shopHead":"체취 데오도란트 3종 성분 비교","ing":"무향 미네랄 데오도란트(스틱·롤온)","ingNote":"암모늄알룸이 냄새를 내는 균을 눌러주고 향료 없이 마무리해요","prod":"무향 데오도란트 스틱·롤온","prodK":"데오도란트","dose":"하루 1~2번 · 씻고 마른 뒤","how":["씻고 완전히 말린 뒤 겨드랑이에 얇게","겨드랑이 각질은 주 2회만 부드럽게","같은 옷 이틀 연속 입지 않기"],"bans":["향 강한 데오로 냄새 덮기","겨드랑이에 거친 스크럽·면도날"],"tip":"냄새가 갑자기 심해지거나 겨드랑이에 단단한 멍울·통증이 있으면 진료를 받아 보세요.","am":[],"pm":["무향 데오도란트 (마른 겨드랑이)"]},{"id":"body-odor-wash","name":"땀·체취·겨드랑이 냄새 · 바디워시","short":"땀·체취 · 워시","badge":"데오 세정","status":"ok","cat":"body","act":"deodorant","acts":["deodorant","bodybha"],"shopIds":["body-odor-wash"],"shopHead":"체취 데오 바디워시 3종 성분 비교","ing":"징크리시놀리에이트·살리실산 데오 워시","ingNote":"징크리시놀리에이트·살리실산·카페인이 냄새 원인을 씻어 내요","prod":"데오리셋 바디워시","prodK":"바디워시","dose":"하루 1번 · 샤워 때","how":["겨드랑이·가슴·발에 거품을 내 1분 안에 헹구기","샤워 뒤 완전히 말리기","같은 옷 이틀 연속 입지 않기"],"bans":["향 강한 데오로 냄새 덮기","겨드랑이에 거친 스크럽·면도날"],"tip":"냄새가 갑자기 심해지거나 겨드랑이에 단단한 멍울·통증이 있으면 진료를 받아 보세요.","am":[],"pm":["데오 바디워시 (1분 안에 헹구기)"]},{"id":"body-ingrown-lotion","name":"제모·면도 후 인그로운 헤어 · 진정 로션","short":"인그로운 헤어 · 로션","badge":"제모 후 진정","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha","soothing"],"shopIds":["body-ingrown-lotion"],"shopHead":"인그로운 헤어 로션·젤 3종 성분 비교","ing":"알로에젤 + BHA 로션·미스트","ingNote":"BHA가 묻힌 털을 올리고 알로에·판테놀이 붉은 자리를 진정해요","prod":"알로에 진정 젤 + BHA 로션","prodK":"바디 로션","dose":"진정 젤 수시로 · BHA 주 2~3회","how":["제모 직후엔 알로에 젤로 진정만","제모 48시간 뒤부터 붉은 자리에 BHA 얇게","면도는 같은 방향으로 한 번만"],"bans":["면도·왁싱 직후 각질 제거","뾰루지 짜거나 털 파고 들추기"],"tip":"자주 반복되면 면도를 그만두고 전기면도·제모크림으로 바꿔 보세요. 붓고 곪는 자리가 크면 피부과 진료가 먼저예요.","am":[],"pm":["알로에 젤 (진정) · 48시간 뒤 BHA 로션"]},{"id":"body-ingrown-wash","name":"제모·면도 후 인그로운 헤어 · 바디워시","short":"인그로운 헤어 · 워시","badge":"제모 후 세정","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-ingrown-wash"],"shopHead":"인그로운 헤어 바디워시 3종 성분 비교","ing":"살리실산(BHA) 바디워시","ingNote":"BHA가 묻힌 털과 각질을 부드럽게 씻어 내고 자극을 줄여요","prod":"BHA 각질 바디워시","prodK":"바디워시","dose":"하루 1번 · 샤워 때","how":["면도 48시간 뒤부터 거품을 내 1분 안에 헹구기","직후 며칠은 무향 클렌저로","씻은 뒤 알로에 젤로 진정"],"bans":["면도·왁싱 직후 각질 제거·스크럽","뾰루지 짜거나 털 파고 들추기"],"tip":"자주 반복되면 면도를 그만두고 전기면도·제모크림으로 바꿔 보세요. 붓고 곪는 자리가 크면 피부과 진료가 먼저예요.","am":[],"pm":["BHA 바디워시 (제모 48시간 뒤부터)"]},{"id":"body-stretch-red-lotion","name":"붉은 튼살(초기) · 로션·크림","short":"붉은 튼살 · 로션","badge":"흉터 조직 케어","status":"sensitive","cat":"body","act":"barrier","acts":["barrier","soothing"],"shopIds":["body-stretch-red-lotion"],"shopHead":"붉은 튼살 로션·크림 3종 성분 비교","ing":"판테놀·마사지 오일 튼살 크림","ingNote":"판테놀·시어버터·오일이 붉은 튼살을 진정·보습하고 마사지를 돕고, 화장품 효과는 제한적이에요","prod":"튼살 크림 + 마사지 오일","prodK":"바디 로션","dose":"하루 2~3번 · 마사지 2분","how":["붉은 튼살에 크림을 두껍게, 위로 쓸어 올리듯","판테놀·오일 보습을 하루 2~3번 덧바르기","생긴 뒤 빨리 시작할수록 낫지만 화장품 효과는 제한적"],"bans":["붉을 때 스크럽·거친 마사지","아직 붉은데 미용 시술부터 찾기"],"tip":"붉은(초기) 튼살이 흰(오래된) 튼살보다 반응이 나은 편이에요. 다만 국소 화장품의 개선 효과는 제한적이고, 의학적 치료 근거는 전문의 처방 트레티노인이나 시술 쪽이에요. 임신·수유 중에는 레티닐팔미테이트·향료가 든 오일(바이오오일)은 먼저 상의하고, 아토팜 매터니티 크림처럼 임산부용으로 나온 제품을 고르세요.","am":[],"pm":["튼살 크림 (하루 2~3번)"],"caution":"임신·수유 중엔 레티닐팔미테이트·향료가 든 오일(바이오오일)은 먼저 피부과·산부인과와 상의하세요"},{"id":"body-stretch-red-wash","name":"붉은 튼살(초기) · 바디워시","short":"붉은 튼살 · 워시","badge":"순한 바디 세정","status":"sensitive","cat":"body","act":"soothing","acts":["soothing","barrier"],"shopIds":["body-stretch-red-wash"],"shopHead":"붉은 튼살 바디워시 3종 성분 비교","ing":"무향 약산성 클렌저","ingNote":"붉은 튼살은 자극 없이 무향 약산성 클렌저로 씻고 바로 보습을 덮어요","prod":"무향 약산성 클렌저","prodK":"바디워시","dose":"하루 1번 · 미지근한 물","how":["미지근한 물로 10분 안에 씻기","물기를 살짝만 닦고 3분 안에 크림","붉을 때 스크럽·거친 마사지 금지"],"bans":["붉을 때 스크럽·거친 마사지","뜨거운 물·때수건"],"tip":"붉은(초기) 튼살이 흰(오래된) 튼살보다 반응이 나은 편이에요. 다만 국소 화장품의 개선 효과는 제한적이에요.","am":[],"pm":["무향 약산성 클렌저 (짧게)"]},{"id":"body-stretch-white-lotion","name":"흰 튼살(오래된) · 로션·크림","short":"흰 튼살 · 로션","badge":"바디 보습","status":"ok","cat":"body","act":"barrier","acts":["barrier"],"shopIds":["body-stretch-white-lotion"],"shopHead":"흰 튼살 로션·크림 3종 성분 비교","ing":"시어버터·세라마이드 크림","ingNote":"시어버터·세라마이드는 결만 부드럽게 — 흰 튼살은 거의 안 없어져요","prod":"시어버터·세라마이드 바디 크림","prodK":"바디 로션","dose":"하루 2번 · 마사지 2분","how":["샤워 후 크림을 두껍게, 위로 쓸어 올리듯","건조하면 더 자주 덧바르기","레이저·미세침은 시술 영역 — 피부과 상담"],"bans":["크림으로 없애려고 강한 각질 제거","비싼 크림만 반복 구매하기"],"tip":"흰 튼살은 크림으로 거의 없어지지 않아요. 레이저·미세침도 완전한 제거는 아니고 시술 영역이라, 시술 전 피부과 상담이 필요합니다.","am":[],"pm":["시어버터·세라마이드 크림 (하루 2번)"]},{"id":"body-stretch-white-wash","name":"흰 튼살(오래된) · 바디워시","short":"흰 튼살 · 워시","badge":"순한 바디 세정","status":"ok","cat":"body","act":"barrier","acts":["barrier"],"shopIds":["body-stretch-white-wash"],"shopHead":"흰 튼살 바디워시 3종 성분 비교","ing":"무향 약산성 클렌저","ingNote":"강한 각질 제거 없이 무향 약산성 클렌저로 씻고 크림을 두껍게 덮어요","prod":"무향 약산성 클렌저","prodK":"바디워시","dose":"하루 1번 · 미지근한 물","how":["미지근한 물로 10분 안에 씻기","물기를 살짝만 닦고 3분 안에 크림","건조하면 더 자주 덧바르기"],"bans":["크림으로 없애려고 강한 각질 제거","뜨거운 물·때수건"],"tip":"흰 튼살은 크림으로 거의 없어지지 않아요. 레이저·미세침도 완전한 제거는 아니고 시술 영역이라, 시술 전 피부과 상담이 필요합니다.","am":[],"pm":["무향 약산성 클렌저 (짧게)"]}];
  for (i = 0; i < NEWR.length; i++) RESULTS.push(NEWR[i]);
  var NH = {"body-kp-rough-lotion":["때수건·거친 스크럽 금지","샤워 후 3분 안에 우레아·락틱 로션","붉은 부위엔 각질제 없이 보습만"],"body-kp-rough-wash":["BHA 워시는 1~2분 두었다 헹구기","때수건 대신 부드러운 샤워볼","같은 날 각질제 로션은 겹치지 않기"],"body-kp-red-lotion":["뜨거운 물·사우나 피하기","샤워 후 3분 안에 무향 보습 얇게","각질제는 이틀에 1번부터"],"body-kp-red-wash":["미지근한 물로 10분 안에 씻기","거품 적은 무향 클렌저로 짧게","씻은 뒤 3분 안에 보습 덮기"],"body-bacne-lotion":["샤워 뒤 3분 안에 얇게 바르기","운동 뒤 30분 안에 샤워·옷 갈아입기","향·멘톨이 따가우면 무향으로 바꾸기"],"body-bacne-wash":["등·가슴에 1~2분 두었다 헹구기","린스·샴푸 잔여물까지 헹구기","때수건 대신 손으로만 씻기"],"body-bacne-malassezia-lotion":["약국 케토코나졸 샴푸 주 2회 + 무향 보습","운동 뒤 30분 안에 씻고 옷 갈아입기","4주 써도 그대로면 피부과 진료"],"body-bacne-malassezia-wash":["케토코나졸 샴푸는 주 2회 3~5분","그 사이엔 티트리·살리실산 워시","4주 써도 그대로면 피부과 진료"],"body-callus-thick-lotion":["마른 발에 칼·면도날 금지","미온수 족욕 후 우레아 크림 바르기","크림 위에 면양말 신고 자기"],"body-callus-thick-wash":["발을 3분 불린 뒤 워시로 씻기","알갱이 스크럽은 주 1~2회만","씻은 뒤 우레아 풋크림 두껍게"],"body-heel-crack-lotion":["갈라진 틈 손으로 뜯지 않기","족욕 후 우레아 크림 + 바세린 덮고 양말","맨발로 마른 바닥 다니지 않기"],"body-heel-crack-wash":["갈라진 발엔 스크럽 금지","미지근한 물로 짧게 씻기","3분 안에 우레아 크림 덮기"],"body-underarm-dark-lotion":["씻고 접힌 부위까지 잘 말리기","마찰 적은 헐렁한 옷 입기","제모는 3~5일 쉬고 진정부터 하기"],"body-underarm-dark-wash":["접힌 부위는 30초만 두고 헹구기","씻은 뒤 완전히 말리기","거친 스크럽·면도날 금지"],"body-cellulite-lotion":["샤워 후 위로 쓸어 올리듯 3분 마사지","카페인 로션은 매일 꾸준히","근력 운동과 체중 관리 같이 하기"],"body-cellulite-wash":["씻으며 위로 쓸어 올리듯 문지르기","씻은 뒤 보습 로션으로 3분 마사지","근력 운동과 체중 관리 같이 하기"],"body-elbows-lotion":["샤워 후 3분 안에 로션 바르기","팔꿈치·무릎은 크림 덮어 두기","각질은 손으로 뜯지 않기"],"body-elbows-wash":["거품을 1~2분 두었다 헹구기","주 1회만 부드럽게 문지르기","씻은 뒤 3분 안에 보습"],"body-dry-lotion":["샤워는 미지근한 물로 10분 안에","물기를 살짝만 닦고 3분 안에 크림","가려우면 긁지 말고 한 번 더 덧바르기"],"body-dry-wash":["미지근한 물로 10분 안에 씻기","무향 약산성 클렌저로 짧게","물기를 살짝만 닦고 3분 안에 크림"],"body-odor-lotion":["샤워 뒤 겨드랑이까지 잘 말리기","데오도란트는 마른 피부에 바르기","같은 옷 이틀 연속 입지 않기"],"body-odor-wash":["겨드랑이·가슴·발은 1분 안에 헹구기","샤워 뒤 완전히 말리기","같은 옷 이틀 연속 입지 않기"],"body-ingrown-lotion":["면도는 같은 방향으로 한 번만","면도 직후 각질 제거·스크럽 금지","48시간 뒤부터 BHA를 얇게"],"body-ingrown-wash":["면도 직후 며칠은 무향 클렌저로","48시간 뒤부터 BHA 워시 1분","붉은 자리는 짜지 말고 진정만"],"body-stretch-red-lotion":["붉을 때 스크럽·거친 마사지 금지","판테놀·오일 보습을 하루 2~3번","생긴 뒤 빨리 시작, 화장품 효과는 제한적"],"body-stretch-red-wash":["미지근한 물로 짧게 씻기","무향 약산성 클렌저로 부드럽게","씻은 뒤 3분 안에 크림 덮기"],"body-stretch-white-lotion":["샤워 후 크림을 두껍게, 위로 밀어 올리기","건조하면 바로 덧바르기","레이저·미세침은 피부과 상담 뒤에"],"body-stretch-white-wash":["강한 각질 제거로 없애려 하지 않기","무향 약산성 클렌저로 짧게","씻은 뒤 3분 안에 크림 덮기"]};
  for (var hk in NH) HOME[hk] = NH[hk];
  var LR = {"kp-rough":"body-kp-rough-lotion","callus-thick":"body-callus-thick-lotion"};
  for (i = 0; i < LOG_STATES.length; i++) { if (LR[LOG_STATES[i]]) LOG_STATES[i] = LR[LOG_STATES[i]]; }
  var NC = [{"key":"body-kp-rough-lotion","name":"모공각화증(닭살) 로션·크림 3종 비교","lead":"닭살은 우레아·락틱·살리실산 중 무엇을, 얼마나 쓰느냐로 갈려요 — 우레아 10%는 매일, 락틱 12%는 빠르게(주 3~4회부터), SA 로션은 BHA 0.1%로 순하게.","products":[{"brand":"파마라인","name":"우레아 10% 바디밀크","size":"500g","price":"23,800원","store":"쿠팡","checked":"2026-12-16","per10":"476원","unit":"g","posText":"전성분 26개 · 우레아 10%(100,000ppm)","disclosed":"우레아 10%","note":"100,000ppm · 향(파우더리)","texture":"꾸덕한 바디밀크(향 있음)","avoid":"향 예민·얼굴","pick":"10g당 476원 · 우레아 10% 최저 단가로 넉넉히","url":"https://link.coupang.com/a/jf6Nex3OVg","linkStore":"쿠팡"},{"brand":"엠락틴","name":"락틱애씨드 12% 바디로션","size":"225g","price":"24,890원","store":"쿠팡","checked":"2026-12-16","per10":"1,106원","unit":"g","posText":"전성분 2번째 / 총 12개","disclosed":"락틱애씨드 12%(암모늄락테이트)","note":"에탄올·향료 없음 · 미네랄오일 베이스","texture":"묽은 로션(미네랄오일 베이스)","avoid":"민감·장벽 약한 피부(따가움)","pick":"빠른 각질 정리 · 주 3~4회부터","url":"https://link.coupang.com/a/jlykZ6VJ6G","linkStore":"쿠팡"},{"brand":"세타필","name":"닭살피부케어 SA 로션","size":"473ml","price":"18,810원","store":"쿠팡","checked":"2026-12-16","per10":"398원","unit":"ml","posText":"글루코노락톤 6번째 / 총 21개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"글루코노락톤·만델릭애씨드·나이아신아마이드 15번째","texture":"산뜻한 로션(시어버터 베이스)","avoid":"산 성분이 따가운 민감 피부","pick":"BHA 0.1%+PHA+나이아신 · 매일 순한 각질","url":"https://link.coupang.com/a/jf58o4Fk8i","linkStore":"쿠팡"}]},{"key":"body-kp-rough-wash","name":"모공각화증(닭살) 바디워시 3종 비교","lead":"씻는 단계에서 각질을 녹이는 BHA·AHA 워시 — 살리실산 농도와 향 유무를 보고 고르세요.","products":[{"brand":"세타필","name":"등드름 각질제거 SA 바디워시","size":"473ml","price":"17,760원","store":"쿠팡","checked":"2026-12-16","per10":"375원","unit":"ml","posText":"글루코노락톤 5번째 / 총 22개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"무향 · PHA+나이아신아마이드 18번째","texture":"묽은 젤 · 저거품 무향","avoid":"상처·풍성한 거품 원할 때","pick":"BHA 0.1%+AHA+PHA 매일 각질·등드름","url":"https://link.coupang.com/a/jh5Ts34poW","linkStore":"쿠팡"},{"brand":"해피바스","name":"오리지널 컬렉션 바디워시 자몽향","size":"910g","price":"7,750원","store":"쿠팡","checked":"2026-12-16","per10":"85원","unit":"g","posText":"전성분 16개 · 살리실릭애씨드 0.5%","disclosed":"살리실릭애씨드 0.5%","note":"약산성 · 자몽향","texture":"약산성 젤 워시(자몽향)","avoid":"무향 원할 때·향 예민","pick":"10g당 85원 · 살리실산 0.5% 대용량","url":"https://link.coupang.com/a/jwtZn72gbk","linkStore":"쿠팡"},{"brand":"바이오가","name":"등드름 바디워시 베타인살리실레이트","size":"1000ml","price":"22,680원","store":"쿠팡","checked":"2026-12-16","per10":"227원","unit":"ml","posText":"티트리잎추출물 7번째 · 살리실릭애씨드 18번째 · 베타인살리실레이트 21번째 / 총 26개","disclosed":"베타인살리실레이트 0.1%(1,000ppm)","note":"LHA·PHA 함께 · 향료 있음 · 약산성","texture":"약산성 젤 워시(티트리·유칼립투스향)","avoid":"향 예민·건조 피부 단독","pick":"1L 대용량 · BHA 3종(살리실산·LHA·베타인살리실레이트)","url":"https://link.coupang.com/a/jwt28oTYQu","linkStore":"쿠팡"}]},{"key":"body-kp-red-lotion","name":"붉은기 닭살 로션·크림 3종 비교","lead":"붉은기가 있으면 산 강도를 낮춰요 — 무향 세라마이드·오트밀로 장벽부터, SA 로션은 따가우면 이틀에 한 번만.","products":[{"brand":"일리윤","name":"세라마이드 아토 인텐시브 로션","size":"350ml","price":"12,870원","store":"쿠팡","checked":"2026-12-16","per10":"368원","unit":"ml","posText":"판테놀 7번째 / 총 58개 · 세라마이드 CPP 65.5ppm","disclosed":"세라마이드 CPP 65.5ppm·엔피 0.2ppm","note":"무향 · 판테놀 7번째","texture":"가벼운 무향 로션","avoid":"극건조 단독(가벼움)","pick":"무향 350ml 대용량 · 매일 보습","url":"https://link.coupang.com/a/jws8VvXWr6","linkStore":"쿠팡"},{"brand":"세타필","name":"닭살피부케어 SA 로션","size":"473ml","price":"18,810원","store":"쿠팡","checked":"2026-12-16","per10":"398원","unit":"ml","posText":"글루코노락톤 6번째 / 총 21개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"글루코노락톤·만델릭애씨드·나이아신아마이드 15번째","texture":"산뜻한 로션(시어버터 베이스)","avoid":"산 성분이 따가운 민감 피부","pick":"BHA 0.1%+PHA+나이아신 · 매일 순한 각질","url":"https://link.coupang.com/a/jf58o4Fk8i","linkStore":"쿠팡"},{"brand":"아비노","name":"스킨 릴리프 모이스처라이징 로션","size":"532ml","price":"16,920원","store":"쿠팡","checked":"2026-12-16","per10":"318원","unit":"ml","posText":"귀리커넬오일 3번째 / 총 14개","disclosed":"미공개","note":"귀리커넬오일 3번째·귀리커넬추출물 4번째 · 무향","texture":"도톰한 무향 로션","avoid":"지성·가벼운 젤 원할 때","pick":"가려운 극건조에 532ml 대용량","url":"https://link.coupang.com/a/jfYnt1hrOu","linkStore":"쿠팡"}]},{"key":"body-kp-red-wash","name":"붉은기 닭살 바디워시 3종 비교","lead":"붉은기 있는 닭살엔 각질제 워시 대신 무향·약산성 클렌저를 고르고, 부드럽게 씻어 내세요.","products":[{"brand":"일리윤","name":"세라마이드 아토 6.0 탑투토 워시","size":"1L","price":"14,800원","store":"쿠팡","checked":"2026-12-16","per10":"148원","unit":"ml","posText":"세라마이드엔피 20번째 / 총 27개","disclosed":"세라마이드엔피 10ppb","note":"무향 · 약산성 · 얼굴·몸·머리 겸용","texture":"무향 약산성 젤 워시","avoid":"진한 피지·메이크업 세정 원할 때","pick":"무향 1L 대용량 · 온 가족 데일리","url":"https://link.coupang.com/a/jwtlqUzsMS","linkStore":"쿠팡"},{"brand":"세타필","name":"젠틀 스킨 클렌저","size":"473ml","price":"9,490원","store":"쿠팡","checked":"2026-12-16","per10":"201원","unit":"ml","posText":"판테놀 4번째 / 총 10개","disclosed":"미공개","note":"무향 · 무거품","texture":"크리미한 무향 클렌저","avoid":"피지 많은 등·가슴 단독","pick":"무향 10성분 · 건조·민감 데일리","url":"https://link.coupang.com/a/jh5SMKWkjQ","linkStore":"쿠팡"},{"brand":"일리윤","name":"세라마이드 아토 5.0 약산성 저자극 젠틀 스킨 클렌저","size":"400ml","price":"9,970원","store":"쿠팡","checked":"2026-12-16","per10":"249원","unit":"ml","posText":"글루코노락톤 19번째 / 총 43개 · 세라마이드엔피 36번째(4ppm)","disclosed":"세라마이드엔피 4ppm","note":"무향 · 약산성","texture":"크림 타입 약산성 클렌저","avoid":"진한 세정 원할 때","pick":"무향 약산성 · 400ml 9,970원","url":"https://link.coupang.com/a/jwtnxIGx8C","linkStore":"쿠팡"}]},{"key":"body-bacne-lotion","name":"등드름·가슴드름 로션·미스트 3종 비교","lead":"등드름 데일리 로션은 나이아신아마이드·살리실산(+)에 우레아·티트리오일까지 붙여 고르고, 손이 안 닿으면 미스트로.","products":[{"brand":"더마비","name":"AC 컨트롤 바디로션","size":"400ml","price":"14,500원","store":"올리브영","checked":"2026-12-16","per10":"363원","unit":"ml","posText":"나이아신아마이드 5번째 / 총 48개 · 살리실릭애씨드 30번째","disclosed":"미공개(등드름·미백 2중 기능성)","note":"나이아신아마이드 5번째 · 페퍼민트오일·멘톨","texture":"산뜻한 민트향 로션","avoid":"향(페퍼민트·멘톨) 예민","pick":"등드름 전용 데일리 로션 · 나이아신 5번째","url":"https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000183376","linkStore":"올리브영"},{"brand":"메디큐브","name":"레드 클리어 캡슐 바디로션","size":"230ml","price":"26,600원","store":"올리브영","checked":"2026-12-16","per10":"1,157원","unit":"ml","posText":"우레아 2번째 · 나이아신아마이드 4번째 / 총 33개 · 살리실릭애씨드 30번째","disclosed":"미공개","note":"우레아·나이아신·살리실산·티트리오일·글라이콜릭·글루코노락톤 · 향료 18번째","texture":"가벼운 로션(향 있음)","avoid":"향 예민·임신·수유(살리실산)","pick":"우레아·BHA·AHA·PHA 트러블·각질 겸용","url":"https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000224764","linkStore":"올리브영"},{"brand":"낫포유","name":"클리어 바디미스트","size":"200ml","price":"17,900원","store":"쿠팡","checked":"2026-12-16","per10":"895원","unit":"ml","posText":"나이아신아마이드 4번째·베타인살리실레이트 9번째 / 총 41개","disclosed":"미공개(나이아신아마이드 약 2% 추정)","note":"에탄올 2번째 · 무향","texture":"분사형 워터 미스트(에탄올)","avoid":"에탄올에 따가운 민감 피부","pick":"등·가슴 손 안 닿는 곳 분사 · BHA·PHA·LHA","url":"https://link.coupang.com/a/jlyj9tVgw8","linkStore":"쿠팡"}]},{"key":"body-bacne-wash","name":"등드름·가슴드름 바디워시 3종 비교","lead":"등드름 워시는 살리실산(BHA) 함량과 약산성 여부가 핵심 — 1~2분 두었다 헹구고, 향·멘톨 자극을 확인하세요.","products":[{"brand":"세타필","name":"등드름 각질제거 SA 바디워시","size":"473ml","price":"17,760원","store":"쿠팡","checked":"2026-12-16","per10":"375원","unit":"ml","posText":"글루코노락톤 5번째 / 총 22개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"무향 · PHA+나이아신아마이드 18번째","texture":"묽은 젤 · 저거품 무향","avoid":"상처·풍성한 거품 원할 때","pick":"BHA 0.1%+AHA+PHA 매일 각질·등드름","url":"https://link.coupang.com/a/jh5Ts34poW","linkStore":"쿠팡"},{"brand":"바이오가","name":"등드름 바디워시 베타인살리실레이트","size":"1000ml","price":"22,680원","store":"쿠팡","checked":"2026-12-16","per10":"227원","unit":"ml","posText":"티트리잎추출물 7번째 · 살리실릭애씨드 18번째 · 베타인살리실레이트 21번째 / 총 26개","disclosed":"베타인살리실레이트 0.1%(1,000ppm)","note":"LHA·PHA 함께 · 향료 있음 · 약산성","texture":"약산성 젤 워시(티트리·유칼립투스향)","avoid":"향 예민·건조 피부 단독","pick":"1L 대용량 · BHA 3종(살리실산·LHA·베타인살리실레이트)","url":"https://link.coupang.com/a/jwt28oTYQu","linkStore":"쿠팡"},{"brand":"해피바스","name":"딥클린 티트리 아크네케어 바디워시","size":"900g","price":"9,900원","store":"올리브영","checked":"2026-12-16","per10":"110원","unit":"g","posText":"살리실릭애씨드 8번째 / 총 36개","disclosed":"살리실릭애씨드 0.5%","note":"티트리·시카·비타민캡슐 · 우디 허브향","texture":"뽀득한 젤 워시(우디 허브향)","avoid":"건조함·향 예민","pick":"살리실산 0.5% 기능성 · 900g 대용량","url":"https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000202527","linkStore":"올리브영"}]},{"key":"body-bacne-malassezia-lotion","name":"가려운 등드름(말라세지아 의심) 로션 3종 비교","lead":"말라세지아 의심이면 자극 적은 무향 보습으로 장벽만 지켜요 — 비교표는 보조이고, 약국 케토코나졸 샴푸(주 2회)가 먼저예요.","products":[{"brand":"일리윤","name":"세라마이드 아토 인텐시브 로션","size":"350ml","price":"12,870원","store":"쿠팡","checked":"2026-12-16","per10":"368원","unit":"ml","posText":"판테놀 7번째 / 총 58개 · 세라마이드 CPP 65.5ppm","disclosed":"세라마이드 CPP 65.5ppm·엔피 0.2ppm","note":"무향 · 판테놀 7번째","texture":"가벼운 무향 로션","avoid":"극건조 단독(가벼움)","pick":"무향 350ml 대용량 · 매일 보습","url":"https://link.coupang.com/a/jws8VvXWr6","linkStore":"쿠팡"},{"brand":"아비노","name":"스킨 릴리프 모이스처라이징 로션","size":"532ml","price":"16,920원","store":"쿠팡","checked":"2026-12-16","per10":"318원","unit":"ml","posText":"귀리커넬오일 3번째 / 총 14개","disclosed":"미공개","note":"귀리커넬오일 3번째·귀리커넬추출물 4번째 · 무향","texture":"도톰한 무향 로션","avoid":"지성·가벼운 젤 원할 때","pick":"가려운 극건조에 532ml 대용량","url":"https://link.coupang.com/a/jfYnt1hrOu","linkStore":"쿠팡"},{"brand":"일리윤","name":"세라마이드 아토 집중크림","size":"230ml","price":"13,300원","store":"쿠팡","checked":"2026-12-16","per10":"578원","unit":"ml","posText":"세라마이드엔피 16번째 / 총 45개","disclosed":"세라마이드엔피 0.76%·CPP-40 7,622ppm","note":"무향","texture":"되직한 무향 크림","avoid":"가벼운 젤 원할 때","pick":"가성비 무향 장벽 크림","url":"https://link.coupang.com/a/jfYgMDYXnw","linkStore":"쿠팡"}]},{"key":"body-bacne-malassezia-wash","name":"가려운 등드름(말라세지아 의심) 워시 3종 비교","lead":"가렵고 같은 크기 뾰루지가 땀 뒤 반복되면 진균(말라세지아)일 수 있어요 — 항진균 약국 샴푸(주 2회)와 번갈아 쓸 보조 워시로 고르세요.","products":[{"brand":"아로마티카","name":"티트리 퓨리파잉 샴푸","size":"400ml","price":"14,200원","store":"쿠팡","checked":"2026-12-16","per10":"355원","unit":"ml","posText":"티트리잎오일 11번째(2,860ppm) / 총 41개 · 살리실릭애씨드 21번째","disclosed":"티트리잎오일 0.29%(2,860ppm)","note":"살리실릭애씨드 21번째 · 멘톨 5번째","texture":"멘톨 쿨링 젤 샴푸","avoid":"두피 건조·향 예민","pick":"티트리 0.29%+살리실산 · 두피·등 겸용","url":"https://link.coupang.com/a/jmPyKARmoK","linkStore":"쿠팡"},{"brand":"바이오가","name":"등드름 바디워시 베타인살리실레이트","size":"1000ml","price":"22,680원","store":"쿠팡","checked":"2026-12-16","per10":"227원","unit":"ml","posText":"티트리잎추출물 7번째 · 살리실릭애씨드 18번째 · 베타인살리실레이트 21번째 / 총 26개","disclosed":"베타인살리실레이트 0.1%(1,000ppm)","note":"LHA·PHA 함께 · 향료 있음 · 약산성","texture":"약산성 젤 워시(티트리·유칼립투스향)","avoid":"향 예민·건조 피부 단독","pick":"1L 대용량 · BHA 3종(살리실산·LHA·베타인살리실레이트)","url":"https://link.coupang.com/a/jwt28oTYQu","linkStore":"쿠팡"},{"brand":"해피바스","name":"딥클린 티트리 아크네케어 바디워시","size":"900g","price":"9,900원","store":"올리브영","checked":"2026-12-16","per10":"110원","unit":"g","posText":"살리실릭애씨드 8번째 / 총 36개","disclosed":"살리실릭애씨드 0.5%","note":"티트리·시카·비타민캡슐 · 우디 허브향","texture":"뽀득한 젤 워시(우디 허브향)","avoid":"건조함·향 예민","pick":"살리실산 0.5% 기능성 · 900g 대용량","url":"https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000202527","linkStore":"올리브영"}]},{"key":"body-callus-thick-lotion","name":"두꺼운 굳은살 풋크림 3종 비교","lead":"굳은살은 우레아 10%를 두껍게 바르고 양말로 덮는 게 기본 — 80~100ml 풋크림과 500g 바디밀크의 단가 차이를 보세요.","products":[{"brand":"더마비","name":"우레아 9.8 풋크림","size":"80ml","price":"6,800원","store":"쿠팡","checked":"2026-12-16","per10":"850원","unit":"ml","posText":"우레아 2번째 / 총 39개","disclosed":"우레아 10%(전성분 표기)","note":"제품명 9.8% · 전성분에는 우레아 10% 표기 · 향료","texture":"꾸덕한 풋크림(향 있음)","avoid":"갈라진 상처·향 예민","pick":"후기 3천 건대 스테디셀러","url":"https://link.coupang.com/a/jf6ajtWYcS","linkStore":"쿠팡"},{"brand":"넬라","name":"우레아 10 풋크림","size":"100ml","price":"9,410원","store":"쿠팡","checked":"2026-12-16","per10":"941원","unit":"ml","posText":"우레아 2번째 / 총 32개 · 락틱애씨드 11번째","disclosed":"우레아 10%","note":"세라마이드엔피 12번째 · 멘톨 18번째·향료","texture":"크림(멘톨 쿨링·향료)","avoid":"멘톨·향료 예민","pick":"우레아 10%+락틱+세라마이드 · 100ml","url":"https://link.coupang.com/a/jlylR0LyaO","linkStore":"쿠팡"},{"brand":"파마라인","name":"우레아 10% 바디밀크","size":"500g","price":"23,800원","store":"쿠팡","checked":"2026-12-16","per10":"476원","unit":"g","posText":"전성분 26개 · 우레아 10%(100,000ppm)","disclosed":"우레아 10%","note":"100,000ppm · 향(파우더리)","texture":"꾸덕한 바디밀크(향 있음)","avoid":"향 예민·얼굴","pick":"10g당 476원 · 우레아 10% 최저 단가로 넉넉히","url":"https://link.coupang.com/a/jf6Nex3OVg","linkStore":"쿠팡"}]},{"key":"body-callus-thick-wash","name":"두꺼운 굳은살 풋워시·스크럽 3종 비교","lead":"발 각질은 락틱·글라이콜릭·살리실산 워시로 불려 씻어요 — 매일 버퍼로 밀지 말고 물리적 스크럽은 주 1~2회만.","products":[{"brand":"온더바디","name":"코튼풋 발각질벗자 풋필링 스크럽","size":"150g×5","price":"27,660원","store":"쿠팡","checked":"2026-12-16","per10":"369원","unit":"g","posText":"락틱애씨드 3번째 · 살리실릭애씨드 15번째 / 총 19개","disclosed":"미공개","note":"변성알코올 2번째 · 향료 없음","texture":"AHA 각질 워시(변성알코올)","avoid":"갈라진 상처·향 예민","pick":"락틱·글라이콜릭·살리실산 AHA·BHA 풋필링","url":"https://link.coupang.com/a/jwtw52HPzw","linkStore":"쿠팡"},{"brand":"소프리스","name":"풋 스크럽 샴푸","size":"280ml×3","price":"39,000원","store":"쿠팡","checked":"2026-12-16","per10":"464원","unit":"ml","posText":"마이크로크리스탈린셀룰로오스 10번째 / 총 39개","disclosed":"미공개","note":"향료 있음 · 멘톨","texture":"미세 호호바 스크럽 젤(멘톨)","avoid":"상처·향 예민","pick":"호호바 알갱이 각질 스크럽 · 3개 묶음","url":"https://link.coupang.com/a/jwtAMOUU5Q","linkStore":"쿠팡"},{"brand":"온더바디","name":"발을씻자 코튼 풋샴푸 레몬민트향","size":"510ml","price":"6,400원","store":"쿠팡","checked":"2026-12-16","per10":"125원","unit":"ml","posText":"락틱애씨드 32번째 · 살리실릭애씨드 33번째 / 총 64개","disclosed":"복숭아즙 10ppm·코튼씨오일 0.001ppm","note":"멘톨·향료 · 분사형","texture":"분사형 쿨링 풋샴푸(멘톨·향료)","avoid":"향 예민·상처","pick":"발만 따로 씻는 분사형 · 510ml 6,400원","url":"https://link.coupang.com/a/jwty75aMtE","linkStore":"쿠팡"}]},{"key":"body-heel-crack-lotion","name":"갈라진 뒤꿈치 풋크림 3종 비교","lead":"갈라진 뒤꿈치는 우레아 크림 위에 바세린을 덮어 가두는 게 핵심 — 향·멘톨 자극 여부를 확인하세요.","products":[{"brand":"더마비","name":"우레아 9.8 풋크림","size":"80ml","price":"6,800원","store":"쿠팡","checked":"2026-12-16","per10":"850원","unit":"ml","posText":"우레아 2번째 / 총 39개","disclosed":"우레아 10%(전성분 표기)","note":"제품명 9.8% · 전성분에는 우레아 10% 표기 · 향료","texture":"꾸덕한 풋크림(향 있음)","avoid":"갈라진 상처·향 예민","pick":"후기 3천 건대 스테디셀러","url":"https://link.coupang.com/a/jf6ajtWYcS","linkStore":"쿠팡"},{"brand":"넬라","name":"우레아 10 풋크림","size":"100ml","price":"9,410원","store":"쿠팡","checked":"2026-12-16","per10":"941원","unit":"ml","posText":"우레아 2번째 / 총 32개 · 락틱애씨드 11번째","disclosed":"우레아 10%","note":"세라마이드엔피 12번째 · 멘톨 18번째·향료","texture":"크림(멘톨 쿨링·향료)","avoid":"멘톨·향료 예민","pick":"우레아 10%+락틱+세라마이드 · 100ml","url":"https://link.coupang.com/a/jlylR0LyaO","linkStore":"쿠팡"},{"brand":"바세린","name":"프로텍팅 젤리","size":"100ml×2","price":"4,330원","store":"쿠팡","checked":"2026-12-16","per10":"217원","unit":"ml","posText":"전성분 1개","disclosed":"페트롤라툼 100%","note":"무향","texture":"고체 오클루시브 젤","avoid":"땀띠·모공 막힘 우려 부위","pick":"풋크림 위 덮어 수분 가두기","url":"https://link.coupang.com/a/jf6b9FN2t2","linkStore":"쿠팡"}]},{"key":"body-heel-crack-wash","name":"갈라진 뒤꿈치 바디워시 3종 비교","lead":"갈라진 발엔 각질 스크럽 대신 무향·약산성 클렌저로 자극 없이 씻고, 물기를 살짝만 닦은 뒤 3분 안에 크림을 바르세요.","products":[{"brand":"일리윤","name":"세라마이드 아토 6.0 탑투토 워시","size":"1L","price":"14,800원","store":"쿠팡","checked":"2026-12-16","per10":"148원","unit":"ml","posText":"세라마이드엔피 20번째 / 총 27개","disclosed":"세라마이드엔피 10ppb","note":"무향 · 약산성 · 얼굴·몸·머리 겸용","texture":"무향 약산성 젤 워시","avoid":"진한 피지·메이크업 세정 원할 때","pick":"무향 1L 대용량 · 온 가족 데일리","url":"https://link.coupang.com/a/jwtlqUzsMS","linkStore":"쿠팡"},{"brand":"세타필","name":"젠틀 스킨 클렌저","size":"473ml","price":"9,490원","store":"쿠팡","checked":"2026-12-16","per10":"201원","unit":"ml","posText":"판테놀 4번째 / 총 10개","disclosed":"미공개","note":"무향 · 무거품","texture":"크리미한 무향 클렌저","avoid":"피지 많은 등·가슴 단독","pick":"무향 10성분 · 건조·민감 데일리","url":"https://link.coupang.com/a/jh5SMKWkjQ","linkStore":"쿠팡"},{"brand":"일리윤","name":"세라마이드 아토 5.0 약산성 저자극 젠틀 스킨 클렌저","size":"400ml","price":"9,970원","store":"쿠팡","checked":"2026-12-16","per10":"249원","unit":"ml","posText":"글루코노락톤 19번째 / 총 43개 · 세라마이드엔피 36번째(4ppm)","disclosed":"세라마이드엔피 4ppm","note":"무향 · 약산성","texture":"크림 타입 약산성 클렌저","avoid":"진한 세정 원할 때","pick":"무향 약산성 · 400ml 9,970원","url":"https://link.coupang.com/a/jwtnxIGx8C","linkStore":"쿠팡"}]},{"key":"body-underarm-dark-lotion","name":"겨드랑이·사타구니 착색 로션 3종 비교","lead":"접힌 부위 색소는 나이아신아마이드·트라넥삼산 로션을 얇게, 따가우면 보습만 — 고농도 산·레티놀은 쓰지 마세요.","products":[{"brand":"APLB","name":"트라넥삼산 나이아신아마이드 바디로션","size":"300ml","price":"20,300원","store":"쿠팡","checked":"2026-12-16","per10":"677원","unit":"ml","posText":"트라넥삼산 19번째·나이아신아마이드 20번째 / 총 39개","disclosed":"Tranex Niac Cen 29.5%","note":"무향 · 스쿠알란 26번째","texture":"가벼운 무향 로션","avoid":"상처·염증 부위","pick":"접힌 부위 색소·톤 정돈","url":"https://link.coupang.com/a/jlypFlc24y","linkStore":"쿠팡"},{"brand":"APLB","name":"카페인 나이아신아마이드 바디로션","size":"300ml","price":"16,240원","store":"쿠팡","checked":"2026-12-16","per10":"541원","unit":"ml","posText":"카페인 19번째·나이아신아마이드 20번째 / 총 40개","disclosed":"Caffein Niacin Cen 29.5%","note":"무향 · 스쿠알란 26번째","texture":"가벼운 무향 로션","avoid":"레티놀과 같은 날","pick":"카페인+나이아신 · 10ml당 541원","url":"https://link.coupang.com/a/jlyoC2Zv1o","linkStore":"쿠팡"},{"brand":"더마비","name":"AC 컨트롤 바디로션","size":"400ml","price":"14,500원","store":"올리브영","checked":"2026-12-16","per10":"363원","unit":"ml","posText":"나이아신아마이드 5번째 / 총 48개 · 살리실릭애씨드 30번째","disclosed":"미공개(등드름·미백 2중 기능성)","note":"나이아신아마이드 5번째 · 페퍼민트오일·멘톨","texture":"산뜻한 민트향 로션","avoid":"향(페퍼민트·멘톨) 예민","pick":"등드름 전용 데일리 로션 · 나이아신 5번째","url":"https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000183376","linkStore":"올리브영"}]},{"key":"body-underarm-dark-wash","name":"겨드랑이·사타구니 착색 바디워시 3종 비교","lead":"접힌 부위는 살리실산 0.5% 약산성 워시로 각질만 부드럽게 정돈하고, 향 강한 데오·거친 스크럽은 피하세요.","products":[{"brand":"해피바스","name":"오리지널 컬렉션 바디워시 자몽향","size":"910g","price":"7,750원","store":"쿠팡","checked":"2026-12-16","per10":"85원","unit":"g","posText":"전성분 16개 · 살리실릭애씨드 0.5%","disclosed":"살리실릭애씨드 0.5%","note":"약산성 · 자몽향","texture":"약산성 젤 워시(자몽향)","avoid":"무향 원할 때·향 예민","pick":"10g당 85원 · 살리실산 0.5% 대용량","url":"https://link.coupang.com/a/jwtZn72gbk","linkStore":"쿠팡"},{"brand":"온더바디","name":"46cm 체취솔루션 데오드란트 약산성 바디워시 클린솝향","size":"600ml","price":"13,120원","store":"쿠팡","checked":"2026-12-16","per10":"219원","unit":"ml","posText":"전성분 65개 · 살리실릭애씨드·카페인·징크리시놀리에이트·만델릭애씨드","disclosed":"향료 1.21%","note":"클린솝향 · 약산성","texture":"약산성 젤 워시(클린솝향)","avoid":"향 예민","pick":"체취·각질 정돈을 한 번에 · 600ml","url":"https://link.coupang.com/a/jwtrOK2884","linkStore":"쿠팡"},{"brand":"세타필","name":"등드름 각질제거 SA 바디워시","size":"473ml","price":"17,760원","store":"쿠팡","checked":"2026-12-16","per10":"375원","unit":"ml","posText":"글루코노락톤 5번째 / 총 22개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"무향 · PHA+나이아신아마이드 18번째","texture":"묽은 젤 · 저거품 무향","avoid":"상처·풍성한 거품 원할 때","pick":"BHA 0.1%+AHA+PHA 매일 각질·등드름","url":"https://link.coupang.com/a/jh5Ts34poW","linkStore":"쿠팡"}]},{"key":"body-cellulite-lotion","name":"셀룰라이트 로션·오일 3종 비교","lead":"셀룰라이트는 크림으로 완전히 없어지지 않아요 — 카페인·나이아신 로션과 마사지 오일로 보습·마사지하는 보조로 고르세요.","products":[{"brand":"APLB","name":"카페인 나이아신아마이드 바디로션","size":"300ml","price":"16,240원","store":"쿠팡","checked":"2026-12-16","per10":"541원","unit":"ml","posText":"카페인 19번째·나이아신아마이드 20번째 / 총 40개","disclosed":"Caffein Niacin Cen 29.5%","note":"무향 · 스쿠알란 26번째","texture":"가벼운 무향 로션","avoid":"레티놀과 같은 날","pick":"카페인+나이아신 · 10ml당 541원","url":"https://link.coupang.com/a/jlyoC2Zv1o","linkStore":"쿠팡"},{"brand":"APLB","name":"트라넥삼산 나이아신아마이드 바디로션","size":"300ml","price":"20,300원","store":"쿠팡","checked":"2026-12-16","per10":"677원","unit":"ml","posText":"트라넥삼산 19번째·나이아신아마이드 20번째 / 총 39개","disclosed":"Tranex Niac Cen 29.5%","note":"무향 · 스쿠알란 26번째","texture":"가벼운 무향 로션","avoid":"상처·염증 부위","pick":"접힌 부위 색소·톤 정돈","url":"https://link.coupang.com/a/jlypFlc24y","linkStore":"쿠팡"},{"brand":"바이오오일","name":"스킨케어 오일","size":"200ml","price":"28,500원","store":"쿠팡","checked":"2026-12-16","per10":"1,425원","unit":"ml","posText":"미네랄오일 1번째 / 총 27개 · 레티닐팔미테이트 5번째","disclosed":"미공개","note":"향료 15번째 · 알파-비사보롤 13번째","texture":"가벼운 오일(향 있음)","avoid":"향 예민·얼굴 여드름","pick":"튼살 마사지 오일","url":"https://link.coupang.com/a/jlymJcT84O","linkStore":"쿠팡"}]},{"key":"body-cellulite-wash","name":"셀룰라이트 바디워시 3종 비교","lead":"카페인·살리실산이 든 워시로 씻으며 마사지하고, 근력 운동·체중 관리를 같이 하는 보조로 고르세요.","products":[{"brand":"온더바디","name":"46cm 체취솔루션 데오드란트 약산성 바디워시 클린솝향","size":"600ml","price":"13,120원","store":"쿠팡","checked":"2026-12-16","per10":"219원","unit":"ml","posText":"전성분 65개 · 살리실릭애씨드·카페인·징크리시놀리에이트·만델릭애씨드","disclosed":"향료 1.21%","note":"클린솝향 · 약산성","texture":"약산성 젤 워시(클린솝향)","avoid":"향 예민","pick":"체취·각질 정돈을 한 번에 · 600ml","url":"https://link.coupang.com/a/jwtrOK2884","linkStore":"쿠팡"},{"brand":"해피바스","name":"오리지널 컬렉션 바디워시 자몽향","size":"910g","price":"7,750원","store":"쿠팡","checked":"2026-12-16","per10":"85원","unit":"g","posText":"전성분 16개 · 살리실릭애씨드 0.5%","disclosed":"살리실릭애씨드 0.5%","note":"약산성 · 자몽향","texture":"약산성 젤 워시(자몽향)","avoid":"무향 원할 때·향 예민","pick":"10g당 85원 · 살리실산 0.5% 대용량","url":"https://link.coupang.com/a/jwtZn72gbk","linkStore":"쿠팡"},{"brand":"세타필","name":"등드름 각질제거 SA 바디워시","size":"473ml","price":"17,760원","store":"쿠팡","checked":"2026-12-16","per10":"375원","unit":"ml","posText":"글루코노락톤 5번째 / 총 22개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"무향 · PHA+나이아신아마이드 18번째","texture":"묽은 젤 · 저거품 무향","avoid":"상처·풍성한 거품 원할 때","pick":"BHA 0.1%+AHA+PHA 매일 각질·등드름","url":"https://link.coupang.com/a/jh5Ts34poW","linkStore":"쿠팡"}]},{"key":"body-elbows-lotion","name":"팔꿈치·무릎 색소·각질 로션 3종 비교","lead":"팔꿈치·무릎은 두꺼운 각질을 우레아·락틱로 불려 보습해요 — 우레아 10% 매일, 락틱 12% 주 3~4회, SA 로션 순하게.","products":[{"brand":"파마라인","name":"우레아 10% 바디밀크","size":"500g","price":"23,800원","store":"쿠팡","checked":"2026-12-16","per10":"476원","unit":"g","posText":"전성분 26개 · 우레아 10%(100,000ppm)","disclosed":"우레아 10%","note":"100,000ppm · 향(파우더리)","texture":"꾸덕한 바디밀크(향 있음)","avoid":"향 예민·얼굴","pick":"10g당 476원 · 우레아 10% 최저 단가로 넉넉히","url":"https://link.coupang.com/a/jf6Nex3OVg","linkStore":"쿠팡"},{"brand":"엠락틴","name":"락틱애씨드 12% 바디로션","size":"225g","price":"24,890원","store":"쿠팡","checked":"2026-12-16","per10":"1,106원","unit":"g","posText":"전성분 2번째 / 총 12개","disclosed":"락틱애씨드 12%(암모늄락테이트)","note":"에탄올·향료 없음 · 미네랄오일 베이스","texture":"묽은 로션(미네랄오일 베이스)","avoid":"민감·장벽 약한 피부(따가움)","pick":"빠른 각질 정리 · 주 3~4회부터","url":"https://link.coupang.com/a/jlykZ6VJ6G","linkStore":"쿠팡"},{"brand":"세타필","name":"닭살피부케어 SA 로션","size":"473ml","price":"18,810원","store":"쿠팡","checked":"2026-12-16","per10":"398원","unit":"ml","posText":"글루코노락톤 6번째 / 총 21개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"글루코노락톤·만델릭애씨드·나이아신아마이드 15번째","texture":"산뜻한 로션(시어버터 베이스)","avoid":"산 성분이 따가운 민감 피부","pick":"BHA 0.1%+PHA+나이아신 · 매일 순한 각질","url":"https://link.coupang.com/a/jf58o4Fk8i","linkStore":"쿠팡"}]},{"key":"body-elbows-wash","name":"팔꿈치·무릎 색소·각질 바디워시 3종 비교","lead":"팔꿈치·무릎은 살리실산 BHA 워시로 씻으며 각질을 정리하고, 주 1회만 부드럽게 문지르세요.","products":[{"brand":"세타필","name":"등드름 각질제거 SA 바디워시","size":"473ml","price":"17,760원","store":"쿠팡","checked":"2026-12-16","per10":"375원","unit":"ml","posText":"글루코노락톤 5번째 / 총 22개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"무향 · PHA+나이아신아마이드 18번째","texture":"묽은 젤 · 저거품 무향","avoid":"상처·풍성한 거품 원할 때","pick":"BHA 0.1%+AHA+PHA 매일 각질·등드름","url":"https://link.coupang.com/a/jh5Ts34poW","linkStore":"쿠팡"},{"brand":"바이오가","name":"등드름 바디워시 베타인살리실레이트","size":"1000ml","price":"22,680원","store":"쿠팡","checked":"2026-12-16","per10":"227원","unit":"ml","posText":"티트리잎추출물 7번째 · 살리실릭애씨드 18번째 · 베타인살리실레이트 21번째 / 총 26개","disclosed":"베타인살리실레이트 0.1%(1,000ppm)","note":"LHA·PHA 함께 · 향료 있음 · 약산성","texture":"약산성 젤 워시(티트리·유칼립투스향)","avoid":"향 예민·건조 피부 단독","pick":"1L 대용량 · BHA 3종(살리실산·LHA·베타인살리실레이트)","url":"https://link.coupang.com/a/jwt28oTYQu","linkStore":"쿠팡"},{"brand":"해피바스","name":"오리지널 컬렉션 바디워시 자몽향","size":"910g","price":"7,750원","store":"쿠팡","checked":"2026-12-16","per10":"85원","unit":"g","posText":"전성분 16개 · 살리실릭애씨드 0.5%","disclosed":"살리실릭애씨드 0.5%","note":"약산성 · 자몽향","texture":"약산성 젤 워시(자몽향)","avoid":"무향 원할 때·향 예민","pick":"10g당 85원 · 살리실산 0.5% 대용량","url":"https://link.coupang.com/a/jwtZn72gbk","linkStore":"쿠팡"}]},{"key":"body-dry-lotion","name":"바디 건조 로션 4종 비교","lead":"성분별로 고르면 오트밀(아비노) · 세라마이드(일리윤) · 시어버터(더바디샵), 이 핵심(시어버터+세라마이드+스쿠알란)을 한 번에 다 커버하려면 피지오겔 DMT가 맞아요.","products":[{"brand":"아비노","name":"스킨 릴리프 모이스처라이징 로션","size":"532ml","price":"16,920원","store":"쿠팡","checked":"2026-12-16","per10":"318원","unit":"ml","posText":"귀리커넬오일 3번째 / 총 14개","disclosed":"미공개","note":"귀리커넬오일 3번째·귀리커넬추출물 4번째 · 무향","texture":"도톰한 무향 로션","avoid":"지성·가벼운 젤 원할 때","pick":"[오트밀 대표] 당김·가려움 진정 532ml 대용량","url":"https://link.coupang.com/a/jfYnt1hrOu","linkStore":"쿠팡"},{"brand":"일리윤","name":"세라마이드 아토 인텐시브 로션","size":"350ml","price":"12,870원","store":"쿠팡","checked":"2026-12-16","per10":"368원","unit":"ml","posText":"판테놀 7번째 / 총 58개 · 세라마이드 CPP 65.5ppm","disclosed":"세라마이드 CPP 65.5ppm·엔피 0.2ppm","note":"무향 · 판테놀 7번째","texture":"가벼운 무향 로션","avoid":"극건조 단독(가벼움)","pick":"[세라마이드 대표] 무향 350ml · 매일 장벽 보습","url":"https://link.coupang.com/a/jws8VvXWr6","linkStore":"쿠팡"},{"brand":"더바디샵","name":"시어 바디 버터","size":"200ml","price":"29,600원","store":"쿠팡","checked":"2026-12-16","per10":"1,480원","unit":"ml","posText":"시어버터 2번째 / 총 22개","disclosed":"시어버터 13.9993%","note":"카카오씨드버터 4번째 · 향료 13번째","texture":"꾸덕한 버터 크림(향 있음)","avoid":"향 예민·등드름","pick":"[시어버터 대표] 갈라지는 심한 건조 마무리 밀폐","url":"https://link.coupang.com/a/jjtJuEB9z2","linkStore":"쿠팡"},{"brand":"피지오겔","name":"데일리 모이스쳐 테라피(DMT) 바디로션","size":"400ml×4 (1600ml)","price":"83,000원","store":"쿠팡","checked":"2026-12-16","per10":"519원","unit":"ml","posText":"시어버터 7번째 · 세라마이드엔피 9번째 · 스쿠알란 10번째 / 총 16개","disclosed":"미공개 (무향 · 16성분)","note":"400ml 4개 묶음 83,000원(1개당 20,750원) · 향료 없음","texture":"부드러운 무향 로션","avoid":"가벼운 수분 젤만 원할 때","pick":"[전체 커버 · 올인원] 시어버터+세라마이드+스쿠알란 한 병에","url":"https://link.coupang.com/a/jwwgc9am4W","linkStore":"쿠팡"}]},{"key":"body-dry-wash","name":"바디 건조 바디워시 3종 비교","lead":"세정 강도별 선택 — 매일 순하게 씻을 땐 일리윤 아토 6.0 젤, 당김이 크면 일리윤 5.0 크림, 따갑고 심하게 건조할 땐 무거품 세타필 젠틀이 맞아요.","products":[{"brand":"일리윤","name":"세라마이드 아토 6.0 탑투토 워시","size":"1L","price":"14,800원","store":"쿠팡","checked":"2026-12-16","per10":"148원","unit":"ml","posText":"세라마이드엔피 20번째 / 총 27개","disclosed":"세라마이드엔피 10ppb","note":"무향 · 약산성 · 얼굴·몸·머리 겸용","texture":"무향 약산성 젤 워시","avoid":"진한 피지·메이크업 세정 원할 때","pick":"무향 1L 대용량 · 온 가족 데일리","url":"https://link.coupang.com/a/jwtlqUzsMS","linkStore":"쿠팡"},{"brand":"세타필","name":"젠틀 스킨 클렌저","size":"473ml","price":"9,490원","store":"쿠팡","checked":"2026-12-16","per10":"201원","unit":"ml","posText":"판테놀 4번째 / 총 10개","disclosed":"미공개","note":"무향 · 무거품","texture":"크리미한 무향 클렌저","avoid":"피지 많은 등·가슴 단독","pick":"무향 10성분 · 건조·민감 데일리","url":"https://link.coupang.com/a/jh5SMKWkjQ","linkStore":"쿠팡"},{"brand":"일리윤","name":"세라마이드 아토 5.0 약산성 저자극 젠틀 스킨 클렌저","size":"400ml","price":"9,970원","store":"쿠팡","checked":"2026-12-16","per10":"249원","unit":"ml","posText":"글루코노락톤 19번째 / 총 43개 · 세라마이드엔피 36번째(4ppm)","disclosed":"세라마이드엔피 4ppm","note":"무향 · 약산성","texture":"크림 타입 약산성 클렌저","avoid":"진한 세정 원할 때","pick":"무향 약산성 · 400ml 9,970원","url":"https://link.coupang.com/a/jwtnxIGx8C","linkStore":"쿠팡"}]},{"key":"body-odor-lotion","name":"땀·체취 데오도란트(스틱·롤온) 3종 비교","lead":"체취는 향으로 덮기보다 무향 미네랄 데오로 냄새 균을 줄여요 — 씻고 완전히 말린 뒤 얇게 바르세요.","products":[{"brand":"크리스탈","name":"미네랄 데오도란트 스틱 무향","size":"40g","price":"6,900원","store":"쿠팡","checked":"2026-12-16","per10":"1,725원","unit":"g","posText":"전성분 1개","disclosed":"암모늄알룸 100%","note":"무향 · 알루미늄 클로로하이드레이트 없음","texture":"미네랄 소금 스틱","avoid":"향 있는 데오 원할 때","pick":"40g 1성분 무향 스틱","url":"https://link.coupang.com/a/jm4ZbBNVi8","linkStore":"쿠팡"},{"brand":"크리스탈","name":"바디 데오드란트 스틱","size":"120g","price":"12,630원","store":"쿠팡","checked":"2026-12-16","per10":"1,053원","unit":"g","posText":"전성분 1개(암모늄알룸)","disclosed":"암모늄알룸 100%","note":"무향 · 120g 대용량 · 쿠팡 파트너스 링크 생성 제한 상품","texture":"미네랄 소금 스틱","avoid":"향 있는 데오 원할 때","pick":"120g 대용량 · 10g당 1,053원","url":"https://www.coupang.com/vp/products/2175264440?itemId=3701443962","linkStore":"쿠팡"},{"brand":"크리스탈","name":"미네랄 바디 데오드란트 롤온 무향","size":"66ml×2","price":"20,000원","store":"쿠팡","checked":"2026-12-16","per10":"1,515원","unit":"ml","posText":"천연 미네랄 염(암모늄알룸) 베이스","disclosed":"미공개","note":"무향 · 2개 묶음 · 쿠팡 파트너스 링크 생성 제한 상품","texture":"롤온 액상","avoid":"알루미늄염 민감 피부","pick":"굴리지 않고 바르는 무향 롤온 2개","url":"https://www.coupang.com/vp/products/6714200077?itemId=23993219100","linkStore":"쿠팡"}]},{"key":"body-odor-wash","name":"땀·체취 데오 바디워시 3종 비교","lead":"체취 워시는 징크리시놀리에이트·살리실산·카페인으로 냄새 원인을 씻어 내고, 겨드랑이·가슴·발은 1분 안에 헹구세요.","products":[{"brand":"랩신","name":"제로시스 데오리셋 바디워시","size":"500ml","price":"10,900원","store":"쿠팡","checked":"2026-12-16","per10":"218원","unit":"ml","posText":"징크리시놀리에이트 26번째 / 총 35개 · 멘톨 24번째","disclosed":"미공개","note":"향료 8번째 · 징크리시놀리에이트·멘톨","texture":"쿨링 젤 워시(향 있음)","avoid":"멘톨·향 예민","pick":"체취·땀냄새 데오 세정","url":"https://link.coupang.com/a/jm41DsaZwG","linkStore":"쿠팡"},{"brand":"온더바디","name":"46cm 체취솔루션 데오드란트 약산성 바디워시 클린솝향","size":"600ml","price":"13,120원","store":"쿠팡","checked":"2026-12-16","per10":"219원","unit":"ml","posText":"전성분 65개 · 살리실릭애씨드·카페인·징크리시놀리에이트·만델릭애씨드","disclosed":"향료 1.21%","note":"클린솝향 · 약산성","texture":"약산성 젤 워시(클린솝향)","avoid":"향 예민","pick":"체취·각질 정돈을 한 번에 · 600ml","url":"https://link.coupang.com/a/jwtrOK2884","linkStore":"쿠팡"},{"brand":"세타필","name":"등드름 각질제거 SA 바디워시","size":"473ml","price":"17,760원","store":"쿠팡","checked":"2026-12-16","per10":"375원","unit":"ml","posText":"글루코노락톤 5번째 / 총 22개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"무향 · PHA+나이아신아마이드 18번째","texture":"묽은 젤 · 저거품 무향","avoid":"상처·풍성한 거품 원할 때","pick":"BHA 0.1%+AHA+PHA 매일 각질·등드름","url":"https://link.coupang.com/a/jh5Ts34poW","linkStore":"쿠팡"}]},{"key":"body-ingrown-lotion","name":"인그로운 헤어 진정 로션·젤 3종 비교","lead":"면도·제모 후 붉은 자리는 알로에 젤로 진정하고, 48시간 뒤부터 BHA(살리실산) 로션·미스트를 얇게 — 직후 각질 제거는 금지.","products":[{"brand":"아로마티카","name":"수딩 알로에 베라 젤","size":"500ml","price":"10,700원","store":"쿠팡","checked":"2026-12-16","per10":"214원","unit":"ml","posText":"알로에베라잎즙 1번째 / 총 9개","disclosed":"알로에베라잎즙 96%","note":"무향 · 9성분","texture":"수분 젤","avoid":"건조해 보습 단독으로 부족","pick":"면도·제모 뒤 진정 젤 · 500ml","url":"https://link.coupang.com/a/jfYrkVzoo8","linkStore":"쿠팡"},{"brand":"세타필","name":"닭살피부케어 SA 로션","size":"473ml","price":"18,810원","store":"쿠팡","checked":"2026-12-16","per10":"398원","unit":"ml","posText":"글루코노락톤 6번째 / 총 21개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"글루코노락톤·만델릭애씨드·나이아신아마이드 15번째","texture":"산뜻한 로션(시어버터 베이스)","avoid":"산 성분이 따가운 민감 피부","pick":"BHA 0.1%+PHA+나이아신 · 매일 순한 각질","url":"https://link.coupang.com/a/jf58o4Fk8i","linkStore":"쿠팡"},{"brand":"낫포유","name":"클리어 바디미스트","size":"200ml","price":"17,900원","store":"쿠팡","checked":"2026-12-16","per10":"895원","unit":"ml","posText":"나이아신아마이드 4번째·베타인살리실레이트 9번째 / 총 41개","disclosed":"미공개(나이아신아마이드 약 2% 추정)","note":"에탄올 2번째 · 무향","texture":"분사형 워터 미스트(에탄올)","avoid":"에탄올에 따가운 민감 피부","pick":"등·가슴 손 안 닿는 곳 분사 · BHA·PHA·LHA","url":"https://link.coupang.com/a/jlyj9tVgw8","linkStore":"쿠팡"}]},{"key":"body-ingrown-wash","name":"인그로운 헤어 바디워시 3종 비교","lead":"면도·제모 뒤 며칠은 살리실산 BHA 워시로 묻힌 털·각질을 부드럽게 씻어 내고, 직후엔 거친 스크럽을 피하세요.","products":[{"brand":"세타필","name":"등드름 각질제거 SA 바디워시","size":"473ml","price":"17,760원","store":"쿠팡","checked":"2026-12-16","per10":"375원","unit":"ml","posText":"글루코노락톤 5번째 / 총 22개 · 살리실릭애씨드 19번째","disclosed":"살리실릭애씨드 0.1%","note":"무향 · PHA+나이아신아마이드 18번째","texture":"묽은 젤 · 저거품 무향","avoid":"상처·풍성한 거품 원할 때","pick":"BHA 0.1%+AHA+PHA 매일 각질·등드름","url":"https://link.coupang.com/a/jh5Ts34poW","linkStore":"쿠팡"},{"brand":"바이오가","name":"등드름 바디워시 베타인살리실레이트","size":"1000ml","price":"22,680원","store":"쿠팡","checked":"2026-12-16","per10":"227원","unit":"ml","posText":"티트리잎추출물 7번째 · 살리실릭애씨드 18번째 · 베타인살리실레이트 21번째 / 총 26개","disclosed":"베타인살리실레이트 0.1%(1,000ppm)","note":"LHA·PHA 함께 · 향료 있음 · 약산성","texture":"약산성 젤 워시(티트리·유칼립투스향)","avoid":"향 예민·건조 피부 단독","pick":"1L 대용량 · BHA 3종(살리실산·LHA·베타인살리실레이트)","url":"https://link.coupang.com/a/jwt28oTYQu","linkStore":"쿠팡"},{"brand":"해피바스","name":"오리지널 컬렉션 바디워시 자몽향","size":"910g","price":"7,750원","store":"쿠팡","checked":"2026-12-16","per10":"85원","unit":"g","posText":"전성분 16개 · 살리실릭애씨드 0.5%","disclosed":"살리실릭애씨드 0.5%","note":"약산성 · 자몽향","texture":"약산성 젤 워시(자몽향)","avoid":"무향 원할 때·향 예민","pick":"10g당 85원 · 살리실산 0.5% 대용량","url":"https://link.coupang.com/a/jwtZn72gbk","linkStore":"쿠팡"}]},{"key":"body-stretch-red-lotion","name":"붉은 튼살(초기) 로션·크림 3종 비교","lead":"붉은 튼살은 판테놀·마사지 오일로 진정·보습을 하루 2~3번 — 화장품 효과는 제한적이고, 넓고 고민되면 피부과 상담이 먼저예요.","products":[{"brand":"일리윤","name":"튼살크림","size":"330ml","price":"26,300원","store":"쿠팡","checked":"2026-12-16","per10":"797원","unit":"ml","posText":"판테놀 8번째 / 총 18개","disclosed":"미공개","note":"튼살 붉은선 완화 기능성 · 무향","texture":"도톰한 무향 크림","avoid":"향 강한 제품 선호","pick":"붉은 튼살 초기 보습·진정","url":"https://link.coupang.com/a/jlyny6Tf7Q","linkStore":"쿠팡"},{"brand":"바이오오일","name":"스킨케어 오일","size":"200ml","price":"28,500원","store":"쿠팡","checked":"2026-12-16","per10":"1,425원","unit":"ml","posText":"미네랄오일 1번째 / 총 27개 · 레티닐팔미테이트 5번째","disclosed":"미공개","note":"향료 15번째 · 알파-비사보롤 13번째","texture":"가벼운 오일(향 있음)","avoid":"향 예민·얼굴 여드름 · 임신·수유 중엔 상의(레티닐팔미테이트·향료)","pick":"튼살 마사지 오일","url":"https://link.coupang.com/a/jlymJcT84O","linkStore":"쿠팡"},{"brand":"아토팜","name":"매터니티 케어 스트레치 마크 크림","size":"150ml","price":"15,350원","store":"쿠팡","checked":"2026-12-16","per10":"1,023원","unit":"ml","posText":"판테놀 24번째 / 총 37개 · 호호바씨오일 23번째","disclosed":"미공개(기능성)","note":"아세틸헥사펩타이드-8 22번째 · 알란토인 28번째","texture":"도톰한 튼살 크림","avoid":"향 예민","pick":"임산부 튼살 크림 · 150ml 15,350원","url":"https://link.coupang.com/a/jwtCptiqnk","linkStore":"쿠팡"}]},{"key":"body-stretch-red-wash","name":"붉은 튼살(초기) 바디워시 3종 비교","lead":"붉은 튼살이 있는 동안은 스크럽·거친 마사지 대신 무향 약산성 클렌저로 부드럽게 씻으세요.","products":[{"brand":"일리윤","name":"세라마이드 아토 6.0 탑투토 워시","size":"1L","price":"14,800원","store":"쿠팡","checked":"2026-12-16","per10":"148원","unit":"ml","posText":"세라마이드엔피 20번째 / 총 27개","disclosed":"세라마이드엔피 10ppb","note":"무향 · 약산성 · 얼굴·몸·머리 겸용","texture":"무향 약산성 젤 워시","avoid":"진한 피지·메이크업 세정 원할 때","pick":"무향 1L 대용량 · 온 가족 데일리","url":"https://link.coupang.com/a/jwtlqUzsMS","linkStore":"쿠팡"},{"brand":"세타필","name":"젠틀 스킨 클렌저","size":"473ml","price":"9,490원","store":"쿠팡","checked":"2026-12-16","per10":"201원","unit":"ml","posText":"판테놀 4번째 / 총 10개","disclosed":"미공개","note":"무향 · 무거품","texture":"크리미한 무향 클렌저","avoid":"피지 많은 등·가슴 단독","pick":"무향 10성분 · 건조·민감 데일리","url":"https://link.coupang.com/a/jh5SMKWkjQ","linkStore":"쿠팡"},{"brand":"일리윤","name":"세라마이드 아토 5.0 약산성 저자극 젠틀 스킨 클렌저","size":"400ml","price":"9,970원","store":"쿠팡","checked":"2026-12-16","per10":"249원","unit":"ml","posText":"글루코노락톤 19번째 / 총 43개 · 세라마이드엔피 36번째(4ppm)","disclosed":"세라마이드엔피 4ppm","note":"무향 · 약산성","texture":"크림 타입 약산성 클렌저","avoid":"진한 세정 원할 때","pick":"무향 약산성 · 400ml 9,970원","url":"https://link.coupang.com/a/jwtnxIGx8C","linkStore":"쿠팡"}]},{"key":"body-stretch-white-lotion","name":"흰 튼살(오래된) 로션·크림 3종 비교","lead":"흰 튼살은 크림으로 거의 없어지지 않아요 — 시어버터·세라마이드 크림으로 두껍게 보습하고, 레이저·미세침은 피부과 상담 뒤에.","products":[{"brand":"더바디샵","name":"시어 바디 버터","size":"200ml","price":"29,600원","store":"쿠팡","checked":"2026-12-16","per10":"1,480원","unit":"ml","posText":"시어버터 2번째 / 총 22개","disclosed":"시어버터 13.9993%","note":"카카오씨드버터 4번째 · 향료 13번째","texture":"꾸덕한 버터 크림(향 있음)","avoid":"향 예민·등드름","pick":"흰 튼살·극건조 보습용","url":"https://link.coupang.com/a/jjtJuEB9z2","linkStore":"쿠팡"},{"brand":"일리윤","name":"튼살크림","size":"330ml","price":"26,300원","store":"쿠팡","checked":"2026-12-16","per10":"797원","unit":"ml","posText":"판테놀 8번째 / 총 18개","disclosed":"미공개","note":"튼살 붉은선 완화 기능성 · 무향","texture":"도톰한 무향 크림","avoid":"향 강한 제품 선호","pick":"붉은 튼살 초기 보습·진정","url":"https://link.coupang.com/a/jlyny6Tf7Q","linkStore":"쿠팡"},{"brand":"일리윤","name":"세라마이드 아토 집중크림","size":"230ml","price":"13,300원","store":"쿠팡","checked":"2026-12-16","per10":"578원","unit":"ml","posText":"세라마이드엔피 16번째 / 총 45개","disclosed":"세라마이드엔피 0.76%·CPP-40 7,622ppm","note":"무향","texture":"되직한 무향 크림","avoid":"가벼운 젤 원할 때","pick":"가성비 무향 장벽 크림","url":"https://link.coupang.com/a/jfYgMDYXnw","linkStore":"쿠팡"}]},{"key":"body-stretch-white-wash","name":"흰 튼살(오래된) 바디워시 3종 비교","lead":"흰 튼살은 각질 제거로 없애려 하지 말고, 무향 약산성 클렌저로 씻고 크림을 두껍게 덮으세요.","products":[{"brand":"일리윤","name":"세라마이드 아토 6.0 탑투토 워시","size":"1L","price":"14,800원","store":"쿠팡","checked":"2026-12-16","per10":"148원","unit":"ml","posText":"세라마이드엔피 20번째 / 총 27개","disclosed":"세라마이드엔피 10ppb","note":"무향 · 약산성 · 얼굴·몸·머리 겸용","texture":"무향 약산성 젤 워시","avoid":"진한 피지·메이크업 세정 원할 때","pick":"무향 1L 대용량 · 온 가족 데일리","url":"https://link.coupang.com/a/jwtlqUzsMS","linkStore":"쿠팡"},{"brand":"세타필","name":"젠틀 스킨 클렌저","size":"473ml","price":"9,490원","store":"쿠팡","checked":"2026-12-16","per10":"201원","unit":"ml","posText":"판테놀 4번째 / 총 10개","disclosed":"미공개","note":"무향 · 무거품","texture":"크리미한 무향 클렌저","avoid":"피지 많은 등·가슴 단독","pick":"무향 10성분 · 건조·민감 데일리","url":"https://link.coupang.com/a/jh5SMKWkjQ","linkStore":"쿠팡"},{"brand":"일리윤","name":"세라마이드 아토 5.0 약산성 저자극 젠틀 스킨 클렌저","size":"400ml","price":"9,970원","store":"쿠팡","checked":"2026-12-16","per10":"249원","unit":"ml","posText":"글루코노락톤 19번째 / 총 43개 · 세라마이드엔피 36번째(4ppm)","disclosed":"세라마이드엔피 4ppm","note":"무향 · 약산성","texture":"크림 타입 약산성 클렌저","avoid":"진한 세정 원할 때","pick":"무향 약산성 · 400ml 9,970원","url":"https://link.coupang.com/a/jwtnxIGx8C","linkStore":"쿠팡"}]}];
  for (i = 0; i < NC.length; i++) COMPARE.push(NC[i]);
  var NS = [{"id":"body-kp-rough-lotion","cmp":"body-kp-rough-lotion","ing":"모공각화증(닭살) 로션·크림","head":"로션 · 바디워시 비교","short":"모공각화증(닭살) 로션·크림 3종","feel":"닭살은 우레아·락틱·살리실산 중 무엇을, 얼마나 쓰느냐로 갈려요 — 우레아 10%는","brief":"모공각화증(닭살) 로션·크림 3종 비교","desc":"닭살은 우레아·락틱·살리실산 중 무엇을, 얼마나 쓰느냐로 갈려요 — 우레아 10%는 매일, 락틱 12%는 빠르게(주 3~4회부터), SA 로션은 BHA 0.1%로 순하게.","size":500,"su":"g","product":"파마라인 우레아 10% 바디밀크, 500g","price":23800,"url":"https://link.coupang.com/a/jf6Nex3OVg","acts":["urea"],"care":["urea"],"kit":[]},{"id":"body-kp-rough-wash","cmp":"body-kp-rough-wash","ing":"모공각화증(닭살) 바디워시","head":"로션 · 바디워시 비교","short":"모공각화증(닭살) 바디워시 3종","feel":"씻는 단계에서 각질을 녹이는 BHA·AHA 워시 — 살리실산 농도와 향 유무를 보고","brief":"모공각화증(닭살) 바디워시 3종 비교","desc":"씻는 단계에서 각질을 녹이는 BHA·AHA 워시 — 살리실산 농도와 향 유무를 보고 고르세요.","size":473,"su":"ml","product":"세타필 등드름 각질제거 SA 바디워시, 473ml","price":17760,"url":"https://link.coupang.com/a/jh5Ts34poW","acts":["bodybha"],"care":["bha"],"kit":[]},{"id":"body-kp-red-lotion","cmp":"body-kp-red-lotion","ing":"붉은기 닭살 로션·크림","head":"로션 · 바디워시 비교","short":"붉은기 닭살 로션·크림 3종","feel":"붉은기가 있으면 산 강도를 낮춰요 — 무향 세라마이드·오트밀로 장벽부터, SA 로션","brief":"붉은기 닭살 로션·크림 3종 비교","desc":"붉은기가 있으면 산 강도를 낮춰요 — 무향 세라마이드·오트밀로 장벽부터, SA 로션은 따가우면 이틀에 한 번만.","size":350,"su":"ml","product":"일리윤 세라마이드 아토 인텐시브 로션, 350ml","price":12870,"url":"https://link.coupang.com/a/jws8VvXWr6","acts":["barrier"],"care":["ceramide"],"kit":[]},{"id":"body-kp-red-wash","cmp":"body-kp-red-wash","ing":"붉은기 닭살 바디워시","head":"로션 · 바디워시 비교","short":"붉은기 닭살 바디워시 3종","feel":"붉은기 있는 닭살엔 각질제 워시 대신 무향·약산성 클렌저를 고르고, 부드럽게 씻어 ","brief":"붉은기 닭살 바디워시 3종 비교","desc":"붉은기 있는 닭살엔 각질제 워시 대신 무향·약산성 클렌저를 고르고, 부드럽게 씻어 내세요.","size":1000,"su":"ml","product":"일리윤 세라마이드 아토 6.0 탑투토 워시, 1L","price":14800,"url":"https://link.coupang.com/a/jwtlqUzsMS","acts":["barrier"],"care":["ceramide"],"kit":[]},{"id":"body-bacne-lotion","cmp":"body-bacne-lotion","ing":"등드름·가슴드름 로션·미스트","head":"로션 · 바디워시 비교","short":"등드름·가슴드름 로션·미스트 3종","feel":"등드름 데일리 로션은 나이아신아마이드·살리실산(+)에 우레아·티트리오일까지 붙여 고","brief":"등드름·가슴드름 로션·미스트 3종 비교","desc":"등드름 데일리 로션은 나이아신아마이드·살리실산(+)에 우레아·티트리오일까지 붙여 고르고, 손이 안 닿으면 미스트로.","size":400,"su":"ml","product":"더마비 AC 컨트롤 바디로션, 400ml","price":14500,"url":"https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000183376","acts":["bodybha"],"care":["niacinamide"],"kit":[]},{"id":"body-bacne-wash","cmp":"body-bacne-wash","ing":"등드름·가슴드름 바디워시","head":"로션 · 바디워시 비교","short":"등드름·가슴드름 바디워시 3종","feel":"등드름 워시는 살리실산(BHA) 함량과 약산성 여부가 핵심 — 1~2분 두었다 헹구","brief":"등드름·가슴드름 바디워시 3종 비교","desc":"등드름 워시는 살리실산(BHA) 함량과 약산성 여부가 핵심 — 1~2분 두었다 헹구고, 향·멘톨 자극을 확인하세요.","size":473,"su":"ml","product":"세타필 등드름 각질제거 SA 바디워시, 473ml","price":17760,"url":"https://link.coupang.com/a/jh5Ts34poW","acts":["bodybha"],"care":["bha"],"kit":[]},{"id":"body-bacne-malassezia-lotion","cmp":"body-bacne-malassezia-lotion","ing":"가려운 등드름(말라세지아 의심) 로션","head":"로션 · 바디워시 비교","short":"가려운 등드름(말라세지아 의심) 로션 3종","feel":"말라세지아 의심이면 자극 적은 무향 보습으로 장벽만 지켜요 — 비교표는 보조이고, ","brief":"가려운 등드름(말라세지아 의심) 로션 3종 비교","desc":"말라세지아 의심이면 자극 적은 무향 보습으로 장벽만 지켜요 — 비교표는 보조이고, 약국 케토코나졸 샴푸(주 2회)가 먼저예요.","size":350,"su":"ml","product":"일리윤 세라마이드 아토 인텐시브 로션, 350ml","price":12870,"url":"https://link.coupang.com/a/jws8VvXWr6","acts":["barrier"],"care":["ceramide"],"kit":[]},{"id":"body-bacne-malassezia-wash","cmp":"body-bacne-malassezia-wash","ing":"가려운 등드름(말라세지아 의심) 워시","head":"로션 · 바디워시 비교","short":"가려운 등드름(말라세지아 의심) 워시 3종","feel":"가렵고 같은 크기 뾰루지가 땀 뒤 반복되면 진균(말라세지아)일 수 있어요 — 항진균","brief":"가려운 등드름(말라세지아 의심) 워시 3종 비교","desc":"가렵고 같은 크기 뾰루지가 땀 뒤 반복되면 진균(말라세지아)일 수 있어요 — 항진균 약국 샴푸(주 2회)와 번갈아 쓸 보조 워시로 고르세요.","size":400,"su":"ml","product":"아로마티카 티트리 퓨리파잉 샴푸, 400ml","price":14200,"url":"https://link.coupang.com/a/jmPyKARmoK","acts":["bodybha"],"care":["teatree"],"kit":[]},{"id":"body-callus-thick-lotion","cmp":"body-callus-thick-lotion","ing":"두꺼운 굳은살 풋크림","head":"로션 · 바디워시 비교","short":"두꺼운 굳은살 풋크림 3종","feel":"굳은살은 우레아 10%를 두껍게 바르고 양말로 덮는 게 기본 — 80~100ml 풋","brief":"두꺼운 굳은살 풋크림 3종 비교","desc":"굳은살은 우레아 10%를 두껍게 바르고 양말로 덮는 게 기본 — 80~100ml 풋크림과 500g 바디밀크의 단가 차이를 보세요.","size":80,"su":"ml","product":"더마비 우레아 9.8 풋크림, 80ml","price":6800,"url":"https://link.coupang.com/a/jf6ajtWYcS","acts":["urea"],"care":["urea"],"kit":[]},{"id":"body-callus-thick-wash","cmp":"body-callus-thick-wash","ing":"두꺼운 굳은살 풋워시·스크럽","head":"로션 · 바디워시 비교","short":"두꺼운 굳은살 풋워시·스크럽 3종","feel":"발 각질은 락틱·글라이콜릭·살리실산 워시로 불려 씻어요 — 매일 버퍼로 밀지 말고 ","brief":"두꺼운 굳은살 풋워시·스크럽 3종 비교","desc":"발 각질은 락틱·글라이콜릭·살리실산 워시로 불려 씻어요 — 매일 버퍼로 밀지 말고 물리적 스크럽은 주 1~2회만.","size":750,"su":"g","product":"온더바디 코튼풋 발각질벗자 풋필링 스크럽, 150g×5","price":27660,"url":"https://link.coupang.com/a/jwtw52HPzw","acts":["bodybha"],"care":["bha"],"kit":[]},{"id":"body-heel-crack-lotion","cmp":"body-heel-crack-lotion","ing":"갈라진 뒤꿈치 풋크림","head":"로션 · 바디워시 비교","short":"갈라진 뒤꿈치 풋크림 3종","feel":"갈라진 뒤꿈치는 우레아 크림 위에 바세린을 덮어 가두는 게 핵심 — 향·멘톨 자극 ","brief":"갈라진 뒤꿈치 풋크림 3종 비교","desc":"갈라진 뒤꿈치는 우레아 크림 위에 바세린을 덮어 가두는 게 핵심 — 향·멘톨 자극 여부를 확인하세요.","size":80,"su":"ml","product":"더마비 우레아 9.8 풋크림, 80ml","price":6800,"url":"https://link.coupang.com/a/jf6ajtWYcS","acts":["urea"],"care":["urea"],"kit":[]},{"id":"body-heel-crack-wash","cmp":"body-heel-crack-wash","ing":"갈라진 뒤꿈치 바디워시","head":"로션 · 바디워시 비교","short":"갈라진 뒤꿈치 바디워시 3종","feel":"갈라진 발엔 각질 스크럽 대신 무향·약산성 클렌저로 자극 없이 씻고, 물기를 살짝만","brief":"갈라진 뒤꿈치 바디워시 3종 비교","desc":"갈라진 발엔 각질 스크럽 대신 무향·약산성 클렌저로 자극 없이 씻고, 물기를 살짝만 닦은 뒤 3분 안에 크림을 바르세요.","size":1000,"su":"ml","product":"일리윤 세라마이드 아토 6.0 탑투토 워시, 1L","price":14800,"url":"https://link.coupang.com/a/jwtlqUzsMS","acts":["barrier"],"care":["ceramide"],"kit":[]},{"id":"body-underarm-dark-lotion","cmp":"body-underarm-dark-lotion","ing":"겨드랑이·사타구니 착색 로션","head":"로션 · 바디워시 비교","short":"겨드랑이·사타구니 착색 로션 3종","feel":"접힌 부위 색소는 나이아신아마이드·트라넥삼산 로션을 얇게, 따가우면 보습만 — 고농","brief":"겨드랑이·사타구니 착색 로션 3종 비교","desc":"접힌 부위 색소는 나이아신아마이드·트라넥삼산 로션을 얇게, 따가우면 보습만 — 고농도 산·레티놀은 쓰지 마세요.","size":300,"su":"ml","product":"APLB 트라넥삼산 나이아신아마이드 바디로션, 300ml","price":20300,"url":"https://link.coupang.com/a/jlypFlc24y","acts":["brightening"],"care":["tranexamic"],"kit":[]},{"id":"body-underarm-dark-wash","cmp":"body-underarm-dark-wash","ing":"겨드랑이·사타구니 착색 바디워시","head":"로션 · 바디워시 비교","short":"겨드랑이·사타구니 착색 바디워시 3종","feel":"접힌 부위는 살리실산 0.5% 약산성 워시로 각질만 부드럽게 정돈하고, 향 강한 데","brief":"겨드랑이·사타구니 착색 바디워시 3종 비교","desc":"접힌 부위는 살리실산 0.5% 약산성 워시로 각질만 부드럽게 정돈하고, 향 강한 데오·거친 스크럽은 피하세요.","size":910,"su":"g","product":"해피바스 오리지널 컬렉션 바디워시 자몽향, 910g","price":7750,"url":"https://link.coupang.com/a/jwtZn72gbk","acts":["bodybha"],"care":["bha"],"kit":[]},{"id":"body-cellulite-lotion","cmp":"body-cellulite-lotion","ing":"셀룰라이트 로션·오일","head":"로션 · 바디워시 비교","short":"셀룰라이트 로션·오일 3종","feel":"셀룰라이트는 크림으로 완전히 없어지지 않아요 — 카페인·나이아신 로션과 마사지 오일","brief":"셀룰라이트 로션·오일 3종 비교","desc":"셀룰라이트는 크림으로 완전히 없어지지 않아요 — 카페인·나이아신 로션과 마사지 오일로 보습·마사지하는 보조로 고르세요.","size":300,"su":"ml","product":"APLB 카페인 나이아신아마이드 바디로션, 300ml","price":16240,"url":"https://link.coupang.com/a/jlyoC2Zv1o","acts":["soothing"],"care":["caffeine"],"kit":[]},{"id":"body-cellulite-wash","cmp":"body-cellulite-wash","ing":"셀룰라이트 바디워시","head":"로션 · 바디워시 비교","short":"셀룰라이트 바디워시 3종","feel":"카페인·살리실산이 든 워시로 씻으며 마사지하고, 근력 운동·체중 관리를 같이 하는 ","brief":"셀룰라이트 바디워시 3종 비교","desc":"카페인·살리실산이 든 워시로 씻으며 마사지하고, 근력 운동·체중 관리를 같이 하는 보조로 고르세요.","size":600,"su":"ml","product":"온더바디 46cm 체취솔루션 데오드란트 약산성 바디워시 클린솝향, 600ml","price":13120,"url":"https://link.coupang.com/a/jwtrOK2884","acts":["deodorant"],"care":["deodorant"],"kit":[]},{"id":"body-elbows-lotion","cmp":"body-elbows-lotion","ing":"팔꿈치·무릎 색소·각질 로션","head":"로션 · 바디워시 비교","short":"팔꿈치·무릎 색소·각질 로션 3종","feel":"팔꿈치·무릎은 두꺼운 각질을 우레아·락틱로 불려 보습해요 — 우레아 10% 매일, ","brief":"팔꿈치·무릎 색소·각질 로션 3종 비교","desc":"팔꿈치·무릎은 두꺼운 각질을 우레아·락틱로 불려 보습해요 — 우레아 10% 매일, 락틱 12% 주 3~4회, SA 로션 순하게.","size":500,"su":"g","product":"파마라인 우레아 10% 바디밀크, 500g","price":23800,"url":"https://link.coupang.com/a/jf6Nex3OVg","acts":["urea"],"care":["urea"],"kit":[]},{"id":"body-elbows-wash","cmp":"body-elbows-wash","ing":"팔꿈치·무릎 색소·각질 바디워시","head":"로션 · 바디워시 비교","short":"팔꿈치·무릎 색소·각질 바디워시 3종","feel":"팔꿈치·무릎은 살리실산 BHA 워시로 씻으며 각질을 정리하고, 주 1회만 부드럽게 ","brief":"팔꿈치·무릎 색소·각질 바디워시 3종 비교","desc":"팔꿈치·무릎은 살리실산 BHA 워시로 씻으며 각질을 정리하고, 주 1회만 부드럽게 문지르세요.","size":473,"su":"ml","product":"세타필 등드름 각질제거 SA 바디워시, 473ml","price":17760,"url":"https://link.coupang.com/a/jh5Ts34poW","acts":["bodybha"],"care":["bha"],"kit":[]},{"id":"body-dry-lotion","cmp":"body-dry-lotion","ing":"바디 건조 로션","head":"로션 · 바디워시 비교","short":"바디 건조 로션 3종","feel":"극건조·뱀살은 귀리(오트밀)·세라마이드·시어버터가 앞쪽에 온 무향 제품을 샤워 후 ","brief":"바디 건조 로션 3종 비교","desc":"건조함 정도에 따라 귀리(오트밀)·세라마이드·시어버터가 앞쪽에 온 무향 제품을 샤워 후 3분 안에 바르세요.","size":532,"su":"ml","product":"아비노 스킨 릴리프 모이스처라이징 로션, 532ml","price":16920,"url":"https://link.coupang.com/a/jfYnt1hrOu","acts":["barrier"],"care":["oatmeal"],"kit":[]},{"id":"body-dry-wash","cmp":"body-dry-wash","ing":"바디 건조 바디워시","head":"로션 · 바디워시 비교","short":"바디 건조 바디워시 3종","feel":"극건조·뱀살은 무향 약산성 클렌저로 미지근한 물에 10분 안에 씻고, 물기를 살짝만","brief":"바디 건조 바디워시 3종 비교","desc":"건조함 정도에 따라 무향 약산성 클렌저로 미지근한 물에 10분 안에 씻고, 3분 안에 로션을 덮으세요.","size":1000,"su":"ml","product":"일리윤 세라마이드 아토 6.0 탑투토 워시, 1L","price":14800,"url":"https://link.coupang.com/a/jwtlqUzsMS","acts":["barrier"],"care":["ceramide"],"kit":[]},{"id":"body-odor-lotion","cmp":"body-odor-lotion","ing":"땀·체취 데오도란트(스틱·롤온)","head":"로션 · 바디워시 비교","short":"땀·체취 데오도란트(스틱·롤온) 3종","feel":"체취는 향으로 덮기보다 무향 미네랄 데오로 냄새 균을 줄여요 — 씻고 완전히 말린 ","brief":"땀·체취 데오도란트(스틱·롤온) 3종 비교","desc":"체취는 향으로 덮기보다 무향 미네랄 데오로 냄새 균을 줄여요 — 씻고 완전히 말린 뒤 얇게 바르세요.","size":40,"su":"g","product":"크리스탈 미네랄 데오도란트 스틱 무향, 40g","price":6900,"url":"https://link.coupang.com/a/jm4ZbBNVi8","acts":["deodorant"],"care":["deodorant"],"kit":[]},{"id":"body-odor-wash","cmp":"body-odor-wash","ing":"땀·체취 데오 바디워시","head":"로션 · 바디워시 비교","short":"땀·체취 데오 바디워시 3종","feel":"체취 워시는 징크리시놀리에이트·살리실산·카페인으로 냄새 원인을 씻어 내고, 겨드랑이","brief":"땀·체취 데오 바디워시 3종 비교","desc":"체취 워시는 징크리시놀리에이트·살리실산·카페인으로 냄새 원인을 씻어 내고, 겨드랑이·가슴·발은 1분 안에 헹구세요.","size":500,"su":"ml","product":"랩신 제로시스 데오리셋 바디워시, 500ml","price":10900,"url":"https://link.coupang.com/a/jm41DsaZwG","acts":["deodorant"],"care":["deodorant"],"kit":[]},{"id":"body-ingrown-lotion","cmp":"body-ingrown-lotion","ing":"인그로운 헤어 진정 로션·젤","head":"로션 · 바디워시 비교","short":"인그로운 헤어 진정 로션·젤 3종","feel":"면도·제모 후 붉은 자리는 알로에 젤로 진정하고, 48시간 뒤부터 BHA(살리실산)","brief":"인그로운 헤어 진정 로션·젤 3종 비교","desc":"면도·제모 후 붉은 자리는 알로에 젤로 진정하고, 48시간 뒤부터 BHA(살리실산) 로션·미스트를 얇게 — 직후 각질 제거는 금지.","size":500,"su":"ml","product":"아로마티카 수딩 알로에 베라 젤, 500ml","price":10700,"url":"https://link.coupang.com/a/jfYrkVzoo8","acts":["soothing"],"care":["aloe"],"kit":[]},{"id":"body-ingrown-wash","cmp":"body-ingrown-wash","ing":"인그로운 헤어 바디워시","head":"로션 · 바디워시 비교","short":"인그로운 헤어 바디워시 3종","feel":"면도·제모 뒤 며칠은 살리실산 BHA 워시로 묻힌 털·각질을 부드럽게 씻어 내고, ","brief":"인그로운 헤어 바디워시 3종 비교","desc":"면도·제모 뒤 며칠은 살리실산 BHA 워시로 묻힌 털·각질을 부드럽게 씻어 내고, 직후엔 거친 스크럽을 피하세요.","size":473,"su":"ml","product":"세타필 등드름 각질제거 SA 바디워시, 473ml","price":17760,"url":"https://link.coupang.com/a/jh5Ts34poW","acts":["bodybha"],"care":["bha"],"kit":[]},{"id":"body-stretch-red-lotion","cmp":"body-stretch-red-lotion","ing":"붉은 튼살(초기) 로션·크림","head":"로션 · 바디워시 비교","short":"붉은 튼살(초기) 로션·크림 3종","feel":"붉은 튼살은 판테놀·마사지 오일로 진정·보습을 하루 2~3번 — 화장품 효과는 제한","brief":"붉은 튼살(초기) 로션·크림 3종 비교","desc":"붉은 튼살은 판테놀·마사지 오일로 진정·보습을 하루 2~3번 — 화장품 효과는 제한적이고, 넓고 고민되면 피부과 상담이 먼저예요.","size":330,"su":"ml","product":"일리윤 튼살크림, 330ml","price":26300,"url":"https://link.coupang.com/a/jlyny6Tf7Q","acts":["barrier"],"care":["panthenol"],"kit":[]},{"id":"body-stretch-red-wash","cmp":"body-stretch-red-wash","ing":"붉은 튼살(초기) 바디워시","head":"로션 · 바디워시 비교","short":"붉은 튼살(초기) 바디워시 3종","feel":"붉은 튼살이 있는 동안은 스크럽·거친 마사지 대신 무향 약산성 클렌저로 부드럽게 씻","brief":"붉은 튼살(초기) 바디워시 3종 비교","desc":"붉은 튼살이 있는 동안은 스크럽·거친 마사지 대신 무향 약산성 클렌저로 부드럽게 씻으세요.","size":1000,"su":"ml","product":"일리윤 세라마이드 아토 6.0 탑투토 워시, 1L","price":14800,"url":"https://link.coupang.com/a/jwtlqUzsMS","acts":["barrier"],"care":["ceramide"],"kit":[]},{"id":"body-stretch-white-lotion","cmp":"body-stretch-white-lotion","ing":"흰 튼살(오래된) 로션·크림","head":"로션 · 바디워시 비교","short":"흰 튼살(오래된) 로션·크림 3종","feel":"흰 튼살은 크림으로 거의 없어지지 않아요 — 시어버터·세라마이드 크림으로 두껍게 보","brief":"흰 튼살(오래된) 로션·크림 3종 비교","desc":"흰 튼살은 크림으로 거의 없어지지 않아요 — 시어버터·세라마이드 크림으로 두껍게 보습하고, 레이저·미세침은 피부과 상담 뒤에.","size":200,"su":"ml","product":"더바디샵 시어 바디 버터, 200ml","price":29600,"url":"https://link.coupang.com/a/jjtJuEB9z2","acts":["barrier"],"care":["shea"],"kit":[]},{"id":"body-stretch-white-wash","cmp":"body-stretch-white-wash","ing":"흰 튼살(오래된) 바디워시","head":"로션 · 바디워시 비교","short":"흰 튼살(오래된) 바디워시 3종","feel":"흰 튼살은 각질 제거로 없애려 하지 말고, 무향 약산성 클렌저로 씻고 크림을 두껍게","brief":"흰 튼살(오래된) 바디워시 3종 비교","desc":"흰 튼살은 각질 제거로 없애려 하지 말고, 무향 약산성 클렌저로 씻고 크림을 두껍게 덮으세요.","size":1000,"su":"ml","product":"일리윤 세라마이드 아토 6.0 탑투토 워시, 1L","price":14800,"url":"https://link.coupang.com/a/jwtlqUzsMS","acts":["barrier"],"care":["ceramide"],"kit":[]}];
  for (i = 0; i < NS.length; i++) SHOP_LINKS.push(NS[i]);
})();
/* ===== 2026-12-16 바디 건조 로션 8종 확장 + 올리브영 가격 비교 (생성 패치) ===== */
(function () {
  var i, p;
  var DU = [{"brand":"아비노","name":"스킨 릴리프 모이스처라이징 로션","size":"532ml","price":"16,920원","store":"쿠팡","checked":"2026-12-16","per10":"318원","unit":"ml","posText":"귀리커넬오일 3번째 / 총 14개","disclosed":"미공개","note":"귀리커넬오일 3번째·귀리커넬추출물 4번째 · 무향","texture":"도톰한 무향 로션","avoid":"지성·가벼운 젤 원할 때","pick":"[오트밀 대표] 당김·가려움 진정 532ml 대용량","url":"https://link.coupang.com/a/jfYnt1hrOu","linkStore":"쿠팡","altStore":"올리브영","altPrice":"26,900원","altSize":"532ml","altPer10":"506원","altUrl":"https://oy.run/ULKzK4P6EBzXa6","altNote":"스킨릴리프 무향 · +71ml 증정"},{"brand":"일리윤","name":"세라마이드 아토 인텐시브 로션","size":"350ml","price":"12,870원","store":"쿠팡","checked":"2026-12-16","per10":"368원","unit":"ml","posText":"판테놀 7번째 / 총 58개 · 세라마이드 CPP 65.5ppm","disclosed":"세라마이드 CPP 65.5ppm·엔피 0.2ppm","note":"무향 · 판테놀 7번째","texture":"가벼운 무향 로션","avoid":"극건조 단독(가벼움)","pick":"[세라마이드 대표] 무향 350ml · 매일 장벽 보습","url":"https://link.coupang.com/a/jws8VvXWr6","linkStore":"쿠팡","altNone":"올리브영 미입점 (아토 로션 334ml는 다른 제품)"},{"brand":"더바디샵","name":"시어 바디 버터","size":"200ml","price":"29,600원","store":"쿠팡","checked":"2026-12-16","per10":"1,480원","unit":"ml","posText":"시어버터 2번째 / 총 22개","disclosed":"시어버터 13.9993%","note":"카카오씨드버터 4번째 · 향료 13번째","texture":"꾸덕한 버터 크림(향 있음)","avoid":"향 예민·등드름","pick":"[시어버터 대표] 갈라지는 심한 건조 마무리 밀폐","url":"https://link.coupang.com/a/jjtJuEB9z2","linkStore":"쿠팡","altNone":"올리브영 미입점 (시어 향 없음)"},{"brand":"피지오겔","name":"데일리 모이스쳐 테라피(DMT) 바디로션","size":"400ml×4 (1600ml)","price":"83,000원","store":"쿠팡","checked":"2026-12-16","per10":"519원","unit":"ml","posText":"시어버터 7번째 · 세라마이드엔피 9번째 · 스쿠알란 10번째 / 총 16개","disclosed":"미공개 (무향 · 16성분)","note":"400ml 4개 묶음 83,000원(1개당 20,750원) · 향료 없음","texture":"부드러운 무향 로션","avoid":"가벼운 수분 젤만 원할 때","pick":"[전체 커버 · 올인원] 시어버터+세라마이드+스쿠알란 한 병에","url":"https://link.coupang.com/a/jwwgc9am4W","linkStore":"쿠팡","altStore":"올리브영","altPrice":"25,900원","altSize":"400ml","altPer10":"648원","altUrl":"https://oy.run/Qxr6JOJNt4jgyY","altNote":"일시품절 (400ml 1개 기준)"},{"brand":"유세린","name":"우레아 리페어 플러스 10% 바디로션","size":"400ml","price":"44,360원","store":"쿠팡","checked":"2026-12-16","per10":"1,109원","unit":"ml","posText":"우레아 2번째 · 세라마이드엔피 13번째 / 총 32개","disclosed":"우레아 10%","note":"무향 · 우레아 10%·세라마이드엔피·글리세린 · 1L 79,790원(10ml당 798원)","texture":"도톰한 무향 로션","avoid":"얼굴·상처 난 부위(우레아 따가움)","pick":"[우레아 대표] 하얀 각질 들뜸·거친 건조 피부 각질 정리","url":"https://link.coupang.com/a/jwD8ooaJCm","linkStore":"쿠팡","altNone":"올리브영 미입점 (우레아 크림 50ml만 판매)"},{"brand":"세타필","name":"모이스춰라이징 로션","size":"473ml","price":"9,400원","store":"쿠팡","checked":"2026-12-16","per10":"199원","unit":"ml","posText":"판테놀 6번째 · 나이아신아마이드 7번째 / 총 16개","disclosed":"미공개","note":"무향 · 판테놀 6번째·나이아신아마이드 7번째","texture":"가벼운 무향 로션","avoid":"극건조 단독엔 가벼움","pick":"[판테놀(B5) 대표] 붉고 예민한 건조 피부 장벽 진정","url":"https://link.coupang.com/a/jwErgp9Hie","linkStore":"쿠팡","altStore":"올리브영","altPrice":"17,900원","altSize":"473ml","altPer10":"378원","altUrl":"https://oy.run/HvhKu4LuSHnoLw","altNote":"+29ml 증정"},{"brand":"뉴트로지나","name":"하이드로 부스트 바디 젤 바디로션","size":"250ml","price":"12,710원","store":"쿠팡","checked":"2026-12-16","per10":"508원","unit":"ml","posText":"소듐하이알루로네이트 14번째 / 총 15개","disclosed":"미공개","note":"무향 · 글리세린 2번째·소듐하이알루로네이트 14번째·페트롤라툼 4번째","texture":"산뜻한 무향 젤크림","avoid":"심한 각질·갈라짐 단독","pick":"[히알루론산 대표] 끈적임 싫은 수분 부족형 가벼운 젤","url":"https://link.coupang.com/a/jwEube4rZc","linkStore":"쿠팡","altNone":"올리브영 미입점"},{"brand":"바세린","name":"인텐시브 케어 어드밴스드 리페어 로션","size":"400ml","price":"7,400원","store":"쿠팡","checked":"2026-12-16","per10":"185원","unit":"ml","posText":"글리세린 2번째 · 페트롤라툼 10번째 / 총 22개","disclosed":"미공개","note":"무향 · 글리세린 2번째·미네랄오일 9번째·페트롤라툼 10번째","texture":"도톰한 무향 로션","avoid":"등드름·지성(도톰한 밀폐)","pick":"[페트롤라툼·고글리세린 밀폐] 수분 증발을 막는 마무리","url":"https://link.coupang.com/a/jwEvXT4MYC","linkStore":"쿠팡","altStore":"올리브영","altPrice":"7,850원","altSize":"400ml","altPer10":"196원","altUrl":"https://oy.run/3Y6OoVrStBo1TG"}];
  for (i = 0; i < COMPARE.length; i++) {
    if (COMPARE[i].key === 'body-dry-lotion') {
      COMPARE[i].name = "바디 건조 로션 8종 비교";
      COMPARE[i].lead = "성분별로 고르면 오트밀(아비노) · 세라마이드(일리윤) · 시어버터(더바디샵) · 우레아(유세린) · 판테놀(세타필) · 히알루론산(뉴트로지나) · 페트롤라툼(바세린) 7종이고, 핵심(시어버터+세라마이드+스쿠알란)을 한 번에 다 커버하려면 피지오겔 DMT까지 8종이에요. 쿠팡·올리브영 가격을 10ml당 단가로 나란히 비교했어요.";
      COMPARE[i].products = DU;
    }
  }
  var RD = {"shopHead":"바디 건조 로션 8종 성분 비교","ing":"수분·진정 → 장벽 → 밀폐 7성분","ingNote":"가벼운 당김은 수분·진정, 각질은 장벽·우레아, 갈라짐은 밀폐 성분으로 골라 쓰세요","how":["1단계 · 오트밀(가벼운 건조·가려움): 샤워 직후 당기고 가려울 때 가장 먼저 달래기","2단계 · 세라마이드(중간 건조·장벽): 무너진 피부 장벽과 하얀 각질에 매일 3분 안 보습","3단계 · 시어버터(심한 건조): 종아리·허벅지 갈라진 곳에 마지막 막으로 덧바르기","4단계 · 우레아 10%(하얀 각질 들뜸): 거친 팔다리에만 얇게, 따가우면 주 3~4회부터","5단계 · 판테놀(B5)(붉고 예민한 건조): 세타필로 진정·장벽을 먼저 채우기","6단계 · 히알루론산(끈적임 싫은 수분 부족): 산뜻한 젤크림을 샤워 후 얇게 펴 바르기","7단계 · 페트롤라툼·글리세린(수분 증발 차단): 바세린으로 종아리·발뒤꿈치에 마지막 막 덮기","물기는 살짝만 닦고 바르며 향 없는 제품만 쓰기"]};
  for (i = 0; i < RESULTS.length; i++) {
    if (RESULTS[i].id === 'body-dry-lotion') {
      RESULTS[i].shopHead = RD.shopHead; RESULTS[i].ing = RD.ing;
      RESULTS[i].ingNote = RD.ingNote; RESULTS[i].how = RD.how;
    }
  }
  var SD = {"short":"바디 건조 로션 8종","feel":"극건조·뱀살은 오트밀·세라마이드·시어버터·우레아·판테놀·히알루론산·페트롤라툼 제품을 샤워 후 ","brief":"바디 건조 로션 8종 비교","desc":"건조함 정도에 따라 오트밀·세라마이드·시어버터·우레아 10%·판테놀·히알루론산·페트롤라툼 제품을 샤워 후 3분 안에 바르세요. 쿠팡·올리브영 가격을 10ml당 단가로 비교했어요."};
  for (i = 0; i < SHOP_LINKS.length; i++) {
    if (SHOP_LINKS[i].id === 'body-dry-lotion') {
      SHOP_LINKS[i].short = SD.short; SHOP_LINKS[i].feel = SD.feel;
      SHOP_LINKS[i].brief = SD.brief; SHOP_LINKS[i].desc = SD.desc;
    }
  }
})();

/* ---------------- 바디 건조함 · 바디워시 화면 (2026-12-17 사용자 요청) ----------------
   결과 화면을 ① 추천 성분 ② 추천 바디워시(성분 조합) ③ 효과적인 사용법 ④ 성분 비교 제품
   네 영역으로 다시 짰습니다. 기존 '① vs ②' 나열은 없앴습니다.
   함량은 제품 라벨·공식 전성분에 적힌 값만 적고, 공개되지 않은 값은 '미공개'로 둡니다.
   가격은 2026-12-17 쿠팡·올리브영 판매 페이지 기준입니다. */
var BODY_WASH = {
  id: 'body-dry-wash',
  head: '바디워시는 이렇게 고르세요',
  sub: '추천 성분 · 성분 조합 · 사용법 · 제품 비교를 한 장에 정리했어요.',
  ingHead: '건조한 바디 피부에 필요한 성분',
  ingSub: '씻는 동안 빠져나가는 수분과 지질을 붙잡는 성분부터. 성분마다 역할과 추천 이유를 따로 적었어요.',
  ingredients: [
    {
      name: '글리세린', en: 'Glycerin',
      role: '수분을 끌어당겨 피부에 머물게 하는 보습 성분(습윤제)',
      why: '씻는 동안 빠져나가기 쉬운 수분을 붙잡아, 세정 뒤 당김과 건조함을 줄이는 데 도움을 줄 수 있어요.'
    },
    {
      name: '세라마이드', en: 'Ceramide (세라마이드엔피 등)',
      role: '피부 장벽을 이루는 지질 성분',
      why: '장벽 지질을 보완해 수분이 증발하는 것을 줄이는 데 도움을 줄 수 있어요. 다만 표기 함량은 ppb~ppm처럼 아주 적은 제품이 많아, 이름만 보고 양을 짐작하지 않는 게 좋아요.'
    },
    {
      name: '판테놀', en: 'Panthenol (프로비타민 B5)',
      role: '보습과 피부 컨디셔닝을 하는 성분',
      why: '건조하고 예민해진 피부를 편안하게 하고 보습을 돕는 데 도움을 줄 수 있어요.'
    },
    {
      name: '순한 계면활성제', en: 'Sodium Cocoyl Isethionate · Cocamidopropyl Betaine',
      role: '피지와 노폐물을 씻어 내는 세정 성분',
      why: '비누·황산염(SLS) 계열 대신 순한 계면활성제로 씻으면, 세정 뒤 장벽이 무너지고 당기는 느낌을 줄이는 데 도움을 줄 수 있어요.'
    }
  ],
  washHead: '추천 바디워시 — 어떤 성분 조합이 좋을까요',
  washLead: '가벼운 건조함은 무향 약산성 젤 워시로 충분하고, 씻자마자 따갑고 갈라지는 심한 건조함은 거품 없는 크림 클렌저로 피지막을 남겨요. 아래 조합을 제품 성분표에서 찾아보세요.',
  wash: [
    {
      combo: '세라마이드엔피 + 콜레스테롤 + 지방산',
      core: '세라마이드엔피',
      synergy: '콜레스테롤 · 지방산(세라마이드 PC-104)',
      lines: [
        { k: '세라마이드엔피', v: '장벽 지질 보충' },
        { k: '콜레스테롤·지방산', v: '지질막을 함께 채워 장벽 균형을 맞춤' }
      ],
      why: '장벽 지질은 세라마이드 하나보다 세라마이드·콜레스테롤·지방산이 함께 있을 때 균형이 맞아요. 씻으면서 장벽을 덜 무너뜨리는 쪽을 고르는 기준이 돼요.'
    },
    {
      combo: '판테놀 + 나이아신아마이드 + 글리세린',
      core: '판테놀',
      synergy: '나이아신아마이드 · 글리세린',
      lines: [
        { k: '판테놀', v: '보습·진정' },
        { k: '나이아신아마이드', v: '장벽·붉은기 관리' },
        { k: '글리세린', v: '수분 붙잡기' }
      ],
      why: '세정 뒤 남는 당김과 붉은기를 편안하게 하면서 수분을 붙잡는 조합이에요. 무향·무포말 크림 클렌저에 많이 들어 있어요.'
    },
    {
      combo: '글리세린 + 세라마이드엔피 + 스쿠알란',
      core: '글리세린',
      synergy: '세라마이드엔피 · 스쿠알란',
      lines: [
        { k: '글리세린', v: '수분 공급' },
        { k: '세라마이드엔피', v: '장벽 보완' },
        { k: '스쿠알란', v: '피부 유연·유분 보충' }
      ],
      why: '수분(글리세린)과 지질(세라마이드엔피·스쿠알란)을 같이 채우는 조합이라, 약산성 크림 타입 클렌저에서 흔해요.'
    }
  ],
  howHead: '효과적인 사용법',
  howSub: '바디워시에서 실제로 도움이 되는 것만 골랐어요.',
  how: [
    { k: '물 온도', v: '미지근한 물 — 손등에 대어 뜨겁지 않은 정도' },
    { k: '사용 시간', v: '10분 안에 짧게, 오래 문지르지 않기' },
    { k: '세정 방법', v: '손이나 부드러운 샤워 도구로 가볍게 — 때수건·거친 스크럽은 피하기' },
    { k: '세정 후', v: '물기를 살짝만 닦고 피부가 촉촉할 때(3분 안) 바디로션·크림 덮기' }
  ],
  prodHead: '성분 비교 제품 추천',
  prodSub: '핵심 성분과 함량·제형·10ml당 가격을 같은 기준으로 놓았어요. 함량이 공개되지 않은 제품은 미공개로 적었습니다.',
  prodCols: {
    core: '핵심 성분', corePct: '핵심 성분 함량', synergy: '시너지 성분', synergyPct: '시너지 성분 함량',
    effect: '피부 효능', texture: '제형', per10: '10ml당 가격', price: '판매가',
    unknown: '확인 불가', undisclosed: '미공개', pick: '이럴 때'
  },
  products: [
    {
      brand: '일리윤', name: '세라마이드 아토 6.0 탑투토 워시', size: '1L',
      price: '14,800원', store: '쿠팡', checked: '2026-12-17', per10: '148원', unit: 'ml',
      core: '세라마이드엔피', corePct: '10ppb(0.000001%)',
      synergy: '세라마이드 PC-104 · 콜레스테롤', synergyPct: '세라마이드 PC-104 3ppb · 콜레스테롤 미공개',
      effect: '세정 뒤 장벽 지질 보충 · 당김과 각질 완화',
      texture: '묽은 젤 워시 · 무향 · 약산성',
      pick: '온 가족이 매일 쓰는 대용량 — 10ml당 가장 저렴',
      url: 'https://link.coupang.com/a/jwtlqUzsMS', linkStore: '쿠팡',
      altUrl: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000163850',
      altStore: '올리브영', altPrice: '16,900원', altSize: '1L', altPer10: '169원'
    },
    {
      brand: '세타필', name: '젠틀 스킨 클렌저', size: '473ml',
      price: '9,490원', store: '쿠팡', checked: '2026-12-17', per10: '201원', unit: 'ml',
      core: '판테놀', corePct: '미공개(전성분 4번째)',
      synergy: '나이아신아마이드 · 글리세린', synergyPct: '미공개(전성분 5번째 · 2번째)',
      effect: '세안 뒤 수분 유지 · 건조·민감 피부 진정',
      texture: '크리미한 무포말 클렌저 · 무향',
      pick: '씻자마자 따갑고 갈라지는 심한 건조함',
      url: 'https://link.coupang.com/a/jh5SMKWkjQ', linkStore: '쿠팡',
      altUrl: 'https://oy.run/ZqqwDI1g59M6zj',
      altStore: '올리브영', altPrice: '19,500원', altSize: '473ml', altPer10: '412원'
    },
    {
      brand: '일리윤', name: '세라마이드 아토 5.0 약산성 저자극 젠틀 스킨 클렌저', size: '400ml',
      price: '9,970원', store: '쿠팡', checked: '2026-12-17', per10: '249원', unit: 'ml',
      core: '글리세린', corePct: '미공개(전성분 2번째)',
      synergy: '세라마이드엔피 · 스쿠알란', synergyPct: '세라마이드엔피 4ppm(0.0004%) · 스쿠알란 미공개',
      effect: '약산성 세정으로 수분 유지 · 장벽 보완',
      texture: '크림 타입 약산성 클렌저 · 무향',
      pick: '거품 나는 크림 클렌저를 원하면서 순한 걸 찾을 때',
      url: 'https://link.coupang.com/a/jwtnxIGx8C', linkStore: '쿠팡',
      altUrl: 'https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000221825',
      altStore: '올리브영', altPrice: '10,500원', altSize: '400ml', altPer10: '263원'
    }
  ]
};

/* ---------------- 2026-12-22 피부 상태별 토너 추천 결과 카드 5종 ----------------
   세안제 가이드(kind 'wash')와 같은 UX — kind 'toner'. 각 카드 상단에 핵심 효과 한 줄,
   아래에는 상태별 3제품 비교 카드(cmp, COMPARE)가 붙습니다. `act` 는 상태별 토너 제품을
   shopLinksForResult 에서 찾는 열쇠(새 SHOP_LINKS 의 acts 와 같음)입니다. */
RESULTS.push(
  {
    id: 'toner-hydration', name: '수분 · 속건조 토너', short: '토너 · 수분·속건조', badge: '토너 가이드', status: 'ok', kind: 'toner', cat: 'dry',
    act: 'toner-hydration',
    shopIds: ['toner-dokdo', 'toner-torriden-ha', 'toner-bringgreen-hyd'],
    shopHead: '수분 · 속건조 토너 3종 성분 비교',
    effect: '세안 후 증발 막기 · 수분 길 열기',
    effectNote: '세안 직후 마르기 전에 수분을 먼저 채워 속건조와 당김을 줄여요',
    ing: '히알루론산 · 베타글루칸 · 글리세린 수분 토너',
    ingNote: '물을 끌어당기는 성분(히알루론산·글리세린)과 수분을 붙잡는 성분(베타글루칸)을 함께 고르면 세안 뒤 당김이 덜해요',
    prod: '히알루론산 · 글리세린 · 베타글루칸', dose: '하루 2번 · 세안 직후',
    how: ['세안 후 3분 안에 손으로 눌러 바르기', '속건조가 심하면 2~3번 레이어링하기', '흡수되면 보습 크림으로 덮어 가두기'],
    bans: ['알코올이 앞쪽에 오는 토너', '화장솜으로 문질러 닦아내기'],
    why: '알코올 토너는 수분이 날아가는 걸 막지 못하고, 문지르면 예민해진 각질층이 상해요',
    tip: '화장솜 대신 손으로 눌러 바르면 토너를 적게 쓰고 마찰도 줄어요. 건조함이 이어지면 보습 크림으로 꼭 덮어 주세요.',
    am: [], pm: []
  },
  {
    id: 'toner-soothing', name: '진정 · 홍조 · 민감 토너', short: '토너 · 진정·홍조·민감', badge: '토너 가이드', status: 'sensitive', kind: 'toner', cat: 'heat',
    act: 'toner-soothing',
    shopIds: ['toner-anua-heartleaf', 'toner-numbuzin-toner', 'toner-skin1004-centella'],
    shopHead: '진정 · 홍조 · 민감 토너 3종 성분 비교',
    effect: '열감·자극 진정 · 약산성 pH 정돈',
    effectNote: '어성초·병풀·판테놀로 붉은기와 자극을 먼저 가라앉혀요',
    ing: '시카 · 판테놀 · 어성초 무향 수분 토너',
    ingNote: '붉은기·열감이 올라오면 향료·에탄올을 뺀 약산성 진정 토너로 20초만 눌러 발라요',
    prod: '어성초(약모밀) · 병풀 · 판테놀 · 알란토인', dose: '하루 2번 · 세안 직후',
    how: ['손으로 눌러 바르거나 화장솜에 패딩하듯 얹기', '열 오를 땐 냉장 보관 후 3~5분 팩처럼 얹기', '따가운 날엔 미온수로 헹구고 보습만 하기'],
    bans: ['향료 · 에센셜오일 · 멘톨이 앞쪽인 토너', '새 제품을 여러 개 동시에 쓰기'],
    why: '향료와 멘톨은 예민해진 피부에 자극을 더해요',
    tip: '새 토너는 3일간 팔 안쪽에 먼저 테스트하고, 붉어지거나 따가우면 미온수로 씻어내고 보습만 하세요.',
    am: [], pm: []
  },
  {
    id: 'toner-barrier', name: '장벽 · 극건성 토너', short: '토너 · 장벽·극건성', badge: '토너 가이드', status: 'sensitive', kind: 'toner', cat: 'dry',
    act: 'toner-barrier',
    shopIds: ['toner-aestura-capsule', 'toner-laneige-creamskin', 'toner-illiyoon-skin'],
    shopHead: '장벽 · 극건성 토너 3종 성분 비교',
    effect: '지질 보충 · 보습막 레이어링',
    effectNote: '세라마이드·판테놀·밀키 토너로 세안 직후 무너진 장벽 지질을 먼저 채워요',
    ing: '세라마이드 · 판테놀 · 밀키 보습 토너',
    ingNote: '극건성·장벽 손상엔 물 같은 토너보다 크림처럼 결이 있는 밀키·캡슐 토너가 증발을 막아요',
    prod: '세라마이드엔피 · 콜레스테롤 · 판테놀 · 스쿠알란', dose: '하루 2번 · 세안 직후',
    how: ['세안 후 물기만 살짝 닦고 촉촉할 때 손으로 펴 바르기', '건조한 부위는 한 번 더 겹쳐 바르기', '흡수되면 크림으로 덮어 가두기'],
    bans: ['알코올 토너 · 각질 토너', '물기가 완전히 마른 뒤 늦게 바르기'],
    why: '장벽이 얇아진 날 각질·알코올 토너는 자극과 건조를 더해요',
    tip: '가렵고 오돌토돌하면 모낭염일 수 있어요 — 토너 패드·밀키 토너·시트 마스크는 피하세요. 2~4주 써도 그대로면 피부과 진료를 받으세요.',
    am: [], pm: []
  },
  {
    id: 'toner-oily', name: '지성 · 트러블 · 모공 토너', short: '토너 · 지성·트러블·모공', badge: '토너 가이드', status: 'ok', kind: 'toner', cat: 'pore',
    act: 'toner-oily',
    shopIds: ['toner-paulas-bha', 'toner-innisfree-bha', 'toner-bringgreen-teatree'],
    shopHead: '지성 · 트러블 · 모공 토너 3종 성분 비교',
    effect: '피지·유분 밸런스 · 가벼운 결 정돈',
    effectNote: '나이아신아마이드·약산성·저함량 살리실산으로 번들거림과 모공 막힘을 가볍게 정돈해요',
    ing: '나이아신아마이드 · 약산성 산뜻 토너 · 살리실산 저함량',
    ingNote: '지성·트러블엔 알코올이 적고 산뜻한 수분 토너를 고르고, 살리실산(BHA)은 0.5% 이하로 주 2~3회부터 써요',
    prod: '나이아신아마이드 · 살리실산(BHA) 0.5% · 티트리', dose: '하루 1~2번 · 살리실산 토너는 저녁 주 2~3회',
    how: ['세안 후 가볍게 닦아 내거나 손으로 눌러 바르기', '살리실산 토너는 저녁에 주 2~3회부터', '다음 날 아침은 선크림 필수'],
    bans: ['알코올·멘톨이 앞쪽인 토너', '토너 패드로 매일 문질러 닦기'],
    why: '피지를 닦아내려 문지르면 각질층이 상해 오히려 기름이 더 올라와요',
    tip: '가렵고 오돌토돌하면 모낭염일 수 있어요 — 토너 패드·밀키 토너·시트 마스크는 피하세요. 살리실산 토너는 주 2~3회부터 시작하세요.',
    am: [], pm: []
  },
  {
    id: 'toner-exfol', name: '각질 · 거친 결 토너', short: '토너 · 각질·거친 결', badge: '토너 가이드', status: 'ok', kind: 'toner', cat: 'pore',
    act: 'toner-exfol',
    shopIds: ['toner-exfol-pha', 'toner-exfol-aha', 'toner-exfol-bha'],
    shopHead: '각질 · 거친 결 토너 3종 성분 비교 (PHA · AHA · BHA)',
    effect: '묵은 각질 정돈 · 모공 막힘 완화',
    effectNote: 'PHA·AHA·BHA 토너로 묵은 각질과 거친 결을 정돈하고 모공 막힘을 덜어요',
    ing: 'PHA(글루코노락톤) · AHA(글라이콜릭) · BHA(살리실산) 각질 토너',
    ingNote: '처음엔 자극 적은 PHA부터, 두꺼운 각질엔 AHA, 모공·블랙헤드엔 BHA — 하루 하나만, 격일로 겹치지 않게 써요',
    prod: '글루코노락톤(PHA) 1% · 글라이콜릭애씨드 7% · 살리실산 0.5%', dose: '주 2~3회 · 저녁',
    how: ['저녁 세안 후 산뜻하게 닦아 내기', '처음엔 주 2회부터, 따가우면 횟수를 줄이기', '쓰는 날 다음 날 아침 선크림은 필수'],
    bans: ['AHA·BHA를 같은 날 겹쳐 쓰기', '방금 면도·왁싱한 날 각질 토너'],
    why: '산 성분을 겹치면 각질층이 얇아져 따가움과 붉은기가 커져요',
    tip: '각질 토너를 쓴 다음 날은 자외선 차단이 꼭 필요해요. 따가움이 3일 넘게 이어지면 중단하고 보습만 하세요.',
    am: [], pm: []
  }
);

HOME['toner-hydration'] = ['세안 후 3분 안에 토너로 수분 먼저 채우기', '토너 뒤 보습 크림으로 덮어 가두기', '알코올 토너는 쓰지 않기'];
HOME['toner-soothing'] = ['새 토너는 팔 안쪽에 먼저 테스트', '열 오르면 냉장 토너로 짧게 진정', '향료·멘톨 제품은 피하기'];
HOME['toner-barrier'] = ['물기 살짝만 닦고 바로 토너·크림', '물기가 완전히 마른 뒤 바르지 않기', '각질 토너·알코올 토너는 멈추기'];
HOME['toner-oily'] = ['토너는 손으로 눌러 바르기', '살리실산 토너는 주 2~3회부터', '베개커버는 자주 갈기'];
HOME['toner-exfol'] = ['각질 토너는 저녁에만 주 2~3회', '쓰는 날 다음 날 선크림 필수', '각질은 손으로 벗기지 않기'];

/* 2026-12-22 추천 묶음(시너지 기초)에 토너 칸 추가 — 세안 → 토너 → 세럼 → 크림 */
SYNERGY.groups[0].toner = [
  { id: 'toner-bringgreen-teatree', role: '토너 · 티트리 시카 진정' },
  { id: 'toner-innisfree-bha', role: '토너 · 비자 BHA 약산성' },
  { id: 'toner-paulas-bha', role: '토너 · 살리실산 0.5% 각질 액' }
];
SYNERGY.groups[1].toner = [
  { id: 'toner-aestura-capsule', role: '토너 · 세라마이드 장벽 캡슐' },
  { id: 'toner-torriden-ha', role: '토너 · 저분자 히알루론산 5종' },
  { id: 'toner-dokdo', role: '토너 · 부틸렌글라이콜 수분' }
];
SYNERGY.groups[2].toner = [
  { id: 'toner-anua-heartleaf', role: '토너 · 어성초 77% 진정' },
  { id: 'toner-numbuzin-toner', role: '토너 · 어성초·병풀·감초 진정' },
  { id: 'toner-skin1004-centella', role: '토너 · 병풀+나이아신 토닝' }
];
SYNERGY.groups[3].toner = [
  { id: 'toner-skin1004-centella', role: '토너 · 병풀+나이아신 토닝' },
  { id: 'toner-anua-heartleaf', role: '토너 · 어성초 77% 진정' },
  { id: 'toner-exfol-pha', role: '토너 · PHA 각질 정돈' }
];

/* ===== 2026-12-25 신규 쿠팡 파트너스 링크 17종 반영 (사용자 발급 · link.coupang.com/a/…) =====
   사용자가 직접 발급해 보낸 17종(클렌징 5 · 선크림 5 · 세럼 3 · 립케어 1 · 등드름 바디 미스트 1 · 두피 세럼·토닉 2)을
   SHOP_LINKS(쇼핑 링크)·COMPARE(비교 카드)·RESULTS(shopIds)에 넣습니다.
   · 가격은 2026-12-24~25 확인가(로우차트·다나와·루틴남·에누리 등 추적·가격비교 기준)이며 변동될 수 있습니다.
   · 더마비 선스크린은 쿠팡 판매가를 확인하지 못해 price 를 비우고(에누리 최저 10,350원 기준만 메모),
     시드물 엑토인 앰플은 시드물 공식몰 12,800원 기준임을 desc·note 에 밝혔습니다.
   · 성분 주의 — 셀퓨전씨(혼합자차)·스킨1004(유기자차)·더마비(무기 분류·부틸옥틸살리실레이트 보조 필터)는
     '100% 무기자차'로 적지 않았고, 향료(아누아 오일·바닐라코·메디큐브 PDRN)·에센셜오일(마녀공장·메이크프렘)·
     에탄올(아크네스 바디미스트·닥터포헤어 세럼)·원액 희석(나노레시피 D-판테놀)을 각 항목에 명시했습니다.
   · 기존 제휴 링크는 삭제·덮어쓰기 없이 그대로 두고 새 항목만 더합니다. */
(function () {
  var NL = [
  {
    id: 'cleansing-oil-beplain', cmp: 'cleansing-oil', ing: '무향 녹두 클렌징 오일',
    head: '클렌징 오일',
    short: '비플레인 녹두 클렌징 오일', feel: '무향 · 전성분 16개 · 녹차씨오일 5번째',
    brief: '비플레인 녹두 클렌징 오일',
    desc: '전성분 16개의 무향 클렌징 오일이에요. 효과: 녹차씨오일(5번째)과 녹두 추출물 4종이 선크림·피지를 부드럽게 녹이고, 알란토인(15번째)·판테놀(16번째)이 세안 뒤 당김을 줄여요. 체감: 향료가 없어 향 예민한 피부의 1차 세안에 알맞아요 — 145ml 13,410원(10ml당 925원).',
    size: 145, su: 'ml',
    product: '비플레인 녹두 클렌징 오일, 145ml, 1개',
    price: 13410, url: 'https://link.coupang.com/a/jK9DxxKBj2',
    effect: '무향 녹차씨오일이 선크림·피지를 녹여요',
    feelPoint: '향료 없는 순한 오일 · 녹두 추출물 4종 · 145ml 10ml당 925원',
    acts: [], care: [], kit: []
  },
  {
    id: 'cleansing-oil-anua', cmp: 'cleansing-oil', ing: '어성초 포어 컨트롤 클렌징 오일',
    head: '클렌징 오일',
    short: '아누아 어성초 클렌징 오일', feel: '에틸헥실팔미테이트 베이스 · 향료 6번째',
    brief: '아누아 어성초 포어 컨트롤 클렌징 오일',
    desc: '가벼운 에스터 오일에 약모밀(어성초)추출물(18번째)·토코페롤·호호바·올리브·포도씨오일을 더한 22성분 클렌징 오일이에요. 효과: 선크림·피지를 녹여 1차 세안을 해요. 체감: 향료가 전성분 6번째라 향에 예민하거나 민감한 피부는 주의하세요 — 마른 손에 2~3펌프, 30초 유화 뒤 미온수로 헹구세요. 200ml 14,610원(10ml당 731원).',
    size: 200, su: 'ml',
    product: '아누아 어성초 포어 컨트롤 클렌징 오일, 200ml, 1개',
    price: 14610, url: 'https://link.coupang.com/a/jK9AsXe9wi',
    effect: '에스터 오일이 선크림·피지를 녹여 모공을 비워요',
    feelPoint: '가볍게 녹는 오일 · 향료 6번째(향 예민·민감 피부 주의) · 200ml 10ml당 731원',
    acts: [], care: [], kit: []
  },
  {
    id: 'cleansing-oil-manyo', cmp: 'cleansing-oil', ing: '식물성 오일 16종 클렌징 오일',
    head: '클렌징 오일',
    short: '마녀공장 퓨어 클렌징 오일', feel: '식물성 오일 16종 · 돌콩오일 1번째',
    brief: '마녀공장 퓨어 클렌징 오일',
    desc: '돌콩오일을 1번째로 포도씨·올리브·동백·호호바·아르간·달맞이꽃 등 식물성 오일 16종을 담은 33성분 클렌징 오일이에요. 효과: 진한 선크림·피지도 부드럽게 녹여요. 체감: 향료 표기는 없지만 라벤더·오렌지껍질·티트리 오일과 리모넨·리날룰(향 성분)이 들어 있어 향 예민하면 패치 테스트하세요. 200ml 12,500원(10ml당 625원)으로 관측 최저가 수준이에요.',
    size: 200, su: 'ml',
    product: '마녀공장 퓨어 클렌징 오일, 200ml, 1개',
    price: 12500, url: 'https://link.coupang.com/a/jK9BNh64eO',
    effect: '식물성 오일 16종이 선크림과 피지를 부드럽게 녹여요',
    feelPoint: '라벤더·티트리 오일과 리모넨 포함(향 예민 주의) · 200ml 10ml당 625원',
    acts: [], care: [], kit: []
  },
  {
    id: 'cleansing-balm-banila', cmp: 'cleansing-oil', ing: '클린 잇 제로 클렌징 밤',
    head: '클렌징 밤',
    short: '바닐라코 클린 잇 제로 클렌징 밤', feel: '고체 밤 · 18성분 · 향료 1% 이하',
    brief: '바닐라코 클린 잇 제로 클렌징 밤 오리지널',
    desc: '세틸에틸헥사노에이트(1번째)·에틸헥실스테아레이트 베이스에 올리브오일·호호바씨오일·아스코빅애씨드를 담은 고체 클렌징 밤이에요. 효과: 진한 선크림·메이크업을 마사지하듯 녹여 내요. 체감: 향료(1% 이하)와 합성왁스·PEG 유화제가 들어 있어 향 예민하면 주의하세요 — 마른 손에 덜어 30초 녹인 뒤 물로 유화해 헹구세요. 180ml 17,200원(10ml당 956원).',
    size: 180, su: 'ml',
    product: '바닐라코 클린 잇 제로 클렌징 밤 오리지널, 180ml, 1개',
    price: 17200, url: 'https://link.coupang.com/a/jK9GJpgB0C',
    effect: '고체 밤이 진한 선크림·메이크업을 녹여요',
    feelPoint: '향료 1% 이하·합성왁스·PEG 유화제 포함 · 180ml 10ml당 956원',
    acts: [], care: [], kit: []
  },
  {
    id: 'cleansing-milk-makeprem', cmp: 'cleansing-oil', ing: '세이프 미 클렌징 밀크',
    head: '클렌징 밀크',
    short: '메이크프렘 세이프 미 클렌징 밀크', feel: '올리브오일 베이스 · 에센셜오일 포함',
    brief: '메이크프렘 세이프 미 릴리프 모이스처 클렌징 밀크',
    desc: '올리브오일·잇꽃씨오일 베이스에 세라마이드NP(13번째)·하이알루론산(14번째)·판테놀(16번째)·알란토인·베타인살리세이트를 담은 32성분 클렌징 밀크예요. 효과: 거품 없이 닦아 내 건조·민감 피부의 세안 뒤 당김을 줄여요. 체감: 베르가못·클레리 오일(에센셜 오일)이 들어 있어 향 예민하면 패치 테스트하세요. 200ml 15,780원(10ml당 789원).',
    size: 200, su: 'ml',
    product: '메이크프렘 세이프 미 릴리프 모이스처 클렌징 밀크, 200ml, 1개',
    price: 15780, url: 'https://link.coupang.com/a/jK9FiPSSqa',
    effect: '밀크 타입이 피지막을 남겨 세안 뒤 당김을 줄여요',
    feelPoint: '건조·민감 데일리 밀크 · 베르가못·클레리 에센셜오일 포함(향 예민 주의)',
    acts: [], care: [], kit: []
  },
  {
    id: 'sun-drg-greenmild', cmp: 'sunscreen-mild', ing: '무향 징크+보조 필터 선크림 SPF50+',
    head: '무기자차 선크림',
    short: '닥터지 그린 마일드 업 선 플러스', feel: '무향·무에탄올 · 징크옥사이드 + 부틸옥틸살리실레이트 보조',
    brief: '닥터지 그린 마일드 업 선 플러스',
    desc: '징크옥사이드를 주 필터로, 부틸옥틸살리실레이트(유기)를 보조 필터로 더한 SPF50+ PA++++ 선크림이에요(완전 무기 단독 아님). 향료·에탄올이 없고 병풀·어성초·엑토인·소듐하이알루로네이트를 담은 35~36성분 구성이에요. 체감: 실리콘(사이클로헥사실록세인 등)이 들어 있고 백탁이 올 수 있어요 — 버전별 성분 변동 이력이 있어요. 50ml 12,010원(10ml당 2,402원).',
    size: 50, su: 'ml',
    product: '닥터지 그린 마일드 업 선 플러스, 50ml, 1개',
    price: 12010, url: 'https://link.coupang.com/a/jK9HHpT1Pw',
    effect: '징크옥사이드 주 필터와 보조 유기 필터가 자외선을 막아요',
    feelPoint: '무향·무에탄올 징크 주 필터+보조 필터 · 실리콘 포함·백탁 가능 · 50ml 10ml당 2,402원',
    acts: [], care: [], kit: []
  },
  {
    id: 'sun-avene-mineral', cmp: 'sunscreen-mild', ing: '무기자차 톤업 선크림 SPF50+',
    head: '무기자차 톤업',
    short: '아벤느 선 미네랄 톤업 선크림', feel: '100% 무기(티타늄디옥사이드) · 무향',
    brief: '아벤느 선 미네랄 무기자차 톤업 선크림',
    desc: '티타늄디옥사이드 단독인 100% 무기자차 SPF50+ PA++++에 황색·적색산화철을 더한 톤업 선크림이에요. 향료가 없고 아벤느 온천수가 들어 있어요. 체감: 피치베이지 톤업이라 백탁·톤보정이 생기고 10ml당 단가가 높은 편이에요 — 50ml 16,850원(10ml당 3,370원).',
    size: 50, su: 'ml',
    product: '아벤느 선 미네랄 무기자차 톤업 선크림, 50ml, 1개',
    price: 16850, url: 'https://link.coupang.com/a/jK9I5FxPfo',
    effect: '티타늄디옥사이드 단독 무기자차가 톤업까지 해요',
    feelPoint: '무향 100% 무기자차 · 피치베이지 톤업(백탁·톤보정 주의) · 10ml당 3,370원',
    acts: [], care: [], kit: []
  },
  {
    id: 'sun-dermab-mild', cmp: 'sunscreen-mild', ing: '무향 마일드 선스크린 SPF50+',
    head: '무향 선스크린',
    short: '더마비 에브리데이 마일드 선스크린', feel: '무향 · 징크옥사이드 무기자차 + 보조 필터',
    brief: '더마비 에브리데이 마일드 선스크린',
    desc: '징크옥사이드 무기자차에 오이·보검선인장·소듐하이알루로네이트·마데카소사이드·판테놀을 담은 무향 선스크린 SPF50+ PA++++예요. 다만 전성분에 부틸옥틸살리실레이트(유기 필터 보조)가 들어 있어 완전 무기자차로 적지 않았어요. 쿠팡 판매가는 확인하지 못했고, 에누리 최저가는 10,350원(10ml당 2,070원·배송비 별도)이에요.',
    size: 50, su: 'ml',
    product: '더마비 에브리데이 마일드 선스크린, 50ml, 1개',
    url: 'https://link.coupang.com/a/jK9KwSY2YC',
    effect: '징크옥사이드 무향 선스크린이 자외선을 막아요',
    feelPoint: '무향 저가 · 부틸옥틸살리실레이트 보조 필터(완전 무기자차 아님) · 쿠팡 판매가 미확인(에누리 최저 10,350원)',
    acts: [], care: [], kit: []
  },
  {
    id: 'sun-cellfusion-laser', cmp: 'sunscreen-mild', ing: '혼합자차 썬스크린 SPF50+',
    head: '혼합자차 썬스크린',
    short: '셀퓨전씨 레이저 유브이 썬스크린', feel: '혼합자차(무기+유기) · 향료 있음',
    brief: '셀퓨전씨 레이저 유브이 썬스크린',
    desc: '징크옥사이드·티타늄디옥사이드에 유기 필터를 더한 혼합자차 SPF50+ PA++++예요. 나이아신아마이드(9번째)·아데노신·토코페롤·카르노신을 담은 30성분 구성이고 미백·주름·자외선 차단 기능성이에요. 체감: 향료가 들어 있고 실리콘이 많아요 — 무기자차를 원하면 다른 제품을 고르세요. 50ml 14,460원(10ml당 2,892원).',
    size: 50, su: 'ml',
    product: '셀퓨전씨 레이저 유브이 썬스크린, 50ml, 1개',
    price: 14460, url: 'https://link.coupang.com/a/jK9LDdcCbs',
    effect: '무기+유기 필터가 자외선을 막고 나이아신아마이드가 톤을 도와요',
    feelPoint: '혼합자차·향료 있음 · 실리콘 많음 · 50ml 10ml당 2,892원',
    acts: [], care: [], kit: []
  },
  {
    id: 'sun-skin1004-waterfit', cmp: 'sunscreen-mild', ing: '유기자차 워터핏 선세럼 SPF50+',
    head: '유기자차 선세럼',
    short: '스킨1004 워터핏 선세럼', feel: '유기자차 4필터 · 무향·무에탄올',
    brief: '스킨1004 마다가스카르 센텔라 히알루-시카 워터핏 선세럼',
    desc: '유기자차 필터 4종을 담은 SPF50+ PA++++ 워터리 선세럼이에요. 향료·에탄올이 없고 나이아신아마이드(8번째)·아데노신(26번째)·병풀추출물(28번째)·히알루론산 3종을 담은 42성분 구성이고 자외선·미백·주름 3중 기능성이에요. 체감: 실리콘이 들어 있어요 — 유기자차라 민감하면 패치 테스트부터 하세요. 50ml 14,150원(10ml당 2,830원).',
    size: 50, su: 'ml',
    product: '스킨1004 마다가스카르 센텔라 히알루-시카 워터핏 선세럼, 50ml, 1개',
    price: 14150, url: 'https://link.coupang.com/a/jK9222oXeu',
    effect: '유기자차 4필터가 막고 나이아신아마이드·병풀이 진정을 도와요',
    feelPoint: '무향·무에탄올 유기자차 · 실리콘 포함 · 50ml 10ml당 2,830원',
    acts: [], care: [], kit: []
  },
  {
    id: 'serum-medicube-pdrn', cmp: 'serum-ampoule', ing: 'PDRN 핑크 펩타이드 세럼',
    head: 'PDRN 세럼',
    short: '메디큐브 PDRN 핑크 펩타이드 세럼', feel: 'PDRN 1.03% · 나이아신아마이드 · 펩타이드 5종',
    brief: '메디큐브 PDRN 핑크 펩타이드 세럼',
    desc: '소듐디엔에이(PDRN) 10,320ppm(약 1.03%)이 전성분 8번째이고 나이아신아마이드(6번째)·아데노신(22번째)·펩타이드 5종을 담은 40성분 세럼이에요. 미백·주름 2중 기능성. 체감: 향료가 20번째에 있고, 펩타이드 5종은 각 1ppm으로 소량이에요 — 펩타이드 고함량 문구는 주의하세요. 30ml 13,400원(10ml당 4,467원).',
    size: 30, su: 'ml',
    product: '메디큐브 PDRN 핑크 펩타이드 세럼, 30ml, 1개',
    price: 13400, url: 'https://link.coupang.com/a/jK936zbBXU',
    effect: 'PDRN·나이아신아마이드·아데노신이 톤과 탄력을 함께 케어해요',
    feelPoint: 'PDRN 1.03% · 펩타이드 5종은 1ppm 소량 · 향료 20번째 · 30ml 10ml당 4,467원',
    acts: [], care: [], kit: []
  },
  {
    id: 'serum-nanorecipe-panthenol', cmp: 'serum-ampoule', ing: 'D-판테놀 75% 원액',
    head: '판테놀 원액',
    short: '나노레시피 D-판테놀 75% 원액', feel: 'D-판테놀 75% · 전성분 3개 · 원액 희석용',
    brief: '나노레시피 D-판테놀 75% 원액',
    desc: 'D-판테놀 75%·정제수·1,2-헥산다이올 3성분뿐인 원액이에요. 효과: 판테놀이 장벽 보습과 진정을 도와요. 체감: 원액이라 스킨케어에 1~2방울 희석해 쓰고 패치 테스트가 필수예요 — 그대로 바르면 끈적일 수 있어요. 33g 13,020원(10g당 3,945원), 13g 7,000원 옵션도 있어요.',
    size: 33, su: 'g',
    product: '나노레시피 D-판테놀 75% 원액, 33g, 1개',
    price: 13020, url: 'https://link.coupang.com/a/jK96sJdElg',
    effect: 'D-판테놀 75%가 장벽 보습과 진정을 도와요',
    feelPoint: '원액이라 1~2방울 희석·패치 테스트 필수 · 33g 10g당 3,945원',
    acts: [], care: [], kit: []
  },
  {
    id: 'serum-sidmool-ectoin', cmp: 'serum-ampoule', ing: '엑토인 10% 더마 앰플',
    head: '엑토인 앰플',
    short: '시드물 엑토인 10% 더마 앰플', feel: '엑토인 10% · 전성분 5개',
    brief: '시드물 엑토인 10% 더마 앰플',
    desc: '엑토인 10%(100,000ppm)가 든 전성분 5개(정제수·엑토인·글리세레스-26·1,2-헥산다이올·잔탄검) 앰플이에요. 효과: 엑토인이 수분을 붙잡고 자극을 줄여요. 체감: 12ml 소용량이고 단독으로 쓰면 속건조하다는 후기가 있어 로션이나 크림에 1방울 섞어 쓰기 좋아요. 가격은 시드물 공식몰 12,800원(정가 13,500원·10ml당 10,667원) 기준이고 쿠팡 판매가는 확인하지 못했어요.',
    size: 12, su: 'ml',
    product: '시드물 엑토인 10% 더마 앰플, 12ml, 1개',
    price: 12800, url: 'https://link.coupang.com/a/jK97xjf0bQ',
    effect: '엑토인 10%가 수분을 붙잡고 자극을 줄여요',
    feelPoint: '전성분 5개 · 단독보다 로션에 1방울 섞기 · 가격은 공식몰 12,800원 기준(쿠팡 판매가 미확인)',
    acts: [], care: [], kit: []
  },
  {
    id: 'lip-vaseline-therapy', ing: '페트롤라툼 립밤',
    head: '립밤',
    short: '바세린 립테라피 스틱', feel: '페트롤라툼 베이스 · 스틱형 4.8g',
    brief: '바세린 립테라피 스틱 오리지널',
    desc: '페트롤라툼 베이스의 스틱형 립밤이에요. 효과: 입술 수분 증발을 막아 건조·각질을 덜어요. 체감: 무색 오리지널이지만 유색(로지립스 등) 옵션도 있으니 확인하세요 — 입술 건조가 심하면 페트롤라툼 알러지 여부를 먼저 보세요. 4.8g 1개 2,360원(10g당 4,917원).',
    size: 4.8, su: 'g',
    product: '바세린 립테라피 스틱 오리지널, 4.8g, 1개',
    price: 2360, url: 'https://link.coupang.com/a/jK98Jvtark',
    effect: '페트롤라툼이 입술 수분 증발을 막아요',
    feelPoint: '스틱형 4.8g · 페트롤라툼 알러지 확인 · 유색 옵션 주의 · 1개 2,360원',
    acts: [], care: [], kit: []
  },
  {
    id: 'body-mist-acnes', cmp: 'body-bacne-lotion', ing: '등드름 바디 미스트',
    head: '등드름 바디 미스트',
    short: '아크네스 릴리프 바디 미스트', feel: '나이아신아마이드 · 살리실산 · 에탄올 2번째',
    brief: '아크네스 퍼펙트 솔루션 릴리프 바디 미스트',
    desc: '나이아신아마이드(4번째)에 살리실산·카프릴로일살리실릭애씨드·글루코노락톤·티트리잎·병풀을 담은 41성분 바디 미스트예요(미백 기능성). 효과: 등·가슴 손이 안 닿는 곳에 뿌려 피지·트러블을 케어해요. 체감: 에탄올이 2번째, 향료가 8번째(리모넨·시트랄·리날룰)라 민감·향 예민 피부는 주의하세요. 210ml 10,430원(10ml당 497원).',
    size: 210, su: 'ml',
    product: '아크네스 퍼펙트 솔루션 릴리프 바디 미스트, 210ml, 1개',
    price: 10430, url: 'https://link.coupang.com/a/jK99O4vwzc',
    effect: '나이아신아마이드·살리실산·LHA·티트리가 등 트러블을 케어해요',
    feelPoint: '손 안 닿는 등·가슴에 분사 · 에탄올 2번째·향료 8번째(민감 주의) · 210ml 10ml당 497원',
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-serum-drforhair', cmp: 'scalp-hairloss-care', ing: '탈모완화 두피 앰플 세럼',
    head: '탈모완화 앰플',
    short: '닥터포헤어 씨크닝 스칼프 세럼', feel: '탈모완화 기능성 · 변성알코올 2번째·멘톨',
    brief: '닥터포헤어 폴리젠 씨크닝 스칼프 세럼',
    desc: '탈모완화 도움 기능성화장품이에요. 비오틴·바쿠치올·카퍼트라이펩타이드-1·아세틸테트라펩타이드-3·소듐디엔에이(PDRN)·세라마이드NP·사발팜열매를 담았어요. 효과: 가르마·정수리 두피를 앰플로 케어해요. 체감: 변성알코올이 2번째, 멘톨이 들어 있어 건조·민감 두피는 따끔할 수 있고 가격대가 높아요 — 50ml 27,900원(10ml당 5,580원).',
    size: 50, su: 'ml',
    product: '닥터포헤어 폴리젠 씨크닝 스칼프 세럼, 50ml, 1개',
    price: 27900, url: 'https://link.coupang.com/a/jLaaKm4mAe',
    effect: '탈모완화 기능성 성분이 가르마·정수리 두피를 케어해요',
    feelPoint: '변성알코올 2번째·멘톨(건조·민감 두피 주의) · 50ml 10ml당 5,580원',
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-tonic-drforhair', cmp: 'scalp-hairloss-care', ing: '폴리젠 두피 헤어토닉',
    head: '헤어토닉',
    short: '닥터포헤어 폴리젠 헤어토닉', feel: '토닉형 120ml · 리뷰 6,125개',
    brief: '닥터포헤어 폴리젠 헤어토닉',
    desc: '폴리젠 라인의 토닉형 두피 제품이에요. 효과: 샴푸 후 두피에 뿌려 가볍게 두피를 케어해요. 체감: 앰플보다 가볍게 쓰기 좋고 120ml 15,090원(10ml당 1,258원)으로 부담이 적어요 — 정수리 탈모 앰플이 부담스러우면 토닉부터.',
    size: 120, su: 'ml',
    product: '닥터포헤어 폴리젠 헤어토닉, 120ml, 1개',
    price: 15090, url: 'https://link.coupang.com/a/jLac6YH2WW',
    effect: '토닉형으로 두피를 가볍게 케어해요',
    feelPoint: '가볍게 쓰는 토닉형 · 120ml 10ml당 1,258원',
    acts: [], care: [], kit: []
  }
  ];
  for (var i = 0; i < NL.length; i++) SHOP_LINKS.push(NL[i]);

  /* 새 비교 카드 5장 — 2026-12-25 (클렌징 5 · 민감성 선크림 6(기존 독도 선크림 포함) · 세럼 3 · 립케어 1 · 두피 2) */
  var NC = [
  {
    key: 'cleansing-oil', name: '1차 세안 클렌징 오일·밤·밀크 5종 비교',
    lead: '1차 세안은 향료·에센셜오일 유무와 제형으로 고른다 — 무향 순한 오일(비플레인) → 가성비 오일(아누아·마녀공장) → 클렌징 밤(바닐라코) → 클렌징 밀크(메이크프렘).',
    products: [
      { brand: '비플레인', name: '비플레인 녹두 클렌징 오일', size: '145ml', price: '13,410원', store: '쿠팡', checked: '2026-12-24', per10: '925원', unit: 'ml', posText: '녹차씨오일 5번째 / 총 16개', disclosed: '미공개', note: '무향 · 녹두 추출물 4종 · 알란토인 15 · 판테놀 16번째', texture: '가벼운 오일', avoid: '향 있는 오일을 원할 때', pick: '무향 순한 오일 · 145ml 10ml당 925원', url: 'https://link.coupang.com/a/jK9DxxKBj2', linkStore: '쿠팡', effect: '무향 녹차씨오일이 선크림·피지를 녹여요', feel: '향료 없음 · 세안 뒤 당김 적음 · 145ml 13,410원' },
      { brand: '아누아', name: '아누아 어성초 포어 컨트롤 클렌징 오일', size: '200ml', price: '14,610원', store: '쿠팡', checked: '2026-12-24', per10: '731원', unit: 'ml', posText: '에틸헥실팔미테이트 1번째 / 총 22개', disclosed: '미공개', note: '향료 6번째 · 약모밀(어성초)추출물 18 · 호호바·올리브·포도씨오일', texture: '가벼운 에스터 오일', avoid: '향 예민·민감 피부', pick: '어성초 오일 · 200ml 10ml당 731원', url: 'https://link.coupang.com/a/jK9AsXe9wi', linkStore: '쿠팡', effect: '에스터 오일이 선크림·피지를 녹여 모공을 비워요', feel: '가볍게 녹는 오일 · 향료 6번째라 향 예민하면 패치 테스트' },
      { brand: '마녀공장', name: '마녀공장 퓨어 클렌징 오일', size: '200ml', price: '12,500원', store: '쿠팡', checked: '2026-12-25', per10: '625원', unit: 'ml', posText: '돌콩오일 1번째 · 식물성 오일 16종 / 총 33개', disclosed: '미공개', note: '라벤더·오렌지껍질·티트리 오일 · 리모넨·리날룰(향 성분)', texture: '식물성 오일', avoid: '향(에센셜오일·리모넨) 예민', pick: '식물성 오일 16종 · 200ml 10ml당 625원', url: 'https://link.coupang.com/a/jK9BNh64eO', linkStore: '쿠팡', effect: '식물성 오일 16종이 선크림과 피지를 부드럽게 녹여요', feel: '식물성 오일이라 부드러움 · 라벤더·티트리 오일과 리모넨 포함(향 예민 주의)' },
      { brand: '바닐라코', name: '바닐라코 클린 잇 제로 클렌징 밤 오리지널', size: '180ml', price: '17,200원', store: '쿠팡', checked: '2026-12-25', per10: '956원', unit: 'ml', posText: '세틸에틸헥사노에이트 1번째 / 총 18개', disclosed: '미공개', note: '향료(1% 이하) · 합성왁스 · PEG 유화제 · 올리브·호호바씨오일 · 아스코빅애씨드', texture: '고체 클렌징 밤', avoid: '향 예민·PEG 유화제 회피', pick: '진한 선크림·메이크업 녹이기 · 180ml 10ml당 956원', url: 'https://link.coupang.com/a/jK9GJpgB0C', linkStore: '쿠팡', effect: '고체 밤이 진한 선크림·메이크업을 녹여요', feel: '진한 메이크업엔 밤 · 향료 1% 이하·PEG 유화제 포함' },
      { brand: '메이크프렘', name: '메이크프렘 세이프 미 릴리프 모이스처 클렌징 밀크', size: '200ml', price: '15,780원', store: '쿠팡', checked: '2026-12-25', per10: '789원', unit: 'ml', posText: '올리브오일·잇꽃씨오일 베이스 / 총 32개', disclosed: '미공개', note: '베르가못·클레리 오일(에센셜오일) · 세라마이드NP 13 · 하이알루론산 14 · 판테놀 16번째', texture: '클렌징 밀크(무거품)', avoid: '향 예민(에센셜오일)·진한 피지 단독', pick: '건조·민감 데일리 밀크 · 200ml 10ml당 789원', url: 'https://link.coupang.com/a/jK9FiPSSqa', linkStore: '쿠팡', effect: '밀크 타입이 피지막을 남겨 세안 뒤 당김을 줄여요', feel: '건조·민감 데일리 밀크 · 베르가못·클레리 에센셜오일 포함(향 예민 주의)' }
    ]
  },
  {
    key: 'sunscreen-mild', name: '민감성 선크림 6종 비교',
    lead: '무향부터 — 징크 주 필터+보조 필터(닥터지) → 100% 무기 단독·톤업(아벤느) → 무향 저가·징크+보조 필터(더마비) → 무향 유기자차(독도·스킨1004) → 혼합자차(셀퓨전씨). 닥터지·더마비는 부틸옥틸살리실레이트(보조 유기 필터)가 있어 완전 무기 단독은 아니에요.',
    products: [
      { brand: '닥터지', name: '닥터지 그린 마일드 업 선 플러스', size: '50ml', price: '12,010원', store: '쿠팡', checked: '2026-12-24', per10: '2,402원', unit: 'ml', posText: '징크옥사이드 주 필터 + 부틸옥틸살리실레이트 보조 · 총 35~36개', disclosed: '미공개', note: '무향·무에탄올 · 부틸옥틸살리실레이트 보조 · 병풀·어성초·엑토인·소듐하이알루로네이트 · 실리콘 포함', texture: '징크 베이스 무기자차 크림(보조 필터 포함, 백탁 가능)', avoid: '완전 무기 단독 표기 금지(보조 유기 필터) · 백탁·실리콘 회피 · 버전별 성분 변동 확인', pick: '무향·징크 주 필터 1순위 · 50ml 10ml당 2,402원', url: 'https://link.coupang.com/a/jK9HHpT1Pw', linkStore: '쿠팡', effect: '징크옥사이드 주 필터와 보조 유기 필터가 자외선을 막아요', feel: '무향·무에탄올 징크 주 필터+보조 필터 · 실리콘 포함·백탁 가능' },
      { brand: '아벤느', name: '아벤느 선 미네랄 무기자차 톤업 선크림', size: '50ml', price: '16,850원', store: '쿠팡', checked: '2026-12-25', per10: '3,370원', unit: 'ml', posText: '티타늄디옥사이드 단독(100% 무기)', disclosed: '미공개', note: '무향 · 황색·적색산화철 톤업 · 아벤느 온천수', texture: '톤업 크림(피치베이지)', avoid: '백탁·톤보정·10ml당 단가 높음', pick: '100% 무기+무향 톤업 · 50ml 10ml당 3,370원', url: 'https://link.coupang.com/a/jK9I5FxPfo', linkStore: '쿠팡', effect: '티타늄디옥사이드 단독 무기자차가 톤업까지 해요', feel: '무향 100% 무기자차 · 피치베이지라 백탁·톤보정이 생겨요' },
      { brand: '더마비', name: '더마비 에브리데이 마일드 선스크린', size: '50ml', price: '쿠팡 가격 미확인', store: '쿠팡', checked: '2026-12-25', per10: '에누리 2,070원', unit: 'ml', posText: '징크옥사이드 무기자차 + 부틸옥틸살리실레이트 보조', disclosed: '미공개', note: '무향 · 오이·보검선인장·소듐하이알루로네이트·마데카소사이드·판테놀 · 쿠팡 판매가 미확인(에누리 최저 10,350원·배송비 별도)', texture: '무향 무기자차 크림', avoid: '완전 무기자차 표기 금지(보조 유기 필터)', pick: '무향 저가 · 에누리 최저 10,350원(10ml당 2,070원)', url: 'https://link.coupang.com/a/jK9KwSY2YC', linkStore: '쿠팡', effect: '징크옥사이드 무향 선스크린이 자외선을 막아요', feel: '무향 무기자차 · 부틸옥틸살리실레이트 보조 필터 · 쿠팡 판매가 미확인' },
      { brand: '라운드랩', name: '라운드랩 1025 독도 선크림', size: '50ml', price: '13,990원', store: '쿠팡', checked: '2026-12-25', per10: '2,798원', unit: 'ml', posText: '유기자차 · 무향·무에탄올', disclosed: '미공개', note: '수분 제형 · 유기자차', texture: '수분 크림형 유기자차', avoid: '무기자차 선호 시', pick: '무향·무에탄올 수분 유기자차 · 50ml 10ml당 2,798원', url: 'https://link.coupang.com/a/jgBAL95MqG', linkStore: '쿠팡', effect: '무향·무에탄올 수분 제형이 매일 바르기 좋아요', feel: '유기자차를 매일 바르기 편한 수분 제형 · 무향·무에탄올' },
      { brand: '스킨1004', name: '스킨1004 마다가스카르 센텔라 히알루-시카 워터핏 선세럼', size: '50ml', price: '14,150원', store: '쿠팡', checked: '2026-12-23', per10: '2,830원', unit: 'ml', posText: '나이아신아마이드 8번째 · 아데노신 26 · 병풀 28번째 / 총 42개', disclosed: '미공개(자외선·미백·주름 3중 기능성)', note: '유기자차 4필터 · 향료·에탄올 없음 · 실리콘 포함', texture: '워터리 선세럼', avoid: '유기자차 예민 시 패치 테스트 · 실리콘 회피', pick: '무향·무에탄올 유기자차 + 나이아신 · 50ml 10ml당 2,830원', url: 'https://link.coupang.com/a/jK9222oXeu', linkStore: '쿠팡', effect: '유기자차 4필터가 막고 나이아신아마이드·병풀이 진정을 도와요', feel: '무향·무에탄올 유기자차 · 실리콘 포함 · 유기자차라 민감하면 패치 테스트' },
      { brand: '셀퓨전씨', name: '셀퓨전씨 레이저 유브이 썬스크린', size: '50ml', price: '14,460원', store: '쿠팡', checked: '2026-12-25', per10: '2,892원', unit: 'ml', posText: '징크옥사이드+티타늄디옥사이드 · 나이아신아마이드 9번째 / 총 30개', disclosed: '미공개(미백·주름·자외선 차단 기능성)', note: '혼합자차(유기 필터 포함) · 향료 있음 · 실리콘 포함', texture: '밀착형 혼합자차', avoid: '무기자차 선호·향료 예민', pick: '혼합자차·향료 있음 · 50ml 10ml당 2,892원', url: 'https://link.coupang.com/a/jK9LDdcCbs', linkStore: '쿠팡', effect: '무기+유기 필터가 자외선을 막고 나이아신아마이드가 톤을 도와요', feel: '혼합자차·향료 있음 · 실리콘 많음 · 무기자차 선호에는 부적합' }
    ]
  },
  {
    key: 'serum-ampoule', name: 'PDRN·고함량 판테놀·엑토인 세럼 3종 비교',
    lead: '같은 세럼이라도 목적이 다르다 — PDRN·나이아신(톤·탄력) / D-판테놀 75% 원액(장벽 보습·희석 필수) / 엑토인 10%(수분·진정).',
    products: [
      { brand: '메디큐브', name: '메디큐브 PDRN 핑크 펩타이드 세럼', size: '30ml', price: '13,400원', store: '쿠팡', checked: '2026-12-25', per10: '4,467원', unit: 'ml', posText: '소듐디엔에이(PDRN) 10,320ppm 8번째 · 나이아신아마이드 6번째 / 총 40개', disclosed: 'PDRN 10,320ppm(약 1.03%)', note: '펩타이드 5종 각 1ppm · 아데노신 22번째 · 향료 20번째', texture: '끈적임 적은 세럼', avoid: '향료 예민·펩타이드 고함량 기대', pick: 'PDRN 1.03%+나이아신 기능성 · 30ml 10ml당 4,467원', url: 'https://link.coupang.com/a/jK936zbBXU', linkStore: '쿠팡', effect: 'PDRN·나이아신아마이드·아데노신이 톤과 탄력을 함께 케어해요', feel: 'PDRN 1.03% · 펩타이드 5종은 1ppm 소량 · 향료 20번째' },
      { brand: '나노레시피', name: '나노레시피 D-판테놀 75% 원액', size: '33g', price: '13,020원', store: '쿠팡', checked: '2026-12-25', per10: '3,945원', unit: 'g', posText: 'D-판테놀 75% · 정제수 · 1,2-헥산다이올 / 총 3개', disclosed: 'D-판테놀 75%', note: '원액 — 스킨케어에 1~2방울 희석 · 패치 테스트 필수 · 13g 7,000원 옵션', texture: '진한 원액', avoid: '그대로 도포·패치 테스트 생략', pick: '전성분 3개 고함량 판테놀 · 33g 10g당 3,945원', url: 'https://link.coupang.com/a/jK96sJdElg', linkStore: '쿠팡', effect: 'D-판테놀 75%가 장벽 보습과 진정을 도와요', feel: '원액이라 1~2방울 희석·패치 테스트 필수 · 그대로 바르면 끈적일 수 있어요' },
      { brand: '시드물', name: '시드물 엑토인 10% 더마 앰플', size: '12ml', price: '쿠팡 가격 미확인', store: '쿠팡', checked: '2026-12-25', per10: '공식몰 10,667원', unit: 'ml', posText: '엑토인 10%(100,000ppm) 2번째 / 총 5개', disclosed: '엑토인 10%', note: '정제수·엑토인·글리세레스-26·1,2-헥산다이올·잔탄검 · 가격은 시드물 공식몰 12,800원(정가 13,500원) 기준 · 쿠팡 판매가 미확인', texture: '묽은 앰플', avoid: '단독 사용 시 속건조 · 12ml 소용량', pick: '전성분 5개 엑토인 10% · 12ml 공식몰 12,800원(10ml당 10,667원)', url: 'https://link.coupang.com/a/jK97xjf0bQ', linkStore: '쿠팡', effect: '엑토인 10%가 수분을 붙잡고 자극을 줄여요', feel: '전성분 5개 · 단독보다 로션에 1방울 섞기 · 가격은 공식몰 12,800원 기준(쿠팡 판매가 미확인)' }
    ]
  },
  {
    key: 'scalp-hairloss-care', name: '닥터포헤어 폴리젠 두피 세럼·토닉 2종 비교',
    lead: '탈모 고민은 기능성 앰플(닥터포헤어 씨크닝 — 변성알코올·멘톨 주의) → 가벼운 토닉형(닥터포헤어 헤어토닉) 순으로 고른다.',
    products: [
      { brand: '닥터포헤어', name: '닥터포헤어 폴리젠 씨크닝 스칼프 세럼', size: '50ml', price: '27,900원', store: '쿠팡', checked: '2026-12-24', per10: '5,580원', unit: 'ml', posText: '탈모완화 도움 기능성 · 비오틴·바쿠치올·펩타이드·PDRN·세라마이드NP', disclosed: '미공개(탈모완화 기능성화장품)', note: '변성알코올 2번째 · 멘톨', texture: '스칼프 앰플 세럼', avoid: '건조·민감 두피(변성알코올·멘톨)·가격', pick: '탈모완화 인증 앰플 · 50ml 10ml당 5,580원', url: 'https://link.coupang.com/a/jLaaKm4mAe', linkStore: '쿠팡', effect: '탈모완화 기능성 성분이 가르마·정수리 두피를 케어해요', feel: '변성알코올 2번째·멘톨(건조·민감 두피 주의) · 50ml 10ml당 5,580원' },
      { brand: '닥터포헤어', name: '닥터포헤어 폴리젠 헤어토닉', size: '120ml', price: '15,090원', store: '쿠팡', checked: '2026-12-24', per10: '1,258원', unit: 'ml', posText: '토닉형 · 쿠팡 리뷰 6,125개', disclosed: '미공개', note: '가벼운 토닉형', texture: '가벼운 토닉', avoid: '기능성 앰플의 탈모완화 인증을 기대할 때', pick: '가볍게 쓰는 토닉형 · 120ml 10ml당 1,258원', url: 'https://link.coupang.com/a/jLac6YH2WW', linkStore: '쿠팡', effect: '토닉형으로 두피를 가볍게 케어해요', feel: '가볍게 쓰는 토닉형 · 120ml 10ml당 1,258원' }
    ]
  }
  ];
  for (i = 0; i < NC.length; i++) COMPARE.push(NC[i]);

  /* 등드름 로션·미스트 비교 카드에 아크네스 릴리프 바디 미스트(210ml) 4번째로 추가 */
  for (i = 0; i < COMPARE.length; i++) {
    if (COMPARE[i].key !== 'body-bacne-lotion') continue;
    COMPARE[i].name = '등드름·가슴드름 로션·미스트 4종 비교';
    COMPARE[i].lead = '등드름 데일리 로션은 나이아신아마이드·살리실산(+)에 우레아·티트리오일까지 붙여 고르고, 손이 안 닿으면 미스트로 — 아크네스 미스트는 에탄올·향료가 있어 민감하면 주의하세요.';
    COMPARE[i].products.push({ brand: '아크네스', name: '아크네스 퍼펙트 솔루션 릴리프 바디 미스트', size: '210ml', price: '10,430원', store: '쿠팡', checked: '2026-12-24', per10: '497원', unit: 'ml', posText: '나이아신아마이드 4번째 · 살리실산·카프릴로일살리실릭애씨드·글루코노락톤·티트리잎·병풀 / 총 41개', disclosed: '미공개(미백 기능성)', note: '에탄올 2번째 · 향료 8번째(리모넨·시트랄·리날룰)', texture: '분사형 워터 미스트(에탄올)', avoid: '에탄올·향료에 예민한 민감 피부', pick: '등·가슴 손 안 닿는 곳 분사 · 210ml 10ml당 497원', url: 'https://link.coupang.com/a/jK99O4vwzc', linkStore: '쿠팡', effect: '나이아신아마이드·살리실산·LHA·티트리가 등 트러블을 케어해요', feel: '손 안 닿는 등·가슴에 분사 · 에탄올 2번째·향료 8번째(민감 주의)' });
  }

  /* 기존 항목에 비교 키·표기만 잇기 (링크·가격은 그대로) */
  for (i = 0; i < SHOP_LINKS.length; i++) {
    var l = SHOP_LINKS[i];
    if (l.id === 'sun-cream') l.cmp = 'sunscreen-mild';
    if (l.id === 'body-bacne-lotion') {
      l.short = '등드름·가슴드름 로션·미스트 4종';
      l.brief = '등드름·가슴드름 로션·미스트 4종 비교';
    }
  }

  /* 고민 카드(shopIds)에 새 링크 잇기 — 기존 link id는 그대로 두고 뒤에 더합니다 */
  var ADD = {
    'comedo-black': ['cleansing-oil-beplain', 'cleansing-oil-anua', 'cleansing-oil-manyo', 'cleansing-balm-banila'],
    'wash-blackhead': ['cleansing-oil-beplain', 'cleansing-oil-anua', 'cleansing-oil-manyo', 'cleansing-balm-banila'],
    'wr-peptide': ['serum-medicube-pdrn'],
    'hyd-panthenol': ['serum-nanorecipe-panthenol'],
    'scalp-hairloss': ['scalp-serum-drforhair', 'scalp-tonic-drforhair']
  };
  for (i = 0; i < RESULTS.length; i++) {
    var r = RESULTS[i], extra = ADD[r.id];
    if (!extra) continue;
    if (!r.shopIds) r.shopIds = [];
    for (var k = 0; k < extra.length; k++) if (r.shopIds.indexOf(extra[k]) === -1) r.shopIds.push(extra[k]);
  }
  for (i = 0; i < RESULTS.length; i++) if (RESULTS[i].id === 'body-bacne-lotion') RESULTS[i].shopHead = '등드름 로션·미스트 4종 성분 비교';
})();

/* ===== 2026-12-25 입술 · 립 고민 카테고리 (5갈래) — 한국어 =====
   Q1 첫 화면에 `입술 · 립` 카테고리(👄)를 더하고 5가지 입술 고민을 FLOW → RESULTS → HOME 에 넣습니다.
   · 결과 5종: lip-dry-peel · lip-blister-herpes · lip-corner-cheilitis · lip-bumps-fordyce · lip-uv-tint-lines
   · 제품 링크는 이미 SHOP_LINKS 에 있던 `lip-vaseline-therapy`(바세린 립테라피 스틱)만 재사용합니다.
     1제품뿐이라 비교 카드(COMPARE)는 만들지 않고, 제품 수를 속이지 않는 shopHead 만 씁니다.
   · 수포·물집(포진)은 OINTMENTS 의 기존 `acyclovir`(아시클로버크림 5%)를 그대로 연결하고 상품 링크는 붙이지 않습니다. */
(function () {
  var Q1 = FLOW.steps.q1, i;
  function hasCat(id) { for (i = 0; i < Q1.categories.length; i++) if (Q1.categories[i].id === id) return Q1.categories[i]; return null; }
  function addOpt(o) { for (i = 0; i < Q1.options.length; i++) if (Q1.options[i].id === o.id) return; Q1.options.push(o); }
  var hasGroup = false;
  for (i = 0; i < Q1.groups.length; i++) if (Q1.groups[i].id === 'lip') hasGroup = true;
  if (!hasGroup) Q1.groups.push({ id: 'lip', label: '입술 · 립 케어' });
  if (!hasCat('lip')) {
    var LIPCAT = { id: 'lip', label: '입술 · 립', emoji: '👄', hint: '건조 · 수포 · 입꼬리 · 자외선',
      options: ['lip-dry-peel', 'lip-blister-herpes', 'lip-corner-cheilitis', 'lip-bumps-fordyce', 'lip-uv-tint-lines'] };
    var at = -1;
    for (i = 0; i < Q1.categories.length; i++) if (Q1.categories[i].id === 'skin') at = i;
    if (at > -1) Q1.categories.splice(at + 1, 0, LIPCAT); else Q1.categories.push(LIPCAT);
  }
  addOpt({ id: 'lip-dry-peel', label: '입술이 건조하고 각질이 일거나 갈라져요', short: '건조·각질 입술', icon: 'flake', group: 'lip', hint: '각질 · 갈라짐 · 찢어짐', result: 'lip-dry-peel' });
  addOpt({ id: 'lip-blister-herpes', label: '입술에 수포·물집이 잡히고 따끔거려요', short: '수포·물집', icon: 'drop', group: 'lip', hint: '포진 · 작은 물집', result: 'lip-blister-herpes' });
  addOpt({ id: 'lip-corner-cheilitis', label: '입꼬리가 짓무르고 붉게 갈라져요', short: '입꼬리 짓무름', icon: 'blush', group: 'lip', hint: '구각염 · 접촉 자극', result: 'lip-corner-cheilitis' });
  addOpt({ id: 'lip-bumps-fordyce', label: '입술에 작은 하얀·노란 돌기가 있어요', short: '작은 돌기', icon: 'dots', group: 'lip', hint: '포다이스반 · 뾰루지 구별', result: 'lip-bumps-fordyce' });
  addOpt({ id: 'lip-uv-tint-lines', label: '입술 자외선 차단·립틴트 착색·잔주름이 신경 쓰여요', short: '자외선·착색·주름', icon: 'shield', group: 'lip', hint: 'SPF · 착색 · 잔주름', result: 'lip-uv-tint-lines' });

  var LR = [
    {
      id: 'lip-dry-peel', name: '입술 건조 · 각질 · 갈라짐', short: '건조·각질 입술', badge: '립 보습 케어',
      status: 'ok', cat: 'lip', act: 'lipcare', acts: ['lipcare'],
      shopIds: ['lip-bioderma-atoderm'], shopHead: '립 케어 5종 비교 (립밤 · 립 마스크 · 립 에센스 · 립 오일)',
      ing: '무향 페트롤라툼 립밤',
      ingNote: '페트롤라툼이 수분 증발을 막아 각질·갈라짐을 덜어요',
      prod: '바세린 립테라피 스틱 오리지널', prodK: '립밤',
      dose: '하루 여러 번 · 불린 뒤 덧바르기',
      how: [
        '미온수로 입술을 3~5분 불린 뒤 부드러운 티슈로 각질을 살살 정돈',
        '물기가 남은 입술에 얇게 바르고 한 겹 더 덮어 밀폐'
      ],
      bans: ['각질 뜯기 · 침 바르기', '향료 · 멘톨 · 색소 립밤', '입술이 트는 날 립틴트 덧바르기'],
      tip: '입술은 피지선이 없어 스스로 보습막을 만들지 못해요. 침을 바르면 아밀라아제 같은 소화효소가 각질을 더 말려 박탈성 구순염이 될 수 있고, 각질을 뜯으면 찢어져 잘 낫지 않아요. 향료·멘톨·색소를 뺀 무향 밀폐제로 반복해 덮어 주세요.',
      am: ['무향 립밤 (두껍게)'], pm: ['불린 뒤 티슈 정돈 → 무향 립밤 밀폐']
    },
    {
      id: 'lip-blister-herpes', name: '입술 수포 · 물집 · 포진', short: '수포·물집', badge: '항바이러스 연고',
      status: 'sensitive', cat: 'lip', act: 'antiviral', acts: ['antiviral'], tone: 'alert',
      oint: 'acyclovir', shopIds: [],
      flag: '단순 건조와 달라요 — 물집이 생기면 립밤·화장품을 공용하지 말고 터뜨리지 마세요. 눈 근처로 번지거나 발열·고름이 보이면 오늘 안에 피부과·이비인후과 진료를 받으세요.',
      ing: '아시클로버 5% 크림',
      ingNote: '항바이러스제가 헤르페스 바이러스 증식을 줄여 회복을 앞당겨요',
      prod: '아시클로버크림 5%', prodK: '약국 연고',
      dose: '4시간마다 하루 5번 · 5일(필요 시 5일 더)',
      how: [
        '딱지가 생기기 전 따끔·가려움이 느껴질 때부터 면봉으로 얇게',
        '면봉은 한 번 쓰고 버리고, 바른 뒤 손을 씻어 다른 부위를 만지지 않기'
      ],
      bans: ['수포 터뜨리기 · 딱지 뜯기', '립밤 · 컵 · 수건 공용', '활동성 수포에 스테로이드 연고 · 두꺼운 밀폐제 덮기'],
      tip: '입술 수포는 대부분 단순포진(헤르페스)이라 건조 각질과 달라요. 아시클로버 연고는 증상이 시작되는 첫 1~2일 안에 바를수록 효과가 커요. 눈에 닿으면 각막포진 위험이 있어 눈 근처에는 바르지 말고, 눈이 붉거나 시리면 안과 진료를 받으세요.',
      am: ['아시클로버 연고 (면봉으로)'], pm: ['아시클로버 연고 (면봉으로)']
    },
    {
      id: 'lip-corner-cheilitis', name: '입꼬리 짓무름 · 구각염', short: '입꼬리 짓무름', badge: '입꼬리 염증 케어',
      status: 'sensitive', cat: 'lip', act: 'lipcare', acts: ['lipcare'],
      shopIds: ['lip-vaseline-therapy'], shopHead: '무향 페트롤라툼 립밤',
      ing: '무향 페트롤라툼 립밤',
      ingNote: '무향 밀폐제가 짓무른 입꼬리를 자극 없이 보호해요',
      prod: '바세린 립테라피 스틱 오리지널', prodK: '립밤',
      dose: '하루 여러 번 · 양치·식사 뒤',
      how: [
        '입꼬리에 침이 고이지 않게 양치 뒤 물기를 꼭 닦고 얇게 보호',
        '향료·멘톨·시트러스·계피가 든 립제품과 의심되는 치약은 바로 중단'
      ],
      bans: ['향료 · 멘톨 · 시트러스 · 계피 립제품', '입꼬리 핥기 · 침 바르기', '향·발포제 많은 자극적인 치약'],
      tip: '입꼬리 짓무름은 진균(칸디다)·세균 감염(구각구순염), 비타민B·철분 부족, 향료·치약·시트러스·계피 자극(접촉구순염)이 섞여 생겨요. 무향 보습으로 보호해도 2주 이상 지속되면 피부과·이비인후과에서 원인(진균·영양 결핍)을 확인하세요.',
      am: ['무향 립밤 (입꼬리까지)'], pm: ['양치 뒤 입꼬리 물기 닦기 → 무향 립밤']
    },
    {
      id: 'lip-bumps-fordyce', name: '입술 작은 돌기 · 포다이스반', short: '작은 돌기', badge: '입술 돌기 구분',
      status: 'ok', cat: 'lip', act: 'lipcare', acts: ['lipcare'],
      shopIds: [],
      cmp: { head: '포다이스반 vs 뾰루지 · 수포', rows: [
        { k: '포다이스반', v: '하얗거나 노란 자잘한 알갱이 · 통증 없음 · 양쪽에 여러 개 · 짜지 마세요' },
        { k: '뾰루지(모낭염)', v: '붉고 아프게 부어오름 · 짜면 악화 · 항생제 연고는 약사와 상의' },
        { k: '수포(포진)', v: '물집이 모여 생기고 따끔·가려움 → 증상 시작 시 아시클로버 연고' }
      ] },
      ing: '무자극 세안 + 무향 보습',
      ingNote: '포다이스반은 정상 피지선이 비쳐 보이는 것이라 압출·치료가 필요 없어요',
      prod: '무향 립밤 · 순한 세안', prodK: '홈케어',
      dose: '하루 2~3번 · 가볍게',
      how: ['입술을 문지르지 말고 미온수로 가볍게 씻어 내기', '무향 보습으로 입술이 건조하지 않게 유지'],
      bans: ['압출 · 바늘로 찌르기 · 뜯기', '립 스크럽 · 각질제 · 필링', '진한 유색 립제품 반복 도포'],
      tip: '입술에 하얗거나 노란 자잘한 알갱이가 촘촘히 보이고 통증·가려움이 없으면 포다이스반(정상 피지선)일 가능성이 커요. 없애려 짜면 염증·흉터만 남아요. 크기가 커지거나 붉어지고 통증·출혈·진물이 생기면 피부과 진료를 받으세요.',
      am: ['가벼운 무향 보습'], pm: ['가벼운 무향 보습']
    },
    {
      id: 'lip-uv-tint-lines', name: '입술 자외선 · 착색 · 잔주름', short: '자외선·착색', badge: '립 자외선 케어',
      status: 'ok', cat: 'lip', act: 'lipcare', acts: ['lipcare'],
      shopIds: ['lip-vaseline-therapy'], shopHead: '무향 페트롤라툼 립밤',
      ing: 'SPF 립밤 + 무향 보습',
      ingNote: 'SPF 립밤이 광선구순염을 막고, 무향 밀폐 보습이 잔주름을 도와요',
      prod: 'SPF 15~30 립밤 (외출 시)', prodK: '립 케어',
      dose: '외출 20분 전 · 2시간마다 덧바르기',
      how: [
        '외출 20분 전 SPF 15~30 립밤을 바르고 2시간마다 덧바르기',
        '립틴트·립스틱은 전용 리무버로 남김없이 지우고 밤에는 무향 보습을 덮어 밀폐'
      ],
      bans: ['자외선 차단 없는 윤광 립밤만으로 야외 활동', '립틴트를 세안으로 대충 지우기', '향료 · 멘톨 · 레티놀 립제품'],
      tip: '입술은 피부보다 멜라닌 세포가 적어 자외선 손상을 잘 받고, 광선구순염·착색·잔주름으로 이어져요. 봄·여름뿐 아니라 겨울 눈·구름 낀 날에도 SPF 립밤을 바르세요. 밤에는 펩타이드·세라마이드·무향 보습으로 밀폐하면 잔주름 완화에 도움이 돼요.',
      am: ['SPF 립밤'], pm: ['립 리무버 → 무향 립밤 밀폐']
    }
  ];
  var has = {};
  for (i = 0; i < RESULTS.length; i++) has[RESULTS[i].id] = true;
  for (i = 0; i < LR.length; i++) if (!has[LR[i].id]) RESULTS.push(LR[i]);

  var LH = {
    'lip-dry-peel': ['침 바르지 말고 무향 립밤 덧바르기', '각질은 뜯지 말고 불려서 정돈', '실내 습도 40~60% 유지하고 물 자주 마시기'],
    'lip-blister-herpes': ['수포·물집은 터뜨리지 말고 그대로 두기', '립밤·컵·수건은 따로 쓰기', '면봉으로 얇게 바르고 손 씻기 · 눈에 닿지 않게'],
    'lip-corner-cheilitis': ['입꼬리 핥지 말고 양치 뒤 물기 닦기', '향료·멘톨·시트러스 립제품 잠시 중단', '무향 보습 얇게 · 2주 넘으면 진료'],
    'lip-bumps-fordyce': ['돌기는 짜거나 찌르지 말기', '립 스크럽·각질제 대신 무향 보습', '크기·통증·출혈이 생기면 피부과 진료'],
    'lip-uv-tint-lines': ['외출 20분 전 SPF 립밤, 2시간마다 덧바르기', '립틴트는 전용 리무버로 남김없이 지우기', '밤에는 무향 립밤으로 밀폐 보습']
  };
  for (var k in LH) if (LH.hasOwnProperty(k)) HOME[k] = LH[k];
})();

/* ===== 2026-12-28 다이소 카테고리 (한국어판 전용) — 고민 8갈래 · 다이소몰 판매 제품 32종 =====
   사용자 요청: "한국어 버전에만 다이소 카테고리를 따로 만들어서 그 안에 고민에 따른 제품 설정".
   · 다이소는 공식 제휴(어필리에이트) 프로그램이 없어 수수료 없는 다이소몰 공식 상품 페이지만 연결합니다.
     (pdNo = 다이소몰 품번, https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=...)
   · 제품명·용량·가격·재고는 2026-12-28 다이소몰 상품 페이지(JSON-LD·품절 상태)와 상품 API에서 확인한 값만 담았습니다.
   · 이 블록은 ISG-DATA:KO 안에만 들어갑니다 — 영어판(ISG-DATA:EN)의 카테고리·제품·링크는 건드리지 않았습니다. */
var DAISO = {
  checked: "2026-12-28",
  note: "다이소는 공식 제휴(수수료) 프로그램이 없어 수수료 없는 다이소몰 공식 링크로 연결됩니다. 가격·재고는 2026-12-28 다이소몰 확인 기준이고, 의학적 진단·처방을 대신하지 않는 성분·제품 참고 안내예요.",
  groups: [
    {
      id: "daiso-acne",
      label: "여드름·뾰루지 진정 — 진정 세럼·스팟·패치",
      short: "여드름·뾰루지 진정",
      icon: "dots",
      hint: "진정 세럼 · 스팟 · 패치",
      lead: "붉게 올라온 뾰루지에 3,000~5,000원 진정 세럼·스팟·패치",
      ing: "어성초(약모밀) · 칼라민 · 병풀(TECA) · 티트리",
      ingNote: "올라온 뾰루지에는 진정 성분을 스팟에 얹고, 손대고 싶지 않을 땐 패치로 덮어요",
      prod: "어성초 칼라민 진정톡 세럼 · 진정콕 스팟 · 수딩 스팟 젤 · 마이크로 트러블 패치",
      dose: "하루 1~2회 · 스팟 위주",
      how: ["세안 후 토너 다음에 진정 세럼을 얼굴 전체에 2~3펌핑, 뾰루지가 올라온 곳에는 스팟 젤·스팟을 한 번 더 얹어요", "패치는 세안 후 물기 없는 손으로 붙이고 3~4시간 뒤 떼요 · 이미 짠 부위에는 패치보다 연고를 발라요"],
      bans: ["갓난 뾰루지 짜기 · 바늘로 찌르기", "같은 날 고농도 살리실산·AHA·BHA·레티놀과 겹쳐 바르기", "고름·발열·넓게 번지는 붉어짐이 있을 때 홈케어만 하기"],
      tip: "다이소 진정 라인은 어성초·칼라민·병풀·티트리를 앞세운 저자극 스팟 제품이에요. 진정 세럼은 얼굴 전체에, 스팟 젤·스팟은 트러블 위에만 콕 발라요. 진정 제품은 자극이 적은 대신 효과가 크지 않을 수 있어요 — 좁쌀·블랙헤드가 반복되면 살리실산 제품이나 약국 연고를 함께 봐야 해요.",
      am: ["진정 세럼 (얼굴 전체)", "스팟 젤 (올라온 부위)"],
      pm: ["진정 세럼", "진정콕 스팟 (자기 전) 또는 패치 3~4시간"],
      home: ["올라온 뾰루지는 만지지 말고 그대로 두기", "베개 커버·스마트폰 액정 자주 닦기", "같은 날 각질제·레티놀은 겹치지 않기"],
      name: "여드름·뾰루지 진정",
      badge: "다이소 추천",
      products: [
        {
          id: "ds-acne-esolution-serum",
          pdNo: "1057353",
          brand: "에이솔루션",
          name: "어성초 칼라민 진정톡 세럼",
          size: "30 ml",
          sizeVal: 30,
          su: "ml",
          price: 5000,
          rating: "4.7",
          reviews: 785,
          ing: "어성초(약모밀)추출물 · 칼라민",
          use: "붉게 올라오는 트러블 · 열감 있는 피부 진정",
          how: "토너 다음 2~3펌핑 얼굴 전체에 · 집중 진정은 한 번 더",
          caution: "라반딘·유칼립투스·로즈마리 같은 향 오일이 들어 있어요 — 향·오일에 예민하면 팔 안쪽 패치 테스트",
          note: "여드름성 피부 사용 적합 · 저자극 테스트 · 한국비건원 비건 인증",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1057353"
        },
        {
          id: "ds-acne-esolution-spot",
          pdNo: "1057355",
          brand: "에이솔루션",
          name: "어성초 칼라민 진정콕 스팟",
          size: "10 ml",
          sizeVal: 10,
          su: "ml",
          price: 3000,
          rating: "4.8",
          reviews: 4507,
          ing: "어성초추출물 · 칼라민(2층상 앰플)",
          use: "올라온 뾰루지에 콕 발라 빠른 진정",
          how: "면봉에 덜어 트러블 위에만 콕 · 자기 전 집중 케어",
          caution: "파우더층이 가라앉아 있어요 — 가볍게 흔들어 섞고 눈·입술·깨진 피부는 피하기",
          note: "여드름성 피부 사용 적합 · 4.8점 · 리뷰 4,500+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1057355"
        },
        {
          id: "ds-acne-madeca-spotgel",
          pdNo: "1044556",
          brand: "마데카21",
          name: "테카 솔루션 수딩 스팟 젤",
          size: "15 ml",
          sizeVal: 15,
          su: "ml",
          price: 3000,
          rating: "4.8",
          reviews: 5968,
          ing: "TECA(센텔라아시아티카 정량추출물) · 병풀추출물 · 새싹 콤플렉스",
          use: "자극받아 붉어진 부위를 급속 진정 · 수시 케어",
          how: "고민 부위에 적당량 도포 후 흡수 · 휴대하며 수시로",
          caution: "투명 젤 타입 — 얼굴 전체보다 부위 위주로 바르고 따가우면 중단",
          note: "동국제약 마데카21 · 1회 사용 후 진정 인체적용시험",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1044556"
        },
        {
          id: "ds-acne-mimorang-patch",
          pdNo: "1052642",
          brand: "미모랑",
          name: "마이크로 트러블 패치 소형(18mm) 10매입",
          size: "10매입",
          pk: 10,
          pu: "매",
          price: 3000,
          rating: "4.8",
          reviews: 7846,
          ing: "마이크로 패치 유효성분(알란토인 · 판테놀 · 마데카소사이드)",
          use: "올라온 여드름·뾰루지 보호 · 손대고 싶은 부위 가리기",
          how: "세안 후 물기 없는 손으로 붙이고 3~4시간 뒤 제거 · 남은 내용물은 두드려 흡수",
          caution: "한 번 쓴 패치는 재사용 금지 · 짜서 진물이 나는 부위에는 붙이지 않기",
          note: "18mm 소형 저자극 테스트 · 4.8점 · 리뷰 7,800+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1052642"
        }
      ]
    },
    {
      id: "daiso-tone",
      label: "여드름 흔적·잡티·칙칙한 톤 — 나이아신·TXA·알부틴",
      short: "흔적·잡티·톤",
      icon: "mark",
      hint: "나이아신 · 트라넥삼산 · 알부틴",
      lead: "자국·잡티에 나이아신 10~15% · TXA · 알부틴 3,000~5,000원",
      ing: "나이아신아마이드 · 트라넥삼산(TXA) · 알파알부틴 · 병풀(TECA)",
      ingNote: "색소 자국에는 나이아신·TXA·알부틴을, 칙칙한 톤에는 토닝 크림을 얹어요",
      prod: "후시덤 나이아신 10 앰플 · 나이아신 15 스팟 크림 · 마데카21 테카 토닝 크림 · 닥터오라클 토닝코드 듀얼 레이어 크림",
      dose: "하루 1~2회 · 낮에는 자외선 차단 필수",
      how: ["앰플은 토너 다음 2~3방울 얼굴 전체, 스팟 크림은 자국 위에만 얇게 덧발라요", "토닝 제품은 꾸준히 써야 해요 — 낮에 SPF 50+ 선크림을 함께 바르지 않으면 자국이 다시 짙어져요"],
      bans: ["자외선 차단 없이 야외 활동하기", "붉게 올라온 부위에 고농도 산·레티놀 겹치기", "움푹 패인 흉터(함몰)를 크림만으로 없애려고 하기"],
      tip: "여드름이 지나간 자리는 붉은 자국에서 갈색 자국으로 바뀌어요. 나이아신아마이드 10~15%·트라넥삼산·알파알부틴은 색소 자국과 칙칙한 톤 관리에 쓰는 성분이고, 다이소 토닝 라인은 이 성분을 3,000~5,000원대에 담은 게 특징이에요. 효과는 천천히 나타나니 최소 4~8주는 꾸준히, 그리고 무엇보다 자외선 차단이 먼저예요. 붉은 자국만 남았다면 진정·보습을 먼저 봐요.",
      caution: "나이아신아마이드 고함량(10~15%)은 처음 며칠 따끔거림·붉어짐이 있을 수 있어요 — 자극이 심하면 중단하고 이틀에 한 번으로 줄여 다시 시작하세요.",
      am: ["토닝 크림 (얇게)", "선크림 SPF 50+"],
      pm: ["나이아신 앰플 → 스팟 크림 (자국에만)"],
      home: ["낮에는 자외선 차단제를 반드시 바르기", "자국을 손톱으로 긁거나 만지지 않기", "붉은기가 남아 있으면 진정·보습이 먼저"],
      name: "여드름 흔적·잡티·칙칙한 톤",
      badge: "다이소 추천",
      products: [
        {
          id: "ds-tone-fusiderm10",
          pdNo: "1087775",
          brand: "후시덤",
          name: "흔적 리페어 나이아신 10 앰플",
          size: "30 ml",
          sizeVal: 30,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 1208,
          ing: "나이아신아마이드 10% · 트라넥삼산(TXA) 1,000ppm · 비타민 B12",
          use: "여드름·자극 뒤 남은 색소 자국, 칙칙한 자국",
          how: "토너 다음 2~3방울 얼굴 전체 · 자국 부위에 한 번 더",
          caution: "고함량 나이아신 — 처음엔 하루 1회, 따가우면 중단하고 이틀 간격으로",
          note: "동화약품 후시덤 · 민감성 피부 자극 테스트 완료 · 4.8점",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1087775"
        },
        {
          id: "ds-tone-fusiderm15",
          pdNo: "1087777",
          brand: "후시덤",
          name: "흔적 리페어 나이아신 15 스팟 크림",
          size: "20 ml",
          sizeVal: 20,
          su: "ml",
          price: 3000,
          rating: "4.8",
          reviews: 1109,
          ing: "나이아신아마이드 15% · 트라넥삼산(TXA)",
          use: "흔적·자국 위에 국소로 발라 집중 관리",
          how: "자국 위에만 얇게 덧발라요 · 하루 1~2회",
          caution: "국소용 스팟 크림 — 얼굴 전체에 펴 바르지 말고 따가우면 양을 줄이기",
          note: "스팟 전용 · 4.8점 · 리뷰 1,100+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1087777"
        },
        {
          id: "ds-tone-madeca-cream",
          pdNo: "1059762",
          brand: "마데카21",
          name: "테카 토닝 크림",
          size: "50 ml",
          sizeVal: 50,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 2127,
          ing: "TECA(센텔라아시아티카 정량추출물) · 병풀추출물",
          use: "잡티·칙칙한 피부톤을 밝혀 주는 저자극 톤 케어",
          how: "적당량을 덜어 얼굴 전체에 부드럽게 펴 바르기",
          caution: "병풀 진정 크림 — 붉은기 진정이 먼저면 테카 솔루션 수딩 크림이 더 맞아요",
          note: "동국제약 마데카21 · 4.8점 · 리뷰 2,100+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1059762"
        },
        {
          id: "ds-tone-curesona-dual",
          pdNo: "1083249",
          brand: "닥터오라클",
          name: "큐어소나 토닝코드 듀얼 레이어 크림",
          size: "60 ml",
          sizeVal: 60,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 304,
          ing: "PDRN · 트라넥삼산(TXA) — 2in1 듀얼 레이어",
          use: "칙칙한 피부톤·기미 고민에 듀얼 레이어 톤 케어",
          how: "단계별 토닝 홈케어 마지막 단계에서 얼굴 전체에",
          caution: "2in1 크림 — 피부가 예민한 날은 한 겹만 얇게",
          note: "닥터오라클 큐어소나 · 토닝코드 6종 병행 시험 · 4.8점",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1083249"
        }
      ]
    },
    {
      id: "daiso-barrier",
      label: "건조·피부장벽 — 세라마이드·판테놀·히알루론산",
      short: "건조·피부장벽",
      icon: "dry",
      hint: "세라마이드 · 판테놀 · 히알루론산",
      lead: "당기고 푸석할 때 5,000원 세라마이드·판테놀 크림",
      ing: "세라마이드 · 판테놀 · 히알루론산 · 병풀",
      ingNote: "당기고 푸석할 땐 세라마이드·판테놀 크림으로 장벽을 덮고, 속수분은 수분 앰플로 채워요",
      prod: "리얼베리어 카밍 크림 · 후시덤 SOS크림 · 블랑두 물광 크림 · 미모 로지-히알론 앰플",
      dose: "하루 2회 · 세안 뒤 3분 안에",
      how: ["세안 후 물기가 살짝 남았을 때 수분 앰플 → 크림 순서로 얇게 덮어요", "각질이 들뜬 날은 크림을 한 겹 더 두껍게 바르고, 문지르지 말고 눌러 흡수시켜요"],
      bans: ["건조한 날 때수건·스크럽·각질제로 문지르기", "뜨거운 물로 세안하기", "장벽이 무너진 날 레티놀·고농도 산을 새로 시작하기"],
      tip: "건조하고 당기는 피부는 세라마이드·판테놀·히알루론산처럼 수분을 잡아 주고 장벽을 채우는 성분이 먼저예요. 다이소 5,000원 세라마이드·수분 크림 라인은 50ml에 5,000원으로 양 걱정 없이 쓸 수 있어요. 붉어짐·각질·따가움이 함께 있고 2주 넘게 낫지 않으면 피부과에 가 보세요.",
      am: ["수분 앰플", "보습 크림"],
      pm: ["수분 앰플", "보습 크림 (두껍게)"],
      home: ["세안 후 3분 안에 보습 크림 덮기", "실내 습도 40~60% 유지하고 물 자주 마시기", "샤워 후 젖은 얼굴·몸에 보습제 바로 바르기"],
      name: "건조·피부장벽",
      badge: "다이소 추천",
      products: [
        {
          id: "ds-barrier-realbarrier",
          pdNo: "1061529",
          brand: "바이 리얼베리어",
          name: "세라베이스 카밍 모이스처라이징 크림",
          size: "50 ml",
          sizeVal: 50,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 10013,
          ing: "독자 개발 세라마이드 · 판테놀 · 어성초추출물",
          use: "당기고 건조한 피부, 약해진 장벽 보습",
          how: "세안 후 적당량을 얼굴 전체에 펴 바르기",
          caution: "가벼운 수분 크림 — 극건성은 한 겹 더 덮거나 유분 크림을 위에",
          note: "네오팜 리얼베리어 · 장벽크림 1위 · 4.8점 · 리뷰 10,000+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1061529"
        },
        {
          id: "ds-barrier-fusiderm-sos",
          pdNo: "1079291",
          brand: "후시덤",
          name: "베리어 리페어 SOS크림",
          size: "40 ml",
          sizeVal: 40,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 5076,
          ing: "판테놀 5%",
          use: "손상된 피부장벽 진정 · 고보습 장벽 크림",
          how: "건조·자극받은 부위에 고보습으로 덮기 · 아침·저녁",
          caution: "고보습 크림 — 유분기 많은 부위는 얇게 펴 발라요",
          note: "동화약품 후시덤 · 장벽 개선 인체적용시험 · 4.8점 · 리뷰 5,000+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1079291"
        },
        {
          id: "ds-barrier-blancdoux",
          pdNo: "1060645",
          brand: "더랩 바이 블랑두",
          name: "클리어 히알 물광 크림",
          size: "50 ml",
          sizeVal: 50,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 8966,
          ing: "히알루론산 · 판테놀 · 세라마이드",
          use: "건조한 피부에 촉촉한 수분광, 화장 잘 먹는 피부결",
          how: "스킨케어 마지막에 적당량을 펴 바르기",
          caution: "광채용 수분 크림 — 유분기 많은 피부는 얇게",
          note: "더랩바이블랑두 · 4.8점 · 리뷰 8,900+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1060645"
        },
        {
          id: "ds-barrier-mimo-ampoule",
          pdNo: "1059091",
          brand: "미모 바이 마몽드",
          name: "로지-히알론 수분 앰플",
          size: "50 ml",
          sizeVal: 50,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 2637,
          ing: "다마스크 장미꽃추출물 · 5중 히알루론산",
          use: "속건조·들뜬 각질·수분 부족 피부",
          how: "토너 다음 2~3펌핑 · 건조한 날 한 번 더",
          caution: "앰플은 수분만 채워 주므로 위에 크림을 꼭 덮기",
          note: "아모레퍼시픽 미모 바이 마몽드 · 4.8점 · 리뷰 2,600+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1059091"
        }
      ]
    },
    {
      id: "daiso-pore",
      label: "모공·탄력·잔주름·피부결 — 레티놀·스피큘·피어니-티놀",
      short: "모공·탄력·결",
      icon: "pores",
      hint: "레티놀 · 스피큘 · 모공 앰플",
      lead: "레티놀 500·2500 IU에 스피큘 앰플까지 3,000~5,000원",
      ing: "레티놀(500·2500 IU) · 시카 리들(스피큘) · 피어니-티놀",
      ingNote: "넓어진 모공·잔주름에는 레티놀, 결·흡수에는 스피큘 앰플을 저녁에 단계적으로",
      prod: "본셉 레티놀 500 IU 세럼 · 2500 IU 링클샷 퍼펙터 · VT 리들샷 100 · 미모 피어니-티놀 모공 앰플",
      dose: "저녁만 · 레티놀은 2~3일 간격부터",
      how: ["레티놀은 저녁에만, 처음 2주는 2~3일 간격으로 콩알만큼 발라 밤에 크림을 덮어요", "리들샷(스피큘)은 바르면 따끔한 미세 자극이 정상이에요 — 저녁에 주 2~3회, 다음 날 자외선 차단을 꼭 챙겨요"],
      bans: ["레티놀과 스피큘을 같은 날 겹쳐 쓰기", "레티놀 쓴 다음 날 자외선 차단 없이 외출", "임신·수유 중 레티놀 사용", "따끔·붉어짐이 있는 상태에서 각질제·필링 추가"],
      tip: "다이소 레티놀 라인은 5,000원에 순수 레티놀 500·2500 IU를 담아 입문용으로 많이 찾아요. 레티놀은 모공·잔주름에 쓰지만 자극이 있어 처음부터 매일 쓰면 붉어짐·각질이 생길 수 있어요 — 저녁만, 2~3일 간격으로 시작해 적응되면 매일로 늘리세요. VT 리들샷은 미세 스피큘이 흡수를 돕는 제품으로 100(데일리)·300·500(주 2~3회)이 있고 따끔한 자극이 느껴져요.",
      caution: "레티놀은 임신·수유 중에는 쓰지 말고, 낮에는 SPF 50+ 자외선 차단을 함께 써요. 스피큘 제품과 레티놀은 같은 날 겹치지 마세요.",
      am: ["선크림 SPF 50+ (레티놀 쓴 다음 날 필수)"],
      pm: ["레티놀 500 IU 세럼 (격일) 또는 주 2~3회 리들샷 → 크림"],
      home: ["레티놀·스피큘은 저녁에만, 낮에는 자외선 차단 필수", "처음 2주는 2~3일 간격으로 시작해 적응되면 늘리기", "따끔·각질·붉어짐이 오면 멈추고 보습만 하기"],
      name: "모공·탄력·잔주름·피부결",
      badge: "다이소 추천",
      products: [
        {
          id: "ds-pore-boncept500",
          pdNo: "1055167",
          brand: "본셉",
          name: "레티놀 500 IU 세럼",
          size: "30 ml",
          sizeVal: 30,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 8855,
          ing: "순수 레티놀 500 IU",
          use: "모공 리프팅·탄력·피부결, 레티놀 입문",
          how: "저녁 세안 후 한두 방울 · 처음엔 2~3일 간격",
          caution: "각질·붉어짐이 생기면 간격을 늘리기 · 임신·수유 중 금지",
          note: "본셉(토니모리) · 4.8점 · 리뷰 8,800+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1055167"
        },
        {
          id: "ds-pore-boncept2500",
          pdNo: "1055168",
          brand: "본셉",
          name: "레티놀 2500 IU 링클샷 퍼펙터",
          size: "15 ml",
          sizeVal: 15,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 14660,
          ing: "순수 레티놀 2500 IU · 식물 유래 레티노이드",
          use: "잔주름·탄력 저하 부위에 나이트 케어",
          how: "저녁에 얇게 · 주름·처진 부위 중심으로",
          caution: "고함량 — 레티놀 500에 적응한 뒤 시작하고 눈가·입가에만 얇게",
          note: "본셉(토니모리) · 4.8점 · 리뷰 14,600+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1055168"
        },
        {
          id: "ds-pore-vt100",
          pdNo: "1049275",
          brand: "VT",
          name: "리들샷 100 페이셜 부스팅 퍼스트 앰플",
          size: "2 ml × 6입",
          sizeVal: 12,
          su: "ml",
          price: 3000,
          rating: "4.9",
          reviews: 18101,
          ing: "시카 리들(실리카·병풀추출물) 15μm · 스피큘",
          use: "둔해진 피부 결·흡수에 첫 스피큘 홈케어",
          how: "저녁 세안 후 첫 단계 1~2개 분량 · 데일리 나이트 케어",
          caution: "바르면 따끔한 미세 자극은 제품 고유 현상 — 붉어짐·각질이 오면 멈추기",
          note: "VT · 4.9점 · 리뷰 18,100+ (300·500도 있어요)",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1049275"
        },
        {
          id: "ds-pore-mimo-pore",
          pdNo: "1059099",
          brand: "미모 바이 마몽드",
          name: "피어니-티놀 모공 앰플",
          size: "50 ml",
          sizeVal: 50,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 1154,
          ing: "피어니 추출물 · 저자극 레티놀(피어니-티놀)",
          use: "넓은 모공·과도한 피지 · 탄력 잃은 코·볼 모공",
          how: "토너 다음 2~3펌핑 · 아침·저녁",
          caution: "저자극 레티놀 처방 — 낮에는 자외선 차단 필요",
          note: "아모레퍼시픽 미모 바이 마몽드 · 4.8점 · 리뷰 1,100+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1059099"
        }
      ]
    },
    {
      id: "daiso-soothe",
      label: "민감·홍조 진정 — 병풀·TECA·판테놀",
      short: "민감·홍조 진정",
      icon: "blush",
      hint: "병풀 · 시카 · 수딩 패드",
      lead: "붉어지고 예민한 날엔 병풀(TECA) 진정 라인 5,000원",
      ing: "병풀 · TECA(센텔라) · 마데카소사이드 · 판테놀",
      ingNote: "붉어지고 예민해진 날엔 병풀 성분으로 진정하고, 열감이 있으면 쿨링 젤·수딩 패드로 식혀요",
      prod: "테카 솔루션 수딩 미스트 토너 · 수딩 캡슐 앰플 · 큐어소나 리커버링 릴렉싱 크림 · 물톡스 광채 보습 패드",
      dose: "하루 2~3회 · 자극이 느껴지면 바로 중단",
      how: ["미스트 토너로 진정 → 수딩 앰플로 수분장벽을 채우고 → 크림으로 덮어요", "화장솜에 토너나 패드를 적셔 붉은 부위에 3~5분 올려 두면 열감 진정에 도움"],
      bans: ["민감한 날 각질제·필링·레티놀을 새로 쓰기", "향이 강한 스프레이·자극적인 세안", "붉은기와 함께 따가움·붓기·열감이 번지는데 홈케어만 하기"],
      tip: "일시적인 붉어짐·열감이면 병풀(TECA·마데카소사이드) 진정 제품이 첫 번째 카드예요. 다이소 마데카21 테카 솔루션은 수딩 미스트 토너·수딩 캡슐 앰플·수딩 크림이 모두 5,000원대예요. 다만 홍조가 뺨에 오래 붙어 있고 따가움·붓기·열감이 반복되면 주사(로사시아) 같은 피부 질환일 수 있어 홈케어로만 버티지 말고 피부과 진료를 받으세요.",
      caution: "붉은기가 열감·따가움·붓기와 함께 번지거나 1~2주 이상 반복되면 홈케어를 멈추고 피부과 진료를 받으세요.",
      am: ["수딩 미스트 토너", "수딩 앰플", "진정 크림"],
      pm: ["수딩 미스트 토너", "수딩 앰플", "진정 크림 또는 보습 패드 3~5분"],
      home: ["미지근한 물로 씻고 수건은 눌러서 닦기", "새 화장품은 팔 안쪽에 먼저 테스트하기", "붉은기가 번지고 열감이 오르면 바로 씻어내기"],
      name: "민감·홍조 진정",
      badge: "다이소 추천",
      products: [
        {
          id: "ds-soothe-mist",
          pdNo: "1044553",
          brand: "마데카21",
          name: "테카 솔루션 수딩 미스트 토너",
          size: "200 ml",
          sizeVal: 200,
          su: "ml",
          price: 5000,
          rating: "4.9",
          reviews: 19835,
          ing: "TECA(센텔라아시아티카 정량추출물) · 병풀추출물",
          use: "메마르고 예민해진 피부 진정 · 데일리 수분",
          how: "화장솜에 덜어 닦거나 스프레이처럼 뿌려 흡수",
          caution: "뿌린 뒤 가볍게 두드려 흡수 · 눈에 들어가면 물로 씻기",
          note: "동국제약 마데카21 · 미스트 1위 · 4.9점 · 리뷰 19,800+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1044553"
        },
        {
          id: "ds-soothe-ampoule",
          pdNo: "1044555",
          brand: "마데카21",
          name: "테카 솔루션 수딩 캡슐 앰플",
          size: "30 ml",
          sizeVal: 30,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 4146,
          ing: "TECA · 병풀추출물 · 새싹 콤플렉스 · 투명 수분 캡슐",
          use: "무너진 수분장벽 진정 · 자극받은 피부 집중 수분",
          how: "토너 다음 2~3펌핑 얼굴 전체 · 아침·저녁",
          caution: "캡슐이 섞이도록 적당히 흔들어 사용",
          note: "동국제약 마데카21 · 1회 사용 후 수분장벽 개선 인체적용시험 · 4.8점",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1044555"
        },
        {
          id: "ds-soothe-curesona-cream",
          pdNo: "1051751",
          brand: "닥터오라클",
          name: "큐어소나 리커버링 릴렉싱 크림",
          size: "60 ml",
          sizeVal: 60,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 2755,
          ing: "마데카소사이드 · 세라마이드 · 판테놀 · 펩타이드",
          use: "자극받고 지친 피부 진정 · 수분장벽 보습",
          how: "토너·앰플 다음에 적당량을 펴 발라 흡수",
          caution: "끈적임 적은 수분 크림 — 건조한 날엔 한 겹 더",
          note: "닥터오라클 큐어소나 · 4.8점 · 리뷰 2,700+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1051751"
        },
        {
          id: "ds-soothe-pad",
          pdNo: "1062241",
          brand: "메디필",
          name: "물톡스 광채 보습 패드 2.0",
          size: "50매입",
          pk: 50,
          pu: "매",
          price: 5000,
          rating: "4.8",
          reviews: 2762,
          ing: "10중 히알루론산 · 펩타이드 콤플렉스 · 아쿠아씰",
          use: "메마른 피부 진정·광채 보습, 건조한 날 아침팩",
          how: "토너 단계에서 3~5분 팩으로 올리거나 닦아내기",
          caution: "패드가 마르지 않게 뚜껑 닫기 · 자극이 있으면 중단",
          note: "메디필 · 3중 레이어 원단 · 4.8점 · 리뷰 2,700+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1062241"
        }
      ]
    },
    {
      id: "daiso-sun",
      label: "자외선·선크림 — SPF 50+ PA++++ 민감 피부용",
      short: "자외선·선크림",
      icon: "shield",
      hint: "SPF 50+ · 무기자차 · 진정 선크림",
      lead: "SPF 50+ PA++++ 민감 피부용 선크림이 5,000원",
      ing: "SPF 50+ PA++++ · 무기자차 · 세라마이드 · TECA",
      ingNote: "민감 피부용 저자극 선크림이 5,000원 — 아침 스킨케어 마지막에 두 마디 길이만큼",
      prod: "후시덤 베리어 리페어 선크림 · 리얼베리어 카밍 선크림 · 마데카21 수딩 선크림 · 블랑두 결광 선에센스",
      dose: "아침 · 2~3시간마다 덧바르기",
      how: ["아침 스킨케어 마지막에 얼굴·목에 손가락 두 마디 길이만큼 넉넉히 펴 발라요", "야외에 오래 있으면 2~3시간마다 덧바르고, 선크림을 바른 날은 저녁에 클렌저로 씻어내요"],
      bans: ["SPF 표시 없는 윤광 립밤·로션만 바르고 야외 활동", "선크림을 얼굴에 얇게 한 번만 바르기", "상처가 있는 부위에 바르기"],
      tip: "다이소 선크림은 SPF 50+ PA++++에 5,000원으로, 민감 피부용 무기자차·진정 성분 라인이 많아요. 자외선은 여드름 자국·기미·잔주름을 모두 짙어지게 하니 아침에 가장 먼저 챙길 단계예요. 무기자차는 백탁감이 있을 수 있어 두드려 펴 바르고, 자극이 느껴지면 바로 씻어내세요.",
      am: ["선크림 SPF 50+ (두 마디)"],
      home: ["야외에 오래 있으면 2~3시간마다 덧바르기", "모자·양산·자외선 차단 옷으로 함께 가리기", "선크림 바른 날은 저녁에 클렌저로 씻어내기"],
      name: "자외선·선크림",
      badge: "다이소 추천",
      products: [
        {
          id: "ds-sun-fusiderm",
          pdNo: "1079293",
          brand: "후시덤",
          name: "베리어 리페어 선크림",
          size: "40 ml",
          sizeVal: 40,
          su: "ml",
          price: 5000,
          rating: "4.7",
          reviews: 1477,
          ing: "SPF 50+ PA++++ · 무기자차(저자극)",
          use: "민감 피부용 저자극 촉촉 무기자차 · 손상 장벽 보호",
          how: "스킨케어 마지막에 넉넉히, 2~3시간마다 덧바르기",
          caution: "무기자차 백탁이 있을 수 있어요 — 답답하면 양을 줄여 얇게 두 번",
          note: "동화약품 후시덤 · 더마선크림 1위 · 4.7점 · 리뷰 1,400+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1079293"
        },
        {
          id: "ds-sun-realbarrier",
          pdNo: "1075317",
          brand: "바이 리얼베리어",
          name: "세라베이스 모이스처라이징 카밍 선크림",
          size: "40 ml",
          sizeVal: 40,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 1220,
          ing: "독자 개발 세라마이드 · 판테놀 5,000ppm · 프로바이오틱스 콤플렉스",
          use: "건조·당김 있는 민감 피부 보습 선크림",
          how: "아침 스킨케어 마지막에 펴 바르기",
          caution: "화학적 자극이 느껴지면 중단하고 순한 제품으로",
          note: "네오팜 리얼베리어 · 장벽 개선 인체적용시험 · 4.8점",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1075317"
        },
        {
          id: "ds-sun-madeca",
          pdNo: "1079251",
          brand: "마데카21",
          name: "테카솔루션 수딩 선크림",
          size: "40 ml",
          sizeVal: 40,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 1040,
          ing: "TECA(센텔라아시아티카 정량추출물) · 자외선차단·미백·주름개선 3중 기능성",
          use: "자극받은 피부 진정 선크림 · 진정+자외선",
          how: "스킨케어 마지막 단계에 얼굴·목에 골고루",
          caution: "상처가 있는 부위에는 사용을 자제",
          note: "동국제약 마데카21 · 신상 진정선크림 1위 · 4.8점",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1079251"
        },
        {
          id: "ds-sun-blancdoux",
          pdNo: "1073408",
          brand: "더랩 바이 블랑두",
          name: "클리어 히알 결광 선에센스",
          size: "40 ml",
          sizeVal: 40,
          su: "ml",
          price: 5000,
          rating: "4.7",
          reviews: 1005,
          ing: "저분자 히알루론산 · Clear Hyal 1,100ppm · 베타인 · PHA",
          use: "밀림 없는 촉촉 선에센스 · 메이크업 전 피부결 정돈",
          how: "메이크업 바로 전 단계에 사용",
          caution: "에센스 제형 — 야외 활동 시 2~3시간마다 덧바르기",
          note: "더랩바이블랑두 · SPF 50+ PA++++ · 4.7점",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1073408"
        }
      ]
    },
    {
      id: "daiso-cleanser",
      label: "세안·클렌징 — 여드름 기능성 폼 · 약산성 폼",
      short: "세안·클렌징",
      icon: "foam",
      hint: "여드름 기능성 · 약산성 · 젤/폼",
      lead: "여드름 기능성 폼부터 pH 5.7 약산성 폼까지 2,000~5,000원",
      ing: "어성초 · 티트리 · 병풀 · BHA(살리실산) · 판테놀",
      ingNote: "트러블 피부엔 여드름 기능성 폼, 건조·민감하면 pH 5.7 약산성 폼으로",
      prod: "어성초 트러블 폼 · 어퓨 티트리 폼 · 메디필 아크네 폼 · 약산성 pH 폼",
      dose: "아침·저녁 · 30초 이내 미온수로",
      how: ["손에 덜어 거품을 충분히 낸 뒤 얼굴 전체에 30초 이내로 부드럽게 굴리고 미온수로 헹궈요", "세안 후 3분 안에 토너·보습으로 넘어가야 당김이 적어요 · 립틴트는 전용 리무버로 먼저 지우세요"],
      bans: ["거품 낸 채 1분 넘게 문지르기", "뜨거운 물로 헹구기", "같은 날 여러 개의 각질제 클렌저를 연달아 쓰기"],
      tip: "여드름성 피부 완화 기능성 폼은 BHA·어성초·티트리로 피지와 노폐물을 씻어내고, 약산성 pH 5.7 폼은 피부의 유수분 균형을 지켜요. 세안제는 피부에 닿는 시간이 짧아 효과보다 자극이 적은 게 먼저예요 — 거품 내서 30초 안에 헹구고, 세안 후 당김·따가움이 느껴지면 더 순한 폼으로 바꾸세요.",
      am: ["약산성 폼 (가볍게)"],
      pm: ["트러블 기능성 폼 (30초 이내)"],
      home: ["거품 낸 뒤 30초 안에 미온수로 헹구기", "수건은 눌러서 닦고 세안 후 3분 안에 보습", "베개 커버는 자주 세탁하기"],
      name: "세안·클렌징",
      badge: "다이소 추천",
      products: [
        {
          id: "ds-cleanser-esolution",
          pdNo: "1076481",
          brand: "에이솔루션",
          name: "어성초 트러블 클렌징폼",
          size: "100 g",
          sizeVal: 100,
          su: "g",
          price: 3000,
          rating: "4.8",
          reviews: 265,
          ing: "어성초추출물 · 병풀추출물 · BHA(살리실산) · 각질제거효소",
          use: "트러블·번들거리는 피지 피부, 여드름 기능성 폼",
          how: "거품을 내어 얼굴 전체 30초 이내 마사지 후 미온수 헹구기",
          caution: "약알칼리성 폼 — 세안 후 당기면 바로 보습을 두껍게",
          note: "여드름성 피부 완화 기능성 · 비건 인증 · 논코메도제닉 테스트",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1076481"
        },
        {
          id: "ds-cleanser-apieu",
          pdNo: "1044964",
          brand: "어퓨",
          name: "더퓨어 티트리 클렌징 폼",
          size: "200 ml",
          sizeVal: 200,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 1261,
          ing: "티트리 · 병풀추출물 — 여드름성 피부 완화 기능성",
          use: "수부지(속건조)·모공 피지, 각질 있는 트러블 피부",
          how: "조금만 덜어도 풍성한 거품 · 30초 이내 헹구기",
          caution: "세정력이 있어도 당기면 세안 횟수를 줄이기",
          note: "어퓨 · 피부 저자극 테스트 0.00 · 4.8점 · 리뷰 1,200+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1044964"
        },
        {
          id: "ds-cleanser-medipeel",
          pdNo: "1053481",
          brand: "메디필",
          name: "엑스트라 슈퍼9 플러스 아크네 클렌징폼",
          size: "100 ml",
          sizeVal: 100,
          su: "ml",
          price: 3000,
          rating: "4.8",
          reviews: 3166,
          ing: "슈퍼9 콤플렉스(헥사펩타이드-9·노나펩타이드-1) · 아보카도 애씨드",
          use: "여드름·각질·피지까지 한 번에, 예민한 트러블 피부",
          how: "충분한 거품 후 얼굴 전체 부드럽게 마사지 → 미온수 헹굼",
          caution: "유분 흡착이 강한 편 — 건조하면 보습을 두껍게",
          note: "메디필 · 여드름 기능성 · 4.8점 · 리뷰 3,100+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1053481"
        },
        {
          id: "ds-cleanser-ph",
          pdNo: "1035081",
          brand: "다이소",
          name: "약산성 pH 클렌징폼",
          size: "150 ml",
          sizeVal: 150,
          su: "ml",
          price: 2000,
          rating: "4.8",
          reviews: 4248,
          ing: "pH 5.7 약산성 · 판테놀 · 소듐하이알루로네이트",
          use: "건조·민감 피부의 아침·저녁 순한 세안",
          how: "얼굴을 물로 적신 뒤 조밀한 거품으로 가볍게 세안",
          caution: "저자극 테스트 자극지수 0.00 · 가벼운 세안용",
          note: "다이소 약산성 · 4.8점 · 리뷰 4,200+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1035081"
        }
      ]
    },
    {
      id: "daiso-exfol",
      label: "각질·블랙헤드 — 피지 클리너·필링 젤·패드",
      short: "각질·블랙헤드",
      icon: "flake",
      hint: "피지 클리너 · 필링 젤 · 패드",
      lead: "코 피지 클리너 3,000원부터 필링 젤·패드 5,000원까지",
      ing: "BHA·AHA·PHA · 피지 연화 성분 · 나이아신아마이드",
      ingNote: "코·턱의 고형 피지는 피지 클리너로 불리고, 묵은 각질은 필링 젤·패드로 주 1~2회만",
      prod: "메디필 2.0 피지 클리너 · 모공 앰플 필링 · 랩잇 포어 필링 젤 · 비타민 미백 필링패드",
      dose: "주 1~2회 · 저녁 · 다음 날 자외선 차단",
      how: ["피지 클리너는 코·턱에 올려 피지를 부드럽게 한 뒤 가볍게 닦아내요 (짜지 않기)", "필링 젤·패드는 세안 후 주 1~2회만, 다음 날에는 자외선 차단을 꼭 발라요"],
      bans: ["피지 클리너를 코에 바르고 밤새 두기", "같은 날 필링 패드 + 필링 젤 + 레티놀 겹치기", "블랙헤드를 손톱·핀셋으로 짜기", "장벽이 약해진 날 각질제 시작하기"],
      tip: "블랙헤드·좁쌀은 뭉친 피지와 각질이 산화한 것이라 문지르거나 짜지 말고 녹여서 정리해요. 피지 클리너로 모공 속 고형 피지를 불린 뒤 닦아내고, 묵은 각질은 AHA·BHA·PHA 필링 패드나 필링 젤로 주 1~2회 정돈하세요. 필링 다음 날은 자외선 차단이 필수이고, 따가움·붉어짐이 오면 바로 멈추세요.",
      caution: "AHA·BHA·PHA는 같은 날 서로 겹쳐 쓰지 말고 주 1~2회부터 시작하세요 — 붉어짐·따가움이 생기면 중단하고 보습만 하세요. 임신·수유 중에는 살리실산(BHA) 함량이 높은 제품을 피해요.",
      am: ["선크림 SPF 50+ (필링 다음 날 필수)"],
      pm: ["피지 클리너 (주 1회) 또는 필링 젤·패드 (주 1~2회)"],
      home: ["블랙헤드는 짜지 말고 피지 클리너로 불려서 정리", "필링은 주 1~2회만, 다음 날 자외선 차단 필수", "따가움·붉어짐이 오면 기간을 늘려 쉬기"],
      name: "각질·블랙헤드",
      badge: "다이소 추천",
      products: [
        {
          id: "ds-exfol-medipeel-sebum",
          pdNo: "1053490",
          brand: "메디필",
          name: "엑스트라 슈퍼9 플러스 2.0 피지 클리너",
          size: "50 ml",
          sizeVal: 50,
          su: "ml",
          price: 3000,
          rating: "4.7",
          reviews: 6002,
          ing: "슈퍼9 콤플렉스 — 워터 제형 피지 연화",
          use: "코·턱의 고형 피지, 블랙헤드·화이트헤드",
          how: "코·턱에 올리고 10~15분 두었다가 부드러워진 피지를 닦아내기",
          caution: "올린 채 밤새 두지 말고 닦아내기 · 눈·입술 주변은 피하기",
          note: "메디필 · 1회 사용 모공 속 피지 16.27% 감소 시험 · 4.7점 · 리뷰 6,000+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1053490"
        },
        {
          id: "ds-exfol-medipeel-peeling",
          pdNo: "1088253",
          brand: "메디필",
          name: "엑스트라 슈퍼9 플러스 모공 앰플 필링",
          size: "60 ml",
          sizeVal: 60,
          su: "ml",
          price: 5000,
          rating: "4.8",
          reviews: 107,
          ing: "슈퍼9 콤플렉스 · 저자극 앰플 필링",
          use: "묵은 각질·거친 피부결 · 모공 면적·깊이 케어",
          how: "손에 덜어 얼굴 전체에 부드럽게 롤링 후 헹구거나 닦아내기",
          caution: "민감성 피부 자극 테스트 완료 — 주 1~2회부터",
          note: "메디필 · 4.8점",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1088253"
        },
        {
          id: "ds-exfol-lapitt",
          pdNo: "1051731",
          brand: "랩잇 by 닥터지",
          name: "포어 필링 젤",
          size: "80 g",
          sizeVal: 80,
          su: "g",
          price: 5000,
          rating: "4.8",
          reviews: 739,
          ing: "버드나무껍질추출물 · 저자극 겔 필링",
          use: "모공 속 피지·각질, 블랙헤드가 고민인 수부지 피부",
          how: "젖은 얼굴에도 사용 가능 — 펴 바르고 굴린 뒤 헹구기",
          caution: "상처가 있는 부위에는 피하기 · 주 1~2회부터",
          note: "랩잇 by 닥터지(고운세상) · 4.8점",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1051731"
        },
        {
          id: "ds-exfol-vitpad",
          pdNo: "1041654",
          brand: "코아코스",
          name: "비타민 미백 필링패드",
          size: "185 ml · 60매",
          pk: 60,
          pu: "매",
          price: 5000,
          rating: "4.8",
          reviews: 2001,
          ing: "AHA·BHA·PHA · 6가지 비타민 · 나이아신아마이드",
          use: "칙칙한 톤·각질을 순하게 정돈 (양면 패드)",
          how: "엠보면으로 각질 → 매끈면으로 닦아내기 · pH 5.5~6.5",
          caution: "매일 쓰기보다 주 1~2회부터 · 다음 날 자외선 차단",
          note: "코아코스 · 4.8점 · 리뷰 2,000+",
          url: "https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=1041654"
        }
      ]
    }
  ]
};
(function () {
  var Q1 = FLOW.steps.q1, G = DAISO.groups, i, j, g, ids = [], dup;
  var hasGroup = false;
  for (i = 0; i < Q1.groups.length; i++) if (Q1.groups[i].id === 'daiso') hasGroup = true;
  if (!hasGroup) Q1.groups.push({ id: 'daiso', label: '다이소' });
  for (i = 0; i < G.length; i++) {
    g = G[i];
    ids.push(g.id);
    dup = false;
    for (j = 0; j < Q1.options.length; j++) if (Q1.options[j].id === g.id) dup = true;
    if (!dup) Q1.options.push({ id: g.id, label: g.label, short: g.short, icon: g.icon, group: 'daiso', hint: g.hint, result: g.id });
    dup = false;
    for (j = 0; j < RESULTS.length; j++) if (RESULTS[j].id === g.id) dup = true;
    if (!dup) {
      var rr = {
        id: g.id, name: '다이소 · ' + g.name, short: g.short, badge: g.badge,
        status: 'ok', kind: 'daiso', cat: 'daiso', acts: [], shopIds: [],
        ing: g.ing, ingNote: g.ingNote, prod: g.prod, prodK: '다이소 제품', dose: g.dose,
        how: g.how, bans: g.bans, tip: g.tip, am: g.am || [], pm: g.pm || []
      };
      if (g.caution) rr.caution = g.caution;
      RESULTS.push(rr);
    }
    HOME[g.id] = g.home;
  }
  dup = false;
  for (i = 0; i < Q1.categories.length; i++) if (Q1.categories[i].id === 'daiso') dup = true;
  if (!dup) {
    Q1.categories.push({
      id: 'daiso', label: '다이소', emoji: '🛒', hint: '진정 · 톤 · 장벽 · 모공 · 선크림',
      sub: '고민을 고르면 다이소몰에서 지금 판매 중인 제품을 골라 드려요 (1개 이상)',
      note: DAISO.note, options: ids
    });
  }
})();

/* ===== 2026-12-31 올리브영 쇼핑 큐레이터 단축 링크 5종 (한국어판 전용) =====
   사용자가 올리브영 큐레이터 대시보드에서 직접 발급해 보낸 oy.run 단축 링크 5종입니다.
   · 립케어 4종 — 립 오일(롬앤 쥬시 플래시 립 오일) · 립 밤(바이오더마 아토덤 립스틱 1+1 기획) ·
     립 마스크(에뛰드 진저슈가 오버나이트 립 마스크) · 립 에센스(토리든 솔리드인 세라마이드 립 에센스)
     → 비교 카드 `lip-care` (기존 바세린 립테라피 스틱과 5종 비교)
   · 베타글루칸 1종 — 앰플엔 센텔카밍샷 시카진정앰플 100ml(전성분 3번째 글리세린 · 6번째 베타-글루칸)
     → 비교 카드 `beta-glucan` (기존 쿠팡 링크 아이유닉 베타글루칸 세럼과 2종 비교)
   · 상품명·용량·가격(정가 포함)은 2026-12-31 사용자가 보낸 올리브영 상품 정보만 적었고,
     전성분 순위를 확인하지 못한 제품은 disclosed·posText 에 '미확인'으로 둡니다(지어내지 않음).
   · 쿠팡 파트너스 링크·영어판(ISG-DATA:EN)은 건드리지 않습니다. */
(function () {
  var NS = [
    {
      id: 'lip-bioderma-atoderm', cmp: 'lip-care', ing: '저자극 고보습 립밤',
      head: '립밤',
      short: '바이오더마 아토덤 립스틱 1+1', feel: '아토덤 립스틱 1+1 기획 · 4g×2(8g)',
      brief: '바이오더마 아토덤 립스틱 1+1 기획',
      desc: '아토덤 립스틱 1+1 기획(4g×2 = 8g)이에요. 올리브영 판매가 12,300원(정가 20,000원 · 10g당 15,375원)이고, 쿠팡 파트너스 링크는 아직 없어 올리브영 쇼핑 큐레이터 링크로 연결돼요.',
      size: 8, su: 'g',
      product: '바이오더마 아토덤 립스틱 1+1 기획 (저자극 고보습 립밤), 4g×2, 1세트',
      price: 12300,
      oy: [{ url: 'https://oy.run/RIrlUBmzhDoN4n', product: '바이오더마 아토덤 립스틱 1+1 기획 (저자극 고보습 립밤)', price: 12300, size: 8, su: 'g', gift: '' }],
      effect: '저자극·고보습 립스틱이 입술을 덮어요',
      feelPoint: '1+1 기획(4g×2=8g) · 10g당 15,375원',
      acts: [], care: [], kit: []
    },
    {
      id: 'lip-etude-gingersugar-mask', cmp: 'lip-care', ing: '오버나이트 립 마스크',
      head: '립 마스크',
      short: '에뛰드 진저슈가 립 마스크', feel: '진저슈가 오버나이트 립 마스크 · 15g',
      brief: '에뛰드 진저슈가 오버나이트 립 마스크',
      desc: '잠들기 전 입술에 얹어 두는 오버나이트 립 마스크 15g이에요. 올리브영 판매가 9,900원(정가 11,000원 · 10g당 6,600원)이고, 쿠팡 파트너스 링크는 아직 없어 올리브영 쇼핑 큐레이터 링크로 연결돼요.',
      size: 15, su: 'g',
      product: '에뛰드 진저슈가 오버나이트 립 마스크, 15g, 1개',
      price: 9900,
      oy: [{ url: 'https://oy.run/bjeHk1DGP21YuX', product: '에뛰드 진저슈가 오버나이트 립 마스크 15g', price: 9900, size: 15, su: 'g', gift: '' }],
      effect: '오버나이트 립 마스크가 잠든 사이 입술을 덮어요',
      feelPoint: '15g 9,900원(정가 11,000원) · 10g당 6,600원',
      acts: [], care: [], kit: []
    },
    {
      id: 'lip-torriden-solidin-essence', cmp: 'lip-care', ing: '세라마이드 립 에센스',
      head: '립 에센스',
      short: '토리든 솔리드인 립 에센스', feel: '솔리드인 세라마이드 립 에센스 11ml + 컬러 립 3ml',
      brief: '토리든 솔리드인 세라마이드 립 에센스 어워즈 한정기획',
      desc: '토리든 솔리드인 세라마이드 립 에센스 11ml 어워즈 한정기획(+컬러 립 3ml)이에요. 올리브영 판매가 8,000원(정가 10,000원 · 10ml당 7,273원, 에센스 11ml 기준)이고, 쿠팡 파트너스 링크는 아직 없어 올리브영 쇼핑 큐레이터 링크로 연결돼요.',
      size: 11, su: 'ml', gift: '컬러 립 3ml',
      product: '토리든 솔리드인 세라마이드 립 에센스 11ml 어워즈 한정기획 (+컬러 립 3ml), 1개',
      price: 8000,
      oy: [{ url: 'https://oy.run/wMmVqWrc1hObxy', product: '토리든 솔리드인 세라마이드 립 에센스 11ml 어워즈 한정기획 (+컬러 립 3ml)', price: 8000, size: 11, su: 'ml', gift: '컬러 립 3ml' }],
      effect: '세라마이드 립 에센스가 입술에 보습막을 올려요',
      feelPoint: '에센스 11ml + 컬러 립 3ml 기획 · 8,000원(정가 10,000원) · 10ml당 7,273원',
      acts: [], care: [], kit: []
    },
    {
      id: 'lip-romand-juicy-oil', cmp: 'lip-care', ing: '립 오일',
      head: '립 오일',
      short: '롬앤 쥬시 플래시 립 오일', feel: '쥬시 플래시 립 오일 · 4.5g',
      brief: '롬앤 쥬시 플래시 립 오일',
      desc: '롬앤 쥬시 플래시 립 오일 4.5g이에요. 올리브영 판매가 10,900원(정가 14,000원 · 10g당 24,222원)이고, 쿠팡 파트너스 링크는 아직 없어 올리브영 쇼핑 큐레이터 링크로 연결돼요.',
      size: 4.5, su: 'g',
      product: '롬앤 쥬시 플래시 립 오일, 4.5g, 1개',
      price: 10900,
      oy: [{ url: 'https://oy.run/4PKb0V10oUcMIl', product: '롬앤 쥬시 플래시 립 오일 4.5g', price: 10900, size: 4.5, su: 'g', gift: '' }],
      effect: '립 오일이 입술에 윤기와 유분막을 더해요',
      feelPoint: '4.5g 10,900원(정가 14,000원) · 10g당 24,222원',
      acts: [], care: [], kit: []
    },
    {
      id: 'ampoule-n-centella-shot', cmp: 'beta-glucan', ing: '베타글루칸·글리세린 시카 진정 앰플',
      head: '베타글루칸',
      short: '앰플엔 센텔카밍샷 시카진정앰플', feel: '전성분 6번째 베타-글루칸 · 3번째 글리세린 · 100ml',
      brief: '앰플엔 센텔카밍샷 시카진정앰플',
      desc: '앰플엔 센텔카밍샷 시카진정앰플 100ml예요. 전성분 3번째가 글리세린, 6번째가 베타-글루칸이에요. 올리브영 판매가 19,900원(정가 23,900원 · 10ml당 1,990원)이고, 쿠팡 파트너스 링크는 아직 없어 올리브영 쇼핑 큐레이터 링크로 연결돼요.',
      size: 100, su: 'ml',
      product: '앰플엔 센텔카밍샷 시카진정앰플, 100ml, 1개',
      price: 19900,
      oy: [{ url: 'https://oy.run/CQIHJ1p8lZ1b5T', product: '앰플엔 센텔카밍샷 시카진정앰플 100ml', price: 19900, size: 100, su: 'ml', gift: '' }],
      effect: '베타-글루칸과 글리세린이 수분을 잡아 주는 시카 진정 앰플이에요',
      feelPoint: '전성분 6번째 베타-글루칸 · 3번째 글리세린 · 100ml 10ml당 1,990원',
      acts: [], care: [], kit: []
    }
  ];

  var NC = [
    {
      key: 'lip-care', name: '립 케어 5종 비교 — 립밤 · 립 마스크 · 립 에센스 · 립 오일',
      lead: '입술 건조·각질의 기본은 무향 페트롤라툼 립밤(바세린 립테라피)이고, 저자극 립밤 1+1(바이오더마 아토덤) · 오버나이트 립 마스크(에뛰드) · 세라마이드 립 에센스(토리든) · 립 오일(롬앤)을 10g(10ml)당 값과 함께 비교했어요. 올리브영 4종은 2026-12-31 판매가 기준이에요.',
      products: [
        { brand: '바세린', name: '바세린 립테라피 스틱 오리지널', size: '4.8g', price: '2,360원', store: '쿠팡', checked: '2026-12-25', per10: '4,917원', unit: 'g', posText: '전성분 미확인', disclosed: '미확인', note: '페트롤라툼 베이스 · 무색 오리지널(유색 옵션 있음)', texture: '스틱형 립밤', avoid: '페트롤라툼 알러지', pick: '무향 페트롤라툼 립밤 · 4.8g 10g당 4,917원', url: 'https://link.coupang.com/a/jK98Jvtark', linkStore: '쿠팡', effect: '페트롤라툼이 입술 수분 증발을 막아요', feel: '스틱형 4.8g · 유색 옵션 주의 · 1개 2,360원' },
        { brand: '바이오더마', name: '바이오더마 아토덤 립스틱 1+1 기획', size: '4g×2 (8g)', price: '12,300원', store: '올리브영', checked: '2026-12-31', per10: '15,375원', unit: 'g', posText: '전성분 미확인', disclosed: '미확인', note: '1+1 기획(4g×2) · 정가 20,000원', texture: '스틱형 립밤', avoid: '향료·색소 유무는 구매 전 성분표 확인', pick: '저자극 고보습 립밤 1+1 기획 · 8g 10g당 15,375원', url: 'https://oy.run/RIrlUBmzhDoN4n', linkStore: '올리브영', effect: '저자극·고보습 립스틱이 입술을 덮어요', feel: '1+1 기획(4g×2=8g) 12,300원(정가 20,000원) · 10g당 15,375원' },
        { brand: '에뛰드', name: '에뛰드 진저슈가 오버나이트 립 마스크', size: '15g', price: '9,900원', store: '올리브영', checked: '2026-12-31', per10: '6,600원', unit: 'g', posText: '전성분 미확인', disclosed: '미확인', note: '정가 11,000원', texture: '오버나이트 립 마스크', avoid: '향료·색소 유무는 구매 전 성분표 확인', pick: '밤새 덮어 두는 립 마스크 · 15g 10g당 6,600원', url: 'https://oy.run/bjeHk1DGP21YuX', linkStore: '올리브영', effect: '오버나이트 립 마스크가 잠든 사이 입술을 덮어요', feel: '15g 9,900원(정가 11,000원) · 10g당 6,600원' },
        { brand: '토리든', name: '토리든 솔리드인 세라마이드 립 에센스 어워즈 한정기획', size: '11ml (+컬러 립 3ml)', price: '8,000원', store: '올리브영', checked: '2026-12-31', per10: '7,273원', unit: 'ml', posText: '전성분 미확인', disclosed: '미확인', note: '에센스 11ml + 컬러 립 3ml · 정가 10,000원 · 10ml당 값은 에센스 11ml 기준', texture: '립 에센스', avoid: '향료·색소 유무는 구매 전 성분표 확인', pick: '세라마이드 립 에센스 + 컬러 립 3ml 기획 · 8,000원', url: 'https://oy.run/wMmVqWrc1hObxy', linkStore: '올리브영', effect: '세라마이드 립 에센스가 입술에 보습막을 올려요', feel: '에센스 11ml + 컬러 립 3ml 8,000원(정가 10,000원) · 10ml당 7,273원' },
        { brand: '롬앤', name: '롬앤 쥬시 플래시 립 오일', size: '4.5g', price: '10,900원', store: '올리브영', checked: '2026-12-31', per10: '24,222원', unit: 'g', posText: '전성분 미확인', disclosed: '미확인', note: '정가 14,000원', texture: '립 오일', avoid: '향료·색소 유무는 구매 전 성분표 확인', pick: '윤기를 더하는 립 오일 · 4.5g 10g당 24,222원', url: 'https://oy.run/4PKb0V10oUcMIl', linkStore: '올리브영', effect: '립 오일이 입술에 윤기와 유분막을 더해요', feel: '4.5g 10,900원(정가 14,000원) · 10g당 24,222원' }
      ]
    },
    {
      key: 'beta-glucan', name: '베타글루칸 보습 앰플·세럼 2종 비교',
      lead: '앰플엔 센텔카밍샷 시카진정앰플은 전성분 3번째가 글리세린, 6번째가 베타-글루칸인 100ml 앰플(올리브영 19,900원 · 10ml당 1,990원)이고, 기존 베타글루칸 세럼 아이유닉(쿠팡 20,910원 · 50ml 10ml당 4,182원)과 나란히 비교했어요. 아이유닉의 전성분 순위는 확인하지 못해 미확인으로 표시했어요.',
      products: [
        { brand: '앰플엔', name: '앰플엔 센텔카밍샷 시카진정앰플', size: '100ml', price: '19,900원', store: '올리브영', checked: '2026-12-31', per10: '1,990원', unit: 'ml', posText: '전성분 6번째(베타-글루칸) · 3번째(글리세린) / 총 개수 미확인', disclosed: '미확인', note: '정가 23,900원', texture: '앰플', avoid: '', pick: '베타-글루칸 6번째 + 글리세린 3번째 · 100ml 10ml당 1,990원', url: 'https://oy.run/CQIHJ1p8lZ1b5T', linkStore: '올리브영', effect: '베타-글루칸과 글리세린이 수분을 잡아 주는 시카 진정 앰플이에요', feel: '100ml 19,900원(정가 23,900원) · 10ml당 1,990원' },
        { brand: '아이유닉', name: '아이유닉 베타글루칸 파워 모이스처 세럼', size: '50ml', price: '20,910원', store: '쿠팡', checked: '', per10: '4,182원', unit: 'ml', posText: '전성분 미확인', disclosed: '미확인', note: '기존 앱 등록 제품(쿠팡 파트너스 링크)', texture: '점도 있는 보습 세럼', avoid: '', pick: '기존 베타글루칸 세럼 · 50ml 10ml당 4,182원', url: 'https://link.coupang.com/a/jjckBRBUfB', linkStore: '쿠팡', effect: '베타글루칸 보습 세럼', feel: '점도가 있어 피부에 오래 붙어요 · 한 번에 2방울이면 넉넉 · 50ml 20,910원' }
      ]
    }
  ];

  for (var i = 0; i < NS.length; i++) SHOP_LINKS.push(NS[i]);
  for (var j = 0; j < NC.length; j++) COMPARE.push(NC[j]);
})();

/* ISG-DATA:KO:END */
    return { d: { FLOW: FLOW, RESULTS: RESULTS, RED_FLAGS: RED_FLAGS, LOG_STATES: LOG_STATES, HOME: HOME, HOMECARE_BASE: HOMECARE_BASE, CONFLICTS: CONFLICTS, MIX_RULES: MIX_RULES, OINTMENTS: OINTMENTS, OINT_RULES: OINT_RULES, OINT_TIPS: OINT_TIPS, REVIEW_NOTE: REVIEW_NOTE, CARE: CARE, HYDRATION: HYDRATION, BARRIER: BARRIER, BRIGHT: BRIGHT, WRINKLE: WRINKLE, EXFOL: EXFOL, SOOTHE: SOOTHE, ANTIOX: ANTIOX, SYNERGY: SYNERGY, BANS: BANS, PRODUCTS: PRODUCTS, ACT_WORDS: ACT_WORDS, CONFLICT_WARN: CONFLICT_WARN, SHOP_NOTE: SHOP_NOTE, NAVER_NOTE: NAVER_NOTE, SHOP_LINKS: SHOP_LINKS, COSMETIC_PICKS: COSMETIC_PICKS, COMPARE: COMPARE, ROUTINE_BASE: ROUTINE_BASE, BODY_WASH: BODY_WASH, DAISO: DAISO },
             f: { actsOf: actsOf, guessActs: guessActs, homeOf: homeOf, productById: productById, resultById: resultById, stateById: stateById } };
  })();

  var en = (function () {
/* ISG-DATA:EN:BEGIN */
/* ANISOL SKIN GUIDE — skin concern questions (multi-select · combined routine)
   Pick one or more concerns in Q1 → answer the follow-ups for each → get a combined routine.
   Short lines only. Reference material, not medical advice. */

/* ---------------- question flow (one question per step + options) ---------------- */

var FLOW = {
  start: 'q1',
  steps: {
    /* Q1 — multi-select (toggle) */
    q1: {
      q: 'How is your skin right now?',
      sub: 'Choose everything that applies (one or more)',
      multi: true,
      /* The list is split into groups (ids keep their order).
         Every concern is open in this edition — no locked groups. */
      groups: [
        { id: 'acne', label: 'Acne & marks' },
        { id: 'care', label: 'Irritation · dryness · sensitivity' },
        { id: 'itch', label: 'Itching · heat' },
        { id: 'pore', label: 'Pores · texture · firmness' },
        { id: 'body', label: 'Scalp & body care' },
        { id: 'eye', label: 'Eyes & eyelids' },
        { id: 'eyeskin', label: 'Eye lines & eye cream' },
        { id: 'hyd', label: 'Hydration ingredients' },
        { id: 'barrier', label: 'Barrier & oil protection ingredients' },
        { id: 'brite', label: 'Brightening & dark spots ingredients' },
        { id: 'wr', label: 'Wrinkles & firmness ingredients' },
        { id: 'ex', label: 'Exfoliating & pore ingredients' },
        { id: 'so', label: 'Soothing & sensitive skin ingredients' },
        { id: 'ao', label: 'Antioxidant & protective ingredients' },

        { id: 'inner', label: 'Inner beauty · supplements' },

        { id: 'tools', label: 'Beauty devices & tools' }
      ],
      /* 2026-12-10 first screen — five categories (Skin · Body · Scalp · Hair ·
         Care & Actives). Tapping a card opens that category's concerns and
         `← category` comes back. groups takes whole groups; options names single
         concerns when one group is split (Scalp & body care → Body / Scalp / Hair).
         2026-12-10 night — the single `Scalp & Hair` card became `Scalp`
         (flakes and bumps) and `Hair` (four hair-texture concerns). */
      categories: [
        { id: 'skin', label: 'Skin', emoji: '🫧', hint: 'Face · acne · cleansers', groups: ['acne', 'rash', 'care', 'itch', 'pore', 'eyeskin'] },
        { id: 'body', label: 'Body', emoji: '🧴', hint: 'Body · arms · legs · feet', options: ['body-dry', 'kp', 'body-bacne', 'underarm', 'body-elbows', 'callus',
          'body-ingrown', 'body-odor', 'stretchred', 'stretchwhite', 'cellulite'] },
        { id: 'scalp', label: 'Scalp', emoji: '💆', hint: 'Flakes · oil · dryness · shedding · heat', options: ['dandruff', 'scalpacne', 'scalp-greasy', 'scalp-tight', 'scalp-hairloss', 'scalp-heat'] },
        { id: 'hair', label: 'Hair', emoji: '💇', hint: 'Dry · damaged · heat · shine · static',
          options: ['hair-dry', 'hair-damaged', 'hair-frizzy', 'hair-flat',
                    'hair-heat', 'hair-shine', 'hair-color', 'hair-tangle', 'hair-static'] },
        { id: 'care', label: 'Care & Actives', emoji: '✨', hint: 'Ingredients · eyes · routine', groups: ['eye', 'hyd', 'barrier', 'brite', 'wr', 'ex', 'so', 'ao'] },
        { id: 'inner', label: 'Inner beauty', emoji: '💊', hint: 'Skin supplements · diet',
          options: ['inneracne', 'innerdry', 'innertone', 'innerlift'] },
        /* 2026-12-11 — devices and tools, separate from topical ingredients.
           The Temu gua sha lives only in this card. */
        { id: 'tools', label: 'Beauty Devices & Tools', emoji: '🛠️', hint: 'Gua sha · cooler · scalp brush',
          options: ['guasha-face', 'guasha-body', 'cooling-tool', 'scalp-brush'] }
      ],
      options: [
        { id: 'up', label: 'A pimple came up', short: 'New pimple', icon: 'dots', group: 'acne', next: 'q2a' },
        { id: 'torn', label: 'A pimple popped', short: 'Popped pimple', icon: 'drop', group: 'acne', next: 'q2b' },
        { id: 'scar', label: 'Acne marks or dark spots', short: 'Marks & spots', icon: 'mark', group: 'acne', next: 'q2c' },
        { id: 'sting', label: 'Spot treatments sting', short: 'Stinging treatment', icon: 'spark', group: 'care', next: 'q2d' },
        { id: 'flake', label: 'My skin is flaking', short: 'Flaking', icon: 'flake', group: 'care', next: 'q2e' },
        { id: 'dryskin', label: 'Dry and tight underneath', short: 'Dry & tight', icon: 'dry', group: 'care', next: 'q2f' },
        { id: 'sensitive', label: 'Red and easily irritated', short: 'Red & sensitive', icon: 'blush', group: 'care', next: 'q2g' },
        { id: 'itchy', label: 'My skin feels itchy', short: 'Itchy', icon: 'itch', group: 'itch', next: 'q2h' },
        { id: 'heat', label: 'My skin feels hot', short: 'Heat', icon: 'heat', group: 'itch', next: 'q2i' },
        { id: 'pore', label: 'Pores and oil bother me', short: 'Pores & oil', icon: 'pores', group: 'pore', next: 'q2j' },
        { id: 'comedo', label: 'Blackheads or whiteheads', short: 'Black & white', icon: 'dots', group: 'pore', next: 'q2k' },
        { id: 'wrinkle', label: 'Fine lines and firmness', short: 'Lines & firmness', icon: 'line', group: 'pore', next: 'q2l' },
        { id: 'peachfuzz', label: 'Hair inside my pores', short: 'Pore hair', icon: 'fuzz', group: 'pore', next: 'q2m' },
        { id: 'dandruff', label: 'Scalp flakes or dandruff', short: 'Scalp flakes', icon: 'scalp', group: 'body', next: 'q2n' },
        { id: 'scalpacne', label: 'Bumps or folliculitis on my scalp', short: 'Scalp bumps', icon: 'bump', group: 'body', next: 'q2o' },
        { id: 'kp', label: 'Chicken skin on my arms or legs (KP)', short: 'Keratosis pilaris', icon: 'dots', group: 'body', next: 'q2p' },
        { id: 'callus', label: 'Calluses or cracked heels', short: 'Calluses', icon: 'foot', group: 'body', next: 'q2q' },
        { id: 'underarm', label: 'My underarms and inner thighs look darker', short: 'Fold darkening', icon: 'mark', group: 'body', hint: 'Friction and hair removal', result: 'underarm-dark' },
        { id: 'cellulite', label: 'My thighs and bottom look dimpled (cellulite)', short: 'Cellulite', icon: 'pores', group: 'body', hint: 'Dimpling of the fat layer', result: 'cellulite' },
        { id: 'stretchred', label: 'My stretch marks are red or purple (new)', short: 'Red stretch marks', icon: 'line', group: 'body', hint: 'Recent stretch marks', result: 'stretch-red' },
        { id: 'stretchwhite', label: 'My stretch marks are white or skin-coloured (old)', short: 'White stretch marks', icon: 'line', group: 'body', hint: 'Settled scar tissue', result: 'stretch-white' },
        { id: 'body-bacne', label: 'I get acne on my back and chest (bacne)', short: 'Bacne', icon: 'bump', group: 'body', hint: 'Returns after sweat and friction', result: 'body-bacne' },
        { id: 'body-elbows', label: 'My elbows and knees are dark and flaky', short: 'Elbows & knees', icon: 'mark', group: 'body', hint: 'Colour and thick flakes', result: 'body-elbows' },
        { id: 'body-dry', label: 'My body skin feels dry', short: 'Dry body', icon: 'dry', group: 'body', hint: 'Winter, tight after showering', result: 'body-dry' },
        { id: 'body-odor', label: 'Sweat and body or underarm odour bother me', short: 'Sweat & odour', icon: 'drop', group: 'body', hint: 'Deodorant and deo wash', result: 'body-odor' },
        { id: 'body-ingrown', label: 'Red bumps keep coming back after shaving or waxing', short: 'Ingrown hairs', icon: 'fuzz', group: 'body', hint: 'After shaving or waxing', result: 'body-ingrown' },
        { id: 'hair-dry', label: 'My hair is dry and straw-like', short: 'Dry hair', icon: 'dry', group: 'body', hint: 'Lacks moisture and shine', result: 'hair-dry' },
        { id: 'hair-damaged', label: 'My hair is dyed, bleached or heat-damaged', short: 'Damaged hair', icon: 'line', group: 'body', hint: 'Snaps and splits', result: 'hair-damaged' },
        { id: 'hair-frizzy', label: 'My hair is frizzy and tangles (semi-curly)', short: 'Frizzy hair', icon: 'fuzz', group: 'body', hint: 'Humidity and static', result: 'hair-frizzy' },
        { id: 'hair-flat', label: 'My hair is fine and falls flat', short: 'Flat fine hair', icon: 'spark', group: 'body', hint: 'No volume, goes limp', result: 'hair-flat' },
        { id: 'hair-heat', label: 'I worry about heat damage from my straightener', short: 'Heat protection', icon: 'heat', group: 'body', hint: 'Heat protectant', result: 'hair-heat' },
        { id: 'hair-shine', label: 'My hair looks dull with no shine', short: 'Dull hair', icon: 'spark', group: 'body', hint: 'Gloss and shine', result: 'hair-shine' },
        { id: 'hair-color', label: 'My dyed or bleached hair turns yellow', short: 'Colour fade', icon: 'drop', group: 'body', hint: 'Hold the colour', result: 'hair-color' },
        { id: 'hair-tangle', label: 'My hair tangles badly and snaps when combed', short: 'Tangles', icon: 'fuzz', group: 'body', hint: 'Detangling', result: 'hair-tangle' },
        { id: 'hair-static', label: 'Static lifts my flyaways in winter', short: 'Static & flyaways', icon: 'spark', group: 'body', hint: 'Anti-static', result: 'hair-static' },
        { id: 'scalp-greasy', label: 'My scalp is oily and gets greasy (crown odor)', short: 'Oily scalp', icon: 'drop', group: 'body', hint: 'Oil and odor', result: 'scalp-greasy' },
        { id: 'scalp-tight', label: 'My scalp is dry, tight or itchy', short: 'Dry, itchy scalp', icon: 'dry', group: 'body', hint: 'Tight and flaky', result: 'scalp-tight' },
        { id: 'scalp-hairloss', label: 'My hair is shedding (thinning concern)', short: 'Hair shedding', icon: 'line', group: 'body', hint: 'Parting and crown', result: 'scalp-hairloss' },
        { id: 'scalp-heat', label: 'My scalp feels hot and looks red', short: 'Hot, red scalp', icon: 'heat', group: 'body', hint: 'Heat and redness', result: 'scalp-heat' },
        { id: 'eyedry', label: 'Dry, gritty eyes (dry eye)', short: 'Dry eye care', icon: 'eye', group: 'eye', next: 'q2ed' },
        { id: 'eye-wrinkle', label: 'Fine lines and dark circles around my eyes', short: 'Eye lines & circles', icon: 'eye', group: 'eyeskin', hint: 'Puffiness · shadow · fine lines', result: 'eye-wrinkle' },
        { id: 'hydcare', label: 'Which hydrating ingredient fits me?', short: 'Pick a hydrator', icon: 'drop', group: 'hyd', next: 'q2hd' },
        { id: 'barcare', label: 'Which barrier or oil ingredient fits me?', short: 'Pick a barrier', icon: 'shield', group: 'barrier', next: 'q2br' },
        { id: 'brightcare', label: 'Which brightening ingredient fits me?', short: 'Pick a brightener', icon: 'mark', group: 'brite', next: 'q2bri' },
        { id: 'wrcare', label: 'Which firmness ingredient fits me?', short: 'Pick a firming one', icon: 'line', group: 'wr', next: 'q2wr' },
        { id: 'excare', label: 'Which exfoliating ingredient fits me?', short: 'Pick an exfoliant', icon: 'flake', group: 'ex', next: 'q2ex' },
        { id: 'socare', label: 'Which soothing ingredient fits me?', short: 'Pick a soother', icon: 'blush', group: 'so', next: 'q2so' },
        { id: 'aocare', label: 'Which antioxidant fits me?', short: 'Pick an antioxidant', icon: 'shield', group: 'ao', next: 'q2ao' },
        /* 2026-12-11 inner beauty — four tracks */
        { id: 'inneracne', label: 'I want to support acne and oil with a supplement', short: 'Acne supplement', icon: 'pill', group: 'inner', hint: 'Zinc · omega-3', result: 'inner-acne' },
        { id: 'innerdry', label: 'I want to support dryness and the barrier from inside', short: 'Dryness supplement', icon: 'pill', group: 'inner', hint: 'Ceramides · hyaluronic acid', result: 'inner-dry' },
        { id: 'innertone', label: 'I want to support spots and dull tone from inside', short: 'Brightening supplement', icon: 'pill', group: 'inner', hint: 'Vitamin C · E', result: 'inner-tone' },
        { id: 'innerlift', label: 'I want to support firmness and lines from inside', short: 'Firmness supplement', icon: 'pill', group: 'inner', hint: 'Collagen · vitamin C', result: 'inner-lift' },
        { id: 'guasha-face', label: 'I want to sweep away eye and face puffiness with a gua sha after cream', short: 'Face gua sha', icon: 'ring', group: 'tools', hint: 'Puffiness and texture', result: 'tool-guasha-face' },
        { id: 'guasha-body', label: 'I want to smooth thigh and hip cellulite with a body gua sha', short: 'Body gua sha', icon: 'line', group: 'tools', hint: 'Cellulite and puffiness', result: 'tool-guasha-body' },
        { id: 'cooling-tool', label: 'I want to calm heat and puffiness with a cooling gel pack', short: 'Cooling pack', icon: 'heat', group: 'tools', hint: 'Heat and puffiness', result: 'tool-cooling' },
        { id: 'scalp-brush', label: 'I want a scalp brush to massage my scalp while washing', short: 'Scalp brush', icon: 'shield', group: 'tools', hint: 'Scalp wash and massage', result: 'tool-scalp-brush' }
      ]
    },

    /* Q2-A — what the raised pimple looks like */
    q2a: {
      q: 'What does the pimple look like?',
      sub: 'Pick the one you have the most of.',
      options: [
        { id: 'blackhead', label: 'Whiteheads or blackheads', short: 'White/blackheads', icon: 'dots', next: 'q3a' },
        { id: 'red', label: 'Swollen, painful red bump', short: 'Red bump', icon: 'bump', next: 'q3a' },
        { id: 'pus', label: 'Yellow pus or a whitehead with pus', short: 'Pus-filled', icon: 'pus', next: 'q3a' },
        { id: 'mild', label: 'A small, sensitive spot', short: 'Sensitive spot', icon: 'spark', hint: 'Itchy and bumpy may be folliculitis', next: 'q3a' }
      ]
    },

    /* Q3-A — sensitivity or redness too? */
    q3a: {
      q: 'Is there redness or sensitivity too?',
      sub: 'Check whether your cheeks and forehead are also red or stinging.',
      options: [
        {
          id: 'no', label: 'No, only that spot bothers me', short: 'Only that spot', icon: 'ring',
          map: { from: 'q2a', to: { blackhead: 'blackhead', red: 'red', pus: 'pus', mild: 'mild' } }
        },
        { id: 'yes', label: 'Yes, my whole face is red and sensitive', short: 'Red all over', icon: 'spark', result: 'redness' }
      ]
    },

    /* Q2-B — state of the popped spot */
    q2b: {
      q: 'What is the wound like right now?',
      sub: 'Just check whether it is still weeping or already closed.',
      options: [
        { id: 'open', label: 'Open and weeping (blood or fluid)', short: 'Open wound', icon: 'drop', result: 'open' },
        { id: 'closed', label: 'Just closed over', short: 'Just closed', icon: 'ring', hint: 'After the scab fell off', result: 'healed' }
      ]
    },

    /* Q2-C — color of the mark */
    q2c: {
      q: 'What color are the marks?',
      sub: 'If the color stays when you press it, it is the brown kind.',
      options: [
        { id: 'pie', label: 'Red marks (PIE)', short: 'Red marks', icon: 'ring', hint: 'Pink-red cheeks and forehead', result: 'pie' },
        { id: 'pih', label: 'Brown or dark marks (PIH)', short: 'Brown marks', icon: 'mark', hint: 'Brown or dark spots', result: 'mark' }
      ]
    },

    /* Q2-D — how much the treatment stings */
    q2d: {
      q: 'How uncomfortable is it?',
      sub: 'If it is severe, wash the treatment off and see a doctor first.',
      options: [
        { id: 'dry', label: 'A little dry and flaky', short: 'Dry & flaky', icon: 'drop', result: 'dry' },
        { id: 'burn', label: 'Stinging, red and hot', short: 'Stinging & hot', icon: 'spark', result: 'burn' },
        { id: 'urgent', label: 'Blisters, intense itching or swelling', short: 'Blisters & swelling', icon: 'alert', hint: 'Wash it off now', result: 'urgent' }
      ]
    },

    /* Q2-E — kind of flaking */
    q2e: {
      q: 'What kind of flaking is it?',
      sub: 'Think about where it flakes and how it feels.',
      options: [
        { id: 'oily', label: 'Oily flakes around the T-zone and nose', short: 'T-zone flakes', icon: 'dots', hint: 'With blackheads and oil', result: 'flake-oil' },
        { id: 'white', label: 'Fine white flakes from dryness', short: 'White flakes', icon: 'flake', hint: 'With tightness', result: 'flake-dry' },
        { id: 'rough', label: 'Rough, dull, flaky texture', short: 'Rough flakes', icon: 'mark', result: 'flake-dull' }
      ]
    },

    /* Q2-F — kind of dryness */
    q2f: {
      q: 'What kind of dryness is it?',
      sub: 'Is it tight underneath, or cracking on the surface?',
      options: [
        { id: 'watery', label: 'Tight underneath but shiny on top', short: 'Oily-dehydrated', icon: 'drop', hint: 'Oily outside, dry inside', result: 'dry-watery' },
        { id: 'tight', label: 'Tight and cracking all over', short: 'Tight & dry', icon: 'dry', result: 'dry-tight' },
        { id: 'lift', label: 'Less firm, more fine lines', short: 'Firmness & lines', icon: 'line', hint: 'Lines and firmness', result: 'dry-lift' },
        { id: 'red', label: 'Red and sensitive right after washing', short: 'Sensitive dryness', icon: 'blush', result: 'dry-red' }
      ]
    },

    /* Q2-G — kind of redness */
    q2g: {
      q: 'What kind of redness is it?',
      sub: 'Does it flush with heat, or is the barrier damaged?',
      options: [
        { id: 'flush', label: 'Flushes easily with heat', short: 'Heat flushing', icon: 'heat', result: 'flush' },
        { id: 'barrier', label: 'Stinging and hot even with water or a gentle cream (weakened barrier)', short: 'Damaged barrier', icon: 'ring', result: 'barrier' }
      ]
    },

    /* Q2-W — cleanser recommendation (5 skin states) */
    q2w: {
      q: 'What is your skin like right now?',
      sub: 'Start by matching the cleanser texture to your skin today.',
      options: [
        { id: 'oily', label: 'Acne, oily, T-zone shine', short: 'Oily & T-zone', icon: 'dots', hint: 'Low-pH gel or foam', result: 'wash-oily' },
        { id: 'dry', label: 'Dry, flaking, tight underneath', short: 'Dry & tight', icon: 'dry', hint: 'Milk or cream, pH 5.5', result: 'wash-dry' },
        { id: 'sensitive', label: 'Sensitive, red, itchy, hot', short: 'Sensitive & red', icon: 'blush', hint: 'Fragrance-free gel, no-rinse', result: 'wash-sensitive' },
        { id: 'blackhead', label: 'Blackheads, pores, sunscreen days', short: 'Blackheads & pores', icon: 'pores', hint: 'Oil plus a second foam', result: 'wash-blackhead' },
        { id: 'body', label: 'Body (back acne, KP) or scalp', short: 'Body & scalp', icon: 'scalp', hint: 'Body wash and shampoo', result: 'wash-body' }
      ]
    },

    /* Q2-TN — toner guide (5 skin states, 2026-12-22) */
    q2tn: {
      q: 'What does your skin need from a toner right now?',
      sub: 'Start by matching the toner texture to your skin today.',
      options: [
        { id: 'hydrate', label: 'Tight and dehydrated — hydration · dehydrated skin', short: 'Hydration', icon: 'drop', hint: 'Hyaluronic acid · beta-glucan · glycerin', result: 'toner-hydration' },
        { id: 'soothe', label: 'Red and hot-feeling — calming · redness · sensitivity', short: 'Calm & redness', icon: 'blush', hint: 'Cica · panthenol · heartleaf', result: 'toner-soothing' },
        { id: 'barrier', label: 'Dry with a weak barrier — barrier · very dry', short: 'Barrier & dry', icon: 'shield', hint: 'Ceramide · panthenol · milky', result: 'toner-barrier' },
        { id: 'oily', label: 'Shiny and breaking out — oily · breakouts · pores', short: 'Oily & breakouts', icon: 'pores', hint: 'Niacinamide · low-pH · salicylic', result: 'toner-oily' },
        { id: 'exfol', label: 'Flaky with rough texture — flakes · rough skin', short: 'Flakes & texture', icon: 'flake', hint: 'PHA · AHA · BHA', result: 'toner-exfol' }
      ]
    },

    /* Q2-HD — 9 hydrating ingredients (picked by concern, not by name)
       Same nine as PART 1 of the ingredient reference. The chosen result (hyd-*)
       leads to a card with description, skin types, pairings, cautions and picks. */
    q2hd: {
      q: 'What kind of hydration does your skin need?',
      sub: 'The nine ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'ha', label: 'Tight underneath and I want water right now', short: 'Hyaluronic acid', icon: 'drop', hint: "Pulls water to itself and fills the tightness under the surface", result: 'hyd-ha' },
        { id: 'glycerin', label: 'I need plain, gentle, everyday moisture', short: 'Glycerin', icon: 'drop', hint: "The classic humectant, drawing water from the air and deeper skin", result: 'hyd-glycerin' },
        { id: 'panthenol', label: 'My skin is sensitive and stinging, so calm the barrier first', short: 'Panthenol', icon: 'spark', hint: "Turns into vitamin B5 in the skin to soothe and hold moisture", result: 'hyd-panthenol' },
        { id: 'betaglucan', label: 'Red and sensitive, and I want moisture and calming together', short: 'Beta-glucan', icon: 'ring', hint: "An oat and yeast polysaccharide that holds water and calms", result: 'hyd-betaglucan' },
        { id: 'urea', label: 'Rough and flaky, and I want it smoothed out', short: 'Urea', icon: 'flake', hint: "Skin's own moisturizing factor: hydrates low, softens keratin high", result: 'hyd-urea' },
        { id: 'sodiumpca', label: 'Shiny on top but dries out fast — poor water retention', short: 'Sodium PCA', icon: 'dry', hint: "Part of skin's own NMF, keeping water in the stratum corneum", result: 'hyd-sodiumpca' },
        { id: 'trehalose', label: 'Moisture evaporates right after I apply', short: 'Trehalose', icon: 'drop', hint: "A sugar humectant that slows water from evaporating", result: 'hyd-trehalose' },
        { id: 'propanediol', label: 'I want a light, fast-absorbing finish with no stickiness', short: 'Propanediol', icon: 'spark', hint: "A humectant and solvent that helps ingredients spread and sink in", result: 'hyd-propanediol' },
        { id: 'butyleneglycol', label: 'I want a light, dewy toner to smooth texture', short: 'Butylene glycol', icon: 'ring', hint: "Gives a dewy feel and dissolves and disperses the other ingredients", result: 'hyd-butyleneglycol' }
      ]
    },

    /* Q2-BR — 9 barrier and oil-protection ingredients (picked by concern)
       Same nine as PART 2 of the ingredient reference. */
    q2br: {
      q: 'What kind of barrier or oil support does your skin need?',
      sub: 'The nine ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'ceramide', label: 'My barrier is broken and I want the lipid layer rebuilt', short: 'Ceramide', icon: 'shield', hint: "Fills the lipids of the stratum corneum to rebuild a broken barrier", result: 'barrier-ceramide' },
        { id: 'cholesterol', label: 'I want the lipid balance of a damaged barrier restored', short: 'Cholesterol', icon: 'ring', hint: "The third barrier lipid, supporting the protective film", result: 'barrier-cholesterol' },
        { id: 'fattyacids', label: 'Rough and dry — I want barrier lipids and softer texture', short: 'Fatty acids', icon: 'line', hint: "Builds the lipid structure and softens rough texture", result: 'barrier-fattyacids' },
        { id: 'squalane', label: 'I only want a light, non-greasy seal against water loss', short: 'Squalane', icon: 'drop', hint: "A light oil film close to skin's own oil, with little stick", result: 'barrier-squalane' },
        { id: 'shea', label: 'Very dry and rough — I need rich, heavy oil protection', short: 'Shea butter', icon: 'flake', hint: "A rich plant butter that seals very dry skin", result: 'barrier-shea' },
        { id: 'phytosphingosine', label: 'Sensitive skin — I want barrier condition and balance', short: 'Phytosphingosine', icon: 'spark', hint: "A lipid the skin turns into ceramides, supporting barrier and condition", result: 'barrier-phytosphingosine' },
        { id: 'petrolatum', label: 'Cracked and extremely dry — I want water locked in', short: 'Petrolatum', icon: 'alert', hint: "The strongest occlusive seal, blocking water loss", result: 'barrier-petrolatum' },
        { id: 'mineraloil', label: 'I want a mild, stable oil film over rough dry skin', short: 'Mineral oil', icon: 'drop', hint: "A stable, gentle oil film that slows water loss", result: 'barrier-mineraloil' },
        { id: 'dimethicone', label: 'I want a smooth surface and better spread with protection', short: 'Dimethicone', icon: 'line', hint: "A smooth silicone film for spread and a softer skin texture", result: 'barrier-dimethicone' }
      ]
    },

    /* Q2-BRI — 9 brightening ingredients (picked by concern) */
    q2bri: {
      q: 'What kind of brightening care does your skin need?',
      sub: 'The nine ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'vitaminc', label: 'Dull and less firm — I want antioxidant plus brightening', short: 'Vitamin C', icon: 'spark', hint: "An antioxidant that supports brightening — sunscreen is the main protection", result: 'bright-vitaminc' },
        { id: 'niacinamide', label: 'Spots plus oil control and barrier in one step', short: 'Niacinamide', icon: 'mark', hint: "Blocks melanin transfer and handles oil and barrier too", result: 'bright-niacinamide' },
        { id: 'arbutin', label: 'Visible spots and melasma — I want a gentle brightener', short: 'Alpha-arbutin', icon: 'mark', hint: "Inhibits tyrosinase to fade spots and melasma", result: 'bright-arbutin' },
        { id: 'tranexamic', label: 'Melasma and the marks left after breakouts will not fade', short: 'Tranexamic acid', icon: 'line', hint: "Blocks inflammatory signals behind melasma and dark marks", result: 'bright-tranexamic' },
        { id: 'azelaic', label: 'Breakouts bring red marks and dark spots together', short: 'Azelaic acid', icon: 'bump', hint: "Evens shedding and cares for the tone of acne red marks", result: 'bright-azelaic' },
        { id: 'kojic', label: 'Overall dull tone, spots and patches', short: 'Kojic acid', icon: 'dry', hint: "Inhibits the melanin enzyme to lift dull tone", result: 'bright-kojic' },
        { id: 'glutathione', label: 'My skin turns dull and tired-looking easily', short: 'Glutathione', icon: 'ring', hint: "A body antioxidant that defends against oxidative stress", result: 'bright-glutathione' },
        { id: 'bisabolol', label: 'Sensitive skin — I want calming and tone care without sting', short: 'Bisabolol', icon: 'blush', hint: "Chamomile-derived calming for sensitive, uneven tone", result: 'bright-bisabolol' },
        { id: 'butylresorcinol', label: 'Deep, stubborn melasma and localized dark patches', short: '4-Butylresorcinol', icon: 'pores', hint: "A potent enzyme inhibitor for stubborn pigment and melasma", result: 'bright-butylresorcinol' }
      ]
    },

    /* Q2-WR — 8 wrinkle and firmness ingredients */
    q2wr: {
      q: 'What kind of firmness care does your skin need?',
      sub: 'The eight ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'retinol', label: 'I want to treat fine lines and texture the classic way', short: 'Retinol', icon: 'line', hint: "A vitamin A derivative that speeds turnover, softening lines and texture", result: 'wr-retinol' },
        { id: 'retinal', label: 'I want to go after lines and photoaging faster', short: 'Retinal', icon: 'spark', hint: "A retinoid with a short conversion step — effect and irritation depend on strength and formula", result: 'wr-retinal' },
        { id: 'retinylp', label: 'I am new to this and want a gentle vitamin A', short: 'Retinyl palmitate', icon: 'ring', hint: "A mild vitamin A ester — the evidence for wrinkle improvement is limited", result: 'wr-retinylp' },
        { id: 'peptide', label: 'I want firmness and overall skin condition up together', short: 'Peptide', icon: 'drop', hint: "Amino acid fragments that support firmness and skin condition", result: 'wr-peptide' },
        { id: 'adenosine', label: 'I want the proven wrinkle-functional ingredient', short: 'Adenosine', icon: 'shield', hint: "A signalling ingredient Korea lists for wrinkle care", result: 'wr-adenosine' },
        { id: 'bakuchiol', label: 'Retinol stings, so I need a gentler alternative', short: 'Bakuchiol', icon: 'flake', hint: "A plant retinol alternative, gentle on firmness and texture", result: 'wr-bakuchiol' },
        { id: 'vitamine', label: 'I want to protect dry, aging skin with antioxidants', short: 'Vitamin E', icon: 'blush', hint: "An oil-soluble antioxidant that limits lipid oxidation", result: 'wr-vitamine' },
        { id: 'ferulic', label: 'Photoaging and dull tone — I want antioxidant support', short: 'Ferulic acid', icon: 'mark', hint: "A plant antioxidant that keeps vitamins C and E working longer", result: 'wr-ferulic' }
      ]
    },

    /* Q2-EX — 6 exfoliating and pore ingredients (same six as PART 5) */
    q2ex: {
      q: 'What kind of exfoliation does your skin need?',
      sub: 'The six ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'salicylic', label: 'Oil and blackheads inside my pores bother me', short: 'Salicylic acid', icon: 'pores', hint: "An oil-soluble BHA that clears oil and blackheads inside pores", result: 'ex-salicylic' },
        { id: 'glycolic', label: 'I want old buildup and rough texture cleared properly', short: 'Glycolic acid', icon: 'spark', hint: "A small water-soluble AHA that clears buildup fast", result: 'ex-glycolic' },
        { id: 'lactic', label: 'Dry and flaky — I want exfoliation with moisture', short: 'Lactic acid', icon: 'dry', hint: "A hydrating AHA that smooths gently", result: 'ex-lactic' },
        { id: 'mandelic', label: 'I want gentle exfoliation to just refine texture', short: 'Mandelic acid', icon: 'ring', hint: "A large AHA that exfoliates slowly and mildly", result: 'ex-mandelic' },
        { id: 'pha', label: 'AHA stings — I need an exfoliant sensitive skin can use', short: 'PHA', icon: 'shield', hint: "Hydrating exfoliation, an AHA alternative for sensitive skin", result: 'ex-pha' },
        { id: 'lha', label: 'I want to soften buildup and oil around my pores', short: 'LHA', icon: 'dots', hint: "An oil-soluble acid from salicylic that clears buildup around pores", result: 'ex-lha' }
      ]
    },

    /* Q2-SO — 9 soothing ingredients (same nine as PART 6) */
    q2so: {
      q: 'What kind of soothing care does your skin need?',
      sub: 'The nine ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'centella', label: 'I want the classic calming ingredient for red, angry skin', short: 'Centella', icon: 'blush', hint: "The classic cica soother, helping recovery and the barrier", result: 'so-centella' },
        { id: 'madecassoside', label: 'I want the key cica compound for irritated spots', short: 'Madecassoside', icon: 'ring', hint: "The key cica compound that calms irritation and protects", result: 'so-madecassoside' },
        { id: 'asiaticoside', label: 'I want to support recovery and overall skin condition', short: 'Asiaticoside', icon: 'spark', hint: "An active cica component for recovery and skin condition", result: 'so-asiaticoside' },
        { id: 'allantoin', label: 'I want dry, irritated skin to feel comfortable and protected', short: 'Allantoin', icon: 'shield', hint: "Covers and protects, soothing dryness and irritation", result: 'so-allantoin' },
        { id: 'greentea', label: 'Oily but sensitive — I want calming and oil control together', short: 'Green tea', icon: 'drop', hint: "Catechin polyphenols that calm, defend and cut oil", result: 'so-greentea' },
        { id: 'oatmeal', label: 'Very dry and itchy — I want an oat-based shield', short: 'Colloidal oatmeal', icon: 'dry', hint: "Ground oat that forms a film over very dry, uncomfortable skin", result: 'so-oatmeal' },
        { id: 'aloe', label: 'Hot and dry — I want cooling, watery relief', short: 'Aloe vera', icon: 'heat', hint: "Polysaccharide water that cools heat and dryness", result: 'so-aloe' },
        { id: 'licorice', label: 'I want red tone and dull pigment calmed at once', short: 'Licorice root', icon: 'mark', hint: "Calms and limits melanin, easing a red tone", result: 'so-licorice' },
        { id: 'bisabolol', label: 'I want chamomile-based protection for red skin', short: 'Bisabolol', icon: 'blush', hint: "Chamomile calming that protects red, irritated skin", result: 'so-bisabolol' }
      ]
    },

    /* Q2-AO — 4 antioxidant ingredients (same four as PART 7) */
    q2ao: {
      q: 'What kind of antioxidant protection does your skin need?',
      sub: 'The four ingredients are written as skin concerns. Pick the closest one.',
      options: [
        { id: 'q10', label: 'I want to defend aging and firmness from the cell energy side', short: 'Coenzyme Q10', icon: 'shield', hint: "Supports cell energy and fights the oxidative stress that ages skin", result: 'ao-q10' },
        { id: 'resveratrol', label: 'Oxidative stress is making my skin look dull', short: 'Resveratrol', icon: 'ring', hint: "A grape polyphenol that defends against oxidative stress", result: 'ao-resveratrol' },
        { id: 'astaxanthin', label: 'I want strong defense against sun damage and UV stress', short: 'Astaxanthin', icon: 'heat', hint: "An antioxidant supporting ingredient — it does not replace sunscreen", result: 'ao-astaxanthin' },
        { id: 'catechin', label: 'I want polyphenols against environment stress and breakouts', short: 'Green tea catechin', icon: 'drop', hint: "Green tea's signature polyphenol against environment and breakouts", result: 'ao-catechin' }
      ]
    },

    /* Q2-H — kind of itching */
    q2h: {
      q: 'What kind of itching is it?',
      sub: 'Does it rise up, feel tight, or follow contact?',
      options: [
        { id: 'bumps', label: 'Little bumps rise up and itch', short: 'Bumps & itch', icon: 'dots', hint: 'Itchy and bumpy — possible folliculitis', result: 'itch-follicle' },
        { id: 'tight', label: 'Tight, dry and itchy', short: 'Tight & itchy', icon: 'dry', hint: 'Dryness and barrier damage', result: 'itch-dry' },
        { id: 'contact', label: 'Itches after a new product or a mask', short: 'Itch after contact', icon: 'alert', hint: 'Possible contact dermatitis', result: 'itch-contact' }
      ]
    },

    /* Q2-J — kind of enlarged pore */
    q2j: {
      q: 'What do your enlarged pores look like?',
      sub: 'Oily and congested, or sagging and less firm?',
      options: [
        { id: 'oily', label: 'Nose and T-zone shine, pores full of oil', short: 'Oily pores', icon: 'dots', hint: 'Oil-driven', result: 'pore-oily' },
        { id: 'loose', label: 'Cheek pores look long and sagging', short: 'Sagging vertical pores', icon: 'line', hint: 'Loss of firmness', result: 'pore-loose' }
      ]
    },

    /* Q2-K — blackhead vs whitehead */
    q2k: {
      q: 'Which kind of congestion is it?',
      sub: 'Dark specks in the pore, or skin-colored bumps?',
      options: [
        { id: 'black', label: 'Dark specks on the nose and T-zone (blackheads)', short: 'Blackheads', icon: 'dots', hint: 'Open pore · oil', result: 'comedo-black' },
        { id: 'white', label: 'Skin-colored bumps on chin and cheeks (whiteheads)', short: 'Whiteheads', icon: 'bump', hint: 'Closed pore · congestion', result: 'comedo-white' }
      ]
    },

    /* Q2-L — kind of line */
    q2l: {
      q: 'Where do the lines show, and how?',
      sub: 'More visible when dry, or from sagging?',
      options: [
        { id: 'linedry', label: 'Fine lines around eyes and mouth when dry', short: 'Dry fine lines', icon: 'line', hint: 'Dehydration lines', result: 'wrinkle-dry' },
        { id: 'sag', label: 'Cheeks and smile lines sag, pores look longer', short: 'Sagging firmness', icon: 'ring', hint: 'Firmness and pore lines', result: 'wrinkle-lift' }
      ]
    },

    /* Q2-M — hair inside pores (easy to mistake for blackheads) */
    q2m: {
      q: 'How does the hair in your pores look?',
      sub: 'It is easy to confuse with blackheads. If it stays after squeezing, it is hair.',
      options: [
        { id: 'fuzz', label: 'Dark dots on nose and cheeks that do not squeeze out', short: 'Peach fuzz', icon: 'fuzz', hint: 'Hair, not oil', result: 'pore-hair' },
        { id: 'shade', label: 'The shaved area looks dark and pores stand out', short: 'Shave shadow', icon: 'mark', hint: 'Hair follicle · pores', result: 'pore-hair-shave' }
      ]
    },

    /* Q2-I — when it heats up */
    q2i: {
      q: 'When does your skin heat up?',
      sub: 'Think about what makes it flush.',
      options: [
        { id: 'outside', label: 'After sun, outdoors or exercise', short: 'Outdoors & exercise', icon: 'heat', result: 'heat-sun' },
        { id: 'indoor', label: 'Indoor heating or flushing makes it burn', short: 'Burning flush', icon: 'blush', hint: 'Flushes and feels hot easily', result: 'heat-flush' },
        { id: 'inflamed', label: 'The acne or inflamed spot feels hot', short: 'Hot inflamed spot', icon: 'bump', hint: 'Throbbing and hot', result: 'heat-inflamed' },
        { id: 'sudden', label: 'It suddenly feels hot and flushed for no clear reason', short: 'Sudden heat', icon: 'heat', hint: 'Flares up without sun or irritation', result: 'heat-sudden' }
      ]
    },

    /* Q2-N — kind of scalp flaking */
    q2n: {
      q: 'What is the scalp flaking like?',
      sub: 'White and dry, or yellow and greasy?',
      options: [
        { id: 'white', label: 'White, powdery, dry flakes', short: 'Dry flakes', icon: 'flake', hint: 'Dry scalp', result: 'scalp-dry' },
        { id: 'yellow', label: 'Yellow, greasy flakes and buildup', short: 'Greasy flakes', icon: 'drop', hint: 'Seborrheic scalp', result: 'scalp-oily' }
      ]
    },

    /* Q2-O — scalp bumps */
    q2o: {
      q: 'What do the scalp bumps look like?',
      sub: 'Big and swollen, or small and recurring?',
      options: [
        { id: 'big', label: 'A big, swollen, painful bump', short: 'Big bump', icon: 'bump', hint: 'Can fill with pus', result: 'scalp-bump' },
        { id: 'repeat', label: 'Small bumps that keep coming back', short: 'Recurring bumps', icon: 'dots', hint: 'Possible folliculitis', result: 'scalp-folliculitis' }
      ]
    },

    /* Q2-P — keratosis pilaris */
    q2p: {
      q: 'What does the chicken skin look like?',
      sub: 'Just rough bumps, or redness and dark marks too?',
      options: [
        { id: 'rough', label: 'Rough, bumpy texture', short: 'Rough bumps', icon: 'dots', result: 'kp-rough' },
        { id: 'red', label: 'Redness or brown marks along with it', short: 'Redness & pigment', icon: 'mark', result: 'kp-red' }
      ]
    },

    /* Q2-Q — calluses and cracked heels */
    q2q: {
      q: 'What are your feet like?',
      sub: 'Thick and hard, or cracked and sore?',
      options: [
        { id: 'thick', label: 'Thick, hard callus on the soles', short: 'Thick callus', icon: 'foot', result: 'callus-thick' },
        { id: 'crack', label: 'Heels cracked, white and sore', short: 'Cracked heels', icon: 'dry', result: 'heel-crack' }
      ]
    },

    /* Q2-ED — dry eye care
       Split by whether the oil layer (warm compress) or eyelid hygiene bothers them more. */
    q2ed: {
      q: 'Which bothers you more?',
      sub: 'Gritty morning and night, or tired eyes at the screen?',
      options: [
        { id: 'mgd', label: 'Gritty morning and night, eyes sting (meibomian glands, low oil layer)', short: 'Gritty & stinging', icon: 'heat', hint: 'Warm compress first', result: 'eye-mgd' },
        { id: 'lid', label: 'Tired, crusty, red eyes in the afternoon at screens (eyelid hygiene, dry air)', short: 'Tired & crusty', icon: 'eye', hint: 'Eyelid hygiene', result: 'eye-lid' }
      ]
    }
  }
};
/* ---------------- outcomes (the cards at the end of the questions) ----------------
   act  : ingredient family (used for conflict checks)
   am/pm: one step each for the combined routine (keep it short) */

var RESULTS = [
  {
    id: 'blackhead', name: 'Congestion & blackheads', short: 'Congestion', badge: 'OTC active', status: 'ok',
    act: 'bha',
    oint: 'sa2',
    shopIds: ['bha'],
    ing: 'Salicylic acid 2%',
    ingNote: "Dissolves keratin and oil at the pore opening to clear blackheads",
    prod: 'Stridex Maximum pads (2% salicylic) or Paula\'s Choice 2% BHA',
    dose: 'Once a day · evening',
    how: ['After cleansing, a thin layer only on the congested area', 'If it dries you out, drop to every other night'],
    bans: ['Benzoyl peroxide on the same night', 'Retinoid on the same night'],
    tip: 'If it itches and rises in little bumps it may be folliculitis — skip toner pads, milky toners and sheet masks.',
    am: [], pm: ['Salicylic acid on congestion (every other night)']
  },
  {
    id: 'red', name: 'Swollen, painful red bump', short: 'Red bump', badge: 'OTC active', status: 'worse',
    act: 'bpo',
    oint: 'bpo',
    shopIds: [],
    ing: 'Benzoyl peroxide 2.5%',
    ingNote: "Benzoyl peroxide releases oxygen, cutting acne bacteria and calming the swelling",
    prod: 'PanOxyl 4% wash or a 2.5% benzoyl peroxide spot gel',
    dose: 'Once at night · spot only',
    how: ['A thin dab only on the raised red spot', 'Do not spread it over the whole face'],
    bans: ['Open wound + benzoyl peroxide', 'Around eyes and mouth'],
    am: [], pm: ['Benzoyl peroxide dab on the bump (night)']
  },
  {
    id: 'pus', name: 'Pus-filled whitehead', short: 'Pus', badge: 'OTC active', status: 'worse',
    act: 'bpo',
    oint: 'bpo',
    shopIds: [],
    ing: 'Benzoyl peroxide 2.5–4%',
    ingNote: "Releases oxygen to reduce acne bacteria so the pus settles",
    prod: 'PanOxyl 4% Acne Creamy Wash',
    dose: 'Once at night',
    how: ['A dab only on the spot with pus', 'Beware bleaching pillows, clothes and towels'],
    bans: ['Salicylic acid on the same night', 'Retinoid on the same night'],
    am: [], pm: ['Benzoyl peroxide on the pus spot (night)']
  },
  {
    id: 'mild', name: 'Small sensitive spot', short: 'Sensitive spot', badge: 'Cosmetic active', status: 'sensitive',
    act: 'niacinamide',
    oint: 'niacinamide',
    shopIds: ['niacinamide'],
    ing: 'Niacinamide 4–5%',
    ingNote: "Niacinamide cuts oil and calms redness with little irritation",
    prod: 'The Ordinary Niacinamide 10% + Zinc 1% (diluted) or CeraVe PM',
    dose: 'Twice a day',
    how: ['A thin layer on the small raised spot', 'If it stings, use it once a day'],
    bans: ['Open wound + niacinamide 10%', 'Severe acne with this alone'],
    tip: 'If it itches and rises in little bumps it may be folliculitis — skip toner pads, milky toners and sheet masks.',
    am: ['Niacinamide on the spot'], pm: []
  },
  {
    id: 'redness', name: 'Breakouts with overall redness', short: 'Redness', badge: 'OTC active', status: 'sensitive',
    flag: 'Spreading redness, swelling, blisters or a fever of 38°C (100.4°F): apply nothing and get seen today.',
    act: 'azelaic',
    oint: 'azelaic',
    shopIds: ['azelaic'],
    ing: 'Azelaic acid 10% (OTC) · 15–20% Rx',
    ingNote: "Azelaic acid evens out shedding and eases redness · 15–20% requires a prescription (Rx) in the US",
    prod: 'The Ordinary Azelaic Acid 10% or Paula\'s Choice 10% Azelaic',
    dose: 'Twice a day',
    how: ['A thin layer over the red and broken-out areas', 'It can sting at first, so start once a day'],
    bans: ['Salicylic acid on the same day', 'Peels with azelaic acid'],
    alt: 'If it stings: niacinamide 4–5% instead',
    am: ['Azelaic acid (thin layer)'], pm: ['Azelaic acid (thin layer)']
  },
  {
    id: 'open', name: 'Open, weeping wound', short: 'Open wound', badge: 'Patch', status: 'worse',
    act: 'patch',
    oint: 'patch',
    shopIds: ['patch'],
    ing: 'Hydrocolloid patch',
    ingNote: "The patch absorbs fluid and keeps bacteria and rubbing out while it heals",
    prod: 'Mighty Patch Original (COSRX or Hero)',
    dose: 'Change only when it leaks',
    /* 2026-12-14 — mupirocin only when a secondary bacterial infection is likely (mupirocin is Rx-only in the US) */
    altOintHead: 'Only if a bacterial infection is likely · short course',
    altOint: [{ same: 'Mupirocin 2% — Rx only in the US · 10 days max', names: ['Mupirocin 2% (Bactroban)'] }],
    altOintNote: 'Pus, a yellow crust or redness that spreads: check with a pharmacist or doctor first, do not seal it with a patch, rinse, then a thin layer 2–3 times a day for no more than 10 days. A fever or swelling that spreads needs a doctor first.',
    how: ['Leave it on 2–3 days unless fluid leaks', 'No acne treatment on this spot'],
    bans: ['Any acne treatment on an open wound', 'Hands: squeezing or picking the scab'],
    tip: 'Do not put a steroid cream on an open wound — it can hide an infection and let it spread. If a bacterial infection is likely (pus, a yellow crust, spreading redness), check with a pharmacist or doctor and use mupirocin 2% (prescription-only in the US) for up to 10 days. For ordinary acne, topical antibiotics are not used on their own because of resistance.',
    am: ['Patch on the popped spot'], pm: ['Change the patch']
  },
  {
    id: 'healed', name: 'Just-closed wound', short: 'Just closed', badge: 'Moisture + seal', status: 'ok',
    act: 'barrier',
    /* Only once the scab has fallen off (skin closed) does a scar treatment apply */
    acts: ['barrier', 'scar'],
    shopIds: ['panthenol', 'ceramide'],
    ing: 'Panthenol · ceramides',
    ingNote: "Panthenol calms the spot, ceramides rebuild the new barrier",
    alt: 'For a deeper or older wound, ask a pharmacist about an EGF or PDRN repair ointment',
    prod: 'La Roche-Posay Cicaplast Baume B5+ or CeraVe Moisturizing Cream',
    dose: 'Twice a day · thin',
    how: ['A thin layer over the closed spot, then cover it', 'Sunscreen SPF 50+ PA++++ during the day'],
    bans: ['Acne treatment on this spot', 'Exfoliation the very next day'],
    am: ['Panthenol cream'], pm: ['Panthenol cream']
  },
  {
    id: 'pie', name: 'Red marks (PIE)', short: 'Red marks', badge: 'Moisture + seal', status: 'ok',
    act: 'soothing',
    /* The closed spot's red mark — the only place a scar mark product may follow */
    acts: ['soothing', 'scar'],
    shopIds: ['madecassoside', 'panthenol', 'azelaic'],
    ing: 'Panthenol · cica + azelaic acid 10%',
    ingNote: "Cica and panthenol calm the redness left behind; azelaic acid 10% helps when the mark also turns brown — 15–20% needs a prescription (Rx) in the US",
    prod: 'Centella (cica) cream with panthenol; add azelaic acid 10% once the bump has healed',
    dose: 'Twice a day · azelaic at night, every other day to start',
    how: ['A thin layer of moisturizer over the red marks', 'Sunscreen SPF 50+ PA++++ during the day', 'Once the spot is flat, add azelaic acid 10% at night'],
    bans: ['Exfoliating the marks every day', 'Azelaic acid + AHA or BHA on the same night'],
    alt: 'Red marks fade with time and sunscreen — creams only help them along',
    am: ['Moisturizer'], pm: ['Cica cream · azelaic acid 10%']
  },
  {
    id: 'mark', name: 'Brown or dark marks (PIH)', short: 'Brown marks', badge: 'OTC brighteners + SPF', status: 'ok',
    act: 'niacinamide',
    acts: ['niacinamide', 'vitaminc', 'arbutin'],
    shopIds: ['vitaminc', 'alpha-arbutin', 'niacinamide', 'sun-cream'],
    shopHead: 'Vitamin C · alpha-arbutin · niacinamide + sunscreen',
    prodK: 'OTC brightening pick',
    ing: 'Vitamin C · alpha-arbutin · niacinamide (+ azelaic acid 10%) + sunscreen',
    ingNote: "OTC brighteners fade new pigment over weeks; sunscreen is the one step that stops the mark from darkening",
    prod: 'A vitamin C, alpha-arbutin or niacinamide serum — or azelaic acid 10% — one at a time, plus daily sunscreen',
    dose: 'Twice a day · SPF 50+ every morning',
    how: ['Pick one brightener and use it 8–12 weeks before judging', 'A thin layer on the marks at night; every morning finish with SPF 50+ and reapply every 2–3 hours', 'Do not stack several brighteners or acids on the same night'],
    bans: ['Hydroquinone 2% without a prescription (Rx only in the US)', 'Going out with no sunscreen', 'Exfoliating the marks every day'],
    tip: 'Hydroquinone 2–4% is prescription-only (Rx) in the US — OTC sales ended in 2020. If OTC brighteners show no change after 8–12 weeks, ask a doctor or pharmacist.',
    caution: 'Not while pregnant or breastfeeding · 15–20% azelaic acid requires a prescription (Rx) in the US',
    alt: 'Azelaic acid 10% or tranexamic acid are other OTC options — use one at a time with sunscreen',
    am: ['Vitamin C serum', 'Sunscreen SPF 50+'], pm: ['Alpha-arbutin or niacinamide serum (or azelaic acid 10%)']
  },
  {
    id: 'dry', name: 'A little dry and flaky', short: 'Dry & flaky', badge: 'Moisture', status: 'sensitive',
    act: 'barrier',
    shopIds: ['ceramide', 'panthenol'],
    ing: 'Ceramides · panthenol',
    ingNote: "Ceramides fill the gaps between flakes, panthenol eases the tightness",
    prod: 'CeraVe Moisturizing Cream or Illiyoon Ceramide Ato Concentrate',
    dose: 'Twice a day',
    how: ['Cut the treatment back to every other night', 'Moisturize within 3 minutes of washing'],
    bans: ['Treatment + exfoliation on the same day', 'Scrub + retinol'],
    am: ['Ceramide cream'], pm: ['Ceramide cream']
  },
  {
    id: 'burn', name: 'Stinging, red and hot', short: 'Stinging & hot', badge: 'Pause the treatment', status: 'worse',
    act: 'barrier',
    shopIds: ['ceramide', 'panthenol', 'ha-serum'],
    ing: 'The barrier four: ceramides, panthenol, HA, squalane',
    ingNote: "Ceramides and panthenol rebuild the barrier; HA and squalane add water and oil",
    prod: 'CeraVe Moisturizing Cream + La Roche-Posay Cicaplast B5+',
    dose: '2–3 times a day',
    how: ['Stop the acne treatment for now', 'Rinse with lukewarm water and moisturize right away'],
    bans: ['Treatment plus moisturizer layered together', 'Peels or exfoliation for 2 weeks'],
    am: ['Barrier cream'], pm: ['Barrier cream'],
    hold: true
  },
  {
    id: 'urgent', name: 'Blisters, intense itching or swelling', short: 'Blisters & swelling', badge: 'See a doctor today', status: 'alert', tone: 'alert',
    act: 'none',
    shopIds: [],
    ing: 'A doctor comes before any ingredient now',
    ingNote: 'Blisters, intense itching and swelling can signal contact dermatitis',
    prod: 'See a dermatologist',
    dose: 'Today',
    how: ['Rinse the treatment off with lukewarm water', 'Put nothing on it after rinsing and get seen'],
    bans: ['Keeping the treatment on', 'Hot water or saunas'],
    tip: 'Do not put a steroid cream on blisters or weeping skin on your own, and tell the doctor everything you have applied so far.',
    am: ['Rinse the treatment off'], pm: ['See a dermatologist']
  },
  {
    id: 'flake-oil', name: 'Oily flakes on the T-zone', short: 'T-zone flakes', badge: 'Gentle exfoliation', status: 'ok', cat: 'flake',
    act: 'bha',
    shopIds: ['bha', 'lha-pad'],
    ing: 'BHA (salicylic) · LHA',
    ingNote: "BHA clears oil inside the pore, LHA loosens the old buildup",
    prod: 'Paula\'s Choice 2% BHA or a salicylic toner',
    dose: '2–3 times a week · evening',
    how: ['A thin layer only on the T-zone and around the nose', 'No retinol or vitamin C on the same day'],
    bans: ['BHA + retinol on the same day', 'BHA + scrub on the same day'],
    am: [], pm: ['T-zone BHA (2–3× a week)']
  },
  {
    id: 'flake-dry', name: 'Fine white flakes', short: 'White flakes', badge: 'Gentle exfoliation', status: 'sensitive', cat: 'flake',
    act: 'pha',
    shopIds: ['pha-toner', 'ceramide'],
    ing: 'PHA (gluconolactone) + ceramides',
    ingNote: "PHA is comparatively gentle on flakes, though skin can still react; ceramides refill the moisture film",
    prod: 'A PHA toner plus CeraVe Moisturizing Cream',
    dose: '2–3 times a week · night',
    how: ['Press gently over the flaky area', 'Seal it with a moisturizer afterwards'],
    bans: ['Scrub + PHA on the same day', 'High-strength AHA on dry flakes'],
    am: [], pm: ['PHA toner (2–3× a week)']
  },
  {
    id: 'flake-dull', name: 'Rough, dull flakes', short: 'Rough flakes', badge: 'Texture & glow', status: 'ok', cat: 'flake',
    act: 'aha',
    shopIds: ['aha-toner', 'lactic'],
    ing: 'AHA (glycolic · lactic)',
    ingNote: "A small AHA lifts surface buildup for smoother, brighter skin",
    prod: 'The Ordinary Glycolic Acid 7% Toner',
    dose: '2–3 times a week · night only',
    how: ['Sweep a thin layer at night only', 'Sunscreen SPF 50+ PA++++ the next morning'],
    bans: ['AHA + retinol on the same day', 'AHA during the day'],
    am: [], pm: ['AHA toner (2–3× a week)']
  },
  {
    id: 'dry-watery', name: 'Oily outside, dry inside', short: 'Oily-dehydrated', badge: 'Hydration', status: 'sensitive', cat: 'dry',
    act: 'ha',
    shopIds: ['ha-serum', 'panthenol'],
    ing: 'Hyaluronic acid + panthenol B5',
    ingNote: "Hyaluronic acid pulls water in, panthenol calms the tight feeling",
    prod: 'The Ordinary Hyaluronic Acid 2% + B5 and a panthenol lotion',
    dose: 'Twice a day',
    how: ['Apply right after washing, before it dries', 'Always seal it with a moisturizer on top'],
    bans: ['Alcohol toners', 'Hyaluronic acid with nothing on top'],
    am: ['HA serum + lotion'], pm: ['HA serum + lotion']
  },
  {
    id: 'dry-tight', name: 'Tight, cracking dryness', short: 'Tight & dry', badge: 'Barrier moisture', status: 'sensitive', cat: 'dry',
    act: 'barrier',
    shopIds: ['ceramide', 'squalane'],
    ing: 'Ceramides + squalane',
    ingNote: "Ceramides fill barrier gaps, squalane stops water from evaporating",
    prod: 'CeraVe Moisturizing Cream + The Ordinary 100% Squalane',
    dose: '2–3 times a day',
    how: ['Seal it thin as the last step', 'Give exfoliation a 2-week break'],
    bans: ['Squalane on an oily T-zone', 'Daily exfoliation on dry skin'],
    am: ['Ceramide cream'], pm: ['Seal with squalane']
  },
  {
    id: 'dry-lift', name: 'Dryness with less firmness and fine lines', short: 'Firmness & lines', badge: 'Firmness care', status: 'sensitive', cat: 'dry',
    act: 'bakuchiol',
    shopIds: ['bakuchiol', 'egf-cream'],
    ing: 'Bakuchiol + EGF',
    ingNote: "Bakuchiol builds firmness, EGF supports recovery — gently",
    prod: 'A bakuchiol serum + an EGF cream',
    dose: 'Twice a day',
    how: ['Bakuchiol at night, a thin EGF cream in the morning', 'Avoid retinol and acids on the same day'],
    bans: ['Retinol + bakuchiol on the same day', 'Exfoliation + bakuchiol on the same day'],
    am: ['EGF cream'], pm: ['Bakuchiol serum']
  },
  {
    id: 'dry-red', name: 'Red, sensitive dryness after washing', short: 'Sensitive dryness', badge: 'Soothing moisture', status: 'sensitive', cat: 'dry',
    act: 'soothing',
    shopIds: ['madecassoside', 'panthenol'],
    ing: 'Madecassoside + panthenol',
    ingNote: "Madecassoside calms redness, panthenol restores the moisture barrier",
    prod: 'A cica and panthenol calming cream',
    dose: 'Twice a day',
    how: ['A thin layer on the red areas after washing', 'Use fragrance-free products'],
    bans: ['Fragranced products on sensitive areas', 'High-strength acids on the same day'],
    am: ['Calming cream'], pm: ['Calming cream']
  },
  {
    id: 'flush', name: 'Flushing with heat', short: 'Heat flushing', badge: 'Flush care', status: 'sensitive', cat: 'sensitive',
    flag: 'Spreading redness, swelling, blisters or a fever of 38°C (100.4°F): apply nothing and get seen today.',
    act: 'panthenol',
    shopIds: ['panthenol', 'madecassoside'],
    ing: 'Panthenol + centella',
    ingNote: "Panthenol supports the moisture barrier, centella cools the heat",
    prod: 'Panthenol cream + a cica serum',
    dose: 'Once or twice a day',
    how: ['A thin layer on the areas that flush', 'Start with once a day'],
    bans: ['Hot water washing', 'High-strength AHA or BHA with flushing'],
    am: ['Panthenol cream (thin)'], pm: ['Cica serum']
  },
  {
    id: 'barrier', name: 'Damaged barrier (stings and red)', short: 'Damaged barrier', badge: 'Barrier repair', status: 'worse', cat: 'sensitive',
    act: 'barrier',
    shopIds: ['panthenol', 'ceramide', 'madecassoside'],
    ing: 'Panthenol + ceramides + madecassoside',
    ingNote: "Ceramides refill the barrier; panthenol and madecassoside calm the skin",
    prod: 'CeraVe Moisturizing Cream + a cica ampoule',
    dose: '2–3 times a day',
    how: ['Pause retinol and vitamin C for now', 'Rinse with lukewarm water and moisturize right away'],
    bans: ['Retinol or vitamin C right now', 'Exfoliation for 2 weeks'],
    am: ['Barrier cream'], pm: ['Cica ampoule + barrier cream'],
    hold: true
  },

  /* ---- itching ---- */
  {
    id: 'itch-follicle', name: 'Itchy little bumps (possible folliculitis)', short: 'Itchy bumps', badge: 'Cosmetic active', status: 'sensitive', cat: 'itch',
    flag: 'Spreading redness, swelling, blisters or a fever of 38°C (100.4°F): apply nothing and get seen today.',
    act: 'niacinamide', prodK: 'Cosmetic pick',
    oint: 'niacinamide',
    shopIds: ['niacinamide'],
    ing: 'Niacinamide 4–5%',
    ingNote: "Niacinamide cuts oil and calms redness around the follicle",
    prod: 'CeraVe PM or The Ordinary Niacinamide 10% (diluted)',
    dose: 'Twice a day',
    how: ['A thin layer only on the itchy area', 'If it stings, use it once a day'],
    bans: ['Toner pads or milky toners', 'Occlusive sheet masks'],
    tip: 'If new bumps keep rising after 3 days it may be folliculitis — a dermatologist is a good next step.',
    am: ['Niacinamide on itchy spots'], pm: []
  },
  {
    id: 'itch-dry', name: 'Dry, barrier-damaged itching', short: 'Dry itch', badge: 'Barrier moisture', status: 'sensitive', cat: 'itch',
    flag: 'Spreading redness, swelling, blisters or a fever of 38°C (100.4°F): apply nothing and get seen today.',
    act: 'barrier',
    shopIds: ['ceramide', 'panthenol'],
    ing: 'Ceramides + panthenol',
    ingNote: "Ceramides refill the stripped barrier, which reduces the itch",
    prod: 'CeraVe Moisturizing Cream',
    dose: '2–3 times a day',
    how: ['Seal a thin layer on within 3 minutes of washing', 'Pause exfoliation and retinol for now'],
    bans: ['Scrub or exfoliation', 'Strongly fragranced products right now'],
    alt: 'If the itch is severe: OTC hydrocortisone 1% for 3–5 days — never two steroids at once',
    am: ['Ceramide cream'], pm: ['Ceramide cream', 'HC 1% on the itchy spot (thin)']
  },
  {
    id: 'itch-contact', name: 'Itching after contact (suspected)', short: 'Itch after contact', badge: 'Reduce first', status: 'worse', cat: 'itch',
    flag: 'Spreading redness, swelling, blisters or a fever of 38°C (100.4°F): apply nothing and get seen today.',
    act: 'soothing',
    shopIds: ['madecassoside', 'panthenol'],
    ing: 'Cica and panthenol calming cream',
    ingNote: "Cica and panthenol calm the irritated area and cover the barrier",
    prod: 'La Roche-Posay Cicaplast B5+',
    dose: 'Twice a day · thin',
    how: ['Stop the new product immediately', 'Swelling or blisters means see a doctor'],
    bans: ['Continuing the new product', 'Fragrance and essential oils'],
    tip: 'Do not add another new product for 2 weeks, and get seen first if it spreads. Do not use a steroid cream if there is oozing, blistering or infection.',
    am: ['Calming cream'], pm: ['Calming cream']
  },

  /* ---- heat ---- */
  {
    id: 'heat-sun', name: 'Flushed after sun or exercise', short: 'Heat after outdoors', badge: 'Cooling + calming', status: 'sensitive', cat: 'heat',
    flag: 'Spreading redness, swelling, blisters or a fever of 38°C (100.4°F): apply nothing and get seen today.',
    act: 'soothing',
    shopIds: ['madecassoside'],
    ing: 'Centella · madecassoside',
    ingNote: "Centella and madecassoside cool hot skin quickly",
    prod: 'A soothing gel or cica serum',
    dose: 'Whenever it heats up',
    how: ['Cool with a cold wet towel for 2–3 minutes', 'Never put ice directly on the skin'],
    bans: ['Ice directly on skin', 'Hot water washing when flushed'],
    am: [], pm: ['Thin soothing gel']
  },
  {
    id: 'heat-flush', name: 'Burning from heating or flushing', short: 'Burning flush', badge: 'Flush calming', status: 'sensitive', cat: 'heat',
    flag: 'Spreading redness, swelling, blisters or a fever of 38°C (100.4°F): apply nothing and get seen today.',
    act: 'soothing',
    shopIds: ['panthenol', 'madecassoside'],
    ing: 'Panthenol + madecassoside',
    ingNote: "Panthenol and madecassoside settle the burning flush",
    prod: 'A calming cream',
    dose: 'Twice a day',
    how: ['A thin layer whenever it flushes', 'If it stings, rinse with lukewarm water'],
    bans: ['Hot water or saunas', 'High-strength acids on flushed areas'],
    am: ['Calming cream'], pm: ['Calming cream']
  },
  {
    id: 'heat-inflamed', name: 'Hot, inflamed spot', short: 'Hot inflamed spot', badge: 'OTC active', status: 'worse', cat: 'heat',
    flag: 'Spreading redness, swelling, blisters or a fever of 38°C (100.4°F): apply nothing and get seen today.',
    act: 'bpo', prodK: 'OTC pick',
    oint: 'bpo',
    shopIds: [],
    ing: 'Benzoyl peroxide 2.5%',
    ingNote: "Benzoyl peroxide brings down hot, swollen inflammation",
    prod: 'A 2.5% benzoyl peroxide spot gel',
    dose: 'Spot only',
    how: ['A thin layer only on the hot spot', 'Do not spread it over the whole face'],
    bans: ['Benzoyl peroxide over the whole face', 'Around eyes and mouth'],
    tip: 'If the swelling grows and you feel feverish, do not squeeze it at home — get seen.',
    am: [], pm: ['Benzoyl peroxide dab on the hot spot (night)']
  },
  {
    id: 'heat-sudden', name: 'Sudden heat with no clear cause', short: 'Sudden heat', badge: 'Gentle calming', status: 'sensitive', cat: 'heat',
    flag: 'Spreading redness, swelling, blisters or a fever of 38°C (100.4°F): apply nothing and get seen today.',
    act: 'soothing', acts: ['soothing'],
    shopIds: ['panthenol', 'madecassoside'],
    ing: 'Panthenol + madecassoside',
    ingNote: "Panthenol and madecassoside calm the rising heat and cool it",
    prod: 'A gentle calming cream', dose: 'Whenever it heats up · 2–3 times a day',
    how: ['Cool with a cold wet towel for 2–3 minutes', 'A thin layer of fragrance-free calming cream'],
    bans: ['Ice or menthol to cool it fast', 'High-strength acids or retinol right now'],
    tip: 'Skip ice straight on the skin, menthol, alcohol and strong acids. If the heat keeps coming back for weeks, or comes with dizziness, palpitations or fever, see a dermatologist or a doctor.',
    am: ['Calming cream'], pm: ['Calming cream']
  },

  /* ---- pores · texture · firmness ---- */
  {
    id: 'pore-oily', name: 'Pores widened by oil', short: 'Oily pores', badge: 'Oil & pore care', status: 'ok', cat: 'pore',
    act: 'niacinamide', acts: ['niacinamide', 'bha'],
    shopIds: ['niacinamide', 'bha'],
    ing: 'Niacinamide + BHA',
    ingNote: "Niacinamide cuts oil, BHA clears the buildup at the pore opening",
    prod: 'The Ordinary Niacinamide 10% + Zinc 1%',
    dose: 'Twice a day · BHA twice a week',
    how: ['Spread the serum thin over the T-zone and nose', 'BHA at night only, 2–3 times a week'],
    bans: ['BHA + retinol on the same day', 'Squeezing oil out with your hands'],
    tip: 'If oil keeps refilling, retinol helps the pore wall over time.',
    am: ['Niacinamide serum'], pm: ['T-zone BHA (2–3× a week)']
  },
  {
    id: 'pore-loose', name: 'Sagging, elongated pores', short: 'Vertical pores', badge: 'Firmness & pores', status: 'sensitive', cat: 'pore',
    caution: 'Do not use while pregnant or breastfeeding · sensitive skin: start with a small amount 1–2 nights a week',
    act: 'bakuchiol', acts: ['bakuchiol'],
    shopIds: ['retinol'],
    ing: 'Gentle retinol · bakuchiol',
    ingNote: "Retinol supports the pore wall collagen, bakuchiol backs it gently",
    prod: 'A gentle retinol or bakuchiol serum',
    dose: 'Once at night · every other night to start',
    how: ['Spread a thin layer over the cheek pores', 'Only every other night for the first 2 weeks'],
    bans: ['Retinol + BHA on the same day', 'Daytime use without sunscreen'],
    tip: 'Use retinol at night only and wear sunscreen the next morning.',
    am: [], pm: ['Retinol pore serum (every other night)']
  },
  {
    id: 'comedo-black', name: 'T-zone blackheads', short: 'Blackheads', badge: 'Buildup & oil care', status: 'ok', cat: 'comedo',
    act: 'bha', acts: ['bha'],
    shopIds: ['bha'],
    ing: 'BHA (salicylic acid 2%)',
    ingNote: "BHA dissolves oxidized oil to clear blackheads",
    prod: 'Paula\'s Choice 2% BHA Liquid Exfoliant',
    dose: '2–3 times a week · evening',
    how: ['Sweep a cotton pad over the nose and T-zone only', 'Moisturize 3 minutes after applying'],
    bans: ['BHA + retinol on the same day', 'Pore strips and hand squeezing'],
    alt: 'A 2% salicylic pad from the drugstore is the same family',
    tip: 'If it will not squeeze out and stays put, it is hair in the pore, not oil.',
    am: [], pm: ['T-zone BHA (2–3× a week)']
  },
  {
    id: 'comedo-white', name: 'Closed whiteheads', short: 'Whiteheads', badge: 'Congestion care', status: 'sensitive', cat: 'comedo',
    act: 'pha', acts: ['pha', 'azelaic'],
    shopIds: ['pha-toner', 'azelaic'],
    ing: 'PHA + azelaic acid',
    ingNote: "PHA loosens old buildup, azelaic acid eases the congested look",
    prod: 'A PHA toner + The Ordinary Azelaic Acid 10%',
    dose: 'PHA twice a week · azelaic at night',
    how: ['Press gently over chin and cheek congestion', 'If it stings, start azelaic once a day'],
    bans: ['Picking with a needle', 'PHA + AHA on the same day'],
    tip: 'Squeezing congestion easily turns into scarring and folliculitis, so leave it alone.',
    am: ['Azelaic acid (thin)'], pm: ['PHA toner (twice a week)']
  },
  {
    id: 'wrinkle-dry', name: 'Dry fine lines', short: 'Dry fine lines', badge: 'Moisture & firmness', status: 'ok', cat: 'wrinkle',
    act: 'barrier', acts: ['barrier', 'ha'],
    shopIds: ['ceramide', 'ha-serum'],
    ing: 'Ceramides + hyaluronic acid',
    ingNote: "Hyaluronic acid fills the dry layer so fine lines look softer",
    prod: 'CeraVe Moisturizing Cream + The Ordinary HA 2% + B5',
    dose: '2–3 times a day · thin',
    how: ['HA serum within 3 minutes of washing', 'One more layer of cream around eyes and mouth'],
    bans: ['Exfoliation around eyes and mouth', 'Strongly fragranced products around the eyes'],
    tip: 'Lines that deepen when dry respond to moisture first.',
    am: ['HA serum + cream'], pm: ['One more layer of cream']
  },
  {
    id: 'wrinkle-lift', name: 'Sagging firmness and pore lines', short: 'Sagging firmness', badge: 'Firmness & lines', status: 'ok', cat: 'wrinkle',
    caution: 'Do not use while pregnant or breastfeeding · sensitive skin: start with a small amount 1–2 nights a week',
    act: 'bakuchiol', acts: ['bakuchiol', 'barrier'],
    shopIds: ['retinol', 'peptide', 'egf-cream'],
    ing: 'Gentle retinol · peptides',
    ingNote: "Retinol builds collagen, peptides support firmness",
    prod: 'A retinol or bakuchiol serum + an EGF cream',
    dose: 'Once at night · every other night to start',
    how: ['Sweep upward along the cheeks and smile lines', 'Sunscreen SPF 50+ PA++++ the next morning'],
    bans: ['Retinol + BHA on the same day', 'Daytime retinol before going outside'],
    tip: 'Firmness does not change overnight — give it 3 months.',
    am: ['EGF cream'], pm: ['Retinol serum (every other night)']
  },
  {
    id: 'pore-hair', name: 'Hair inside pores (peach fuzz)', short: 'Pore hair', badge: 'Identify first', status: 'sensitive', cat: 'pore',
    act: 'pha', acts: ['pha'],
    shopIds: ['cleansing-oil', 'pha-toner', 'bha'],
    ing: 'PHA · mild BHA softening',
    ingNote: "PHA and mild BHA loosen pore buildup so hair stands out less",
    prod: 'A PHA toner + Anua cleansing oil',
    dose: 'PHA twice a week · oil for 1 minute',
    how: ['Emulsify the cleansing oil gently for a minute', 'Rinse with lukewarm water and moisturize'],
    bans: ['Pulling with tweezers', 'Pore strips and hand squeezing'],
    cmp: {
      head: 'Blackhead vs hair in the pore',
      rows: [
        { k: 'Blackhead', v: 'Squeezing brings out oil and the pore empties' },
        { k: 'Pore hair', v: 'Squeezing or pulling changes nothing and only stretches the pore' },
        { k: 'How to check', v: 'Hold it at an angle in bright light — hair shows' }
      ]
    },
    tip: 'Squeezing or pore strips will not remove hair, only enlarge the pore.',
    am: [], pm: ['Oil cleanse → PHA (twice a week)']
  },
  {
    id: 'pore-hair-shave', name: 'Shave shadow and dark hair spots', short: 'Shave shadow', badge: 'Hair-follicle care', status: 'sensitive', cat: 'pore',
    act: 'soothing', acts: ['soothing', 'pha'],
    shopIds: ['panthenol', 'madecassoside', 'pha-toner', 'shave-gel'],
    ing: 'Panthenol + madecassoside',
    ingNote: "Panthenol and madecassoside calm pores irritated by shaving",
    prod: 'A calming cream + a mild PHA toner',
    dose: 'After shaving · PHA twice a week',
    how: ['Only a thin calming cream right after shaving', 'Start PHA toner twice a week from the next day'],
    bans: ['Exfoliation right after shaving', 'Waxing or plucking on the same day'],
    tip: 'The dark look is usually the follicle showing through — calming first, not plucking.',
    am: ['Calming cream'], pm: ['Calming cream + PHA (twice a week)']
  },

  /* ---- scalp · body ---- */
  {
    id: 'scalp-dry', name: 'Dry white flakes (dry scalp)', short: 'Dry flakes', badge: 'Scalp moisture', status: 'sensitive', cat: 'scalp',
    act: 'scalpbarrier', acts: ['scalpbarrier'],
    shopIds: ['acid-shampoo', 'scalp-tonic'],
    ing: 'Low-pH shampoo + a panthenol scalp tonic',
    ingNote: "A low-pH shampoo protects scalp oil, a panthenol tonic adds water",
    prod: 'A low-pH shampoo + a hydrating scalp tonic', prodK: 'Scalp care', dose: 'Shampoo daily · tonic every day',
    how: ['Lather with lukewarm water and rinse within a minute', '3–4 drops of hydrating tonic on the scalp'],
    bans: ['Hot water on the scalp', 'Daily scalp scrubs'],
    tip: 'Scratching flakes off easily leads to wounds and folliculitis.',
    am: [], pm: ['Scalp shampoo (lukewarm, 1 minute)']
  },
  {
    id: 'scalp-oily', name: 'Greasy yellow flakes (seborrheic scalp)', short: 'Greasy flakes', badge: 'Pharmacy shampoo', status: 'worse', cat: 'scalp',
    act: 'ketoconazole', acts: ['ketoconazole', 'scalpbha'],
    shopIds: [],
    ing: 'Ketoconazole shampoo (e.g. Nizoral)',
    ingNote: "Ketoconazole reduces the yeast behind dandruff and the itch",
    prod: 'Nizoral A-D (1% ketoconazole)', prodK: 'Pharmacy shampoo', dose: '2–3 times a week',
    how: ['Lather and leave on the scalp 3–5 minutes, then rinse', 'Use it instead of your regular shampoo that day'],
    bans: ['Getting lather on face and neck', 'Using it every day (dries the scalp)'],
    alt: 'Zinc pyrithione or salicylic acid shampoo is the same family',
    tip: 'If nothing changes in 2–4 weeks, have a dermatologist look at the scalp.',
    am: [], pm: ['Ketoconazole shampoo (2–3× a week)']
  },
  {
    id: 'scalp-bump', name: 'Swollen, painful scalp bump', short: 'Large bump', badge: 'Doctor recommended', status: 'worse', cat: 'scalp',
    act: 'scalpcare', acts: ['scalpcare', 'scalpbha'],
    shopIds: [],
    ing: 'Prescription or pharmacy topical (antibiotic, etc.)',
    ingNote: "The topical calms the inflamed follicle — the ingredient follows a visit",
    prod: 'See a dermatologist · prescription topical', prodK: 'Rx or pharmacy', dose: 'As directed after the visit',
    how: ['Leave it alone', 'Keep conditioner and oil off the scalp'],
    bans: ['Squeezing or scratching', 'Leaving the scalp wet after washing'],
    tip: 'If the swelling grows and you feel feverish, do not squeeze it — get seen. Use a prescription topical only for the prescribed period.',
    am: [], pm: ['Gentle soothing shampoo']
  },
  {
    id: 'scalp-folliculitis', name: 'Recurring scalp folliculitis', short: 'Recurring bumps', badge: 'Scalp exfoliation', status: 'sensitive', cat: 'scalp',
    act: 'scalpbha', acts: ['scalpbha', 'scalpbarrier'],
    shopIds: ['bha', 'scalp-scaler', 'scalp-tonic'],
    ing: 'Salicylic acid (BHA) scalp toner',
    ingNote: "BHA clears buildup and oil at the follicle to reduce recurring bumps",
    prod: 'A scalp BHA toner or topical', prodK: 'Scalp topical', dose: '2–3 times a week · scalp only',
    how: ['Apply lightly to the scalp after shampooing', 'Keep conditioner and oil on the ends only'],
    bans: ['Getting it on face or back', 'Picking scabs with your hands', 'Ethanol-first tonics if they sting'],
    alt: 'A face BHA works on the scalp only with a thin cotton pad — a scalp topical is better',
    tip: 'Change pillowcases often and dry the scalp right after washing.',
    am: [], pm: ['Scalp BHA toner (2–3× a week)']
  },
  /* ---- scalp concerns (four, 2026-12-10 night) ---- */
  {
    id: 'scalp-greasy', name: 'Oily, greasy scalp (crown odor)', short: 'Oily scalp', badge: 'Deep cleanse', status: 'ok', cat: 'scalp',
    act: 'scalpbha', acts: ['scalpbha', 'scalpbarrier'],
    shopIds: ['tea-tree-shampoo', 'scalp-salt-scaler'],
    ing: 'Salicylic acid (BHA) · zinc PCA · tea tree',
    ingNote: "BHA and zinc PCA cut oil, tea tree reduces what makes it smell",
    prod: 'A deep-cleansing shampoo + a scalp scaler', prodK: 'Scalp cleansing', dose: 'Shampoo daily · scaler 1–2× a week',
    how: ['Soak the scalp with lukewarm water first', 'Leave the lather on the scalp 2–3 minutes, then rinse'],
    bans: ['Washing with hot water', 'Rich conditioner or oil on the scalp'],
    alt: 'A zinc pyrithione shampoo is the same family',
    tip: 'If it goes greasy again within a day, wash once more at night and change the pillowcase once or twice a week.',
    am: [], pm: ['Tea tree deep-cleansing shampoo', 'Scalp scaler (1–2× a week)']
  },
  {
    id: 'scalp-tight', name: 'Dry, tight or itchy scalp', short: 'Dry, itchy scalp', badge: 'Scalp moisture', status: 'sensitive', cat: 'scalp',
    act: 'scalpbarrier', acts: ['scalpbarrier'],
    shopIds: ['cica-shampoo', 'scalp-moist-ampoule'],
    ing: 'Panthenol · ceramide · centella',
    ingNote: "Panthenol and ceramide hold water; centella eases the tightness",
    prod: 'A low-pH soothing shampoo + a hydrating scalp ampoule', prodK: 'Scalp skin care', dose: 'Shampoo daily · ampoule every day',
    how: ['Lather with lukewarm water and rinse within a minute', '3–4 drops of the ampoule on damp scalp'],
    bans: ['Hot water with a scalp scrub', 'Leaving the scalp wet after washing'],
    tip: 'Do not scratch with your nails — use fingertips only and dry the scalp right away.',
    am: [], pm: ['Low-pH soothing shampoo', 'Hydrating scalp ampoule']
  },
  {
    id: 'scalp-hairloss', name: 'Hair shedding and thinning concern', short: 'Hair shedding', badge: 'Hair-loss functional', status: 'sensitive', cat: 'scalp',
    act: 'scalpcare', acts: ['scalpcare'],
    shopIds: ['ryo-hairloss-shampoo', 'laboh-tonic'],
    ing: 'Dexpanthenol · salicylic acid · niacinamide · caffeine',
    ingNote: "Caffeine, panthenol and other hair-loss relief ingredients help the scalp",
    prod: 'A hair-loss relief functional shampoo + a scalp strengthening tonic', prodK: 'Functional scalp care', dose: 'Shampoo daily · tonic morning and night',
    how: ['Leave the lather on the scalp 3 minutes, then rinse', '3–4 drops of tonic on the parting and crown of dry hair'],
    bans: ['Heavy oil or wax on the roots', 'Sleeping with wet hair'],
    alt: 'Functional products do not stop hereditary hair loss itself',
    tip: 'If you lose more than 100 hairs a day or see a coin-sized bald patch (alopecia areata), see a dermatologist first. Give it 3–6 months to show a change.',
    am: ['Scalp tonic (parting and crown)'], pm: ['Hair-loss relief shampoo', 'Scalp tonic']
  },
  {
    id: 'scalp-heat', name: 'Hot, red scalp (heat)', short: 'Hot, red scalp', badge: 'Cooling & calming', status: 'sensitive', cat: 'scalp',
    act: 'scalpsoothe', acts: ['scalpsoothe'],
    shopIds: ['cooling-scalp-mist', 'scalp-spa-tonic'],
    ing: 'Menthol · allantoin · aloe',
    ingNote: "Menthol cools the heat, allantoin and aloe calm the reddened scalp",
    prod: 'A cooling scalp mist + a soothing scalp tonic', prodK: 'Scalp soothing', dose: 'Mist as needed · tonic 1–2× a day',
    how: ['Mist 2–3 times from 15 cm away', '3–4 drops of tonic on damp scalp after washing'],
    bans: ['Hot water and high-heat drying', 'Wearing a hat for hours'],
    tip: 'If red patches spread or ooze, see a dermatologist before adding products.',
    am: [], pm: ['Soothing scalp tonic', 'Cooling scalp mist']
  },
  /* ---- hair texture ---- */
  {
    id: 'hair-dry', name: 'Dry, straw-like hair', short: 'Dry hair', badge: 'Moisture & shine', status: 'ok', cat: 'scalp',
    act: 'hairhydra', acts: ['hairhydra'],
    shopIds: ['hair-mist', 'argan-oil'],
    ing: 'Panthenol + argan oil (leave-in mist and light oil)',
    ingNote: "Panthenol holds water while damp, argan oil seals the dry ends",
    prod: 'A leave-in hydrating mist + a light argan oil', prodK: 'Hair care', dose: '3 minutes after washing · ends first',
    how: ['Mist the ends 3–4 times after towel drying', 'Spread 1–2 pumps of oil over the ends only'],
    bans: ['Oil on the roots (weighs hair down)', 'Hot drying plus oil, over and over'],
    tip: 'Straw texture is usually thirst rather than missing oil — mist before oil.',
    am: [], pm: ['Mist (after towel drying)', '1 pump of oil (ends only)']
  },
  {
    id: 'hair-damaged', name: 'Dyed, bleached or heat-damaged hair', short: 'Damaged hair', badge: 'Protein & keratin', status: 'sensitive', cat: 'scalp',
    act: 'hairprotein', acts: ['hairprotein'],
    shopIds: ['unove-treatment', 'jsoop-pack'],
    ing: 'Keratin, protein and amino acid treatment',
    ingNote: "Keratin and protein fill the surface of split, snapping hair",
    prod: 'A rich protein treatment or hair mask', prodK: 'Hair treatment', dose: '2–3 times a week · 3–5 minutes',
    how: ['Squeeze water out after shampooing, then apply from below the ears', 'Leave 3–5 minutes and rinse with lukewarm water'],
    bans: ['Treatment on the scalp', 'High-heat drying on soaking hair'],
    tip: 'Split ends cannot be glued back — trim every 2–3 months and refill with protein in between.',
    am: [], pm: ['Protein treatment (2–3× a week)']
  },
  {
    id: 'hair-frizzy', name: 'Frizzy, tangling semi-curly hair', short: 'Frizzy hair', badge: 'Smoothing coat', status: 'ok', cat: 'scalp',
    act: 'hairsmooth', acts: ['hairsmooth'],
    shopIds: ['miseenscene-serum', 'camellia-oil'],
    ing: 'Silicone smoothing serum + camellia oil',
    ingNote: "Silicone coats against humidity and static, camellia oil adds shine",
    prod: 'A smoothing serum or oil', prodK: 'Hair essence', dose: 'Once a day · a little on damp ends',
    how: ['1–2 pumps of serum on the ends after towel drying', 'On static days, add a tiny amount to dry hair'],
    bans: ['Serum on the roots', 'Pouring oil on before combing'],
    tip: 'Serum on humid days, oil on dry days — too much at once clumps the hair.',
    am: ['A little serum (dry ends)'], pm: ['Serum or oil (after towel drying)']
  },
  {
    id: 'hair-flat', name: 'Fine hair that falls flat', short: 'Flat fine hair', badge: 'Volume & roots', status: 'ok', cat: 'scalp',
    act: 'hairroot', acts: ['hairroot'],
    shopIds: ['caffeine-shampoo', 'root-essence'],
    ing: 'Caffeine and biotin shampoo + rosemary root essence',
    ingNote: "Caffeine and rosemary lift the roots and take the weight off",
    prod: 'A volume shampoo + a root essence', prodK: 'Hair volume care', dose: 'Shampoo daily · essence before drying',
    how: ['Shampoo the scalp, keep conditioner below the ears', '3–4 drops of essence at the roots, then dry from below upwards'],
    bans: ['Heavy oils or wax at the roots', 'Sleeping with wet hair'],
    tip: 'Flat hair is usually oil and weight — dry the roots and keep products light.',
    am: [], pm: ['Volume shampoo', 'Root essence (before drying)']
  },
  /* ---- five hair concerns (2026-12-10 night) ---- */
  {
    id: 'hair-heat', name: 'Heat damage from straighteners and dryers', short: 'Heat protection', badge: 'Heat protect', status: 'ok', cat: 'hair',
    act: 'heatshield', acts: ['heatshield'],
    shopIds: ['heat-mist', 'heat-essence'],
    ing: 'Amino acid and silicone heat protectant + panthenol',
    ingNote: "Amino acids and silicone block the heat, panthenol calms the cuticle",
    prod: 'A heat-protect mist + a heat-protect essence', prodK: 'Heat protection', dose: 'Before every hot tool · once dry',
    how: ['Mist 3–4 times after towel drying', 'Let it dry a minute or two, then use the iron'],
    bans: ['Straightening soaking wet hair', 'Above 200°C with no protectant'],
    tip: 'A heat protectant slows damage, it does not undo it — stay under 180°C and keep the iron moving.',
    am: ['Heat-protect mist (before drying)'], pm: []
  },
  {
    id: 'hair-shine', name: 'Dull hair with no shine', short: 'Dull hair', badge: 'Gloss and shine', status: 'ok', cat: 'hair',
    act: 'hairgloss', acts: ['hairgloss'],
    shopIds: ['silk-gloss-oil', 'argan-oil'],
    ing: 'Silk protein and argan gloss oil',
    ingNote: "Silk protein coats the cuticle so light reflects",
    prod: 'A silk and argan gloss oil', prodK: 'Hair oil', dose: 'Once a day · one pump on dry ends',
    how: ['One pump on dry ends, spread over the surface', 'Comb through once more for even shine'],
    bans: ['Oil on the roots that weighs hair down', 'More than two pumps a day'],
    tip: 'Shine comes from a smooth cuticle more than from oil — warm rinses and a cool finish help.',
    am: ['One pump of gloss oil (ends only)'], pm: []
  },
  {
    id: 'hair-color', name: 'Colour fading and brassiness after dyeing', short: 'Colour fade', badge: 'Colour care', status: 'ok', cat: 'hair',
    act: 'colorcare', acts: ['colorcare'],
    shopIds: ['purple-shampoo', 'color-treatment'],
    ing: 'Purple (toning) shampoo + colour-care treatment',
    ingNote: "Violet pigment neutralises yellow, the treatment slows colour loss",
    prod: 'A purple toning shampoo + a colour treatment', prodK: 'Colour care', dose: 'Purple shampoo 2–3× a week · treatment every wash',
    how: ['Leave the purple shampoo 3–5 minutes before rinsing', 'Alternate with regular shampoo 2–3× a week'],
    bans: ['Hot water and high heat that strip colour', 'Using purple shampoo every day'],
    tip: 'Bleached hair turns yellow with water alone — three days apart for two weeks after colouring, then once or twice a week.',
    am: [], pm: ['Purple shampoo (2–3× a week)', 'Colour-care treatment']
  },
  {
    id: 'hair-tangle', name: 'Hair that tangles badly and snaps when combed', short: 'Tangles', badge: 'Detangling', status: 'ok', cat: 'hair',
    act: 'detangle', acts: ['detangle'],
    shopIds: ['detangle-mist', 'leavein-treatment'],
    ing: 'Detangling mist + leave-in treatment',
    ingNote: "Slippery conditioning agents cut friction so the comb glides",
    prod: 'A detangling mist + a leave-in treatment', prodK: 'Tangle care', dose: 'On damp hair · before combing',
    how: ['Spray the tangled sections generously', 'Comb from the ends up with a wide-tooth comb'],
    bans: ['A fine comb on soaking wet hair', 'Blow-drying hair that is still tangled'],
    tip: 'Wet hair is about 30% weaker — comb it with conditioner in, starting at the ends.',
    am: [], pm: ['Detangling mist (before combing)', 'Leave-in treatment']
  },
  {
    id: 'hair-static', name: 'Winter static and flyaway hair', short: 'Static & flyaways', badge: 'Anti-static', status: 'ok', cat: 'hair',
    act: 'antistatic', acts: ['antistatic'],
    shopIds: ['flyaway-stick', 'anti-static-cream'],
    ing: 'Flyaway fixer stick + anti-static hair cream',
    ingNote: "A moisture and oil film stops static and presses flyaways down",
    prod: 'A flyaway fixer stick + a hair cream', prodK: 'Hair styling', dose: 'Stick to finish · a little cream in the morning',
    how: ['Swipe the stick over dry flyaways 2–3 times', 'Spread cream on your palms and press the surface'],
    bans: ['Pressing it down with water only', 'Laying cream on the roots'],
    tip: 'Static gets worse as the air dries out — keep indoor humidity at 40–60% and use a wooden comb, not metal.',
    am: ['Flyaway stick (to finish)'], pm: []
  },
  {
    id: 'kp-rough', name: 'Chicken skin (keratosis pilaris)', short: 'Keratosis pilaris', badge: 'Body exfoliation', status: 'ok', cat: 'body',
    act: 'urea', acts: ['urea', 'barrier'],
    shopIds: ['urea-lotion', 'lactic-body', 'ceramide'],
    ing: 'Urea 10% + lactic acid (AHA)',
    ingNote: "Urea softens the keratin, lactic acid smooths it, ceramides add moisture",
    prod: 'Eucerin Roughness Relief (10% urea) or CeraVe SA lotion', prodK: 'Body care', dose: 'Once or twice a day · after showering',
    how: ['Spread over arms and legs within 3 minutes of showering', 'Skip urea on red areas and just moisturize'],
    bans: ['Scrub mitts and coarse scrubs', 'Picking the bumps by hand'],
    tip: 'Keep 10% urea off your face — arms and legs only.',
    am: [], pm: ['Urea body lotion (3 minutes after showering)']
  },
  {
    id: 'kp-red', name: 'Keratosis pilaris with redness', short: 'KP with redness', badge: 'Gentle body exfoliation', status: 'sensitive', cat: 'body',
    act: 'bodyacid', acts: ['bodyacid', 'barrier'],
    shopIds: ['pha-toner', 'lactic', 'ceramide'],
    ing: 'PHA or lactic acid + ceramides',
    ingNote: "PHA and lactic acid loosen buildup gently, ceramides add moisture",
    prod: 'A PHA or lactic body lotion', prodK: 'Body care', dose: 'Once a day · night',
    how: ['Spread thin over red areas after showering', 'If it stings, drop to every other night'],
    bans: ['High-strength urea on red areas', 'Scrub mitts and coarse scrubs'],
    tip: 'When redness is strong, calming moisture comes before exfoliating.',
    am: [], pm: ['PHA or lactic body lotion (thin)']
  },
  {
    id: 'callus-thick', name: 'Thick calluses on the soles', short: 'Thick callus', badge: 'Foot care', status: 'ok', cat: 'body',
    act: 'urea', acts: ['urea'],
    shopIds: ['urea-foot', 'urea-foot-nella'],
    ing: 'Urea 10–20% foot cream',
    ingNote: "Urea softens thick keratin to thin it and prevent cracking",
    prod: 'Kerasal Intensive Foot Repair or Eucerin 10% urea foot cream', prodK: 'Foot cream', dose: 'Once or twice a day',
    how: ['Soak 5 minutes in warm water, then apply while damp', 'Cotton socks over the cream overnight'],
    bans: ['Cutting dry feet with a blade', 'Daily filing with an aggressive buffer'],
    tip: 'With diabetes, do not shave calluses yourself — get them looked at.',
    am: [], pm: ['Urea foot cream + cotton socks']
  },
  {
    id: 'heel-crack', name: 'Cracked heels', short: 'Cracked heels', badge: 'Foot moisture', status: 'sensitive', cat: 'body',
    act: 'occlusive', acts: ['occlusive', 'urea'],
    shopIds: ['urea-foot', 'vaseline', 'urea-foot-nella'],
    ing: 'Urea foot cream + petrolatum',
    ingNote: 'Urea softens the keratin, petrolatum locks the water in',
    prod: 'Eucerin 10% urea foot cream + Vaseline Healing Jelly', prodK: 'Foot cream', dose: 'Twice a day',
    how: ['Thick cream after soaking, then petrolatum on top', 'Cotton socks for 30 minutes'],
    bans: ['Pulling the cracks open', 'Shaving dry skin with a blade'],
    tip: 'If a crack is deep enough to bleed or will not heal, get it looked at.',
    am: [], pm: ['Urea cream + petrolatum seal']
  },
  {
    id: 'underarm-dark', name: 'Underarm & inner-thigh darkening', short: 'Fold darkening', badge: 'Body tone care', status: 'sensitive', cat: 'body',
    act: 'niacinamide', acts: ['niacinamide', 'aha'],
    shopIds: ['niacinamide', 'alpha-arbutin', 'tranexamic', 'tranexamic-body'],
    ing: 'Niacinamide · arbutin · tranexamic acid + low-strength lactic acid (5%)',
    ingNote: "Niacinamide, arbutin and tranexamic acid block pigment; lactic acid smooths",
    prod: 'A niacinamide serum + a 5% lactic acid serum', prodK: 'Body care', dose: 'Once a day · night',
    how: ['Dry the fold completely, then spread a thin layer', 'Lactic acid 2–3 nights a week; if it stings, moisture only', 'Pause hair removal for 3–5 days and use a gentler method'],
    bans: ['Strong acids or retinol on the groin or folds', 'Heavily fragranced deodorant or coarse scrubs', 'Ignoring itching and just moisturizing'],
    tip: 'Keep strong acids and retinol off skin folds. If it also itches or flakes, a fungal infection is possible — see a dermatologist first.',
    alt: 'If a fungal infection is suspected, a doctor comes before any brightening product.',
    am: [], pm: ['Niacinamide serum (thin layer on the fold)']
  },
  {
    id: 'cellulite', name: 'Cellulite (dimpled skin)', short: 'Cellulite', badge: 'Body texture care', status: 'ok', cat: 'body',
    caution: 'Do not use while pregnant or breastfeeding · sensitive skin: start with a small amount 1–2 nights a week',
    act: 'bakuchiol', acts: ['bakuchiol'],
    shopIds: ['retinol', 'caffeine-body'],
    ing: 'Caffeine cream (temporary texture and moisture) · retinol (product-dependent, limited evidence) · massage',
    ingNote: "Caffeine settles puffiness and dimpling briefly; retinol does not change the dimpling much",
    prod: 'A caffeine body cream or a retinol body lotion', prodK: 'Body care', dose: 'Once or twice a day · 3-minute massage',
    how: ['After showering, sweep upward over thighs and bottom for 3 minutes', 'Retinol at night, 2–3 times a week to start', 'Add strength training and weight management'],
    bans: ['Relying on cream and changing nothing else', 'Aggressive suction or rough massage', 'Retinol during the day'],
    tip: 'Cream will not remove cellulite. Moisture and massage can soften how it looks a little. Pain, one-sided swelling or hard skin needs a doctor.',
    am: [], pm: ['Caffeine cream + 3-minute massage']
  },
  {
    id: 'stretch-red', name: 'Red stretch marks (new)', short: 'Red stretch marks', badge: 'Scar tissue care', status: 'sensitive', cat: 'body',
    caution: 'Do not use while pregnant or breastfeeding · sensitive skin: start with a small amount 1–2 nights a week',
    act: 'bakuchiol', acts: ['bakuchiol', 'soothing', 'barrier'],
    shopIds: ['retinol', 'madecassoside', 'panthenol', 'bio-oil'],
    ing: 'Cosmetic retinol + centella · panthenol',
    ingNote: "A cosmetic retinol may help a little; centella and panthenol calm the redness",
    prod: 'A retinol body lotion + a cica cream', prodK: 'Body care', dose: 'Retinol 2–3× a week · moisture 3× a day',
    how: ['Retinol thin at night, 2–3 times a week to start', 'Layer centella or panthenol cream two or three times a day', 'Start early — new marks respond better than old ones'],
    bans: ['Scrubs or rough massage while red', 'Retinol during the day', 'Chasing clinic treatments before the basics'],
    tip: 'New (red) marks respond better than old (white) ones. Even so, topical cosmetics such as retinol body lotions improve them only a little; the stronger evidence is for prescription tretinoin and in-clinic treatments, so ask a dermatologist about those. If they keep spreading, see a dermatologist.',
    am: [], pm: ['Retinol lotion (2–3× a week) + cica cream']
  },
  {
    id: 'stretch-white', name: 'White stretch marks (old)', short: 'White stretch marks', badge: 'Body moisture', status: 'ok', cat: 'body',
    act: 'barrier', acts: ['barrier'],
    shopIds: ['shea-butter', 'ceramide', 'stretch-cream'],
    ing: 'Moisture (shea butter · ceramides) + massage',
    ingNote: "Shea and ceramides only soften the surface — white marks barely fade",
    prod: 'A shea butter or ceramide body cream', prodK: 'Body care', dose: 'Twice a day · 2-minute massage',
    how: ['Thick cream after showering, swept upward', 'Reapply whenever the skin feels dry', 'Laser or microneedling is a clinic treatment — ask a dermatologist'],
    bans: ['Strong exfoliation to erase them', 'Buying more expensive cream on repeat', 'Guessing at aftercare for a clinic treatment'],
    tip: 'Cream will barely change white stretch marks. Laser or microneedling does not erase them either and is a clinic treatment, so talk to a dermatologist first.',
    am: [], pm: ['Shea body cream + 2-minute massage']
  },
  /* ---- five body concerns (2026-12-10 night) ---- */
  {
    id: 'body-bacne', name: 'Back and chest acne (bacne)', short: 'Bacne', badge: 'Body breakout care', status: 'sensitive', cat: 'body',
    act: 'bodybha', acts: ['bodybha'],
    shopIds: ['body-wash', 'body-mist'],
    ing: 'Salicylic acid (BHA) + zinc · niacinamide',
    ingNote: "BHA washes off oil and flakes, zinc and niacinamide calm redness",
    prod: 'An SA (BHA) body wash', prodK: 'Body care', dose: 'Once a day · in the shower',
    how: ['Leave it on the back and chest 1–2 minutes, then rinse', 'Shower within 30 minutes of exercise and change clothes'],
    bans: ['Picking at bacne or scrubbing with a towel', 'Sitting in sweat-soaked clothes'],
    tip: 'Bacne repeats with sweat, friction and shampoo or conditioner residue. Several large, painful lumps need a dermatologist first.',
    am: [], pm: ['Bacne BHA body wash (1–2 minutes)']
  },
  {
    id: 'body-elbows', name: 'Dark, rough elbows and knees', short: 'Elbows & knees', badge: 'Body tone and texture', status: 'sensitive', cat: 'body',
    act: 'bodyacid', acts: ['bodyacid'],
    shopIds: ['urea-lotion', 'lactic-body'],
    ing: '10% urea + lactic acid (AHA)',
    ingNote: "Urea softens thick flakes, lactic acid slowly fades the colour",
    prod: 'A 10% urea body lotion', prodK: 'Body care', dose: 'Once or twice a day · after showering',
    how: ['Within three minutes of showering, layer it on elbows and knees', 'Buff gently only once a week'],
    bans: ['Coarse scrubs or a blade on dry elbows', 'Picking or scratching the flakes'],
    tip: 'The colour fades only while flakes are cleared and moisture stays. Face brightening products can sting on the body.',
    am: [], pm: ['Urea body lotion (thick on elbows and knees)']
  },
  {
    id: 'body-dry', name: 'Very dry, itchy body (snake skin)', short: 'Very dry body', badge: 'Intense body moisture', status: 'sensitive', cat: 'body',
    shopHead: 'Ceramide & oat picks',
    act: 'barrier', acts: ['barrier'],
    shopIds: ['ceramide', 'oatmeal'],
    ing: 'Ceramides + colloidal oatmeal · shea butter',
    ingNote: "Ceramides refill the barrier, oatmeal and shea ease the itch",
    prod: 'A ceramide body cream', prodK: 'Body care', dose: 'Twice a day · after showering',
    how: ['Pat the water off and cream within three minutes', 'Add a second layer on shins and thighs with snake skin'],
    bans: ['Hot water, a scrub towel or coarse scrubs', 'Heavily fragranced lotions or alcohol toners'],
    tip: 'If snake skin and severe itch come back every winter, it may be ichthyosis or winter dry skin — ask a dermatologist.',
    am: [], pm: ['Rich body cream (within 3 minutes of showering)']
  },
  {
    id: 'body-odor', name: 'Sweat, body odour and underarm smell', short: 'Sweat & odour', badge: 'Deo care', status: 'ok', cat: 'body',
    act: 'deodorant', acts: ['deodorant', 'bodyacid'],
    shopIds: ['deo-stick', 'body-wash-deo', 'aha-toner'],
    ing: 'Fragrance-free deodorant + deodorizing body wash',
    ingNote: "Deodorant limits odour bacteria, the wash clears sweat, an AHA toner smooths",
    prod: 'A fragrance-free deodorant stick', prodK: 'Body care', dose: 'Once or twice a day · on dry skin',
    how: ['On clean, fully dry underarms, glide a thin layer', 'Exfoliate underarms with an AHA toner twice a week only'],
    bans: ['Covering it with heavily fragranced deodorant', 'Coarse scrubs or a razor on underarms'],
    tip: 'A sudden strong odour, or a hard lump or pain in the armpit, needs a doctor.',
    am: [], pm: ['Fragrance-free deodorant (dry underarms)']
  },
  {
    id: 'body-ingrown', name: 'Ingrown hairs after shaving or waxing', short: 'Ingrown hairs', badge: 'Post-hair-removal care', status: 'sensitive', cat: 'body',
    act: 'bodybha', acts: ['bodybha', 'soothing'],
    shopIds: ['bha', 'pha-toner', 'aloe'],
    ing: 'BHA and PHA exfoliation + aloe · panthenol',
    ingNote: "BHA and PHA help trapped hairs surface, aloe and panthenol calm the spots",
    prod: 'A 2% BHA liquid', prodK: 'Body care', dose: '2–3 times a week · at night',
    how: ['From 48 hours after hair removal, a thin layer on red spots', 'The next day, aloe gel only to calm the skin'],
    bans: ['Exfoliating right after shaving or waxing', 'Squeezing spots or digging for the hair'],
    tip: 'If it keeps coming back, switch from a razor to an electric shaver or hair-removal cream. A large, swollen, pus-filled spot needs a dermatologist first.',
    am: [], pm: ['BHA liquid (2–3× a week) or aloe gel']
  },
  {
    id: 'wash-oily', name: 'Cleanser for acne, oil and T-zone shine', short: 'Cleanser · oily', badge: 'Cleanser guide', status: 'ok', kind: 'wash', cat: 'pore',
    act: 'cleanser-oily',
    shopIds: ['cleanser-acne'],
    ing: 'Low-pH to neutral gel or a low-pH foam',
    ingNote: "Amino-acid surfactants clean without stripping oil, so skin feels less tight",
    prod: 'CeraVe Foaming Facial Cleanser or La Roche-Posay Effaclar', dose: 'Twice a day · 30 seconds',
    how: ['Lather well in your hands, start at the T-zone', 'Rinse within 30 seconds with lukewarm water'],
    bans: ['Harsh alkaline foams that leave skin tight', 'Bead scrubs and hot water'],
    why: 'A broken barrier makes oil come back faster',
    tip: 'Seal with a moisturizer within 3 minutes of washing.',
    am: [], pm: []
  },
  {
    id: 'wash-dry', name: 'Cleanser for dryness and tightness', short: 'Cleanser · dry', badge: 'Cleanser guide', status: 'sensitive', kind: 'wash', cat: 'dry',
    act: 'cleanser-dry',
    shopIds: ['cleanser-dry'],
    ing: 'Low-pH (5.5) milk or cream cleanser',
    ingNote: "A milk or cream cleanser cleans with little foam and leaves a moisture film",
    prod: 'CeraVe Hydrating Facial Cleanser or Cetaphil Gentle Skin Cleanser', dose: 'Once or twice a day',
    how: ['30 seconds at night, just lukewarm water in the morning', 'Press with a towel to take off water only'],
    bans: ['Frequent double cleansing and hot water', 'High-detergent foaming washes'],
    why: 'It strips barrier lipids too, which makes tightness worse',
    tip: 'Spread moisturizer within 3 minutes, before the water dries.',
    am: [], pm: []
  },
  {
    id: 'wash-sensitive', name: 'Cleanser for sensitivity, redness and heat', short: 'Cleanser · sensitive', badge: 'Cleanser guide', status: 'sensitive', kind: 'wash', cat: 'heat',
    act: 'cleanser-sensitive',
    shopIds: ['cleanser-dry'],
    ing: 'Fragrance-free, dye-free low-pH cream cleanser',
    ingNote: "A fragrance-free low-pH cream cleanser cleans gently; a no-rinse water cleanser works too",
    prod: 'CeraVe Hydrating Facial Cleanser', dose: 'Once a day',
    how: ['Massage gently and rinse within 20 seconds, no rubbing', 'Keep water at 32–34 °C (90–93 °F)'],
    bans: ['Menthol, citrus or lavender fragrance', 'Cleansers with high-strength AHA or BHA'],
    why: 'Hand friction and fragrance feed the redness',
    tip: 'After washing, press a towel to take off water only.',
    am: [], pm: []
  },
  {
    id: 'wash-blackhead', name: 'Cleanser for blackheads, pores and sunscreen', short: 'Cleanser · pores', badge: 'Cleanser guide', status: 'ok', kind: 'wash', cat: 'pore',
    act: 'cleanser-pore',
    shopIds: ['cleansing-oil', 'cleanser-acne'],
    ing: 'Cleansing oil + a low-pH second foam',
    ingNote: "Cleansing oil melts sunscreen and makeup, the low-pH foam finishes",
    prod: 'Anua Heartleaf Pore Control Cleansing Oil', dose: 'Once at night',
    how: ['2–3 pumps of oil on dry hands, emulsify 30 seconds', 'A 10-second second cleanse is enough'],
    bans: ['Oils high in mineral oil', 'Pore strips and physical scrubs'],
    why: 'Pore-clogging oils end up adding congestion',
    tip: 'On days without sunscreen, a foam cleanser alone is fine.',
    am: [], pm: []
  },
  {
    id: 'wash-body', name: 'Cleanser for body and scalp', short: 'Cleanser · body', badge: 'Cleanser guide', status: 'ok', kind: 'wash', cat: 'body',
    act: 'cleanser-body',
    shopIds: ['body-wash', 'acid-shampoo'],
    ing: 'Low-pH body wash · scalp shampoo',
    ingNote: "A low-pH body wash for the body, shampoo for the scalp — separate steps",
    prod: 'CeraVe SA Body Wash for Rough & Bumpy Skin', dose: 'Once a day',
    how: ['Body: lather in your hands, 30 seconds', 'Scalp: leave the lather 2–3 minutes, then rinse'],
    bans: ['Coarse scrub mitts and shower puffs', 'Leaving conditioner on the scalp'],
    why: 'Rubbing makes the skin around the follicles redder',
    tip: 'Dry off right after washing and moisturize within 3 minutes.',
    am: [], pm: []
  },
  {
    id: 'eye-mgd', name: 'Gritty morning and night dry eye (warm compress)', short: 'Gritty eyes', badge: 'Eye care guide', status: 'sensitive', kind: 'eye', cat: 'eye',
    act: 'eyecare',
    shopIds: ['eye-warm-mask', 'eye-lid-cleanser'],
    ing: 'Warm compress at 40 °C for 10–15 minutes',
    ingNote: "A warm compress melts thickened oil and restores the tear film oil layer",
    diff: 'Here the meibomian glands do not supply enough oil, so tears evaporate fast. That is a different cause from aqueous-deficient dry eye.',
    device: 'Recommended temperature and time differ by device — stay within the stated range (usually 40–45 °C, 10–15 minutes) and do not use it while falling asleep or pressing on the eye.',
    prod: 'A warm eye compress + eyelid cleanser', prodK: 'Care tool', dose: 'Once or twice a day · morning and night',
    how: ['Compress at 40 °C for 10–15 minutes', 'Afterwards wipe only the lid margin with a cotton swab', 'Keep wind and heating vents off your eyes'],
    bans: ['Rinsing eyelids with tap water', 'Rubbing eyes or very hot compresses'],
    why: 'Without enough oil in the tear film, eyes dry overnight and feel gritty in the morning',
    tip: 'Preservative-free single-use artificial tears are a pharmacy or prescription matter, so no link is attached. If discharge is heavy or vision blurs, an eye doctor comes first.',
    am: [], pm: []
  },
  {
    id: 'eye-lid', name: 'Tired afternoon eyes at screens (eyelid hygiene)', short: 'Tired & crusty', badge: 'Eye care guide', status: 'sensitive', kind: 'eye', cat: 'eye',
    act: 'eyecare',
    shopIds: ['eye-lid-cleanser', 'eye-warm-mask'],
    ing: 'Eyelid hygiene + environment care',
    ingNote: 'Cleaning debris and discharge at the lash line reduces irritation',
    diff: 'Here eyelid hygiene and dry air matter more than the oil layer. It often overlaps with dry eye.',
    device: 'If you also use a warm compress, follow the device\'s stated temperature and time, remove contact lenses first and keep it to 10–15 minutes.',
    prod: 'Eyelid cleansing wipes + a warm compress', prodK: 'Care tool', dose: 'Once a day · evening',
    how: ['Wipe the lash roots with an eyelid cleanser', 'Every 20 minutes look far away and blink fully 5 times', 'Keep indoor humidity at 45–50%'],
    bans: ['Overusing multi-use preserved drops', 'Rubbing eyes or washing with tap water'],
    why: 'Debris on the lids and dry indoor air both add to the fatigue',
    tip: 'Preservative-free single-use artificial tears are a pharmacy or prescription matter, so no link is attached. If redness or discharge lasts more than 2 weeks, see an eye doctor.',
    am: [], pm: []
  },
  {
    id: 'eye-wrinkle', name: 'Fine lines & dark circles (eye cream)', short: 'Eye lines & circles', badge: 'Eye care guide', status: 'ok', cat: 'eye',
    caution: 'Do not use while pregnant or breastfeeding · sensitive eye area: small amounts 1–2 nights a week',
    shopHead: 'Caffeine · retinal eye cream',
    act: 'retinal',
    acts: ['retinal'],
    shopIds: ['eye-caffeine-cream', 'eye-retinal-cream'],
    ing: 'Caffeine · niacinamide + low-dose retinal',
    ingNote: "Caffeine for puffiness and shadow, retinal for fine lines and firmness",
    alt: 'Morning takes the caffeine cream for puffiness and tone; evening takes the retinal cream for fine lines — a pair split by time of day.',
    prod: 'Caffeine eye cream (morning) + retinal eye cream (evening)', dose: 'One in the morning, one at night',
    how: ['Tap a grain-of-rice amount along the orbital bone', 'Retinal cream at night only, sunscreen next morning'],
    bans: ['Putting it on the eyelid or in the eye', 'Using the retinal cream in daytime'],
    why: 'The skin around the eye is about 0.5 mm thin, so too much product just sits and irritates',
    tip: 'If lines deepen or circles darken after a month, see a dermatologist — an eye cream is not a treatment.',
    am: ['Eye cream (caffeine · tap along the bone)'], pm: ['Eye cream (retinal · evening only)']
  },
  /* ---- hydration ingredients (Q2-HD → result) ----
     Same nine ingredients as PART 1 (HYDRATION). Description, skin type, pairings and
     cautions are pulled from HYDRATION by hydId so the card and the reference agree. */
  {
    id: 'hyd-ha', name: 'Hyaluronic acid hydration', short: 'Hyaluronic acid', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'ha', act: 'ha',
    shopIds: ['ha-serum'],
    ing: 'Hyaluronic acid', ingNote: "Pulls water to itself and fills the tightness under the surface",
    prod: 'The Ordinary Hyaluronic Acid 2% + B5 or Torriden Dive-In', dose: '2–3 drops after cleansing',
    how: ['Spread thin while the skin is still damp', 'Seal with a cream on top to hold the water in'],
    bans: ['HA with nothing on top', 'Applying only once a day in dry indoor air'],
    tip: 'Always seal it with a moisturizer. If it dries down, skin feels tighter, not softer.',
    am: ['HA serum', 'Moisturizer'], pm: ['HA serum', 'Moisturizer']
  },
  {
    id: 'hyd-glycerin', name: 'Glycerin basic moisture', short: 'Glycerin', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'glycerin', act: 'glycerin',
    shopIds: ['glycerin-serum'],
    ing: 'Glycerin', ingNote: "The classic humectant, drawing water from the air and deeper skin",
    prod: 'A glycerin-based hydrating serum or lotion', dose: 'Twice a day, thin',
    how: ['Apply to damp skin right after showering', 'Build it up in two thin layers'],
    bans: ['High-strength glycerin on its own', 'Washing with hot water and applying right away'],
    tip: 'In dry winter air, add a cream layer on top.',
    am: ['Hydrating serum', 'Moisturizer'], pm: ['Moisturizer']
  },
  {
    id: 'hyd-panthenol', name: 'Panthenol barrier calming', short: 'Panthenol', badge: 'Hydration ingredient', status: 'sensitive', kind: 'hyd', cat: 'dry',
    hydId: 'panthenol', act: 'barrier',
    shopIds: ['panthenol'],
    ing: 'Panthenol', ingNote: "Turns into vitamin B5 in the skin to soothe and hold moisture",
    prod: 'La Roche-Posay Cicaplast Baume B5+', dose: 'Twice a day, thin',
    how: ['Spread thin over stinging or red areas', 'Add another layer once it sinks in'],
    bans: ['Pairing with fragranced products', 'Exfoliating while it stings'],
    tip: 'Skip fragranced products, and rinse with lukewarm water if it stings.',
    am: ['Panthenol cream'], pm: ['Panthenol cream']
  },
  {
    id: 'hyd-betaglucan', name: 'Beta-glucan moisture and calming', short: 'Beta-glucan', badge: 'Hydration ingredient', status: 'sensitive', kind: 'hyd', cat: 'dry',
    hydId: 'betaglucan', act: 'betaglucan',
    shopIds: ['betaglucan'],
    ing: 'Beta-glucan', ingNote: "An oat and yeast polysaccharide that holds water and calms",
    prod: 'A beta-glucan hydrating serum', dose: 'Twice a day',
    how: ['Apply thin over red areas first', 'Cover with a moisturizer on top'],
    bans: ['Exfoliating while relying on calming alone', 'Starting two new products in the same week'],
    tip: 'If redness spreads for more than 3 days, get it looked at first.',
    am: ['Hydrating serum', 'Moisturizer'], pm: ['Hydrating serum', 'Moisturizer']
  },
  {
    id: 'hyd-urea', name: 'Urea for texture and moisture', short: 'Urea', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'urea', act: 'urea',
    shopIds: ['urea-lotion'],
    ing: 'Urea', ingNote: "Skin's own moisturizing factor: hydrates low, softens keratin high",
    prod: 'Eucerin Roughness Relief 10% urea lotion', dose: 'Twice a day · arms and legs',
    how: ['Keep 10% products on arms and legs', 'Apply generously within 3 minutes of showering'],
    bans: ['Applying 10–20% urea on the face', 'Pulling cracked skin open'],
    tip: 'On the face use 5% or less; if very flaky, add one more layer at night.',
    am: ['Body lotion'], pm: ['Urea lotion']
  },
  {
    id: 'hyd-sodiumpca', name: 'Sodium PCA water retention', short: 'Sodium PCA', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'sodiumpca', act: 'sodiumpca',
    shopIds: ['sodium-pca'],
    ing: 'Sodium PCA', ingNote: "Part of skin's own NMF, keeping water in the stratum corneum",
    prod: 'Cetaphil Daily Hydrating Lotion', dose: 'Twice a day',
    how: ['Spread thin after cleansing, before it dries', 'Use less on a shiny T-zone'],
    bans: ['Wiping first with an alcohol toner', 'Sunscreen with no moisturizer underneath'],
    tip: 'For shiny-outside, dry-inside skin, hydrating lotion first and cream only on the cheeks.',
    am: ['Hydrating lotion', 'Moisturizer'], pm: ['Hydrating lotion', 'Moisturizer']
  },
  {
    id: 'hyd-trehalose', name: 'Trehalose water retention', short: 'Trehalose', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'trehalose', act: 'trehalose',
    shopIds: ['trehalose'],
    ing: 'Trehalose', ingNote: "A sugar humectant that slows water from evaporating",
    prod: 'A trehalose hydrating ampoule', dose: 'Twice a day',
    how: ['2–3 drops on dry skin and spread', 'Cover with a cream right away'],
    bans: ['Ampoule with nothing on top', 'Sitting in front of a heater afterwards'],
    tip: 'In dry indoor air, always follow the ampoule with a cream.',
    am: ['Hydrating ampoule', 'Moisturizer'], pm: ['Hydrating ampoule', 'Moisturizer']
  },
  {
    id: 'hyd-propanediol', name: 'Propanediol light moisture', short: 'Propanediol', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'propanediol', act: 'propanediol',
    shopIds: ['propanediol'],
    ing: 'Propanediol', ingNote: "A humectant and solvent that helps ingredients spread and sink in",
    prod: 'A propanediol-based moisturizing cream', dose: 'Twice a day',
    how: ['Spread thin and light', 'Start on the cheeks if it feels sticky'],
    bans: ['Skipping moisture because you dislike stickiness', 'Layering several products at once'],
    tip: 'If you dislike the stickiness, keep the cream thin and on the cheeks only.',
    am: ['Moisturizing cream'], pm: ['Moisturizing cream']
  },
  {
    id: 'hyd-butyleneglycol', name: 'Butylene glycol toner', short: 'Butylene glycol', badge: 'Hydration ingredient', status: 'ok', kind: 'hyd', cat: 'dry',
    hydId: 'butyleneglycol', act: 'butyleneglycol',
    shopIds: ['butylene-glycol'],
    ing: 'Butylene glycol', ingNote: "Gives a dewy feel and dissolves and disperses the other ingredients",
    prod: 'Round Lab 1025 Dokdo Toner', dose: 'Twice a day',
    how: ['Press the toner in with your palms after cleansing', 'Cover with a moisturizer once absorbed'],
    bans: ['Toner with no moisturizer after', 'Rubbing it off with a cotton pad'],
    tip: 'To smooth texture, press it in with your hands instead of wiping.',
    am: ['Toner', 'Moisturizer'], pm: ['Toner', 'Moisturizer']
  },

  /* ---- barrier and oil-protection ingredients (Q2-BR → result) ----
     Same nine as PART 2 (BARRIER). */
  {
    id: 'barrier-ceramide', name: 'Ceramide barrier repair', short: 'Ceramide', badge: 'Barrier ingredient', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'ceramide', act: 'barrier',
    shopIds: ['ceramide'],
    ing: 'Ceramide', ingNote: "Fills the lipids of the stratum corneum to rebuild a broken barrier",
    prod: 'CeraVe Moisturizing Cream or Illiyoon Ceramide Ato Concentrate', dose: 'Twice a day · within 3 minutes of washing',
    how: ['Spread thin within 3 minutes of washing', 'Add another layer on dry areas'],
    bans: ['Layering it over exfoliation on the same day', 'Pairing with strongly fragranced products'],
    tip: 'When the barrier is broken, stop retinol and exfoliation first.',
    am: ['Ceramide cream'], pm: ['Ceramide cream']
  },
  {
    id: 'barrier-cholesterol', name: 'Cholesterol lipid balance', short: 'Cholesterol', badge: 'Barrier ingredient', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'cholesterol', act: 'barrier',
    shopIds: ['cholesterol'],
    ing: 'Cholesterol', ingNote: "The third barrier lipid, supporting the protective film",
    prod: 'A ceramide, cholesterol and fatty acid lipid serum', dose: 'Twice a day · before cream',
    how: ['Layer a thin amount with a ceramide product', '2–3 drops before the cream step'],
    bans: ['Lipid serum with the cream skipped', 'Stacking several lipid products at once'],
    tip: 'The classic balance is ceramides, cholesterol and fatty acids at roughly 3:1:1.',
    am: ['Lipid serum', 'Moisturizer'], pm: ['Lipid serum', 'Moisturizer']
  },
  {
    id: 'barrier-fattyacids', name: 'Fatty acids for soft texture', short: 'Fatty acids', badge: 'Barrier ingredient', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'fattyacids', act: 'barrier',
    shopIds: ['fatty-acids'],
    ing: 'Fatty acids (linoleic acid)', ingNote: "Builds the lipid structure and softens rough texture",
    prod: 'A rosehip or linoleic-rich facial oil', dose: '2–3 drops at night',
    how: ['Mix 1–2 drops into the cream', 'A thin layer only on rough cheeks and around the mouth'],
    bans: ['Pouring oil generously over the whole face', 'Using oil opened more than 6 months ago'],
    tip: 'Use oil within 6 months of opening and throw it out if it smells rancid.',
    am: ['Moisturizer'], pm: ['1 drop oil + cream']
  },
  {
    id: 'barrier-squalane', name: 'Squalane light oil film', short: 'Squalane', badge: 'Barrier ingredient', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'squalane', act: 'barrier',
    shopIds: ['squalane'],
    ing: 'Squalane', ingNote: "A light oil film close to skin's own oil, with little stick",
    prod: 'The Ordinary 100% Plant-Derived Squalane', dose: 'Twice a day',
    how: ['Spread thin after a hydrating serum', 'Skip the T-zone if it looks shiny'],
    bans: ['Skipping oil because you dislike stickiness', 'Layering several oils'],
    tip: 'A thin layer over a hydrating serum gives an oil film without stickiness.',
    am: ['Hydrating serum', 'Squalane'], pm: ['Hydrating serum', 'Squalane', 'Moisturizer']
  },
  {
    id: 'barrier-shea', name: 'Shea butter seal for very dry skin', short: 'Shea butter', badge: 'Barrier ingredient', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'shea', act: 'barrier',
    shopIds: ['shea-butter'],
    ing: 'Shea butter', ingNote: "A rich plant butter that seals very dry skin",
    prod: 'The Body Shop Shea Body Butter', dose: 'Twice a day · arms and legs',
    how: ['Apply generously within 3 minutes of showering', 'On the face use only what is left on your fingers'],
    bans: ['A thick layer on the face overnight', 'Generous amounts on back acne'],
    tip: 'On the face use a small amount on the cheeks; arms and legs can take plenty.',
    am: ['Body lotion'], pm: ['Shea body butter']
  },
  {
    id: 'barrier-phytosphingosine', name: 'Phytosphingosine barrier care', short: 'Phytosphingosine', badge: 'Barrier ingredient', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'phytosphingosine', act: 'barrier',
    shopIds: ['phytosphingosine'],
    ing: 'Phytosphingosine', ingNote: "A lipid the skin turns into ceramides, supporting barrier and condition",
    prod: 'A low-pH barrier cream with phytosphingosine', dose: 'Twice a day',
    how: ['Spread thin before the skin dries', 'Start on the sensitive cheeks'],
    bans: ['Exfoliating while it stings', 'Starting two new products in the same week'],
    tip: 'If redness spreads for more than 3 days, get it looked at first.',
    am: ['Barrier cream'], pm: ['Barrier cream']
  },
  {
    id: 'barrier-petrolatum', name: 'Petrolatum occlusive seal', short: 'Petrolatum', badge: 'Barrier ingredient', status: 'sensitive', kind: 'bar', cat: 'dry',
    barId: 'petrolatum', act: 'occlusive',
    shopIds: ['vaseline'],
    ing: 'Petrolatum (Vaseline)', ingNote: "The strongest occlusive seal, blocking water loss",
    prod: 'Vaseline Healing Jelly', dose: 'Twice a day on cracked areas',
    how: ['A thin layer over the moisturizer', 'Thicker on cracked areas'],
    bans: ['A thick layer over the whole face', 'Covering a pimple or breakout with it'],
    tip: 'Thin over the whole face, thicker only on cracks.',
    am: ['Moisturizer'], pm: ['Moisturizer', 'Vaseline']
  },
  {
    id: 'barrier-mineraloil', name: 'Mineral oil mild film', short: 'Mineral oil', badge: 'Barrier ingredient', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'mineraloil', act: 'occlusive',
    shopIds: ['mineral-oil'],
    ing: 'Mineral oil', ingNote: "A stable, gentle oil film that slows water loss",
    prod: 'Johnson\'s Baby Oil (fragrance-free if you prefer)', dose: 'Once or twice a day',
    how: ['Spread with your palms over damp skin', 'Start on dry areas after showering'],
    bans: ['A heavy layer on the face', 'Strongly fragranced oil on a sensitive face'],
    tip: 'If the fragrance bothers you, switch to a fragrance-free baby oil.',
    am: ['Body lotion'], pm: ['Baby oil']
  },
  {
    id: 'barrier-dimethicone', name: 'Dimethicone smooth film', short: 'Dimethicone', badge: 'Barrier ingredient', status: 'ok', kind: 'bar', cat: 'dry',
    barId: 'dimethicone', act: 'barrier',
    shopIds: ['dimethicone'],
    ing: 'Dimethicone', ingNote: "A smooth silicone film for spread and a softer skin texture",
    prod: 'Cetaphil Moisturizing Cream', dose: 'Twice a day',
    how: ['Spread thin and let it absorb after cleansing', 'Before makeup, follow the direction of the skin'],
    bans: ['Layering acids over silicone products', 'Leaving it on more than a day without washing'],
    tip: 'Keep the silicone layer thin and wash it off cleanly with lukewarm water at night.',
    am: ['Moisturizer'], pm: ['Moisturizer']
  },

  /* ---- brightening ingredients (Q2-BRI → result) ----
     Same nine as PART 3 (BRIGHT). */
  {
    id: 'bright-vitaminc', name: 'Vitamin C antioxidant brightening', short: 'Vitamin C', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'vitaminc', act: 'vitaminc',
    shopIds: ['vitaminc'],
    ing: 'Vitamin C', ingNote: "An antioxidant that supports brightening — sunscreen is the main protection",
    prod: 'COSRX The Vitamin C 23 Serum or Timeless 20% C + E Ferulic', dose: 'Morning · 2–3 drops',
    how: ['2–3 drops on dry skin after cleansing', 'Always cover with sunscreen afterwards'],
    bans: ['Layering exfoliation over vitamin C', 'Using a bottle left out in the light'],
    tip: 'UV protection is the basic care. Vitamin C is antioxidant support, so keep sunscreen on top.',
    am: ['Vitamin C serum', 'Moisturizer'], pm: ['Moisturizer']
  },
  {
    id: 'bright-niacinamide', name: 'Niacinamide for spots and oil', short: 'Niacinamide', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'niacinamide', act: 'niacinamide',
    shopIds: ['niacinamide'],
    ing: 'Niacinamide', ingNote: "Blocks melanin transfer and handles oil and barrier too",
    prod: 'The Ordinary Niacinamide 10% + Zinc 1%', dose: 'Twice a day',
    how: ['Spread thin over cheeks and forehead', 'Start with a small amount once a day'],
    bans: ['Stacking several high-strength products', 'Exfoliating while it stings'],
    tip: 'Most of the evidence is at 2–5%. Higher strengths such as 10–20% can sting, so start with a small amount once a day.',
    am: ['Niacinamide serum', 'Moisturizer'], pm: ['Niacinamide serum', 'Moisturizer']
  },
  {
    id: 'bright-arbutin', name: 'Alpha-arbutin for spots', short: 'Alpha-arbutin', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'arbutin', act: 'arbutin', acts: ['arbutin'],
    shopIds: ['alpha-arbutin'],
    ing: 'Alpha-arbutin', ingNote: "Inhibits tyrosinase to fade spots and melasma",
    prod: 'COSRX Alpha-Arbutin 2 Discoloration Care Serum', dose: 'Twice a day · spots only',
    how: ['A thin layer on spots and melasma', 'Finish with sunscreen during the day'],
    bans: ['Rubbing the spot area', 'Skipping sunscreen during the day'],
    tip: 'Pigment comes back with UV exposure. Sunscreen is half the job.',
    am: ['Arbutin serum', 'Moisturizer'], pm: ['Arbutin serum', 'Moisturizer']
  },
  {
    id: 'bright-tranexamic', name: 'Tranexamic acid for melasma and marks', short: 'Tranexamic acid', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'tranexamic', act: 'tranexamic', acts: ['tranexamic'],
    shopIds: ['tranexamic'],
    ing: 'Tranexamic acid', ingNote: "Supports the pigment pathway so melasma and dark marks look more even",
    prod: 'A 5% tranexamic acid serum', dose: 'Twice a day',
    how: ['Spread thin over melasma and marks', 'Use less if there is redness'],
    bans: ['Layering it over irritated skin', 'Ampoule with no moisturizer after'],
    tip: 'Melasma needs at least 8 weeks of steady use to show a change.',
    am: ['Toning ampoule', 'Moisturizer'], pm: ['Toning ampoule', 'Moisturizer']
  },
  {
    id: 'bright-azelaic', name: 'Azelaic acid for acne marks', short: 'Azelaic acid', badge: 'Brightening ingredient', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'azelaic', act: 'azelaic',
    shopIds: ['azelaic'],
    ing: 'Azelaic acid', ingNote: "Evens shedding and cares for the tone of acne red marks",
    prod: 'The Ordinary Azelaic Acid 10% or Paula\'s Choice 10%', dose: 'Once or twice a day',
    how: ['A thin layer on the marks only', 'Start every other day'],
    bans: ['Increasing the amount when it stings', 'Layering with AHA or BHA on the same day'],
    tip: 'If it stings, moisturize first and apply it thin on top.',
    am: ['Moisturizer'], pm: ['Azelaic acid cream', 'Moisturizer']
  },
  {
    id: 'bright-kojic', name: 'Kojic acid for overall tone', short: 'Kojic acid', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'kojic', act: 'kojic', acts: ['kojic'],
    shopIds: ['kojic-acid'],
    ing: 'Kojic acid', ingNote: "Inhibits the melanin enzyme to lift dull tone",
    prod: 'A kojic acid and niacinamide tone serum', dose: 'Once or twice a day',
    how: ['Spread thin over dull cheeks and forehead', 'Add sunscreen on top during the day'],
    bans: ['Using it as usual on a sensitive day', 'Layering with exfoliation on the same day'],
    tip: 'For sensitive skin, start once a day.',
    am: ['Tone serum', 'Moisturizer'], pm: ['Tone serum', 'Moisturizer']
  },
  {
    id: 'bright-glutathione', name: 'Glutathione tone care', short: 'Glutathione', badge: 'Brightening ingredient', status: 'ok', kind: 'bri', cat: 'mark',
    briId: 'glutathione', act: 'glutathione', acts: ['glutathione'],
    shopIds: ['glutathione'],
    ing: 'Glutathione', ingNote: "A body antioxidant that defends against oxidative stress",
    prod: 'A glutathione and vitamin C ampoule', dose: 'Twice a day',
    how: ['Spread thin over the whole face after cleansing', 'Cover with a moisturizer'],
    bans: ['Ampoule with no moisturizer after', 'Staying up late and relying on antioxidants'],
    tip: 'Sleep and sun protection have to come with it for tone to look clearer.',
    am: ['Glutathione ampoule', 'Moisturizer'], pm: ['Glutathione ampoule', 'Moisturizer']
  },
  {
    id: 'bright-bisabolol', name: 'Alpha-bisabolol calming tone care', short: 'Bisabolol', badge: 'Brightening ingredient', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'bisabolol', act: 'soothing',
    shopIds: [],
    ing: 'Alpha-bisabolol', ingNote: "Chamomile-derived calming for sensitive, uneven tone",
    prod: 'A calming cream with bisabolol in the formula', dose: 'Twice a day',
    how: ['Spread thin over sensitive areas', 'Only one new product every 3 days'],
    bans: ['Pairing with strongly fragranced products', 'Exfoliating while it stings'],
    tip: 'Bisabolol is often sold as a raw material — pick a calming cream that lists it in the ingredients.',
    am: ['Calming cream'], pm: ['Calming cream']
  },
  {
    id: 'bright-butylresorcinol', name: '4-Butylresorcinol for stubborn pigment', short: '4-Butylresorcinol', badge: 'Brightening ingredient', status: 'sensitive', kind: 'bri', cat: 'mark',
    briId: 'butylresorcinol', act: 'butylresorcinol', acts: ['butylresorcinol'],
    shopIds: [],
    ing: '4-Butylresorcinol', ingNote: "A potent enzyme inhibitor for stubborn pigment and melasma",
    prod: 'A pigmentation-care cream with 4-butylresorcinol', dose: 'Once a day · spot only',
    how: ['A small amount only on deep spots', 'Stop right away if it irritates'],
    bans: ['Spreading over the whole face', 'Layering with other brightening products'],
    tip: 'This is for localized pigment. If it irritates, get it looked at first.',
    am: ['Moisturizer'], pm: ['Pigment cream', 'Moisturizer']
  },
  /* ---- wrinkle and firmness ingredients (Q2-WR → result) ----
     Same eight as PART 4 (WRINKLE). */
  {
    id: 'wr-retinol', name: 'Retinol for lines and turnover', short: 'Retinol', badge: 'Firmness ingredient', status: 'sensitive', kind: 'wr', cat: 'wrinkle',
    caution: 'Do not use while pregnant or breastfeeding · sensitive skin: start with a small amount 1–2 nights a week',
    wrId: 'retinol', act: 'bakuchiol',
    shopIds: ['retinol'],
    ing: 'Retinol', ingNote: "A vitamin A derivative that speeds turnover, softening lines and texture",
    prod: 'The Ordinary Retinol 0.3% Emulsion or Differin Gel (adapalene)', dose: 'Night · 2–3 times a week',
    how: ['Apply a thin moisturizer first after cleansing', 'A pea-sized amount on top, spread thin'],
    bans: ['Layering with AHA or BHA on the same day', 'Daytime use before going out'],
    tip: 'If it stings or peels, rest a week and restart at twice a week.',
    am: ['Moisturizer'], pm: ['Retinol serum', 'Moisturizer']
  },
  {
    id: 'wr-retinal', name: 'Retinal for faster line care', short: 'Retinal', badge: 'Firmness ingredient', status: 'sensitive', kind: 'wr', cat: 'wrinkle',
    caution: 'Do not use while pregnant or breastfeeding · sensitive skin: start with a small amount 1–2 nights a week',
    wrId: 'retinal', act: 'bakuchiol',
    shopIds: ['retinal'],
    ing: 'Retinal', ingNote: "A retinoid with a short conversion step — effect and irritation depend on strength and formula",
    prod: 'A 0.05% retinal serum', dose: 'Night · 1–2 times a week',
    how: ['Apply a small amount once the skin is fully dry', 'Cover with a thick moisturizer'],
    bans: ['Using it every day from the start', 'Using it on the same day as exfoliation'],
    tip: 'The conversion step is shorter, but irritation can come on quickly — start with small amounts 1–2 times a week.',
    am: ['Moisturizer'], pm: ['Retinal serum', 'Moisturizer']
  },
  {
    id: 'wr-retinylp', name: 'Retinyl palmitate starter care', short: 'Retinyl palmitate', badge: 'Firmness ingredient', status: 'ok', kind: 'wr', cat: 'wrinkle',
    caution: 'Do not use while pregnant or breastfeeding · sensitive skin: start with a small amount 1–2 nights a week',
    wrId: 'retinylp', act: 'bakuchiol',
    shopIds: [],
    ing: 'Retinyl palmitate', ingNote: "A mild vitamin A ester — the evidence for wrinkle improvement is limited",
    prod: 'An anti-aging cream with retinyl palmitate in the formula', dose: 'As the label says (usually once or twice a day)',
    how: ['Spread thin over the whole face', 'One more layer around eyes and mouth'],
    bans: ['Stacking with a high-strength retinol', 'Daytime use without sunscreen'],
    tip: 'Retinyl palmitate is also sold as a raw material — pick a cream that lists it in the ingredients, and see it as gentle support rather than a wrinkle treatment.',
    am: ['Anti-aging cream'], pm: ['Anti-aging cream']
  },
  {
    id: 'wr-peptide', name: 'Peptide firmness care', short: 'Peptide', badge: 'Firmness ingredient', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'peptide', act: 'peptide', acts: ['peptide'],
    shopIds: ['peptide'],
    ing: 'Peptide', ingNote: "Amino acid fragments that support firmness and skin condition",
    prod: 'COSRX The 6 Peptide Skin Booster Serum', dose: 'Twice a day · 3–4 drops',
    how: ['3–4 drops over the whole face after cleansing', 'One more layer on cheeks and smile lines'],
    bans: ['Serum with no moisturizer after', 'Stacking several peptide products'],
    tip: 'Peptides need consistency — keep going for 8 weeks.',
    am: ['Peptide serum', 'Moisturizer'], pm: ['Peptide serum', 'Moisturizer']
  },
  {
    id: 'wr-adenosine', name: 'Adenosine wrinkle care', short: 'Adenosine', badge: 'Firmness ingredient', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'adenosine', act: 'adenosine', acts: ['adenosine'],
    shopIds: ['adenosine'],
    ing: 'Adenosine', ingNote: "A signalling ingredient Korea lists for wrinkle care",
    prod: 'An adenosine and vitamin C ampoule serum', dose: 'Once or twice a day',
    how: ['Spread thin over eye and mouth lines', 'Cover with a moisturizer'],
    bans: ['Confusing it with products that carry no functional claim', 'Layering with exfoliation on the same day'],
    tip: 'Adenosine is a recognized wrinkle-care functional ingredient in Korea, where most of this evidence comes from.',
    am: ['Adenosine serum', 'Moisturizer'], pm: ['Adenosine serum', 'Moisturizer']
  },
  {
    id: 'wr-bakuchiol', name: 'Bakuchiol gentle firmness care', short: 'Bakuchiol', badge: 'Firmness ingredient', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'bakuchiol', act: 'bakuchiol',
    shopIds: ['bakuchiol'],
    ing: 'Bakuchiol', ingNote: "A plant retinol alternative, gentle on firmness and texture",
    prod: 'A 5% bakuchiol ampoule', dose: 'Night · once a day',
    how: ['Spread thin over the whole face after cleansing', 'Cover with a moisturizer once absorbed'],
    bans: ['Using it with retinol on the same day', 'Layering with AHA or BHA'],
    tip: 'If retinol stung, start with bakuchiol instead.',
    am: ['Moisturizer'], pm: ['Bakuchiol ampoule', 'Moisturizer']
  },
  {
    id: 'wr-vitamine', name: 'Vitamin E antioxidant protection', short: 'Vitamin E', badge: 'Firmness ingredient', status: 'ok', kind: 'wr', cat: 'wrinkle',
    wrId: 'vitamine', act: 'vitamine', acts: ['vitamine'],
    shopIds: ['vitamin-e'],
    ing: 'Vitamin E', ingNote: "An oil-soluble antioxidant that limits lipid oxidation",
    prod: 'A tocopherol vitamin E ampoule', dose: 'Once or twice a day · a small amount',
    how: ['1–2 drops on dry cheeks and around the mouth', 'Layer it after a vitamin C serum'],
    bans: ['A thick layer of oil over the whole face', 'Generous amounts on breakout areas'],
    tip: 'It is oil-soluble, so keep it to a small amount at the last step.',
    am: ['Vitamin C serum', 'Moisturizer'], pm: ['Vitamin E oil', 'Moisturizer']
  },
  {
    id: 'wr-ferulic', name: 'Ferulic acid antioxidant synergy', short: 'Ferulic acid', badge: 'Firmness ingredient', status: 'sensitive', kind: 'wr', cat: 'wrinkle',
    wrId: 'ferulic', act: 'vitaminc',
    shopIds: ['ferulic'],
    ing: 'Ferulic acid', ingNote: "A plant antioxidant that keeps vitamins C and E working longer",
    prod: 'Timeless 20% Vitamin C + E Ferulic or a C-E-ferulic ampoule', dose: 'Morning · 2–3 drops',
    how: ['2–3 drops on dry skin after cleansing', 'Cover with sunscreen afterwards'],
    bans: ['Layering with exfoliation on the same day', 'Using an ampoule left out in the light'],
    tip: 'Ferulic acid keeps antioxidant activity going longer when paired with vitamins C and E.',
    am: ['Ferulic ampoule', 'Moisturizer'], pm: ['Moisturizer']
  },

  /* ---- exfoliating and pore ingredients (Q2-EX → result) ---- */
  {
    id: 'ex-salicylic', name: 'Salicylic acid for pore oil', short: 'Salicylic acid', badge: 'Exfoliating ingredient', status: 'sensitive', kind: 'ex', cat: 'pore',
    exId: 'salicylic', act: 'bha',
    shopIds: ['bha'],
    ing: 'Salicylic acid', ingNote: "An oil-soluble BHA that clears oil and blackheads inside pores",
    prod: 'Paula\'s Choice Skin Perfecting 2% BHA Liquid', dose: 'Evening · 2–3 times a week',
    how: ['Soak a cotton pad and wipe the T-zone only', 'Cover with a moisturizer once absorbed'],
    bans: ['Wiping the whole face every day', 'Daytime use without sunscreen'],
    tip: 'BHA at night, 2–3 times a week to start. Sunscreen the next day is a must.',
    am: ['Moisturizer'], pm: ['BHA toner', 'Moisturizer']
  },
  {
    id: 'ex-glycolic', name: 'Glycolic acid for texture', short: 'Glycolic acid', badge: 'Exfoliating ingredient', status: 'sensitive', kind: 'ex', cat: 'pore',
    exId: 'glycolic', act: 'aha',
    shopIds: ['aha-toner'],
    ing: 'Glycolic acid', ingNote: "A small water-soluble AHA that clears buildup fast",
    prod: 'The Ordinary Glycolic Acid 7% Exfoliating Toner', dose: 'Night · twice a week',
    how: ['Sweep a thin layer with a cotton pad after cleansing at night', 'Sunscreen generously the next morning'],
    bans: ['Using it with retinol or bakuchiol on the same day', 'Peeling flakes off by hand'],
    tip: 'The molecule is small and acts fast. Do not go beyond twice a week.',
    am: ['Moisturizer', 'Sunscreen'], pm: ['AHA toner', 'Moisturizer']
  },
  {
    id: 'ex-lactic', name: 'Lactic acid hydrating exfoliation', short: 'Lactic acid', badge: 'Exfoliating ingredient', status: 'ok', kind: 'ex', cat: 'pore',
    exId: 'lactic', act: 'aha',
    shopIds: ['lactic'],
    ing: 'Lactic acid', ingNote: "A hydrating AHA that smooths gently",
    prod: 'The Ordinary Lactic Acid 5% + HA', dose: 'Night · 2–3 times a week',
    how: ['2–3 drops on cheeks and forehead at night', 'A thick moisturizer on top'],
    bans: ['Using it as usual on a very dry day', 'Stacking another AHA the same day'],
    tip: 'It hydrates as it exfoliates, so it suits dry skin well.',
    am: ['Moisturizer'], pm: ['Lactic serum', 'Moisturizer']
  },
  {
    id: 'ex-mandelic', name: 'Mandelic acid slow exfoliation', short: 'Mandelic acid', badge: 'Exfoliating ingredient', status: 'ok', kind: 'ex', cat: 'pore',
    exId: 'mandelic', act: 'aha',
    shopIds: ['mandelic'],
    ing: 'Mandelic acid', ingNote: "A large AHA that exfoliates slowly and mildly",
    prod: 'The Ordinary Mandelic Acid 10% + HA', dose: 'Night · 1–2 times a week',
    how: ['Spread a thin layer at night', 'Start once a week'],
    bans: ['Using it every day', 'Stacking it with other AHA or BHA products on the same day'],
    tip: 'The molecule is large and acts slowly — start once a week and build up.',
    am: ['Moisturizer'], pm: ['Mandelic serum', 'Moisturizer']
  },
  {
    id: 'ex-pha', name: 'PHA gentle exfoliation', short: 'PHA', badge: 'Exfoliating ingredient', status: 'ok', kind: 'ex', cat: 'pore',
    exId: 'pha', act: 'pha',
    shopIds: ['pha-toner'],
    ing: 'PHA', ingNote: "Hydrating exfoliation, an AHA alternative for sensitive skin",
    prod: 'A gluconolactone PHA toner', dose: 'Once or twice a day',
    how: ['Sweep a cotton pad along the texture after cleansing', 'Cover with a moisturizer once absorbed'],
    bans: ['Stacking with AHA or BHA on the same day', 'Increasing the amount when it stings'],
    tip: 'If AHA stung, start with PHA.',
    am: ['PHA toner', 'Moisturizer'], pm: ['PHA toner', 'Moisturizer']
  },
  {
    id: 'ex-lha', name: 'LHA around the pores', short: 'LHA', badge: 'Exfoliating ingredient', status: 'sensitive', kind: 'ex', cat: 'pore',
    exId: 'lha', act: 'bha',
    shopIds: ['lha-pad'],
    ing: 'LHA', ingNote: "An oil-soluble acid from salicylic that clears buildup around pores",
    prod: 'LHA pore pads (Abib or similar)', dose: 'Evening · 2–3 times a week',
    how: ['Swipe gently over the nose and T-zone with the pad', 'Press instead of rubbing'],
    bans: ['Rubbing the whole cheek area', 'Stacking with other exfoliating products on the same day'],
    tip: 'LHA is in the salicylic family, so do not stack it with BHA on the same day.',
    am: ['Moisturizer'], pm: ['LHA pad', 'Moisturizer']
  },

  /* ---- soothing ingredients (Q2-SO → result) ---- */
  {
    id: 'so-centella', name: 'Centella calming and barrier', short: 'Centella', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'centella', act: 'soothing',
    shopIds: ['madecassoside'],
    ing: 'Centella asiatica extract', ingNote: "The classic cica soother, helping recovery and the barrier",
    prod: 'SKIN1004 Madagascar Centella Ampoule or a cica cream', dose: 'Twice a day',
    how: ['Spread thin over red areas', 'Keep it in the fridge if it stings'],
    bans: ['Pairing with strongly fragranced products', 'Exfoliating while relying on calming alone'],
    tip: 'If redness spreads for more than 3 days, get it looked at first.',
    am: ['Cica cream'], pm: ['Cica cream']
  },
  {
    id: 'so-madecassoside', name: 'Madecassoside for irritation', short: 'Madecassoside', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'madecassoside', act: 'soothing',
    shopIds: ['madecassoside'],
    ing: 'Madecassoside', ingNote: "The key cica compound that calms irritation and protects",
    prod: 'A madecassoside cica cream', dose: 'Twice a day',
    how: ['Apply to irritated areas first', 'Cover with a moisturizer on top'],
    bans: ['Starting two new products in the same week', 'Rubbing it in when it stings'],
    tip: 'Check the ingredient list for madecassoside in cica products.',
    am: ['Cica cream'], pm: ['Cica cream']
  },
  {
    id: 'so-asiaticoside', name: 'Asiaticoside recovery care', short: 'Asiaticoside', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'asiaticoside', act: 'soothing',
    shopIds: ['madecassoside'],
    ing: 'Asiaticoside', ingNote: "An active cica component for recovery and skin condition",
    prod: 'A cica (centella) calming cream', dose: 'Twice a day',
    how: ['Spread thin over sensitive areas', 'Add another layer once absorbed'],
    bans: ['Using raw powder directly on the face', 'Exfoliating while the skin is sensitive'],
    tip: 'Asiaticoside is widely sold as a raw material — check the cica cream\'s ingredient list.',
    am: ['Cica cream'], pm: ['Cica cream']
  },
  {
    id: 'so-allantoin', name: 'Allantoin calming and protection', short: 'Allantoin', badge: 'Soothing ingredient', status: 'ok', kind: 'so', cat: 'sensitive',
    soId: 'allantoin', act: 'soothing',
    shopIds: ['allantoin'],
    ing: 'Allantoin', ingNote: "Covers and protects, soothing dryness and irritation",
    prod: 'A barrier calming cream with allantoin', dose: 'Twice a day',
    how: ['Apply over dry, irritated areas', 'Thin layers, several times, on flaky spots'],
    bans: ['A thick layer over an open wound', 'Pairing with fragranced products'],
    tip: 'Allantoin appears in many calming creams and ointments.',
    am: ['Calming cream'], pm: ['Calming cream']
  },
  {
    id: 'so-greentea', name: 'Green tea antioxidant calming', short: 'Green tea', badge: 'Soothing ingredient', status: 'ok', kind: 'so', cat: 'sensitive',
    soId: 'greentea', act: 'soothing',
    shopIds: ['green-tea'],
    ing: 'Green tea extract', ingNote: "Catechin polyphenols that calm, defend and cut oil",
    prod: 'Innisfree Green Tea Seed Hyaluronic Serum', dose: 'Twice a day',
    how: ['Spread thin over the whole face after cleansing', 'Use less on an oily T-zone'],
    bans: ['Using green tea powder directly on the face', 'Squeezing breakouts and relying on calming alone'],
    tip: 'Green tea is good when you want calming and oil control together.',
    am: ['Green tea serum', 'Moisturizer'], pm: ['Green tea serum', 'Moisturizer']
  },
  {
    id: 'so-oatmeal', name: 'Oatmeal for very dry, itchy skin', short: 'Colloidal oatmeal', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'oatmeal', act: 'soothing',
    shopIds: ['oatmeal'],
    ing: 'Colloidal oatmeal', ingNote: "Ground oat that forms a film over very dry, uncomfortable skin",
    prod: 'Aveeno Skin Relief Moisturizing Lotion', dose: '2–3 times a day',
    how: ['A thick layer within 3 minutes of showering', 'Add more on itchy areas'],
    bans: ['Substituting a fragranced lotion', 'Rubbing scratched areas'],
    tip: 'Choose a fragrance-free colloidal oatmeal product.',
    am: ['Oatmeal lotion'], pm: ['Oatmeal lotion']
  },
  {
    id: 'so-aloe', name: 'Aloe vera for heat and water', short: 'Aloe vera', badge: 'Soothing ingredient', status: 'ok', kind: 'so', cat: 'sensitive',
    soId: 'aloe', act: 'soothing',
    shopIds: ['aloe'],
    ing: 'Aloe vera', ingNote: "Polysaccharide water that cools heat and dryness",
    prod: 'A 90%+ aloe soothing gel', dose: 'Whenever needed, thin',
    how: ['Spread thin over hot areas', 'Cover with a moisturizer once absorbed'],
    bans: ['Gel with nothing on top, left to dry', 'Gels with a lot of alcohol'],
    tip: 'Gel only adds water, so always seal it with a cream.',
    am: ['Watery gel', 'Moisturizer'], pm: ['Watery gel', 'Moisturizer']
  },
  {
    id: 'so-licorice', name: 'Licorice root for red tone', short: 'Licorice root', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'licorice', act: 'soothing',
    shopIds: ['licorice'],
    ing: 'Licorice root extract', ingNote: "Calms and limits melanin, easing a red tone",
    prod: 'A licorice and hyaluronic soothing ampoule', dose: 'Twice a day',
    how: ['Spread thin over red cheeks and marks', 'Add sunscreen during the day'],
    bans: ['Layering it over irritated areas', 'Rubbing pigment areas'],
    tip: 'Good when you see red tone and marks together. Sunscreen is half the job.',
    am: ['Licorice ampoule', 'Moisturizer'], pm: ['Licorice ampoule', 'Moisturizer']
  },
  {
    id: 'so-bisabolol', name: 'Bisabolol protection for red skin', short: 'Bisabolol', badge: 'Soothing ingredient', status: 'sensitive', kind: 'so', cat: 'sensitive',
    soId: 'bisabolol', act: 'soothing',
    shopIds: [],
    ing: 'Bisabolol', ingNote: "Chamomile calming that protects red, irritated skin",
    prod: 'A calming cream with bisabolol in the formula', dose: 'Twice a day',
    how: ['Spread thin over red, irritated areas', 'Only one new product every 3 days'],
    bans: ['Pairing with strongly fragranced products', 'Exfoliating while it stings'],
    tip: 'Bisabolol is sold as a raw material — pick a calming cream that lists it.',
    am: ['Calming cream'], pm: ['Calming cream']
  },

  /* ---- antioxidant ingredients (Q2-AO → result) ---- */
  {
    id: 'ao-q10', name: 'Coenzyme Q10 aging defense', short: 'Coenzyme Q10', badge: 'Antioxidant ingredient', status: 'ok', kind: 'ao', cat: 'wrinkle',
    caution: 'If the product contains retinol, do not use it while pregnant or breastfeeding · sensitive skin: small amounts first',
    aoId: 'q10', act: 'q10', acts: ['q10'],
    shopIds: ['coq10'],
    ing: 'Coenzyme Q10', ingNote: "Supports cell energy and fights the oxidative stress that ages skin",
    prod: 'A coenzyme Q10 ampoule serum', dose: 'Once or twice a day',
    how: ['2–3 drops over the whole face after cleansing', 'Cover with a moisturizer'],
    bans: ['Stacking with retinol on the same day', 'Ampoule with nothing on top, left to dry'],
    tip: 'Q10 works well when you want antioxidant and firmness care together.',
    am: ['Q10 serum', 'Moisturizer'], pm: ['Q10 serum', 'Moisturizer']
  },
  {
    id: 'ao-resveratrol', name: 'Resveratrol oxidative defense', short: 'Resveratrol', badge: 'Antioxidant ingredient', status: 'sensitive', kind: 'ao', cat: 'wrinkle',
    aoId: 'resveratrol', act: 'resveratrol', acts: ['resveratrol'],
    shopIds: ['resveratrol'],
    ing: 'Resveratrol', ingNote: "A grape polyphenol that defends against oxidative stress",
    prod: 'The Ordinary Resveratrol 3% + Ferulic Acid 3%', dose: 'Night · 2–3 drops',
    how: ['2–3 drops over the whole face in the evening', 'Cover with a moisturizer'],
    bans: ['Keeping it in a bright spot for months', 'Layering with vitamin C on the same day'],
    tip: 'It is sensitive to light and heat — keep it cool and use within 3 months.',
    am: ['Moisturizer'], pm: ['Resveratrol serum', 'Moisturizer']
  },
  {
    id: 'ao-astaxanthin', name: 'Astaxanthin photoaging defense', short: 'Astaxanthin', badge: 'Antioxidant ingredient', status: 'ok', kind: 'ao', cat: 'wrinkle',
    aoId: 'astaxanthin', act: 'astaxanthin', acts: ['astaxanthin'],
    shopIds: ['astaxanthin'],
    ing: 'Astaxanthin', ingNote: "An antioxidant supporting ingredient — it does not replace sunscreen",
    prod: 'An astaxanthin capsule serum', dose: 'Once or twice a day',
    how: ['2–3 drops in the morning', 'Cover with sunscreen afterwards'],
    bans: ['Relying on astaxanthin instead of sunscreen', 'Getting a heavily colored product on white clothes'],
    tip: 'It is an antioxidant, not a sunscreen. Sunscreen goes on separately.',
    am: ['Astaxanthin serum', 'Moisturizer'], pm: ['Moisturizer']
  },
  {
    id: 'ao-catechin', name: 'Green tea catechin breakout defense', short: 'Green tea catechin', badge: 'Antioxidant ingredient', status: 'ok', kind: 'ao', cat: 'wrinkle',
    aoId: 'catechin', act: 'soothing',
    shopIds: ['catechin'],
    ing: 'Green tea catechin', ingNote: "Green tea's signature polyphenol against environment and breakouts",
    prod: 'A green tea catechin serum', dose: 'Twice a day',
    how: ['Spread thin over the whole face after cleansing', 'One more layer on oily areas'],
    bans: ['Squeezing a breakout and applying over it', 'Using green tea powder directly on the face'],
    tip: 'A product that states its catechin content is easier to manage.',
    am: ['Green tea serum', 'Moisturizer'], pm: ['Green tea serum', 'Moisturizer']
  },
  /* ---- 2026-12-11 inner beauty (skin supplements) — four tracks ----
     A supplement is not a medicine and this is not treatment. Each card carries the
     timing (after food) and overuse cautions; no affiliate link is added because none
     is issued yet — picks can be attached later as shopIds. */
  {
    id: 'inner-acne', name: 'Inner beauty — acne & oil', short: 'Acne supplement', badge: 'Inner beauty · acne', status: 'ok', cat: 'inner', kind: 'inner',
    act: 'inner', acts: [],
    ing: 'Zinc 15–30 mg · omega-3 · pantothenic acid (B5)',
    ingNote: 'Zinc has modest support for inflammatory acne, and omega-3 helps balance inflammation',
    prod: 'Zinc 15–30 mg · omega-3 · pantothenic acid', prodK: 'Supplement', dose: 'Zinc once a day, after food',
    how: ['Zinc on an empty stomach can upset it — take it after food', 'High-dose biotin, B12 or whey can raise oil'],
    bans: ['High-dose zinc on an empty stomach', 'Taking high-dose biotin out of habit'],
    caution: 'General health information as support only · evidence that high-dose pantothenic acid (B5) improves acne is limited, and zinc results vary between studies · If you are trying to conceive or are pregnant, avoid high-dose vitamin A (retinol) supplements and ask your doctor or pharmacist first',
    tip: 'A supplement is not treatment. If nothing changes in 8 weeks, see a dermatologist first. Keep zinc under 35 mg a day — zinc above 30 mg for months can lower copper.',
    am: [], pm: []
  },
  {
    id: 'inner-dry', name: 'Inner beauty — dryness & barrier', short: 'Dryness supplement', badge: 'Inner beauty · barrier', status: 'ok', cat: 'inner', kind: 'inner',
    act: 'inner', acts: [],
    ing: 'Phytoceramides · low-molecular hyaluronic acid · omega-3',
    ingNote: 'Ceramides feed the barrier, hyaluronic acid holds water',
    prod: 'Phytoceramides · hyaluronic acid · omega-3', prodK: 'Supplement', dose: 'Ceramides once a day',
    how: ['Ceramides are fat-soluble — take them after food', 'Hyaluronic acid with a full glass of water'],
    bans: ['Swallowing them without water', 'Stacking several products at once'],
    caution: 'General health information as support only · the evidence for oral moisture ingredients is limited and varies by person · If you are trying to conceive or are pregnant, avoid high-dose vitamin A (retinol) supplements and ask your doctor or pharmacist first',
    tip: 'A supplement does not replace a moisturiser. If tightness is strong, add a cream first. Ceramides and hyaluronic acid were studied at 8–12 weeks of daily use.',
    am: [], pm: []
  },
  {
    id: 'inner-tone', name: 'Inner beauty — spots & antioxidants', short: 'Brightening supplement', badge: 'Inner beauty · antioxidants', status: 'ok', cat: 'inner', kind: 'inner',
    act: 'inner', acts: [],
    ing: 'Vitamin C 500–1,000 mg + vitamin E · glutathione',
    ingNote: 'Vitamin C and E last longer as antioxidants together',
    prod: 'Vitamin C + vitamin E · glutathione', prodK: 'Supplement', dose: 'Once a day after food · 2–3 months',
    how: ['Take vitamin C after food if it upsets your stomach', 'Vitamin E is fat-soluble — take it with a meal'],
    bans: ['High-dose vitamin C on an empty stomach', 'Relying on supplements without sunscreen'],
    caution: 'General health information as support only · studies of oral glutathione for brightening disagree, so the evidence is limited · If you are trying to conceive or are pregnant, avoid high-dose vitamin A (retinol) supplements and ask your doctor or pharmacist first',
    tip: 'Sunscreen comes first for pigment. A supplement is support and needs 2–3 months. With kidney disease, ask a doctor about high-dose vitamin C.',
    am: [], pm: []
  },
  {
    id: 'inner-lift', name: 'Inner beauty — firmness & lines', short: 'Firmness supplement', badge: 'Inner beauty · firmness', status: 'ok', cat: 'inner', kind: 'inner',
    act: 'inner', acts: [],
    ing: 'Low-molecular collagen peptides 2.5–5 g + vitamin C',
    ingNote: 'Collagen synthesis needs vitamin C alongside',
    prod: 'Low-molecular collagen peptides + vitamin C', prodK: 'Supplement', dose: '2.5–5 g a day · 8–12 weeks',
    how: ['With collagen, consistency matters more than timing', 'Taking it with vitamin C helps'],
    bans: ['Collagen alone while skipping sunscreen', 'Stopping after 3 months with no change'],
    caution: 'General health information as support only · studies of oral collagen for wrinkles and firmness disagree — a meta-analysis found small elasticity and hydration gains after 8–12 weeks, while a review of higher-quality trials found no clear effect · If you are trying to conceive or are pregnant, avoid high-dose vitamin A (retinol) supplements and ask your doctor or pharmacist first',
    tip: 'Studies show small firmness gains after 8–12 weeks of daily collagen. Results vary a lot, and smoking and UV erase that effect.',
    am: [], pm: []
  },

  {
    id: 'tool-guasha-face', name: 'Face and eye gua sha for puffiness', short: 'Face gua sha',
    badge: 'Device care', status: 'ok', cat: 'tool', kind: 'tool',
    act: 'massage', acts: ['massage'],
    shopIds: ['gua-sha'],
    ing: 'Stainless gua sha + cream or oil',
    ingNote: 'Cream first; sweep lightly to the ear',
    prod: 'Stainless gua sha + moisturiser',
    prodK: 'Beauty tool',
    dose: 'Once a day · 3-5 min',
    how: ['Sweep jaw to ear after cream', 'Eye area: short outward strokes'],
    bans: ['Skip acne or broken skin', 'Light pressure only, one way'],
    tip: 'A gua sha is a tool, not an ingredient. It eases puffiness for a while; if one side swells or it hurts, see a doctor first.',
    am: [], pm: ['Gua sha 3 min after cream']
  },
  {
    id: 'tool-guasha-body', name: 'Body gua sha for cellulite', short: 'Body gua sha',
    badge: 'Device care', status: 'ok', cat: 'body', kind: 'tool',
    act: 'massage', acts: ['massage'],
    shopIds: ['gua-sha', 'caffeine-body'],
    ing: 'Gua sha + caffeine body cream',
    ingNote: 'Caffeine cream, then gua sha strokes',
    prod: 'Stainless gua sha + caffeine cream',
    prodK: 'Body care',
    dose: 'Once a day · 3 min',
    how: ['After shower, sweep thigh upward', 'Hips: short outward strokes'],
    bans: ['No pressure that bruises', 'Skip varicose veins or eczema'],
    tip: 'Gua sha will not remove cellulite completely. With exercise and food it can smooth texture a little. See a doctor if pain lasts.',
    am: [], pm: ['Body gua sha 3 min + caffeine cream']
  },
  {
    id: 'tool-cooling', name: 'Cooling gel pack for heat and puffiness', short: 'Cooling pack',
    badge: 'Device care', status: 'sensitive', cat: 'tool', kind: 'tool',
    act: 'cooling', acts: ['cooling'],
    shopIds: [],
    ing: 'Cooling gel pack 5-10 min',
    ingNote: 'Cold gel calms heat and puffiness',
    prod: 'Fridge-chilled gel pack',
    prodK: 'Beauty tool',
    dose: 'Once or twice a day · 5-10 min',
    how: ['Wrap a chilled gel pack in cloth', 'One spot for under 10 minutes'],
    bans: ['No ice directly on skin', 'No cold right after sun heat'],
    tip: 'Cooling calms heat and puffiness only for a while. If swelling lasts over two weeks or hurts, see a doctor first. No shopping link yet.',
    am: ['Hydrating serum', 'Moisturiser'], pm: ['Hydrating serum', 'Moisturiser']
  },
  {
    id: 'tool-scalp-brush', name: 'Scalp massage brush for washing', short: 'Scalp brush',
    badge: 'Device care', status: 'ok', cat: 'scalp', kind: 'tool',
    act: 'scalpmassage', acts: ['scalpmassage'],
    shopIds: [],
    ing: 'Silicone scalp brush technique',
    ingNote: 'Press evenly; no scrubbing wet hair',
    prod: 'Silicone scalp massage brush',
    prodK: 'Beauty tool',
    dose: 'One minute at shampoo',
    how: ['Circles on lathered scalp', 'Wet hair tangles - do not scrub'],
    bans: ['Skip cuts or scalp bumps', 'Never store the brush wet'],
    tip: 'A scalp brush is a washing and massage tool. If you also have flakes, bumps or hair loss, pick a scalp concern first. No shopping link yet.',
    am: [], pm: []
  },
];
/* ---------------- red flags — signs that a doctor comes first ----------------
   Shown at the very top of the first screen. If even one applies, a visit comes before home care. */

var RED_FLAGS = {
  skin: {
    k: 'RED FLAG',
    t: 'Stop the treatment and home care and see a dermatologist',
    items: [
      'You have a fever of 38 °C (100.4 °F) or higher',
      'Redness or swelling is spreading fast',
      'Severe pain, pus or oozing is getting worse',
      'Blisters have formed'
    ],
    sub: 'If even one applies, a visit today comes first. Wash the treatment off and put nothing else on.'
  },
  eye: {
    k: 'RED FLAG',
    t: 'Stop the warm compress and see an eye doctor',
    items: [
      'Your eye hurts and feels strongly irritated',
      'Your vision is blurred or looks different',
      'Redness or discharge has clearly increased'
    ],
    sub: 'If any of these apply, see an eye doctor today. Take out contact lenses and do not rub your eyes.'
  }
};

/* "What bothers you most today" chips in the My Log tab */
var LOG_STATES = ['blackhead', 'red', 'pus', 'mild', 'redness', 'open', 'mark', 'flake-dry', 'dry-watery', 'flush', 'itch-follicle', 'heat-flush', 'pore-oily', 'comedo-black', 'wrinkle-dry', 'pore-hair', 'scalp-dry', 'scalp-oily', 'kp-rough', 'callus-thick', 'eye-mgd', 'eye-lid', 'eye-wrinkle'];

function resultById(id) {
  for (var i = 0; i < RESULTS.length; i++) {
    if (RESULTS[i].id === id) return RESULTS[i];
  }
  return null;
}

/* Every ingredient family a result touches — main act plus any co-acts */
function actsOf(r) {
  if (!r) return [];
  if (r.acts && r.acts.length) return r.acts.slice();
  return (r.act && r.act !== 'none') ? [r.act] : [];
}

/* Entries saved by older versions (sg_log_*) still resolve the same way */
function stateById(id) {
  return resultById(id);
}

/* ---------------- home care rules (3 lines per result id) ----------------
   Real-world habits that ingredients alone cannot replace. Shown with results and combined plans. */

var HOME = {
  blackhead: ['Do not squeeze by hand or scrub with a pad', 'Change the pillowcase once a week', 'Cleanse for 30 seconds with lukewarm water'],
  red: ['Leave it alone', 'A cool saline compress for 5 minutes on the bump', 'Change the pillowcase daily'],
  pus: ['Wash your hands afterwards and do not touch it again', 'Change the pillowcase daily', 'If it swells or you feel feverish, get seen'],
  mild: ['Skip toner pads, milky toners and sheet masks', 'Pat off water only, then moisturize right away', 'One new product every 3 days'],
  redness: ['Do not rub the red areas', 'Sunscreen SPF 50+ PA++++ during the day', 'One new product every 3 days'],
  open: ['Do not touch it — just keep a patch on', 'Change the patch as soon as it fills', 'Skip the sauna and workouts for a day'],
  healed: ['Do not pick the scab — let it come off', 'Keep that spot out of the sun', 'A thin layer of moisturizer twice a day'],
  pie: ['Sunscreen and a hat during the day', 'Leave the marks alone', 'Do not add another exfoliating product'],
  mark: ['Sunscreen even indoors', 'Avoid 11 a.m. to 3 p.m. sun', 'If nothing changes in 2 months, get seen'],
  dry: ['Thin layers of moisturizer 2–3 times a day', 'Do not peel flakes by hand', 'Do not add a new exfoliant'],
  burn: ['Wash the treatment off and apply nothing', 'Cool with a chilled saline compress', 'Blisters mean get seen'],
  urgent: ['Rinse the rest of the treatment off with lukewarm water', 'Do not scratch or rub', 'See a dermatologist today'],
  'flake-oil': ['Do not squeeze the T-zone', 'Do not overuse cleansing oil', 'Exfoliate 2–3 times a week at most'],
  'flake-dry': ['Soak flakes rather than peeling them', 'Cover flakes with a moisturizer', 'Pause retinol and scrubs'],
  'flake-dull': ['Exfoliate at night only', 'Avoid rubbing cleansers', 'Keep it to 2–3 times a week'],
  'dry-watery': ['Avoid alcohol toners', 'Do not double cleanse with a stripping wash', 'Seal a hydrating serum with cream'],
  'dry-tight': ['Thick moisturizer, 2–3 times a day', 'Leave flakes alone for 2 weeks', 'Keep baths under 10 minutes'],
  'dry-lift': ['Get to sleep before 11 p.m.', 'Daily sunscreen is the first line against lines', 'One new product every 3 days'],
  'dry-red': ['Fragrance-free products only', 'Rinse it off as soon as it reddens', 'One new product every 2 weeks'],
  flush: ['Avoid hot water, saunas and steam rooms', 'Cut back on alcohol and spicy food for now', 'Cool the neck and wrists when it flushes'],
  barrier: ['Stop retinol, vitamin C and exfoliation', 'One new product every 2 weeks', 'Rinse with lukewarm water if it stings'],
  'itch-follicle': ['Skip toner pads, milky toners and sheet masks', 'Change and wash the pillowcase', 'Do not scratch — moisturize instead'],
  'itch-dry': ['Pause exfoliation and retinol', 'Thick moisturizer 2–3 times a day', 'Cover scratched spots with moisturizer'],
  'itch-contact': ['Stop the new product immediately', 'Rinse gently with lukewarm water', 'Add no new products for 2 weeks'],
  'heat-sun': ['Rinse with lukewarm water as soon as you are home', 'Thin chilled aloe or water gel', 'Reapply sunscreen every 2–3 hours'],
  'heat-flush': ['Keep off heater vents and the room at 20–22 °C', 'Cut back on alcohol and spicy food for now', 'Cool the neck and wrists to bring the heat down'],
  'heat-inflamed': ['Leave the bump alone', 'A chilled saline compress for 5 minutes', 'If it swells with fever, do not squeeze — get seen'],
  'heat-sudden': ['Rest somewhere cool for 2–3 minutes when it heats up', 'Look at stress and short sleep first', 'A cool towel on the neck and wrists, briefly'],
  'pore-oily': ['Do not squeeze oil out by hand', 'Cleanse the T-zone 30 seconds with lukewarm water', 'Change the pillowcase once a week'],
  'pore-loose': ['Apply to the cheeks in upward strokes', 'Daily sunscreen helps prevent pore sagging', 'Start new retinol every other night'],
  'comedo-black': ['No pore strips or hand squeezing', 'BHA at night, 2–3 times a week only', 'Keep the nose area to a 30-second cleanse'],
  'comedo-white': ['Do not squeeze with needles or hands', 'Soften with warm water for a minute, then wash', 'One new exfoliant every 3 days'],
  'wrinkle-dry': ['Moisturize within 3 minutes of washing', 'One more layer of cream around eyes and mouth', 'Use a humidifier in winter'],
  'wrinkle-lift': ['Sweep cheeks up and chin down', 'Get to sleep before 11 p.m.', 'Daily sunscreen is the first line against lines'],
  'pore-hair': ['Do not squeeze or pull with tweezers', 'Emulsify cleansing oil for a minute, then rinse lukewarm', 'Check in bright light whether it is hair'],
  'pore-hair-shave': ['Shave once, in the direction of hair growth', 'No exfoliation right after shaving', 'Give plucking and waxing 2 weeks off'],
  'scalp-dry': ['Lukewarm water, rinse within a minute', 'Use fingertips only on the scalp', 'Dry the scalp right after washing'],
  'scalp-oily': ['Leave the lather on the scalp 3–5 minutes', 'Put conditioner on the ends only', 'Change the pillowcase once a week'],
  'scalp-bump': ['Do not squeeze or scratch the bump', 'Dry the scalp right after washing', 'Give hats and headsets a day off'],
  'scalp-folliculitis': ['Keep conditioner and oil off the scalp', 'Change the pillowcase twice a week', 'Dry the scalp right after washing'],
  'scalp-greasy': ['Leave the lather on the scalp 2–3 minutes', 'Conditioner and oil on the ends only', 'Change the pillowcase once or twice a week'],
  'scalp-tight': ['Lukewarm water, rinse within a minute', 'Fingertips only, then dry right away', 'Keep indoor humidity at 40–60%'],
  'scalp-hairloss': ['Move your parting a little every few months', 'Do not tie the hair too tight', 'Sleep before 11 p.m.'],
  'scalp-heat': ['Take off hats and headsets every hour', 'Finish drying on the cool setting', 'Cool your neck and wrists when it flushes'],
  'hair-dry': ['Conditioner below the ears only', 'Mist within 3 minutes of washing', 'Finish drying on medium or cool'],
  'hair-damaged': ['Treatment on the hair, never the scalp', 'Heat tools under 180°C', 'Trim split ends every 2–3 months'],
  'hair-frizzy': ['Press water out, do not rub', 'A small amount of serum on the ends', 'Comb from the ends up with a wide-tooth comb'],
  'hair-flat': ['Keep conditioner and oil off the roots', 'Dry the roots from below upwards', 'Do not tie hair tightly to sleep'],
  'hair-heat': ['Keep hot tools under 180°C', 'Heat protectant on dry hair first', 'Never hold the iron in one spot'],
  'hair-shine': ['Rinse lukewarm and finish cool', 'One pump of oil on the ends only', 'Hot tools no more than twice a week'],
  'hair-color': ['First rinse after colouring lukewarm', 'Purple shampoo once or twice a week', 'Sun and heat strip colour fast'],
  'hair-tangle': ['Comb from the ends with a wide tooth', 'Press water out, do not rub', 'Never blow-dry tangled hair'],
  'hair-static': ['Keep indoor humidity at 40–60%', 'Use a wooden comb, not metal', 'Wrap your hair when pulling off a knit'],
  'kp-rough': ['No scrub mitts or coarse scrubs', 'Body lotion within 3 minutes of showering', 'Do not pick the bumps'],
  'kp-red': ['Avoid hot water and saunas', 'A thin layer within 3 minutes of showering', 'Exfoliate every other day to start'],
  'callus-thick': ['No blades or razors on dry feet', 'Soak in warm water, then apply cream', 'Cotton socks over the cream overnight'],
  'underarm-dark': ['Dry the folds fully after washing', 'Loose clothing where it rubs', 'Pause hair removal 3–5 days and calm the skin first'],
  'cellulite': ['Sweep upward for 3 minutes after showering', 'Retinol at night, 2–3 times a week to start', 'Pair it with strength training and weight management'],
  'stretch-red': ['Retinol thin at night, 2–3 times a week', 'Centella or panthenol moisture 2–3 times a day', 'Start early — new marks respond better than old ones'],
  'stretch-white': ['Thick cream after showering, swept upward', 'Reapply as soon as it feels dry', 'Ask a dermatologist before laser or microneedling'],
  'body-bacne': ['Shower within 30 minutes of exercise', 'Change out of sweaty clothes right away', 'Wash your back with your hands, no scrub towel'],
  'body-elbows': ['Lotion within 3 minutes of showering', 'Cover elbows and knees with cream', 'Do not pick at the flakes'],
  'body-dry': ['Lukewarm showers, 10 minutes or less', 'Pat dry and cream within 3 minutes', 'When it itches, add a layer instead of scratching'],
  'body-odor': ['Dry underarms fully after showering', 'Apply deodorant to dry skin', 'Do not wear the same top two days running'],
  'body-ingrown': ['Shave in one direction, once', 'No exfoliating or scrubs after shaving', 'Do not squeeze red spots, just calm them'],
  'wash-oily': ['Lather fully in your hands', 'Start at the T-zone and rinse within 30 seconds', 'Moisturize within 3 minutes of washing'],
  'wash-dry': ['In the morning, water only', 'Keep the evening wash to 30 seconds', 'Moisturize within 3 minutes'],
  'wash-sensitive': ['Fragrance-free cleansers only', 'Keep water at 32–34 °C (90–93 °F)', 'Calm and moisturize within 3 minutes'],
  'wash-blackhead': ['Oil cleanse only on sunscreen days', '2–3 pumps of oil on dry hands', 'Keep the second cleanse to 10 seconds'],
  'wash-body': ['Wash with your hands instead of a scrub mitt', 'Moisturize within 3 minutes of showering', 'Conditioner on the ends below the ears only'],
  'eye-mgd': ['Warm compress at about 40 °C for up to 15 minutes', 'Afterwards wipe only the lid margin', 'Keep heater air off your eyes'],
  'eye-lid': ['Every 20 minutes look far away and blink', 'Remove eye makeup cleanly at night', 'Keep humidity at 45–50%'],
  'eye-wrinkle': ['A grain of rice of eye cream along the orbital bone', 'Retinal cream at night only, sunscreen by day', 'See a dermatologist if circles keep deepening'],
  'heel-crack': ['Do not pull the cracks open', 'Petrolatum and socks after soaking', 'Do not walk barefoot on dry floors'],
  'hyd-ha': ['Apply while the skin is still damp', 'Seal it with a cream', 'One more layer in dry indoor air'],
  'hyd-glycerin': ['Apply within 3 minutes of showering', 'Build up two thin layers', 'Add a cream layer in winter'],
  'hyd-panthenol': ['Fragrance-free products only', 'Rinse right away if it stings', 'One new product every 2 weeks'],
  'hyd-betaglucan': ['Start on red areas with a thin layer', 'Pause exfoliation for now', 'If it spreads for more than 3 days, get seen'],
  'hyd-urea': ['10% products on arms and legs only', 'A thick layer within 3 minutes of showering', 'Do not pull cracks open'],
  'hyd-sodiumpca': ['Apply before the skin dries', 'Use less on the T-zone', 'No alcohol toners'],
  'hyd-trehalose': ['Cover the ampoule with a cream', 'Do not sit in front of heater air', 'Keep indoor humidity at 45–50%'],
  'hyd-propanediol': ['Start thin on the cheeks', 'Never skip moisturizer', 'One new product at a time'],
  'hyd-butyleneglycol': ['Press the toner in with your palms', 'Do not stop at the toner', 'Do not wipe with a cotton pad'],
  'barrier-ceramide': ['A thin layer within 3 minutes of washing', 'Pause retinol and exfoliation', 'Keep off heater vents'],
  'barrier-cholesterol': ['Pair lipid products with ceramides', 'One new product every 2 weeks', 'Avoid strongly fragranced products'],
  'barrier-fattyacids': ['Use oil within 6 months of opening', 'Throw it out if it smells rancid', 'Small amounts on breakout areas'],
  'barrier-squalane': ['One thin layer after the serum', 'Skip the T-zone if it looks shiny', 'Add a cream layer in winter'],
  'barrier-shea': ['A thick layer within 3 minutes of showering', 'Small amounts on the cheeks only', 'Avoid back-acne areas'],
  'barrier-phytosphingosine': ['Fragrance-free products only', 'Rinse right away if it stings', 'If red for more than 3 days, get seen'],
  'barrier-petrolatum': ['Thin over the whole face, thick on cracks', 'Do not pull cracks open', 'Do not cover breakouts with it'],
  'barrier-mineraloil': ['Spread with your palms over damp skin', 'Small amounts on the face, generous on the body', 'Avoid fragranced oil on the face'],
  'barrier-dimethicone': ['Wash it off cleanly with lukewarm water at night', 'Do not layer acids on the same day', 'Spread thin and let it absorb'],
  'bright-vitaminc': ['Vitamin C as morning antioxidant support', 'Sunscreen is the base of mark care', 'Use within 3 months of opening'],
  'bright-niacinamide': ['Start with a small amount once a day', 'Switch to 5% if it stings', 'Do not layer acids on the same day'],
  'bright-arbutin': ['Sunscreen comes first for marks', 'Keep arbutin going for 8 weeks', 'One new brightening product at a time'],
  'bright-tranexamic': ['Leave marks alone apart from applying', 'Sunscreen and a hat during the day', 'If nothing changes in 2 months, get seen'],
  'bright-azelaic': ['Split morning and evening, thin layers', 'Moisturize first if it stings', 'Pause AHA and BHA'],
  'bright-kojic': ['Once a day on sensitive days', 'Sunscreen on top during the day', 'Rinse right away if irritated'],
  'bright-glutathione': ['Get to sleep before 11 p.m.', 'Sunscreen even indoors', 'Smoking and alcohol cost you tone'],
  'bright-bisabolol': ['Fragrance-free products only', 'Rinse with lukewarm water if it stings', 'One new product every 3 days'],
  'bright-butylresorcinol': ['Small amounts on the spot only', 'Stop right away if irritated', 'If unchanged after 2 months, get seen'],
  'wr-retinol': ['Night only, after a moisturizer', 'Sunscreen generously the next day', 'Rest a week if it stings'],
  'wr-retinal': ['Start with small amounts 1–2 times a week', 'Avoid AHA and BHA on the same day', 'A thick moisturizer on the night you use it'],
  'wr-retinylp': ['Do not stack with high-strength retinol', 'Daily sunscreen is the first line against lines', 'A thin extra layer around eyes and mouth'],
  'wr-peptide': ['Cover the serum with a moisturizer', 'Keep it up for 8 weeks', 'One new product every 2 weeks'],
  'wr-adenosine': ['Focus on eye and mouth lines', 'Avoid the same day as exfoliation', 'Sunscreen even indoors'],
  'wr-bakuchiol': ['A thin layer at night only', 'Do not stack with retinol on the same day', 'One new product every 3 days'],
  'wr-vitamine': ['A small amount at the last step', 'Layer it after vitamin C', 'Use oil within 6 months of opening'],
  'wr-ferulic': ['Morning, followed by sunscreen', 'Keep the ampoule in the fridge', 'Avoid the same day as exfoliation'],
  'ex-salicylic': ['Evenings, 2–3 times a week only', 'Sunscreen the next day', 'Do not rub around the nose'],
  'ex-glycolic': ['No more than twice a week', 'Avoid retinol on the same day', 'Sunscreen generously the next day'],
  'ex-lactic': ['Start with twice a week', 'A thick moisturizer on top', 'Rinse right away if it stings'],
  'ex-mandelic': ['Start once a week', 'Do not stack with other AHAs', 'Skip it on sensitive days'],
  'ex-pha': ['You can use it in the morning too', 'Avoid the same day as AHA or BHA', 'Do not peel flakes by hand'],
  'ex-lha': ['Wipe the T-zone gently only', 'Do not stack with BHA on the same day', 'Seal the pads and keep them cool'],
  'so-centella': ['Do not rub red areas', 'Fragrance-free products only', 'If it spreads for more than 3 days, get seen'],
  'so-madecassoside': ['Start on irritated areas', 'One new product every 2 weeks', 'Rinse with lukewarm water if it stings'],
  'so-asiaticoside': ['No raw powder directly on the face', 'Check cica creams by ingredient list', 'Stop right away if it stings'],
  'so-allantoin': ['Thin layers, several times, on flaky spots', 'Avoid fragranced products', 'Do not cover open wounds'],
  'so-greentea': ['Use less on the T-zone', 'Do not squeeze and rely on calming alone', 'One new product every 3 days'],
  'so-oatmeal': ['A thick layer within 3 minutes of showering', 'Add more when it itches', 'Do not rub scratched areas'],
  'so-aloe': ['Seal the gel with a cream', 'Keep it chilled when it flushes', 'Avoid gels with a lot of alcohol'],
  'so-licorice': ['Sunscreen and a hat during the day', 'Do not rub pigment areas', 'If nothing changes in 2 months, get seen'],
  'so-bisabolol': ['Fragrance-free products only', 'Rinse with lukewarm water if it stings', 'One new product every 3 days'],
  'ao-q10': ['A thin layer morning and evening', 'Avoid the same day as retinol', 'Cover with a moisturizer'],
  'ao-resveratrol': ['Keep it somewhere cool', 'Use within 3 months of opening', 'Space it out from vitamin C'],
  'ao-astaxanthin': ['Sunscreen separately, always', 'Small amounts of a strongly colored product', 'Apply in the morning before going out'],
  'ao-catechin': ['Do not squeeze breakouts', 'Pick a product that states catechin content', 'One new product every 3 days'],
  'inner-acne': ['Cut back on sweet drinks and dairy', 'Wash pillows and towels often', 'If nothing changes in 8 weeks, get seen'],
  'inner-dry': ['Drink at least 1.5 L of water a day', 'Keep indoor humidity at 45–50%', 'Add a cream first when skin feels tight'],
  'inner-tone': ['Never skip daytime sunscreen', 'Keep the supplement going 2–3 months', 'Have new spots checked'],
  'inner-lift': ['No smoking, sunscreen first', 'Keep it up for 8–12 weeks', 'Protein with every meal'],
  'tool-guasha-face': ['Use only over cream or oil', 'Eyes: short, one direction', 'Skip acne or broken skin'],
  'tool-guasha-body': ['Shower first, then 3 minutes', 'Pause 3 days if bruised', 'Pair with exercise and food'],
  'tool-cooling': ['Keep the gel pack chilled', 'Wrap ice in a cloth', 'Never longer than 10 min'],
  'tool-scalp-brush': ['One gentle minute at shampoo', 'Rinse and dry the brush', 'Skip sore or broken scalp'],
};

/* Everyday home care for everyone — shown with every result and on the ingredient tab.
   t: one-line title, d: the reason and how-to in one line */
var HOMECARE_BASE = [
  {
    t: 'Chilled saline instead of ice',
    d: 'Ice irritates capillaries and worsens flushing · soak a cotton pad in pharmacy saline and chill it 5–10 minutes',
    shops: ['cotton-pad']
  },
  {
    t: 'Lukewarm 1-minute cleanse, water only in the morning',
    d: 'Hot water damages barrier lipids and sets oil off · keep it lukewarm or slightly cool, under a minute'
  },
  {
    t: 'Paper towel instead of a bath towel, plus a towel on the pillow',
    d: 'Use disposable paper instead of a damp bathroom towel · cover the pillow with a clean towel every night',
    shops: ['face-towel', 'pillowcase']
  },
  {
    t: 'Keep indoor humidity at 45–50%',
    d: 'When winter heating dries the air, use a humidifier or a wet towel to hold humidity',
    shops: ['humidifier']
  },
  {
    t: 'Two thin layers within 3 minutes of washing',
    d: 'Cut back on concentrated ampoules and oils — apply a hydrating or panthenol cream in two thin layers'
  }
];

function homeOf(id) {
  return HOME[id] || [];
}

/* ---------------- ingredient conflicts (combined plans) ----------------
   a·b: act names. When both are selected, show the "do not layer" tag.
   line: one line under the routine (only the first hit is used) */

var CONFLICTS = [
  { a: 'bha', b: ['bpo'], kind: 'schedule', tag: 'Salicylic × benzoyl peroxide', line: 'Salicylic acid and benzoyl peroxide on the same day can add irritation and dryness — beginners should alternate days.' },
  { a: 'aha', b: ['bha', 'pha'], kind: 'schedule', tag: 'AHA × BHA/PHA', line: 'AHA with BHA or PHA on the same day can add irritation — beginners should use one acid a day or alternate.' },
  { a: 'bha', b: ['pha'], kind: 'schedule', tag: 'BHA × PHA', line: 'BHA and PHA on the same day can add irritation — one acid a day is easier on most skin.' },
  { a: 'pha', b: ['bpo'], kind: 'schedule', tag: 'PHA × benzoyl peroxide', line: 'Exfoliating toner and benzoyl peroxide on the same day can both dry the skin — alternate to start.' },
  { a: 'aha', b: ['bpo'], kind: 'schedule', tag: 'AHA × benzoyl peroxide', line: 'Exfoliating toner and benzoyl peroxide on the same day can both dry the skin — alternate to start.' },
  { a: 'hydroquinone', b: ['bha', 'aha', 'pha'], kind: 'schedule', tag: 'Hydroquinone × exfoliation', line: 'Hydroquinone and exfoliation on the same day can add irritation — keep them on separate days, even at night.' },
  { a: 'bakuchiol', b: ['bha', 'aha', 'pha'], kind: 'schedule', tag: 'Retinoid/bakuchiol × exfoliation', line: 'Keep retinoids and exfoliation on different days.' },
  { a: 'azelaic', b: ['bha', 'aha', 'bpo'], tag: 'Azelaic × acids and peroxide', line: 'Split azelaic acid and acids or peroxide between morning and evening.' },
  { a: 'nsaid', b: ['bpo'], tag: 'Spot treatment × benzoyl peroxide', line: 'Do not layer two spot treatments on the same spot.' },
  { a: 'patch', b: ['bha', 'aha', 'pha', 'bpo', 'nsaid', 'azelaic', 'niacinamide', 'hydroquinone'], tag: 'Patch × any treatment', line: 'Put no acne treatment on an open wound — cover it with a patch. If a bacterial infection is likely, check with a pharmacist or doctor and use mupirocin for 10 days at most.' }
];

/* ---------------- combined-plan rules (top to bottom, first match wins) ----------------
   c.has(q1 id) · c.hasRes(result id) · c.actCount([act,...]) */

var MIX_RULES = [
  {
    id: 'urgent',
    test: function (c) { return c.hasRes('urgent'); },
    title: 'A doctor comes first right now',
    body: ['Blisters and severe swelling can signal contact dermatitis.', 'Stop every treatment and rinse with lukewarm water.'],
    short: 'Stop all treatments and acids today'
  },
  {
    id: 'open-wound',
    test: function (c) { return c.hasRes('open') && c.otherThan('open'); },
    title: 'Cover the popped area with a patch only',
    body: ['Put no acne treatment on the weeping spot. If a bacterial infection is likely, check with a pharmacist or doctor and use mupirocin (Rx in the US) for 10 days at most.', 'Apply treatment only to the spots that have not popped.'],
    short: 'No acne treatment on open wounds — patch'
  },
  {
    id: 'scalp-separate',
    test: function (c) {
      return (c.has('dandruff') || c.has('scalpacne')) &&
        (c.has('up') || c.has('torn') || c.has('flake') || c.has('comedo') || c.has('pore'));
    },
    title: 'Keep scalp products off your face',
    body: ['Scalp shampoo and tonic can sting if they reach face or back.', 'Keep face exfoliants and scalp products separate, and wash your hands.'],
    short: 'Keep scalp products off face and back'
  },
  {
    id: 'body-separate',
    test: function (c) {
      return (c.has('kp') || c.has('callus')) &&
        (c.has('up') || c.has('flake') || c.has('comedo') || c.has('pore') || c.has('wrinkle') || c.has('dryskin'));
    },
    title: 'Keep body exfoliants off your face',
    body: ['Do not put urea or lactic body lotion on your face.', 'Use separate products from your face AHA and BHA.'],
    short: 'Separate face and body exfoliants'
  },
  {
    id: 'hair-vs-plug',
    test: function (c) { return c.has('peachfuzz') && (c.has('comedo') || c.has('pore') || c.has('up')); },
    title: 'Hair does not squeeze out',
    body: ['Blackheads and pore hair need different care.', 'Stop plucking and pore strips — soften and calm first.'],
    short: 'Do not pull — identify, soften, calm'
  },
  {
    id: 'dry-flake',
    test: function (c) { return c.has('dryskin') && c.has('flake'); },
    title: 'Soak flakes instead of peeling them',
    body: ['PHA twice a week only, then seal with moisture.', 'Give scrubs a break for now.'],
    short: 'Exfoliate twice a week only'
  },
  {
    id: 'barrier',
    test: function (c) {
      return (c.has('up') || c.has('flake')) && (c.has('sting') || c.has('sensitive') || c.has('dryskin'));
    },
    title: 'Protect the barrier first',
    body: ['Fill the skin with moisture and calming first, then treat.', 'Keep treatments and exfoliation to twice a week or less, on spots only.'],
    short: 'Treatments twice a week or less, spot only'
  },
  {
    id: 'retinol-acne',
    test: function (c) { return c.has('wrinkle') && (c.has('up') || c.has('flake') || c.has('comedo') || c.has('pore')); },
    title: 'Split retinoids and acids across days',
    body: ['Retinol and bakuchiol at night only, BHA and AHA on other days.', 'Overlapping them stings and adds flakes.'],
    short: 'Retinoid at night · acids on alternate days'
  },
  {
    id: 'pore-clear-tighten',
    test: function (c) { return c.has('pore') && c.has('comedo'); },
    title: 'Separate the clearing day from the firming day',
    body: ['Clear pores with BHA one day and firm with retinol another.', 'Overlapping just adds irritation.'],
    short: 'Clear and firm on alternate days'
  },
  {
    id: 'acid',
    test: function (c) { return c.actCount(['bha', 'aha', 'pha', 'bpo']) > 1; },
    title: 'One acid or treatment per day',
    body: ['AHA, BHA and benzoyl peroxide on the same day can add irritation and dryness.', 'Beginners: one a night and rotate on alternate days. Some pairs (adapalene with benzoyl peroxide) are used together under a doctor\'s plan.'],
    short: 'Rotate acids on alternate days'
  },
  {
    id: 'pigment',
    test: function (c) { return c.has('scar') && (c.has('up') || c.has('flake') || c.has('torn')); },
    title: 'Sunscreen is first priority in the day',
    body: ['Brightening and exfoliation at night only, nothing overlapping in the day.', 'Do not skimp on SPF 50+ PA++++ over the marks.'],
    short: 'Night care for marks + morning sunscreen'
  },
  {
    id: 'acne-red',
    test: function (c) { return c.has('sensitive') && c.has('up'); },
    title: 'Azelaic acid for both at once',
    body: ['For breakouts plus redness, azelaic acid covers both.', 'Do not layer spot treatments — pick one.'],
    short: 'Breakouts plus redness: azelaic acid alone'
  },
  {
    id: 'contact-stop',
    test: function (c) { return c.hasRes('itch-contact'); },
    title: 'Stop the new product first',
    body: ['Stop the product or mask that may be the cause right away.', 'Swelling, blisters or oozing means see someone today.'],
    short: 'Stop the suspect product, then calm'
  },
  {
    id: 'heat-itch',
    test: function (c) { return c.has('heat') && c.has('itchy'); },
    title: 'Cool it first, do not scratch',
    body: ['Cool with a cold wet towel for 2–3 minutes, then just moisturize.', 'Ice directly or scratching makes it more sensitive.'],
    short: 'Cool → moisturize → hands off'
  },
  {
    id: 'itch-active',
    test: function (c) {
      return c.has('itchy') && (c.has('flake') || c.has('up') || c.has('sting') || c.has('dryskin'));
    },
    title: 'When it itches, take the irritants out',
    body: ['Pause exfoliation, retinol and high-strength vitamin C.', 'Change the pillowcase and wash with lukewarm water within a minute.'],
    short: 'Pause acids, retinol and vitamin C'
  },
  {
    id: 'heat-acne',
    test: function (c) { return c.has('heat') && (c.has('up') || c.has('torn')); },
    title: 'Calm hot breakouts first',
    body: ['Do not layer treatments on hot spots — use one.', 'Cool with a cold towel, then apply to the spot only.'],
    short: 'Calm hot breakouts, then treat the spot'
  },
  {
    id: 'body-wash-first',
    test: function (c) { return c.has('dandruff') || c.has('scalpacne') || c.has('kp') || c.has('callus'); },
    title: 'The 3 minutes after washing matter most',
    body: ['Pat off a little water and apply within 3 minutes of showering.', 'Soak feet first, then apply a thick cream.'],
    short: 'Moisturize within 3 minutes of washing'
  },
  {
    id: 'base',
    test: function (c) { return true; },
    title: 'Do not start everything at once',
    body: ['Add one new product every 3 days.', 'Stop right away if it stings or reddens.'],
    short: 'One new product every 3 days'
  }
];
/* ---------------- OTC active reference (Ingredients tab) ----------------
   Global products you can actually buy in the US, not Korean pharmacy-only ointments. */

var OINTMENTS = [
  {
    id: 'sa2',
    name: 'Salicylic acid 2%',
    ing: 'Salicylic acid USP 2%',
    when: 'Congestion · blackheads',
    use: 'Once a day',
    key: 'Dissolves keratin and oil inside the pore',
    ban: 'Benzoyl peroxide · retinoid on the same day',
    cls: 'Non-steroidal · keratolytic',
    area: 'Face, spot only · not near eyes',
    term: 'Short term, 2–4 weeks',
    warn: 'Dryness and stinging · leave-on overuse irritates'
  },
  {
    id: 'bpo',
    name: 'Benzoyl peroxide 2.5–4%',
    ing: 'Benzoyl peroxide 2.5% (wash up to 4%)',
    when: 'Red, painful or pus-filled bumps',
    use: 'Once at night',
    key: 'Kills C. acnes with oxygen without antibiotics',
    ban: 'Salicylic acid · retinoid on the same day',
    cls: 'Antimicrobial (benzoyl peroxide) · not an antibiotic',
    area: 'Face, spot only · not near eyes',
    term: '2–4 weeks · not long term on its own',
    warn: 'Dryness, peeling, bleaching of fabric · ask a doctor in pregnancy'
  },
  {
    id: 'adapalene',
    name: 'Adapalene 0.1% (Differin Gel)',
    ing: 'Adapalene 0.1%',
    when: 'Recurring congestion and mild acne',
    use: 'Night · 2–3 times a week to start',
    key: 'Normalizes cell turnover so pores stay clear',
    ban: 'AHA · BHA · benzoyl peroxide on the same night',
    cls: 'OTC retinoid (third-generation)',
    area: 'Face, thin layer · not near eyes or mouth',
    term: '8–12 weeks, then reassess',
    warn: 'Dryness, flaking, sun sensitivity · use SPF daily'
  },
  {
    id: 'niacinamide',
    name: 'Niacinamide 4–5%',
    ing: 'Niacinamide (vitamin B3)',
    when: 'Sensitive breakouts · oil and redness',
    use: 'Twice a day',
    key: 'Calms oil and redness with little irritation',
    ban: 'Open wounds · stacking high-strength acids',
    cls: 'Cosmetic active (not an OTC drug) · vitamin B3',
    area: 'Face, full face is fine · not near eyes',
    term: 'Reassess after 4 weeks',
    warn: 'Stinging is uncommon · avoid 10%+ on sensitive skin'
  },
  {
    id: 'azelaic',
    name: 'Azelaic acid 10% (OTC) · 15–20% Rx',
    ing: 'Azelaic acid 10% · 15–20% requires a prescription (Rx) in the US',
    when: 'Breakouts with redness or marks',
    use: 'Once or twice a day',
    key: 'Handles bacteria, keratin and redness together',
    ban: 'AHA · BHA · benzoyl peroxide on the same day',
    cls: 'Non-steroidal · dicarboxylic acid',
    area: 'Face, spot or full face · not near eyes',
    term: 'Up to 8 weeks, then reassess',
    warn: '15–20% requires a prescription (Rx) in the US (Finacea 15% gel/foam, Azelex 20% cream) · early stinging and redness are common'
  },
  {
    id: 'hydroquinone',
    name: 'Hydroquinone — Rx only in the US',
    ing: 'Hydroquinone 2% (4% by prescription)',
    when: 'Brown or dark marks',
    use: 'Nightly · marks only',
    key: 'Suppresses melanin to fade marks — but US OTC sales ended in Sept 2020',
    ban: 'Exfoliation · peels',
    cls: 'Prescription only in the US · not sold OTC',
    area: 'Marks only · not near eyes',
    term: 'Follow the label\'s course · long-term use needs a doctor\'s review',
    warn: 'Long-term use raises irritation and exogenous ochronosis (permanent pigmentation) risk — ask a doctor or pharmacist · check the label\'s course · not while pregnant or breastfeeding · sunscreen is mandatory · OTC hydroquinone sales ended in the US in 2020, so OTC alternatives are azelaic acid 10%, tranexamic acid or vitamin C serums'
  },
  {
    id: 'calamine',
    name: 'Calamine lotion (with zinc oxide)',
    ing: 'Calamine 8% + zinc oxide 8%',
    when: 'Heat rash, sweat itch, insect bites',
    use: 'A few times a day',
    key: 'Zinc oxide soothes and dries the weepy itch of heat rash',
    ban: 'Broken skin · near eyes · wide areas on the face',
    cls: 'OTC · no steroid',
    area: 'Body (heat rash, bites) · not the face',
    term: 'Stop if it is unchanged after 5–6 days',
    warn: 'Shake well and apply thin — a thick layer cakes and dries the skin'
  },
  {
    id: 'nizoral',
    name: 'Nizoral A-D (ketoconazole 1%)',
    ing: 'Ketoconazole 1%',
    when: 'Itchy, uniform back bumps after sweating',
    use: 'Twice a week · 3–5 min',
    key: 'Reduces Malassezia yeast, the cause of itchy uniform back bumps',
    ban: 'Face or hair · daily use',
    cls: 'OTC medicated wash · not a steroid',
    area: 'Back and chest · keep off the face',
    term: '2–4 weeks, then see a doctor',
    warn: 'Rinse well · if the skin stings or peels, use it once a week'
  },
  {
    id: 'siliconegel',
    name: 'Silicone scar gel (Dermatix, ScarAway)',
    ing: 'Silicone gel or sheet',
    when: 'Closed scars over a week old',
    use: '12+ hours a day · 8–12 weeks',
    key: 'A silicone film holds water in and flattens raised scars',
    ban: 'Open or infected wounds',
    cls: 'OTC scar care · no steroid',
    area: 'Closed scar only · not on broken skin',
    term: '8–12 weeks · reassess after',
    warn: 'If a scar keeps spreading, thickens or hurts, see a dermatologist first'
  },
  {
    id: 'neosporin',
    name: 'Neosporin / Polysporin',
    ing: 'Bacitracin + neomycin + polymyxin B (Polysporin: no neomycin)',
    when: 'Cuts and scrapes',
    use: '1–3 times a day',
    key: 'Antibiotic ointment that helps prevent infection in minor wounds',
    ban: 'Neomycin allergy · use longer than 7 days',
    cls: 'Topical antibiotic · OTC',
    area: 'Small cuts · not near eyes',
    term: '7 days max',
    warn: 'Neomycin is the most common cause of contact allergy — pick Polysporin if your skin is sensitive · no clinical evidence it treats acne'
  },
  {
    id: 'aquaphor',
    name: 'Aquaphor Healing Ointment',
    ing: 'Petrolatum 41%',
    when: 'Dry, cracked or healing skin',
    use: 'As needed',
    key: 'Seals in moisture and shields the skin — a protectant, not an antibiotic',
    ban: 'Deep, infected or oozing wounds',
    cls: 'Skin protectant · OTC',
    area: 'Face and body · not inside open wounds',
    term: 'Until healed',
    warn: 'Deep cuts, animal bites and severe burns need medical care · small amounts in a thin layer (a thick layer slides and can trap irritation)'
  },
  {
    id: 'hydrocortisone1',
    name: 'Hydrocortisone 1% (Cortizone-10)',
    ing: 'Hydrocortisone 1%',
    when: 'Eczema, itch, bug bites',
    use: '1–4 times a day',
    key: 'The mildest steroid strength — calms redness and itch',
    ban: 'Fungal, impetigo or cold sore areas',
    cls: 'Mild steroid (lowest potency) · OTC',
    area: 'Face 1–2 weeks only · thin layer',
    term: '7 days max',
    warn: 'The 2.5% strength is prescription · long use thins the skin'
  },
  {
    id: 'lamisilat',
    name: 'Lamisil AT (Terbinafine 1%)',
    ing: 'Terbinafine 1%',
    when: "Athlete's foot · ringworm",
    use: 'Twice a day',
    key: 'Kills the fungus — the shortest treatment course on the shelf',
    ban: 'Nails · scalp · face',
    cls: 'Antifungal · OTC',
    area: 'Feet and groin · not near eyes',
    term: '1–2 weeks',
    warn: 'Finish the full course even if it looks better · reinfection is common'
  },
  {
    id: 'lotrimin',
    name: 'Lotrimin AF (Clotrimazole 1%)',
    ing: 'Clotrimazole 1%',
    when: "Athlete's foot · jock itch",
    use: 'Twice a day',
    key: 'Stops fungal growth with a longer, gentler course',
    ban: 'Eyes · mucous membranes',
    cls: 'Antifungal · OTC',
    area: 'Feet and groin · not near eyes',
    term: '2–4 weeks',
    warn: 'Keep going after it looks better — stopping early brings it back'
  },
  {
    id: 'abreva',
    name: 'Abreva (Docosanol 10%)',
    ing: 'Docosanol 10%',
    when: 'Cold sore',
    use: '5 times a day',
    key: 'The only FDA-approved OTC cold sore treatment',
    ban: 'Eyes · inside the mouth',
    cls: 'Antiviral · OTC',
    area: 'On the cold sore only',
    term: 'Up to 10 days',
    warn: 'Start at the first tingle — it works best before the blister forms'
  },
  {
    id: 'ureacream',
    name: 'Eucerin Roughness Relief / Urea Cream',
    ing: 'Urea 10–20% (+ ceramides)',
    when: 'Rough skin · KP · heels',
    use: 'Once or twice a day',
    key: 'Dissolves thick keratin — 20% is the strongest you can buy OTC',
    ban: 'Face · broken or cracked-open skin',
    cls: 'Keratolytic (sold as a cosmetic in the US)',
    area: 'Arms, legs, heels · not the face',
    term: '2–4 weeks',
    warn: 'Stings on cuts · wear sunscreen if it also contains AHA'
  },
  {
    id: 'patch',
    name: 'Hydrocolloid patch',
    ing: 'Hydrocolloid dressing',
    when: 'Popped or weeping spot',
    use: 'Change only when it leaks',
    key: 'Absorbs fluid and blocks outside bacteria and friction',
    ban: '—',
    cls: 'Medical device · hydrocolloid',
    area: 'The popped spot · not near eyes',
    term: '2–3 days of moist healing · replace when it leaks',
    warn: 'Heavy oozing, swelling or fever means get seen'
  }
];

/* ---------------- how to apply each OTC spot treatment (2026-12-10) ----------------
   How long to let it dry before moisturizer or sunscreen goes on top.
   ids follow OINTMENTS; benzoyl peroxide covers both pharmacy BPO products above.
   Hydroquinone (noscarna's heparinoid has no US counterpart) stays pharmacy-only. */

var OINT_TIPS = [
  {
    id: 'bpo', name: 'Benzoyl peroxide',
    tip: 'Apply a thin layer on spots only. In the morning, let it dry 2–3 min, then pat sunscreen on top instead of rubbing. At night, wait 5–10 min before bed so it does not bleach bedding.'
  },
  {
    id: 'sa2', name: 'Salicylic acid 2%',
    tip: 'Once at night is enough. After washing and drying, dab a thin layer on spots, let it dry 3–5 min, then moisturize. If you wear it in the daytime, sunscreen is a must.'
  },
  {
    id: 'niacinamide', name: 'Niacinamide 4–5%',
    tip: 'Apply a thin layer after toner and serum, morning and evening; let it absorb 1–2 min, then follow with cream and sunscreen.'
  },
  {
    id: 'azelaic', name: 'Azelaic acid 10% (OTC) · 15–20% Rx',
    tip: 'Apply a small amount to fully dry skin after washing; let it absorb 3–5 min, then moisturize and add sunscreen. Damp skin stings more. In the US, 10% is the OTC strength sold without a prescription; 15–20% requires a prescription (Rx).'
  },
  {
    id: 'hydroquinone', name: 'Hydroquinone 2–4%',
    tip: 'Prescription only in the US since 2020. If a doctor prescribes it, use it at night: dab a thin layer on brown marks, let it absorb 3 min, then moisturize. Follow the prescriber\'s course — long-term use raises ochronosis risk — and not while pregnant or breastfeeding. Sunscreen SPF 50+ PA++++, reapplied every 2–3 hours, is mandatory — UV brings the pigment back. Ask your pharmacist about OTC azelaic acid 10% or tranexamic acid instead.'
  },
  {
    id: 'aquaphor', name: 'Aquaphor Healing Ointment',
    tip: 'Use a small amount in a thin layer. A thick layer slides around, marks clothes and pillows, and can hide irritation underneath. Spread it thin over wide areas like a moisturizer, and add one more thin layer only on cracked spots.'
  }
];

/* ---------------- OTC active principles (safety note on the Ingredients tab) ----------------
   Only the shared principles from the AAD acne guideline and Korean dermatology guidance, one line each.
   The same principles apply to prescription or pharmacy products not listed here. */

var OINT_RULES = [
  { k: 'Antibiotics', v: 'Long-term use alone risks resistance — pair with benzoyl peroxide and keep the course short as prescribed' },
  { k: 'Steroids', v: 'Do not apply to infected areas (oozing, pus, fungal) or open wounds — they can hide and worsen an infection' },
  { k: 'Face and eyes', v: 'Only mild potencies, short term (1–2 weeks) — skin thinning and broken capillaries; long use near eyes needs an eye doctor' },
  { k: 'Rx by country', v: 'The same ingredient can be OTC in one country and prescription-only in another — check the Drug Facts label where you buy it' },
  { k: 'Duration', v: 'If it is unchanged or worse after 2 weeks, get seen — do not keep using the same product for months' }
];

/* Evidence and review date — the note under the treatments and ingredient reference */
var REVIEW_NOTE = 'References: American Academy of Dermatology (AAD) acne guidelines, Korean Dermatological Association guidance, Korea MFDS product approvals and US FDA labels · last reviewed 2026-12-11';

/* ---------------- key ingredients by concern (Ingredients tab, lower section) ---------------- */

var CARE = [
  {
    id: 'bha', name: 'BHA · salicylic acid', for: 'T-zone and pore buildup',
    key: 'Dissolves oil and old keratin inside the pore',
    note: '2–3 times a week · no retinol or vitamin C on the same day'
  },
  {
    id: 'lha', name: 'LHA', for: 'Buildup around sensitive pores',
    key: 'Clears pores with less irritation than BHA',
    note: '2–3 times a week · stop right away if it stings'
  },
  {
    id: 'pha', name: 'PHA · gluconolactone', for: 'Dry white flakes',
    key: 'Gently smooths the surface layer — some skin still reacts',
    note: '2–3 times a week · do not combine with a scrub'
  },
  {
    id: 'aha', name: 'AHA · glycolic and lactic acid', for: 'Rough, dull texture',
    key: 'Clears surface buildup for smoother, brighter skin',
    note: 'Night only · sunscreen the next day is a must'
  },
  {
    id: 'ha', name: 'Hyaluronic acid', for: 'Tight, oily-dehydrated skin',
    key: 'Pulls water in and holds it there',
    note: 'Always seal it with a moisturizer'
  },
  {
    id: 'panthenol', name: 'Panthenol (B5)', for: 'Red, sensitive skin that lacks water',
    key: 'Calms and restores the moisture barrier',
    note: 'Avoid fragranced products'
  },
  {
    id: 'ceramide', name: 'Ceramides', for: 'Dry skin and a broken barrier',
    key: 'Fills barrier gaps and blocks water loss',
    note: 'Apply within 3 minutes of washing'
  },
  {
    id: 'squalane', name: 'Squalane', for: 'Dry skin that cracks',
    key: 'Covers the skin with an oil close to your own sebum',
    note: 'Keep it thin on oily areas'
  },
  {
    id: 'madecassoside', name: 'Madecassoside', for: 'Red, stinging skin',
    key: 'Cica-derived calming for irritated skin',
    note: 'Do not layer with high-strength acids'
  },
  {
    id: 'bakuchiol', name: 'Bakuchiol', for: 'Lines and firmness',
    key: 'A plant-based, gentler alternative to retinol for firmness',
    note: 'Night only · keep retinol and acids on other days'
  },
  {
    id: 'egf', name: 'EGF', for: 'Moisture and recovery',
    key: 'A growth-factor-related protein — used in recovery and moisturizing creams',
    note: 'Step after bakuchiol, sealed with a cream'
  },
  {
    id: 'oatmeal', name: 'Colloidal oatmeal', for: 'Itching and dryness',
    key: 'Oat-derived calming for itch',
    note: 'Moisturize within 5 minutes of a lukewarm wash'
  },
  {
    id: 'allantoin', name: 'Allantoin · bisabolol', for: 'Stinging, itchy irritation',
    key: 'Settles irritated skin',
    note: 'Use a fragrance-free calming cream'
  },
  {
    id: 'aloe', name: 'Aloe vera', for: 'Hot skin',
    key: 'Cools and hydrates to bring heat down',
    note: 'Chill it, apply thin, never use ice'
  },
  {
    id: 'urea', name: 'Urea (10–20%)', for: 'Keratosis pilaris and calluses',
    key: 'Softens hard keratin and adds moisture',
    note: 'Arms, legs and feet only · never on the face'
  },
  {
    id: 'lactic', name: 'Lactic acid (AHA)', for: 'KP with redness',
    key: 'A gentler acid that loosens buildup and draws water in',
    note: 'Within 3 minutes of showering · avoid broken skin'
  },
  {
    id: 'ketoconazole', name: 'Ketoconazole', for: 'Seborrheic dandruff',
    key: 'Reduces the yeast behind dandruff',
    note: 'Pharmacy shampoo · 2–3 times a week, leave 3–5 minutes'
  },
  {
    id: 'zincpyrithione', name: 'Zinc pyrithione · salicylic acid', for: 'Greasy flakes and scalp buildup',
    key: 'Handles dandruff yeast and old buildup together',
    note: 'Scalp only · keep off face and neck'
  },
  {
    id: 'vaseline', name: 'Petrolatum (occlusive)', for: 'Cracked heels',
    key: 'Seals water in so it cannot escape',
    note: 'Thin over cream, then cotton socks'
  }
];

/* ---------------- PART 1. Hydration ingredients (9) ----------------
   role = one-line core role (card header badge), desc = explanation,
   for = recommended skin types, pairs = good pairings, shop = SHOP_LINKS id. */
var HYDRATION = [
  {
    id: 'ha', name: 'Hyaluronic acid', en: 'Hyaluronic Acid',
    role: "Pulls water to itself and fills the tightness under the surface",
    key: 'Hydration',
    for: 'Dry · combination · tight underneath',
    desc: 'The best-known hydrating ingredient. It attracts and holds water, and its molecular size and formula decide how it acts on the skin.',
    pairs: ['Glycerin', 'Panthenol', 'Ceramide'],
    note: 'Always seal it with a moisturizer.',
    shop: 'ha-serum'
  },
  {
    id: 'glycerin', name: 'Glycerin', en: 'Glycerin',
    role: "The classic humectant, drawing water from the air and deeper skin",
    key: 'Humectant',
    for: 'All skin types',
    desc: 'The most widely used moisturizing ingredient in cosmetics. It draws water from the air and skin around it to raise water content in the outer layer and keep skin soft.',
    pairs: ['Hyaluronic acid', 'Ceramide'],
    shop: 'glycerin-serum'
  },
  {
    id: 'panthenol', name: 'Panthenol', en: 'Panthenol',
    role: "Turns into vitamin B5 in the skin to soothe and hold moisture",
    key: 'Soothe · hydrate',
    for: 'Dry · sensitive · damaged barrier',
    desc: 'It converts to pantothenic acid (vitamin B5) in the skin. It helps retain water and supports barrier function, and is used to calm dry or irritated skin.',
    pairs: ['Ceramide', 'Madecassoside'],
    note: 'Avoid fragranced products',
    shop: 'panthenol'
  },
  {
    id: 'betaglucan', name: 'Beta-glucan', en: 'Beta-Glucan',
    role: "An oat and yeast polysaccharide that holds water and calms",
    key: 'Hydrate · calm',
    for: 'Dry · sensitive',
    desc: 'A polysaccharide from oats or yeast. It supplies water while supporting barrier care and calming at the same time.',
    pairs: ['Panthenol', 'Hyaluronic acid'],
    shop: 'betaglucan'
  },
  {
    id: 'urea', name: 'Urea', en: 'Urea',
    role: "Skin's own moisturizing factor: hydrates low, softens keratin high",
    key: 'Hydrate · soften',
    for: 'Dry · rough · very flaky skin',
    desc: 'A natural moisturizing factor that already exists in the outer skin layer. At low levels it holds water; at high levels it softens keratin much more strongly.',
    pairs: ['Glycerin', 'Ceramide'],
    note: 'Keep 10–20% products on arms, legs and feet — never on the face',
    shop: 'urea-lotion'
  },
  {
    id: 'sodiumpca', name: 'Sodium PCA', en: 'Sodium PCA',
    role: "Part of skin's own NMF, keeping water in the stratum corneum",
    key: 'Holds water',
    for: 'Dry · combination',
    desc: 'A component of the skin\'s natural moisturizing factor. It holds water in the outer layer and keeps skin comfortable and supple.',
    pairs: ['Glycerin', 'Hyaluronic acid'],
    shop: 'sodium-pca'
  },
  {
    id: 'trehalose', name: 'Trehalose', en: 'Trehalose',
    role: "A sugar humectant that slows water from evaporating",
    key: 'Moisture lock',
    for: 'Dry · sensitive',
    desc: 'A sugar used in cosmetics to hold water and protect the skin. It helps limit dryness and keeps a moisturized feel.',
    pairs: ['Hyaluronic acid', 'Panthenol'],
    shop: 'trehalose'
  },
  {
    id: 'propanediol', name: 'Propanediol', en: 'Propanediol',
    role: "A humectant and solvent that helps ingredients spread and sink in",
    key: 'Boosts absorption',
    for: 'Most skin types',
    desc: 'It works as both a humectant and a solvent. It improves how a product spreads and feels, and helps the skin hold water.',
    pairs: ['Glycerin', 'Hyaluronic acid'],
    shop: 'propanediol'
  },
  {
    id: 'butyleneglycol', name: 'Butylene glycol', en: 'Butylene Glycol',
    role: "Gives a dewy feel and dissolves and disperses the other ingredients",
    key: 'Dewy · solvent',
    for: 'Most skin types',
    desc: 'A moisturizing ingredient that also dissolves and disperses other ingredients. It appears in serums, toners and many other formulas.',
    pairs: ['Hyaluronic acid', 'Niacinamide'],
    shop: 'butylene-glycol'
  }
];

/* ---------------- PART 2. Barrier and oil-protection ingredients (9) ---------------- */
var BARRIER = [
  {
    id: 'ceramide', name: 'Ceramide', en: 'Ceramide',
    role: "Fills the lipids of the stratum corneum to rebuild a broken barrier",
    key: 'Barrier repair',
    for: 'Dry · sensitive · damaged barrier',
    desc: 'A major lipid in the outer skin layer. It supports the lipid structure between cells and reduces water loss.',
    pairs: ['Cholesterol', 'Fatty acids', 'Panthenol'],
    note: 'Thin layer within 3 minutes of washing, twice a day',
    shop: 'ceramide'
  },
  {
    id: 'cholesterol', name: 'Cholesterol', en: 'Cholesterol',
    role: "The third barrier lipid, supporting the protective film",
    key: 'Barrier lipid',
    for: 'Dry · damaged barrier',
    desc: 'Along with ceramides and fatty acids it builds the barrier\'s lipid structure, supporting the protective film and reducing water loss.',
    pairs: ['Ceramide', 'Fatty acids'],
    shop: 'cholesterol'
  },
  {
    id: 'fattyacids', name: 'Fatty acids', en: 'Fatty Acids',
    role: "Builds the lipid structure and softens rough texture",
    key: 'Lipid barrier',
    for: 'Dry · rough skin',
    desc: 'Linoleic, oleic and stearic acid are the best known. They form the barrier\'s lipid structure and keep skin supple.',
    pairs: ['Ceramide', 'Cholesterol'],
    note: 'Use oils within 6 months of opening',
    shop: 'fatty-acids'
  },
  {
    id: 'squalane', name: 'Squalane', en: 'Squalane',
    role: "A light oil film close to skin's own oil, with little stick",
    key: 'Moisture seal',
    for: 'Dry · combination · dehydrated',
    desc: 'An emollient that softens the surface and reduces water loss. It is relatively light and works across many skin types.',
    pairs: ['Ceramide', 'Hyaluronic acid'],
    shop: 'squalane'
  },
  {
    id: 'shea', name: 'Shea butter', en: 'Shea Butter',
    role: "A rich plant butter that seals very dry skin",
    key: 'Rich seal',
    for: 'Dry · very dry skin',
    desc: 'A plant fat that wraps the surface and reduces water loss, protecting dry and rough skin.',
    pairs: ['Ceramide', 'Glycerin'],
    note: 'Small amounts on the cheeks, generous on arms and legs',
    shop: 'shea-butter'
  },
  {
    id: 'phytosphingosine', name: 'Phytosphingosine', en: 'Phytosphingosine',
    role: "A lipid the skin turns into ceramides, supporting barrier and condition",
    key: 'Barrier support',
    for: 'Sensitive · dry skin',
    desc: 'A lipid-related ingredient tied to ceramide structure, used in products for barrier and skin condition.',
    pairs: ['Ceramide', 'Cholesterol'],
    shop: 'phytosphingosine'
  },
  {
    id: 'petrolatum', name: 'Petrolatum', en: 'Petrolatum',
    role: "The strongest occlusive seal, blocking water loss",
    key: 'Strongest seal',
    for: 'Very dry · damaged skin',
    desc: 'It forms a strong film on the surface and greatly reduces water loss, which helps dry or cracked skin.',
    pairs: ['Glycerin', 'Panthenol'],
    note: 'Thin over the whole face, thick on cracks only',
    shop: 'vaseline'
  },
  {
    id: 'mineraloil', name: 'Mineral oil', en: 'Mineral Oil',
    role: "A stable, gentle oil film that slows water loss",
    key: 'Oil barrier',
    for: 'Dry · very dry skin',
    desc: 'It forms an oil film on the surface to reduce water loss and keep skin soft. Cosmetic-grade refined mineral oil is generally well tolerated.',
    pairs: ['Glycerin', 'Ceramide'],
    shop: 'mineral-oil'
  },
  {
    id: 'dimethicone', name: 'Dimethicone', en: 'Dimethicone',
    role: "A smooth silicone film for spread and a softer skin texture",
    key: 'Smooth finish',
    for: 'Dry · sensitive · rough skin',
    desc: 'A classic ingredient that forms a thin film on the surface, reduces water loss and improves spread, leaving skin smooth.',
    pairs: ['Glycerin', 'Panthenol'],
    shop: 'dimethicone'
  }
];

/* ---------------- PART 3. Brightening and dark spot ingredients (9) ---------------- */
var BRIGHT = [
  {
    id: 'vitaminc', name: 'Vitamin C', en: 'Vitamin C',
    role: "An antioxidant that supports brightening — sunscreen is the main protection",
    key: 'Brightening',
    for: 'Spots · dullness · loss of firmness',
    desc: 'An antioxidant that acts on melanin production and supports collagen synthesis, used alongside sunscreen for dull tone, dark spots and aging. It does not replace sun protection.',
    pairs: ['Vitamin E', 'Ferulic acid'],
    note: 'Morning antioxidant support — sunscreen is the basic step',
    shop: 'vitaminc'
  },
  {
    id: 'niacinamide', name: 'Niacinamide', en: 'Niacinamide',
    role: "Blocks melanin transfer and handles oil and barrier too",
    key: 'Pigment · oil',
    for: 'Combination · oily · spot-prone',
    desc: 'A form of vitamin B3. It limits melanosome transfer to keratinocytes and also supports barrier function and oil control. Most of the evidence is at 2–5%; high strengths such as 20% can irritate and need care.',
    pairs: ['Ceramide', 'Vitamin C', 'Panthenol'],
    shop: 'niacinamide'
  },
  {
    id: 'arbutin', name: 'Alpha-arbutin', en: 'Alpha-Arbutin',
    role: "Inhibits tyrosinase to fade spots and melasma",
    key: 'Spots · melasma',
    for: 'Spots and melasma',
    desc: 'It limits tyrosinase activity involved in melanin production, used for dull tone and dark spots.',
    pairs: ['Niacinamide', 'Vitamin C'],
    note: 'High concentrations can irritate — start small',
    shop: 'alpha-arbutin'
  },
  {
    id: 'tranexamic', name: 'Tranexamic acid', en: 'Tranexamic Acid',
    role: "Supports the pigment pathway so melasma and dark marks look more even",
    key: 'Melasma · marks',
    for: 'Melasma · spots · dark patches',
    desc: 'It acts on the pigment-production pathway, used for tone care on melasma and dark spots.',
    pairs: ['Niacinamide', 'Alpha-arbutin'],
    shop: 'tranexamic'
  },
  {
    id: 'azelaic', name: 'Azelaic acid', en: 'Azelaic Acid',
    role: "Evens shedding and cares for the tone of acne red marks",
    key: 'Red marks · tone',
    for: 'Acne · redness · dark spots',
    desc: 'It helps even out shedding and inhibits tyrosinase, used for tone care on red marks and dark spots in acne-prone skin.',
    pairs: ['Niacinamide', 'Panthenol'],
    note: 'Start every other day with a small amount · 10% is OTC in the US; 15–20% requires a prescription (Rx)',
    shop: 'azelaic'
  },
  {
    id: 'kojic', name: 'Kojic acid', en: 'Kojic Acid',
    role: "Inhibits the melanin enzyme to lift dull tone",
    key: 'Brightens tone',
    for: 'Dullness · dark spots',
    desc: 'It limits tyrosinase activity involved in melanin production, used in spot and pigmentation products.',
    pairs: ['Niacinamide', 'Panthenol'],
    note: 'For sensitive skin, start once a day',
    shop: 'kojic-acid'
  },
  {
    id: 'glutathione', name: 'Glutathione', en: 'Glutathione',
    role: "A body antioxidant that defends against oxidative stress",
    key: 'Antioxidant',
    for: 'Dull skin · antioxidant support',
    desc: 'An antioxidant that occurs in the body. It protects cells from oxidative stress and is used in skin tone products.',
    pairs: ['Vitamin C', 'Vitamin E'],
    shop: 'glutathione'
  },
  {
    id: 'bisabolol', name: 'Alpha-bisabolol', en: 'Bisabolol',
    role: "Chamomile-derived calming for sensitive, uneven tone",
    key: 'Calm · tone',
    for: 'Sensitive · dull skin',
    desc: 'Found in chamomile and known for its calming action. It is also used as a tone-care ingredient.',
    pairs: ['Panthenol', 'Centella'],
    note: 'Look for it in the ingredient list of a calming cream'
  },
  {
    id: 'butylresorcinol', name: '4-Butylresorcinol', en: '4-Butylresorcinol',
    role: "A potent enzyme inhibitor for stubborn pigment and melasma",
    key: 'Dark spots',
    for: 'Pigmentation and melasma',
    desc: 'It limits tyrosinase and related enzyme activity involved in melanin production, used in melasma and spot products.',
    pairs: ['Panthenol', 'Ceramide'],
    note: 'Small amounts on localized pigment, after a patch test'
  }
];

/* ---------------- PART 4. Wrinkle and firmness ingredients (8) ---------------- */
var WRINKLE = [
  {
    id: 'retinol', name: 'Retinol', en: 'Retinol',
    role: "A vitamin A derivative that speeds turnover, softening lines and texture",
    key: 'Lines · firmness',
    for: 'Fine lines · loss of firmness',
    desc: 'The best-known vitamin A derivative. It supports cell turnover for fine lines and texture. It can irritate, so start small and build to twice a week.',
    pairs: ['Ceramide', 'Panthenol'],
    note: 'Night only · avoid in pregnancy and breastfeeding',
    shop: 'retinol'
  },
  {
    id: 'retinal', name: 'Retinal', en: 'Retinal',
    role: "A retinoid with a short conversion step — effect and irritation depend on strength and formula",
    key: 'Lines · turnover',
    for: 'Loss of firmness · fine lines',
    desc: 'A vitamin A one step closer to the active form than retinol, so the conversion step is shorter. The real effect and irritation depend on the strength and formula, and irritation can come on quickly at first — start small.',
    pairs: ['Ceramide', 'Panthenol'],
    note: 'Start with 1–2 times a week, small amounts',
    shop: 'retinal'
  },
  {
    id: 'retinylp', name: 'Retinyl palmitate', en: 'Retinyl Palmitate',
    role: "A mild vitamin A ester — the evidence for wrinkle improvement is limited",
    key: 'Mild retinoid',
    for: 'Early anti-aging',
    desc: 'A milder vitamin A ester found in many anti-aging products. Irritation is low, but the evidence for wrinkle improvement is limited, so treat it as a gentle supporting ingredient and check each product.',
    pairs: ['Ceramide', 'Glycerin'],
    note: 'Look for it in a cream or essence formula rather than on its own'
  },
  {
    id: 'peptide', name: 'Peptide', en: 'Peptide',
    role: "Amino acid fragments that support firmness and skin condition",
    key: 'Firmness',
    for: 'Loss of firmness · fine lines',
    desc: 'Short protein fragments of a few amino acids that support skin condition and firmness. There are many kinds, so check the peptide blend on the label.',
    pairs: ['Niacinamide', 'Hyaluronic acid'],
    shop: 'peptide'
  },
  {
    id: 'adenosine', name: 'Adenosine', en: 'Adenosine',
    role: "A signalling ingredient Korea lists for wrinkle care",
    key: 'Wrinkle care',
    for: 'Fine lines · loss of firmness',
    desc: 'A recognized functional ingredient for wrinkle care that works through cell signaling to support firmness and lines. It is on Korea\'s functional cosmetic ingredient list.',
    pairs: ['Peptide', 'Ceramide'],
    shop: 'adenosine'
  },
  {
    id: 'bakuchiol', name: 'Bakuchiol', en: 'Bakuchiol',
    role: "A plant retinol alternative, gentle on firmness and texture",
    key: 'Plant retinol',
    for: 'Loss of firmness · texture',
    desc: 'A plant-derived alternative to retinol for firmness and texture. It is less irritating than retinol, so sensitive skin can try it too.',
    pairs: ['Hyaluronic acid', 'Ceramide'],
    note: 'Do not overlap with retinol on the same day',
    shop: 'bakuchiol'
  },
  {
    id: 'vitamine', name: 'Vitamin E', en: 'Tocopherol',
    role: "An oil-soluble antioxidant that limits lipid oxidation",
    key: 'Antioxidant',
    for: 'Dry · aging concerns',
    desc: 'An oil-soluble antioxidant that protects skin lipids from oxidizing. Paired with vitamin C and ferulic acid, the antioxidant effect lasts longer.',
    pairs: ['Vitamin C', 'Ferulic acid'],
    note: 'Keep oil capsules somewhere cool after opening',
    shop: 'vitamin-e'
  },
  {
    id: 'ferulic', name: 'Ferulic acid', en: 'Ferulic Acid',
    role: "A plant antioxidant that keeps vitamins C and E working longer",
    key: 'Boosts C & E',
    for: 'Photoaging · dullness',
    desc: 'An antioxidant found in plant cell walls that stabilizes vitamins C and E and works with them. It is used for photoaging and dull tone.',
    pairs: ['Vitamin C', 'Vitamin E'],
    shop: 'ferulic'
  }
];

/* ---------------- PART 5. Exfoliating and pore ingredients (6) ---------------- */
var EXFOL = [
  {
    id: 'salicylic', name: 'Salicylic acid', en: 'Salicylic Acid',
    role: "An oil-soluble BHA that clears oil and blackheads inside pores",
    key: 'Clears pores',
    for: 'Oily · blackheads · acne',
    desc: 'An oil-soluble BHA that dissolves oil and keratin inside the pore, used for blackheads and congestion. It is the classic exfoliant for oily, acne-prone skin.',
    pairs: ['Panthenol', 'Niacinamide'],
    note: 'Start with 2–3 evenings a week, sunscreen by day',
    shop: 'bha'
  },
  {
    id: 'glycolic', name: 'Glycolic acid', en: 'Glycolic Acid',
    role: "A small water-soluble AHA that clears buildup fast",
    key: 'Fast exfoliation',
    for: 'Dullness · rough texture',
    desc: 'A small-molecule water-soluble AHA that clears old buildup quickly for smoother texture. It irritates more, so start small.',
    pairs: ['Hyaluronic acid', 'Panthenol'],
    note: 'Night only · sunscreen the next day is a must',
    shop: 'aha-toner'
  },
  {
    id: 'lactic', name: 'Lactic acid', en: 'Lactic Acid',
    role: "A hydrating AHA that smooths gently",
    key: 'Hydrating AHA',
    for: 'Dry · rough skin',
    desc: 'An AHA that also adds moisture, so it smooths buildup gently and tightens less. It suits dry and rough skin.',
    pairs: ['Ceramide', 'Glycerin'],
    note: 'For sensitive skin, start at 5% or lower',
    shop: 'lactic'
  },
  {
    id: 'mandelic', name: 'Mandelic acid', en: 'Mandelic Acid',
    role: "A large AHA that exfoliates slowly and mildly",
    key: 'Mild AHA',
    for: 'Texture · dullness',
    desc: 'A larger-molecule AHA that penetrates slowly, so it smooths buildup and texture gently.',
    pairs: ['Panthenol', 'Hyaluronic acid'],
    note: 'Start once a week',
    shop: 'mandelic'
  },
  {
    id: 'pha', name: 'PHA', en: 'Polyhydroxy Acid',
    role: "Hydrating exfoliation, an AHA alternative for sensitive skin",
    key: 'Calm exfoliant',
    for: 'Dry · sensitive · rough skin',
    desc: 'A large polysaccharide-derived exfoliant that draws water in while smoothing buildup. It is usually gentler than AHA, but skin can still sting or flake depending on how it is doing.',
    pairs: ['Panthenol', 'Ceramide'],
    shop: 'pha-toner'
  },
  {
    id: 'lha', name: 'LHA', en: 'Capryloyl Salicylic Acid',
    role: "An oil-soluble acid from salicylic that clears buildup around pores",
    key: 'Pore exfoliant',
    for: 'Oily · pores · texture',
    desc: 'An oil-soluble exfoliant derived from salicylic acid that gently clears old buildup and oil around the pores.',
    pairs: ['Panthenol', 'Niacinamide'],
    shop: 'lha-pad'
  }
];

/* ---------------- PART 6. Soothing and sensitive skin ingredients (9) ---------------- */
var SOOTHE = [
  {
    id: 'centella', name: 'Centella asiatica extract', en: 'Centella Asiatica Extract',
    role: "The classic cica soother, helping recovery and the barrier",
    key: 'Soothing',
    for: 'Sensitive · reddened skin',
    desc: 'The classic cica soother. It supports recovery and barrier care in irritated skin and is the key ingredient in cica creams.',
    pairs: ['Panthenol', 'Ceramide'],
    shop: 'madecassoside'
  },
  {
    id: 'madecassoside', name: 'Madecassoside', en: 'Madecassoside',
    role: "The key cica compound that calms irritation and protects",
    key: 'Calm · protect',
    for: 'Sensitive · irritated skin',
    desc: 'One of the key compounds in centella. It calms irritation and helps protect the skin.',
    pairs: ['Panthenol', 'Allantoin'],
    shop: 'madecassoside'
  },
  {
    id: 'asiaticoside', name: 'Asiaticoside', en: 'Asiaticoside',
    role: "An active cica component for recovery and skin condition",
    key: 'Recovery',
    for: 'Sensitive · barrier care',
    desc: 'An active centella compound that supports recovery and skin condition. It commonly appears alongside madecassoside in cica products.',
    pairs: ['Madecassoside', 'Panthenol'],
    note: 'Check for a cica or centella product by its ingredient list'
  },
  {
    id: 'allantoin', name: 'Allantoin', en: 'Allantoin',
    role: "Covers and protects, soothing dryness and irritation",
    key: 'Protect · calm',
    for: 'Sensitive · dry',
    desc: 'It protects and calms the skin, making dry and irritated skin more comfortable. It is common in calming creams and ointments.',
    pairs: ['Panthenol', 'Beta-glucan'],
    shop: 'allantoin'
  },
  {
    id: 'greentea', name: 'Green tea extract', en: 'Green Tea Extract',
    role: "Catechin polyphenols that calm, defend and cut oil",
    key: 'Calm · oil control',
    for: 'Oily · sensitive · breakout-prone',
    desc: 'An antioxidant and calming ingredient rich in catechin polyphenols, used for skin with oil and breakouts.',
    pairs: ['Niacinamide', 'Panthenol'],
    shop: 'green-tea'
  },
  {
    id: 'oatmeal', name: 'Colloidal oatmeal', en: 'Colloidal Oatmeal',
    role: "Ground oat that forms a film over very dry, uncomfortable skin",
    key: 'Soothes dryness',
    for: 'Very dry · sensitive',
    desc: 'Finely milled oats form a protective film that makes extreme dryness and the discomfort it brings feel more comfortable. It is the classic ingredient in sensitive, dry-skin lotions.',
    pairs: ['Ceramide', 'Panthenol'],
    note: 'Choose a fragrance-free colloidal oatmeal product',
    shop: 'oatmeal'
  },
  {
    id: 'aloe', name: 'Aloe vera', en: 'Aloe Vera',
    role: "Polysaccharide water that cools heat and dryness",
    key: 'Cooling soothe',
    for: 'Heat · dryness',
    desc: 'Rich in polysaccharides, it supplies water and calms heat and dryness. It is the base of water gels and soothing gels.',
    pairs: ['Hyaluronic acid', 'Panthenol'],
    shop: 'aloe'
  },
  {
    id: 'licorice', name: 'Licorice root extract', en: 'Licorice Root Extract',
    role: "Calms and limits melanin, easing a red tone",
    key: 'Calm · brighten',
    for: 'Sensitive · dullness · dark spots',
    desc: 'A calming extract from licorice that also limits melanin production, so it is used for red tone and dark spots together.',
    pairs: ['Niacinamide', 'Panthenol'],
    note: 'Sometimes listed as diglycyrrhizate on the label',
    shop: 'licorice'
  },
  {
    id: 'bisabolol', name: 'Bisabolol', en: 'Bisabolol',
    role: "Chamomile calming that protects red, irritated skin",
    key: 'Calms redness',
    for: 'Sensitive · red skin',
    desc: 'A calming compound in chamomile that protects red and irritated skin. It is a soothing ingredient, not a fragrance.',
    pairs: ['Allantoin', 'Panthenol'],
    note: 'Look for it in the ingredient list of a calming cream'
  }
];

/* ---------------- PART 7. Antioxidant and protective ingredients (4) ---------------- */
var ANTIOX = [
  {
    id: 'q10', name: 'Coenzyme Q10', en: 'Coenzyme Q10',
    role: "Supports cell energy and fights the oxidative stress that ages skin",
    key: 'Antioxidant · firmness',
    for: 'Aging · loss of firmness',
    desc: 'It is involved in cellular energy metabolism and antioxidant defense, protecting against aging and loss of firmness. Levels fall with age, which is why it is used in skin care.',
    pairs: ['Vitamin E', 'Vitamin C'],
    shop: 'coq10'
  },
  {
    id: 'resveratrol', name: 'Resveratrol', en: 'Resveratrol',
    role: "A grape polyphenol that defends against oxidative stress",
    key: 'Antioxidant defense',
    for: 'Aging · dullness',
    desc: 'A polyphenol found in grape skin and similar plants. It defends against oxidative stress for aging and dull tone.',
    pairs: ['Vitamin C', 'Vitamin E'],
    note: 'Sensitive to light and heat — store somewhere cool',
    shop: 'resveratrol'
  },
  {
    id: 'astaxanthin', name: 'Astaxanthin', en: 'Astaxanthin',
    role: "An antioxidant supporting ingredient — it does not replace sunscreen",
    key: 'Antioxidant support',
    for: 'Aging · photoaging',
    desc: 'A carotenoid from marine microalgae that supports the skin against oxidative stress as an antioxidant. It does not replace sunscreen.',
    pairs: ['Vitamin E', 'Squalane'],
    note: 'Strongly orange — use small amounts',
    shop: 'astaxanthin'
  },
  {
    id: 'catechin', name: 'Green tea catechin', en: 'Green Tea Catechin',
    role: "Green tea's signature polyphenol against environment and breakouts",
    key: 'Breakout defense',
    for: 'Oily · breakout-prone · aging',
    desc: 'The signature green tea polyphenol. It defends against environmental stress and breakouts and helps oil condition.',
    pairs: ['Niacinamide', 'Panthenol'],
    note: 'A product that states its catechin content is easiest to manage',
    shop: 'catechin'
  }
];
/* ---------------- Synergy base care by concern (2026-12-10, cleanser added 2026-12-13) ----------------
   Every result card gets the cleanser, hydrating serum and moisturiser that work better together
   with that concern or active. ids = result ids that use the group, cleanser/serum/cream = product
   ids in order (one already shown as the card's own pick is skipped), why = two lines on why the
   set helps, hydTxt/moTxt = the formulation hint added to the routine step names. The cleanser
   slot only appears on face concerns — never on the cleanser-picking cards (kind 'wash') or on
   body, scalp, hair and eye concerns.
   2026-12-23 — the heading card is gone; the base routine rows appear inside each concern card only. */
var SYNERGY = {
  groups: [
    {
      key: 'trouble', name: 'Breakouts · whiteheads · oil · pores',
      ids: ['blackhead', 'red', 'pus', 'mild', 'redness', 'flake-oil', 'pore-oily', 'open',
        'comedo-black', 'comedo-white', 'itch-follicle', 'foll-shave', 'pore-hair',
        'pore-hair-shave', 'heat-inflamed', 'nodule'],
      why: [
        'Salicylic acid and benzoyl peroxide cut oil — and can strip water at the same time.',
        'Wash 30 seconds with a low-pH foam, refill with a hydrating serum, seal with a gel cream.'
      ],
      cleanser: [
        { id: 'cleanser-acne', role: 'Cleanser · low-pH gel for oily skin' },
        { id: 'cleanser-dry', role: 'Cleanser · gentle cream' }
      ],
      serum: [
        { id: 'ha-serum', role: 'Hydrating serum · low-molecular HA' },
        { id: 'green-tea', role: 'Hydrating serum · green tea HA' }
      ],
      cream: [
        { id: 'gel-cream', role: 'Moisturiser · non-comedogenic gel cream' },
        { id: 'dimethicone', role: 'Moisturiser · light facial cream' }
      ],
      hydTxt: 'Hydrating serum (low-molecular HA)', moTxt: 'Moisturiser (light gel cream)'
    },
    {
      key: 'barrier', name: 'Dryness · barrier · flakes · retinol/acids',
      ids: ['dry', 'flake-dry', 'flake-dull', 'dry-tight', 'dry-watery', 'dry-lift', 'dry-red',
        'barrier', 'itch-dry', 'healed', 'wrinkle-dry',
        'hyd-ha', 'hyd-glycerin', 'hyd-panthenol', 'hyd-betaglucan', 'hyd-urea',
        'hyd-sodiumpca', 'hyd-trehalose', 'hyd-propanediol', 'hyd-butyleneglycol',
        'barrier-ceramide', 'barrier-cholesterol', 'barrier-fattyacids', 'barrier-squalane',
        'barrier-shea', 'barrier-phytosphingosine', 'barrier-petrolatum', 'barrier-mineraloil',
        'barrier-dimethicone',
        'ex-salicylic', 'ex-glycolic', 'ex-lactic', 'ex-mandelic', 'ex-pha', 'ex-lha',
        'wr-retinol', 'wr-retinal', 'wr-retinylp'],
      why: [
        'Dry skin, or retinol and acids, thins the outer layer so water escapes first.',
        'Wash with a milk cleanser so skin is not tight, then a panthenol serum and ceramide cream.'
      ],
      cleanser: [
        { id: 'cleanser-dry', role: 'Cleanser · gentle milk' },
        { id: 'cleanser-acne', role: 'Cleanser · low-pH gel' }
      ],
      serum: [
        { id: 'betaglucan', role: 'Hydrating serum · panthenol/beta-glucan' },
        { id: 'ha-serum', role: 'Hydrating serum · low-molecular HA' }
      ],
      cream: [
        { id: 'ceramide', role: 'Moisturiser · ceramide barrier cream' },
        { id: 'propanediol', role: 'Moisturiser · barrier cream' }
      ],
      hydTxt: 'Hydrating serum (panthenol/beta-glucan)', moTxt: 'Moisturiser (ceramide)'
    },
    {
      key: 'soothe', name: 'Sensitivity · redness · heat',
      ids: ['flush', 'heat-sun', 'heat-flush', 'heat-sudden', 'cd-face', 'itch-contact', 'burn', 'pie',
        'itch-heat', 'so-centella', 'so-madecassoside', 'so-asiaticoside', 'so-allantoin', 'so-greentea',
        'so-oatmeal', 'so-aloe', 'so-licorice', 'so-bisabolol'],
      why: [
        'Heat and redness mean the barrier is already irritated.',
        'Wash 20 seconds in a fragrance-free foam, cool with a centella serum, then a light cream.'
      ],
      cleanser: [
        { id: 'cleanser-acne', role: 'Cleanser · fragrance-free low-pH gel' },
        { id: 'cleanser-dry', role: 'Cleanser · gentle cream' }
      ],
      serum: [
        { id: 'azulene', role: 'Hydrating serum · azulene calming' },
        { id: 'licorice', role: 'Hydrating serum · licorice soothing' }
      ],
      cream: [
        { id: 'soothing', role: 'Moisturiser · fragrance-free soothing' },
        { id: 'allantoin', role: 'Moisturiser · allantoin calming' }
      ],
      hydTxt: 'Hydrating serum (azulene/centella)', moTxt: 'Moisturiser (fragrance-free)'
    },
    {
      key: 'tone', name: 'Dark spots · brightening · firmness',
      ids: ['mark', 'wrinkle-lift', 'pore-loose', 'scar-raised', 'scar-pitted', 'eye-wrinkle',
        'bright-vitaminc', 'bright-niacinamide', 'bright-arbutin', 'bright-tranexamic',
        'bright-azelaic', 'bright-kojic', 'bright-glutathione', 'bright-bisabolol',
        'bright-butylresorcinol',
        'wr-peptide', 'wr-adenosine', 'wr-bakuchiol', 'wr-vitamine', 'wr-ferulic',
        'ao-q10', 'ao-resveratrol', 'ao-astaxanthin', 'ao-catechin'],
      why: [
        'Niacinamide, vitamin C and retinol even out tone but dry and sting.',
        'A mild low-pH wash, a serum to help it absorb, then a light barrier cream.'
      ],
      cleanser: [
        { id: 'cleanser-acne', role: 'Cleanser · low-pH gel' },
        { id: 'cleanser-dry', role: 'Cleanser · gentle cream' }
      ],
      serum: [
        { id: 'niacinamide', role: 'Hydrating serum · niacinamide' },
        { id: 'ha-serum', role: 'Hydrating serum · low-molecular HA' }
      ],
      cream: [
        { id: 'propanediol', role: 'Moisturiser · light barrier cream' },
        { id: 'dimethicone', role: 'Moisturiser · light facial cream' }
      ],
      hydTxt: 'Hydrating serum (niacinamide)', moTxt: 'Moisturiser (light barrier cream)'
    }
  ]
};

/* Combinations to never use together */
var BANS = [
  { a: 'Salicylic acid 2%', b: 'Benzoyl peroxide', why: 'Dryness, flakes and stinging stack up' },
  { a: 'Salicylic acid 2%', b: 'Retinoid · adapalene', why: 'Irritation accumulates' },
  { a: 'Benzoyl peroxide', b: 'Retinoid', why: 'Irritation, and it can inactivate the retinoid' },
  { a: 'Hydroquinone', b: 'Exfoliation · peels', why: 'Irritates the pigmented area' },
  { a: 'Open wound', b: 'Any acne treatment', why: 'Worsens inflammation and scarring' },
  { a: 'AHA', b: 'Retinol', why: 'Irritation stacks and flaking gets worse' },
  { a: 'BHA', b: 'Retinol · bakuchiol', why: 'Same-day overlap dries and irritates' },
  { a: 'Azelaic acid', b: 'BHA · AHA', why: 'Stinging and redness stack' },
  { a: 'BHA', b: 'High-strength vitamin C', why: 'Irritation overlaps on the same day' },
  { a: 'AHA · BHA', b: 'No sunscreen the next day', why: 'Dark spots and redness' },
  { a: 'Urea · lactic body lotion', b: 'Face', why: 'Keep products for each area separate' },
  { a: 'Scalp shampoo · tonic', b: 'Left on face or back', why: 'Stings and dries where it touches' },
  { a: 'Shaving calluses', b: 'Dry feet', why: 'Raises the risk of wounds and infection' }
];

/* ---------------- My Shelf (products you already own) ----------------
   acts: same names as the result cards' act — links what you own to the recommendation.
   group: the heading used on My Shelf, use: one-line purpose */

var PRODUCTS = [
  { id: 'sa2', name: 'Salicylic acid 2% (Stridex / Paula\'s Choice)', ing: 'Salicylic acid 2%', acts: ['bha'], group: 'OTC actives', use: 'Thin layer on congestion and blackheads' },
  { id: 'bpo', name: 'Benzoyl peroxide 2.5–4% (PanOxyl)', ing: 'Benzoyl peroxide', acts: ['bpo'], group: 'OTC actives', use: 'A dab on a red or pus-filled spot at night' },
  { id: 'adapalene', name: 'Adapalene 0.1% (Differin Gel)', ing: 'Adapalene', acts: ['bakuchiol'], group: 'OTC actives', use: 'Night, thin layer over congestion' },
  { id: 'niacinamide', name: 'Niacinamide 4–10% serum', ing: 'Niacinamide', acts: ['niacinamide'], group: 'OTC actives', use: 'Twice a day on oil and redness' },
  { id: 'azelaic', name: 'Azelaic acid 10% cream', ing: 'Azelaic acid', acts: ['azelaic'], group: 'OTC actives', use: 'Breakouts with redness and marks' },
  { id: 'hydroquinone', name: 'Hydroquinone 2% (Ambi Fade)', ing: 'Hydroquinone 2%', acts: ['hydroquinone'], group: 'OTC actives', use: 'On brown marks only' },
  { id: 'acne-patch', name: 'Hydrocolloid patches', ing: 'Hydrocolloid', acts: ['patch'], group: 'OTC actives', use: 'On a popped or weeping spot' },
  { id: 'panthenol', name: 'Panthenol (B5) cream', ing: 'Panthenol', acts: ['barrier'], group: 'Skincare', use: 'Twice a day on dry or stinging areas' },
  { id: 'cica', name: 'Cica cream', ing: 'Madecassoside', acts: ['soothing'], group: 'Skincare', use: 'On red, stinging areas' },
  { id: 'ceramide', name: 'Ceramide barrier cream', ing: 'Ceramides', acts: ['barrier'], group: 'Skincare', use: 'Thin layer within 3 minutes of washing' },
  { id: 'bha-toner', name: 'BHA toner or serum', ing: 'Salicylic acid', acts: ['bha'], group: 'Skincare', use: 'T-zone and pores, 2–3 times a week' },
  { id: 'aha-toner', name: 'AHA toner or serum', ing: 'Glycolic · lactic acid', acts: ['aha'], group: 'Skincare', use: 'Night only, 2–3 times a week' },
  { id: 'pha-toner', name: 'PHA toner', ing: 'Gluconolactone', acts: ['pha'], group: 'Skincare', use: 'Gently over white flakes' },
  { id: 'niacinamide-serum', name: 'Niacinamide serum', ing: 'Niacinamide', acts: ['niacinamide'], group: 'Skincare', use: 'Twice a day on oil and redness' },
  { id: 'retinol', name: 'Retinol or bakuchiol serum', ing: 'Retinol · bakuchiol', acts: ['bakuchiol'], group: 'Skincare', use: 'Night only, alternate days from acids' },
  { id: 'vitc', name: 'High-strength vitamin C serum', ing: 'Ascorbic acid', acts: ['vitaminc'], group: 'Skincare', use: 'Morning, followed by sunscreen' },
  { id: 'oat', name: 'Colloidal oatmeal lotion', ing: 'Oat extract', acts: ['soothing', 'barrier'], group: 'Skincare', use: 'Twice a day when itchy and dry' },
  { id: 'aloe', name: 'Aloe or water gel', ing: 'Aloe · hyaluronic acid', acts: ['soothing', 'ha'], group: 'Skincare', use: 'Thin layer when the skin heats up' },
  { id: 'ha-serum', name: 'Hyaluronic acid serum', ing: 'Hyaluronic acid', acts: ['ha'], group: 'Skincare', use: 'Right after washing, before it dries' }
];

function productById(id) {
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
  return null;
}

/* Reads the ingredient family from a product name typed by the user (for conflicts and matching) */
var ACT_WORDS = [
  { act: 'bha', re: /salicylic|BHA|betaine salicylate/i },
  { act: 'aha', re: /AHA|glycolic|lactic|mandelic/i },
  { act: 'pha', re: /PHA|gluconolactone/i },
  { act: 'bpo', re: /benzoyl|peroxide|panoxyl/i },
  { act: 'nsaid', re: /ibuprofen|nsaid|spot treatment/i },
  { act: 'azelaic', re: /azelaic/i },
  { act: 'niacinamide', re: /niacinamide|nicotinamide|vitamin\s*B3/i },
  { act: 'hydroquinone', re: /hydroquinone|fade cream/i },
  { act: 'bakuchiol', re: /retinol|retinal|bakuchiol|adapalene|retinoid|differin/i },
  { act: 'vitaminc', re: /vitamin\s*C|ascorbic/i },
  { act: 'barrier', re: /panthenol|ceramide|barrier|squalane|B5/i },
  { act: 'soothing', re: /cica|centella|madeca|aloe|oat|soothing|calming/i },
  /* Scar and mark care only — never on active inflammation or open skin */
  { act: 'scar', re: /scar|noscarna|heparin|silicone gel|mederma/i },
  { act: 'ha', re: /hyaluronic|hydrating|aqua/i },
  { act: 'patch', re: /patch/i }
];

function guessActs(name) {
  var s = String(name || ''), out = [];
  for (var i = 0; i < ACT_WORDS.length; i++) {
    if (ACT_WORDS[i].re.test(s) && out.indexOf(ACT_WORDS[i].act) === -1) out.push(ACT_WORDS[i].act);
  }
  return out;
}

/* ---------------- ingredient conflict warnings (red badge on the result) ----------------
   If either side of a·b is active, warn. why: one-line reason, tip: how to split them */

var CONFLICT_WARN = [
  {
    a: ['bha', 'aha'], b: ['bakuchiol'],
    tag: 'BHA/AHA × retinol or bakuchiol',
    why: 'Exfoliation plus a retinoid on the same day adds dryness and irritation.',
    tip: 'Put them on alternate days, and use only one on any given day.'
  },
  {
    a: ['bpo'], b: ['bakuchiol'],
    tag: 'Benzoyl peroxide × retinoid',
    why: 'Benzoyl peroxide can reduce how well retinoids work.',
    tip: 'Split it: benzoyl peroxide in the morning, retinoid at night.'
  },
  {
    a: ['bpo'], b: ['bha', 'aha', 'vitaminc'],
    tag: 'Benzoyl peroxide × acids or vitamin C',
    why: 'Dryness and stinging overlap and damage the barrier.',
    tip: 'Beginners: alternate days.'
  },
  {
    a: ['azelaic'], b: ['aha', 'bha'],
    tag: 'Azelaic acid × strong exfoliation',
    why: 'Stinging and redness overlap and make skin sensitive.',
    tip: 'Split across morning and evening and keep layers thin.'
  },
  {
    a: ['vitaminc'], b: ['aha', 'bha'],
    tag: 'High-strength vitamin C × AHA or BHA',
    why: 'Acids on the same day push irritation up.',
    tip: 'Vitamin C in the morning, exfoliation at night.'
  },
  {
    a: ['hydroquinone'], b: ['bakuchiol'],
    tag: 'Hydroquinone × retinol or bakuchiol',
    why: 'Hydroquinone and a retinoid on the same day raise irritation and rebound pigment risk.',
    tip: 'Alternate days, and use only one on the same spot.'
  },
  {
    a: ['hydroquinone'], b: ['bpo'],
    tag: 'Hydroquinone × benzoyl peroxide',
    why: 'Benzoyl peroxide can oxidize hydroquinone and irritate the skin.',
    tip: 'Benzoyl peroxide in the morning, hydroquinone at night.'
  }
];

/* ---------------- Amazon picks (Ingredients tab, My Shelf, result cards) ----------------
   `amz` holds the Amazon.com ASIN of the named product (checked on amazon.com 2026-12-13);
   app.js turns it into https://www.amazon.com/dp/{ASIN} and adds the Associates tag.
   Entries without `amz` are general categories with no single product, so they keep a
   tagged Amazon.com search built from `q`.
   q: search query · amz: ASIN · ing: ingredient label · product: product line shown to the reader
   acts: same family as the result card · care/kit/…: ids on the tabs that link here */

var SHOP_NOTE = 'As an Amazon Associate I earn from qualifying purchases. Temu links are affiliate links and may earn a commission. iHerb links are affiliate links and may earn a commission. Product links are for ingredient reference only, not medical advice. iHerb prices were checked on 2026-12-23 (iHerb US store, USD) and may change.';
var NAVER_NOTE = '';

var SHOP_LINKS = [
  {
    id: 'panthenol', cmp: 'panthenol', amz: 'B0060OUV5Y', ing: 'Panthenol',
    ih: { url: 'https://iherb.pxf.io/6kODXV', product: 'Purito, Mighty Bamboo Panthenol Cream, 100 ml', price: 18.00, cur: 'USD', size: 100, su: 'ml', ship: 'Free shipping over $25' },
    short: 'Cicaplast Baume B5+', feel: 'rich barrier balm for dry, tight skin',
    desc: '5% panthenol with shea in a thick balm that seals cracked, flaky skin and calms redness — it can look faintly white, so keep it thin on oily skin.',
    vs: { 'ceramide': "The panthenol 5% balm is for small, raw patches; the ceramide cream comes in 230 ml for daily face and body — balm for stinging days, ceramide for everyday moisture.", 'madecassoside': "The 5% panthenol balm (Cicaplast) seals cracked, flaky skin; Madeca is lighter for red, oily days — dryness calls for the balm, redness for Madeca." },
    product: 'La Roche-Posay Cicaplast Baume B5+', q: 'La Roche-Posay Cicaplast Baume B5+',
    acts: ['barrier'], care: ['panthenol'], kit: ['panthenol'], hyd: ['panthenol']
  },
  {
    id: 'madecassoside', cmp: 'centella', amz: 'B07ZKHPV9Y', ing: 'Centella · madecassoside',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fskin1004-madagascar-centella-ampoule-1-85-fl-oz-55-ml%2F104715&partnerpropertyid=9292943', product: 'SKIN1004, Madagascar Centella Ampoule, 55 ml', price: 13.77, cur: 'USD', size: 55, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Centella',
    short: 'SKIN1004 Centella ampoule', feel: 'light centella soothing ampoule',
    desc: 'Centella ampoule — madecassic acid and asiaticoside in a watery base. Light and calming for redness, and easy to layer under a cream.',
    product: 'SKIN1004 Madagascar Centella Ampoule', q: 'SKIN1004 Madagascar Centella Ampoule',
    so: ['centella', 'madecassoside', 'asiaticoside'],
    acts: ['soothing'], care: ['madecassoside'], kit: ['cica']
  },
  {
    id: 'ceramide', cmp: 'ceramide', amz: 'B00TTD9BRC', ing: 'Ceramides',
    ih: { url: 'https://iherb.pxf.io/E0mWGe', product: 'CosRx, Balancium Comfort Ceramide Cream, 80 g', price: 34.00, cur: 'USD', size: 80, su: 'g', ship: 'Free shipping over $25' },
    short: 'CeraVe Moisturizing Cream', feel: 'daily ceramide barrier cream',
    desc: 'Three ceramides with hyaluronic acid in a fragrance-free cream that is thick yet absorbs well — a daily face-and-body barrier pick.',
    product: 'CeraVe Moisturizing Cream', q: 'CeraVe Moisturizing Cream',
    acts: ['barrier'], care: ['ceramide'], kit: ['ceramide'], bar: ['ceramide']
  },
  {
    id: 'niacinamide', cmp: 'niacinamide', amz: 'B01MDTVZTZ', ing: 'Niacinamide',
    ih: { url: 'https://iherb.pxf.io/2REJXg', product: 'Advanced Clinicals, 5% Niacinamide Serum, 52 ml', price: 13.99, cur: 'USD', size: 52, su: 'ml', ship: 'Free shipping over $25' },
    short: 'The Ordinary Niacinamide 10%', feel: 'light serum for oil and marks',
    desc: '10% niacinamide with 1% zinc in a watery serum. It targets oil and uneven tone but can sting — start with a small amount once a day.',
    vs: { 'alpha-arbutin': "Niacinamide for broad tone and oil, alpha-arbutin for isolated dark patches on folds — niacinamide all over, arbutin spot by spot." },
    product: 'The Ordinary Niacinamide 10% + Zinc 1%', q: 'The Ordinary Niacinamide 10% Zinc 1%',
    acts: ['niacinamide'], care: [], kit: ['niacinamide'], bri: ['niacinamide']
  },
  {
    id: 'bha', cmp: 'bha', amz: 'B00949CTQQ', ing: 'BHA (salicylic acid)',
    short: 'Paula\'s Choice 2% BHA', feel: 'liquid exfoliant for pores and oil',
    desc: 'A 2% salicylic liquid that clears pore oil and blackheads fast but stings on sensitive skin — two or three nights a week, with panthenol after.',
    vs: { 'scalp-scaler': "Paula's Choice is a daily pore-clearing liquid; Labo-H's scaler is a once-or-twice-a-week scrub for buildup and smell — liquid daily, scaler weekly.", 'lha-pad': "Paula's Choice is the strong 2% liquid, Abib's LHA pads are the gentle daily wipe — stubborn buildup calls for BHA, daily low-irritation for pads." },
    product: 'Paula\'s Choice 2% BHA Liquid Exfoliant', q: 'Paulas Choice 2% BHA Liquid Exfoliant',
    ex: ['salicylic'],
    acts: ['bha'], care: ['bha'], kit: ['bha-toner']
  },
  {
    id: 'bakuchiol', cmp: 'bakuchiol', ing: 'Bakuchiol',
    head: 'Bakuchiol',
    short: '5% bakuchiol ampoule', feel: 'gentle firming ampoule',
    desc: 'A 5% bakuchiol ampoule — 1g of bakuchiol in 20ml, listed 4th on the label. Fragrance-free, lotion-type tube; use it at night instead of retinol, or on nights retinol stings.',
    product: 'A 5% bakuchiol ampoule (20ml)', q: 'bakuchiol 5% ampoule',
    diff: [
      'The bakuchiol content is 5% vs 0.25% — a 20-fold difference. This one has 1g in 20ml; COSRX has 0.125g in 50ml.',
      'Bakuchiol is the 4th ingredient here in a bifida ferment base, a lotion-type tube. In COSRX it is 14th in a thin serum with six peptides, so the texture and use differ.',
      'COSRX lists denatured alcohol 16th, so skip it if alcohol stings; this one is fragrance-free but contains two silicones.',
      'Per 10 ml this is about $1.1 vs $2.0 for COSRX (KRW 7,725 vs 5,600); per 1g of bakuchiol it is about KRW 15,450 vs KRW 224,000.',
      'For bakuchiol itself, this one; if you also want peptides and hydration, COSRX.'
    ],
    acts: ['bakuchiol'], care: ['bakuchiol'], kit: ['retinol'], wr: ['bakuchiol']
  },
  {
    id: 'oatmeal', amz: 'B07GC88JBC', ing: 'Colloidal oatmeal',
    short: 'Aveeno Skin Relief Lotion', feel: 'colloidal oatmeal lotion for itchy dry skin',
    desc: 'A colloidal oatmeal lotion for itchy, tight, very dry skin — fragrance-free, and generous layers absorb without much stickiness.',
    vs: { 'ceramide': "Aveeno oat lotion is for itchy, tight body skin and you can layer it generously; the ceramide cream is a light daily layer for face and body — dry all over including the face, ceramide; itchy body only, oat." },
    product: 'Aveeno Skin Relief Moisturizing Lotion', q: 'Aveeno Skin Relief Moisturizing Lotion',
    so: ['oatmeal'],
    acts: [], care: ['oatmeal'], kit: ['oat']
  },
  {
    id: 'azelaic', cmp: 'azelaic-acid', amz: 'B06WD5J8KY', ing: 'Azelaic acid',
    short: 'The Ordinary Azelaic 10%', feel: 'cream for redness and bumps',
    desc: 'A 10% azelaic acid suspension for redness and bumps. It can tingle and pills if you overdo it — a thin layer at night is enough.',
    vs: { 'madecassoside': "Azelaic cream treats red bumps and marks; Madeca is soothing moisture — azelaic when bumps come with redness, Madeca when skin only feels hot." },
    product: 'The Ordinary Azelaic Acid Suspension 10%', q: 'The Ordinary Azelaic Acid Suspension 10%',
    acts: ['azelaic'], care: [], kit: []
  },
  {
    id: 'aloe', ing: 'Aloe · water gel',
    head: 'Aloe',
    short: 'aloe 92% soothing gel', feel: 'cooling water gel for heat',
    desc: 'A 90%+ aloe soothing gel, fragrance- and alcohol-free. Chill it, spread thin on hot skin, then cover with cream before it dries tight.',
    product: 'A 90%+ aloe soothing gel', q: 'aloe vera soothing gel 92',
    so: ['aloe'],
    acts: [], care: ['aloe'], kit: ['aloe']
  },
  {
    id: 'patch', amz: 'B074PVTPBW', ing: 'Hydrocolloid spot patches',
    short: 'Mighty Patch', feel: 'hydrocolloid spot patch',
    desc: 'Hydrocolloid spot patches that absorb a weeping pimple and keep your hands off it — 36 patches to a pack.',
    product: 'Mighty Patch Original (Hero Cosmetics)', q: 'Mighty Patch Original hydrocolloid',
    acts: ['patch'], care: [], kit: []
  },
  {
    id: 'urea-lotion', amz: 'B07H14726J', ing: 'Urea 10% body lotion',
    short: 'Eucerin Roughness Relief', feel: 'urea body lotion for rough skin',
    desc: 'A 10% urea body lotion for rough arms and legs. Daily use softens flakes; never on the face, and thick within three minutes of a shower.',
    vs: { 'lactic-body': "Urea 10% is the gentle daily lotion; AmLactin's 12% lifts old flakes faster but can sting — urea for steady daily care, AmLactin three or four times a week." },
    product: 'Eucerin Roughness Relief Lotion', q: 'Eucerin Roughness Relief 10% urea lotion',
    acts: ['urea'], care: ['urea'], kit: [], hyd: ['urea']
  },
  {
    id: 'urea-foot', amz: 'B08TQMNSJ6', ing: 'Urea 10–20% foot cream',
    head: 'Urea foot cream',
    short: 'Kerasal Foot Repair', feel: 'urea foot cream for cracked heels',
    desc: 'A 10% urea foot cream for cracked heels. A thick layer under socks softens callus overnight, and it stays cheap per use.',
    vs: { 'urea-foot-nella': "Kerasal comes as a small tube for heels; Nella's 100 ml is bigger and cheaper for a thick layer on callus — nearly the same formula." },
    product: 'Kerasal Intensive Foot Repair', q: 'Kerasal Intensive Foot Repair urea',
    acts: ['urea'], care: ['urea'], kit: []
  },
  {
    id: 'vaseline', amz: 'B007E62538', ing: 'Petrolatum (occlusive)',
    short: 'Vaseline Healing Jelly', feel: 'occlusive jelly that seals moisture in',
    desc: '100% petrolatum jelly. A thin layer over cream seals water in; for cracked heels and lips only, since it feels heavy all over the face.',
    product: 'Vaseline Healing Jelly', q: 'Vaseline Healing Jelly original',
    acts: ['occlusive'], care: ['vaseline'], kit: []
  },
  {
    id: 'acid-shampoo', ing: 'Low-pH scalp shampoo',
    head: 'Low-pH shampoo',
    short: 'low-pH scalp shampoo', feel: 'gentle everyday shampoo',
    desc: 'A low-pH scalp shampoo gentle enough for daily washing on dry, sensitive scalps — rinse in lukewarm water within a minute.',
    product: 'A low-pH scalp shampoo', q: 'low pH scalp shampoo',
    acts: ['scalpbarrier'], care: [], kit: []
  },
  {
    id: 'ha-serum', cmp: 'hyaluronic-acid', amz: 'B01MYEZPC8', ing: 'Hyaluronic acid serum',
    short: 'The Ordinary HA 2% + B5', feel: 'water-light hyaluronic serum',
    desc: 'Hyaluronic acid 2% with B5 — watery and light. It needs a cream on top or the water evaporates again.',
    product: 'The Ordinary Hyaluronic Acid 2% + B5', q: 'The Ordinary Hyaluronic Acid 2% B5',
    acts: ['ha'], care: ['ha'], kit: ['ha-serum'], hyd: ['ha']
  },
  {
    id: 'egf-cream', ing: 'EGF recovery cream',
    head: 'EGF',
    short: 'EGF recovery cream', feel: 'moisturising cream with EGF',
    desc: 'An EGF recovery cream for post-irritation redness and dryness — one layer over serum. On open or oozing skin, see a doctor first.',
    product: 'An EGF recovery cream', q: 'EGF cream skin recovery',
    acts: [], care: ['egf'], kit: []
  },
  {
    id: 'squalane', cmp: 'squalane', amz: 'B0719WNNK4', ing: 'Squalane',
    short: 'The Ordinary Squalane', feel: 'light plant squalane oil',
    desc: '100% plant squalane, close to skin\'s own oil and barely sticky. Two or three drops as the last step over cream hold dryness back.',
    product: 'The Ordinary 100% Plant-Derived Squalane', q: 'The Ordinary 100% Plant Derived Squalane',
    acts: [], care: ['squalane'], kit: [], bar: ['squalane']
  },
  {
    id: 'allantoin', ing: 'Allantoin calming cream',
    short: 'allantoin calming cream', feel: 'cream that adds a protective layer',
    desc: 'An allantoin and ectoin calming cream that adds a protective layer over irritated skin — one layer only, without strong fragrance on top.',
    product: 'A barrier calming cream with allantoin', q: 'allantoin soothing barrier cream',
    so: ['allantoin'],
    acts: ['soothing'], care: ['allantoin'], kit: []
  },
  {
    id: 'vitaminc', cmp: 'vitamin-c', amz: 'B0FWQGLTQV', ing: 'High-strength vitamin C serum',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fcosrx-advanced-the-vitamin-c-23-serum-0-7-oz-20-g%2F156821&partnerpropertyid=9292943', product: 'COSRX, Advanced The Vitamin C 23 Serum, 20 g', price: 20.00, cur: 'USD', size: 20, su: 'g', ship: 'Free shipping over $25' },
    short: 'COSRX Vitamin C 23', feel: 'brightening antioxidant serum',
    desc: 'A 23% vitamin C serum, strong on tone and oxidation. Start with a little at night, expect some sting, and keep it cold once opened.',
    product: 'COSRX The Vitamin C 23 Serum', q: 'COSRX Vitamin C 23 serum',
    acts: ['vitaminc'], care: [], kit: ['vitc'], bri: ['vitaminc']
  },
  {
    id: 'aha-toner', cmp: 'aha', amz: 'B071914GGL', ing: 'AHA toner',
    short: 'The Ordinary Glycolic Toner', feel: 'glycolic exfoliating toner',
    desc: 'A 7% glycolic toner that clears dull buildup but dries skin out — start twice a week, and sunscreen the next day is non-negotiable.',
    vs: { 'lactic': "Glycolic 7% works fast on texture and glow but dries skin; lactic 5% with HA is softer and more hydrating — oily, thick buildup for glycolic, dry or sensitive for lactic." },
    product: 'The Ordinary Glycolic Acid 7% Toner', q: 'The Ordinary Glycolic Acid 7% Exfoliating Toner',
    ex: ['glycolic'],
    acts: ['aha'], care: ['aha'], kit: ['aha-toner']
  },
  {
    id: 'pha-toner', cmp: 'pha', ing: 'PHA toner',
    short: 'PHA toner', feel: 'gentle gluconolactone toner',
    desc: 'A PHA toner with larger molecules, gentle enough for sensitive, dry skin to wipe on daily. It only softens surface flakes.',
    vs: { 'lactic': "PHA smooths the surface daily; lactic 5% loosens flakes while hydrating — redness calls for PHA, thick tight flakes for lactic.", 'bha': "PHA is the gentle everyday option for dry, sensitive skin; Paula's Choice BHA clears oil inside pores — dry or sensitive for PHA, pores and blackheads for BHA." },
    product: 'A gluconolactone PHA toner', q: 'PHA toner gluconolactone',
    ex: ['pha'],
    acts: ['pha'], care: ['pha'], kit: ['pha-toner']
  },
  {
    id: 'lha-pad', amz: 'B0H2KYRV17', ing: 'LHA pore pads',
    head: 'LHA',
    short: 'Abib LHA pore pads', feel: 'pore pads for bumpy texture',
    desc: 'Fragrance- and alcohol-free pads with 0.45% salicylic acid and LHA — wipe daily, or leave on five to ten minutes around the pores.',
    product: 'LHA pore pads (Abib Green LHA)', q: 'LHA pore pad',
    ex: ['lha'],
    acts: [], care: ['lha'], kit: []
  },
  {
    id: 'cleansing-oil', amz: 'B0BN2PX8V3', ing: 'Cleansing oil for pores',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fanua-heartleaf-pore-control-cleansing-oil-6-76-fl-oz-200-ml%2F131860&partnerpropertyid=9292943', product: 'Anua, Heartleaf Pore Control Cleansing Oil, 200 ml', price: 20.61, cur: 'USD', size: 200, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Cleansing oil',
    short: 'Anua Heartleaf cleansing oil', feel: 'pore cleansing oil',
    desc: 'A heartleaf cleansing oil — it melts sunscreen and sebum and rinses clean, so work it 30 seconds into a blackhead-prone nose and chin.',
    product: 'Anua Heartleaf Pore Control Cleansing Oil', q: 'Anua Heartleaf Pore Control Cleansing Oil',
    acts: [], care: [], kit: []
  },
  {
    id: 'sun-cream', amz: 'B002CML1VG', ing: 'Gentle sunscreen SPF 50',
    head: 'Sunscreen',
    short: 'Anthelios SPF 60', feel: 'daily sunscreen',
    desc: 'A lightweight SPF 60 milk that leaves little white cast — easy daily wear, but reapply every two hours outdoors.',
    product: 'La Roche-Posay Anthelios Melt-in Milk SPF 60', q: 'La Roche-Posay Anthelios sunscreen SPF 50',
    acts: [], care: [], kit: []
  },
  {
    id: 'dandruff-shampoo', amz: 'B00AINMFAC', ing: 'Seborrheic scalp shampoo',
    head: 'Dandruff shampoo',
    short: 'Nizoral A-D', feel: 'ketoconazole shampoo for flaky scalp',
    desc: 'Ketoconazole 1% anti-dandruff shampoo — used twice a week, lathered and left three to five minutes before rinsing.',
    product: 'Nizoral A-D (1% ketoconazole)', q: 'Nizoral A-D ketoconazole shampoo',
    acts: [], care: ['zincpyrithione', 'ketoconazole'], kit: []
  },
  {
    id: 'cleanser-acne', amz: 'B01N1LL62W', ing: 'Low-pH gel cleanser for oily skin',
    head: 'Gel cleanser',
    short: 'CeraVe Foaming Cleanser', feel: 'foaming gel cleanser',
    desc: 'A foaming gel cleanser with ceramides and niacinamide — it lifts oil without the tight after-feel. Rinse within 30 seconds.',
    product: 'CeraVe Foaming Facial Cleanser', q: 'CeraVe Foaming Facial Cleanser',
    acts: [], care: [], kit: []
  },
  {
    id: 'cleanser-dry', amz: 'B07RL88DD2', ing: 'Gentle milk or cream cleanser',
    head: 'Milk cleanser',
    short: 'CeraVe Hydrating Cleanser', feel: 'gentle cream cleanser',
    desc: 'A cream cleanser with no foam and no tight feeling — good for dry, sensitive skin in the morning or when water stings.',
    product: 'CeraVe Hydrating Facial Cleanser', q: 'CeraVe Hydrating Facial Cleanser',
    acts: [], care: [], kit: []
  },
  {
    id: 'body-wash', amz: 'B077TWXCQV', ing: 'SA body wash for body acne and KP',
    head: 'SA body wash',
    short: 'CeraVe SA Body Wash', feel: 'SA body wash for bumpy skin',
    desc: 'An SA body wash for back and chest oil and bumpy arms — leave it a minute or two before rinsing so flakes build up less.',
    vs: { 'body-mist': "CeraVe SA is a BHA wash for the whole back in the shower; the Nopuyu mist is BHA you spray on hard-to-reach spots afterwards — the whole back breaks out, take the wash; a few spots keep returning, take the mist." },
    product: 'CeraVe SA Body Wash for Rough & Bumpy Skin', q: 'CeraVe SA Body Wash Rough Bumpy Skin',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-warm-mask', amz: 'B01N303YPU', ing: 'Warm eye compress',
    head: 'Warm eye mask',
    short: 'Bruder warm compress', feel: 'warm compress for the eyelids',
    desc: 'A microwaveable moist heat compress. Ten minutes once or twice a day loosens meibomian oil when eyes feel gritty.',
    product: 'Bruder Moist Heat Eye Compress', q: 'Bruder Moist Heat Eye Compress',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-lid-cleanser', amz: 'B00NMPJR90', ing: 'Eyelid cleansing wipes',
    head: 'Lid cleanser',
    short: 'Ocusoft lid wipes', feel: 'eyelid cleansing wipes',
    desc: 'Eyelid wipes for the crust and makeup at the lash line, cutting stye and lid irritation. Never in the eye itself.',
    product: 'Ocusoft Lid Scrub Plus wipes', q: 'Ocusoft Lid Scrub eyelid cleanser',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-caffeine-cream', cmp: 'caffeine', amz: 'B09V8WYM88', ing: 'Caffeine · niacinamide',
    short: 'Laneige Water Bank eye cream', feel: 'morning de-puff and tone',
    desc: 'Caffeine with niacinamide, glutathione and low-molecular hyaluronic acid in a light cream, tested for under-eye puffiness and dark circles. Fragrance sits 39th on the ingredient list, so patch-test on the inner arm first if fragrance bothers you.',
    product: 'Laneige Water Bank Blue Hyaluronic Eye Cream', q: 'Laneige Water Bank Blue Hyaluronic Eye Cream',
    acts: [], care: [], kit: []
  },
  {
    id: 'eye-retinal-cream', amz: 'B0B45LL4DD', ing: 'Retinal · ginseng',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fbeauty-of-joseon-revive-eye-serum-ginseng-retinal-1-01-fl-oz-30-ml%2F115901&partnerpropertyid=9292943', product: 'Beauty of Joseon, Revive Eye Serum, Ginseng + Retinal, 30 ml', price: 16.16, cur: 'USD', size: 30, su: 'ml', ship: 'Free shipping over $25' },
    short: 'Beauty of Joseon retinal eye cream', feel: 'evening lines and firmness',
    desc: 'Retinal with ginseng in a soft cream for fine lines around the eyes — evening only, and start two or three nights a week.',
    product: 'Beauty of Joseon Revive Eye Serum Ginseng + Retinal', q: 'Beauty of Joseon Revive Eye Serum Ginseng Retinal',
    acts: [], care: [], kit: []
  },

  /* ---- everyday home items ---- */
  {
    id: 'face-towel', ing: 'Disposable cotton face towels', tag: 'Face towels', home: true,
    head: 'Face towel',
    short: 'disposable face towels', feel: 'disposable cotton face towels',
    desc: 'Disposable cotton face towels — one fresh sheet instead of a damp, germy towel helps break repeated breakouts.',
    product: 'Disposable cotton face towels', q: 'disposable cotton face towel',
    acts: [], care: [], kit: []
  },
  {
    id: 'cotton-pad', ing: '5-layer cotton pads', tag: 'Cotton pads', home: true,
    head: 'Cotton pads',
    short: '5-layer cotton pads', feel: 'multi-layer cotton pads',
    desc: 'Five-layer cotton pads, thick enough to wipe with toner without dragging — split one in two and the pack lasts twice as long.',
    product: 'Multi-layer cotton pads', q: 'cotton pads 5 layer',
    acts: [], care: [], kit: []
  },
  {
    id: 'humidifier', ing: 'Small humidifier', tag: 'Humidifier', home: true,
    head: 'Mini humidifier',
    short: 'small humidifier', feel: 'cool-mist humidifier for dry rooms',
    desc: 'A small USB cool-mist humidifier for desk-side use — it lifts a dry room toward 40–60%. Change the water daily.',
    product: 'A small cool-mist humidifier', q: 'small cool mist humidifier bedroom',
    acts: [], care: [], kit: []
  },
  {
    id: 'pillowcase', ing: 'Cotton pillowcase', tag: 'Pillowcase', home: true,
    head: 'Pillowcase',
    short: 'cotton pillowcase', feel: 'cotton pillowcase 2-pack',
    desc: 'A zippered cotton pillowcase two-pack. Change it twice a week to cut cheek and jaw breakouts.',
    product: 'Cotton pillowcase (2-pack)', q: 'cotton pillowcase 2 pack',
    acts: [], care: [], kit: []
  },
  {
    id: 'shave-gel', amz: 'B00NERPNYE', ing: 'Gentle shaving gel', tag: 'Shaving gel', home: true,
    head: 'Shaving gel',
    short: 'Gillette sensitive shave gel', feel: 'gentle shaving gel',
    desc: 'A sensitive-skin shave gel — it cushions the blade and cuts dragging and redness. Follow with a fragrance-free moisturizer.',
    product: 'Gillette Series Sensitive Shave Gel', q: 'Gillette Series Sensitive Skin Shave Gel',
    acts: [], care: [], kit: []
  },

  /* ---- hydration ingredients ---- */
  {
    id: 'glycerin-serum', ing: 'Glycerin serum', hyd: ['glycerin'],
    short: 'glycerin serum', feel: 'simple hydrating serum for any skin',
    desc: 'A glycerin-based hydrating serum with vitamin C for tone. Two or three drops right after washing is enough.',
    product: 'A glycerin-based hydrating serum', q: 'glycerin hydrating serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'betaglucan', ing: 'Beta-glucan serum', hyd: ['betaglucan'],
    short: 'beta-glucan serum', feel: 'soothing hydrating serum',
    desc: 'A beta-glucan serum that sits on skin longer than watery hyaluronic serums — good on dry, irritated days. Two drops is plenty.',
    product: 'A beta-glucan hydrating serum', q: 'beta glucan serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'sodium-pca', amz: 'B01MG4PSK4', ing: 'Sodium PCA lotion', hyd: ['sodiumpca'],
    short: 'Cetaphil Hydrating Lotion', feel: 'sodium PCA hydrating lotion',
    desc: 'A sodium PCA lotion close to skin\'s own moisturizing factor — it absorbs fast and stays light for oily or combination skin.',
    product: 'Cetaphil Daily Hydrating Lotion', q: 'Cetaphil Daily Hydrating Lotion',
    acts: [], care: [], kit: []
  },
  {
    id: 'trehalose', ing: 'Trehalose ampoule', hyd: ['trehalose'],
    short: 'trehalose ampoule', feel: 'ampoule that holds water in',
    desc: 'A trehalose ampoule — a sugar that holds water in. Always seal it with a cream or the moisture goes.',
    product: 'A trehalose hydrating ampoule', q: 'trehalose hydrating ampoule',
    acts: [], care: [], kit: []
  },
  {
    id: 'butylene-glycol', amz: 'B08FM5BTF6', ing: 'Butylene glycol toner', hyd: ['butyleneglycol'],
    short: 'Round Lab Dokdo Toner', feel: 'light hydrating toner',
    desc: 'A light butylene-glycol hydrating toner that sinks in fast; the big bottle suits layering or cotton-pad packs.',
    product: 'Round Lab 1025 Dokdo Toner', q: 'Round Lab 1025 Dokdo Toner',
    acts: [], care: [], kit: []
  },
  {
    id: 'propanediol', ing: 'Propanediol cream', hyd: ['propanediol'],
    short: 'propanediol cream', feel: 'light moisturising cream',
    desc: 'A propanediol-based moisturizing cream that sinks in without stickiness — daily winter wear even on oily or combination skin.',
    product: 'A propanediol moisturizing cream', q: 'propanediol moisturizing cream',
    acts: [], care: [], kit: []
  },
  /* ---- barrier ingredients ---- */
  {
    id: 'cholesterol', ing: 'Cholesterol', bar: ['cholesterol'],
    short: 'lipid serum (ceramide + cholesterol)', feel: 'barrier lipid serum',
    desc: 'A lipid concentrate of ceramides, cholesterol and fatty acids. Two or three drops before cream when the barrier feels thin.',
    product: 'A ceramide, cholesterol and fatty acid lipid serum', q: 'cholesterol ceramide fatty acid skin barrier serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'fatty-acids', ing: 'Linoleic acid (rosehip oil)', bar: ['fattyacids'],
    head: 'Linoleic acid',
    short: 'rosehip seed oil', feel: 'rosehip oil that softens texture',
    desc: 'Rosehip seed oil, high in linoleic acid, to make rough texture supple — a drop or two mixed into cream or pressed on last.',
    product: 'A rosehip seed oil', q: 'rosehip seed oil cold pressed',
    acts: [], care: [], kit: []
  },
  {
    id: 'shea-butter', amz: 'B001A7DUOU', ing: 'Shea butter', bar: ['shea'],
    short: 'Shea Body Butter', feel: 'rich body butter for very dry skin',
    desc: 'A shea body butter for very dry elbows and shins — thick enough to seal. It is rich, so a little goes far in summer.',
    product: 'The Body Shop Shea Body Butter', q: 'The Body Shop Shea Body Butter',
    acts: [], care: [], kit: []
  },
  {
    id: 'phytosphingosine', ing: 'Phytosphingosine', bar: ['phytosphingosine'],
    head: 'Phytosphingosine',
    short: 'phytosphingosine cream', feel: 'barrier-building cream',
    desc: 'A low-pH barrier cream with phytosphingosine, a ceramide precursor — daily wear for days when skin is red and tight.',
    product: 'A barrier cream with phytosphingosine', q: 'phytosphingosine barrier cream',
    acts: [], care: [], kit: []
  },
  {
    id: 'mineral-oil', amz: 'B00J51Q1IA', ing: 'Mineral oil', bar: ['mineraloil'],
    head: 'Mineral oil',
    short: 'Johnson\'s Baby Oil', feel: 'gentle mineral oil film',
    desc: 'Baby oil — apply to damp skin after a bath to seal water in. Better for the body and baby skin than the face.',
    product: 'Johnson\'s Baby Oil', q: 'Johnsons Baby Oil',
    acts: [], care: [], kit: []
  },
  {
    id: 'dimethicone', amz: 'B00BMJTOZK', ing: 'Dimethicone', bar: ['dimethicone'],
    short: 'Cetaphil Moisturizing Cream', feel: 'smooth protective cream',
    desc: 'A dimethicone moisturizing cream — smooth to spread and low on tightness, a safe daily pick for dry, sensitive skin.',
    product: 'Cetaphil Moisturizing Cream', q: 'Cetaphil Moisturizing Cream',
    acts: [], care: [], kit: []
  },
  /* ---- brightening ingredients ---- */
  {
    id: 'tranexamic', cmp: 'tranexamic-acid', ing: 'Tranexamic acid', bri: ['tranexamic'],
    short: 'tranexamic 5% serum', feel: 'serum focused on dark spots',
    desc: 'A 5% tranexamic acid serum for dark spots — thin layers twice a day, and it only holds with sunscreen alongside.',
    product: 'A 5% tranexamic acid serum', q: 'tranexamic acid 5% serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'alpha-arbutin', cmp: 'alpha-arbutin', amz: 'B0DGG3MMJX', ing: 'Alpha-arbutin', bri: ['arbutin'],
    short: 'COSRX Alpha-Arbutin 2', feel: 'arbutin serum for uneven tone',
    desc: 'A 2% alpha-arbutin serum. Layer it thin on dark patches; with niacinamide it also evens overall tone.',
    product: 'COSRX Alpha-Arbutin 2 Discoloration Care Serum', q: 'COSRX Alpha Arbutin 2 Discoloration Care Serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'kojic-acid', ing: 'Kojic acid', bri: ['kojic'],
    short: 'kojic acid serum', feel: 'kojic and niacinamide tone serum',
    desc: 'A kojic acid and niacinamide serum for dull tone and marks. Keep it off the same night as acids.',
    product: 'A kojic acid and niacinamide serum', q: 'kojic acid niacinamide serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'glutathione', ing: 'Glutathione', bri: ['glutathione'],
    short: 'glutathione ampoule', feel: 'brightening ampoule for dull tone',
    desc: 'A glutathione and vitamin C ampoule for marks and dullness. It oxidizes easily — cap it tight and keep it cool.',
    product: 'A glutathione and vitamin C ampoule', q: 'glutathione vitamin C ampoule',
    acts: [], care: [], kit: []
  },
  /* ---- wrinkle ingredients ---- */
  {
    id: 'retinol', cmp: 'retinol', amz: 'B0GZXBLNPW', ing: 'Retinol', wr: ['retinol'],
    short: 'The Ordinary Retinol 0.3%', feel: 'retinol emulsion for texture and lines',
    desc: 'A 0.3% retinol emulsion — a gentle starting point. Twice or three times a week at night, a small amount at first.',
    product: 'The Ordinary Retinol 0.3% Emulsion', q: 'The Ordinary Retinol 0.3% in Squalane',
    acts: [], care: [], kit: []
  },
  {
    id: 'retinal', ing: 'Retinal', wr: ['retinal'],
    short: '0.05% retinal serum', feel: 'retinal serum, faster acting',
    desc: 'A 0.05% retinal serum — faster acting than retinol but more irritating. Start twice a week at night and build up alongside cica.',
    product: 'A 0.05% retinal serum', q: 'retinal 0.05 serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'peptide', cmp: 'peptides', amz: 'B0CCJ3SRB9', ing: 'Peptide', wr: ['peptide'],
    short: 'COSRX 6 Peptide Serum', feel: 'peptide booster serum',
    desc: 'A six-peptide booster, water-light as a first step after washing — pour it on and cover with cream.',
    product: 'COSRX The 6 Peptide Skin Booster Serum', q: 'COSRX The 6 Peptide Skin Booster Serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'adenosine', ing: 'Adenosine', wr: ['adenosine'],
    short: 'adenosine ampoule', feel: 'ampoule for lines and firmness',
    desc: 'An adenosine and vitamin C ampoule — adenosine is the wrinkle-function ingredient. Use it on fine lines and wear sunscreen by day.',
    product: 'An adenosine and vitamin C ampoule', q: 'adenosine ampoule serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'vitamin-e', ing: 'Vitamin E (tocopherol)', wr: ['vitamine'],
    head: 'Vitamin E',
    short: 'tocopherol serum', feel: 'vitamin E antioxidant serum',
    desc: 'A tocopherol serum that slows lipid oxidation — layer it after vitamin C for the classic antioxidant pairing.',
    product: 'A tocopherol vitamin E serum', q: 'tocopherol vitamin E serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'ferulic', amz: 'B0036BI56G', ing: 'Ferulic acid', wr: ['ferulic'],
    short: 'Timeless C + E Ferulic', feel: 'vitamin C + E ferulic serum',
    desc: '20% vitamin C with E and ferulic — the three antioxidants for daytime defence. It is acidic, so expect a sting; use it up quickly.',
    product: 'Timeless 20% Vitamin C + E Ferulic', q: 'Timeless 20% Vitamin C E Ferulic Acid Serum',
    acts: [], care: [], kit: []
  },
  /* ---- exfoliating ingredients ---- */
  {
    id: 'lactic', amz: 'B01NA0F3FB', ing: 'Lactic acid', ex: ['lactic'],
    short: 'The Ordinary Lactic 5%', feel: 'lactic acid serum with HA',
    desc: 'A 5% lactic acid serum with hyaluronic acid. It softens flakes while hydrating — two or three nights a week for dry, rough texture.',
    product: 'The Ordinary Lactic Acid 5% + HA', q: 'The Ordinary Lactic Acid 5% HA',
    acts: [], care: ['lactic'], kit: []
  },
  {
    id: 'mandelic', amz: 'B07BGJMNYL', ing: 'Mandelic acid', ex: ['mandelic'],
    short: 'The Ordinary Mandelic 10%', feel: 'mandelic acid serum, slow and gentle',
    desc: 'A 10% mandelic acid serum. Larger molecules mean a slower, gentler peel — sensitive skin can start once or twice a week.',
    product: 'The Ordinary Mandelic Acid 10% + HA', q: 'The Ordinary Mandelic Acid 10% HA',
    acts: [], care: [], kit: []
  },
  /* ---- soothing ingredients ---- */
  {
    id: 'green-tea', amz: 'B09CQHJB4M', ing: 'Green tea extract', so: ['greentea'],
    short: 'Innisfree Green Tea Serum', feel: 'green tea hydrating serum',
    desc: 'Green tea seed and hyaluronic serum — light hydration with antioxidants, a gentle morning serum.',
    product: 'Innisfree Green Tea Seed Hyaluronic Serum', q: 'Innisfree Green Tea Seed Hyaluronic Serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'catechin', ing: 'Green tea catechin', so: ['catechin'], ao: ['catechin'],
    short: 'green tea catechin serum', feel: 'catechin serum for blemish-prone skin',
    desc: 'A green tea catechin serum aimed at oil and blemishes — thin enough for oily skin to wear lightly in the morning.',
    product: 'A green tea catechin serum', q: 'green tea catechin serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'licorice', ing: 'Licorice root extract', so: ['licorice'],
    short: 'licorice soothing ampoule', feel: 'gentle ampoule for red, irritated skin',
    desc: 'A licorice and hyaluronic ampoule for redness and dullness at once — spread it thin as a calming step on reactive days.',
    product: 'A licorice and hyaluronic soothing ampoule', q: 'licorice root extract ampoule',
    acts: [], care: [], kit: []
  },
  /* ---- antioxidant ingredients ---- */
  {
    id: 'coq10', ing: 'Coenzyme Q10', ao: ['q10'],
    short: 'coenzyme Q10 serum', feel: 'Q10 antioxidant serum',
    desc: 'A coenzyme Q10 and retinol ampoule for ageing defence and firmness. Retinol means night only, with sunscreen by day.',
    product: 'A coenzyme Q10 serum', q: 'coenzyme Q10 serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'resveratrol', amz: 'B07662VTLX', ing: 'Resveratrol', ao: ['resveratrol'],
    short: 'The Ordinary Resveratrol', feel: 'resveratrol antioxidant serum',
    desc: 'A 3% resveratrol with 3% ferulic — thin, slightly oily. Mix two or three drops into cream or press on last.',
    product: 'The Ordinary Resveratrol 3% + Ferulic Acid 3%', q: 'The Ordinary Resveratrol 3% Ferulic Acid 3%',
    acts: [], care: [], kit: []
  },
  {
    id: 'astaxanthin', ing: 'Astaxanthin', ao: ['astaxanthin'],
    short: 'astaxanthin capsule serum', feel: 'astaxanthin antioxidant serum',
    desc: 'An astaxanthin capsule serum for photo-ageing defence. Use a little at night — the capsules are deep red — and wear sunscreen by day.',
    product: 'An astaxanthin capsule serum', q: 'astaxanthin serum',
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-10 body & hair picks (10) ---- */
  {
    id: 'scalp-scaler', ing: 'Scalp scaler',
    head: 'Scalp scaler',
    short: 'Labo-H Scalp Scaler', feel: 'weekly scaler for oily, flaky scalp',
    desc: 'A sea-salt and salicylic scaler. Massage into the scalp two or three minutes before shampoo — once or twice a week is enough.',
    product: 'A scalp scaler for an oily, flaky scalp', q: 'scalp scaler oily flaky scalp',
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-tonic', ing: 'Calming cica scalp tonic',
    head: 'Cica scalp tonic',
    short: 'Round Lab Pine Scalp Tonic', feel: 'calming moisture for a dry scalp',
    desc: 'A pine and cica scalp tonic for a dry, sensitive scalp — spray on a towel-dried scalp after washing and pat it in.',
    product: 'Round Lab Pine Calming Cica Scalp Tonic', q: 'Round Lab Pine Calming Cica scalp tonic',
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-tonic-teatree', cmp: 'tea-tree', amz: 'B01N5O0RUK', ing: 'Tea tree tonic for oily scalp',
    head: 'Tea tree scalp tonic',
    short: 'Aromatica Tea Tree Tonic', feel: 'light tea tree tonic for an oily scalp',
    desc: 'A tea tree purifying tonic for oily, flaky scalps — light on smell and heat. Dry it in cool air for a fresher finish. Ethanol is the first ingredient, so dry or sensitive scalps should be careful.',
    product: 'Aromatica Tea Tree Purifying Tonic', q: 'Aromatica Tea Tree Purifying Tonic',
    acts: [], care: [], kit: []
  },
  {
    id: 'body-mist', ing: 'BHA body mist for back acne',
    head: 'BHA body mist',
    short: 'Nopuyu Body Mist', feel: 'BHA mist for back and chest',
    desc: 'A spray-on BHA mist for the back and chest — handy upside down, and easy to use daily after showering.',
    product: 'A bacne body mist with BHA', q: 'bacne body mist salicylic acid',
    acts: [], care: [], kit: []
  },
  {
    id: 'lactic-body', amz: 'B07BRDVQ4B', ing: '12% lactic acid body lotion',
    head: 'Lactic acid lotion',
    short: 'AmLactin 12% Lotion', feel: 'lactic acid for bumpy arms and legs',
    desc: 'A 12% lactic acid lotion. It smooths bumpy arms and thighs faster than urea but can sting — start three or four times a week.',
    product: 'AmLactin Daily 12% Lactic Acid Lotion', q: 'AmLactin Daily 12% lactic acid lotion',
    acts: [], care: [], kit: []
  },
  {
    id: 'urea-foot-nella', ing: '10% urea foot cream',
    head: 'Urea foot cream',
    short: 'Nella Urea Foot Cream', feel: 'daily urea cream for callus and heels',
    desc: 'A 10% urea foot cream in a larger 100 ml tube — close to Derma B\'s formula, so you can apply it generously for less.',
    product: 'A 10% urea foot cream', q: 'urea 10 foot cream cracked heels',
    acts: [], care: [], kit: []
  },
  {
    id: 'bio-oil', amz: 'B00AREGVUM', ing: 'Body oil for stretch marks',
    head: 'Body oil',
    short: 'Bio-Oil', feel: 'massage oil for new stretch marks',
    desc: 'A massage oil for new red stretch marks — vitamins A and E in plant oils, twice a day. In pregnancy, check the ingredients first.',
    product: 'Bio-Oil Skincare Oil', q: 'Bio-Oil Skincare Oil',
    webOnly: true,
    acts: [], care: [], kit: []
  },
  {
    id: 'stretch-cream', ing: 'Stretch mark cream with ceramides',
    head: 'Stretch mark cream',
    short: 'Illiyoon Stretch Cream', feel: 'thick ceramide care for old stretch marks',
    desc: 'A ceramide stretch-mark cream. With old white marks little fades, so the job is thick, steady moisture — twice a day.',
    product: 'A ceramide stretch mark cream', q: 'stretch mark cream ceramide',
    webOnly: true,
    acts: [], care: [], kit: []
  },
  {
    id: 'caffeine-body', ing: 'Caffeine and niacinamide body lotion',
    head: 'Caffeine body lotion',
    short: 'APLB Caffeine Lotion', feel: 'caffeine body lotion for cellulite massage',
    desc: 'A caffeine and niacinamide body lotion — massage it into thighs and calves where cellulite shows; only steady use matters.',
    product: 'A caffeine and niacinamide body lotion', q: 'caffeine niacinamide body lotion',
    webOnly: true,
    acts: [], care: [], kit: []
  },
  {
    id: 'tranexamic-body', ing: 'Tranexamic acid and niacinamide body lotion',
    head: 'Tranexamic body lotion',
    short: 'APLB Tranexamic Lotion', feel: 'brightening body care for folds',
    desc: 'A tranexamic acid and niacinamide lotion for folds like underarms and the groin. If it stings, use it every other day.',
    product: 'A tranexamic acid and niacinamide body lotion', q: 'tranexamic acid niacinamide body lotion',
    webOnly: true,
    acts: [], care: [], kit: []
  },
  /* ---- two deo products for the body concerns (2026-12-10 night) ---- */
  {
    id: 'deo-stick', amz: 'B00GMPEVRK', ing: 'Fragrance-free mineral deodorant stick',
    head: 'Deodorant',
    short: 'Crystal Deodorant Stick', feel: 'unscented mineral stick for underarms',
    desc: 'An unscented mineral salt deodorant stick — glide it on clean, dry underarms to keep odour down without fragrance or aluminium.',
    product: 'Crystal Body Deodorant Stick, unscented', q: 'Crystal unscented deodorant stick',
    acts: [], care: [], kit: []
  },
  {
    id: 'body-wash-deo', ing: 'Deodorizing body wash for body odour',
    head: 'Deodorizing body wash',
    short: 'Labsin Deo-Reset Wash', feel: 'wash that cuts sweat odour',
    desc: 'A deodorizing body wash for sweat and body odour — lather on underarms, chest and feet, then rinse within a minute in lukewarm water.',
    product: 'A deodorizing body wash', q: 'deodorizing body wash sweat odour',
    acts: [], care: [], kit: []
  },
  /* ---- nine hair concern picks (heat · shine · colour · tangle · static) ---- */
  {
    id: 'heat-mist', ing: 'Heat-protect mist',
    head: 'Heat-protect mist',
    short: 'Tocobo Heat Proof', feel: 'a mist before dryers and irons',
    desc: 'An amino-acid and silicone heat-protect mist — spray on damp hair, let it dry a minute or two, then use hot tools to limit cuticle damage.',
    product: 'Tocobo Heat Proof Hair Mist 02 My Default, 100ml', q: 'Tocobo Heat Proof Hair Mist',
    vs: { 'heat-essence': "Tocobo is a light mist you spray before drying; the Mise-en-scène essence is spread on damp ends — a mist if you only use a straightener, an essence if you use hot tools often." },
    acts: [], care: [], kit: []
  },
  {
    id: 'heat-essence', amz: 'B081JHTPKP', ing: 'Heat-protect hair essence',
    head: 'Heat-protect essence',
    short: 'Mise-en-scène Heat Essence', feel: 'a light essence before hot tools',
    desc: 'A heat-protect essence and mist — spread a little on the hair before straightening or blow-drying, and never use hot tools on soaking wet hair.',
    product: 'Mise-en-scène Perfect Serum Original (heat-protect hair essence)', q: 'Mise en scene heat protect hair essence',
    acts: [], care: [], kit: []
  },
  {
    id: 'silk-gloss-oil', amz: 'B001797W40', ing: 'Silk protein gloss oil',
    head: 'Silk gloss oil',
    short: 'Silk Therapy Original', feel: 'one pump of shine on dry ends',
    desc: 'A silk protein gloss essence — one or two pumps on dry ends coat the cuticle and smooth a dull surface into shine without weighing hair down.',
    product: 'Silk Therapy Original Hair Essence', q: 'Silk Therapy original hair essence',
    vs: { 'argan-oil': "Silk Therapy coats with silk protein for a longer-lasting gloss; the Haraz argan oil sinks in lighter with less tack — silk for a big day, argan for everyday." },
    acts: [], care: [], kit: []
  },
  {
    id: 'purple-shampoo', amz: 'B00CGPMEAQ', ing: 'Purple (toning) shampoo',
    head: 'Purple shampoo',
    short: 'Fanola No Yellow', feel: 'violet shampoo that cancels brass',
    desc: 'A violet toning shampoo — the purple pigment neutralises yellow in bleached hair; leave it 3–5 minutes and use it two or three times a week, not daily.',
    product: 'Fanola No Yellow Shampoo, 1L', q: 'Fanola No Yellow shampoo',
    acts: [], care: [], kit: []
  },
  {
    id: 'color-treatment', ing: 'Colour-care treatment',
    head: 'Colour treatment',
    short: 'Hair Plus Color Bond', feel: 'violet treatment that holds colour',
    desc: 'A violet pigment colour treatment — it tones down brassiness in dyed or bleached hair while protein refills the strand; leave 2–3 minutes after shampoo.',
    product: 'Hair Plus Color Bond Treatment, 300ml', q: 'Hair Plus color bond treatment',
    acts: [], care: [], kit: []
  },
  {
    id: 'detangle-mist', ing: 'Detangling leave-in mist',
    head: 'Detangling mist',
    short: 'Mise-en-scène Detangler', feel: 'spray before combing damp hair',
    desc: 'A leave-in detangling mist — spray the tangled sections after towel drying and comb from the ends up with a wide-tooth comb so hair does not snap.',
    product: 'Mise-en-scène Perfect Detangling Leave-in Treatment, 150ml', q: 'Mise en scene detangling leave in treatment',
    vs: { 'leavein-treatment': "The Mise-en-scène detangler is made for spraying tangles and combing straight away; the Silk Therapy leave-in coats all damp hair with protein and oil — very tangled, the detangler; damaged hair too, Silk Therapy." },
    acts: [], care: [], kit: []
  },
  {
    id: 'leavein-treatment', ing: 'Leave-in treatment (protein and oil)',
    head: 'Leave-in treatment',
    short: 'Silk Therapy Leave-in', feel: 'spray and go after washing',
    desc: 'A leave-in treatment sprayed on damp hair — protein and oils coat the strand, cutting tangles and static and shortening drying time.',
    product: 'Silk Therapy No-Wash Treatment, 200ml', q: 'Silk Therapy no wash treatment',
    acts: [], care: [], kit: []
  },
  {
    id: 'flyaway-stick', ing: 'Flyaway fixer stick',
    head: 'Flyaway fixer',
    short: 'Im Pinky Flyaway Stick', feel: 'presses down flyaways to finish',
    desc: 'A flyaway fixer wax stick — swipe it over dry flyaways to press them down; a small amount keeps it from looking greasy.',
    product: 'Im Pinky Flyaway Hair Wax Stick, 20g', q: 'flyaway hair wax stick',
    vs: { 'anti-static-cream': "The Im Pinky stick pins only the flyaways you touch; the Silk Therapy cream presses down the whole fluffy, static surface — a few strands, the stick; fluffy all day, the cream." },
    acts: [], care: [], kit: []
  },
  {
    id: 'anti-static-cream', ing: 'Frizz control hair cream',
    head: 'Frizz control cream',
    short: 'Silk Therapy Frizz Cream', feel: 'cream that calms static and frizz',
    desc: 'A frizz-control hair cream — a small amount on dry hair balances moisture and settles static and the fluffy surface without stickiness.',
    product: 'Silk Therapy Frizz Control Hair Cream, 150ml', q: 'Silk Therapy frizz control hair cream',
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-10 scalp concern picks (oily · dry · shedding · heat) ---- */
  {
    id: 'tea-tree-shampoo', cmp: 'tea-tree', ing: 'Tea tree purifying shampoo',
    head: 'Tea tree shampoo',
    short: 'Tea tree shampoo', feel: 'a daily wash for an oily, odorous scalp',
    desc: 'A tea tree purifying shampoo for daily washing of an oily, odorous scalp — rinse in lukewarm water within a minute.',
    product: 'A tea tree purifying shampoo', q: 'tea tree purifying shampoo oily scalp',
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-salt-scaler', ing: 'Sea salt scalp scaler',
    head: 'Sea salt scalp scaler',
    short: 'Sea salt scaler', feel: 'scrubbed in before shampoo once or twice a week',
    desc: 'A sea-salt scalp scaler used before shampoo once or twice a week — work it in circles with fingertips, never scratch.',
    product: 'A sea salt scalp scaler', q: 'sea salt scalp scaler',
    acts: [], care: [], kit: []
  },
  {
    id: 'cica-shampoo', ing: 'Low-pH centella soothing shampoo',
    head: 'Cica shampoo',
    short: 'Cica soothing shampoo', feel: 'gentle wash for a dry, itchy scalp',
    desc: 'A low-pH cica shampoo that washes a dry, itchy scalp gently with less tightness — leave the lather 30 seconds before rinsing.',
    product: 'A low-pH centella soothing shampoo', q: 'low pH cica soothing shampoo',
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-moist-ampoule', ing: 'Hydrating scalp ampoule',
    head: 'Hydrating scalp ampoule',
    short: 'Scalp hydrating ampoule', feel: 'locks water into a dry scalp',
    desc: 'A waterless scalp ampoule — spray it on a towel-dried scalp to lock moisture in, and it finishes without stickiness.',
    product: 'A hydrating scalp ampoule', q: 'hydrating scalp ampoule panthenol',
    acts: [], care: [], kit: []
  },
  {
    id: 'ryo-hairloss-shampoo', ing: 'Hair-loss relief functional shampoo',
    head: 'Hair-loss shampoo',
    short: 'Hair-loss relief shampoo', feel: 'an everyday functional wash',
    desc: 'A hair-loss relief functional shampoo that also treats damaged ends — daily use, lather left a minute or two before a lukewarm rinse.',
    product: 'A hair-loss relief functional shampoo', q: 'hair loss relief functional shampoo',
    acts: [], care: [], kit: []
  },
  {
    id: 'laboh-tonic', ing: 'Scalp strengthening tonic serum',
    head: 'Scalp tonic serum',
    short: 'Scalp strengthening tonic', feel: 'root care along the parting and crown',
    desc: 'A scalp strengthening tonic serum — dot a millilitre or two along the parting and crown, pat it in, and use it before drying.',
    product: 'A scalp strengthening tonic serum', q: 'scalp strengthening tonic serum caffeine',
    acts: [], care: [], kit: []
  },
  {
    id: 'cooling-scalp-mist', ing: 'Cooling scalp mist',
    head: 'Cooling scalp mist',
    short: 'Cooling scalp mist', feel: 'a spritz whenever the scalp heats up',
    desc: 'A cooling scalp mist to spritz whenever the scalp heats up or sweats — pat it in lightly with your fingertips.',
    product: 'A cooling scalp mist', q: 'cooling scalp mist menthol',
    acts: [], care: [], kit: []
  },
  {
    id: 'scalp-spa-tonic', ing: 'Soothing head spa tonic',
    head: 'Head spa tonic',
    short: 'Soothing scalp tonic', feel: 'calms a flushed scalp after washing',
    desc: 'A soothing head-spa tonic for a scalp flushed after washing — add moisture and calm, then finish with a cool blow-dry.',
    product: 'A soothing scalp tonic', q: 'soothing scalp tonic aloe',
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-10 hair texture picks (dry · damaged · frizzy · flat) ---- */
  {
    id: 'hair-mist', ing: 'Panthenol leave-in mist',
    head: 'Panthenol mist',
    short: 'Panthenol hair mist', feel: 'a water-light mist on towel-dried hair',
    desc: 'A panthenol leave-in mist — spray it on towel-dried hair for moisture without rinsing, and re-spray on dry, stiff days.',
    product: 'A panthenol leave-in hair mist', q: 'panthenol leave-in hair mist',
    acts: [], care: [], kit: []
  },
  {
    id: 'argan-oil', ing: 'Argan hair oil',
    head: 'Argan oil',
    short: 'Argan hair oil', feel: '1–2 pumps on the ends only',
    desc: 'An argan oil hair serum — one or two pumps on the ends for shine, and keep it off the roots or hair goes flat fast.',
    product: 'An argan oil hair serum', q: 'argan oil hair serum',
    acts: [], care: [], kit: []
  },
  {
    id: 'unove-treatment', ing: 'Protein and amino acid treatment',
    head: 'Protein treatment',
    short: 'Protein treatment', feel: 'a rich 3–5 minute mask for broken ends',
    desc: 'A protein and amino acid treatment — three to five minutes on broken hair smooths the cuticle; two or three times a week.',
    product: 'A protein and amino acid hair treatment', q: 'protein amino acid hair treatment damaged',
    vs: { 'jsoop-pack': "Unove is a 320 ml concentrated treatment for broken ends; Jsoop is a 1 L mask you can use thickly every wash — badly damaged ends for Unove, daily use for Jsoop." },
    acts: [], care: [], kit: []
  },
  {
    id: 'jsoop-pack', ing: 'Keratin hair mask (large)',
    head: 'Keratin hair mask',
    short: 'Keratin hair mask', feel: 'a 1 L mask you can use every wash',
    desc: 'A 1 L keratin hair mask — cheap enough to use thickly every wash when hair is badly damaged. Three minutes, then rinse.',
    product: 'A keratin hair mask, 1 L', q: 'keratin hair mask 1L',
    acts: [], care: [], kit: []
  },
  {
    id: 'miseenscene-serum', ing: 'Silicone smoothing serum',
    head: 'Silicone serum',
    short: 'Smoothing hair serum', feel: 'coats tangled ends smooth',
    desc: 'A silicone smoothing serum that coats tangled ends smooth — a small amount only, or it looks greasy.',
    product: 'A silicone smoothing hair serum', q: 'smoothing hair serum frizz',
    vs: { 'camellia-oil': "The silicone serum smooths tangled ends instantly; camellia oil spreads light on a fuzzy surface — heavy tangles for the serum, weightless static control for the oil." },
    acts: [], care: [], kit: []
  },
  {
    id: 'camellia-oil', ing: 'Camellia oil',
    head: 'Camellia oil',
    short: 'Camellia hair oil', feel: 'a light plant oil that spreads easily',
    desc: 'Camellia oil, lighter than argan — a drop or two on the ends softens stiff hair without weighing it down.',
    product: 'A camellia hair oil', q: 'camellia oil hair',
    acts: [], care: [], kit: []
  },
  {
    id: 'caffeine-shampoo', ing: 'Caffeine volume shampoo',
    head: 'Caffeine shampoo',
    short: 'Caffeine shampoo', feel: 'a 1 L shampoo that lifts the roots',
    desc: 'A caffeine root volume shampoo in a 1 L bottle — it lifts flat roots; leave the lather a minute before rinsing.',
    product: 'A caffeine root volume shampoo', q: 'caffeine biotin volume shampoo',
    acts: [], care: [], kit: []
  },
  {
    id: 'root-essence', ing: 'Rosemary root essence',
    head: 'Rosemary essence',
    short: 'Rosemary root essence', feel: 'a light root essence before drying',
    desc: 'A rosemary root essence — apply lightly at the roots before drying for volume and scalp condition, without stickiness.',
    product: 'A rosemary scalp root essence', q: 'rosemary root scalp essence',
    acts: [], care: [], kit: []
  }
,  {
    id: 'gel-cream', ing: 'Non-comedogenic gel cream',
    head: 'Soothing gel cream',
    short: 'Essenherb gel cream', feel: 'light oil-free gel cream',
    desc: 'An oil-free gel cream that spreads like water and seals a hydrating serum without clogging pores — a light layer for oily, blemish-prone skin.',
    product: 'Essenherb Aqua Oasis Water Gel Cream', q: 'Essenherb Aqua Oasis Water Gel Cream',
    acts: [], care: [], kit: []
  },
  {
    id: 'azulene', amz: 'B0FSRJVF9P', ing: 'Azulene calming ampoule',
    short: 'Mamonde azulene ampoule', feel: 'watery calming ampoule',
    desc: 'An azulene ampoule with centella and panthenol — it adds water and calms heat and redness, thin and easy to layer under a cream.',
    product: 'Mamonde Calming Shot Azulene Ampoule', q: 'Mamonde Calming Shot Azulene Ampoule',
    acts: [], care: [], kit: []
  },
  {
    id: 'soothing', amz: 'B0GVPMNJD6', ing: 'Fragrance-free soothing cream',
    head: 'Soothing cream',
    short: 'Aestura Hydro Soothing Cream', feel: 'fragrance-free soothing cream',
    desc: 'A fragrance-free soothing cream with ceramides and panthenol — thin enough for red, easily irritated days and light under sunscreen.',
    product: 'Aestura Atobarrier 365 Hydro Soothing Cream', q: 'Aestura Atobarrier 365 Hydro Soothing Cream',
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-11 Temu affiliate pick — stainless steel gua sha (eye, face, body) ----
     Unlike the Amazon entries this one has a single affiliate short link (`market: 'temu'`),
     and no price: Temu prices move with coupons and region. */
  {
    id: 'gua-sha', ing: 'Stainless steel gua sha', market: 'temu', tool: true,
    short: 'Stainless gua sha', feel: 'eye, face and body massage tool',
    desc: 'A fish-shaped stainless steel board for the eye area, jawline and thighs — sweep it gently over cream or oil to ease puffiness and smooth texture. Skip it on days when skin is red or stinging.',
    product: 'NILIYA Stainless Steel Fish-Shaped Gua Sha Board (eye, face, full body), 1 pc',
    price: 5414, sizeText: '1 pc',
    code: 'rfa068198',
    url: 'https://temu.to/k/gyofyvykubo',
    acts: [], care: [], kit: []
  },
  /* ---- 2026-12-22 toner guide — 15 toners by skin state (US Amazon, checked 2026-12-22) ----
     Amazon US listings only (ASIN, price as shown on the product page on 2026-12-22).
     `cmp` = comparison card key (COMPARE). `effect` / `feelPoint` = expected effect and feel/caution lines. */
  {
    id: 'toner-dokdo', cmp: 'toner-hydration', amz: 'B08FM1DL19', ing: 'Butylene glycol hydrating toner',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fround-lab-1025-dokdo-toner-16-9-fl-oz-500-ml%2F144755&partnerpropertyid=9292943', product: 'Round Lab, 1025 Dokdo Toner, 500 ml', price: 25.24, cur: 'USD', size: 500, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Hydrating toner',
    short: 'Round Lab 1025 Dokdo Toner', feel: 'light butylene glycol hydrating toner',
    desc: 'A light butylene-glycol hydrating toner. Effect: pulls water in after cleansing to ease tight, dehydrated skin. Feel: light enough for oily and combination layering - seal with a cream when very dry.',
    product: 'Round Lab 1025 Dokdo Toner 500 ml', q: 'Round Lab 1025 Dokdo Toner 500ml',
    effect: 'Draws water in after cleansing to ease tight, dehydrated skin',
    feelPoint: 'Light enough for oily and combination skin - seal with a cream when very dry',
    acts: ['toner-hydration'], care: [], kit: []
  },
  {
    id: 'toner-isntree-ha', cmp: 'toner-hydration', amz: 'B073J5NV5V', ing: 'Hyaluronic acid toner',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fisntree-hyaluronic-acid-toner-6-76-fl-oz-200-ml%2F99428&partnerpropertyid=9292943', product: 'ISNtree, Hyaluronic Acid Toner, 200 ml', price: 18.91, cur: 'USD', size: 200, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Hydrating toner',
    short: 'IsNtree Hyaluronic Acid Toner', feel: '5 kinds of hyaluronic acid',
    desc: 'A watery toner with five forms of hyaluronic acid. Effect: refills surface and inner moisture right after cleansing. Feel: thin and non-sticky - good for layering on oily or combination skin.',
    product: 'IsNtree Hyaluronic Acid Toner 200 ml', q: 'IsNtree Hyaluronic Acid Toner 200ml',
    effect: 'Five forms of hyaluronic acid refill surface and inner moisture right after cleansing',
    feelPoint: 'Thin and non-sticky - good for layering on oily or combination skin',
    acts: ['toner-hydration'], care: [], kit: []
  },
  {
    id: 'toner-haru-hyalu', cmp: 'toner-hydration', amz: 'B0971YC8W1', ing: 'Black rice hyaluronic toner',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fharuharu-wonder-black-rice-hyaluronic-toner-5-1-fl-oz-150-ml%2F97259&partnerpropertyid=9292943', product: 'Haruharu, Wonder, Black Rice Hyaluronic Toner, 150 ml', price: 19.80, cur: 'USD', size: 150, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Hydrating toner',
    short: 'haruharu Black Rice Toner', feel: 'alcohol-free, fragrance-free',
    desc: 'A fragrance-free, alcohol-free toner with fermented black rice and hyaluronic acid. Effect: hydrates without alcohol or added fragrance. Feel: gentle enough for easily flushed skin - layer twice for more moisture.',
    product: 'haruharu wonder Black Rice Hyaluronic Toner 150 ml', q: 'haruharu wonder Black Rice Hyaluronic Toner',
    effect: 'Fermented black rice extract and hyaluronic acid hydrate without alcohol or fragrance',
    feelPoint: 'Gentle enough for easily flushed skin - layer twice for more moisture',
    acts: ['toner-hydration'], care: [], kit: []
  },
  {
    id: 'toner-anua-heartleaf', cmp: 'toner-soothing', amz: 'B08CMS8P67', ing: 'Heartleaf soothing toner',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fanua-heartleaf-77-soothing-toner-8-45-fl-oz-250-ml%2F154842&partnerpropertyid=9292943', product: 'Anua, Heartleaf 77% Soothing Toner, 250 ml', price: 23.00, cur: 'USD', size: 250, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Soothing toner',
    short: 'Anua Heartleaf 77% Soothing Toner', feel: 'heartleaf 77% - 250 ml',
    desc: 'Heartleaf (Houttuynia cordata) extract 77% in a fragrance-free toner. Effect: calms heat and redness and helps balance pH (about 5.5-6). Feel: light and non-sticky - patch test first if you are allergic to heartleaf.',
    product: 'Anua Heartleaf 77% Soothing Toner 250 ml', q: 'Anua Heartleaf 77 Soothing Toner',
    effect: 'Heartleaf 77% calms heat and redness and helps balance pH',
    feelPoint: 'Light and non-sticky for oily or combination skin - patch test if allergic to heartleaf',
    acts: ['toner-soothing'], care: [], kit: []
  },
  {
    id: 'toner-skin1004-toning', cmp: 'toner-soothing', amz: 'B07NS3T4W2', ing: 'Centella + niacinamide toning toner',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fskin1004-madagascar-centella-toning-toner-7-1-fl-oz-210-ml%2F108346&partnerpropertyid=9292943', product: 'SKIN1004, Madagascar Centella Toning Toner, 210 ml', price: 16.45, cur: 'USD', size: 210, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Soothing & toning toner',
    short: 'SKIN1004 Centella Toning Toner', feel: 'centella #3 - 210 ml',
    desc: 'A toning toner with centella extract (#3 of 15), niacinamide (#5) and mild PHA (gluconolactone #7). Effect: centella calms redness while niacinamide and a gentle PHA even out dull tone. Feel: thin and fragrance-free - mild enough for daily wiping.',
    product: 'SKIN1004 Madagascar Centella Toning Toner 210 ml', q: 'SKIN1004 Madagascar Centella Toning Toner',
    effect: 'Centella calms redness while niacinamide and a gentle PHA even out dull tone',
    feelPoint: 'Thin, fragrance-free and alcohol-free - mild enough for daily use',
    acts: ['toner-soothing'], care: [], kit: []
  },
  {
    id: 'toner-etude-soonjung', cmp: 'toner-soothing', amz: 'B0921NXR2V', ing: 'Panthenol + madecassoside toner',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fetude-soonjung-ph-5-5-relief-toner-6-76-fl-oz-200-ml%2F106757&partnerpropertyid=9292943', product: 'ETUDE, SoonJung, pH 5.5 Relief Toner, 200 ml', note: 'iHerb: only 5 left', price: 18.00, cur: 'USD', size: 200, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Soothing toner',
    short: 'ETUDE SoonJung pH 5.5 Relief Toner', feel: 'pH 5.5 - fragrance-free',
    desc: 'A pH 5.5 toner with panthenol (#5) and madecassoside (#11). Effect: panthenol and madecassoside calm irritated, red skin. Feel: watery and fragrance-free, free of alcohol and silicone - mild enough for daily use.',
    product: 'ETUDE SoonJung pH 5.5 Relief Toner 200 ml', q: 'Etude Soonjung pH 5.5 Relief Toner 200ml',
    effect: 'Panthenol and madecassoside calm irritated, reactive skin at pH 5.5',
    feelPoint: 'Watery and fragrance-free - gentle enough for sensitive skin every day',
    acts: ['toner-soothing'], care: [], kit: []
  },
  {
    id: 'toner-laneige-creamskin', cmp: 'toner-barrier', amz: 'B0BX7DMD2R', ing: 'Ceramide milky toner',
    head: 'Barrier toner',
    short: 'LANEIGE Cream Skin Milky Toner', feel: 'ceramides + peptides - 170 ml',
    desc: 'A milky toner with cream blended in. Effect: ceramides and peptides support the barrier while squalane leaves a milky moisture film. Feel: ideal for very dry, tight-feeling skin - can feel heavy on oily skin alone.',
    product: 'LANEIGE Cream Skin Milky Toner (Cerapeptides) 170 ml', q: 'Laneige Cream Skin Milky Toner 170ml',
    effect: 'Ceramides and peptides support the barrier while squalane leaves a milky moisture film',
    feelPoint: 'Ideal for very dry, tight-feeling skin - can feel heavy on oily skin alone',
    acts: ['toner-barrier'], care: [], kit: []
  },
  {
    id: 'toner-cerave-hydrating', cmp: 'toner-barrier', amz: 'B09LKXR62L', ing: 'Ceramide + HA hydrating toner',
    head: 'Barrier toner',
    short: 'CeraVe Hydrating Toner', feel: '3 ceramides + HA + niacinamide',
    desc: 'An alcohol-free, fragrance-free toner with three ceramides, hyaluronic acid and niacinamide. Effect: ceramides, HA and niacinamide soften and hydrate a dry, fragile barrier. Feel: fragrance-free and non-sticky - gentle enough for sensitive skin.',
    product: 'CeraVe Hydrating Face Toner 200 ml', q: 'CeraVe Hydrating Face Toner',
    effect: 'Three ceramides plus HA and niacinamide soften and hydrate a dry, fragile barrier',
    feelPoint: 'Fragrance-free and non-sticky - gentle enough for sensitive skin',
    acts: ['toner-barrier'], care: [], kit: []
  },
  {
    id: 'toner-pyunkangyul', cmp: 'toner-barrier', amz: 'B06ZZK3YJY', ing: 'Astragalus essence toner',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fpyunkang-yul-essence-toner-6-76-fl-oz-200-ml%2F80173&partnerpropertyid=9292943', product: 'Pyunkang Yul, Essence Toner, 200 ml', price: 32.95, cur: 'USD', size: 200, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Barrier toner',
    short: 'Pyunkang Yul Essence Toner', feel: 'minimal formula - 200 ml',
    desc: 'A short, essence-type toner centred on astragalus root extract. Effect: astragalus root water and a minimal ingredient list calm and hydrate a weakened barrier. Feel: a viscous essence toner - a small amount spreads far and layers well.',
    product: 'Pyunkang Yul Essence Toner 200 ml', q: 'Pyunkang Yul Essence Toner 200ml',
    effect: 'Astragalus root water and a minimal formula calm and hydrate a weakened barrier',
    feelPoint: 'A viscous essence toner - a small amount spreads far and layers well',
    acts: ['toner-barrier'], care: [], kit: []
  },
  {
    id: 'toner-paulas-bha', cmp: 'toner-oily', amz: 'B00949CTQQ', ing: 'BHA 2% liquid exfoliant',
    head: 'Oily & pore toner',
    short: 'Paula\'s Choice 2% BHA', feel: '2% salicylic liquid - 118 ml',
    desc: 'A 2% salicylic liquid exfoliant. Effect: dissolves oil and dead skin inside pores to clear blackheads. Feel: results come fast, but dryness and stinging can follow - start two or three nights a week and follow with panthenol.',
    product: 'Paula\'s Choice 2% BHA Liquid Exfoliant 118 ml', q: 'Paulas Choice 2% BHA Liquid Exfoliant',
    effect: '2% salicylic acid dissolves oil and dead skin inside pores to clear blackheads',
    feelPoint: 'Results come fast, but dryness and stinging can follow - start 2-3 nights a week',
    acts: ['toner-oily'], care: [], kit: []
  },
  {
    id: 'toner-cosrx-ahabha', cmp: 'toner-oily', amz: 'B073P6BPF5', ing: 'AHA/BHA clarifying toner',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fcosrx-aha-bha-clarifying-treatment-toner-5-07-fl-oz-150-ml%2F73953&partnerpropertyid=9292943', product: 'COSRX, AHA/BHA, Clarifying Treatment Toner, 150 ml', price: 27.00, cur: 'USD', size: 150, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Oily & pore toner',
    short: 'COSRX AHA/BHA Treatment Toner', feel: 'AHA + BHA mist - 150 ml',
    desc: 'A pH-adjusting AHA/BHA toner mist. Effect: AHA and BHA loosen surface flakes and oil in the pores. Feel: mild for a leave-on acid toner, but it can sting on broken or sensitive skin - patch test first.',
    product: 'COSRX AHA/BHA Treatment Toner 150 ml', q: 'COSRX AHA BHA Clarifying Treatment Toner',
    effect: 'AHA and BHA loosen surface flakes and oil in the pores',
    feelPoint: 'Mild for an acid toner, but it can sting on broken or sensitive skin - patch test first',
    acts: ['toner-oily'], care: [], kit: []
  },
  {
    id: 'toner-somebymi', cmp: 'toner-oily', amz: 'B07BYJF7L7', ing: 'AHA BHA PHA multi-acid toner',
    ih: { url: 'https://iherb.pxf.io/c/8419926/1665867/19332?u=https%3A%2F%2Fwww.iherb.com%2Fpr%2Fsome-by-mi-aha-bha-pha-30-days-miracle-toner-5-07-fl-oz-150-ml%2F84615&partnerpropertyid=9292943', product: 'SOME BY MI, AHA·BHA·PHA 30 Days Miracle Toner, 150 ml', price: 18.00, cur: 'USD', size: 150, su: 'ml', ship: 'Free shipping over $25' },
    head: 'Oily & pore toner',
    short: 'SOME BY MI 30 Days Miracle Toner', feel: 'AHA+BHA+PHA - 150 ml',
    desc: 'A toner with AHA, BHA and PHA plus niacinamide. Effect: three mild acids loosen flakes and oil while niacinamide helps with oil and tone. Feel: cheap per 10 ml, but it contains peppermint oil and can sting on broken skin.',
    product: 'SOME BY MI AHA BHA PHA 30 Days Miracle Toner 150 ml', q: 'Some By Mi AHA BHA PHA 30 Days Miracle Toner',
    effect: 'Three mild acids loosen flakes and oil while niacinamide helps with oil and tone',
    feelPoint: 'Cheap per 10 ml, but it contains peppermint oil and can sting on broken skin',
    acts: ['toner-oily'], care: [], kit: []
  },
  {
    id: 'toner-exfol-pha', cmp: 'toner-exfol', amz: 'B0CPR254RJ', ing: 'PHA toner (green tea)',
    head: 'Exfoliating toner',
    short: 'innisfree Green Tea Enzyme PHA Toner', feel: 'gentlest acid - 150 ml',
    desc: 'A green-tea based PHA toner. Effect: PHA, the gentlest acid family, loosens only surface flakes. Feel: gentle enough for sensitive or dry skin to wipe on daily - the % is not disclosed.',
    product: 'innisfree Green Tea Enzyme PHA Toner 150 ml', q: 'innisfree Green Tea Enzyme PHA Toner',
    effect: 'PHA, the gentlest acid family, loosens only surface flakes',
    feelPoint: 'Gentle enough for sensitive or dry skin to use daily - the PHA % is not disclosed',
    acts: ['toner-exfol'], care: [], kit: []
  },
  {
    id: 'toner-exfol-aha', cmp: 'toner-exfol', amz: 'B071914GGL', ing: 'AHA 7% glycolic toner',
    head: 'Exfoliating toner',
    short: 'The Ordinary Glycolic Acid 7% Toner', feel: '7% glycolic acid - 240 ml',
    desc: 'A 7% glycolic acid toning solution. Effect: glycolic acid, the smallest AHA, loosens built-up flakes and rough texture fast. Feel: fragrance-free, but it stings the most of the AHA family - start twice a week and always use sunscreen the next morning.',
    product: 'The Ordinary Glycolic Acid 7% Toning Solution 240 ml', q: 'The Ordinary Glycolic Acid 7% Exfoliating Toner',
    effect: 'Glycolic acid 7% loosens built-up flakes and rough texture fast',
    feelPoint: 'Stings the most of the AHA family - start twice a week, sunscreen the next morning',
    acts: ['toner-exfol'], care: [], kit: []
  },
  {
    id: 'toner-exfol-bha', cmp: 'toner-exfol', amz: 'B00949CTQQ', ing: 'BHA 2% liquid exfoliant',
    head: 'Exfoliating toner',
    short: 'Paula\'s Choice 2% BHA', feel: '2% salicylic liquid - 118 ml',
    desc: 'A 2% salicylic liquid exfoliant. Effect: dissolves oil and dead skin inside pores, so it opens clogged pores. Feel: fast on pores and blackheads, but dryness and stinging can follow - start two or three nights a week.',
    product: 'Paula\'s Choice 2% BHA Liquid Exfoliant 118 ml', q: 'Paulas Choice 2% BHA Liquid Exfoliant',
    effect: '2% salicylic acid dissolves oil and dead skin inside pores to clear clogged pores',
    feelPoint: 'Fast on pores and blackheads, but dryness and stinging can follow - start 2-3 nights a week',
    acts: ['toner-exfol'], care: [], kit: []
  },
  /* 2026-12-28 EN scar/mark audit — adapalene 0.1% (OTC, Differin Gel 15 g · ASIN B07L1PHSY9)
     and ScarAway Silicone Scar Gel 10 g (0.35 oz · ASIN B0BZ7NQ4CD), both live on amazon.com.
     Amazon links are built by app.js from `amz` and get tag=anisolskin-20. */
  {
    id: 'adapalene', amz: 'B07L1PHSY9', ing: 'Adapalene 0.1% (retinoid)',
    head: 'Adapalene', short: 'Differin Gel 0.1%', feel: 'OTC adapalene gel for clogged pores and texture',
    desc: 'Differin Gel — the over-the-counter adapalene 0.1% retinoid (15 g). It clears clogged pores and helps prevent new acne, and over months it can soften rough texture. Start 2–3 nights a week with a thin layer on dry skin, and wear sunscreen every morning.',
    product: 'Differin Acne Retinoid Treatment Gel, 0.1% Adapalene, 15 g', q: 'Differin Acne Retinoid Treatment Gel 0.1% Adapalene 15g',
    acts: ['bakuchiol'], care: [], kit: []
  },
  {
    id: 'siliconegel', amz: 'B0BZ7NQ4CD', ing: 'Silicone gel',
    head: 'Silicone gel', short: 'ScarAway Silicone Scar Gel', feel: 'clear silicone gel for raised scars',
    desc: 'ScarAway Silicone Scar Gel — medical-grade silicone in a clear, self-drying gel (10 g). Apply a very thin coat twice a day on a closed scar and keep going for 8–12 weeks (60–90 days).',
    product: 'ScarAway Silicone Scar Gel, 10 g (0.35 oz)', q: 'ScarAway Silicone Scar Gel 10g',
    acts: ['scar'], care: [], kit: []
  }
];

/* 아마존 US 3제품 실측 비교 (2026-12-13) — 성분마다 최소 3제품(티트리는 확인된 2제품).
   app.js가 영어 화면의 추천 제품(picks) 카드와 성분 상세에서 캐러셀로 보여 줍니다.
   각 제품: 전성분 순서(pos/count) · 공개 함량(disclosed) · 제형(texture) ·
   10ml(10g·1매)당 단가(per10) · 아마존 링크(asin, 태그 anisolskin-20) · 피할 피부(avoid) · 고르는 기준(pick).
   가격·용량은 2026-12-13 amazon.com 상품 페이지 표시값. 용량은 페이지 표기를 확인해 적었습니다.
   한국어판은 한국 조사가 끝난 뒤 같은 구조(키·필드)로 채웁니다. 링크의 `cmp` 값이 이 키를 가리킵니다. */
var COMPARE = [
  {
    key: 'centella', name: 'Centella Asiatica (Cica)', lead: 'If centella is the point, read the % first: 72% cream, 49% serum, then a 4th-of-8 ampoule. Name-level \'centella\' says almost nothing.',
    products: [
      { brand: 'PURITO', name: 'Centella Unscented Serum', asin: 'B0CST174J1', size: '59 ml', price: '$11.89', per10: '$2.02', unit: 'ml', pos: 1, count: 31, disclosed: '49%', note: '', texture: 'Water-thin serum', avoid: 'needs a moisturizer on top; centella extract is water-based, not an occlusive', pick: 'Highest disclosed centella load — pick when redness/heat is the main concern and you want no fragrance' },
      { brand: 'SKIN1004', name: 'Madagascar Centella Ampoule', asin: 'B07ZKHPV9Y', size: '55 ml', price: '$14.25', per10: '$2.59', unit: 'ml', pos: 4, count: 8, disclosed: 'not disclosed', note: '', texture: 'Water-thin ampoule', avoid: 'centella sits 4th of 8 with no % disclosed — treat it as a water/glycerin ampoule', pick: 'Water/glycerin ampoule with centella 4th — pick for daily layering under sunscreen in oily, easily-flushed skin' },
      { brand: 'SKIN1004', name: 'Centella Soothing Cream', asin: 'B09B221Q7K', size: '75 ml', price: '$15.40', per10: '$2.05', unit: 'ml', pos: 1, count: 39, disclosed: '72%', note: '', texture: 'Gel cream', avoid: 'contains silicones and peppermint extract; not enough alone for very dry skin', pick: 'Highest centella % (72%) in a cream base — pick when you want centella as the moisturizer, not a serum' },
    ]
  },
  {
    key: 'panthenol', name: 'Panthenol (Provitamin B5)', lead: 'Panthenol is one of the few actives where the label % is usually printed: 5% balm vs 10% cream changes texture more than the number suggests.',
    products: [
      { brand: 'La Roche-Posay', name: 'Cicaplast Balm B5+', asin: 'B0060OUV5Y', size: '40 ml', price: '$13.01', per10: '$3.25', unit: 'ml', pos: 6, count: 26, disclosed: '5%', note: '', texture: 'Ointment balm', avoid: 'shea/waxes feel heavy on oily or acne-prone skin; not a standalone moisturizer for large areas at this price', pick: 'The reference repair balm — pick for flaking, post-procedure or windburned skin, thin layer only' },
      { brand: 'PURITO', name: 'Panthenol 10% Barrier Cream', asin: 'B0DQP5763M', size: '100 ml', price: '$15.30', per10: '$1.53', unit: 'ml', pos: 2, count: 24, disclosed: '10%', note: '', texture: 'Medium cream', avoid: '10% is a high load for very reactive skin — patch test first', pick: 'Best value for a true 10% panthenol cream — pick when you want barrier support without a balm texture' },
      { brand: 'Anua', name: '3 Ceramide Panthenol Moisture Barrier Cream', asin: 'B0DCBPWGBS', size: '100 ml', price: '$19.00', per10: '$1.90', unit: 'ml', pos: 2, count: 68, disclosed: '5%', note: '', texture: 'Cushiony cream', avoid: 'contains silicones; ceramide AP/EOP are only 0.01 ppb', pick: 'Pick when you want panthenol plus ceramides in one daily cream at a mid price' },
    ]
  },
  {
    key: 'ceramide', name: 'Ceramides', lead: 'Ceramide position matters less than the pairings: a cream with cholesterol + fatty acids (Illiyoon) is a barrier formula, a ceramide-only lotion is maintenance.',
    products: [
      { brand: 'Illiyoon', name: 'Ceramide Ato Concentrate Cream', asin: 'B0CLD1T6MB', size: '75 ml', price: '$16.19', per10: '$2.16', unit: 'ml', pos: 14, count: 30, disclosed: 'Ceramide PC-104 6,310 ppm (0.631%)', note: '', texture: 'Rich cream', avoid: 'fragrance-free but not oil-free; heavy for daytime oily skin', pick: 'The only one here with a disclosed ceramide figure (6,310 ppm) — pick for face-and-body barrier care' },
      { brand: 'CeraVe', name: 'Moisturizing Cream', asin: 'B00TTD9BRC', size: '538 g (19 oz)', price: '$17.06', per10: '$0.32', unit: 'g', pos: 7, count: 24, disclosed: 'not disclosed', note: 'ceramides NP 7th, AP 8th, EOP 9th', texture: 'Thick cream', avoid: 'contains silicones; 19 oz tub is body-sized, not travel-friendly', pick: 'Pick when you want the classic 3-ceramide (NP/AP/EOP) formula in the largest, cheapest tub' },
      { brand: 'La Roche-Posay', name: 'Toleriane Double Repair Face Moisturizer', asin: 'B01N9SPQHQ', size: '75 ml', price: '$22.79', per10: '$3.04', unit: 'ml', pos: 9, count: 21, disclosed: 'not disclosed', note: '', texture: 'Lotion-cream', avoid: 'contains silicones; ceramide amount not disclosed', pick: 'Pick for a face-only ceramide moisturizer that layers well under makeup' },
    ]
  },
  {
    key: 'squalane', name: 'Squalane', lead: 'For squalane, the only real question is concentration: 100% oils behave the same; the difference is bottle size and price per ml.',
    products: [
      { brand: 'The Ordinary', name: '100% Plant-Derived Squalane', asin: 'B0719WNNK4', size: '30 ml', price: '$9.88', per10: '$3.29', unit: 'ml', pos: 1, count: 1, disclosed: '100%', note: '', texture: 'Pure oil', avoid: 'not for oil-averse or acne-prone skin in large amounts; no water, so not a moisturizer alone', pick: 'Pick for a single-ingredient oil to seal a routine — cheapest way to test pure squalane' },
      { brand: 'Biossance', name: '100% Sugarcane Squalane', asin: 'B07658MRWW', size: '100 ml', price: '$28.90', per10: '$2.89', unit: 'ml', pos: 1, count: 4, disclosed: '100%', note: '', texture: 'Dry-touch oil', avoid: 'still a pure oil at a mid price; the 100 ml bottle is the largest here', pick: 'Pick when you want the lightest-finish pure squalane and a larger bottle' },
      { brand: 'Good Molecules', name: 'Squalane Oil', asin: 'B09Q2XYMLM', size: '13 ml', price: '$7.60', per10: '$5.85', unit: 'ml', pos: 1, count: 1, disclosed: '100%', note: '', texture: 'Pure oil', avoid: '13 ml is small; per-10 ml cost is the highest of the three', pick: 'Pick for a first, low-cost bottle of pure squalane to test tolerance' },
    ]
  },
  {
    key: 'hyaluronic-acid', name: 'Hyaluronic Acid', lead: 'HA is 1,000 ppm territory in most serums: choose by number of molecular weights and by what sits around it, not by the word \'hyaluronic\'.',
    products: [
      { brand: 'The Ordinary', name: 'Hyaluronic Acid 2% + B5', asin: 'B01MYEZPC8', size: '30 ml', price: '$9.40', per10: '$3.13', unit: 'ml', pos: 2, count: 18, disclosed: '2% HA complex', note: '', texture: 'Tacky water serum', avoid: 'tackiness under makeup; HA is a humectant, so it needs a cream on top in dry air', pick: 'Pick when you want a disclosed 2% multi-weight HA plus B5 at low cost' },
      { brand: 'Good Molecules', name: 'Hyaluronic Acid Serum', asin: 'B08TM8DLFJ', size: '30 ml', price: '$5.07', per10: '$1.69', unit: 'ml', pos: 10, count: 13, disclosed: 'not disclosed', note: '', texture: 'Water serum', avoid: 'single HA form listed 10th of 13; no % disclosed', pick: 'Cheapest per 10 ml — pick for a basic everyday hydrating layer' },
      { brand: 'Torriden', name: 'DIVE IN Hyaluronic Acid Serum', asin: 'B07WZ2YTDP', size: '50 ml', price: '$15.30', per10: '$3.06', unit: 'ml', pos: 8, count: 34, disclosed: 'not disclosed', note: '5 HA forms 8th-12th', texture: 'Water serum', avoid: 'no % disclosed; not enough alone for dry skin', pick: 'Pick when you want several molecular weights of HA in one bottle and a K-beauty finish' },
    ]
  },
  {
    key: 'niacinamide', name: 'Niacinamide', lead: 'Niacinamide\'s useful range is 2-5%; 10% and 20% are for oil control and stubborn tone — the % on the front is the whole decision.',
    products: [
      { brand: 'The Ordinary', name: 'Niacinamide 10% + Zinc 1%', asin: 'B01MDTVZTZ', size: '30 ml', price: '$5.70', per10: '$1.90', unit: 'ml', pos: 2, count: 11, disclosed: '10% niacinamide + 1% zinc PCA', note: '', texture: 'Water serum', avoid: 'zinc can feel tight on dry skin; 10% stings for some', pick: 'Cheapest way to test 10% niacinamide with oil control (zinc PCA)' },
      { brand: 'Anua', name: 'Niacinamide 10 + TXA 4 Serum', asin: 'B0CLLV2T1P', size: '30 ml', price: '$19.66', per10: '$6.55', unit: 'ml', pos: 3, count: 52, disclosed: '10% niacinamide, 4% tranexamic acid', note: '', texture: 'Water serum', avoid: 'long ingredient list; 4% TXA plus 10% niacinamide is a lot for reactive skin', pick: 'Pick when you want tone plus pigment in one step (10% niacinamide + 4% TXA)' },
      { brand: 'Paula\'s Choice', name: 'CLINICAL 20% Niacinamide', asin: 'B083N1H6P7', size: '20 ml', price: '$42.48', per10: '$21.24', unit: 'ml', pos: 2, count: 25, disclosed: '20%', note: '', texture: 'Light serum', avoid: 'highest price per 10 ml; 20% is above the OTC brightening range', pick: 'Pick only when 10% has plateaued and you have tolerated it well' },
    ]
  },
  {
    key: 'retinol', name: 'Retinol', lead: 'Retinol is the one active where the % is printed on every credible product — start at 0.2-0.3%, and treat \'encapsulated, undisclosed\' as beginner-tier.',
    products: [
      { brand: 'The Ordinary', name: 'Retinol 1% in Squalane', asin: 'B0779YGB2G', size: '30 ml', price: '$9.40', per10: '$3.13', unit: 'ml', pos: 4, count: 8, disclosed: '1%', note: '', texture: 'Oil serum', avoid: '1% is high for beginners; oil base can feel heavy; use at night with SPF next day', pick: 'Pick only after 0.2-0.5% has been tolerated — strongest per dollar here' },
      { brand: 'CeraVe', name: 'Retinol Serum (Resurfacing)', asin: 'B07XJ7XWLW', size: '30 ml', price: '$16.51', per10: '$5.50', unit: 'ml', pos: 19, count: 33, disclosed: 'not disclosed', note: '', texture: 'Lotion-serum', avoid: '% not disclosed; contains silicones', pick: 'Pick for a gentle, encapsulated retinol with ceramides for first-time users' },
      { brand: 'Paula\'s Choice', name: 'CLINICAL 1% Retinol Treatment', asin: 'B00L5O2ZXK', size: '30 ml', price: '$40.95', per10: '$13.65', unit: 'ml', pos: 13, count: 52, disclosed: '1%', note: '', texture: 'Cream-serum', avoid: '1% plus peptides; expensive; not for sensitive or pregnant users', pick: 'Pick when you want 1% retinol in a buffered, peptide cream base' },
    ]
  },
  {
    key: 'bha', name: 'BHA (Salicylic Acid)', lead: 'Above 2% is not available OTC in the US; the choice is liquid vs pad and water vs anhydrous base, not strength.',
    products: [
      { brand: 'Paula\'s Choice', name: 'Skin Perfecting 2% BHA Liquid', asin: 'B00949CTQQ', size: '118 ml', price: '$23.31', per10: '$1.98', unit: 'ml', pos: 4, count: 10, disclosed: '2%', note: '', texture: 'Watery liquid', avoid: 'not for aspirin allergy; drying if used daily on dry skin', pick: 'The benchmark 2% BHA — pick for clogged pores and blackheads, 2-3x a week to start' },
      { brand: 'The Ordinary', name: 'Salicylic Acid 2% Anhydrous Solution', asin: 'B09NGJ1PRP', size: '30 ml', price: '$7.12', per10: '$2.37', unit: 'ml', pos: 4, count: 9, disclosed: '2%', note: '', texture: 'Anhydrous oil', avoid: 'oil base is unusual for BHA; not for oily skin that dislikes residue', pick: 'Pick when water-based BHA stings — the anhydrous base is gentler on application' },
      { brand: 'Stridex', name: 'Maximum Strength Medicated Pads', asin: 'B018RAH9O4', size: '55 pads × 2', price: '$12.99', per10: '$0.12', unit: 'pad', pos: 1, count: 11, disclosed: '2% salicylic acid', note: '', texture: 'Soaked pads', avoid: 'contains fragrance; pad friction; alcohol-free but not fragrance-free', pick: 'Pick for swipe-and-go body/back use — cheapest per use, but scented' },
    ]
  },
  {
    key: 'pha', name: 'PHA (Gluconolactone / Lactobionic Acid)', lead: 'PHA is the gentlest acid family, and most \'PHA\' toners hide the number: lactobionic acid 20th of 28 is not the same as a stated 3%.',
    products: [
      { brand: 'innisfree', name: 'Green Tea Enzyme PHA Toner', asin: 'B0CPR254RJ', size: '150 ml', price: '$22.80', per10: '$1.52', unit: 'ml', pos: 2, count: 21, disclosed: 'not disclosed', note: '', texture: 'Watery toner', avoid: 'PHA % not disclosed; green-tea base may not suit fragrance-sensitive users', pick: 'Pick for a green-tea daily PHA toner at a mid price if you want minimal exfoliation' },
      { brand: 'SOME BY MI', name: 'AHA BHA PHA 30 Days Miracle Toner', asin: 'B07BYJF7L7', size: '150 ml', price: '$9.41', per10: '$0.63', unit: 'ml', pos: 20, count: 28, disclosed: 'not disclosed', note: 'PHA = lactobionic acid, 20th', texture: 'Watery toner', avoid: 'three acids plus peppermint oil; not a pure PHA; can sting on broken skin', pick: 'Cheapest per 10 ml — pick if you want a mild multi-acid toner rather than PHA alone' },
      { brand: 'Minimalist', name: 'PHA 3% Toner', asin: 'B08S581RXJ', size: '150 ml', price: '$7.73', per10: '$0.52', unit: 'ml', pos: 2, count: 44, disclosed: '3%', note: '', texture: 'Watery toner', avoid: '3% is mild; 44 ingredients include several plant extracts', pick: 'Pick when you want a stated PHA % at the lowest price per 10 ml' },
    ]
  },
  {
    key: 'aha', name: 'AHA (Glycolic / Lactic)', lead: 'In AHA products the acid is usually 2nd on the list with the % in the name; if the acid sits past #20, it is a pH buffer, not an exfoliant.',
    products: [
      { brand: 'The Ordinary', name: 'Glycolic Acid 7% Toning Solution', asin: 'B071914GGL', size: '240 ml', price: '$12.82', per10: '$0.53', unit: 'ml', pos: 2, count: 44, disclosed: '7%', note: '', texture: 'Watery toner', avoid: 'glycolic is the smallest AHA and stings most; daily use needs SPF', pick: 'Pick for body and scalp use too — cheapest per 10 ml at a real 7%' },
      { brand: 'The Ordinary', name: 'Lactic Acid 5% + HA 2%', asin: 'B01NA0F3FB', size: '30 ml', price: '$7.69', per10: '$2.56', unit: 'ml', pos: 2, count: 16, disclosed: '5% lactic acid', note: '', texture: 'Viscous serum', avoid: '5% is entry-level; not for those wanting a strong peel', pick: 'Pick for a first AHA if your skin stings easily' },
      { brand: 'SOME BY MI', name: 'AHA BHA PHA 30 Days Miracle Toner', asin: 'B07BYJF7L7', size: '150 ml', price: '$9.41', per10: '$0.63', unit: 'ml', pos: 21, count: 28, disclosed: 'not disclosed', note: 'citric acid 21st', texture: 'Watery toner', avoid: 'AHA here is citric acid, 21st of 28, with no % disclosed', pick: 'Only pick as a starter \'acid toner\'; do not count it as your AHA step' },
    ]
  },
  {
    key: 'azelaic-acid', name: 'Azelaic Acid', lead: 'All three are 10% — the highest strength sold OTC in the US; 15–20% requires a prescription (Rx). The split is texture (silicone cream vs water serum) and whether you want a standalone serum or a booster.',
    products: [
      { brand: 'The Ordinary', name: 'Azelaic Acid Suspension 10%', asin: 'B06WD5J8KY', size: '30 ml', price: '$11.59', per10: '$3.86', unit: 'ml', pos: 4, count: 17, disclosed: '10%', note: '', texture: 'Silicone cream', avoid: 'silicone base pills under some sunscreens; tingles on application', pick: 'Cheapest 10% azelaic — pick for redness and bumpy texture on a budget' },
      { brand: 'Anua', name: 'Azelaic Acid 10 Hyaluron Redness Soothing Serum', asin: 'B0DG1DQ2S7', size: '30 ml', price: '$19.80', per10: '$6.60', unit: 'ml', pos: 2, count: 36, disclosed: '10%', note: '', texture: 'Water serum', avoid: '10% azelaic at pH-adjusted level still tingles; 36 ingredients', pick: 'Pick when you want azelaic in a light watery serum rather than a silicone cream' },
      { brand: 'Paula\'s Choice', name: '10% Azelaic Acid Booster', asin: 'B00V4PNAI4', size: '30 ml', price: '$30.24', per10: '$10.08', unit: 'ml', pos: 2, count: 21, disclosed: '10%', note: '', texture: 'Cream-gel', avoid: 'most expensive per 10 ml; meant to be mixed, not used alone', pick: 'Pick when you want to add 10% azelaic to an existing moisturizer' },
    ]
  },
  {
    key: 'vitamin-c', name: 'Vitamin C', lead: 'Read which vitamin C it is: L-ascorbic acid at 10-20% is the studied form; \'20% vitamin C\' can be a derivative that never reaches that strength.',
    products: [
      { brand: 'The Ordinary', name: 'Vitamin C Suspension 23% + HA Spheres 2%', asin: 'B07Y556CPP', size: '30 ml', price: '$7.69', per10: '$2.56', unit: 'ml', pos: 1, count: 15, disclosed: '23% L-ascorbic acid', note: '', texture: 'Gritty paste', avoid: 'grit and tingling; not for sensitive skin; use at night', pick: 'Highest pure L-ascorbic acid per dollar — pick for tolerated skin only' },
      { brand: 'Timeless', name: '20% Vitamin C + E Ferulic Serum', asin: 'B07NJ2ZNL1', size: '50 ml', price: '$29.97', per10: '$5.99', unit: 'ml', pos: 3, count: 11, disclosed: '20% L-ascorbic acid + vitamin E + ferulic', note: '', texture: 'Water serum', avoid: 'oxidises once opened; keep cool and use within 3 months', pick: 'Pick for the classic L-ascorbic + E + ferulic trio at a mid price' },
      { brand: 'SeoulCeuticals', name: '20% Vitamin C Serum', asin: 'B072K1LNNY', size: '30 ml', price: '$13.58', per10: '$4.53', unit: 'ml', pos: 2, count: 21, disclosed: '20% vitamin C as sodium ascorbyl phosphate', note: '', texture: 'Water serum', avoid: 'the \'20% vitamin C\' is sodium ascorbyl phosphate (a derivative), not L-ascorbic acid; contains several plant oils/extracts', pick: 'Pick only if you want a non-stinging derivative — do not expect L-ascorbic results' },
    ]
  },
  {
    key: 'tranexamic-acid', name: 'Tranexamic Acid', lead: 'Tranexamic acid is often sold as a derivative (cetyl tranexamate mesylate) — if the INCI does not say \'Tranexamic Acid\' with a %, the % claim is marketing.',
    products: [
      { brand: 'Good Molecules', name: 'Discoloration Correcting Serum', asin: 'B08RJ4ZHXJ', size: '30 ml', price: '$10.17', per10: '$3.39', unit: 'ml', pos: 5, count: 10, disclosed: 'not disclosed', note: 'derivative form', texture: 'Water serum', avoid: 'the TXA form is cetyl tranexamate mesylate (a derivative), 5th of 10, with niacinamide 4th; % not disclosed', pick: 'Pick for a short, cheap brightening serum where niacinamide does the heavy lifting' },
      { brand: 'Dear MY:DEW', name: '5% Tranexamic Acid Serum', asin: 'B0CRSMJCVB', size: '30 ml', price: '$8.48', per10: '$2.83', unit: 'ml', pos: 3, count: 26, disclosed: '50,000 ppm (5%)', note: '', texture: 'Water serum', avoid: 'brand is small; 5% TXA plus 5% niacinamide can sting', pick: 'Pick when you want a stated 5% tranexamic acid at a low price' },
      { brand: 'Dr.Althea', name: 'Melaclear Cream', asin: 'B0GP648128', size: '20 ml', price: '$19.28', per10: '$9.64', unit: 'ml', pos: 5, count: 30, disclosed: 'not disclosed', note: '', texture: 'Light cream', avoid: '20 ml only; % of TXA not disclosed even though it is 5th', pick: 'Pick for a cream texture with TXA plus alpha-arbutin in the same bottle' },
    ]
  },
  {
    key: 'alpha-arbutin', name: 'Alpha-Arbutin', lead: 'Alpha-arbutin works at 2% and needs months; if the label has no %, compare by position — 2nd of 15 is a different product from 8th of 33.',
    products: [
      { brand: 'The Ordinary', name: 'Alpha Arbutin 2% + HA', asin: 'B06XCZFCFZ', size: '30 ml', price: '$10.92', per10: '$3.64', unit: 'ml', pos: 2, count: 15, disclosed: '2%', note: '', texture: 'Water serum', avoid: '2% is the studied level but results take 8-12 weeks; no exfoliants inside', pick: 'Cheapest stated 2% alpha-arbutin — pick as a first pigment serum' },
      { brand: 'Beauty of Joseon', name: 'Glow Deep Serum (Rice + Alpha-Arbutin)', asin: 'B09DLFCB69', size: '30 ml', price: '$11.47', per10: '$3.82', unit: 'ml', pos: 8, count: 33, disclosed: '2%', note: '', texture: 'Water serum', avoid: 'arbutin 8th of 33 with rice bran water; gentler, slower', pick: 'Pick if The Ordinary\'s bare formula felt drying — this adds rice and niacinamide' },
      { brand: 'Dr.Althea', name: 'Melaclear Cream', asin: 'B0GP648128', size: '20 ml', price: '$19.28', per10: '$9.64', unit: 'ml', pos: 7, count: 30, disclosed: 'not disclosed', note: '', texture: 'Light cream', avoid: 'arbutin 7th, % undisclosed, and TXA leads the formula', pick: 'Pick when you want arbutin in a cream with tranexamic acid, not a water serum' },
    ]
  },
  {
    key: 'bakuchiol', name: 'Bakuchiol', lead: 'Bakuchiol research used 0.5% cream; most products print ppm (5,000 ppm = 0.5%) — convert before comparing, and check for fragrance oils in \'clean\' brands.',
    products: [
      { brand: 'EQQUALBERRY', name: 'Bakuchiol Plumping Serum', asin: 'B0D8W2W8C2', size: '30 ml', price: '$14.96', per10: '$4.99', unit: 'ml', pos: 12, count: 78, disclosed: '5,000 ppm (0.5%)', note: '', texture: 'Milky lotion', avoid: 'contains lavender and bergamot oils (fragrance allergens)', pick: 'Highest stated bakuchiol here (0.5%) in a hydrating base — pick if fragrance oils are OK' },
      { brand: 'Good Molecules', name: 'Bakuchiol Oil Blend', asin: 'B0BX3K2216', size: '12 ml', price: '$9.49', per10: '$7.91', unit: 'ml', pos: 3, count: 3, disclosed: '0.3%', note: '', texture: 'Oil blend', avoid: 'it is 85% rosehip oil with 0.3% bakuchiol — an oil, not a serum', pick: 'Pick for a simple 3-ingredient oil if you want bakuchiol without a long INCI' },
      { brand: 'Herbivore', name: 'Bakuchiol Retinol Alternative Serum', asin: 'B07YZNT3RV', size: '30 ml', price: '$61.20', per10: '$20.40', unit: 'ml', pos: 4, count: 21, disclosed: 'not disclosed', note: '', texture: 'Light serum', avoid: 'most expensive per 10 ml; % not disclosed', pick: 'Pick only if you want the Herbivore formula specifically — the price is not justified by disclosed content' },
    ]
  },
  {
    key: 'peptides', name: 'Peptides', lead: 'Peptides are used at ppm levels: a product listing \'6 peptides\' can total under 0.01%. The number of peptides is not the dose.',
    products: [
      { brand: 'The Ordinary', name: 'Multi-Peptide + Copper Peptides 1%', asin: 'B0C9DXGXZ3', size: '30 ml', price: '$30.40', per10: '$10.13', unit: 'ml', pos: 4, count: 49, disclosed: '1% copper peptide complex', note: '', texture: 'Water serum', avoid: 'copper peptides conflict with strong acids/vitamin C in the same step; 1% total peptide complex, not 1% each', pick: 'Pick when you want the widest peptide mix with a stated 1% complex' },
      { brand: 'Good Molecules', name: 'Super Peptide Serum', asin: 'B091MTKS35', size: '30 ml', price: '$10.20', per10: '$3.40', unit: 'ml', pos: 13, count: 16, disclosed: 'not disclosed', note: '', texture: 'Water serum', avoid: 'peptides at 13th-16th of 16; total amount undisclosed', pick: 'Cheapest peptide serum — pick for a simple, low-risk peptide layer' },
      { brand: 'medicube', name: 'PDRN Pink Peptide Serum', asin: 'B0DBF65JYY', size: '30 ml', price: '$12.41', per10: '$4.14', unit: 'ml', pos: 7, count: 41, disclosed: 'not disclosed', note: '', texture: 'Milky serum', avoid: 'contains fragrance; PDRN content undisclosed', pick: 'Pick if you want peptides plus PDRN in a K-beauty serum and fragrance is acceptable' },
    ]
  },
  {
    key: 'caffeine', name: 'Caffeine', lead: 'For eyes, caffeine at 3-5% in a water serum is the depuffing product; when caffeine sits past #10 in a cream, you are buying the cream.',
    products: [
      { brand: 'The Ordinary', name: 'Caffeine Solution 5% + EGCG', asin: 'B01MUZVE1C', size: '30 ml', price: '$8.74', per10: '$2.91', unit: 'ml', pos: 2, count: 27, disclosed: '5%', note: '', texture: 'Water-thin serum', avoid: 'no oils, so it does not moisturise the eye area; 5% can tingle', pick: 'Pick for a stated 5% caffeine depuffing step at low cost' },
      { brand: 'The Ordinary', name: 'Caffeine 3% + Escin 1%', asin: 'B0GFGNZ3N2', size: '30 ml', price: '$8.55', per10: '$2.85', unit: 'ml', pos: 4, count: 26, disclosed: '3%', note: '', texture: 'Water serum', avoid: '3% with escin; newer formula, less reviewed', pick: 'Pick when 5% felt too stimulating — same idea, lower dose plus escin' },
      { brand: 'The INKEY List', name: 'Caffeine Eye Cream', asin: 'B07GLNN427', size: '15 ml', price: '$12.60', per10: '$8.40', unit: 'ml', pos: 13, count: 35, disclosed: 'not disclosed', note: '', texture: 'Eye cream', avoid: 'caffeine is 13th of 35, so the cream base dominates; % not disclosed', pick: 'Pick when the eye area is dry and you want a cream rather than a watery serum' },
    ]
  },
  {
    key: 'tea-tree', name: 'Tea Tree (Scalp)', lead: 'Scalp tea tree is about vehicle (tonic vs shampoo) and alcohol content; the leaf extract % on the tonic is the only disclosed figure found on Amazon US.',
    products: [
      { brand: 'AROMATICA', name: 'Tea Tree Purifying Tonic', asin: 'B01N5O0RUK', size: '100 ml', price: '$14.45', per10: '$1.45', unit: 'ml', pos: 3, count: 28, disclosed: '9.13% leaf extract + leaf oil 8th', note: '', texture: 'Scalp tonic', avoid: 'ethanol-based; drying on a dry or irritated scalp; not for the face', pick: 'Pick for oily scalp between washes — the only one here with a stated tea tree extract %' },
      { brand: 'AROMATICA', name: 'Purifying Tea Tree Shampoo', asin: 'B01FU5JSMU', size: '400 ml', price: '$20.40', per10: '$0.51', unit: 'ml', pos: 2, count: 32, disclosed: 'leaf extract 2nd; oil 28th', note: '', texture: 'Shampoo', avoid: 'oil is 28th of 32; rinse-off, so contact time is short', pick: 'Pick when you want tea tree at the wash step, cheaply per 10 ml' },
    ]
  },
  /* ---- 2026-12-22 toner guide — 3-product comparison per skin state (US Amazon) ---- */
  {
    key: 'toner-hydration', name: 'Hydrating toners — 3 products',
    lead: 'A hydrating toner is not one ingredient: a 500 ml value bottle (Round Lab) / five forms of hyaluronic acid (IsNtree) / fragrance-free and alcohol-free for sensitive skin (haruharu).',
    products: [
      { brand: 'Round Lab', name: '1025 Dokdo Toner', asin: 'B08FM1DL19', size: '500 ml', price: '$27.00', per10: '$0.54', unit: 'ml', pos: 2, count: 16, disclosed: 'not disclosed', note: 'butylene glycol #2 · glycerin #3 · panthenol #12 · fragrance-free', texture: 'Watery toner', avoid: 'very dry skin on its own (seal with cream)', pick: '500 ml value bottle — $0.54 per 10 ml', effect: 'Draws water in after cleansing to ease tight, dehydrated skin', feel: 'Light enough for oily and combination skin — seal with a cream when very dry' },
      { brand: 'IsNtree', name: 'Hyaluronic Acid Toner', asin: 'B073J5NV5V', size: '200 ml', price: '$14.10', per10: '$0.71', unit: 'ml', posText: '5 types of hyaluronic acid (brand) — INCI rank not checked', disclosed: 'not disclosed', note: 'alcohol-free · no added fragrance', texture: 'Watery toner', avoid: 'very dry skin on its own', pick: '5 kinds of HA at $0.71 per 10 ml', effect: 'Five forms of hyaluronic acid refill surface and inner moisture right after cleansing', feel: 'Thin and non-sticky — good for layering on oily or combination skin' },
      { brand: 'haruharu wonder', name: 'Black Rice Hyaluronic Toner (fragrance-free)', asin: 'B0971YC8W1', size: '150 ml', price: '$10.99', per10: '$0.73', unit: 'ml', posText: 'Fermented black rice + hyaluronic acid — INCI rank not checked', disclosed: 'not disclosed', note: 'alcohol-free · fragrance-free · for sensitive skin', texture: 'Watery toner', avoid: 'very dry skin on its own', pick: 'Fragrance-free and alcohol-free at $0.73 per 10 ml', effect: 'Fermented black rice extract and hyaluronic acid hydrate without alcohol or fragrance', feel: 'Gentle enough for easily flushed skin — layer twice for more moisture' },
    ]
  },
  {
    key: 'toner-soothing', name: 'Soothing toners — 3 products',
    lead: 'Heartleaf 77% (Anua) / centella + niacinamide + mild PHA (SKIN1004) / panthenol + madecassoside at pH 5.5 (Etude SoonJung) — all fragrance-free.',
    products: [
      { brand: 'Anua', name: 'Heartleaf 77% Soothing Toner', asin: 'B08CMS8P67', size: '250 ml', price: '$19.69', per10: '$0.79', unit: 'ml', posText: 'Houttuynia cordata extract 77% — 1st (brand)', disclosed: 'heartleaf 77%', note: 'hyaluronic acid · panthenol · centella · fragrance-free · pH 5.5–6', texture: 'Watery toner', avoid: 'allergy to heartleaf (Houttuynia cordata)', pick: 'Heartleaf 77% — $0.79 per 10 ml', effect: 'Heartleaf 77% calms heat and redness and helps balance pH', feel: 'Light and non-sticky for oily or combination skin — patch test if allergic to heartleaf' },
      { brand: 'SKIN1004', name: 'Madagascar Centella Toning Toner', asin: 'B07NS3T4W2', size: '210 ml', price: '$17.59', per10: '$0.84', unit: 'ml', pos: 3, count: 15, disclosed: 'not disclosed', note: 'centella #3 · niacinamide #5 · gluconolactone #7 · adenosine #9 · fragrance-free', texture: 'Watery toner', avoid: 'right after laser or when acids sting', pick: 'Centella #3 of 15 + niacinamide #5 — $0.84 per 10 ml', effect: 'Centella calms redness while niacinamide and a gentle PHA even out dull tone', feel: 'Thin, fragrance-free and alcohol-free — mild enough for daily use' },
      { brand: 'ETUDE', name: 'SoonJung pH 5.5 Relief Toner', asin: 'B0921NXR2V', size: '200 ml', price: '$19.99', per10: '$1.00', unit: 'ml', pos: 5, count: 15, disclosed: 'not disclosed', note: 'panthenol #5 · madecassoside #11 · pH 5.5 · fragrance-free', texture: 'Watery toner', avoid: 'very dry skin alone', pick: 'Panthenol #5, madecassoside #11 at pH 5.5 — $1.00 per 10 ml', effect: 'Panthenol and madecassoside calm irritated, reactive skin at pH 5.5', feel: 'Watery and fragrance-free — gentle enough for sensitive skin every day' },
    ]
  },
  {
    key: 'toner-barrier', name: 'Barrier & very dry toners — 3 products',
    lead: 'Milky and capsule toners are about the moisture film: ceramide milky toner (LANEIGE) / 3 ceramides + HA (CeraVe) / minimal-ingredient essence toner (Pyunkang Yul).',
    products: [
      { brand: 'LANEIGE', name: 'Cream Skin Milky Toner (Cerapeptides)', asin: 'B0BX7DMD2R', size: '170 ml', price: '$30.00', per10: '$1.76', unit: 'ml', pos: 23, count: 26, disclosed: 'not disclosed', note: 'ceramide NP #23 · meadowfoam seed oil #4 · squalane #7 · hyaluronic acid #20 · peptides #26', texture: 'Milky toner (cream blended into toner)', avoid: 'oily skin on its own; price', pick: 'Ceramide + peptides in a milky toner — $1.76 per 10 ml', effect: 'Ceramides and peptides support the barrier while squalane leaves a milky moisture film', feel: 'Ideal for very dry, tight-feeling skin — can feel heavy on oily skin alone' },
      { brand: 'CeraVe', name: 'Hydrating Face Toner (ceramides + HA + niacinamide)', asin: 'B09LKXR62L', size: '200 ml (6.8 fl oz)', price: '$10.87', per10: '$0.54', unit: 'ml', posText: '3 ceramides + hyaluronic acid + niacinamide (brand)', disclosed: 'not disclosed', note: 'alcohol-free · fragrance-free · non-comedogenic', texture: 'Light watery toner', avoid: 'acids on the same night', pick: 'Cheapest barrier option — $0.54 per 10 ml', effect: 'Three ceramides plus HA and niacinamide soften and hydrate a dry, fragile barrier', feel: 'Fragrance-free and non-sticky — gentle enough for sensitive skin' },
      { brand: 'Pyunkang Yul', name: 'Essence Toner', asin: 'B06ZZK3YJY', size: '200 ml', price: '$16.99', per10: '$0.85', unit: 'ml', posText: 'Astragalus root extract — minimal formula (brand)', disclosed: 'not disclosed', note: 'short formula centred on astragalus root extract', texture: 'Thick essence-like toner', avoid: 'oily skin that dislikes slip', pick: 'Minimal ingredients for reactive dry skin — $0.85 per 10 ml', effect: 'Astragalus root water and a minimal formula calm and hydrate a weakened barrier', feel: 'A viscous essence toner — a small amount spreads far and layers well' },
    ]
  },
  {
    key: 'toner-oily', name: 'Oily, breakout & pore toners — 3 products',
    lead: 'Pick by salicylic strength and alcohol/fragrance: 2% BHA liquid (Paula\'s Choice) / AHA+BHA mist (COSRX) / AHA+BHA+PHA with niacinamide (SOME BY MI).',
    products: [
      { brand: 'Paula\'s Choice', name: 'Skin Perfecting 2% BHA Liquid', asin: 'B00949CTQQ', size: '118 ml', price: '$23.31', per10: '$1.98', unit: 'ml', pos: 4, count: 10, disclosed: '2%', note: '', texture: 'Watery liquid', avoid: 'aspirin allergy; drying if used daily on dry skin', pick: 'The benchmark 2% BHA — clogged pores and blackheads, 2-3x a week to start', effect: '2% salicylic acid dissolves oil and dead skin inside pores to clear blackheads', feel: 'Results come fast, but dryness and stinging can follow — start 2-3 nights a week' },
      { brand: 'COSRX', name: 'AHA/BHA Treatment Toner', asin: 'B073P6BPF5', size: '150 ml', price: '$14.97', per10: '$1.00', unit: 'ml', posText: 'AHA + BHA blend — INCI rank not checked', disclosed: 'not disclosed', note: 'pH-adjusting toner mist · salicylic & glycolic acid', texture: 'Watery mist toner', avoid: 'broken or sensitive skin; daily use on dry skin', pick: 'AHA+BHA mist at $1.00 per 10 ml', effect: 'AHA and BHA loosen surface flakes and oil in the pores', feel: 'Mild for an acid toner, but it can sting on broken or sensitive skin — patch test first' },
      { brand: 'SOME BY MI', name: 'AHA BHA PHA 30 Days Miracle Toner', asin: 'B07BYJF7L7', size: '150 ml', price: '$9.41', per10: '$0.63', unit: 'ml', pos: 20, count: 28, disclosed: 'not disclosed', note: 'PHA = lactobionic acid, 20th', texture: 'Watery toner', avoid: 'three acids plus peppermint oil; not a pure PHA; can sting on broken skin', pick: 'Cheapest per 10 ml — a mild multi-acid toner with niacinamide', effect: 'Three mild acids loosen flakes and oil while niacinamide helps with oil and tone', feel: 'Cheap per 10 ml, but it contains peppermint oil and can sting on broken skin' },
    ]
  },
  {
    key: 'toner-exfol', name: 'Flake & rough texture toners — PHA · AHA · BHA',
    lead: 'Go by strength: gentle PHA (innisfree green tea enzyme) → 7% glycolic AHA (The Ordinary) → 2% BHA (Paula\'s Choice) — and wear sunscreen the morning after.',
    products: [
      { brand: 'innisfree', name: 'Green Tea Enzyme PHA Toner', asin: 'B0CPR254RJ', size: '150 ml', price: '$22.80', per10: '$1.52', unit: 'ml', pos: 2, count: 21, disclosed: 'not disclosed', note: '', texture: 'Watery toner', avoid: 'PHA % not disclosed; green-tea base may not suit fragrance-sensitive users', pick: 'Pick for a green-tea daily PHA toner at a mid price if you want minimal exfoliation', effect: 'PHA, the gentlest acid family, loosens only surface flakes', feel: 'Gentle enough for sensitive or dry skin to use daily — the PHA % is not disclosed' },
      { brand: 'The Ordinary', name: 'Glycolic Acid 7% Toning Solution', asin: 'B071914GGL', size: '240 ml', price: '$12.82', per10: '$0.53', unit: 'ml', pos: 2, count: 44, disclosed: '7%', note: '', texture: 'Watery toner', avoid: 'glycolic is the smallest AHA and stings most; daily use needs SPF', pick: 'Pick for body and scalp use too — cheapest per 10 ml at a real 7%', effect: 'Glycolic acid 7% loosens built-up flakes and rough texture fast', feel: 'Stings the most of the AHA family — start twice a week, sunscreen the next morning' },
      { brand: 'Paula\'s Choice', name: 'Skin Perfecting 2% BHA Liquid', asin: 'B00949CTQQ', size: '118 ml', price: '$23.31', per10: '$1.98', unit: 'ml', pos: 4, count: 10, disclosed: '2%', note: '', texture: 'Watery liquid', avoid: 'aspirin allergy; drying if used daily on dry skin', pick: 'For clogged pores and blackheads — 2-3x a week to start', effect: '2% salicylic acid dissolves oil and dead skin inside pores to clear clogged pores', feel: 'Fast on pores and blackheads, but dryness and stinging can follow — start 2-3 nights a week' },
    ]
  },
];

/* Default routine for days with no saved concern */
var ROUTINE_BASE = {
  am: ['Lukewarm water rinse', 'Moisturizer', 'Sunscreen SPF 50+ PA++++'],
  pm: ['Cleanse', 'Moisturizer']
};

/* ---------------- 2026-12-09 한국어판에만 있던 항목의 영어 번역 ----------------
   영어판이 만들어진 뒤(12/09 15:07) 한국어판에 더해진 접촉성 피부염 4 · 모낭염 3 ·
   결절·낭종 1, 고민 질문 2개(q2cd·q2fo), 복합 전략 1개, 기록 상태 4개를 같은 자리에 넣습니다. */

FLOW.steps.q1.groups.splice(1, 0, { id: 'rash', label: 'Rash & follicle trouble' });

FLOW.steps.q1.options.splice(3, 0,
  { id: 'contactderm', label: 'Only where something touched is red and stinging', short: 'Contact dermatitis', icon: 'blush', thumb: 'cd', group: 'rash', next: 'q2cd' },
  { id: 'follic', label: 'Small bumps keep coming back at each follicle', short: 'Folliculitis', icon: 'dots', thumb: 'foll', group: 'rash', next: 'q2fo' });

FLOW.steps.q2a.options.splice(3, 0,
  { id: 'nodule', label: 'Hard, painful nodule or cyst', short: 'Nodule · cyst', icon: 'bump', thumb: 'nodule', hint: 'Swollen and slow to settle', result: 'nodule' });

FLOW.steps.q2cd = {
  "q": "Where is the redness, and what touched it?",
  "sub": "A sharp edge with itching or stinging points more to contact dermatitis.",
  "options": [
    {
      "id": "face",
      "label": "My face went red after a new product, fragrance or mask",
      "short": "Skincare contact",
      "icon": "blush",
      "thumb": "cd-face",
      "hint": "Edged rash on cheeks or chin",
      "result": "cd-face"
    },
    {
      "id": "metal",
      "label": "Only where metal, a watch or a band touches is red",
      "short": "Metal contact",
      "icon": "ring",
      "thumb": "cd-metal",
      "hint": "A band on ears, wrist or waist",
      "result": "cd-metal"
    },
    {
      "id": "hand",
      "label": "Detergent, soap and water leave my hands cracked",
      "short": "Hands & detergent",
      "icon": "dry",
      "thumb": "cd-hand",
      "hint": "Back of hands, between fingers",
      "result": "cd-hand"
    },
    {
      "id": "blister",
      "label": "Blisters or oozing, or swelling around the eyes",
      "short": "Blisters · swelling",
      "icon": "alert",
      "thumb": "cd-blister",
      "tone": "alert",
      "hint": "A doctor today comes first",
      "result": "cd-urgent"
    }
  ]
};

FLOW.steps.q2fo = {
  "q": "Where do the small bumps keep coming back?",
  "sub": "One per follicle, about the same size, and usually itchy.",
  "options": [
    {
      "id": "shave",
      "label": "Shaving or waxing brings them out on chin, neck or legs",
      "short": "Shaving",
      "icon": "bump",
      "thumb": "foll-shave",
      "hint": "2–3 days after shaving",
      "result": "foll-shave"
    },
    {
      "id": "body",
      "label": "Sweat and friction bring them back on back, chest or bottom",
      "short": "Back & chest",
      "icon": "dots",
      "thumb": "foll-body",
      "hint": "After exercise or damp clothes",
      "result": "foll-body"
    },
    {
      "id": "boil",
      "label": "One spot swells large and fills with pus",
      "short": "Large boil",
      "icon": "alert",
      "thumb": "foll-boil",
      "tone": "alert",
      "hint": "See a doctor within 2–3 days",
      "result": "foll-boil"
    }
  ]
};

RESULTS.push.apply(RESULTS, [
  {
    "id": "cd-face",
    "name": "Contact dermatitis · skincare",
    "short": "Contact dermatitis",
    "badge": "Stop + soothe",
    "status": "worse",
    "cat": "itch",
    "act": "soothing",
    "shopIds": [
      "panthenol",
      "madecassoside"
    ],
    "ing": "Panthenol + madecassoside",
    "ingNote": "Panthenol and madecassoside calm the redness and sting",
    "prod": "Cica moisturizing cream",
    "dose": "Twice a day · thin layer",
    "how": [
      "Stop the new product, fragrance or mask right away",
      "Wash with lukewarm water, then a calming cream within 3 minutes"
    ],
    "bans": [
      "Suspect product + still using it",
      "Fragrance or essential oil products"
    ],
    "tip": "Cutting out the trigger is half the fix. If it spreads or starts to ooze, do not put on a steroid cream on your own — see a dermatologist first.",
    "am": [
      "Lukewarm water cleanse"
    ],
    "pm": [
      "Calming cream"
    ],
    "cmp": {
      "head": "How it differs from acne",
      "rows": [
        {
          "k": "Edge",
          "v": "Spreads wide with a clear border"
        },
        {
          "k": "Feel",
          "v": "Itchy, stinging, hot"
        },
        {
          "k": "Start",
          "v": "After a new product or a mask"
        },
        {
          "k": "Centre",
          "v": "Flat red patch, no follicle or pus"
        }
      ]
    }
  },
  {
    "id": "cd-metal",
    "name": "Contact dermatitis · metal",
    "short": "Metal contact",
    "badge": "Stop + soothe",
    "status": "worse",
    "cat": "itch",
    "act": "barrier",
    "shopIds": [
      "panthenol",
      "vaseline"
    ],
    "ing": "Panthenol + a vaseline seal",
    "ingNote": "A petrolatum seal keeps sweat and friction out; panthenol calms the patch",
    "prod": "Panthenol balm + vaseline",
    "dose": "Twice a day",
    "how": [
      "Take off the watch, belt or jewellery right away",
      "Wipe the sweat off and apply a thin layer only there"
    ],
    "bans": [
      "Same metal + wearing it again",
      "Rubbing or exfoliating"
    ],
    "tip": "Nickel and cobalt get more irritating with sweat. If it is still there after two weeks, ask a dermatologist about patch testing.",
    "am": [],
    "pm": [
      "Panthenol balm"
    ],
    "cmp": {
      "head": "How it differs from acne",
      "rows": [
        {
          "k": "Shape",
          "v": "A band or circle in the shape of the object"
        },
        {
          "k": "Place",
          "v": "Ears, wrist, waist — wherever it touches"
        },
        {
          "k": "Feel",
          "v": "Itchy and stinging"
        },
        {
          "k": "Cause",
          "v": "Contact with metal, rubber or fragrance"
        }
      ]
    }
  },
  {
    "id": "cd-hand",
    "name": "Contact dermatitis · hands",
    "short": "Hand contact",
    "badge": "Stop + soothe",
    "status": "worse",
    "cat": "itch",
    "act": "barrier",
    "shopIds": [
      "panthenol",
      "ceramide"
    ],
    "ing": "Panthenol + ceramides",
    "ingNote": "Panthenol calms, ceramides refill the hand barrier that washing strips",
    "prod": "Fragrance-free hand cream",
    "dose": "3–5 times a day",
    "how": [
      "Wash dishes and laundry in rubber gloves with a cotton lining",
      "Put cream on within 3 minutes of washing your hands"
    ],
    "bans": [
      "Hot water + detergent together",
      "Repeated alcohol sanitiser"
    ],
    "tip": "Hands keep meeting water and detergent, so they heal slowly. If they are still cracked and sore after two weeks, see a dermatologist.",
    "am": [
      "Fragrance-free hand cream"
    ],
    "pm": [
      "Hand cream + gloves"
    ],
    "cmp": {
      "head": "How it differs from acne",
      "rows": [
        {
          "k": "Place",
          "v": "Back of hands and between fingers first"
        },
        {
          "k": "Shape",
          "v": "Red, cracked and flaking"
        },
        {
          "k": "Feel",
          "v": "Stinging and raw"
        },
        {
          "k": "Cause",
          "v": "Detergent, soap, water, gloves"
        }
      ]
    }
  },
  {
    "id": "cd-urgent",
    "name": "Contact dermatitis · blisters",
    "short": "Blisters · swelling",
    "badge": "See a doctor today",
    "status": "alert",
    "tone": "alert",
    "cat": "itch",
    "act": "none",
    "shopIds": [],
    "ing": "A doctor comes before any ingredient today",
    "ingNote": "Blisters, oozing or swelling near the eyes needs care today",
    "prod": "Dermatology visit",
    "dose": "Today",
    "how": [
      "Rinse with lukewarm water and put nothing on",
      "Take the product with you to the appointment"
    ],
    "bans": [
      "Putting on any ointment on your own",
      "Hot water or a sauna"
    ],
    "tip": "If lips or eyes swell or breathing gets hard, call emergency services right away. Do not put a steroid cream on oozing skin on your own.",
    "am": [
      "Rinse the ointment off"
    ],
    "pm": [
      "Dermatology visit"
    ]
  },
  {
    "id": "foll-shave",
    "name": "Folliculitis · shaving",
    "short": "Shaving folliculitis",
    "badge": "Stop the irritation",
    "status": "sensitive",
    "cat": "acne",
    "act": "soothing",
    "shopIds": [
      "niacinamide",
      "panthenol",
      "shave-gel"
    ],
    "ing": "Niacinamide + panthenol",
    "ingNote": "Niacinamide calms redness, panthenol eases the irritation",
    "prod": "Calming gel + fragrance-free moisturiser",
    "dose": "Twice a day",
    "altOintHead": "If it turns bacterial · short course",
    "altOint": [
      {
        "same": "Mupirocin 2% — Rx only in the US · 10 days max",
        "names": [
          "Mupirocin 2% (Bactroban)"
        ]
      }
    ],
    "altOintNote": "Only when each follicle fills with yellow pus or the redness spreads: a thin layer 2–3 times a day for no more than 10 days. Prescription-only in the US — ask a pharmacist or doctor.",
    "how": [
      "Take 3–5 days off shaving and waxing",
      "When you restart, one pass in one direction only"
    ],
    "bans": [
      "Waxing or plucking + right now",
      "Shaving + exfoliating on the same day"
    ],
    "tip": "If a post-shave bump fills with pus, check with a pharmacist or doctor and use mupirocin (prescription-only in the US) as a short course — 10 days at most. If it keeps growing or spreads past three days, see a dermatologist.",
    "am": [],
    "pm": [
      "Calming gel"
    ],
    "cmp": {
      "head": "How it differs from acne",
      "rows": [
        {
          "k": "Spread",
          "v": "One even bump per follicle"
        },
        {
          "k": "Centre",
          "v": "A hair runs through the middle"
        },
        {
          "k": "Feel",
          "v": "Itchy and stinging"
        },
        {
          "k": "Worse with",
          "v": "Shaving, friction, sweat"
        }
      ]
    }
  },
  {
    "id": "foll-body",
    "name": "Folliculitis · back & chest",
    "short": "Body folliculitis",
    "badge": "Stop the irritation",
    "status": "sensitive",
    "cat": "acne",
    "act": "niacinamide",
    "shopIds": [
      "body-wash",
      "niacinamide",
      "body-mist"
    ],
    "ing": "pH-balanced body wash + niacinamide",
    "ingNote": "A low-pH wash cleans gently, niacinamide presses the redness down",
    "prod": "pH-balanced body wash",
    "dose": "Once a day",
    "altOintHead": "If it turns bacterial · short course",
    "altOint": [
      {
        "same": "Mupirocin 2% — Rx only in the US · 10 days max",
        "names": [
          "Mupirocin 2% (Bactroban)"
        ]
      }
    ],
    "altOintNote": "Only when each follicle has a yellow pus head: a thin layer 2–3 times a day for no more than 10 days. Do not spread it over a wide area like the back — see a doctor instead. Prescription-only in the US.",
    "how": [
      "Shower within 30 minutes of exercise",
      "Wear breathable clothes, skip anything tight"
    ],
    "bans": [
      "Scrubbing towels or harsh scrubs",
      "Rich lotion on back and chest"
    ],
    "tip": "When sweat and friction are the cause, changing how you wash can be enough. If it keeps coming back after two weeks, ask a dermatologist.",
    "am": [],
    "pm": [
      "pH-balanced body wash"
    ],
    "cmp": {
      "head": "How it differs from acne",
      "rows": [
        {
          "k": "Spread",
          "v": "Several on back and chest, all the same size"
        },
        {
          "k": "Centre",
          "v": "A pus head at each follicle"
        },
        {
          "k": "Feel",
          "v": "Itchy and stinging"
        },
        {
          "k": "Worse with",
          "v": "Sweat, damp clothes, friction"
        }
      ]
    }
  },
  {
    "id": "foll-boil",
    "name": "Folliculitis · large boil",
    "short": "Large boil",
    "badge": "Doctor recommended",
    "status": "alert",
    "cat": "acne",
    "act": "none",
    "shopIds": [],
    "ing": "Squeezing will not fix this",
    "ingNote": "A large boil may need a prescription — squeezing will not fix it",
    "prod": "Dermatology or clinic visit",
    "dose": "Within 2–3 days",
    "how": [
      "Leave it alone and cover it with dry gauze",
      "A fever or spreading heat means going in today"
    ],
    "bans": [
      "Squeezing it by hand",
      "Repeated hot compresses"
    ],
    "tip": "A large boil (furuncle) may need antibiotics. Squeezing can spread the bacteria, so keep your hands off it.",
    "am": [],
    "pm": [
      "Book an appointment"
    ]
  },
  {
    "id": "nodule",
    "name": "Hard nodule or cystic acne",
    "short": "Nodule · cyst",
    "badge": "Doctor recommended",
    "status": "worse",
    "cat": "acne",
    "act": "soothing",
    "acts": [
      "soothing",
      "barrier"
    ],
    "shopIds": [
      "madecassoside",
      "panthenol"
    ],
    "ing": "Cica + panthenol calming cream",
    "ingNote": "Cica and panthenol only calm — a deep nodule needs a doctor",
    "prod": "Calming cream (until your appointment)",
    "dose": "Twice a day",
    "how": [
      "Leave it alone and do not press it",
      "A cold pack for 5 minutes eases pain and heat"
    ],
    "bans": [
      "Squeezing or extracting by hand",
      "Strong acids or retinol + right now"
    ],
    "tip": "Hard, painful nodules and cysts scar easily and may need an injection or incision. See a dermatologist.",
    "am": [],
    "pm": [
      "Calming cream"
    ]
  }
]);

var EN_HOME_EXTRA = {
  "cd-face": [
    "Take out one new product at a time to find the cause",
    "Wash without rubbing, in lukewarm water",
    "Buy no new skincare for two weeks"
  ],
  "cd-hand": [
    "Wear rubber gloves for dishes and laundry",
    "Cream your hands within 3 minutes of washing",
    "Swap harsh dish soap for a gentle one"
  ],
  "cd-metal": [
    "Leave the watch, belt and jewellery off for now",
    "Wipe sweat off and dry the area right away",
    "Do not wear the same metal again yet"
  ],
  "cd-urgent": [
    "Rinse the ointment off and put nothing on",
    "Bring the suspect product in a bag to the appointment",
    "See a dermatologist today"
  ],
  "foll-body": [
    "Wash within 30 minutes of exercise",
    "Change out of sweat-damp clothes right away",
    "Wash with your hands, not a scrubbing towel"
  ],
  "foll-boil": [
    "Leave it alone and cover it with dry gauze",
    "A fever or spreading heat means going in today",
    "Keep any compress lukewarm and short"
  ],
  "foll-shave": [
    "Take 3–5 days off shaving and waxing",
    "Use a fresh razor every time",
    "No alcohol or fragrance after shaving"
  ],
  "nodule": [
    "Do not squeeze or extract it",
    "Cold packs for 5 minutes at a time only",
    "Tell your doctor which ointment you used"
  ]
};
Object.keys(EN_HOME_EXTRA).forEach(function (id) { HOME[id] = EN_HOME_EXTRA[id]; });

/* 복합 전략은 위에서부터 먼저 맞는 규칙이 이깁니다 — 한국어판과 같은 자리(contact-stop 뒤)에 넣습니다. */
var _mixAt = 0;
for (var _mi = 0; _mi < MIX_RULES.length; _mi++) { if (MIX_RULES[_mi].id === 'contact-stop') _mixAt = _mi + 1; }
var EN_FOLL_RULE = {
  "id": "follicle-hands-off",
  "title": "With folliculitis, take friction and irritation out first",
  "body": [
    "Stop shaving, waxing and scrubs, and dry the skin right after washing.",
    "Use an antibiotic ointment only briefly, as a pharmacy or a doctor directs."
  ],
  "short": "Stop shaving and scrubs, dry right after washing"
};
EN_FOLL_RULE.test = function (c) { return c.hasRes('foll-shave') || c.hasRes('foll-body') || c.hasRes('foll-boil'); };
MIX_RULES.splice(_mixAt, 0, EN_FOLL_RULE);

/* 기록 상태 칩은 한국어판과 같은 순서로 — 결절은 세 번째, 접촉성·모낭염은 itch-follicle 뒤에. */
LOG_STATES.splice(3, 0, 'nodule');
LOG_STATES.splice(LOG_STATES.indexOf('itch-follicle') + 1, 0, 'cd-face', 'foll-shave', 'foll-body');


/* ---------------- 2026-12-12 안전·일관성 개선 — 한국어판에 더한 갈래의 영어 ----------------
   흉터·자국 케어 묶음, 땀띠 가려움, 볼록한 흉터, 등드름 말라세지아 갈래를 한국어판과 같은 자리에 넣습니다. */

FLOW.steps.q1.groups.splice((function () {
  for (var i = 0; i < FLOW.steps.q1.groups.length; i++) if (FLOW.steps.q1.groups[i].id === 'rash') return i + 1;
  return 0;
})(), 0, { id: 'scar', label: 'Scars & marks care' });

FLOW.steps.q1.options.push({ id: 'scar-raised', label: 'A mark still red or raised after more than a week', short: 'Raised scar', icon: 'line', group: 'scar', hint: 'Scar after a week', result: 'scar-raised' });
FLOW.steps.q1.options.push({ id: 'scar-pitted', label: 'Pitted or indented scars after acne (ice-pick, boxcar)', short: 'Pitted scars', icon: 'pores', group: 'scar', hint: 'Indented acne scars', result: 'scar-pitted' });

(function () {
  var cats = FLOW.steps.q1.categories, i, k;
  for (i = 0; i < cats.length; i++) {
    if (cats[i].id !== 'skin' || !cats[i].groups) continue;
    for (k = 0; k < cats[i].groups.length; k++) {
      if (cats[i].groups[k] === 'rash') { cats[i].groups.splice(k + 1, 0, 'scar'); break; }
    }
  }
})();

FLOW.steps.q2h.options.push({ id: 'heatrash', label: 'Itchy and stinging after sweat or heat', short: 'Heat-rash itch', icon: 'heat', hint: 'Heat rash itch', result: 'itch-heat' });

(function () {
  var o = FLOW.steps.q1.options, i;
  for (i = 0; i < o.length; i++) {
    if (o[i].id !== 'body-bacne') continue;
    o[i].next = 'q2bb';
    delete o[i].result;
  }
})();

FLOW.steps.q2bb = {
  q: 'What does the bacne look like?',
  sub: 'Itchy and all the same size, or red and sore with pus?',
  options: [
    { id: 'malassezia', label: 'Itchy, all the same size, back after sweating', short: 'Itchy bacne', icon: 'itch', hint: 'Possible Malassezia', result: 'body-bacne-malassezia' },
    { id: 'inflamed', label: 'Red, sore and filled with pus', short: 'Pus-filled bacne', icon: 'pus', hint: 'Bacterial inflammation', result: 'body-bacne' }
  ]
};

RESULTS.push(
  {
    id: 'itch-heat', name: 'Itchy, stinging from sweat and heat', short: 'Heat-rash itch', badge: 'OTC active', status: 'sensitive', cat: 'itch',
    flag: 'Spreading redness, swelling, blisters or a fever of 38°C (100.4°F): apply nothing and get seen today.',
    act: 'soothing',
    oint: 'calamine',
    shopIds: [],
    ing: 'Calamine + zinc oxide',
    ingNote: "Zinc oxide dries the weepy itch; calamine cools it",
    prod: 'Calamine lotion', dose: 'A few times a day · thin',
    how: ['A thin layer on the hot, itchy area', 'If it is unchanged after 5–6 days, get seen'],
    bans: ['Face or near the eyes', 'Layering with a steroid ointment'],
    tip: 'Keep it off the face. If a doctor gave you a steroid cream, do not layer the two — use one only.',
    am: ['Calamine on the heat rash (thin)'], pm: []
  },
  {
    id: 'scar-raised', name: 'Red or raised scar older than a week', short: 'Raised scar', badge: 'Scar care', status: 'sensitive', cat: 'scar',
    act: 'scar', acts: ['scar', 'barrier'],
    shopIds: ['siliconegel', 'ceramide'],
    shopHead: 'Silicone scar gel + ceramide cream',
    ing: 'Silicone scar gel + ceramide moisturizer',
    ingNote: "A silicone film holds water in and flattens raised scars; ceramide keeps the skin around the scar calm and moist",
    prod: 'ScarAway Silicone Scar Gel + a ceramide cream', dose: 'Silicone 12+ hours a day · ceramide twice a day',
    how: ['Cover the closed scar thinly with silicone for 8–12 weeks', 'Moisturize the skin around it with ceramide twice a day', 'If it reddens or grows, get seen first'],
    bans: ['Open or infected wounds', 'Picking or rubbing it'],
    tip: 'If a scar is still red, raised or spreading after a week it may be hypertrophic or a keloid — a dermatologist comes first. Start silicone once the skin is closed and keep it on 12+ hours a day for 8–12 weeks.',
    am: ['Ceramide cream around the scar'], pm: ['Silicone gel on the scar (thin)']
  },
  {
    id: 'body-bacne-malassezia', name: 'Bacne · possible Malassezia', short: 'Itchy bacne', badge: 'OTC wash', status: 'sensitive', cat: 'body',
    act: 'soothing',
    shopIds: [],
    ing: 'Ketoconazole 1% (Nizoral A-D)',
    ingNote: "Cuts the Malassezia yeast behind itchy, uniform back bumps",
    prod: 'Nizoral A-D wash', prodK: 'OTC wash', dose: 'Twice a week · 3–5 min',
    how: ['Lather on the back and chest, leave 3–5 min', 'Alternate with your normal body wash, twice a week'],
    bans: ['Face or hair', 'Every day'],
    tip: 'Itchy, same-sized bumps that return after sweating can be Malassezia (a yeast). If it is unchanged after 2–4 weeks, see a dermatologist.',
    am: [], pm: ['Nizoral A-D wash (twice a week · 3–5 min)']
  }
);

(function () {
  var add = {
    'underarm-dark': 'Pharmacy approach — niacinamide twice a day; if it stings, mix a small amount of azelaic acid cream into body lotion · give it at least 6 weeks before judging · closed skin only · not in pregnancy, breastfeeding or under 12',
    'body-elbows': 'Pharmacy approach — urea cream + a small amount of azelaic acid cream, reassess after 6 weeks · closed skin only · not in pregnancy, breastfeeding or under 12'
  };
  for (var i = 0; i < RESULTS.length; i++) if (add[RESULTS[i].id]) RESULTS[i].caution = add[RESULTS[i].id];
})();

/* 2026-12-28 EN only — pitted (indented) acne scars: adapalene 0.1% is the OTC retinoid step;
   a cream only softens texture, so deep pits are pointed to a dermatologist. */
RESULTS.push(
  {
    id: 'scar-pitted', name: 'Pitted or indented acne scars', short: 'Pitted scars', badge: 'Texture care', status: 'sensitive', cat: 'scar',
    act: 'bakuchiol', acts: ['bakuchiol'],
    shopIds: ['adapalene', 'sun-cream'],
    shopHead: 'Adapalene gel + sunscreen',
    ing: 'Adapalene 0.1% (OTC retinoid) + sunscreen',
    ingNote: "Adapalene speeds up turnover and softens texture a little; sunscreen and not picking stop new scars — a cream cannot fill a deep pit",
    prod: 'Differin Gel 0.1% (adapalene)', dose: 'Night · 2–3 times a week to start',
    how: ['A thin layer over dry skin at night, 2–3 times a week to start', 'Moisturize first if it stings; sunscreen SPF 50+ every morning', 'Wait 8–12 weeks — deep pits need a dermatologist (laser, microneedling, subcision)'],
    bans: ['Squeezing or picking at acne', 'AHA or BHA on the same night', 'Use while pregnant or breastfeeding'],
    tip: 'A retinoid only softens the surface and helps prevent new scars. For ice-pick, boxcar or rolling scars, ask a dermatologist about laser, microneedling or subcision.',
    am: ['Sunscreen SPF 50+'], pm: ['Adapalene (thin)']
  }
);

EN_HOME_EXTRA['scar-pitted'] = [
  'Sunscreen every morning — UV makes scars darker',
  'Do not squeeze or pick at breakouts',
  'Ask a dermatologist about laser, microneedling or subcision for deep pits'
];
EN_HOME_EXTRA['scar-raised'] = [
  'Keep it covered with silicone 12+ hours a day',
  'Do not pick or rub the scar',
  'Red, raised and growing means a dermatologist first'
];
EN_HOME_EXTRA['itch-heat'] = [
  'Shower cool and change out of damp clothes',
  'Keep the rash dry and uncovered',
  'A fever or spreading redness means going in today'
];
EN_HOME_EXTRA['body-bacne-malassezia'] = [
  'Change out of sweaty clothes within 30 minutes',
  'Use the medicated wash twice a week, not daily',
  'If it is unchanged after 4 weeks, see a dermatologist'
];
Object.keys(EN_HOME_EXTRA).forEach(function (id) { HOME[id] = EN_HOME_EXTRA[id]; });

/* ===== 2026-12-16 Body 2nd/3rd category (concern → lotion / body wash) · Amazon links & comparisons (generated patch) ===== */
(function () {
  var QB = FLOW.steps;
  var Q1N = {"underarm":"q3underarm","cellulite":"q3cellulite","stretchred":"q3stretchred","stretchwhite":"q3stretchwhite","body-elbows":"q3elbows","body-dry":"q3dry","body-odor":"q3odor","body-ingrown":"q3ingrown"};
  var i, o;
  for (i = 0; i < QB.q1.options.length; i++) { o = QB.q1.options[i]; if (Q1N[o.id]) { o.next = Q1N[o.id]; delete o.result; } }
  var Q2N = {"q2p":{"rough":"q3kp","red":"q3kp"},"q2q":{"thick":"q3callus","crack":"q3callus"},"q2bb":{"malassezia":"q3bb","inflamed":"q3bb"}};
  Object.keys(Q2N).forEach(function (sid) { var st = QB[sid]; if (!st) return; for (var k = 0; k < st.options.length; k++) { var op = st.options[k]; if (Q2N[sid][op.id]) { op.next = Q2N[sid][op.id]; delete op.result; } } });
  var Q3 = {"q3kp":{"q":"Which type do you want to use?","sub":"Choose a lotion or cream to apply, or a body wash to rinse the bumps off.","options":[{"id":"lotion","label":"🧴 Body lotion · cream","short":"Lotion · cream","icon":"dry","map":{"to":{"rough":"body-kp-rough-lotion","red":"body-kp-red-lotion"},"from":"q2p"}},{"id":"wash","label":"🧼 Body wash · cleanser","short":"Body wash","icon":"foam","map":{"to":{"rough":"body-kp-rough-wash","red":"body-kp-red-wash"},"from":"q2p"}}]},"q3callus":{"q":"Which type do you want to use?","sub":"Choose a foot cream to seal in, or a foot wash or scrub to soften and rinse off.","options":[{"id":"lotion","label":"🧴 Foot cream · urea cream","short":"Foot cream","icon":"dry","map":{"to":{"thick":"body-callus-thick-lotion","crack":"body-heel-crack-lotion"},"from":"q2q"}},{"id":"wash","label":"🧼 Foot wash · scrub","short":"Foot wash","icon":"foam","map":{"to":{"thick":"body-callus-thick-wash","crack":"body-heel-crack-wash"},"from":"q2q"}}]},"q3bb":{"q":"Which type do you want to use?","sub":"Choose a lotion or mist to leave on, or a body wash to rinse off.","options":[{"id":"lotion","label":"🧴 Body lotion · mist","short":"Lotion · mist","icon":"dry","map":{"to":{"malassezia":"body-bacne-malassezia-lotion","inflamed":"body-bacne-lotion"},"from":"q2bb"}},{"id":"wash","label":"🧼 Body wash · cleanser","short":"Body wash","icon":"foam","map":{"to":{"malassezia":"body-bacne-malassezia-wash","inflamed":"body-bacne-wash"},"from":"q2bb"}}]},"q3underarm":{"q":"Which type do you want to use?","sub":"Choose a lotion to apply thinly on the folds, or a body wash to smooth the build-up.","options":[{"id":"lotion","label":"🧴 Body lotion · cream","short":"Lotion · cream","icon":"dry","result":"body-underarm-dark-lotion"},{"id":"wash","label":"🧼 Body wash · cleanser","short":"Body wash","icon":"foam","result":"body-underarm-dark-wash"}]},"q3cellulite":{"q":"Which type do you want to use?","sub":"Choose a lotion or oil to massage in, or a body wash to use in the shower.","options":[{"id":"lotion","label":"🧴 Body lotion · oil","short":"Lotion · oil","icon":"dry","result":"body-cellulite-lotion"},{"id":"wash","label":"🧼 Body wash · cleanser","short":"Body wash","icon":"foam","result":"body-cellulite-wash"}]},"q3stretchred":{"q":"Which type do you want to use?","sub":"Choose a lotion or cream to layer on, or a body wash to cleanse gently.","options":[{"id":"lotion","label":"🧴 Body lotion · cream","short":"Lotion · cream","icon":"dry","result":"body-stretch-red-lotion"},{"id":"wash","label":"🧼 Body wash · cleanser","short":"Body wash","icon":"foam","result":"body-stretch-red-wash"}]},"q3stretchwhite":{"q":"Which type do you want to use?","sub":"Choose a lotion or cream to layer thickly, or a body wash to cleanse.","options":[{"id":"lotion","label":"🧴 Body lotion · cream","short":"Lotion · cream","icon":"dry","result":"body-stretch-white-lotion"},{"id":"wash","label":"🧼 Body wash · cleanser","short":"Body wash","icon":"foam","result":"body-stretch-white-wash"}]},"q3elbows":{"q":"Which type do you want to use?","sub":"Choose a lotion or cream to soften the build-up, or a body wash to rinse it off.","options":[{"id":"lotion","label":"🧴 Body lotion · cream","short":"Lotion · cream","icon":"dry","result":"body-elbows-lotion"},{"id":"wash","label":"🧼 Body wash · cleanser","short":"Body wash","icon":"foam","result":"body-elbows-wash"}]},"q3dry":{"q":"Which type do you want to use?","sub":"Choose a lotion or cream to layer on, or a body wash to cleanse gently.","options":[{"id":"lotion","label":"🧴 Body lotion · cream","short":"Lotion · cream","icon":"dry","result":"body-dry-lotion"},{"id":"wash","label":"🧼 Body wash · cleanser","short":"Body wash","icon":"foam","result":"body-dry-wash"}]},"q3odor":{"q":"Which type do you want to use?","sub":"Choose a deodorant stick or roll-on, or a deodorizing body wash.","options":[{"id":"lotion","label":"🧴 Deodorant stick · roll-on","short":"Deodorant","icon":"dry","result":"body-odor-lotion"},{"id":"wash","label":"🧼 Deodorizing body wash","short":"Deo wash","icon":"foam","result":"body-odor-wash"}]},"q3ingrown":{"q":"Which type do you want to use?","sub":"Choose a soothing gel or lotion for the red bumps, or a body wash to cleanse.","options":[{"id":"lotion","label":"🧴 Soothing gel · lotion","short":"Soothing gel · lotion","icon":"dry","result":"body-ingrown-lotion"},{"id":"wash","label":"🧼 Body wash · cleanser","short":"Body wash","icon":"foam","result":"body-ingrown-wash"}]}};
  for (var k3 in Q3) QB[k3] = Q3[k3];
  var OLD = ["kp-rough","kp-red","callus-thick","heel-crack","body-bacne","body-bacne-malassezia","underarm-dark","cellulite","stretch-red","stretch-white","body-elbows","body-dry","body-odor","body-ingrown"];
  for (i = RESULTS.length - 1; i >= 0; i--) { if (OLD.indexOf(RESULTS[i].id) > -1) RESULTS.splice(i, 1); }
  OLD.forEach(function (id) { delete HOME[id]; });
  var NEWR = [{"id":"body-kp-rough-lotion","name":"Bumpy keratosis pilaris · lotion","short":"KP · lotion","badge":"Body exfoliation","status":"ok","cat":"body","act":"urea","acts":["urea","barrier"],"shopIds":["urea-lotion","lactic-body"],"shopHead":"Lotion & cream for KP — product picks","ing":"Urea 10% or 12% lactic acid lotion","ingNote":"Urea and lactic acid soften the keratin plugs while ceramides add moisture","prod":"10% urea or 12% lactic acid lotion","prodK":"Body lotion","dose":"Once or twice a day · after showering","how":["Spread over arms and legs within 3 minutes of showering","Keep 10% urea off the face","Start 12% lactic acid three or four times a week"],"bans":["Scrub mitts and coarse scrubs","Picking the bumps by hand"],"tip":"Keep 10% urea off your face — arms and legs only. On red areas, start with a fragrance-free moisturizer before any acid.","am":[],"pm":["Urea body lotion (3 min after showering)"]},{"id":"body-kp-rough-wash","name":"Bumpy keratosis pilaris · body wash","short":"KP · body wash","badge":"Body exfoliating wash","status":"ok","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-wash","bha"],"shopHead":"Body wash for KP — product picks","ing":"Salicylic acid (BHA) or AHA body wash","ingNote":"BHA clears the keratin and oil at the pore opening while AHA smooths the surface","prod":"BHA exfoliating body wash","prodK":"Body wash","dose":"Once a day · in the shower","how":["Lather on arms and legs, leave 1–2 minutes, then rinse","Avoid hot water and scrub mitts","Do not layer an acid lotion on the same area the same day"],"bans":["BHA wash on broken or red skin","Coarse scrubs every day"],"tip":"A wash that dissolves keratin works best left on for 1–2 minutes before rinsing. Switch to a fragrance-free wash if red areas sting.","am":[],"pm":["BHA body wash (leave 1–2 min)"]},{"id":"body-kp-red-lotion","name":"Keratosis pilaris with redness · lotion","short":"KP with redness · lotion","badge":"Gentle body exfoliation","status":"sensitive","cat":"body","act":"bodyacid","acts":["bodyacid","barrier"],"shopIds":["ceramide","oatmeal"],"shopHead":"Lotion & cream for KP with redness — product picks","ing":"Fragrance-free ceramide · oat lotion (PHA · lactic only if it does not sting)","ingNote":"PHA and lactic acid loosen flakes gently while ceramide and oat restore moisture","prod":"Fragrance-free ceramide or oat body lotion","prodK":"Body lotion","dose":"Once a day · at night","how":["Calm the red areas with a fragrance-free ceramide or oat lotion first","Add a gentle PHA or lactic acid lotion only if it does not sting — every other day to start","Use fragrance-free products only"],"bans":["High-strength urea on red areas","Scrub mitts and coarse scrubs"],"tip":"If redness is strong, calm and moisturize before exfoliating. See a doctor if stinging lasts more than three days.","am":[],"pm":["Fragrance-free ceramide · oat lotion (thin layer)"]},{"id":"body-kp-red-wash","name":"Keratosis pilaris with redness · body wash","short":"KP with redness · body wash","badge":"Gentle cleansing","status":"sensitive","cat":"body","act":"soothing","acts":["soothing","barrier"],"shopIds":["cleanser-dry"],"shopHead":"Body wash for KP with redness — product picks","ing":"Fragrance-free mild cleanser","ingNote":"A mild fragrance-free cleanser cleanses without stripping a red, fragile barrier","prod":"Fragrance-free mild cleanser","prodK":"Body wash","dose":"Once a day · lukewarm water","how":["Shower in lukewarm water for under 10 minutes","Pat dry and moisturize within 3 minutes","Add one new product every two weeks"],"bans":["High-strength urea or acid wash on red areas","Hot water and scrub mitts"],"tip":"On red, stinging days use a low-foam fragrance-free cleanser briefly and moisturize right away.","am":[],"pm":["Fragrance-free mild cleanser (brief)"]},{"id":"body-bacne-lotion","name":"Bacne on back and chest · lotion & mist","short":"Bacne · lotion","badge":"Body breakout care","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-mist"],"shopHead":"Bacne lotion & mist — product picks","ing":"Niacinamide · salicylic acid lotion or mist","ingNote":"Niacinamide and salicylic acid clear oil and buildup and calm redness","prod":"Bacne lotion or mist","prodK":"Body lotion","dose":"Once a day · after showering","how":["Apply a thin layer within 3 minutes of showering","Shower and change within 30 minutes of sweating","Switch to fragrance-free if menthol stings"],"bans":["Squeezing bacne or scrubbing with a towel","Staying in sweaty clothes"],"tip":"Bacne repeats with sweat, friction and shampoo or conditioner residue. Large, painful nodules need a dermatologist first.","am":[],"pm":["Bacne lotion or mist (after showering)"]},{"id":"body-bacne-wash","name":"Bacne on back and chest · body wash","short":"Bacne · body wash","badge":"Body breakout wash","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-wash","bha"],"shopHead":"Bacne body wash — product picks","ing":"Salicylic acid (BHA) or mild body wash","ingNote":"BHA clears oil and buildup while a low-pH formula keeps the skin comfortable","prod":"Salicylic acid (BHA) body wash","prodK":"Body wash","dose":"Once a day · in the shower","how":["Lather on back and chest, leave 1–2 minutes, then rinse","Shower and change within 30 minutes of sweating","Rinse out shampoo and conditioner residue last"],"bans":["Squeezing bacne or scrubbing with a towel","A scented or menthol wash every day"],"tip":"Bacne repeats with sweat, friction and shampoo or conditioner residue. Large, painful nodules need a dermatologist first.","am":[],"pm":["BHA body wash (1–2 min)"]},{"id":"body-bacne-malassezia-lotion","name":"Bacne · possible Malassezia · lotion","short":"Itchy bacne · lotion","badge":"Barrier moisturizer","status":"sensitive","cat":"body","act":"soothing","acts":["soothing","barrier"],"shopIds":["ceramide","oatmeal"],"shopHead":"Lotion for possible Malassezia bacne — product picks","ing":"Fragrance-free ceramide or oat lotion","ingNote":"A mild fragrance-free moisturizer protects the barrier — it does not replace antifungal treatment","prod":"Fragrance-free moisturizer","prodK":"Body lotion","dose":"Once or twice a day · after showering","how":["Use an OTC ketoconazole wash twice a week, with fragrance-free moisture between","Shower and change within 30 minutes of sweating","See a dermatologist if unchanged after 2–4 weeks"],"bans":["Strongly fragranced lotions and oils","Squeezing the bumps"],"tip":"Itchy, same-sized bumps that return after sweating can be Malassezia (a yeast). If unchanged after 2–4 weeks, see a dermatologist.","am":[],"pm":["Fragrance-free moisturizer (after showering)"]},{"id":"body-bacne-malassezia-wash","name":"Bacne · possible Malassezia · body wash","short":"Itchy bacne · wash","badge":"Antifungal adjunct","status":"sensitive","cat":"body","act":"soothing","acts":["soothing","bodybha"],"shopIds":["body-wash","tea-tree-shampoo"],"shopHead":"Wash for possible Malassezia bacne — product picks","ing":"Tea tree or salicylic acid wash (adjunct)","ingNote":"Tea tree and salicylic acid clear oil and buildup but do not replace antifungal treatment","prod":"Tea tree · salicylic acid wash","prodK":"Body wash","dose":"2–3 times a week · alternate with the medicated wash","how":["Use ketoconazole 1% wash twice a week, leave 3–5 minutes","On other days use a tea tree or salicylic acid wash","See a dermatologist if unchanged after 2–4 weeks"],"bans":["Using ketoconazole every day","Using it on the face or hair"],"tip":"Itchy, same-sized bumps that return after sweating can be Malassezia (a yeast). If unchanged after 2–4 weeks, see a dermatologist.","am":[],"pm":["Ketoconazole wash (twice a week · 3–5 min)"]},{"id":"body-callus-thick-lotion","name":"Thick callus on the soles · foot cream","short":"Callus · foot cream","badge":"Foot care","status":"ok","cat":"body","act":"urea","acts":["urea"],"shopIds":["urea-foot","urea-foot-nella","vaseline"],"shopHead":"Foot cream for thick callus — product picks","ing":"Urea 10% foot cream","ingNote":"Urea softens thick keratin to thin it and prevent cracking","prod":"Urea 10% foot cream","prodK":"Foot cream","dose":"Once or twice a day","how":["Soak 5 minutes in warm water, then apply while damp","Cotton socks over the cream overnight","File gently once a week only"],"bans":["Cutting dry feet with a blade","Daily filing with an aggressive buffer"],"tip":"With diabetes, do not shave calluses yourself — get them looked at.","am":[],"pm":["Urea foot cream + cotton socks"]},{"id":"body-callus-thick-wash","name":"Thick callus on the soles · foot wash","short":"Callus · foot wash","badge":"Foot exfoliating wash","status":"ok","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-wash","cleanser-dry"],"shopHead":"Foot wash & scrub for thick callus — product picks","ing":"Lactic · glycolic · salicylic foot wash","ingNote":"AHA and BHA soften hard keratin to rinse away; keep grainy scrubs to once or twice a week","prod":"AHA · BHA foot wash","prodK":"Foot wash","dose":"2–3 times a week · in the shower","how":["Soak feet for 3 minutes, then wash","Use grainy scrub only once or twice a week, gently","Follow with a thick urea foot cream"],"bans":["Cutting dry feet with a blade","Scrubbing cracked, broken skin"],"tip":"With diabetes, do not shave calluses yourself — get them looked at. Do not scrub cracked skin.","am":[],"pm":["AHA · BHA foot wash (2–3 times a week)"]},{"id":"body-heel-crack-lotion","name":"Cracked heels · foot cream","short":"Cracked heels · cream","badge":"Foot moisture","status":"sensitive","cat":"body","act":"occlusive","acts":["occlusive","urea"],"shopIds":["urea-foot","vaseline","urea-foot-nella"],"shopHead":"Foot cream for cracked heels — product picks","ing":"Urea foot cream + petrolatum","ingNote":"Urea loosens the keratin and petrolatum seals in water to stop cracking","prod":"Urea foot cream + petrolatum","prodK":"Foot cream","dose":"Twice a day","how":["After soaking, apply a thick layer of cream, then petrolatum on top","Cotton socks for 30 minutes","Do not pull apart the cracks"],"bans":["Pulling apart the cracks","Cutting dry feet with a blade"],"tip":"If a crack is deep, bleeds or will not heal, see a doctor.","am":[],"pm":["Urea cream + petrolatum on top"]},{"id":"body-heel-crack-wash","name":"Cracked heels · body wash","short":"Cracked heels · wash","badge":"Gentle foot cleansing","status":"sensitive","cat":"body","act":"soothing","acts":["soothing","barrier"],"shopIds":["cleanser-dry"],"shopHead":"Body wash for cracked heels — product picks","ing":"Fragrance-free mild cleanser","ingNote":"Skip scrubs and cleanse with a fragrance-free mild cleanser instead","prod":"Fragrance-free mild cleanser","prodK":"Body wash","dose":"Once a day · lukewarm water","how":["Shower in lukewarm water for under 10 minutes","Pat dry and apply urea cream within 3 minutes","No scrubs or buffers on cracked skin"],"bans":["Hot water and scrub mitts","Scrubs or buffers on cracked skin"],"tip":"If a crack is deep, bleeds or will not heal, see a doctor.","am":[],"pm":["Fragrance-free mild cleanser (brief)"]},{"id":"body-underarm-dark-lotion","name":"Underarm & inner-thigh darkening · lotion","short":"Fold darkening · lotion","badge":"Body tone care","status":"sensitive","cat":"body","act":"niacinamide","acts":["niacinamide","aha"],"shopIds":["tranexamic-body","tranexamic"],"shopHead":"Lotion for fold darkening — product picks","ing":"Tranexamic acid · niacinamide lotion","ingNote":"Tranexamic acid and niacinamide block pigment while gentle acid smooths the surface","prod":"Tranexamic acid · niacinamide lotion","prodK":"Body lotion","dose":"Once a day · at night","how":["Apply thinly on clean, fully dry folds","If it stings, moisturize only","Wait 3–5 days after hair removal and use gentle methods"],"bans":["High-strength acids or retinol on folds","Strongly fragranced deodorant and coarse scrubs"],"tip":"Keep high-strength acids and retinol off the folds. Itchy, scaly skin can be a fungal infection — see a doctor first.","am":[],"pm":["Tranexamic acid · niacinamide lotion (thin layer)"]},{"id":"body-underarm-dark-wash","name":"Underarm & inner-thigh darkening · body wash","short":"Fold darkening · wash","badge":"Body tone cleansing","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-wash"],"shopHead":"Body wash for fold darkening — product picks","ing":"Salicylic acid 0.5% low-pH wash","ingNote":"Salicylic acid gently smooths thick build-up so pigment is less likely to collect","prod":"Salicylic acid low-pH wash","prodK":"Body wash","dose":"Once a day · in the shower","how":["Lather on the folds for 30 seconds only, then rinse","Dry completely after washing","Wear loose clothes with less friction"],"bans":["Coarse scrubs and razor blades","Covering up with strongly fragranced deodorant"],"tip":"Keep high-strength acids and retinol off the folds. Itchy, scaly skin can be a fungal infection — see a doctor first.","am":[],"pm":["Salicylic acid low-pH wash (30 sec on folds)"]},{"id":"body-cellulite-lotion","name":"Cellulite · lotion & oil","short":"Cellulite · lotion","badge":"Body texture care","status":"ok","cat":"body","act":"caffeine","acts":["caffeine"],"shopIds":["caffeine-body","bio-oil"],"shopHead":"Lotion & oil for cellulite — product picks","ing":"Caffeine · niacinamide lotion + massage oil","ingNote":"Caffeine briefly eases puffiness and dimpling; moisture and massage are the support","prod":"Caffeine body lotion + massage oil","prodK":"Body lotion","dose":"Once or twice a day · 3-minute massage","how":["Massage thighs and bottom upward for 3 minutes after showering","Do strength training and weight control together","Do not rely on cream alone"],"bans":["Relying on cream alone and skipping exercise and diet","Aggressive suction or rough massage"],"tip":"Cream does not remove cellulite completely. Moisture and massage may smooth the look a little. Pain or one-sided hard swelling needs a doctor.","am":[],"pm":["Caffeine lotion + 3-minute massage"]},{"id":"body-cellulite-wash","name":"Cellulite · body wash","short":"Cellulite · wash","badge":"Body texture wash","status":"ok","cat":"body","act":"caffeine","acts":["caffeine","bodybha"],"shopIds":["body-wash"],"shopHead":"Body wash for cellulite — product picks","ing":"Caffeine · salicylic acid wash","ingNote":"A caffeine and salicylic acid wash lets you massage while cleansing and smooths build-up","prod":"Caffeine · salicylic acid body wash","prodK":"Body wash","dose":"Once a day · in the shower","how":["Massage thighs and bottom upward while washing","Follow with a 3-minute moisturizing massage","Do strength training and weight control together"],"bans":["Relying on wash alone and skipping exercise and diet","Aggressive suction or rough massage"],"tip":"A wash does not remove cellulite completely. Moisture and massage may smooth the look a little. Pain or one-sided hard swelling needs a doctor.","am":[],"pm":["Caffeine wash + massage"]},{"id":"body-elbows-lotion","name":"Elbows & knees · pigmentation and buildup · lotion","short":"Elbows & knees · lotion","badge":"Body pigment & buildup","status":"sensitive","cat":"body","act":"bodyacid","acts":["bodyacid"],"shopIds":["urea-lotion","lactic-body"],"shopHead":"Lotion for elbows & knees — product picks","ing":"Urea 10% or lactic acid lotion","ingNote":"Urea softens thick buildup and lactic acid slowly fades the colour","prod":"Urea 10% body lotion","prodK":"Body lotion","dose":"Once or twice a day · after showering","how":["Apply thickly to elbows and knees within 3 minutes of showering","Rub gently once a week only","Use fragrance-free products"],"bans":["Coarse scrub or blade on dry elbows","Picking or scratching the buildup"],"tip":"Colour fades slowly only when buildup is cleared and moisture is kept. Face brightening products can sting on the body.","am":[],"pm":["Urea body lotion (thick on elbows and knees)"]},{"id":"body-elbows-wash","name":"Elbows & knees · pigmentation and buildup · body wash","short":"Elbows & knees · wash","badge":"Body exfoliating wash","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-wash","bha"],"shopHead":"Body wash for elbows & knees — product picks","ing":"Salicylic acid (BHA) body wash","ingNote":"BHA dissolves thick buildup so pigment collects less; rub less","prod":"BHA exfoliating body wash","prodK":"Body wash","dose":"Once a day · in the shower","how":["Lather on elbows and knees, leave 1–2 minutes, then rinse","Rub gently once a week only","Moisturize within 3 minutes of rinsing"],"bans":["Coarse scrub or blade on dry elbows","Picking at the buildup"],"tip":"Colour fades slowly only when buildup is cleared and moisture is kept. Face brightening products can sting on the body.","am":[],"pm":["BHA body wash (elbows & knees, 1–2 min)"]},{"id":"body-dry-lotion","name":"Dry body skin · lotion","short":"Dry body · lotion","badge":"Intensive moisture","status":"sensitive","cat":"body","act":"barrier","acts":["barrier"],"shopIds":["oatmeal","ceramide","shea-butter"],"shopHead":"Lotion for dry body — product picks","ing":"① Oat (soothe) → ② Ceramide (barrier) → ③ Shea butter (seal)","ingNote":"Use oat for mild tightness and itch, ceramide for daily barrier repair, and shea butter last on cracked, scaly skin","prod":"Step-by-step fragrance-free body moisturizer","prodK":"Body lotion","dose":"Twice a day · within 3 min","how":["Step 1 · Oat (mild dryness & itch): soothe tightness right after showering","Step 2 · Ceramide (daily barrier): rebuild damaged skin and flaking within 3 minutes","Step 3 · Shea butter (severe cracked skin): seal shins and rough patches last","Pat dry lightly and choose fragrance-free formulas only"],"bans":["Hot water, scrub mitts and coarse scrubs","Strongly fragranced lotion and alcohol toner"],"tip":"Yearly winter snake skin and severe itch can be ichthyosis or dry skin disease — see a dermatologist.","am":[],"pm":["Rich body cream (3 min after showering)"]},{"id":"body-dry-wash","name":"Dry body skin · body wash","short":"Dry body · wash","badge":"Gentle cleansing","status":"sensitive","cat":"body","act":"barrier","acts":["barrier"],"shopIds":["cleanser-dry"],"shopHead":"Body wash for dry body — product picks","ing":"Fragrance-free low-pH cleanser — gel for mild dryness, non-foaming cream for severe dryness","ingNote":"Use a fragrance-free low-pH gel for mild dryness, or switch to a non-foaming cream cleanser if skin stings and flakes right after washing","prod":"Fragrance-free cleanser by dryness level","prodK":"Body wash","dose":"Once a day · lukewarm water","how":["Mild dryness: wash with a fragrance-free low-pH gel under 10 minutes","Severe dryness: switch to a non-foaming cream cleanser using hands only","Pat dry lightly and apply lotion or cream within 3 minutes"],"bans":["Hot water, scrub mitts and coarse scrubs","Strongly fragranced wash and alcohol toner"],"tip":"Yearly winter snake skin and severe itch can be ichthyosis or dry skin disease — see a dermatologist.","am":[],"pm":["Fragrance-free mild cleanser (brief)"]},{"id":"body-odor-lotion","name":"Sweat, body odour and underarm smell · deodorant","short":"Sweat & odour · deo","badge":"Deo care","status":"ok","cat":"body","act":"deodorant","acts":["deodorant"],"shopIds":["deo-stick"],"shopHead":"Deodorant for sweat & odour — product picks","ing":"Fragrance-free mineral deodorant stick or roll-on","ingNote":"Ammonium alum limits odour-causing bacteria and finishes without fragrance","prod":"Fragrance-free deodorant stick or roll-on","prodK":"Deodorant","dose":"Once or twice a day · on clean, dry skin","how":["On clean, fully dry underarms, glide a thin layer","Smooth underarm buildup gently twice a week only","Do not wear the same top two days running"],"bans":["Covering it with heavily fragranced deodorant","Coarse scrubs or a razor on underarms"],"tip":"A sudden strong odour, or a hard lump or pain in the armpit, needs a doctor.","am":[],"pm":["Fragrance-free deodorant (dry underarms)"]},{"id":"body-odor-wash","name":"Sweat, body odour and underarm smell · body wash","short":"Sweat & odour · wash","badge":"Deo cleansing","status":"ok","cat":"body","act":"deodorant","acts":["deodorant","bodybha"],"shopIds":["body-wash-deo","body-wash"],"shopHead":"Deo body wash for sweat & odour — product picks","ing":"Zinc ricinoleate · salicylic acid deo wash","ingNote":"Zinc ricinoleate, salicylic acid and caffeine wash away the causes of odour","prod":"Deodorizing body wash","prodK":"Body wash","dose":"Once a day · in the shower","how":["Lather on underarms, chest and feet and rinse within a minute","Dry completely after showering","Do not wear the same top two days running"],"bans":["Covering it with heavily fragranced deodorant","Coarse scrubs or a razor on underarms"],"tip":"A sudden strong odour, or a hard lump or pain in the armpit, needs a doctor.","am":[],"pm":["Deo body wash (rinse within a minute)"]},{"id":"body-ingrown-lotion","name":"Ingrown hairs after hair removal · soothing lotion","short":"Ingrown hairs · lotion","badge":"Post-hair-removal soothing","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha","soothing"],"shopIds":["aloe","body-mist"],"shopHead":"Lotion & gel for ingrown hairs — product picks","ing":"Aloe gel + BHA lotion or mist","ingNote":"BHA lifts buried hair while aloe and panthenol calm the red spots","prod":"Aloe soothing gel + BHA lotion","prodK":"Body lotion","dose":"Gel as needed · BHA 2–3 times a week","how":["Right after hair removal, use aloe gel to calm only","From 48 hours after, apply a thin layer of BHA to red spots","Shave in the same direction, once only"],"bans":["Exfoliating right after shaving or waxing","Squeezing bumps or digging for hairs"],"tip":"If it keeps returning, switch to an electric shaver or hair-removal cream. Large, swollen, pus-filled spots need a dermatologist first.","am":[],"pm":["Aloe gel (calm) · BHA lotion after 48 h"]},{"id":"body-ingrown-wash","name":"Ingrown hairs after hair removal · body wash","short":"Ingrown hairs · wash","badge":"Post-hair-removal cleansing","status":"sensitive","cat":"body","act":"bodybha","acts":["bodybha"],"shopIds":["body-wash","bha"],"shopHead":"Body wash for ingrown hairs — product picks","ing":"Salicylic acid (BHA) body wash","ingNote":"BHA washes away buried hair and buildup gently and reduces irritation","prod":"BHA exfoliating body wash","prodK":"Body wash","dose":"Once a day · in the shower","how":["From 48 hours after shaving, lather and rinse within a minute","For the first few days use a fragrance-free cleanser","Follow with aloe gel to calm"],"bans":["Exfoliating or scrubbing right after shaving or waxing","Squeezing bumps or digging for hairs"],"tip":"If it keeps returning, switch to an electric shaver or hair-removal cream. Large, swollen, pus-filled spots need a dermatologist first.","am":[],"pm":["BHA body wash (from 48 h after hair removal)"]},{"id":"body-stretch-red-lotion","name":"New red stretch marks · lotion & cream","short":"Red stretch marks · lotion","badge":"Stretch mark care","status":"sensitive","cat":"body","act":"barrier","acts":["barrier","soothing"],"shopIds":["bio-oil","stretch-cream"],"shopHead":"Lotion & cream for red stretch marks — product picks","ing":"Panthenol · massage oil stretch mark cream","ingNote":"Panthenol, shea and oils soothe and moisturize red stretch marks and support massage; cosmetic effect is limited","prod":"Stretch mark cream + massage oil","prodK":"Body lotion","dose":"2–3 times a day · 2-minute massage","how":["Apply cream thickly to red marks and sweep upward","Add panthenol or oil moisture 2–3 times a day","Starting early helps, but cosmetic effect is limited"],"bans":["Scrubs or rough massage while red","Jumping to cosmetic procedures while still red","Retinoids during pregnancy or breastfeeding"],"tip":"Red (early) stretch marks respond better than white (old) ones. Still, topical cosmetic improvement is limited; medical evidence is stronger for prescription tretinoin or procedures.","am":[],"pm":["Stretch mark cream (2–3 times a day)"],"caution":"In pregnancy or breastfeeding, avoid retinoids (retinol, tretinoin) and ask your doctor first"},{"id":"body-stretch-red-wash","name":"New red stretch marks · body wash","short":"Red stretch marks · wash","badge":"Gentle cleansing","status":"sensitive","cat":"body","act":"soothing","acts":["soothing","barrier"],"shopIds":["cleanser-dry"],"shopHead":"Body wash for red stretch marks — product picks","ing":"Fragrance-free mild cleanser","ingNote":"Cleanse red stretch marks gently with a fragrance-free mild cleanser and moisturize right away","prod":"Fragrance-free mild cleanser","prodK":"Body wash","dose":"Once a day · lukewarm water","how":["Shower in lukewarm water for under 10 minutes","Pat dry and moisturize within 3 minutes","No scrubs or rough massage while red"],"bans":["Scrubs or rough massage while red","Hot water and scrub mitts"],"tip":"Red (early) stretch marks respond better than white (old) ones. Still, topical cosmetic improvement is limited.","am":[],"pm":["Fragrance-free mild cleanser (brief)"]},{"id":"body-stretch-white-lotion","name":"Old white stretch marks · lotion & cream","short":"White stretch marks · lotion","badge":"Body moisture","status":"ok","cat":"body","act":"barrier","acts":["barrier"],"shopIds":["shea-butter","stretch-cream","ceramide"],"shopHead":"Lotion & cream for white stretch marks — product picks","ing":"Shea butter · ceramide cream","ingNote":"Shea butter and ceramide only soften the texture — white marks barely fade","prod":"Shea butter · ceramide body cream","prodK":"Body lotion","dose":"Twice a day · 2-minute massage","how":["Apply cream thickly after showering, sweeping upward","Reapply whenever dry","Laser and microneedling are procedures — talk to a dermatologist"],"bans":["Aggressive exfoliation to erase the marks","Buying expensive creams again and again"],"tip":"White stretch marks barely fade with cream. Laser and microneedling do not remove them completely either and are procedures, so see a dermatologist first.","am":[],"pm":["Shea butter · ceramide cream (twice a day)"]},{"id":"body-stretch-white-wash","name":"Old white stretch marks · body wash","short":"White stretch marks · wash","badge":"Gentle cleansing","status":"ok","cat":"body","act":"barrier","acts":["barrier"],"shopIds":["cleanser-dry"],"shopHead":"Body wash for white stretch marks — product picks","ing":"Fragrance-free mild cleanser","ingNote":"Cleanse without harsh exfoliation and layer cream thickly","prod":"Fragrance-free mild cleanser","prodK":"Body wash","dose":"Once a day · lukewarm water","how":["Shower in lukewarm water for under 10 minutes","Pat dry and moisturize within 3 minutes","Reapply whenever dry"],"bans":["Aggressive exfoliation to erase the marks","Hot water and scrub mitts"],"tip":"White stretch marks barely fade with cream. Laser and microneedling are procedures, so see a dermatologist first.","am":[],"pm":["Fragrance-free mild cleanser (brief)"]}];
  for (i = 0; i < NEWR.length; i++) RESULTS.push(NEWR[i]);
  var NH = {"body-kp-rough-lotion":["No scrub mitts or coarse scrubs","Urea or lactic lotion within 3 min of showering","On red areas moisturize only"],"body-kp-rough-wash":["Leave BHA wash on 1–2 minutes","Swap scrub mitts for a soft shower puff","Do not stack acid lotion the same day"],"body-kp-red-lotion":["Avoid hot water and saunas","Thin fragrance-free moisture within 3 min","Start exfoliants every other day"],"body-kp-red-wash":["Shower in lukewarm water under 10 minutes","Low-foam fragrance-free cleanser, briefly","Moisturize within 3 minutes"],"body-bacne-lotion":["Apply thin within 3 min of showering","Shower and change within 30 min of sweating","Switch to fragrance-free if menthol stings"],"body-bacne-wash":["Leave on back and chest 1–2 min","Rinse out shampoo and conditioner residue","No scrub mitts — hands only"],"body-bacne-malassezia-lotion":["Ketoconazole wash twice a week + fragrance-free moisture","Shower and change within 30 min of sweating","See a dermatologist if unchanged after 4 weeks"],"body-bacne-malassezia-wash":["Ketoconazole wash twice a week, 3–5 min","Tea tree or salicylic acid wash on other days","See a dermatologist if unchanged after 4 weeks"],"body-callus-thick-lotion":["No blades or razors on dry feet","Warm soak, then urea cream","Cream + cotton socks overnight"],"body-callus-thick-wash":["Soak feet 3 min before washing","Grainy scrub once or twice a week only","Follow with thick urea foot cream"],"body-heel-crack-lotion":["Do not pull the cracks apart","After soaking: urea cream + petrolatum + socks","Do not walk barefoot on dry floors"],"body-heel-crack-wash":["No scrubs on cracked feet","Brief lukewarm wash","Urea cream within 3 minutes"],"body-underarm-dark-lotion":["Dry the folds completely after washing","Wear loose clothes with less friction","Wait 3–5 days after hair removal"],"body-underarm-dark-wash":["30 seconds only on the folds","Dry completely after washing","No coarse scrubs or razor blades"],"body-cellulite-lotion":["Sweep upward for 3 min after showering","Use caffeine lotion steadily every day","Add strength training and weight control"],"body-cellulite-wash":["Massage upward while washing","3-min moisturizing massage after","Add strength training and weight control"],"body-elbows-lotion":["Lotion within 3 min of showering","Cover elbows and knees with cream","Do not pick the buildup"],"body-elbows-wash":["Leave lather on 1–2 minutes","Rub gently once a week only","Moisturize within 3 minutes"],"body-dry-lotion":["Lukewarm shower under 10 minutes","Pat dry, cream within 3 minutes","If itchy, add a layer instead of scratching"],"body-dry-wash":["Lukewarm shower under 10 minutes","Fragrance-free low-pH cleanser, briefly","Pat dry, cream within 3 minutes"],"body-odor-lotion":["Dry underarms completely after showering","Deodorant on dry skin","Do not wear the same top two days running"],"body-odor-wash":["Rinse underarms, chest and feet within a minute","Dry completely after showering","Do not wear the same top two days running"],"body-ingrown-lotion":["Shave in the same direction, once only","No exfoliation right after hair removal","BHA thin layer from 48 hours after"],"body-ingrown-wash":["Fragrance-free cleanser for the first days","BHA wash for 1 min from 48 hours after","Do not squeeze red spots"],"body-stretch-red-lotion":["No scrubs or rough massage while red","Panthenol or oil moisture 2–3 times a day","Start early; cosmetic effect is limited"],"body-stretch-red-wash":["Brief lukewarm wash","Fragrance-free mild cleanser","Cream within 3 minutes"],"body-stretch-white-lotion":["Thick cream, sweep upward after showering","Reapply whenever dry","Laser and microneedling after a dermatologist visit"],"body-stretch-white-wash":["Do not try to erase marks with harsh exfoliation","Fragrance-free mild cleanser, briefly","Cream within 3 minutes"]};
  for (var hk in NH) HOME[hk] = NH[hk];
  var LR = {"kp-rough":"body-kp-rough-lotion","callus-thick":"body-callus-thick-lotion"};
  for (i = 0; i < LOG_STATES.length; i++) { if (LR[LOG_STATES[i]]) LOG_STATES[i] = LR[LOG_STATES[i]]; }
})();
/* ===== 2026-12-16 Dry body lotion texts synced with KO 8-product comparison (generated patch) ===== */
(function () {
  var ED = {"shopHead":"Lotion for dry body — ingredient-based picks","ing":"① Oat (soothe) → ② Ceramide (barrier) → ③ Shea butter (seal) → ④ Urea (flaking) · ⑤ Panthenol (sensitive) · ⑥ Hyaluronic acid (light) · ⑦ Petrolatum (seal)","ingNote":"Use oat for mild tightness and itch, ceramide for daily barrier repair, and shea butter last on cracked, scaly skin. Add 10% urea for flaking, panthenol for red sensitive dryness, a light hyaluronic gel for thirsty skin, and petrolatum or glycerin to seal.","how":["Step 1 · Oat (mild dryness & itch): soothe tightness right after showering","Step 2 · Ceramide (daily barrier): rebuild damaged skin and flaking within 3 minutes","Step 3 · Shea butter (severe cracked skin): seal shins and rough patches last","Step 4 · Urea 10% (white flaking): thin layer on rough limbs only; start 3–4 times a week if it stings","Step 5 · Panthenol (red sensitive dryness): build soothing barrier first with a fragrance-free lotion","Step 6 · Hyaluronic acid (thirsty, sticky-averse skin): a light gel-cream right after showering","Step 7 · Petrolatum & glycerin (seal): lock moisture on shins and heels last","Pat dry lightly and choose fragrance-free formulas only"]};
  for (var i = 0; i < RESULTS.length; i++) {
    if (RESULTS[i].id === 'body-dry-lotion') {
      RESULTS[i].shopHead = ED.shopHead; RESULTS[i].ing = ED.ing;
      RESULTS[i].ingNote = ED.ingNote; RESULTS[i].how = ED.how;
    }
  }
})();

/* ---------------- 2026-12-22 toner guide result cards (5 skin states) ----------------
   Same UX as the cleanser guide (kind 'wash') — kind 'toner'. Each card carries a one-line
   core effect on top, and a 3-product comparison card per state (cmp, COMPARE) below. */
RESULTS.push(
  {
    id: 'toner-hydration', name: 'Hydration · dehydrated skin toner', short: 'Toner · hydration', badge: 'Toner guide', status: 'ok', kind: 'toner', cat: 'dry',
    act: 'toner-hydration',
    shopIds: ['toner-dokdo', 'toner-isntree-ha', 'toner-haru-hyalu'],
    shopHead: 'Hydrating toners — 3-product comparison',
    effect: 'Stops moisture loss after cleansing · opens the water channel',
    effectNote: 'Fill the skin with water right after cleansing, before it evaporates',
    ing: 'Hyaluronic acid · beta-glucan · glycerin hydrating toner',
    ingNote: 'Combine humectants that pull water in (HA, glycerin) with ones that hold it (beta-glucan) to ease post-cleanse tightness',
    prod: 'Hyaluronic acid · glycerin · beta-glucan', dose: 'Twice a day · right after cleansing',
    how: ['Pat in with your palms within 3 minutes of washing', 'Layer 2-3 times when it feels tight inside', 'Seal with a moisturizer once it absorbs'],
    bans: ['Alcohol high on the ingredient list', 'Rubbing with a cotton pad'],
    why: 'An alcohol toner does not stop water from evaporating, and rubbing irritates the thinned outer layer',
    tip: 'Patting in with your hands uses less toner and less friction. If tightness continues, seal it with a cream.',
    am: [], pm: []
  },
  {
    id: 'toner-soothing', name: 'Calming · redness · sensitive toner', short: 'Toner · calm & redness', badge: 'Toner guide', status: 'sensitive', kind: 'toner', cat: 'heat',
    act: 'toner-soothing',
    shopIds: ['toner-anua-heartleaf', 'toner-skin1004-toning', 'toner-etude-soonjung'],
    shopHead: 'Soothing toners — 3-product comparison',
    effect: 'Calms heat and irritation · balances pH',
    effectNote: 'Heartleaf, centella and panthenol settle redness and irritation first',
    ing: 'Cica · panthenol · heartleaf fragrance-free toner',
    ingNote: 'When redness or heat flares up, press on a low-pH calming toner without fragrance or alcohol for 20 seconds',
    prod: 'Heartleaf · centella · panthenol · allantoin', dose: 'Twice a day · right after cleansing',
    how: ['Pat in with your hands, or press on like a pad with cotton', 'Chill in the fridge and leave on 3-5 minutes when skin feels hot', 'Rinse with lukewarm water and moisturize only on stinging days'],
    bans: ['Fragrance, essential oils or menthol high on the list', 'Starting several new products at once'],
    why: 'Fragrance and menthol add irritation to already reactive skin',
    tip: 'Patch test a new toner on the inner arm for 3 days first; rinse with lukewarm water and moisturize only if it turns red or stings.',
    am: [], pm: []
  },
  {
    id: 'toner-barrier', name: 'Barrier · very dry skin toner', short: 'Toner · barrier & dry', badge: 'Toner guide', status: 'sensitive', kind: 'toner', cat: 'dry',
    act: 'toner-barrier',
    shopIds: ['toner-laneige-creamskin', 'toner-cerave-hydrating', 'toner-pyunkangyul'],
    shopHead: 'Barrier & very dry toners — 3-product comparison',
    effect: 'Replenishes lipids · layers a moisture film',
    effectNote: 'Refill barrier lipids first with a ceramide or milky toner right after cleansing',
    ing: 'Ceramides · panthenol · milky hydrating toner',
    ingNote: 'For very dry skin or a damaged barrier, a milky or capsule toner seals in water better than a watery toner',
    prod: 'Ceramide NP · cholesterol · panthenol · squalane', dose: 'Twice a day · right after cleansing',
    how: ['Pat off only the water and spread on damp skin', 'Add a second layer to very dry areas', 'Seal with a cream once it absorbs'],
    bans: ['Alcohol toners and acid toners', 'Waiting until the skin is fully dry'],
    why: 'Acid or alcohol toners add irritation and dryness when the barrier is thin',
    tip: 'If it itches and rises in little bumps it may be folliculitis — skip toner pads, milky toners and sheet masks. See a dermatologist if it does not improve in 2-4 weeks.',
    am: [], pm: []
  },
  {
    id: 'toner-oily', name: 'Oily · breakout · pore toner', short: 'Toner · oily & pores', badge: 'Toner guide', status: 'ok', kind: 'toner', cat: 'pore',
    act: 'toner-oily',
    shopIds: ['toner-paulas-bha', 'toner-cosrx-ahabha', 'toner-somebymi'],
    shopHead: 'Oily & pore toners — 3-product comparison',
    effect: 'Balances oil · smooths light texture',
    effectNote: 'Niacinamide, low-pH water and low-dose salicylic acid gently sort shine and clogged pores',
    ing: 'Niacinamide · low-pH watery toner · low-dose salicylic acid',
    ingNote: 'For oily, breakout-prone skin choose a light watery toner low in alcohol; start salicylic acid (BHA) at 0.5% or less, 2-3 times a week',
    prod: 'Niacinamide · salicylic acid (BHA) 0.5% · tea tree', dose: 'Once or twice a day · BHA toner 2-3 nights a week',
    how: ['Swipe lightly or pat in after cleansing', 'Salicylic toner at night, starting 2-3 times a week', 'Sunscreen every morning after'],
    bans: ['Alcohol or menthol high on the list', 'Rubbing daily with toner pads'],
    why: 'Rubbing to wipe oil away damages the outer layer and makes oil come back faster',
    tip: 'If it itches and rises in little bumps it may be folliculitis — skip toner pads, milky toners and sheet masks. Start salicylic toner two or three nights a week.',
    am: [], pm: []
  },
  {
    id: 'toner-exfol', name: 'Flakes · rough texture toner', short: 'Toner · flakes & texture', badge: 'Toner guide', status: 'ok', kind: 'toner', cat: 'pore',
    act: 'toner-exfol',
    shopIds: ['toner-exfol-pha', 'toner-exfol-aha', 'toner-exfol-bha'],
    shopHead: 'Flake & rough texture toners — PHA · AHA · BHA comparison',
    effect: 'Loosens built-up flakes · clears clogged pores',
    effectNote: 'PHA, AHA and BHA toners smooth built-up flakes and rough texture and relieve clogged pores',
    ing: 'PHA (gluconolactone) · AHA (glycolic) · BHA (salicylic) exfoliating toner',
    ingNote: 'Start with gentle PHA, use AHA for thick flakes and BHA for pores and blackheads - one a day, never on the same night',
    prod: 'Gluconolactone (PHA) 1% · glycolic acid 7% · salicylic acid 0.5%', dose: '2-3 times a week · at night',
    how: ['Swipe on at night after cleansing', 'Start twice a week and cut back if it stings', 'Sunscreen is essential the next morning'],
    bans: ['Layering AHA and BHA on the same day', 'Acid toner right after shaving or waxing'],
    why: 'Overlapping acids thin the outer layer, so stinging and redness grow',
    tip: 'Sun protection is essential the day after an acid toner. Stop and moisturize only if stinging lasts more than 3 days.',
    am: [], pm: []
  }
);

HOME['toner-hydration'] = ['Toner within 3 minutes of cleansing', 'Seal with a moisturizer after the toner', 'Skip alcohol toners'];
HOME['toner-soothing'] = ['Patch test a new toner on the inner arm', 'Chill the toner when skin feels hot', 'Avoid fragrance and menthol'];
HOME['toner-barrier'] = ['Pat off water and apply toner and cream right away', 'Never wait until the skin is fully dry', 'Stop acid and alcohol toners'];
HOME['toner-oily'] = ['Pat toner in with your hands', 'Start salicylic toner 2-3 times a week', 'Change pillowcases often'];
HOME['toner-exfol'] = ['Acid toner at night, 2-3 times a week', 'Sunscreen the next morning', 'Do not pick at flakes'];

/* 2026-12-22 toner slot added to the synergy base care - cleanse > toner > serum > cream */
SYNERGY.groups[0].toner = [
  { id: 'toner-cosrx-ahabha', role: 'Toner · AHA/BHA clarifying' },
  { id: 'toner-paulas-bha', role: 'Toner · 2% BHA liquid' },
  { id: 'toner-somebymi', role: 'Toner · AHA·BHA·PHA + niacinamide' }
];
SYNERGY.groups[1].toner = [
  { id: 'toner-laneige-creamskin', role: 'Toner · ceramide milky' },
  { id: 'toner-cerave-hydrating', role: 'Toner · 3 ceramides + HA' },
  { id: 'toner-pyunkangyul', role: 'Toner · astragalus essence' }
];
SYNERGY.groups[2].toner = [
  { id: 'toner-anua-heartleaf', role: 'Toner · heartleaf 77%' },
  { id: 'toner-etude-soonjung', role: 'Toner · panthenol + madecassoside' },
  { id: 'toner-skin1004-toning', role: 'Toner · centella + niacinamide' }
];
SYNERGY.groups[3].toner = [
  { id: 'toner-skin1004-toning', role: 'Toner · centella + niacinamide' },
  { id: 'toner-anua-heartleaf', role: 'Toner · heartleaf 77%' },
  { id: 'toner-exfol-pha', role: 'Toner · green tea PHA' }
];

/* ISG-DATA:EN:END */

/* ---------------- Dry body skin · body wash screen (2026-12-17) ----------------
   Same four sections as the Korean app: ingredients, wash formulas (ingredient
   combinations), how to use, and the product comparison. Ingredient figures are
   only what the brand prints on the label or INCI list; everything else says
   "not disclosed". Prices are not verified in this build, so the cards say
   "Check price on Amazon" instead of guessing a number. */
var BODY_WASH = {
  id: 'body-dry-wash',
  head: 'How to choose a body wash',
  sub: 'Ingredients, the combination to look for, how to use it, and a product comparison — all on one page.',
  ingHead: 'What dry body skin needs',
  ingSub: 'Start with what holds on to the water and lipids that washing takes away. Each ingredient gets its own role and reason.',
  ingredients: [
    {
      name: 'Glycerin', en: 'Glycerin',
      role: 'Humectant that pulls water in and keeps it in the skin',
      why: 'It holds on to the water that rinses away during washing, which can help with tightness and dryness afterwards.'
    },
    {
      name: 'Ceramides', en: 'Ceramide NP · AP · EOP',
      role: 'Barrier lipids that make up the skin barrier',
      why: 'Topping up barrier lipids can help reduce water loss. Labels often show tiny amounts (ppb to ppm), so do not read the name as a dose.'
    },
    {
      name: 'Panthenol', en: 'Panthenol (pro-vitamin B5)',
      role: 'Moisturising and skin-conditioning ingredient',
      why: 'It can help make dry, easily irritated skin feel more comfortable and stay moisturised.'
    },
    {
      name: 'Mild surfactants', en: 'Sodium Cocoyl Isethionate · Cocamidopropyl Betaine',
      role: 'Cleansing ingredients that lift oil and dirt',
      why: 'A mild surfactant instead of soap or sulfates helps leave the barrier less stripped and the skin less tight after washing.'
    }
  ],
  washHead: 'Which body wash — ingredient combinations to look for',
  washLead: 'Mild dryness is fine with a fragrance-free low-pH gel wash; if skin stings and flakes right after washing, a non-foaming cream cleanser that leaves some oil behind fits better. Look for these combinations on the label.',
  wash: [
    {
      combo: 'Ceramide NP + cholesterol + fatty acids',
      core: 'Ceramide NP',
      synergy: 'Cholesterol · fatty acids',
      lines: [
        { k: 'Ceramide NP', v: 'replenishes barrier lipids' },
        { k: 'Cholesterol + fatty acids', v: 'complete the lipid mix the barrier expects' }
      ],
      why: 'The barrier works better with ceramides, cholesterol and fatty acids together than with ceramides alone — a good reason to pick the wash that breaks the barrier down less while it cleans.'
    },
    {
      combo: 'Panthenol + niacinamide + glycerin',
      core: 'Panthenol',
      synergy: 'Niacinamide · glycerin',
      lines: [
        { k: 'Panthenol', v: 'moisture and comfort' },
        { k: 'Niacinamide', v: 'barrier support, redness' },
        { k: 'Glycerin', v: 'holds water in' }
      ],
      why: 'A soothing, water-binding combination for the tightness and redness left after washing. Common in fragrance-free, non-foaming cream cleansers.'
    },
    {
      combo: 'Glycerin + ceramide NP + squalane',
      core: 'Glycerin',
      synergy: 'Ceramide NP · squalane',
      lines: [
        { k: 'Glycerin', v: 'water supply' },
        { k: 'Ceramide NP', v: 'barrier support' },
        { k: 'Squalane', v: 'softness and oil replenishment' }
      ],
      why: 'Water and lipids in one formula — common in low-pH cream-type cleansers.'
    }
  ],
  howHead: 'How to use it',
  howSub: 'Only the parts that actually help dry skin.',
  how: [
    { k: 'Water temperature', v: 'Lukewarm — not hot on the back of your hand' },
    { k: 'Time', v: 'Keep it under 10 minutes; do not scrub for long' },
    { k: 'How to wash', v: 'Hands or a soft shower tool, gently — skip scrub mitts and coarse scrubs' },
    { k: 'After washing', v: 'Pat lightly and apply body lotion or cream within 3 minutes while skin is still damp' }
  ],
  prodHead: 'Ingredient comparison — products',
  prodSub: 'Core ingredient, the amount the brand prints, texture and price per 10 ml on one footing. Where an amount is not published it says “not disclosed”.',
  prodCols: {
    core: 'Core ingredient', corePct: 'Core amount', synergy: 'Synergy ingredients', synergyPct: 'Synergy amount',
    effect: 'Skin benefit', texture: 'Texture', per10: 'Per 10 ml', price: 'Price',
    unknown: 'Not verified', undisclosed: 'Not disclosed', pick: 'Best for'
  },
  products: [
    {
      brand: 'CeraVe', name: 'Hydrating Body Wash', size: '10 fl oz (296 ml)',
      price: '', store: 'Amazon', checked: '2026-12-17', per10: '', unit: 'ml',
      core: 'Ceramide NP · AP · EOP', corePct: 'Not disclosed',
      synergy: 'Hyaluronic acid · cholesterol · petrolatum', synergyPct: 'Not disclosed',
      effect: 'Barrier support, moisture for normal-to-dry body skin',
      texture: 'Gentle foaming wash, fragrance-free',
      pick: 'Daily wash for dry body skin that still wants some lather',
      q: 'CeraVe Hydrating Body Wash', linkStore: 'Amazon'
    },
    {
      brand: 'Vanicream', name: 'Gentle Body Wash', size: '12 fl oz (355 ml)',
      price: '', store: 'Amazon', checked: '2026-12-17', per10: '', unit: 'ml',
      core: 'Glycerin', corePct: 'Not disclosed (2nd on the INCI list)',
      synergy: 'Panthenol · coco-glucoside', synergyPct: 'Not disclosed',
      effect: 'Soap-free, sulfate-free cleanse for sensitive or eczema-prone skin',
      texture: 'Sulfate-free gel, fragrance-free',
      pick: 'Skin that reacts to fragrance, sulfates or botanical extracts',
      q: 'Vanicream Gentle Body Wash', linkStore: 'Amazon'
    },
    {
      brand: 'Cetaphil', name: 'Ultra Gentle Body Wash (fragrance free)', size: '16.9 fl oz (500 ml)',
      price: '', store: 'Amazon', checked: '2026-12-17', per10: '', unit: 'ml',
      core: 'Panthenol (pro-vitamin B5)', corePct: 'Not disclosed',
      synergy: 'Glycerin · betaine · aloe', synergyPct: 'Not disclosed',
      effect: 'Gentle cleanse without stripping moisture, sensitive skin',
      texture: 'Lotion-type body wash, fragrance-free',
      pick: 'A large bottle for dry-to-normal sensitive skin',
      q: 'Cetaphil Ultra Gentle Body Wash Fragrance Free', linkStore: 'Amazon'
    }
  ]
};

/* ---------------- 2026-12-12 🧴 sunscreen picks (Korean reel, @hee.__ni) ----------------
   The Korean app lists the actual Coupang products; the English app keeps the same
   structure with Amazon search links, like the rest of the English product list. */

FLOW.steps.q1.groups.push({ id: 'cosmetic', label: '🧴 Sunscreen picks' });
FLOW.steps.q1.categories.push({ id: 'cosmetic', label: 'Sunscreen picks', emoji: '🧴', hint: 'Foundation-free · tone-up', options: ['cosmetic-pick'] });
FLOW.steps.q1.options.push({ id: 'cosmetic-pick', label: 'Which foundation-free or tone-up sunscreen should I buy?', short: 'Sunscreen picks', icon: 'shield', group: 'cosmetic', hint: 'Fungal · bacterial · both · cleansers', next: 'q2cp' });

FLOW.steps.q2cp = {
  q: 'Which case fits your breakouts?',
  sub: 'Fungal and bacterial folliculitis need different picks — the cleanser list is here too.',
  options: [
    { id: 'toneup-fungal', label: 'Foundation-free sunscreen — itchy, many the same size', short: 'Sunscreen · fungal', icon: 'itch', hint: 'Possible Malassezia', result: 'cos-fungal' },
    { id: 'toneup-bacterial', label: 'Foundation-free sunscreen — red, sore and filled with pus', short: 'Sunscreen · bacterial', icon: 'pus', hint: 'Folliculitis', result: 'cos-bacterial' },
    { id: 'toneup-both', label: 'Foundation-free sunscreen — both sound like me', short: 'Sunscreen · both', icon: 'spark', hint: 'Six overlap', result: 'cos-both' },
    { id: 'cleanser-list', label: 'Show me the ten cleansers together', short: 'Cleansers', icon: 'foam', hint: 'Two first · nine second', result: 'cos-cleanser' }
  ]
};

RESULTS.push(
  {
    id: 'cos-fungal', name: 'Fungal folliculitis — foundation-free sunscreens', short: 'Sunscreen · fungal', badge: 'Sunscreen picks', status: 'ok', kind: 'cosmetics', cat: 'pore',
    act: 'cosmetic', shopIds: [],
    picks: ['aou-toneup', 'chosungirl-tinted', 'manyo-padefree', 'forestseoul-vegan', 'starlike-padefree', 'sikmulnara-cover', 'nume-collagen', 'ckd-greenpropolis', 'cosnori-toneup'],
    shopHead: 'Nine foundation-free and tone-up sunscreens for fungal breakouts',
    ing: 'Light foundation-free sunscreen',
    ingNote: "Sweat, heavy oils and fragrance worsen Malassezia breakouts, so these sit thin and wash off easily",
    prod: 'Nine foundation-free sunscreens', dose: 'Two to three thin layers a day',
    how: ['Reapply two to three times, thinly', 'After sweating, rinse with lukewarm water and reapply'],
    bans: ['Heavily fragranced products', 'Reusing the same towel or pillowcase'],
    why: 'Sealing thick makeup over sweat and oil blocks the follicle',
    tip: 'Itchy bumps that all look the same need a doctor — antifungal treatment, not acne cream.',
    am: [], pm: []
  },
  {
    id: 'cos-bacterial', name: 'Bacterial folliculitis — foundation-free sunscreens', short: 'Sunscreen · bacterial', badge: 'Sunscreen picks', status: 'ok', kind: 'cosmetics', cat: 'pore',
    act: 'cosmetic', shopIds: [],
    picks: ['aou-toneup', 'chosungirl-tinted', 'manyo-padefree', 'forestseoul-vegan', 'starlike-padefree', 'sikmulnara-cover', 'anua-matte', 'laneige-waterbank', 'abib-glutathiosome', 'beplain-sunmuse', 'chasingrabbit-glow'],
    shopHead: 'Eleven foundation-free and tone-up sunscreens for bacterial breakouts',
    ing: 'Thin foundation-free or tone-up sunscreen',
    ingNote: "Thick bases block the pore, so these finish in one layer and wash off easily",
    prod: 'Eleven foundation-free sunscreens', dose: 'Two to three thin layers a day',
    how: ['Keep the base to one thin layer', 'Rinse within 30 seconds without rubbing'],
    bans: ['Heavy foundation', 'Picking or squeezing'],
    why: 'A thick base blocks the pore and the inflammation keeps coming back',
    tip: 'A large, painful, pus-filled lump needs a doctor first.',
    am: [], pm: []
  },
  {
    id: 'cos-both', name: 'Folliculitis, fungal or bacterial — safe sunscreens', short: 'Sunscreen · both', badge: 'Sunscreen picks', status: 'ok', kind: 'cosmetics', cat: 'pore',
    act: 'cosmetic', shopIds: [],
    picks: ['aou-toneup', 'chosungirl-tinted', 'manyo-padefree', 'forestseoul-vegan', 'starlike-padefree', 'sikmulnara-cover'],
    shopHead: 'Six that suit either case',
    ing: 'Foundation-free sunscreen for either case',
    ingNote: "When both kinds appear together, start with products that made both lists",
    prod: 'Six foundation-free sunscreens', dose: 'Two to three thin layers a day',
    how: ['Change one product every three days', 'One thin layer; wipe sweat right away'],
    bans: ['Heavily fragranced products', 'Changing several products at once'],
    why: 'Swapping many products at once hides which one is the cause',
    tip: 'Still recurring after two weeks — ask for a fungal and bacterial check.',
    am: [], pm: []
  },
  {
    id: 'cos-cleanser', name: 'The ten cleansers from the reel', short: 'Cleansers', badge: 'Sunscreen picks', status: 'ok', kind: 'cosmetics', cat: 'pore',
    act: 'cosmetic', shopIds: [],
    picks: ['molvany-milk', 'bioderma-micellar', 'esnature-rice', 'beplain-mung', 'ragom-gel', 'bttr-milkfoam', 'estra-atobarrier', 'zeroid-foam', 'roundlab-birch'],
    shopHead: 'Two first cleansers · seven second cleansers',
    ing: 'Milk or micellar first, low-pH foam second',
    ingNote: "Cleansing oils carry a lot of base oil and emulsifier, so a milk cleanser or micellar water is the safer first step",
    prod: 'Nine cleansers with links', dose: '30 seconds each step',
    how: ['First cleanse: milk or micellar on dry hands, 30 seconds', 'Second: lather well and rinse within 30 seconds'],
    bans: ['Overusing cleansing oil', 'Hot water or a scrubbing towel'],
    why: 'Oil left on the skin keeps emulsifier in the pore and the bumps return',
    tip: 'Primera 3C Hyaluronic Sparkling Pack Foam is not listed on Coupang Partners, so it has no link here.',
    am: [], pm: []
  }
);

HOME['cos-fungal'] = ['Sunscreen thin, two to three times', 'Wipe sweat and reapply', 'Change pillowcases and towels often'];
HOME['cos-bacterial'] = ['One thin layer of base', 'No rubbing when you wash', 'Leave pus-filled spots alone'];
HOME['cos-both'] = ['Change one product every three days', 'One thin layer; wipe sweat', 'Two weeks of repeats — get seen'];
HOME['cos-cleanser'] = ['First cleanse 30 seconds', 'Second cleanse within 30 seconds', 'Moisturise within 3 minutes'];

var COSMETIC_PICKS = [
  {
    id: 'aou-toneup', amz: 'B0HVPFW4WF', ing: 'Tone-up cream (no SPF)', head: 'AOU',
    product: 'AOU Tone-up Cream 01 White',
    brief: 'AOU Tone-up Cream',
    desc: 'A tone-up cream that evens out colour but has no UV filter — wear a sunscreen underneath.',
    q: 'AOU tone up cream',
    note: 'No UV filter — layer a sunscreen underneath.',
    acts: [], care: [], kit: []
  },
  {
    id: 'chosungirl-tinted', ing: 'Tinted sunscreen SPF50+', head: 'Beauty of Joseon',
    product: 'Beauty of Joseon DayScreen Tinted Sunscreen 21W',
    brief: 'BoJ DayScreen 21W',
    desc: 'A tinted SPF50+ PA++++ sunscreen that evens the tone in one thin layer.',
    q: 'Beauty of Joseon DayScreen tinted sunscreen',
    acts: [], care: [], kit: []
  },
  {
    id: 'manyo-padefree', ing: 'Foundation-free sunscreen', head: 'Manyo Factory',
    product: 'Manyo Factory Pade-free Sunscreen',
    brief: 'Manyo Pade-free',
    desc: 'A light foundation-free sunscreen that sinks in fast and leaves little on the pore.',
    q: 'Manyo Factory pade free sunscreen',
    acts: [], care: [], kit: []
  },
  {
    id: 'forestseoul-vegan', ing: 'Vegan foundation-free sunscreen', head: 'Forest Seoul',
    product: 'Forest Seoul Vegan Pade-free Sunscreen',
    brief: 'Forest Seoul Vegan',
    desc: 'A vegan foundation-free sunscreen in a generous 80 ml tube with little white cast.',
    q: 'Forest Seoul vegan sunscreen',
    acts: [], care: [], kit: []
  },
  {
    id: 'starlike-padefree', ing: 'Tone-up sunscreen SPF50+', head: 'Starlike',
    product: 'Starlike Pade-free Tone-up Sunscreen',
    brief: 'Starlike Tone-up',
    desc: 'A mineral tone-up sunscreen that sets matte and blurs marks a little.',
    q: 'Starlike tone up sunscreen',
    acts: [], care: [], kit: []
  },
  {
    id: 'sikmulnara-cover', ing: 'Tone-up cover sunscreen', head: 'Sikmulnara',
    product: 'Sikmulnara Rice Tone-up Cover Sunscreen',
    brief: 'Sikmulnara Rice Tone-up',
    desc: 'A rice-extract tone-up cover sunscreen that brightens the tone in one layer.',
    q: 'rice tone up cover sunscreen',
    acts: [], care: [], kit: []
  },
  {
    id: 'nume-collagen', ing: 'Collagen tone-up sunscreen', head: 'Nume',
    product: 'Nume Pade-free Collagen Tone-up Sunscreen',
    brief: 'Nume Collagen Tone-up',
    desc: 'A hydrating tone-up sunscreen with collagen for dry days.',
    q: 'collagen tone up sunscreen',
    acts: [], care: [], kit: []
  },
  {
    id: 'ckd-greenpropolis', ing: 'Cover sunscreen', head: 'CKD',
    product: 'CKD Green Propolis All Cover Sunscreen',
    brief: 'CKD Green Propolis',
    desc: 'A propolis cover sunscreen that softens redness while finishing in one layer.',
    q: 'green propolis cover sunscreen',
    acts: [], care: [], kit: []
  },
  {
    id: 'cosnori-toneup', amz: 'B0B4S8J5DL', ing: 'Tone-up base', head: 'Cosnori',
    product: 'Cosnori Your Skin Dress Vegan Tone-up Base 50 ml, Porcelain',
    brief: 'Cosnori Tone-up Base',
    desc: 'A vegan tone-up base in porcelain that knocks back redness and helps makeup sit.',
    q: 'Cosnori tone up base porcelain',
    acts: [], care: [], kit: []
  },
  {
    id: 'anua-matte', ing: 'Tone-up cover', head: 'Anua',
    product: 'Anua Matte But Glow Cover Beige 50 ml',
    brief: 'Anua Matte Cover Beige',
    desc: 'A matte cover beige that stands in for foundation on oily days.',
    q: 'Anua matte cover beige',
    acts: [], care: [], kit: []
  },
  {
    id: 'laneige-waterbank', ing: 'Tone-up sunscreen', head: 'Laneige',
    product: 'Laneige Water Bank Blue Tone-up Sunscreen 50 ml',
    brief: 'Laneige Water Bank Blue',
    desc: 'A blue tone-up sunscreen that calms redness and adds a moisture barrier.',
    q: 'Laneige Water Bank blue tone up sunscreen',
    acts: [], care: [], kit: []
  },
  {
    id: 'abib-glutathiosome', ing: 'CC sunscreen', head: 'Abib',
    product: 'Abib Glutathiosome CC Sunscreen Toning 50 ml',
    brief: 'Abib CC Toning',
    desc: 'A CC sunscreen with niacinamide and ceramides that evens the tone.',
    q: 'Abib Glutathiosome CC sunscreen toning',
    acts: [], care: [], kit: []
  },
  {
    id: 'beplain-sunmuse', ing: 'Tone-up correcting sunscreen', head: 'Beplain',
    product: 'Beplain Sun Muse Tone-up & Correcting Sunscreen 50 ml',
    brief: 'Beplain Sun Muse',
    desc: 'A hybrid tone-up sunscreen with a violet tint that corrects yellow tones.',
    q: 'Beplain Sun Muse tone up correcting sunscreen',
    acts: [], care: [], kit: []
  },
  {
    id: 'chasingrabbit-glow', ing: 'Tone-up sun', head: 'Chasing Rabbit',
    product: 'Chasing Rabbit All About Glow Tone-up Sun 70 ml',
    brief: 'Chasing Rabbit Glow',
    desc: 'A glow tone-up sun in a 70 ml tube with a soft, dewy finish.',
    q: 'Chasing Rabbit All About Glow tone up sun',
    acts: [], care: [], kit: []
  },
  {
    id: 'molvany-milk', ing: 'Step 1 milk cleanser', head: 'Molvany',
    product: 'Molvany Protein Deep Milk Cleanser 200 ml',
    brief: 'Molvany Milk',
    desc: 'A protein milk cleanser for the first cleanse when oil feels too heavy.',
    q: 'Molvany protein deep milk cleanser',
    acts: [], care: [], kit: []
  },
  {
    id: 'bioderma-micellar', amz: 'B002XZLAWM', ing: 'Step 1 micellar water', head: 'Bioderma',
    product: 'Bioderma Sensibio H2O 500 ml',
    brief: 'Bioderma Sensibio H2O',
    desc: 'A micellar water that lifts sunscreen and grime in one 30-second pass.',
    q: 'Bioderma Sensibio H2O micellar water',
    acts: [], care: [], kit: []
  },
  {
    id: 'esnature-rice', ing: 'Step 2 low-pH foam', head: 'Esnature',
    product: 'Esnature Aqua Rice Low-pH Cleansing Foam 160 ml',
    brief: 'Esnature Aqua Rice',
    desc: 'A rice low-pH foam with a soft lather that rinses without a tight feel.',
    q: 'rice low pH cleansing foam',
    acts: [], care: [], kit: []
  },
  {
    id: 'beplain-mung', ing: 'Step 2 low-pH foam', head: 'Beplain',
    product: 'Beplain Mung Bean Low-pH Cleansing Foam 200 ml',
    brief: 'Beplain Mung Bean',
    desc: 'A mung-bean low-pH foam that cleans without stripping, for daily use.',
    q: 'Beplain mung bean low pH cleansing foam',
    acts: [], care: [], kit: []
  },
  {
    id: 'ragom-gel', amz: 'B08DFR5Y57', ing: 'Step 2 gel cleanser', head: 'Ragom',
    product: 'Ragom Celeb Gel to Water Cleanser 170 ml',
    brief: 'Ragom Gel to Water',
    desc: 'A gel that turns watery, best rinsed within 30 seconds and followed by moisturiser.',
    q: 'gel to water cleanser',
    acts: [], care: [], kit: []
  },
  {
    id: 'bttr-milkfoam', ing: 'Step 2 milk to foam', head: 'bttr',
    product: 'bttr Hydra Barrier Cleansing Milk to Foam 150 g',
    brief: 'bttr Milk to Foam',
    desc: 'A milk that foams, for drying days when you want one cleansing step.',
    q: 'milk to foam cleanser hydra barrier',
    acts: [], care: [], kit: []
  },
  {
    id: 'estra-atobarrier', amz: 'B09BHQPYN4', ing: 'Step 2 low-pH foam', head: 'Estra',
    product: 'Estra Atobarrier365 Gentle Foaming Cleanser 150 ml',
    brief: 'Estra Atobarrier365',
    desc: 'A fragrance-free low-pH foam for red, reactive days: lather, leave 20 seconds, rinse.',
    q: 'Atobarrier365 gentle foaming cleanser',
    acts: [], care: [], kit: []
  },
  {
    id: 'zeroid-foam', amz: 'B0793KTZS7', ing: 'Step 2 squeaky-clean foam', head: 'Zeroid',
    product: 'Zeroid Foaming Cleanser 240 ml',
    brief: 'Zeroid Foaming Cleanser',
    desc: 'A foam that lifts oil and grime clean for oily days, rinsed within 30 seconds.',
    q: 'Zeroid foaming cleanser',
    acts: [], care: [], kit: []
  },
  {
    id: 'roundlab-birch', amz: 'B093W78YWZ', ing: 'Step 2 hydrating cleanser', head: 'Round Lab',
    product: 'Round Lab Birch Juice Moisturizing Cleanser 150 ml',
    brief: 'Round Lab Birch',
    desc: 'A birch-sap cleanser that leaves little tightness, good for dry days.',
    q: 'Round Lab birch juice moisturizing cleanser',
    acts: [], care: [], kit: []
  }
];

/* ===== 2026-12-25 Lip care category (5 concerns) — English =====
   Adds the `Lip care` category (👄) to the Q1 home and five lip concerns to FLOW -> RESULTS -> HOME.
   · Results: lip-dry-peel · lip-blister-herpes · lip-corner-cheilitis · lip-bumps-fordyce · lip-uv-tint-lines
   · Product link reuses the existing EN SHOP_LINKS entry `vaseline` (Vaseline Healing Jelly, 100% petrolatum,
     already described for lips). There is no EN lip-balm affiliate entry, so nothing new is invented and no
     comparison card is created — the shopHead names a single product.
   · Cold sores link to the existing OINTMENTS `abreva` (docosanol 10%, OTC antiviral) and carry no shop link. */
(function () {
  var Q1 = FLOW.steps.q1, i;
  function hasCat(id) { for (i = 0; i < Q1.categories.length; i++) if (Q1.categories[i].id === id) return Q1.categories[i]; return null; }
  function addOpt(o) { for (i = 0; i < Q1.options.length; i++) if (Q1.options[i].id === o.id) return; Q1.options.push(o); }
  var hasGroup = false;
  for (i = 0; i < Q1.groups.length; i++) if (Q1.groups[i].id === 'lip') hasGroup = true;
  if (!hasGroup) Q1.groups.push({ id: 'lip', label: 'Lip care' });
  if (!hasCat('lip')) {
    var LIPCAT = { id: 'lip', label: 'Lip care', emoji: '👄', hint: 'Dry · cold sores · corners · UV',
      options: ['lip-dry-peel', 'lip-blister-herpes', 'lip-corner-cheilitis', 'lip-bumps-fordyce', 'lip-uv-tint-lines'] };
    var at = -1;
    for (i = 0; i < Q1.categories.length; i++) if (Q1.categories[i].id === 'skin') at = i;
    if (at > -1) Q1.categories.splice(at + 1, 0, LIPCAT); else Q1.categories.push(LIPCAT);
  }
  addOpt({ id: 'lip-dry-peel', label: 'My lips are dry, peeling or cracked', short: 'Dry, peeling lips', icon: 'flake', group: 'lip', hint: 'Chapping · splitting', result: 'lip-dry-peel' });
  addOpt({ id: 'lip-blister-herpes', label: 'I have a cold sore or small blisters on my lip', short: 'Cold sores & blisters', icon: 'drop', group: 'lip', hint: 'Tingling · fluid-filled blisters', result: 'lip-blister-herpes' });
  addOpt({ id: 'lip-corner-cheilitis', label: 'The corners of my mouth are sore and cracked', short: 'Sore lip corners', icon: 'blush', group: 'lip', hint: 'Angular cheilitis · irritation', result: 'lip-corner-cheilitis' });
  addOpt({ id: 'lip-bumps-fordyce', label: 'I have tiny white or yellow bumps on my lips', short: 'Small lip bumps', icon: 'dots', group: 'lip', hint: 'Fordyce spots · pimples', result: 'lip-bumps-fordyce' });
  addOpt({ id: 'lip-uv-tint-lines', label: 'I want to protect my lips from sun and lip tint stains', short: 'Sun · tint · lines', icon: 'shield', group: 'lip', hint: 'SPF · staining · fine lines', result: 'lip-uv-tint-lines' });

  var LR = [
    {
      id: 'lip-dry-peel', name: 'Dry, peeling and chapped lips', short: 'Dry, peeling lips', badge: 'Lip moisture care',
      status: 'ok', cat: 'lip', act: 'lipcare', acts: ['lipcare'],
      shopIds: ['vaseline'], shopHead: 'Fragrance-free petrolatum for lips',
      ing: 'Fragrance-free petrolatum lip balm',
      ingNote: 'Petrolatum stops water evaporating so flakes and cracks can heal',
      prod: 'Vaseline Healing Jelly (a thin layer on lips)', prodK: 'Lip balm',
      dose: 'Several times a day · after soaking',
      how: [
        'Soak lips with lukewarm water for 3–5 minutes, then gently wipe loosened flakes with a soft tissue',
        'Put a thin layer on damp lips and seal with one more layer'
      ],
      bans: ['Picking flakes or licking your lips', 'Fragrance, menthol or colour lip balms', 'Layering lip tint when lips are already chapped'],
      tip: 'Lips have no oil glands, so they cannot make their own moisture barrier. Licking leaves salivary amylase and other enzymes that dry them further and can lead to exfoliative cheilitis, and picking tears the skin so it heals slowly. Seal with a fragrance-free petrolatum balm, over and over.',
      am: ['Fragrance-free lip balm (thick)'], pm: ['Soak and wipe flakes → seal with lip balm']
    },
    {
      id: 'lip-blister-herpes', name: 'Cold sores and blisters on the lip', short: 'Cold sores & blisters', badge: 'Antiviral cream',
      status: 'sensitive', cat: 'lip', act: 'antiviral', acts: ['antiviral'], tone: 'alert',
      oint: 'abreva', shopIds: [],
      flag: 'This is not ordinary dryness — do not share lip balms or cosmetics and never pop the blisters. If it spreads near the eyes or you have a fever or pus, see a doctor today.',
      ing: 'Docosanol 10% cream',
      ingNote: 'An antiviral that shortens a cold sore when you start it at the first tingle',
      prod: 'Abreva (Docosanol 10%)', prodK: 'Pharmacy ointment',
      dose: '5 times a day · up to 10 days · start at the first tingle',
      how: [
        'From the first tingle, before the blister forms, dab a thin layer with a cotton swab',
        'Use each swab once and wash your hands so you do not spread it to other spots'
      ],
      bans: ['Popping blisters or picking the crust', 'Sharing lip balm, cups or towels', 'Steroid cream or a thick occlusive balm over an active blister'],
      tip: 'A lip blister is usually a cold sore (herpes simplex), not dry skin. An antiviral works best in the first 1–2 days. Keep it away from the eyes — corneal herpes is a risk — and see an eye doctor if your eye turns red or stings.',
      am: ['Antiviral cream (with a cotton swab)'], pm: ['Antiviral cream (with a cotton swab)']
    },
    {
      id: 'lip-corner-cheilitis', name: 'Sore, cracked mouth corners (cheilitis)', short: 'Sore lip corners', badge: 'Mouth-corner care',
      status: 'sensitive', cat: 'lip', act: 'lipcare', acts: ['lipcare'],
      shopIds: ['vaseline'], shopHead: 'Fragrance-free petrolatum for lips',
      ing: 'Fragrance-free petrolatum lip balm',
      ingNote: 'A plain occlusive protects the raw corners without stinging',
      prod: 'Vaseline Healing Jelly (a thin layer on lips)', prodK: 'Lip balm',
      dose: 'Several times a day · after brushing and meals',
      how: [
        'After brushing, dry the corners well so saliva does not pool there, then seal with a thin layer',
        'Stop the lip product you suspect and any fragranced or menthol products right away'
      ],
      bans: ['Fragrance, menthol, citrus or cinnamon lip products', 'Licking your lip corners', 'Harsh toothpaste with strong flavour or foaming agents'],
      tip: 'Cracked corners mix fungal (Candida) or bacterial infection (angular cheilitis), low vitamin B or iron, and irritation from fragrance, toothpaste, citrus or cinnamon (contact cheilitis). If fragrance-free moisture has not helped in 2 weeks, see a dermatologist or ENT doctor to check the cause.',
      am: ['Fragrance-free lip balm (corners too)'], pm: ['Dry corners after brushing → lip balm']
    },
    {
      id: 'lip-bumps-fordyce', name: 'Tiny bumps on the lips (Fordyce spots)', short: 'Small lip bumps', badge: 'Lip bumps — tell apart',
      status: 'ok', cat: 'lip', act: 'lipcare', acts: ['lipcare'],
      shopIds: [],
      cmp: { head: 'Fordyce spots vs pimple · cold sore', rows: [
        { k: 'Fordyce spots', v: 'Tiny white or yellow dots · painless · often in groups on both sides · do not squeeze' },
        { k: 'Pimple (folliculitis)', v: 'Red, swollen and sore · squeezing makes it worse · ask a pharmacist about an antibiotic ointment' },
        { k: 'Cold sore', v: 'Clustered blisters that tingle or itch → start an antiviral cream at the first tingle' }
      ] },
      ing: 'Gentle cleansing + fragrance-free moisture',
      ingNote: 'Fordyce spots are normal oil glands showing through — no squeezing or treatment needed',
      prod: 'Fragrance-free lip balm · gentle cleansing', prodK: 'Home care',
      dose: '2–3 times a day · lightly',
      how: ['Do not rub your lips — rinse gently with lukewarm water', 'Keep lips from drying out with fragrance-free moisture'],
      bans: ['Squeezing, pricking with a needle or picking', 'Lip scrub, exfoliants or peeling', 'Layering heavy colour lip products'],
      tip: 'Small white or yellow dots in a cluster with no pain or itch are most likely Fordyce spots (normal oil glands). They do not fade, but they do no harm — squeezing only leaves inflammation and scars. See a doctor if a bump grows, turns red, bleeds or oozes.',
      am: ['Light fragrance-free moisture'], pm: ['Light fragrance-free moisture']
    },
    {
      id: 'lip-uv-tint-lines', name: 'Lip sun damage, tint stains and fine lines', short: 'Sun · tint · lines', badge: 'Lip UV care',
      status: 'ok', cat: 'lip', act: 'lipcare', acts: ['lipcare'],
      shopIds: ['vaseline'], shopHead: 'Fragrance-free petrolatum for lips',
      ing: 'SPF lip balm + fragrance-free moisture',
      ingNote: 'SPF prevents actinic cheilitis, while plain occlusive moisture softens fine lines',
      prod: 'SPF 15–30 lip balm (outdoors)', prodK: 'Lip care',
      dose: '20 minutes before going out · reapply every 2 hours',
      how: [
        'Apply SPF 15–30 lip balm 20 minutes before going outside and reapply every 2 hours',
        'Remove lip tint and lipstick fully with a dedicated remover, then seal with fragrance-free balm at night'
      ],
      bans: ['Relying on a shiny balm without SPF outdoors', 'Wiping off lip tint with water only', 'Fragrance, menthol or retinol lip products'],
      tip: 'Lips have fewer melanin cells than skin, so UV hits them hard and leads to actinic cheilitis, staining and fine lines. Wear SPF lip balm in spring and summer, and on snowy or cloudy winter days too. At night, sealing with peptides, ceramides or plain petrolatum helps soften fine lines.',
      am: ['SPF lip balm'], pm: ['Lip remover → seal with fragrance-free balm']
    }
  ];
  var has = {};
  for (i = 0; i < RESULTS.length; i++) has[RESULTS[i].id] = true;
  for (i = 0; i < LR.length; i++) if (!has[LR[i].id]) RESULTS.push(LR[i]);

  var LH = {
    'lip-dry-peel': ['Do not lick your lips — top up a fragrance-free balm instead', 'Soak flakes before gently wiping — never pick', 'Keep indoor humidity at 40–60% and drink water often'],
    'lip-blister-herpes': ['Leave blisters alone — do not pop them', 'Use your own lip balm, cup and towel', 'Dab with a cotton swab and wash hands · keep it away from the eyes'],
    'lip-corner-cheilitis': ['Do not lick the corners — dry them after brushing', 'Pause fragranced, menthol or citrus lip products', 'Thin fragrance-free moisture · see a doctor if it lasts over 2 weeks'],
    'lip-bumps-fordyce': ['Do not squeeze or prick the bumps', 'Skip lip scrub and exfoliants — use fragrance-free moisture', 'See a doctor if it grows, hurts or bleeds'],
    'lip-uv-tint-lines': ['SPF lip balm 20 minutes before going out, reapply every 2 hours', 'Remove lip tint fully with a dedicated remover', 'Seal with fragrance-free balm at night']
  };
  for (var k in LH) if (LH.hasOwnProperty(k)) HOME[k] = LH[k];
})();

    return { d: { FLOW: FLOW, RESULTS: RESULTS, RED_FLAGS: RED_FLAGS, LOG_STATES: LOG_STATES, HOME: HOME, HOMECARE_BASE: HOMECARE_BASE, CONFLICTS: CONFLICTS, MIX_RULES: MIX_RULES, OINTMENTS: OINTMENTS, OINT_RULES: OINT_RULES, OINT_TIPS: OINT_TIPS, REVIEW_NOTE: REVIEW_NOTE, CARE: CARE, HYDRATION: HYDRATION, BARRIER: BARRIER, BRIGHT: BRIGHT, WRINKLE: WRINKLE, EXFOL: EXFOL, SOOTHE: SOOTHE, ANTIOX: ANTIOX, SYNERGY: SYNERGY, BANS: BANS, PRODUCTS: PRODUCTS, ACT_WORDS: ACT_WORDS, CONFLICT_WARN: CONFLICT_WARN, SHOP_NOTE: SHOP_NOTE, NAVER_NOTE: NAVER_NOTE, SHOP_LINKS: SHOP_LINKS, COSMETIC_PICKS: COSMETIC_PICKS, COMPARE: COMPARE, ROUTINE_BASE: ROUTINE_BASE, BODY_WASH: BODY_WASH },
             f: { actsOf: actsOf, guessActs: guessActs, homeOf: homeOf, productById: productById, resultById: resultById, stateById: stateById } };
  })();

  return { ko: ko, en: en };
})();

/* 예전 코드·검사 스크립트가 data.js의 이름을 그대로 읽을 수 있게 한국어 자료를 먼저 올려 둡니다.
   app.js가 언어를 고르면 useLang()이 같은 이름을 그 언어의 자료로 바꿉니다. */
var FLOW = ISG_DATA.ko.d.FLOW, RESULTS = ISG_DATA.ko.d.RESULTS, RED_FLAGS = ISG_DATA.ko.d.RED_FLAGS,
    LOG_STATES = ISG_DATA.ko.d.LOG_STATES, HOME = ISG_DATA.ko.d.HOME, HOMECARE_BASE = ISG_DATA.ko.d.HOMECARE_BASE,
    CONFLICTS = ISG_DATA.ko.d.CONFLICTS, MIX_RULES = ISG_DATA.ko.d.MIX_RULES, OINTMENTS = ISG_DATA.ko.d.OINTMENTS,
    OINT_RULES = ISG_DATA.ko.d.OINT_RULES, REVIEW_NOTE = ISG_DATA.ko.d.REVIEW_NOTE, CARE = ISG_DATA.ko.d.CARE,
    HYDRATION = ISG_DATA.ko.d.HYDRATION, BARRIER = ISG_DATA.ko.d.BARRIER, BRIGHT = ISG_DATA.ko.d.BRIGHT,
    WRINKLE = ISG_DATA.ko.d.WRINKLE, EXFOL = ISG_DATA.ko.d.EXFOL, SOOTHE = ISG_DATA.ko.d.SOOTHE,
    ANTIOX = ISG_DATA.ko.d.ANTIOX, BANS = ISG_DATA.ko.d.BANS, PRODUCTS = ISG_DATA.ko.d.PRODUCTS,
    ACT_WORDS = ISG_DATA.ko.d.ACT_WORDS, CONFLICT_WARN = ISG_DATA.ko.d.CONFLICT_WARN,
    SHOP_NOTE = ISG_DATA.ko.d.SHOP_NOTE, SHOP_LINKS = ISG_DATA.ko.d.SHOP_LINKS,
    ROUTINE_BASE = ISG_DATA.ko.d.ROUTINE_BASE, BODY_WASH = ISG_DATA.ko.d.BODY_WASH;
var actsOf = ISG_DATA.ko.f.actsOf, guessActs = ISG_DATA.ko.f.guessActs, homeOf = ISG_DATA.ko.f.homeOf,
    productById = ISG_DATA.ko.f.productById, resultById = ISG_DATA.ko.f.resultById,
    stateById = ISG_DATA.ko.f.stateById;
