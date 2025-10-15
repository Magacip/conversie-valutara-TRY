
const CACHE = 'pwa-try-1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (ASSETS.includes(url.pathname.replace(self.registration.scope, './'))) {
    e.respondWith(caches.match(e.request));
    return;
  }
  // Network-first for API, fallback to cache if any
  e.respondWith(
    fetch(e.request).then(resp => {
      return resp;
    }).catch(() => caches.match(e.request))
  );
});
