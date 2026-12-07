# SKIN GUIDE — 웹 공개용 패키지

`miniapps/skin-guide/`(피클 미니앱)를 인스타 팔로워 등 불특정 다수가 브라우저에서 바로 쓰는
**정적 웹사이트**로 옮긴 패키지입니다. 서버·백엔드 없이 GitHub Pages 같은 정적 호스팅에 그대로 올리면 동작합니다.

## 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 뼈대 + 메타 태그(OG·트위터·홈 화면 추가·파비콘) |
| `styles.css` | 디자인 (라이트/다크 자동) |
| `app.js` | 진단·성분표·제품함·내 기록 로직 |
| `data.js` | 진단 질문·성분·연고·제품·쿠팡 파트너스 링크·공정위 고지 |
| `silver-heart.jpg` | 실버 하트 캐릭터 (화면 안에서 사용) |
| `manifest.json` | 홈 화면에 추가할 때 쓰는 앱 정보 |
| `icons/` | 홈 화면 아이콘(192·512·maskable), 애플 터치 아이콘(180), 파비콘(ico·32·16) |
| `og-image.png` | 링크 미리보기 카드 (1200×630) |
| `.nojekyll` | GitHub Pages가 파일을 가공 없이 그대로 올리도록 |

## 기록 저장 방식

모든 기록·제품함·루틴 체크는 **방문자 각자의 브라우저 `localStorage`** 에만 저장됩니다.
서버로 보내는 코드는 한 줄도 없습니다(`fetch`·`XMLHttpRequest` 없음). 그래서

- 방문자마다 자기 기록만 보이고, 기기를 바꾸거나 브라우저 데이터를 지우면 사라집니다.
- 같은 링크를 열어도 운영자(건민 님)의 기록은 보이지 않습니다.
- `내 기록` 탭 하단에 "모든 기록과 제품함은 내 기기(브라우저)에만 저장되며 서버로 전송되지 않습니다." 안내가 있습니다.

## PRO 이용권 (진단 일부 · 제품함 · 내 기록 잠금)

| 구분 | 내용 |
| --- | --- |
| **무료** | 진단 질문 중 여드름·흔적 3가지(`up` 올라옴 · `torn` 터짐 · `scar` 자국·색소), `연고·성분표` 탭 |
| **PRO** | 나머지 14가지 고민 진단(자극·건조·민감 4, 가려움·열감 2, 모공·결·탄력 4, 두피·바디 4), `제품함`, `내 기록` |

- 무료 범위는 `data.js`의 `FLOW.steps.q1.groups[].pro`로 정합니다. `pro: true`인 묶음만 잠깁니다
  (현재 `acne`만 무료, `care`·`itch`·`pore`·`body`는 PRO).
- 잠긴 고민에는 `🔒 PRO` 배지가 붙고, 누르면 PRO 안내 + 코드 입력 화면이 열립니다.
  잠긴 결과나 고민으로 주소 해시(`#result=…`, `#q=…`)로 바로 들어와도 같은 잠금 화면으로 보냅니다.
- 코드를 열면 잠겨 있던 고민을 누른 경우 그 고민이 선택된 채 Q1로 돌아옵니다.
- 잠긴 탭에는 자물쇠 표시가 붙고, 누르면 PRO 안내 + 코드 입력 화면이 열립니다.
- 코드 확인은 `app.js`의 `PRO_HASHES`(SHA-256 해시 목록)와 비교합니다.
  **코드 원문은 이 저장소에 없습니다.** 원본은 `downloads/skin_guide_pro_codes.md`(저장소 밖)에만 있습니다.
- 입력 코드는 공백 제거 + 대문자 변환 뒤 해시합니다(`normCode`). `crypto.subtle.digest`를 쓰고,
  비보안 컨텍스트에서는 같은 결과를 내는 내장 SHA-256(`sha256Fallback`)으로 대체합니다.
- 해제 상태는 `localStorage`의 `sg_pro` 키에 저장됩니다(기기·브라우저별).
- 판매 페이지 주소가 생기면 `app.js`의 `PRO_BUY_URL`에 넣으세요. 비어 있으면 "판매 페이지 준비 중" 안내가 뜨고,
  문의 링크는 `PRO_CONTACT_URL`(현재 인스타그램 `@minune_living`)입니다.
- 코드를 추가·폐기하려면 새 해시를 `PRO_HASHES`에 넣거나 빼고 재배포하면 됩니다.

## 피부 상태별 세안제 가이드 (2026-12-07)

`연고·성분표` 탭 맨 위에 **피부 상태별 세안제 고르는 법** 아코디언 5종을 넣었습니다(무료 공개).
여드름·지성 / 건조·각질 / 민감·붉어짐 / 블랙헤드·모공·선크림 / 몸·두피 순으로, 상태마다
**추천 제형 · 도움 성분 · 피할 것 · 세안 팁** 네 줄을 보여 줍니다.
블랙헤드 카드에는 기존 클렌징 오일 링크, 몸·두피 카드에는 기존 샴푸 링크 2종을 연결했습니다(새 링크 발급 없음).
내용은 `data.js`의 `WASH` 배열 하나로 관리하고, 원본 `miniapps/skin-guide/`에도 같은 내용이 들어가 있습니다.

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
    **PRO 이용권 잠금(진단 14개 고민·제품함·내 기록) + 코드 해시 검증**
  - `styles.css` — `.privacy-note`, PRO 잠금 화면(`.lock`·`.pro-*`), Q1 잠금 배지(`.pick-row.locked`·`.pro-badge`·`.grp-pro`) 스타일 추가
  - `index.html` — 잠긴 탭(제품함·내 기록)에 자물쇠 표시 `<i class="tab-lock">` 추가
  - 나머지(`data.js`, 진단 로직, 쿠팡 파트너스 25종 링크, 공정위 대가성 고지 `SHOP_NOTE`)는 원본 그대로

## 로컬에서 확인

```bash
cd releases/skin-guide-web
python3 -m http.server 8080
# http://localhost:8080/
```

검수 기록(스크린샷·콘솔 로그)은 `work/skin-guide-web/checks/`에 있습니다.
