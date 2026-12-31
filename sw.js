const CACHE = "ajurrumiyyah-v4";
const FILE = [
  "./", "./index.html", "./awal.html", "./latihan.html",
  "./style.css", "./app.js"
];
for (let i = 1; i <= 24; i++) FILE.push("./bab" + i + ".html");

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(FILE); })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (kunci) {
      return Promise.all(kunci.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (e) {
  e.respondWith(
    fetch(e.request).then(function (res) {
      const salinan = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, salinan); });
      return res;
    }).catch(function () {
      return caches.match(e.request);
    })
  );
});
