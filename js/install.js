(() => {
    const byId = id => document.getElementById(id);
    const banner = byId('install-banner');
    const menu = byId('install-menu');
    const guide = byId('install-guide');
    const standalone = matchMedia('(display-mode: standalone)');
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const key = 'jadwal-sholat:install-after';
    let deferred, installed = false, ready = false, after = 0;

    function readDelay() {
        try { after = Number(localStorage.getItem(key)) || 0; } catch {}
    }

    function render() {
        const available = isSecureContext && !installed && !standalone.matches &&
            !navigator.standalone && (ios || !!deferred);
        menu.hidden = !available;
        banner.hidden = !available || !ready || Date.now() < after ||
            !!document.querySelector('dialog[open], .modal-overlay:not(.hidden)');
    }

    function delay(days) {
        after = Math.max(after, Date.now() + days * 86400000);
        try { localStorage.setItem(key, String(after)); } catch {}
        render();
    }

    async function install() {
        if (ios && !deferred) {
            delay(7);
            guide.showModal();
            return;
        }
        if (!deferred) return;
        const event = deferred;
        deferred = null;
        render();
        try {
            await event.prompt();
            const choice = await event.userChoice;
            if (choice.outcome === 'dismissed') delay(7);
        } catch (error) {
            console.warn('Dialog instalasi tidak tersedia', error);
        }
    }

    window.addEventListener('beforeinstallprompt', event => {
        event.preventDefault();
        deferred = event;
        render();
    });
    window.addEventListener('appinstalled', () => {
        installed = true;
        deferred = null;
        render();
    });
    window.addEventListener('storage', event => {
        if (event.key === key || event.key === null) { readDelay(); render(); }
    });
    window.addEventListener('pageshow', render);
    standalone.addEventListener('change', render);
    const observer = new MutationObserver(render);
    document.querySelectorAll('dialog, .modal-overlay').forEach(element =>
        observer.observe(element, {attributeFilter: ['open', 'class']}));
    menu.onclick = byId('install-now').onclick = install;
    byId('install-later').onclick = () => delay(7);
    byId('install-close').onclick = () => delay(30);
    readDelay();
    render();
    setTimeout(() => { ready = true; render(); }, 10000);
})();
