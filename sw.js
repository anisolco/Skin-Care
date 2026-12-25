/* ANISOL SKIN GUIDE 웹앱 서비스 워커 — 배포 버전 20261225d 최종 (2026-12-25: 제휴 링크 5종 전환 — 쿠팡 파트너스 4종(사용자 발급)·세타필 젠틀 스킨 클렌저 473ml 올리브영 oy.run 재사용, 아누아 어성초 77 토너 비교 카드에 쿠팡 altUrl 추가 / 결과 화면 원래 펼친 디자인 복원·'이 순서 저장'·'오늘 바를 순서' 유지) — 앱 설치·스토어 패키징에 필요한 최소 통과(fetch) 워커.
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
