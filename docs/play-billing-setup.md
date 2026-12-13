# Google Play 인앱결제 연결 가이드 — ANISOL SKIN GUIDE (`isg_pro_90d`)

앱 코드는 이미 **플레이 스토어에서 설치한 앱(TWA)에서만** 결제 버튼이 나타나도록 붙어 있습니다.
일반 웹 브라우저(https://anisolco.github.io/Skin-Care/)에서는 지금처럼 구글 폼으로 코드를 사고
코드를 등록하는 흐름 그대로입니다. 이 문서는 **Play Console에서 남은 작업**을 순서대로 정리한 것입니다.

- 상품 ID: **`isg_pro_90d`** · 소모성(consumable) · 90일 이용권
- 결제 방식: Digital Goods API(`getDigitalGoodsService`) + PaymentRequest API
- 결제가 끝나면 앱이 기기에 90일 이용권을 먼저 주고, 그다음 `consume()`으로 상품을 소모 처리합니다
- 저장 위치: 기존 코드 등록과 같은 `localStorage['sg_pro']` (새 키 없음)

---

## 0. 지금 상태

| 항목 | 상태 |
| --- | --- |
| 웹앱 코드 (감지·결제·지급·consume·환불 안내) | 완료 · 배포됨 |
| 일반 브라우저 화면 | 이전과 동일 (Play 버튼 없음 · 구글 폼 링크 그대로) |
| Play Console 계정 · 결제 프로필 | **아직 없음 — 여기서부터 시작** |
| 인앱 상품 `isg_pro_90d` 생성 | **해야 함** |
| TWA(AAB) 업로드 · 테스트 트랙 | **해야 함** |
| 실결제 테스트 | 위 작업 뒤 라이선스 테스터로 확인 |

---

## 1. 준비물

1. **Google Play Console 개발자 계정** — https://play.google.com/console
   - 개인 계정은 가입비 25달러(1회)와 신원 확인이 필요합니다.
   - 개인 개발자 계정은 프로덕션 출시 전 12명 테스터 14일 조건이 있습니다. 처음엔 **내부 테스트**(최대 100명)로 결제만 확인하세요.
2. **결제 프로필(판매자 계정)** — Play Console › 설정 › 결제 프로필. 이게 없으면 인앱 상품 가격을 저장할 수 없습니다.
3. **앱 등록** — TWA로 만든 AAB.
   - `applicationId` 예: `io.github.anisolco.skinguide`
   - `startUrl`: `https://anisolco.github.io/Skin-Care/`
   - Digital Asset Links(`assetlinks.json`)를 `https://anisolco.github.io/.well-known/assetlinks.json`에 올려야 TWA로 인정됩니다.
4. **개인정보처리방침 URL** — 앱 안 `개인정보 처리방침` 시트 내용을 페이지로도 올려 Play Console 앱 콘텐츠에 입력합니다.
   - 참고: 이 앱은 기록을 서버로 보내지 않고 방문자 브라우저에만 저장합니다. 그 사실을 그대로 적으면 됩니다.

---

## 2. Play Console에서 할 일 (순서대로)

### 2-1. 앱 만들기
Play Console › **앱 만들기** → 앱 이름 `ANISOL SKIN GUIDE`, 기본 언어 `한국어`, 앱/게임 `앱`, 무료.
패키지 이름은 AAB를 올릴 때 정해집니다.

### 2-2. 결제 프로필 연결
Play Console › **설정 › 결제 프로필** → 만들기 → 판매자 유형·이름·주소·세금 정보·정산 계좌 입력 → **앱에 연결**.
> 승인 대기 중에는 상품 가격 저장이 막힙니다.

### 2-3. 인앱 상품 만들기
Play Console › 해당 앱 › **수익 창출 › 제품 › 인앱 상품** → **상품 만들기**

| 항목 | 넣을 값 |
| --- | --- |
| 상품 ID | **`isg_pro_90d`** (만든 뒤 **변경 불가**) |
| 이름 | `ANISOL SKIN GUIDE PRO 90일 이용권` (최대 55자) |
| 설명 | `심화 피부 고민 질문 58가지와 내 제품함, 90일 기록 달력을 90일 동안 이용합니다.` |
| 가격 | **₩12,900** (2026-12-11 가격 변경 — 웹 구글 폼 판매가와 같게) · 미국 등 해외는 **US$9.99** |
| 상태 | **활성** |

> **소모성 상품**: Play Console에 "소모성" 체크박스는 없습니다. 앱이 `consume()`을 호출하는지로 결정됩니다.
> 이 앱은 결제 직후 `consume()`을 호출하므로 90일 뒤 같은 상품을 다시 살 수 있습니다. `consume()`을 빼지 마세요.
>
> **가격 주의**: 앱은 Play Console 가격을 그대로 표시합니다. 웹 판매가가 3개월 12,900원(영어 US$9.99)이므로,
> Play Console 인앱 상품 가격도 **한국 ₩12,900 · 미국 $9.99**로 맞춰 주세요(국가별 가격 지정). 가격을 바꾸면 기존 구매자에게는 영향이 없고 새 구매부터 적용됩니다.
> 영어 화면은 잠금 카드에 `$9.99`를 적어 두고, Play 결제 버튼을 누르면 Play Console이 정한 현지 통화 가격이 표시됩니다.

### 2-4. 앱 버전 올리기
TWA AAB를 **내부 테스트** 트랙에 업로드 → 검토 후 출시(심사 없이 몇 분).

### 2-5. 테스터 · 라이선스 테스터 등록
- 내부 테스트 › 테스터 › 이메일 목록에 테스트 Google 계정 추가
- 설정 › **라이선스 테스트**에 같은 계정 추가 → 실제 결제 없이 테스트 결제
- 테스터 계정으로 참여 링크를 열어 앱 설치

### 2-6. 테스트 결제
1. 앱 실행 → `제품함` 탭(잠금 화면) → `Google Play로 결제` 버튼
2. 결제 시트 → 테스트 카드로 결제
3. 결제 후 `PRO 이용 중 (남은 기간: D-90)` 배너, `localStorage['sg_pro']`에 `{m:'term', a, e, s:'play', c:true}` 저장
4. 재구매 확인: `localStorage.removeItem('sg_pro')` 후 새로고침 → 잠금 화면 → 다시 결제

**디버그 결제(선택)**: `chrome://flags/#enable-debug-for-store-billing` → Enabled → Chrome 재시작.
(TWA/WebView에는 이 플래그가 없으니 TWA 테스트는 라이선스 테스터로 하세요.)

### 2-7. 프로덕션 출시 전
앱 콘텐츠(개인정보처리방침·광고·콘텐츠 등급·데이터 보안), 스토어 등록정보, 프로덕션 트랙 출시.

---

## 3. 앱이 하는 일 (코드 요약)

`releases/skin-guide-web/app.js` 의 `Google Play 인앱결제` 절:

1. 부팅 시 `'getDigitalGoodsService' in window` 확인 → `await getDigitalGoodsService('https://play.google.com/billing')`
   - 없거나 실패하면 `supported = false` 로 두고 **화면을 전혀 바꾸지 않습니다**(기존 구글 폼 흐름 유지).
2. 성공하면 `service.getDetails(['isg_pro_90d'])` 로 가격을 읽어 `Intl.NumberFormat('ko-KR', {style:'currency'})` 로 표시.
   - 실패하면 **가격 없이 버튼만** 표시.
3. 버튼 클릭 →
   ```js
   new PaymentRequest(
     [{ supportedMethods: 'https://play.google.com/billing', data: { sku: 'isg_pro_90d' } }],
     { total: { label: 'Total', amount: { currency: 'KRW', value: '0' } } }
   ).show()
   ```
4. 성공 응답 → **먼저** `sg_pro` 에 90일 지급(`e = max(기존 만료시각, 지금+90일)`)
   → 그다음 `service.consume(response.details.purchaseToken)` → `response.complete('success')`
5. `consume` 이 실패해도 이용권은 회수하지 않고 `c:false`, `ce`(실패 시각·사유), 토큰 앞 12자(`t`)를 남깁니다.
6. 결제가 끝나면 기존 코드 등록과 **같은 마무리 함수**(`applyUnlocked`)를 타서, 잠겨 있던 고민을 눌러 들어온
   경우 그 고민이 선택된 채 Q1로 돌아갑니다.

---

## 4. 자주 막히는 지점

| 증상 | 원인 · 해결 |
| --- | --- |
| 잠금 화면에 `Google Play로 결제` 가 안 보인다 | ① 브라우저로 열었다(정상) ② Play에서 설치한 앱이 아니다 ③ `getDigitalGoodsService` 거부(콘솔 `[play-billing]` 경고 확인) |
| `getDetails` 가 빈 배열 | 상품 ID 오타(`isg_pro_90d`), 상품 비활성, 앱 버전 미배포, 결제 프로필 미승인 |
| 결제했는데 다시 살 수 있다 / 또 결제된다 | `consume()` 실패. `sg_pro.c=false`·`ce` 확인, Play Console › 주문 관리 확인 |
| 가격이 안 나온다 | `getDetails` 실패. 버튼은 정상 동작. 상품 활성·배포 상태 확인 |
| 테스트 결제가 실제로 청구된다 | 라이선스 테스터에 계정이 없음 → 설정 › 라이선스 테스트에 추가 |
| 예전 화면이 보인다 | 이 앱은 서비스 워커가 없고 `index.html`의 `?v=20261209d` 쿼리로 캐시를 끊습니다. 그래도 남으면 브라우저 데이터 삭제 |
| 주소창이 그대로다(TWA 아님) | `assetlinks.json` 누락/오타 확인 |
| `/en/` 영어 페이지 | 2026-12-09 한·영 통합으로 `/?lang=en` 이동 안내만 남김 (결제는 두 언어 같은 `isg_pro_90d`) |

---

## 5. 환불

- 결제·환불은 **Google Play**가 처리합니다. 결제 버튼 아래에
  "결제는 Google Play를 통해 처리되며, 환불은 Google Play 고객센터에서 요청할 수 있습니다" 안내가 있습니다.
- 서버가 없어 환불을 자동 감지하지 못합니다(기기에 준 이용권은 남습니다). Play Console › 주문 관리에서 확인하세요.
- 기존 코드 판매(구글 폼)의 환불 기준은 앱 안 `이용약관·환불정책` 그대로입니다.

---

## 6. 검증

```bash
# 두 앱의 Play 결제(모의) 검증 — 74개 항목
python3 "handoffs/🔐-인앱결제-플레이-빌링-연동-모듈-준비/verify/play_billing_check.py"

# 일반 브라우저 화면이 이전과 같은지(픽셀 비교) 스크린샷
python3 "handoffs/🔐-인앱결제-플레이-빌링-연동-모듈-준비/verify/shots.py" /workspace/releases/skin-guide-web after-sg
```

- `SG.pro.play.state()` — 감지·가격 상태 확인(검증용)
- `SG.pro.play.grant(token)` — 90일 지급만 실행(검증용, 화면에서 쓰지 않음)

---

## 7. 되돌리기

- 결제 버튼을 급히 없애려면 `app.js` 의 `playReady()` 를 `return false` 로 바꿔 배포하면 됩니다.
- 상품을 내리려면 Play Console › 인앱 상품 › `isg_pro_90d` › **비활성화**.
