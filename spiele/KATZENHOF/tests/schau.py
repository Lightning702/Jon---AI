import time
from probe import *


def f(g):
    time.sleep(3)
    bild(g, "a_start")
    g.click("#weiter")
    time.sleep(4)
    bild(g, "a_spiel")
    g.evaluate("()=>{Object.assign(kh.sp,{x:8.3,y:11,gier:-2.4});kh.blick.gier=-2.6;kh.blick.weit=4.5;kh.blick.neig=.25;const k=kh.katzen()[0];k.x=7.6;k.y=10.4;k.weg=[];k.lage='sitzen';k.warte=99;k.gier=.8}")
    time.sleep(4)
    bild(g, "a_katze")


print("Fehler:", lauf(f, sys.argv[1] if len(sys.argv) > 1 else "hoch"))
