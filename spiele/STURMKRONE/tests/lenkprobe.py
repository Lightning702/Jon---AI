import os
import subprocess
from fahrprobe import *
from PIL import Image
wer = sys.argv[1].split(',')
if len(sys.argv) > 2: os.environ['OUTFIT'] = sys.argv[2]
os.environ['FAHRZEUGLISTE'] = sys.argv[1]
ziel = sys.argv[3] if len(sys.argv) > 3 else 'lenk'
alt = subprocess.Popen
def neu(a, **k):
    a[1] = str(W / 'tests' / 'fahrserver.mjs')
    return alt(a, **k)
subprocess.Popen = neu
def f(g, d):
    g.click('[data-tu=los]')
    g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=90000); time.sleep(2)
    g.keyboard.press('Space', delay=200)
    l = []
    for i, w in enumerate(wer):
        g.wait_for_function("(w)=>{const s=krone.spiel,q=s.ich?.sitz&&s.wagen.get(s.ich.sitz[0]);return q&&q.lack===w}", arg=w, timeout=90000)
        g.evaluate("()=>{const s=krone.spiel;s.gier=.95;s.neig=-.05;clearInterval(window.lz);window.lz=setInterval(()=>{const q=s.ich?.sitz&&s.wagen.get(s.ich.sitz[0]);if(q){s.gier=q.gier+2.3;s.neig=-.1}},16)}")
        g.keyboard.down('KeyW'); time.sleep(2.6)
        p = S / f'l_{w}.png'; g.screenshot(path=str(p), timeout=120000)
        print(w, g.evaluate("()=>{const s=krone.spiel,q=s.wagen.get(s.ich?.sitz?.[0]);return q&&[q.art,+q.tempo.toFixed(1),q.g.userData.raeder.length,+q.rad.toFixed(1),+q.g.userData.radius.toFixed(2)]}"))
        g.keyboard.up('KeyW')
        l.append(Image.open(p).crop((300, 100, 1140, 730)))
    q = min(4, len(l)); B = Image.new('RGB', (840 * q, 630 * ((len(l) + q - 1) // q)))
    for i, x in enumerate(l): B.paste(x, (840 * (i % q), 630 * (i // q)))
    B.thumbnail((1680, 1600)); B.save(S / f'{ziel}.png')
lauf(f, einst=E1)
