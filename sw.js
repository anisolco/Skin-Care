/* ANISOL SKIN GUIDE 웹앱 서비스 워커 — 배포 버전 20270102i 최종 (2027-01-02: 컬러 테마 3종 정리 — ① 핑크 픽셀(pink, 예전 빈티지 핑크 픽셀 복원) ② 에디토리얼 키치(kitsch, 기본) ③ 골드 쉬머 글라스(shimmer, 신규) — cream·sage·dark 제거 · 2027-01-02 v2: 골드 쉬머 글라스 B안 광채·대비 강화(배경 컬럼 정렬·유리 림·에스프레소/버건디 포인트) · 2027-01-02 v3: 골드 쉬머 제품 비교 가독성 4가지(안내문·고지 대비+프로스트 박스, 공개 함량 두 줄 정리, 10ml당 골드 칩·쿠팡 보기 버튼, 십자 반짝임 여백으로 이동) · 2027-01-02 v4: 핑크 픽셀·에디토리얼 키치에도 제품 비교 가독성 4가지 반영(테마별 색감의 안내문·고지 대비+하단 카드 박스, 공개 함량 두 줄, 10ml당 칩·쿠팡 보기 전체 폭 버튼) · ?v= 캐시 갱신) — 앱 설치·스토어 패키징에 필요한 최소 통과(fetch) 워커.
   내용을 캐시하지 않고 그대로 네트워크로 넘긴다(항상 최신 성분 데이터를 보여 주기 위해).
   오프라인일 때만 짧은 안내 화면을 돌려준다. */
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== location.origin) return;

  event.respondWith(
    fetch(req).catch(() =>
      req.mode === 'navigate'
        ? new Response(
            '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
            '<title>ANISOL SKIN GUIDE</title>' +
            '<div style="font:16px/1.6 system-ui,sans-serif;padding:28px;color:#2A211F;background:#FBF6EB">' +
            '<h1 style="font-size:19px">인터넷 연결을 확인해 주세요</h1>' +
            '<p>ANISOL SKIN GUIDE는 성분·제품 정보를 항상 최신으로 불러옵니다. 연결된 뒤 다시 열어 주세요.</p>' +
            '</div>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          )
        : Response.error()
    )
  );
});
