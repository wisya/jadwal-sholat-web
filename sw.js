const ARCHIVE_CACHE = 'jadwal-sholat-archive-v1';
const ARCHIVE_URL = new URL('./data/archive.js', self.registration.scope).href;
const ARCHIVE_SHA = 'aa749fdf95f9e0c222732511bf09b851e7669c65f7559f9144f1ab4e090dd98c';

async function archiveResponse(request) {
    const cache = await caches.open(ARCHIVE_CACHE);
    const saved = await cache.match(ARCHIVE_URL);
    if (saved?.headers.get('X-Archive-SHA') === ARCHIVE_SHA) return saved;
    try {
        const response = await fetch(request, {cache: 'no-cache'});
        if (!response.ok) throw new Error('Arsip tidak tersedia');
        const bytes = await response.arrayBuffer();
        const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
        const digest = Array.from(hash, n => n.toString(16).padStart(2, '0')).join('');
        if (digest !== ARCHIVE_SHA) throw new Error('Versi arsip tidak sesuai');
        const verified = new Response(bytes, {headers: {
            'Content-Type': 'text/javascript; charset=utf-8', 'X-Archive-SHA': digest
        }});
        await cache.put(ARCHIVE_URL, verified.clone()).catch(console.warn);
        return verified;
    } catch (error) {
        if (saved) return saved;
        throw error;
    }
}

const CACHE = 'jadwal-sholat-v10';
const assets = [
    './', './manifest.json',
    './icons/icon-192.svg', './icons/icon-512.svg', './css/style.css',
    './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png',
    './js/install.js', './js/app.js', './js/prayer.js', './data/cities.js'
];
const scope = self.registration.scope;
const pages = ['privacy-policy', 'privacy-garmin'].map(name => scope + name);

async function cachePage(cache, clean) {
    const html = clean + '.html';
    const response = await fetch(html, {cache: 'reload', mode: 'same-origin'});
    if (response.redirected && response.url === clean) {
        // A redirected response cannot be replayed for a browser navigation.
        await cache.add(new Request(clean, {cache: 'reload', redirect: 'error'}));
    } else if (response.ok && !response.redirected) {
        await cache.put(html, response);
    } else {
        throw new Error('Halaman tidak tersedia: ' + html);
    }
}

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        await Promise.all([
            cache.addAll(assets.map(url => new Request(url, {cache: 'reload'}))),
            ...pages.map(clean => cachePage(cache, clean))
        ]);
        await self.skipWaiting();
    })());
});
self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const archives = await caches.open(ARCHIVE_CACHE);
        for (const name of (await caches.keys()).reverse()) {
            if (name.startsWith('jadwal-sholat-v') && name !== CACHE && !await archives.match(ARCHIVE_URL)) {
                const old = await (await caches.open(name)).match(ARCHIVE_URL);
                if (old) {
                    try { await archives.put(ARCHIVE_URL, old); }
                    catch { continue; } // Retain the previous cache if storage is full.
                }
            }
            if (name.startsWith('jadwal-sholat-v') && name !== CACHE) await caches.delete(name);
        }
        await self.clients.claim();
    })());
});
self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);
    if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
    if (url.href === ARCHIVE_URL) {
        event.respondWith(archiveResponse(event.request));
        return;
    }
    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const path = url.origin + url.pathname;
        if (path === scope + 'index.html') return await cache.match(scope) || fetch(event.request);
        const clean = pages.find(page => path === page || path === page + '.html');
        if (clean) {
            const saved = await cache.match(clean);
            if (saved && path !== clean && event.request.mode === 'navigate') {
                return Response.redirect(clean + url.search, 302);
            }
            return saved || await cache.match(clean + '.html') || fetch(event.request);
        }
        return await cache.match(event.request, {ignoreSearch: true}) || fetch(event.request);
    })());
});
