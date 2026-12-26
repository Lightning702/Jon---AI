import subprocess
from probe import *
from matchprobe_z import E1
os.environ['ORT'] = sys.argv[1]
name = sys.argv[2]
alt = subprocess.Popen
def neu(a, **k):
    a[1] = str(W / 'tests' / 'trachtserver.mjs')
    return alt(a, **k)
subprocess.Popen = neu
MISS = '''(s)=>new Promise((r)=>{const l=[];let v=performance.now();const f=(t)=>{const n=performance.now();l.push(n-v);v=n;if(l.reduce((a,b)=>a+b,0)<s*1000)requestAnimationFrame(f);else{l.shift();l.sort((a,b)=>a-b);r({bilder:l.length,mittel:+(l.reduce((a,b)=>a+b,0)/l.length).toFixed(1),median:+l[l.length>>1].toFixed(1)})}};requestAnimationFrame(f)})'''
def f(g, d):
    g.click('[data-tu=los]'); g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=90000); time.sleep(1.5)
    if g.evaluate("krone.spiel.k.modus") != 'fuss':
        g.evaluate("()=>{const s=krone.spiel,k=s.k;s.gier=Math.atan2(-k.x,-k.z);s.neig=-.9}"); g.keyboard.press('Space', delay=150); g.keyboard.down('KeyW')
        g.wait_for_function("krone.spiel.k.modus==='fuss'", timeout=60000); g.keyboard.up('KeyW')
    time.sleep(2)
    for i, w in enumerate((0.4, 2.0, 3.6)):
        g.evaluate("(w)=>{krone.spiel.gier=w;krone.spiel.neig=-.06}", w); time.sleep(.8)
        print(name, w, g.evaluate(MISS, float(os.environ.get("DAUER", 4)))); g.screenshot(path=str(S / f'm_{name}_{i}.png'))
lauf(f, einst={**E1, 'modus': 'uebung'})
