"""Simulate browser install events and iOS in Chromium."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from shutil import which
from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    root = f'http://127.0.0.1:{server.server_port}/'
    browser = pw.chromium.launch(executable_path=which('chromium'))
    page = browser.new_page(viewport={'width': 375, 'height': 812})
    page.set_default_timeout(5000)
    page.clock.install()
    page.goto(root)
    page.evaluate("""() => {
        const e = new Event('beforeinstallprompt', {cancelable:true});
        e.prompt = () => window.prompted = true;
        e.userChoice = Promise.resolve({outcome:'accepted'});
        dispatchEvent(e);
    }""")
    assert not page.is_visible('#install-banner')
    page.clock.fast_forward(10000)
    page.wait_for_selector('#install-banner')
    page.screenshot(path='/workspace/web-install.png')
    page.evaluate('window.scrollTo(0, document.documentElement.scrollHeight)')
    assert page.evaluate('''() => document.querySelector('.prayer-card:last-child').getBoundingClientRect().bottom
        <= document.querySelector('#install-banner').getBoundingClientRect().top''')
    page.click('#install-later')
    assert page.evaluate('document.documentElement.scrollHeight === innerHeight')
    assert not page.is_visible('#install-banner')
    remaining = "Number(localStorage.getItem('jadwal-sholat:install-after')) - Date.now()"
    assert abs(page.evaluate(remaining) - 7*86400000) < 5000
    page.click('#btn-settings')
    page.click('#install-menu')
    assert page.evaluate('window.prompted')
    page.evaluate("dispatchEvent(new Event('appinstalled'))")
    assert not page.is_visible('#install-menu')
    page.context.close()

    page = browser.new_page(user_agent='Mozilla/5.0 (iPhone) AppleWebKit Safari', viewport={'width':320,'height':640})
    page.set_default_timeout(5000)
    page.clock.install()
    page.goto(root)
    page.click('#btn-settings')
    page.clock.fast_forward(11000)
    assert not page.is_visible('#install-banner')
    page.keyboard.press('Escape')
    page.click('#install-close')
    assert abs(page.evaluate(remaining) - 30*86400000) < 5000
    page.reload()
    page.clock.fast_forward(11000)
    assert not page.is_visible('#install-banner')
    page.click('#btn-settings')
    page.click('#install-menu')
    page.wait_for_selector('#install-guide[open]')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.add_init_script("Object.defineProperty(navigator,'standalone',{value:true})")
    page.goto(root)
    page.evaluate("localStorage.clear()")
    page.reload()
    page.clock.fast_forward(11000)
    page.click('#btn-settings')
    assert not page.is_visible('#install-menu') and not page.is_visible('#install-banner')
    browser.close()
    server.shutdown()
    print('OK: install event, timer, 7/30 days, settings, iOS and standalone')
