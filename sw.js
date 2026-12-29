// LuminaChess / Chess Pilot v2 service worker
// Network-first for HTML pages (updates land on reopen), cache-first for
// static assets (icons, manifests, CDN). Bump CACHE_VERSION on updates.
const CACHE_VERSION = 'luminachess-v2.8.5';
const PRECACHE = [
  './index.html',
  './chess-pilot-v2.html',
  './manifest.webmanifest',
  './manifest-pilot.webmanifest',
  './icon-192.png',
  './icon-512.png', './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' }))))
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
  if (!sameOrigin) return; // relays/CDN go straight to network
  const isHTML = request.mode === 'navigate' ||
    (sameOrigin && (url.pathname.endsWith('.html') || url.pathname.endsWith('/')));

  const cachePut = (response) => {
    if (response && (response.ok || response.type === 'opaque')) {
      const copy = response.clone();
      caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
    }
    return response;
  };

  if (isHTML) {
    // Network-first for pages: updates show up on reopen instead of a
    // stale cached HTML. Fall back to cache only when offline.
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then(cachePut)
        .catch(() => caches.match(request, { ignoreSearch: true })
          .then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first for static assets (icons, manifests, CDN), refreshed
  // in the background.
  event.respondWith(
    caches.match(request, { ignoreSearch: sameOrigin }).then((cached) => {
      const network = fetch(request).then(cachePut).catch(() => cached);
      return cached || network;
    })
  );
});
