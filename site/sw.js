/* Keeps a copy so the dashboard opens with no signal. Uses the newest version when online. */
const CACHE = "truck-dash-2";
const FILES = ["./", "index.html", "manifest.webmanifest", "b612.woff2", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    net.catch(() => {});
    const slow = new Promise(r => setTimeout(r, 2500));
    try { const r = await Promise.race([net, slow]); if (r) return r; } catch {}
    return (await cache.match(e.request, { ignoreSearch: true })) || net;
  })());
});
