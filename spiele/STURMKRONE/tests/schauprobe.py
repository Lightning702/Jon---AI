from probe import *
from PIL import Image
import sys
wer = sys.argv[1].split(',')
def f(g, d):
    g.evaluate("()=>{document.querySelector('#menue').style.opacity=0;const m=krone.menue;m.malen=()=>{}}")
    l = []
    for w in wer:
        g.evaluate("(w)=>{const r=krone.raum;r.zeigen(krone.menue.k.ausruestung,w);r.dreh=.5;r.eigen=0;r.zieht=true;r.zoom=.95}", w)
        time.sleep(3.5); p = S / f'w_{w}.png'; g.screenshot(path=str(p), timeout=120000)
        b = Image.open(p); l.append(b.crop((330, 60, 1010, 660)))
    B = Image.new('RGB', (680 * len(l), 600))
    for i, x in enumerate(l): B.paste(x, (680 * i, 0))
    B.save(S / 'schau.png')
lauf(f, groesse=(1280, 760))
