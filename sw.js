/**
 * LexiChron Service Worker
 * - 100% Subdirectory-kompatibel (z. B. GitHub Pages unter /LexiChron/ oder tiefere Unterordner)
 * - Cache-First-Strategie mit HTTP-Cache-Busting ({ cache: 'reload' }) bei Neuinstallation
 * - Unterstützt kontrollierte In-App-Updates im Standalone-PWA-Modus (SKIP_WAITING)
 */
const APP_VERSION = '0.1.0';
const BUILD_ID = 'local'; // Wird bei GitHub-Pages-Deploy automatisch mit dem Commit-SHA versehen
const CACHE_NAME = `lexichron-${APP_VERSION}-${BUILD_ID}`;

const RELATIVE_APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.ico',
  './icons/favicon.svg',
  './icons/favicon-32.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

function resolveScopeUrls() {
  const base = self.registration.scope;
  return RELATIVE_APP_SHELL.map((rel) => new URL(rel, base).href);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const urls = resolveScopeUrls();
      // { cache: 'reload' } umgeht den Browser-HTTP-Cache, damit neue Releases garantiert frisch geladen werden
      await Promise.all(
        urls.map((url) => cache.add(new Request(url, { cache: 'reload' })))
      );

      // Beim allerersten Installieren (noch kein kontrolliertes Fenster offen) sofort aktivieren;
      // bei laufender App im "waiting"-Zustand bleiben, damit das Update-Banner angezeigt wird.
      const controlled = await self.clients.matchAll({ type: 'window', includeUncontrolled: false });
      if (controlled.length === 0) {
        await self.skipWaiting();
      }
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('lexichron-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const scopeUrl = self.registration.scope;
  if (!request.url.startsWith(scopeUrl)) return;

  // Niemals sw.js selbst aus dem Cache beantworten, damit Update-Checks immer den Server erreichen
  const reqUrl = new URL(request.url);
  if (reqUrl.pathname.endsWith('/sw.js')) return;

  event.respondWith(
    (async () => {
      const cachedResponse = await caches.match(request, { ignoreSearch: true });
      if (cachedResponse) {
        return cachedResponse;
      }

      try {
        const networkResponse = await fetch(request);
        if (networkResponse && networkResponse.ok && networkResponse.type === 'basic') {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, networkResponse.clone());
        }
        return networkResponse;
      } catch {
        if (request.mode === 'navigate') {
          const fallbackIndex = await caches.match(new URL('./index.html', scopeUrl).href);
          if (fallbackIndex) return fallbackIndex;
        }
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      }
    })()
  );
});
