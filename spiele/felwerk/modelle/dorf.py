import sys
from pathlib import Path

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER.parent.parent / "STURMKRONE" / "modelle"))
from basis import *

ROH = HIER / "roh"
M = {}
RG = np.random.default_rng(12)


def bau(name):
    def h(fn):
        M[name] = fn
        return fn
    return h


def q(b, h, t, x, y, z, c, stoff="glatt", glanz=0, fase=0.015):
    return quader(b, h, t, c, stoff, glanz, min(fase, b / 3, h / 3, t / 3), 1).bewege(x, y, z)


def ton(c, w=0.12):
    return np.clip(farbe(c) * RG.uniform(1 - w, 1 + w), 0, 1)


def sockel(hw, hd, h):
    m = q(hw * 2, 1.4, hd * 2, 0, -0.7, 0, "#8f897d", "fels", 0, 0)
    for z, n in ((hd, hw), (-hd, hw)):
        x = -n
        while x < n - 0.05:
            b = min(RG.uniform(0.32, 0.62), n - x)
            m.plus(q(b - 0.02, h, 0.24, x + b / 2, h / 2, z, ton("#a29c90"), "fels", 0, 0.035))
            x += b
    for x, n in ((hw, hd), (-hw, hd)):
        z = -n
        while z < n - 0.05:
            b = min(RG.uniform(0.32, 0.62), n - z)
            m.plus(q(0.24, h, b - 0.02, x, h / 2, z + b / 2, ton("#a29c90"), "fels", 0, 0.035))
            z += b
    return m


def dach(hw, hd, basis, first, c, reihen, breite=0.34, stroh=False):
    m = Netz()
    ow, od = hw + 0.42, hd + 0.52
    lauf = math.hypot(od, first - basis)
    w = math.degrees(math.atan2(first - basis, od))
    for s in (1, -1):
        t = Netz()
        t.plus(q(ow * 2, 0.08, lauf, 0, -0.04, lauf / 2, "#5a4028", "holz", 0, 0.01))
        for r in range(reihen):
            z = lauf * (r + 0.5) / reihen
            x = -ow + (breite / 2 if r % 2 else 0)
            while x < ow - 0.02:
                b = min(breite, ow - x) if x > -ow - 0.01 else breite
                l = lauf / reihen * (1.35 if stroh else 1.25)
                t.plus(q(b - (0.0 if stroh else 0.018), 0.10 if stroh else 0.045, l, x + b / 2, 0.075 if stroh else 0.045, z + RG.uniform(-0.03, 0.03) * (2 if stroh else 0.4), ton(c, 0.15), "stoff" if stroh else "dach", 0, 0.03 if stroh else 0).drehe(x=-3.5, um=(x + b / 2, 0.05, z)))
                x += breite
        t.drehe(x=w).drehe(y=0 if s > 0 else 180).bewege(0, first, 0)
        m.plus(t)
    m.plus(rohr([(-ow - 0.03, first + 0.07, 0), (ow + 0.03, first + 0.07, 0)], 0.12 if stroh else 0.09, 9, farbe(c) * 0.8, "stoff" if stroh else "dach"))
    return m


def giebel(hw, hd, basis, first, c):
    m = Netz()
    for s in (1, -1):
        m.plus(form([(-0.09, basis, -hd), (-0.09, basis, hd), (-0.09, first, 0), (0.09, basis, -hd), (0.09, basis, hd), (0.09, first, 0)], [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)], c, "putz").bewege((hw - 0.09) * s, 0, 0))
        m.plus(q(0.13, first - basis - 0.1, 0.14, hw * s, (first + basis) / 2 - 0.05, 0, "#5a3f28", "holz"), q(0.13, 0.12, hd * 1.1, hw * s, basis + (first - basis) * 0.42, 0, "#5a3f28", "holz"))
        m.plus(q(0.10, 0.44, 0.44, (hw + 0.01) * s, basis + 0.34, 0, "#5a3f28", "holz"), q(0.12, 0.34, 0.34, (hw + 0.01) * s, basis + 0.34, 0, "#ffcf7a", "glatt", 0.9))
    return m


def fachwerk(hw, hd, h, felder):
    m = Netz()
    b, t = 0.17, 0.09
    for z in (hd, -hd):
        for i in range(felder + 1):
            x = -hw + 2 * hw * i / felder
            m.plus(q(b, h, t * 2, x, h / 2, z, ton("#5f4229"), "holz"))
        for y in (0.42, h * 0.55, h - 0.08):
            m.plus(q(hw * 2 + b, b * 0.9, t * 2.1, 0, y, z, ton("#5f4229"), "holz"))
        for i, r in ((0, 1), (felder - 1, -1)):
            x0, x1 = -hw + 2 * hw * i / felder, -hw + 2 * hw * (i + 1) / felder
            p = ((x0, h * 0.57), (x1, h - 0.12)) if r > 0 else ((x1, h * 0.57), (x0, h - 0.12))
            l = math.dist(*p)
            a = math.degrees(math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]))
            m.plus(q(l, b * 0.8, t * 1.8, 0, 0, 0, ton("#5f4229"), "holz").drehe(z=a).bewege((x0 + x1) / 2, (p[0][1] + p[1][1]) / 2, z))
    for x in (hw, -hw):
        for i in range(3):
            m.plus(q(t * 2, h, b, x, h / 2, -hd + hd * i, ton("#5f4229"), "holz"))
        for y in (0.42, h * 0.55, h - 0.08):
            m.plus(q(t * 2.1, b * 0.9, hd * 2, x, y, 0, ton("#5f4229"), "holz"))
    return m


def fenster(x, y, z, b, h, d=0, laden="#4d7a5a", kasten=True):
    m = q(b, h, 0.05, 0, 0, 0.01, "#ffcf7a", "glatt", 0.85, 0.004)
    for s in (1, -1):
        m.plus(q(0.075, h + 0.12, 0.13, s * b / 2, 0, 0.03, "#6d4c30", "holz"), q(b + 0.15, 0.075, 0.13, 0, s * h / 2, 0.03, "#6d4c30", "holz"))
        l = Netz()
        l.plus(q(b * 0.48, h, 0.045, 0, 0, 0, laden, "holz"), *[q(b * 0.40, 0.03, 0.02, 0, -h * 0.4 + h * 0.13 * i, 0.03, farbe(laden) * 0.75, "holz", 0, 0.005) for i in range(7)])
        m.plus(l.drehe(y=-16 * s).bewege(s * (b * 0.76 + 0.04), 0, 0.09))
    m.plus(q(0.04, h, 0.075, 0, 0, 0.02, "#6d4c30", "holz"), q(b, 0.04, 0.075, 0, 0.04, 0.02, "#6d4c30", "holz"))
    if kasten:
        m.plus(q(b + 0.1, 0.17, 0.22, 0, -h / 2 - 0.13, 0.17, "#7a5534", "holz"))
        for i in range(9):
            m.plus(kugel(RG.uniform(0.05, 0.075), "#4f8a3a", "laub", 0, 7, 5).bewege(-b / 2 + b * i / 8, -h / 2 - 0.02, 0.17 + RG.uniform(-0.05, 0.06)), kugel(0.036, ["#e0503f", "#f4c33a", "#f2f0ea"][i % 3], "laub", 0, 7, 5).bewege(-b / 2 + b * i / 8 + 0.02, -h / 2 + 0.05, 0.20 + RG.uniform(-0.04, 0.06)))
    return m.drehe(y=d).bewege(x, y, z)


def tuer(x, z, b, h, c="#7d5430"):
    m = Netz()
    for i in range(5):
        m.plus(q(b / 5 - 0.012, h, 0.08, -b / 2 + b / 5 * (i + 0.5), h / 2, 0, ton(c), "holz", 0, 0.012))
    for y in (h * 0.22, h * 0.78):
        m.plus(q(b * 0.92, 0.07, 0.03, 0, y, 0.055, "#3a3d42", "metall", 0, 0.008))
    m.plus(ring(0.055, 0.013, 14, 6, "#c9a24a", "metall").drehe(x=90).bewege(b * 0.33, h * 0.5, 0.075))
    for s in (1, -1):
        m.plus(q(0.13, h + 0.1, 0.2, s * (b / 2 + 0.06), h / 2, 0, "#4d3420", "holz"))
    m.plus(q(b + 0.42, 0.15, 0.24, 0, h + 0.07, 0.01, "#4d3420", "holz"), q(b + 0.5, 0.12, 0.42, 0, 0.06, 0.28, "#a29c90", "fels", 0, 0.03))
    return m.bewege(x, 0, z)


def laterne(x, y, z):
    m = q(0.03, 0.05, 0.26, 0, 0.18, -0.10, "#2f3338", "metall")
    return m.plus(q(0.12, 0.17, 0.12, 0, 0, 0, "#ffd27a", "glatt", 1.6, 0.01), *[q(0.017, 0.2, 0.017, a * 0.06, 0, b * 0.06, "#2f3338", "metall", 0, 0.003) for a in (1, -1) for b in (1, -1)], dreher([(0.11, 0.10), (0.03, 0.18), (0, 0.19)], 8, "#2f3338", "metall"), q(0.15, 0.025, 0.15, 0, -0.1, 0, "#2f3338", "metall")).bewege(x, y, z)


def schlot(x, z, u, o):
    m = Netz()
    y, r = u, 0
    while y < o:
        for i in range(2):
            b = 0.27
            v = (i - 0.5) * b
            for s in (1, -1):
                m.plus(q(b - 0.015, 0.125, 0.14, v, y, s * 0.20, ton("#a3604a"), "ziegel", 0, 0.012), q(0.14, 0.125, b - 0.015, s * 0.20, y, v, ton("#a3604a"), "ziegel", 0, 0.012))
        y += 0.14
        r += 1
    return m.plus(q(0.66, 0.09, 0.66, 0, o + 0.02, 0, "#8d877c", "fels", 0, 0.02), zylinder(0.11, 0.22, 12, "#8a4a36", "ziegel").bewege(0, o + 0.17, 0)).bewege(x, 0, z)


@bau("haus_klein")
def _():
    hw, hd, h = 2.4, 2.0, 2.5
    m = q(hw * 2, h, hd * 2, 0, h / 2, 0, "#efe4cc", "putz", 0, 0.01)
    m.plus(sockel(hw + 0.02, hd + 0.02, 0.42), fachwerk(hw, hd, h, 4), giebel(hw, hd, h, h + 1.75, "#efe4cc"), dach(hw, hd, h - 0.12, h + 1.85, "#c79a4e", 7, 0.42, True), schlot(1.35, -0.85, h + 0.6, h + 2.4))
    m.plus(tuer(-0.85, hd + 0.08, 0.96, 1.95), fenster(1.1, 1.52, hd + 0.08, 0.78, 0.74), fenster(-hw - 0.08, 1.52, 0, 0.72, 0.72, -90, "#4d7a5a"), fenster(hw + 0.08, 1.52, 0, 0.72, 0.72, 90, "#4d7a5a"), laterne(-0.12, 1.75, hd + 0.33))
    return m.plus(zylinder(0.25, 0.62, 14, "#7d5836", "holz").bewege(2.05, 0.31, hd + 0.42), *[ring(0.255, 0.018, 16, 5, "#3a3d42", "metall").bewege(2.05, y, hd + 0.42) for y in (0.14, 0.48)])


@bau("haus_gross")
def _():
    hw, hd, h = 4.6, 2.6, 3.0
    m = q(hw * 2, h, hd * 2, 0, h / 2, 0, "#e9dcc2", "putz", 0, 0.01)
    m.plus(sockel(hw + 0.03, hd + 0.03, 0.46), fachwerk(hw, hd, h, 7), giebel(hw, hd, h, h + 2.2, "#e9dcc2"), dach(hw, hd, h - 0.12, h + 2.3, "#a8472f", 11, 0.30), schlot(-2.9, -1.0, h + 0.8, h + 3.0))
    m.plus(tuer(0, hd + 0.09, 1.42, 2.25, "#6d452a"), laterne(-1.05, 2.05, hd + 0.35), laterne(1.05, 2.05, hd + 0.35))
    for x in (-3.3, -1.98, 1.98, 3.3):
        m.plus(fenster(x, 1.80, hd + 0.09, 0.66, 0.80, 0, "#8a3f34"))
    for x in (-2.6, 0, 2.6):
        m.plus(fenster(x, 1.80, -hd - 0.09, 0.8, 0.80, 180, "#8a3f34"))
    for s in (1, -1):
        m.plus(fenster(s * (hw + 0.09), 1.80, 0.62, 0.66, 0.80, 90 * s, "#8a3f34"))
        m.plus(q(0.16, 2.6, 0.16, s * 1.25, 1.3, hd + 1.15, "#5f4229", "holz"), q(0.14, 0.14, 1.2, s * 1.25, 2.62, hd + 0.62, "#5f4229", "holz"))
    v = Netz()
    for r in range(4):
        for i in range(9):
            v.plus(q(0.31, 0.045, 0.42, -1.33 + 0.333 * i, 0.03, 0.17 + r * 0.34, ton("#a8472f", 0.15), "dach", 0, 0.012).drehe(x=-3))
    return m.plus(v.drehe(x=17).bewege(0, 3.06, hd + 0.05), q(3.0, 0.12, 0.14, 0, 2.66, hd + 1.15, "#5f4229", "holz"))


def rundmauer(r, u, o, c="#a09a8e", l=0.52, h=0.34, d=0.3, r2=None):
    m = Netz()
    n = int(round((o - u) / h))
    for k in range(n):
        rr = r if r2 is None else r + (r2 - r) * k / max(1, n - 1)
        z = max(6, int(math.tau * rr / l))
        for i in range(z):
            m.plus(q(math.tau * rr / z - 0.02, h - 0.02, d, 0, u + h * (k + 0.5), rr - d / 2 + RG.uniform(-0.012, 0.018), ton(c), "fels", 0, 0.03).drehe(y=(i + 0.5 * (k % 2)) / z * 360))
    return m


@bau("turm")
def _():
    m = rundmauer(2.05, 0, 8.3, l=0.72, h=0.46, r2=1.82).plus(zylinder(2.02, 1.4, 22, "#8f897d", "fels").bewege(0, -0.7, 0), zylinder(1.70, 8.2, 22, "#7d786e", "fels").bewege(0, 4.1, 0), rundmauer(2.25, 8.2, 8.72, l=0.6, h=0.26, d=0.7), zylinder(2.0, 0.12, 24, "#6d4c30", "holz").bewege(0, 8.72, 0))
    for i in range(8):
        m.plus(q(0.72, 0.66, 0.32, 0, 9.05, 2.05, ton("#a09a8e"), "fels", 0, 0.04).drehe(y=45 * i))
    for i in range(4):
        m.plus(q(0.17, 1.9, 0.17, 0, 9.6, 1.62, "#5f4229", "holz").drehe(y=45 + 90 * i))
    for r in range(9):
        t = r / 9
        rr, y = 2.55 * (1 - t) + 0.10, 10.4 + 2.5 * t
        z = max(6, int(20 * (1 - t)))
        for i in range(z):
            m.plus(q(math.tau * rr / z * 1.03, 0.05, 0.50, 0, 0, rr - 0.12, ton("#a8472f", 0.15), "dach", 0, 0.012).drehe(x=43, um=(0, 0, rr - 0.12)).bewege(0, y, 0).drehe(y=(i + 0.5 * (r % 2)) / z * 360))
    m.plus(dreher([(2.4, 10.36), (0.05, 12.85)], 20, "#4d3420", "holz", 0, 38, False), kugel(0.12, "#e3b23c", "metall").bewege(0, 13.02, 0), q(0.03, 0.8, 0.03, 0, 13.4, 0, "#e3b23c", "metall"), platte([(0, 0), (0.6, 0.1), (0.42, 0.2), (0.6, 0.32), (0, 0.4)], 0.02, "#c23b3b", "stoff").bewege(0.02, 13.4, 0))
    m.plus(tuer(0, 1.98, 0.95, 2.0), laterne(0.85, 1.9, 2.25))
    for i in range(3):
        m.plus(q(0.30, 0.86, 0.12, 0, 3.2 + i * 1.9, 1.94 - i * 0.05, "#ffcf7a", "glatt", 0.85), q(0.48, 0.10, 0.2, 0, 3.74 + i * 1.9, 1.95 - i * 0.05, "#7d786e", "fels")) if i == 0 else m.plus(q(0.30, 0.86, 0.12, 0, 3.2 + i * 1.9, 1.94 - i * 0.05, "#ffcf7a", "glatt", 0.85).drehe(y=120 * i))
    return m.plus(kugel(0.26, "#ffd27a", "glatt", 1.8).bewege(0, 9.5, 0))


@bau("brunnen")
def _():
    m = rundmauer(1.18, 0, 0.93, l=0.42, h=0.31, d=0.28).plus(zylinder(1.16, 0.9, 20, "#8f897d", "fels").bewege(0, -0.46, 0))
    for i in range(12):
        m.plus(q(0.62, 0.13, 0.40, 0, 0.99, 1.06, ton("#b5afa3"), "fels", 0, 0.03).drehe(y=30 * i))
    m.plus(dreher([(0.92, 0.62), (0, 0.62)], 24, "#3f8fb0", "glatt", 0.08, 38, False))
    for s in (1, -1):
        m.plus(q(0.17, 1.75, 0.17, s * 1.02, 1.78, 0, "#5f4229", "holz"), q(0.12, 0.7, 0.12, 0, 0, 0, "#5f4229", "holz").drehe(z=42 * s).bewege(s * 0.80, 2.42, 0))
    m.plus(rohr([(-1.15, 1.95, 0), (1.35, 1.95, 0)], 0.10, 10, "#7d5836", "holz"), rohr([(1.35, 1.95, 0), (1.42, 1.95, 0), (1.42, 1.65, 0.06), (1.62, 1.65, 0.06)], 0.026, 7, "#3a3d42", "metall"))
    for i in range(7):
        m.plus(ring(0.115, 0.022, 12, 5, "#c9b080", "stoff").drehe(z=90).bewege(-0.14 + i * 0.045, 1.95, 0))
    m.plus(rohr([(0.1, 1.87, 0.08), (0.1, 1.42, 0.08)], 0.018, 6, "#c9b080", "stoff"), dreher([(0.13, 1.08), (0.17, 1.38), (0.145, 1.38), (0.115, 1.12)], 14, "#7d5836", "holz").bewege(0.1, 0, 0.08), ring(0.172, 0.014, 14, 5, "#3a3d42", "metall").bewege(0.1, 1.33, 0.08))
    return m.plus(dach(1.05, 0.62, 2.62, 3.32, "#a8472f", 4, 0.28), q(2.4, 0.12, 0.12, 0, 2.62, 0, "#5f4229", "holz"))


@bau("stand")
def _():
    m = Netz()
    for i in range(7):
        m.plus(q(0.42, 0.06, 1.42, -1.27 + i * 0.425, 0.92, 0, ton("#8d6236"), "holz"))
    for i in range(7):
        m.plus(q(0.42, 0.78, 0.05, -1.27 + i * 0.425, 0.50, 0.66, ton("#7a5534"), "holz"))
    for x in (1.42, -1.42):
        for z in (0.62, -0.62):
            m.plus(q(0.11, 2.5 if z < 0 else 2.2, 0.11, x, 1.25 if z < 0 else 1.1, z, "#5f4229", "holz"))
    for i in range(8):
        t = Netz()
        c = "#c23b3b" if i % 2 else "#f4ecd8"
        t.plus(q(0.415, 0.035, 1.72, 0, 0, 0, c, "stoff", 0, 0.01), dreher([(0.20, 0), (0.20, 0.03), (0, 0.03)], 14, c, "stoff").drehe(x=90).bewege(0, -0.05, 0.86))
        m.plus(t.drehe(x=10).bewege(-1.45 + i * 0.415, 2.40, 0.03))
    waren = [("#d8432e", 0.085), ("#e8962c", 0.09), ("#79a83a", 0.085), ("#f0d04a", 0.075)]
    for k, (c, r) in enumerate(waren):
        x = -1.08 + k * 0.72
        m.plus(q(0.62, 0.05, 0.86, x, 0.99, 0.08, "#a87c48", "holz"), *[q(0.62, 0.16, 0.035, x, 1.05, 0.08 + s * 0.43, "#a87c48", "holz") for s in (1, -1)], *[q(0.035, 0.16, 0.86, x + s * 0.30, 1.05, 0.08, "#a87c48", "holz") for s in (1, -1)])
        for i in range(3):
            for j in range(4):
                m.plus(kugel(r, ton(c), "glatt", 0.05, 10, 7).bewege(x - 0.18 + i * 0.18, 1.08 + RG.uniform(0, 0.03), -0.21 + j * 0.19), zylinder(0.008, 0.05, 5, "#5a4028").bewege(x - 0.18 + i * 0.18, 1.08 + r, -0.21 + j * 0.19))
        for i in range(2):
            m.plus(kugel(r, ton(c), "glatt", 0.05, 10, 7).bewege(x - 0.09 + i * 0.18, 1.21, 0.0))
    return m


@bau("zaun")
def _():
    m = Netz()
    for i in range(3):
        m.plus(zylinder(0.075, 1.12, 9, ton("#7d5836"), "rinde", 0, 0.02, 0.065).bewege(-1.4 + i * 1.4, 0.55, 0))
    for y in (0.42, 0.86):
        m.plus(rohr([(-1.52, y, 0.02), (-0.5, y + 0.03, 0.05), (0.6, y - 0.02, 0.03), (1.52, y + 0.01, 0.05)], 0.046, 8, ton("#8d6640"), "rinde"))
    return m


@bau("banner")
def _():
    m = rohr([(0, 0, 0), (0, 4.25, 0)], [0.085, 0.055], 10, "#5f4229", "holz")
    m.plus(rohr([(-0.12, 4.05, 0), (1.05, 4.05, 0)], 0.032, 8, "#c9a24a", "metall"), kugel(0.13, "#ffd27a", "glatt", 1.4).bewege(0, 4.38, 0), dreher([(0.35, 0), (0.30, 0.18), (0.12, 0.28)], 9, "#a29c90", "fels"))
    p, f = [], []
    for i in range(10):
        for k in range(6):
            x = 0.16 + k * 0.155
            e = 0.24 if i == 9 and k in (0, 5) else (0.0 if i < 9 else 0.24 - 0.16 * min(k, 5 - k))
            p.append((x, 4.02 - i * 0.165 - e, 0.05 * math.sin(i * 0.8 + k * 0.7)))
    for i in range(9):
        for k in range(5):
            a = i * 6 + k
            f += [(a, a + 6, a + 7, a + 1), (a + 1, a + 7, a + 6, a)]
    t = Netz()
    v = np.array(p)
    tri = np.array([[a[0], a[1], a[2]] for a in f] + [[a[0], a[2], a[3]] for a in f])
    t = Netz.aus(v, np.tile([0.0, 0.25, 0.97], (len(v), 1)), farbe("#3a5fb0"), S["stoff"], 0, tri)
    return m.plus(t, *[form([(math.cos(a) * r_, math.sin(a) * r_, z) for z in (-0.075, 0.075) for a, r_ in [(math.pi / 2 + j * math.pi / 5, 0.24 if j % 2 == 0 else 0.10) for j in range(10)]], [tuple(range(10)), tuple(range(19, 9, -1))] + [(j, (j + 1) % 10, (j + 1) % 10 + 10, j + 10) for j in range(10)], "#f0c24a", "stoff").bewege(0.55, 3.35, 0)])


@bau("feuer")
def _():
    m = Netz()
    for i in range(11):
        m.plus(kugel(RG.uniform(0.16, 0.21), ton("#8e8b86"), "fels", 0, 8, 6, 0.72).bewege(0, 0.10, 0.80).drehe(y=i / 11 * 360))
    m.plus(dreher([(0.68, 0.02), (0.4, 0.07), (0, 0.09)], 16, "#2c2521", "erde"))
    for i in range(6):
        m.plus(rohr([(0, 0.05, 0.52), (0, 0.46, 0.04)], [0.075, 0.055], 8, ton("#5a3d26"), "rinde").drehe(y=i * 60 + 12))
    for i, (r, h, c, g) in enumerate(((0.27, 0.92, "#ff7a24", 1.5), (0.20, 0.74, "#ffa630", 1.9), (0.12, 0.52, "#ffe08a", 2.4))):
        for k in range(5 - i):
            a = k / (5 - i) * math.tau + i
            d = r * 0.55
            hh = h * RG.uniform(0.72, 1.0)
            m.plus(rohr([(math.cos(a) * d, 0.10, math.sin(a) * d), (math.cos(a) * d * 1.2, 0.10 + hh * 0.35, math.sin(a) * d * 1.2), (math.cos(a + 0.7) * d * 0.6, 0.10 + hh * 0.72, math.sin(a + 0.7) * d * 0.6), (math.cos(a + 1.1) * d * 0.3, 0.12 + hh, math.sin(a + 1.1) * d * 0.3)], [r * 0.42, r * 0.52, r * 0.28, 0.004], 8, c, "glatt", g))
    return m


@bau("schrein")
def _():
    m = zylinder(2.05, 1.2, 24, "#b9b3a5", "fels").bewege(0, -0.61, 0)
    for r, y, h in ((2.10, 0, 0.30), (1.74, 0.30, 0.26)):
        for i in range(16):
            m.plus(q(math.tau * r / 16 - 0.02, h - 0.01, 0.62, 0, y + h / 2, r - 0.31, ton("#c9c3b5", 0.08), "fels", 0, 0.03).drehe(y=22.5 * i))
        m.plus(zylinder(r - 0.45, h, 22, "#b9b3a5", "fels").bewege(0, y + h / 2 - 0.004, 0))
    for i in range(4):
        s = dreher([(0.27, 0.56), (0.27, 0.70), (0.19, 0.78), (0.175, 3.1), (0.25, 3.22), (0.27, 3.36), (0, 3.36)], 14, "#d9d3c5", "fels")
        s.plus(ring(0.185, 0.022, 14, 5, "#c9a24a", "metall").bewege(0, 1.05, 0), ring(0.182, 0.022, 14, 5, "#c9a24a", "metall").bewege(0, 2.9, 0))
        m.plus(s.bewege(0, 0, 1.32).drehe(y=45 + 90 * i))
    m.plus(q(3.1, 0.26, 3.1, 0, 3.5, 0, "#d0cabc", "fels", 0, 0.05))
    for k in range(5):
        b = 3.3 * (1 - k / 5) + 0.12
        m.plus(quader(b, 0.24, b, ton("#4d6d8a", 0.06), "dach", 0, 0.03, 1, 0.82).bewege(0, 3.74 + 0.22 * k, 0))
    m.plus(kugel(0.17, "#e3b23c", "metall").bewege(0, 4.92, 0), dreher([(0.5, 0.56), (0.5, 0.66), (0.33, 0.74), (0.26, 1.35), (0.40, 1.45), (0.40, 1.54), (0, 1.54)], 14, "#d9d3c5", "fels"))
    for i, (h, r, x, z, n) in enumerate(((1.0, 0.17, 0, 0, 0), (0.62, 0.11, 0.18, 0.05, -16), (0.55, 0.10, -0.15, 0.11, 15), (0.46, 0.09, 0.02, -0.18, 0))):
        m.plus(dreher([(r * 0.7, 0), (r, h * 0.62), (0, h)], 6, ["#7fe0ff", "#5fc4f4", "#9fe8ff", "#7fd0ff"][i], "glatt", 0.75, 20).drehe(z=n).bewege(x, 1.52, z))
    return m


@bau("bogen")
def _():
    m = Netz()
    for s in (1, -1):
        for k in range(9):
            if s > 0 and k > 7:
                continue
            m.plus(q(1.02, 0.48, 1.0, s * 2.2 + RG.uniform(-0.03, 0.03), 0.72 + k * 0.49, RG.uniform(-0.03, 0.03), ton("#8f8a7c", 0.14), "fels", 0, 0.06).drehe(y=RG.uniform(-3, 3), um=(s * 2.2, 0, 0)))
        m.plus(q(1.32, 0.48, 1.30, s * 2.2, 0.24, 0, ton("#857f72"), "fels", 0, 0.06))
    for i in range(8):
        a = math.radians(188 - i * 17)
        m.plus(q(0.98, 0.60, 0.92, 0, 0, 0, ton("#8f8a7c", 0.14), "fels", 0, 0.06).drehe(z=math.degrees(a) + 0).bewege(math.cos(a) * 2.2, 5.0 + math.sin(a) * 2.2, 0))
    for x, z, d, k in ((-3.9, 1.1, 24, 1.0), (3.3, 1.5, -32, 0.8), (0.8, 1.7, 60, 0.6), (3.9, -0.9, 12, 0.7)):
        m.plus(q(1.05 * k, 0.62 * k, 0.9 * k, x, 0.24 * k, z, ton("#8f8a7c"), "fels", 0, 0.07).drehe(x=7, y=d, z=-6, um=(x, 0, z)))
    for i in range(260):
        s = 1 if i % 2 else -1
        y = RG.uniform(0.4, 5.2)
        if s > 0 and y > 4.4:
            y -= 2
        z = RG.choice([-0.53, 0.53])
        x = s * 2.2 + RG.uniform(-0.5, 0.5) * (1 if y > 2.2 else 0.55)
        v = np.array([(0, 0.09, 0), (0.07, 0, 0.025), (0, -0.10, 0.01), (-0.07, 0, 0.025)]) * RG.uniform(0.9, 1.7)
        if z < 0:
            v = v * [-1, 1, -1]
        m.plus(Netz.aus(v + [x, y, z], np.tile([0, 0.4, math.copysign(0.9, z)], (4, 1)), ton("#4f7f38", 0.25), S["laub"], 0, [(0, 2, 1), (0, 3, 2), (0, 1, 2), (0, 2, 3)]))
    return m


@bau("stein")
def _():
    f = Feld(0.075)
    f.kasten((0, 1.75, 0), (0.50, 2.05, 0.32), 0.12, "#7f8590", "fels", 0, 0.05, "+", (0, 0, 3))
    for i in range(9):
        w = RG.uniform(0, 360)
        f.kasten((math.sin(math.radians(w)) * 1.28, RG.uniform(0.6, 3.6), math.cos(math.radians(w)) * 1.12), (0.7, 0.7, 0.72), 0.02, "#7f8590", "fels", 0, 0.05, "-", (RG.uniform(-18, 18), w, RG.uniform(-20, 20)))
    f.kasten((0, 3.95, 0), (1.0, 0.35, 1.0), 0.02, "#7f8590", "fels", 0, 0.05, "-", (12, 0, 14))
    m = f.netz(900)
    for i in range(6):
        m.plus(kugel(RG.uniform(0.2, 0.36), ton("#7f8590"), "fels", 0, 8, 6, 0.6).bewege(math.cos(i * 1.1) * 0.75, 0.08, math.sin(i * 1.1) * 0.58))
    ru = Netz()
    ru.plus(ring(0.17, 0.022, 20, 6, "#6fd8ff", "glatt", 1.4).drehe(x=90).bewege(0, 2.75, 0), q(0.045, 0.95, 0.05, 0, 2.42, 0, "#6fd8ff", "glatt", 1.4), q(0.36, 0.045, 0.05, 0, 2.30, 0, "#6fd8ff", "glatt", 1.4).drehe(z=28, um=(0, 2.3, 0)), q(0.30, 0.045, 0.05, 0, 2.08, 0, "#6fd8ff", "glatt", 1.4).drehe(z=-28, um=(0, 2.08, 0)))
    return m.plus(ru.bewege(-0.09, 0, 0.36))


@bau("wegweiser")
def _():
    m = rohr([(0, -0.1, 0), (0, 2.42, 0)], [0.095, 0.08], 10, "#6d4c30", "rinde")
    for y, s, d in ((1.98, 1, 8), (1.58, -1, -14)):
        m.plus(platte([(0, -0.15), (0.92, -0.15), (1.14, 0), (0.92, 0.15), (0, 0.15)], 0.06, ton("#a87c48"), "holz").bewege(-0.12, 0, 0.11).drehe(y=0 if s > 0 else 180).drehe(y=d).bewege(0, y, 0))
        m.plus(*[q(0.62 - i * 0.18, 0.025, 0.02, 0.45, 0.045 - i * 0.09, 0.145, "#4d3420", "holz").drehe(y=0 if s > 0 else 180).drehe(y=d).bewege(0, y, 0) for i in range(2)])
    return m.plus(laterne(0, 2.62, 0.0), *[kugel(0.13, ton("#8e8b86"), "fels", 0, 7, 5, 0.7).bewege(math.cos(i * 1.6) * 0.18, 0.04, math.sin(i * 1.6) * 0.18) for i in range(4)])


@bau("pilz")
def _():
    m = Netz()
    for x, z, h, r, n in ((0, 0, 0.55, 0.30, 4), (0.26, 0.12, 0.32, 0.17, -10), (-0.20, 0.20, 0.24, 0.13, 12)):
        p = dreher([(0.30 * r, 0), (0.22 * r, h * 0.4), (0.25 * r, h)], 11, "#efe8da", "glatt", 0.12)
        p.plus(dreher([(0, h + r * 0.62), (r * 0.55, h + r * 0.50), (r * 0.92, h + r * 0.20), (r, h - r * 0.10), (r * 0.8, h - r * 0.06), (0.2 * r, h)], 18, "#5a7fe8", "glatt", 0.30, 60))
        for i in range(8):
            a, e = i * 2.4, 0.25 + 0.075 * i
            p.plus(kugel(r * 0.105, "#c8f4ff", "glatt", 1.0, 8, 5, 0.6).bewege(math.cos(a) * r * e, h + r * 0.63 * math.sqrt(max(0, 1 - e * e)) + 0.002, math.sin(a) * r * e))
        m.plus(p.drehe(z=n).bewege(x, 0, z))
    return m


@bau("kristall")
def _():
    m = Netz()
    for i, (x, z, h, r, a, b) in enumerate(((0, 0, 1.65, 0.19, 3, -4), (0.27, 0.06, 1.05, 0.14, 18, 4), (-0.24, 0.10, 0.92, 0.13, -20, 6), (0.05, -0.26, 1.18, 0.14, 2, -20), (0.12, 0.27, 0.62, 0.10, 8, 26), (-0.22, -0.18, 0.55, 0.09, -26, -18))):
        c = ["#8fd8ff", "#a9a4ff", "#7ff0f0"][i % 3]
        m.plus(dreher([(r * 0.8, -0.1), (r, h * 0.70), (0, h)], 6, c, "glatt", 0.42, 20).drehe(x=b, z=-a).bewege(x, 0, z))
    return m.plus(*[kugel(0.15, ton("#7f8590"), "fels", 0, 7, 5, 0.55).bewege(math.cos(i * 1.3) * 0.34, 0.03, math.sin(i * 1.3) * 0.34) for i in range(5)])


@bau("totbaum")
def _():
    m = rohr([(0, -0.3, 0), (0.06, 0.9, 0.04), (-0.08, 2.1, -0.05), (0.10, 3.4, 0.06), (0.02, 4.7, 0)], [0.32, 0.22, 0.17, 0.11, 0.03], 10, "#7d7166", "rinde")
    for i in range(7):
        a = i * 2.4
        y = 1.7 + i * 0.36
        l = RG.uniform(0.9, 1.6) * (1.2 - i * 0.09)
        e = np.array([math.cos(a) * l, y + l * 0.62, math.sin(a) * l])
        k = np.array([math.cos(a) * l * 0.5, y + l * 0.20, math.sin(a) * l * 0.5])
        m.plus(rohr([(0, y, 0), k, e], [0.085, 0.055, 0.014], 7, "#7d7166", "rinde"))
        for s in (0.7, -0.7):
            m.plus(rohr([k, k + np.array([math.cos(a + s) * 0.42, 0.30, math.sin(a + s) * 0.42])], [0.034, 0.008], 5, "#7d7166", "rinde"))
    for i in range(5):
        a = i / 5 * math.tau
        m.plus(rohr([(0, 0.3, 0), (math.cos(a) * 0.36, 0.06, math.sin(a) * 0.36), (math.cos(a) * 0.72, -0.12, math.sin(a) * 0.72)], [0.14, 0.09, 0.03], 6, "#7d7166", "rinde"))
    return m


@bau("farn")
def _():
    m = Netz()
    for i in range(9):
        a = i / 9 * math.tau + RG.uniform(-0.2, 0.2)
        l = RG.uniform(0.62, 0.9)
        v, n, f = [], [], []
        for k in range(9):
            t = k / 8
            p = np.array([0, 0.05 + math.sin(t * 2.3) * l * 0.62, t * l * 0.9])
            b = math.sin(min(1, t * 1.15 + 0.12) * math.pi) * 0.17 * l + 0.004
            zack = 1.0 if k % 2 else 0.55
            v += [p + [-b * zack, -b * 0.25, 0], p + [0, 0.012, 0], p + [b * zack, -b * 0.25, 0]]
            n += [(-0.25, 0.95, 0.1), (0, 1, 0.1), (0.25, 0.95, 0.1)]
            if k:
                j = len(v) - 6
                f += [(j, j + 3, j + 4), (j, j + 4, j + 1), (j + 1, j + 4, j + 5), (j + 1, j + 5, j + 2)]
        f += [x[::-1] for x in f]
        g = Netz.aus(np.array(v), np.array(n), ton("#7fae6a", 0.18), S["laub"], 0, f)
        g.c = np.clip(g.c * np.repeat(np.linspace(0.55, 1.25, 9), 3)[:, None], 0, 1)
        m.plus(g.drehe(y=math.degrees(a)))
    return m


@bau("blume")
def _():
    m = rohr([(0, 0, 0), (0.015, 0.22, 0.01), (0, 0.46, 0.03)], [0.013, 0.010, 0.009], 5, "#5a9a40", "laub")
    for s in (1, -1):
        v = np.array([(0, 0.13, 0), (0.075 * s, 0.20, 0.03), (0.15 * s, 0.18, 0.01), (0.075 * s, 0.17, -0.035)])
        m.plus(Netz.aus(v, np.tile([0, 1.0, 0], (4, 1)), farbe("#64a548"), S["laub"], 0, [(0, 1, 2), (0, 2, 3), (0, 2, 1), (0, 3, 2)]))
    k = kugel(0.052, "#6a3f1c", "laub", 0, 10, 6, 0.42)
    for i in range(13):
        v = np.array([(-0.018, 0, 0.040), (0, 0.010, 0.128), (0.018, 0, 0.040), (0, 0.012, 0.072)])
        c = farbe("#f6b71f") * (1.0 if i % 2 else 0.86)
        k.plus(Netz.aus(v, np.tile([0, 1.0, 0.15], (4, 1)), np.clip(c, 0, 1), S["laub"], 0, [(0, 3, 1), (3, 2, 1), (0, 2, 3), (0, 1, 3), (3, 1, 2)]).drehe(y=i / 13 * 360))
    return m.plus(k.drehe(x=52).bewege(0, 0.475, 0.045))


@bau("schwert")
def _():
    m = form([(-0.026, 0, 0), (0, 0, 0.008), (0.026, 0, 0), (0, 0, -0.008), (-0.022, 0.74, 0), (0, 0.74, 0.0065), (0.022, 0.74, 0), (0, 0.74, -0.0065), (0, 0.86, 0)], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 8), (5, 6, 8), (6, 7, 8), (7, 4, 8), (0, 3, 2, 1)], "#d5dce3", "metall", 0, 0, 1, 12)
    m.plus(q(0.009, 0.56, 0.0175, 0, 0.32, 0, "#8fa2b4", "metall", 0, 0.002))
    m.plus(rohr([(-0.115, 0.018, 0), (-0.06, -0.006, 0), (0, -0.012, 0), (0.06, -0.006, 0), (0.115, 0.018, 0)], [0.012, 0.015, 0.018, 0.015, 0.012], 10, "#c9a24a", "metall"), kugel(0.019, "#c9a24a", "metall").bewege(0.118, 0.02, 0), kugel(0.019, "#c9a24a", "metall").bewege(-0.118, 0.02, 0), kugel(0.017, "#4fc4ff", "glatt", 0.6, 12, 8).bewege(0, -0.010, 0.013))
    m.plus(zylinder(0.0165, 0.18, 12, "#5a2f22", "leder").bewege(0, -0.115, 0), *[ring(0.0172, 0.0032, 12, 5, "#3a1c14", "leder").drehe(z=12).bewege(0, -0.045 - i * 0.022, 0) for i in range(7)])
    return m.plus(kugel(0.027, "#c9a24a", "metall").bewege(0, -0.222, 0))


if __name__ == "__main__":
    wahl = argumente()
    fertig = {}
    for n, fn in M.items():
        if wahl and n not in wahl:
            continue
        m = fn()
        verschatten(m, float(np.clip(np.ptp(m.v, axis=0).max() * 0.2, 0.05, 0.8)), 0.7, 0.0 if n != "schwert" else None, 12)
        fertig[n] = m
        if len(m.f) > 1500 or n in ("farn", "totbaum", "banner", "zaun"):
            fertig[n + "__f"] = verringern(m, max(120 if len(m.f) < 1500 else 500, len(m.f) // 5))
    glb(ROH / ("dorf.glb" if not wahl else "dorf_probe.glb"), fertig)
    print({n: len(m.f) for n, m in fertig.items()})
