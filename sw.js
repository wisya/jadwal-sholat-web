const CACHE = 'jadwal-sholat-v4';
const assets = [
    './', './index.html', './privacy-policy.html', './manifest.json',
    './icons/icon-192.svg', './icons/icon-512.svg', './css/style.css',
    './js/app.js', './js/prayer.js', './data/cities.js'
];
self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        await cache.addAll(assets.map(url => new Request(url, {cache: 'reload'})));
        await self.skipWaiting();
    })());
});
self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        for (const name of await caches.keys()) {
            if (name.startsWith('jadwal-sholat-v') && name !== CACHE) await caches.delete(name);
        }
        await self.clients.claim();
    })());
});
self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);
    if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(event.request, {ignoreSearch: true});
        if (cached) return cached;
        const response = await fetch(event.request);
        if (url.href === new URL('./data/archive.js', self.registration.scope).href && response.ok) {
            await cache.put(event.request, response.clone()).catch(console.warn);
        }
        return response;
    })());
});
