import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from formen import *
from figurteile import *

LEUTE = ROH / "leute"
FAHL = "#a7a699"


def gesicht(haut, schaedel):
    f = Feld(0.0058)
    f.ball((0, 1.695, -0.012), (0.094, 0.108, 0.112), haut, "haut")
    f.ball((0, 1.640, 0.040), (0.068, 0.060, 0.056), haut, "haut", k=0.035)
    f.ball((0, 1.575, 0.052), (0.046, 0.040, 0.042), haut, "haut", k=0.035)
    f.stab((0, 1.66, 0.094), (0, 1.630, 0.103), 0.010, 0.013, haut, "haut", k=0.018)
    for s in (1, -1):
        f.stab((0.050 * s, 1.655, 0.074), (0.082 * s, 1.660, 0.020), 0.014, 0.012, haut, "haut", k=0.022)
        f.ball((0.096 * s, 1.655, -0.005), (0.010, 0.028, 0.018), haut, "haut", k=0.008)
    schaedel(f)
    return f


def zahnreihe(y, z, breit, n, laenge, oben, c="#cfc6a4"):
    m = Netz()
    for i in range(n):
        t = (i - (n - 1) / 2) / ((n - 1) / 2)
        x = t * breit
        l = laenge * (1.0 - 0.35 * abs(t) + 0.25 * math.sin(i * 2.3))
        m.plus(dreher([(0, 0), (0.0052, 0.001), (0.0044, l * 0.6), (0.0012, l)], 7, c, "glatt").drehe(x=180 if oben else 0).bewege(x, y, z - (abs(t) ** 2) * 0.020))
    return m


def mundloch(f, y=1.588, b=0.040, h=0.044, z=0.094):
    f.ball((0, y, z), (b, h, 0.050), "#1a0d0d", "glatt", 0, 0.010, "-")


def hautschatten(m, dunkel="#4b4744", augen=1.676, stark=0.75):
    d = farbe(dunkel)
    for s in (1, -1):
        r = np.linalg.norm((m.v - np.array([0.036 * s, augen, 0.092])) / np.array([0.034, 0.030, 0.05]), axis=1)
        w = np.clip(1.25 - r, 0, 1)[:, None] * stark
        m.c = m.c * (1 - w) + d * w
    r = np.linalg.norm((m.v - np.array([0, 1.588, 0.090])) / np.array([0.058, 0.062, 0.06]), axis=1)
    w = np.clip(1.15 - r, 0, 1)[:, None] * stark
    m.c = m.c * (1 - w) + farbe("#3a1f1f") * w
    ad = np.clip(np.sin(m.v[:, 0] * 95 + np.sin(m.v[:, 1] * 60) * 2.2) * np.sin(m.v[:, 1] * 41 + m.v[:, 2] * 70) - 0.72, 0, 1)[:, None] * 1.6
    m.c = m.c * (1 - ad) + farbe("#5b5f6b") * ad
    return m


def schuerze_(oben, unten, y0, y1, z0, z1, c, stoff, rund=2.6):
    p, f = [], []
    nx, ny = 18, 16
    for j in range(ny + 1):
        t = j / ny
        b = oben + (unten - oben) * t ** 0.8
        for i in range(nx + 1):
            s = -1 + 2 * i / nx
            x = s * b
            fa = 0.010 * t * math.sin(s * 9 + t * 2)
            p.append((x, y0 + (y1 - y0) * t + 0.012 * t * math.sin(s * 7), z0 + (z1 - z0) * t - rund * x * x + fa))
    for j in range(ny):
        for i in range(nx):
            a = j * (nx + 1) + i
            f.append((a, a + nx + 1, a + nx + 2, a + 1))
    m = form(p, f, c, stoff, 0, 0, 1, 70)
    if m.n[:, 2].mean() < 0:
        m.f, m.n = m.f[:, ::-1], -m.n
    r = m.kopie()
    r.f, r.n = r.f[:, ::-1], -r.n
    r.v = r.v - m.n * 0.006
    return m.plus(r)


def klauen(c, l=0.055):
    m = Netz()
    for i in range(4):
        z = 0.034 - i * 0.0195
        m.plus(rohr([(0.603, 0.962, z), (0.593, 0.938, z), (0.590, 0.938 - l * 0.6, z * 1.1), (0.578, 0.938 - l * 1.25, z * 1.25)], [0.0092, 0.0088, 0.0058, 0.0012], 8, c, "haut"))
    return m


def nasse_haare(c, laenge, vorne, n=74, saat=3):
    rng = np.random.default_rng(saat)
    m = Netz()
    f = Feld(0.008)
    f.ball((0, 1.722, -0.024), (0.101, 0.094, 0.116), c, "haar")
    f.ball((0, 1.690, 0.085), (0.072, 0.072, 0.060), c, "haar", 0, 0.015, "-")
    m.plus(f.netz(900))
    for i in range(n):
        a = rng.uniform(0, math.tau)
        if math.sin(a) > 0.72 and rng.random() > vorne:
            continue
        x, z = math.cos(a), math.sin(a)
        l = laenge * rng.uniform(0.65, 1.15)
        r = rng.uniform(0.006, 0.0125)
        u = 1.70 - l
        w = rng.uniform(-0.012, 0.012)
        pf = [(x * 0.020, 1.812, z * 0.030 - 0.02), (x * 0.078, 1.778, z * 0.090 - 0.015), (x * 0.104, 1.700, z * 0.122 - 0.012), (x * 0.108 + w, 1.700 - l * 0.4, z * 0.124 - 0.010), (x * 0.112 + w * 2, 1.70 - l * 0.75, z * 0.126), (x * 0.106 + w * 2.4, u, z * 0.122)]
        m.plus(rohr(pf, [r * 0.8, r, r, r * 0.9, r * 0.6, 0.0012], 5, c, "haar", 0, 0.55))
    return m


def nachtschwester():
    h = "#9c9d92"

    def form_(f):
        for s in (1, -1):
            f.ball((0.036 * s, 1.676, 0.106), (0.026, 0.020, 0.030), h, "haut", 0, 0.014, "-")
            f.stab((0.014 * s, 1.700, 0.104), (0.062 * s, 1.704, 0.080), 0.010, 0.009, h, "haut", k=0.016)
        mundloch(f, 1.583, 0.047, 0.060, 0.090)
    k_ = hautschatten(gesicht(h, form_).netz(5200), "#35302f")
    for s in (1, -1):
        k_.plus(kugel(0.0195, "#6f6f68", "haut", 0, 14, 9).bewege(0.036 * s, 1.676, 0.074))
    k_.plus(kugel(0.041, "#120607", "glatt", 0, 16, 11, 1.5, 0.8).bewege(0, 1.583, 0.050), zahnreihe(1.632, 0.092, 0.034, 9, 0.017, True), zahnreihe(1.541, 0.086, 0.027, 8, 0.015, False))
    haube = dreher([(0.070, 0), (0.092, 0.010), (0.098, 0.052), (0.080, 0.060), (0, 0.062)], 26, "#b9b8a6", "stoff").skaliere(1, 1, 0.92).bewege(0, 1.792, -0.030)
    kopf_ = kopfteil(k_.plus(haube, k(0.05, 0.030, 0.006, 0, 1.823, 0.058, "#6c2320", "stoff"), nasse_haare("#17120f", 0.30, 0.18, 84)))
    d = "#a3a597"
    kleid = oberteil(d, weite=1.06, saum=0.90, aermel="kurz", frau=True, kragen="v", c2="#c4c3b2", falten=0.006)
    r = rock(d, "stoff", 0.54, 1, 1.04)
    schuerze = schuerze_(0.105, 0.150, 1.02, 0.50, 0.142, 0.200, "#bdbcaa", "stoff", 3.2)
    fl = farbe("#5a3a30")
    for m in (kleid, r, schuerze):
        w = np.clip(np.sin(m.v[:, 0] * 21 + 1) * np.sin(m.v[:, 1] * 17) * 1.5 - 0.55, 0, 0.75)[:, None]
        m.c = m.c * (1 - w) + fl * w
    ha = haende(h, "haut", 0.88)
    return [kopf_, hals(h, True), arme(h, "haut", 0.72), ha, paar(klauen("#6b675d"), "hand"), kleid, r, wiegen(schuerze, ("huefte", "oberschenkel"), 0.06), beine(h, "haut", 0.80), schuhe("sneaker", "#8d8b7d", "#55544c", "#2f2e2a")]


def verbunden():
    h = "#a29b8c"

    def form_(f):
        pass
    f = Feld(0.007)
    f.ball((0, 1.695, -0.010), (0.096, 0.110, 0.114), "#a59d87", "stoff")
    f.ball((0, 1.600, 0.026), (0.068, 0.070, 0.074), "#a59d87", "stoff", k=0.05)
    k_ = f.netz(2400)
    rng = np.random.default_rng(4)
    for i in range(23):
        y = 1.556 + i * 0.0106
        t = (y - 1.695) / 0.112
        rx = 0.098 * math.sqrt(max(1 - t * t, 0.05)) if y > 1.66 else 0.064 + 0.030 * (y - 1.556) / 0.104
        rz = rx * (1.17 if y > 1.66 else 1.12)
        kipp = rng.uniform(-5, 5)
        b = ring(1.0, 0.115, 40, 6, ["#b8b19a", "#aaa28a", "#c1bba6"][i % 3], "stoff", 0, 360, 1.15).skaliere(rx, 0.082, rz)
        b.drehe(x=kipp, z=rng.uniform(-5, 5)).bewege(0, y, 0.004 + 0.006 * math.sin(i))
        k_.plus(b)
    k_.plus(rohr([(0.085, 1.60, -0.05), (0.11, 1.52, -0.08), (0.10, 1.42, -0.12), (0.12, 1.33, -0.13)], [0.014, 0.012, 0.012, 0.006], 6, "#b0a992", "stoff", 0, 0.35))
    for s in (1, -1):
        w = np.linalg.norm((k_.v - np.array([0.036 * s, 1.676, 0.112])) / np.array([0.030, 0.026, 0.05]), axis=1)
        q_ = np.clip(1.3 - w, 0, 0.9)[:, None]
        k_.c = k_.c * (1 - q_) + farbe("#2c1a16") * q_
    hemd = oberteil("#8fa3a0", weite=1.22, saum=0.72, aermel="kurz", kragen="v", c2="#7d908d", falten=0.007)
    a = arme(h, "haut", 0.80)
    b = Netz()
    for i in range(7):
        p = HAG + (ELL - HAG) * (0.10 + i * 0.09)
        b.plus(ring(0.037 + i * 0.0012, 0.0085, 20, 6, "#b3ac96" if i % 2 else "#a59d87", "stoff", 0, 360, 1.7).drehe(z=46 + (i % 3) * 5).bewege(*p))
    return [kopfteil(k_), hals(h), a, haende(h, "haut", 0.92), paar(b, "unterarm"), hemd, beine(h, "haut", 0.84), schuhe("sneaker", "#7e8a85", "#5f6a66", "#49504d")]


def chirurg():
    h = "#938d80"

    def form_(f):
        for s in (1, -1):
            f.ball((0.036 * s, 1.678, 0.108), (0.024, 0.017, 0.028), h, "haut", 0, 0.010, "-")
            f.stab((0.012 * s, 1.698, 0.106), (0.062 * s, 1.708, 0.080), 0.011, 0.009, h, "haut", k=0.014)
    k_ = hautschatten(gesicht(h, form_).netz(4200), "#2c2524")
    for s in (1, -1):
        k_.plus(kugel(0.0185, "#d8d2c0", "glatt", 0, 14, 9).bewege(0.036 * s, 1.678, 0.078), kugel(0.0052, "#0a0506", "glatt", 0, 10, 7).bewege(0.036 * s, 1.679, 0.0935))
    f = Feld(0.0062)
    f.ball((0, 1.610, 0.044), (0.080, 0.062, 0.096), "#8fa89b", "stoff")
    f.ball((0, 1.600, 0.020), (0.072, 0.056, 0.080), "#8fa89b", "stoff", 0, 0.004, "-")
    m_ = f.netz(1500)
    m_.v = m_.v
    k_.plus(m_, *[rohr([(0.074 * s, 1.632, 0.075), (0.100 * s, 1.655, 0.0), (0.075 * s, 1.67, -0.10)], 0.004, 5, "#8fa89b", "stoff") for s in (1, -1)])
    haube = Feld(0.0075)
    haube.ball((0, 1.745, -0.022), (0.108, 0.082, 0.124), "#5f7d70", "stoff")
    haube.kasten((0, 1.66, 0.0), (0.2, 0.052, 0.2), 0.01, k=0.005, art="-")
    k_.plus(haube.netz(900), ring(0.103, 0.008, 34, 6, DUNKEL, "leder", 0, 360, 1.8).skaliere(1, 1, 1.15).bewege(0, 1.728, -0.016), zylinder(0.034, 0.012, 22, STAHL, "metall").drehe(x=90).bewege(0, 1.738, 0.108), zylinder(0.027, 0.006, 20, "#e9f2f0", "glatt", 0.8, 0.001).drehe(x=90).bewege(0, 1.738, 0.116))
    kittel = oberteil("#64897a", weite=1.26, saum=0.62, aermel="lang", kragen="rund", c2="#587a6d", falten=0.006)
    sch = schuerze_(0.120, 0.185, 1.36, 0.58, 0.150, 0.205, "#53695f", "leder", 2.6)
    w = np.clip(np.sin(sch.v[:, 0] * 17 + 2) * np.sin(sch.v[:, 1] * 13) * 1.6 - 0.45, 0, 0.7)[:, None]
    sch.c = sch.c * (1 - w) + farbe("#43302a") * w
    return [kopfteil(k_), hals(h), haende("#a9b7ac", "leder", 1.0), kittel, wiegen(sch, ("brust", "bauch", "huefte"), 0.05), hose("#587a6d", weite=1.1, buendchen=False), schuhe("sneaker", "#7e8a85", "#4c5653", "#33383a")]


WESEN = {"nachtschwester": nachtschwester, "verbunden": verbunden, "chirurg": chirurg}

if __name__ == "__main__":
    for n, fn in WESEN.items():
        if not argumente() or n in argumente():
            fertigen(n, fn(), str(LEUTE))
