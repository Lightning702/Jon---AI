from probe import *
from matchprobe_z import zustand
E = {'fassung': 5, 'stufe': 'mittel', 'skala': .6, 'schatten': 1, 'sicht': 220, 'gras': 0, 'texturen': 256, 'kanten': 'aus', 'nachbearbeitung': False, 'strahlen': False, 'spiegel': False, 'himmel': 0, 'partikel': .5, 'verdeckung': False, 'figuren': 1, 'detail': 1, 'modus': 'uebung', 'privat': True, 'fps': True}
ZIEL = """()=>{const s=krone.spiel,k=s.k;let b=null,bd=1e9;for(const q of s.beute.values()){if(q.art[3]==='_'||(window.nein||=new Set()).has(q.id))continue;const d=Math.hypot(q.x-k.x,q.z-k.z)+Math.abs(q.y-k.y)*6;if(d<bd){bd=d;b=q}}if(!b)return null;s.gier=Math.atan2(b.x-k.x,b.z-k.z);s.neig=-.3;return {id:b.id,art:b.art,d:Math.hypot(b.x-k.x,b.z-k.z),dy:b.y-k.y}}"""
def f(g, d):
    print(g.evaluate("()=>{const e=krone.menue.k.ausruestung;return e.outfit}"))
    g.click('[data-tu=los]'); g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=90000); time.sleep(1)
    if not g.evaluate("()=>!!document.pointerLockElement"): g.mouse.click(700, 400); time.sleep(.5)
    if zustand(g)['modus'] == 'luft':
        g.evaluate("()=>{const s=krone.spiel,k=s.k;s.gier=Math.atan2(-k.x,-k.z);s.neig=-.9}"); g.keyboard.press('Space', delay=150); g.keyboard.down('KeyW')
        g.evaluate("""()=>{const s=krone.spiel,k=s.k,o=s.welt.orte.filter(o=>['kronstadt','lindenhain','stahlwerk','altwerk'].includes(o.id)).sort((a,b)=>Math.hypot(a.x-k.x,a.z-k.z)-Math.hypot(b.x-k.x,b.z-k.z))[0];window.hin=setInterval(()=>{if(k.modus!=='luft')return clearInterval(hin);const d=Math.hypot(o.x-k.x,o.z-k.z);s.gier=Math.atan2(o.x-k.x,o.z-k.z);s.neig=d<30?-1.3:-.7},100)}""")
        g.wait_for_function("krone.spiel.k.modus==='fuss'", timeout=90000); g.keyboard.up('KeyW')
    print(zustand(g)); gut = schlecht = weit = 0
    for n in range(8):
        z = None
        for i in range(60):
            z = g.evaluate(ZIEL)
            if not z or z['d'] < 1.8: break
            g.keyboard.down('KeyW')
            if i % 12 == 11: g.keyboard.press('Space')
            time.sleep(.12)
        g.keyboard.up('KeyW')
        if not z: print('nichts mehr'); break
        if z['d'] >= 1.8: weit += 1; g.evaluate("i=>nein.add(i)", z['id']); continue
        ziel = g.evaluate("()=>{const q=krone.spiel.greifbar();return q&&[q.o?.id,q.text]}"); vor = g.evaluate("()=>JSON.stringify(krone.spiel.ich.inv)")
        g.keyboard.press('KeyE', delay=40); time.sleep(.45)
        weg = ziel and g.evaluate("i=>!krone.spiel.beute.has(i)", ziel[0]); gut += bool(weg); schlecht += not weg
        if not weg: print('NICHT', z, ziel, vor, g.evaluate("()=>JSON.stringify(krone.spiel.ich.inv)"), g.evaluate("()=>krone.hud.sperrt()"))
        if n == 2: g.screenshot(path=str(S / 'griff.png'))
    print('gut', gut, 'schlecht', schlecht, 'nicht erreicht', weit, zustand(g))
    print('Outfit im Match', g.evaluate("()=>krone.spiel.leute.get(krone.spiel.m.id).kos.outfit"))
if __name__ == '__main__': lauf(f, einst=E, groesse=(1280, 720))
