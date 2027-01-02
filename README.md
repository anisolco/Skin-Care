# ANISOL SKIN GUIDE — 웹 공개용 패키지

`miniapps/skin-guide/`(피클 미니앱)를 인스타 팔로워 등 불특정 다수가 브라우저에서 바로 쓰는
**정적 웹사이트**로 옮긴 패키지입니다. 지금은 피부 고민 65가지 · 결과 카드 175개 · 성분 54종 · 약국 연고 20종(영어 17종)을 담고 있습니다. 서버·백엔드 없이 GitHub Pages 같은 정적 호스팅에 그대로 올리면 동작합니다.

## 핑크 픽셀 · 에디토리얼 키치 제품 비교 가독성 4가지 (2027-01-02, `?v=20270102i`)

- **요청**: 사용자가 방금 배포한 `골드 쉬머 글라스` 제품 비교 화면 가독성 개선을 보고 `"다른 테마도 가독성있게 변경해줘."` → 같은 4가지를 `html[data-theme="pink"]` · `html[data-theme="kitsch"]` 안에서만, 각 테마 색감에 맞춰 반영했습니다. **`shimmer` 블록·`data.js`·`i18n.js`·문구·링크·기능 무변경**(`app.js`는 로고 `?v=` 쿼리만, `styles.css` 끝에 pink·kitsch 전용 블록 추가).
- **① 안내문·각주·제휴 고지 대비 강화 + 하단 고지 카드 박스(`.deep-foot`)**
  - **pink**: 흐린 회보라 `#7A6167` → 진한 플럼 잉크 `#4B3238`(본문 `#FAF3F0` 위 **5.13 → 10.56:1**), `.mast-p` `#553740`(9.54:1), `.prc-pos`·`.prc-where`·`.prc-note`·`.prc-line` `#5A3A42`(카드 `#FFFDFC` 위 9.77:1), 작은 핑크 글자 `.prc-brand`·`.prc-line b`(느낌 줄 제외) `#8C4857`(4.53 → 6.51:1). `.prc-lead` 10.5→11px·`font-weight:500`. 하단 박스는 연한 핑크·화이트 그라데이션(`#FFFDFC → #FDF4F5`), 1px 핑크 테두리 `#E3C0C4`, 라운드 16px, 흰 상단 하이라이트 + 플럼 소프트 섀도우. 구분선은 핑크 점선 `#E3C0C4`/`#EBD9D4`.
  - **kitsch**: 회갈색 `#6B5B54` → 짙은 잉크 브라운 `#3A2C26`(본문 `#FBF6EB` 위 **6.00 → 12.42:1**), `.mast-p` `#2A211F`(14.59:1), `.prc-pos`·`.prc-where`·`.prc-note`·`.prc-line` `#4A3A32`(카드 `#FFFDF7` 위 10.63:1), 토마토 레드 `.prc-line b`(느낌 줄 제외) `#D94436` → 딥 토마토 `#B3352A`(4.27 → 5.97:1). `.prc-lead` 10.5→11px·`font-weight:500`. 하단 박스는 키치 카드 문법 그대로 **오프화이트 `#FFFDF7` + 1.5px 하드 블랙 테두리 `#2A211F` + 3px 3px 0 하드 섀도우**, 라운드 14px. 구분선은 잉크 점선 `rgba(42,33,31,.42)`/`.26`.
- **② 비교 카드 '공개 함량' 두 줄 정리** — 두 테마 모두 `.prc-fact`를 CSS 그리드(`64px minmax(0,1fr)`, 360px 이하 52px)로 바꿔 핵심 함량은 윗줄, 부가 설명(`나이아신 2%가 4번째…`)은 값 칸 아래 줄로 내렸습니다(마크업 변경 없음). 첫 함량 값 10.5px, 행 사이 구분선은 pink `rgba(168,96,111,.20)` · kitsch `rgba(42,33,31,.14)`.
- **③ `10ml당` 단가 칩 + `쿠팡에서 보기 →` 전체 폭 버튼**
  - **pink**: `10ml당` 라벨 `#8C4857` 굵게, 값은 진한 플럼 `#3A2329` + **핑크 틴트 칩**(`#F6E2E5`, 안쪽 1px 링 `rgba(168,96,111,.42)`, 11.5px/800, 라운드 8px). `.prc-go`는 전체 폭 핑크 틴트 버튼(`rgba(168,96,111,.10)`, 테두리 `rgba(168,96,111,.42)`, 글자 `#8C4857`, 최소 높이 40px, 라운드 10px).
  - **kitsch**: `10ml당` 라벨 딥 토마토 `#B3352A` 굵게, 값은 검정 잉크 `#2A211F` + **버터 옐로 칩**(`#FCEFC6`, 안쪽 1px 링 `#E2C87F`). `.prc-go`는 전체 폭 토마토 틴트 버튼(`rgba(217,68,54,.10)`, 테두리 `rgba(217,68,54,.45)`, 글자 `#B3352A`, 최소 높이 40px). 병행 가격 카드 `.prc-btn`도 최소 높이 40px·라운드 10px, `.prc-btn-cp`는 같은 틴트, `.prc-btn-oy`는 진한 단색(pink `#A8606F→#8C4857`, kitsch `#D0402F→#A82F25`, 흰 글자 4.5:1 이상).
- **④ 배경 장식 겹침** — pink는 실버 픽셀 광택 그라데이션, kitsch는 14px 미세 도트 결이 모두 글자 뒤에만 있어 겹치는 요소가 없어 변경하지 않았습니다.
- **검증**: 로컬 헤드리스 Chromium(390×844 / 520×945 / 1920×945 + EN `?cmp=retinol&lang=en`) — `pink`·`kitsch` 콘솔 오류 0, 카드 텍스트 넘침·가로 넘침 0, `.prc-go` 높이 40px, 카드 그리드 두 줄 유지. **`shimmer`는 수정 전과 픽셀 동일**(390·520·1920·EN 4장 diff 0). 성분 상세(`deepmore`) 안 비교 캐러셀도 확인. 라이브 `?v=20270102i` 캡처 `downloads/skinguide_pink_readability_cmp.png`·`downloads/skinguide_kitsch_readability_cmp.png`.
- **미확인**: 실제 휴대폰·피클 미니앱(`pickle://`) 직접 열람은 하지 못했습니다(390px 폭은 로컬 헤드리스 Chromium의 폰트 폴백 렌더).

## 골드 쉬머 글라스 제품 비교 가독성 4가지 (2027-01-02, `?v=20270102h`)

- **요청**: 사용자가 `골드 쉬머 글라스` 테마의 **제품 비교 화면(`?cmp=retinol`)** 스크린샷을 보내며 가독성 개선 4가지를 묻고, `4가지 전부 바로 반영해서 배포 (추천)`으로 승인 → 모두 `html[data-theme="shimmer"]` 안에서만 반영했습니다(`pink`·`kitsch`, `data.js`, 문구·기능 무변경).
- **① 배경 위 안내문·각주·제휴 고지 대비 강화 + 하단 고지 프로스트 크림 박스**
  - `.mast-p`·`.prc-lead`(비교 카드 위 안내 2줄)·`.prc-count`·`.prc-foot`·`.shop-note`(쿠팡 파트너스 고지)·`.review-note`(참고 기준)·`.foot-note`(의학 면책)·`.legal-links`/`.legal-link` 색을 회갈색 `#635347`에서 **진한 에스프레소 `#33241B`~`#3A2A20`**으로 올렸고, `.prc-lead`는 10.5→11px·`font-weight:500`, `.prc-pos`·`.prc-where`·`.prc-note`·`.prc-line`은 `#3E2D22`로 맞췄습니다.
  - 비교 화면(`viewDeep`)의 하단 4블록(`shop-note`·`review-note`·`foot-note`·`legal-links`)을 `<div class="deep-foot">`로 묶어 shimmer에서만 **연한 프로스트 크림 박스**(`rgba(255,252,246,.76)`, 1px 골드 테두리 `rgba(188,146,86,.55)`, 라운드 16px, 안쪽 여백 14px 14px 12px, `backdrop-filter: blur(10px)`, 흰 상단 하이라이트 + 브론즈 섀도우)로 감쌌습니다. 안쪽 구분선은 얇은 점선. `deep-foot`는 다른 테마에서 스타일이 없어 픽셀 동일(회귀 없음)입니다.
- **② 비교 카드 '공개 함량' 두 줄 정리** — `.prc-fact`를 shimmer에서만 CSS 그리드(`64px minmax(0,1fr)`, 360px 이하 52px)로 바꿔 핵심 함량(`레티놀 0.03%…`)은 윗줄, 부가 설명(`나이아신 2%가 4번째…`)은 **값 칸 아래 줄**로 내렸습니다(마크업 변경 없음). 첫 함량 값은 10.5px, 행 사이 얇은 골드 구분선 `rgba(188,146,86,.22)`, 줄간격 1.48~1.5.
- **③ `10ml당` 단가 강조 + `쿠팡에서 보기 →` 버튼화** — `prcFact()`에 행 클래스 인자를 추가해 10ml당 행에만 `.prc-per`를 붙이고, 값(`6,983원`·`5,000원`…)을 **굵은 에스프레소 `#201611` + 샴페인 골드 칩**(`rgba(224,190,136,.48)`, 패딩 1px 8px 2px, 라운드 8px), 라벨은 `#7A5226` 굵게 했습니다. `.prc-go`는 전체 폭 **버건디 틴트 버튼**(`rgba(146,56,62,.09)`, 테두리 `rgba(146,56,62,.36)`, 글자 `#7C2C32`, 라운드 10px, 700, 최소 높이 40px)으로, 병행 가격 카드의 `.prc-btn-cp`도 같은 틴트로 맞췄습니다.
- **④ 십자 반짝임(`+`) 위치 정리** — `body::before` SVG 안 반짝임 12개를 **상단 헤더 위 여백(y 11~21, x 111~405)** 3개와 **맨 좌·우 바깥 여백(x 4~14 / 507~517, 0.8~2.7%)** 9개로만 다시 배치했습니다(광채·보케·빛줄기·비네트는 그대로). 넓은 화면 좌우 페이드 마스크 폭만 30px → 12px로 줄여 여백 반짝임이 보이게 했습니다. 390·520·1920 폭에서 본문 글자 줄과 겹침 0건(캐러셀 밖으로 잘린 카드 텍스트 제외) 확인.
- **검증**: 로컬 헤드리스 Chromium(390×844 실제 폰 폭 / 520×945 / 1920×945)으로 확인 — 콘솔 오류 0, `kitsch`·`pink`의 `?cmp=retinol` 화면이 수정 전과 **픽셀 동일**, shimmer `Aa` 아주 크게(`xl`)에서도 카드 레이아웃 유지. 라이브 `?v=20270102h` Chrome(1920, 앱 컬럼 520px) 캡처 `downloads/skinguide_shimmer_readability_cmp.png`·`downloads/skinguide_shimmer_readability_home.png`.
- **미확인**: 실제 휴대폰·피클 미니앱 화면(`pickle://`) 직접 열람은 하지 못했습니다(390px 폭은 로컬 헤드리스 Chromium의 Noto Sans CJK 폴백 폰트 렌더라서 기기 Pretendard와 자간이 조금 다를 수 있음).

## 골드 쉬머 글라스 B안 광채·대비 강화 (2027-01-02, `?v=20270102g`)

- **요청**: 사용자가 `downloads/anisol_app_glow_compare.png` 맨 오른쪽 **B안(골드 쉬머 글라스)**을 콕 짚어 `"여기서 맨 오른쪽 디자인이 좋은데"`라고 피드백 → `html[data-theme="shimmer"]` 스타일만 강화했습니다(`pink`·`kitsch`, `data.js`, 기능·문구는 무변경).
- **배경** (`body` + 고정 `body::before`):
  - 장식 레이어를 **앱 컬럼 폭 `min(100vw, 520px)`에 맞춰 가운데 정렬**했습니다(`background-size: min(100vw, 520px) 100%; background-position: 50% 0;`). 예전에는 1920 뷰포트 전체에 퍼져 앱 컬럼 안이 밋밋했는데, 이제 넓은 화면에서도 빛줄기·보케·반짝임이 컬럼 안에 또렷하게 보입니다. 600px 이상에서는 좌우 끝 페이드 마스크(`mask-image`)로 컬럼 밖 베이스와 이어집니다.
  - 실크 베이스 `#F1E3CA → #E9D5B3 46% → #E0C79E`, 대각선 샴페인-골드 빛줄기 두 가닥(하이라이트 `rgba(255,249,232,.88)`), 보케 오브 6개(컬럼 비율 % 타원, 최고 `rgba(255,251,236,.92)`), **진주빛 십자 반짝임 10개**(SVG 한 겹 데이터 URI), 브론즈 코너 비네트(코너부 약 `#C9AD82`).
- **카드 유리 질감**: 프로스트 크림 `rgba(255,253,248,.88) → rgba(255,250,241,.78)`, **상단 흰 유리 림 2px**(`border-top-width: 2px` + `inset 0 2px 0 rgba(255,255,255,.96)`), 하단 골드 테두리 `rgba(186,140,78,.62)`, 브론즈 드롭 섀도우 `0 16px 30px -8px rgba(104,68,30,.30)`.
- **에스프레소 · 버건디 포인트**:
  - 카테고리 카드: **선택(`.catcard.on`/`:active`) 또는 아무것도 고르지 않았을 때 첫 카드(피부)**가 딥 에스프레소 글라스(`rgba(50,36,27,.94) → rgba(32,22,17,.93) → rgba(25,17,13,.95)`) + 샴페인 골드 테두리·크림색 이름·골드 이모지 원·골드 `N개 선택` 배지. 첫 카드 강조는 `:has()` 미지원 기기에서는 그냥 유리 카드로 폴백합니다.
  - `오늘의 성분`: 아이콘 타일을 에스프레소 글라스 + 골드 아이콘, 태그는 홀수 샴페인 골드 칩(에스프레소 글자)·짝수 에스프레소 칩(골드 글자), 제목 형광펜 `--hl`을 `rgba(224,190,136,.85)`로 강화.
  - `RED FLAG` 안내: 헤더 바를 에스프레소 + 골드 `RED FLAG` 배지(B안 TIP 바와 같은 대비), 본문은 로즈 틴트 유리.
  - CTA: 활성 `#AC4B52 → #92383E → #7C2C32` + 골드 테두리·상단 하이라이트·깊은 섀도우 / **비활성(`0개 선택 · 다음으로`)도 로즈 브론즈 `#8F5C5C → #7D4C4E → #704246`** + 골드 테두리(활성과는 채도·그림자·글자 밝기로 구분). `선택 초기화`·뒤로가기·진행 막대·탭바 활성도 골드/버건디로 정리.
- **검증**: 라이브 `?v=20270102g` Chrome(1920 뷰포트, 앱 컬럼 520px)에서 `shimmer` 홈(기본·선택 후·스크롤 아래 RED FLAG)·카테고리 선택 화면·비교(`?cmp=retinol`)·`Aa` 패널·EN 홈을 확인했고, 계산값으로 배경 레이어 13겹·`background-size 520px 100%`·CTA/카드/태그 색을 확인했습니다. 스크린샷 `downloads/skinguide_shimmer_v2_home.png`·`downloads/skinguide_shimmer_v2_cmp.png`.
- **미확인**: 390px 실제 휴대폰 뷰포트·실기기 렌더는 브라우저 도구가 1920 데스크톱 뷰포트 고정이라 직접 열지 못했습니다(비율 % 타원·`min(100vw,520px)`·SVG `preserveAspectRatio=none`으로 같은 비율이 되도록 설계, Python 근사 프리뷰 390×844로 확인). 피클 미니앱 화면(`pickle://`)도 직접 열지 못했고 `mini-app update` 성공(8파일)으로 동기화만 확인했습니다.

## 컬러 테마 3종 정리 — 핑크 픽셀 · 에디토리얼 키치 · 골드 쉬머 글라스 (2027-01-02, `?v=20270102c`)

- **요청**: `"맨처음 핑크 픽셀이랑 그다음 키치스타일 그다음 오늘꺼 이렇게 3가지로해줘."` — `Aa` 패널의 컬러 테마를 정확히 3개 버튼으로 정리했습니다.
- **3종**
  1. `핑크 픽셀` — 키 `pink`, EN `Pink Pixel`. 2026-12-30 이전 기본 테마였던 **빈티지 핑크 픽셀**을 git 원본(`d83880b^`) 값 그대로 복원했습니다. 배경 `#FAF3F0`·카드 `#FFFDFC`·잉크 `#4B3238`·보조 `#7A6167`·포인트 `#A8606F`·테두리 `#DEBFBD`, 실버 픽셀 광택(holo `rgba(246,226,229,.55)`). 헤더·시작/완료 카드 로고는 d83880b에서 삭제됐던 픽셀 캐릭터 `silver-heart-head.jpg`·`silver-heart.jpg`를 그대로 되살려 `pink`일 때만 씁니다.
  2. `에디토리얼 키치` — 키 `kitsch`, EN `Editorial kitsch`, **기본값**. 무변경(배경 `#FBF6EB`·토마토 `#D94436`·버터 `#F4D35E`·하드 테두리 `#2A211F`·`3px 3px 0` 하드 섀도우).
  3. `골드 쉬머 글라스` — 키 `shimmer`, EN `Gold Shimmer Glass`, 신규. 샴페인-베이지 실크 `#ECDBC2`→`#DDCDB6`, 프로스트 글라스 카드(`rgba(255,252,246,.78~.90)` + `backdrop-filter: blur(12px)` + 흰 상단 유리 림 + 골드 하단 테두리 `rgba(188,146,86,.52)` + 브론즈 드롭 섀도우), 에스프레소 글라스(`rgba(32,22,17,.88)` + 샴페인 골드 `#E0BE88` — 플로팅 `← 전체 카테고리` 버튼·토스트), 버건디 로즈 `#92383E` CTA·선택 상태, 골드 라인 프로스트 탭바, 잉크 `#201611`, 보조 `#635347`(샴페인 배경 위 4.5:1 이상). 배경은 고정 `body::before` 레이어 하나로 대각선 골든 빛줄기 2가닥·보케 오브 6개·가장자리 진주빛 반짝임 8개·브론즈 비네트를 그리고, 본체는 `background-attachment: fixed` 실크 그라데이션입니다.
- **제거·폴백**: `cream`(크림 화이트)·`sage`(세이지 그린)·`dark`(다크 모드) 버튼과 CSS 변수 블록을 삭제했습니다. `THEME_LEVELS = ['pink','kitsch','shimmer']`, 기본 `kitsch`. 저장된 `sg_theme`이 셋이 아니면(예전 `cream`·`sage`·`dark`) `index.html` `<head>` 스크립트가 본문 전에 `data-theme="kitsch"`로 열고, `app.js`의 `readPref`도 빈 값 → `shownTheme()`이 `kitsch`를 돌려줍니다. `applyView()`는 항상 `data-theme`을 붙이므로 기기 다크 모드 `@media (prefers-color-scheme: dark)` 변수 블록이 `pink`·`kitsch`·`shimmer`를 덮지 않습니다(`html[data-theme]` 특이도 0,1,1 > `:root` 0,1,0). 세 라이트 테마의 고민 썸네일(`--th-*`)도 라이트 값으로 고정했습니다.
- **바꾸지 않은 것**: `data.js` 무변경(md5 `8761cd5275ddb36cddb52599e1884a01`), 제품·가격·제품 링크·딥링크·기능 무변경, `에디토리얼 키치` 스타일·글자 크기 3단계·영어판 로직 무변경.
- **검증**(라이브 `https://anisolco.github.io/Skin-Care/?lang=ko&v=20270102b`): `Aa` 패널 버튼이 정확히 3개(핑크 픽셀·에디토리얼 키치·골드 쉬머 글라스 / EN `Pink Pixel`·`Editorial kitsch`·`Gold Shimmer Glass`), 3종 전환·새로고침 유지 확인. `pink` 계산값이 git 원본과 일치(배경 `rgb(250,243,240)`, 카드 `rgb(255,253,252)`·테두리 `1px rgb(235,217,212)`, 탭바 `2px rgb(235,217,212)`·체커 없음, 헤더 `silver-heart-head.jpg`, 메타 테마색 `#FAF3F0`). `kitsch` 계산값 무변경(종이 `#FBF6EB`, 카드 `2px rgb(42,33,31)`·반경 14/16px·`3px 3px 0 rgb(42,33,31)` 섀도우, 탭바 체커보드, 헤더 `logo-anisol-skin-mark.png`). `shimmer` 홈·비교(`?cmp=retinol`)·연고·성분표 검색·결과 화면을 스크린샷으로 확인. 첫 배포(`20270102a`, `6165a65`)에서 배경 그라데이션이 `body`의 옛 `background-size: 14px 14px`를 물려받아 14px 가로 줄무늬가 보여 `background-size: 100% 100%; background-repeat: no-repeat`를 넣어 고쳤습니다(`20270102b`, `a20cae0`). 실기기(390px 폭·다크 모드 기기)·미니앱 화면은 이번에 직접 보지 못했습니다.
- **헤더 넘침 방지**: 골드 쉬머 헤더 로고(`.mast-top .mascot.xs`)를 30px로 유지해 390px 폭에서 헤더 한 줄 합(357.9px ≤ 358px)이 넘치지 않게 했습니다(`20270102c`, `6d0ae33`).
- **캐시**: `20261231b` → `20270102c` (`index.html`·`en/index.html`·`privacy.html`·`manifest.json`·`sw.js` 머리말·`app.js` 로고 `?v=`).
- **파일**: `miniapps/skin-guide/`·`releases/skin-guide-web/`의 `index.html`(헤드 스크립트), `app.js`(테마 목록·기본값·`shownTheme`/`applyView`·`mascot`/`headIcon`·패널), `i18n.js`(라벨), `styles.css`(옛 테마 제거 + 핑크 픽셀·골드 쉬머 글라스 블록), `silver-heart.jpg`·`silver-heart-head.jpg`(복원).

## 「이 순서 저장」 — 단계별 내 제품 선택 · 없는 제품 직접 추가 (2026-12-31, `?v=20261231b`)

- **요청**: 사용자 스크린샷 2장 + `"이 순서저장은 아래 제품에서 선택해서 내순서가 저장되게하고 제품이 없는 경우 사용자가 추가할수있게해줘."`
- **추천 제품 카드 토글**: 결과 화면의 5단계 루틴(복합 고민 통합 루틴 · 단일 얼굴 고민 루틴) 안 `이 단계 추천 제품` · `이 단계 고민 추천` 카드마다 `+ 내 순서 선택` 버튼(EN `Select`)을 붙였습니다. 누르면 `✓ 선택됨`(EN `✓ Selected`)으로 바뀌고 한 단계에 여러 제품을 고를 수 있습니다(다시 누르면 해제). 약국 연고 카드도 같습니다.
- **단계별 요약 + 직접 추가**: 단계마다 `내 순서 · 이 단계` 요약(고른 제품 칩 · `×` 빼기 · `N개 선택`)과 `+ 없는 제품 직접 추가` 입력(제품명 + `추가`, Enter 가능)이 늘 보입니다 — 추천 제품이 없거나 접혀 있어도 접근됩니다.
- **저장**: 고른 제품은 `sg_order_sel[루틴키]` 초안에 바로 저장되고, `이 순서 저장`을 누르면 `sg_order.steps[n].picks`(여러 개) + `choice`(첫 번째)로 함께 저장됩니다. `DAILY ORDER` 카드 도우미 문구에 `(현재 N개 선택)`이 실시간으로 붙습니다. 고른 제품이 없는 단계는 단계의 일반 추천 문구(`line`)로 보입니다.
- **제품함 「오늘 바를 순서」**: 단계마다 고른 제품을 모두 `내 제품` / `직접 추가` 태그와 함께 보여 주고 `×`로 바로 뺄 수 있으며, `제품 고르기·추가`(구 `제품 바꾸기`)에서 후보를 여러 개 토글하거나 직접 추가할 수 있습니다. 예전 형식(`choice` 하나) 저장본도 그대로 읽습니다.
- **캐시**: `20261231a` → `20261231b`.

## 내 기록 '오늘 기록' 제거 + 올리브영 제휴 링크 5종 (2026-12-31, `?v=20261231a`)

- **요청 1**: 사용자 스크린샷 + `"오늘 기록 빼기"` — `내 기록` 탭 맨 위의 `오늘 기록 · 10초` 입력 카드(붉은기·건조함·각질·트러블 · `오늘 기록 저장`)와 그 아래 `어제와 비교` 카드를 뺐습니다. 달력이 맨 위에 옵니다. 지난 기록·달력·내 고민·케어 순서·최근 기록과 기기에 저장된 `sg_log_d*` 기록은 그대로입니다. 영어판도 같은 화면(`viewLog`)을 쓰므로 함께 빠집니다.
- **요청 2**: 사용자가 올리브영 큐레이터 대시보드에서 직접 발급해 보낸 `oy.run` 단축 링크 5종을 한국어판 `data.js`에만 등록(EN 아마존·iHerb 링크는 무변경).
  - 립케어 4종 — 립 오일 `롬앤 쥬시 플래시 립 오일` 4.5g 10,900원(`oy.run/4PKb0V10oUcMIl`) · 립 밤 `바이오더마 아토덤 립스틱 1+1 기획` 4g×2 12,300원(`oy.run/RIrlUBmzhDoN4n`) · 립 마스크 `에뛰드 진저슈가 오버나이트 립 마스크` 15g 9,900원(`oy.run/bjeHk1DGP21YuX`) · 립 에센스 `토리든 솔리드인 세라마이드 립 에센스 11ml 어워즈 한정기획(+컬러 립 3ml)` 8,000원(`oy.run/wMmVqWrc1hObxy`) → SHOP_LINKS `lip-bioderma-atoderm` · `lip-etude-gingersugar-mask` · `lip-torriden-solidin-essence` · `lip-romand-juicy-oil` + 비교 카드 `lip-care`(5종, 기존 바세린 립테라피 스틱 포함) · `입술 건조·각질·갈라짐` 결과를 이 비교 카드로 연결.
  - 베타글루칸 1종 — `앰플엔 센텔카밍샷 시카진정앰플` 100ml 19,900원(`oy.run/CQIHJ1p8lZ1b5T`, 전성분 3번째 글리세린 · 6번째 베타-글루칸) → SHOP_LINKS `ampoule-n-centella-shot` + 비교 카드 `beta-glucan`(기존 쿠팡 링크 아이유닉 베타글루칸 세럼과 2종 비교) · `베타글루칸 보습·진정` 결과와 보습 성분표 베타글루칸의 대표 제품을 이 카드로 변경.
  - 딥링크: `?lang=ko&item=lip-bioderma-atoderm` · `?lang=ko&item=lip-etude-gingersugar-mask` · `?lang=ko&item=lip-torriden-solidin-essence` · `?lang=ko&item=lip-romand-juicy-oil` · `?lang=ko&item=ampoule-n-centella-shot` · `?lang=ko&cmp=lip-care` · `?lang=ko&cmp=beta-glucan`. `app.js` 의 `deepHitOfLink` 가 쿠팡 `url` 없이 `oy` 배열만 있는 제품도 그 카드로 강조하도록 보강.
  - 전성분 순위를 확인하지 못한 립 제품·아이유닉은 `disclosed`·`posText` 를 `미확인`으로 두었습니다(지어내지 않음).
- **캐시**: `20261230b` → `20261231a` (`index.html`·`en/index.html` 포함, `manifest.json`·`sw.js` 머리말·`privacy.html`·`app.js` 로고 `?v=`).

## 1안 · 에디토리얼 키치 테마 + 새 로고 (2026-12-30)

- **요청**: 사용자가 앱 테마 **`1안 · 에디토리얼 키치`**(미리보기 CSS `work/skinguide-soli-preview/opt1.css`)와 대표 로고 **`2안 · 볼드 산세리프 크림 스미어`**(`downloads/icon_cream_2_anisol_sans_bold.png`)를 확정해 앱·공개 웹·피클 미니앱에 한 번에 반영했습니다.
- **팔레트**: 배경 `#FBF6EB` + 14px 미세 도트 결, 카드 본문 `#FFFDF7`, 잉크·2px 하드 테두리 `#2A211F` + `3px 3px 0` 오프셋 하드 섀도우, 토마토 레드 `#D94436`, 버터 옐로우 `#F4D35E`(핵심 제목 형광펜), 코발트 블루 `#2F5EA8`, 라벤더 `#E4DBF5`, 헤더 아래 스티치 점선, 하단 네비 미니 체커보드. 전부 `:root` 토큰(`--hl`·`--cobalt`·`--lav`·`--hard-line`·`--hard-shadow`·`--stitch`·`--dot` 등)이라 색만 바꿔 끼웁니다.
- **다크 모드**: `@media (prefers-color-scheme: dark)`와 `html[data-theme="dark"]`에 다크 팔레트(배경 `#1B1512`, 카드 `#241D19`, 잉크 `#F5ECDF`, 크림 하드 테두리 `#E6D7BF`, 토마토 `#F26A57`, 형광펜은 반투명 버터)를 따로 둬 대비를 지킵니다. `html[data-theme="kitsch"]`는 기기 다크 모드에서도 라이트로 고정, `cream`·`sage` 테마도 새 하드 엣지 규칙 위에서 그대로 동작합니다.
- **컬러 테마 4종**(`Aa` 패널): `에디토리얼 키치`(기본) · `크림 화이트` · `세이지 그린` · `다크 모드`. 옛 기본값 `빈티지 핑크`는 은퇴했고, 저장된 `sg_theme=pink`는 읽지 않아 새 기본 테마로 열립니다(`app.js` `THEME_LEVELS`·`shownTheme()`·`THEME_PAPER`, `i18n.js` 라벨).
- **새 로고·아이콘**: `logo-anisol-skin.png`(256², 전체 로고 — 시작·완료 카드) · `logo-anisol-skin-mark.png`(256², 크림 스미어 크롭 — 헤더 30px 아이콘·`privacy.html`) · `icons/` 7종(파비콘 ico·16·32, apple-touch 180, 192·512, maskable 512) · `og-image.png`(1200×630, 버터옐로우 `#F4D35E` 확장 배경 + 가운데 로고 타일 + `피부 고민 가이드`). 옛 `silver-heart.jpg`·`silver-heart-head.jpg`는 삭제했습니다.
- **바꾸지 않은 것**: `data.js` 제품·가격·성분·고민·제휴 링크·딥링크 데이터 한 줄도 무변경. `?cmp=`·`?item=`·`?asin=`·`?lang=` 동작, `이 순서 저장`, `Aa` 글자 크기 3단계(`lg`/`xl`), 영어판 한글 0자 규칙 그대로.
- **검증**: 로컬 서버 Playwright 390×844 — 라이트 홈·`?lang=ko&cmp=retinol`·EN `/en/`·다크 홈·다크 비교·`lg`/`xl` 글자 크기·딥링크(`?cmp=ceramide`·`?item=toner-dokdo`·EN `?asin=B0060OUV5Y`)·테마 4종 모두 `scrollWidth <= innerWidth` 가로 넘침 0, 콘솔 에러 0. 스크린샷 `downloads/skinguide_v2_editorial_kr_home.png` · `_kr_cmp.png` · `_en_home.png` · `_kr_dark.png`.
- **캐시** `20261230a` → `20261230b` (`index.html`·`en/index.html` 포함, `manifest.json`·`sw.js` 머리말).

## 바로가기(딥링크) URL — `?cmp=` · `?item=` · `?asin=` (2026-12-30)

- **요청**: "앱 안에서 저 제품으로 바로 연결되게 할 수 있어?" — 쇼츠·릴스 설명에서 링크 하나로 앱을 열자마자 그 성분·제품 비교 카드가 펼쳐지게 합니다(한·영 공통).
- **지원 파라미터**
  - `?cmp=<COMPARE 키>` — 예) `?cmp=toner-hydration` · `?cmp=ceramide` · `?cmp=retinol` · `?cmp=bakuchiol` · `?cmp=body-dry-lotion`(KO 전용) → 그 비교 카드를 앱을 열자마자 펼쳐 보여 줍니다. 키는 대소문자 무시, 띄어쓰기·밑줄 대신 하이픈(`?cmp=toner_hydration`) 허용, 카드 이름(한·영 이름 모두, 예: `?cmp=세라마이드`, `?cmp=세라마이드` in EN)으로도 찾습니다.
  - `?item=<제품·성분 id 또는 브랜드/제품명>` — 예) `?item=toner-dokdo` · `?item=retinol` · `?item=cerave` · `?item=dokdo` → 그 제품이 속한 비교 카드를 열고 그 제품 카드를 강조(`.is-hit` · `이 제품`/`This product` 배지)하고 `scrollIntoView`로 화면 가운데로 스크롤합니다. 찾는 순서: 비교 키 → 비교 카드 제품의 브랜드·제품명 → 상품 링크 id(`SHOP_LINKS`) → 성분표 성분 id·이름 → 고민 결과 id(그 결과의 첫 비교 카드).
  - `?asin=<아마존 ASIN>` — 예) `?asin=B08FM1DL19` · `?asin=B00TTD9BRC` → 아마존 비교 카드 제품(`COMPARE[].products[].asin`)이나 `SHOP_LINKS[].amz`로 비교 카드를 찾고 그 제품을 강조합니다. `?item=B0…`(ASIN)도 같은 길로 갑니다.
  - 함께 쓸 수 있음: `?lang=ko|en` (예: `/?lang=en&cmp=ceramide`) · `/Skin-Care/en/?cmp=…` 경로(기존처럼 `en/index.html`이 `../?lang=en&cmp=…`로 넘김, 나머지 파라미터 보존) · `?cmp=ceramide&asin=B00TTD9BRC`처럼 키+제품을 같이 주면 그 제품을 강조합니다.
  - 값이 없거나 모르는 값(`?cmp=nonexistent`)이면 **기존 홈 화면 그대로** 열립니다(오류·빈 화면 없음).
- **화면**: `viewDeep()` — 헤더(`제품 비교`/`Product comparison`) · `← 홈으로` 버튼 · 기존 `prcCarouselHtml` 비교 카드(같은 제품·가격·제휴 링크, 새 링크 없음) · 성분표에 같은 성분이 있으면 `{성분} 성분 자세히 보기 →` 버튼(`deep-ing` → 연고·성분표의 그 성분 상세) · `SHOP_NOTE`·`REVIEW_NOTE`·의학 고지·약관 링크.
- **복귀**: `← 홈으로`(`deep-home`) · 로고(`go-start`) · 탭바(`goTab`) · 다시 시작(`restart`)을 누르면 딥링크 상태를 지우고 홈/그 탭으로 돌아가며 `history.replaceState`로 주소에서 `cmp`·`item`·`asin` 꼬리표를 뺍니다. 딥링크 화면에서 언어를 바꾸면 같은 비교 카드를 그 언어로 다시 찾고(제품 강조도 다시 찾음), 그 언어에 없는 키면(예: KO 전용 `body-dry-lotion` → EN) 그 언어의 홈으로 돌아갑니다.
- **바꾸지 않은 것**: 제품·가격·제휴 링크·`data.js` 무변경. `app.js`(S.deep 상태·`deep*` 헬퍼·`viewDeep`·`prcCardHtml(…, hit)`·`prcCarouselHtml(…, hitIdx)`) · `i18n.js`(`UI.deep` 한·영, `UI.shop.cmpHit`) · `styles.css`(`.deepsec`·`.deepcard`·`.prc-card.is-hit`·`.prc-hit-tag`·`.deepmore`) · `index.html` 캐시 버스터 · `sw.js` 머리말.
- **6위(토너)·7위(레티놀) 영상용 예시 URL**
  - 6위 EN: `https://anisolco.github.io/Skin-Care/en/?cmp=toner-hydration` (독도 토너 비교 카드) · `https://anisolco.github.io/Skin-Care/en/?item=toner-dokdo` = `https://anisolco.github.io/Skin-Care/en/?asin=B08FM1DL19` (Round Lab 1025 Dokdo Toner 강조)
  - 6위 EN(CeraVe 보습크림): `https://anisolco.github.io/Skin-Care/en/?asin=B00TTD9BRC` = `https://anisolco.github.io/Skin-Care/en/?item=cerave` → 세라마이드 비교 카드 + CeraVe Moisturizing Cream 강조
  - 7위 EN: `https://anisolco.github.io/Skin-Care/en/?cmp=retinol` · `https://anisolco.github.io/Skin-Care/en/?asin=B0779YGB2G` (The Ordinary Retinol 1% in Squalane 강조)
  - 7위 KR: `https://anisolco.github.io/Skin-Care/?cmp=retinol` · `https://anisolco.github.io/Skin-Care/?item=retinol` (이니스프리 레티놀 시카 모공 흔적 앰플 강조)
  - 6위 KR: `https://anisolco.github.io/Skin-Care/?cmp=toner-hydration` · `https://anisolco.github.io/Skin-Care/?item=toner-dokdo`
- **검증**: `work/skin-guide-deeplink/test_local.py`(로컬 서버 Playwright 390×844 — 17개 점검 전부 PASS: KR/EN `?cmp=` · `/en/` 경로 · `?asin=` · `?item=` · 없는 키 홈 폴백 · 파라미터 없음 회귀 · 홈 복귀·URL 정리 · 탭 이동 · 언어 전환/폴백 · 성분 상세 이동 · 약관 왕복 · 320 다크 · XL 글자) · `work/skin-guide-deeplink/test_edges.py`(대소문자·밑줄·한글 이름·결과 id·모르는 item/asin) · `test_live.py`(라이브 검증 + 스크린샷 `downloads/skinguide_deeplink_*.png`), 콘솔 오류 0 · 가로 넘침 0.
- **캐시** `20261228b` → `20261230a` (`index.html` 4곳 · `sw.js` 머리말).

## 다이소 카테고리 신설 — 한국어판 전용 (2026-12-28)

- **요청**: "내 피부 어플 안에 한국어 버전에만 다이소 카테고리를 따로 만들어서 그 안에 다시 고민에 따른 제품 설정을 해 줘. 혹시 다이소도 제휴 링크 프로그램이 있어?"
- **제휴 여부**: 다이소는 공식 제휴(어필리에이트) 프로그램이 없어 **수수료 없는 다이소몰 공식 상품 링크**(`https://www.daisomall.co.kr/pd/pdr/SCR_PDR_0001?pdNo=…`)로만 연결합니다. 쿠팡 파트너스 등 다른 제휴 링크는 섞지 않았고, 카테고리·결과 화면 상단에 그 한 줄을 명시했습니다(`rel="noopener"`, `sponsored` 없음). 다이소몰 로그인·구매·결제는 하지 않았습니다.
- **진입 UI**: Q1 첫 화면 카테고리 카드 10개 — 맨 끝에 **`🛒 다이소`**(`8가지 고민`, 한국어판 전용)를 추가. `FLOW.steps.q1.categories`의 `options` 8개 + `FLOW.steps.q1.groups`의 `daiso` 묶음, 카테고리 안내문 `cat.note`·문구 `cat.sub`는 `app.js` `viewQ1Cat`이 그립니다.
- **고민 8갈래 × 제품 4종 = 32종** (모두 2026-12-28 다이소몰 판매중·재고 있음·가격 일치 확인, `pdNo` = 다이소몰 품번)
  - `daiso-acne` 여드름·뾰루지 진정 — 에이솔루션 어성초 칼라민 진정톡 세럼 30ml(5,000) · 진정콕 스팟 10ml(3,000) · 마데카21 테카 솔루션 수딩 스팟 젤 15ml(3,000) · 미모랑 마이크로 트러블 패치 소형 10매입(3,000)
  - `daiso-tone` 여드름 흔적·잡티·칙칙한 톤 — 후시덤 흔적 리페어 나이아신 10 앰플 30ml(5,000) · 나이아신 15 스팟 크림 20ml(3,000) · 마데카21 테카 토닝 크림 50ml(5,000) · 닥터오라클 큐어소나 토닝코드 듀얼 레이어 크림 60ml(5,000)
  - `daiso-barrier` 건조·피부장벽 — 바이 리얼베리어 세라베이스 카밍 모이스처라이징 크림 50ml(5,000) · 후시덤 베리어 리페어 SOS크림 40ml(5,000) · 더랩 바이 블랑두 클리어 히알 물광 크림 50ml(5,000) · 미모 바이 마몽드 로지-히알론 수분 앰플 50ml(5,000)
  - `daiso-pore` 모공·탄력·잔주름·피부결 — 본셉 레티놀 500 IU 세럼 30ml(5,000) · 레티놀 2500 IU 링클샷 퍼펙터 15ml(5,000) · VT 리들샷 100 2ml×6입(3,000) · 미모 바이 마몽드 피어니-티놀 모공 앰플 50ml(5,000)
  - `daiso-soothe` 민감·홍조 진정 — 마데카21 테카 솔루션 수딩 미스트 토너 200ml(5,000) · 수딩 캡슐 앰플 30ml(5,000) · 닥터오라클 큐어소나 리커버링 릴렉싱 크림 60ml(5,000) · 메디필 물톡스 광채 보습 패드 2.0 50매입(5,000)
  - `daiso-sun` 자외선·선크림 — 후시덤 베리어 리페어 선크림 40ml(5,000) · 바이 리얼베리어 세라베이스 모이스처라이징 카밍 선크림 40ml(5,000) · 마데카21 테카솔루션 수딩 선크림 40ml(5,000) · 더랩 바이 블랑두 클리어 히알 결광 선에센스 40ml(5,000)
  - `daiso-cleanser` 세안·클렌징 — 에이솔루션 어성초 트러블 클렌징폼 100g(3,000) · 어퓨 더퓨어 티트리 클렌징 폼 200ml(5,000) · 메디필 엑스트라 슈퍼9 플러스 아크네 클렌징폼 100ml(3,000) · 다이소 약산성 pH 클렌징폼 150ml(2,000)
  - `daiso-exfol` 각질·블랙헤드 — 메디필 엑스트라 슈퍼9 플러스 2.0 피지 클리너 50ml(3,000) · 모공 앰플 필링 60ml(5,000) · 랩잇 by 닥터지 포어 필링 젤 80g(5,000) · 코아코스 비타민 미백 필링패드 185ml·60매(5,000)
- **제품 카드**: 기존 제품 카드 관례대로 제품명·용량·가격(원)·10ml/10g/1매당 단가·핵심 성분·어떤 고민에·사용법·주의점·평점을 담고, `다이소몰에서 보기` 버튼으로 연결합니다(`daisoCardHtml`). 결과 카드에는 `이렇게 쓰세요`·`이건 피하세요`·팁과 홈케어·`EVERY DAY`가 붙고, 레티놀·고함량 나이아신·필링 갈래는 결과 상단 주의 배너(`rx-caution`)가 뜹니다.
- **앱 구조**: KO 전용 `DAISO` 자료(data.js ko 반환에만 `DAISO` 키) · `RESULTS` 8종(`kind: 'daiso'`, `cat: 'daiso'`, `acts: []`, `shopIds: []`) · `HOME` 8종.
  `app.js` `PART_IDS.daiso`·`partOf`('daiso')로 얼굴 5단계 루틴 밖에 두고, `buildRoutine`·`myAreaOf`·`careOrderHtml`(`🛒 다이소` 영역)·`UI.part.daiso`·`mycare.orderSub` 문구를 맞췄습니다.
  다이소 고민을 2개 이상 고르면 `viewDaisoMix`(고민마다 제품 카드), 다른 카테고리와 섞으면 복합 화면에 다이소 카드를 따로 붙입니다. 다이소 결과에는 쿠팡 생활템 링크(`EVERY DAY`)를 그리지 않습니다.
- **영어판 무변경**: `ISG-DATA:EN` 영역·EN return 줄·`en/index.html`은 그대로 — EN 카테고리 9개·결과 176개·한글 0자, 다이소 문구 0건.
- **검증**: `work/daiso-category/verify_struct.py`(EN 영역 무변경·KO 추가만·URL 32개 고유·제휴 문자열 0·SHOP_LINKS 193 그대로) PASS, `test_daiso.py`(Playwright 390×844 한·영·8갈래·2개 복합·피부+다이소 복합·저장→내 기록·기존 피부 흐름·탭 3개·콘솔 오류 0·가로 넘침 0) PASS, `test_daiso_narrow.py`(320 다크·390 글자 크게) PASS. 스크린샷 `work/daiso-category/shots/`.
- **캐시** `20261228a` → `20261228b` (`index.html` 4곳 · `sw.js` 코멘트).

## 입술 · 립 고민 카테고리 5갈래 추가 (2026-12-25)

- **요청**: `ANISOL SKIN GUIDE` 한·영 앱에 입술(립) 고민 탭을 더하고, 5갈래 결과 · 기존 바세린 립밤 제휴 링크 · 의학 안전 안내를 넣은 뒤 라이브 배포와 피클 미니앱 동기화까지 진행했습니다.
- **진입 UI**: Q1 첫 화면 카테고리 카드 9개 — `피부` 옆에 **`👄 입술 · 립`**(EN `Lip care`, `5가지 고민`)을 넣고 `FLOW.steps.q1.groups`에 `lip`을 더했습니다. 모바일 390×844 가로 넘침 0.
- **5갈래 결과 (KO/EN 동일 ID)**
  - `lip-dry-peel` 입술 건조·각질·갈라짐 — 불린 뒤 티슈 정돈, 무향 밀폐 보습(`lip-vaseline-therapy`), 향료·멘톨·색소 회피, 침 바르기(아밀라아제)·각질 뜯기·박탈성 구순염.
  - `lip-blister-herpes` 입술 수포·물집·포진 — **RED FLAG**(립밤·화장품 공용 금지 · 터뜨리기 금지 · 눈 근처 확산/발열/고름이면 오늘 진료) + 기존 `OINTMENTS.acyclovir`(KO 아시클로버크림 5%) / EN `abreva`(Docosanol 10%) 연결, 상품 링크 없음. 활동성 수포에 스테로이드 연고·두꺼운 밀폐제 금지.
  - `lip-corner-cheilitis` 입꼬리 짓무름·구각염 — 칸디다/세균·비타민B/철분·접촉구순염(향료·치약·시트러스·계피), 무향 보호, 2주 이상 지속 시 피부과·이비인후과.
  - `lip-bumps-fordyce` 입술 작은 돌기·포다이스반 — 구별표(`cmp`: 포다이스반 vs 뾰루지 vs 수포), 압출·뜯기 금지, 크기·통증·출혈 시 진료.
  - `lip-uv-tint-lines` 입술 자외선·착색·잔주름 — SPF 15~30 립밤, 립틴트 전용 리무버, 펩타이드·세라마이드·무향 보습, 광선구순염 예방.
- **제품 링크**: 새 링크를 만들지 않고 KO `SHOP_LINKS.lip-vaseline-therapy`(바세린 립테라피 스틱, 쿠팡 파트너스)를 `lip-dry-peel`·`lip-corner-cheilitis`·`lip-uv-tint-lines`의 `shopIds`에 재사용했습니다. 1제품뿐이라 `COMPARE` 비교 카드는 만들지 않았고, `shopHead`도 `무향 페트롤라툼 립밤`으로 단일 제품임을 유지합니다. EN은 새 립밤 링크가 없어 기존 `SHOP_LINKS.vaseline`(Vaseline Healing Jelly, 아마존 ASIN B007E62538, 입술에도 쓰는 100% 페트롤라튬)을 그대로 연결했습니다.
- **앱 구조**: `app.js` `PART_IDS.lip`·`partOf`('lip') 추가 — 입술 결과는 얼굴 5단계 통합 루틴(`comboRoutine`) 밖에 그려지고, `buildRoutine`·`myAreaOf`·`careOrderHtml`(내 기록 케어 순서의 `👄 입술 · 립` 영역)·`UI.part.lip`(입술/Lips)·`mycare.orderSub` 문구를 함께 맞췄습니다.
- **검증**: QuickJS 문법 검사 4파일 통과 · 구조 검증 전부 PASS(한·영 5갈래 FLOW 도달·누락/깨진 ID 0·고아 0·SHOP_LINKS 193/123 그대로·URL 487개(제휴 483회·고유 308개) 소실 0·EN 한글 0자) · Playwright 390×844 한·영 5갈래 렌더 PASS(콘솔 오류 0·가로 넘침 0, 립 링크·RED FLAG·연고 SAFETY·구별표 표시 확인). 스크린샷 `work/lip-tab-verify/`.
- **캐시** `20261225g` → `20261225h`.

## 전수조사 23건(🔴 5 · 🟡 18) 일괄 수정 (2026-12-25)

- **근거**: `work/skin-guide-audit-20261225/report.md` 전수조사 보고서의 🔴 심각 5건 + 🟡 개선 18건을 한 번에 반영했습니다.
- **🔴 심각**: R1 닥터지 선크림 "징크옥사이드 단독" 자기모순 정리(징크 주 필터 + 부틸옥틸살리실레이트 보조로 표기 통일, `sunscreen-mild` lead·카드·`FIT_PROFILES.fn-sun` why) · R2 EN 5단계 선크림 why `Fragrance-free, ethanol-free…` → `Chemical SPF 60 milk · light finish · contains alcohol denat.` · R3 EN `body-kp-red-lotion`에서 우레아 10% 로션 제거(세라마이드·오트밀 우선) · R4 EN `body-stretch-red-lotion`에서 레티놀 제거 + 임신·수유 주의(`caution`·`bans`) · R5 EN `wash-sensitive` 문구를 실제 링크(CeraVe Hydrating)에 맞춤.
- **🟡 개선**: 12-25 신규 부착분 정비(메이크프렘 클렌징 밀크 `dry`·`dry-tight`·`wash-dry` 제거, 바세린 립테라피 `dry`·`dry-tight` 제거 및 1제품 비교 카드 `lip-care` 삭제, 아크네스 바디 미스트 `foll-body` 제거, 엑토인 앰플 `so-allantoin` 연결 해제, D-판테놀 75% 원액 희석·패치 테스트 안내 추가, 탈모 결과 변성알코올·멘톨 주의) · `pore-hair` 오일 클렌저 연결 · `scalp-folliculitis` 에탄올 1번째 티트리 토닉 → 시카 토닉 교체와 주의 문구 · EN 바디 `shopHead` "3-product comparison" → "product picks"(28건) · EN 바디 부적합 `shopIds` 15건 정비(세안 결과의 크림·얼굴 토너·아이크림·티트리 샴푸 등 제거) · EN `flush` 판테놀+병풀 통일(`act: panthenol`) · EN `mild`·`itch-follicle` 배지 `OTC active` → `Cosmetic active` 및 니아신아마이드 연고 항목 라벨 정정 · EN `se-bakuchiol` 레티놀 why 수정 · 바이오오일 임신 주의 · 비교카드↔`SHOP_LINKS` 가격·스토어 정합화 11건(아비브·바쿠치올·웨라쥬·비타민C·라네즈·알파알부틴·레티놀·펩타이드·티트리 2종·넘버즈인) · 시드물 엑토인 카드 가격 "쿠팡 가격 미확인"·공식몰 10,667원.
- **검증**: `node --check` 4파일 통과 · ID 무결성(누락·고아 카드 0) · 23건 반영 확인 스크립트 65개 전부 PASS · Playwright 모바일 390×844 스모크(한·영 핵심 고민) 콘솔 오류 0·가로 넘침 0.
- **캐시** `20261225f` → `20261225g`.

## 신규 쿠팡 파트너스 링크 17종 반영 (2026-12-25)

- **요청**: 사용자가 직접 발급해 보낸 쿠팡 파트너스 링크 17종(클렌징 5 · 선크림 5 · 세럼 3 · 립케어 1 · 등드름 바디 미스트 1 · 두피 세럼·토닉 2)을 "어플에 적용해줘"로 지시했습니다.
- **반영**: `SHOP_LINKS` 17종(링크 `link.coupang.com/a/…` 원문 그대로) + 새 비교 카드 5장(`cleansing-oil` 5종 · `sunscreen-mild` 6종 · `serum-ampoule` 3종 · `lip-care` · `scalp-hairloss-care` 2종) + `body-bacne-lotion` 비교 카드를 4종으로 확장(아크네스 추가). `RESULTS`의 `shopIds`에 새 링크를 이어 붙여 `comedo-black`·`dry`·`dry-tight`·`wr-peptide`·`hyd-panthenol`·`so-allantoin`·`scalp-hairloss`·`foll-body`·`wash-*` 카드에서 보이게 했고, 5단계 루틴 `FIT_PROFILES`(cl-oily·cl-dry-acne·se-peptide·fn-sun)·`COMBO_SHOP_STEP`·단계 표시 한도(1단계 12종·5단계 6종)를 갱신했습니다. 비교 카드(cmp)는 `comboProdsHtml`·`comboStepPicksHtml`에서 한 화면에 한 번만 접혀 보입니다.
- **가격 기준**: 2026-12-24~25 확인가(로우차트·다나와·루틴남·에누리 등). 더마비 선스크린은 쿠팡 판매가 미확인(에누리 최저 10,350원 기준만 표기), 시드물 엑토인 앰플은 공식몰 12,800원 기준임을 항목에 적었습니다.
- **캐시** `20261225e` → `20261225f`.

## 피부 인스타 아이디를 `an.isols`로 교체 (2026-12-25)

- **요청**: 사용자가 2026-12-25 "인스타 아이디 an.isols로 바꿔서 다른 아이디로 적혀있는 부분도 전부 바꿔줘"라고 지시했습니다. 피부 가이드 인스타가 `@isol.skin` → **`@an.isols`**(`https://instagram.com/an.isols`)로 바뀌었습니다.
- **바꾼 곳**: `index.html` JSON-LD `Person.sameAs`의 `https://instagram.com/isol.skin` → `https://instagram.com/an.isols`. 살림 계정 `https://instagram.com/minune_living`은 그대로입니다. `app.js`·`data.js`·`i18n.js`·`en/index.html`·`llms.txt`·`privacy.html`에는 옛 인스타 아이디가 없었고, 아마존 어소시에이츠 태그 `anisolskin-20`은 그대로입니다.
- **캐시** `20261225d` → `20261225e`.

## 홈 '오늘의 성분' 제품 카드 + 비교 카드 단가 10ml·10g당 (2026-12-14)

- **요청**: 사용자가 스쿠알란 `4개 제품 비교` 카드 캡처를 보내며 "제형 아래에 100ml당 말고 10ml당으로 바꿔줘. 전체검수해서 모두"라고 지시했습니다(18:10).
- **단가**: 위쪽 쇼핑몰별 가격 비교(`shopCompareHtml`)는 이미 `10ml당 약 2,766원`이었는데, 아래 3제품 캐러셀 카드(`prcCardHtml`)만 100ml(크림은 100g)당이었습니다. `i18n.js`의 `cmpPer`·`cmpPerG`를 `10ml당`·`10g당`(`Per 10 ml`·`Per 10 g`)으로, `app.js` `prcPerText()`의 `/ 100 ` 단위를 `/ 10 `으로 바꿨습니다. 패드는 그대로 `1매당`입니다.
- **자료**: 비교 카드의 `per100` 필드를 `per10`으로 바꾸고, 한국어 18성분 55제품 · 영어 18키 53제품의 값을 **판매가 ÷ (용량 / 10)**으로 다시 계산해 넣었습니다(원 단위·센트 단위 반올림, 패드 1건은 1매당 유지). 큰 용량 표기(`50ml×2 (100ml)`, `1L×2 (2L)`, `538 g (19 oz)`)는 괄호 안 총용량을 기준으로 계산했습니다.
- **문구**: 비교 카드 `lead`·`pick`·`note`·제품 차이(`diff`)에 남아 있던 `100ml당` 예시값 20곳과 영어 `per 100 ml` 9곳을 10ml 기준 값으로 바꿨습니다. 바꾸면서 원래 숫자가 실제 판매가와 어긋나 있던 곳(코스드바하 "10ml당 가장 쌈", 더마팩토리 PHA `100ml당 6,000원`)은 사실에 맞게 바로잡았습니다.
- **홈 '오늘의 성분'**: `app.js` `ingCardHtml()`이 `it.shop`이 있을 때만 3제품 캐러셀을 그려서, 비교 자료(`cmp`)가 없는 단일 대표 상품 31종(미네랄오일 등)은 `자세히 보기`를 열어도 제품이 나오지 않았습니다. `prcOrAnchorHtml(shopById(it.shop))`로 바꿔 **비교 자료가 있으면 캐러셀, 없으면 대표 상품·쿠팡 파트너스 링크 카드**가 나오게 했습니다. 성분 사전에 네이버 상품만 있는 비사보롤은 `naverCards(it.naver)`로 네이버 카드가 함께 나옵니다(한·영 동일, 53성분 중 51성분에 링크).
- **링크를 붙이지 못한 2성분**: `4-부틸레조시놀`(쿠팡 최상위가 연구용 시약·원료, 소비자용 완제품이 사실상 없음) · `레티닐팔미테이트`(원료·비타민A 드롭만 검색). 비사보롤·알파비사보롤은 이미 발급된 네이버 상품 2건으로 연결했습니다.
- **검사**: `run_tests.py` PASS 1,225(새 검사 — 한·영 비교 카드 전수 `판매가 ÷ (용량/10)` 일치, 홈 오늘의 성분 제품 블록 51/53) · `lang_check.py` PASS 70 · `web_check.py` 통과. 캐시 `20261214e` → `20261214f`.

## 전면 무료 개방 — 유료·체험·잠금 전부 제거 (2026-12-14)

- **요청**: 사용자가 2026-12-14 14:00 "내 피부 어플 그냥 무료로 다 풀게. 유료 관련 적힌 모든 문구 삭제하고 무료로 다 풀어줘"라고 지시했습니다.
- **지금 상태**: 한국어판·영어판·피클 미니앱 모두 **100% 무료**. 첫 화면에서 8개 카테고리·61가지 고민이 잠금 없이 열리고, 결과 카드·성분표 54종·내 제품함·내 기록(90일 달력)까지 로그인 없이 그대로 씁니다. 이용권 코드·Google Play 인앱결제·2분 맛보기·72시간 체험·PRO 배지·잠금 화면은 모두 없앴습니다.
- **지운 것**: `app.js`의 PRO 이용권 블록(코드 SHA-256 70개·`sg_pro` 기록·90일 만료 판정·`viewLock()` 잠금 화면·`freeBar()` 체험 배너·`viewTrialAsk()` 확인 시트·Play 결제 `isg_pro_90d`·`proOpen()`/`concernLocked()`/`groupIsPro()`/`catAllLocked()`/`guardEntry()` 잠금 판정), `i18n.js`의 `proPrice`·`proTerm`·`proTitles`·`proRequiredSuffix`·`free`·`trialAsk`·영어 잠금 문구와 `Terms · Refunds`, `index.html`의 PRO JSON-LD `offers[1]`·탭 자물쇠 아이콘·"무료 3가지" 메타, `styles.css`의 `.freebar`·`.trial-ask`·`.lock`·`.pro-*`·`.cat-pro`·`.grp-pro`·`.tab-lock`·`.pick-row.locked` 64규칙, `data.js`의 `pro: true` 묶음 플래그 24개(한·영).
- **그대로 둔 것**: 제품 가격 비교(`에스트라 28,500원`·`10ml당 가격`)는 화장품 시중가라 그대로입니다. 예전에 이 브라우저에 남은 저장값(`sg_pro`·`isg_trial_started_at` 등)은 읽지도 지우지도 않아 `내 기록`·`제품함` 키가 그대로 이어집니다.
- **약관·방침**: 이용약관은 '이용약관'(환불정책 삭제)으로, 제1조에 "모든 화면 무료·기능 제한 없음"을 적고 이용권·결제·환불 조항을 뺐습니다. 개인정보 처리방침은 '문의 메일로 받는 정보'로 바꿨습니다(시행일 2026-12-14).
- **검사**: `run_tests.py`·`lang_check.py`·`web_check.py`·`free_open_check.py`(옛 `trial_check.py`)를 무료 개방 상태로 갱신해 전부 PASS, 콘솔 오류 0. 캐시 `20261214b` → `20261214c`.


## 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 뼈대 + 메타 태그(OG·트위터·홈 화면 추가·파비콘) |
| `styles.css` | 디자인 — 기본 라이트 **에디토리얼 키치**(2026-12-30) + 컬러 테마 3종(핑크 픽셀·에디토리얼 키치·골드 쉬머 글라스, 2027-01-02) · 글자 크기 3단계 |
| `app.js` | 고민 질문·성분표·제품함·내 기록 로직 (한국어·영어 공통) |
| `data.js` | 고민 질문·성분·연고·제품·상품 링크·공정위 고지 — 한국어(쿠팡 파트너스·올리브영)와 영어(아마존 어소시에이츠) 두 벌 |
| `i18n.js` | 화면 문구 사전(한국어→영어)과 언어별 UI 값 — 아래 '언어' 항목 참고 |
| `privacy.html` | 스토어 등록용 개인정보 처리방침 (한국어·English) — 기록 저장 위치·문의 정보·운영자 정보 (2026-12-14) |
| `en/index.html` | 예전 영어 주소 — `/?lang=en` 으로 보내는 안내 페이지 |
| `logo-anisol-skin.png` | 대표 로고 256² (`ANISOL SKIN` 볼드 산세리프 크림 스미어, 2026-12-30) — 시작·완료 카드 (`?v=20261230b`) |
| `logo-anisol-skin-mark.png` | 크림 스미어만 크롭한 256² 마크 — 상단 헤더 30px 아이콘 · `privacy.html` (`?v=20261230b`) |
| `manifest.json` | 홈 화면에 추가할 때 쓰는 앱 정보 |
| `icons/` | 홈 화면 아이콘(192·512·maskable), 애플 터치 아이콘(180), 파비콘(ico·32·16) — `downloads/icon_cream_2_anisol_sans_bold.png` 기반 (2026-12-30 교체) |
| `og-image.png` | 링크 미리보기 카드 (1200×630) — 버터옐로우 `#F4D35E` 배경 가운데 새 로고 타일 + `피부 고민 가이드` (2026-12-30) |
| `robots.txt` | 검색·AI 크롤러 허용 + `Sitemap:`·`llms.txt` 안내 (2026-12-11) |
| `sitemap.xml` | 사이트맵 (홈 · 영어 · 개인정보 3개 · `lastmod` 2026-12-11) |
| `llms.txt` | AI 검색용 요약 — 61가지 고민(흉터·이너뷰티·도구·추천 화장품 포함)·성분 54종·연고 20/17종·전면 무료·유의점 (2026-12-14) |
| `.nojekyll` | GitHub Pages가 파일을 가공 없이 그대로 올리도록 |

## 영어판 성분별 3제품 캐러셀 비교 — 아마존 US 실측 (2026-12-13)

- **요청**: 2026-12-13 13:35 사용자가 영어 앱의 `Panthenol · Ceramides · Centella picks` 카드 스크린샷을 보내며 "이 부분에 케러셀이미지처럼 제품별 비교해줘. 한국어판도"라고 지시했습니다. 이번 작업은 **영어판 먼저**(한국어판은 한국 조사가 끝난 뒤 같은 구조로).
- **자료**: `downloads/amazon_en_3products_comparison_20261213.json`(미국 아마존 17개 성분 × 53개 제품 실측 — 전성분 순서·공개 함량·제형·단가(2026-12-14부터 10ml·10g당)·아마존 링크·피할 피부·고르는 기준). `data.js` 영어 블록에 **`COMPARE`**(18개 키: 17성분 3제품 + 티트리 2제품, 53제품)를 넣고, 영어 `SHOP_LINKS` 19곳에 `cmp`(비교 키)를 붙였습니다. 한국어판은 이어서 아래 「한국어판」 작업에서 같은 `COMPARE` 구조로 채웠습니다(2026-12-13).
- **화면**: 추천 제품(`picks`) 블록과 성분 상세(성분표 PART 1~7 아코디언을 펼쳤을 때)에서 성분마다 **가로 스크롤 캐러셀**(카드 84% 폭 · scroll-snap · 다음 카드가 살짝 보임)로 2~3제품을 보여 줍니다. 카드마다 브랜드 · 제품명 · `INCI No.6 of 26` · `Disclosed 5%`(모르면 `not disclosed` + 괄호 설명) · `Texture` · `Per 100 ml`(크림은 100 g, 패드는 1매) · `Price $13.01 · 40 ml` · `Avoid` · `Pick` · `View on Amazon`(`/dp/{ASIN}?tag=anisolskin-20`). 카드를 누르면 그 제품의 아마존 판매 페이지가 열립니다.
- **용량 6건 확인**: 별표(*)로 표시돼 있던 6건을 2026-12-13 `amazon.com/dp/{ASIN}`에서 다시 확인했습니다. 3건은 페이지 표기가 달라 바로잡고 단가를 다시 계산했습니다 — SKIN1004 병풀 앰플 **100 → 55 ml**($2.59/10 ml) · 일리윤 아토 집중크림 **200 → 75 ml**($2.16/10 ml) · 이니스프리 PHA 토너 **200 → 150 ml**($1.52/10 ml). 미니멀리스트 PHA 150 ml · 디오디너리 글리콜릭 7% 240 ml · 아로마티카 샴푸 400 ml는 페이지 표기와 같습니다. 용량이 바뀐 3건은 '최저가'라고 적혀 있던 고르는 기준도 사실에 맞게 고쳤습니다.
- **`No gift` 제거**: 영어 화면의 아마존(과 테무) 판매처 줄에서 `No gift`/`Gift not checked`를 그리지 않습니다(`app.js` `shopOfferRow`). 한국어 쿠팡·네이버·올리브영의 `사은품 없음` 줄은 그대로입니다.
- **검사**: `run_tests.py` PASS 1,219 · `lang_check.py` PASS 73(영어 화면 한글 0) · `web_check.py`(390·320 라이트·다크) · `click_check.py` PASS 19 · 새 검사 `work/skin-guide-cmp/cmp_check.py` — 영어 결과 147개 전수(캐러셀 64개 화면 · 카드 292장, 아마존 `/dp/`+태그 링크만, `No gift` 0건, 콘솔 오류 0)와 성분 탭 17개 성분, 한국어 캐러셀 0건. 캐시 `20261213e` → `20261213g` → `20261213h`.
- **고민 카드(복합)**: 카드가 길어지지 않도록 상품 줄 아래 `Compare 3 products` 접기를 두고, 누르면 같은 캐러셀이 열립니다. 홈 `TODAY'S INGREDIENT`의 `See details`에도 같은 캐러셀이 붙습니다.
- **비교 3제품에 앱의 기존 대표 상품이 없는 성분 5곳**(Vitamin C · Caffeine eye · Alpha-arbutin · Retinol · Peptide): 영어 링크의 ASIN이 새 비교 3제품에 없어, 그 자리는 새 3제품 비교로 바뀝니다(단일 상품 줄은 사라짐).

## 한국어판 3제품 비교 + 아젤라익 카드 교체 + 피부 카드 '무료 3종' 배지 제거 (2026-12-13)

- **요청**: 사용자가 13:58 "대체 성분으로 바꿔줘.", 이어서 "손에 한국어판 캐러셀 이미지 만들어졌잖아. 거기서 3가지 제품 함량 비교해서 적어뒀는데. 그게 어플에는 아직 적용이 안 돼 있네.", 그리고 `피부` 카드의 `무료 3종 포함` 배지를 짚었습니다(`"여긴왜아직 무료3종포함되있어?"`).
- **아젤라익 교체**: 아젤라익애씨드는 식약처 고시 제2026-19호 별표 1 `사용할 수 없는 원료`라, 한국어판에서 함익병 아제라인산 크림 카드와 `전성분 표기를 확인하지 못했어요` 문구를 내렸습니다. 여드름 자국 결과 카드는 **나이아신아마이드 + 트라넥삼산 + 알파알부틴** 조합으로 바꾸고, 미백 성분표 9번째 자리에도 같은 조합과 한 줄 안내(`아젤라익애씨드는 국내 화장품 사용 금지 원료라, 국내에서는 나이아신아마이드·트라넥삼산·알파알부틴 조합으로 관리해요`)를 넣었습니다. 열감 홍조는 판테놀+병풀, 닫힌 화이트헤드는 PHA+나이아신아마이드로 바꿨습니다. 쿠팡 링크 `jfYprHNR1g`는 `downloads/skin_guide_partner_links.json`에서 `retired`로 표시했습니다.
- **한국어 `COMPARE`**: `downloads/전성분_한국어_최소3제품_비교분석_20261213.json`(19개 성분 × 58제품 실측)의 확인값을 그대로 옮겨 **18개 성분 · 55제품**(아젤라익 제외, 스쿠알란 4제품)을 넣고, 한국어 `SHOP_LINKS` 19곳에 `cmp` 키를 붙였습니다. 값은 전성분 순서(몇 번째/총 몇 개) · 공개 함량(미공개는 `미공개`) · 제형 · 단가(2026-12-14부터 10ml·10g당) · 판매가·용량 · 피할 피부 · 고르는 기준이고, 가격 확인일(2026-12-12·13)과 판매처를 카드에 적었습니다. 링크는 **이미 발급된 쿠팡 링크가 있는 20개 제품에만** 붙였고 새 제휴 링크는 만들지 않았습니다(링크 없는 제품은 카드만 표시).
- **화면**: 추천 제품(picks)과 성분표 아코디언, 홈 `TODAY'S INGREDIENT`, 복합 고민 카드의 `3개 제품 비교` 접기까지 영어판과 같은 캐러셀입니다. 좁은 화면(≤360px)에서는 값 옆 설명이 다음 줄로 내려갑니다.
- **`무료 3종 포함` 배지**: 72시간 무료 체험판으로 바뀐 뒤에도 `피부` 카드에 남아 있어 데이터 배지와 영어 번역(`Includes 3 free`)을 지웠습니다.
- **함께 고친 것**: 영어판 작업에서 새 비교 카드 함수 이름이 홈 `어제와 비교` 카드 함수(`cmpCardHtml`)와 겹쳐 웹 홈의 비교 카드가 그려지지 않던 문제를 찾아, 비교 카드는 `prcCardHtml`·`prcCarouselHtml`로 이름을 나눴습니다.
- **검사**: `run_tests.py` PASS 1,217 · `lang_check.py` PASS 73(영어 화면 한글 0) · `web_check.py` 390·320 라이트·다크 통과 · `click_check.py` PASS 19. 캐시 `20261213h` → `20261213i` → `20261213j`(비교 카드 링크 판매처 표기 수정).

## 상표권 대응 — 이름을 `ANISOL SKIN GUIDE`로 (2026-12-13)

- **배경**: `이솔`이 이미 상표등록되어 있어, 사용자가 2026-12-13 12:54 "지금 이솔/ISOL이라고 쓰고 있는 곳을 모두 ANISOL로 바꿔 달라"고 지시했습니다.
- **바꾼 곳**: 화면 워드마크(머리·약관·개인정보)·문서 제목·OG/트위터 메타·JSON-LD(`WebSite`·`Person`·`SoftwareApplication`·`FAQPage`)·`manifest.json`(name·short_name)·이용약관·개인정보 처리방침·`llms.txt`·`robots.txt`·`en/index.html`·이 README·`og-image.png`(픽셀 폰트 Galmuri11 28px·자간 3.92px, 원래 자리에서 다시 그림)·`docs/play-billing-setup.md`.
- **한글도 영문 이름으로 통일**: `이솔 스킨 가이드` → `ANISOL 스킨 가이드`, 운영자·상호 표기 `이솔스`·`안이솔`·`Isolseu` → `ANISOL`.
- **그대로 둔 것**: 저장소·주소(`anisolco.github.io/Skin-Care/`), 아마존 태그 `anisolskin-20`, 검은망고 배지 링크(`?ref=skin-guide`)·드림보트 링크, 인스타 주소(`instagram.com/an.isols` — 외부 계정, 2026-12-25 `isol.skin`에서 변경), GoatCounter(`anisol.goatcounter.com`), 문의 이메일.
- **좁은 화면 손질**: 이름이 한 자 길어져 `.wm`은 줄바꿈을 막고 419px 이하에서 자간 `.1em`·머리 간격 6px, 379px 이하에서 11.5px로 줄였습니다(390px에서 '피부 고민 질문' 배지가 한 줄). 검은망고 배지는 379px 이하에서 `FEATURED ON` 라벨을 숨겨 두 배지가 한 줄에 남고, 앱 이름 말줄임은 '글자 아주 크게'에서만 생깁니다.
- **검사**: `run_tests.py` 1,219 · `lang_check.py` 73 · `geo_check.py` · `web_check.py`(390·320 라이트·다크) · `click_check.py` 19 모두 통과, 콘솔 오류 0. 캐시 `20261213c` → `20261213e`.
- **외부에 남은 곳**(이 저장소에서 바꿀 수 없음): 인스타 `@an.isols`(2026-12-25 변경), 유튜브 `@ISOLS`, 크몽 닉네임 `안이솔`·심사 중 상품명, 홈택스 사업자등록 상호 `이솔스`, Google Play 개발자 이름 `안이솔`.

## 영어 아마존 상품 링크 전수 점검 — ASIN 56개 · 한국어 올리브영 5/7 (2026-12-13)

- 영어(`?lang=en`) 상품 131곳(`SHOP_LINKS` 108 + 추천 화장품 `COSMETIC_PICKS` 23)을 전수 조사했습니다. 131곳 모두 `tag=anisolskin-20`은 붙어 있었지만 **실제 상품 페이지(`/dp/`)로 가는 링크는 0곳**이었고, 전부 아마존 검색 링크였습니다.
- 미국 아마존에서 실제 판매 중인 이름 있는 제품 **56곳**에 `amz`(ASIN)를 넣어 `https://www.amazon.com/dp/{ASIN}?tag=anisolskin-20`로 연결했습니다. 상품 페이지에서 제목·브랜드·재고(`In Stock`)를 2026-12-13에 직접 확인한 ASIN만 넣었습니다.
- 나머지 **75곳**은 단일 상품을 고를 수 없어 예전처럼 `tag`가 붙은 아마존 검색 링크로 둡니다 — ①일반 카테고리(예 `A 12% lactic acid body lotion`·면봉·가습기·베개커버), ②한국 브랜드라 미국 아마존에 없는 제품(Tocobo 히트프루프 미스트·Hair Plus 컬러본드·Im Pinky 잔머리 스틱·Essenherb·Round Lab 소나무 두피 토닉·Silk Therapy 노워시).
- 제품명과 실제 아마존 상품이 어긋난 3곳은 이름을 판매 제품에 맞췄습니다 — The Ordinary Retinol 0.3% in Squalane(단종) → **Retinol 0.3% Emulsion** · Mise-en-scène Heat Protect Hair Essence 200ml → **Perfect Serum Original** · Silk Therapy Original Hair Essence 130ml → **Silk Therapy Original Hair Essence**(미국은 5.64oz).
- 한국어 올리브영 `oy.run`은 앱 상품 24곳에 붙어 있습니다. 처음 발급한 7개 가운데 5개(일리윤 아토 집중크림·라운드랩 자작나무 선크림·케어플러스 스팟 패치·비플레인 녹두 클렌징폼·폴라초이스 BHA)가 그대로 살아 있고, 라로슈포제 B5+·토리든 다이브인 세럼 2개는 앱 대표 상품이 에스트라 에이시카365·웰라쥬로 바뀌어 붙일 상품이 없습니다. 공정위 고지(`SHOP_NOTE`)에는 쿠팡 파트너스·올리브영 쇼핑 큐레이터·테무 수수료 문구가 모두 들어 있습니다.
- 검사: `run_tests.py` PASS 1215 / FAIL 0 · `lang_check.py` PASS 73 / FAIL 0 · `click_check.py` PASS 19 / FAIL 0 · `work/amz-oy/en_link_check.py`(새 검사) — 영어 `mark` 결과에서 `/dp/B002CML1VG?tag=anisolskin-20`·`/dp/B01MDTVZTZ?tag=anisolskin-20`와 태그 붙은 검색 링크 5개, 콘솔 오류 0.

## 다시 찾아오는 홈 한 화면 — 연속 기록 · 오늘의 성분 · 어제와 비교 (2026-12-12)

재방문을 만드는 화면 시안 4종(`downloads/2026-12-12_스킨가이드_재방문시안/`) 중 사용자가 고른
**4번 `한 화면 모아보기`**를 웹·피클 미니앱(`8f1e0050`) 양쪽에 넣었습니다. 새 저장소는 만들지 않고
기존 `sg_log_d{날짜}` 레코드만 읽고 씁니다.

- **홈 배치** (`viewQ1Home`) — 시작 카드 아래·고민 질문 위에 ①연속 기록 띠 → ②오늘의 성분 → ③어제와 비교 → ④`오늘 기록하기 · 10초` 순서로 놓고, 그 아래 여덟 카테고리 그리드는 그대로입니다.
- **연속 기록 띠** (`streakInfo`) — `sg_log_d*`에 실제로 남은 날짜만 셉니다. 오늘 아직 안 남겼으면 어제까지 세고 `오늘 기록하면 N일째예요`, 남겼으면 `오늘 기록까지 N일째예요`. **0일이면 `오늘 첫 기록 남기기`**로 정직하게 표시합니다(지어낸 연속 일수를 만들지 않음). 오른쪽 점 7개는 최근 7일 — 기록한 날은 채움, 안 한 날은 빈 테두리, 오늘은 점선.
- **오늘의 성분** (`ingToday`) — `data.js` 성분표 54종(수분·장벽·미백·주름·각질·진정·항산화, `id` 중복 제거)을 **날짜로 순환**시켜 기기 시간 0시에 다음 성분으로 바뀝니다. 카드에는 이름·영문명·`for` 태그·`role` 한 줄이 나오고, `자세히 보기`를 누르면 `desc`·`같이 쓰면 좋아요(pairs)`·`사용 팁(note)`이 펼쳐집니다. 기록↔성분 연결 규칙은 만들지 않았습니다(규칙 없이 이유를 지어내지 않기 위해).
- **어제와 비교** (`cmpCardHtml`) — 어제·오늘 레코드의 `levels`(붉은기·건조함·각질 1~3, 트러블 개수)를 나란히 놓고 증감을 `▼/▲`로 표시합니다. 한쪽이 없으면 `–`로 두고 `어제 기록이 없어…` / `오늘 기록을 남기면…` / `아직 기록이 없어요…` 안내로 바꿉니다(값을 지어내지 않음).
- **관찰 한 줄** (`obsText`) — 저장된 값에서 규칙에 맞을 때만 만듭니다. ①같은 항목이 **3일 이상 2단계 이상**이면 `3일째 붉은기 2단계 이상이에요.` ②어제와 다르면 `어제보다 붉은기 1단계 내려갔어요.` / `트러블 1개 줄었어요.` 규칙에 맞는 날이 없으면 **문구 자체를 넣지 않습니다**(시안의 예시 문장을 하드코딩하지 않음).
- **내 기록 탭** (`recCardHtml`) — 머리 아래에 `오늘 기록 · 10초` 카드(붉은기·건조함·각질 1~3, 트러블 0~4+)를 넣고, 그 아래에 같은 `어제와 비교` 카드 → 달력 → 내 현재 고민 → 케어 순서 → 최근 기록 순서입니다. 누른 값은 화면 안 초안(`S.lvDraft`)에만 두고 `오늘 기록 저장`을 눌러야 저장합니다. **어제 값이 있으면 항목마다 미리 채워** 두고 그 사실을 한 줄로 알립니다.
- **저장 형식** — 같은 `sg_log_d{날짜}` 레코드에 `levels: { red, dry, flake, acne }` 한 칸만 더합니다. 기존 `state·states·symptoms·status·memo·ointments`는 건드리지 않고, `normRecord()`가 `levels`를 버리지 않도록 고쳤습니다(옛 기록에 없으면 `null`). 네 항목만 남긴 날도 달력에 `기록한 날`로 보이고 최근 기록 줄에는 `붉은기 · 건조함`처럼 나옵니다.
- **한·영** — 새 문구 40개를 `i18n.js` `ISG_UI.ko/en.recap`에 넣었고(`rc()`가 언어별로 읽음), 영어 화면 한글 0건입니다.
- **검사** — `run_tests.py` 1,215 · `lang_check.py` 73 · `web_check.py`(390·320 라이트·다크 가로 넘침 0) · `kit_audit_20261212.py` 0건 통과. 새 검사 `work/skin-guide-recap/revisit_check.py` 38건(연속 0일·나흘 연속·levels 저장·메모 보존·관찰 규칙·미리 채우기·옛 기록 호환·달력 표시), `click_check.py` 19건(단추 클릭 → 저장 → 홈 갱신, 자세히 보기 접기/펼치기, 콘솔 오류 0).
- 버전: `index.html` 의 `?v=` 를 `20261212r` → `20261212s` 로 올렸습니다.

## 바쿠치올 대표 상품 교체 · 티트리/아이크림 문구 · 루틴 병합 오류 (2026-12-12)

### 1) `bakuchiol` 슬롯이 실제로는 레티놀 제품이던 오류
- **원인**: `bakuchiol` 슬롯의 연결 상품이 `이니스프리 레티놀 시카 모공 흔적 앰플`(레티놀 0.03%, **바쿠치올 없음**)이었습니다.
  같은 성분으로 `bakuchiol-b5`(더마팩토리 바쿠치올 5%)가 따로 있어 두 슬롯이 겹쳤습니다.
- **교체**: `bakuchiol` → **더마팩토리 바쿠치올 5% 앰플, 20ml, 15,450원** (`link.coupang.com/a/jjvPiNMulg`, 2026-12-12 쿠팡 파트너스 판매가·용량 확인).
  중복 슬롯 `bakuchiol-b5`는 합쳐 `SHOP_LINKS` 127 → **126종**(쿠팡 121 + 올리브영 4 + 테무 1). 이니스프리용 올리브영·네이버 비교 행은 지웠습니다.
- **카드 연결 정리**: `pore-loose`(처진 세로 모공)·`wrinkle-lift`(처진 탄력)은 카드 문구가 `레티놀 시카 모공 앰플`이므로 대표 상품을 `retinol` 슬롯으로 돌렸습니다(이니스프리 레티놀 앰플 링크 그대로).
  `wr-retinol` 슬롯의 이니스프리 앰플은 요청대로 유지했습니다.
- **`diff`(제품 차이 · 자세히)**: 더마팩토리 vs 코스알엑스 더 블루 펩타이드 바쿠치올 플럼프 글로우 세럼 — 바쿠치올 **5% vs 0.25%(20배)**, 20ml 1g vs 50ml 0.125g,
  로션 타입 튜브 vs 펩타이드 6종 묽은 세럼, 무향·실리콘 2종 vs 변성알코올 16번째, 10ml당 7,725원 vs 5,600원(바쿠치올 1g당 15,450원 vs 224,000원).

### 2) 안전·성분 문구 2건
- **아로마티카 티트리 퓨리파잉 토닉**: “전성분 1번째가 에탄올이라 건조하거나 예민한 두피는 주의하세요.” 를 제품 설명에 넣었습니다(영어판 동일).
- **라네즈 워터뱅크 블루 히알루로닉 아이크림**: “전성분 39번째에 향료가 있어 향에 예민하면 눈가에 바르기 전에 팔 안쪽에 먼저 테스트하세요.” 를 넣었습니다(영어판 동일).

### 3) 제품함 → 아침·저녁 루틴 병합 오류 (사용자 라이브 캡처)
- **밤 전용이 아침에**: `kitWhenOf`가 `use` 문구만 읽어 히드로퀴논(`멜라토닝`)·BPO(`파티마겔`)·살리실산 2%(`애크린겔`)·아젤라산(`아젤리아`)·패치를 아침 줄에도 넣었습니다.
  제품 id → 안내 문구 → 제품 이름 순으로 읽는 표(`KIT_WHEN_BY_ID`)를 넣어 **멜라토닝·애크린겔·파티마겔·아젤리아·여드름 패치·레티놀·AHA는 밤 줄에만** 들어갑니다(영어판 id 포함).
- **크림 2~3개**: `kitMixLine`이 기본 줄을 지우지 않고 뒤에 덧붙여 `세라마이드 크림 → 장벽 크림 → 판테놀 크림`이 이어졌습니다.
  같은 단계의 기본 줄을 내 제품이 **대신 차지하고 나머지는 빼도록** 고쳤습니다(수분·보습·각질·눈가·선크림·오일).
- **연고 5개를 한 번에**: 연고·토너처럼 강한 단계가 한 줄에 2종 이상이면 `연고 6종 · 필요한 곳에 1종만`처럼 **한 줄로 묶고**, 현재 고민에 맞는 제품을 앞에 적습니다(`kitFoldLine`).
  수분 세럼은 3종부터 `수분 4종 · 1~2종만`으로 접습니다. 충돌 경고(`내 제품 충돌 주의`)는 그대로 함께 뜨고, 영어판은 같은 문구를 영어로 씁니다.
- **세안 중복**: 결과 루틴에 이미 `미온수 세안`이 있으면 기본 `미지근한 물 세안`을 또 붙이지 않습니다(`faceLine`).
- **전수 검사**: `kit_audit_20261212.py` — 결과 151개 × 제품함 20종 전부에 대해 ①시간대 ②같은 단계 중복 ③부위 섞임 ④연고·강한 활성 다중 나열을 검사해 **0건**.
- **검사**: `run_tests.py` 1,215 PASS(연고 5종+판테놀 크림 케이스 5건 추가) · `lang_check.py` 73 · `web_check.py` 통과 · `kit_routine_check.py` ⑤ 케이스(390px 스크린샷 `08-kit-oints-cream.png`) 통과.

### 4) 푸터 `FEATURED ON` 줄
- 검은망고 배지 옆에 **드림보트**(`https://dreamboat.kr/discover/isol-skin-guide-acne-ointment`, 새 탭 · `rel="noopener noreferrer"`)를 같은 톤의 글자 배지로 추가했습니다.
  검은망고 배지의 `?ref=skin-guide`·로고·`ANISOL SKIN GUIDE` 표기는 그대로입니다. 피클 미니앱에는 이 줄 자체가 없어(외부 이미지·배지 미포함) 웹에만 들어갑니다.

## 제품함 제품을 아침·저녁 루틴 순서표에 연결 (2026-12-12)

`제품함`에 담아 둔 제품이 결과 화면의 `아침 · 저녁 루틴`에는 하나도 나오지 않던 것을 이었습니다.
사용자 요청은 **"내가 가진 제품으로 오늘 뭘 어떤 순서로 바를지"** — **"그렇게 해줘."**

- **`app.js` `kitRoutine()`**: `sg_kit_` 제품을 기존 순서 규칙 그대로 — 세안 → 토너·각질 → 수분 → 눈가 → 보습 → 연고 → 오일 → 선크림 —
  제 자리에 넣습니다. 단계는 이름 → (기본 21종은) 제품 id → 성분 계열 차례로 짚고, `수분 세럼`·`보습 크림`·`선크림 SPF50+ PA++++`처럼
  기본 뼈대로 채운 단계는 같은 단계의 내 제품 이름으로 바꿔 보여 줍니다. 선크림은 아침 줄에만, 흉터 전용(노스카나겔)은 아문 뒤(`scar`) 결과에서만 들어갑니다.
- **`내 제품` 배지**: 단계마다 배지 + `수분 단계 · 세럼`처럼 어느 단계로 들어갔는지 한 줄(`.stepkit`). 화살표는 뒤 단계와 함께 줄을 바꿉니다(`.stp`).
- **단계 확인 필요**: 이름·성분으로 단계를 알 수 없는 제품은 `기타`로 밀지 않고 따로 모아 단계 8개 버튼으로 직접 고르게 합니다(고른 단계는 `sg_kstage_<제품 id>`에 저장).
- **충돌 경고**: 루틴 화면에 `.rtwarn` 블록(`내 제품 충돌 주의`)을 더했습니다. 결과 성분끼리의 빨간 `충돌 주의` 카드는 2026-12-09 결정대로 그대로 두고
  (추천 성분끼리만), 제품함 보유 성분 때문에 생기는 경고만 이 블록에 나옵니다.
- **회귀 없음**: 제품함이 비면 루틴 HTML이 이전과 같습니다(문자열 그대로, `run_tests.py` 검사).
- **검사**: `run_tests.py` 1,207 PASS(새 검사 22건 — 빈 제품함·세럼/크림/선크림 순서·배지·단계 확인 필요·직접 고르기·충돌 경고·부위 분리) ·
  `kit_routine_check.py`(새 파일 — 390·320px 라이트·다크 실제 화면, 콘솔 오류 0·가로 넘침 0) · `warn_kit_check.py` · `web_check.py` ·
  `lang_check.py` 73 · `view_check.py` 통과. 한국어·영어 화면 모두 확인(영어는 i18n 사전에 단계 문구 추가). 캐시 `20261212n`.

## 가격 비교 묶음마다 간략한 제품명 (2026-12-12)

사용자가 `붉은 자국 (PIE)` 결과 폰 캡처를 보내며 **"제품 이름 간략히 적어줘"**라고 했습니다.
`이 고민 인기 제품` 카드의 쇼핑몰별 가격 비교는 `쿠팡 / 네이버 스토어 / 올리브영` 줄만 있고
그 묶음이 `센텔리안24 마데카 크림`인지 `라로슈포제 시카플라스트 밤 B5+`인지 화면에 없었습니다.

- **원인**: `app.js` `shopCompareHtml()`이 카드 안 비교(`compact`)에서는 머리를 아예 그리지 않았고,
  큰 블록에서도 성분 이름(`ing`) 한 개만 붙였습니다. 판매처 행은 쇼핑몰명·가격·용량·단가·사은품만 보여 줍니다.
- **`brief` 124종**: `SHOP_LINKS`(한국어) 상품마다 `brief`(브랜드 + 핵심 제품명)를 넣었습니다.
  예 `panthenol` → `라로슈포제 시카플라스트 밤 B5+`, `madecassoside` → `센텔리안24 마데카 크림`,
  `ceramide` → `일리윤 세라마이드 아토 크림`, `vitc-sola-oy` → `고려은단 쏠라C 젤리스틱`.
  판매처마다 용량·기획 구성이 달라도 공통으로 알아볼 수 있는 이름만 적었고, 용량·단가·사은품은 기존 그대로입니다.
- **그리는 법**: 비교 묶음 머리에 `brief`를 굵게 한 줄(`.shop-cmp-prod`), 큰 블록에서는 그 옆에 성분 칩(`ing`)도 함께.
  제품함 추천처럼 카드 제목(`rank-name`)이 이미 제품 이름인 곳은 이름 줄을 빼고 제목을 `brief`로 바꿔 두 번 나오지 않게 했습니다.
- **영어**: 영어판의 대표 판매처는 아마존이라 비교 행 머리에 영문 `short`(예 `SKIN1004 Centella ampoule`·`Cicaplast Baume B5+`)를 그대로 씁니다.
  함께 고침: 영어 비교 행의 쇼핑몰명이 `Coupang`으로 나오던 것을 `Amazon`으로 바로잡았습니다(i18n `shop.market`).
- **검사**: `run_tests.py` 1,186 PASS(`brief` 124종 존재·비교 묶음 6곳 머리 이름=쇼핑몰 줄보다 위 검사 4건 추가) ·
  `pair_check.py` 52 PASS(PIE 카드 `.shop-cmp-prod` 두 이름 검사 추가) · `web_check.py` 통과 · `trial_check.py` 29 ·
  `lang_check.py` 73 · `part_check.py` 44 · `unit_check.py` 5 · `cat_split_check.py` 395 · `geo_check.py` 통과.
  390px·320px 라이트·다크(+글자 아주 크게) 라이브 스크린샷에서 이름이 한 줄로 들어가고 가로 넘침 0(두 앱 동일). 캐시 `20261212e`.

## 대표 상품 블록 제목 — 블록에 든 성분 전체로 (2026-12-12)

사용자가 이너뷰티 `아연` 결과 캡처를 보내며 **"아연 대표상품에 오메가랑 판토테산이 왜있어"**라고 했고,
이어서 **"다른부분도 그러해"**라고 해 전체를 전수 점검했습니다.

- **원인**: 블록 제목이 `shopIds`의 **첫 상품 성분 하나(최대 두 개)**만 따서 `아연 15mg 대표 상품`처럼 만들고,
  이름이 12자를 넘으면 첫 성분만 남기는 규칙이었습니다. 그래서 아연 블록에 오메가3·판토텐산이 함께 있어도 제목은 아연만 말했습니다.
- **고친 방법(렌더링 규칙)**: `app.js` `shopTitle()`이 블록의 상품 **모두**에서 성분 이름을 모아(중복·포함 관계 정리) `·`로 잇습니다.
  4가지가 넘으면 한 성분만 골라 쓰지 않고 `추천 성분 대표 상품`(이너뷰티 `추천 성분 영양제`, 도구 `추천 도구·용품`)으로 묶습니다.
  이너뷰티는 `추천 영양제`, 도구는 `추천 도구`를 붙입니다.
- **상품마다 짧은 이름(`head`)**: 두피·헤어·도구·세안제처럼 `ing`이 성분이 아니라 제품 이름인 경우가 있어,
  `SHOP_LINKS` 61종(한국어)·62종(영어)에 `head`를 붙였습니다. 예 `sun-cream` → `선크림`, `scalp-greasy`의 샴푸 → `티트리 샴푸`.
- **이너뷰티 4트랙**: `아연·오메가3·판토텐산(B5) 추천 영양제` · `세라마이드·히알루론산·오메가3 추천 영양제` ·
  `비타민C·글루타치온 추천 영양제` · `저분자 콜라겐·비타민C 추천 영양제` (`shopIds`에 실제로 든 성분을 모두 적음).
- **함께 고친 것**: `body-bacne`의 고정 제목 `살리실산(BHA)·징크`를 지웠습니다(연결된 상품 두 개에 징크가 없음 → `등드름 바디워시·등드름 BHA 미스트`).
  `eye-wrinkle`의 `카페인 · 레티날`은 두 아이크림을 각각 대표 성분으로 부르는 제목이라 그대로 두었습니다.
- **전수 점검**: 상품이 붙은 결과 **258건(한 125·영 119, 세안제·눈가 제외)**을 상품별로 대조 — 고치기 전 어긋남 **84건**(한 33·영 51) → **0건**.
  제목이 바뀐 결과는 한국어 60건·영어 42건입니다(`work/skin-guide-shoptitle-20261212/audit_titles.py`, `compare_old_new.py`).
  예: `burn` → `세라마이드·판테놀·히알루론산`, `barrier` → `판테놀·세라마이드·병풀`, `kp-rough` → `우레아·락틱애씨드·세라마이드`,
  `scalp-folliculitis` → `BHA(살리실산)·두피 스케일러·티트리 두피 토닉`, `tool-guasha-face` → `스테인리스 괄사·얼굴 괄사 추천 도구`.
- **검사**: `run_tests.py` 1,182 PASS · `web_check.py` 통과(콘솔 에러 0) · `trial_check.py` 29 PASS.
  390px·320px 라이트/다크 라이브 스크린샷에서 가장 긴 제목(`티트리 샴푸·씨솔트 두피 스케일러 대표 상품`)이 두 줄로 들어가고 가로 넘침 0.

## 테무 괄사 · 올리브영 7종 가격 비교 · 이너뷰티 4트랙 (2026-12-11 밤)

### 1) 쇼핑몰별 가격 비교 (한국어 화면)
같은 성분을 여러 쇼핑몰이 팔 때 한 상품 안에서 판매처를 한 줄씩 비교합니다. 줄마다 **쇼핑몰명 · 판매가(용량) · 10ml(10g·1매)당 가격 · 사은품**이 들어가고, **단가가 가장 싼 판매처를 맨 위에 `최저가`**로 올립니다(블록 머리에 `가격 비교 · 최저가 ○○` 한 줄).

- 판매처는 `data.js` `SHOP_LINKS`의 `naver`(네이버 쇼핑 커넥트)·`oy`(올리브영 쇼핑 큐레이터) 배열과 쿠팡 링크를 합쳐 만듭니다(`offersOf`). 한 곳에서만 파는 상품은 지금처럼 쿠팡 버튼 하나로 보여 줍니다.
- 올리브영 `oy.run` 7종(라로슈포제 시카플라스트 B5+·일리윤 아토 집중크림·라운드랩 자작나무 선크림·케어플러스 스팟 패치·비플레인 녹두 클렌징폼·토리든 다이브인 세럼·폴라초이스 BHA)을 붙였습니다. 가격·용량·사은품은 2026-12-11에 올리브영 상품 페이지에서 직접 확인한 값만 적었습니다(예: 시카플라스트 100ml 29,400원 + 파우치·시카 토너 50ml·히알루 세럼 3ml 증정 → 10ml당 2,940원). **2026-12-13 확인**: 그중 라로슈포제 B5+·토리든 다이브인 세럼은 이후 대표 상품이 에스트라 에이시카365·웰라쥬로 바뀌어 앱에 붙일 상품이 없습니다(다른 제품에 돌려 붙이지 않았고, 나머지 5개는 그대로 살아 있습니다. 앱의 올리브영 링크는 모두 24곳).
- 비플레인 클렌징폼은 용량 표기가 기획 구성과 달라 **올리브영이 페이지에 매긴 10ml당 766원**을 `unit`으로 그대로 받아 적었습니다(계산값을 지어내지 않음).
- 사은품 표기는 `🎁 사은품: …` / `사은품 없음` / `사은품 확인 전` 세 가지입니다. 확인하지 않은 판매처에 '없음'이라고 쓰지 않습니다.
- 영어판은 아마존 링크만 있어 비교 줄이 생기지 않고, 지금까지의 `View on Amazon` 카드 그대로입니다.

### 2) 테무 괄사 + 할인코드
- `https://temu.to/k/gyofyvykubo` — NILIYA 스테인리스 물고기형 괄사 보드(1개). `market: 'temu'`로 구분하고 `셀룰라이트`·`처진 탄력·모공 주름` 결과에 붙였습니다(자극을 피해야 하는 여드름·장벽 결과에는 넣지 않음).
- 테무는 판매가(2026-12-11 확인 5,414원)와 `사은품 없음`만 보여 주고 **단가는 적지 않습니다**(도구형·1개 상품).
- 바로 아래에 할인코드 **`rfa068198`** — `신규 앱 사용자 · 25,000원 이상 주문 시 최대 30,000원 할인. Temu 앱에서 상품을 담고 결제할 때 코드를 입력하세요.` 코드는 `user-select: all`로 두어 길게 눌러 복사할 수 있습니다. 영어판에도 `View on Temu` 줄과 같은 안내가 들어갑니다.
- `SHOP_NOTE`(공정위 대가성 고지)에 쿠팡 파트너스·올리브영 쇼핑 큐레이터·테무 제휴를 모두 적었고, 올리브영 가격 확인일(2026-12-11)을 덧붙였습니다.

### 3) 이너뷰티 4트랙
첫 화면에 여섯 번째 카테고리 `💊 이너뷰티`(영어 `Inner beauty`)를 넣고 고민 4가지를 더했습니다. 결과 카드는 `이너뷰티는 이렇게 챙기세요` 제목과 `먹는 보조 · 식후 복용 · 과다 복용 주의` 안내를 씁니다.

| 트랙 | 성분 | 핵심 주의 |
| --- | --- | --- |
| 여드름·피지 | 아연 15~30mg · 오메가3 · 판토텐산(B5) | 아연은 **식후**, 고함량 비오틴·B12·유청단백질은 피지가 늘 수 있음 |
| 건조·장벽 | 식물성 세라마이드 · 저분자 히알루론산 · 오메가3 | 지용성은 식후, 먹는 보습이 바르는 보습을 대신하지 않음 |
| 기미·항산화 | 비타민C 500~1,000mg + 비타민E · 글루타치온 | 자외선 차단이 먼저, 위가 쓰리면 식후, 신장 질환은 의사와 상의 |
| 탄력·주름 | 저분자 콜라겐 펩타이드 2.5~5g + 비타민C | 8~12주 꾸준히, 흡연·자외선은 효과를 지움 |

- 의료·치료 표현 없이 **건강기능식품 보조** 기준으로만 썼고, 모든 카드에 과다 복용·식후 복용 주의를 넣었습니다.
- **제휴 링크는 붙이지 않았습니다.** 발급된 쿠팡·아이허브 링크가 없어 지어내지 않았고, 나중에 `SHOP_LINKS`에 상품을 만들고 그 결과의 `shopIds`에 넣으면 그대로 붙습니다.
- 이너뷰티 결과는 바르는 루틴이 없어 아침·저녁 루틴 블록을 그리지 않고(`kind: 'inner'`), 기록·루틴 계산에서도 빠집니다.

- 검사: `run_tests.py` 1,180 · `web_check.py` · `lang_check.py` 73 · `cat_split_check.py` 395 · `part_check.py` 44 · `pair_check.py` 51 · `unit_check.py` 5 모두 PASS, 콘솔 오류 0. 새 검사 — 이너뷰티 4트랙 카드·결과 화면(제목·식후·루틴 없음), 테무 링크·할인코드, 판매처 행(단가·사은품)·최저가 순서.

## 고민 선택 화면 `선택 초기화` · `맨 앞으로` (2026-12-11 밤)

고민을 고르는 화면(첫 화면 · 카테고리 안쪽)에서 선택을 한 번에 비우고, 어느 화면에서든 첫 화면으로 돌아올 수 있게 두 버튼을 넣었습니다. 한국어·영어 웹과 피클 미니앱(`8f1e0050`)에 같은 모양으로 들어갑니다.

- **`선택 초기화`** (영어 `Reset`) — 하단 고정 바에서 `N개 선택 · 다음으로` 왼쪽에 붙습니다(테두리 버튼). 고른 고민이 1개 이상일 때만 보이고, 누르면 `S.picked`·답변·진행 상태를 비우되 **보던 카테고리 화면에 그대로 머뭅니다**. 체크 표시와 `0개 선택 · 다음으로`가 즉시 바뀝니다.
  - 첫 화면의 `고른 고민` 칩 옆 `모두 비우기`는 그대로 두었습니다(둘 다 선택을 비우고, `모두 비우기`는 첫 화면으로 돌아옵니다 — 이미 첫 화면이라 결과는 같음).
  - 안드로이드 스크롤 튐을 막으려고 고른 카드만 부분 갱신하는 `paintPick()`에도 `선택 초기화`를 붙였다 떼는 처리를 넣었습니다(전체 다시 그리기 없음).
- **`맨 앞으로`** (영어 `Home`) — 첫 화면에서는 숨기고, 카테고리 안쪽·세부 질문·결과 화면의 상단 진행 바 **오른쪽**에 집 아이콘 + 이름의 알약 버튼으로 둡니다. 누르면 첫 화면(5대 카테고리)으로 가고 **고른 고민은 그대로 남습니다** — 홈의 `고른 고민` 칩으로 이어서 고르거나 `선택 초기화`로 지울 수 있습니다.
  - 머리 로고·이름(`ANISOL SKIN GUIDE`)도 눌러서 첫 화면으로 갈 수 있게 버튼(`.wmbtn`)으로 감쌌습니다.
  - 역할 구분: `맨 앞으로` = 화면만 첫 화면으로 · `선택 초기화` = 고른 것만 비움 · `처음부터 다시 하기`(결과 화면) = 전부 지움.
- 390·320px에서 상단 바와 하단 바가 겹치거나 넘치지 않고, 두 버튼 사이 간격은 390px 기준 9px·320px 기준 14px입니다.
- 검사: 새 `miniapps/skin-guide-checks/reset_check_20261211.py` (PASS 162) — 웹 한·영 390·320 + 미니앱 390·320(라이트·다크 별도 촬영)에서 ① 카테고리에서 2개 골랐을 때 두 버튼 표시·겹침 없음 ② 초기화 뒤 0개·체크 해제·버튼 숨김 ③ 맨 앞으로 → 첫 화면·선택 유지 ④ 로고 → 첫 화면 ⑤ 질문·결과 화면의 맨 앞으로 ⑥ 가로 넘침 0·콘솔 오류 0.
  기존 `run_tests.py` 1,172 · `web_check.py` · `lang_check.py` 73 · `cat_split_check.py` 395 · `part_check.py` 44 · `pair_check.py` 51 · `unit_check.py` 5 · `term_check.py` · `geo_check.py` · `view_check.py` 모두 통과.
- 붉은기 질문(`q2g`) 선택지 2번을 알아보기 쉬운 말로 바꿨습니다 — 한국어 `물·순한 크림만 닿아도 따갑고 화끈거림 (장벽 약화)`, 영어 `Stinging and hot even with water or a gentle cream (weakened barrier)` (중복되던 `hint`는 지움).
- 버전: `index.html` 의 `?v=` 를 `20261211j` → `20261211k` 로 올렸습니다.

## 검색·AI 노출 문구 최신화 (2026-12-11 밤)

검색엔진·SNS 미리보기·AI 검색에 보이는 문구를 지금 서비스 스펙(고민 51 · 성분 54 · 연고 16/14 · 무료 3/PRO 48 · 12,900원/$9.99)에 맞췄습니다.
기준값은 `data.js`에서 직접 센 값입니다 — 고민 51(피부 17·바디 11·두피 6·헤어 9·관리 8), 성분 54(9·9·9·8·6·9·4), 결과 136, 상품 링크 108, 연고 한국어 16·영어 14.

- **`index.html`** — `<title>`·`meta[name="description"]`·`og:title`·`og:description`·`twitter:*`에 60가지 고민·성분 54종·연고 20종·무료 3가지를 넣었습니다.
  JSON-LD `SoftwareApplication.description`의 옛 `40가지 고민 질문`을 **60가지**로, `featureList` 둘째 항을 `약국 연고 20종 · 성분표 54종`으로 고쳤습니다.
  `Person.sameAs`에 피부 앱 전용 인스타 `https://instagram.com/isol.skin`을 더했고(2026-12-25 `https://instagram.com/an.isols`로 변경), 같은 주소가 한국어·영어를 함께 열므로 `WebSite`·`SoftwareApplication`의 `inLanguage`를 `["ko-KR", "en"]`로 적었습니다.
- **`i18n.js`** — 화면이 언어에 따라 제목·설명을 바꾸는 `ISG_UI.ko.meta`·`ISG_UI.en.meta`도 같은 문구로 맞췄습니다(영어 제목은 검사 규칙에 맞춰 `ANISOL SKIN GUIDE — Skin …`으로 시작).
- **`en/index.html`** — `/?lang=en`으로 보내는 안내 페이지의 제목·설명·OG·트위터 미리보기도 새 영어 문구로 맞췄습니다(색인은 `noindex`, 원본은 `?lang=en`).
- **`app.js`** — 이용약관 제1조의 `나머지 23가지` → **57가지**, 연고 주석 7종 → 20·17종, 영어 전면 무료 주석 정정.
- **`data.js`** — 질문 흐름 주석의 `나머지 42개` → **48개**.
- **`sitemap.xml`** — `lastmod` 2026-12-09 → **2026-12-11**(홈·영어). `geo_check.py`의 lastmod 기대값도 함께 올렸습니다.
- **`llms.txt`** — 새 파일. ChatGPT·퍼플렉시티 등 AI 검색이 그대로 인용할 수 있게 서비스 범위·무료/PRO·가격·저장 방식·의학적 한계·주요 주소를 한국어·영어로 적었습니다.
- 버전: `index.html`의 `?v=` 네 곳 `20261211i` → **`20261211j`**.
- 검사: `run_tests.py` 1,172 · `web_check.py` · `lang_check.py` 73 · `geo_check.py` · `part_check.py` 44 · `pair_check.py` 51 · `cat_split_check.py` 395 · `term_check.py` · `unit_check.py` 5 · `view_check.py` 모두 PASS, 콘솔 오류 0.

## 바디 고민 4종 피클 미니앱 동기화 (2026-12-11 밤)

- 2026-12-09 공개 웹에만 있던 **바디 고민 4종**(`underarm-dark` 겨드랑이·사타구니 착색, `cellulite` 셀룰라이트,
  `stretch-red` 붉은 튼살, `stretch-white` 흰 튼살)을 피클 미니앱(`8f1e0050-05a0-4d1c-8c23-4944f365082d`)에도 옮겼습니다.
  웹의 **질문 선택지 4줄 · 결과 카드 4개 · 홈케어(HOME) 4줄**을 한 글자도 다르지 않게 `miniapps/skin-guide/data.js`에 넣었습니다.
  (미니앱은 한국어 한 벌이라 `pro: true` 잠금·PRO 안내 주석은 넣지 않음 — 나머지 자료는 웹 한국어판과 글자 단위로 동일.)
- 이제 미니앱 `바디` 카드는 6 → **11개**(모공각화증·굳은살 + 새 4종 + 등드름·팔꿈치·극건조·땀·인그로운),
  자료 규모는 선택지 **59**(웹·미니앱 공통) · 결과 **144** · 상품 **123종**(쿠팡 118 · 올리브영 4 · 테무 1)입니다.
- 상품 id는 모두 기존 `SHOP_LINKS`에 있었습니다(나이아신아마이드·알파알부틴·트라넥사민산·트라넥사민산 바디로션·레티놀·
  카페인 바디로션·마데카소사이드·판테놀·바이오오일·시어버터·세라마이드·튼살 크림) — 새 링크 발급 없음.
- 검사 수정: `run_tests.py`는 더 이상 신규 4종을 걷어 내지 않고 웹과 직접 비교하고(pro 플래그만 정규화), `spec.js`는
  결과 136 · 선택지 51로 기대값을 올렸습니다. 4종은 사용법·금지가 3줄이라(`DENSE3`) 그 넉 항목만 3줄을 허용하고,
  바이오오일(`ing: '바이오오일 (튼살·보습)'`)은 성분명이 없어 `PAIR_OK` 에 `stretch-red` 짝만 예외로 적었습니다.
- 검사 결과: `run_tests.py` 1,172 PASS / FAIL 0 (웹·미니앱 data.js 동일 OK) · `web_check.py` · `lang_check.py` 73 ·
  `part_check.py` 44 · `pair_check.py` 51 · `cat_split_check.py` 395 모두 통과. 미니앱 화면에서 바디 4종 선택 → 결과 카드 4개 모두 열림, 콘솔 오류 0.
- 미니앱 저장값 2건(`sg_log_d2026-12-05`·`sg_log_d2026-12-06` 기록)은 그대로 보존했습니다.

## 검은망고 등록 배지 (2026-12-11)

- 검은망고가 준 배지 코드(`downloads/1a2628f4f2ecfb82_ANGjdJ-k_ISOL-SKIN-GUIDE-badge.html`)를 **한국어 첫 화면 푸터**에 달았습니다.
  위치는 **푸터 맨 아래** — 의료 고지(`.foot-note`)와 `이용약관·환불정책 · 개인정보 처리방침`(`.legal-links`) 줄 **다음**입니다.
  (처음에는 진료(빨간 신호) 카드 아래·고지 위에 큰 흰 카드로 달았는데, 같은 날 저녁 사용자 요청으로 **훨씬 작은 미니 배지로 줄여 맨 아래로** 내렸습니다.)
- 링크: `https://www.mangomarket.ai.kr/service/skin-guide?ref=skin-guide` (`target="_blank" rel="noopener"`).
  `?ref=skin-guide` 는 검은망고 쪽 '공유 유입' 집계용이라 그대로 둡니다. 로고 이미지도 검은망고 주소(`logo-mark-320.png?v=88`) 그대로.
- 구성은 검은망고 코드 그대로(로고 · `FEATURED ON` · `검은망고` · `ANISOL SKIN GUIDE`)이고, 클래스는
  `.mango-badge`·`.mango-mark`·`.mango-txt`·`.mango-k`·`.mango-n`·`.mango-app` 입니다.
- **작게 · 은은하게 (2026-12-11 저녁)**: 로고 32→**18px**, 패딩 `11px 15px`→`6px 10px`, 모서리 13px→알약(999px),
  배경 투명 + `--line` 1px 테두리, 그림자 없음, 투명도 .82. 글자는 `FEATURED ON` 8.5px(자간 .13em·`--muted`) ·
  `검은망고` 11px(`--ink`) · `ANISOL SKIN GUIDE` 10px(`--muted`, 구분선). 390px에서 배지가 **284×56px → 265×32px** 로 줄었습니다.
  라이트 3색(빈티지 핑크·크림·세이지)과 다크 모두에서 배경에 잠기고, 다크에서는 검은 로고가 종이에 묻히지 않도록
  로고 뒤에만 옅은 판(`rgba(255,253,252,.1)`)을 깝니다(테마 선택·기기 다크 둘 다).
  320px + 글자 '아주 크게'에서는 앱 이름이 말줄임(`ANISOL SKIN GUI…`)이 되고 가로 넘침은 없습니다.
- 영어 화면(`?lang=en`·`/en/`)에는 넣지 않습니다 — `mangoBadgeHtml()` 이 `LANG === 'en'` 이면 빈 문자열을 돌려줍니다.
- 검사(2026-12-11 저녁, 미니 배지): `run_tests.py` 1,172 PASS · `web_check.py` 통과(콘솔 오류 0) · `lang_check.py` 73 ·
  `cat_split_check.py` 395 · `unit_check.py` 5 · `view_check.py`·`term_check.py`·`geo_check.py` 통과.
  DOM 확인: 390px 테마 4종 모두 배지가 `.legal-links` **아래** 1개, `href`·`target`·`rel`·로고 `src` 그대로, 그림자 `none` · 배경 투명.
- 버전: `index.html` 의 `?v=` 를 `20261211h` → `20261211i` 로 올렸습니다(`styles.css`·`app.js` 두 곳 — `data.js`·`i18n.js` 는 그대로).

## 네이버 쇼핑 커넥트 · 법적 고지 (2026-12-10)

- **네이버 버튼**: `data.js` 의 `SHOP_LINKS` 상품이나 성분표(`CARE`·`SOOTHE`…) 항목에 `naver: [{ url, product, price, store }]`
  를 넣으면, 한국어 화면에서 쿠팡 버튼 **옆에 `네이버 스토어` 버튼**이 나란히 붙습니다(`shop-pair`).
  쿠팡 상품이 없는 성분(비사보롤)은 `naver` 만 있으면 점선 테두리의 네이버 상품 카드로 나옵니다.
  영어 화면(`?lang=en`)에는 네이버 링크를 그리지 않습니다(아마존 링크 그대로).
- **대가성 고지**: 결과·성분표·제품함 하단 `.shop-note` 한 블록에 쿠팡 파트너스 문구(`SHOP_NOTE`)와
  네이버 쇼핑 커넥트 문구(`NAVER_NOTE`, 한국어만)를 줄바꿈으로 이어 표시합니다.
- **의료 고지**: 결과 화면 하단에만 `UI.medNotice` 한 번(한국어·영어 각각 고정 문구). 첫 화면·다른 탭에는 넣지 않습니다.
  검사 스크립트는 이 문장을 걷어 낸 나머지에서 '진단' 낱말을 확인합니다.
- **영어 아마존 고지**: 영어 `SHOP_NOTE` 는 아마존 필수 문구 그대로 `As an Amazon Associate I earn from qualifying purchases.`
- **검사**: `spec.js`(네이버 버튼·고지·의료 고지 1회) · `lang_check.py`(영어에 네이버 0) · `pair_check.py` · `web_check.py` · `render_check.py`

## 언어 (2026-12-09 한·영 통합)

한국어판과 영어판을 한 앱으로 합쳤습니다. 앱을 열면 **① 주소의 `?lang=ko`·`?lang=en` → ② 저장된 선택
(`localStorage.sg_lang`) → ③ 기기 언어(`ko`로 시작하면 한국어)** 순서로 언어가 정해지고, 헤더 오른쪽의
작은 칩(`EN` / `한국어`)으로 언제든 바꿀 수 있습니다. 한국어 화면은 예전 그대로이고, 영어 화면은 같은 화면에
영어 문구·아마존 링크·₩ 표기가 들어갑니다. 자세한 구조와 검사 방법은 [docs/languages.md](docs/languages.md).

## 맞춤 보기 — 글자 크기 3단계 · 컬러 테마 3종 (2026-12-10 · 2027-01-02)

헤더 오른쪽 `Aa` 칩을 누르면 맞춤 보기 시트가 열립니다. 무료·PRO 구분 없이 누구나 쓸 수 있고,
고른 값은 브라우저 `localStorage`(`sg_font`·`sg_theme`)에 저장돼 다시 열어도 그대로입니다.

- **글자 크기** `sg_font`: `보통`(기본, 100%) · `크게`(약 +14%) · `아주 크게`(약 +26%).
  `html[data-fs]`가 `:root { --fs }`를 바꾸고, `styles.css`의 모든 `font-size`가
  `calc(Npx * var(--fs))`라서 카드·질문·버튼·결과 글이 함께 커집니다. 라벨 칸(`58px`·`84px`·`.os-k`)도
  `calc()`로 함께 넓혀 390px에서 잘리지 않습니다.
- **컬러 테마** `sg_theme`: `핑크 픽셀`(`pink`, 예전 빈티지 핑크 픽셀 복원) · `에디토리얼 키치`(`kitsch`, 기본) · `골드 쉬머 글라스`(`shimmer`, 2027-01-02 신규).
  `html[data-theme]`이 `--paper`·`--surface`·`--ink`·`--accent`·`--border` 등 색 변수를 덮어씁니다.
  저장 값이 없거나 예전 `cream`·`sage`·`dark` 값이면 기본 `kitsch`로 열리고, 고른 테마는 기기 다크 모드 설정보다 먼저입니다(라이트 3종 고정).
- 첫 화면 깜빡임을 막으려고 `index.html` `<head>`의 작은 스크립트가 본문보다 먼저 `data-fs`·`data-theme`을 붙입니다.
- 머리 브랜드(워드마크·`피부 고민 질문` 배지·`EN`/`Aa` 칩)는 글자 크기와 무관하게 고정입니다.
  좁은 화면(≤379px, 영어 ≤419px)에서는 배지를 숨겨 `Aa`·언어 칩이 한 줄에 들어갑니다.
- **검사**: `view_check.py`(테마 4 × 글자 크기 3 × 390px 넘침·잘림, 저장·재방문 유지, 영어 문구, 헤더 390·360·320)

## 기록 저장 방식

모든 기록·제품함·루틴 체크는 **방문자 각자의 브라우저 `localStorage`** 에만 저장됩니다.
서버로 보내는 코드는 한 줄도 없습니다(`fetch`·`XMLHttpRequest` 없음). 그래서

- 방문자마다 자기 기록만 보이고, 기기를 바꾸거나 브라우저 데이터를 지우면 사라집니다.
- 같은 링크를 열어도 운영자(건민 님)의 기록은 보이지 않습니다.
- `내 기록` 탭 하단에 "모든 기록과 제품함은 내 기기(브라우저)에만 저장되며 서버로 전송되지 않습니다." 안내가 있습니다.

## 아침 · 저녁 루틴 — 부위별 구분 (2026-12-10)

얼굴·두피·바디 고민을 함께 고르면 루틴이 한 문장으로 섞이지 않고 **부위별 줄**로 나뉩니다.

- 한 부위만 골랐을 때(예: 얼굴 고민만)는 예전처럼 `아침` / `저녁` 두 줄 그대로이고 부위 칩이 나오지 않습니다.
- 두 부위 이상이면 `저녁`(아침에도 섞이면 `아침`) 안에서 `얼굴` · `두피` · `바디`(`Face` · `Scalp` · `Body`) 칩이 붙은 줄로 나뉩니다.
  - 두피 줄은 샴푸(없으면 `샴푸`), 바디 줄은 `샤워`부터 시작해 얼굴용 `세안`이 앞에 붙지 않습니다.
  - 부위 판정은 `app.js`의 `partOf()` — 두피 8종(`scalp-*`), 바디(`kp-*`·`callus-thick`·`heel-crack`·`underarm-dark`·`cellulite`·`stretch-*`·`foll-body`·`cd-hand`·`cd-metal`·`wash-body`)이고 나머지는 얼굴입니다.
- 얼굴 줄은 단계를 순서대로 정렬합니다: **세안 → 각질·수분 토너 → 수분(세럼·앰플·로션) → 보습 크림 → 연고·국소 → 오일 덮기 → 아침 선크림**.
  그래서 `스쿠알란 오일 덮기`가 토너·수분보다 앞서지 않고, 수분·보습 단계가 없으면 `수분 세럼` · `보습 크림`이 들어가 어떤 얼굴 고민 조합에서도 기본 뼈대(수분 → 보습 → 아침 선크림)가 빠지지 않습니다.
- 검사: `spec.js` 48번(부위·순서·뼈대) · `part_check.py`(한·영 화면) · `web_check.py`(체크할 때 스크롤 유지)

## 내 기록 탭 — 내 현재 고민 · 다섯 영역 맞춤 케어 순서 (2026-12-10 · 밤 개정)

`내 기록` 탭은 **달력 → 내 현재 고민 → 나만의 케어 순서 → 최근 기록** 순서입니다.

- 수동으로 증상을 고르던 **'오늘 체크'(증상 이모티콘·바른 연고·메모)와 루틴 체크리스트는 없앴습니다.**
  달력은 지난 기록을 한눈에 보는 자리로만 남고, 날짜 칸은 누를 수 없습니다(보기 전용 `span`, `role="img"`).
- **내 현재 고민** — 고민 질문에서 결과 화면까지 가면 고른 Q1 고민과 그 답이 가리키는 결과 id를
  `localStorage` 의 `sg_my_concerns` (`{v:1, items:[{r:[결과 id], q:[Q1 id], at:'YYYY-MM-DD'}]}`)에 한 줄씩 쌓습니다.
  같은 결과를 다시 골라도 중복되지 않고, 최대 20줄입니다.
  각 줄의 `해결됨` 버튼(`data-act="myc-done"`)을 누르면 그 줄이 사라지고 아래 케어 순서가 **즉시** 남은 고민으로 다시 계산됩니다.
  담긴 고민이 없으면 "고민 질문에서 내 상태를 고르면 여기에 나만의 케어 순서가 자동으로 쌓여요" 안내와
  `고민 질문 하러 가기`(`data-act="go-pick"`) 버튼이 나옵니다.
- **나만의 케어 순서** — 남은 고민을 결과 종류로 다섯 영역에 나눕니다(2026-12-10 밤 두피·헤어 분리).
  - 🫧 **피부** — 여드름·발진·자극·가려움·모공·세안제 결과. 세안 → 수분 → 보습 → 연고·국소 → 선크림 뼈대(`faceLine`)에
    연고별 흡수 시간(`OINT_TIPS`, 예: 애크논 2~3분 → 선크림 톡톡)과 겹침 경고를 붙입니다.
  - 💆 **두피** — `scalp-*` 결과(비듬·뾰루지·기름·건조·탈모·열감). 두피 스케일러 → 샴푸 → 두피 토너·앰플·미스트 한 줄과
    두피 관리 주의(거품이 얼굴·목에 묻지 않게 등).
  - 💇 **헤어** — `hair-*` 결과(푸석·손상모·반곱슬·가는 모발). 샴푸 → 트리트먼트·헤어팩(헹굼) → 미스트 → 세럼·오일.
    두피 고민을 함께 골랐으면 **샴푸는 두피 줄에서 한 번만**(`scalpLine(isAm, steps, noShampoo)`), 헤어 줄은 트리트먼트부터입니다.
  - 🧴 **바디** — `kp-*`·`callus`·`heel-crack`·`underarm`·`cellulite`·`stretch-*`·`foll-body`·`cd-hand`·`cd-metal`·`wash-body`.
    샤워 → 부위별 제품 순서와 "샤워 뒤 물기는 살짝만 닦고 3분 안에" 안내.
  - ✨ **관리** — 수분·장벽·미백·주름·각질·진정·항산화 성분과 눈가 결과. 세안·선크림 없이 성분 겹침 순서
    (수분 → 세럼 → 보습)와 레티놀·각질은 저녁만, 눈가는 온찜질 → 눈꺼풀 닦기 → 인공눈물 안내.
  - 겹침 경고는 **남은 고민 전체**를 놓고 계산해, 관리(레티놀) ↔ 피부(PHA)처럼 영역이 달라도 같은 얼굴에 겹치는 성분을 잡습니다.
- 별도의 저장값이 없고 모두 지금 남은 고민에서 계산하므로, `해결됨`을 누르는 즉시 그 영역과 순서가 바뀝니다.
- 디자인·문구는 `ISG_UI.ko/en.mycare`(i18n.js)에 있어 한국어·영어가 함께 바뀌고, 영역 이름·이모지는 다섯 카테고리
  (`FLOW.steps.q1.categories`) 정의를 그대로 씁니다(영어판은 `Skin` · `Body` · `Scalp` · `Hair` · `Care & Actives`).
- **검사**: `spec.js` — 저장 구조·중복 제거·다섯 영역 분리(두피·헤어 포함)·영역 간 겹침 경고·해결됨 후 재계산·빈 상태·달력 보기 전용.
  화면 검수는 `cat_split_check.py`(웹·미니앱, 두피·헤어 카드와 내 기록 두 줄).

## 이유 없는 열감 · 카드 체크 스크롤 (2026-12-10)

- `피부에 열이 나요` → `열이 오르는 상황은 어떤가요?`(q2i)에 4번째 선택지 **`이유 없이 갑자기 뜨겁고 달아올라요`**(`heat-sudden`, 영어 `Sudden heat`)를 넣었습니다.
  - 결과 카드: `판테놀 + 마데카소사이드` · `저자극 진정 크림` · 사용법 2줄 · 피할 것 2개 · 홈케어 3줄. 상품은 기존 쿠팡·아마존 링크(판테놀·마데카소사이드·알란토인)를 재사용하고 약국 일반의약품 배지는 붙이지 않습니다.
  - 진료 안내: 얼음 직접 대기·멘톨·알코올·고농도 산을 피하고, 이유 없는 열감이 몇 주째 반복되거나 어지럼·두근거림·발열이 함께 오면 피부과나 내과 진료를 받으세요.
- 고민 체크박스를 누를 때 `#app`을 통째로 다시 그리지 않고 **그 카드의 선택 표시(클래스·`aria-pressed`)·하단 버튼 문구·진행 표시(`1 / N`, 막대)** 만 제자리에서 바꿉니다(`app.js`의 `paintPick()`).
  삼성 인터넷 등 안드로이드 브라우저에서 체크할 때 화면이 맨 위로 튀던 문제를 없앴습니다. 바꿀 카드를 찾지 못하는 환경에서만 예전처럼 전체를 다시 그립니다.
- 검사: `spec.js`(부분 갱신 — `#app` 미교체, 카드·버튼·진행 표시만 변경) · `web_check.py`(체크할 때 스크롤 유지 + 카드 노드 유지/버튼·진행 표시 갱신)

## 결과 화면 순서 (2026-12-08 변경 · 2026-12-10 고민 카드 상품)

고민을 하나 골랐을 때와 여러 개 골랐을 때 모두 **추천 내용이 먼저, 집에서 할 일이 뒤**로 오도록 순서를 바꿨습니다.

- **단일 결과** — 성분·연고 카드 → 추천 상품(쿠팡) → 충돌 주의 → 아침 · 저녁 루틴 → `HOME CARE 오늘 집에서 이렇게` → `EVERY DAY 매일 지키는 홈케어 5` → `오늘 기록에 저장` → 면책 문구
- **복합 해결책** — 핵심 복합 전략 → 아침 · 저녁 루틴 → 고민별 추천 → 충돌 주의 → 같이 쓰면 안 됨(남은 조합이 있을 때만) → `HOME CARE` → `EVERY DAY` → `오늘 기록에 저장` → 면책 문구
- `충돌 주의` 카드에 이미 이름이 나온 조합(같은 원료 짝 포함)은 `같이 쓰면 안 됨`에서 빼고, 남는 항목이 0개면 섹션을 숨깁니다.
- 충돌 경고(`충돌 주의 · 같이 바르지 마세요`)는 `role="alert"` 를 그대로 두고 위치만 추천·상품 아래로 옮겼습니다.
- 저장 버튼과 맨 아래 면책·대가성 고지 문구는 예전처럼 화면 맨 끝입니다.
- `miniapps/skin-guide-checks/spec.js` · `web_check.py` · `render_check.py` 가 이 순서를 검사합니다.

## 고민별 추천 카드의 인기 제품 + 차이 (2026-12-10)

사용자가 복합 결과를 보며 "상품이 화면 맨 아래에 따로 떨어져 있어 고민과 이어지지 않는다"고 해서,
**각 고민 카드 안**에 그 고민의 인기 제품과 두 제품의 차이 한 줄을 넣었습니다.

- 카드에 뜨는 상품은 **그 결과의 `추천 성분` 제품만** 씁니다. 기준은 `data.js`의 `shopIds` 하나이고,
  값은 각 결과의 `ing`(추천 성분) → `ingNote` → `prod`에 적힌 성분을 `SHOP_LINKS`와 짝지어 정했습니다.
  예: `땅기고 갈라지는 건성`(세라마이드 + 스쿠알란) → 일리윤 세라마이드 크림 + 에스네이처 스쿠알란 세럼.
- 추천 성분이 두 가지면 카드에 제품 두 개, 한 가지면 제품 하나, 약국 전용 일반의약품이거나 팔 수 있는 제품이 없으면 링크 없음.
- **`차이` 줄은 '둘 중 하나를 고르는 같은 성분·비슷한 역할' 쌍에만** 붙입니다 (2026-12-10 사용자 지시).
  온열 안대 + 리드 클리너, 약산성 샴푸 + 두피 토닉, 세라마이드 크림 + 스쿠알란 세럼, 우레아 풋크림 + 바셀린처럼
  **용도·단계가 달라 함께 쓰는 제품**에는 차이 줄이 없습니다. 판단 기준은 `data.js`의 상품별 `vs`
  (상대 상품 id → 비교 한 줄) 하나이고, `vs`가 없는 쌍은 화면에도 차이 줄이 없습니다.
- 차이 문구는 단순 라벨 나열이 아니라 **실제 성분·사용감·후기 비교**입니다
  (예: `시카플라스트 B5+는 판테놀 5%·시어버터의 꾸덕한 밤 … 마데카 크림은 병풀 베이스의 부드러운 크림 — 건조·각질엔 밤, 붉은기·지성엔 마데카`).
  제품 전성분·공식 설명과 공개 후기(글로우픽·공식몰 등)에서 확인한 특징만 적었습니다.
  2026-12-10 제품 설명(`desc`)이 들어간 뒤로는 성분·사용감 설명을 `desc`가 맡고, `vs`는
  **"둘 중 언제 무엇을 고르는지"**만 남겼습니다(두 제품 이름과 해당 성분은 유지).
- 복합 결과에서 화면 아래에 따로 있던 `고른 고민 대표 상품` 박스는 없앴습니다(카드 안과 중복).
  카드에 링크가 하나라도 있으면 대가성 고지를 화면에 한 번 붙입니다.
- 단일 고민 결과는 상품 목록을 줄이지 않고 `shopIds` 순서(추천 성분 순서)대로 보여 주고,
  앞의 두 제품 아래에 `차이` 줄을 붙입니다. 성분 카드는 그 성분 제품 하나가 맞아 그대로 둡니다.
- 검사: `spec.js`(모든 결과의 `shopIds`가 그 결과의 추천 성분 제품인지 전수 검사 + 카드별 상품·약국 0건 +
  용도가 다른 세트엔 `vs`가 없는지 전수 검사)
  · `pair_check.py`(한·영 카드의 상품 수·차이 줄, 영어 아마존 `tag=anisolskin-20`, 약국 카드 0건, 건성 카드가 세라마이드·스쿠알란인지)

## 제품 설명 + 10g(10ml)당 단가 (2026-12-10 추가)

"제품명·가격만 있어서 어떤 게 내 피부에 맞는지 모르겠다"는 요청으로, `이 고민 인기 제품` 카드의
**제품 버튼 바로 아래**에 1~2줄 설명을 넣고 버튼 안에 **확인된 용량과 10g(10ml)당 단가**를 함께 적었습니다.

- **설명(`desc`)**: `data.js` `SHOP_LINKS` 92종 각각에 한국어(`ko`)·영어(`en`) 설명을 넣었습니다(45~80자).
  성분·함량 → 사용감 → 맞는 피부·주의 순서이고, 함량(%)은 **상품 표기·공식몰 전성분에서 확인된 것만** 적었습니다
  (예: 판테놀 5%, 살리실산 2%, 세라마이드 CPP-40 7,622ppm, 우레아 9.8%, 락틱 12%, 알로에베라잎즙 96%).
  확인되지 않은 함량·평점·후기 개수는 쓰지 않았고, 향료·에탄올 유무도 전성분표에서 확인한 제품만 적었습니다
  (예: 센텔리안24 마데카 크림은 시트러스·라벤더 오일이 들어 있어 `향에 예민하면 주의`로 표기).
- **용량·단가**: 상품마다 `size`(숫자) + `su`(`ml`·`g`) 또는 `pk`(매수) + `pu`(`매`·`개`·`장`)를 넣고,
  화면에서 `가격 ÷ 용량 × 10`(매수 제품은 `가격 ÷ 매수`)으로 계산해 `40ml · 10ml당 약 5,523원`,
  `42매 · 1매당 약 171원`처럼 보여 줍니다. 네이버 스토어 상품도 각각 계산해 버튼 안에 함께 적습니다.
  230ml·960ml처럼 큰 용량은 1,000 단위 쉼표를 붙입니다.
- **단가를 만들지 않는 경우**: 용량을 확인할 수 없는 기기·도구 2종(무선 온열 안대·미니 가습기)은 금액만 두고
  단가를 계산하지 않습니다(가습기 600ml는 물탱크 용량이라 상품 용량이 아님). 영어 상품은 아마존 검색 링크라
  `data.js`에 가격이 없어 단가를 표시하지 않습니다(가격을 지어내지 않음).
- **레이아웃**: 제품 하나를 `div.shop-row`(버튼 묶음 + `.shop-desc`)로 감싸 390px에서 제품명이 잘리지 않게
  줄바꿈으로 바꿨고(`white-space: normal`), 네이버 상품이 둘이면 세로로 쌓아(`shop-naver-col-sm`) 쿠팡 버튼 폭을 지킵니다.
  설명은 12.5px·줄간격 1.45이고, `차이` 줄은 위쪽 여백 12px + 점선으로 분리해 겹치지 않습니다.
  `차이` 문구는 설명과 겹치던 성분·사용감 부분을 덜어 내고 **"둘 중 언제 무엇을 고르는지"** 만 남겼습니다.
- **검사**: `unit_check.py` — 92종 `desc` 길이·용량 필드 짝, 화면 라벨과 `가격÷용량×10` 산술 대조(한국어 98건),
  390px 화면 라벨·설명 표시·가로 넘침 없음. `run_tests.py`·`lang_check.py`·`part_check.py`·`pair_check.py`·`cat_split_check.py`도 통과.

## PRO 이용권 (고민 질문 일부 · 제품함 · 내 기록 잠금 — 한국어판·영어판 공통)

> **2026-12-14 폐지** — 전면 무료 개방으로 아래 기능·문구를 모두 걷어냈습니다. 아래 내용은 그때의 기록입니다.


> **2026-12-11 가격 변경**: 한국어 3개월 **12,900원**, 영어 3개월 **US$9.99**.
> 2026-12-09 "영어판 전면 무료" 방침은 사용자 지시로 끝났습니다 — 두 언어 모두 무료 3 · PRO 48 구조입니다.
> 영어판은 별도 해외 송금 폼이 없어 잠금 화면에서 **Google Play 인앱결제**(출시 후)와 코드 등록(문의 메일)으로 안내합니다.
> 잠금 판정은 `app.js`의 `proOpen()` 한 곳이 합니다.

| 구분 | 내용 |
| --- | --- |
| **무료** | 고민 질문 중 여드름·흔적 3가지(`up` 올라옴 · `torn` 터짐 · `scar` 자국·색소), `연고·성분표` 탭 |
| **PRO** | 나머지 58가지 고민 질문(발진·모낭 트러블 2, 자극·건조·민감 4, 가려움·열감 2, 모공·결·탄력 4, 두피·바디 12, 눈·눈가 1, 수분·보습 성분 1, 장벽·유분 보호 성분 1, 미백·색소침착 관리 성분 1, 주름·탄력 관리 성분 1, 각질·모공 관리 성분 1, 진정·민감 피부 성분 1, 항산화·보호 성분 1, 맨 아래 세안제·클렌징 1), `제품함`, `내 기록` — 코드 등록일부터 **3개월(90일) · 12,900원** (영어 US$9.99) |

- 무료 범위는 `data.js`의 `FLOW.steps.q1.groups[].pro`로 정합니다. `pro: true`인 묶음만 잠깁니다
  (현재 `acne`만 무료, `care`·`itch`·`pore`·`body`·`eye`·`hyd`·`barrier`·`brite`·`wash`는 PRO).
- 잠긴 고민에는 `🔒 PRO` 배지가 붙고, 누르면 PRO 안내 + 코드 입력 화면이 열립니다.
  잠긴 결과나 고민으로 주소 해시(`#result=…`, `#q=…`)로 바로 들어와도 같은 잠금 화면으로 보냅니다.
- 코드를 열면 잠겨 있던 고민을 누른 경우 그 고민이 선택된 채 Q1로 돌아옵니다.
- 잠긴 탭에는 자물쇠 표시가 붙고, 누르면 PRO 안내 + 코드 입력 화면이 열립니다.
- 코드 확인은 `app.js`의 `PRO_HASHES`(SHA-256 해시 목록)와 비교합니다.
  **코드 원문은 이 저장소에 없습니다.** 원본은 `downloads/skin_guide_pro_codes.md`(저장소 밖)에만 있습니다.
- 입력 코드는 공백 제거 + 대문자 변환 뒤 해시합니다(`normCode`). `crypto.subtle.digest`를 쓰고,
  비보안 컨텍스트에서는 같은 결과를 내는 내장 SHA-256(`sha256Fallback`)으로 대체합니다.
- 코드는 한 번 등록하면 그 기기에서 **3개월(90일)** 열립니다. 해제 기록은 `localStorage`의
  `sg_pro` 키에 `{"v":1,"m":"term","a":등록시각,"e":만료시각}` 형태(밀리초)로 저장됩니다.
- 2026-12-09부로 마스터 코드는 폐지했습니다. 판매용 코드 70개(`PRO_HASHES`)만 유효하며, 공개 저장소에 노출된 마스터 코드 원문·해시는 저장소에서 제거했습니다.
  예전에 이 브라우저에 저장된 마스터 기록(`"m":"master"`)은 읽는 시점부터 90일 이용권으로 옮겨집니다.
- 구매는 구글 폼 신청서로 받습니다. `app.js`의 `PRO_BUY_URL`이 그 폼 공개 주소이고,
  신청서에서 카카오페이 송금(`https://qr.kakaopay.com/FVOhlUvHa`) → 송금자명·받을 이메일 입력 순서입니다.
  폼을 새로 만들었을 때만 `PRO_BUY_URL`을 바꾸고, 비워 두면 "판매 페이지 준비 중" 안내가 뜨고
  문의 링크는 `PRO_CONTACT_URL`(현재 인스타그램 `@minune_living`)입니다.
- 코드를 추가·폐기하려면 새 해시를 `PRO_HASHES`에 넣거나 빼고 재배포하면 됩니다.

## Google Play 인앱결제 (2026-12-09)

> **2026-12-14 폐지** — 전면 무료 개방으로 아래 기능·문구를 모두 걷어냈습니다. 아래 내용은 그때의 기록입니다.


플레이 스토어에서 설치한 앱(TWA)에서는 잠금 화면에서 PRO 이용권을 **Google Play로 바로 결제**할 수 있고,
일반 웹 브라우저에서는 **지금과 완전히 똑같이** 동작합니다(구글 폼 → 코드 등록).

- 상품: **`isg_pro_90d`** · 소모성 90일 이용권. 가격은 Play Console에서 정하고, 앱은 `getDetails()` 값을 그대로 표시합니다.
- 감지: `'getDigitalGoodsService' in window` → `getDigitalGoodsService('https://play.google.com/billing')`.
  없거나 실패하면 아무 것도 바꾸지 않습니다.
- 결제: `PaymentRequest`(`supportedMethods: 'https://play.google.com/billing'`, `data:{sku:'isg_pro_90d'}`) → `show()`.
- 지급: 성공하면 **먼저** `sg_pro`에 90일 이용권(코드 등록과 같은 키·같은 모양 `{m:'term',a,e}` + `s:'play'`,
  `e = max(기존 만료시각, 지금+90일)`) → 그다음 `consume(purchaseToken)`.
  consume이 실패해도 이용권은 회수하지 않고 `c:false`·`ce`·토큰 앞 12자를 남깁니다(쓰기 축은 `readProRecord`가 살립니다).
- 결제가 끝나면 코드 등록과 같은 마무리(`applyUnlocked`)를 타서, 잠긴 고민을 눌러 들어온 경우 그 고민이 선택된 채 Q1로 돌아갑니다.
- UI: 잠금 화면에서 Play 결제가 가능할 때만 `Google Play로 결제` 버튼 + 가격, 그 아래 환불 안내 한 줄,
  기존 구글 폼 링크는 아래로 내립니다. 불가능할 때는 화면·레이아웃이 이전과 같습니다.
- 캐시: 이 앱은 서비스 워커가 없어 `index.html`의 `?v=20261209d` 쿼리로 갱신합니다.
- Play Console에서 할 일: **`docs/play-billing-setup.md`**
- 검증: `handoffs/🔐-인앱결제-플레이-빌링-연동-모듈-준비/verify/play_billing_check.py` · `verify/shots.py`
- `/en/` 은 2026-12-09 한·영 통합 뒤 `/?lang=en` 으로 이동하는 안내 페이지만 남겼습니다.

## 3개월(90일) 이용권 (2026-12-08 변경)

> **2026-12-14 폐지** — 전면 무료 개방으로 아래 기능·문구를 모두 걷어냈습니다. 아래 내용은 그때의 기록입니다.


이용권은 **기간제(3개월 = 90일)** 입니다. 예전의 "한 번 넣으면 계속" 방식이 아닙니다.

- 코드를 등록하면 그 시점을 `activatedAt`, 90일 뒤를 `expiresAt`으로 저장합니다(`PRO_TERM_DAYS = 90`).
- 기간 안에는 60가지 고민 질문·제품함·내 기록이 모두 열리고, 화면 위에
  `PRO 이용 중 (남은 기간: D-90)` 처럼 남은 일수가 보입니다(고민 질문·연고·성분표·제품함·내 기록).
- `expiresAt`이 지나면 새로 고침 없이도 다시 잠금으로 돌아가고
  `3개월 이용권 기간이 만료되었습니다. 새 이용권을 입력해 주세요.` 안내가 고민 질문·잠금 화면에 뜹니다.
  (그릴 때마다 `proCheck()`로 확인하고, 30초 타이머·탭 복귀 시에도 다시 확인합니다.)
- 마스터 코드는 폐지되어 `PRO_MASTER_HASH`·`masterHash`가 없습니다(공개 저장소 노출로 2026-12-09 제거).
- 한 기기에서 이미 등록한 판매용 코드는 기간이 끝난 뒤 같은 코드를 다시 넣어도 열리지 않습니다
  (`sg_pro_used` 키에 쓴 코드 해시를 남깁니다). 연장은 새 코드로만 됩니다.
- 예전 버전이 남긴 `sg_pro = "1"` 값은 읽는 시점부터 90일 이용권으로 옮깁니다.
- 검수: `python3 miniapps/skin-guide-checks/term_check.py`
  (판매용 코드 D-90 표시 · 만료 잠금 복귀 · 마스터 코드 거부·기록 이전 · 켜 둔 채 만료 · 예전 값 이전, 390/320 × 라이트/다크)

## 신체 부위 고민 4개 (2026-12-09 추가 · PRO · 영어도 동일)

사용자 요청("겨드랑이 사타구니 착색, 셀룰라이트, 붉은 튼살, 흰튼살도 고민에 넣어줘")으로 Q1 `두피 · 바디 케어` 묶음 끝에 넣었습니다.
**네 항목 모두 PRO**이고, 두 언어 모두 잠깁니다(영어도 2026-12-11부터 유료).

| 고민 id | 결과 id | 이름 (한 / 영) |
| --- | --- | --- |
| `underarm` | `underarm-dark` | 겨드랑이·사타구니 착색 / Underarm & inner-thigh darkening |
| `cellulite` | `cellulite` | 셀룰라이트 / Cellulite |
| `stretchred` | `stretch-red` | 붉은 튼살(초기) / Red stretch marks (new) |
| `stretchwhite` | `stretch-white` | 흰 튼살(오래된) / White stretch marks (old) |

- 세부 질문 없이 **고르면 바로 결과**로 가는 한 단계 항목입니다 — Q1 선택지에 `result: '<결과 id>'`만 두고
  `app.js`의 `resolveItem()`·`goNext()`·`resultGroups()`가 그 경우를 처리합니다(질문 단계 수는 30 그대로).
- 결과는 기존 스키마(`name·short·badge·status·cat·acts·shopIds·ing·ingNote·prod·prodK·dose·how·bans·tip·am·pm`)와
  `HOME[결과 id]` 홈케어 3줄을 그대로 따릅니다.
- 상품 링크는 기존 `SHOP_LINKS`만 씁니다(한국어 쿠팡 파트너스 / 영어 아마존 `tag=anisolskin-20`).
  약국 전용 일반의약품(`일반의약품` 배지)에는 링크를 붙이지 않는 규칙 때문에 **연고 대신 스킨케어 성분**으로만 구성했습니다.
- 의료 과장 금지: 셀룰라이트·흰 튼살은 "크림으로 완전히 없어지지 않는다"고 카드에 적고, 진균 감염·통증·번짐 등
  병원 진료가 필요한 경우를 `tip`에 한 줄씩 넣었습니다.

## 머릿결 고민 4개 (2026-12-10 추가 · 지금은 `헤어` 카테고리 · PRO · 영어 동일)

머릿결 상태 4종은 2026-12-10 낮에 `두피·헤어` 카테고리(💆)에 두피 비듬·뾰루지와 함께 들어갔고,
**같은 날 밤 `두피`(💆) · `헤어`(💇) 두 카테고리로 분리**했습니다(아래 '두피 · 헤어 카테고리 분리').
네 항목 모두 PRO이고 영어도 같이 잠깁니다(2026-12-11부터 영어 유료).
세부 질문 없이 고르면 바로 결과로 가는 한 단계 항목이라 **질문 단계 수는 30 그대로**입니다.

| 고민 id | 결과 id | 이름 (한 / 영) | 추천 성분 | 대표 제품 2개 |
| --- | --- | --- | --- | --- |
| `hair-dry` | `hair-dry` | 푸석하고 건조한 머릿결 / Dry, straw-like hair | 판테놀·아르간 오일 | 미샤 데미지드 헤어 테라피 미스트 200ml · 하라즈 아르간 오일 헤어 세럼 100ml |
| `hair-damaged` | `hair-damaged` | 염색·탈색·열 손상모 / Dyed, bleached or heat-damaged hair | 케라틴·단백질·아미노산 | 어노브 딥 데미지 트리트먼트 EX 320ml · 제이숲 실크 케라틴 헤어팩 1L |
| `hair-frizzy` | `hair-frizzy` | 부스스하고 엉키는 반곱슬 / Frizzy, tangling semi-curly hair | 실리콘 코팅·동백 오일 | 미쟝센 퍼펙트 오리지널 헤어 세럼 80ml · 제주바담 동백 헤어오일 100ml |
| `hair-flat` | `hair-flat` | 힘없이 축 처지는 가는 모발 / Fine hair that falls flat | 카페인·로즈마리·볼륨 | 힐링버드 카페인 PDRN 루트 볼륨 샴푸 1L · 아로마티카 로즈마리 루트 인핸서 두피 에센스 100ml |

- 결과는 기존 스키마(`cat: 'scalp'`, `act/acts`, `shopIds` 2개, `how` 2줄, `bans` 2줄, `HOME` 3줄)를 그대로 따릅니다.
- **`차이` 줄은 같은 역할로 하나를 고르는 쌍에만**: 손상모(어노브 vs 제이숲 — 고농축 vs 1L 대용량),
  반곱슬(미쟝센 세럼 vs 동백 오일 — 실리콘 코팅 vs 가벼운 식물성 오일)에만 넣고,
  푸석(미스트+오일)·가느다란 모발(샴푸+뿌리 에센스)은 단계가 달라 함께 쓰는 조합이라 넣지 않았습니다.
- **상품 링크**: 한국어는 쿠팡 파트너스 단축링크 8종(`lptag=AF3452988`, `curl -I` 302 확인), 영어는 아마존 검색링크
  (`tag=anisolskin-20`). `downloads/skin_guide_partner_links.json`도 84건으로 갱신했습니다.
- **케어 순서 연동**: `myAreaOf()`가 `hair-*`를 **헤어 영역**(2026-12-10 밤 두피에서 분리)으로 보내고, `scalpLine()`에 머릿결 순서
  (`샴푸 → 트리트먼트·헤어팩(헹굼) → 두피 토너·에센스 → 미스트 → 세럼·오일`)를 넣어
  결과 화면의 부위별 루틴과 `내 기록`의 맞춤 케어 순서가 같은 순서로 나옵니다.
- 미니앱은 한국어 한 벌이라 같은 `data.js` 항목을 넣고, `resolveItem()`·`goNext()`에 한 단계 결과 처리를 더했습니다.

## 두피 · 헤어 카테고리 분리 (2026-12-10 밤)

첫 화면의 `두피·헤어` 카드 하나를 **`두피`(💆)** 와 **`헤어`(💇)** 두 카드로 나눠, 카테고리가 4개 → **5개**가 됐습니다.

- `FLOW.steps.q1.categories`(한·영 각각)에서 `scalp` = `dandruff`·`scalpacne` 2개,
  `hair` = `hair-dry`·`hair-damaged`·`hair-frizzy`·`hair-flat` 4개입니다. `options` 로 고민 id를 직접 지정하므로
  '두피 · 바디 케어' 묶음 하나가 바디 · 두피 · 헤어 세 카테고리로 나뉩니다(영어 `Scalp` · `Hair`).
- 첫 화면 그리드: 2열에 카드가 5장이라 마지막 `관리` 카드가 한 줄을 다 씁니다
  (`.catgrid > .catcard:last-child:nth-child(odd)` — 이모지 · 이름/설명 · 고민 수를 가로로 놓는 배너형).
  320 · 390 · 1280px, 글자 크기 '아주 크게', 한국어·영어에서 모두 가로 넘침 0입니다.
- 카테고리를 오가도 `S.picked`와 `sg_my_concerns`는 그대로입니다 — 두피에서 하나, 헤어에서 하나 골라도
  하단 버튼이 합계로 이어지고 `← 카테고리`로 돌아와도 선택 표시가 남습니다.
- 결과 화면의 부위별 루틴과 `내 기록`도 부위가 **얼굴 · 두피 · 헤어 · 바디 · 관리** 다섯 개입니다
  (`PART_KEYS`·`PART_IDS`·`myAreaOf()`·`AREAS`). 두피 줄이 함께 있으면 헤어 줄은 샴푸 없이 트리트먼트부터(`scalpLine(…, noShampoo)`).
- **검사**: `cat_split_check.py` — 웹(한·영 · 390·320 라이트/다크 · 1280)과 미니앱(390·320)에서 카드 5장 배치 ·
  두피 2개/헤어 4개 · 카테고리 이동 뒤 선택 유지 · 결과 화면 · 내 기록 두 줄 · 새로 고친 뒤 저장값을 확인하고
  `shots/cat-*.png`를 남깁니다. `spec.js`(카드 5장 · 두피/헤어 분리 · 영역 분리 · 헤어 줄 샴푸)와
  `geo_check.py`(약관에서 돌아온 첫 화면 카드 5장)도 이 분리에 맞춰 고쳤습니다.

## 두피 고민 4개 (2026-12-10 밤 추가 · `두피` 2 → 6 · PRO · 영어 동일)

사용자가 "두피 고민 저것들 말고 뭐가 있을까? 제품으로 개선할 수 있는 거"라고 물어 고른 네 가지를
`두피`(💆) 카테고리에 넣었습니다. 세부 질문 없이 고르면 바로 결과로 가는 한 단계 항목이라 **질문 단계 수는 30 그대로**입니다.

| 고민 id | 결과 id | 이름 (한 / 영) | 추천 성분 | 대표 제품 2개 |
| --- | --- | --- | --- | --- |
| `scalp-greasy` | `scalp-greasy` | 두피가 기름지고 떡져요 (정수리 냄새) / Oily, greasy scalp (crown odor) | 살리실산(BHA)·아연PCA·티트리 | 아로마티카 티트리 퓨리파잉 샴푸 400ml · 닥터포헤어 딥 클렌징 씨솔트 두피 스케일러 250g |
| `scalp-tight` | `scalp-tight` | 두피가 건조하고 당기거나 가려워요 / Dry, tight or itchy scalp | 판테놀·세라마이드·병풀 | 라운드랩 소나무 진정 시카 샴푸 400ml · 두피부 스칼프 모이스처라이징 드라이 앰플 250ml |
| `scalp-hairloss` | `scalp-hairloss` | 머리카락이 많이 빠져요 (탈모 고민) / Hair shedding and thinning concern | 덱스판테놀·살리실산·나이아신아마이드·카페인 | 려 함빛 극손상 앤 영양 탈모증상완화 샴푸 480ml 2개 · 라보에이치 두피강화클리닉 토닉세럼 100ml |
| `scalp-heat` | `scalp-heat` | 두피가 뜨겁고 붉어요 / Hot, red scalp (heat) | 멘톨·알란토인·알로에 | 제이숲 카밍 세라 두피 쿨링 미스트 200ml · 쿤달 헤드 스파 앤 스칼프 케어 토닉 100ml |

- 결과 id를 `scalp-dry`·`scalp-oily`로 두면 기존 비듬 결과(마른 비듬·기름진 비듬)와 부딪혀
  `scalp-greasy`·`scalp-tight`로 붙였습니다. 화면에 보이는 이름만 요청대로이고, 비듬(각질)과 달리
  **각질 없이 기름·냄새만 있는 두피**, **각질 없이 당김·가려움만 있는 두피**를 따로 봅니다.
- **`차이` 줄 없음**: 네 쌍 모두 단계가 다릅니다(스케일러+샴푸 / 샴푸+보습 앰플 / 샴푸+토닉 / 미스트+토닉).
- **탈모 안내**: 결과 카드에 "기능성 제품은 유전성 탈모의 진행 자체를 막지는 못해요"를 넣고,
  하루 100가닥 이상·동전 모양(원형 탈모)이면 피부과 진료를 먼저 받으라고 적었습니다(영어 동일).
- **케어 순서**: `PART_IDS.scalp`에 네 id를 더했고, `scalpLine()`의 `HAIR_RULES`에
  **`스케일러`(r:5)를 샴푸(r:10)보다 앞**에 두어 `두피 스케일러 → 샴푸 → 토너·토닉 → 미스트 → 세럼·오일` 순서가 됩니다.
- **상품 링크**: 한국어 쿠팡 파트너스 단축링크 8종(`lptag=AF3452988`, `curl -I` 302 확인),
  영어는 아마존 검색링크(`tag=anisolskin-20`, 가격·평점 주장 없음). `downloads/skin_guide_partner_links.json` 84 → 92건.
- 자료 규모: 고민 선택지 36 → **40**(웹 40 / 미니앱 36 — 웹 전용 바디 4종 차이), 결과 121 → **125**, 상품 92종.
- 검사: `spec.js`(선택지 36 · 결과 121 — 미니앱 기준) · `run_tests.py`(두피 4종 블록 `[scalp4]` 신설) ·
  `pair_check.py`(두피 카드 4장 · 상품 2개 · 차이 줄 없음) · `cat_split_check.py`(두피 6개) ·
  `lang_check.py`(40개 · 125/125 · 92/92) · `term_check.py`(잠금 37).

## 안구건조 케어 (2026-12-07 추가 · `눈 · 눈가 케어` 묶음 · PRO)

Q1의 `눈 · 눈가 케어` 독립 묶음에 `눈이 뻑뻑하고 건조해요 (안구건조)` 항목이 있습니다(PRO).
고르면 `어떤 쪽이 더 신경 쓰이시나요?` 2단계 질문으로 나뉩니다.

| 선택 | 결과 카드 | 연결 상품 |
| --- | --- | --- |
| 아침·밤 뻑뻑하고 눈이 시림 (마이봄샘·기름막 부족) | 40도 온찜질 10~15분 · 찜질 후 눈꺼풀 테두리 닦기 · 바람·히터 피하기 | 모레아 C타입 무선 온열 안대 36,800원 |
| 오후·화면 볼 때 잦은 피로·눈곱·충혈 (눈꺼풀 세정·건조 환경) | 리드 클리너로 속눈썹 뿌리 닦기 · 20분마다 완전 깜빡임 5회 · 습도 45~50% | 바이오옵틱스 아이클린 리드클리너 14,690원 |

- 카드는 다른 결과와 같은 `rx` 틀에 **추천 케어법 · 케어 도구 · 피할 것 · 케어 팁**으로 구성하고,
  연고 루틴 대신 홈케어 3줄 + 매일 홈케어 5가지를 보여 줍니다.
- 두 결과 모두 **온열 안대 · 리드 클리너 2종 링크**를 함께 붙였습니다.
- **무방부제 1회용 인공눈물은 약국·처방 영역이라 쿠팡 링크를 붙이지 않고 안내 문구로만** 적었습니다.
- 쿠팡 파트너스 단축링크는 총 **66종**입니다(기존 25 + 세안제 3 + 눈가 2 + 홈케어·모공털 생활템 5 + 보습·수분 성분 6 + 장벽·유분 보호 성분 6 + 미백·색소침착 관리 성분 4 + 주름·각질·진정·항산화 성분 15).

## 세안제 추천 (2026-12-07 · 고민 질문 맨 아래 독립 섹션)

`연고·성분표` 탭은 약국 연고·성분표만 남기고 원래대로 돌렸습니다.
세안제는 **고민 질문 Q1 맨 아래 독립 섹션 `세안제 · 클렌징`**(PRO)의 `세안제 뭐사야하나요?` 한 항목에서 확인합니다.
`자극 · 건조 · 민감` 묶음에는 넣지 않고, `수분 · 보습 성분` 아래 맨 끝에 따로 놓았습니다.
고르면 `지금 피부 상태가 어떤 편인가요?` 2단계 질문(여드름·지성 / 건조·각질 / 민감·붉어짐 /
블랙헤드·모공·선크림 / 몸·두피)이 이어지고, 결과 카드에서 **추천 제형 · 도움 성분 · 피할 것(이유) · 세안 팁**을
다른 고민 결과와 같은 카드 모양으로 보여 줍니다.
세안제 5종 결과에는 이번에 발급한 **닥터지 약산성 젤 폼(지성) · 세타필 젠틀 스킨 클렌저(건조·민감) ·
세타필 SA 바디워시(몸·두피)** 를 붙였고, 블랙헤드 결과에는 기존 클렌징 오일,
몸·두피 결과에는 기존 샴푸 2종도 함께 연결했습니다.
다른 고민과 함께 골라도 복합 해결책 흐름은 그대로 동작합니다.

## PART 1. 보습 · 수분 공급 성분 9종 (2026-12-08)

사용자가 보낸 `PART 1. 보습 및 수분 공급 성분` 9종을 `연고·성분표` 탭(무료 공개)의
`피부 고민별 대표 성분` **위**에 `💧 보습 · 수분 공급 성분 9종` 아코디언 섹션으로 넣었습니다.

- **접힌 줄** — 번호 · 성분 이름(한글) · 영문 이름 · **핵심 역할 배지**
  (예: 히알루론산 `수분 자석 · 속건조 채움`, 글리세린 `주변 수분을 끌어당기는 기본 습윤제`,
  판테놀 `비타민 B5 전환 · 장벽 & 진정`, 베타글루칸 `귀리·효모 유래 다당류 · 보습+진정`,
  우레아 `천연보습인자 · 저농도 보습·고농도 각질 연화`, 소듐PCA `천연보습인자 구성 · 각질층 수분 유지`,
  트레할로오스 `당류 성분 · 수분 증발 보호`, 프로판다이올 `보습제 겸 용매 · 발림성 & 전달력 개선`,
  부틸렌글라이콜 `촉촉한 사용감 · 원료 용해·분산`)
- **펼친 상태** — 설명 2~3문장 · 추천 피부 · 함께 쓰면 좋은 성분 · 주의 한 줄(있는 성분만) · **쿠팡 파트너스 링크**
- 한 번에 하나만 펼쳐지고, 접고 펴는 상태는 저장하지 않습니다(앱 저장값·기록에 영향 없음).
- 9종 모두 추천 상품이 연결돼 있습니다. 히알루론산·판테놀·우레아는 기존 대표 상품을 그대로 쓰고,
  글리세린·베타글루칸·소듐PCA·트레할로오스·프로판다이올·부틸렌글라이콜 6종은 2026-12-08 새로 발급했습니다.

## 수분 케어 성분 9종 — 고민 질문 연결 (2026-12-08)

성분표 `PART 1`의 9종을 같은 성분 그대로 **고민 질문**에서도 고를 수 있게 했습니다.

- Q1 `눈 · 눈가 케어` 아래 독립 묶음 **`수분 · 보습 성분`**(PRO)에 `수분·보습, 어떤 성분이 맞을까요?` 한 항목을 두었습니다.
  묶음 위치는 `눈 · 눈가 케어`와 `세안제 · 클렌징` 사이입니다.
- 고르면 `지금 피부에 필요한 수분 케어는요?`(2단계)에서 **성분 이름이 아니라 고민 문장**으로 9개 중 하나를 고릅니다.
  각 선택지 아래에는 그 성분의 핵심 역할이 힌트로 붙습니다.

| 고민 문장 | 성분 | 핵심 역할 |
| --- | --- | --- |
| 속이 당기고 당장 수분을 꽉 채우고 싶어요 | 히알루론산 | 수분 자석 · 속건조 채움 |
| 무난하고 순하게 촉촉한 기본 보습이 필요해요 | 글리세린 | 주변 수분을 끌어당기는 기본 습윤제 |
| 피부가 예민하고 따가워서 장벽 진정이 먼저예요 | 판테놀 | 비타민 B5 전환 · 장벽 & 진정 |
| 붉어지고 예민한데 수분과 진정을 같이 챙기고 싶어요 | 베타글루칸 | 귀리·효모 유래 다당류 · 보습+진정 |
| 피부가 거칠고 각질이 일어나 매끈하게 정리하고 싶어요 | 우레아 | 천연보습인자 · 저농도 보습·고농도 각질 연화 |
| 겉은 번들거리거나 금방 건조해져 수분 유지력이 부족해요 | 소듐PCA | 천연보습인자 구성 · 각질층 수분 유지 |
| 바르고 나면 수분이 금방 날아가서 오래 붙잡고 싶어요 | 트레할로오스 | 당류 성분 · 수분 증발 보호 |
| 끈적임 없이 산뜻하게 발리고 흡수가 잘 되는 걸 원해요 | 프로판다이올 | 보습제 겸 용매 · 발림성 & 전달력 개선 |
| 가볍고 촉촉한 스킨·토너 타입으로 결을 정돈하고 싶어요 | 부틸렌글라이콜 | 촉촉한 사용감 · 원료 용해·분산 |

- 결과 카드는 다른 결과와 같은 `rx` 틀(`수분 케어 성분` 배지)로 **핵심 역할 · 어떤 성분인가요(설명) · 추천 피부 ·
  함께 쓰면 좋은 성분 · 이렇게 쓰세요(사용법+팁) · 주의할 것(피할 것+주의 문구)** 을 보여 주고, 바로 아래
  `COUPANG 이 성분 추천 제품` 블록에 그 성분 쿠팡 링크가 붙습니다(공정위 고지 포함).
- 설명·추천 피부·궁합·주의는 `HYDRATION`(성분표 PART 1)과 **같은 문장**을 그대로 씁니다(`hydId`로 연결).
- 결과마다 홈케어 3줄과 아침·저녁 루틴(예: 히알루론산 = 수분 세럼 → 보습 크림)이 함께 나옵니다.
- 다른 고민과 함께 골라도 복합 해결책 흐름이 그대로 동작하고, 기록 저장·달력에는 💧(건조) 계열로 남습니다.
- 검수: `python3 miniapps/skin-guide-checks/run_tests.py`(수분 성분 9종 케이스 포함) ·
  `python3 miniapps/skin-guide-checks/web_check.py`(Q1 32개·잠금 29개·수분 질문 9지선다·결과 9종·주름·각질·진정·항산화 27종·Q1 레드 플래그 위치) ·
  `python3 miniapps/skin-guide-checks/shot_redflag_head_20261208.py`(레드 플래그 이동·성분 제목 강조 390/320·라이트/다크) ·
  `python3 miniapps/skin-guide-checks/shot_hyd_flow_20261208.py`(390×844 라이트/다크 화면 검수)

## PART 2. 피부 장벽 · 유분 보호 성분 9종 (2026-12-08)

사용자가 보낸 `PART 2. 피부 장벽 및 유분 보호 성분` 9종(⑩ 세라마이드 ~ ⑱ 디메치콘)을
`연고·성분표` 탭(무료 공개)의 **`PART 1 · 보습 · 수분 공급 성분 9종` 바로 아래**에
`🛡️ 피부 장벽 · 유분 보호 성분 9종` 아코디언으로 넣었습니다. 접힌 줄·펼친 줄 구성은 PART 1과 같습니다.

| # | 성분 | 핵심 역할 | 추천 피부 | 궁합 | 쿠팡 대표 상품 |
| --- | --- | --- | --- | --- | --- |
| 1 | 세라마이드 Ceramide | 각질층 지질 채움 · 무너진 장벽 복구 | 건성·민감성·장벽 손상 | 콜레스테롤·지방산·판테놀 | 일리윤 세라마이드 아토 집중크림 11,900원 |
| 2 | 콜레스테롤 Cholesterol | 장벽 3대 지질 축 · 보호막 탄력 보완 | 건성·장벽 손상 | 세라마이드·지방산 | 원픽플렉스 세지콜 지질 원액 16,800원 |
| 3 | 지방산 Fatty Acids | 지질 구조 구성 · 거친 피부 결 유연화 | 건성·거친 피부 | 세라마이드·콜레스테롤 | 아로마티카 유기농 로즈힙 오일 18,600원 |
| 4 | 스쿠알란 Squalane | 가벼운 유분막 · 끈적임 적은 에몰리언트 | 건성·복합성·수분 부족 | 세라마이드·히알루론산 | 에스네이처 아쿠아 스쿠알란 세럼 19,360원 |
| 5 | 시어버터 Shea Butter | 풍부한 식물성 유분 · 극건조 보습막 | 건성·극건성 | 세라마이드·글리세린 | 더바디샵 시어 바디 버터 29,600원 |
| 6 | 피토스핑고신 Phytosphingosine | 세라마이드 전구 지질 · 장벽 & 컨디션 케어 | 민감성·건성 | 세라마이드·콜레스테롤 | 셀퓨전씨 약산성 패리어 크림 20,000원 |
| 7 | 페트롤라툼 Petrolatum | 강력한 밀폐 보호막 · 수분 손실 차단 | 극건성·손상된 피부 | 글리세린·판테놀 | 바세린 프로텍팅 젤리 멀티밤 4,330원 |
| 8 | 미네랄오일 Mineral Oil | 안정적인 오일 보호막 · 정제 유분 보습 | 건성·극건성 | 글리세린·세라마이드 | 존슨즈베이비 오일 10,490원 |
| 9 | 디메치콘 Dimethicone | 매끄러운 실리콘 보호막 · 발림성 & 피부결 | 건성·민감성·거친 피부 | 글리세린·판테놀 | 피지오겔 DMT 페이셜 크림 21,670원 |

- 고민 질문 Q1에는 `수분 · 보습 성분` **다음, 세안제 · 클렌징 위**에 독립 묶음 **`장벽 · 유분 보호 성분`**(PRO)을 두고,
  `장벽·유분 보호, 어떤 성분이 맞을까요?` → 2단계 **9지선다**(고민 문장 + 핵심 역할 힌트) → `barrier-*` 결과 카드 9종으로 이어집니다.
- 결과 카드는 PART 1과 같은 `rx` 틀(배지 · 영문명 · 성분 이름 강조 + 어떤 성분인가요 · 추천 피부 · 궁합 · 이렇게 쓰세요 · 주의할 것)이고,
  설명·추천 피부·궁합·주의는 `BARRIER`(성분표 PART 2)와 **같은 문장**을 씁니다(`barId`로 연결).
- 결과마다 홈케어 3줄과 아침·저녁 루틴이 함께 나오고, 기록 저장·달력에는 💧(건조) 계열로 남습니다.
- 쿠팡 파트너스 **6종 신규 발급**(콜레스테롤·지방산·시어버터·피토스핑고신·미네랄오일·디메치콘, 모두 `curl -I` 302 · `lptag=AF3452988` 확인),
  세라마이드·스쿠알란·페트롤라툼은 기존 대표 상품 링크를 그대로 씁니다. 약국 전용 일반의약품 링크는 0건입니다.

## PART 3. 미백 · 색소침착 관리 성분 9종 (2026-12-08)

사용자가 보낸 `PART 3. 미백 및 색소침착 관리 성분` 9종(⑲ 비타민 C ~ ㉗ 4-부틸레조시놀)을
`PART 2 · 피부 장벽 · 유분 보호 성분 9종` **바로 아래**에 `✨ 미백 · 색소침착 관리 성분 9종` 아코디언으로 넣었습니다.

| # | 성분 | 핵심 역할 | 추천 피부 | 궁합 | 쿠팡 대표 상품 |
| --- | --- | --- | --- | --- | --- |
| 1 | 비타민 C Vitamin C | 강력 항산화 · 멜라닌 억제 & 피부톤 | 잡티·칙칙함·탄력 저하 | 비타민 E·페룰릭애씨드 | 코스알엑스 비타민C 23 세럼 17,130원 |
| 2 | 나이아신아마이드 Niacinamide | 멜라닌 이동 억제 · 피지 & 장벽 멀티 케어 | 복합성·지성·잡티 | 세라마이드·비타민 C·판테놀 | 디오디너리 나이아신아마이드 10% 14,250원 |
| 3 | 알파알부틴 Alpha-Arbutin | 티로시나아제 억제 · 잡티 & 기미 집중 | 잡티·기미 | 나이아신아마이드·비타민 C | 코스알엑스 알파 알부틴 2 세럼 15,170원 |
| 4 | 트라넥사믹애씨드 Tranexamic Acid | 염증 신호 차단 · 기미 & 자국 케어 | 기미·잡티·색소침착 | 나이아신아마이드·알파알부틴 | 코스드바하 TT 트라넥삼산 10% 앰플 13,820원 |
| 5 | 아젤라익애씨드 Azelaic Acid | 각질 정상화 & 항염 · 여드름 붉은 자국 | 여드름·홍조·색소침착 | 나이아신아마이드·판테놀 | 함익병 아제라인산 크림 10,660원 |
| 6 | 코직애씨드 Kojic Acid | 멜라닌 효소 억제 · 칙칙한 피부톤 개선 | 칙칙함·색소침착 | 나이아신아마이드·판테놀 | 메디큐브 코직애씨드 터메릭 세럼 17,590원 |
| 7 | 글루타티온 Glutathione | 체내 항산화 물질 · 산화 스트레스 방어 | 칙칙한 피부·항산화 관리 | 비타민 C·비타민 E | 넘버즈인 5번 글루타치온C 앰플 17,600원 |
| 8 | 알파비사보롤 Bisabolol | 카모마일 유래 진정 · 민감 피부 톤 케어 | 민감성·칙칙한 피부 | 판테놀·병풀추출물 | 링크 없음(원료 위주 유통 · 카드 안내 문구) |
| 9 | 4-부틸레조시놀 4-Butylresorcinol | 고효율 효소 억제 · 짙은 기미 & 색소 | 색소침착·기미 | 판테놀·세라마이드 | 링크 없음(원료·연구용 시약 위주) |

- Q1에는 `장벽 · 유분 보호 성분` **다음, 세안제 · 클렌징 위**에 독립 묶음 **`미백 · 색소침착 관리 성분`**(PRO)을 두고,
  `미백·색소침착, 어떤 성분이 맞을까요?` → 2단계 **9지선다** → `bright-*` 결과 카드 9종으로 이어집니다.
- 설명·추천 피부·궁합·주의는 `BRIGHT`(성분표 PART 3)와 같은 문장(`briId`), 결과마다 홈케어 3줄·루틴·기록 저장이 붙습니다.
- 쿠팡 파트너스 **4종 신규 발급**(트라넥사믹·알파알부틴·코직애씨드·글루타티온), 비타민C·나이아신아마이드·아젤라익애씨드는 기존 링크를 재사용합니다.
- **비사보롤·4-부틸레조시놀 2종은 쿠팡에서 완제품이 아니라 원료·연구용 시약 위주로만 검색되어 링크를 붙이지 않았습니다.**
  아코디언과 결과 카드에는 "전성분에 든 진정·색소 크림을 고르세요" 같은 안내 문구만 넣었습니다.

## PART 4~7. 주름·각질·진정·항산화 성분 27종 (2026-12-08)

사용자가 보낸 `PART 4 ~ PART 7` 27종(전체 28~54번, **PART 8은 제외**)을 `미백 · 색소침착 관리 성분 9종`
**바로 아래**에 네 아코디언으로 넣었습니다(PART 4 → 5 → 6 → 7 → `피부 고민별 대표 성분` 순서).

**PART 4 · 주름 및 탄력 관리 성분 8종**

| # | 성분 | 핵심 역할 | 추천 피부 | 궁합 | 쿠팡 대표 상품 |
| --- | --- | --- | --- | --- | --- |
| 1 | 레티놀 Retinol | 비타민 A 유도체 · 턴오버 & 주름·피부결 | 잔주름·탄력 저하 | 세라마이드·판테놀 | 디오디너리 레티놀 0.3% 에멀전 17,500원 |
| 2 | 레티날 Retinal | 활성형 직전 비타민 A · 빠른 주름·광노화 케어 | 탄력 저하·잔주름 | 세라마이드·판테놀 | 더마팩토리 레티날 시카 앰플 11,210원 |
| 3 | 레티닐팔미테이트 Retinyl Palmitate | 순한 비타민 A 계열 · 초기 안티에이징 | 초기 안티에이징 | 세라마이드·글리세린 | 링크 없음(원료 위주 유통 · 카드 안내 문구) |
| 4 | 펩타이드 Peptide | 아미노산 단백질 조각 · 탄력 & 컨디션 | 탄력 저하·잔주름 | 나이아신아마이드·히알루론산 | 코스알엑스 더 6 펩타이드 세럼 14,370원 |
| 5 | 아데노신 Adenosine | 주름 개선 기능성 고시 · 세포 신호 전달 | 잔주름·탄력 저하 | 펩타이드·세라마이드 | APLB 아데노신 앰플 세럼 19,670원 |
| 6 | 바쿠치올 Bakuchiol | 식물 유래 레티놀 대안 · 탄력·피부결 | 탄력 저하·피부결 | 히알루론산·세라마이드 | 더마팩토리 바쿠치올 5% 앰플 15,450원 |
| 7 | 비타민 E Tocopherol | 지용성 항산화 · 지질 산화 억제 & 보호 | 건성·노화 고민 | 비타민 C·페룰릭애씨드 | 텐제로 토코페롤 비타민E 앰플 7,900원 |
| 8 | 페룰릭애씨드 Ferulic Acid | 식물성 항산화 · 비타민 C·E 시너지 | 광노화·칙칙함 | 비타민 C·비타민 E | 더마팩토리 C E 페룰릭 앰플 11,450원 |

**PART 5 · 각질 및 모공 관리 성분 6종**

| # | 성분 | 핵심 역할 | 추천 피부 | 궁합 | 쿠팡 대표 상품 |
| --- | --- | --- | --- | --- | --- |
| 1 | 살리실릭애씨드 Salicylic Acid | 지용성 BHA · 모공 속 피지 & 블랙헤드 | 지성·블랙헤드·여드름 | 판테놀·나이아신아마이드 | 폴라초이스 BHA 리퀴드 31,900원 |
| 2 | 글라이콜릭애씨드 Glycolic Acid | 저분자 수용성 AHA · 묵은 각질 & 피부결 | 칙칙함·거친 피부결 | 히알루론산·판테놀 | 디오디너리 글리콜릭 7% 토너 11,300원 |
| 3 | 락틱애씨드 Lactic Acid | 보습 겸용 AHA · 부드러운 각질 정돈 | 건성·거친 피부 | 세라마이드·글리세린 | 디오디너리 락틱 5% 세럼 15,300원 |
| 4 | 만델릭애씨드 Mandelic Acid | 큰 분자 AHA · 완만한 각질 & 피부결 | 피부결·칙칙함 | 판테놀·히알루론산 | 디오디너리 만델릭 10% 세럼 14,800원 |
| 5 | PHA Polyhydroxy Acid | 수분 유지 각질 케어 · 민감성 AHA 대안 | 건성·민감성·거친 피부 | 판테놀·세라마이드 | 이니스프리 화산송이 PHA 토너 9,070원 |
| 6 | LHA Capryloyl Salicylic Acid | 살리실산 유래 지용성 · 모공 주변 각질 | 지성·모공·피부결 | 판테놀·나이아신아마이드 | 아비브 그린 LHA 모공 패드 14,680원 |

**PART 6 · 진정 및 민감성 피부 관리 성분 9종**

| # | 성분 | 핵심 역할 | 추천 피부 | 궁합 | 쿠팡 대표 상품 |
| --- | --- | --- | --- | --- | --- |
| 1 | 병풀추출물 Centella Asiatica Extract | 대표 진정 원료 · 컨디션 회복 & 장벽 | 민감성·붉어진 피부 | 판테놀·세라마이드 | 센텔리안24 마데카 크림 11,800원 |
| 2 | 마데카소사이드 Madecassoside | 병풀 핵심 성분 · 자극 진정 & 보호 | 민감성·자극받은 피부 | 판테놀·알란토인 | 센텔리안24 마데카 크림 11,800원 |
| 3 | 아시아티코사이드 Asiaticoside | 병풀 유효 성분 · 회복 & 피부 컨디션 | 민감성·장벽 관리 | 마데카소사이드·판테놀 | 링크 없음(원료 위주 유통 · 카드 안내 문구) |
| 4 | 알란토인 Allantoin | 피부 보호 & 진정 · 건조·자극 완화 | 민감성·건성 | 판테놀·베타글루칸 | 엘릭서랩 진정 크림 13,500원 |
| 5 | 녹차추출물 Green Tea Extract | 카테킨 폴리페놀 · 항산화·진정·피지 | 지성·민감성·트러블 | 나이아신아마이드·판테놀 | 이니스프리 그린티 씨드 세럼 18,950원 |
| 6 | 오트밀 Colloidal Oatmeal | 미세 귀리 보호막 · 극건조·가려움 완화 | 극건성·민감성 | 세라마이드·판테놀 | 아비노 스킨 릴리프 로션 16,920원 |
| 7 | 알로에베라 Aloe Vera | 다당류 수분 공급 · 열감·건조 진정 | 열감·건조 고민 | 히알루론산·판테놀 | 아로마티카 수딩 알로에 젤 10,700원 |
| 8 | 감초추출물 Licorice Root Extract | 진정 + 멜라닌 억제 · 붉은 톤 케어 | 민감성·칙칙함·색소침착 | 나이아신아마이드·판테놀 | 잇츠스킨 감초수딩 앰플 13,500원 |
| 9 | 비사보롤 Bisabolol | 카모마일 진정 · 붉은·자극 피부 보호 | 민감성·붉은 피부 | 알란토인·판테놀 | 링크 없음(원료 위주 유통 · 카드 안내 문구) |

**PART 7 · 항산화 및 피부 보호 성분 4종**

| # | 성분 | 핵심 역할 | 추천 피부 | 궁합 | 쿠팡 대표 상품 |
| --- | --- | --- | --- | --- | --- |
| 1 | 코엔자임 Q10 Coenzyme Q10 | 세포 에너지·항산화 · 노화·탄력 방어 | 노화·탄력 저하 | 비타민 E·비타민 C | APLB 코엔자임Q10 세럼 19,670원 |
| 2 | 레스베라트롤 Resveratrol | 포도 폴리페놀 · 산화 스트레스 방어 | 노화·칙칙함 | 비타민 C·비타민 E | 디오디너리 레스베라트롤 3% 세럼 15,800원 |
| 3 | 아스타잔틴 Astaxanthin | 해양 카로티노이드 · 강력 광노화 방어 | 노화·광노화 | 비타민 E·스쿠알란 | 성분에디터 아스타잔틴 캡슐 세럼 8,670원 |
| 4 | 녹차 카테킨 Green Tea Catechin | 대표 폴리페놀 · 외부 환경·트러블 방어 | 지성·트러블·노화 | 나이아신아마이드·판테놀 | 이즈앤트리 그린티 프레쉬 세럼 19,900원 |

- 네 아코디언은 PART 1~3과 같은 모양(번호 · 이름 · 영문 · **핵심 역할 배지** → 펼치면 설명 · 추천 피부 · 궁합 · 주의 · 쿠팡 버튼)이고,
  클래스는 `ing-*` 하나를 네 파트가 함께 씁니다. 성분표 탭에서는 **무료 공개**입니다.
- Q1에는 `미백 · 색소침착 관리 성분` **다음, 세안제 · 클렌징 위**에 독립 묶음 4개(`주름 · 탄력 관리 성분` · `각질 · 모공 관리 성분` ·
  `진정 · 민감 피부 성분` · `항산화 · 보호 성분`, 공개 웹은 넷 다 **PRO**)를 두고, 각각 2단계 **8 · 6 · 9 · 4지선다** → `wr-*` · `ex-*` · `so-*` · `ao-*` 결과 카드 27종으로 이어집니다.
- 설명·추천 피부·궁합·주의는 `WRINKLE` · `EXFOL` · `SOOTHE` · `ANTIOX`(성분표 PART 4~7)와 같은 문장(`wrId`·`exId`·`soId`·`aoId`),
  결과마다 홈케어 3줄·루틴·기록 저장(🔍 모공·결 / 🌡️ 자극·열감 계열)이 붙습니다.
- 쿠팡 파트너스 **15종 신규 발급**(레티놀·레티날·바쿠치올·펩타이드·아데노신·비타민E·페룰릭·락틱·만델릭·녹차·녹차카테킨·감초·Q10·레스베라트롤·아스타잔틴,
  모두 `curl -I` 302 · `lptag=AF3452988` 확인), 살리실릭·글라이콜릭·PHA·LHA·병풀·마데카소사이드·알란토인·오트밀·알로에 9종은 기존 링크를 재사용합니다.
- 레티닐팔미테이트·아시아티코사이드·비사보롤 3종은 완제품이 아니라 원료 위주로만 검색되어 링크 없이 안내 문구만 넣었습니다.

## 의학적 안전성·가이드라인 보강 (2026-12-08)

미국피부과학회(AAD) 2024 여드름 진료지침과 대한피부과학회 지침을 기준으로 문구·연고 정보를 다시 점검했습니다.
가벼운 일상 셀프케어 앱의 성격은 그대로 두고, 위험 신호와 연고 정보만 보강했습니다.

- **레드 플래그(병원 진료 우선)** — **고민 질문 첫 화면(Q1) 맨 아래에 한 번만** 표시합니다
  (세안제·클렌징 묶음 아래, 면책 문구 위). 결과·복합 화면에는 띄우지 않아 고른 성분 설명이 바로 보입니다.
  - 피부과: 38도 이상 발열 · 빠르게 번지는 붉은기·부종 · 심한 통증이나 고름·진물 악화 · 물집·수포
  - 안과: 눈 통증·이물감 · 시력 변화 · 심한 충혈·분비물
- **결과 카드 제목** — 배지·영문명 아래에 성분(처방) 이름을 21px 굵은 제목으로 강조합니다
  (수분 케어 성분 9종은 성분 이름 + 영문명, 추천 성분은 20px 굵은 이름).
- **연고 안전 정보** — 결과 카드와 `연고·성분표` 카드에 `분류 · 바를 곳 · 사용 기간 · 주의`를 표시
  (예: 애크린겔 = 비스테로이드·각질제거제 / 얼굴 국소·눈가 X / 2~4주 단기)
- **연고 바르는 순서 · 흡수 시간 7종** (2026-12-10) — `연고·성분표` 탭 카드 아래와 결과 카드 `사용법` 팁에
  애크논·애크린겔·파티마겔·세비타비겔·아젤리아·멜라토닝·노스카나겔의 바르는 순서와 말리는 시간을 넣었습니다
  (예: 애크논은 기초 후 스팟만 얇게 → 2~3분 보송하게 → 선크림은 문지르지 말고 톡톡 / 영어판은 `bpo·sa2·niacinamide·azelaic·hydroquinone` 5종)
- **연고 사용 원칙 4줄** — 항생제 단독 장기 사용 금지(내성), 감염·열린 상처에 스테로이드 금지,
  얼굴·눈가 1~2주 단기, 2주 써도 그대로면 진료
- **안구건조** — 마이봄샘 기능장애(MGD, 기름막 부족)와 눈물 양이 부족한 건성형을 결과 설명에서 구분하고,
  온열 안대는 "제품별 권장 온도·시간(보통 40~45도·10~15분)"을 지키도록 안내
- **근거·검토일** — `연고·성분표` 하단에 `참고 기준: 미국피부과학회(AAD)·대한피부과학회 가이드라인 등 · 최종 검토일: 2026-12-08`
- 감염이 의심되는 부위·열린 상처에 스테로이드 연고를 바르지 않도록 결과 팁에도 명시했습니다.

## 한·미 약국 연고 확장 · 여행 약국 팁 (2026-12-11)

`downloads/kr_us_otc_skin_ointments_20261211.md` 조사(식약처 의약품안전나라·미국 FDA 라벨·DailyMed 기준)로
연고·성분표를 카테고리 ③~⑦(상처·습진·무좀·구순포진·각질)까지 넓혔습니다.

- **한국어 `OINTMENTS` 7종 → 16종** — 애크린·애크논·파티마·세비타비·아젤리아·(신규)디페린겔·멜라토닝 +
  후시딘(퓨시드산 2%)·에스로반(무피로신 2%)·비판텐(덱스판테놀 5%)·락티케어에취씨로션 1%(히드로코르티손)·
  라미실크림 1%(테르비나핀)·카네스텐크림(클로트리마졸)·아시클로버크림 5%·유리아크림(우레아 20%) + 여드름 패치
  - **디페린겔(아다팔렌 0.1%)은 `전문의약품(처방)` 배지** — 약국에서 처방 없이 살 수 있는 약으로 보이지 않게 했습니다.
- **영어 `OINTMENTS` 7종 → 14종** — Neosporin/Polysporin(네오마이신 알레르기 경고), Aquaphor(페트롤레이텀 41%),
  Hydrocortisone 1%(Cortizone-10), Lamisil AT, Lotrimin AF, Abreva(도코사놀 10%), Eucerin Roughness Relief/우레아 크림
- **영어판 `hydroquinone` 정정** — 미국은 2020-09-23부터 OTC 히드로퀴논 판매 종료. 이름을
  `Hydroquinone — Rx only in the US`, 분류를 `Prescription only in the US · not sold OTC` 로 바꾸고
  OTC 대안(아젤라산 10%·트라넥사민산·비타민C)을 주의 줄에 안내했습니다.
- **한국어판 `멜라토닝` 사용 기간** — `2개월까지만` → `2개월 써도 그대로면 중단`(허가사항 문구에 맞춤)
- **연고 사용 원칙 4줄 → 6줄** — 리도멕스(프레드니솔론 0.3%) 2021년 전문의약품 전환, 나라별 처방 여부 차이를 추가
- **근거·검토일** — `참고 기준: 미국피부과학회(AAD)·대한피부과학회 가이드라인, 식약처 의약품안전나라 허가정보, 미국 FDA 라벨 등 · 최종 검토일: 2026-12-11`

### 여행 약국 쇼핑 팁 카드 — `app.js` `tripTipHtml()`

연고 목록·사용 원칙 아래에 점선 테두리 티켓 카드(`.trip`)로 한 장씩 넣습니다. 언어에 따라 내용이 다릅니다.

- **영어판 — 한국 여행 팁**: 미국에서 처방이거나 OTC 판매가 끝난 성분을 한국 약국에서 바로 사는 경우
  (무피로신 2% Esroban · 히드로퀴논 2% Melatoning · 덱스판테놀 Bepanthen · 노스카나겔 · 시클로피록스 8% 풀케어)
- **한국어판 — 해외 여행 팁**: 한국에서 처방인데 현지 약국에서 처방 없이 살 수 있는 경우
  - **아다팔렌 0.1%(디페린겔) → 미국** — FDA가 2016-07-08 Differin Gel 0.1%를 OTC로 승인(NDA 20380/S-010)
  - **퍼메트린 5%(오메크린·신신퍼메트린) → 영국** — Lyclear Dermal Cream, 법적 구분 P(약사 상담), 처방전 없음(BNFC)
  - **퍼메트린 5% → 호주** — Lyclear, 약국에서 처방 없이 판매(myDr·호주 약국)
  - **반대 방향 안내** — 한국 OTC인 히드로퀴논 2%·무피로신·시클로피록스 8% 네일라카는 미국에서 처방
  - **안전·법적 문구** — 현지 약사 상담·소량·좁은 부위 테스트, 전문의약품 해외직구·구매대행은 국내 불법이고
    부작용 피해 구제 불가(식약처 "의약품은 온라인으로 절대 구매 금지")
  - 넣지 않은 것: **아젤라산 20%는 한국도 일반의약품**(아젤리아크림, 품목기준코드 200608046)이라 제외,
    일본 아다팔렌(2026년 현재 OTC 없음)·캐나다 아다팔렌(처방 유지)도 근거가 없어 제외
- 피클 미니앱(`8f1e0050`)은 한국어판이라 같은 표 확장 + 한국어 여행 카드를 그대로 동기화했습니다(영어 카드는 웹 전용).

캐시 버전은 `?v=20261211g` (index.html의 styles.css·data.js·i18n.js·app.js 네 곳).
검사: `run_tests.py`(연고 20종·원칙 6줄·여행 카드 문구) · `lang_check.py` · `web_check.py` ·
`shot_travel_tip_20261211.py`(촬영, `work/skin-guide-travel-20261211/shots/`)

## GEO — 검색·AI 검색 최적화 (2026-12-09)

검색엔진과 AI 검색(ChatGPT·퍼플렉시티·Gemini·Claude)에 잘 걸리도록 세팅한 파일입니다.

- **`robots.txt`** — 모든 봇 허용 + AI 크롤러 명시 허용
  (`GPTBot`·`OAI-SearchBot`·`ChatGPT-User`·`PerplexityBot`·`Perplexity-User`·`ClaudeBot`·`Claude-User`·`Claude-SearchBot`·`Google-Extended`·`Applebot`·`Applebot-Extended`·`Yeti`·`Daumoa`),
  맨 아래 `Sitemap: https://anisolco.github.io/Skin-Care/sitemap.xml`.
- **`sitemap.xml`** — 3개(`/` · `/?lang=en` · `privacy.html`), `lastmod` 2026-12-11, `changefreq` weekly, `priority` 1.0 · 0.9 · 0.3.
  고민별 주소 해시는 사이트맵에 넣지 않습니다.
- **`llms.txt`** — AI 검색용 요약 파일. 서비스 범위(고민 51·성분 54·연고 16/14), 무료 3/PRO 48, 가격(12,900원/$9.99),
  저장 방식(localStorage), 의학적 한계, 주요 주소를 한국어·영어로 적었습니다.
- **`index.html` <head>** — `<link rel="canonical">`, `<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">`,
  Schema.org JSON-LD `@graph`:
  - `WebSite` + `Person`(ANISOL) — 발행자
  - `SoftwareApplication` — 이름 `ANISOL SKIN GUIDE`, `HealthApplication`, `Web`, `featureList` 6개(60가지 고민·약국 연고 20종·성분 54종·제품함 충돌·90일 달력 등),
    `offers` 2개 — 무료 0원 / PRO 3개월 **12,900원**
  - `FAQPage` 5문항 — 레티놀·BHA 병용, 무료 범위, 성분 54종, 제품함 충돌, 설치·기록 저장 위치
- 가격을 바꿀 때 같이 맞출 곳: `app.js`의 `PRO_PRICE`, `i18n.js`의 `ISG_UI.ko.proPrice`·`ISG_UI.en.proPrice`, `index.html` JSON-LD `offers[1].price`·FAQ 답변 문구, `llms.txt`, 구글 폼·리틀리 안내 문구.
- 고민 수·성분 수를 바꿀 때 같이 맞출 곳: `index.html`의 제목·설명·OG·트위터·JSON-LD, `i18n.js`의 `ISG_UI.ko.meta`·`ISG_UI.en.meta`, `llms.txt`, `sitemap.xml`의 `lastmod`.
- 검수: `python3 miniapps/skin-guide-checks/geo_check.py`

## 이용약관·환불정책 · 개인정보 처리방침 (2026-12-09)

- `app.js`의 `LEGAL_BODY`(terms/privacy) + `viewLegal()`. 주소 해시 없이 `S.legal` 상태로만 열립니다.
- 여는 곳: 모든 탭·결과 화면 아래 `legalLinksHtml()`(고민 질문·성분표·제품함·내 기록·결과) + PRO 잠금 화면 구매 버튼 아래. `돌아가기` 버튼으로 보던 화면으로 돌아갑니다(탭을 누르면 그 탭으로).
- **이용약관·환불정책** — 운영 ANISOL · 문의 parkpureun419@gmail.com · 90일 12,900원 ·
  코드 발송 전 전액 환불 · 코드 활성화 후 디지털 콘텐츠로 환불 제한(서비스 오류·미작동이면 남은 기간 비례 환불 또는 새 코드) ·
  의학적 진단·처방 아님 · 쿠팡 파트너스 대가성 고지 · 서비스 중단 시 남은 기간 보상.
- **개인정보 처리방침** — 앱 기록은 `localStorage`에만 · 구매 시 구글 폼으로 이름·이메일·입금자명 수집 · 만료·안내 후 파기 ·
  Google LLC(미국) 국외 이전 고지 · 쿠키 없음 · 방문 통계 GoatCounter(경로·단계 이벤트만, 개인 식별자 없음) · 보호책임자 ANISOL.
- 가격 문구는 `PRO_PRICE` 하나를 쓰므로, 가격을 바꿀 때 `PRO_PRICE`와 `ISG_UI.ko.proPrice`만 고치면 약관까지 함께 바뀝니다.

## 배포 (GitHub Pages)

이 패키지는 **https://anisolco.github.io/Skin-Care/** 로 배포되어 있습니다.
저장소: https://github.com/anisolco/Skin-Care (public · `main` 브랜치 루트 = GitHub Pages)

수정한 뒤에는 이 폴더에서 아래만 실행하면 1~2분 후 사이트에 반영됩니다.

```bash
cd releases/skin-guide-web
git add -A && git commit -m "SKIN GUIDE update" && git push
```

> 모든 경로가 상대 경로(`./`)라서 하위 폴더 주소에서도 그대로 동작합니다.
> 저장소 이름이 `Skin-Care`라 **주소의 대소문자까지 그대로** 써야 합니다(`/skin-care/`는 404).
> `index.html`의 `og:url`·`og:image`·`twitter:image`는 위 주소의 절대 URL로 맞춰 두었습니다.

### 처음부터 새 주소로 배포한다면

1. 새 저장소를 만들고 이 폴더의 **내용물을 저장소 루트에** 올립니다.
2. 저장소 → Settings → Pages → **Source: Deploy from a branch**, **Branch: main / (root)**.
3. `index.html`의 `og:url`·`og:image`·`twitter:image`를 새 주소의 절대 URL로 바꿉니다.

## 인스타에서 홈 화면에 추가

- **안드로이드 Chrome**: 주소창 오른쪽 ⋮ → "앱 설치" 또는 "홈 화면에 추가".
- **아이폰 Safari**: 공유 → "홈 화면에 추가". (인스타 인앱 브라우저에서는 오른쪽 위 ⋯ → "브라우저에서 열기" 후 진행)
- 홈 화면 아이콘·이름·시작 화면 색은 `manifest.json`과 `icons/`에서 나옵니다.

## 원본과의 관계

- 원본은 `miniapps/skin-guide/`(피클 미니앱 `8f1e0050-05a0-4d1c-8c23-4944f365082d`)이며 **이 패키지는 복사본**입니다. 원본을 고쳐도 여기에는 자동 반영되지 않습니다.
- 웹 공개용으로만 바뀐 부분:
  - `index.html` — 제목·설명·OG·트위터·manifest·아이콘·`noscript` 추가
  - `app.js` — `내 기록` 하단 기기 저장 안내(`privacyNote()`), 제품함 안내 문구,
    **PRO 이용권 잠금(고민 질문 57개·제품함·내 기록) + 코드 해시 검증**
  - `styles.css` — `.privacy-note`, PRO 잠금 화면(`.lock`·`.pro-*`), Q1 잠금 배지(`.pick-row.locked`·`.pro-badge`·`.grp-pro`) 스타일 추가
  - `index.html` — 잠긴 탭(제품함·내 기록)에 자물쇠 표시 `<i class="tab-lock">` 추가
  - 나머지(`data.js`, 고민 질문 로직, 쿠팡 파트너스 66종 링크, 공정위 대가성 고지 `SHOP_NOTE`)는 원본 그대로

## 로컬에서 확인

```bash
cd releases/skin-guide-web
python3 -m http.server 8080
# http://localhost:8080/
```

검수 기록(스크린샷·콘솔 로그)은 `work/skin-guide-web/checks/`에 있습니다.

## 홈케어·모공털 생활템 5종 (2026-12-08)

`매일 지키는 홈케어 5` 아래에 생활용품 쿠팡 링크를 붙였습니다(칩 모양 `쿠팡 화장솜` 등).
성분이 아니라 생활용품이라 결과 카드의 `이 케어 대표 성분·생활템` 묶음에도 함께 보입니다.

| 연결 위치 | 상품 | 가격 | 단축링크 |
| --- | --- | --- | --- |
| 홈케어 01 생리식염수 냉장 팩 · 야외 후 열감 | 비타할로 5겹 멀티 화장솜 80개입 2개 | 5,740원 | https://link.coupang.com/a/jiheVQGA7o |
| 홈케어 03 수건 대신 · 모공 속 털 | 탐사 일회용 순면 페이스타올 100매입 2개 | 9,120원 | https://link.coupang.com/a/jig780dL52 |
| 홈케어 03 베개에 수건 · 피지형 모공 | 퓨어리 지퍼형 순면 양면 베개커버 2p | 10,900원 | https://link.coupang.com/a/jihh1wsYKq |
| 홈케어 04 습도 45~50% · 건조 잔주름 | 홈플래닛 무드 라이팅 미스트 USB 미니 가습기 600ml | 9,990원 | https://link.coupang.com/a/jihgwZNLYy |
| 면도 자국 결과 | 질레트 시리즈젤 센서티브 스킨 195g | 5,890원 | https://link.coupang.com/a/jihjDHDrVs |

- 약국 연고·약국 샴푸·진료 권장·응급(레드 플래그) 화면과 복합 해결책 화면에는 생활템 칩을 붙이지 않습니다
  (구매 링크가 약국 제품으로 오해되지 않게, 복합 화면은 기존 '링크 1~4개' 규칙 유지).
- 가격 기준일 문구(`SHOP_NOTE`)는 2026-12-08 로 갱신했습니다.

## 바디 고민 5종 추가 (2026-12-10 밤)

사용자가 "바디 고민 이거말고 뭐있을까?" → 카드에서 다섯 항목을 골라 "넣어줘"라고 해
`바디` 카테고리가 **6 → 11개**가 됐습니다(웹·피클 미니앱 모두, 영어판 포함).

| 고민 id | 이름 | 결과 카드 추천 성분 | 대표 상품 2종(첫 카드) |
| --- | --- | --- | --- |
| `body-bacne` | 등·가슴 여드름(등드름) | 살리실산(BHA) + 징크·나이아신아마이드 | 세타필 SA 바디워시 · 낫포유 BHA 바디미스트 |
| `body-elbows` | 팔꿈치·무릎 색소침착·각질 | 우레아 10% + 락틱애씨드(AHA) | 파마라인 우레아 10% 로션 · 엠락틴 12% 로션 |
| `body-dry` | 바디 극건조·뱀살·가려움 | 세라마이드 + 콜로이드 오트밀·시어버터 | 일리윤 세라마이드 크림 · 아비노 오트밀 로션 |
| `body-odor` | 땀·체취·겨드랑이 냄새 | 무향 데오도란트 + 데오리셋 바디워시 | 크리스탈 무향 스틱 · 랩신 데오리셋 워시 (+AHA 토너) |
| `body-ingrown` | 제모·면도 후 인그로운 헤어 | BHA·PHA 각질 정돈 + 알로에·판테놀 | 폴라초이스 BHA · 이니스프리 PHA 토너 (+알로에 젤) |

- **새 상품 2종**: 크리스탈 데오드란트 40g 무향 미니스틱(6,900원, `jm4ZbBNVi8`) ·
  랩신 제로시스 데오리셋 바디워시 500ml(10,900원, `jm41DsaZwG`). 쿠팡 파트너스에서 발급하고 `curl -I` 302 확인,
  `downloads/skin_guide_partner_links.json` 95 → **97건**. 나머지 8종은 기존 링크를 재사용합니다.
- **결과 카드**: 추천 성분 → 바디 케어(제품) → 사용법 2줄 → 같이 쓰면 안 됨 2개 → 팁 → 홈케어 3줄.
  `[성분명] 대표 상품` 제목은 자동(제품 성분명)으로 만들고, 등드름·극건조는 제품 이름이 겹쳐
  `shopHead`(`살리실산(BHA)·징크 대표 상품`, `세라마이드·오트밀 대표 상품`)로 정했습니다.
- **`차이` 줄**: 등드름(SA 워시 ↔ BHA 미스트), 팔꿈치(우레아 ↔ 엠락틴), 극건조(세라마이드 ↔ 오트밀),
  인그로운(BHA ↔ PHA)처럼 **둘 중 하나를 고르는 쌍**에만 넣고, 땀·체취(데오 + 워시 + AHA 토너)는 단계가 달라 넣지 않았습니다.
- **10g(10ml)당 단가**: 새 상품 40g → 1,725원, 500ml → 218원. 기존 상품 단가도 그대로 계산됩니다.
- **내 기록 케어 순서**: `bodyLine()`에 `BODY_RULES`를 넣어
  **샤워·바디워시 → 스크럽·패드(각질 액) → 미스트·세럼 → 크림·로션 → 스팟·데오** 순으로 정렬하고,
  바디 줄은 5단계까지 남깁니다(다른 부위는 3단계 그대로).
- **영어판**: 같은 5개 고민·결과 id, 영어 설명·아마존 검색링크(`tag=anisolskin-20`). 영어도 PRO 이용권이 있어야 열립니다(2026-12-11부터).
- 자료 규모: 고민 선택지 45(웹·미니앱 공통 41+웹 전용 바디 4) · 결과 130 · 상품 97종.
- **검사**: `run_tests.py` 1,137 · `lang_check.py` 70 · `part_check.py` 43 · `pair_check.py` 44 ·
  `unit_check.py` 5 · `cat_split_check.py` 390 · `web_check.py` 전부 통과. `spec.js`는 바디 11개 목록,
  새 결과 5종의 상품·홈케어, 바디 케어 순서를 확인합니다.

## 헤어 고민 5종 추가 (2026-12-10 밤)

사용자가 헤어 카테고리에 넣을 고민 다섯 개를 카드에서 전부 골라,
`헤어` 카테고리가 **4 → 9개**가 됐습니다(웹·피클 미니앱 모두, 영어판 포함).

| 고민 id | 이름 (한 / 영) | 추천 성분 | 대표 상품 2종 |
| --- | --- | --- | --- |
| `hair-heat` | 고데기·드라이 열 손상 보호 / Heat damage from straighteners and dryers | 아미노산·실리콘 히트 프로텍트 + 판테놀 | 토코보 히트 프루프 헤어 미스트 02 100ml · 미센트01 헤어에센스 200ml |
| `hair-shine` | 윤기 없이 칙칙한 머릿결 / Dull hair with no shine | 실크 단백질·아르간 광택 오일 | 실크테라피 오리지널 헤어에센스 130ml · 하라즈 아르간 오일 100ml(기존) |
| `hair-color` | 염색·탈색 물빠짐과 노란기 / Colour fading and brassiness after dyeing | 보색(퍼플) 샴푸 + 컬러 케어 트리트먼트 | 파놀라 노옐로우 보색샴푸 1L · 헤어플러스 컬러본드 보색 트리트먼트 300ml |
| `hair-tangle` | 심하게 엉키고 빗질에 끊기는 모발 / Hair that tangles badly and snaps when combed | 디탱글링 미스트 + 노워시 트리트먼트 | 미쟝센 퍼펙트 엉킴제로 150ml · 실크테라피 노워시 트리트먼트 200ml |
| `hair-static` | 겨울철 정전기·잔머리 들뜸 / Winter static and flyaway hair | 잔머리 픽서 스틱 + 안티스태틱 크림 | 실크테라피 프리즈 컨트롤 헤어 크림(150ml×2) · 아임핑키 잔머리 스틱 왁스 20g |

- **새 상품 9종**: 모두 쿠팡 파트너스에서 발급해 `curl -I` 302를 확인했습니다 —
  `jm5VTEk7l6` 토코보 10,710원 · `jm5Xt1Mace` 미센트01 15,500원 · `jm5Y3iDaQC` 실크테라피 오리지널 18,900원 ·
  `jm52Z2qebY` 파놀라 16,140원 · `jm54rB7v7R` 헤어플러스 15,100원 · `jm5500eI2e` 미쟝센 7,770원 ·
  `jm5ZMSFxQW` 실크테라피 노워시 17,520원 · `jm57jCBgui` 아임핑키 12,250원 · `jm51r0CmKy` 실크테라피 크림 38,880원.
  `downloads/skin_guide_partner_links.json` 97 → **106건**(영어판은 같은 id의 아마존 검색링크).
- **결과 카드**: 기존 헤어 결과와 같은 스키마에 `cat: 'hair'`를 씁니다 — 부위 판정은 `partOf()`가 `cat`으로도
  헤어를 알아보고, `myAreaOf()`의 `hair-*` 규칙과 함께 동작합니다.
- **`차이` 줄**: 열(미스트 ↔ 에센스), 윤기(실크 ↔ 아르간), 엉킴(엉킴제로 ↔ 노워시), 정전기(스틱 ↔ 크림)처럼
  **둘 중 하나를 고르는 쌍**에만 넣고, 컬러(샴푸 + 트리트먼트)는 단계가 달라 넣지 않았습니다.
- **내 기록 케어 순서**: `HAIR_RULES`에 노워시(45)·헤어크림(45)·스틱·픽서(60)를 더해
  **샴푸 → 트리트먼트 → 디탱글링·열보호 미스트 → 헤어크림·오일 → 잔머리 스틱** 순으로 정렬됩니다.
- 자료 규모: 고민 선택지 50(웹·미니앱 공통 46+웹 전용 바디 4) · 결과 135 · 상품 106종.
- **검사**: `run_tests.py` 1,137 · `lang_check.py` 70 · `part_check.py` 43 · `pair_check.py` 51 ·
  `unit_check.py` 5 · `cat_split_check.py` 390 통과. `pair_check.py`에 헤어 5종 카드(상품 2개·차이 줄 위치) 검사를,
  `run_tests.py`·`spec.js`에 새 결과 5종의 필수 필드·홈케어 3줄·카테고리 9개 검사를 더했습니다.

## 눈가 잔주름·다크서클 + 아이크림 2종 (2026-12-11 새벽)

사용자가 "아이크림은 어디에 넣으면 좋을까?" → 메인이 `피부` 카테고리·아침저녁 순서를 제안하고 "네!"로 승인했습니다.

| 항목 | 내용 |
| --- | --- |
| 고민 | `eye-wrinkle` — **눈가 잔주름·다크서클이 신경 쓰여요** (`피부` 카테고리, 새 묶음 `eyeskin` `눈가 잔주름 · 다크서클`, PRO) |
| 추천 성분 | 카페인·나이아신아마이드(붓기·칙칙함) + 저함량 레티날(잔주름) |
| 대표 상품 ① 아침 | 라네즈 워터뱅크 블루히알루로닉 아이크림 25ml — 24,300원(10ml당 9,720원), 후기 222건 · `jm6WhgtMJg` |
| 대표 상품 ② 저녁 | 조선미녀 눈가탄력 레티날 인삼 아이크림 30ml — 12,400원(10ml당 4,133원), 후기 825건 · `jm6XKceJhc` |
| 제목 | `카페인 · 레티날 대표 상품`(`shopHead`) — `COUPANG` 배지 없음 |
| 사용법 | 눈가 뼈 라인 따라 쌀알 크기만큼 톡톡 / 레티날 아이크림은 저녁에만, 다음 날 아침 선크림 |
| 금지 | 눈꺼풀·눈 안쪽에 바르기 / 레티날 아이크림 낮 사용 |

- **내 기록 순서**: `STEP_RULES`에 `아이크림`(r 35)을 넣어 **세안 → 수분 세럼 → 아이크림(눈가 톡톡) → 보습 크림 → (아침) 선크림**으로 정렬합니다.
  `hasMoisture()`는 아이크림을 보습 크림으로 세지 않게 고쳤고(보습 크림이 따로 남도록), 하단 팁에 "아이크림은 눈가 뼈 라인에 쌀알만큼, 레티날은 저녁만"(`mycare.eyeCream`)을 더했습니다.
- **두 제품의 차이**는 `차이` 줄이 아니라 카드의 `alt` 한 줄로 적었습니다 — 아침(카페인·붓기·톤)과 저녁(레티날·주름·탄력)을 **시간대로 나눠 함께 쓰는 쌍**이라, 2026-12-10 사용자 지시("함께 쓰는 제품에는 `차이` 줄 없음")를 지켰습니다.
- 영어판은 같은 고민·결과 id, 아마존 검색링크(`tag=anisolskin-20`)만 붙습니다(가격·단가 없음).
- 자료 규모: 고민 선택지 59(피부 17·바디 11·두피 6·헤어 9·관리 8·이너뷰티 4·뷰티 디바이스 4) · 결과 144 · 상품 123종.

## `acts` ↔ 추천 성분 전수 점검 (2026-12-11)

사용자가 "다른 것도 이런 것 없는지 확인해줘"라고 해서, 결과 **136종 × 한·영 = 272건**의 `acts`를
카드의 추천 성분(`ing`·`ingNote`·`prod`)과 대표 상품 성분에 대조했습니다(`work/patches/audit_acts_20261211.py`, 결과 `work/eye_sweep_acts.json`).

- **고친 곳 22건(한·영 합쳐 44행)** — 추천 성분에 없는 계열이 `acts`에 남아 집에 있는 **판테놀(B5)·시카·세라마이드**가 엉뚱한 카드에 떴습니다.
  `body-elbows`·`body-bacne`·`underarm-dark`·`cellulite`(→ barrier 제거), `pore-loose`·`comedo-black`(→ niacinamide 제거),
  `pore-hair`(→ soothing 제거), `foll-body`(soothing → niacinamide), `wr-peptide`·`wr-adenosine`·`wr-vitamine`·
  `ao-q10`·`ao-resveratrol`·`ao-astaxanthin`·`bright-butylresorcinol`(→ barrier/soothing 제거, 성분 계열 이름으로),
  `bright-arbutin`·`bright-tranexamic`·`bright-kojic`·`bright-glutathione`(→ niacinamide 제거),
  영어판 `red`·`heat-inflamed`(nsaid → bpo, 본문이 벤조일퍼옥사이드).
- **코드 쪽 안전장치**: `kitMatchProducts()`가 `barrier`·`soothing` 계열 제품을 이을 때 그 제품 이름 속 성분(판테놀·세라마이드·오트밀·병풀·알로에)을 카드가 실제로 말할 때만 붙입니다(`kitBaseOk`).
- **남긴 것 6건은 의도된 것**: `healed`·`pie`의 `scar`(아문 뒤 흉터 연고), `wr-retinylp`의 `bakuchiol`(비타민 A 계열), 영어 `wrinkle-lift`의 `barrier`(EGF 보습 크림 — 한국어 카드엔 '보습'이 적혀 있음).

## 고른 고민 비우기 — 칩 `×` · `모두 비우기` (2026-12-11 새벽)

결과를 본 뒤 홈으로 돌아왔을 때 예전 선택(`S.picked`)이 그대로 남아 새 고민과 겹쳐 보이던 불편을 풀었습니다(사용자 승인).

- **홈 `고른 고민` 줄**: 칩 하나하나가 버튼이 되어 오른쪽 `×`를 탭하면 그 고민만 빠지고, 옆의 `모두 비우기`(영어 `Clear all`)를 누르면 선택이 한 번에 비워집니다. 두 앱 모두 같은 동작입니다.
- **답변까지 함께 삭제**: 칩을 뺄 때 그 고민의 세부 질문 답변(`S.answers`)도 지웁니다(`dropPick`). 답변을 남기면 같은 고민을 다시 골랐을 때 예전 답이 되살아나 방금 고른 것처럼 동작하지 않기 때문입니다.
- **처음부터 다시 하기**: 원래도 `S.picked`·`S.answers`·`S.saved`를 비웠고, 이번에 `S.mycKey`까지 비워 같은 조합을 다시 `내 기록`에 담을 수 있게 했습니다(`restart`). 확인차 넣은 회귀 검사가 결과 화면에서 누른 뒤 `stage=q1`·선택 0·답변 0·홈 칩 0을 봅니다.
- **그대로 둔 것**: 헤더 `<` 뒤로가기와 `← 카테고리`는 여러 카테고리를 조합하던 흐름이라 기존 선택을 유지합니다.
- **문구·배치**: 한국어 `고른 고민 · 빼기 · 모두 비우기`, 영어 `Picked · Remove · Clear all`(`ISG_UI.chips`). 320px·390px 모두 가로 넘침 0(좁은 화면에서는 `모두 비우기`가 다음 줄로 내려갑니다).
- **검사**: `spec.js`에 칩 2개·`×`·빼기·모두 비우기·답변 삭제·다시 하기 회귀 19건, `web_check.py`에 4조합(390/320 × 라이트/다크) 칩·넘침·다시 하기 검사를 더했습니다.

## 추천 성분 카드 — 성분별 효과·역할 전수 보강 (2026-12-11)

사용자가 결과 카드 ① `추천 성분` 캡처를 보내며 **"이런 곳에서 성분이 어떤 효과와 역할을 하는지 간략히 적어줘. 전체 다"**라고 했습니다.

- **결과 136종 × 한·영 = 272건 전수 점검** — 한국어 130건, 영어 132건의 `ingNote`를 새로 썼습니다.
  두 성분 이상인 카드는 성분마다 역할을 나눠 적었습니다. 예: `eye-wrinkle` "카페인이 붓기·칙칙함을, 레티날이 잔주름·탄력을 맡아요",
  `underarm-dark` "나이아신아마이드·알부틴·트라넥사민산이 색소를 막고 락틱이 각질을 정돈해요".
- **성분 사전 54종(PART 1~7)** — `수분 자석 · 속건조 채움` 같은 명사형 메모를 "수분을 끌어당겨 겉과 속의 당김을 채워요"처럼
  효과·역할이 드러나는 한 문장으로 바꿨습니다. 성분표 `role` 배지와 고민 질문(`q2hd`·`q2br`·`q2bri`·`q2wr`·`q2ex`·`q2so`·`q2ao`)
  선택지의 역할 힌트가 같은 문장을 씁니다.
- **이미 충분한 카드는 그대로** — `urgent`·`cd-urgent`·`scalp-oily`·`scalp-bump`·`scalp-folliculitis`·`eye-lid` 6건은 문구가 이미 분명해 손대지 않았습니다.
- **상품 짝 유지** — `kp-rough`(세라마이드 크림)·`body-odor`(AHA 토너)는 카드에 연결된 상품의 성분 이름이 문장에 남도록 적었습니다.
- **길이** — 한국어 최대 42자(카드 11.5px에서 1~2줄), 영어 최대 84자. 390px·320px 모두 가로 넘침 0.
- **검사**: `spec.js`의 성분 역할 1줄·성분표 배지·고민 선택지 역할 힌트 기대값을 새 문장으로 맞췄고, `web_check.py`의 카드별 역할 기대값도 갱신했습니다.
  `run_tests.py` 1,169(빈 `ingNote` 0 검사 추가) · `lang_check.py` 70 · `part_check.py` 43 · `pair_check.py` 51 · `unit_check.py` 5 · `cat_split_check.py` 390 · `web_check.py` 전부 통과.

## 2026-12-12 안전·일관성 개선 (사용자 승인 — 외부 AI 검토에서 걸러낸 항목)

**1) 고민·카테고리 수 통일** — 실제 데이터 기준(한국어·영어 같음)으로 홈 안내·잠금 화면·이용약관·
`index.html`·`llms.txt`·`README.md`를 모두 맞췄습니다. 지금 값: 카테고리 7 · 고민 60 · 결과 147 ·
질문 단계 31 · 무료 3(여드름·흔적) · PRO 57 · 성분 54 · 약국 연고 20(한국어, 전문의약품 1 포함) / 17(영어).

**2) 전문의약품 구분** — `OINTMENTS`의 `디페린겔 0.1%`(아다팔렌)에 `rx: true`를 달아
일반의약품 목록과 섞지 않고 `전문의약품 · 의사 처방 필요` 구획에 따로 그립니다(`ongCard()`).
`멜라토닝(히드로퀴논 2%)`은 결과·루틴·팁을 **자기 전 1회 + 낮 선크림**으로 통일하고,
`연속 2~3개월 초과 금지(오크로노시스·자극) · 임신·수유 금지 · 의사·약사 상담`을 연고 표와 결과 카드에 넣었습니다.

**3) 루틴 순서 전수 점검** — 결과의 `사용법`·`용법`과 `am/pm`이 어긋난 곳을 맞췄습니다(멜라토닝 밤 전용,
애크논 저녁 줄, 하이드로콜로이드 패치 교체 주기 `진물 샐 때만(기본 2~3일)`).

**4) 화장품 표현 순화** — 성분표·고민 힌트의 `염증 신호를 막아`·`항염`·`아토피`·`치료 크림` 같은
의약품식 표현을 `색소 침착 신호를 케어`·`진정 케어`·`민감·건조 피부`·`케어 크림`으로 바꿨습니다.
자국·미백 루틴의 선크림 기준은 `SPF50+ PA++++`(손가락 두 마디·2~3시간마다 덧바르기)로 올렸고,
생리식염수 냉장 팩에 **멸균 약국 제품·개봉 후 당일 폐기**를, 비판텐에 **소량씩 얇게**를 넣었습니다.
홍조·열감·가려움 결과 9종에는 카드 맨 위 `RED FLAG`(번지는 홍조·부기·물집·38도 이상 발열 → 오늘 진료)를 붙였습니다.

**5) 제품함 충돌 검사** — 안내 문구를 실제 동작(체크한 제품 자동 검사)에 맞게 고치고,
`멜라토닝 × 레티놀/바쿠치올`·`멜라토닝 × 파티마겔` 규칙을 더해 벤조일퍼옥사이드·히드로퀴논 조합을 실제로 잡습니다.

**추가(사용자 지시 5건)** — 가려움 약국 분기(이치논·레스타민·더마큐), 상처 재생→흉터 갈래(스티모린·실리콘 겔),
등드름 말라세지아 갈래(니조랄 2%액), 바디 색소 약국 조합(세비타비·아젤리아·유리아, 6주 규칙),
후시딘 `여드름 치료 임상 근거 없음` 표기. 영어판은 미국 OTC에 맞춰 Calamine·Nizoral A-D·실리콘 겔로 넣었습니다.

**레티놀 주의** — 레티놀·레티날·레티닐팔미테이트 결과 7종에 `임신·수유 중 사용 금지 · 민감성 피부는 주 1~2회 소량부터`를
결과 카드에 직접 표시합니다(`caution`). **내 기록**은 날짜별 `수정`(메모)·`삭제`(확인 후) 버튼을 붙였습니다.

## 2026-12-12 상위 성분 10개 대표 상품 재선정 · 제품 차이 설명

`downloads/성분별_대표상품_재선정_20261212.md` · `downloads/주요성분_9종_전성분_가격비교_20261212.md`
조사 결과를 앱에 반영했습니다. 위쪽 표(12-06~12-11)의 대표 상품·가격은 그때의 기록이고,
**아래가 지금 값**입니다.

| 성분 | 대표 상품 (용량) | 가격 | 판단 |
| --- | --- | --- | --- |
| 판테놀 | 에스트라 에이시카365 리페어 크림 pH4.5 (60ml) | 18,800원 | 유지 |
| 병풀·마데카소사이드 | **닥터지 레드 블레미쉬 시카 수딩 크림 (50ml×2)** | 27,600원 | 교체 — 병풀추출물 40.4%가 1번째(총 34개) |
| 세라마이드 | 일리윤 세라마이드 아토 집중크림 (230ml) | 13,300원 | 유지 |
| BHA | 폴라초이스 스킨 퍼펙팅 바하 리퀴드 (118ml) | 29,380원 | 유지 · 표기 수정 |
| 나이아신아마이드 | **더마팩토리 나이아신아마이드 20% 세럼 (80ml)** | 10,300원 | 교체 — 20%가 2번째, 성분 10개 |
| PHA | 이니스프리 화산송이 파하 모공 매끈결 토너 (170ml) | 9,070원 | 유지 |
| 아젤라익애씨드 | 함익병 아제라인산 크림 (20g) | 10,660원 | 보류(전성분 확인 불가) |
| 히알루론산 세럼 | **웰라쥬 리얼 히알루로닉 블루 앰플 (100ml)** | 17,670원 | 교체 — 아데노신 주름 기능성, 100ml |
| AHA | 디오디너리 글리콜릭애씨드 7% 토너 (100ml) | 11,300원 | 유지 |
| 레티놀 | **이니스프리 레티놀 시카 모공 흔적 앰플 (30ml)** | 20,950원 | 교체 — 세기 0.3% → 0.03%로 낮춘 교체 |

- **BHA 표기 정정** — 국내 화장품 살리실산 상한은 0.5%이고 폴라초이스도 국내 표기가
  `살리실산 0.5%`입니다. 앱의 `살리실산 2%`(상품 설명·블랙헤드 결과 카드·차이 문구)를 모두 0.5%로 고쳤습니다.
  약국 애크린겔의 `살리실산 2%`(의약외품)는 그대로 둡니다.
- **가격 갱신** — 판테놀 18,610→18,800 · 세라마이드 11,900→13,300 · BHA 31,900→29,380 ·
  바쿠치올(이니스프리 레티놀 시카 앰플) 20,590→20,950. 교체된 디오디너리 나이아신(60ml 14,000원)과
  토리든 HA(50ml 14,890원)는 차이 설명 안에 대안으로만 남습니다.
- **제품 차이 자세히** — 10개 성분 상품에 `diff` 배열(대안과의 차이 4~6줄)을 넣고, 대표 상품 아래
  접히는 `<details class="shop-more">`로 보여 줍니다. 결과 화면 · 수분/장벽/미백/각질 성분 아코디언에 붙습니다.
- **이번 조사에서 함께 고친 사실** — 코스알엑스 BHA는 공식 단종 표기, 일리윤은 공개 전성분에
  콜레스테롤·스쿠알란이 보이지 않아 `장벽 3종` 단정 문구 삭제, 닥터지 클리어 수딩은 2세대 37개 기준
  `병풀잎 22번째 · 병풀추출물 34번째 · 마데카소사이드 32번째`로 수정.
- **쿠팡 파트너스** — 새 4종 모두 `link.coupang.com/a/` 단축링크를 발급해 `lptag=AF3452988` 302를 확인했습니다
  (`jp6zP91exw` 닥터지 · `jp6BMMGIzk` 더마팩토리 · `jp6DkYJTnE` 웰라쥬 · `jp6E2Qbuwf` 이니스프리).
  올리브영·네이버 링크가 붙어 있던 옛 상품(토리든·디오디너리 나이아신·디오디너리 레티놀)의 비교 행은 지웠습니다.
- **영어판** — 영어 데이터는 미국 제품(Amazon 검색)을 따로 쓰므로 이번 한국 제품 교체·차이 설명은
  한국어판에만 들어갑니다. 새 UI 문구 `제품 차이 · 자세히`는 `i18n.js` 사전에 `How it differs`로 넣었습니다.

## 바디 2·3차 카테고리 — 고민별 로션·바디워시 비교 + 제휴 연동 (2026-12-16)

- **3차 질문 추가** — 바디 11개 고민(모공각화증 `kp`, 굳은살 `callus`, 등드름 `body-bacne`, 접힌 부위 착색 `underarm`,
  셀룰라이트 `cellulite`, 튼살 `stretchred`·`stretchwhite`, 팔꿈치·무릎 `body-elbows`, 극건조 `body-dry`,
  땀·체취 `body-odor`, 인그로운 헤어 `body-ingrown`)을 고르면 3차 질문(로션·크림 / 바디워시·클렌저)이 뜹니다
  (`q3kp`·`q3callus`·`q3bb`·`q3underarm`·`q3cellulite`·`q3stretchred`·`q3stretchwhite`·`q3elbows`·`q3dry`·`q3odor`·`q3ingrown`).
  모공각화증·굳은살·등드름의 기존 세부 분기(`q2p`·`q2q`·`q2bb`)는 그대로 이어집니다.
- **결과 28개(14개 → 28개)** — 옛 바디 결과 14개를 `<고민>-lotion` / `<고민>-wash` 28개로 교체했습니다(한·영 동일 id).
  결과 카드마다 `COMPARE` 성분 비교 세트 1개(3제품)가 붙습니다 — 새 비교 세트 28개 · 제품 카드 84장(중복 포함) ·
  고유 제품 35종(기존 쿠팡 파트너스 링크 20종 재사용, 신규 발급 링크 중 10종 사용, 올리브영 상품 주소 3종,
  쿠팡 파트너스 생성 제한 상품의 일반 쿠팡 주소 2종). 신규 쿠팡 파트너스 단축링크는 14종 발급(4종은 데이터 검증 탈락으로 미사용).
- **전성분·함량·가격은 2026-12-16 실측** — 화해·글로우픽·글로셸·에누리·로우차트·올리브영 등에서 확인한 값만
  `checked: '2026-12-16'`으로 적었고, 단가는 10ml당/10g당으로 통일했습니다(×2·×3·×5 묶음은 묶음 총량으로 계산).
- **검증** — `work/body-compare-20261216/verify_body.py`(데이터·흐름·단가·한글 0건 검사)와
  `render_body_check.py`(헤드리스 브라우저로 한·영 28개 흐름 클릭 → 비교 캐러셀 3장·링크 확인) 모두 통과,
  콘솔 오류 0. 캐시 버스터 `?v=20261216a`, 피클 미니앱도 같은 파일로 업데이트했습니다.
- **영어판** — 같은 3차 질문·28개 결과 구조로 맞추고, 기존 영어 `SHOP_LINKS`의 아마존 ASIN/검색 링크
  (`tag=anisolskin-20`)와 기존 영어 `COMPARE`(아마존 3제품)에 연결했습니다.

## 2026-12-20 연고·성분표 분류 카드 UI 개선 (사용자 요청)

사용자 캡처와 "이 화면에서 번호 빼고 각 분류항목은 좀 더 크고 눈에 잘띄게해줘." 요청으로 `연고·성분표` 탭 첫 화면(8개 분류 카드)을 고쳤습니다.

- **번호 제거** — 카드 앞 ①~⑧(`.tblcat-n`)을 빼고, 2·3단계 머리(`CATEGORY ①` 등)에 남아 있던 번호도 함께 정리해 `CATEGORY`만 남겼습니다(`tblCatNum` 제거).
- **1열 큰 카드** — 두 칸 좁은 카드를 한 줄에 하나씩 놓는 1열 카드로 바꿨습니다(`gap: 9px`, `padding: 14px 16px 14px 18px`, `border: 1.5px`). 제목 `.tblcat-b b`는 `16px × --fs`·`font-weight: 800`, 부제 `.tblcat-h`는 `12px × --fs`로 키우고, 오른쪽 끝에 `›`(SVG) 표시를 붙였습니다.
- **테마·언어·글자 크기** — 기존 변수(`--surface`, `--ink`, `--muted`, `--accent`, `--line-strong`, `--shadow`)만 써서 빈티지 핑크·크림·세이지·다크 4테마 모두 맞춥니다. 영어 `EN`은 라벨이 길어 카드 제목 `14px × --fs`(아주 크게 모드 `13px × --fs`)로 조정해 390px에서 8개 모두 한 줄로 들어옵니다. 359px 이하에서는 카드 패딩과 글자 크기를 조금 줄입니다.
- **검증** — 390×844에서 8개 카드가 하단 탭바 위에 전부 들어오고(한국어·영어 기본/글자 크게/아주 크게), 번호 0건·가로 넘침 0·콘솔 오류 0. 기존 3단계 드릴다운 회귀(`work/skin-guide-20261217/test_drilldown.py`) 170건 통과, 피클 미니앱(`8f1e0050-05a0-4d1c-8c23-4944f365082d`)도 같은 파일로 업데이트했습니다.
- 캐시 버전: `index.html`의 `styles.css`·`data.js`·`i18n.js`·`app.js` 네 곳을 `?v=20261217b` → **`?v=20261220a`**.
