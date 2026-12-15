const CACHE = 'daily-v6';
const ASSETS = [
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192-monodon.png',
  './icons/icon-512-monodon.png',
  './icons/icon-maskable-512-monodon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(ASSETS.map((url) => cache.add(url).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function matchAppShell(cache) {
  for (const url of ['./index.html', './', '/index.html', '/']) {
    const hit = await cache.match(url);
    if (hit) return hit;
  }
  return null;
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const isDocument = event.request.mode === 'navigate' || event.request.destination === 'document';
  if (isDocument) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await matchAppShell(cache);

      const network = fetch(event.request)
        .then(async (response) => {
          if (response && response.ok) {
            try { await cache.put('./index.html', response.clone()); } catch (e) {}
          }
          return response;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(network);
        return cached;
      }

      const response = await network;
      if (response) return response;

      return new Response('Офлайн. Откройте приложение один раз с интернетом.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE);
        cache.put(event.request, response.clone());
      }
      return response;
    } catch (e) {
      return new Response('', { status: 504 });
    }
  })());
});
