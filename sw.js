/* ANISOL SKIN GUIDE 웹앱 서비스 워커 — 배포 버전 20261224b 최종 (2026-12-24: 상처 상태 배지 문구 '상처 아뭄 직후'로 변경 · 이너뷰티 4트랙 근거·주의 문구 정리, 임신 준비·임신 중 고용량 비타민A 주의 추가, iHerb 제휴 신규 4종(CollagenUP 206g·Gold C 1,000mg·Sunflower Vitamin E 400IU·Sports Research Omega-3 Triple Strength) 연결 — 제휴 상품 27개) — 앱 설치·스토어 패키징에 필요한 최소 통과(fetch) 워커.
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
            '<title>ISOL SKIN GUIDE</title>' +
            '<div style="font:16px/1.6 system-ui,sans-serif;padding:28px;color:#2b2b2b;background:#F7F5F1">' +
            '<h1 style="font-size:19px">인터넷 연결을 확인해 주세요</h1>' +
            '<p>ISOL SKIN GUIDE는 성분·제품 정보를 항상 최신으로 불러옵니다. 연결된 뒤 다시 열어 주세요.</p>' +
            '</div>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          )
        : Response.error()
    )
  );
});
