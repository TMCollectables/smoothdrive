// SmoothDrive service worker.
// Keeps the app pinned to the version the user installed. A new release is
// downloaded in the background but only served after the user taps "Update now".
// Makes no requests outside this site.
const VERSION = '1.4';
const PREFIX = 'smoothdrive-';
const META = 'smoothdrive-meta';
const FILES = ['./', 'index.html', 'manifest.json', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

async function getCurrent() { const m = await caches.open(META); const r = await m.match('current'); return r ? r.text() : null; }
async function setCurrent(v) { const m = await caches.open(META); await m.put('current', new Response(v)); }

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(PREFIX + VERSION);
    await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
    if (!(await getCurrent())) await setCurrent(VERSION);   // first install only
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const cur = await getCurrent();
    const keep = new Set([META, PREFIX + cur, PREFIX + VERSION]);
    for (const k of await caches.keys()) if (!keep.has(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.endsWith('/version.json')) return;   // always ask the network
  e.respondWith((async () => {
    const cur = (await getCurrent()) || VERSION;
    const c = await caches.open(PREFIX + cur);
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(e.request); }
    catch (err) { return (await c.match('index.html')) || Response.error(); }
  })());
});

self.addEventListener('message', e => {
  const port = e.ports[0];
  (async () => {
    if (e.data === 'apply') {
      const ready = await (await caches.open(PREFIX + VERSION)).match('index.html');
      if (ready) { await setCurrent(VERSION); for (const k of await caches.keys()) if (k !== META && k !== PREFIX + VERSION) await caches.delete(k); }
      port && port.postMessage({ ok: !!ready, current: await getCurrent() });
    } else {
      port && port.postMessage({ current: await getCurrent(), available: VERSION });
    }
  })();
});
