import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from basis import *

M = {}
R = np.random.default_rng(5)


def bau(name):
    def h(fn):
        M[name] = fn
        return fn
    return h


def setze(m, *t):
    for x in t:
        m.plus(x)
    return m


def q(b, h, t, x, y, z, c, stoff="glatt", glanz=0, fase=0.015):
    return quader(b, h, t, c, stoff, glanz, min(fase, b / 3, h / 3, t / 3), 1).bewege(x, y, z)


ART = {
    "putz": ("#efe3cf", "putz", "#f6f1e6", "holz"),
    "ziegel": ("#cf8465", "ziegel", "#f3eadb", "beton"),
    "holz": ("#a87848", "holz", "#7a5230", "holz"),
    "blech": ("#8fa0a8", "wellblech", "#5b666d", "metall"),
}


def wandform(art, oeffnung):
    c, st, c2, st2 = ART[art]
    d = 0.22
    m = Netz()
    if oeffnung is None:
        m.plus(q(4, 3, d, 0, 1.5, 0, c, st, 0, 0.01))
    else:
        x0, x1, y0, y1 = oeffnung
        m.plus(q(2 + x0, 3, d, (x0 - 2) / 2, 1.5, 0, c, st, 0, 0.004))
        m.plus(q(2 - x1, 3, d, (x1 + 2) / 2, 1.5, 0, c, st, 0, 0.004))
        m.plus(q(x1 - x0, 3 - y1, d, (x0 + x1) / 2, (3 + y1) / 2, 0, c, st, 0, 0.004))
        if y0 > 0:
            m.plus(q(x1 - x0, y0, d, (x0 + x1) / 2, y0 / 2, 0, c, st, 0, 0.004))
        r = 0.10
        for x in (x0, x1):
            m.plus(q(r, y1 - y0 + r, d + 0.10, x, (y0 + y1) / 2, 0, c2, st2))
        m.plus(q(x1 - x0 + r, r, d + 0.10, (x0 + x1) / 2, y1, 0, c2, st2))
        if y0 > 0:
            m.plus(q(x1 - x0 + 0.3, 0.09, d + 0.24, (x0 + x1) / 2, y0, 0.02, c2, st2))
            m.plus(q(x1 - x0, 0.05, 0.05, (x0 + x1) / 2, (y0 + y1) / 2, 0, c2, st2))
            m.plus(q(0.05, y1 - y0, 0.05, (x0 + x1) / 2, (y0 + y1) / 2, 0, c2, st2))
            m.plus(q(x1 - x0, y1 - y0, 0.02, (x0 + x1) / 2, (y0 + y1) / 2, 0, "#7fb2cc", "glatt", 0.08, 0.002))
    m.plus(q(4, 0.18, d + 0.06, 0, 0.09, 0, farbe(c) * 0.72, "beton", 0, 0.01) if oeffnung is None or oeffnung[2] > 0 else None)
    m.plus(q(4, 0.10, d + 0.08, 0, 2.95, 0, c2, st2, 0, 0.01))
    if art in ("putz", "ziegel"):
        m.plus(q(4, 0.07, d + 0.20, 0, 2.965, 0, c2, st2, 0, 0.012), q(4, 0.05, d + 0.13, 0, 2.87, 0, c2, st2, 0, 0.01))
    if oeffnung is not None and oeffnung[2] > 0 and oeffnung[1] < 1 and art != "blech":
        x0, x1, y0, y1 = oeffnung
        laden = "#4f9aa6" if art == "putz" else "#3f5f7a" if art == "ziegel" else "#c8584a"
        for s in (1, -1):
            x = (x1 + 0.33) * s
            m.plus(q(0.50, y1 - y0 + 0.10, 0.045, x, (y0 + y1) / 2, d / 2 + 0.03, laden, "holz", 0, 0.008))
            for i in range(7):
                m.plus(q(0.38, 0.11, 0.035, x, y0 + 0.13 + i * (y1 - y0 - 0.20) / 6, d / 2 + 0.062, farbe(laden) * 1.12, "holz", 0, 0.006).drehe(x=0))
        if art != "holz":
            m.plus(q(x1 - x0 + 0.1, 0.20, 0.24, 0, y0 - 0.12, d / 2 + 0.20, "#9a6238", "holz", 0, 0.012))
            for i in range(9):
                a = x0 + 0.02 + i * (x1 - x0 - 0.04) / 8
                m.plus(kugel(0.115, ["#4f9a3a", "#5fae42", "#458a34"][i % 3], "laub", 0, 8, 6, 0.8).bewege(a, y0 + 0.02 + 0.03 * (i % 2), d / 2 + 0.20))
                m.plus(kugel(0.052, ["#ff6f8a", "#ffd24a", "#ffffff", "#ff8f4a"][i % 4], "glatt", 0.12, 7, 5).bewege(a + 0.04, y0 + 0.11 + 0.03 * ((i * 2) % 3), d / 2 + 0.27))
    if art == "holz":
        for x in (-1.96, 1.96):
            m.plus(q(0.16, 3, d + 0.1, x, 1.5, 0, c2, "holz"))
    return m


for _a in ART:
    M["wand_" + _a] = lambda a=_a: wandform(a, None)
    M["fenster_" + _a] = lambda a=_a: wandform(a, (-0.8, 0.8, 0.95, 2.25))
    M["tuer_" + _a] = lambda a=_a: wandform(a, (-0.65, 0.65, 0, 2.3))


@bau("tor_blech")
def _():
    return wandform("blech", (-1.6, 1.6, 0, 2.6))


@bau("schaufenster")
def _():
    m = wandform("putz", (-1.7, 1.7, 0.5, 2.4))
    for i in range(8):
        m.plus(q(0.44, 0.06, 1.0, -1.54 + i * 0.44, 2.62, 0.55, "#c8473c" if i % 2 else "#f5efe2", "stoff").drehe(x=18, um=(0, 2.62, 0.1)))
    return m


def boden(c, st):
    m = q(4, 0.2, 4, 0, -0.1, 0, c, st, 0, 0.008)
    return m


M["boden_holz"] = lambda: boden("#b98a57", "holz")
M["boden_beton"] = lambda: boden("#a8aaa6", "beton")
M["boden_gras"] = lambda: boden("#5c9b3b", "erde").plus(q(4, 0.12, 4, 0, -0.32, 0, "#6b5136", "erde"))
M["boden_fliese"] = lambda: boden("#dcd9cf", "putz")


@bau("treppe")
def _():
    m = Netz()
    for i in range(12):
        m.plus(q(3.6, 0.25, 0.36, 0, 0.125 + i * 0.25, 2 - 0.167 - i * 0.3333, "#9a7148", "holz", 0, 0.012))
    for s in (1, -1):
        m.plus(rohr([(1.85 * s, 0.0, 2.0), (1.85 * s, 3.0, -2.0)], 0.09, 6, "#6d4a2b", "holz"))
        m.plus(rohr([(1.85 * s, 1.0, 1.9), (1.85 * s, 3.9, -1.95)], 0.045, 8, "#6d4a2b", "holz"))
        for i in range(5):
            m.plus(q(0.07, 0.95, 0.07, 1.85 * s, 0.55 + i * 0.7, 1.8 - i * 0.93, "#6d4a2b", "holz"))
    return m


def dachform(c, st):
    m = quader(4.5, 0.18, 5.0 + 0.45, c, st, 0, 0.03, 1).drehe(x=math.degrees(math.atan2(3, 4))).bewege(0, 1.55, 0)
    m.plus(q(4.5, 0.16, 0.14, 0, -0.08, 2.20, "#efe8da", "holz"))
    return m


M["dach_rot"] = lambda: dachform("#b34a38", "dach")
M["dach_blau"] = lambda: dachform("#46637f", "dach")
M["dach_blech"] = lambda: dachform("#7d8c92", "wellblech")


def giebel(art):
    c, st, c2, st2 = ART[art]
    return platte([(-2, 0), (2, 0), (2, 3), (1.99, 3)], 0.22, c, st, 0, 0.004)


for _a in ART:
    M["giebel_" + _a] = lambda a=_a: giebel(a)


@bau("bruestung")
def _():
    m = q(4, 0.9, 0.22, 0, 0.45, 0, "#d8d2c4", "putz")
    return m.plus(q(4, 0.1, 0.34, 0, 0.95, 0, "#b9b2a2", "beton"))


FARB = {"holz": ("#b98350", "#8b5c34", "holz"), "stein": ("#b46a50", "#8d8a84", "ziegel"), "metall": ("#8c9aa6", "#5c6974", "metall")}


def spieler(form_, mat):
    c, c2, st = FARB[mat]
    m = Netz()
    if form_ in ("wand", "tuer", "fenster"):
        if mat == "holz":
            for i in range(8):
                x = -1.75 + i * 0.5
                if form_ == "tuer" and abs(x) < 0.7:
                    m.plus(q(0.47, 0.7, 0.10, x, 2.62, 0, farbe(c) * R.uniform(0.9, 1.08), st))
                elif form_ == "fenster" and abs(x) < 0.8:
                    m.plus(q(0.47, 1.0, 0.10, x, 0.52, 0, farbe(c) * R.uniform(0.9, 1.08), st))
                    m.plus(q(0.47, 0.7, 0.10, x, 2.62, 0, farbe(c) * R.uniform(0.9, 1.08), st))
                else:
                    m.plus(q(0.47, 2.95, 0.10, x, 1.5, 0, farbe(c) * R.uniform(0.9, 1.08), st))
        else:
            o = {"wand": None, "tuer": (-0.7, 0.7, 0, 2.3), "fenster": (-0.8, 0.8, 1.0, 2.25)}[form_]
            if o is None:
                m.plus(q(3.9, 2.9, 0.14, 0, 1.5, 0, c, st))
            else:
                x0, x1, y0, y1 = o
                m.plus(q(2 + x0, 2.9, 0.14, (x0 - 2) / 2, 1.5, 0, c, st), q(2 - x1, 2.9, 0.14, (x1 + 2) / 2, 1.5, 0, c, st), q(x1 - x0, 3 - y1, 0.14, 0, (3 + y1) / 2, 0, c, st))
                if y0:
                    m.plus(q(x1 - x0, y0, 0.14, 0, y0 / 2, 0, c, st))
        for y in (0.12, 2.88):
            m.plus(q(4, 0.18, 0.2, 0, y, 0, c2, "holz" if mat == "holz" else "beton" if mat == "stein" else "metall") if y > 1 or form_ != "tuer" else None)
        for x in (-1.92, 1.92):
            m.plus(q(0.16, 3, 0.2, x, 1.5, 0, c2, "holz" if mat == "holz" else "beton" if mat == "stein" else "metall"))
    elif form_ == "boden":
        for i in range(8 if mat == "holz" else 2):
            n = 8 if mat == "holz" else 2
            m.plus(q(4 / n - 0.02, 0.14, 3.98, -2 + (i + 0.5) * 4 / n, -0.07, 0, farbe(c) * R.uniform(0.92, 1.06), st))
    elif form_ == "rampe":
        n = 10
        for i in range(n):
            m.plus(q(3.9, 0.12, 0.49, 0, 0, -2.5 + (i + 0.5) * 0.5, farbe(c) * R.uniform(0.92, 1.06), st).drehe(x=math.degrees(math.atan2(3, 4))).bewege(0, 1.5 - 0.07, 0))
        for s in (1, -1):
            m.plus(rohr([(1.85 * s, -0.05, 2.0), (1.85 * s, 2.85, -1.95)], 0.09, 6, c2, "holz" if mat == "holz" else "metall"))
    else:
        for i in range(4):
            m.plus(platte([(-2, 0), (2, 0), (0, 2.5)], 0.12, farbe(c) * (0.94 + 0.04 * i), st, 0, 0.004).drehe(x=-53.1).bewege(0, 0, 2).drehe(y=90 * i))
    return m


for _m in FARB:
    for _f in ("wand", "tuer", "fenster", "boden", "rampe", "dach"):
        M[f"s_{_f}_{_m}"] = lambda f=_f, m=_m: spieler(f, m)


def blattwerk(punkte, c, saat, stufe=0.10, dreiecke=700, blatt=None, zahl=None):
    rg = np.random.default_rng(saat)
    c = farbe(c)
    gr = max(r for _, r in punkte)
    f = Feld(stufe)
    for p, r in punkte:
        f.ball(p, (r * 0.93, r * 0.78, r * 0.93), c * 0.80, "laub", k=0.30)
        for _ in range(7):
            d = rg.normal(size=3)
            d /= np.linalg.norm(d)
            f.ball(np.array(p) + d * r * np.array([0.72, 0.58, 0.72]), r * rg.uniform(0.28, 0.42), c * 0.80, "laub", k=0.10)
    m = f.netz(dreiecke)
    lo, hi = m.v[:, 1].min(), m.v[:, 1].max()
    m.c = np.clip(m.c * (0.75 + 0.45 * ((m.v[:, 1] - lo) / (hi - lo))[:, None]), 0, 1)
    l = blatt or gr * 0.30
    fl = np.linalg.norm(np.cross(m.v[m.f[:, 1]] - m.v[m.f[:, 0]], m.v[m.f[:, 2]] - m.v[m.f[:, 0]]), axis=1)
    n = zahl or int(np.clip(fl.sum() / 2 / (l * l) * 2.6, 60, 720))
    w = rg.choice(len(m.f), n, p=fl / fl.sum())
    u = rg.dirichlet((1, 1, 1), n)
    P = (m.v[m.f[w]] * u[..., None]).sum(1)
    N = (m.n[m.f[w]] * u[..., None]).sum(1)
    N /= np.linalg.norm(N, axis=1, keepdims=True)
    v, nn, cc, ff = [], [], [], []
    for p, q_ in zip(P, N):
        ab = np.array([rg.normal() * 0.5, -1.0, rg.normal() * 0.5])
        ab -= q_ * (ab @ q_) * 0.75
        ab /= np.linalg.norm(ab)
        se = np.cross(ab, q_)
        se /= np.linalg.norm(se) + 1e-9
        s_ = l * rg.uniform(0.7, 1.25)
        k = len(v)
        p = p + q_ * l * 0.08 - ab * s_ * 0.35
        v += [p, p + ab * s_ * 0.45 + se * s_ * 0.36 + q_ * s_ * 0.10, p + ab * s_ + q_ * s_ * 0.26, p + ab * s_ * 0.45 - se * s_ * 0.36 + q_ * s_ * 0.10, p + ab * s_ * 0.5 + q_ * s_ * 0.24]
        h = (0.72 + 0.50 * (p[1] - lo) / (hi - lo)) * rg.uniform(0.88, 1.14)
        g = c * h + np.array([0.05, 0.035, 0]) * rg.uniform(0, 1.6)
        cc += [g * 0.80, g, g * 1.14, g, g * 1.04]
        for x in (0, 0.45, 0, -0.45, 0):
            z = q_ + se * x + np.array([0, 0.25, 0])
            nn.append(z / np.linalg.norm(z))
        ff += [(k, k + 4, k + 1), (k + 1, k + 4, k + 2), (k + 2, k + 4, k + 3), (k + 3, k + 4, k)]
    F = np.array(ff)
    V = np.array(v)
    fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    um = (fn * np.array(nn)[F[:, 0]]).sum(1) < 0
    F[um] = F[um][:, ::-1]
    return m.plus(Netz.aus(V, np.array(nn), np.clip(np.array(cc), 0, 1), S["laub"], 0, F))


def laubbaum(saat, c, h):
    rg = np.random.default_rng(saat)
    st = "#6b4d35"
    m = rohr([(0, -0.3, 0), (0.05, h * 0.2, 0.03), (-0.04, h * 0.42, 0), (0.03, h * 0.62, 0.04)], [0.36, 0.26, 0.21, 0.14], 10, st, "rinde")
    ku = [((0, h * 0.78, 0), h * 0.21)]
    for i in range(5):
        a = i / 5 * math.tau + rg.uniform(-0.3, 0.3)
        r = h * rg.uniform(0.17, 0.22)
        y = h * rg.uniform(0.52, 0.68)
        e = (math.cos(a) * r, y, math.sin(a) * r)
        m.plus(rohr([(0, h * 0.38, 0), (e[0] * 0.5, h * 0.48, e[2] * 0.5), e], [0.12, 0.08, 0.04], 6, st, "rinde"))
        ku.append((e, h * rg.uniform(0.13, 0.17)))
    for i in range(4):
        a = i / 4 * math.tau
        m.plus(rohr([(0, 0.35, 0), (math.cos(a) * 0.4, 0.08, math.sin(a) * 0.4), (math.cos(a) * 0.75, -0.12, math.sin(a) * 0.75)], [0.16, 0.10, 0.04], 6, st, "rinde"))
    return m.plus(blattwerk(ku, c, saat, 0.16))


M["baum_eiche"] = lambda: laubbaum(3, "#5f9a3c", 8.0)
M["baum_ahorn"] = lambda: laubbaum(8, "#7fae42", 9.5)
M["baum_herbst"] = lambda: laubbaum(12, "#d08a35", 7.5)


@bau("baum_birke")
def _():
    m = rohr([(0, -0.3, 0), (0.05, 3, 0), (0, 6, 0.05), (0, 8, 0)], [0.17, 0.13, 0.09, 0.04], 9, "#e9e6dc", "rinde")
    for i in range(12):
        a = i * 2.4
        m.plus(q(0.12, 0.05, 0.05, math.cos(a) * 0.12, 0.6 + i * 0.42, math.sin(a) * 0.12, "#2c2a28", "rinde").drehe(y=0))
    return m.plus(blattwerk([((0, 7.7, 0), 0.8), ((0.45, 6.7, 0.25), 0.95), ((-0.5, 6.0, -0.35), 1.0), ((0.35, 5.0, 0.55), 0.95), ((0.5, 4.6, -0.55), 0.8), ((-0.55, 4.3, 0.35), 0.85)], "#9cc04c", 21, 0.13))


def tanne(h, c, n, saat):
    rg = np.random.default_rng(saat)
    m = rohr([(0, -0.3, 0), (0, h * 0.5, 0), (0, h, 0)], [h * 0.032, h * 0.02, 0.02], 8, "#5c4330", "rinde")
    for s in range(n):
        t = s / (n - 1)
        y = h * (0.17 + 0.78 * t)
        r = h * 0.24 * (1 - t) ** 0.85 + 0.10
        z = max(6, int(15 - 9 * t))
        for i in range(z):
            a = i / z * math.tau + s * 0.7 + rg.uniform(-0.12, 0.12)
            l = r * rg.uniform(0.85, 1.12)
            b = l * 0.30 + 0.05
            ho = h * 0.020
            p = [(0, ho, 0), (b * 0.8, 0, l * 0.45), (b * 0.55, -l * 0.18, l * 0.8), (0, -l * 0.34, l), (-b * 0.55, -l * 0.18, l * 0.8), (-b * 0.8, 0, l * 0.45), (0, ho * 1.6, l * 0.5), (0, -ho * 2.4, l * 0.45)]
            fl = [(0, 1, 6), (1, 2, 6), (2, 3, 6), (3, 4, 6), (4, 5, 6), (5, 0, 6), (1, 0, 7), (2, 1, 7), (3, 2, 7), (4, 3, 7), (5, 4, 7), (0, 5, 7)]
            z_ = form(p, [f[::-1] for f in fl], farbe(c) * rg.uniform(0.85, 1.12) * (0.78 + 0.4 * t), "laub", 0, 0, 1, 40)
            m.plus(z_.drehe(y=math.degrees(a)).bewege(0, y, 0))
    return m


def tanne_fern(h, c, saat):
    rg = np.random.default_rng(saat)
    m = rohr([(0, -0.3, 0), (0, h * 0.4, 0)], [h * 0.032, h * 0.022], 5, "#5c4330", "rinde")
    for s in range(5):
        t = s / 4
        y, r, ho = h * (0.13 + 0.62 * t), h * 0.25 * (1 - t) ** 0.8 + h * 0.055, h * 0.27
        v, n, k, f = [], [], [], []
        g = farbe(c) * (0.80 + 0.36 * t)
        for i in range(12):
            a = i / 12 * math.tau + s * 0.6
            q_ = r * (1.08 if i % 2 else 0.66) * rg.uniform(0.92, 1.08)
            v += [(math.cos(a) * q_, y - (0.05 * h if i % 2 else 0), math.sin(a) * q_)]
            n += [(math.cos(a) * 0.8, 0.6, math.sin(a) * 0.8)]
            k += [g * (1.12 if i % 2 else 0.72)]
        v += [(0, y + ho, 0), (0, y + 0.03 * h, 0)]
        n += [(0, 1, 0), (0, -1, 0)]
        k += [g * 1.05, g * 0.35]
        for i in range(12):
            j = (i + 1) % 12
            f += [(i, 12, j), (j, 13, i)]
        m.plus(Netz.aus(np.array(v), np.array(n), np.clip(np.array(k), 0, 1), S["laub"], 0, np.array(f)))
    return m


M["baum_tanne"] = lambda: tanne(9.0, "#3f7a48", 11, 1)
M["baum_fichte"] = lambda: tanne(12.0, "#356a4c", 13, 2)


@bau("baum_palme")
def _():
    m = Netz()
    pf = [(math.sin(t * 1.1) * 1.1, t * 6.4 - 0.3, 0) for t in np.linspace(0, 1, 9)]
    m.plus(rohr(pf, [0.24 - 0.012 * i for i in range(9)], 9, "#a5845a", "rinde"))
    k = np.array(pf[-1])
    for i in range(18):
        m.plus(ring(0.235 - 0.0055 * i, 0.028, 9, 5, "#8a6a45", "rinde").bewege(*(np.array([math.sin(i / 18 * 1.1) * 1.1, i / 18 * 6.4 - 0.1, 0]))))
    for i in range(13):
        a = i / 13 * 360 + (i % 2) * 9
        l = 3.1 if i % 2 else 2.6
        y = lambda w: (0.95 if i % 2 else 1.35) * w - (1.9 if i % 2 else 2.0) * w * w
        z = 13
        v, fl = [], []
        for k_ in range(z + 1):
            u = k_ / z
            br = 0.50 * math.sin(0.25 + u * 2.85) ** 0.8
            v += [(0, y(u) + 0.03, u * l), (br, y(u) - br * 0.42, u * l + 0.10), (-br, y(u) - br * 0.42, u * l + 0.10), (br * 0.30, y(u) - br * 0.10, u * l + l / z * 0.62), (-br * 0.30, y(u) - br * 0.10, u * l + l / z * 0.62)]
        for k_ in range(z):
            e, f_ = k_ * 5, k_ * 5 + 5
            fl += [(e, e + 3, e + 1), (e, f_, e + 3), (e, e + 2, e + 4), (e, e + 4, f_)]
        V = np.array(v)
        nn = np.array([(0.35 * np.sign(x[0]), 1, 0.15) for x in v])
        nn /= np.linalg.norm(nn, axis=1, keepdims=True)
        co = np.array([farbe("#5da046") * (0.70 + 0.45 * abs(x[0]) / 0.5 + 0.12 * (i % 3)) for x in v])
        F = np.array(fl)
        w_ = Netz.aus(np.vstack([V, V - [0, 0.012, 0]]), np.vstack([nn, -nn]), np.clip(np.vstack([co, co * 0.75]), 0, 1), S["laub"], 0, np.vstack([F, F[:, ::-1] + len(V)]))
        m.plus(w_.drehe(y=a).bewege(*k))
    for i in range(4):
        m.plus(kugel(0.14, "#6b4526", "rinde", 0, 10, 7).bewege(k[0] + math.cos(i * 1.6) * 0.2, k[1] - 0.18, k[2] + math.sin(i * 1.6) * 0.2))
    return m


M["busch_rund"] = lambda: blattwerk([((0, 0.45, 0), 0.62), ((0.45, 0.35, 0.2), 0.42), ((-0.4, 0.34, -0.15), 0.45)], "#5d9540", 31, 0.07, 350)
M["busch_beere"] = lambda: (lambda m: setze(m, *[kugel(0.05, "#d63d4a", "glatt", 0.1, 7, 5).bewege(math.cos(i * 2.4) * 0.62 * math.sin(0.5 + (i % 5) * 0.25), 0.4 + 0.42 * math.cos(0.4 + (i % 5) * 0.28), math.sin(i * 2.4) * 0.62 * math.sin(0.5 + (i % 5) * 0.25)) for i in range(16)]))(blattwerk([((0, 0.42, 0), 0.60), ((0.2, 0.40, -0.3), 0.42)], "#3f7f45", 33, 0.07, 350))


def fels(saat, g):
    rg = np.random.default_rng(saat)
    f = Feld(0.07 * max(g))
    f.ball((0, g[1] * 0.35, 0), (g[0] * 0.5, g[1] * 0.6, g[2] * 0.5), "#8e8b86", "fels")
    for _ in range(4):
        f.ball(rg.uniform(-0.3, 0.3, 3) * g + [0, g[1] * 0.35, 0], np.array(g) * rg.uniform(0.25, 0.4), "#8e8b86", "fels", k=0.15 * max(g))
    for _ in range(13):
        d = rg.normal(size=3)
        d[1] = abs(d[1]) * 0.7
        d /= np.linalg.norm(d)
        w = math.degrees(math.atan2(d[0], d[2]))
        k = np.linalg.norm(d * g) * 0.5 * rg.uniform(0.80, 0.98)
        f.kasten(np.array([0, g[1] * 0.35, 0]) + d * (k + max(g)), (max(g) * 2, max(g) * 2, max(g)), 0.01, "#8e8b86", "fels", 0, 0.03, "-", (-math.degrees(math.asin(d[1])), w, 0))
    m = f.netz(700)
    m.c = m.c * (0.85 + 0.25 * np.clip(m.n[:, 1:2], 0, 1))
    return m


M["fels_gross"] = lambda: fels(4, (3.6, 3.0, 3.0))
M["fels_mittel"] = lambda: fels(6, (2.2, 1.5, 1.8))
M["fels_klein"] = lambda: fels(9, (1.0, 0.7, 0.9))


@bau("blumen")
def _():
    m = Netz()
    for i in range(9):
        a, r = i * 2.4, 0.10 + 0.045 * i
        x, z, h = math.cos(a) * r, math.sin(a) * r, 0.22 + 0.05 * (i % 4)
        m.plus(rohr([(x, 0, z), (x * 1.05, h, z * 1.05)], [0.010, 0.007], 4, "#5a9a40", "laub"))
        c = ["#f4d24a", "#e9647f", "#f5f2ea", "#8d6fe0"][i % 4]
        for k in range(5):
            w = k / 5 * math.tau
            m.plus(kugel(0.032, c, "laub", 0, 6, 4, 0.35).bewege(x * 1.05 + math.cos(w) * 0.04, h, z * 1.05 + math.sin(w) * 0.04))
        m.plus(kugel(0.020, "#e8a42c", "laub", 0, 6, 4).bewege(x * 1.05, h + 0.012, z * 1.05))
    return m


@bau("gras")
def _():
    m = Netz()
    for i in range(16):
        a, r, h = i * 2.4, 0.05 + 0.028 * i, R.uniform(0.25, 0.5)
        x, z = math.cos(a) * r, math.sin(a) * r
        nx, nz = math.cos(a + 1.5) * 0.028, math.sin(a + 1.5) * 0.028
        v = [(x - nx, 0, z - nz), (x + nx, 0, z + nz), (x + nx * 0.6 + math.cos(a) * 0.05, h * 0.6, z + nz * 0.6 + math.sin(a) * 0.05), (x - nx * 0.6 + math.cos(a) * 0.05, h * 0.6, z - nz * 0.6 + math.sin(a) * 0.05), (x + math.cos(a) * 0.16, h, z + math.sin(a) * 0.16)]
        fl = [(0, 1, 2), (0, 2, 3), (3, 2, 4)]
        g = Netz.aus(np.array(v), np.tile([0, 1.0, 0], (5, 1)), farbe("#7db04a"), S["laub"], 0, fl + [f[::-1] for f in fl])
        g.c *= np.array([0.6, 0.6, 0.85, 0.85, 1.15])[:, None]
        m.plus(g)
    return m


@bau("zaun")
def _():
    m = Netz()
    for x in (-1.9, 0, 1.9):
        m.plus(q(0.12, 1.25, 0.12, x, 0.55, 0, "#8a6a48", "holz"))
    for y in (0.4, 0.85):
        m.plus(q(4, 0.13, 0.05, 0, y, 0.07, "#a98357", "holz"))
    return m


@bau("lattenzaun")
def _():
    m = Netz()
    for i in range(16):
        m.plus(platte([(-0.08, 0), (0.08, 0), (0.08, 0.9), (0, 1.02), (-0.08, 0.9)], 0.035, "#f3efe6", "holz", 0, 0.006).bewege(-1.875 + i * 0.25, 0.05, 0))
    for y in (0.3, 0.75):
        m.plus(q(4, 0.09, 0.05, 0, y, -0.04, "#e4dfd2", "holz"))
    return m


@bau("laterne")
def _():
    m = dreher([(0.2, 0), (0.2, 0.12), (0.10, 0.25), (0.06, 0.6), (0.05, 3.6), (0.07, 3.7)], 14, "#2f3a40", "metall")
    m.plus(rohr([(0, 3.65, 0), (0, 4.05, 0.1), (0, 4.15, 0.5), (0, 4.05, 0.8)], 0.04, 8, "#2f3a40", "metall"))
    return m.plus(dreher([(0.05, 0.12), (0.24, 0), (0.24, -0.04)], 16, "#2f3a40", "metall", 0, 40, False).bewege(0, 4.0, 0.8), kugel(0.13, "#ffe2a0", "glatt", 2.6, 12, 8).bewege(0, 3.93, 0.8))


@bau("bank")
def _():
    m = Netz()
    for i in range(3):
        m.plus(q(1.8, 0.05, 0.13, 0, 0.45, -0.16 + i * 0.16, "#a9743f", "holz"), q(1.8, 0.12, 0.04, 0, 0.62 + i * 0.15, -0.27 - i * 0.035, "#a9743f", "holz"))
    for s in (1, -1):
        m.plus(rohr([(0.75 * s, 0, 0.2), (0.75 * s, 0.42, 0.2), (0.75 * s, 0.42, -0.24), (0.75 * s, 1.0, -0.36)], 0.03, 6, "#2f3a40", "metall"), rohr([(0.75 * s, 0, -0.32), (0.75 * s, 0.42, -0.22)], 0.03, 6, "#2f3a40", "metall"))
    return m


@bau("muelltonne")
def _():
    m = dreher([(0.24, 0), (0.29, 0.05), (0.32, 0.85), (0.34, 0.9)], 18, "#4d6b57", "metall")
    m.plus(dreher([(0.36, 0.9), (0.33, 1.0), (0.12, 1.07), (0, 1.08)], 18, "#3c5546", "metall"))
    return m.plus(*[ring(0.30 + 0.012 * i, 0.014, 18, 6, "#3c5546", "metall").bewege(0, 0.25 + 0.25 * i, 0) for i in range(3)])


@bau("hydrant")
def _():
    m = dreher([(0.20, 0), (0.20, 0.06), (0.13, 0.09), (0.13, 0.52), (0.17, 0.55), (0.17, 0.60), (0.13, 0.66), (0.05, 0.76), (0.05, 0.82), (0, 0.83)], 18, "#d23b2e", "metall")
    for s in (1, -1):
        m.plus(zylinder(0.065, 0.14, 12, "#e9c24a", "metall").drehe(z=90).bewege(0.17 * s, 0.42, 0))
    return m.plus(zylinder(0.085, 0.14, 12, "#e9c24a", "metall").drehe(x=90).bewege(0, 0.36, 0.17))


@bau("briefkasten")
def _():
    m = q(0.1, 1.05, 0.1, 0, 0.52, 0, "#8a6a48", "holz")
    f = Feld(0.02).kasten((0, 1.16, 0), (0.13, 0.10, 0.24), 0.02, "#3a6ea8", "metall").stab((0, 1.24, -0.22), (0, 1.24, 0.22), 0.13, 0.13, "#3a6ea8", "metall", k=0.01)
    return m.plus(f.netz(500), q(0.02, 0.16, 0.05, 0.15, 1.32, 0.05, "#d23b2e", "metall"))


@bau("container")
def _():
    c = "#c2553a"
    m = q(2.4, 2.6, 5.9, 0, 1.35, 0, c, "wellblech", 0, 0.02)
    for x in (-1.2, 1.2):
        for z in (-2.95, 2.95):
            m.plus(q(0.16, 2.75, 0.16, x, 1.37, z, farbe(c) * 0.7, "metall"))
        for y in (0.08, 2.68):
            m.plus(q(0.14, 0.16, 6, x, y, 0, farbe(c) * 0.7, "metall"))
    for x in (-0.6, 0.6):
        m.plus(rohr([(x, 0.2, 3.0), (x, 2.5, 3.0)], 0.03, 6, "#d8d8d8", "metall"))
    return m


@bau("silo")
def _():
    m = dreher([(2.2, 0), (2.2, 9.0), (2.3, 9.1), (1.4, 10.4), (0.3, 11.0), (0, 11.0)], 32, "#c9ced0", "wellblech")
    m.plus(*[ring(2.23, 0.05, 32, 6, "#8a969c", "metall").bewege(0, 1 + i * 1.6, 0) for i in range(6)])
    for s in (1, -1):
        m.plus(rohr([(0.25 * s, 0, 2.38), (0.25 * s, 9.6, 2.38)], 0.03, 6, "#e3b23c", "metall"))
    return m.plus(*[rohr([(-0.25, 0.4 + i * 0.4, 2.38), (0.25, 0.4 + i * 0.4, 2.38)], 0.02, 5, "#e3b23c", "metall") for i in range(23)])


@bau("fass")
def _():
    m = dreher([(0.29, 0), (0.30, 0.02), (0.30, 0.86), (0.29, 0.88), (0.27, 0.86), (0, 0.86)], 20, "#d98b2b", "metall")
    return m.plus(*[ring(0.305, 0.016, 20, 6, "#a7641a", "metall").bewege(0, y, 0) for y in (0.03, 0.30, 0.58, 0.86)])


@bau("kiste")
def _():
    m = q(0.94, 0.94, 0.94, 0, 0.5, 0, "#b88a55", "holz")
    for a in (0, 90):
        for y in (0.07, 0.93):
            for s in (1, -1):
                m.plus(q(1.0, 0.12, 0.06, 0, y, 0.48 * s, "#8d6236", "holz").drehe(y=a))
        for x in (-0.44, 0.44):
            for s in (1, -1):
                m.plus(q(0.12, 0.8, 0.06, x, 0.5, 0.48 * s, "#8d6236", "holz").drehe(y=a))
    return m


@bau("palette")
def _():
    m = Netz()
    for i in range(6):
        m.plus(q(0.15, 0.03, 1.2, -0.5 + i * 0.2, 0.14, 0, "#b48a58", "holz"))
    for z in (-0.52, 0, 0.52):
        m.plus(q(1.2, 0.1, 0.1, 0, 0.07, z, "#94693f", "holz"))
    return m


@bau("heuballen")
def _():
    m = zylinder(0.75, 1.3, 26, "#d9b657", "laub", 0, 0.06).drehe(z=90).bewege(0, 0.74, 0)
    for s in (1, -1):
        for r in (0.2, 0.4, 0.58):
            m.plus(ring(r, 0.02, 24, 5, "#b9933c", "laub").drehe(z=90).bewege(0.655 * s, 0.74, 0))
    return m


@bau("windmuehle")
def _():
    m = dreher([(3.0, 0), (2.9, 0.6), (2.0, 9.0), (2.2, 9.1), (2.2, 9.3)], 26, "#efe6d4", "putz")
    m.plus(dreher([(3.1, 0), (3.1, 0.7), (2.85, 0.75)], 26, "#9a958b", "fels"), dreher([(2.35, 9.3), (1.6, 10.9), (0.5, 11.9), (0, 12.0)], 26, "#8e4433", "dach"))
    m.plus(q(1.3, 2.3, 0.3, 0, 1.15, 2.85, "#7a5230", "holz"))
    for y, z in ((4.0, 2.55), (6.6, 2.3)):
        m.plus(q(0.8, 1.0, 0.2, 0, y, z, "#7fb2cc", "glatt", 0.1), q(1.0, 0.12, 0.3, 0, y - 0.55, z, "#7a5230", "holz"))
    return m.plus(zylinder(0.22, 1.6, 12, "#5a4330", "holz").drehe(x=90).bewege(0, 9.9, 2.2))


@bau("windfluegel")
def _():
    m = zylinder(0.35, 0.4, 14, "#5a4330", "holz").drehe(x=90)
    for i in range(4):
        a = q(0.16, 6.2, 0.12, 0, 3.2, 0.1, "#6d4a2b", "holz")
        for k in range(11):
            a.plus(q(1.3, 0.06, 0.05, 0.6, 1.2 + k * 0.48, 0.1, "#8d6236", "holz"))
        a.plus(q(1.15, 4.9, 0.02, 0.68, 3.6, 0.07, "#f1ead9", "stoff"))
        m.plus(a.drehe(z=90 * i))
    return m


@bau("zapfsaeule")
def _():
    m = q(0.9, 0.12, 0.7, 0, 0.06, 0, "#9a9a96", "beton")
    m.plus(q(0.7, 1.6, 0.45, 0, 0.9, 0, "#e0483a", "metall", 0, 0.05), q(0.74, 0.35, 0.49, 0, 1.82, 0, "#f6f3ea", "metall", 0, 0.05))
    for s in (1, -1):
        m.plus(q(0.5, 0.35, 0.02, 0, 1.35, 0.235 * s, "#17303a", "glatt", 0.1), q(0.42, 0.10, 0.01, 0, 1.40, 0.248 * s, "#7dffc0", "glatt", 1.6))
        m.plus(rohr([(0.36 * s, 1.2, 0), (0.50 * s, 0.7, 0.10), (0.46 * s, 0.35, 0.12), (0.40 * s, 0.9, 0.12)], 0.022, 6, "#1b1c1f", "leder"))
    return m


@bau("tankdach")
def _():
    m = q(12, 0.6, 8, 0, 5.0, 0, "#f4f1e8", "metall", 0, 0.08)
    m.plus(q(12.1, 0.2, 8.1, 0, 5.0, 0, "#e0483a", "glatt", 0.35))
    for x in (-3.5, 3.5):
        m.plus(zylinder(0.22, 4.8, 16, "#d5d2c8", "metall").bewege(x, 2.4, 0))
        for z in (-2, 2):
            m.plus(q(1.4, 0.05, 0.5, x, 4.68, z, "#fff6dc", "glatt", 2.2))
    return m


@bau("schild_ort")
def _():
    m = Netz()
    for x in (-1.1, 1.1):
        m.plus(q(0.12, 2.4, 0.12, x, 1.2, 0, "#7a5230", "holz"))
    return m.plus(q(2.8, 0.9, 0.1, 0, 1.85, 0.06, "#2f6b4f", "holz"), q(2.6, 0.72, 0.02, 0, 1.85, 0.115, "#f4efe0", "holz"))


@bau("sofa")
def _():
    c = "#4a7a8c"
    m = q(2.0, 0.35, 0.85, 0, 0.27, 0, c, "stoff", 0, 0.08)
    m.plus(q(2.0, 0.65, 0.25, 0, 0.62, -0.36, c, "stoff", 0, 0.09))
    for s in (1, -1):
        m.plus(q(0.25, 0.60, 0.9, 1.0 * s, 0.36, 0, c, "stoff", 0, 0.09), q(0.82, 0.18, 0.62, 0.43 * s, 0.50, 0.08, farbe(c) * 1.15, "stoff", 0, 0.07))
    return m.plus(q(0.4, 0.4, 0.14, 0.6, 0.72, -0.16, "#e9b84c", "stoff", 0, 0.06).drehe(x=-14, um=(0.6, 0.7, -0.16)))


@bau("tisch")
def _():
    m = q(1.6, 0.07, 0.95, 0, 0.76, 0, "#a9743f", "holz")
    return m.plus(*[q(0.09, 0.73, 0.09, x, 0.365, z, "#8a5a30", "holz") for x in (-0.7, 0.7) for z in (-0.38, 0.38)])


@bau("stuhl")
def _():
    m = q(0.46, 0.05, 0.46, 0, 0.46, 0, "#a9743f", "holz")
    m.plus(*[q(0.05, 0.45, 0.05, x, 0.225, z, "#8a5a30", "holz") for x in (-0.19, 0.19) for z in (-0.19, 0.19)])
    m.plus(*[q(0.05, 0.55, 0.05, x, 0.75, -0.2, "#8a5a30", "holz") for x in (-0.19, 0.19)])
    return m.plus(*[q(0.42, 0.09, 0.03, 0, 0.68 + i * 0.15, -0.2, "#a9743f", "holz") for i in range(3)])


@bau("bett")
def _():
    m = q(1.7, 0.3, 2.1, 0, 0.25, 0, "#8a5a30", "holz")
    m.plus(q(1.7, 1.0, 0.1, 0, 0.6, -1.05, "#8a5a30", "holz"), q(1.6, 0.25, 2.0, 0, 0.48, 0, "#f4f1ea", "stoff", 0, 0.08), q(1.66, 0.12, 1.35, 0, 0.62, 0.33, "#5b77b8", "stoff", 0, 0.05))
    return m.plus(*[q(0.65, 0.15, 0.42, x, 0.68, -0.72, "#ffffff", "stoff", 0, 0.07) for x in (-0.38, 0.38)])


@bau("regal")
def _():
    m = q(1.6, 2.0, 0.04, 0, 1.0, -0.18, "#7a5230", "holz")
    m.plus(*[q(0.05, 2.0, 0.4, x, 1.0, 0, "#8a5a30", "holz") for x in (-0.8, 0.8)])
    for i in range(5):
        m.plus(q(1.6, 0.04, 0.4, 0, 0.04 + i * 0.48, 0, "#8a5a30", "holz"))
        if i < 4:
            x = -0.74
            while x < 0.62:
                b, h = R.uniform(0.04, 0.09), R.uniform(0.24, 0.36)
                if R.random() < 0.85:
                    m.plus(q(b, h, 0.24, x + b / 2, 0.06 + i * 0.48 + h / 2, 0, ["#b0413e", "#3f6ea1", "#e0b04b", "#4d8b5a", "#e9e2d0"][int(R.integers(5))], "leder", 0, 0.006))
                x += b + 0.006
    return m


@bau("kueche")
def _():
    m = q(2.4, 0.85, 0.6, 0, 0.45, 0, "#e9e5da", "holz")
    m.plus(q(2.46, 0.06, 0.66, 0, 0.91, 0.01, "#4b4f54", "fels"), q(2.4, 0.7, 0.35, 0, 1.85, -0.12, "#e9e5da", "holz"))
    for i in range(4):
        m.plus(q(0.54, 0.66, 0.03, -0.9 + i * 0.6, 0.48, 0.305, "#f7f4ec", "holz"), q(0.03, 0.18, 0.03, -0.70 + i * 0.6, 0.66, 0.335, "#8a969c", "metall"), q(0.54, 0.6, 0.03, -0.9 + i * 0.6, 1.85, 0.065, "#f7f4ec", "holz"))
    return m.plus(q(0.6, 0.02, 0.42, 0.55, 0.945, 0.02, "#22252a", "metall"), *[ring(0.09, 0.008, 16, 5, "#e0582c", "glatt", 0.9).bewege(0.42 + 0.26 * i, 0.96, 0.02) for i in range(2)])


@bau("kuehlschrank")
def _():
    m = q(0.8, 1.9, 0.7, 0, 0.95, 0, "#dfe6e6", "metall", 0, 0.05)
    return m.plus(q(0.74, 0.02, 0.02, 0, 1.25, 0.352, "#6d777a", "metall"), q(0.04, 0.4, 0.05, -0.3, 1.5, 0.37, "#8a969c", "metall"), q(0.04, 0.6, 0.05, -0.3, 0.85, 0.37, "#8a969c", "metall"))


@bau("steg")
def _():
    m = Netz()
    for i in range(10):
        m.plus(q(2.4, 0.08, 0.36, 0, 0, -1.8 + i * 0.4, farbe("#a88556") * R.uniform(0.88, 1.08), "holz"))
    for x in (-1.05, 1.05):
        for z in (-1.7, 1.7):
            m.plus(zylinder(0.11, 4.2, 10, "#6d5236", "rinde").bewege(x, -1.6, z))
    return m


@bau("boot")
def _():
    ri = []
    for z, b, t in ((-1.7, 0.55, 0.42), (-0.9, 0.72, 0.5), (0, 0.76, 0.5), (0.9, 0.62, 0.48), (1.6, 0.28, 0.36), (1.95, 0.03, 0.12)):
        aus = [(b, 0.42 + max(z, 0) * 0.10, z), (b * 0.86, 0.42 - t * 0.6, z), (b * 0.4, 0.42 - t, z), (-b * 0.4, 0.42 - t, z), (-b * 0.86, 0.42 - t * 0.6, z), (-b, 0.42 + max(z, 0) * 0.10, z), (-b * 0.92, 0.42 + max(z, 0) * 0.10, z), (-b * 0.78, 0.46 - t * 0.55, z), (-b * 0.34, 0.47 - t * 0.9, z), (b * 0.34, 0.47 - t * 0.9, z), (b * 0.78, 0.46 - t * 0.55, z), (b * 0.92, 0.42 + max(z, 0) * 0.10, z)]
        ri.append(aus)
    m = haut(ri, "#3f7fa8", "holz", 0, 40)
    return m.plus(*[q(1.3 - abs(z) * 0.2, 0.05, 0.28, 0, 0.30, z, "#c79a62", "holz") for z in (-0.9, 0.35)])


@bau("sonnenschirm")
def _():
    m = zylinder(0.035, 2.5, 8, "#e9e2d0", "holz").bewege(0, 1.25, 0)
    for i in range(12):
        a, b = i / 12 * math.tau, (i + 1) / 12 * math.tau
        p = [(0, 2.55, 0), (math.cos(a) * 1.4, 2.1, math.sin(a) * 1.4), (math.cos(b) * 1.4, 2.1, math.sin(b) * 1.4), (0, 2.50, 0), (math.cos(a) * 1.4, 2.06, math.sin(a) * 1.4), (math.cos(b) * 1.4, 2.06, math.sin(b) * 1.4)]
        m.plus(form(p, [(0, 2, 1), (3, 4, 5), (1, 2, 5, 4)], "#e85b4a" if i % 2 else "#fbf6ea", "stoff"))
    return m


@bau("liege")
def _():
    m = q(0.65, 0.07, 1.3, 0, 0.34, 0.25, "#f7d765", "stoff", 0, 0.03)
    m.plus(q(0.65, 0.07, 0.75, 0, 0.34, -0.72, "#f7d765", "stoff", 0, 0.03).drehe(x=32, um=(0, 0.34, -0.38)))
    return m.plus(*[q(0.05, 0.34, 0.05, x, 0.17, z, "#efe8da", "holz") for x in (-0.28, 0.28) for z in (-0.6, 0.8)])


@bau("wachturm")
def _():
    m = Netz()
    for x in (-1.3, 1.3):
        for z in (-1.3, 1.3):
            m.plus(rohr([(x * 1.3, 0, z * 1.3), (x, 3.0, z), (x, 5.4, z)], 0.10, 7, "#c79a62", "holz"))
    m.plus(q(3.2, 0.15, 3.2, 0, 3.0, 0, "#d9b07a", "holz"), q(3.6, 0.14, 3.6, 0, 5.45, 0, "#d23b2e", "holz"))
    for s in (1, -1):
        m.plus(q(3.0, 0.8, 0.08, 0, 3.5, 1.45 * s, "#fbf6ea", "holz") if s < 0 else None, q(0.08, 0.8, 3.0, 1.45 * s, 3.5, 0, "#fbf6ea", "holz"))
    return m


@bau("schornstein")
def _():
    m = dreher([(1.5, 0), (1.4, 1.0), (0.95, 17), (1.1, 17.1), (1.1, 17.8), (0.85, 17.8), (0.8, 16)], 26, "#a65a44", "ziegel", 0, 38, False)
    return m.plus(*[ring(1.42 - 0.028 * y, 0.05, 26, 6, "#5c6974", "metall").bewege(0, y, 0) for y in (4, 8, 12, 15.5)])


@bau("tank_gross")
def _():
    m = zylinder(1.5, 5.0, 28, "#dcdcd6", "metall", 0, 0.4).drehe(x=90).bewege(0, 2.2, 0)
    m.plus(*[ring(1.52, 0.04, 28, 6, "#d98b2b", "metall").drehe(x=90).bewege(0, 2.2, z) for z in (-1.5, 1.5)], *[q(2.4, 1.1, 0.4, 0, 0.55, z, "#8d8a84", "beton") for z in (-1.5, 1.5)])
    return m.plus(rohr([(0, 3.6, 0), (0, 4.4, 0), (1.9, 4.4, 0), (1.9, 0, 0)], 0.12, 10, "#5c6974", "metall"))


@bau("maschine")
def _():
    m = q(2.2, 1.4, 1.4, 0, 0.7, 0, "#4f7d6b", "metall", 0, 0.06)
    m.plus(zylinder(0.55, 1.0, 20, "#e3b23c", "metall").drehe(z=90).bewege(0.2, 1.75, 0), q(0.7, 0.5, 0.05, -0.55, 1.0, 0.72, "#1c2a30", "glatt", 0.1))
    m.plus(*[kugel(0.05, c, "glatt", 2.2, 8, 6).bewege(-0.75 + i * 0.2, 0.62, 0.72) for i, c in enumerate(("#ff5a4a", "#ffd24a", "#6dff9a"))])
    return m.plus(*[ring(0.58, 0.04, 20, 6, "#5c6974", "metall").drehe(z=90).bewege(-0.2 + 0.4 * i, 1.75, 0) for i in range(3)])


@bau("reaktor")
def _():
    m = dreher([(2.6, 0), (2.6, 0.4), (2.0, 0.6), (2.0, 1.0)], 32, "#5c6974", "metall")
    m.plus(dreher([(1.15, 1.0), (1.25, 2.2), (1.25, 4.2), (1.15, 5.4)], 32, "#59e0ff", "glatt", 1.8))
    m.plus(dreher([(2.0, 5.4), (2.2, 5.7), (1.4, 6.4), (0, 6.5)], 32, "#5c6974", "metall"))
    m.plus(*[rohr([(math.cos(a) * 1.8, 0.8, math.sin(a) * 1.8), (math.cos(a) * 1.55, 3.2, math.sin(a) * 1.55), (math.cos(a) * 1.8, 5.6, math.sin(a) * 1.8)], 0.13, 8, "#3a444c", "metall") for a in np.arange(6) / 6 * math.tau])
    return m.plus(*[ring(1.35, 0.06, 32, 8, "#e3b23c", "metall").bewege(0, y, 0) for y in (1.8, 3.2, 4.6)])


@bau("serverschrank")
def _():
    m = q(0.8, 2.1, 0.9, 0, 1.05, 0, "#23282e", "metall", 0, 0.03)
    for i in range(9):
        m.plus(q(0.68, 0.16, 0.03, 0, 0.25 + i * 0.21, 0.45, "#39424a", "metall", 0, 0.01))
        m.plus(*[q(0.03, 0.03, 0.01, -0.26 + k * 0.07, 0.25 + i * 0.21, 0.47, "#59e0ff" if (i * 3 + k) % 4 else "#ff8a4a", "glatt", 2.6, 0.002) for k in range(4)])
    return m


@bau("leuchte")
def _():
    m = q(2.6, 0.10, 0.34, 0, -0.06, 0, "#39424a", "metall", 0, 0.02)
    m.plus(q(2.3, 0.05, 0.16, 0, -0.13, 0, "#e8f8ff", "glatt", 2.6, 0.01))
    return m.plus(*[q(0.05, 0.5, 0.05, x, 0.2, 0, "#23282e", "metall", 0, 0.01) for x in (-0.9, 0.9)])


@bau("schaltpult")
def _():
    m = q(2.4, 0.8, 0.75, 0, 0.4, 0, "#4b565f", "metall", 0, 0.03)
    m.plus(q(2.5, 0.06, 0.95, 0, 0.84, 0.05, "#2a3138", "metall", 0, 0.015))
    for i, c in enumerate(("#59e0ff", "#6dff9a", "#59e0ff")):
        x = -0.8 + i * 0.8
        m.plus(q(0.72, 0.5, 0.05, x, 1.25, -0.22, "#1a1f24", "glatt", 0, 0.015).drehe(x=0), q(0.64, 0.42, 0.01, x, 1.25, -0.19, "#0d2a38", "glatt", 0.35, 0.003))
        m.plus(*[q(0.06 + 0.42 * ((k * 7 + i * 3) % 5) / 5, 0.03, 0.01, x - 0.24 + 0.21 * ((k * 7 + i * 3) % 5) / 5, 1.40 - k * 0.075, -0.18, c, "glatt", 2.2, 0.002) for k in range(5)])
        m.plus(q(0.08, 0.2, 0.06, x, 0.95, -0.24, "#23282e", "metall", 0, 0.01))
    for i in range(14):
        m.plus(q(0.07, 0.03, 0.07, -0.95 + (i % 7) * 0.31, 0.89, 0.2 + (i // 7) * 0.14, ("#ffd24a", "#ff5a4a", "#dfe6ea")[i % 3], "glatt", 0.6, 0.008))
    return m


@bau("rohrwand")
def _():
    m = Netz()
    for y, r, c in ((0.5, 0.14, "#e08a3a"), (0.95, 0.10, "#8c98a2"), (1.3, 0.16, "#4f7d8b")):
        m.plus(rohr([(-2, y, 0.3), (2, y, 0.3)], r, 12, c, "metall"))
        m.plus(*[ring(r + 0.02, 0.03, 14, 6, "#39424a", "metall").drehe(y=90).bewege(x, y, 0.3) for x in (-1.2, 1.2)])
    m.plus(ring(0.24, 0.035, 18, 6, "#d8433a", "metall").bewege(0, 1.3, 0.62), rohr([(0, 1.3, 0.35), (0, 1.3, 0.62)], 0.03, 8, "#39424a", "metall"))
    return m


@bau("glastank")
def _():
    m = dreher([(0.85, 0), (0.85, 0.35), (0.7, 0.42)], 24, "#4b565f", "metall")
    m.plus(dreher([(0.62, 0.42), (0.64, 1.3), (0.62, 2.3)], 24, "#6dffb0", "glatt", 0.85), dreher([(0.7, 2.3), (0.85, 2.4), (0.8, 2.75), (0, 2.8)], 24, "#4b565f", "metall"))
    m.plus(*[rohr([(math.cos(a) * 0.72, 0.4, math.sin(a) * 0.72), (math.cos(a) * 0.72, 2.35, math.sin(a) * 0.72)], 0.05, 8, "#2a3138", "metall") for a in np.arange(4) / 4 * math.tau + 0.4])
    return m.plus(*[kugel(0.05 + 0.02 * (i % 3), "#d8ffe9", "glatt", 1.6, 8, 6).bewege(0.63 * math.cos(i * 2.1), 0.7 + i * 0.17, 0.63 * math.sin(i * 2.1)) for i in range(9)])


@bau("brunnen_krone")
def _():
    m = dreher([(3.2, 0), (3.2, 0.7), (3.0, 0.8), (2.8, 0.7), (2.75, 0.25), (0.6, 0.2), (0.5, 1.6), (1.5, 2.0), (1.55, 2.2), (0.3, 1.9), (0.25, 2.9), (0.6, 3.1), (0, 3.2)], 36, "#cfc8b8", "fels")
    m.plus(dreher([(2.78, 0.55), (0.55, 0.55)], 36, "#5fc0e0", "glatt", 0.25, 38, False))
    k = Netz()
    for i in range(6):
        a = i / 6 * math.tau
        k.plus(rohr([(math.cos(a) * 0.5, 3.25, math.sin(a) * 0.5), (math.cos(a) * 0.62, 3.9, math.sin(a) * 0.62)], [0.16, 0.03], 8, "#f0c24a", "metall"), kugel(0.09, "#f0c24a", "metall", 0, 10, 7).bewege(math.cos(a) * 0.62, 3.95, math.sin(a) * 0.62))
    return m.plus(k, ring(0.52, 0.12, 30, 8, "#f0c24a", "metall").bewege(0, 3.28, 0))


@bau("tor_bunker")
def _():
    m = Netz()
    for s in (1, -1):
        m.plus(q(0.6, 3.6, 0.9, 2.3 * s, 1.8, 0, "#6d7478", "beton"))
        for i in range(6):
            m.plus(q(0.62, 0.22, 0.92, 2.3 * s, 0.35 + i * 0.55, 0, "#e3b23c" if i % 2 else "#23282e", "metall"))
    return m.plus(q(5.2, 0.7, 0.9, 0, 3.75, 0, "#6d7478", "beton"), q(2.4, 0.2, 0.05, 0, 3.75, 0.47, "#ff8a4a", "glatt", 2.2))


@bau("kapsel_fahrzeug")
def _():
    m = dreher([(2.6, 0), (2.6, 0.08), (2.3, 0.16), (2.1, 0.12)], 40, "#3a444c", "metall")
    m.plus(ring(2.3, 0.05, 40, 6, "#59e0ff", "glatt", 2.4).bewege(0, 0.16, 0))
    return m.plus(*[q(0.35, 0.03, 0.9, 0, 0.14, 1.35, "#e3b23c", "metall").drehe(y=60 * i) for i in range(6)])


HAUS = ("wand_", "fenster_", "tuer_", "giebel_", "schaufenster", "tor_blech")

if __name__ == "__main__":
    wahl = argumente()
    t0 = time.time()
    fertig, masse = {}, {}
    for n, fn in M.items():
        if wahl and not any(n.startswith(w) for w in wahl):
            continue
        m = fn()
        weit = float(np.clip(np.ptp(m.v, axis=0).max() * 0.22, 0.15, 0.9))
        if n not in ("gras",):
            verschatten(m, 0.45 if n.startswith(HAUS) else weit, 0.34 if n.startswith(HAUS) else 0.75, None if n.startswith(("boden", "dach", "s_boden", "s_dach", "windfl", "steg")) else 0.0, 14)
        fertig[n] = m
        masse[n] = [[round(float(x), 3) for x in m.v.min(0)], [round(float(x), 3) for x in m.v.max(0)]]
    for n in list(fertig):
        if len(fertig[n].f) > 130:
            fertig[n + "__f"] = verringern(fertig[n], max(60, int(len(fertig[n].f) * (0.16 if n.startswith(("baum", "busch")) else 0.4))))
    for n, hc in (("baum_tanne", (9.0, "#3f7a48", 1)), ("baum_fichte", (12.0, "#356a4c", 2))):
        if n in fertig:
            fertig[n + "__f"] = tanne_fern(*hc)
    glb(ZIEL / ("welt.glb" if not wahl else "welt_probe.glb"), fertig)
    if not wahl:
        Path(ZIEL.parent.parent / "gemeinsam").mkdir(exist_ok=True)
        (ZIEL.parent.parent / "gemeinsam" / "masse.json").write_text(json.dumps(masse, separators=(",", ":")), encoding="utf8")
    print(len(fertig), "Teile", sum(len(m.f) for n, m in fertig.items() if not n.endswith('__f')), "Dreiecke", round(time.time() - t0, 1), "s")
