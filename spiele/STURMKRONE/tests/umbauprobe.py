from probe import *
ALT, T0 = subprocess.Popen, time.time()
subprocess.Popen = lambda a, **k: ALT([a[0], str(W / 'tests' / 'bauserver.mjs')] + a[2:], **k)
from matchprobe_z import zustand, E1
E1 = {**E1, 'modus': 'uebung', 'stufe': 'niedrig', 'skala': 1, 'gras': 0, 'sicht': 160, 'schatten': 1, 'kanten': 'fxaa', 'nachbearbeitung': False, 'fassung': 4}
BLICK = "([x,y,z])=>{const s=krone.spiel,c=s.kamera.position;for(let i=0;i<1;i++){s.gier=Math.atan2(x-c.x,z-c.z);s.neig=Math.atan2(y-c.y,Math.hypot(x-c.x,z-c.z))}}"
FELD = "(q)=>{const s=krone.spiel,r=s.raster;r.updateMatrixWorld(true);const g=r.children[q].geometry.attributes.position,v=r.position.clone().set(0,0,0);for(let i=0;i<4;i++){v.x+=g.getX(i)/4;v.y+=g.getY(i)/4;v.z+=g.getZ(i)/4}return r.localToWorld(v).toArray()}"
NEU = "(f)=>{const l=[...krone.spiel.plan.values()].filter(t=>t.form===f);const t=l[l.length-1];return t&&{id:t.id,p:[t.x,t.y,t.z],v:t.v,d:t.d,n:t.t}}"
def schau(g):
    g.evaluate("""()=>{const s=krone.spiel,k=s.k,y=99,X=Math.round(k.x/4)*4+2,Z=Math.round(k.z/4)*4+2;let id=9e6;
      const reihe=(n,vs,z)=>vs.forEach((v,i)=>s.teilDazu([id++,n,X+i*5.5,y-z*4.2,Z,0,v]));
      reihe(27,[9,1,7,448,75,325],0);reihe(33,[27,219,320,64,170,292],1);reihe(42,[1,3,7,9,14,6],2);reihe(32,[1,3,7,9,14,6],3);reihe(31,[2,5,9,13,17,22],4);reihe(43,[3,8,11,14,19,24],5);
      window.sicht=0;s.kameraFuehren=()=>{const c=s.kamera;c.fov=50;c.updateProjectionMatrix();if(window.sicht)c.position.set(X+30,y+2,Z-24);else c.position.set(X+8,y+4,Z+30);c.lookAt(X+13.7,y-10,Z);c.updateMatrixWorld()}}"""); time.sleep(1.2)
def f(g, d):
    b = lambda n: g.screenshot(path=str(S / (n + '.png')))
    def hin(p):
        for _ in range(5): g.evaluate(BLICK, p); time.sleep(.06)
    def feld(q): hin(g.evaluate(FELD, q))
    g.click('[data-tu=los]')
    g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=60000); time.sleep(1.2)
    if not g.evaluate("()=>!!document.pointerLockElement"): g.mouse.click(700, 400); time.sleep(.4)
    if zustand(g)['modus'] == 'luft':
        g.evaluate("()=>{const s=krone.spiel,k=s.k;s.gier=Math.atan2(-k.x,-k.z);s.neig=-.9}"); g.keyboard.press('Space', delay=150)
        g.wait_for_function("krone.spiel.k.modus==='fuss'", timeout=60000)
    time.sleep(1); print(round(time.time() - T0), zustand(g))
    for nr, (taste, form, wahl) in enumerate([('KeyZ', 'wand', [3, 0]), ('KeyT', 'boden', [1]), ('KeyV', 'dach', [0, 1]), ('CapsLock', 'rampe', [2, 3, 1])]):
        ok = None
        for gier in (nr * 1.5708, nr * 1.5708 + .6):
            g.evaluate("(a)=>{krone.spiel.gier=a;krone.spiel.neig=-.45}", gier); g.keyboard.press(taste); time.sleep(.25)
            ok = g.evaluate("()=>krone.spiel.baugut")
            if ok: break
        vor = g.evaluate(NEU, form)
        g.mouse.down(); time.sleep(.05); g.mouse.up(); time.sleep(.35)
        t = g.evaluate(NEU, form); print(round(time.time() - T0), form, ok, t)
        if not t or t == vor: b('u_' + form + '_nein'); continue
        hin([t['p'][0], t['p'][1] + (1.5 if form == 'wand' else .7 if form != 'boden' else 0), t['p'][2]])
        g.keyboard.press('KeyG'); time.sleep(.2)
        print(' offen', g.evaluate("()=>krone.spiel.umbau&&krone.spiel.umbau.t.form"))
        if not g.evaluate("()=>!!krone.spiel.umbau"): b('u_' + form + '_zu'); continue
        feld(wahl[0]); g.mouse.down(); time.sleep(.2)
        for q in wahl[1:]: feld(q); time.sleep(.2)
        b('u_' + form + '_1'); print(' wahl', g.evaluate("()=>krone.spiel.umbau?.weg"))
        g.mouse.up(); time.sleep(.35); b('u_' + form + '_2')
        print(' nach dem Loslassen offen:', g.evaluate("()=>!!krone.spiel.umbau"))
        print(' danach', g.evaluate("(i)=>{const t=krone.spiel.raum.teile.get(i)?.t;return t&&[t.v,t.d,t.t]}", t['id']), 'bau', g.evaluate("()=>krone.spiel.bau"))
        g.keyboard.press('KeyQ')
        if g.evaluate("()=>!!krone.spiel.bau"): g.keyboard.press('KeyQ')
    schau(g); b('u_schau1'); g.evaluate("()=>{window.sicht=1}"); time.sleep(.5); b('u_schau2')
if __name__ == '__main__': lauf(f, (1280, 760), einst=E1)
