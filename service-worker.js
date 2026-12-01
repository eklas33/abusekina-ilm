const CACHE_NAME = "abusekina-app-v50";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/pdfs/05 مادة النحو.pdf",
  "./assets/pdfs/ramadan-benefits.pdf",
  "./assets/pdfs/women-topics.pdf",
  "./assets/pdfs/women-lessons.pdf",
  "./assets/pdfs/jamiu-nasiha-women.pdf",
  "./assets/icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key.startsWith("abusekina-app-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);
  if (event.request.method !== "GET" || requestUrl.origin !== self.location.origin) return;
  if (event.request.headers.has("range")) return;
  if (requestUrl.pathname.includes("/assets/audio/") || requestUrl.pathname.includes("/assets/video/")) return;
  const isAppCode = event.request.mode === "navigate"
    || /\.(?:html|js|css|webmanifest)$/i.test(requestUrl.pathname)
    || requestUrl.pathname.endsWith("/");
  if (isAppCode) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      if (response.status === 200) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }))
  );
});
