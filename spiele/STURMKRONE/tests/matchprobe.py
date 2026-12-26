from probe import *
E1 = {'stufe': 'hoch', 'skala': 1, 'schatten': 2, 'sicht': 380, 'gras': 12000, 'texturen': 256, 'kanten': 'msaa', 'nachbearbeitung': True, 'partikel': 1, 'verdeckung': False, 'figuren': 2, 'detail': 1.4, 'automatik': False, 'modus': 'solo', 'privat': True, 'schwere': 1, 'fps': True}
def zustand(g): return g.evaluate("""()=>{const s=krone.spiel,k=s.k,i=s.ich;return i?{ph:s.phase,p:[k.x,k.y,k.z].map(x=>+x.toFixed(1)),modus:k.modus,gl:k.gleiter,l:i.l,sch:i.sch,slot:i.slot,inv:i.inv,mat:i.mat,sitz:i.sitz,n:s.n,fps:Math.round(krone.hud.fpsz),tri:krone.buehne.r.info.render,offen:s.offen.length,fe:s.fehler.length()}:{ph:s.phase,zu:s.zu,n:s.n,fps:Math.round(krone.hud.fpsz)}}""")
def f(g, d):
    g.click('[data-tu=los]'); time.sleep(3); g.screenshot(path=str(S/'s1.png'))
    g.wait_for_function("krone.spiel.phase!=='lobby'", timeout=60000); time.sleep(6)
    g.screenshot(path=str(S/'s2.png')); print(zustand(g))
    g.keyboard.press('Space', delay=150); time.sleep(3); g.screenshot(path=str(S/'s3.png')); print(zustand(g))
    g.keyboard.down('KeyW'); time.sleep(4); g.screenshot(path=str(S/'s4.png')); print(zustand(g))
    for i in range(40):
        z = zustand(g)
        if z.get('modus') == 'fuss': break
        time.sleep(1)
    time.sleep(2); g.screenshot(path=str(S/'s5.png')); print(zustand(g))
    g.keyboard.up('KeyW'); time.sleep(.5)
    g.mouse.down(); time.sleep(1.2); g.screenshot(path=str(S/'s6.png')); g.mouse.up(); print(zustand(g))
    g.keyboard.press('KeyM'); time.sleep(.5); g.screenshot(path=str(S/'s7.png')); g.keyboard.press('KeyM')
    g.keyboard.press('KeyB'); time.sleep(.4); g.screenshot(path=str(S/'s8.png')); print(zustand(g))
lauf(f, einst=E1)
