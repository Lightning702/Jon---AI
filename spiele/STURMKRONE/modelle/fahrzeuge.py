import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from basis import *

W = "#ffffff"
SCHWARZ = "#1a1c20"
GRAU = "#7d868e"
GLAS = "#26404f"
T = {}
RAEDER = {}


def scheibe(p, f):
    m = form(p, f, GLAS)
    r = m.kopie()
    r.f, r.n = r.f[:, ::-1], -r.n
    return m.plus(r)


def q(b, h, t, x, y, z, c, stoff="glatt", glanz=0, fase=0.02, dreh=None):
    m = quader(b, h, t, c, stoff, glanz, min(fase, b / 3, h / 3, t / 3), 2)
    if dreh:
        m.drehe(*dreh)
    return m.bewege(x, y, z)


def beide(fn):
    m = Netz()
    a = fn()
    return m.plus(a, a.spiegel())


def rad(r, b, felge, stollen=0, speichen=5, breitfelge=0.62):
    p = [(r * 0.60, -b / 2), (r * 0.90, -b / 2), (r * 0.985, -b * 0.40), (r, -b * 0.22), (r, b * 0.22), (r * 0.985, b * 0.40), (r * 0.90, b / 2), (r * 0.60, b / 2)]
    m = dreher(p, 30, SCHWARZ, "leder", 0, 42, False)
    if stollen:
        for i in range(stollen):
            a = 360 / stollen * i
            for s in (1, -1):
                m.plus(q(r * 0.13, b * 0.42, r * 0.10, r * 1.01, b * 0.23 * s, 0, SCHWARZ, "leder", 0, 0.01).drehe(y=a + (180 / stollen if s > 0 else 0)))
    else:
        for i in range(26):
            m.plus(q(0.012, b * 0.55, 0.014, r * 1.0, 0, 0, "#0e0f11", "leder", 0, 0.002).drehe(y=360 / 26 * i))
    fr = r * breitfelge
    m.plus(dreher([(fr * 0.98, -b * 0.46), (fr, -b * 0.40), (fr * 0.94, -b * 0.2), (fr * 0.94, b * 0.2), (fr, b * 0.40), (fr * 0.98, b * 0.46), (fr * 0.90, b * 0.44), (fr * 0.86, b * 0.1), (fr * 0.86, -b * 0.1), (fr * 0.90, -b * 0.44), (fr * 0.98, -b * 0.46)], 30, felge, "metall", 0, 38, False))
    m.plus(zylinder(fr * 0.55, b * 0.16, 22, "#50565c", "metall", 0, 0.004))
    for s in (1, -1):
        m.plus(zylinder(fr * 0.20, b * 0.1, 14, felge, "metall", 0, 0.006).bewege(0, b * 0.36 * s, 0))
        for i in range(speichen):
            sp = q(fr * 0.80, b * 0.09, fr * 0.17, fr * 0.50, b * 0.33 * s, 0, felge, "metall", 0, 0.008)
            m.plus(sp.drehe(y=360 / speichen * i))
    return m.drehe(z=90)


def koerper(ringe, c, stoff="glatt", winkel=32):
    return haut(ringe, c, stoff, 0, winkel)


def spant(z, b, u, o, bo=None, eck=0.10):
    bo = b if bo is None else bo
    h = o - u
    return [(b * 0.86, u, z), (b, u + h * 0.22, z), (b, u + h * 0.58, z), (bo * 0.98, o - eck * 0.5, z), (bo * 0.88, o, z), (bo * 0.45, o + 0.022, z), (-bo * 0.45, o + 0.022, z), (-bo * 0.88, o, z), (-bo * 0.98, o - eck * 0.5, z), (-b, u + h * 0.58, z), (-b, u + h * 0.22, z), (-b * 0.86, u, z)]


def karosserie(spanten, raeder, c=W, luft=0.07):
    m = koerper([spant(*s) for s in spanten], c)
    ob = _zu_objekt(m)
    for x, y, z, r, b in raeder:
        k = zylinder(r + luft, b + 0.30, 30, SCHWARZ, "glatt", 0, 0).drehe(z=90).bewege(x, y, z)
        _abziehen(ob, k)
    return _aus_objekt(ob, c)


def _zu_objekt(m):
    ecken, um = np.unique(np.round(m.v, 5), axis=0, return_inverse=True)
    me = bpy.data.meshes.new("k")
    f = [t for t in um.reshape(-1)[m.f].tolist() if len(set(t)) == 3]
    me.from_pydata(ecken.tolist(), [], f)
    ob = bpy.data.objects.new("k", me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def _abziehen(ob, k):
    w = _zu_objekt(k)
    mo = ob.modifiers.new("b", "BOOLEAN")
    mo.operation, mo.object, mo.solver = "DIFFERENCE", w, "EXACT"
    dg = bpy.context.evaluated_depsgraph_get()
    dg.update()
    neu = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    ob.modifiers.clear()
    ob.data = neu
    bpy.data.objects.remove(w)


def _aus_objekt(ob, c):
    v = [tuple(x.co) for x in ob.data.vertices]
    f = [tuple(p.vertices) for p in ob.data.polygons]
    bpy.data.objects.remove(ob)
    return form(v, f, c, "glatt", 0, 0.012, 2, 34)


def kabine(spanten, glas=GLAS):
    return koerper([[(b * 0.98, u, z), (b2, o - 0.03, z2), (b2 * 0.88, o, z2), (-b2 * 0.88, o, z2), (-b2, o - 0.03, z2), (-b * 0.98, u, z)] for z, z2, b, b2, u, o in spanten], glas)


def leuchte(x, y, z, b, h, c, g=2.4):
    return beide(lambda: setz(q(b, h, 0.05, x, y, z, c, "glatt", g, 0.012), q(b + 0.05, h + 0.05, 0.04, x, y, z - math.copysign(0.012, z), SCHWARZ, "glatt", 0, 0.012)))


def setz(*a):
    return Netz().plus(*a)


def sitz(x, y, z, c="#2a2d33", s=1.0):
    return setz(q(0.48 * s, 0.16, 0.48, x, y, z, c, "leder", 0, 0.05), q(0.48 * s, 0.62, 0.14, x, y + 0.34, z - 0.27, c, "leder", 0, 0.05, (-12, 0, 0)), q(0.26, 0.17, 0.10, x, y + 0.74, z - 0.35, c, "leder", 0, 0.04))


def lenkrad(x, y, z, r=0.17):
    return setz(ring(r, 0.016, 20, 7, SCHWARZ, "leder"), zylinder(0.045, 0.03, 10, GRAU, "metall"), *[q(r, 0.015, 0.03, r / 2, 0, 0, GRAU, "metall", 0, 0.004).drehe(y=a) for a in (0, 120, 240)]).drehe(x=62).bewege(x, y, z)


def sportwagen():
    r = [(0.84, 0.35, 1.32, 0.35, 0.27), (-0.84, 0.35, 1.32, 0.35, 0.27), (0.85, 0.36, -1.28, 0.36, 0.31), (-0.85, 0.36, -1.28, 0.36, 0.31)]
    l = karosserie([(-2.18, 0.76, 0.34, 0.74, 0.70), (-2.05, 0.92, 0.22, 0.86, 0.84), (-1.30, 0.99, 0.18, 0.90, 0.90), (-0.55, 0.94, 0.17, 0.80, 0.84), (0.45, 0.93, 0.17, 0.76, 0.84), (1.30, 0.97, 0.18, 0.74, 0.86), (1.95, 0.88, 0.20, 0.56, 0.78), (2.26, 0.66, 0.26, 0.44, 0.58)], r)
    dach = koerper([[(0.60, 1.135, z), (0.60, 1.185, z), (0.3, 1.215, z), (-0.3, 1.215, z), (-0.60, 1.185, z), (-0.60, 1.135, z)] for z in (-0.72, -0.10)], W)
    l.plus(dach)
    for z0, z1, y0, y1, x0, x1 in ((0.98, -0.10, 0.76, 1.17, 0.74, 0.60), (-1.62, -0.72, 0.88, 1.17, 0.72, 0.60)):
        l.plus(beide(lambda: rohr([(x0, y0, z0), (x1, y1, z1)], 0.045, 8, W, "glatt", 0, 0.7)))
    l.plus(q(1.72, 0.05, 0.34, 0, 1.13, -2.02, W, "glatt", 0, 0.02), beide(lambda: q(0.05, 0.30, 0.24, 0.62, 0.98, -1.98, SCHWARZ, "glatt", 0, 0.02)))
    t = Netz().plus(scheibe([(0.72, 0.76, 0.96), (-0.72, 0.76, 0.96), (-0.57, 1.17, -0.10), (0.57, 1.17, -0.10)], [(0, 3, 2, 1)]), scheibe([(0.70, 0.89, -1.60), (-0.70, 0.89, -1.60), (-0.57, 1.17, -0.72), (0.57, 1.17, -0.72)], [(0, 1, 2, 3)]))
    t.plus(beide(lambda: scheibe([(0.80, 0.79, 0.86), (0.82, 0.84, -0.66), (0.79, 0.90, -1.35), (0.605, 1.16, -0.72), (0.605, 1.16, -0.12)], [(0, 1, 2, 3, 4)])))
    t.plus(leuchte(0.62, 0.55, 2.03, 0.36, 0.07, "#eaf6ff"), leuchte(0.58, 0.70, -2.17, 0.46, 0.06, "#ff3a2a"))
    t.plus(q(1.0, 0.13, 0.06, 0, 0.31, 2.22, SCHWARZ, "metall"), q(1.70, 0.05, 0.40, 0, 0.17, 2.02, SCHWARZ, "glatt"), q(1.4, 0.18, 0.10, 0, 0.32, -2.14, SCHWARZ, "metall"))
    t.plus(beide(lambda: zylinder(0.055, 0.16, 14, "#c9ced2", "metall").drehe(x=90).bewege(0.42, 0.34, -2.20)), beide(lambda: setz(q(0.17, 0.10, 0.10, 0.98, 0.90, 0.62, SCHWARZ, "glatt", 0, 0.03), rohr([(0.82, 0.80, 0.62), (0.94, 0.88, 0.62)], 0.018, 6, SCHWARZ, "glatt"))))
    t.plus(beide(lambda: q(0.03, 0.18, 0.55, 0.945, 0.50, -0.62, SCHWARZ, "glatt", 0, 0.01)), beide(lambda: q(0.02, 0.025, 0.16, 0.925, 0.68, -0.28, GRAU, "metall")))
    t.plus(q(1.5, 0.05, 3.0, 0, 0.16, 0, SCHWARZ, "glatt"), beide(lambda: q(0.20, 0.02, 0.42, 0.34, 0.775, 1.20, SCHWARZ, "glatt")))
    return l, t, rad(0.355, 0.27, "#c8ced4", 0, 7, 0.72), [x[:3] for x in r]


def gelaende(monster=False):
    R_, B, y, zv, zh, x = (0.80, 0.62, 0.80, 1.55, -1.45, 1.22) if monster else (0.44, 0.31, 0.44, 1.38, -1.32, 0.86)
    r = [(x, y, zv, R_, B), (-x, y, zv, R_, B), (x, y, zh, R_, B), (-x, y, zh, R_, B)]
    d = 1.02 if monster else 0.0
    sp = [(-2.12, 0.90, 0.58, 1.12, 0.88), (-2.02, 0.95, 0.50, 1.16, 0.92), (-0.80, 0.96, 0.46, 1.16, 0.92), (0.55, 0.96, 0.46, 1.14, 0.92), (0.95, 0.95, 0.48, 1.12, 0.88), (1.92, 0.93, 0.54, 1.06, 0.84), (2.04, 0.88, 0.58, 1.00, 0.80)]
    sp = [(z, b, u + d, o + d, bo) for z, b, u, o, bo in sp]
    l = karosserie(sp, [] if monster else r, W, 0.10)
    t = Netz()
    if not monster:
        l.plus(q(1.72, 0.09, 1.95, 0, 1.92, -0.78, W, "glatt", 0, 0.04))
        for z0, z1 in ((0.68, 0.16), (-0.72, -0.72), (-1.95, -1.75)):
            l.plus(beide(lambda: rohr([(0.86, 1.10, z0), (0.80, 1.90, z1)], 0.055, 8, W, "glatt")))
        t.plus(scheibe([(0.80, 1.14, 0.66), (-0.80, 1.14, 0.66), (-0.76, 1.88, 0.17), (0.76, 1.88, 0.17)], [(0, 3, 2, 1)]), scheibe([(0.80, 1.14, -1.93), (-0.80, 1.14, -1.93), (-0.76, 1.88, -1.74), (0.76, 1.88, -1.74)], [(0, 1, 2, 3)]))
        t.plus(beide(lambda: scheibe([(0.855, 1.14, 0.60), (0.855, 1.14, -0.68), (0.80, 1.86, -0.70), (0.80, 1.86, 0.18)], [(0, 1, 2, 3)])), beide(lambda: scheibe([(0.855, 1.14, -0.76), (0.855, 1.14, -1.90), (0.80, 1.86, -1.74), (0.80, 1.86, -0.74)], [(0, 1, 2, 3)])))
        for i in range(5):
            t.plus(q(0.05, 0.05, 1.7, -0.6 + i * 0.3, 2.04, -0.8, SCHWARZ, "metall"))
        t.plus(*[q(1.5, 0.05, 0.05, 0, 2.02, z, SCHWARZ, "metall") for z in (-1.6, -0.8, 0)], q(0.6, 0.28, 0.5, 0.25, 2.20, -1.1, "#8a6a48", "leder", 0, 0.05), q(0.45, 0.22, 0.35, -0.4, 2.17, -0.5, "#4d6b57", "stoff", 0, 0.06))
        t.plus(*[setz(zylinder(0.09, 0.07, 14, SCHWARZ, "glatt").drehe(x=90), zylinder(0.075, 0.02, 14, "#fff3cf", "glatt", 2.2).drehe(x=90).bewege(0, 0, 0.04)).bewege(-0.54 + i * 0.36, 2.06, 0.22) for i in range(4)])
        t.plus(rad(0.40, 0.24, GRAU, 14).drehe(y=90).bewege(0, 1.05, -2.26), beide(lambda: q(0.20, 0.06, 2.0, 1.00, 0.44, 0.02, SCHWARZ, "metall")))
        t.plus(beide(lambda: rohr([(1.12, 0.74, z) for z in ()] or [(0.98, 1.00, 0.55), (1.12, 1.18, 0.55)], 0.018, 6, SCHWARZ, "glatt")), beide(lambda: q(0.05, 0.22, 0.16, 1.12, 1.24, 0.55, SCHWARZ, "glatt")))
    else:
        l.plus(q(1.70, 0.08, 1.15, 0, 1.84 + d, -0.22, W, "glatt", 0, 0.04))
        for z0, z1 in ((0.82, 0.30), (-0.80, -0.74)):
            l.plus(beide(lambda: rohr([(0.86, 1.10 + d, z0), (0.78, 1.82 + d, z1)], 0.055, 8, W, "glatt")))
        t.plus(scheibe([(0.80, 1.13 + d, 0.80), (-0.80, 1.13 + d, 0.80), (-0.74, 1.80 + d, 0.31), (0.74, 1.80 + d, 0.31)], [(0, 3, 2, 1)]), scheibe([(0.80, 1.13 + d, -0.80), (-0.80, 1.13 + d, -0.80), (-0.74, 1.80 + d, -0.74), (0.74, 1.80 + d, -0.74)], [(0, 1, 2, 3)]))
        t.plus(beide(lambda: scheibe([(0.855, 1.13 + d, 0.74), (0.855, 1.13 + d, -0.76), (0.785, 1.79 + d, -0.72), (0.785, 1.79 + d, 0.32)], [(0, 1, 2, 3)])))
        t.plus(q(1.62, 0.04, 1.1, 0, 1.20 + d, -1.42, SCHWARZ, "leder"), beide(lambda: rohr([(0.7, 1.16 + d, -1.0), (0.62, 1.92 + d, -1.0), (0.62, 1.20 + d, -1.9)], 0.05, 8, "#e9c24a", "metall")), rohr([(-0.62, 1.92 + d, -1.0), (0.62, 1.92 + d, -1.0)], 0.05, 8, "#e9c24a", "metall"))
        t.plus(*[setz(zylinder(0.11, 0.08, 14, SCHWARZ, "glatt").drehe(x=90), zylinder(0.09, 0.02, 14, "#fff3cf", "glatt", 2.2).drehe(x=90).bewege(0, 0, 0.05)).bewege(-0.45 + i * 0.3, 2.04 + d, -1.0) for i in range(4)])
        for z in (zv, zh):
            t.plus(zylinder(0.13, 2.0, 12, GRAU, "metall").drehe(z=90).bewege(0, y, z), kugel(0.24, GRAU, "metall", 0, 14, 9).bewege(0, y, z))
            for s in (1, -1):
                for dz in (-0.22, 0.22):
                    t.plus(rohr([(0.75 * s, y + 0.05, z + dz), (0.60 * s, 1.55, z + dz * 1.6)], 0.045, 8, "#e0483a", "metall"), *[ring(0.075, 0.016, 12, 5, "#e9c24a", "metall").bewege((0.73 - 0.02 * i) * s, y + 0.18 + i * 0.075, z + dz * (1.05 + 0.08 * i)) for i in range(7)])
            t.plus(beide(lambda: rohr([(0.45, y, z), (0.40, 1.45, z * 0.35)], 0.05, 8, SCHWARZ, "metall")))
        t.plus(q(1.1, 0.18, 3.2, 0, 1.42, 0, SCHWARZ, "metall"), beide(lambda: rohr([(0.35, 1.2 + d, 1.35), (0.5, 1.45 + d, 1.35), (0.75, 1.5 + d, 1.2)], 0.05, 8, "#c9ced2", "metall")))
    o = d
    t.plus(leuchte(0.64, 0.88 + o, 2.07, 0.24, 0.20, "#fff3cf"), leuchte(0.76, 0.94 + o, -2.15, 0.10, 0.22, "#ff3a2a"))
    t.plus(q(0.95, 0.24, 0.05, 0, 0.88 + o, 2.04, SCHWARZ, "metall"), *[q(0.05, 0.22, 0.03, -0.38 + i * 0.127, 0.88 + o, 2.07, GRAU, "metall") for i in range(7)])
    t.plus(q(1.75, 0.16, 0.18, 0, 0.60 + o, 2.12, SCHWARZ, "metall", 0, 0.05), q(1.75, 0.16, 0.16, 0, 0.60 + o, -2.18, SCHWARZ, "metall", 0, 0.05), beide(lambda: rohr([(0.42, 0.60 + o, 2.18), (0.42, 1.02 + o, 2.20), (0, 1.04 + o, 2.20)], 0.035, 8, SCHWARZ, "metall")))
    t.plus(beide(lambda: q(0.02, 0.03, 0.18, 0.972, 0.98 + o, -0.42, SCHWARZ, "glatt")))
    return l, t, rad(R_, B, "#c8ced4" if not monster else "#e9c24a", 18 if monster else 16, 6, 0.55 if monster else 0.60), [x_[:3] for x_ in r]


def gabel(vorn, breite, r, c="#d9b24c"):
    return beide(lambda: rohr([(breite, r, vorn), (breite, r + 0.55, vorn - 0.24)], 0.028, 8, c, "metall"))


def quad():
    r = [(0.50, 0.29, 0.70), (-0.50, 0.29, 0.70), (0.52, 0.30, -0.62), (-0.52, 0.30, -0.62)]
    f = Feld(0.022)
    f.kasten((0, 0.78, 0.36), (0.17, 0.11, 0.30), 0.07, W, "glatt")
    f.ball((0, 0.83, 0.28), (0.18, 0.13, 0.28), W, "glatt", k=0.08)
    f.stab((0, 0.80, 0.72), (0, 0.68, 0.98), 0.12, 0.07, W, "glatt", k=0.08)
    for s in (1, -1):
        f.stab((0.50 * s, 0.68, 0.46), (0.50 * s, 0.70, 0.90), 0.13, 0.12, W, "glatt", 0, 0.05, "+", (1, 0.34, 1))
        f.stab((0.18 * s, 0.76, 0.62), (0.50 * s, 0.70, 0.70), 0.12, 0.12, W, "glatt", 0, 0.05, "+", (1, 0.34, 1))
        f.stab((0.52 * s, 0.70, -0.88), (0.52 * s, 0.72, -0.36), 0.14, 0.13, W, "glatt", 0, 0.05, "+", (1, 0.34, 1))
        f.stab((0.18 * s, 0.76, -0.52), (0.52 * s, 0.71, -0.62), 0.13, 0.13, W, "glatt", 0, 0.05, "+", (1, 0.34, 1))
    l = f.netz(3200)
    t = Netz()
    s_ = Feld(0.022).kasten((0, 0.83, -0.32), (0.15, 0.07, 0.40), 0.06, SCHWARZ, "leder").ball((0, 0.90, -0.62), (0.14, 0.07, 0.16), SCHWARZ, "leder", k=0.06).netz(800)
    t.plus(s_, q(0.32, 0.30, 0.42, 0, 0.44, 0.02, GRAU, "metall", 0, 0.05), *[q(0.36, 0.02, 0.34, 0, 0.42 + i * 0.045, 0.04, "#5c6974", "metall") for i in range(5)])
    t.plus(beide(lambda: rohr([(0.16, 0.32, 0.85), (0.18, 0.28, 0), (0.16, 0.36, -0.75), (0.12, 0.70, -0.80)], 0.025, 7, SCHWARZ, "metall")), beide(lambda: q(0.22, 0.03, 0.50, 0.34, 0.30, 0.02, SCHWARZ, "metall")))
    for z in (0.70, -0.62):
        t.plus(zylinder(0.03, 0.9, 10, GRAU, "metall").drehe(z=90).bewege(0, 0.29, z), beide(lambda: rohr([(0.40, 0.32, z), (0.20, 0.66, z * 0.86)], 0.030, 8, "#e0483a", "metall")))
    t.plus(rohr([(0, 0.62, 0.60), (0, 1.02, 0.42)], 0.028, 8, SCHWARZ, "metall"), beide(lambda: setz(rohr([(0, 1.02, 0.42), (0.18, 1.08, 0.40), (0.40, 1.06, 0.30)], 0.017, 7, GRAU, "metall"), rohr([(0.30, 1.07, 0.345), (0.42, 1.058, 0.29)], 0.026, 8, SCHWARZ, "leder"))))
    t.plus(leuchte(0.16, 0.76, 0.93, 0.13, 0.08, "#fff3cf"), q(0.22, 0.05, 0.03, 0, 0.72, -0.98, "#ff3a2a", "glatt", 2.2), rohr([(-0.38, 0.62, 1.02), (0.38, 0.62, 1.02)], 0.022, 7, SCHWARZ, "metall"), beide(lambda: rohr([(0.38, 0.62, 1.02), (0.30, 0.38, 0.98), (0.16, 0.34, 0.85)], 0.022, 7, SCHWARZ, "metall")))
    t.plus(zylinder(0.055, 0.40, 14, "#c9ced2", "metall").drehe(x=80).bewege(-0.20, 0.55, -0.82))
    return l, t, rad(0.29, 0.24, "#c8ced4", 13, 5, 0.52), r


def dirtbike():
    r = [(0, 0.36, 0.74), (0, 0.35, -0.68)]
    f = Feld(0.018)
    f.stab((0, 0.92, 0.22), (0, 0.98, -0.02), 0.11, 0.09, W, "glatt", 0, 0.05)
    f.stab((0, 0.84, 0.74), (0, 0.78, 1.04), 0.075, 0.03, W, "glatt", 0, 0.04, "+", (1, 0.26, 1))
    f.stab((0, 0.84, 0.74), (0, 0.80, 0.42), 0.075, 0.05, W, "glatt", 0, 0.04, "+", (1, 0.26, 1))
    f.stab((0, 0.92, -0.55), (0, 1.02, -0.98), 0.085, 0.045, W, "glatt", 0, 0.04, "+", (1, 0.28, 1))
    for s in (1, -1):
        f.stab((0.11 * s, 0.84, 0.36), (0.09 * s, 0.70, 0.16), 0.10, 0.08, W, "glatt", 0, 0.03, "+", (0.28, 1, 1))
        f.stab((0.10 * s, 0.82, -0.28), (0.09 * s, 0.88, -0.62), 0.09, 0.07, W, "glatt", 0, 0.03, "+", (0.26, 1, 1))
    f.kasten((0, 1.02, 0.50), (0.10, 0.11, 0.018), 0.015, W, "glatt")
    l = f.netz(2600)
    t = Feld(0.018).stab((0, 1.00, 0.02), (0, 0.985, -0.62), 0.070, 0.075, SCHWARZ, "leder", 0, 0.03, "+", (1, 0.5, 1)).netz(500)
    t.plus(q(0.20, 0.26, 0.26, 0, 0.45, 0.02, GRAU, "metall", 0, 0.05), zylinder(0.085, 0.24, 16, GRAU, "metall").drehe(z=90).bewege(0, 0.40, -0.10), q(0.13, 0.22, 0.14, 0, 0.66, 0.06, "#5c6974", "metall", 0, 0.03, (12, 0, 0)), *[q(0.17, 0.012, 0.18, 0, 0.60 + i * 0.032, 0.055 + i * 0.006, "#a9b1b7", "metall") for i in range(6)])
    t.plus(rohr([(0, 0.98, 0.44), (0, 0.74, 0.34), (0, 0.34, 0.24), (0, 0.28, -0.12), (0, 0.52, -0.24)], 0.024, 8, SCHWARZ, "metall"), rohr([(0, 0.96, 0.42), (0, 0.90, -0.16), (0, 0.92, -0.70)], 0.022, 8, SCHWARZ, "metall"))
    t.plus(beide(lambda: rohr([(0.09, 0.36, 0.74), (0.09, 0.72, 0.60), (0.09, 1.06, 0.46)], [0.028, 0.028, 0.022], 8, "#d9b24c", "metall")), beide(lambda: rohr([(0.10, 0.35, -0.68), (0.08, 0.42, -0.20)], 0.026, 8, GRAU, "metall")), rohr([(0, 0.46, -0.34), (0, 0.84, -0.22)], 0.034, 8, "#e0483a", "metall"))
    t.plus(q(0.22, 0.03, 0.08, 0, 1.06, 0.45, GRAU, "metall"), beide(lambda: setz(rohr([(0, 1.09, 0.44), (0.16, 1.18, 0.42), (0.38, 1.16, 0.32)], 0.014, 7, GRAU, "metall"), rohr([(0.28, 1.172, 0.363), (0.40, 1.158, 0.31)], 0.022, 8, SCHWARZ, "leder"))))
    t.plus(q(0.12, 0.09, 0.03, 0, 1.00, 0.525, "#fff3cf", "glatt", 2.4), q(0.07, 0.035, 0.02, 0, 0.985, -0.99, "#ff3a2a", "glatt", 2.4), beide(lambda: q(0.13, 0.02, 0.06, 0.17, 0.32, -0.06, GRAU, "metall")))
    t.plus(rohr([(0.06, 0.52, 0.14), (0.13, 0.42, 0.26), (0.14, 0.52, 0.0), (0.12, 0.74, -0.36), (0.12, 0.84, -0.72)], [0.026, 0.028, 0.032, 0.048, 0.044], 9, "#c9ced2", "metall"), rohr([(-0.085, 0.40, -0.10), (-0.085, 0.40, -0.68)], 0.010, 5, "#3a3d42", "metall"), rohr([(-0.085, 0.31, -0.10), (-0.085, 0.29, -0.68)], 0.010, 5, "#3a3d42", "metall"))
    return l, t, rad(0.355, 0.12, "#e9c24a", 20, 10, 0.74), r


def hover():
    f = Feld(0.045)
    f.ball((0, 0.62, 0.05), (0.98, 0.28, 2.15), W, "glatt")
    f.stab((0, 0.62, 1.2), (0, 0.55, 2.2), 0.50, 0.18, W, "glatt", k=0.15, flach=(1, 0.5, 1))
    for s in (1, -1):
        f.stab((0.92 * s, 0.58, 1.10), (0.98 * s, 0.62, -1.55), 0.26, 0.32, W, "glatt", k=0.14, flach=(1, 0.85, 1))
        f.stab((0.96 * s, 0.85, -1.30), (1.06 * s, 1.35, -1.95), 0.24, 0.12, W, "glatt", k=0.06, flach=(0.25, 1, 1))
        f.stab((0.98 * s, 0.62, -1.4), (0.98 * s, 0.62, -2.2), 0.20, 0.20, W, "glatt", 0, 0.01, "-")
    f.ball((0, 0.98, -0.12), (0.60, 0.42, 1.08), W, "glatt", 0, 0.03, "-")
    l = f.netz(5200)
    t = Feld(0.045).ball((0, 0.80, -0.12), (0.62, 0.50, 1.12), GLAS, "glatt").kasten((0, 0.36, 0), (2, 0.40, 3), 0.01, GLAS, "glatt", 0, 0.005, "-").netz(900)
    t.plus(rohr([(0, 1.30, -0.62), (0, 1.32, -0.12), (0, 1.22, 0.45), (0, 0.98, 0.82)], 0.022, 7, SCHWARZ, "metall"))
    for s in (1, -1):
        t.plus(dreher([(0.17, 0), (0.12, 0.05), (0, 0.07)], 20, "#59e0ff", "glatt", 3.0).drehe(x=-90).bewege(0.98 * s, 0.62, -1.62), ring(0.235, 0.035, 24, 8, GRAU, "metall").drehe(x=90).bewege(0.98 * s, 0.62, -1.86))
        for z in (1.0, -1.05):
            t.plus(dreher([(0.36, 0.10), (0.42, 0.02), (0.34, -0.04)], 26, GRAU, "metall", 0, 38, False).bewege(0.82 * s, 0.30, z), zylinder(0.32, 0.03, 26, "#59e0ff", "glatt", 3.0, 0.004).bewege(0.82 * s, 0.28, z), *[q(0.62, 0.02, 0.05, 0, 0, 0, SCHWARZ, "metall").drehe(y=a).bewege(0.82 * s, 0.262, z) for a in (0, 60, 120)])
    t.plus(leuchte(0.42, 0.62, 2.10, 0.32, 0.05, "#dff8ff", 3.0), q(1.0, 0.05, 0.04, 0, 0.74, -2.05, "#ff3a6a", "glatt", 2.8), rohr([(-0.8, 0.80, 0.95), (0, 0.86, 1.05), (0.8, 0.80, 0.95)], 0.012, 6, "#59e0ff", "glatt", 2.2))
    return l, t, None, []


BAU = {"sportwagen": sportwagen, "gelaende": gelaende, "monstertruck": lambda: gelaende(True), "quad": quad, "dirtbike": dirtbike, "hover": hover}

if __name__ == "__main__":
    wahl = argumente()
    netze, daten = {}, {}
    for n, fn in BAU.items():
        if wahl and n not in wahl:
            continue
        l, t, r, orte = fn()
        k = len(l.v)
        a = verschatten(Netz().plus(l, t), 0.5, 0.75, 0.0, 14)
        l.ao, t.ao = a.ao[:k], a.ao[k:]
        netze[n + "_lack"], netze[n + "_teile"] = l, t
        if r:
            netze[n + "_rad"] = verschatten(r, 0.2, 0.7, None, 12)
        daten[n] = {"raeder": [list(map(float, o)) for o in orte], "lo": a.v.min(0).round(3).tolist(), "hi": a.v.max(0).round(3).tolist()}
    for n in list(netze):
        netze[n + "__f"] = verringern(netze[n], 380 if n.endswith("_rad") else 1100)
    glb(ZIEL / ("fahrzeuge.glb" if not wahl else "fahrzeuge_probe.glb"), netze)
    if not wahl:
        (ZIEL.parent.parent / "gemeinsam" / "fahrzeugmasse.json").write_text(json.dumps(daten, separators=(",", ":")), encoding="utf8")
