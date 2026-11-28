const CACHE = 'nada-store-v31';
const CORE = [
  './index.html',
  './manifest.webmanifest',
  './search-worker.js',
  './aliases.js',
  './img/logo.jpg',
  './img/cat-skincare.png',
  './img/cat-vitamins.png',
  './img/cat-baby.png',
  './img/cat-personal.png',
  './img/cat-slim.png',
  './img/icon-192.png',
  './img/icon-512.png',
  './img/apple-touch-icon.png',
  './img/bg.jpg',
  './fonts/Tajawal-Regular.ttf',
  './fonts/Tajawal-Medium.ttf',
  './fonts/Tajawal-Bold.ttf'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // network-first for everything: updates reach users immediately, cache is offline fallback only
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
