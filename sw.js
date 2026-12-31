const CACHE = 'ajurrumiyyah-v1';

const FILE = [
  './',
  './index.html',
  './kalam.html',
  './bab1.html', './bab2.html', './bab3.html', './bab4.html',
  './bab5.html', './bab6.html', './bab7.html', './bab8.html',
  './bab9.html', './bab10.html', './bab11.html', './bab12.html',
  './bab13.html', './bab14.html', './bab15.html', './bab16.html',
  './bab17.html', './bab18.html', './bab19.html', './bab20.html',
  './bab21.html', './bab22.html', './bab23.html', './bab24.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function(c) { return c.addAll(FILE); })
      .then(function() { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE; })
            .map(function(k) { return caches.delete(k); })
      );
    })
  );
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(r) {
      return r || fetch(e.request);
    })
  );
});
