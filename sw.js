// 앱 설치(공유 메뉴 등록)용 최소 서비스 워커: 페이지 이동만 그대로 통과시켜요
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request));
});
