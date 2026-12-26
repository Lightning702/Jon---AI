import probe
from probe import *
from matchprobe_z import zustand, E1
import subprocess
alt = subprocess.Popen
def neu(a, **k): a[1] = str(W / 'tests' / 'siegserver.mjs'); return alt(a, **k)
def f(g, d):
    b = lambda n: g.screenshot(path=str(S/(n+'.png')))
    b('s1')
    g.click('[data-tu=los]'); g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=60000); time.sleep(6)
    g.keyboard.press('Space', delay=150); g.evaluate("()=>{const s=krone.spiel;s.gier=Math.atan2(-s.k.x,-s.k.z);s.neig=-.8}"); g.keyboard.down('KeyW')
    g.wait_for_function("krone.spiel.k.modus==='fuss'", timeout=60000); g.keyboard.up('KeyW')
    for st, n in (('niedrig', 's2'), ('episch', 's3')):
        g.evaluate("""async(st)=>{krone.spiel.neig=-.08;document.querySelector('#reglerfenster .inhalt').innerHTML='<button data-grafik="'+st+'">x</button>';document.querySelector('#reglerfenster .inhalt button').click()}""", st); time.sleep(1.3); b(n); print(st, zustand(g))
    g.wait_for_function("krone.spiel.phase==='ende'", timeout=60000); time.sleep(2.2); b('s4')
    g.wait_for_function("!document.querySelector('#ergebnis').hidden", timeout=20000); time.sleep(.5); b('s5'); g.click('#ergebnis [data-t=raus]'); time.sleep(1.5); b('s6')
    g.click('[data-seite=shop]'); g.click('[data-kat=fahrzeug]'); g.click('.kacheln:not(.gross) [data-ware=auto_monster_gruen], .kacheln:not(.gross) .kachel >> nth=0'); time.sleep(1.6); b('s7')
    g.click('[data-seite=statistik]'); time.sleep(.8); b('s8')
probe.subprocess.Popen = neu
lauf(f, einst={**E1, 'modus': 'solo'})
