// Cache only the game assets. Other requests always use the network.
const PREFIX = 'beacon-run-' + encodeURIComponent(self.registration.scope) + '-';
const CACHE = PREFIX + 'v3';
const FILES = [
  './beacon-run-practice-game.html',
  './beacon-run-hero.svg',
  './beacon-run-manifest.json',
  './beacon-run-icon.svg',
  './beacon-run-icon-192.png',
  './beacon-run-icon-512.png'
];
const ASSETS = new Set(FILES.map(file => new URL(file, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !ASSETS.has(event.request.url)) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    try {
      const response = await fetch(event.request);
      if (response.ok) await cache.put(event.request, response.clone());
      return response;
    } catch (error) {
      const saved = await cache.match(event.request);
      if (saved) return saved;
      throw error;
    }
  }));
});
