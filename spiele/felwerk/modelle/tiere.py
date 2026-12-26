import sys
from pathlib import Path

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER.parent.parent / "STURMKRONE" / "modelle"))
from basis import *

ROH = HIER / "roh"
T, P = {}, {}


def teil(tier, name, m, dreh=(0, 0, 0), weit=0.12):
    dreh = np.array(dreh, float)
    verschatten(m, weit, 0.55, None, 14)
    m.v = m.v - dreh
    T[tier + "." + name] = m
    P[tier + "." + name] = dreh


def ohr(x, y, z, b, h, c, innen, neig=0, kipp=0):
    a = form([(-b, 0, 0), (b, 0, 0), (0, h, -b * 0.2), (0, 0.1 * h, -b * 0.7)], [(0, 1, 2), (1, 3, 2), (3, 0, 2), (0, 3, 1)], c, "haar", 0, b * 0.18, 2, 70)
    i = form([(-b * 0.62, h * 0.12, b * 0.10), (b * 0.62, h * 0.12, b * 0.10), (0, h * 0.78, -b * 0.06)], [(0, 1, 2), (2, 1, 0)], innen, "haut")
    return a.plus(i).drehe(x=kipp, z=neig).bewege(x, y, z)


def auge(x, y, z, r, iris, pupille=(0.34, 0.85), dreh=0):
    m = kugel(r, iris, "glatt", 0.12, 14, 9)
    m.plus(kugel(r * 0.8, "#101014", "glatt", 0, 12, 8).skaliere(pupille[0], pupille[1], 0.5).bewege(0, 0, r * 0.68))
    m.plus(kugel(r * 0.2, "#ffffff", "glatt", 0.6, 8, 6).bewege(r * 0.28, r * 0.38, r * 0.88))
    return m.drehe(y=dreh).bewege(x, y, z)


def tigern(grund, streifen, bauch, dichte=62.0, staerke=0.75):
    g, s, b = farbe(grund), farbe(streifen), farbe(bauch)

    def f(p, c):
        if np.abs(c - g).sum() > 0.02:
            return c
        w = math.sin(p[2] * dichte + math.sin(p[1] * 40) * 0.8 + abs(p[0]) * 14)
        t = max(0.0, min(1.0, (w - 0.15) * 2.2)) * staerke * min(1.0, max(0.0, (p[1] - 0.17) * 9))
        u = max(0.0, min(1.0, (0.205 - p[1]) * 18)) if abs(p[2]) < 0.26 else 0
        return (g * (1 - t) + s * t) * (1 - u) + b * u
    return f


def flecken(grund, fleck, bauch, saat):
    rg = np.random.default_rng(saat)
    g, s, b = farbe(grund), farbe(fleck), farbe(bauch)
    mitten = [(rg.uniform(-0.09, 0.09), rg.uniform(0.24, 0.42), rg.uniform(-0.24, 0.3), rg.uniform(0.045, 0.085)) for _ in range(9)]

    def f(p, c):
        if np.abs(c - g).sum() > 0.02:
            return c
        t = max(max(0.0, min(1.0, (r - math.dist(p, (x, y, z))) * 60)) for x, y, z, r in mitten)
        return g * (1 - t) + s * t
    return f


def einfarbig(grund, bauch):
    g, b = farbe(grund), farbe(bauch)

    def f(p, c):
        if np.abs(c - g).sum() > 0.02:
            return c
        u = max(0.0, min(1.0, (0.23 - p[1]) * 12)) if p[2] > 0.02 else 0
        return g * (1 - u) + b * u
    return f


def katze(name, grund, muster, hell, iris, male, socken=None):
    ha = dict(stoff="haar")
    k = Feld(0.0085)
    k.ball((0, 0.262, 0.12), (0.072, 0.084, 0.105), grund, **ha, k=0.05).ball((0, 0.258, -0.12), (0.076, 0.088, 0.11), grund, **ha, k=0.05)
    k.stab((0, 0.262, 0.12), (0, 0.262, -0.12), 0.071, 0.073, grund, **ha, k=0.04).stab((0, 0.285, 0.18), (0, 0.355, 0.235), 0.054, 0.044, grund, **ha, k=0.04)
    k.ball((0, 0.245, 0.205), (0.040, 0.050, 0.030), hell, **ha, k=0.02)
    m = k.netz(2600)
    m.c = np.array([male(p, c) for p, c in zip(m.v, m.c)])
    halsband = ring(0.0485, 0.0065, 22, 6, "#c23b3b", "leder").drehe(x=42).bewege(0, 0.327, 0.213)
    m.plus(halsband, kugel(0.0115, "#f0c24a", "metall", 0, 10, 7).bewege(0, 0.292, 0.258))
    teil(name, "koerper", m)
    f = Feld(0.0065)
    f.ball((0, 0.395, 0.262), (0.070, 0.061, 0.063), grund, **ha, k=0.02).ball((0.034, 0.378, 0.288), (0.032, 0.028, 0.026), grund, **ha, k=0.02).ball((-0.034, 0.378, 0.288), (0.032, 0.028, 0.026), grund, **ha, k=0.02)
    f.ball((0.0155, 0.369, 0.319), (0.020, 0.0165, 0.017), hell, **ha, k=0.008).ball((-0.0155, 0.369, 0.319), (0.020, 0.0165, 0.017), hell, **ha, k=0.008).ball((0, 0.354, 0.310), (0.016, 0.011, 0.014), hell, **ha, k=0.01)
    h = f.netz(2200)
    h.c = np.array([male(p, c) for p, c in zip(h.v, h.c)])
    h.plus(form([(-0.0085, 0.386, 0.3345), (0.0085, 0.386, 0.3345), (0, 0.3755, 0.3385), (0, 0.384, 0.327)], [(0, 1, 2), (0, 3, 1), (1, 3, 2), (2, 3, 0)], "#d98f98", "haut", 0, 0.0016, 2, 70))
    h.plus(rohr([(0, 0.376, 0.3365), (0, 0.369, 0.3365)], 0.0012, 5, "#6a4a48"))
    for s in (1, -1):
        h.plus(rohr([(0, 0.369, 0.3365), (0.007 * s, 0.3655, 0.3355), (0.014 * s, 0.3675, 0.3325)], 0.0012, 5, "#6a4a48"))
        h.plus(auge(0.0330 * s, 0.403, 0.3050, 0.0168, iris, (0.36, 0.88), 14 * s))
        h.plus(ohr(0.043 * s, 0.436, 0.252, 0.026, 0.058, muster, "#e6b0a8", -14 * s, 6))
        for i in range(3):
            h.plus(rohr([(0.024 * s, 0.371 - i * 0.004, 0.329), (0.066 * s, 0.375 - i * 0.012, 0.326), (0.102 * s, 0.370 - i * 0.019, 0.312)], [0.0009, 0.0007, 0.0003], 4, "#f7f4ee"))
    teil(name, "kopf", h, (0, 0.355, 0.225), 0.07)
    so = socken or grund
    for n, x, z, hoch in (("beinVL", 0.043, 0.135, 0.245), ("beinVR", -0.043, 0.135, 0.245), ("beinHL", 0.046, -0.145, 0.250), ("beinHR", -0.046, -0.145, 0.250)):
        b = Feld(0.0075)
        hi = n[4] == "H"
        b.ball((x, hoch - 0.012, z), (0.034, 0.060 if hi else 0.045, 0.050 if hi else 0.034), grund, **ha, k=0.02)
        b.stab((x, hoch - 0.03, z), (x, 0.115, z + (0.022 if hi else 0.004)), 0.030, 0.021, grund, **ha, k=0.02)
        b.stab((x, 0.115, z + (0.022 if hi else 0.004)), (x, 0.026, z + (-0.012 if hi else 0.004)), 0.020, 0.0175, so, **ha, k=0.012)
        b.ball((x, 0.018, z + (0.006 if hi else 0.017)), (0.0235, 0.018, 0.034), so, **ha, k=0.012)
        g = b.netz(620)
        g.c = np.array([male(p, c) for p, c in zip(g.v, g.c)]) if not socken else g.c
        for q_ in (-0.009, 0.0, 0.009):
            g.plus(rohr([(x + q_, 0.024, z + (0.036 if hi else 0.047)), (x + q_, 0.012, z + (0.039 if hi else 0.050))], 0.0011, 4, farbe(so) * 0.5))
        teil(name, n, g, (x, hoch, z), 0.07)
    s1 = rohr([(0, 0.290, -0.200), (0, 0.315, -0.265), (0, 0.365, -0.315), (0, 0.430, -0.335), (0, 0.490, -0.325), (0, 0.530, -0.300)], [0.022, 0.021, 0.020, 0.019, 0.017, 0.011], 12, grund, "haar")
    ms = farbe(muster)
    s1.c = np.array([ms if p[1] > 0.485 or (math.sin(p[1] * 95) > 0.35 and grund != muster) else c for p, c in zip(s1.v, s1.c)])
    s1.plus(kugel(0.0125, muster, "haar", 0, 10, 7).bewege(0, 0.530, -0.300))
    teil(name, "schwanz", s1, (0, 0.285, -0.195), 0.05)
    r = Feld(0.0085)
    r.ball((0, 0.082, -0.015), (0.145, 0.082, 0.120), grund, **ha, k=0.04).ball((-0.085, 0.085, 0.01), (0.075, 0.082, 0.095), grund, **ha, k=0.03).ball((-0.060, 0.030, 0.095), (0.070, 0.028, 0.038), so, **ha, k=0.012)
    r.ball((0.075, 0.105, 0.075), (0.066, 0.056, 0.060), grund, **ha, k=0.008).ball((0.075, 0.084, 0.128), (0.030, 0.021, 0.020), hell, **ha, k=0.012)
    r.ball((0.020, 0.026, 0.115), (0.030, 0.020, 0.040), so, **ha, k=0.008)
    sch = r.netz(2600)
    sch.c = np.array([male((p[0], p[1] + 0.2, p[2]), c) for p, c in zip(sch.v, sch.c)])
    for s in (1, -1):
        sch.plus(ohr(0.075 + 0.040 * s, 0.143, 0.066, 0.025, 0.052, muster, "#e6b0a8", -14 * s, 4))
        x = 0.075 + 0.031 * s
        sch.plus(rohr([(x - 0.014, 0.112, 0.130), (x, 0.105, 0.1345), (x + 0.014, 0.112, 0.130)], 0.0022, 6, "#2a2422"))
        for i in range(3):
            sch.plus(rohr([(0.075 + 0.02 * s, 0.086 - i * 0.004, 0.140), (0.075 + 0.085 * s, 0.084 - i * 0.012, 0.134)], [0.0009, 0.0003], 4, "#f7f4ee"))
    sch.plus(kugel(0.0075, "#d98f98", "haut", 0, 9, 6, 0.8).bewege(0.075, 0.094, 0.1475))
    bo = [(-0.13, 0.05, -0.085), (-0.172, 0.030, -0.03), (-0.180, 0.026, 0.05), (-0.150, 0.026, 0.115), (-0.09, 0.026, 0.155), (-0.02, 0.024, 0.170), (0.05, 0.022, 0.172), (0.085, 0.020, 0.170)]
    sw = rohr(bo, [0.024, 0.023, 0.022, 0.021, 0.020, 0.019, 0.016, 0.010], 12, grund, "haar")
    sw.c = np.array([ms if p[0] > 0.0 and p[2] > 0.1 else c for p, c in zip(sw.v, sw.c)])
    sch.plus(sw)
    teil(name, "schlaf", sch, (0, 0, 0), 0.1)


def hase():
    c, h = "#a98560", "#f0e6d6"
    k = Feld(0.011)
    k.ball((0, 0.20, 0.07), (0.085, 0.095, 0.11), c, "haar", 0, 0.05).ball((0, 0.205, -0.09), (0.105, 0.125, 0.13), c, "haar", 0, 0.05).ball((0, 0.17, 0.15), (0.05, 0.07, 0.045), h, "haar", 0, 0.03).ball((0, 0.20, -0.225), 0.045, h, "haar", 0, 0.012)
    teil("hase", "koerper", k.netz(1500))
    f = Feld(0.009)
    f.ball((0, 0.335, 0.175), (0.066, 0.064, 0.078), c, "haar").ball((0, 0.312, 0.235), (0.036, 0.030, 0.030), h, "haar", 0, 0.02)
    m = f.netz(1100)
    for s in (1, -1):
        o = Feld(0.008)
        o.ball((0, 0.10, 0), (0.026, 0.105, 0.013), c, "haar").ball((0, 0.10, 0.011), (0.015, 0.080, 0.007), "#e8b8ae", "haut", 0, 0.004)
        m.plus(o.netz(420).drehe(x=-14, z=-9 * s).bewege(0.030 * s, 0.375, 0.155), auge(0.050 * s, 0.345, 0.212, 0.0165, "#2a1c14", (0.8, 0.8), 38 * s))
    m.plus(kugel(0.011, "#d98f98", "haut", 0, 9, 6, 0.7).bewege(0, 0.322, 0.264), quader(0.016, 0.018, 0.005, "#ffffff", "glatt", 0, 0.002).bewege(0, 0.292, 0.256))
    teil("hase", "kopf", m, (0, 0.27, 0.14))
    for n, x, z in (("beinVL", 0.045, 0.12), ("beinVR", -0.045, 0.12)):
        teil("hase", n, Feld(0.009).stab((x, 0.17, z), (x, 0.03, z + 0.02), 0.032, 0.020, c, "haar").ball((x, 0.02, z + 0.038), (0.023, 0.018, 0.036), h, "haar", 0, 0.01).netz(320), (x, 0.17, z))
    for n, x, z in (("beinHL", 0.078, -0.09), ("beinHR", -0.078, -0.09)):
        teil("hase", n, Feld(0.010).ball((x, 0.14, z), (0.048, 0.082, 0.090), c, "haar").ball((x, 0.024, z + 0.055), (0.030, 0.022, 0.085), h, "haar", 0, 0.03).netz(420), (x, 0.17, z))


def schleim():
    k = Feld(0.022)
    k.ball((0, 0.20, 0), (0.36, 0.30, 0.34), "#5fae52", "glatt", 0.05).ball((0, 0.05, 0), (0.44, 0.09, 0.42), "#4f9a48", "glatt", 0.05, 0.09).ball((0.22, 0.10, 0.22), (0.12, 0.09, 0.11), "#4f9a48", "glatt", 0.05, 0.08)
    m = k.netz(1500)
    rg = np.random.default_rng(4)
    for i in range(70):
        a, r = i * 2.4, 0.03 + 0.0032 * i
        y = 0.20 + 0.30 * math.sqrt(max(0, 1 - (r / 0.36) ** 2))
        m.plus(kugel(0.034 + rg.uniform(-0.01, 0.014), farbe("#3f6f32") * rg.uniform(0.8, 1.35), "laub", 0, 7, 5, 0.6).bewege(math.cos(a) * r, y, math.sin(a) * r * 0.94))
    for x, z, h in ((0.05, -0.06, 0.13), (-0.10, 0.02, 0.09)):
        m.plus(zylinder(0.014, h, 8, "#efe6d2").bewege(x, 0.50 + h / 2, z), kugel(0.046, "#d8534a", "glatt", 0.1, 12, 7, 0.6).bewege(x, 0.51 + h, z), *[kugel(0.009, "#fff2e0", "glatt", 0.1, 6, 4).bewege(x + math.cos(q) * 0.026, 0.532 + h, z + math.sin(q) * 0.026) for q in (0.4, 2.3, 4.4)])
    for s in (1, -1):
        m.plus(auge(0.115 * s, 0.25, 0.315, 0.058, "#f4e79a", (0.5, 0.62), 12 * s))
    m.plus(rohr([(-0.09, 0.145, 0.345), (-0.04, 0.115, 0.362), (0.04, 0.115, 0.362), (0.09, 0.145, 0.345)], 0.011, 7, "#234a26"))
    teil("schleim", "koerper", m, (0, 0, 0), 0.2)


def kobold():
    h, b = "#7d9a4a", "#6a4a2c"
    k = Feld(0.013)
    k.ball((0, 0.44, 0), (0.135, 0.15, 0.115), b, "leder").ball((0, 0.56, 0), (0.125, 0.09, 0.095), b, "leder", 0, 0.05).stab((0, 0.62, 0.01), (0, 0.68, 0.03), 0.045, 0.045, h, "haut", 0, 0.02)
    m = k.netz(1000).plus(ring(0.137, 0.018, 20, 6, "#3a2616", "leder", 0, 360, 1.3).skaliere(1, 1, 0.86).bewege(0, 0.39, 0), quader(0.05, 0.045, 0.02, "#d9b04a", "metall").bewege(0, 0.39, 0.125))
    for i in range(7):
        a = i / 7 * math.tau
        m.plus(quader(0.095, 0.13, 0.014, "#4d6a30", "stoff", 0, 0.006, 1, 0.5).bewege(0, -0.065, 0).drehe(x=-14).bewege(0, 0.375, 0.115).drehe(y=math.degrees(a)))
    teil("kobold", "koerper", m)
    f = Feld(0.012)
    f.ball((0, 0.80, 0.03), (0.125, 0.115, 0.115), h, "haut").ball((0, 0.745, 0.075), (0.085, 0.055, 0.070), h, "haut", 0, 0.04).stab((0, 0.80, 0.13), (0, 0.765, 0.215), 0.030, 0.021, h, "haut", 0, 0.025).kasten((0, 0.848, 0.118), (0.085, 0.014, 0.022), 0.012, h, "haut", 0, 0.025)
    g = f.netz(1300)
    for s in (1, -1):
        g.plus(form([(0, -0.045, 0), (0, 0.05, 0), (0.23, 0.075, -0.05), (0.05, 0, -0.03)], [(0, 2, 1), (0, 1, 3), (1, 2, 3), (2, 0, 3)], h, "haut", 0, 0.007, 2, 70).skaliere(s, 1, 1).bewege(0.105 * s, 0.80, 0.02))
        g.plus(auge(0.052 * s, 0.816, 0.128, 0.026, "#ffcf3a", (0.42, 0.6), 10 * s), zylinder(0.009, 0.036, 7, "#f4ecd8", r2=0.002).bewege(0.035 * s, 0.742, 0.142))
    g.plus(rohr([(-0.055, 0.732, 0.128), (0, 0.720, 0.148), (0.055, 0.732, 0.128)], 0.007, 6, "#3a2a1c"))
    g.plus(dreher([(0.135, 0.865), (0.115, 0.92), (0.075, 1.0), (0.03, 1.09), (0, 1.13)], 16, "#8a3a2e", "stoff").drehe(x=-8, um=(0, 0.86, 0)), ring(0.128, 0.017, 20, 6, "#c79a4a", "stoff").bewege(0, 0.868, 0.02))
    teil("kobold", "kopf", g, (0, 0.67, 0.02))
    for s, n in ((1, "L"), (-1, "R")):
        a = Feld(0.011).stab((0.145 * s, 0.575, 0), (0.205 * s, 0.44, 0.02), 0.036, 0.030, h, "haut").stab((0.205 * s, 0.44, 0.02), (0.215 * s, 0.31, 0.09), 0.029, 0.026, h, "haut", 0, 0.02).ball((0.215 * s, 0.285, 0.105), (0.040, 0.036, 0.044), h, "haut", 0, 0.02).netz(520)
        a.plus(zylinder(0.036, 0.055, 12, "#3a2616", "leder").drehe(x=-28).bewege(0.213 * s, 0.35, 0.068))
        if s < 0:
            a.plus(rohr([(-0.215, 0.285, 0.0), (-0.215, 0.285, 0.18), (-0.215, 0.30, 0.38), (-0.215, 0.33, 0.52)], [0.018, 0.021, 0.036, 0.055], 9, "#6d4a2b", "holz"), *[zylinder(0.014, 0.055, 6, "#b9bfc4", "metall", r2=0.002).drehe(z=90 * i).bewege(math.cos(math.radians(90 * i + 90)) * 0.055 - 0.215, math.sin(math.radians(90 * i + 90)) * 0.055 + 0.318, 0.46) for i in range(4)])
        teil("kobold", "arm" + n, a, (0.145 * s, 0.575, 0))
        teil("kobold", "bein" + n, Feld(0.011).stab((0.066 * s, 0.34, 0), (0.078 * s, 0.09, 0), 0.050, 0.034, "#4a3a28", "stoff").ball((0.080 * s, 0.045, 0.045), (0.050, 0.045, 0.095), "#3a2616", "leder", 0, 0.02).netz(420), (0.066 * s, 0.34, 0))


def kaefer():
    k = Feld(0.013)
    k.ball((0, 0.19, -0.04), (0.20, 0.13, 0.25), "#3b3f6e", "glatt", 0.05).ball((0, 0.17, 0.19), (0.12, 0.085, 0.09), "#2b2d4a", "glatt", 0, 0.02)
    m = k.netz(1300)
    m.plus(rohr([(0, 0.27, 0.16), (0, 0.322, 0.03), (0, 0.322, -0.12), (0, 0.24, -0.27)], 0.006, 6, "#14152a"))
    rg = np.random.default_rng(3)
    for i in range(13):
        a, r = i * 2.4, 0.03 + 0.0125 * i
        x, z = math.cos(a) * r, math.sin(a) * r * 1.25 - 0.05
        y = 0.19 + 0.12 * math.sqrt(max(0, 1 - (x / 0.2) ** 2 - ((z + 0.04) / 0.25) ** 2))
        h = rg.uniform(0.10, 0.22) * (1.25 - r * 3)
        m.plus(dreher([(0.021, -0.02), (0.027, h * 0.62), (0, h)], 6, ["#7fe0ff", "#a58cff", "#6fb8ff"][i % 3], "glatt", 0.55, 20).drehe(x=math.degrees(z + 0.05) * 1.3, z=-math.degrees(x) * 2).bewege(x, y, z))
    teil("kaefer", "koerper", m)
    g = Feld(0.010).ball((0, 0.165, 0.30), (0.080, 0.062, 0.065), "#23243c", "glatt").netz(600)
    for s in (1, -1):
        g.plus(auge(0.047 * s, 0.195, 0.340, 0.024, "#ffd23a", (0.6, 0.6), 18 * s), rohr([(0.03 * s, 0.15, 0.35), (0.07 * s, 0.14, 0.41), (0.055 * s, 0.14, 0.47), (0.015 * s, 0.14, 0.49)], [0.019, 0.017, 0.012, 0.003], 8, "#14152a"), rohr([(0.03 * s, 0.215, 0.33), (0.07 * s, 0.30, 0.39), (0.12 * s, 0.33, 0.45)], [0.006, 0.005, 0.003], 5, "#14152a"), kugel(0.012, "#7fe0ff", "glatt", 0.9, 8, 6).bewege(0.12 * s, 0.33, 0.45))
    teil("kaefer", "kopf", g, (0, 0.17, 0.25))
    for s, n in ((1, "L"), (-1, "R")):
        for v, zs in (("V", (0.13, 0.0)), ("H", (-0.10, -0.18))):
            b = Netz()
            for z in zs:
                b.plus(rohr([(0.13 * s, 0.13, z), (0.25 * s, 0.20, z * 1.25), (0.32 * s, 0.09, z * 1.4), (0.35 * s, 0.0, z * 1.5)], [0.022, 0.018, 0.013, 0.006], 8, "#1b1c30"))
            teil("kaefer", "bein" + v + n, b, (0.12 * s, 0.14, sum(zs) / 2))


def geist():
    ringe = []
    n = 26
    for y, r in ((1.10, 0.03), (1.08, 0.12), (1.0, 0.205), (0.86, 0.245), (0.68, 0.25), (0.48, 0.29), (0.28, 0.33), (0.10, 0.36)):
        ringe.append([(math.cos(i / n * math.tau) * r * (1 + 0.09 * math.sin(i / n * math.tau * 5 + y * 3) * (1.1 - y)), y + (0.075 * math.sin(i / n * math.tau * 4) if y < 0.2 else 0), math.sin(i / n * math.tau) * r * (1 + 0.09 * math.sin(i / n * math.tau * 5 + y * 3) * (1.1 - y))) for i in range(n)])
    m = haut(ringe, "#bcd6ee", "stoff", 0.28, 75, False)
    m.f = np.vstack([m.f, [[t[0], t[2], t[1]] for t in m.f]])
    m.c = np.clip(m.c * (0.62 + 0.42 * m.v[:, 1:2]), 0, 1)
    for s in (1, -1):
        m.plus(kugel(0.045, "#16203a", "glatt", 0, 12, 8, 1.35, 0.5).bewege(0.082 * s, 0.905, 0.212), kugel(0.017, "#8fe8ff", "glatt", 1.6, 8, 6).bewege(0.082 * s, 0.905, 0.236))
        m.plus(rohr([(0.22 * s, 0.74, 0.03), (0.34 * s, 0.68, 0.15), (0.37 * s, 0.72, 0.29), (0.35 * s, 0.70, 0.36)], [0.075, 0.062, 0.045, 0.012], 11, "#c8def2", "stoff", 0.28))
    m.plus(kugel(0.036, "#16203a", "glatt", 0, 12, 8, 1.3, 0.5).bewege(0, 0.80, 0.232))
    teil("geist", "koerper", m, (0, 0, 0), 0.2)


def schaf():
    w = "#efe9dc"
    k = Feld(0.022)
    k.ball((0, 0.60, 0), (0.24, 0.23, 0.40), w, "haar")
    rg = np.random.default_rng(8)
    for i in range(110):
        d = rg.normal(size=3)
        d /= np.linalg.norm(d)
        k.ball(np.array([0, 0.60, 0]) + d * [0.235, 0.225, 0.395], rg.uniform(0.055, 0.085), w, "haar", 0, 0.018)
    teil("schaf", "koerper", k.netz(3200), (0, 0, 0), 0.25)
    f = Feld(0.012).ball((0, 0.80, 0.49), (0.088, 0.098, 0.12), "#4a4040", "haar").ball((0, 0.76, 0.59), (0.062, 0.058, 0.055), "#574a48", "haar", 0, 0.03).ball((0, 0.895, 0.44), (0.105, 0.07, 0.095), w, "haar", 0, 0.012).ball((0.06, 0.90, 0.47), 0.05, w, "haar").ball((-0.06, 0.90, 0.47), 0.05, w, "haar")
    g = f.netz(1300)
    for s in (1, -1):
        g.plus(kugel(0.055, "#4a4040", "haar", 0, 12, 7).skaliere(1.5, 0.5, 0.7).drehe(z=-22 * s).bewege(0.145 * s, 0.82, 0.46), auge(0.067 * s, 0.83, 0.565, 0.021, "#e8c86a", (0.9, 0.4), 30 * s), kugel(0.008, "#1c1616", "glatt", 0, 6, 5).bewege(0.02 * s, 0.775, 0.642))
    teil("schaf", "kopf", g, (0, 0.72, 0.36))
    for n, x, z in (("beinVL", 0.12, 0.24), ("beinVR", -0.12, 0.24), ("beinHL", 0.12, -0.24), ("beinHR", -0.12, -0.24)):
        teil("schaf", n, Feld(0.013).stab((x, 0.46, z), (x, 0.06, z), 0.048, 0.034, "#4a4040", "haar").netz(260).plus(zylinder(0.044, 0.07, 10, "#221c1a", "glatt", 0, 0.01, 0.036).bewege(x, 0.035, z + 0.006)), (x, 0.48, z))
    teil("schaf", "schwanz", Feld(0.014).ball((0, 0.60, -0.42), (0.055, 0.095, 0.05), w, "haar").netz(200), (0, 0.66, -0.38))


def huhn():
    w = "#f4efe4"
    k = Feld(0.010).ball((0, 0.27, -0.01), (0.115, 0.115, 0.15), w, "haar").stab((0, 0.30, 0.08), (0, 0.43, 0.125), 0.068, 0.044, w, "haar", 0, 0.05).stab((0, 0.31, -0.10), (0, 0.42, -0.215), 0.07, 0.03, w, "haar", 0, 0.05)
    m = k.netz(1300)
    for i in range(5):
        m.plus(kugel(0.035, farbe("#d9d0bd"), "haar", 0, 9, 6).skaliere(0.32, 1.9, 0.9).drehe(x=-42 - i * 9).bewege((i - 2) * 0.017, 0.435, -0.205 - 0.006 * i))
    teil("huhn", "koerper", m)
    g = Feld(0.008).ball((0, 0.465, 0.135), (0.048, 0.050, 0.052), w, "haar").netz(420)
    g.plus(form([(-0.017, 0.468, 0.178), (0.017, 0.468, 0.178), (0, 0.480, 0.178), (0, 0.455, 0.180), (0, 0.459, 0.232)], [(0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (0, 3, 1, 2)], "#efa32c"), *[kugel(0.017, "#d63a34", "haut", 0, 9, 6).skaliere(0.5, 1.25, 1).bewege(0, 0.525 - 0.004 * abs(i - 1), 0.112 + i * 0.022) for i in range(3)])
    for s in (1, -1):
        g.plus(auge(0.037 * s, 0.478, 0.158, 0.0105, "#2a1a10", (0.8, 0.8), 45 * s), kugel(0.013, "#d63a34", "haut", 0, 8, 6, 1.5).bewege(0.010 * s, 0.428, 0.181))
    teil("huhn", "kopf", g, (0, 0.42, 0.12))
    for s, n in ((1, "L"), (-1, "R")):
        b = zylinder(0.010, 0.17, 7, "#efa32c").bewege(0.048 * s, 0.095, 0)
        teil("huhn", "bein" + n, b.plus(*[rohr([(0.048 * s, 0.012, 0), (0.048 * s + math.sin(a) * 0.055, 0.006, math.cos(a) * 0.055)], [0.009, 0.004], 5, "#efa32c") for a in (-0.6, 0, 0.6, math.pi)]), (0.048 * s, 0.18, 0))
        teil("huhn", "arm" + n, Feld(0.009).ball((0.112 * s, 0.285, -0.02), (0.022, 0.068, 0.105), "#e2d9c6", "haar").netz(260), (0.105 * s, 0.33, 0.03))


KATZEN = [
    ("mimi", "#e8b878", "#c07f3c", "#fbf3e6", "#7fb04a", tigern("#e8b878", "#c07f3c", "#fbf3e6"), "#fbf3e6"),
    ("ruru", "#8d8d98", "#565660", "#c9c9d0", "#d9a93a", tigern("#8d8d98", "#565660", "#c9c9d0", 74), None),
    ("pepp", "#34343f", "#24242c", "#f2efe8", "#e0c23a", einfarbig("#34343f", "#f2efe8"), "#f2efe8"),
    ("kiki", "#f3ead9", "#c98a4e", "#fffaf2", "#5aa0c8", flecken("#f3ead9", "#c98a4e", "#fffaf2", 5), None),
    ("nino", "#d18750", "#93542c", "#f7e6d2", "#8aa83c", tigern("#d18750", "#93542c", "#f7e6d2", 52), None),
    ("smoo", "#71849e", "#4c5f7c", "#aebccf", "#e39a3a", einfarbig("#71849e", "#aebccf"), None),
]

if __name__ == "__main__":
    wahl = argumente()
    for n, *rest in KATZEN:
        if not wahl or n in wahl:
            katze(n, *rest[:4], rest[4], rest[5])
    for fn in (hase, schleim, kobold, kaefer, geist, schaf, huhn):
        if not wahl or fn.__name__ in wahl:
            fn()
    glb(ROH / ("tiere.glb" if not wahl else "tiere_probe.glb"), T, knoten=P)
    print(sum(len(m.f) for m in T.values()), "Dreiecke")
