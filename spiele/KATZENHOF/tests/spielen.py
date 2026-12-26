import time
from probe import *


def dreh(g, x, y, abstand):
    for _ in range(400):
        z = g.evaluate("([x,y,a])=>{const s=kh.sp,dx=x-s.x,dy=y-s.y,d=Math.hypot(dx,dy);kh.blick.gier=Math.atan2(dx,dy);kh.blick.ruhe=9;return d<a}", [x, y, abstand])
        if z:
            g.keyboard.up("w")
            return True
        g.keyboard.down("w")
        time.sleep(0.05)
    g.keyboard.up("w")
    return False


def tat(g):
    return g.evaluate("()=>kh.tat()?.t||''")


def f(g):
    g.click("#weiter")
    time.sleep(2)
    k = g.evaluate("()=>{const k=kh.katzen()[0];k.warte=999;k.lage='sitzen';k.weg=[];return [k.x,k.y]}")
    print("zu Mimi", dreh(g, 9, 12.5, 0.5), dreh(g, k[0], k[1], 1.0), tat(g))
    g.keyboard.press("e")
    time.sleep(0.8)
    print(g.evaluate("()=>[kh.s.vorrat.futter,kh.s.katzen[0].herz,document.getElementById('meldung').textContent]"))
    print("zum Beet", dreh(g, 9, 12.5, 0.5), dreh(g, 23.5, 12.6, 0.4), dreh(g, 23.5, 11.5, 0.7), tat(g))
    for n in ("säen", "gießen"):
        g.keyboard.press("e")
        time.sleep(0.9)
        print(n, g.evaluate("()=>[...kh.s.pflanzen]"), tat(g))
    for tag in range(2):
        g.keyboard.press("Space")
        time.sleep(3.6)
        g.keyboard.press("e")
        time.sleep(0.9)
        print("Tag", g.evaluate("()=>[kh.s.tag,[...kh.s.pflanzen],kh.s.vorrat]"))
    g.keyboard.press("1")
    print("Haus blockiert", dreh(g, 18.5, 11, 0.5), dreh(g, 18.5, 7, 0.6))
    vorher = g.evaluate("()=>{kh.s.muenzen=6;return kh.S.schreiben(kh.s).length}")
    g.keyboard.press("Tab")
    g.keyboard.press("1")
    time.sleep(1)
    print("Zaun", g.evaluate("()=>[kh.s.gebaut,kh.s.katzen.map(k=>k.id),document.getElementById('aufgabe').textContent]"))
    g.keyboard.press("Escape")
    g.reload()
    g.wait_for_selector("#knoepfe:not([hidden])", timeout=120000)
    print("neu geladen:", g.inner_text("#lade"), g.inner_text("#knoepfe"))


print("Fehler:", lauf(f, "niedrig"))
