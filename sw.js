// Makan Radar service worker: makes the app installable and work offline.
// Bump VERSION whenever you change any file so phones pick up the update.
const PREFIX = 'mrb-';
const VERSION = 'mrb-v4';
const CORE = [
  './',
  './index.html',
  './app.html',
  './xmas.js',
  './icons/qr.png',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/vinnythehow-build.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && !k.startsWith(VERSION)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: cache-first, so the fonts still show offline.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(VERSION + '-fonts').then(async c => {
        const hit = await c.match(req);
        if (hit) return hit;
        try { const res = await fetch(req); c.put(req, res.clone()); return res; }
        catch (err) { return new Response('', { status: 504 }); }
      })
    );
    return;
  }

  if (url.origin !== location.origin) return;

  // Pages: network first (to get updates), fall back to the cached copy offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then(hit => hit || caches.match(url.pathname.endsWith('app.html') ? './app.html' : './index.html')))
    );
    return;
  }

  // Everything else from this site: cache first.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
