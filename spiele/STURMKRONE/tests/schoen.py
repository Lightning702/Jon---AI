from probe import *
from matchprobe_z import zustand
import sys
E = {'fassung': 5, 'stufe': 'maximal', 'modus': sys.argv[1], 'privat': True, 'grenze': 0, 'schwere': 0, 'skala': 1, 'schatten': 5, 'sicht': 1100, 'gras': 260000, 'texturen': 1024, 'kanten': 'msaa', 'nachbearbeitung': True, 'strahlen': True, 'spiegel': False, 'himmel': 1, 'partikel': 1, 'verdeckung': True, 'figuren': 4, 'detail': 5}
def f(g, d):
    b = lambda n: g.screenshot(path=str(S / (n + '.png')), timeout=120000)
    time.sleep(2); b('m0'); g.click('[data-tu=los]', timeout=60000)
    g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=160000); time.sleep(3)
    if not g.evaluate("()=>!!document.pointerLockElement"): g.mouse.click(700, 400); time.sleep(1)
    if zustand(g)['modus'] == 'luft':
        b('m1'); g.evaluate("()=>{const s=krone.spiel,k=s.k;s.gier=Math.atan2(-k.x,-k.z);s.neig=-.9}"); g.keyboard.press('Space', delay=600); g.keyboard.down('KeyW'); g.wait_for_function("krone.spiel.k.modus==='fuss'", timeout=120000); g.keyboard.up('KeyW')
    print(zustand(g)); g.evaluate("()=>{krone.spiel.neig=-.04}")
    if E['modus'] != 'solo': g.keyboard.press('Digit1', delay=300)
    time.sleep(3); b('m2'); g.keyboard.press('KeyQ', delay=300); time.sleep(2); b('m3'); g.keyboard.press('KeyQ', delay=300); g.keyboard.press('Tab', delay=200); time.sleep(2); b('m4')
if __name__ == '__main__': lauf(f, einst=E, groesse=(1440, 810))
