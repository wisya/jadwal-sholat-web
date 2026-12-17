const prayers = [
  { key: 'fajr', label: 'Subuh', icon: '<svg width="28" height="28" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M240,152H199.55a73.54,73.54,0,0,0,.45-8,72,72,0,0,0-144,0,73.54,73.54,0,0,0,.45,8H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM72,144a56,56,0,1,1,111.41,8H72.59A56.13,56.13,0,0,1,72,144Zm144,56a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,200ZM72.84,43.58a8,8,0,0,1,14.32-7.16l8,16a8,8,0,0,1-14.32,7.16Zm-56,48.84a8,8,0,0,1,10.74-3.57l16,8a8,8,0,0,1-7.16,14.31l-16-8A8,8,0,0,1,16.84,92.42Zm192,15.16a8,8,0,0,1,3.58-10.73l16-8a8,8,0,1,1,7.16,14.31l-16,8a8,8,0,0,1-10.74-3.58Zm-48-55.16,8-16a8,8,0,0,1,14.32,7.16l-8,16a8,8,0,1,1-14.32-7.16Z"/></svg>' },
  { key: 'sunrise', label: 'Syuruq', icon: '<svg width="28" height="28" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M240,152H199.55a73.54,73.54,0,0,0,.45-8,72,72,0,0,0-144,0,73.54,73.54,0,0,0,.45,8H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM72,144a56,56,0,1,1,111.41,8H72.59A56.13,56.13,0,0,1,72,144Zm144,56a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,200ZM72.84,43.58a8,8,0,0,1,14.32-7.16l8,16a8,8,0,0,1-14.32,7.16Zm-56,48.84a8,8,0,0,1,10.74-3.57l16,8a8,8,0,0,1-7.16,14.31l-16-8A8,8,0,0,1,16.84,92.42Zm192,15.16a8,8,0,0,1,3.58-10.73l16-8a8,8,0,1,1,7.16,14.31l-16,8a8,8,0,0,1-10.74-3.58Zm-48-55.16,8-16a8,8,0,0,1,14.32,7.16l-8,16a8,8,0,1,1-14.32-7.16Z"/><path d="M128,20V56" stroke="currentColor" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M112,36l16-20l16,20" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>' },
  { key: 'dhuhr', label: 'Dzuhur', icon: '<svg width="28" height="28" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/></svg>' },
  { key: 'asr', label: 'Ashar', icon: '<svg width="28" height="28" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M164,72a76.2,76.2,0,0,0-20.26,2.73,55.63,55.63,0,0,0-9.41-11.54l9.51-13.57a8,8,0,1,0-13.11-9.18L121.22,54A55.9,55.9,0,0,0,96,48c-.58,0-1.16,0-1.74,0L91.37,31.71a8,8,0,1,0-15.75,2.77L78.5,50.82A56.1,56.1,0,0,0,55.23,65.67L41.61,56.14a8,8,0,1,0-9.17,13.11L46,78.77A55.55,55.55,0,0,0,40,104c0,.57,0,1.15,0,1.72L23.71,108.6a8,8,0,0,0,1.38,15.88,8.24,8.24,0,0,0,1.39-.12l16.32-2.88a55.74,55.74,0,0,0,5.86,12.42A52,52,0,0,0,84,224h80a76,76,0,0,0,0-152ZM56,104a40,40,0,0,1,72.54-23.24,76.26,76.26,0,0,0-35.62,40,52.14,52.14,0,0,0-31,4.17A40,40,0,0,1,56,104ZM164,208H84a36,36,0,1,1,4.78-71.69c-.37,2.37-.63,4.79-.77,7.23a8,8,0,0,0,16,.92,58.91,58.91,0,0,1,1.88-11.81c0-.16.09-.32.12-.48A60.06,60.06,0,1,1,164,208Z"/></svg>' },
  { key: 'maghrib', label: 'Maghrib', icon: '<svg width="28" height="28" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M240,152H199.55a73.54,73.54,0,0,0,.45-8,72,72,0,0,0-144,0,73.54,73.54,0,0,0,.45,8H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM72,144a56,56,0,1,1,111.41,8H72.59A56.13,56.13,0,0,1,72,144Zm144,56a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,200ZM72.84,43.58a8,8,0,0,1,14.32-7.16l8,16a8,8,0,0,1-14.32,7.16Zm-56,48.84a8,8,0,0,1,10.74-3.57l16,8a8,8,0,0,1-7.16,14.31l-16-8A8,8,0,0,1,16.84,92.42Zm192,15.16a8,8,0,0,1,3.58-10.73l16-8a8,8,0,1,1,7.16,14.31l-16,8a8,8,0,0,1-10.74-3.58Zm-48-55.16,8-16a8,8,0,0,1,14.32,7.16l-8,16a8,8,0,1,1-14.32-7.16Z"/><path d="M128,16V52" stroke="currentColor" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M112,36l16,20l16-20" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>' },
  { key: 'isha', label: 'Isya', icon: '<svg width="28" height="28" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M240,96a8,8,0,0,1-8,8H216v16a8,8,0,0,1-16,0V104H184a8,8,0,0,1,0-16h16V72a8,8,0,0,1,16,0V88h16A8,8,0,0,1,240,96ZM144,56h8v8a8,8,0,0,0,16,0V56h8a8,8,0,0,0,0-16h-8V32a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16Zm72.77,97a8,8,0,0,1,1.43,8A96,96,0,1,1,95.07,37.8a8,8,0,0,1,10.6,9.06A88.07,88.07,0,0,0,209.14,150.33,8,8,0,0,1,216.77,153Zm-19.39,14.88c-1.79.09-3.59.14-5.38.14A104.11,104.11,0,0,1,88,64c0-1.79,0-3.59.14-5.38A80,80,0,1,0,197.38,167.86Z"/></svg>' }
];

const el = id => document.getElementById(id);
let requestId = 0;
let day, today, tomorrow, previousKey;
let currentCoordinates = null;

let compassSession = null;

function init() {
    registerServiceWorker();
    setupTheme();

    setupEvents();
    setupModalEvents();
    setupQiblaModalEvents();
    const method = el('method');
    el('btn-settings').onclick = () => el('settings-modal').showModal();
    const savedMethod = localStorage.getItem('method');
    if (['auto', 'static'].includes(savedMethod)) method.value = savedMethod;
    method.onchange = () => {
        localStorage.setItem('method', method.value);
        el('settings-modal').close();
        archiveFailed = false;
        setPlace(currentCoordinates);
    };
    const saved = cities.find(c => c.id === localStorage.getItem('city'));
    setPlace(saved || cities.find(c => c.id === '3191'));
    if (!saved) {
        locationNotice('Menunggu GPS. Jadwal sementara memakai Jakarta.');
        getLocation();
    }
    setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
}

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(reg => console.log('PWA ServiceWorker registered:', reg.scope))
                .catch(err => console.warn('PWA ServiceWorker registration failed:', err));
        });
    }
}

function setupTheme() {
    const btnTheme = document.getElementById('btn-theme');
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    let isDark = savedTheme === 'dark' || (!savedTheme && systemPrefersDark);
    applyTheme(isDark);

    btnTheme.addEventListener('click', () => {
        isDark = !isDark;
        applyTheme(isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

function applyTheme(isDark) {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    el('btn-theme').setAttribute('aria-pressed', String(isDark));
}

function setupEvents() {
    document.getElementById('btn-gps').addEventListener('click', getLocation);
    document.getElementById('btn-manual').addEventListener('click', openModal);
    document.getElementById('btn-qibla').addEventListener('click', openQiblaModal);
}

function setupQiblaModalEvents() {
    const modal = document.getElementById('qibla-modal');
    const btnClose = document.getElementById('btn-close-qibla');
    const chkLive = document.getElementById('chk-live-compass');

    btnClose.addEventListener('click', closeQiblaModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeQiblaModal();
    });

    chkLive.addEventListener('change', () => {
        if (chkLive.checked) startCompassSensor();
        else stopCompassSensor();
    });
}

function getQiblaDirectionDescription(angle) {
    const deg = Math.round(angle * 10) / 10;

    if (deg >= 337.5 || deg < 22.5) {
        return `Utara (${deg}°)`;
    } else if (deg >= 22.5 && deg < 67.5) {
        const offset = Math.round(deg * 10) / 10;
        return `Timur Laut — ${offset}° dari Utara ke Timur`;
    } else if (deg >= 67.5 && deg < 112.5) {
        const offset = Math.round((90 - deg) * 10) / 10;
        return `Timur — ${Math.abs(offset)}° dari Timur`;
    } else if (deg >= 112.5 && deg < 157.5) {
        const offset = Math.round((deg - 90) * 10) / 10;
        return `Tenggara — ${offset}° dari Timur ke Selatan`;
    } else if (deg >= 157.5 && deg < 202.5) {
        const offset = Math.round((180 - deg) * 10) / 10;
        return `Selatan — ${Math.abs(offset)}° dari Selatan`;
    } else if (deg >= 202.5 && deg < 247.5) {
        const offset = Math.round((deg - 180) * 10) / 10;
        return `Barat Daya — ${offset}° dari Selatan ke Barat`;
    } else if (deg >= 247.5 && deg < 292.5) {
        const offset = Math.round((270 - deg) * 10) / 10;
        return `Barat — ${Math.abs(offset)}° dari Barat`;
    } else if (deg >= 292.5 && deg < 337.5) {
        const offset = Math.round((deg - 270) * 10) / 10;
        return `Barat Laut — ${offset}° dari Barat ke Utara`;
    }
    return `${deg}°`;
}

function openQiblaModal() {
    if (!currentCoordinates) {
        alert("Silakan aktifkan GPS atau pilih kota terlebih dahulu untuk menentukan arah kiblat.");
        return;
    }
    const modal = document.getElementById('qibla-modal');
    modal.classList.remove('hidden');

    stopCompassSensor();

    // Hitung derajat Kiblat (0° Utara, 90° Timur, 180° Selatan, 270° Barat)
    const qiblaAngle = Prayer.qibla(currentCoordinates);
    const roundedQibla = Math.round(qiblaAngle * 10) / 10;
    document.getElementById('qibla-degree').innerText = `${roundedQibla}°`;

    // Teks keterangan arah presisi (Tokyo, London, Cairo, Yogyakarta, dll)
    const qiblaDirText = document.getElementById('qibla-direction-text');
    if (qiblaDirText) {
        qiblaDirText.innerText = getQiblaDirectionDescription(qiblaAngle);
    }

    // Posisikan ikon Ka'bah & Garis Penunjuk dari pusat kompas (radius 78px)
    const kaabaPointer = document.getElementById('kaaba-pointer');
    const qiblaLine = document.getElementById('qibla-pointer-line');

    if (kaabaPointer) {
        kaabaPointer.style.transform = `rotate(${qiblaAngle}deg) translateY(-78px) rotate(-${qiblaAngle}deg)`;
    }
    if (qiblaLine) {
        qiblaLine.style.transform = `rotate(${qiblaAngle}deg)`;
    }
}

function closeQiblaModal() {
    const modal = document.getElementById('qibla-modal');
    modal.classList.add('hidden');
    stopCompassSensor();
}

async function startCompassSensor() {
    const session = new AbortController();
    compassSession = session;
    const {signal} = session;
    const status = el('compass-status');
    const dial = el('compass-dial');
    status.textContent = 'Menunggu arah utara dari sensor…';

    function fail(message) {
        if (signal.aborted) return;
        stopCompassSensor();
        status.textContent = message + ' Mode statis, utara di atas.';
    }

    const orientation = window.DeviceOrientationEvent;
    if (!orientation) return fail('Sensor tidak didukung browser ini.');
    if (typeof orientation.requestPermission === 'function') {
        try {
            const permission = await orientation.requestPermission(true);
            if (permission !== 'granted') return fail('Izin sensor ditolak.');
        } catch {
            return fail('Tidak dapat mengakses sensor.');
        }
        if (signal.aborted) return;
    }

    const timeout = setTimeout(() => fail('Arah utara tidak tersedia.'), 5000);
    signal.addEventListener('abort', () => clearTimeout(timeout));
    let rotation = 0;
    let source = null;
    function update(event) {
        // Relative alpha can start at any heading and cannot locate north.
        const safari = Number.isFinite(event.webkitCompassHeading);
        const absolute = event.type === 'deviceorientationabsolute' || event.absolute === true;
        if (safari && (event.webkitCompassHeading < 0 || event.webkitCompassAccuracy < 0)) return;
        if (!safari && (!absolute || !Number.isFinite(event.alpha))) return;
        const type = safari ? 'webkit' : event.type;
        if (source && type !== source) return;
        if (!source) {
            source = type;
            clearTimeout(timeout);
            status.textContent = 'Pegang HP mendatar. Putar hingga ikon Ka’bah mengarah ke atas.';
            dial.classList.add('live');
        }
        const screenAngle = window.screen.orientation?.angle ?? window.orientation ?? 0;
        const target = (safari ? -event.webkitCompassHeading : event.alpha) - screenAngle;
        // Preserve completed turns so CSS always animates along the shorter arc.
        const delta = (target - rotation) % 360;
        rotation += delta > 180 ? delta - 360 : delta < -180 ? delta + 360 : delta;
        dial.style.transform = `rotate(${rotation}deg)`;
    }
    window.addEventListener('deviceorientationabsolute', update, {signal});
    window.addEventListener('deviceorientation', update, {signal});
}

function stopCompassSensor() {
    compassSession?.abort();
    compassSession = null;
    el('chk-live-compass').checked = false;
    const dial = el('compass-dial');
    dial.classList.remove('live');
    dial.style.transform = 'rotate(0deg)';
    el('compass-status').textContent = 'Mode statis, utara di atas, timur di kanan, selatan di bawah, barat di kiri.';
}

function setupModalEvents() {
    const modal = document.getElementById('city-modal');
    const btnClose = document.getElementById('btn-close-modal');
    const cityForm = document.getElementById('city-form');
    const cityInput = document.getElementById('city-input');
    const chipBtns = document.querySelectorAll('.chip-btn');

    btnClose.addEventListener('click', closeModal);

    // Close modal when clicking outside content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    function choose(city) {
        requestId++;
        locationNotice('');
        localStorage.setItem('city', city.id);
        closeModal();
        setPlace(city);
    }

    function search() {
        const query = cityInput.value.trim().toUpperCase().replace(/^KABUPATEN /, 'KAB. ');
        const matches = query ? cities.filter(c =>
            [c.lokasi, c.alias, c.provinsi, c.id].some(v => v?.includes(query))) : [];
        const results = el('city-results');
        results.replaceChildren();
        if (query && !matches.length) results.textContent = 'Kota tidak ditemukan';
        for (const city of matches) {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = city.lokasi + ' · ' + city.provinsi;
            button.onclick = () => choose(city);
            results.append(button);
        }
        return matches;
    }
    cityInput.oninput = search;
    cityForm.onsubmit = event => {
        event.preventDefault();
        const matches = search();
        if (matches.length === 1) choose(matches[0]);
    };
    chipBtns.forEach(btn => {
        btn.onclick = () => choose(cities.find(c => c.lokasi === 'KOTA ' + btn.dataset.city.toUpperCase()));
    });
}

function openModal() {
    el('city-modal').classList.remove('hidden');
    el('city-input').select();
}

function closeModal() {
    el('city-modal').classList.add('hidden');
}

function locationNotice(message) {
    const notice = el('location-status');
    notice.textContent = message;
    notice.hidden = !message;
}

function getLocation(event) {
    const token = ++requestId;
    function failed() {
        if (token !== requestId) return;
        locationNotice('GPS tidak tersedia. Jadwal memakai ' + currentCoordinates.lokasi + '. Pilih kota jika perlu.');
        if (event) {
            alert('Lokasi tidak tersedia. Silakan pilih kota di Indonesia.');
            openModal();
        }
    }
    if (!navigator.geolocation) return failed();
    navigator.geolocation.getCurrentPosition(({coords}) => {
        if (token !== requestId) return;
        const {latitude: lat, longitude: lng} = coords;
        const {city, km} = Prayer.nearest(cities, lat, lng);
        if (km > 300) return failed();
        localStorage.removeItem('city');
        setPlace({lat, lng, timezone: city.timezone, elevation: city.elevation,
            lokasi: 'GPS · dekat ' + city.lokasi});
    }, failed, {timeout: 10000, maximumAge: 60000});
}

function setPlace(place) {
    if (place !== currentCoordinates) locationNotice('');
    currentCoordinates = place;
    el('city-name').textContent = place.lokasi;
    el('loading').classList.add('hidden');
    el('content').classList.remove('hidden');
    day = null;
    tick();
}

let months = null;
let archiveLoading = false;
let archiveFailed = false;

function loadArchive() {
    if (archiveLoading || archiveFailed || months) return;
    archiveLoading = true;
    const script = document.createElement('script');
    script.src = 'data/archive.js';
    function finish() {
        script.remove();
        archiveLoading = false;
        archiveFailed = !months;
        if (el('method').value !== 'tiered') setPlace(currentCoordinates);
    }
    script.onload = () => {
        if (typeof archive !== 'undefined') months = archive;
        finish();
    };
    script.onerror = finish;
    document.head.append(script);
}

window.addEventListener('online', () => {
    if (archiveFailed && el('method').value !== 'tiered') {
        archiveFailed = false;
        setPlace(currentCoordinates);
    }
});

function tick() {
    const place = currentCoordinates;
    const zone = Prayer.zones[place.timezone];
    const now = new Date(Date.now() + zone * 3600000);
    const date = now.toISOString().slice(0, 10);
    if (date !== day) {
        day = date;
        previousKey = undefined;
        const options = {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'};
        el('gregorian-date').textContent = now.toLocaleDateString('id-ID', {...options, weekday:'long'});
        el('hijri-date').textContent = now.toLocaleDateString('id-ID-u-ca-islamic-civil', options);
        const method = el('method').value;
        if (method !== 'tiered' && place.id) loadArchive();
        const nextDate = new Date(+now + 86400000).toISOString().slice(0, 10);
        today = Prayer.schedule(place, day, method, months || {});
        tomorrow = Prayer.schedule(place, nextDate, method, months || {});
        const zoneName = ['WIB', 'WITA', 'WIT'][zone - 7];
        const height = (place.id ? '' : '≈ ') + Math.round(place.elevation) + ' m';
        const source = today?.source === 'static' ? 'Arsip Kemenag' : 'Hitung lokal';
        el('source').textContent = [zoneName, height, today && source].filter(Boolean).join(' · ');
        el('schedule-status').textContent = today ? '' :
            place.id ? 'Arsip hari ini tidak tersedia. Gunakan metode otomatis.' :
            'Arsip memerlukan pilihan kota. Untuk GPS, gunakan metode otomatis.';
        if (method !== 'tiered' && place.id && !months) {
            const status = archiveFailed ? 'Arsip gagal dimuat. Periksa koneksi.' : 'Memuat arsip…';
            el('schedule-status').textContent = status;
        }
        el('prayer-list').replaceChildren();
        el('countdown-widget').classList.add('hidden');
    }
    if (!today) return;
    const seconds = Math.floor((+now % 86400000) / 1000);
    const times = today.times;
    const index = prayers.findIndex(p => times[p.key] * 60 > seconds);
    let active = index === -1 ? 'isha' : prayers[index - 1]?.key || null;
    if (active === 'sunrise' && seconds >= (times.sunrise + 15) * 60) active = null;
    if (active !== previousKey) {
        renderPrayerList(times, active);
        previousKey = active;
    }
    if (index === -1 && !tomorrow) {
        el('countdown-widget').classList.add('hidden');
        return;
    }
    const next = index === -1 ? prayers[0] : prayers[index];
    const target = index === -1 ? 1440 + tomorrow.times.fajr : times[next.key];
    el('countdown-widget').classList.remove('hidden');
    el('next-prayer-name').textContent = 'Menuju ' + next.label;
    el('countdown-timer').textContent = new Date((target * 60 - seconds) * 1000).toISOString().slice(11, 19);
}

function renderPrayerList(times, activeKey) {
    const list = document.getElementById('prayer-list');
    list.innerHTML = '';



    prayers.forEach(p => {
        const pTime = times[p.key];
        const isActive = (p.key === activeKey);
        const card = document.createElement('div');
        card.className = `prayer-card ${isActive ? 'active' : ''}`;
        card.innerHTML = `
            <div class="prayer-icon">${p.icon}</div>
            <div class="prayer-name">
                ${p.label}
                ${isActive ? '<span class="active-badge">Sekarang</span>' : ''}
            </div>
            <div class="prayer-time">${Prayer.format(pTime)}</div>
        `;
        list.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', init);
