// YH Portal service worker — makes the portal installable ("Add to Home Screen").
// It only stores the portal's own page and icons so the app opens quickly.
// It never stores data from Supabase, Google Drive or any other site.
// To force every phone to fetch a fresh copy after an update, change the version below.
const CACHE = 'yh-portal-v1';
const SHELL = ['./index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png']; //////////////////////////////////////

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;   // leave Supabase/Google alone
  if (req.mode === 'navigate') {
    // the page itself: always try the network first so updates show at once; use the saved copy only when offline
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))); ////////////////////////////////////////////////////////////////
    return;
  }
  // icons, logo and other files of this site: saved copy first, refreshed in the background
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
