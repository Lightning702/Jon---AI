from probe import *
from matchprobe_z import zustand, E1
import sys
E1 = {**E1, 'modus': sys.argv[1] if len(sys.argv) > 1 else 'schnell', 'schwere': 0, 'stufe': 'mittel', 'gras': 4500, 'schatten': 1, 'kanten': 'fxaa', 'sicht': 260}
AUTO = """()=>{const s=krone.spiel;window.log=[];for(const e of ['traf','getroffen','aus','sieg','ergebnis','sturmzieht','punkte'])krone.netz.auf(e,m=>{if(e!=='aus'||m.von===s.m.id||m.id===s.m.id)log.push([e,JSON.stringify(m).slice(0,150)])});let u=0;
window.az=setInterval(()=>{const k=s.k,t=s.tasten;if(!s.ich){return}u++;let b=null,bd=70;
 for(const f of s.leute.values()){if(f.id===s.m.id||f.team===s.leute.get(s.m.id)?.team||f.fl&16)continue;const d=Math.hypot(f.x-k.x,f.z-k.z);if(d<bd){bd=d;b=f}}
 window.gegner=b?bd:null;
 const wi=s.ich.inv.findIndex(x=>x&&/pistole|mp|gewehr|flinte|schuetze/.test(x[0])&&(x[2]||s.ich.mun.some(m=>m)));let wz=null;if(wi<0&&k.modus==='fuss'){let wd=1e9;for(const q of [...[...s.beute.values()].filter(q=>/pistole|^mp$|gewehr|flinte|schuetze/.test(q.art)),...[...s.truhen.values()].filter(c=>!c.auf&&c.y>0)]){const d=Math.hypot(q.x-k.x,(q.y-k.y)*3,q.z-k.z);if(d<wd&&!(window.pech||=new Set).has(q)){wd=d;wz=q}}if(wz){if(wd<2.4&&u%5===0)krone.netz.sagen({a:'nutzen'});if(wz===window.wa)window.wn++;else{window.wa=wz;window.wn=0}if(window.wn>250)window.pech.add(wz)}}
 if(k.modus==='luft'){const g=Math.atan2(-k.x,-k.z);s.gier=g;s.neig=-.7;t.add('KeyW');return}
 const auge=[k.x,k.y+1.6,k.z];let frei=false;if(b){const d=[b.x-k.x,b.y+1.1-auge[1],b.z-k.z],l=Math.hypot(...d);frei=s.raum.strahl(auge,d.map(x=>x/l),l,false).t>=l-.5}
 if(b&&frei&&(wi>=0||bd<3)){const c=s.kamera.position,dx=b.x-c.x,dy=b.y+1.15-c.y,dz=b.z-c.z;s.gier=Math.atan2(dx,dz);s.neig=Math.atan2(dy,Math.hypot(dx,dz));if(wi>=0&&s.ich.slot!==wi+1)krone.netz.sagen({a:'slot',i:wi+1});s.maus=bd<45?(u%12<9?3:2):0;bd>20?t.add('KeyW'):t.delete('KeyW');t.delete('ShiftLeft')}
 else{s.maus=0;const st=s.sturm;const zx=wz?wz.x:b?b.x:(st?st.x2:0),zz=wz?wz.z:b?b.z:(st?st.z2:0);if(u%25<20)s.gier=Math.atan2(zx-k.x,zz-k.z)+(s.haengt?1.2:0);s.neig=0;t.add('KeyW');t.add('ShiftLeft');if(u%30===0){const v=Math.hypot(k.x-(s.lx||0),k.z-(s.lz||0));s.haengt=v<2;s.lx=k.x;s.lz=k.z;if(s.haengt){t.add('Space');setTimeout(()=>t.delete('Space'),150)}}}
},60)}"""
def f(g, d):
    b = lambda n: g.screenshot(path=str(S/(n+'.png')))
    g.click('[data-tu=los]')
    g.wait_for_function("krone.spiel.ich&&krone.spiel.phase!=='lobby'", timeout=60000); time.sleep(5)
    g.evaluate(AUTO); g.keyboard.press('Space', delay=150)
    n = 1; e = time.time() + 560; letzt = 0; al = 0; fp = []
    while time.time() < e:
        time.sleep(.25)
        z = g.evaluate("()=>({g:window.gegner,m:krone.spiel.maus,ich:!!krone.spiel.ich,ph:krone.spiel.phase,l:log.splice(0),n:krone.spiel.n,f:krone.hud.fpsz,e:!document.querySelector('#ergebnis').hidden,modus:krone.spiel.k.modus})")
        fp.append(z['f'])
        for q in z['l']: print(round(time.time() - e + 560), z['n'], *q)
        if z['m'] & 1 and time.time() - letzt > 9 and n < 5: b(f's{n}'); n += 1; letzt = time.time()
        if any(q[0] == 'traf' for q in z['l']) and n < 6 and time.time() - al > 5: b(f's{n}'); n += 1; al = time.time()
        if z['e']: time.sleep(.6); b('s8'); break
        if not z['ich'] and z['ph'] != 'ende' and z['modus'] != 'x' and n < 7 : time.sleep(.5); b('s6'); n = 7
        if z['ph'] == 'ende' and n < 9: time.sleep(2.5); b('s7'); n = 9
    print('fps', min(fp), sum(fp) / len(fp), zustand(g))
    if g.locator('[data-t=zusehen]').count(): g.click('[data-t=zusehen]'); time.sleep(2); b('s9')
if __name__ == '__main__': lauf(f, einst=E1)
