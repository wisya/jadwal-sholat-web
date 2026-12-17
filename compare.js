const assert = require('node:assert/strict');
const Prayer = require('./js/prayer');
const cities = require('./data/cities');
const archive = require('./data/archive');
const byId = new Map(cities.map(c => [c.id, c]));
const jakarta = byId.get('3191');
assert.equal(Prayer.nearest(cities, jakarta.lat, jakarta.lng).city.id, jakarta.id);
assert.equal(Math.round(Prayer.qibla(jakarta)), 295);
assert.equal(Prayer.schedule(jakarta, '2000-02-29', 'static', archive), null);
assert.equal(Prayer.schedule(jakarta, '2000-02-29', 'auto', archive).source, 'tiered');
assert.deepEqual(Object.values(Prayer.tiered(byId.get('1101'), '2025-01-01')).map(Prayer.format),
    ['05:06','05:16','06:33','07:02','12:38','16:01','18:36','19:50']);
for (const method of ['static', 'auto']) {
    const leap = Prayer.schedule(jakarta, '2028-02-29', method, archive);
    assert.equal(leap.source, 'static');
    assert.deepEqual(Prayer.fields.map(key => Prayer.format(leap.times[key])),
        ['04:33', '04:43', '05:55', '06:23', '12:09', '15:12', '18:15', '19:24']);
}
const saved = id => Prayer.schedule(byId.get(id), '2026-01-01', 'auto', archive);
assert.equal(saved('3191').source, 'static');
assert.deepEqual(saved('3171'), saved('3191'));
console.log('Tes lokal lulus');

async function compare(file) {
    const lines = require('node:readline').createInterface({input: require('node:fs').createReadStream(file)});
    let count = 0;
    for await (const line of lines) {
        if (line.startsWith('id,')) continue;
        const cols = line.split(',');
        const date = cols.at(-9);
        const times = Prayer.tiered(byId.get(cols[0]), date);
        Prayer.fields.forEach((key, i) => {
            const [h, m] = cols.at(i - 8).split(':').map(Number);
            assert.equal(times[key], h * 60 + m, cols[0] + ' ' + date + ' ' + key);
            count++;
        });
    }
    assert.ok(count);
    console.log(count, 'waktu cocok');
}
if (process.argv[2]) compare(process.argv[2]);
