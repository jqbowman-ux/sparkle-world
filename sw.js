// Offline support: everything is cached on first visit, so the game works with Wi-Fi off.
// Updates: the cached copy opens instantly and a fresh copy downloads in the background for next launch.
// The voice pack (voice.mp3?v=...) is versioned, so it downloads once and is only replaced when the version changes.
const CACHE = 'elowyn-v4';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'elowyn-voice').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function voice(req) {
  const cache = await caches.open('elowyn-voice');
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) {
    await cache.put(req, res.clone());
    for (const old of await cache.keys()) if (old.url !== req.url) cache.delete(old);
  }
  return res;
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (/\/voice(\/pack\.bin|\.mp3)$/.test(url.pathname)) { e.respondWith(voice(e.request)); return; }
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const hit = await cache.match(e.request, { ignoreSearch: true });
      const fresh = fetch(e.request)
        .then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; })
        .catch(() => null);
      return hit || (await fresh) || cache.match('./index.html');
    })
  );
});
