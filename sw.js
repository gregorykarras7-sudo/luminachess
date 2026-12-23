// LuminaChess / Chess Pilot v2 service worker
// Network-first for HTML pages (updates land on reopen), cache-first for
// static assets (icons, manifests, CDN). Bump CACHE_VERSION on updates.
const CACHE_VERSION = 'luminachess-v1.4.10';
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
        keys.filter((key) => key !== CACHE_VERSION && key !== 'luminachess-notify-v1').map((key) => caches.delete(key))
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

// ==================== DAILY PUZZLE NOTIFICATIONS ====================
// Honest limits: no push server exists for this static PWA, so true
// scheduled push while the app is closed for days is not possible yet.
// Periodic Background Sync (installed PWA, Android Chrome) wakes this
// worker roughly daily when the user has opted in; the page also checks
// on open. A push server is the future upgrade for guaranteed delivery.
const NOTIFY_CACHE = 'luminachess-notify-v1';

function dailyTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}
async function readNotifyMeta() {
  try {
    const cache = await caches.open(NOTIFY_CACHE);
    const res = await cache.match('./daily-puzzle-meta.json');
    return res ? await res.json() : {};
  } catch (_) { return {}; }
}
async function writeNotifyMeta(meta) {
  try {
    const cache = await caches.open(NOTIFY_CACHE);
    await cache.put('./daily-puzzle-meta.json', new Response(JSON.stringify(meta), {
      headers: { 'Content-Type': 'application/json' }
    }));
  } catch (_) {}
}
// The worker cannot read localStorage, so it recomputes today's puzzle
// from the cached page using the same date hash as the app.
async function todaysPuzzle() {
  try {
    const cached = await caches.match('./index.html', { ignoreSearch: true });
    if (!cached) return null;
    const text = await cached.text();
    const match = text.match(/const PUZZLES = (\[[\s\S]*?\]);/);
    if (!match) return null;
    const puzzles = JSON.parse(match[1]);
    const key = dailyTodayKey();
    let hash = 0;
    for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    return puzzles[hash % puzzles.length];
  } catch (_) { return null; }
}
async function showDailyPuzzleNotification() {
  const meta = await readNotifyMeta();
  const today = dailyTodayKey();
  if (meta.lastNotified === today) return false; // once per day
  if (meta.date === today && meta.solved) return false; // already solved
  const puzzle = await todaysPuzzle();
  const streak = meta.date === today ? (meta.streak || 0) : 0;
  await self.registration.showNotification('♟️ Your daily puzzle is ready', {
    body: puzzle
      ? `Mate in ${puzzle.mateIn} — ${puzzle.pattern} pattern.` +
        (streak > 0 ? ` Keep your ${streak}-day streak alive!` : ' Find the mate!')
      : 'A new mate puzzle is waiting. Find the mate!',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag: 'luminachess-daily',
    data: { url: meta.page || './index.html#daily-puzzle' }
  });
  meta.lastNotified = today;
  await writeNotifyMeta(meta);
  return true;
}
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'daily-puzzle') {
    event.waitUntil(showDailyPuzzleNotification());
  }
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) ||
    './index.html#daily-puzzle';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if (client.url.includes('luminachess') || client.url.startsWith(self.location.origin)) {
          client.postMessage({ type: 'open-daily-puzzle' });
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});
