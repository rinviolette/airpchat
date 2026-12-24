const CACHE_NAME = 'soulchat-cache-v3'; //增加匯入匯出git功能 匯出至本地json
const URLS_TO_CACHE = ['./', './index.html', './manifest.json'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = event.request.url;
  // 排除非 GET 請求與外部 API，避免 Service Worker 攔截導致 Failed to fetch
  if (
    event.request.method !== 'GET' ||
    url.includes('api.github.com') ||
    url.includes('gist.githubusercontent.com') ||
    url.includes('generativelanguage.googleapis.com')
  ) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});