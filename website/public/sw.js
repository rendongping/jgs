const VERSION = 'jgs-v4';
const CORE_CACHE = `${VERSION}-core`;
const PAGE_CACHE = `${VERSION}-pages`;
const DATA_CACHE = `${VERSION}-data`;
const CORE_ASSETS = ['/', '/favicon.svg', '/manifest.json', '/icon-192.png', '/icon-512.png'];
const PAGE_LIMIT = 60;
const DATA_LIMIT = 30;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CORE_CACHE).then(cache => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith('jgs-') && ![CORE_CACHE, PAGE_CACHE, DATA_CACHE].includes(key))
        .map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

async function trimCache(cacheName, limit) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length > limit) await Promise.all(keys.slice(0, keys.length - limit).map(key => cache.delete(key)));
}

async function putInCache(cacheName, request, response, limit) {
  if (!response || response.status !== 200 || response.type !== 'basic') return;
  const cache = await caches.open(cacheName);
  await cache.put(request, response.clone());
  await trimCache(cacheName, limit);
}

async function networkFirst(event, cacheName, limit, fallbackUrl) {
  try {
    const response = await fetch(event.request);
    await putInCache(cacheName, event.request, response, limit);
    return response;
  } catch {
    const cached = await caches.match(event.request);
    return cached || (fallbackUrl ? caches.match(fallbackUrl) : Response.error());
  }
}

async function cacheFirst(event, cacheName, limit) {
  const cached = await caches.match(event.request);
  if (cached) return cached;
  return networkFirst(event, cacheName, limit);
}

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (self.location.hostname === 'localhost' || self.location.hostname === '127.0.0.1') return;
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(networkFirst(event, PAGE_CACHE, PAGE_LIMIT, '/'));
    return;
  }

  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(cacheFirst(event, PAGE_CACHE, PAGE_LIMIT));
    return;
  }

  if (url.pathname.startsWith('/knowledge-index/') || url.pathname.startsWith('/interview-questions/') || url.pathname.startsWith('/quizzes/')) {
    event.respondWith(networkFirst(event, DATA_CACHE, DATA_LIMIT));
    return;
  }

  event.respondWith(networkFirst(event, PAGE_CACHE, PAGE_LIMIT));
});
