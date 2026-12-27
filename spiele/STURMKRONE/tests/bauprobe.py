from probe import *
from PIL import Image
ALT, T0 = subprocess.Popen, time.time()
subprocess.Popen = lambda a, **k: ALT([a[0], str(W / 'tests' / 'bauserver.mjs')] + a[2:], **k)
from matchprobe_z import zustand, E1
E1 = {**E1, 'modus': 'uebung', 'stufe': 'niedrig', 'skala': 1, 'gras': 0, 'sicht': 160, 'schatten': 2, 'kanten': 'fxaa', 'nachbearbeitung': False}
FORMEN = """([zeilen,n])=>{const s=krone.spiel,k=s.k,X=Math.round(k.x/4)*4+2,Z=Math.round(k.z/4)*4+2,Y=Math.round(k.y/3)*3;let id=9e6;
  window.galerie=[];zeilen.forEach(([t,vs,h],z)=>vs.forEach((v,i)=>galerie.push(s.teilDazu([id++,t,X+i*5.2,Y+60+h,Z,0,v]).id)));
  s.kameraFuehren=()=>{const c=s.kamera;c.fov=40;c.updateProjectionMatrix();c.position.set(X+window.blickort[0],Y+60+window.blickort[1],Z+window.blickort[2]);c.lookAt(X+13,Y+60+window.blickort[3],Z);c.updateMatrixWorld()};return[X,Y,Z]}"""
def galerie(g):
    aus = []
    for n, (zeilen, ort) in enumerate([
        ([(27, [11, 38, 27, 23, 448, 400], 4.4), (33, [200, 416, 7, 407, 18, 16], 0)], (13, 7, 27, 3.8)),
        ([(32, [1, 3, 6, 7, 9, 14], 5), (42, [1, 3, 7, 9, 14, 6], 0)], (13, 12, 24, 2.6)),
        ([(31, [1, 2, 9, 14, 17, 22], 5), (43, [3, 8, 11, 14, 19, 24], 0)], (13, 10, 25, 3.2)),
    ]):
        g.evaluate("()=>{for(const i of window.galerie||[])krone.spiel.teilFort(i)}")
        g.evaluate("(o)=>{window.blickort=o}", ort)
        g.evaluate(FORMEN, [[list(z) for z in zeilen], n])
        time.sleep(.5)
        aus.append(spielbild(g))
    B = Image.new('RGB', (aus[0].width, sum(b.height for b in aus)))
    y = 0
    for b in aus: B.paste(b, (0, y)); y += b.height
    B.save(S / 'bauformen.png')
LANG = """(ms)=>{const n=krone.netz,r=n.rufen.bind(n),s=n.sagen.bind(n);n.rufen=(e,m)=>setTimeout(()=>r(e,m),ms);n.sagen=(o)=>{const k=JSON.parse(JSON.stringify(o));setTimeout(()=>s(k),ms)}}"""
def stand(g, d):
    time.sleep(1.4)
    da = g.evaluate("()=>{const s=krone.spiel;return{plan:[...s.plan.entries()].filter(([,t])=>t.wer===s.leute.get(s.m.id).team).map(([k,t])=>[k,t.id,t.t,t.v||0,t.d]).sort(),vorab:s.vorab.size,offen:s.offen.filter(e=>e.n).length,nr:s.baunr,y:s.k.y}}")
    dort = json.loads((d / 'plan.json').read_text())
    print(f"  hier {len(da['plan'])}, Server {len(dort)}, gleich {sorted(da['plan']) == sorted(dort)}, vorab {da['vorab']}, offen {da['offen']}, Nummer {da['nr']}, y {da['y']:.2f}", flush=True)
def turbo(g, d):
    g.evaluate("""()=>{const s=krone.spiel;window.werte={sprung:0,klick:[]};const f=s.setzen.bind(s);s.setzen=()=>{const v=s.plan.size,a=performance.now();f();if(s.plan.size>v)werte.klick.push(performance.now()-a)};const n=s.nachgleiten.bind(s);s.nachgleiten=(v)=>{const k=s.k;werte.sprung=Math.max(werte.sprung,Math.hypot(v[0]-k.x,v[1]-k.y,v[2]-k.z));n(v)}}""")
    werte = lambda: g.evaluate("()=>{const w=werte,r=[w.klick.length,+(w.klick.reduce((a,b)=>a+b,0)/Math.max(1,w.klick.length)).toFixed(2),+w.sprung.toFixed(3)];w.klick=[];w.sprung=0;return r}")
    for ms in (0, 70):
        if ms: g.evaluate(LANG, ms); time.sleep(.4)
        print('Verzögerung', ms * 2, 'ms', flush=True)
        g.evaluate("()=>{krone.spiel.gier=0;krone.spiel.neig=-.2}"); g.keyboard.press('KeyZ'); time.sleep(.1)
        g.mouse.down()
        for i in range(24): g.evaluate("(i)=>{krone.spiel.gier=i*.2618}", i); time.sleep(.045)
        g.mouse.up(); print(' Wände im Kreis: gesetzt, ms je Teil, größter Sprung', werte()); stand(g, d)
        g.evaluate("()=>{krone.spiel.neig=-.9}"); g.keyboard.press('CapsLock'); time.sleep(.1); g.mouse.down(); g.keyboard.down('Space')
        time.sleep(2.6); g.keyboard.up('Space'); g.mouse.up(); print(' Treppen im Sprung', werte()); stand(g, d)
        spielbild(g).save(S / f'turbo{ms}.png')
        g.evaluate("()=>{krone.spiel.neig=.1;krone.spiel.gier=0}"); g.keyboard.press('CapsLock'); g.keyboard.down('KeyW'); g.keyboard.down('ShiftLeft'); g.mouse.down(); time.sleep(2.2); g.mouse.up(); g.keyboard.up('KeyW'); g.keyboard.up('ShiftLeft')
        print(' Rampenlauf', werte()); stand(g, d)
        g.keyboard.press('KeyQ')
        g.evaluate("()=>{krone.spiel.gier+=3.14159}"); time.sleep(.2)
def f(g, d):
    g.click('[data-tu=los]')
    g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'&&krone.spiel.k.modus==='fuss'", timeout=60000); time.sleep(.6)
    if not g.evaluate("()=>!!document.pointerLockElement"): g.mouse.click(520, 300); time.sleep(.3)
    print(round(time.time() - T0), zustand(g), flush=True)
    if 'galerie' in sys.argv: galerie(g)
    if 'turbo' in sys.argv: turbo(g, d)
if __name__ == '__main__': lauf(f, (1040, 560), einst=E1)
