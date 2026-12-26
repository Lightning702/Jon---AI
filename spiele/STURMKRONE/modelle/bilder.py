import base64
import functools
import http.server
import subprocess
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

W = Path(__file__).resolve().parent.parent
Z = W / "oeffentlich" / "bilder"
Z.mkdir(exist_ok=True)
subprocess.run("npx esbuild tests/bilder.js --bundle --format=esm --target=es2022 --outfile=tests/bau/bilder.js --log-level=error", shell=True, check=True, cwd=W)


class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def translate_path(self, p):
        p = p.split("?")[0].lstrip("/")
        for d in (W / "tests" / "bau", W / "tests", W / "gemeinsam", W / "oeffentlich"):
            if (d / p).is_file():
                return str(d / p)
        return str(W / "x")


s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H)
threading.Thread(target=s.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    g = b.new_page(viewport={"width": 300, "height": 300})
    g.on("pageerror", lambda e: print("FEHLER", str(e)[:600]))
    g.goto(f"http://127.0.0.1:{s.server_address[1]}/bilder.html")
    g.wait_for_function("document.title==='fertig'", timeout=60000)
    n = 0
    for i in g.evaluate("liste"):
        if len(sys.argv) > 1 and not any(i.startswith(a) for a in sys.argv[1:]):
            continue
        d = g.evaluate("i=>bild(i)", i)
        (Z / f"{i}.webp").write_bytes(base64.b64decode(d.split(",")[1]))
        n += 1
    print(n, "Bilder")
    b.close()
