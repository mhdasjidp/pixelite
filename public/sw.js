const CACHE_NAME = 'pixelstudio-offline-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './version.json',
  './fonts/fonts.css',
  './fonts/anek_malayalam.ttf',
  './fonts/noto_sans_malayalam.ttf',
  './fonts/manjari.ttf',
  './fonts/gayathri.ttf',
  './fonts/noto_serif_malayalam.ttf',
  './fonts/chilanka.ttf',
  './fonts/cairo.ttf',
  './fonts/amiri.ttf',
  './fonts/reem_kufi.ttf',
  './fonts/aref_ruqaa.ttf',
  './fonts/montserrat.ttf',
  './fonts/inter.ttf',
  './fonts/roboto.ttf',
  './fonts/oswald.ttf',
  './fonts/bebas_neue.ttf',
  './fonts/anton.ttf',
  './fonts/bangers.ttf',
  './fonts/playfair_display.ttf',
  './fonts/pacifico.ttf',
  './fonts/lobster.ttf',
  './fonts/dancing_script.ttf',
  './fonts/jetbrains_mono.ttf',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of PRECACHE_URLS) {
        try {
          await cache.add(url);
        } catch {
          // Ignore individual optional asset failure during install
        }
      }
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Always bypass cache for version.json update checks
  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('version.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }

  // Cache-First strategy for all app shell, built assets, and fonts
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(req).then((networkResponse) => {
        if (
          networkResponse &&
          networkResponse.status === 200 &&
          url.origin === self.location.origin
        ) {
          const cloned = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(req, cloned);
          });
        }
        return networkResponse;
      });
    })
  );
});
