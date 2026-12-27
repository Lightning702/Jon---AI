from probe import *
from matchprobe_z import zustand, E1
E1 = {**E1, 'modus': 'uebung'}
ZIEL = """(art)=>{const s=krone.spiel;clearInterval(window.zi);window.zd=1e9;let b=null,bd=1e9;const q=art==='kapsel'?[...s.kapseln.values()].filter(k=>k.voll):art==='truhe'?[...s.truhen.values()].filter(k=>!k.auf&&k.y>0):[...s.raum.teile.values()].map(t=>t.t).filter(t=>t&&t.y>1&&s.raum.g.hoehe(t.x,t.z)>1);for(const k of q){const d=Math.hypot(k.x-s.k.x,k.z-s.k.z);if(d<bd){bd=d;b=k}}window.zp=b;window.zi=setInterval(()=>{const k=s.k;s.gier=Math.atan2(b.x-k.x,b.z-k.z);const d=Math.hypot(b.x-k.x,b.z-k.z);s.neig=k.modus==='luft'?-Math.atan2(k.y-b.y,d):-.12;window.zd=d},30);return [b.x,b.y,b.z,bd]}"""
def zu(g, art, nah, t=90):
    print(art, g.evaluate(ZIEL, art)); g.keyboard.down('KeyW'); g.keyboard.down('ShiftLeft')
    e = time.time() + t; w = 0
    while time.time() < e:
        if (g.evaluate("window.zd") or 1e9) < nah and g.evaluate("krone.spiel.k.modus") == 'fuss': break
        w += 1
        if w % 12 == 0: g.keyboard.press('Space', delay=80)
        time.sleep(.1)
    g.keyboard.up('KeyW'); g.keyboard.up('ShiftLeft'); g.evaluate("clearInterval(zi)"); print('nah', g.evaluate("zd"))
def start(g):
    g.click('[data-tu=los]')
    g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=60000); time.sleep(2)
def f(g, d):
    b = lambda n: g.screenshot(path=str(S/(n+'.png')))
    start(g); time.sleep(9)
    g.keyboard.press('Space', delay=150); time.sleep(1); g.evaluate(ZIEL, 'kapsel'); time.sleep(4); b('s1')
    zu(g, 'kapsel', 1.8)
    g.keyboard.press('Digit2'); time.sleep(.5); g.mouse.down(button='right'); time.sleep(.6); g.mouse.down(); time.sleep(.5); b('s2'); g.mouse.up(); g.mouse.up(button='right'); print(zustand(g))
    g.keyboard.press('Digit5'); time.sleep(.6); g.evaluate("krone.spiel.neig=-.16"); g.mouse.down(); time.sleep(.45); b('s3'); g.mouse.up(); time.sleep(.6)
    g.keyboard.press('KeyE'); time.sleep(1.4); b('s4')
    for i in range(4):
        if zustand(g)['sitz']: break
        g.keyboard.press('KeyE'); time.sleep(.6)
    print(zustand(g)); g.keyboard.down('KeyW'); time.sleep(3.5); g.keyboard.down('KeyA'); time.sleep(.5); b('s5'); g.keyboard.up('KeyA'); time.sleep(2); b('s6'); g.keyboard.up('KeyW'); print(zustand(g), g.evaluate("[...krone.spiel.wagen.values()].map(w=>[w.art,w.tempo,w.hp])"))
    g.keyboard.down('Space'); time.sleep(2); g.keyboard.up('Space'); g.keyboard.press('KeyE'); time.sleep(.8)
    zu(g, 'truhe', 2.0, 60); b('s7'); g.keyboard.press('KeyE'); time.sleep(.9); b('s8'); print(zustand(g))
if __name__ == '__main__': lauf(f, einst=E1)
