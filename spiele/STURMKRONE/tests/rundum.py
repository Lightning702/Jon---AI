import subprocess
import probe
from probe import *
from matchprobe_z import E1

alt = subprocess.Popen


def neu(a, **k):
    a[1] = str(W / 'tests' / 'siegserver.mjs')
    return alt(a, **k)


MODUS = sys.argv[1] if len(sys.argv) > 1 else 'krone'


def f(g, d):
    b = lambda n: g.screenshot(path=str(S / f'r_{MODUS}_{n}.png'), timeout=120000)
    g.click('[data-tu=los]')
    g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'&&!krone.buehne.wartet", timeout=160000)
    time.sleep(3)
    if MODUS != 'duell':
        g.keyboard.press('Space', delay=300)
        g.evaluate("()=>{const s=krone.spiel;s.gier=Math.atan2(-s.k.x,-s.k.z);s.neig=-.8}")
        g.keyboard.down('KeyW')
        g.wait_for_function("krone.spiel.k.modus==='fuss'", timeout=90000)
        g.keyboard.up('KeyW')
    b('1')
    g.keyboard.press('KeyM', delay=60); time.sleep(1); print('Karte', g.evaluate("()=>!document.querySelector('#grosskarte').hidden")); b('karte'); g.keyboard.press('KeyM', delay=60); time.sleep(.4)
    print('Karte zu', g.evaluate("()=>document.querySelector('#grosskarte').hidden"))
    g.keyboard.down('KeyB'); time.sleep(.6); print('Emotes', g.evaluate("()=>[!document.querySelector('#emoterad').hidden,document.querySelector('#emoterad').innerText]")); b('emote'); g.evaluate("()=>krone.hud.radMaus(0,-60)"); time.sleep(.2); b('emote'); g.keyboard.up('KeyB'); time.sleep(1.2); b('tanz')
    print('Emote läuft', g.evaluate("()=>[krone.spiel.ich?.emote,JSON.stringify(krone.spiel.ich).slice(0,300)]"))
    g.keyboard.press('Tab', delay=60); time.sleep(.6); print('Tasche', g.evaluate("()=>!document.querySelector('#taschen').hidden")); b('tasche'); g.keyboard.press('Tab', delay=60)
    g.wait_for_function("krone.spiel.phase==='ende'", timeout=120000)
    time.sleep(2)
    b('sieg')
    g.wait_for_function("!document.querySelector('#ergebnis').hidden", timeout=30000)
    time.sleep(.8)
    b('ergebnis')
    print(g.inner_text('#ergebnis'))
    g.click('#ergebnis [data-t=raus]')
    time.sleep(2)
    print('Menü', g.evaluate("()=>!krone.spiel.laeuft"))


probe.subprocess.Popen = neu
print(lauf(f, einst={**E1, 'fassung': 4, 'modus': MODUS, 'schwere': 0}, groesse=(1280, 720)))
