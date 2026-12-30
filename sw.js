// LuminaChess / Chess Pilot v2 service worker
// Network-first for HTML pages (updates land on reopen), cache-first for
// static assets (icons, manifests, CDN). Bump CACHE_VERSION on updates.
const CACHE_VERSION = 'luminachess-v3.2.9';
const DAILY_NOTIFY_CACHE = 'luminachess-notify-v2';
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
        keys.filter((key) => key !== CACHE_VERSION && key !== DAILY_NOTIFY_CACHE).map((key) => caches.delete(key))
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

// ---- Daily puzzle alert (opt-in only, one per day max) ----
// Registered by the page only after the player taps the toggle ON.
// This handler shows at most one alert per calendar day, never while
// the app is open, and the fixed tag means alerts replace, not stack.
function dailyNotifyDateKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
async function maybeDailyPuzzleAlert() {
  const cache = await caches.open(DAILY_NOTIFY_CACHE);
  const stateUrl = new URL('./daily-notify-state.json', self.registration.scope).href;
  const res = await cache.match(stateUrl);
  if (!res) return;
  let state;
  try { state = await res.json(); } catch (_) { return; }
  if (!state || !state.enabled) return;
  const today = dailyNotifyDateKey();
  if (state.lastNotified === today) return;
  const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  if (windows.some((c) => c.visibilityState === 'visible')) return; // already in the app
  await self.registration.showNotification('♟️ Daily puzzle', {
    body: 'Your LuminaChess daily puzzle is ready.',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag: 'luminachess-daily-puzzle',
    renotify: false,
    data: { url: './index.html#daily-puzzle' }
  });
  state.lastNotified = today;
  await cache.put(stateUrl, new Response(JSON.stringify(state),
    { headers: { 'Content-Type': 'application/json' } }));
}
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'daily-puzzle') event.waitUntil(maybeDailyPuzzleAlert());
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || './index.html#daily-puzzle',
    self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
      for (const client of windows) {
        if ('focus' in client) {
          if ('navigate' in client) client.navigate(target).catch(() => {});
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});
