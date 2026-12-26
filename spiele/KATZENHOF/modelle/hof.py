import sys
from pathlib import Path

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER.parent.parent / "felwerk" / "modelle"))
import dorf
from dorf import *

HIER = Path(__file__).resolve().parent

ALT = dict(M)
M.clear()


@bau("haus")
def _():
    m = ALT["haus_klein"]()
    b = Netz()
    for s in (1, -1):
        b.plus(q(0.09, 0.42, 0.09, -0.45 + s * 0.62, 0.21, 2.95, "#6d4a2c", "holz"))
    return m.plus(b, q(1.5, 0.07, 0.42, -0.45, 0.45, 2.95, "#8d6236", "holz"), *[blumentopf(x, 2.62, c) for x, c in ((1.15, "#e86a8a"), (0.75, "#f2c84a"))])


def blumentopf(x, z, c):
    m = dreher([(0.10, 0), (0.15, 0.24), (0.165, 0.24), (0.165, 0.28), (0.13, 0.28), (0.12, 0.24), (0, 0.24)], 16, "#b5633f", "fels")
    for i in range(9):
        a, r = i * 2.4, 0.035 + 0.012 * i
        p = np.array([math.cos(a) * r, 0.40 + 0.05 * math.sin(i * 1.7), math.sin(a) * r])
        m.plus(rohr([(p[0] * 0.4, 0.24, p[2] * 0.4), tuple(p)], [0.007, 0.004], 5, "#4f8a3c", "laub"), kugel(0.036, ton(c, 0.1), "laub", 0, 8, 6, 0.75).bewege(*p))
        m.plus(kugel(0.045, ton("#4f8a3c"), "laub", 0, 7, 5, 0.35).bewege(p[0] * 1.3, 0.31, p[2] * 1.3))
    return m.bewege(x, 0, z)


dorf.blumentopf = blumentopf


def bretterwand(b, h, z, c, tor=0):
    m = Netz()
    n = int(b / 0.24)
    for i in range(n):
        x = -b / 2 + (i + 0.5) * b / n
        if abs(x) < tor:
            continue
        m.plus(q(b / n - 0.012, h, 0.06, x, h / 2, z, ton(c, 0.09), "holz", 0, 0.008))
    return m


@bau("scheune")
def _():
    hw, hd, h, first, rot, weiss = 3.1, 2.3, 2.7, 4.7, "#a83c2e", "#efe7d6"
    m = q(hw * 2 - 0.16, h, hd * 2 - 0.16, 0, h / 2, 0, "#3a2820", "holz").plus(sockel(hw, hd, 0.26))
    m.plus(bretterwand(hw * 2, h, hd, rot), bretterwand(hw * 2, h, -hd, rot))
    for s in (1, -1):
        m.plus(bretterwand(hd * 2, h, 0, rot).drehe(y=90).bewege(s * hw, 0, 0))
    m.plus(giebel(hw, hd, h, first, rot), dach(hw, hd, h - 0.12, first + 0.1, "#5b4a52", 9, 0.36))
    for x in (-hw, hw):
        for z in (-hd, hd):
            m.plus(q(0.17, h, 0.17, x, h / 2, z, weiss, "holz"))
    m.plus(q(hw * 2 + 0.1, 0.14, 0.12, 0, h - 0.1, hd + 0.03, weiss, "holz"))
    for s in (1, -1):
        t = Netz()
        t.plus(bretterwand(1.05, 2.05, 0, "#8a2f26").bewege(0, 0.06, 0))
        for y in (0.12, 1.07, 2.05):
            t.plus(q(1.05, 0.12, 0.05, 0, y, 0.05, weiss, "holz"))
        for x in (-0.47, 0.47):
            t.plus(q(0.11, 2.05, 0.05, x, 1.07, 0.05, weiss, "holz"))
        t.plus(*[q(0.09, 1.30, 0.04, 0, y, 0.05, weiss, "holz").drehe(z=46 * v, um=(0, y, 0)) for y, v in ((0.60, s), (1.56, -s))])
        m.plus(t.drehe(y=-28 * s, um=(0.52 * s, 0, 0)).bewege(s * 0.60, 0, hd + 0.10))
    m.plus(q(2.3, 0.14, 0.14, 0, 2.20, hd + 0.06, weiss, "holz"), laterne(1.55, 1.95, hd + 0.33))
    for s in (1, -1):
        m.plus(fenster(s * 2.25, 1.55, hd + 0.05, 0.6, 0.6, 0, weiss, False))
    return m


@bau("scheune_alt")
def _():
    m = sockel(3.1, 2.3, 0.26)
    for x, z, h, n in ((-3.1, 2.3, 2.7, 4), (3.1, 2.3, 1.5, -9), (-3.1, -2.3, 2.7, -3), (3.1, -2.3, 2.2, 6), (0, -2.3, 2.6, 2)):
        m.plus(q(0.17, h, 0.17, 0, h / 2, 0, ton("#7a6a5a"), "holz").drehe(z=n).bewege(x, 0, z))
    m.plus(q(3.2, 0.15, 0.15, -1.55, 2.62, -2.3, "#7a6a5a", "holz").drehe(z=-3))
    for i in range(16):
        m.plus(q(0.22, 0.045, RG.uniform(1.2, 2.3), RG.uniform(-1.9, 1.9), 0.10 + i * 0.028, RG.uniform(-1.1, 1.1), ton("#8a5a4a", 0.2), "holz").drehe(y=RG.uniform(-50, 50), um=(0, 0, 0)))
    for i in range(5):
        m.plus(q(0.22, RG.uniform(0.7, 1.7), 0.05, -2.6 + i * 0.3, 0.6, -2.3, ton("#8c4438", 0.2), "holz").drehe(z=RG.uniform(-4, 4)))
    return m


@bau("brunnen")
def _():
    return ALT["brunnen"]()


@bau("brunnen_alt")
def _():
    m = rundmauer(1.18, 0, 0.62, l=0.42, h=0.31, d=0.28).plus(zylinder(1.16, 0.4, 20, "#4a4238", "erde").bewege(0, -0.1, 0))
    m.f = m.f[~((m.v[m.f][:, :, 1].mean(1) > 0.30) & (m.v[m.f][:, :, 0].mean(1) > 0.1))]
    for i in range(7):
        a = RG.uniform(-1.2, 1.2)
        m.plus(q(0.40, 0.28, 0.28, 0, 0, 0, ton("#a09a8e"), "fels", 0, 0.05).drehe(RG.uniform(-20, 20), RG.uniform(0, 180), RG.uniform(-20, 20)).bewege(math.cos(a) * RG.uniform(1.5, 2.1), 0.12, math.sin(a) * RG.uniform(1.4, 2.0)))
    return m.plus(q(0.17, 1.5, 0.17, 0, 0, 0, "#6d5a48", "holz").drehe(z=82).bewege(0.2, 0.62, 0.9))


@bau("zaun")
def _():
    return ALT["zaun"]()


@bau("zaun_alt")
def _():
    m = Netz()
    for x, n in ((-1.4, -7), (0.1, 16), (1.4, 5)):
        m.plus(zylinder(0.075, 1.0, 9, ton("#7a6a58"), "rinde", 0, 0.02, 0.065).bewege(0, 0.45, 0).drehe(z=n).bewege(x, 0, 0))
    return m.plus(rohr([(-1.5, 0.62, 0.05), (-0.2, 0.08, 0.10)], 0.045, 8, "#85725c", "rinde"), rohr([(0.2, 0.05, 0.3), (1.5, 0.07, 0.15)], 0.045, 8, "#85725c", "rinde"))


def teilen(m, oben):
    r = m.kopie()
    gl = m.g[m.f].max(1) > 0.5
    r.f = m.f[gl if oben else ~gl]
    return r


@bau("feuer")
def _():
    m = teilen(ALT["feuer"](), False)
    for i in range(5):
        w = i * 72 + 36
        s = zylinder(0.24, 1.35, 14, "#7d5836", "rinde", 0, 0.03).drehe(z=90).plus(*[zylinder(0.20, 0.012, 14, "#d2a86c", "holz").drehe(z=90).bewege(v * 0.676, 0, 0) for v in (1, -1)])
        m.plus(s.bewege(0, 0.23, 2.35).drehe(y=w))
    return m


@bau("flamme")
def _():
    return teilen(ALT["feuer"](), True)


@bau("feuer_alt")
def _():
    m = dreher([(0.75, 0.01), (0.4, 0.05), (0, 0.06)], 16, "#3a322a", "erde")
    for i in range(7):
        m.plus(kugel(RG.uniform(0.15, 0.21), ton("#7f7c74"), "fels", 0, 8, 6, 0.72).bewege(0, 0.09, 0.8 + RG.uniform(0, 0.35)).drehe(y=i * 51 + RG.uniform(-12, 12)))
    return m.plus(rohr([(-0.3, 0.09, 0.2), (0.35, 0.12, -0.2)], [0.07, 0.05], 8, "#4a3a2e", "rinde"))


@bau("stand")
def _():
    return ALT["stand"]()


@bau("karren")
def _():
    m = Netz()
    for i in range(6):
        m.plus(q(1.9, 0.05, 0.17, 0, 0.72, -0.45 + i * 0.18, ton("#8d6640"), "holz"))
    for s in (1, -1):
        for y in (0.88, 1.06):
            m.plus(q(1.95, 0.15, 0.045, 0, y, s * 0.55, ton("#8d6640"), "holz").drehe(x=9 * s, um=(0, 0.72, s * 0.55)))
        r = Netz().plus(ring(0.46, 0.05, 30, 8, "#6d4a2c", "holz").drehe(x=90), ring(0.505, 0.016, 30, 6, "#4a4c50", "metall").drehe(x=90), kugel(0.09, "#5f4229", "holz", 0, 12, 8))
        for i in range(8):
            r.plus(rohr([(0, 0, 0), (0, 0.45, 0)], 0.026, 7, "#7d5836", "holz").drehe(z=i * 45))
        m.plus(r.bewege(0.25, 0.52, s * 0.72), rohr([(-0.9, 0.70, s * 0.42), (-1.7, 0.50, s * 0.36), (-2.3, 0.10, s * 0.33)], 0.04, 8, "#7d5836", "holz"))
    m.plus(rohr([(0.25, 0.52, -0.78), (0.25, 0.52, 0.78)], 0.045, 8, "#5f4229", "holz"), q(0.045, 0.42, 1.1, 0.96, 0.94, 0, "#7d5836", "holz"))
    for i in range(150):
        a, r = RG.uniform(0, 6.28), RG.uniform(0, 1)
        x, z, y = math.cos(a) * r * 0.75, math.sin(a) * r * 0.42, 0.80 + 0.30 * (1 - r * r)
        d = RG.uniform(-0.22, 0.22, 3)
        m.plus(rohr([(x - d[0], y - 0.03, z - d[2]), (x + d[0], y + 0.06 + abs(d[1]) * 0.3, z + d[2])], 0.011, 4, ton("#e3c26a", 0.18), "stoff"))
    return m.plus(kugel(0.44, "#caa450", "stoff", 0, 18, 10).skaliere(1.75, 0.62, 1.0).bewege(0, 0.78, 0))


@bau("holzstapel")
def _():
    m = Netz()
    for r in range(4):
        for i in range(9 - r):
            x = (i - (8 - r) / 2) * 0.275
            y = 0.15 + r * 0.235
            l = RG.uniform(0.88, 1.0)
            m.plus(zylinder(0.133, l, 12, ton("#77543a"), "rinde", 0, 0.012).drehe(x=90).bewege(x, y, -0.35), *[zylinder(0.113, 0.012, 12, ton("#d9b47c", 0.08), "holz").drehe(x=90).bewege(x, y, -0.35 + v * (l / 2 + 0.003)) for v in (1, -1)])
    for x in (-1.34, 1.34):
        m.plus(zylinder(0.05, 1.15, 9, "#5f4229", "rinde").bewege(x, 0.55, -0.05), zylinder(0.05, 1.15, 9, "#5f4229", "rinde").bewege(x, 0.55, -0.65))
    m.plus(zylinder(0.36, 0.50, 20, "#77543a", "rinde", 0, 0.02).bewege(0.45, 0.25, 0.75), zylinder(0.325, 0.014, 20, "#e0bd86", "holz").bewege(0.45, 0.505, 0.75))
    m.plus(napf().bewege(0.45, 0.51, 0.75), dreher([(0.16, 0), (0.21, 0.30), (0.19, 0.30), (0.15, 0.03), (0, 0.03)], 18, "#a87c48", "holz").bewege(-0.45, 0, 0.62), *[ring(0.165 + 0.045 * (y / 0.3), 0.012, 18, 5, "#4a4c50", "metall").bewege(-0.45, y, 0.62) for y in (0.06, 0.24)])
    return m.plus(kugel(0.17, "#c98a52", "stoff", 0, 14, 8, 0.5).bewege(-0.45, 0.20, 0.62))


def napf():
    m = dreher([(0.115, 0), (0.135, 0.02), (0.125, 0.075), (0.112, 0.075), (0.095, 0.03), (0, 0.03)], 24, "#4f8fc0", "glatt")
    m.plus(kugel(0.10, "#a8693c", "stoff", 0, 14, 7, 0.42).bewege(0, 0.045, 0))
    return m.plus(*[kugel(0.016, ton("#8f5230", 0.2), "stoff", 0, 6, 5).bewege(math.cos(i * 2.4) * 0.017 * i ** 0.75, 0.090 - 0.0016 * i, math.sin(i * 2.4) * 0.017 * i ** 0.75) for i in range(11)])


@bau("napf")
def _():
    return napf()


@bau("beet")
def _():
    n, b = 26, 1.5
    g = np.linspace(-b / 2, b / 2, n)
    p, f = [], []
    for z in g:
        for x in g:
            rand = min(1, (b / 2 - max(abs(x), abs(z))) / 0.09)
            y = 0.045 + 0.055 * math.cos(x / b * 4 * math.tau) + 0.012 * math.sin(x * 31 + z * 23) * math.cos(z * 37)
            p.append((x + 0.008 * math.sin(z * 29), y * rand - 0.02 * (1 - rand), z))
    for j in range(n - 1):
        for i in range(n - 1):
            a = j * n + i
            f.append((a, a + n, a + n + 1, a + 1))
    m = form(p, f, "#6a4630", "erde", 0, 0, 1, 80)
    for i in range(16):
        m.plus(kugel(RG.uniform(0.02, 0.045), ton("#6a4630", 0.2), "erde", 0, 7, 5, 0.7).bewege(RG.uniform(-0.66, 0.66), 0.075, RG.uniform(-0.66, 0.66)))
    return m


def korn(r, c, hoch=1.0):
    n = np.array([(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)], float)
    return Netz.aus(n * [r, r * hoch, r], n, farbe(c), S["laub"], 0, [(0, 2, 4), (4, 2, 1), (1, 2, 5), (5, 2, 0), (4, 3, 0), (1, 3, 4), (5, 3, 1), (0, 3, 5)])


def blatt_(l, b, c, knick=0.35):
    p = [(0, 0, 0), (-b * 0.7, l * 0.10, l * 0.35), (b * 0.7, l * 0.10, l * 0.35), (0, l * 0.06, l * 0.4), (-b * 0.55, l * 0.02, l * 0.72), (b * 0.55, l * 0.02, l * 0.72), (0, -l * knick * 0.1, l * 0.75), (0, -l * knick * 0.4, l)]
    t = [(0, 3, 1), (0, 2, 3), (1, 3, 4), (3, 6, 4), (3, 2, 5), (3, 5, 6), (4, 6, 7), (6, 5, 7)]
    v = np.array(p, float)
    fl = np.array(t)[:, ::-1]
    n = np.tile([0, 0.92, 0.38], (8, 1))
    m = Netz.aus(v, n, farbe(c) * 0.9, S["laub"], 0, fl)
    m.c[[3, 6]] *= 1.25
    m.c = np.clip(m.c, 0, 1)
    u = Netz.aus(v - [0, 0.0015, 0], n, farbe(c) * 0.8, S["laub"], 0, fl[:, ::-1])
    return m.plus(u)


def minze(stufe):
    m = Netz()
    if stufe == 0:
        for i in range(4):
            for j in range(4):
                x, z = -0.5625 + i * 0.375, -0.55 + j * 0.37 + RG.uniform(-0.04, 0.04)
                m.plus(*[blatt_(0.075, 0.028, "#8fce62").drehe(x=-38).drehe(y=k * 180 + i * 40 + j * 70).bewege(x, 0.105, z) for k in range(2)])
        return m
    for i in range(4):
        for j in range(3):
            x, z = -0.5625 + i * 0.375 + RG.uniform(-0.03, 0.03), (-0.5 + j * 0.5) + RG.uniform(-0.05, 0.05)
            for k in range(2 if stufe == 1 else 3):
                h = (0.24 if stufe == 1 else 0.46) * RG.uniform(0.8, 1.15)
                w = RG.uniform(0, 6.28)
                o = np.array([math.cos(w), 0, math.sin(w)]) * (0.05 + 0.05 * k)
                t = Netz().plus(rohr([(0, 0.05, 0), tuple(o * 0.4 + [0, h * 0.5, 0]), tuple(o + [0, h, 0])], [0.009, 0.007, 0.004], 5, "#5f9a44", "laub"))
                paare = 3 if stufe == 1 else 5
                for q_ in range(paare):
                    u = (q_ + 1) / (paare + 0.3)
                    s = (1.15 - 0.55 * u) * (0.11 if stufe == 1 else 0.135)
                    pp = o * u * u + [0, 0.05 + (h - 0.05) * u, 0]
                    for v in range(2):
                        t.plus(blatt_(s, s * 0.42, ton("#63ab4a" if q_ % 2 else "#7abf58", 0.1), 0.8).drehe(x=-22 - 20 * u).drehe(y=v * 180 + q_ * 90 + k * 31).bewege(*pp))
                if stufe == 2 and k < 2:
                    for q_ in range(16):
                        a = q_ * 2.4
                        y = q_ * 0.0085
                        r = 0.024 * (1 - q_ / 19)
                        t.plus(korn(0.0145 * (1 - q_ / 30), ton("#b58cf0" if q_ % 3 else "#e2ccff", 0.08)).bewege(o[0] + math.cos(a) * r, h + 0.005 + y, o[2] + math.sin(a) * r))
                m.plus(t.bewege(x, 0.02, z))
    return m


def weizen(stufe):
    m = Netz()
    if stufe == 0:
        for i in range(4):
            for j in range(6):
                x, z = -0.5625 + i * 0.375 + RG.uniform(-0.03, 0.03), -0.6 + j * 0.24
                m.plus(*[blatt_(0.13, 0.011, "#9ed45e").drehe(x=-66).drehe(y=k * 120 + j * 50).bewege(x, 0.09, z) for k in range(3)])
        return m
    h0 = (0.34, 0.62, 0.86)[stufe - 1]
    gr = ("#86c24e", "#a9c452", "#e0b647")[stufe - 1]
    for i in range(4):
        for j in range((7, 9, 11)[stufe - 1]):
            n = (7, 9, 11)[stufe - 1]
            x, z = -0.5625 + i * 0.375 + RG.uniform(-0.055, 0.055), -0.66 + 1.32 * j / (n - 1) + RG.uniform(-0.03, 0.03)
            h, w = h0 * RG.uniform(0.85, 1.1), RG.uniform(0, 360)
            nk = 0.05 + 0.04 * stufe
            t = rohr([(0, 0.04, 0), (0, h * 0.6, nk * 0.2), (0, h * 0.93, nk * 0.6), (0, h, nk)], [0.0065, 0.0055, 0.0045, 0.004], 4, ton(gr, 0.07), "laub")
            for k in range(3):
                t.plus(blatt_(0.26 * h0 + 0.10, 0.012, ton(gr, 0.1), 1.6).drehe(x=-48).drehe(y=k * 125).bewege(0, h * (0.22 + 0.2 * k), nk * 0.1 * k))
            if stufe >= 2:
                for k in range(12):
                    v = 1 if k % 2 else -1
                    y = k * 0.0115
                    t.plus(korn(0.0108, ton("#efcb5c" if stufe == 3 else "#bfd068", 0.1), 1.7).drehe(z=-24 * v).bewege(0.009 * v, h + y * 0.95, nk + y * 0.55))
                    if k % 2:
                        t.plus(rohr([(0.009 * v, h + y, nk + y * 0.55), (0.030 * v * (1 if k % 4 == 1 else -1), h + y + 0.085, nk + y * 0.55 + 0.05)], [0.0016, 0.0004], 3, ton("#f0d47c", 0.1), "laub"))
            m.plus(t.drehe(y=w).bewege(x, 0.02, z))
    return m


for i in range(3):
    M[f"minze{i}"] = lambda i=i: minze(i)
for i in range(4):
    M[f"weizen{i}"] = lambda i=i: weizen(i)


@bau("kh_hacke")
def _():
    m = rohr([(0, -0.62, 0), (0, 0.0, 0.004), (0, 0.58, 0)], [0.017, 0.0155, 0.017], 10, "#a87c48", "holz")
    return m.plus(zylinder(0.025, 0.07, 12, "#4a4c50", "metall").bewege(0, 0.56, 0), rohr([(0, 0.575, 0), (0, 0.60, 0.07), (0, 0.565, 0.13)], [0.013, 0.012, 0.010], 8, "#5a5d62", "metall"), platte([(-0.055, 0), (0.055, 0), (0.075, 0.15), (-0.075, 0.15)], 0.007, "#9aa3ab", "metall", 0, 0.002).drehe(x=196).bewege(0, 0.575, 0.135))


@bau("kh_kanne")
def _():
    c = "#4f9ac0"
    m = dreher([(0, -0.13), (0.105, -0.13), (0.112, -0.12), (0.100, 0.06), (0.088, 0.075), (0.060, 0.085), (0.056, 0.075), (0, 0.06)], 26, c, "metall")
    m.plus(ring(0.109, 0.006, 26, 6, "#e6e2d6", "metall").bewege(0, -0.10, 0), rohr([(0, -0.07, 0.09), (0, 0.00, 0.19), (0, 0.11, 0.285)], [0.022, 0.017, 0.013], 10, c, "metall"), dreher([(0.013, 0), (0.042, 0.045), (0.038, 0.052), (0, 0.054)], 18, "#e6b43c", "metall").drehe(x=42).bewege(0, 0.105, 0.28))
    return m.plus(rohr([(0, 0.08, 0.05), (0, 0.17, 0.045), (0, 0.19, -0.02), (0, 0.13, -0.115), (0, 0.00, -0.135), (0, -0.07, -0.10)], 0.0105, 9, "#e6b43c", "metall"))


@bau("kh_beutel")
def _():
    f = Feld(0.006)
    f.ball((0, -0.055, 0), (0.075, 0.072, 0.062), "#c9a878", "stoff", k=0.02).stab((0, -0.02, 0), (0, 0.045, 0), 0.052, 0.030, "#c9a878", "stoff", 0, 0.02).stab((0, 0.045, 0), (0, 0.082, 0), 0.028, 0.052, "#d8ba8c", "stoff", 0, 0.008)
    m = f.netz(900).plus(ring(0.032, 0.006, 18, 6, "#b23a30", "stoff").bewege(0, 0.044, 0))
    return m.plus(blatt_(0.07, 0.024, "#5f9a3c").drehe(x=-88).bewege(0, -0.085, 0.066))


@bau("kh_ernte")
def _():
    m = dreher([(0, -0.10), (0.12, -0.10), (0.165, 0.05), (0.15, 0.05), (0.11, -0.08), (0, -0.08)], 22, "#b98a52", "holz")
    m.plus(*[ring(0.122 + 0.043 * k / 5, 0.0085, 22, 6, ton("#a87840"), "holz").bewege(0, -0.095 + k * 0.029, 0) for k in range(6)], rohr([(-0.155, 0.04, 0), (-0.13, 0.19, 0), (0, 0.25, 0), (0.13, 0.19, 0), (0.155, 0.04, 0)], 0.010, 8, "#8d6236", "holz"))
    for i in range(16):
        a, r = i * 2.4, 0.032 * math.sqrt(i)
        m.plus(kugel(0.028, ton("#e8c04e" if i % 2 else "#7fbf5a"), "laub", 0, 7, 5).bewege(math.cos(a) * r, 0.045, math.sin(a) * r))
    return m


@bau("kistchen")
def _():
    m = q(0.42, 0.22, 0.28, 0, 0.11, 0, "#7d5030", "holz")
    m.plus(haut([[(x, 0.22 + 0.10 * math.sin(a), 0.14 * math.cos(a)) for a in np.linspace(0, math.pi, 9)] for x in (-0.21, 0.21)], "#8f5c36", "holz"))
    for x in (-0.14, 0.14):
        m.plus(q(0.035, 0.235, 0.295, x, 0.115, 0, "#d9b24c", "metall", 0, 0.004), rohr([(x, 0.22 + 0.104 * math.sin(a), 0.144 * math.cos(a)) for a in np.linspace(0, math.pi, 9)], 0.012, 6, "#d9b24c", "metall"))
    return m.plus(q(0.07, 0.09, 0.03, 0, 0.21, 0.145, "#f0cf6a", "metall"), kugel(0.013, "#2a2422", "metall", 0, 8, 6).bewege(0, 0.205, 0.161))


@bau("lampion")
def _():
    m = dreher([(0.05, -0.16), (0.12, -0.11), (0.15, 0), (0.12, 0.11), (0.05, 0.16)], 20, "#ffb84a", "stoff", 1.5, 70, False)
    m.plus(*[ring(r, 0.004, 20, 5, "#c23b3b", "stoff").bewege(0, y, 0) for y, r in ((-0.11, 0.121), (-0.055, 0.143), (0, 0.151), (0.055, 0.143), (0.11, 0.121))])
    return m.plus(*[zylinder(0.055, 0.02, 14, "#c23b3b", "holz").bewege(0, y, 0) for y in (-0.165, 0.165)], rohr([(0, 0.17, 0), (0, 0.26, 0)], 0.004, 5, "#3a3028"))


@bau("mast")
def _():
    return zylinder(0.06, 3.3, 10, "#6d4a2c", "rinde", 0, 0.02, 0.045).bewege(0, 1.6, 0).plus(kugel(0.075, "#8d6236", "holz", 0, 10, 7).bewege(0, 3.27, 0))


if __name__ == "__main__":
    wahl = argumente()
    fertig = {}
    for n, fn in M.items():
        if wahl and n not in wahl:
            continue
        m = fn()
        frei = n.startswith(("kh_", "lampion", "flamme"))
        verschatten(m, float(np.clip(np.ptp(m.v, axis=0).max() * 0.2, 0.05, 0.8)), 0.7 if n != "flamme" else 0, None if frei or n == "beet" else 0.0, 12)
        fertig[n] = m
    glb(HIER / "roh" / ("hof_probe.glb" if wahl else "hofteile.glb"), fertig)
    print({n: len(m.f) for n, m in fertig.items()})
