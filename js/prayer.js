// Kalkulasi tiered mengikuti jadwal-sholat-api. Waktu berupa menit sejak
// tengah malam di zona lokasi. Tanggal ISO tidak bergantung zona perangkat.
const Prayer = (() => {
    const rad = Math.PI / 180;
    const sin = x => Math.sin(x * rad);
    const cos = x => Math.cos(x * rad);
    const mod = (x, n) => x - n * Math.floor(x / n);
    const zones = { 'Asia/Jakarta': 7, 'Asia/Makassar': 8, 'Asia/Jayapura': 9 };
    const fields = ['imsak', 'fajr', 'sunrise', 'dhuha', 'dhuhr', 'asr', 'maghrib', 'isha'];
    const profiles = { '1203': -1, '1307': -1, '1376': -1, '3271': -2, '5313': -2 };

    function sun(jd) {
        const d = jd - 2451545;
        const g = mod(357.529 + 0.98560028 * d, 360);
        const q = mod(280.459 + 0.98564736 * d, 360);
        const l = q + 1.915 * sin(g) + 0.020 * sin(2 * g);
        const e = 23.439 - 0.00000036 * d;
        const ra = Math.atan2(cos(e) * sin(l), cos(l)) / rad / 15;
        const diff = q / 15 - ra;
        return { dec: Math.asin(sin(e) * sin(l)) / rad, equation: diff - 24 * Math.round(diff / 24) };
    }

    function tiered(place, date) {
        const { lat, lng, elevation, id } = place;
        const zone = place.offset ?? zones[place.timezone];
        const jd = Date.parse(date + 'T00:00:00Z') / 86400000 + 2440587.5;
        const start = sun(jd);
        const noon = s => 12 + zone - lng / 15 - s.equation;
        const at = hour => sun(jd + (hour - zone) / 24);
        function angle(dec, altitude) {
            const ratio = (sin(altitude) - sin(lat) * sin(dec)) / (cos(lat) * cos(dec));
            return Math.acos(Math.max(-1, Math.min(1, ratio))) / rad / 15;
        }
        function crossing(altitude, sign) {
            const event = at(noon(start) + sign * angle(start.dec, altitude));
            return noon(event) + sign * angle(event.dec, altitude);
        }
        const horizon = profiles[id] ?? (elevation >= 500 ? -2 : -1);
        const twilight = elevation >= 1750 ? 1 : 0;
        const shadow = 1 + Math.tan(Math.abs(lat - start.dec) * rad);
        const up = hour => Math.ceil(hour * 60) + 2;
        const fajr = up(crossing(-20 - twilight, -1));
        return {
            imsak: fajr - 10, fajr,
            sunrise: Math.floor(crossing(horizon, -1) * 60) - 2,
            dhuha: up(crossing(4.5, -1)),
            dhuhr: up(noon(at(noon(start)))) + 1,
            asr: up(crossing(Math.atan(1 / shadow) / rad, 1)),
            maghrib: up(crossing(horizon, 1)),
            isha: up(crossing(-18 - twilight, 1))
        };
    }

    function schedule(place, date, method, months) {
        if (method !== 'tiered' && place.id) {
            const id = /^317[1-5]$/.test(place.id) ? '3191' : place.id;
            const month = months[id + '-' + date.slice(0, 7)];
            const first = (Number(date.slice(8)) - 1) * fields.length * 2;
            if (month && first >= 0 && first + 16 <= month.length) {
                const times = {};
                fields.forEach((key, i) => {
                    times[key] = parseInt(month.slice(first + 2 * i, first + 2 * i + 2), 36);
                });
                return { times, source: 'static' };
            }
        }
        if (method === 'static') return null;
        return { times: tiered(place, date), source: 'tiered' };
    }

    function nearest(points, lat, lng) {
        let best, distance = Infinity;
        for (const city of points) {
            if (/^317[1-5]$/.test(city.id)) continue;
            const a = sin((lat - city.lat) / 2) ** 2 +
                cos(lat) * cos(city.lat) * sin((lng - city.lng) / 2) ** 2;
            if (a < distance) { best = city; distance = a; }
        }
        return { city: best, km: 12742 * Math.asin(Math.sqrt(Math.min(1, distance))) };
    }

    function qibla({lat, lng}) {
        const delta = 39.8262 - lng;
        const y = sin(delta) * cos(21.4225);
        const x = cos(lat) * sin(21.4225) - sin(lat) * cos(21.4225) * cos(delta);
        return mod(Math.atan2(y, x) / rad, 360);
    }

    function format(minutes) {
        return new Date(mod(minutes, 1440) * 60000).toISOString().slice(11, 16);
    }

    return { tiered, schedule, nearest, qibla, format, zones, fields };
})();
if (typeof module !== 'undefined') module.exports = Prayer;
