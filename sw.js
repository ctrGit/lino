/* Guarda la app en el teléfono para que abra al instante y funcione sin conexión.
   Cambia VERSION cuando publiques una actualización. */
const VERSION = "armario-v9";
const FILES = ["./", "index.html", "styles.css", "app.js", "manifest.webmanifest",
  "icons/percha-granate-180.png", "icons/percha-granate-192.png", "icons/percha-granate-512.png",
  "fonts/poppins-400.woff2", "fonts/poppins-500.woff2", "fonts/poppins-600.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async (c) => {
    const cached = await c.match(req, { ignoreSearch: true }) || (req.mode === "navigate" ? await c.match("index.html") : null);
    const net = fetch(req).then((r) => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    return cached || (await net) || new Response("Sin conexión", { status: 503 });
  }));
});
