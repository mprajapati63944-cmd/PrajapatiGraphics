// Service worker for Prajapati Graphics.
// Pages, CSS and JS: network first (so new GitHub changes show up), cached copy when offline.
// Images, fonts, icons: cached copy first, refreshed in the background.
// Supabase requests are never touched. Change CACHE to "prajapati-v2" etc. to force a full refresh.
const CACHE = "prajapati-v1";
const CORE = [
  "/", "/index.html", "/style.css", "/script.js", "/config.js",
  "/logo-mark.png", "/hero.png", "/about.png", "/p1.png", "/p2.jpg", "/p3.jpg",
  "/icon-192.png", "/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.allSettled(CORE.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("supabase.co")) return;

  const sameOrigin = url.origin === self.location.origin;

  if (sameOrigin && req.destination !== "image") {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("/index.html") : undefined)))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => {
      const network = fetch(req)
        .then(res => {
          if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});