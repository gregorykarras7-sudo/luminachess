// LuminaChess / Chess Pilot v2 service worker
// Cache-first for same-origin GETs; opportunistic runtime caching for CDN
// assets (Tailwind, fonts). Bump CACHE_VERSION when shipping updates.
const CACHE_VERSION = 'luminachess-v1';
const PRECACHE = [
  './index.html',
  './chess-pilot-v2.html',
  './manifest.webmanifest',
  './manifest-pilot.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;

  event.respondWith(
    caches.match(request, { ignoreSearch: sameOrigin }).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          // Cache good same-origin responses and opaque/ok cross-origin
          // (CDN) responses so the app works offline after first load.
          if (response && (response.ok || response.type === 'opaque')) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      // Cache-first: serve cached immediately, refresh in background.
      // Navigations fall back to the cached page when offline.
      if (cached) return cached;
      return network.then((response) => {
        if (response) return response;
        if (request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return response;
      });
    })
  );
});
