import json
import time
from probe import *

IDS = ["mimi", "ruru", "pepp", "kiki", "nino", "smoo"]


def stand():
    pf = []
    for y in range(8, 12):
        for x in range(22, 31):
            i = (x - 22) // 3
            sorte = "weizen" if y > 9 else "minze"
            pf.append([f"{x},{y}", {"sorte": sorte, "stufe": min([1, 2, 2][i] if sorte == "minze" else [1, 2, 3][i], 3), "nass": x % 2 == 0}])
    return {"tag": 12, "zeit": 0.5, "muenzen": 31, "vorrat": {"minze": 7, "weizen": 5, "futter": 6}, "gebaut": {k: True for k in ("zaun", "brunnen", "scheune", "beet", "feuer")}, "schritt": 9, "stat": {"gehackt": 1, "geerntet": 5, "futter": 2, "wuensche": 9}, "pflanzen": pf, "seiten": {k: True for k in IDS[:5]}, "katzen": [{"id": k, "herz": 3 if i < 5 else 2, "x": 20 * 16 + i * 14, "y": 13 * 16} for i, k in enumerate(IDS)]}


def stell(g, x, y, gier, bg, w, n, t=None):
    g.evaluate("([x,y,a,b,w,n,t])=>{Object.assign(kh.sp,{x,y,gier:a});Object.assign(kh.blick,{gier:b,weit:w,neig:n,ist:w});if(t){kh.s.zeit=t;kh.himmel.stand=-9}}", [x, y, gier, bg, w, n, t])
    time.sleep(2.5)


def f(g):
    g.click("#weiter")
    time.sleep(3)
    g.evaluate("()=>{kh.katzen().forEach((k,i)=>{k.x=16.6+i*.85;k.y=15.2+(i%2)*.5;k.weg=[];k.lage=['sitzen','gehen','schlafen','sitzen','gehen','sitzen'][i];k.warte=99;k.gier=3.3-i*.1;k.blick=null;k.bild=k.lage=='gehen'?function(dt,s,sp){this.uhr+=dt;this.v=1.2;this.stellen(dt,sp)}:k.bild})}")
    stell(g, 18.6, 12.9, 0.0, 0.05, 2.6, 0.12)
    g.evaluate("()=>{kh.figur.wurzel.visible=false}")
    time.sleep(1)
    bild(g, "c_katzen")
    g.evaluate("()=>{kh.figur.wurzel.visible=true;kh.katzen().forEach(k=>{delete k.bild;k.weg=[];k.lage='sitzen';k.warte=.1})}")
    g.evaluate("()=>{kh.s.zeit=.9}")
    for n in ("hof", "katzen", "buch", "stand", "menue"):
        g.evaluate("n=>kh.tafel(n)", n)
        time.sleep(0.4)
        bild(g, "t_" + n)
    g.evaluate("()=>{kh.zu();kh.s.seiten.smoo=true;kh.sp.x=19.5;kh.sp.y=19.6;kh.sp.gier=0}")
    time.sleep(0.5)
    print(g.evaluate("()=>kh.tat()?.t"))
    g.keyboard.press("e")
    time.sleep(7)
    bild(g, "b_fest")
    time.sleep(25)
    print("nach dem Fest", g.evaluate("()=>[document.getElementById('hud').hidden,document.getElementById('aufgabe').textContent]"))


if __name__ == "__main__":
    print("Fehler:", lauf(f, sys.argv[1] if len(sys.argv) > 1 else "hoch", stand()))
