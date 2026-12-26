import sys, json, threading, functools, http.server
from pathlib import Path
from playwright.sync_api import sync_playwright
W = Path(__file__).resolve().parent.parent
seite, frage, ziel, groesse = sys.argv[1:5]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def translate_path(self, p):
        p = p.split('?')[0].lstrip('/')
        for d in (W / 'tests' / 'bau', W / 'tests', W / 'gemeinsam', W / 'oeffentlich', W.parent / 'felwerk' / 'modelle', W.parent / 'felwerk' / 'modelle' / 'roh'):
            if (d / p).is_file(): return str(d / p)
        return str(W / 'x')
s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
threading.Thread(target=s.serve_forever, daemon=True).start()
b, h = map(int, groesse.split(':'))
with sync_playwright() as p:
    br = p.chromium.launch(args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
    g = br.new_page(viewport={'width': b, 'height': h})
    g.on('console', lambda m: print('>', m.text[:600]))
    g.on('pageerror', lambda e: print('FEHLER', str(e)[:900]))
    g.goto(f'http://127.0.0.1:{s.server_address[1]}/{seite}.html?' + frage, wait_until='commit')
    try: g.wait_for_function("document.title.startsWith('fertig')", timeout=170000)
    except Exception as e: print('ZEIT', str(e)[:200])
    g.screenshot(path=ziel, timeout=120000)
    br.close()
