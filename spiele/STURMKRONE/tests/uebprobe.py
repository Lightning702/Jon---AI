from probe import *
from matchprobe_z import zustand, E1
E1 = {**E1, 'modus': 'uebung'}
def f(g, d):
    b = lambda n: g.screenshot(path=str(S/(n+'.png')))
    g.click('[data-tu=los]')
    g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=60000); time.sleep(2)
    print(zustand(g), g.evaluate("()=>!!document.pointerLockElement"))
    if not g.evaluate("()=>!!document.pointerLockElement"):
        g.mouse.click(700, 400); time.sleep(.5); print('fang', g.evaluate("()=>!!document.pointerLockElement"), g.evaluate("()=>krone.hud.offen()"))
    if zustand(g)['modus'] == 'luft':
        g.evaluate("()=>{const s=krone.spiel,k=s.k;s.gier=Math.atan2(-k.x,-k.z);s.neig=-.9}"); g.keyboard.press('Space', delay=150); g.keyboard.down('KeyW')
        g.wait_for_function("krone.spiel.k.modus==='fuss'", timeout=60000); g.keyboard.up('KeyW')
    g.evaluate("()=>{krone.spiel.neig=-.05}"); time.sleep(.6); print(zustand(g)); b('s1')
    g.keyboard.press('Digit2'); time.sleep(.4); g.mouse.down(button='right'); time.sleep(.5); g.mouse.down(); time.sleep(.35); b('s2'); g.mouse.up(); g.mouse.up(button='right'); print(zustand(g))
    g.keyboard.press('Digit1'); g.keyboard.press('KeyQ'); time.sleep(.5); b('s3')
    g.mouse.down(); time.sleep(.3); g.mouse.up(); time.sleep(.5); g.keyboard.press('Digit3'); time.sleep(.3); g.mouse.down(); g.mouse.up(); time.sleep(.6); b('s4'); print(zustand(g))
    g.keyboard.press('KeyQ')
    g.evaluate("""()=>{const s=krone.spiel,k=s.k;let b=null,bd=1e9;for(const t of s.raum.teile.values()){const q=t.t;const n=q&&q.t;}
      }""")
    g.keyboard.down('KeyB'); time.sleep(.3); g.mouse.move(700, 250); time.sleep(.2); b('s5'); g.keyboard.up('KeyB'); time.sleep(1.5); b('s6')
    g.keyboard.press('Tab'); time.sleep(.5); b('s7'); g.keyboard.press('Escape'); time.sleep(.4); b('s8')
if __name__ == '__main__': lauf(f, einst=E1)
