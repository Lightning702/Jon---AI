import functools
import http.server
import json
import sys
import tempfile
import threading
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

STATIC = Path(__file__).resolve().parents[3] / "backend" / "app" / "static"
ZIEL = Path(tempfile.gettempdir()) / "katzenhof-bilder"


class Leise(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def lauf(fn, stufe="hoch", stand=None, groesse=(1440, 810)):
    ZIEL.mkdir(exist_ok=True)
    d = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Leise, directory=str(STATIC)))
    threading.Thread(target=d.serve_forever, daemon=True).start()
    fehler = []
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
        c = b.new_context(viewport={"width": groesse[0], "height": groesse[1]})
        if stand:
            c.add_init_script(f"if(!localStorage.getItem('katzenhof'))localStorage.setItem('katzenhof',{json.dumps(json.dumps(stand))})")
        g = c.new_page()
        g.on("console", lambda m: m.type == "error" and (fehler.append(m.text), print(">", m.text[:900])))
        g.on("pageerror", lambda e: (fehler.append(str(e)), print("FEHLER", str(e)[:300], (e.stack or "")[:500])))
        t = time.time()
        g.goto(f"http://127.0.0.1:{d.server_port}/katzenhof.html?pruefung")
        g.wait_for_selector("#knoepfe:not([hidden])", timeout=120000)
        print("geladen nach", round(time.time() - t, 1), "s")
        if stufe:
            g.evaluate("s=>{kh.tafel('menue');const e=document.getElementById('w-stufe');e.value=s;e.dispatchEvent(new Event('input',{bubbles:true}));kh.zu();}", stufe)
        fn(g)
        b.close()
    d.shutdown()
    return fehler


def bild(g, n):
    p = ZIEL / f"{n}.png"
    g.screenshot(path=str(p), timeout=180000)
    print(p)
