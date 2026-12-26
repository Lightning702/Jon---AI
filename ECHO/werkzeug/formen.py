import sys
from pathlib import Path

WURZEL = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(WURZEL / "spiele" / "STURMKRONE" / "modelle"))
from fahrzeuge import *

ROH = WURZEL / "spiele" / "felwerk" / "modelle" / "roh"
WEISS = "#d9dbd2"
CREME = "#c9c3ac"
MINT = "#8fae9e"
GRUEN = "#5f8272"
STAHL = "#a9b0b3"
DUNKEL = "#2a2d30"
ROST = "#7a4a2c"
HOLZ = "#7b5636"
HOLZD = "#4f3624"
ROT = "#a5332b"
MESSING = "#b9974f"
BAU = {}
FEIN = {}


def modell(fn):
    BAU[fn.__name__] = fn
    return fn


def k(b, h, t, x=0, y=0, z=0, c=WEISS, st="glatt", g=0, fase=0.012, dreh=None):
    return q(b, h, t, x, y, z, c, st, g, fase, dreh)


def rr(pf, r, c=STAHL, st="metall", seg=9, **kw):
    return rohr(pf, r, seg, c, st, 0, **kw)


def rad_(r, x, y, z, b=0.03, c="#1c1d20"):
    return setz(zylinder(r, b, 16, c, "leder", 0, 0.008), zylinder(r * 0.55, b * 1.15, 12, STAHL, "metall", 0, 0.004)).drehe(z=90).bewege(x, y, z)


def rolle(x, z, r=0.05):
    return setz(rad_(r, x, r, z, 0.028), k(0.045, 0.05, 0.05, x, r * 2 + 0.005, z, STAHL, "metall"), zylinder(0.012, 0.05, 8, STAHL, "metall").bewege(x, r * 2 + 0.04, z))


def rollen(b, t, r=0.05):
    return setz(*[rolle(b * i, t * j, r) for i in (1, -1) for j in (1, -1)])


def schmutz(m, staerke=0.35, hoehe=0.25, rost=0.0, saat=3):
    rng = np.random.default_rng(saat)
    ph = rng.uniform(0, 6, 9)
    p = m.v
    w = sum(np.sin(p[:, 0] * (3 + i * 2.7) + ph[i]) * np.sin(p[:, 1] * (4 + i * 2.1) + ph[i + 3]) * np.sin(p[:, 2] * (3.5 + i * 2.4) + ph[i + 6]) for i in range(3)) / 3
    u = np.clip(1 - (p[:, 1] - p[:, 1].min()) / max(hoehe, 0.01), 0, 1)
    d = np.clip(staerke * (0.35 + w * 1.4) + u * staerke, 0, 0.8)[:, None]
    m.c = m.c * (1 - d) + m.c * np.array([0.42, 0.36, 0.28]) * d
    if rost:
        r = np.clip((w - 0.15) * 4, 0, 1)[:, None] * rost
        m.c = m.c * (1 - r) + farbe(ROST) * r
    return m


def schild(text, hoehe, c, tiefe=0.02, st="glatt", g=0, font=None):
    cu = bpy.data.curves.new("t", "FONT")
    cu.body = text
    cu.size = hoehe * 1.38
    cu.extrude = tiefe / 2
    cu.bevel_depth = min(tiefe * 0.12, hoehe * 0.02)
    cu.bevel_resolution = 1
    cu.resolution_u = 4
    cu.align_x = "CENTER"
    ob = bpy.data.objects.new("t", cu)
    bpy.context.scene.collection.objects.link(ob)
    dg = bpy.context.evaluated_depsgraph_get()
    dg.update()
    me = ob.evaluated_get(dg).to_mesh()
    v = [tuple(x.co) for x in me.vertices]
    f = [tuple(p.vertices) for p in me.polygons]
    bpy.data.objects.remove(ob)
    return form(v, f, c, st, g, 0, 1, 40)


def decke_stoff(b, l, h, x, y, z, c, falten=0.012, ueber=0.18, saat=1):
    n, m_ = 22, 30
    rng = np.random.default_rng(saat)
    ph = rng.uniform(0, 6.28, 6)
    r = []
    for j in range(m_ + 1):
        w = -l / 2 + l * j / m_
        ring_ = []
        for i in range(n + 1):
            s = -1 + 2 * i / n
            bx = s * (b / 2 + ueber)
            ab = max(abs(bx) - b / 2, 0)
            px = math.copysign(min(abs(bx), b / 2) + min(ab, 0.02) * 0.9, bx)
            py = h - max(ab - 0.015, 0)
            wl = math.sin(w * 7 + ph[0]) * math.sin(bx * 9 + ph[1]) + 0.6 * math.sin(w * 17 + bx * 11 + ph[2])
            if ab > 0.03:
                px += math.copysign(0.012 + 0.014 * math.sin(w * 26 + ph[3]) * min(ab / 0.1, 1), bx)
            else:
                py += falten * wl
            ring_.append((px, py, w))
        r.append(ring_)
    p, f = [], []
    for a in r:
        p += a
    for j in range(m_):
        for i in range(n):
            q0 = j * (n + 1) + i
            f.append((q0, q0 + n + 1, q0 + n + 2, q0 + 1))
    o = form(p, f, c, "stoff", 0, 0, 1, 80)
    if o.n[:, 1].mean() < 0:
        o.f, o.n = o.f[:, ::-1], -o.n
    u = o.kopie()
    u.f, u.n = u.f[:, ::-1], -u.n
    u.v = u.v - o.n * 0.006
    return o.plus(u).bewege(x, y, z)


def kissen(b, h, t, c="#d5d6cc"):
    f = Feld(0.022)
    f.kasten((0, 0, 0), (b / 2, h / 2, t / 2), h * 0.46, c, "stoff")
    m = f.netz(700)
    e = np.maximum(np.abs(m.v[:, 0]) / (b / 2), np.abs(m.v[:, 2]) / (t / 2))
    m.v[:, 1] *= 1.15 - 0.55 * np.clip(e, 0, 1) ** 3
    return m


def griff(x, y, z, l=0.12, c=STAHL, quer=True):
    a = (l / 2, 0, 0) if quer else (0, l / 2, 0)
    p = np.array([x, y, z])
    a = np.array(a)
    return rr([p - a, p - a + [0, 0, 0.028], p + a + [0, 0, 0.028], p + a], 0.006, c, "metall", 6)


def fertig(name, dateien, weite=0.35, dunkel=0.75, strahlen=16):
    if name in dateien:
        m = dateien[name]
        verschatten(m, weite, dunkel, None, strahlen)
    return m
