const CACHE = "abslopix-v11";
/* Precache core only: tools.min.js is runtime-cached by the fetch handler
   after the first tool visit, so homepage/blog installs stay light. */
const CORE = ["/", "/app.min.css", "/core.min.js", "/manifest.webmanifest",
  "/assets/icon-192.png", "/assets/icon-512.png", "/assets/og-image.png",
  "/assets/fonts/inter-latin-wght-normal.woff2"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
      if (res.ok && res.type === "basic") {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match("/")))
  );
});
