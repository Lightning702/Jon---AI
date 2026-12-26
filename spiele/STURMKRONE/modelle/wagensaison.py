import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fahrzeuge import *

NEU = {}
dunkler = lambda c, f=0.7: farbe(c) * f
BLITZ = np.array([(-0.006, 0.044), (0.020, 0.044), (0.007, 0.010), (0.024, 0.010), (-0.014, -0.050), (0.000, -0.008), (-0.018, -0.008)])


def neu(fn):
    NEU[fn.__name__] = fn
    return fn


def blitz(k, c, g=2.4, dick=0.02):
    return platte([tuple(p) for p in BLITZ * k], dick, c, "glatt", g, 0.004)


def feder(l, b, c, kiel, dick=0.016, stoff="metall"):
    q_ = platte([(0, 0.01), (b * 0.55, l * 0.12), (b, l * 0.50), (b * 0.72, l * 0.82), (0, l), (-b * 0.72, l * 0.82), (-b, l * 0.50), (-b * 0.55, l * 0.12)], dick, c, stoff, 0, 0.004)
    return q_.plus(rohr([(0, 0, dick * 0.5), (0, l * 0.5, dick * 0.62), (0, l * 0.94, dick * 0.5)], [0.011, 0.008, 0.003], 6, kiel, "metall"))


def splitter(h, r_, c, g=0.0):
    return dreher([(r_ * 0.55, 0), (r_, h * 0.24), (r_ * 0.78, h * 0.70), (0, h)], 6, c, "glatt", g, 10)


def leuchtrad(r, b, felge, licht, stollen=0, speichen=5, breit=0.62):
    m = rad(r, b, felge, stollen, speichen, breit)
    for s in (1, -1):
        m.plus(ring(r * breit * 1.01, r * 0.026, 32, 7, licht, "glatt", 3.0).drehe(z=90).bewege(b * 0.47 * s, 0, 0))
    return m


@neu
def donnerkrad():
    blau, dunkel, gelb, licht = "#2459d6", "#16213f", "#f7c531", "#5fe3ff"
    orte = [(0, 0.37, 0.80), (0, 0.37, -0.74)]
    f = Feld(0.0165)
    f.stab((0, 0.93, 0.28), (0, 0.965, -0.04), 0.155, 0.112, blau, "glatt")
    f.stab((0, 1.00, 0.44), (0, 0.885, 0.84), 0.165, 0.062, blau, "glatt", k=0.05, flach=(1, 0.85, 1))
    f.stab((0, 0.95, -0.46), (0, 1.13, -1.04), 0.118, 0.026, blau, "glatt", k=0.05, flach=(1, 0.52, 1))
    f.stab((0, 0.455, 0.36), (0, 0.42, -0.34), 0.140, 0.115, dunkel, "glatt", flach=(1, 0.72, 1))
    for s in (1, -1):
        f.stab((0.125 * s, 0.90, 0.42), (0.115 * s, 0.56, 0.30), 0.120, 0.085, blau, "glatt", k=0.05, flach=(0.38, 1, 1))
        f.stab((0.112 * s, 0.88, -0.30), (0.100 * s, 0.95, -0.72), 0.095, 0.060, blau, "glatt", k=0.03, flach=(0.36, 1, 1))
        f.stab((0.075 * s, 1.08, 0.46), (0.150 * s, 1.30, 0.26), 0.038, 0.006, blau, "glatt", k=0.018, flach=(1, 1, 0.6))
    l = f.netz(5600)
    l.bemale(lambda p, c: farbe(gelb) if abs(p[0]) < 0.036 and p[1] > 0.90 and p[2] > -0.10 else c, [((0.036, 0, 0), (1, 0, 0)), ((-0.036, 0, 0), (1, 0, 0))])
    t = Feld(0.017).stab((0, 1.005, -0.05), (0, 0.985, -0.58), 0.082, 0.090, SCHWARZ, "leder", 0, 0.03, "+", (1, 0.5, 1)).netz(600)
    t.plus(scheibe([(0.105, 1.12, 0.50), (-0.105, 1.12, 0.50), (-0.085, 1.27, 0.36), (0.085, 1.27, 0.36)], [(0, 3, 2, 1)]))
    t.plus(q(0.22, 0.24, 0.32, 0, 0.62, 0.02, GRAU, "metall", 0, 0.05), zylinder(0.095, 0.28, 18, "#c9ced2", "metall").drehe(z=90).bewege(0, 0.56, -0.14), *[q(0.25, 0.012, 0.22, 0, 0.68 + i * 0.030, 0.09, "#a9b1b7", "metall") for i in range(5)])
    t.plus(beide(lambda: rohr([(0.115, 0.37, 0.80), (0.105, 0.74, 0.64), (0.095, 1.10, 0.45)], [0.030, 0.030, 0.024], 9, "#e8b43a", "metall")), beide(lambda: rohr([(0.135, 0.37, -0.74), (0.105, 0.47, -0.16)], 0.032, 9, "#c9ced2", "metall")), rohr([(0, 0.50, -0.38), (0, 0.88, -0.26)], 0.040, 9, gelb, "metall"))
    t.plus(q(0.24, 0.03, 0.09, 0, 1.07, 0.45, GRAU, "metall"), beide(lambda: setz(rohr([(0, 1.09, 0.44), (0.16, 1.18, 0.42), (0.38, 1.16, 0.32)], 0.015, 8, GRAU, "metall"), rohr([(0.28, 1.172, 0.363), (0.41, 1.157, 0.31)], 0.023, 9, SCHWARZ, "leder"), rohr([(0.20, 1.18, 0.40), (0.25, 1.30, 0.40)], 0.008, 6, GRAU, "metall"), q(0.11, 0.06, 0.02, 0.26, 1.32, 0.40, dunkel, "glatt", 0, 0.012))))
    t.plus(beide(lambda: q(0.115, 0.030, 0.05, 0.066, 0.985, 0.795, licht, "glatt", 4.0, 0.010, (28, 24, -20))), q(0.10, 0.035, 0.03, 0, 1.115, -1.03, "#ff3a2a", "glatt", 2.8), beide(lambda: q(0.15, 0.022, 0.07, 0.19, 0.33, -0.06, GRAU, "metall")))
    t.plus(beide(lambda: blitz(4.4, gelb, 0.35, 0.024).drehe(y=90).bewege(0.166, 0.735, 0.315)), beide(lambda: blitz(3.2, licht, 3.0, 0.032).drehe(y=90).bewege(0.168, 0.740, 0.315)))
    t.plus(beide(lambda: rohr([(0.150, 0.445, 0.34), (0.158, 0.420, 0.0), (0.135, 0.410, -0.32)], 0.011, 7, licht, "glatt", 3.4)))
    for i, y in enumerate((0.52, 0.62)):
        t.plus(beide(lambda: rohr([(0.10, 0.56, 0.12), (0.19, y - 0.05, 0.02), (0.20, y, -0.40), (0.185, y + 0.10, -0.92)], [0.028, 0.034, 0.042, 0.048], 11, "#c9ced2", "metall")), beide(lambda: zylinder(0.034, 0.02, 14, "#ff8a2a", "glatt", 3.0, 0.004).drehe(x=78).bewege(0.1845, y + 0.104, -0.935)))
    for (x, y, z), a0, a1 in ((orte[0], 35, 150), (orte[1], 20, 128)):
        bogen = [(0, y + math.sin(math.radians(a)) * 0.445, z + math.cos(math.radians(a)) * 0.445) for a in range(a0, a1 + 1, 9)]
        n = len(bogen)
        t.plus(haut([[(xx * (0.75 + 0.25 * math.sin(i / (n - 1) * math.pi)), b[1] + dy, b[2]) for xx, dy in ((-0.115, -0.018), (-0.115, 0.004), (0, 0.022), (0.115, 0.004), (0.115, -0.018), (0, -0.004))] for i, b in enumerate(bogen)], blau, "glatt", 0, 60))
    return l.plus(t), leuchtrad(0.37, 0.20, gelb, licht, 0, 6, 0.70), orte


@neu
def rabenpfeil():
    kr, d2, vio, gold, licht = "#3d3272", "#211c3a", "#6a4fc4", "#d3a950", "#b78bff"
    r = [(0.84, 0.35, 1.32, 0.35, 0.27), (-0.84, 0.35, 1.32, 0.35, 0.27), (0.85, 0.36, -1.28, 0.36, 0.31), (-0.85, 0.36, -1.28, 0.36, 0.31)]
    l = karosserie([(-2.24, 0.80, 0.36, 0.82, 0.74), (-2.05, 0.97, 0.22, 0.93, 0.88), (-1.30, 1.03, 0.17, 0.95, 0.92), (-0.55, 0.93, 0.16, 0.80, 0.84), (0.45, 0.92, 0.16, 0.75, 0.82), (1.30, 0.99, 0.17, 0.74, 0.85), (1.95, 0.82, 0.19, 0.55, 0.66), (2.30, 0.52, 0.25, 0.45, 0.40), (2.52, 0.20, 0.31, 0.40, 0.15)], r, kr)
    l.plus(koerper([[(0.60, 1.135, z), (0.60, 1.185, z), (0.3, 1.215, z), (-0.3, 1.215, z), (-0.60, 1.185, z), (-0.60, 1.135, z)] for z in (-0.72, -0.10)], kr))
    for z0, z1, y0, y1, x0, x1 in ((0.98, -0.10, 0.76, 1.17, 0.74, 0.60), (-1.62, -0.72, 0.88, 1.17, 0.72, 0.60)):
        l.plus(beide(lambda: rohr([(x0, y0, z0), (x1, y1, z1)], 0.045, 8, kr, "glatt", 0, 0.7)))
    t = Netz().plus(scheibe([(0.72, 0.76, 0.96), (-0.72, 0.76, 0.96), (-0.57, 1.17, -0.10), (0.57, 1.17, -0.10)], [(0, 3, 2, 1)]), scheibe([(0.70, 0.89, -1.60), (-0.70, 0.89, -1.60), (-0.57, 1.17, -0.72), (0.57, 1.17, -0.72)], [(0, 1, 2, 3)]))
    t.plus(beide(lambda: scheibe([(0.80, 0.79, 0.86), (0.82, 0.84, -0.66), (0.79, 0.90, -1.35), (0.605, 1.16, -0.72), (0.605, 1.16, -0.12)], [(0, 1, 2, 3, 4)])))
    t.plus(rohr([(0, 0.775, 1.00), (0, 0.745, 1.50), (0, 0.590, 1.98), (0, 0.485, 2.32), (0, 0.375, 2.60)], [0.020, 0.030, 0.034, 0.032, 0.004], 9, gold, "metall", 0, 1.2))
    t.plus(beide(lambda: rohr([(0.30, 0.735, 1.20), (0.36, 0.660, 1.74), (0.22, 0.480, 2.28), (0.02, 0.375, 2.56)], [0.008, 0.013, 0.013, 0.004], 7, gold, "metall")))
    t.plus(beide(lambda: rohr([(0.30, 0.590, 2.02), (0.50, 0.615, 1.90), (0.74, 0.660, 1.66)], [0.012, 0.030, 0.006], 8, licht, "glatt", 4.2)))
    t.plus(rohr([(-0.78, 0.735, -2.16), (-0.40, 0.700, -2.265), (0, 0.690, -2.275), (0.40, 0.700, -2.265), (0.78, 0.735, -2.16)], 0.026, 8, licht, "glatt", 3.6), q(1.3, 0.16, 0.10, 0, 0.32, -2.20, SCHWARZ, "metall"))
    for i in range(3):
        t.plus(beide(lambda: zylinder(0.050, 0.16, 14, gold, "metall").drehe(x=90).bewege(0.30 + i * 0.13, 0.36, -2.26)), beide(lambda: zylinder(0.036, 0.02, 12, licht, "glatt", 3.0, 0.004).drehe(x=90).bewege(0.30 + i * 0.13, 0.36, -2.345)))
    for i in range(6):
        ln = 0.86 - i * 0.075
        t.plus(beide(lambda: feder(ln, 0.095, (d2, vio)[i % 2], gold if i == 0 else "#8f89b0", 0.018).drehe(x=-62 + i * 11).drehe(y=-12).drehe(z=-13 - i * 3).bewege(0.80 + i * 0.022, 0.88 - i * 0.030, -1.52 - i * 0.055)))
    for i in range(9):
        t.plus(beide(lambda: feder(0.34, 0.070, (d2, vio, d2)[i % 3], "#8f89b0", 0.014).drehe(x=-104).drehe(z=-6).bewege(0.952 + 0.012 * (i % 2), 0.245 + 0.030 * (i % 2), 0.86 - i * 0.175)))
    for i in range(5):
        t.plus(feder(0.30 - i * 0.02, 0.055, (vio, d2)[i % 2], gold if i == 0 else "#8f89b0", 0.014).drehe(x=-64 - i * 3).bewege(0, 1.20 - i * 0.004, -0.10 - i * 0.145))
    t.plus(beide(lambda: setz(q(0.17, 0.10, 0.10, 0.98, 0.90, 0.62, d2, "glatt", 0, 0.03), rohr([(0.82, 0.80, 0.62), (0.94, 0.88, 0.62)], 0.018, 6, SCHWARZ, "glatt"))), q(1.5, 0.05, 3.0, 0, 0.16, 0, SCHWARZ, "glatt"), beide(lambda: q(0.02, 0.025, 0.16, 0.918, 0.68, -0.28, gold, "metall")))
    t.plus(beide(lambda: rohr([(0.86, 0.150, 1.00), (0.90, 0.145, 0), (0.86, 0.150, -0.95)], 0.016, 6, licht, "glatt", 3.2)))
    return l.plus(t), leuchtrad(0.355, 0.27, gold, licht, 0, 9, 0.74), [x[:3] for x in r]


@neu
def drachenwagen():
    g0, g1, ba, ho, gold, rot, au = "#1f9a68", "#136044", "#f0dfab", "#efe4cc", "#e2b04a", "#c23530", "#ffb52e"
    r = [(0.86, 0.44, 1.38), (-0.86, 0.44, 1.38), (0.86, 0.44, -1.32), (-0.86, 0.44, -1.32)]
    l = karosserie([(-2.12, 0.90, 0.58, 1.12, 0.88), (-2.02, 0.95, 0.50, 1.16, 0.92), (-0.80, 0.96, 0.46, 1.16, 0.92), (0.55, 0.96, 0.46, 1.14, 0.92), (0.95, 0.95, 0.48, 1.12, 0.88), (1.80, 0.90, 0.54, 1.04, 0.78), (1.98, 0.80, 0.60, 0.96, 0.66)], [(*x, 0.44, 0.31) for x in r], g0, 0.10)
    l.plus(q(1.72, 0.09, 1.95, 0, 1.92, -0.78, g0, "glatt", 0, 0.04))
    for z0, z1 in ((0.68, 0.16), (-0.72, -0.72), (-1.95, -1.75)):
        l.plus(beide(lambda: rohr([(0.86, 1.10, z0), (0.80, 1.90, z1)], 0.055, 8, g1, "glatt")))
    f = Feld(0.026)
    f.stab((0, 1.12, 0.98), (0, 1.02, 2.12), 0.52, 0.33, g0, "leder", flach=(1, 0.62, 1))
    f.stab((0, 1.14, 1.80), (0, 1.06, 2.36), 0.26, 0.21, g0, "leder", k=0.10, flach=(1, 0.72, 1))
    for s in (1, -1):
        f.ball((0.125 * s, 1.185, 2.36), (0.090, 0.070, 0.095), g0, "leder", k=0.05)
        f.ball((0.140 * s, 1.200, 2.455), (0.034, 0.028, 0.05), g1, "leder", 0, 0.012, "-")
        f.stab((0.18 * s, 1.33, 1.88), (0.50 * s, 1.47, 1.28), 0.085, 0.060, g1, "leder", k=0.06)
        f.stab((0.46 * s, 1.10, 1.30), (0.74 * s, 1.12, 0.92), 0.17, 0.07, g0, "leder", k=0.10)
    f.stab((0, 0.70, 1.62), (0, 0.74, 2.30), 0.40, 0.23, ba, "leder", k=0.01, flach=(1.05, 0.42, 1))
    t = f.netz(7000)
    for s in (1, -1):
        t.plus(kugel(0.108, au, "glatt", 2.0, 20, 13, 1, 0.8).drehe(y=52 * s).bewege(0.330 * s, 1.300, 1.700), kugel(0.052, "#0a0b0d", "glatt", 0, 14, 9, 2.0, 0.5).skaliere(0.55, 1, 1).drehe(y=52 * s).bewege(0.395 * s, 1.302, 1.752))
        h = [(0.34 * s, 1.40, 1.26), (0.50 * s, 1.72, 0.98), (0.66 * s, 2.06, 0.52), (0.62 * s, 2.36, 0.02), (0.50 * s, 2.62, -0.30)]
        t.plus(rohr(h, [0.125, 0.108, 0.082, 0.050, 0.004], 14, ho, "glatt"))
        for i in range(6):
            a = np.array(h[i // 2]) + (np.array(h[i // 2 + 1]) - h[i // 2]) * (i % 2) * 0.5
            t.plus(kugel(0.128 - i * 0.012, dunkler(ho, 0.80), "glatt", 0, 14, 7, 0.26, 1).drehe(x=48 + i * 8).bewege(*a))
        for i in range(6):
            z = 1.84 + i * 0.105
            x = 0.318 - i * 0.030
            t.plus(rohr([(x * s, 0.985, z), (x * s, 0.865 - (0.05 if i in (1, 5) else 0), z + 0.012)], [0.032, 0.003], 8, "#fffaf0", "glatt"), rohr([(x * s * 0.97, 0.800, z + 0.05), (x * s * 0.97, 0.900, z + 0.06)], [0.026, 0.003], 8, "#fffaf0", "glatt"))
    for i in range(4):
        t.plus(platte([(-0.13, 0), (0.13, 0), (-0.09, 0.27 - i * 0.022)], 0.05, rot, "leder", 0, 0.014).drehe(y=90).bewege(0, 1.41 + 0.018 * i, 1.62 - i * 0.24))
    t.plus(scheibe([(0.80, 1.14, 0.66), (-0.80, 1.14, 0.66), (-0.76, 1.88, 0.17), (0.76, 1.88, 0.17)], [(0, 3, 2, 1)]), scheibe([(0.80, 1.14, -1.93), (-0.80, 1.14, -1.93), (-0.76, 1.88, -1.74), (0.76, 1.88, -1.74)], [(0, 1, 2, 3)]))
    t.plus(beide(lambda: scheibe([(0.855, 1.14, 0.60), (0.855, 1.14, -0.68), (0.80, 1.86, -0.70), (0.80, 1.86, 0.18)], [(0, 1, 2, 3)])), beide(lambda: scheibe([(0.855, 1.14, -0.76), (0.855, 1.14, -1.90), (0.80, 1.86, -1.74), (0.80, 1.86, -0.74)], [(0, 1, 2, 3)])))
    toene = (g0, "#27ab75", "#1a8157")
    for j in range(6):
        for i in range(7):
            x = (i - 3 + 0.5 * (j % 2)) * 0.245
            if abs(x) > 0.86:
                continue
            t.plus(platte([(-0.125, 0), (0.125, 0), (0.125, -0.20), (0, -0.36), (-0.125, -0.20)], 0.028, toene[(i + j) % 3], "leder", 0, 0).drehe(x=90 - 7).bewege(x, 1.985, 0.16 - j * 0.315 - 0.02))
    for j in range(3):
        for i in range(8):
            z = 0.42 - i * 0.215 - 0.107 * (j % 2)
            t.plus(beide(lambda: platte([(-0.108, 0), (0.108, 0), (0.108, -0.13), (0, -0.22), (-0.108, -0.13)], 0.024, toene[(i + j) % 3], "leder", 0, 0).drehe(x=-7).drehe(y=90).bewege(0.972, 1.075 - j * 0.150, z)))
    for i in range(6):
        t.plus(platte([(-0.15, 0), (0.15, 0), (-0.10, 0.30 - abs(i - 1.5) * 0.030)], 0.05, rot, "leder", 0, 0.014).drehe(y=90).bewege(0, 1.985, 0.02 - i * 0.33))
    P = [(0, 1.00, -2.05), (0, 0.96, -2.42), (0.06, 1.06, -2.74), (0.14, 1.32, -2.95), (0.16, 1.62, -2.98)]
    R = [0.24, 0.20, 0.145, 0.090, 0.030]
    f = Feld(0.022)
    for i in range(4):
        f.stab(P[i], P[i + 1], R[i], R[i + 1], g0, "leder", k=0.05)
    t.plus(f.netz(1400), platte([(0, 0.26), (0.17, 0.02), (0.06, -0.06), (0, -0.12), (-0.06, -0.06), (-0.17, 0.02)], 0.05, rot, "leder", 0, 0.014).drehe(z=-4).bewege(0.165, 1.72, -2.98))
    for i in range(4):
        a, e = np.array(P[i]), np.array(P[i + 1])
        d = (e - a) / np.linalg.norm(e - a)
        o = np.array([0, d[2], -d[1]]) * (-1 if d[2] < 0 else 1)
        m_ = (a + e) / 2 + o * (R[i] + R[i + 1]) * 0.46
        t.plus(platte([(-0.085, 0), (0.085, 0), (-0.05, 0.19 - i * 0.025)], 0.04, rot, "leder", 0, 0.012).drehe(y=90).drehe(x=math.degrees(math.atan2(o[2], o[1]))).bewege(*m_))
    for s in (1, -1):
        k = [(0.92 * s, 1.18, -0.85), (1.12 * s, 1.62, -1.05), (1.20 * s, 2.02, -1.50)]
        sp = [(1.34 * s, 1.88, -2.20), (1.24 * s, 1.52, -2.32), (1.10 * s, 1.24, -2.16)]
        t.plus(rohr(k, [0.060, 0.050, 0.020], 9, g1, "leder"))
        for e in sp:
            t.plus(rohr([k[2], tuple((a + b) / 2 + (0.03 * s if j == 0 else 0.03) for j, (a, b) in enumerate(zip(k[2], e))), e], [0.024, 0.020, 0.006], 7, g1, "leder"))
        p = [k[2], sp[0], sp[1], sp[2], k[0], k[1]]
        fl = form(p, [(0, 1, 2), (0, 2, 3), (0, 3, 5), (5, 3, 4)], rot, "leder", 0.06, 0, 1, 70, 2)
        ru = fl.kopie()
        ru.f, ru.n = ru.f[:, ::-1], -ru.n
        t.plus(fl, ru)
    t.plus(leuchte(0.76, 0.94, -2.15, 0.10, 0.22, "#ff5a2a"), q(1.75, 0.16, 0.16, 0, 0.60, -2.18, gold, "metall", 0, 0.05), beide(lambda: q(0.20, 0.06, 2.0, 1.00, 0.44, 0.02, gold, "metall")), beide(lambda: q(0.02, 0.03, 0.18, 0.985, 1.10, -0.42, gold, "metall")))
    t.plus(beide(lambda: rohr([(0.98, 1.00, 0.55), (1.12, 1.18, 0.55)], 0.018, 6, SCHWARZ, "glatt")), beide(lambda: q(0.05, 0.22, 0.16, 1.12, 1.24, 0.55, g1, "glatt")))
    return l.plus(t), leuchtrad(0.44, 0.31, gold, au, 16, 6, 0.60), r


@neu
def kaisergleiter():
    s0, s1, gold, li, tief = "#2f3752", "#1b2036", "#e6b34c", "#72ecff", "#26379a"
    f = Feld(0.034)
    f.ball((0, 0.62, 0.02), (0.92, 0.27, 2.12), s0, "metall")
    f.stab((0, 0.64, 1.10), (0, 0.60, 2.42), 0.50, 0.10, s0, "metall", k=0.15, flach=(1, 0.52, 1))
    for s in (1, -1):
        f.stab((0.86 * s, 0.58, 1.16), (0.98 * s, 0.62, -1.60), 0.18, 0.32, s0, "metall", k=0.12, flach=(1, 0.82, 1))
        f.stab((0.90 * s, 0.78, -0.95), (1.14 * s, 1.72, -2.12), 0.40, 0.12, s1, "metall", k=0.06, flach=(0.16, 1, 1))
        f.stab((0.98 * s, 0.62, -1.40), (0.98 * s, 0.62, -2.3), 0.20, 0.20, s1, "metall", 0, 0.01, "-")
    f.ball((0, 0.98, -0.12), (0.60, 0.42, 1.08), s0, "metall", 0, 0.03, "-")
    l = f.netz(9000)
    t = Feld(0.045).ball((0, 0.80, -0.12), (0.62, 0.50, 1.12), "#1f3f6a", "glatt").kasten((0, 0.36, 0), (2, 0.40, 3), 0.01, GLAS, "glatt", 0, 0.005, "-").netz(1100)
    t.plus(ring(0.625, 0.030, 44, 9, gold, "metall").skaliere(1, 1, 1.80).bewege(0, 0.79, -0.12), rohr([(0, 1.30, -0.68), (0, 1.32, -0.12), (0, 1.22, 0.45), (0, 0.98, 0.84)], 0.024, 8, gold, "metall"))
    kr = Netz()
    n = 96
    hoehe = lambda a: 0.050 + 0.300 * max(0.0, 1 - abs(((a / math.tau * 9) % 1) - 0.5) * 3.0) * (0.55 + 0.45 * max(math.sin(a), -0.3))
    r1, r2 = [], []
    for i in range(n):
        a = i / n * math.tau
        h = hoehe(a)
        r1.append((math.cos(a) * 0.30, 0, math.sin(a) * 0.30))
        r2.append((math.cos(a) * (0.305 + h * 0.24), h, math.sin(a) * (0.305 + h * 0.24)))
    i1, i2 = [(x * 0.94, y, z * 0.94) for x, y, z in r1], [(x * 0.95, y, z * 0.95) for x, y, z in r2]
    kr.plus(haut([i1, r1, r2, i2, i1], gold, "metall", 0, 30, False), ring(0.306, 0.020, 44, 8, gold, "metall"))
    for i in range(9):
        a = (i + 0.5) / 9 * math.tau
        h = hoehe(a)
        kr.plus(kugel(0.026, li, "glatt", 3.0, 12, 8, 1.5).bewege(math.cos(a) * 0.330, 0.075, math.sin(a) * 0.330), splitter(0.11, 0.022, li, 2.8).bewege(math.cos(a) * (0.33 + h * 0.24), h + 0.045, math.sin(a) * (0.33 + h * 0.24)))
    t.plus(kr.drehe(x=9).bewege(0, 0.835, 1.36), splitter(0.40, 0.085, li, 2.6).bewege(0, 0.86, 1.36), ring(0.16, 0.012, 30, 7, gold, "metall").drehe(x=20, z=14).bewege(0, 1.04, 1.36))
    t.plus(rohr([(0, 0.79, 1.72), (0, 0.735, 2.10), (0, 0.63, 2.62)], [0.030, 0.034, 0.004], 9, gold, "metall"), beide(lambda: rohr([(0.42, 0.800, 1.10), (0.36, 0.755, 1.72), (0.12, 0.665, 2.36), (0, 0.625, 2.54)], [0.016, 0.022, 0.018, 0.006], 8, gold, "metall")))
    t.plus(beide(lambda: rohr([(0.30, 0.700, 2.06), (0.46, 0.690, 1.80), (0.72, 0.665, 1.36)], [0.010, 0.030, 0.010], 8, li, "glatt", 4.2)))
    for s in (1, -1):
        kante = [(0.90 * s, 0.92, -0.72), (1.02 * s, 1.40, -1.36), (1.165 * s, 1.88, -2.18), (1.120 * s, 1.52, -2.42), (1.00 * s, 0.98, -2.10)]
        t.plus(rohr(kante, [0.012, 0.030, 0.012, 0.022, 0.016], 8, gold, "metall"))
        for v in (1, -1):
            z_ = [(0.935, 0.98, -1.02), (0.985, 1.12, -1.36), (0.955, 1.18, -1.30), (1.030, 1.36, -1.70), (1.000, 1.42, -1.66), (1.095, 1.66, -2.06)]
            t.plus(rohr([(x * s + 0.078 * s * v * (0.4 + 0.6 * math.sin((i + 0.6) / 6 * math.pi)), y, z) for i, (x, y, z) in enumerate(z_)], [0.006, 0.015, 0.012, 0.015, 0.010, 0.003], 7, li, "glatt", 3.4))
        t.plus(dreher([(0.17, 0), (0.12, 0.05), (0, 0.07)], 24, li, "glatt", 3.4).drehe(x=-90).bewege(0.98 * s, 0.62, -1.66), ring(0.245, 0.042, 30, 9, gold, "metall").drehe(x=90).bewege(0.98 * s, 0.62, -1.90), ring(0.180, 0.016, 28, 7, li, "glatt", 2.6).drehe(x=90).bewege(0.98 * s, 0.62, -1.98))
        t.plus(rohr([(0.930 * s, 0.740, 1.12), (1.085 * s, 0.760, 0.20), (1.225 * s, 0.790, -1.10), (1.200 * s, 0.800, -1.78)], [0.010, 0.020, 0.024, 0.010], 8, gold, "metall"), rohr([(0.900 * s, 0.500, 1.10), (1.080 * s, 0.500, 0.20), (1.200 * s, 0.500, -1.10)], 0.012, 7, li, "glatt", 3.2))
        for z in (1.0, -1.05):
            t.plus(dreher([(0.36, 0.10), (0.42, 0.02), (0.34, -0.04)], 28, gold, "metall", 0, 38, False).bewege(0.80 * s, 0.30, z), zylinder(0.32, 0.03, 28, li, "glatt", 3.2, 0.004).bewege(0.80 * s, 0.28, z), *[q(0.62, 0.02, 0.05, 0, 0, 0, SCHWARZ, "metall").drehe(y=a).bewege(0.80 * s, 0.262, z) for a in (0, 60, 120)])
        for i, (x, y, z, h) in enumerate(((0.62, 1.42, -1.62, 0.26), (0.34, 1.62, -1.92, 0.20), (0.80, 1.16, -1.44, 0.17))):
            t.plus(splitter(h, h * 0.17, (li, gold, li)[i], (2.4, 0, 2.4)[i]).drehe(x=-10, z=-8 * s).bewege(x * s, y, z))
    t.plus(rohr([(-0.62, 0.80, -1.78), (0, 0.86, -1.98), (0.62, 0.80, -1.78)], 0.024, 8, "#ff4a5a", "glatt", 3.0), platte([(-0.34, 0), (0.34, 0), (0.40, 0.16), (0.22, 0.10), (0.13, 0.26), (0, 0.12), (-0.13, 0.26), (-0.22, 0.10), (-0.40, 0.16)], 0.05, gold, "metall", 0, 0.012).drehe(x=-24).bewege(0, 0.86, -1.62))
    return l.plus(t), None, []


if __name__ == "__main__":
    for n in argumente() or list(NEU):
        m, r, orte = NEU[n]()
        verschatten(m, 0.5, 0.75, 0.0, 14)
        netze, stellen = {n: m}, {}
        if r is not None:
            verschatten(r, 0.2, 0.7, None, 12)
            for i, o in enumerate(orte):
                k = f"{n}_rad{i}"
                netze[k] = r.kopie() if o[0] >= 0 else r.kopie().drehe(y=180)
                stellen[k] = o
        for k in list(netze):
            netze[k + "__f"] = verringern(netze[k], 380 if "_rad" in k else 1500)
        glb(ZIEL / "wagen" / f"{n}.glb", netze, None, stellen)
        print(n, len(m.f), "Dreiecke", round((ZIEL / "wagen" / f"{n}.glb").stat().st_size / 1024), "KB", flush=True)
