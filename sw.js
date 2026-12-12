const CACHE_NAME = "nextstep-pwa-v6";
const ASSETS = ["./", "./index.html", "./style.css", "./app.js", "./manifest.json", "./icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.url.includes("/api/")) return;
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
sw.js
Displaying sw.js.