import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from figuren import *

NEU = {}
BLITZ = np.array([(-0.006, 0.044), (0.020, 0.044), (0.007, 0.010), (0.024, 0.010), (-0.014, -0.050), (0.000, -0.008), (-0.018, -0.008)])


def neu(fn):
    NEU[fn.__name__] = fn
    return fn


def blitz(k, c, g=2.4, dick=0.006):
    return platte([tuple(p) for p in BLITZ * k], dick, c, "glatt", g, 0.0015)


def splitter(h, r_, c, g=0.0, seiten=6):
    return dreher([(r_ * 0.55, 0), (r_, h * 0.24), (r_ * 0.78, h * 0.70), (0, h)], seiten, c, "glatt", g, 10)


def zickzack(a, e, n, breite, saat):
    z = np.random.default_rng(saat)
    a, e = np.array(a, float), np.array(e, float)
    q = np.array([-(e - a)[1], (e - a)[0]]) / np.linalg.norm(e - a)
    return [tuple(a + (e - a) * i / n + (q * breite * (1 if i % 2 else -1) * z.uniform(0.45, 1.0) if 0 < i < n else 0)) for i in range(n + 1)]


def risse(netz, linien, c, g=2.6, r_=0.0036, w=0.0, um=(0, 0), vor=0.0012):
    s = Schneider(netz)
    for l in linien:
        p = []
        for (x0, y0), (x1, y1) in zip(l, l[1:]):
            for t in (0.0, 0.34, 0.67):
                p.append((x0 + (x1 - x0) * t, y0 + (y1 - y0) * t))
        p.append(l[-1])
        q = []
        for x, y in p:
            o, d = s.tiefe(x, y, w, um)
            if o is not None and (not q or np.linalg.norm(o - q[-1]) < 0.06):
                q.append(o + d * vor)
        if len(q) > 3:
            n = len(q)
            s.dran(rohr(q, [r_ * (0.30 + 0.70 * math.sin(math.pi * min(i / (n - 1) * 0.9 + 0.12, 1.0))) for i in range(n)], 6, c, "glatt", g, 1.7))
    return s.fertig()


def schuppe_(b, h, c, dick=0.009, stoff="leder"):
    return platte([(-b * 0.5, 0), (b * 0.5, 0), (b * 0.5, -h * 0.55), (0, -h), (-b * 0.5, -h * 0.55)], dick, c, stoff, 0, 0)


def schuppenkleid(s, reihen, winkel, b, h, farben, um=(0, 0), saat=1, neigung=9, stoff="leder"):
    z = np.random.default_rng(saat)
    for j, y in enumerate(reihen):
        for i, w in enumerate(winkel(j)):
            o, d = s.tiefe(0.0, y, w, um)
            if o is None:
                continue
            c = farbe(farben[(i + j) % len(farben)]) * z.uniform(0.90, 1.10)
            s.dran(schuppe_(b, h, np.clip(c, 0, 1), stoff=stoff).drehe(x=-neigung).drehe(y=math.degrees(w)).bewege(*(o + d * 0.004)))
    return s


def schulterplatten(c0, c1, rand, lagen=3, zacken=3, zackenfarbe=None, gross=1.0):
    m = Netz()
    p = SCH + [0.022, 0.030, 0]
    for j in range(lagen):
        f = Feld(0.0074)
        a = p + [0.014 + j * 0.026, 0.026 - j * 0.036, 0]
        f.ball(a, ((0.116 - j * 0.010) * gross, 0.074, (0.116 - j * 0.008) * gross), c0 if j % 2 == 0 else c1, "metall")
        f.ball(a + [-0.014, -0.040, 0], ((0.112 - j * 0.010) * gross, 0.074, (0.112 - j * 0.008) * gross), c0, "metall", 0, 0.004, "-")
        m.plus(f.netz(700), ring((0.103 - j * 0.009) * gross, 0.0070, 28, 7, rand, "metall").skaliere(1, 1, 1.02).drehe(z=-24).bewege(*(a + [0.006, -0.016, 0])))
    for i in range(zacken):
        z = (i - (zacken - 1) / 2) * 0.056
        k = abs(i - (zacken - 1) / 2)
        m.plus(rohr([p + [0.030, 0.070, z], p + [0.058, 0.130 - k * 0.02, z * 1.25], p + [0.074, 0.205 - k * 0.05, z * 1.6]], [0.020, 0.014, 0.0008], 9, zackenfarbe or rand, "metall" if zackenfarbe is None else "glatt"))
    return m


def aufnaehen(ob, *stuecke):
    s = Schneider(ob)
    for m, x, y, w, vor in stuecke:
        p, r = s.tiefe(x, y, w)
        if p is not None:
            s.dran(m.drehe(y=math.degrees(w)).bewege(*(p + r * vor)))
    return s.fertig()


def kette_gewicht(m, punkte, knochen):
    P = np.array(punkte, float)
    l = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))])
    d = np.stack([np.linalg.norm(m.v - p, axis=1) for p in P])
    t = l[d.argmin(0)] / l[-1]
    m.j[:], m.w[:] = 0, 0
    m.j[:, 0], m.j[:, 1] = IDX["huefte"], IDX[knochen]
    m.w[:, 1] = np.clip(t - 0.12, 0, 1) * 0.55
    m.w[:, 0] = 1 - m.w[:, 1]
    return m


def finger(c, lang=0.030, t=1.15, r_=0.0085, stoff="glatt", glanz=0):
    d = np.array([0.72, -0.69, 0.05])
    d /= np.linalg.norm(d)
    v = np.array([0.0, 0.0, 1.0])
    q = np.cross(d, v)
    q /= np.linalg.norm(q)
    w = HAG + d * 0.012
    m = Netz()
    for i in range(4):
        z = 0.030 - i * 0.0195
        l = [0.034, 0.038, 0.035, 0.028][i]
        b = w + d * (0.072 if i in (1, 2) else 0.066) + v * z + d * l * 0.82 + q * l * 0.56
        e = b - d * l * 0.02 + q * l * 0.88
        m.plus(rohr([e - q * 0.010, e + q * lang * 0.45 + d * 0.001, e + q * lang - d * 0.006], [r_ * t, r_ * t * 0.75, 0.0006], 7, c, stoff, glanz))
    return paar(m, "hand")


def zehen(c, lang=0.050, stoff="glatt"):
    m = Netz()
    for i in range(3):
        x = 0.118 + (i - 1) * 0.026
        m.plus(rohr([(x, 0.040, 0.118), (x, 0.043, 0.142 + lang * 0.3), (x, 0.010, 0.142 + lang)], [0.015, 0.011, 0.001], 8, c, stoff))
    return paar(m, "zeh")


def tierauge(x, y, z, iris, w=16, r_=0.024, schlitz=False, glut=0.9):
    m = Netz()
    for s in (1, -1):
        k = kugel(r_, "#f6f4ee" if not schlitz else iris, "glatt", 0.05 if not schlitz else glut, 18, 12, 1.12, 0.55)
        k.plus(kugel(r_ * 0.72, iris, "glatt", glut, 16, 10, 1.1, 0.50).bewege(-0.001 * s, 0, r_ * 0.24))
        k.plus(kugel(r_ * 0.40, "#07080c", "glatt", 0, 14, 9, 2.0 if schlitz else 1.2, 0.5).skaliere(0.55 if schlitz else 1, 1, 1).bewege(-0.001 * s, 0, r_ * 0.42))
        k.plus(kugel(r_ * 0.17, "#ffffff", "glatt", 1.2, 8, 6).bewege(r_ * 0.22, r_ * 0.34, r_ * 0.52))
        m.plus(k.drehe(x=-4, y=w * s).bewege(x * s, y, z))
    return m


@neu
def donnerfuchs():
    c, w, d, blau, gelb, licht = "#e07a2c", "#fbf3e6", "#33211f", "#1f3f86", "#f7c531", "#5fe3ff"
    f = Feld(0.0050)
    f.ball((0, 1.700, -0.012), (0.110, 0.104, 0.116), c, "haar")
    f.ball((0, 1.650, 0.026), (0.094, 0.066, 0.082), c, "haar", k=0.045)
    for s in (1, -1):
        f.stab((0.062 * s, 1.640, 0.022), (0.146 * s, 1.655, -0.034), 0.048, 0.005, c, "haar", k=0.03)
        f.stab((0.060 * s, 1.625, 0.024), (0.156 * s, 1.608, -0.030), 0.044, 0.004, w, "haar", k=0.014)
        f.stab((0.050 * s, 1.608, 0.020), (0.128 * s, 1.560, -0.022), 0.040, 0.004, w, "haar", k=0.014)
        f.stab((0.030 * s, 1.598, 0.032), (0.080 * s, 1.535, 0.004), 0.034, 0.005, w, "haar", k=0.014)
    f.stab((0, 1.655, 0.070), (0, 1.634, 0.172), 0.046, 0.0225, c, "haar", k=0.035)
    f.stab((0, 1.622, 0.050), (0, 1.619, 0.158), 0.046, 0.0205, w, "haar", k=0.010)
    for s in (1, -1):
        f.stab((0.020 * s, 1.628, 0.080), (0.010 * s, 1.625, 0.164), 0.030, 0.0165, w, "haar", k=0.008)
        f.stab((0.0010 * s, 1.612, 0.176), (0.030 * s, 1.609, 0.126), 0.0028, 0.0030, w, "haar", 0, 0.002, "-")
        f.stab((0.030 * s, 1.609, 0.126), (0.052 * s, 1.622, 0.092), 0.0030, 0.0022, w, "haar", 0, 0.002, "-")
        f.stab((0.060 * s, 1.768, -0.018), (0.112 * s, 1.925, -0.042), 0.047, 0.005, c, "haar", k=0.022, flach=(1, 1, 0.56))
        f.stab((0.066 * s, 1.790, 0.014), (0.108 * s, 1.900, -0.016), 0.026, 0.003, d, "haar", 0, 0.008, "-")
        f.stab((0.068 * s, 1.785, -0.004), (0.107 * s, 1.895, -0.028), 0.023, 0.003, "#f2b9a0", "haar", k=0.002)
        f.stab((0.098 * s, 1.880, -0.036), (0.114 * s, 1.932, -0.044), 0.0175, 0.003, d, "haar", k=0.002)
        f.stab((0.018 * s, 1.706, 0.106), (0.074 * s, 1.728, 0.070), 0.0070, 0.0050, d, "haar", k=0.008)
        f.ball((0.052 * s, 1.748, 0.082), (0.020, 0.010, 0.012), w, "haar", k=0.008)
    for x, h, z in ((0, 1.838, 0.060), (0.026, 1.826, 0.050), (-0.028, 1.822, 0.046), (0.010, 1.846, 0.020), (-0.012, 1.842, 0.010)):
        f.stab((x * 0.5, 1.778, z * 0.4), (x * 1.4, h, z), 0.026, 0.003, c, "haar", k=0.012)
    f.amp = 0
    kopf_ = f.netz(9000)
    kopf_.plus(kugel(0.0150, "#15110f", "glatt", 0.05, 14, 9, 0.82, 0.85).bewege(0, 1.642, 0.190))
    kopf_.plus(tierauge(0.047, 1.690, 0.0885, "#2fb7ff", 21, 0.0225))
    kopf_.plus(blitz(0.62, licht, 2.6, 0.007).drehe(x=-38).bewege(0, 1.768, 0.0905))
    nacken = Feld(0.0068).stab((0, 1.40, -0.02), (0, 1.60, -0.008), 0.066, 0.064, c, "haar").ball((0, 1.425, 0.052), (0.080, 0.055, 0.046), w, "haar", k=0.03).ball((0, 1.475, 0.045), (0.062, 0.055, 0.044), w, "haar", k=0.03)
    for x, y in ((-0.040, 1.385), (0.0, 1.368), (0.040, 1.385), (-0.02, 1.405), (0.02, 1.405)):
        nacken.stab((x * 0.8, 1.430, 0.068), (x, y, 0.118), 0.024, 0.004, w, "haar", k=0.010)
    ob = oberteil(blau, weite=1.24, saum=0.895, aermel="lang", c2=gelb, armfarbe="#f1eee6", kragen="v", falten=0.0050)
    ob = reissverschluss(ob, 0.895, gelb, "#182f66", 1.31)
    ob = aufnaehen(ob, (blitz(1.0, licht, 2.4), 0.078, 1.315, 0.0, 0.004), (blitz(2.7, gelb, 0.5, 0.008), 0.0, 1.245, math.pi, 0.004), (ring(0.158, 0.0075, 40, 6, "#f1eee6", "stoff").drehe(x=90), 0.0, 1.245, math.pi, 0.002))
    P = [(0, 0.965, -0.085), (0.020, 0.905, -0.190), (0.060, 0.890, -0.320), (0.110, 0.960, -0.440), (0.140, 1.090, -0.515), (0.145, 1.230, -0.520), (0.125, 1.350, -0.470), (0.105, 1.430, -0.405)]
    R = [0.034, 0.052, 0.078, 0.098, 0.102, 0.088, 0.054, 0.006]
    q = Feld(0.0085)
    for i in range(len(P) - 1):
        q.stab(P[i], P[i + 1], R[i], R[i + 1], c if i < 4 else w, "haar", k=0.02 if i != 4 else 0.012)
    rg = np.random.default_rng(4)
    for i in range(34):
        t = rg.uniform(1.2, 6.4)
        j = int(t)
        a, e = np.array(P[j]), np.array(P[j + 1])
        p = a + (e - a) * (t - j)
        n = np.cross((e - a) / np.linalg.norm(e - a), rg.normal(size=3))
        n /= np.linalg.norm(n)
        r_ = R[j] + (R[j + 1] - R[j]) * (t - j)
        zug = (e - a) / np.linalg.norm(e - a)
        q.stab(p + n * r_ * 0.62, p + n * (r_ + 0.016) + zug * 0.070, 0.026, 0.004, c if t < 4.1 else w, "haar", k=0.012)
    schwanz = kette_gewicht(q.netz(4200), P, "umhang2")
    baender = Netz()
    for t in (0.10, 0.20):
        baender.plus(ring(0.0445, 0.0062, 22, 6, licht, "glatt", 2.2).drehe(z=46).bewege(*(HAG + (ELL - HAG) * t)))
    return [kopfteil(kopf_), wiegen(nacken.netz(2200), ("hals", "brust", "kopf")), ob, hose("#2b2f3b", weite=1.16, streifen=gelb, c2="#1c1f28"), schuhe("sneaker", gelb, blau, "#ffffff"),
        haende(d, "haar", 1.16), guertel("#1c1f28", gelb, 0.965, 0.034, 1.10), schwanz, paar(baender, "unterarm")]


@neu
def wolkenpilotin():
    haut_, le, dl, wo, me, licht, rot = "#eebd9b", "#8a5530", "#5a3620", "#f1e6cf", "#d8ac4c", "#6fdcff", "#c93a34"
    f = Feld(0.0062)
    f.ball((0, 1.692, -0.012), (0.1155, 0.1235, 0.1290), le, "leder")
    f.kasten((0, 1.520, 0), (0.3, 0.115, 0.3), 0.004, le, "leder", 0, 0.008, "-")
    f.ball((0, 1.648, 0.125), (0.092, 0.100, 0.082), le, "leder", 0, 0.010, "-")
    for s in (1, -1):
        f.stab((0.103 * s, 1.690, 0.004), (0.097 * s, 1.590, 0.018), 0.040, 0.026, le, "leder", k=0.012, flach=(0.42, 1, 1))
        f.stab((0.092 * s, 1.650, -0.050), (0.080 * s, 1.600, -0.080), 0.044, 0.030, le, "leder", k=0.02)
    m = f.netz(2600)
    m.plus(rohr([(0, 1.692 + math.sin(math.radians(a)) * 0.1240, -0.012 + math.cos(math.radians(a)) * 0.1295) for a in range(52, 206, 11)], 0.0042, 6, dl, "leder"))
    for s in (1, -1):
        m.plus(zylinder(0.024, 0.012, 16, me, "metall", 0, 0.004).drehe(z=90).bewege(0.119 * s, 1.668, 0.006))
        m.plus(rohr([(0.097 * s, 1.585, 0.020), (0.090 * s, 1.545, 0.030), (0.078 * s, 1.520, 0.034)], 0.0065, 6, dl, "leder", 0, 0.5))
    b = Netz()
    for s in (1, -1):
        b.plus(ring(0.0305, 0.0085, 26, 9, me, "metall").drehe(x=90).bewege(0.0365 * s, 0, 0))
        b.plus(ring(0.0345, 0.0065, 26, 7, dl, "leder").drehe(x=90).bewege(0.0365 * s, 0, -0.010))
        b.plus(kugel(0.0285, licht, "glatt", 0.55, 20, 11, 1, 0.42).bewege(0.0365 * s, 0, 0.000))
        b.plus(quader(0.030, 0.0045, 0.0030, "#ffffff", "glatt", 0.6, 0.001).drehe(z=38).bewege(0.031 * s, 0.009, 0.0130))
    b.plus(rohr([(-0.010, 0, 0.004), (0, 0.003, 0.007), (0.010, 0, 0.004)], 0.0052, 7, me, "metall"))
    m.plus(b.drehe(x=-27).bewege(0, 1.760, 0.1105))
    band = []
    for a in [30 + i * 15 for i in range(21)]:
        y = 1.758 - 0.034 * (0.5 - 0.5 * math.cos(math.radians(a)))
        k = math.sqrt(max(1 - ((y - 1.692) / 0.1235) ** 2, 0.05)) * 1.012
        band.append((math.sin(math.radians(a)) * 0.1155 * k, y, -0.012 + math.cos(math.radians(a)) * 0.1290 * k))
    m.plus(rohr(band, 0.0070, 6, dl, "leder", 0, 1.7))
    ha = haare("welle_lang", "#b5532a", "#e08a48")
    ha.f = ha.f[~(ha.v[ha.f][:, :, 1] > 1.655).all(1)]
    ob = oberteil(le, "leder", weite=1.17, saum=0.885, aermel="lang", c2=dl, frau=True, kragen="v", falten=0.0048)
    s = Schneider(ob)
    for x0, x1 in ((0.012, 0.040),):
        s.besatz([(1.300 - i * 0.045, x0, x1) for i in range(9)], dl, "leder", 0.006, 4)
    for x in (-1, 1):
        s.tasche(0.082 * x, 1.300, 0.066, 0.070, "#7d4b29", dl, stoff="leder", knopf=me)
        s.tasche(0.092 * x, 0.985, 0.078, 0.086, "#7d4b29", dl, stoff="leder", knopf=me)
    for i in range(6):
        s.knopf(0.026, 1.275 - i * 0.060, me, 0.0075, stoff="metall", vor=0.010)
    p, _ = s.tiefe(0.080, 1.372)
    fl = Netz()
    for x in (1, -1):
        for i in range(4):
            fl.plus(platte([(0, 0.006), (0.030 - i * 0.004, 0.012 - i * 0.004), (0.036 - i * 0.005, 0.004 - i * 0.004), (0, -0.003)], 0.004, me, "metall", 0.1, 0.001).skaliere(x, 1, 1).bewege(0.006 * x, 0.003 - i * 0.0055, 0))
    fl.plus(kugel(0.0095, licht, "glatt", 1.8, 12, 8, 1, 0.6))
    s.dran(fl.bewege(*(p + [0, 0, 0.005])))
    ob = s.fertig()
    kr = wiegen(ring(0.112, 0.030, 30, 11, wo, "haar").skaliere(1.12, 0.92, 0.96).drehe(x=13).bewege(0, 1.448, -0.006), ("brust", "schulter"))
    am = Netz()
    for t in (0.06,):
        am.plus(ring(0.049, 0.0135, 22, 8, wo, "haar").drehe(z=46).bewege(*(HAG + (ELL - HAG) * t)))
    gurt = Netz()
    for x in (1, -1):
        gurt.plus(rohr([(0.070 * x, 1.420, -0.118), (0.088 * x, 1.456, -0.045), (0.086 * x, 1.436, 0.062), (0.078 * x, 1.360, 0.128)], 0.0125, 6, dl, "leder", 0, 0.42))
    kleid = hose("#6a5a44", weite=1.24, frau=True, falten=0.0048, c2="#55472f")
    return [kopf(haut_, "#4b8f7a", "#c2696a", "#8a4020", True, wimpern=True, wange=1.04), kopfteil(m), ha, hals(haut_, True), ob, kr, paar(am, "unterarm"), schal(rot, "#a92e2a", True), wiegen(gurt, ("brust", "schulter")),
        haende(dl, "leder", 1.0, le), kleid, schuhe("hoch", "#4a2d1b", me, "#231710"), guertel(dl, me, 0.975, 0.046, 1.09, 2)]


@neu
def kristallwacht():
    st, st2, k1, k2, k3 = "#66718a", "#414a60", "#3fe6d2", "#7f7bff", "#ff6ad5"

    def buschel(n, h, weit, c=(k1, k2), g=0.75, dicke=0.022, s=1):
        rs = np.random.default_rng(s)
        m = Netz()
        for i in range(n):
            a = i / n * math.tau + rs.uniform(-0.3, 0.3)
            l = h * (1 if i == 0 else rs.uniform(0.45, 0.80))
            q = weit * (0 if i == 0 else rs.uniform(0.6, 1.0))
            m.plus(splitter(l, dicke * (1.15 if i == 0 else rs.uniform(0.65, 0.95)), c[i % len(c)], g).drehe(y=rs.uniform(0, 60)).drehe(x=math.cos(a) * q, z=-math.sin(a) * q).bewege(math.sin(a) * dicke * 0.9 * (i > 0), 0, math.cos(a) * dicke * 0.9 * (i > 0)))
        return m
    f = Feld(0.0062)
    f.kasten((0, 1.690, -0.012), (0.098, 0.098, 0.106), 0.040, st, "fels")
    f.kasten((0, 1.742, 0.052), (0.094, 0.030, 0.058), 0.012, st2, "fels", k=0.010, dreh=(12, 0, 0))
    f.kasten((0, 1.604, 0.046), (0.070, 0.040, 0.060), 0.016, st, "fels", k=0.016, dreh=(-10, 0, 0))
    for s in (1, -1):
        f.kasten((0.078 * s, 1.640, 0.038), (0.026, 0.062, 0.052), 0.012, st2, "fels", k=0.010, dreh=(0, 24 * s, 8 * s))
        f.kasten((0.0420 * s, 1.690, 0.108), (0.031, 0.0135, 0.024), 0.004, st, "fels", 0, 0.004, "-", (0, 10 * s, -9 * s))
    f.kasten((0, 1.660, 0.104), (0.012, 0.034, 0.016), 0.006, st, "fels", k=0.012)
    f.kasten((0, 1.612, 0.106), (0.034, 0.0045, 0.012), 0.002, st, "fels", 0, 0.003, "-")
    m = f.netz(3000)
    for s in (1, -1):
        m.plus(quader(0.050, 0.0165, 0.020, k1, "glatt", 3.4, 0.004).drehe(z=-9 * s).drehe(y=10 * s).bewege(0.042 * s, 1.690, 0.086))
        m.plus(splitter(0.090, 0.016, k2, 0.7).drehe(z=-62 * s).bewege(0.088 * s, 1.700, -0.010), splitter(0.060, 0.012, k1, 0.7).drehe(z=-86 * s).bewege(0.088 * s, 1.670, -0.030))
    for i, (z, h, w) in enumerate(((0.060, 0.090, 30), (0.028, 0.135, 14), (-0.014, 0.165, -4), (-0.056, 0.135, -24), (-0.092, 0.100, -48))):
        m.plus(splitter(h, 0.024, (k1, k2)[i % 2], 0.75).drehe(y=i * 20).drehe(x=w).bewege(0, 1.770 - abs(z + 0.01) * 0.25, z))
        for s in (1, -1):
            m.plus(splitter(h * 0.58, 0.016, (k2, k3)[i % 2], 0.75).drehe(z=-24 * s).drehe(x=w).bewege(0.034 * s, 1.762 - abs(z + 0.01) * 0.25, z))
    ob = oberteil(st2, "fels", weite=1.16, saum=0.90, aermel="lang", falten=0.0016, c2=st)
    vorn = [zickzack((0.006 * s, 1.262), (0.105 * s, 1.150), 5, 0.012, 3 + s) for s in (1, -1)] + [zickzack((0.0, 1.250), (0.012, 0.955), 9, 0.011, 7)] + [zickzack((0.040 * s, 1.118), (0.112 * s, 1.010), 5, 0.010, 11 + s) for s in (1, -1)]
    ob = risse(ob, vorn, k1)
    ob = risse(ob, [zickzack((0.0, 1.150), (0.085 * s, 1.010), 6, 0.012, 15 + s) for s in (1, -1)], k2, w=math.pi)
    ho = hose(st2, "fels", 1.14, falten=0.0016, c2=st)
    for s in (1, -1):
        ho = risse(ho, [zickzack((-0.010, 0.840), (0.020, 0.600), 7, 0.012, 21 + s), zickzack((0.012, 0.745), (0.050, 0.655), 4, 0.008, 25 + s)], k1 if s > 0 else k2, um=(0.102 * s, 0))
    f = Feld(0.0080)
    for s in (1, -1):
        f.kasten((0.078 * s, 1.335, 0.088), (0.076, 0.066, 0.042), 0.014, st, "fels", k=0.004, dreh=(-9, 17 * s, 5 * s))
        f.kasten((0.086 * s, 1.330, -0.098), (0.080, 0.092, 0.040), 0.014, st, "fels", k=0.004, dreh=(6, -15 * s, -5 * s))
    for i in range(3):
        for s in (1, -1):
            f.kasten((0.046 * s, 1.205 - i * 0.066, 0.094 - i * 0.004), (0.041, 0.027, 0.028), 0.009, st if i % 2 else dunkler(st, 0.86), "fels", k=0.003, dreh=(4, 14 * s, 0))
    brust = wiegen(f.netz(3000), ("brust", "bauch"), 0.03)
    kern = splitter(0.092, 0.034, k1, 2.6).drehe(x=0).bewege(0, 1.292, 0.128)
    kern.plus(ring(0.046, 0.0095, 6, 6, st2, "fels").drehe(x=90).skaliere(1, 1.25, 1).bewege(0, 1.338, 0.124))
    ruecken = Netz()
    for x, y, h, w, n, sa in ((0, 1.36, 0.36, -52, 6, 1), (0.095, 1.300, 0.27, -62, 5, 2), (-0.095, 1.300, 0.27, -62, 5, 3), (0.050, 1.195, 0.21, -78, 4, 4), (-0.050, 1.195, 0.21, -78, 4, 5)):
        ruecken.plus(buschel(n, h, 30, (k1, k2, k3), 0.75, 0.031, sa).drehe(x=w).drehe(z=-x * 190).bewege(x, y, -0.118))
    schulter = Feld(0.0078)
    p = SCH + [0.018, 0.020, 0]
    schulter.kasten(p + [0.010, 0.010, 0], (0.088, 0.056, 0.092), 0.022, st, "fels", dreh=(0, 0, -28))
    schulter.kasten(p + [0.036, -0.036, 0], (0.066, 0.040, 0.078), 0.016, st2, "fels", k=0.004, dreh=(0, 0, -34))
    schulter = schulter.netz(900)
    schulter.plus(buschel(6, 0.205, 34, (k1, k2, k3), 0.75, 0.027, 6).drehe(z=-26).bewege(*(p + [0.008, 0.046, -0.006])))
    arm = Feld(0.0078)
    a, b = ELL + (HAG - ELL) * 0.14, ELL + (HAG - ELL) * 0.90
    arm.stab(a, b, 0.060, 0.076, st, "fels")
    arm.stab(a + [0.010, 0.016, 0], b + [0.012, 0.018, 0], 0.040, 0.056, st2, "fels", k=0.004)
    arm = arm.netz(800)
    for i, t in enumerate((0.30, 0.52, 0.74)):
        q = ELL + (HAG - ELL) * t
        arm.plus(splitter(0.105 - i * 0.012, 0.019, (k1, k2, k3)[i], 0.75).drehe(x=(-14, 10, -8)[i]).drehe(z=-34).bewege(*(q + [0.030, 0.034, 0])))
    bein = Feld(0.0085)
    bein.stab(KNI + [0, -0.05, 0.010], KNO + [0, 0.05, 0.006], 0.072, 0.078, st, "fels")
    bein.kasten(KNI + [0, 0.012, 0.038], (0.052, 0.056, 0.034), 0.014, st2, "fels", k=0.004, dreh=(-8, 0, 0))
    bein = bein.netz(900)
    bein.plus(splitter(0.085, 0.018, k1, 0.75).drehe(x=52).bewege(*(KNI + [0, 0.020, 0.058])), splitter(0.060, 0.013, k2, 0.75).drehe(x=66, z=-20).bewege(*(KNI + [0.022, 0.004, 0.058])))
    ob_ = Feld(0.0095).stab(HUE + [0.016, -0.10, 0.010], KNI + [0.004, 0.115, 0.010], 0.092, 0.080, st, "fels").netz(500)
    return [kopfteil(m), hals(st2), ob, ho, brust, fest(kern, "brust"), fest(ruecken, "brust"), paar(schulter, "oberarm"), paar(arm, "unterarm"), paar(bein, "schienbein"), paar(ob_, "oberschenkel"),
        schuhe("stiefel", st, st2, st2), haende(st, "fels", 1.42, st2), guertel(st2, k1, 0.975, 0.060, 1.13, 0, 1.6)]


def feder(l, b, c, kiel, stoff="haar", glanz=0, fase=0.0020):
    q = platte([(0, 0.004), (b * 0.45, -l * 0.10), (b, -l * 0.48), (b * 0.80, -l * 0.78), (0, -l), (-b * 0.80, -l * 0.78), (-b, -l * 0.48), (-b * 0.45, -l * 0.10)], 0.0060, c, stoff, glanz, fase)
    return q.plus(rohr([(0, 0, 0.0035), (0, -l * 0.5, 0.0055), (0, -l * 0.92, 0.0035)], [0.0032, 0.0026, 0.0010], 5, kiel, stoff, glanz))


@neu
def nachtrabe():
    s0, s1, vio, go, le, licht = "#1c1b26", "#2a2838", "#5b3fa8", "#d3a950", "#24212e", "#b78bff"
    f = Feld(0.0052)
    f.ball((0, 1.698, -0.010), (0.106, 0.108, 0.122), s0, "haar")
    f.ball((0, 1.640, 0.014), (0.088, 0.066, 0.090), s0, "haar", k=0.045)
    for s in (1, -1):
        f.stab((0.014 * s, 1.722, 0.100), (0.088 * s, 1.748, 0.030), 0.0150, 0.0070, s1, "haar", k=0.014)
        for i in range(4):
            f.stab((0.074 * s, 1.655 - i * 0.022, 0.020 - i * 0.010), (0.122 * s, 1.625 - i * 0.030, -0.048 - i * 0.008), 0.026, 0.004, s1 if i % 2 else s0, "haar", k=0.008)
    m = f.netz(5200)
    f = Feld(0.0046)
    f.stab((0, 1.668, 0.090), (0, 1.660, 0.170), 0.0360, 0.0240, "#3a3946", "metall", flach=(0.92, 1, 1))
    f.stab((0, 1.660, 0.170), (0, 1.618, 0.252), 0.0240, 0.0030, "#3a3946", "metall", k=0.02, flach=(0.92, 1, 1))
    f.stab((0, 1.628, 0.080), (0, 1.622, 0.196), 0.0250, 0.0040, "#2b2a35", "metall", k=0.004)
    f.stab((-0.05, 1.640, 0.150), (0.05, 1.640, 0.150), 0.0022, 0.0022, s0, "metall", 0, 0.002, "-")
    m.plus(f.netz(1500))
    for s in (1, -1):
        m.plus(rohr([(0.034 * s, 1.690, 0.098), (0.027 * s, 1.690, 0.140), (0.014 * s, 1.678, 0.188), (0, 1.652, 0.232)], [0.0042, 0.0046, 0.0036, 0.0016], 7, go, "metall"))
        m.plus(kugel(0.0045, "#0b0a10", "glatt", 0, 8, 6).bewege(0.024 * s, 1.676, 0.135))
        o = zylinder(0.0265, 0.012, 24, "#0c0b12", "glatt", 0, 0.004).plus(ring(0.0265, 0.0058, 26, 8, go, "metall").bewege(0, 0.005, 0), kugel(0.0180, licht, "glatt", 3.2, 18, 11, 0.42).bewege(0, 0.006, 0), kugel(0.0062, "#ffffff", "glatt", 3.4, 10, 7, 0.6).bewege(0.004, 0.012, -0.004))
        m.plus(o.drehe(x=84).drehe(y=38 * s).bewege(0.055 * s, 1.695, 0.0905))
    for i, (w, l) in enumerate(((0, 0.23), (15, 0.21), (-15, 0.21), (30, 0.18), (-30, 0.18), (46, 0.145), (-46, 0.145))):
        m.plus(feder(l, 0.021, (s1, vio)[i % 2 == 0 and i > 0], go if i == 0 else licht if i > 4 else "#6d6a86", "haar").drehe(x=112).drehe(z=0).drehe(y=w * 0.9).bewege(math.sin(math.radians(w)) * 0.062, 1.785 - abs(w) * 0.0009, -0.012 + 0.020 * math.cos(math.radians(w))))
    kr = Netz()
    for j in range(4):
        n = [15, 17, 19, 21][j]
        for i in range(n):
            a = math.radians(42 + (276 * i / (n - 1)))
            rx, rz = 0.105 + j * 0.031, 0.098 + j * 0.022
            l = [0.115, 0.135, 0.155, 0.175][j] * (1 + 0.10 * math.sin(i * 2.7))
            q = feder(l, 0.023 + j * 0.002, (s0, s1, vio, s0)[(i * 3 + j) % 4] if j < 3 else (s0, s1)[i % 2], "#6d6a86", "haar")
            q.drehe(x=-52 + j * 9).drehe(y=math.degrees(a)).bewege(math.sin(a) * rx, 1.505 - j * 0.037, math.cos(a) * rz - 0.006)
            kr.plus(q)
    kr = wiegen(kr, ("brust", "schulter"), 0.03)
    schulter = Netz()
    p = SCH + [0.012, 0.030, 0]
    for j in range(3):
        for i in range(6):
            w = (i - 2.5) * 27
            q = feder(0.150 + j * 0.022, 0.025, (s1, vio, s0)[(i + j) % 3], "#6d6a86", "haar").drehe(x=-30 + j * 6).drehe(y=w).drehe(y=90)
            schulter.plus(q.bewege(*(p + [0.030 + j * 0.018 - abs(w) * 0.0003, 0.018 - j * 0.034, -math.sin(math.radians(w)) * 0.060])))
    umh = umhang(s0, "#3b2a72", 1.20, 0.225)
    sn = Schneider(umh)
    y0, x_ = 1.300, lambda y: 0.150 + (1.300 - y) * 0.135
    z = np.random.default_rng(6)
    for j in range(10):
        y = y0 - j * 0.103
        n = 7 + j // 2 + (j % 2)
        for i in range(n):
            u = (i + 0.5) / n * 2 - 1
            o, d = sn.tiefe(-u * x_(y), y, math.pi)
            if o is None:
                continue
            l = 0.205 + z.uniform(-0.012, 0.030) + (0.035 if j == 9 else 0)
            c = (vio if (i * 2 + j * 3) % 7 == 0 else s1 if (i + j) % 2 else s0)
            sn.dran(feder(l, 0.031 + j * 0.0008, c, "#6d6a86", "haar", 0, 0).drehe(x=-7, z=u * -7).drehe(y=180 - u * 34).bewege(*(o + d * (0.007 + 0.003 * (i % 2)))))
    umh = sn.fertig()
    ob = oberteil(le, "leder", weite=1.06, saum=0.850, aermel="lang", c2=go, kragen="v", falten=0.0030)
    s = Schneider(ob)
    s.besatz([(1.330 - i * 0.050, -0.030 - i * 0.002, 0.030 + i * 0.002) for i in range(9)], "#35313f", "leder", 0.007, 6)
    for i in range(6):
        s.saum([(-0.052, 1.285 - i * 0.056), (0, 1.268 - i * 0.056), (0.052, 1.285 - i * 0.056)], go, "metall", 0.0034)
    p_, _ = s.tiefe(0, 1.345)
    s.dran(platte([(0, 0.032), (0.022, 0), (0, -0.032), (-0.022, 0)], 0.014, licht, "glatt", 2.6, 0.004).bewege(*(p_ + [0, 0, 0.010])), platte([(0, 0.044), (0.031, 0), (0, -0.044), (-0.031, 0)], 0.010, go, "metall", 0, 0.004).bewege(*(p_ + [0, 0, 0.004])))
    ob = s.fertig()
    return [kopfteil(m), hals(s0), ob, panzer("#312e3d", go, "leder", brust=False, schulter=None, tasset=True), kr, paar_weich(schulter, ("oberarm", "schulter")), umh, hose(le, "leder", 1.03, c2="#35313f"), schuhe("hoch", le, go, "#15141b"), zehen("#c9c2d6", 0.048, "metall"),
        haende(le, "leder", 1.06, go), finger("#c9c2d6", 0.034, 1.06, 0.0080, "metall"), guertel("#35313f", go, 0.980, 0.050, 1.05, 1)]


@neu
def smaragddrache():
    g0, g1, ba, ho, go, rot, au = "#1f8f63", "#14603f", "#f0dfab", "#e9dcc0", "#e2b04a", "#b8322f", "#ffb52e"
    schuppe = lambda p, q: q * (0.66 if (math.sin(p[0] * 150 + (int(p[1] * 55) % 2) * math.pi) * 0.5 + math.sin(p[1] * 345)) < -0.55 else 1.06)
    f = Feld(0.0052)
    f.ball((0, 1.708, -0.018), (0.098, 0.092, 0.114), g0, "leder")
    f.stab((0, 1.678, 0.040), (0, 1.664, 0.168), 0.062, 0.043, g0, "leder", k=0.035, flach=(1.06, 0.80, 1))
    f.stab((0, 1.700, 0.090), (0, 1.690, 0.180), 0.020, 0.017, g0, "leder", k=0.02)
    f.stab((0, 1.622, 0.020), (0, 1.618, 0.160), 0.054, 0.032, ba, "leder", k=0.004, flach=(1.05, 0.62, 1))
    for s in (1, -1):
        f.ball((0.022 * s, 1.700, 0.186), (0.0165, 0.0135, 0.0170), g0, "leder", k=0.010)
        f.ball((0.026 * s, 1.703, 0.204), (0.0065, 0.0055, 0.0100), g1, "leder", 0, 0.003, "-")
        f.stab((0.022 * s, 1.744, 0.088), (0.088 * s, 1.772, 0.012), 0.0190, 0.0110, g1, "leder", k=0.012)
        f.stab((0.075 * s, 1.655, 0.030), (0.112 * s, 1.640, -0.040), 0.040, 0.018, g0, "leder", k=0.03)
        for i in range(3):
            f.stab((0.086 * s, 1.668 - i * 0.030, -0.010 - i * 0.004), (0.150 * s, 1.690 - i * 0.050, -0.080 + i * 0.006), 0.017, 0.002, ho, "glatt", k=0.006)
    m = f.netz(7600).faerbe(lambda p, q: schuppe(p, q) if q[1] > q[0] else q)
    for s in (1, -1):
        h = [(0.056 * s, 1.780, -0.030), (0.088 * s, 1.842, -0.088), (0.108 * s, 1.880, -0.170), (0.100 * s, 1.885, -0.255), (0.070 * s, 1.915, -0.325)]
        m.plus(rohr(h, [0.0270, 0.0240, 0.0190, 0.0130, 0.0010], 12, ho, "glatt"))
        for i in range(7):
            t = i / 7 * 2.6
            j = int(t)
            p = np.array(h[j]) + (np.array(h[j + 1]) - h[j]) * (t - j)
            r_ = 0.0278 - t * 0.0052
            m.plus(kugel(r_, dunkler(ho, 0.80), "glatt", 0, 12, 7, 0.34, 1.0).drehe(x=58 + t * 12).bewege(*p))
        for i in range(5):
            z = 0.100 + i * 0.0165
            m.plus(rohr([(0.047 * s - 0.0028 * i * s, 1.649, z), (0.048 * s - 0.0028 * i * s, 1.627 - (0.008 if i == 4 else 0), z + 0.002)], [0.0062, 0.0008], 6, "#fffaf0", "glatt"))
    m.plus(tierauge(0.0560, 1.7190, 0.0760, au, 40, 0.0225, True, 1.5))
    for i in range(7):
        w = math.radians(38 + i * 21)
        a = np.array([0, 1.700 + math.sin(w) * 0.094, -0.014 + math.cos(w) * 0.110])
        r_ = np.array([0, math.sin(w), math.cos(w)])
        h_ = 0.050 + 0.018 * math.sin(i / 6 * math.pi)
        m.plus(platte([(-0.024, 0), (0.024, 0), (-0.016, h_)], 0.012, rot, "leder", 0, 0.004).drehe(y=90).drehe(x=90 - math.degrees(w)).bewege(*(a - r_ * 0.008)))
    ob = oberteil(g1, "leder", weite=1.08, saum=0.900, aermel="lang", c2=go, falten=0.0008, armfarbe=g0)
    s = Schneider(ob)
    toene = (g0, "#279a6d", "#1a7a54")
    schuppenkleid(s, [1.418 - i * 0.031 for i in range(17)], lambda j: [math.pi + (i - 4 + 0.5 * (j % 2)) * 0.235 for i in range(9)], 0.043, 0.050, toene, saat=2)
    schuppenkleid(s, [1.372 - i * 0.031 for i in range(16)], lambda j: [v * (0.50 + i * 0.235 + 0.117 * (j % 2)) for v in (1, -1) for i in range(3)], 0.041, 0.050, toene, saat=3)
    for i in range(8):
        y = 1.400 - i * 0.058
        s.besatz([(y, -0.052 - 0.010 * math.sin(i / 7 * math.pi), 0.052 + 0.010 * math.sin(i / 7 * math.pi)), (y - 0.026, -0.060 - 0.010 * math.sin(i / 7 * math.pi), 0.060 + 0.010 * math.sin(i / 7 * math.pi)), (y - 0.054, -0.050 - 0.010 * math.sin(i / 7 * math.pi), 0.050 + 0.010 * math.sin(i / 7 * math.pi))], ba if i % 2 else dunkler(ba, 0.90), "leder", 0.011, 8)
    ob = s.fertig()
    nacken = Feld(0.0070).stab((0, 1.390, -0.030), (0, 1.625, -0.012), 0.076, 0.066, g0, "leder").stab((0, 1.400, 0.030), (0, 1.590, 0.040), 0.050, 0.044, ba, "leder", k=0.012).netz(1500).faerbe(lambda p, q: schuppe(p, q) if q[1] > q[0] else q)
    for i in range(5):
        nacken.plus(platte([(-0.024, 0), (0.024, 0), (-0.014, 0.058)], 0.012, rot, "leder", 0, 0.004).drehe(y=90).drehe(x=-88 + i * 4).bewege(0, 1.590 - i * 0.045, -0.072 - i * 0.012))
    P = [(0, 0.965, -0.070), (0.010, 0.860, -0.200), (0.035, 0.715, -0.320), (0.075, 0.560, -0.440), (0.120, 0.430, -0.580), (0.150, 0.360, -0.740), (0.140, 0.370, -0.900), (0.100, 0.440, -1.020)]
    R = [0.092, 0.086, 0.074, 0.062, 0.049, 0.036, 0.022, 0.003]
    q = Feld(0.0090)
    for i in range(len(P) - 1):
        q.stab(P[i], P[i + 1], R[i], R[i + 1], g0, "leder", k=0.02)
    schw = q.netz(2600)
    kette_ = np.array(P)
    for j in range(26):
        t = 0.12 + j * 0.232
        a = int(t)
        if a >= len(P) - 2:
            break
        m_ = kette_[a] + (kette_[a + 1] - kette_[a]) * (t - a)
        zug = kette_[a + 1] - kette_[a]
        zug = zug / np.linalg.norm(zug)
        r_ = R[a] + (R[a + 1] - R[a]) * (t - a)
        seite = np.cross(zug, [0, 1.0, 0])
        seite /= np.linalg.norm(seite)
        ober = np.cross(seite, zug)
        n = max(5, int(r_ * 100))
        for i in range(n):
            w = (i + 0.5 * (j % 2)) / n * math.tau
            aus = ober * math.cos(w) + seite * math.sin(w)
            q_ = schuppe_(0.052 * (0.45 + r_ * 6.5), 0.062 * (0.55 + r_ * 5), toene[(i + j) % 3], 0.008)
            basis = np.stack([np.cross(-zug, aus), -zug, aus], 1)
            q_.v = q_.v @ basis.T + m_ + aus * (r_ * 0.985)
            q_.n = q_.n @ basis.T
            schw.plus(q_)
    for i in range(11):
        t = 0.5 + i * 0.56
        j = int(t)
        a, e = np.array(P[j]), np.array(P[j + 1])
        p = a + (e - a) * (t - j)
        zug = (e - a) / np.linalg.norm(e - a)
        r_ = R[j] + (R[j + 1] - R[j]) * (t - j)
        hoch = np.array([0, 1.0, 0]) - zug * zug[1]
        hoch /= np.linalg.norm(hoch)
        w = math.degrees(math.atan2(hoch[2], hoch[1]))
        h_ = 0.066 - i * 0.0036
        schw.plus(platte([(0.026, 0), (-0.026, 0), (-0.030, h_)], 0.012, rot, "leder", 0, 0.004).drehe(y=90).drehe(x=w).bewege(*(p + hoch * (r_ - 0.010))))
    schw.plus(platte([(0, 0.075), (0.050, 0.0), (0.018, -0.030), (0, -0.080), (-0.018, -0.030), (-0.050, 0.0)], 0.014, rot, "leder", 0, 0.004).drehe(x=60).bewege(0.098, 0.448, -1.030))
    schw = kette_gewicht(schw, P, "umhang3")
    bein = hose(g1, "leder", 1.16, falten=0.0014, c2=g0)
    sb = Schneider(bein)
    for v in (1, -1):
        schuppenkleid(sb, [0.862 - i * 0.033 for i in range(9)], lambda j: [v * (1.30 + (i - 4 + 0.5 * (j % 2)) * 0.40) for i in range(9)], 0.040, 0.050, toene, (0.104 * v, 0.0), 5)
    bein = sb.fertig()
    schulter = schulterplatten("#2a8a62", "#1d6b4b", go, 3, 3, ho)
    kr = wiegen(ring(0.106, 0.0135, 34, 8, go, "metall").skaliere(1.16, 1, 1.04).drehe(x=13).bewege(0, 1.432, -0.002), ("brust", "schulter"))
    kern = platte([(math.cos(math.radians(60 * i)) * 0.030, math.sin(math.radians(60 * i)) * 0.036) for i in range(6)], 0.018, "#ff5a3a", "glatt", 2.6, 0.005).plus(platte([(math.cos(math.radians(60 * i)) * 0.042, math.sin(math.radians(60 * i)) * 0.049) for i in range(6)], 0.012, go, "metall", 0, 0.004).bewege(0, 0, -0.004))
    schurz = Netz()
    for z, w in ((0.108, 0), (-0.112, 180)):
        q = platte([(-0.056, 0.02), (0.056, 0.02), (0.062, -0.20), (0, -0.275), (-0.062, -0.20)], 0.010, rot, "stoff", 0, 0.004).plus(platte([(-0.008, 0.0), (0.008, 0.0), (0.010, -0.21), (0, -0.235), (-0.010, -0.21)], 0.014, go, "metall", 0, 0.003))
        schurz.plus(q.drehe(x=-7).drehe(y=w).bewege(0, 0.955, z))
    return [kopfteil(m), wiegen(nacken, ("hals", "brust", "kopf")), ob, kr, fest(kern.drehe(x=-8).bewege(0, 1.420, 0.112), "brust"), panzer("#23704f", go, "metall", brust=False, schulter=None, tasset=False, beine_=True), paar(schulter, "oberarm"), bein, schuhe("stiefel", g1, go, "#1a2a22"), zehen(ho, 0.058),
        haende(g0, "leder", 1.24, go), finger(ho, 0.040, 1.24, 0.0092), guertel("#4a2a1c", go, 0.975, 0.055, 1.12), wiegen(schurz, ("huefte", "oberschenkel"), 0.08), schw]


@neu
def sturmkaiser():
    s0, s1, go, li, tief = "#2c3145", "#3b425c", "#e6b34c", "#72ecff", "#24348a"
    f = Feld(0.0058)
    f.ball((0, 1.682, -0.006), (0.120, 0.136, 0.134), s0, "metall")
    f.ball((0, 1.606, 0.030), (0.092, 0.074, 0.096), s0, "metall", k=0.04)
    f.kasten((0, 1.660, 0.140), (0.070, 0.090, 0.030), 0.014, s0, "metall", 0, 0.006, "-")
    f.stab((0, 1.40, 0), (0, 1.545, 0), 0.080, 0.080, s0, "metall", 0, 0.010, "-")
    m = f.netz(2600)
    f = Feld(0.0050)
    f.ball((0, 1.660, 0.020), (0.092, 0.108, 0.104), go, "metall")
    f.kasten((0, 1.66, -0.118), (0.3, 0.3, 0.150), 0.004, go, "metall", 0, 0.006, "-")
    f.stab((0, 1.722, 0.120), (0, 1.628, 0.140), 0.007, 0.013, go, "metall", k=0.014)
    for s in (1, -1):
        f.stab((0.012 * s, 1.708, 0.121), (0.074 * s, 1.734, 0.084), 0.0125, 0.0065, go, "metall", k=0.010)
        f.stab((0.020 * s, 1.684, 0.128), (0.060 * s, 1.694, 0.104), 0.0130, 0.0095, go, "metall", 0, 0.004, "-")
        f.stab((0.030 * s, 1.640, 0.118), (0.070 * s, 1.600, 0.070), 0.0110, 0.0060, go, "metall", k=0.014)
        f.stab((0.007 * s, 1.594, 0.122), (0.032 * s, 1.588, 0.108), 0.0032, 0.0022, go, "metall", 0, 0.003, "-")
    f.ball((0, 1.558, 0.084), (0.024, 0.026, 0.022), go, "metall", k=0.02)
    m.plus(f.netz(2600))
    for s in (1, -1):
        m.plus(rohr([(0.018 * s, 1.684, 0.1160), (0.040 * s, 1.690, 0.1090), (0.063 * s, 1.697, 0.0920)], [0.0105, 0.0100, 0.0040], 8, li, "glatt", 4.2))
        m.plus(rohr([(0.034 * s, 1.672, 0.1125), (0.043 * s, 1.645, 0.1055), (0.036 * s, 1.628, 0.1080), (0.047 * s, 1.600, 0.0900)], [0.0032, 0.0028, 0.0026, 0.0008], 6, li, "glatt", 3.4))
        m.plus(platte([(-0.018, 0), (0.020, 0), (0.034, 0.085), (0.010, 0.050)], 0.012, go, "metall", 0, 0.004).skaliere(s, 1, 1).drehe(y=70 * s).drehe(z=-22 * s).bewege(0.118 * s, 1.690, -0.016))
    kr = Netz()
    n = 60
    hoehe = lambda a: 0.036 + 0.150 * max(0.0, 1 - abs(((a / math.tau * 9) % 1) - 0.5) * 3.1) * (0.62 + 0.38 * max(math.cos(a - math.pi / 2), -0.2))
    r1, r2 = [], []
    for i in range(n * 3):
        a = i / (n * 3) * math.tau
        h = hoehe(a)
        r1.append((math.cos(a) * 0.119, 0, math.sin(a) * 0.129))
        r2.append((math.cos(a) * (0.121 + h * 0.20), h, math.sin(a) * (0.131 + h * 0.20)))
    i1, i2 = [(x * 0.955, y, z * 0.955) for x, y, z in r1], [(x * 0.965, y, z * 0.965) for x, y, z in r2]
    kr.plus(haut([i1, r1, r2, i2, i1], go, "metall", 0, 30, False), ring(0.1215, 0.0075, 44, 8, go, "metall").skaliere(1, 1.2, 1.08).bewege(0, 0.004, 0))
    for i in range(9):
        a = (i + 0.5) / 9 * math.tau
        h = hoehe(a)
        x, z = math.cos(a), math.sin(a)
        kr.plus(kugel(0.0105, li, "glatt", 2.8, 10, 7, 1.5).bewege(x * 0.129, 0.034, z * 0.139))
        kr.plus(splitter(0.050 + 0.018 * max(z, 0), 0.0095, li, 2.6).drehe(y=i * 23).drehe(z=-x * 10, x=z * 10).bewege(x * (0.130 + h * 0.2), h + 0.016, z * (0.140 + h * 0.2)))
    m.plus(kr.drehe(x=-7).bewege(0, 1.742, -0.010))
    ob = oberteil(s1, "metall", weite=1.02, saum=0.880, aermel="lang", c2=go, falten=0.0008)
    bein = hose(s1, "metall", 1.00, falten=0.0008)
    for s in (1, -1):
        bein = risse(bein, [zickzack((-0.006, 0.850), (0.014, 0.600), 7, 0.012, 31 + s), zickzack((0.006, 0.760), (0.044, 0.680), 4, 0.008, 35 + s)], li, 2.8, um=(0.100 * s, 0))
    schulter = schulterplatten(s0, s1, go)
    p = SCH + [0.022, 0.030, 0]
    schulter.plus(kugel(0.021, li, "glatt", 2.8, 14, 9, 1, 1).bewege(*(p + [0.046, 0.030, 0.098])), ring(0.024, 0.0055, 20, 6, go, "metall").drehe(x=90).bewege(*(p + [0.046, 0.030, 0.104])))
    umh = umhang(tief, "#0d1024", 1.27, 0.250, 0)
    umh.faerbe(lambda p, q: farbe(go) if q[2] > 0.30 and p[1] < 0.235 else q)
    blitze = [zickzack((0.0, 1.300), (0.030, 0.270), 13, 0.024, 41), zickzack((0.075, 1.260), (0.200, 0.330), 12, 0.022, 43), zickzack((-0.075, 1.260), (-0.205, 0.330), 12, 0.022, 45)]
    aeste = [zickzack(blitze[0][5], (0.115, 0.700), 5, 0.014, 47), zickzack(blitze[0][8], (-0.095, 0.450), 5, 0.014, 49), zickzack(blitze[1][6], (0.235, 0.620), 4, 0.012, 51), zickzack(blitze[2][6], (-0.120, 0.560), 4, 0.012, 53)]
    umh = risse(umh, blitze, li, 2.6, 0.0056, math.pi)
    umh = risse(umh, aeste, li, 2.4, 0.0038, math.pi)
    kragen = Netz()
    for i in range(9):
        w = 100 + i * 20
        a = math.radians(w)
        h = 0.155 + 0.060 * math.sin(i / 8 * math.pi)
        q = platte([(-0.030, -0.02), (0.030, -0.02), (0.036, h * 0.55), (0, h), (-0.036, h * 0.55)], 0.009, s0 if i % 2 else tief, "metall", 0, 0.003).plus(rohr([(-0.034, h * 0.50, 0.004), (0, h * 0.97, 0.004), (0.034, h * 0.50, 0.004)], 0.0042, 6, go, "metall"))
        kragen.plus(q.drehe(x=20).drehe(y=w).bewege(math.sin(a) * 0.128, 1.440, math.cos(a) * 0.112 - 0.012))
    schweb = Netz()
    for s in (1, -1):
        for i, (x, y, z, h) in enumerate(((0.235, 1.640, -0.150, 0.135), (0.300, 1.500, -0.190, 0.105), (0.180, 1.775, -0.170, 0.095))):
            schweb.plus(splitter(h, 0.021, (li, go)[i == 1], 2.0 if i != 1 else 0.1).drehe(z=-14 * s, x=-8).bewege(x * s, y, z))
    pz = panzer(s0, go, "metall", schulter=None, kern=li, tasset=True)
    pz = risse(pz, [zickzack((0.040 * s, 1.300), (0.128 * s, 1.215), 5, 0.010, 61 + s) for s in (1, -1)] + [zickzack((0.030 * s, 1.165), (0.085 * s, 1.050), 5, 0.010, 65 + s) for s in (1, -1)], li, 2.8, 0.0034)
    emblem = blitz(1.25, li, 3.0, 0.012).bewege(0, 1.215, 0.133)
    return [kopfteil(m), hals(s0), ob, bein, pz, fest(emblem, "brust"), paar(schulter, "oberarm"), umh, fest(kragen, "brust"), fest(schweb, "brust"), schuhe("hoch", s0, go, "#0f1016"), haende(s1, "metall", 1.14, go), finger(go, 0.026, 1.14, 0.0090, "metall"), handlicht(li), guertel(s0, go, 0.980, 0.058, 1.04, 0, 0.2)]


if __name__ == "__main__":
    for n in argumente() or list(NEU):
        t = time.time()
        fertigen(n, NEU[n]())
        print(n, round(time.time() - t, 1), "s", flush=True)
