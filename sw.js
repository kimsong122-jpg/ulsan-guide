/*
 * 김수용 매니저 고객 안내센터 — 서비스워커
 *
 * 목적은 하나예요. "홈 화면에 추가(PWA 설치)" 조건을 만족시키는 것.
 * 그래서 fetch 이벤트만 붙여 두고, 캐시는 전혀 하지 않습니다.
 * (응답을 가로채지 않으므로 모든 요청은 브라우저가 그대로 네트워크로 보내요.
 *  → 페이지를 고치면 고객 화면에도 바로 반영됩니다.)
 */

self.addEventListener('install', function (event) {
  // 새 워커가 준비되면 기존 워커를 기다리지 않고 바로 활성화
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  // 열려 있는 탭을 새 워커가 바로 제어하도록
  event.waitUntil(self.clients.claim());
});

// 네트워크 전용(network-only): respondWith를 쓰지 않아 캐싱이 없습니다.
self.addEventListener('fetch', function (event) {});
