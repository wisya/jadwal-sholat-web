"""Test both Pages-style redirects and ordinary static serving with Chromium."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from shutil import which
from threading import Thread
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        path = urlsplit(self.path).path
        if self.server.clean:
            if path.endswith('.html'):
                self.send_response(308)
                self.send_header('Location', '/' if path == '/index.html' else path[:-5])
                self.end_headers()
                return
            if path in ('/privacy-policy', '/privacy-garmin'):
                self.path = path + '.html'
        super().do_GET()


with ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    root = f'http://127.0.0.1:{server.server_port}/'
    browser = pw.chromium.launch(executable_path=which('chromium'))
    for server.clean in (True, False):
        page = browser.new_page()
        page.set_default_timeout(10000)
        page.goto(root + 'index.html')
        page.wait_for_function('!!navigator.serviceWorker.controller')
        page.context.set_offline(True)
        for path in ('', 'index.html'):
            page.goto(root + path)
            page.click('#btn-settings')
            page.wait_for_selector('#settings-modal[open]')
        for suffix in ('.html', ''):
            page.goto(root + 'privacy-policy' + suffix + '?test=1')
            assert 'Privacy Policy' in page.title() and page.url.endswith('?test=1')
            page.click('a[href="privacy-garmin.html"]')
            page.wait_for_function("document.title.includes('Privasi Garmin')")
            assert page.url.endswith('privacy-garmin' if server.clean else 'privacy-garmin.html')
            page.goto(root + 'privacy-garmin' + suffix)
            assert 'Privasi Garmin' in page.title()
        page.context.close()
    browser.close()
    server.shutdown()
    print('OK: Cloudflare Pages and local offline navigation')
