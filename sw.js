'use strict';
const CACHE = 'dopamin-simulatoru-v4';
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./og-image.png",
  "./assets/img/kapak-levha.jpg",
  "./karsilastir.html",
  "./css/style.css?v=12",
  "./css/atlas-tr.css?v=1",
  "./css/karsilastir.css?v=3",
  "./js/util.js?v=9",
  "./i18n/tr.js?v=9",
  "./js/i18n.js?v=9",
  "./js/model.js?v=9",
  "./js/render.js?v=9",
  "./js/figures.js?v=9",
  "./js/uyarlama.js?v=12",
  "./js/ui.js?v=10",
  "./js/atlas-tr.js?v=1",
  "./js/main.js?v=9",
  "./js/okuma-ek.js?v=2",
  "./js/karsilastir.js?v=3",
  "./telif-koruma.js"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(CORE.map(u => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(resp => {
        if (resp && resp.ok && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE).then(c => c.put(event.request, copy)).catch(() => {});
        }
        return resp;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: false })
          .then(hit => hit || caches.match(event.request, { ignoreSearch: true }))
          .then(cached => {
            if (cached) return cached;
            if (event.request.mode === 'navigate') {
              return caches.match('./index.html').then(idx => idx || Response.error());
            }
            return Response.error();
          })
      )
  );
});
