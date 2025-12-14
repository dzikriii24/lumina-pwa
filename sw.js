const CACHE_NAME = 'lumina-v2';
const urlsToCache = [
    '/',
    '/index.html',
    '/about.html',
    '/style.css',
    '/app.js',
    '/offline.html',
    '/images/icons/icon-192x192.png',
    '/images/icons/icon-512x512.png'
];

// 1. Install & Cache
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            console.log('Menyimpan file ke cache...');
            return cache.addAll(urlsToCache);
        })
    );
});

// 2. Activate & Bersih-bersih
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(
            keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
        ))
    );
});

// 3. Fetch (Offline Mode)
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            // Kalau ada di cache, ambil. Kalau tidak, download. Kalau gagal (offline), buka offline.html
            return response || fetch(event.request).catch(() => caches.match('/offline.html'));
        })
    );
});