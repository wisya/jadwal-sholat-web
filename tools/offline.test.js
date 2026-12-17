const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {webcrypto} = require('node:crypto');
const scope = 'https://test.invalid/app/';
const url = scope + 'data/archive.js';
const events = {};
const stores = new Map();
const caches = {
    keys: async () => [...stores.keys()],
    delete: async key => stores.delete(key),
    open: async key => {
        if (!stores.has(key)) stores.set(key, new Map());
        const data = stores.get(key);
        return {
            put: async (key, value) => data.set(key, value.clone()),
            match: async key => data.get(key)?.clone()
        };
    }
};
let fetches = 0;
let payload;
const context = {
    URL, Response, crypto: webcrypto, caches, console,
    self: {registration:{scope}, location:new URL(scope), clients:{claim(){}},
        addEventListener: (name, fn) => events[name] = fn},
    fetch: async () => {
        fetches++;
        if (!payload) throw Error('offline');
        return new Response(payload);
    }
};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'), context);
async function read() {
    let response;
    events.fetch({request:{url, method:'GET'}, respondWith(p) { response = p; }});
    return (await response).text();
}
async function test() {
    await (await caches.open('jadwal-sholat-v6')).put(url, new Response('legacy'));
    let ready;
    events.activate({waitUntil(p) { ready = p; }});
    await ready;
    assert.equal(fetches, 0);
    assert.equal(await read(), 'legacy');
    payload = 'wrong digest';
    assert.equal(await read(), 'legacy');
    payload = fs.readFileSync('data/archive.js','utf8');
    assert.equal((await read()) === payload, true);
    const saved = payload;
    payload = null;
    assert.equal((await read()) === saved, true);
    assert.equal(fetches, 3);
    console.log('Offline migration and archive integrity OK');
}
test().catch(e => { console.error(e); process.exitCode = 1; });

// Automatic GPS failure must leave the fallback city visible. A stale callback
// must never replace a subsequent manual selection.
const status = {};
let fail;
const page = vm.createContext({
    window: {addEventListener() {}},
    document: {addEventListener() {}, getElementById: () => status},
    navigator: {geolocation: {getCurrentPosition(_, error) { fail = error; }}}
});
vm.runInContext(fs.readFileSync('js/app.js','utf8'), page);
vm.runInContext("currentCoordinates = {lokasi:'Jakarta'}; getLocation()", page);
fail();
assert.match(status.textContent, /Jakarta/);
assert.equal(status.hidden, false);
vm.runInContext("getLocation(); requestId++; locationNotice('')", page);
fail();
assert.equal(status.hidden, true);
