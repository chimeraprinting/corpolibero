// Corpo Libero, parte offline: il guscio dell'app va in cache all'installazione,
// cosi' si apre anche senza rete. Le chiamate a Google (accesso e database) non si toccano.
const CACHE = 'corpolibero-10';
const GUSCIO = ['./','index.html','style.css','app.js','firebase-config.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(GUSCIO.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
// Prima la rete (cosi' gli aggiornamenti arrivano subito), poi la cache se si e' offline.
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  const lib = u.origin === 'https://www.gstatic.com' && u.pathname.startsWith('/firebasejs/');
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !lib)) return;
  e.respondWith((async () => {
    try {
      const r = await fetch(e.request);
      if (r.ok) (await caches.open(CACHE)).put(e.request, r.clone());
      return r;
    } catch (err) {
      return (await caches.match(e.request)) || (await caches.match('index.html'));
    }
  })());
});
