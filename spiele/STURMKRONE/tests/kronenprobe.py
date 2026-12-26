from probe import *
from matchprobe_z import zustand
import sys
fein = len(sys.argv) > 1
E = {'fassung': 4, 'stufe': 'mittel', 'skala': .6, 'schatten': 1, 'sicht': 260, 'gras': 0, 'texturen': 256, 'kanten': 'aus', 'nachbearbeitung': False, 'strahlen': False, 'spiegel': False, 'himmel': 0, 'partikel': .5, 'verdeckung': False, 'figuren': 1, 'detail': 1, 'modus': 'krone', 'privat': True, 'schwere': 0}
if fein: E.update({'stufe': 'maximal', 'skala': 1, 'schatten': 4, 'sicht': 1100, 'gras': 260000, 'texturen': 1024, 'kanten': 'msaa', 'nachbearbeitung': True, 'strahlen': True, 'himmel': 1, 'verdeckung': True, 'figuren': 4, 'detail': 5})
LENK = """()=>{const s=krone.spiel,k=s.k,j=s.jagd;if(!j||!s.ich)return {tot:1};let z=null,d=1e9;if(j.k)z=j.k[0]===s.m.id?null:[j.k[1],j.k[3]];else if(j.n>=3)z=[0,4.4];else for(const q of j.s){const e=Math.hypot(q[1]-k.x,q[3]-k.z);if(e<d&&!(window.nein||=new Set()).has(q[0])){d=e;z=[q[1],q[3],q[0]]}}
if(!z)return {halt:1,j};d=Math.hypot(z[0]-k.x,z[1]-k.z);s.gier=Math.atan2(z[0]-k.x,z[1]-k.z)+(window.um||0);s.neig=-.06;return {d,id:z[2],n:j.n,f:j.f,k:j.k,z:j.z,p:[k.x,k.y,k.z],m:k.modus,l:s.ich.l}}"""
def f(g, d):
    b = lambda n: g.screenshot(path=str(S / (n + '.png')), timeout=120000)
    time.sleep(2); b('k0')
    g.click('[data-tu=los]'); g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=160000); time.sleep(4)
    if not g.evaluate("()=>!!document.pointerLockElement"): g.mouse.click(700, 400); time.sleep(.5)
    try: g.wait_for_function("(()=>{const s=krone.spiel,j=s.jagd;return !s.flug?.[4]||(j&&Math.min(...j.s.map(q=>Math.hypot(q[1]-s.flug[0],q[3]-s.flug[2])))<150)})()", timeout=22000)
    except Exception: pass
    g.keyboard.press('Space', delay=400); g.keyboard.down('KeyW'); t0 = time.time(); alt = None; n0 = -1; fest = 0; bild = set()
    while time.time() - t0 < 330:
        z = g.evaluate(LENK)
        if z.get('tot'): time.sleep(.5); bild or None; continue
        if z.get('halt'):
            if 'halt' not in bild: bild.add('halt'); time.sleep(2); b('k3'); print('Krone!', round(time.time() - t0), z['j']['k'], z['j']['z'])
            if z['j']['z'] > 20: break
            time.sleep(1); continue
        if z['n'] != n0: n0 = z['n']; print(round(time.time() - t0), 'Splitter', n0, z['l']); 
        if z['m'] == 'fuss' and z['d'] < 14 and 'nah' not in bild: bild.add('nah'); b('k1')
        if z['n'] == 3 and z['d'] < 22 and 'schm' not in bild: bild.add('schm'); b('k2')
        if z['n'] == 3 and z['d'] < 1.2: g.keyboard.up('KeyW')
        else: g.keyboard.down('KeyW')
        p = z['p']
        if z['m'] == 'fuss' and alt and abs(p[0] - alt[0]) + abs(p[2] - alt[2]) < .25 and z['d'] > 1.2:
            fest += 1; g.keyboard.press('Space', delay=60)
            if fest % 4 == 3: g.evaluate("x=>window.um=x", 1.5 if fest % 8 < 4 else -1.5); time.sleep(.9); g.evaluate("window.um=0")
            if fest > 40 and z['id']: g.evaluate("i=>nein.add(i)", z['id']); fest = 0
        alt = p; time.sleep(.25)
    g.keyboard.up('KeyW'); b('k4'); print(g.evaluate("()=>[krone.spiel.jagd,krone.spiel.ich?.l]"))
if __name__ == '__main__': lauf(f, einst=E, groesse=(1440, 810))
