from fahrprobe import *
def f(g, d):
    start(g); time.sleep(9)
    g.keyboard.press('Space', delay=150); time.sleep(1); zu(g, 'kapsel', 1.8)
    p = lambda n: print(n, g.evaluate("()=>{const s=krone.spiel,k=s.k;return JSON.stringify([s.ich?.sitz,k.modus,k.x.toFixed(2),k.y.toFixed(2),k.z.toFixed(2),k.vx.toFixed(1),k.vz.toFixed(1),[...s.wagen.values()].map(w=>[w.x.toFixed(1),w.y.toFixed(1),w.z.toFixed(1),w.tempo])])}"))
    p('a'); g.keyboard.press('KeyE'); time.sleep(1); p('kapsel'); g.keyboard.press('KeyE'); time.sleep(.7); p('ein?')
    if not g.evaluate("krone.spiel.ich.sitz"): g.keyboard.press('KeyE'); time.sleep(.6); p('ein')
    g.keyboard.down('KeyW'); time.sleep(2); g.keyboard.up('KeyW'); p('faehrt'); g.keyboard.down('Space'); time.sleep(3); g.keyboard.up('Space'); p('steht')
    g.keyboard.press('KeyE'); time.sleep(.8); p('raus'); g.keyboard.down('KeyW'); time.sleep(1); p('lauf'); time.sleep(1); p('lauf'); g.keyboard.up('KeyW'); g.screenshot(path=str(S/'s1.png'))
    zu(g, 'truhe', 2.0, 45); g.screenshot(path=str(S/'s2.png')); g.keyboard.press('KeyE'); time.sleep(.9); g.screenshot(path=str(S/'s3.png')); p('x')
    g.keyboard.press('Digit1'); g.mouse.down(); time.sleep(.35);  g.screenshot(path=str(S/'s4.png')); g.mouse.up()
lauf(f, einst=E1)
