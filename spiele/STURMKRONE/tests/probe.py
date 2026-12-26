import os, subprocess, sys, time, json, tempfile, re
from pathlib import Path
from playwright.sync_api import sync_playwright
W = Path(__file__).resolve().parent.parent
S = Path(os.environ.get('KRONE_BILDER') or tempfile.gettempdir())
PORT = os.environ.get('KRONE_PORT', '8791')
def lauf(fn, groesse=(1440, 810), einst=None):
    d = tempfile.mkdtemp(prefix='krone-')
    p = subprocess.Popen(['node', str(W / 'server' / 'start.js'), '--port', PORT, '--daten', d], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding='utf8')
    print(p.stdout.readline().strip())
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
            c = b.new_context(bypass_csp=True, viewport={'width': groesse[0], 'height': groesse[1]})
            if einst: c.add_init_script(f"localStorage.setItem('sturmkrone.einstellungen',{json.dumps(json.dumps(einst))})")
            g = c.new_page()
            g.on('console', lambda m: m.type in ('error', 'warning') and print('>', m.type, m.text[:500]))
            g.on('pageerror', lambda e: print('FEHLER', str(e)[:300], (e.stack or '')[:900]))
            g.goto(f'http://127.0.0.1:{PORT}/?pruefung')
            g.wait_for_function("window.krone&&krone.menue.k", timeout=60000)
            time.sleep(1.5)
            fn(g, Path(d))
            b.close()
    finally:
        p.terminate()
        try: rest = p.communicate(timeout=5)[0]
        except Exception: p.kill(); rest = ''
        if rest.strip(): print('SERVER', rest[-1500:])
