import subprocess
from probe import *
from matchprobe_z import E1

ALT, T0 = subprocess.Popen, time.time()
subprocess.Popen = lambda a, **k: ALT([a[0], str(W / 'tests' / 'siegserver.mjs')] + a[2:], **k)
E1 = {**E1, 'modus': 'solo', 'stufe': 'niedrig', 'skala': 0.6, 'gras': 0, 'sicht': 160, 'schatten': 0, 'kanten': 'keine', 'nachbearbeitung': False}
SICHT = """()=>{const w=document.querySelector('#hud'),da=(q)=>{const e=w.querySelector(q);if(!e)return null;const r=e.getBoundingClientRect();return getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'&&r.width>0};
return{klassen:w.className,phase:w.dataset.phase,rechts:da('#rechts'),slots:da('#slots'),kreuz:getComputedStyle(w.querySelector('#kreuz')).display,hacke:w.querySelector('#slots img')?.getAttribute('src'),modus:krone.spiel.k.modus}}"""


def landen(g):
    g.wait_for_function("krone.spiel.laeuft&&krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=60000)
    time.sleep(2.2)
    g.keyboard.press('Space', delay=150)
    g.evaluate("()=>{const s=krone.spiel;s.gier=Math.atan2(-s.k.x,-s.k.z);s.neig=-1.2}")
    g.keyboard.down('KeyW')
    g.wait_for_function("krone.spiel.k.modus==='fuss'", timeout=60000)
    g.keyboard.up('KeyW')
    time.sleep(1)


def f(g, d):
    g.click('[data-tu=los]')
    aus = []
    for nr in (1, 2):
        landen(g)
        z = g.evaluate(SICHT)
        aus.append(z)
        print(round(time.time() - T0), 'Match', nr, z)
        g.screenshot(path=str(S / f'zweimal{nr}.png'))
        if nr == 2:
            break
        g.wait_for_function("krone.spiel.phase==='ende'", timeout=60000)
        g.wait_for_function("!document.querySelector('#ergebnis').hidden", timeout=20000)
        g.click('#ergebnis [data-t=nochmal]')
        g.wait_for_function("krone.spiel.laeuft&&krone.spiel.phase==='lobby'", timeout=30000)
    gut = all(z['rechts'] and z['slots'] and z['kreuz'] == 'block' and z['hacke'] for z in aus)
    print('ZWEIMAL', 'GUT' if gut else 'FEHLER')


if __name__ == '__main__':
    lauf(f, (960, 540), einst=E1)
