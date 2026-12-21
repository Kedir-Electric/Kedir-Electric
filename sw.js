const CACHE_NAME = "kedir-electric-v1";
const ASSETS = [
  "/Kedir-Electric/",
  "/Kedir-Electric/index.html",
  "/Kedir-Electric/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
