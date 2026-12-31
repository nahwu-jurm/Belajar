const CACHE = 'ajurrumiyyah-v1';
const FILE = ['./','./index.html','./kalam.html',
'./bab1.html','./bab2.html','./bab3.html','./bab4.html','./bab5.html','./bab6.html',
'./bab7.html','./bab8.html','./bab9.html','./bab10.html','./bab11.html','./bab12.html',
'./bab13.html','./bab14.html','./bab15.html','./bab16.html','./bab17.html','./bab18.html',
'./bab19.html','./bab20.html','./bab21.html','./bab22.html','./bab23.html','./bab24.html',
'./style.css','./app.js','./manifest.json','./icon-192.png','./icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
