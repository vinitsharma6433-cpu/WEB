/* Service worker: app ko install-able banata hai aur net jaane par bhi page khol deta hai.
   HTML hamesha pehle network se (taaki naya version turant aaye), baaki files cache se. */
const CACHE = 'guruji-v1';
const CORE = ['./', 'guru.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;               // Google Maps, WhatsApp, fonts: browser khud sambhale
  if (req.mode === 'navigate') {                            // page: network-first
    e.respondWith(fetch(req).then((res) => {
      const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./', copy)); return res;
    }).catch(() => caches.match('./')));
    return;
  }
  if (url.search.includes('check=')) return;                // auto-update check: hamesha network
  e.respondWith(caches.match(req).then((hit) => {           // files: cache-first, peeche se refresh
    const net = fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; });
    return hit || net;
  }));
});
