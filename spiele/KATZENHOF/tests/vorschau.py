import time
from probe import *
from rundgang import stand


def f(g):
    g.click("#weiter")
    time.sleep(3)
    g.evaluate("()=>{const z=[[21.79, 15.23, 'sitzen', 5.79], [23.14, 16.43, 'sitzen', 5.54], [21.54, 14.23, 'gehen', 6.14], [24.24, 16.38, 'schlafen', 5.34], [22.77, 14.59, 'sitzen', 5.84], [24.08, 15.51, 'gehen', 5.04]];kh.katzen().forEach((k,i)=>{const [x,y,l,a]=z[i];k.x=x;k.y=y;k.lage=l;k.gier=a;k.weg=[];k.bild=function(dt,s,sp){this.uhr+=dt;this.v=l=='gehen'?1.2:0;this.stellen(dt,sp)}});Object.assign(kh.sp,{x:23,y:15.2,gier:5.55});Object.assign(kh.blick,{gier:2.5,neig:.13,weit:4.6,ist:4.6});kh.s.zeit=.7;kh.himmel.stand=-9;document.getElementById('hud').style.display='none';document.getElementById('blasen').style.display='none'}")
    time.sleep(5)
    bild(g, "vorschau")


if __name__ == "__main__":
    print("Fehler:", lauf(f, "episch", stand(), (1280, 720)))
