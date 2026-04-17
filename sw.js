const CACHE_NAME = 'shadow-quest-mobile-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './game.js',
  './manifest.webmanifest',
  './icon.svg',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './assets/player-shadow.svg',
  './assets/bear-bard.svg',
  './assets/boss-monarch.svg',
  './assets/victory-crown.svg',
  './assets/altar-sigil.svg',
  './assets/pet-cat.svg',
  './assets/pet-dog.svg',
  './assets/pet-dragon.svg',
  './assets/pet-unicorn.svg',
  './assets/station-sequence.svg',
  './assets/station-lock.svg',
  './assets/station-memory.svg',
  './assets/station-circuit.svg',
  './assets/station-seer.svg',
  './assets/station-color.svg',
  './assets/station-cipher.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
