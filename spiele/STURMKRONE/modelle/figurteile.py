from basis import *

SCH = np.array([0.172, 1.405, -0.005])
ELL = np.array([0.366, 1.219, -0.012])
HAG = np.array([0.545, 1.050, 0.006])
HUE = np.array([0.092, 0.93, 0.0])
KNI = np.array([0.105, 0.515, 0.012])
KNO = np.array([0.112, 0.095, -0.018])

SKELETT = [
    ("huefte", None, (0, 0.96, 0)),
    ("bauch", "huefte", (0, 1.06, 0)),
    ("brust", "bauch", (0, 1.22, 0)),
    ("hals", "brust", (0, 1.475, -0.01)),
    ("kopf", "hals", (0, 1.555, 0.0)),
]
for _n, _s in (("L", 1), ("R", -1)):
    _m = np.array([_s, 1, 1])
    SKELETT += [
        ("schulter" + _n, "brust", (0.05 * _s, 1.42, 0)),
        ("oberarm" + _n, "schulter" + _n, tuple(SCH * _m)),
        ("unterarm" + _n, "oberarm" + _n, tuple(ELL * _m)),
        ("hand" + _n, "unterarm" + _n, tuple(HAG * _m)),
        ("oberschenkel" + _n, "huefte", tuple(HUE * _m)),
        ("schienbein" + _n, "oberschenkel" + _n, tuple(KNI * _m)),
        ("fuss" + _n, "schienbein" + _n, tuple(KNO * _m)),
        ("zeh" + _n, "fuss" + _n, (0.118 * _s, 0.03, 0.095)),
    ]
SKELETT += [
    ("umhang1", "brust", (0, 1.42, -0.13)),
    ("umhang2", "umhang1", (0, 1.10, -0.17)),
    ("umhang3", "umhang2", (0, 0.78, -0.21)),
]
IDX = {s[0]: i for i, s in enumerate(SKELETT)}

SEG = [
    ("huefte", (-0.06, 0.95, 0), (0.06, 0.95, 0), 0.10),
    ("bauch", (0, 1.06, 0), (0, 1.16, 0), 0.125),
    ("brust", (0, 1.25, 0), (0, 1.36, 0), 0.15),
    ("hals", (0, 1.475, -0.01), (0, 1.535, -0.005), 0.05),
    ("kopf", (0, 1.61, 0), (0, 1.75, 0), 0.10),
]
for _n, _s in (("L", 1), ("R", -1)):
    _m = np.array([_s, 1, 1])
    SEG += [
        ("schulter" + _n, (0.06 * _s, 1.41, 0), (0.13 * _s, 1.41, 0), 0.06),
        ("oberarm" + _n, SCH * _m, ELL * _m, 0.058),
        ("unterarm" + _n, ELL * _m, HAG * _m, 0.045),
        ("hand" + _n, HAG * _m, (HAG + [0.075, -0.075, 0.01]) * _m, 0.04),
        ("oberschenkel" + _n, HUE * _m, KNI * _m, 0.075),
        ("schienbein" + _n, KNI * _m, KNO * _m, 0.055),
        ("fuss" + _n, (0.112 * _s, 0.06, -0.03), (0.116 * _s, 0.04, 0.07), 0.045),
        ("zeh" + _n, (0.118 * _s, 0.03, 0.115), (0.118 * _s, 0.03, 0.15), 0.035),
    ]


def wiegen(m, nur=None, weich=0.02):
    d = np.zeros((len(m.v), len(SEG)))
    for i, (n, a, b, r) in enumerate(SEG):
        a, b = np.array(a, float), np.array(b, float)
        ab = b - a
        t = np.clip(((m.v - a) @ ab) / (ab @ ab), 0, 1)
        d[:, i] = np.linalg.norm(m.v - a - t[:, None] * ab, axis=1) - r
        if nur and not any(n.startswith(x) for x in nur):
            d[:, i] = 9
        if n[-1] == "L" and n not in ("huefte",):
            d[:, i] += np.maximum(-m.v[:, 0], 0) * 2
        if n[-1] == "R":
            d[:, i] += np.maximum(m.v[:, 0], 0) * 2
    w = np.exp(-(d - d.min(1, keepdims=True)) / weich)
    o = np.argsort(-w, axis=1)[:, :4]
    ww = np.take_along_axis(w, o, 1)
    ww[ww < 0.02] = 0
    m.j = np.array([IDX[s[0]] for s in SEG])[o]
    m.w = ww / ww.sum(1, keepdims=True)
    return m


def fest(m, knochen):
    return m.knochen(IDX[knochen])




def paar(m, knochen):
    a = fest(m.kopie(), knochen + "L")
    b = fest(m.spiegel(), knochen + "R")
    return Netz().plus(a, b)


def paar_weich(m, nur):
    return Netz().plus(wiegen(m.kopie(), nur), wiegen(m.spiegel(), nur))


KS = 1.13
KU = np.array([0, 1.53, 0.0])
AUGE = np.array([0.0316, 1.6705, 0.0700])


def kopfmass(m):
    m.v = (m.v - KU) * KS + KU + np.array([0, -0.030, 0.004])
    return m


def anpassen(m):
    v = m.v
    v[:, 0] *= 0.865
    v[:, 1] += 0.0075
    v[:, 2] = np.where(v[:, 2] > 0, v[:, 2] * 0.868, v[:, 2] * 0.93)
    return kopfmass(m)


def dunkler(c, f=0.7):
    return np.clip(farbe(c) * f, 0, 1)


def kopf(haut="#e8b48f", auge="#5b7f8f", lippe=None, brauen="#3b2a20", frau=False, breit=1.0, kinn=1.0, ohren=True, muede=0.0, nase=1.0, braue_winkel=0.0, wimpern=False, wange=1.0):
    h = farbe(haut)
    lippe = farbe(lippe) if lippe is not None else h * np.array([0.88, 0.70, 0.68])
    f = Feld(0.0046)
    b = breit
    w = 0.93 if frau else 1.0
    f.ball((0, 1.700, -0.012), (0.080, 0.094, 0.099), h, "haut")
    f.ball((0, 1.712, 0.036), (0.061 * b, 0.050, 0.049), h, "haut", k=0.035)
    f.ball((0, 1.652, 0.030), (0.063 * b, 0.066, 0.057), h, "haut", k=0.03)
    f.ball((0, 1.604, 0.036), (0.045 * b * w, 0.040, 0.046), h, "haut", k=0.03)
    for s in (1, -1):
        jx = 0.0415 * b * w * w
        f.stab((0.0530 * s * b * w, 1.640, -0.002), (jx * s, 1.604, 0.018), 0.0150, 0.0140, h, "haut", k=0.028)
        f.stab((jx * s, 1.604, 0.018), (0.012 * s * kinn, 1.572, 0.068), 0.0140, 0.0125, h, "haut", k=0.030)
        f.ball((0.0300 * s * b, 1.622, 0.043), (0.0215 * wange, 0.0260, 0.0225), h * [1.01, 0.975, 0.96], "haut", k=0.034)
        f.ball((0.0415 * s * b, 1.6525, 0.0535), (0.0205 * wange, 0.0125 * wange, 0.0185), h * [1.01, 0.945, 0.925], "haut", k=0.030)
        f.stab((0.011 * s, 1.6895, 0.0825), (0.050 * s, 1.6915, 0.0660), 0.0065 if frau else 0.0090, 0.0060 if frau else 0.0075, h, "haut", k=0.016)
    f.ball((0, 1.570, 0.0745), (0.0165 * kinn * w, 0.0125 * kinn, 0.0125), h * [1, 0.98, 0.97], "haut", k=0.018)
    f.ball((0, 1.607, 0.0735), (0.0205, 0.0165, 0.0125), h, "haut", k=0.022)
    for s in (1, -1):
        f.ball((0.0315 * s, 1.6720, 0.0920), (0.0205, 0.0128, 0.0185), h * [1, 0.95, 0.94], "haut", k=0.014, art="-")
    f.stab((0, 1.6840, 0.0820), (0, 1.6400, 0.0985 * (0.6 + nase * 0.4)), 0.0050, 0.0064 * nase, h, "haut", k=0.013)
    f.ball((0, 1.6330, 0.1015 * (0.7 + nase * 0.3)), (0.0086 * nase, 0.0078 * nase, 0.0092 * nase), h * [1, 0.97, 0.96], "haut", k=0.010)
    for s in (1, -1):
        f.ball((0.0092 * s * nase, 1.6300, 0.0925), (0.0056 * nase, 0.0056, 0.0082), h * [1, 0.96, 0.95], "haut", k=0.008)
        f.stab((0.0056 * s, 1.6215, 0.0975), (0.0064 * s, 1.6250, 0.0930), 0.0022, 0.0018, h, "haut", 0, 0.002, "-")
        f.stab((0.0022 * s, 1.6225, 0.0935), (0.0030 * s, 1.6130, 0.0905), 0.0022, 0.0022, h, "haut", k=0.004)
    ym = 1.6035
    f.stab((-0.0235, ym - 0.0008, 0.0890), (0.0235, ym - 0.0008, 0.0890), 0.0030, 0.0030, h, "haut", 0, 0.006, "-")
    m = f.netz(5000)
    r = Netz().plus(m)
    if ohren:
        f = Feld(0.0036)
        o = np.array([0.0815, 1.6560, -0.0120])
        f.ball(o, (0.0075, 0.0300, 0.0175), h * [1, 0.93, 0.91], "haut", dreh=(-8, 22, 0))
        f.ball(o + [0.001, -0.022, 0.006], (0.0060, 0.0100, 0.0085), h * [1, 0.93, 0.91], "haut", k=0.008)
        f.ball(o + [0.0068, 0.004, 0.0035], (0.0052, 0.0200, 0.0098), h, "haut", 0, 0.004, "-", (-8, 22, 0))
        f.stab(o + [0.0035, 0.012, 0.000], o + [0.0040, -0.010, -0.004], 0.0026, 0.0026, h * [1, 0.9, 0.88], "haut", k=0.004)
        f.ball(o + [0.0030, -0.003, 0.0120], (0.0040, 0.0055, 0.0040), h * [1, 0.92, 0.9], "haut", k=0.004)
        ohr = f.netz(520)
        r.plus(ohr, ohr.spiegel())
    f = Feld(0.0021)
    ob = 0.0036 if frau else 0.0025
    un = 0.0047 if frau else 0.0036
    for s in (1, -1):
        f.stab((0.0285 * s, ym + 0.0004, 0.0805), (0.0065 * s, ym + 0.0027, 0.0885), 0.0012, ob, lippe * 0.95, "haut", 0, 0.002)
        f.stab((0.0065 * s, ym + 0.0027, 0.0885), (0, ym + 0.0021, 0.0892), ob, ob, lippe * 0.95, "haut", 0, 0.002)
        f.stab((0.0262 * s, ym - 0.0016, 0.0810), (0.0085 * s, ym - 0.0052, 0.0872), 0.0012, un, lippe * 1.05, "haut", 0, 0.002)
        f.stab((0.0085 * s, ym - 0.0052, 0.0872), (0.0, ym - 0.0056, 0.0880), un, un, lippe * 1.05, "haut", 0, 0.002)
    f.stab((-0.0250, ym - 0.0012, 0.0915), (0.0250, ym - 0.0012, 0.0915), 0.0005, 0.0005, lippe * 0.4, "haut", 0, 0.0020, "-")
    r.plus(f.netz(900))
    rr = 0.0174 if frau else 0.0168
    prof = [0, 0.15, 0.27, 0.28, 0.40, 0.54, 0.58, 0.66, 0.9, 1.2, 1.6]
    far = [0.02, 0.02, 0.02, 1.0, 1.15, 0.8, 0.40, 2, 2, 2, 2]
    iris = farbe(auge)
    hd = h * [0.99, 0.93, 0.91]
    for s in (1, -1):
        c = AUGE * [s, 1, 1]
        k = dreher([(math.sin(q) * rr, math.cos(q) * rr) for q in prof], 24, "#ffffff", "glatt", 0, 80, False)

        def male(p, _):
            q = math.acos(max(-1, min(1, p[1] / rr)))
            x = far[min(range(len(prof)), key=lambda i: abs(prof[i] - q))]
            if x == 2:
                return np.array([0.93, 0.925, 0.92])
            return np.clip(iris * x, 0, 1) if x > 0.05 else np.array([0.02, 0.02, 0.025])
        k.faerbe(male).drehe(x=90).drehe(y=2.5 * s).bewege(*c)
        r.plus(k)
        r.plus(kugel(0.0020, "#ffffff", "glatt", 0.8, 8, 5).bewege(c[0] + 0.0038, c[1] + 0.0044, c[2] + rr - 0.0010))

        def lid(kipp, oeff, dicke, kante, neig):
            R = rr + dicke
            n = 6
            pr = [(math.sin(oeff * i / n) * R, math.cos(oeff * i / n) * R) for i in range(n + 1)]
            pr.append((math.sin(oeff + 0.03) * (rr + 0.0002), math.cos(oeff + 0.03) * (rr + 0.0002)))
            z = dreher(pr, 26, hd, "haut", 0, 70, False)
            if kante is not None:
                z.faerbe(lambda p, q: kante if math.acos(max(-1, min(1, p[1] / max(np.linalg.norm(p), 1e-6)))) > oeff - 0.03 else q)
            return z.drehe(x=kipp).drehe(z=neig * s).bewege(*c)
        wimper = farbe("#0e0a09") if wimpern else h * 0.36
        r.plus(lid(-14 + muede * 12, math.radians(84), 0.0015, wimper, -4))
        r.plus(lid(200, math.radians(80), 0.0003, h * [1, 0.955, 0.94], 3))
        if wimpern:
            for q in range(5):
                w0 = -0.2 + q * 0.27
                a = c + np.array([math.sin(w0) * rr * s, 0.0050 - abs(w0 - 0.2) * 0.0022, math.cos(w0) * rr + 0.0012])
                e = a + np.array([0.0030 * s * (0.4 + q * 0.3), 0.0042, 0.0030])
                r.plus(rohr([a, (a + e) / 2 + [0, -0.0004, 0.0008], e], [0.00075, 0.0006, 0.0002], 4, "#0e0a09", "haar"))
    if brauen is not None:
        f = Feld(0.0026)
        rg = np.random.default_rng(3)
        d = 0.0021 if frau else 0.0028
        for s in (1, -1):
            for q in range(11):
                u = q / 10
                x = 0.0125 + u * 0.0390
                y = 1.6938 + 0.0044 * math.sin(min(u * 1.35, 1.55)) - max(u - 0.65, 0) * 0.018 - braue_winkel * 0.0045 * (1 - u)
                z = 0.0948 - u * u * 0.0175
                l = 0.0085 * (1 - u * 0.35)
                f.stab((x * s, y - 0.0022 * (1 - u), z), ((x + l) * s, y + 0.0026 * (1 - u * 1.3), z - 0.0012 - u * 0.004), d * (1.1 - u * 0.4), d * 0.45, farbe(brauen) * rg.uniform(0.85, 1.15), "haar", 0, 0.0016)
        r.plus(f.netz(700))
    kopfmass(r)
    m = wiegen(r, ("kopf", "hals", "brust"), 0.02)
    hoch = m.v[:, 1] > 1.53
    m.j[hoch] = 0
    m.w[hoch] = 0
    m.j[hoch, 0] = IDX["kopf"]
    m.w[hoch, 0] = 1
    return m


def hals(haut="#e8b48f", frau=False):
    f = Feld(0.0070)
    q = 0.041 if frau else 0.049
    f.stab((0, 1.40, -0.022), (0, 1.590, -0.006), q * 1.12, q, haut, "haut")
    for s in (1, -1):
        f.stab((0.014 * s, 1.418, 0.032), (0.046 * s, 1.560, -0.012), 0.0085, 0.0100, haut, "haut", k=0.018)
        f.stab((0.018 * s, 1.415, 0.042), (0.125 * s, 1.428, 0.000), 0.0095, 0.0085, haut, "haut", k=0.020)
        f.stab((0.024 * s, 1.480, -0.034), (0.110 * s, 1.414, -0.020), 0.024, 0.026, haut, "haut", k=0.03)
    if not frau:
        f.ball((0, 1.500, 0.040), (0.0085, 0.012, 0.008), haut, "haut", k=0.012)
    f.ball((0, 1.345, 0.008), (0.125, 0.082, 0.076), haut, "haut", k=0.04)
    return wiegen(f.netz(1500), ("hals", "brust", "schulter"))


def haende(c="#e8b48f", stoff="haut", dick=1.0, manschette=None):
    f = Feld(0.0040)
    d = np.array([0.72, -0.69, 0.05])
    d /= np.linalg.norm(d)
    v = np.array([0.0, 0.0, 1.0])
    q = np.cross(d, v)
    q /= np.linalg.norm(q)
    w = HAG + d * 0.012
    t = dick
    c = farbe(c)
    f.stab(HAG - d * 0.045, w, 0.0215 * t, 0.0275 * t, c, stoff)
    f.stab(w + d * 0.018 + v * 0.016, w + d * 0.060 + v * 0.020, 0.020 * t, 0.021 * t, c, stoff, k=0.02)
    f.stab(w + d * 0.018 - v * 0.012, w + d * 0.060 - v * 0.020, 0.021 * t, 0.020 * t, c, stoff, k=0.025)
    for i in range(4):
        z = 0.030 - i * 0.0195
        l = [0.034, 0.038, 0.035, 0.028][i]
        a = w + d * (0.072 if i in (1, 2) else 0.066) + v * z
        b = a + d * l * 0.82 + q * l * 0.56
        e = b - d * l * 0.02 + q * l * 0.88
        r = 0.0100 * t if i < 3 else 0.0086 * t
        f.stab(a, b, r, r * 0.95, c, stoff, k=0.006)
        f.stab(b, e, r * 0.95, r * 0.82, c * [1, 0.96, 0.95], stoff, k=0.004)
    a = w + d * 0.018 + v * 0.030
    b = a + d * 0.028 + v * 0.024 + q * 0.014
    e = b + d * 0.026 - v * 0.002 + q * 0.018
    f.stab(a, b, 0.0145 * t, 0.0125 * t, c, stoff, k=0.012)
    f.stab(b, e, 0.0125 * t, 0.0095 * t, c * [1, 0.96, 0.95], stoff, k=0.005)
    f.ball(w + d * 0.030 + v * 0.026 + q * 0.012, (0.015 * t, 0.015 * t, 0.015 * t), c, stoff, k=0.014)
    if stoff == "haut":
        for i in range(4):
            z = 0.030 - i * 0.0195
            l = [0.034, 0.038, 0.035, 0.028][i]
            aa = w + d * ((0.072 if i in (1, 2) else 0.066) + l * 0.80) + v * z + q * l * 1.15
            f.ball(aa + d * 0.0062, (0.0050, 0.0062, 0.0050), np.clip(c * [1.06, 1.02, 1.02], 0, 1), stoff, k=0.001, dreh=(0, 0, 46))
    m = f.netz(1700)
    if manschette is not None:
        p = HAG - d * 0.03
        zz = zylinder(0.043 * t, 0.045, 16, manschette, "leder", 0, 0.008, 0.050 * t)
        zz.drehe(z=46).bewege(*p)
        m.plus(zz)
    r = Netz()
    for n, s in (("L", 1), ("R", -1)):
        k = m.kopie() if s > 0 else m.spiegel()
        r.plus(fest(k, "hand" + n))
    return r


def arme(c="#e8b48f", stoff="haut", dick=1.0, von=0.0):
    f = Feld(0.009)
    a = SCH + (ELL - SCH) * von
    f.stab(a, ELL, 0.045 * dick, 0.0335 * dick, c, stoff)
    if von < 0.3:
        f.ball(SCH + [0.004, 0.004, 0], (0.052 * dick,) * 3, c, stoff, k=0.03)
    f.ball(SCH + (ELL - SCH) * 0.50 + [0, 0.002, 0.012], (0.036 * dick, 0.036 * dick, 0.034 * dick), c, stoff, k=0.05)
    f.ball(SCH + (ELL - SCH) * 0.45 + [0, 0, -0.012], (0.034 * dick,) * 3, c, stoff, k=0.05)
    f.stab(ELL, ELL + (HAG - ELL) * 0.35, 0.0335 * dick, 0.0360 * dick, c, stoff, k=0.03)
    f.stab(ELL + (HAG - ELL) * 0.35, HAG, 0.0360 * dick, 0.0235 * dick, c, stoff, k=0.03)
    f.ball(ELL + [-0.004, -0.002, -0.022], (0.012,) * 3, c, stoff, k=0.02)
    return paar_weich(f.netz(1300), ("oberarm", "unterarm", "schulter"))


def _falten(f, amp):
    f.falten = amp
    return f


def _mitfalten(f, dreiecke, art="hemd"):
    amp = f.amp

    def q(p):
        x, y, z = p[..., 0], p[..., 1], p[..., 2]
        ax = np.abs(x)
        w1 = np.sin(y * 19 + ax * 13 + z * 8 + np.sin(x * 23 + y * 7) * 1.3)
        w2 = np.sin(y * 34 - ax * 27 + z * 19 + np.sin(y * 17 + z * 21) * 1.6)
        g1 = 1 - np.abs(w1) * 1.6
        g2 = 1 - np.abs(w2) * 1.6
        if art == "hose":
            tief = np.exp(-((y - 0.17) / 0.075) ** 2) * 1.9 + np.exp(-((y - 0.50) / 0.07) ** 2) * 0.55 + np.exp(-((y - 0.87) / 0.06) ** 2) * 0.7 + 0.22
            quer = 1 - np.abs(np.sin(y * 62 + np.sin(x * 40 + z * 33) * 1.2)) * 1.5
            return -(quer * 0.75 + g1 * 0.35) * tief
        bauch = np.exp(-((y - 1.02) / 0.10) ** 2) * 0.9
        achsel = np.exp(-(((ax - 0.17) / 0.06) ** 2 + ((y - 1.32) / 0.08) ** 2)) * 1.2
        ell = np.exp(-(((ax - 0.366) / 0.055) ** 2 + ((y - 1.219) / 0.06) ** 2)) * 1.7
        bund = np.exp(-(((ax - 0.50) / 0.05) ** 2 + ((y - 1.09) / 0.05) ** 2)) * 1.4
        st = 0.30 + bauch + achsel + ell + bund
        arm = np.clip((ax - 0.20) * 12, 0, 1)
        laengs = 1 - np.abs(np.sin((ax * 0.72 - y * 0.69) * 58 + np.sin(z * 40) * 0.9)) * 1.5
        return -((g1 * 0.6 + g2 * 0.4) * (1 - arm) + laengs * arm * 0.9) * st
    alt = f.teile
    f.teile = [(t[0], (lambda fn: (lambda p: fn(p) + amp * q(p)))(t[1])) + t[2:] if t[0] == "+" and amp else t for t in alt]
    m = f.netz(dreiecke)
    f.teile = alt
    return m


def oberteil(c="#f2f2f0", stoff="stoff", weite=1.0, saum=0.905, aermel="kurz", c2=None, kragen="rund", frau=False, armfarbe=None, muster=None, ebenen=(), falten=0.0035, glanz=0):
    f = Feld(0.0072)
    w = weite
    lo = max(w - 1, 0)
    br = 0.90 if frau else 1.0
    c = farbe(c)
    c2 = farbe(c2) if c2 is not None else c * 0.93
    af = c
    f.ball((0, 1.320, 0.000), ((0.158 + lo * 0.05) * br, 0.146, 0.104 + lo * 0.04), c, stoff, glanz)
    for s in (1, -1):
        f.stab((0.045 * s, 1.432, -0.018), (0.148 * br * s, 1.398, -0.006), 0.044, 0.053 + lo * 0.02, c, stoff, glanz, k=0.05)
        if not frau:
            f.ball((0.064 * s, 1.345, 0.050), (0.068, 0.052, 0.052 + lo * 0.02), c, stoff, glanz, k=0.035)
    if frau:
        f.ball((0, 1.300, 0.038), (0.108, 0.058, 0.066), c, stoff, glanz, k=0.05)
    um = 0.108 if frau else 0.120
    f.ball((0, 1.125, 0), (um + lo * 0.12, 0.17, 0.084 + lo * 0.09), c, stoff, glanz, k=0.08)
    ub = 0.142 if frau else 0.136
    f.stab((0, saum - 0.05, 0), (0, max(1.07, saum + 0.05), 0), ub + lo * 0.10, um + 0.004 + lo * 0.13, c, stoff, glanz, k=0.05, flach=(1, 1, 0.74))
    d = (ELL - SCH) / np.linalg.norm(ELL - SCH)
    e = (HAG - ELL) / np.linalg.norm(HAG - ELL)
    for s in (1, -1):
        m = np.array([s, 1, 1])
        if aermel == "kurz":
            f.stab(SCH * m, (SCH + d * 0.21) * m, 0.052 + lo * 0.045, 0.055 + lo * 0.095, af, stoff, glanz, k=0.035)
            f.ball((SCH + d * 0.450) * m, 0.265, af, stoff, 0, 0.005, "-")
        elif aermel == "lang":
            f.stab(SCH * m, ELL * m, 0.051 + lo * 0.045, 0.043 + lo * 0.065, af, stoff, glanz, k=0.035)
            f.stab(ELL * m, (HAG - e * 0.030) * m, 0.043 + lo * 0.065, 0.034 + lo * 0.055, af, stoff, glanz, k=0.03)
    f.kasten((0, saum - 0.2, 0), (0.4, 0.2, 0.4), 0.004, c, stoff, 0, 0.005, "-")
    if kragen == "rund":
        f.ball((0, 1.512, 0.014), (0.070, 0.082, 0.078), c, stoff, 0, 0.005, "-")
    elif kragen == "v":
        f.ball((0, 1.512, 0.006), (0.066, 0.078, 0.072), c, stoff, 0, 0.005, "-")
        f.stab((0, 1.46, 0.10), (0, 1.335, 0.135), 0.042, 0.003, c, stoff, 0, 0.004, "-")
    elif kragen == "traeger":
        f.ball((0, 1.51, 0.02), (0.080, 0.105, 0.092), c, stoff, 0, 0.005, "-")
    f.amp = falten
    m = _mitfalten(f, 5200)
    if aermel == "lang":
        for s in (1, -1):
            z = dreher([(0.030, -0.026), (0.0375 + lo * 0.03, -0.026), (0.0395 + lo * 0.03, -0.022), (0.0400 + lo * 0.03, 0.018), (0.0360 + lo * 0.03, 0.026), (0.030, 0.026)], 26, c2, stoff, glanz, 40)
            z.drehe(z=46).bewege(*(HAG - e * 0.026))
            m.plus(z if s > 0 else z.spiegel())
    if kragen == "rund":
        zk, rk = np.array([0, 1.512, 0.014]), np.array([0.070, 0.082, 0.078])
        k0 = np.linalg.norm((m.v - zk) / rk, axis=1)
        nah = m.v[(k0 < 1.05) & (m.v[:, 1] < 1.512)]
        wk = np.arctan2(nah[:, 2] - 0.014, nah[:, 0])
        n = 36
        ho = np.array([np.max(np.where(np.abs((wk - i / n * math.tau + math.pi) % math.tau - math.pi) < 0.16, nah[:, 1], 0)) for i in range(n)])
        ho = np.array([np.mean([ho[(i + q) % n] for q in range(-2, 3)]) for i in range(n)])
        pf = []
        for i in range(n + 1):
            a = i / n * math.tau
            y = ho[i % n] - 0.002
            q = math.sqrt(max(1 - ((y - 1.512) / 0.082) ** 2, 0.05))
            pf.append((math.cos(a) * 0.0685 * q, y, 0.014 + math.sin(a) * 0.0765 * q))
        m.plus(rohr(pf, 0.0082, 8, c2, stoff, zu=False, flach=1.25))
    if armfarbe is not None:
        ton, grenze = farbe(armfarbe), SCH[0] + 0.25 * SCH[1] - 0.012
        m.bemale(lambda p, q: ton if abs(p[0]) + 0.25 * p[1] > grenze and np.abs(np.asarray(q)[:3] - c).sum() < 0.02 else q, [((0, grenze / 0.25, 0), (1, 0.25, 0)), ((0, grenze / 0.25, 0), (-1, 0.25, 0))])
    if muster:
        m.bemale(muster, ebenen)
    if saum > 0.80 and stoff == "stoff":
        naht(m, saum + 0.017, c * 0.86)
    nur = ("huefte", "bauch", "brust", "schulter", "oberarm", "unterarm", "hals") + (("oberschenkel",) if saum < 0.88 else ())
    m = wiegen(m, nur, 0.024)
    m.saum = saum
    return m


class Schneider:
    def __init__(self, m):
        from mathutils.bvhtree import BVHTree
        self.m = m
        self.b = BVHTree.FromPolygons([tuple(p) for p in m.v], [tuple(int(i) for i in t) for t in m.f])
        self.neu = []

    def tiefe(self, x, y, w=0.0, um=(0, 0)):
        r = np.array([math.sin(w), 0, math.cos(w)])
        q = np.array([math.cos(w), 0, -math.sin(w)])
        o = np.array([um[0], y, um[1]]) + q * x
        t = self.b.ray_cast(Vector(o + r * 0.6), Vector(-r), 0.62)
        return (np.array(t[0]), r) if t[0] is not None else (None, r)

    def besatz(self, reihen, c, stoff="stoff", dick=0.006, n=6, w=0.0, um=(0, 0), glanz=0, rund=0.5):
        ringe = []
        for y, x0, x1 in reihen:
            pk = [self.tiefe(x0 + (x1 - x0) * i / n, y, w, um) for i in range(n + 1)]
            if any(p is None for p, _ in pk):
                continue
            oben = [p + r * dick * (1 if 0 < i < n else rund) for i, (p, r) in enumerate(pk)]
            unten = [p - r * 0.005 for p, r in reversed(pk)]
            ringe.append(oben + unten)
        if len(ringe) > 1:
            self.neu.append(haut(ringe, c, stoff, glanz, 40))
        return self

    def knopf(self, x, y, c="#e8e2d2", r=0.0075, w=0.0, um=(0, 0), stoff="glatt", vor=0.004):
        p, d = self.tiefe(x, y, w, um)
        if p is not None:
            k = zylinder(r, 0.005, 14, c, stoff, 0, 0.0018).plus(ring(r * 0.62, r * 0.14, 12, 5, dunkler(c, 0.8), stoff).bewege(0, 0.0026, 0))
            self.neu.append(k.drehe(x=90).drehe(y=math.degrees(w)).bewege(*(p + d * vor)))
        return self

    def tasche(self, x, y, b, h, c, klappe=None, w=0.0, um=(0, 0), stoff="stoff", dick=0.007, knopf=None):
        n = 7
        self.besatz([(y + h / 2 - h * i / n, x - b / 2 * (1 - 0.10 * max(i - n + 2, 0)), x + b / 2 * (1 - 0.10 * max(i - n + 2, 0))) for i in range(n + 1)], c, stoff, dick, 6, w, um)
        k = klappe if klappe is not None else dunkler(c, 0.9)
        self.besatz([(y + h / 2 + 0.004 - (h * 0.26) * i / 3, x - b / 2 - 0.003, x + b / 2 + 0.003) for i in range(4)], k, stoff, dick + 0.004, 6, w, um)
        if knopf is not None:
            self.knopf(x, y + h * 0.30, knopf, 0.006, w, um, "metall", dick + 0.005)
        return self

    def saum(self, punkte, c, stoff="stoff", r=0.0022, w=0.0, um=(0, 0)):
        p = [self.tiefe(x, y, w, um)[0] for x, y in punkte]
        p = [q for q in p if q is not None]
        if len(p) > 1:
            self.neu.append(rohr(p, r, 6, c, stoff))
        return self

    def dran(self, *andere):
        self.neu += andere
        return self

    def fertig(self):
        from mathutils.kdtree import KDTree
        baum = KDTree(len(self.m.v))
        for i, p in enumerate(self.m.v):
            baum.insert(tuple(p), i)
        baum.balance()
        for t in self.neu:
            if not t.w.any():
                i = [baum.find(tuple(p))[1] for p in t.v]
                t.j, t.w = self.m.j[i].copy(), self.m.w[i].copy()
            self.m.plus(t)
        return self.m


def umlegekragen(c, tief=0.030, weit=1.0, spalt=20, hoch=0.0, stoff="stoff", spitz=0.022):
    n, ringe = 30, []
    for i in range(n + 1):
        a = math.radians(90 + spalt + (360 - 2 * spalt) * i / n)
        vorn = max(math.sin(a), 0)
        y = 1.462 + hoch - 0.026 * math.sin(a)
        ende = max(1 - min(i, n - i) / 4, 0)
        t = tief + spitz * ende
        dreh = [(0.057, y - 0.012), (0.060, y + 0.026), (0.066, y + 0.030), (0.073 + 0.004 * vorn, y + 0.024), (0.083 + 0.010 * vorn + 0.006 * ende, y + 0.026 - t), (0.078 + 0.010 * vorn + 0.006 * ende, y + 0.025 - t), (0.069, y + 0.014), (0.064, y - 0.012)]
        ringe.append([(math.cos(a) * r * weit, yy, 0.004 + math.sin(a) * r * weit * 1.06) for r, yy in dreh])
    return wiegen(haut(ringe, c, stoff, 0, 50), ("brust", "hals"))


def revers(ob, c, hemd="#f4f4f4", tief=1.18, steig=0.27, knopf="#15161a", knoepfe=2, krawatte=None, taschen=True, saum=0.86, breit=0.046, tuch_=None):
    s = Schneider(ob)
    c = farbe(c)
    hell = np.clip(c * 1.22 + 0.012, 0, 1)
    for k in (1, -1):
        r = []
        for i in range(15):
            t = i / 14
            y = tief - 0.012 + (1.425 - tief) * t
            innen = max(y - tief, 0) * steig - 0.003
            b = breit * min(t * 1.9 + 0.06, 1.0) * (1.25 if 0.55 < t < 0.76 else 0.80 if t >= 0.76 else 1.0)
            r.append((y, innen * k, (innen + b) * k))
        s.besatz(r, hell, "stoff", 0.0085, 5, rund=0.75)
    s.saum([(0.004, tief - 0.015 - i * (tief - saum - 0.03) / 12) for i in range(13) if tief - 0.015 - i * (tief - saum - 0.03) / 12 > 0.87], c * 0.55, r=0.0024)
    for i in range(knoepfe):
        s.knopf(-0.012, tief - 0.030 - i * 0.075, knopf, 0.0095)
    if taschen:
        for k in (1, -1):
            s.besatz([(saum + 0.125 - i * 0.008, 0.062 * k, 0.128 * k) for i in range(5)], hell, "stoff", 0.0075, 6)
        s.besatz([(1.318 - i * 0.006, 0.070, 0.112) for i in range(4)], hell, "stoff", 0.007, 5)
        if tuch_ is not None:
            s.besatz([(1.340, 0.084, 0.092), (1.332, 0.078, 0.104), (1.318, 0.074, 0.108), (1.312, 0.074, 0.108)], tuch_, "stoff", 0.0055, 5)
    if krawatte is not None:
        r = []
        for i in range(12):
            t = i / 11
            y = 1.408 - (1.408 - tief - 0.022) * t
            b = min(0.010 + 0.0125 * t, max((y - tief) * steig - 0.002, 0.004))
            r.append((y, -b, b))
        s.besatz(r, krawatte, "stoff", 0.0065, 6, rund=0.35)
        p, _ = s.tiefe(0, 1.405)
        if p is not None:
            s.dran(Feld(0.004).stab(p + [0, 0.018, 0.006], p + [0, -0.006, 0.010], 0.0155, 0.0095, farbe(krawatte) * 0.92, "stoff", flach=(1, 1, 0.7)).netz(260))
    m = s.fertig()
    m.plus(umlegekragen(hemd, 0.024, 0.94, 13, 0.006, spitz=0.026))
    return m


def bauchtasche(ob, c, saum, kante=None):
    s = Schneider(ob)
    c = farbe(c)
    y0 = saum + 0.045
    s.besatz([(y0 + 0.125 - i * 0.0125, -(0.070 + min(i, 5) * 0.0085), 0.070 + min(i, 5) * 0.0085) for i in range(11)], c * 0.95, "stoff", 0.0085, 14, rund=0.7)
    k = farbe(kante) if kante is not None else c * 0.72
    for q in (1, -1):
        s.saum([((0.074 + i * 0.0085) * q, y0 + 0.121 - i * 0.0125) for i in range(6)], k, r=0.0034)
    return s.fertig()


def reissverschluss(ob, saum, c="#c8ccd2", band=None, oben=1.40):
    s = Schneider(ob)
    if band is not None:
        s.besatz([(oben - (oben - saum - 0.01) * i / 16, -0.013, 0.013) for i in range(17)], band, "stoff", 0.0045, 4)
    s.besatz([(oben - (oben - saum - 0.01) * i / 16, -0.0042, 0.0042) for i in range(17)], c, "metall", 0.0075, 2)
    p, _ = s.tiefe(0, oben - 0.03)
    if p is not None:
        s.dran(quader(0.011, 0.030, 0.006, c, "metall", 0, 0.0025).bewege(*(p + [0, -0.012, 0.011])))
    return s.fertig()


def naht(m, y, c):
    m.schneide((0, y, 0), (0, 1, 0)).schneide((0, y + 0.0025, 0), (0, 1, 0))
    return m.bemale(lambda p, q: c if y < p[1] < y + 0.0025 and abs(p[0]) < 0.21 else q)


def hose(c="#4a4d52", stoff="stoff", weite=1.0, c2=None, bund=0.985, bis=None, buendchen=True, falten=0.0035, streifen=None, knie=None, frau=False):
    f = Feld(0.0072)
    c = farbe(c)
    c2 = farbe(c2) if c2 is not None else c * 0.85
    lo = max(weite - 0.9, 0)
    f.stab((0, 0.985, 0), (0, 0.940, -0.004), 0.123, 0.134, c, stoff, flach=(1, 1, 0.72))
    f.ball((0, 0.920, -0.020), (0.136 if not frau else 0.141, 0.075, 0.092), c, stoff, k=0.04)
    unten = KNO + [0, 0.026, 0]
    kn = knie if knie is not None else c
    for s in (1, -1):
        m = np.array([s, 1, 1])
        a = np.array([0.078, 0.885, -0.004])
        if bis == "knie":
            f.stab(a * m, (KNI + [0.004, 0.045, 0]) * m, 0.072 + lo * 0.03, 0.068 + lo * 0.04, c, stoff, k=0.03)
            f.ball((KNI + [0, -0.200, 0]) * m, 0.235, c, stoff, 0, 0.004, "-")
        else:
            f.stab(a * m, KNI * m, 0.076 + lo * 0.030, 0.051 + lo * 0.046, c, stoff, k=0.03)
            f.ball((KNI + [0, 0.0, 0.014]) * m, (0.040 + lo * 0.040, 0.060, 0.037 + lo * 0.040), kn, stoff, k=0.03)
            f.ball((KNI + [0.003, -0.12, -0.014]) * m, (0.043 + lo * 0.042, 0.12, 0.045 + lo * 0.042), c, stoff, k=0.05)
            f.stab(KNI * m, unten * m, 0.049 + lo * 0.050, (0.037 if buendchen else 0.050) + lo * 0.055, c, stoff, k=0.03)
            if buendchen:
                f.stab((unten + [0, 0.014, 0]) * m, (unten - [0, 0.014, 0]) * m, 0.037, 0.036, c2, stoff, k=0.006)
    f.amp = falten
    m = _mitfalten(f, 3800, "hose")
    if streifen is not None:
        st = farbe(streifen)
        m.bemale(lambda p, q: st if abs(p[2] - 0.002) < 0.011 and abs(p[0]) > 0.108 + max(p[1] - 0.5, 0) * 0.04 and p[1] < 0.96 else q, [((0, 0, 0.013), (0, 0, 1)), ((0, 0, -0.009), (0, 0, 1))])
    m = wiegen(m, ("huefte", "oberschenkel", "schienbein"), 0.022)
    m.hose = True
    return m


def beine(c="#e8b48f", stoff="haut", dick=1.0):
    f = Feld(0.0075)
    f.stab([0.080, 0.900, -0.004], KNI + [0, 0.05, 0], 0.070 * dick, 0.049 * dick, c, stoff)
    f.stab(KNI + [0, 0.05, 0], KNI + [0, -0.05, 0], 0.045 * dick, 0.040 * dick, c, stoff, k=0.03)
    f.ball(KNI + [0, 0.004, 0.022], (0.027 * dick, 0.032, 0.024 * dick), c, stoff, k=0.02)
    f.ball(KNI + [0.002, -0.125, -0.014], (0.043 * dick, 0.095, 0.045 * dick), c, stoff, k=0.035)
    f.stab(KNI + [0, -0.05, 0], KNO, 0.040 * dick, 0.0275 * dick, c, stoff, k=0.03)
    m = paar_weich(f.netz(1300), ("oberschenkel", "schienbein"))
    m.hose = True
    return m


def schuhe(art="sneaker", c="#f4f4f2", c2="#2b2d31", sohle="#ffffff", glanz=0):
    x = 0.114
    f = Feld(0.0050)
    st = "leder"
    c, c2, sohle = farbe(c), farbe(c2), farbe(sohle)
    if art == "sneaker":
        f.stab((x, 0.052, -0.040), (x + 0.004, 0.040, 0.105), 0.043, 0.036, c, st, flach=(1, 0.92, 1))
        f.stab((x, 0.070, -0.030), (x, 0.112, -0.028), 0.044, 0.041, c, st, k=0.03)
        f.stab((x, 0.075, 0.005), (x + 0.002, 0.060, 0.07), 0.030, 0.026, c2, st, k=0.012)
        f.ball((x + 0.004, 0.036, 0.122), (0.037, 0.026, 0.032), c, st, k=0.015)
        f.stab((x, 0.135, -0.026), (x, 0.165, -0.024), 0.034, 0.034, c, st, 0, 0.004, "-")
        f.kasten((x + 0.002, 0.0165, 0.034), (0.046, 0.0165, 0.125), 0.016, sohle, "glatt", glanz, k=0.003)
        f.kasten((x, -0.02, 0), (0.2, 0.02, 0.3), 0.001, c, st, 0, 0.001, "-")
        m = f.netz(2200)
        for i in range(4):
            z = 0.012 + i * 0.019
            m.plus(rohr([(x - 0.022, 0.090 - i * 0.007, z), (x, 0.106 - i * 0.0085, z + 0.003), (x + 0.022, 0.090 - i * 0.007, z)], 0.0034, 5, sohle, "stoff"))
        m.plus(platte([(-0.03, -0.006), (0.026, 0.010), (0.028, 0.017), (-0.03, 0.003)], 0.006, c2, st, glanz, 0.001).drehe(y=90).bewege(x + 0.0425, 0.052, 0.012))
    else:
        hoch = {"stiefel": 0.30, "hoch": 0.40, "kurz": 0.18}[art]
        f.stab((x, 0.056, -0.038), (x + 0.004, 0.043, 0.100), 0.046, 0.039, c, st, flach=(1, 0.95, 1))
        f.stab((x, 0.08, -0.024), (0.109, hoch, 0.0), 0.047, 0.058, c, st, k=0.03)
        f.ball((x + 0.004, 0.040, 0.118), (0.040, 0.031, 0.036), c, st, k=0.015)
        f.stab((0.109, hoch + 0.045, 0.0), (0.109, hoch + 0.05, 0.0), 0.052, 0.052, c, st, 0, 0.005, "-")
        f.kasten((x + 0.002, 0.018, 0.033), (0.048, 0.018, 0.126), 0.012, sohle, "glatt", glanz, k=0.003)
        f.kasten((x, -0.02, 0), (0.2, 0.02, 0.3), 0.001, c, st, 0, 0.001, "-")
        m = f.netz(1900)
        m.plus(ring(0.057, 0.010, 20, 8, c2, st).bewege(0.109, hoch - 0.006, 0))
        m.plus(ring(0.050, 0.0075, 20, 6, c2, st, 0).bewege(x, 0.108, -0.022))
        m.plus(quader(0.026, 0.022, 0.012, "#c9b57a", "metall", 0, 0.004).bewege(x, 0.108, 0.032))
    r = Netz()
    for s in (1, -1):
        k = m.kopie() if s > 0 else m.spiegel()
        r.plus(wiegen(k, ("fuss", "zeh", "schienbein"), 0.014))
    r.schaft = 0 if art == "sneaker" else hoch
    return r


def guertel(c="#3a2a1c", schnalle="#d9b24c", y=0.985, breite=0.042, weit=1.0, taschen=0, glanz=0):
    r = ring(0.142 * weit, 0.011, 32, 8, c, "leder", 0, 360, breite / 0.022).skaliere(1, 1, 0.74).bewege(0, y, 0)
    r.plus(quader(0.062, breite * 1.25, 0.016, schnalle, "metall", glanz, 0.006).bewege(0, y, 0.108 * weit))
    r.plus(quader(0.034, breite * 0.6, 0.018, dunkler(c, 0.6), "leder", 0, 0.004).bewege(0, y, 0.110 * weit))
    for i in range(taschen):
        w = math.radians(38 + i * 34)
        for s in (1, -1):
            t = quader(0.044, 0.055, 0.028, dunkler(c, 0.9), "leder", 0, 0.008)
            t.plus(quader(0.046, 0.022, 0.031, dunkler(c, 0.75), "leder", 0, 0.006).bewege(0, 0.018, 0.001))
            t.plus(kugel(0.005, schnalle, "metall", 0, 8, 5).bewege(0, 0.012, 0.018))
            r.plus(t.drehe(y=math.degrees(w) * s).bewege(math.sin(w) * 0.150 * weit * s, y - 0.018, math.cos(w) * 0.116 * weit))
    return fest(r, "huefte")


def straehne(punkte, r1, r2, c, um, breit=1.75, dick=0.62, ringe=None, seg=7):
    P = np.array(punkte, float)
    k = len(P)
    P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]])
    n = ringe or max(7, min(18, k * 2 + 1))
    u = np.linspace(0, k - 1, n)
    i = np.minimum(u.astype(int), k - 2)
    f = (u - i)[:, None]
    a, b, d, e = P[i], P[i + 1], P[i + 2], P[i + 3]
    q = 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f ** 3)
    ta = np.gradient(q, axis=0)
    ta /= np.maximum(np.linalg.norm(ta, axis=1, keepdims=True), 1e-9)
    aus = (q - um) * [1, 1 if q[-1, 1] > um[1] - 0.12 else 0.15, 1]
    aus -= ta * (aus * ta).sum(1, keepdims=True)
    aus /= np.maximum(np.linalg.norm(aus, axis=1, keepdims=True), 1e-9)
    for _ in range(3):
        aus[1:-1] = (aus[:-2] + aus[1:-1] * 2 + aus[2:]) / 4
    aus /= np.maximum(np.linalg.norm(aus, axis=1, keepdims=True), 1e-9)
    se = np.cross(ta, aus)
    t = np.linspace(0, 1, n)
    r = (r1 + (r2 - r1) * t) * np.clip(0.55 + t * 3, 0, 1) * np.sqrt(np.clip((1 - t) * 3.2, 0.0, 1))
    w = np.arange(seg) / seg * math.tau
    co, si = np.cos(w), np.sin(w)
    hb, hd = (r * breit)[:, None, None], (r * dick)[:, None, None]
    v = q[:, None] + se[:, None] * co[None, :, None] * hb + aus[:, None] * (si[None, :, None] * hd - np.abs(co)[None, :, None] ** 2 * hd * 0.8)
    nn = se[:, None] * co[None, :, None] * dick + aus[:, None] * (si[None, :, None] * breit + 0.25)
    nn /= np.linalg.norm(nn, axis=2, keepdims=True)
    m = Netz()
    m.v, m.n = v.reshape(-1, 3), nn.reshape(-1, 3)
    fl = []
    for x in range(n - 1):
        for y in range(seg):
            z = (y + 1) % seg
            A, B, C, D = x * seg + y, x * seg + z, (x + 1) * seg + z, (x + 1) * seg + y
            fl += [(A, C, B), (A, D, C)]
    m.f = np.array(fl)
    a0, a1, a2 = (m.v[m.f[:, j]] for j in range(3))
    if (np.cross(a1 - a0, a2 - a0) * m.n[m.f[:, 0]]).sum() < 0:
        m.f = m.f[:, ::-1]
    z = len(m.v)
    ton = np.interp(t, [0, 0.35, 1], [0.70, 0.98, 1.16])[:, None] * (0.90 + 0.12 * si[None] + 0.05 * np.cos(w * 3)[None])
    m.c = np.clip(farbe(c)[None] * ton.reshape(-1, 1), 0, 1)
    m.s, m.g, m.ao = np.full(z, S["haar"]), np.zeros(z), np.ones(z)
    m.j, m.w = np.zeros((z, 4), int), np.tile([1.0, 0, 0, 0], (z, 1))
    return m


def haare(art, c="#4a3323", c2=None):
    c = farbe(c)
    c2 = farbe(c2) if c2 is not None else c * 1.22
    rg = np.random.default_rng(11)
    f = Feld(0.0066)
    mitte = np.array([0, 1.680, -0.008])
    rad = np.array([0.101, 0.117, 0.115])
    straenge = Netz()
    if art not in ("stachel", "iro", "afro"):
        f.locke = lambda p, r1, r2, c, stoff="haar", k=0, flach=None: straenge.plus(straehne(p, r1, max(r2, 0.0032), c, mitte))

    def auf(wi, ho, a=1.0):
        w, h = math.radians(wi), math.radians(ho)
        return mitte + rad * a * np.array([math.sin(w) * math.cos(h), math.sin(h), math.cos(w) * math.cos(h)])

    def kappe(vorn=0.030, dick=1.055, tief=1.64):
        f.ball(mitte, rad * dick, c, "haar", k=0.01)
        f.kasten((0, tief - 0.2, 0.0), (0.3, 0.2, 0.3), 0.01, c, "haar", 0, 0.02, "-", (-24, 0, 0))
        f.ball((0, 1.638, 0.115), (0.092, 0.098, 0.076), c, "haar", 0, 0.012, "-")

    def lauf(phi, von, bis, scheitel, hoch=0.010, welle=0.0, n=6, frei=0.0, zug=0.0, saat=0.0):
        s0 = np.array(scheitel, float) - mitte
        s0 = s0 / rad
        s0 /= np.linalg.norm(s0)
        w = math.radians(phi)
        ziel = np.array([math.sin(w), 0, math.cos(w)])
        ziel = ziel - s0 * (ziel @ s0)
        ziel /= np.linalg.norm(ziel)
        quer = np.cross(s0, ziel)
        p = []
        for i in range(n):
            t = i / (n - 1)
            g = math.radians(von + (bis - von) * t)
            r_ = s0 * math.cos(g) + ziel * math.sin(g) + quer * welle * math.sin(t * 6 + saat) * (0.3 + t)
            r_ /= np.linalg.norm(r_)
            h_ = hoch * math.sin(math.pi * min(t * 0.75 + 0.2, 1)) + frei * t * t
            p.append(mitte + r_ * rad + r_ * h_ + np.array([0, -zug * t * t, 0]))
        return p
    if art == "wellig":
        kappe(dick=1.035)
        sc = (0.018, 1.795, -0.034)
        for reihe, (von, bis, n, hoch, rr) in enumerate(((66, 116, 34, 0.010, 0.0078), (44, 100, 34, 0.015, 0.0086), (20, 80, 28, 0.020, 0.0096), (0, 56, 17, 0.025, 0.0104))):
            for i in range(n):
                phi = 360 * i / n + rg.uniform(-6, 6) + reihe * 5
                q = ((phi + 180) % 360) - 180
                b_ = bis + rg.uniform(-9, 9)
                if abs(q) < 60:
                    if reihe == 0:
                        continue
                    b_ = min(b_, 77 + rg.uniform(-5, 5))
                elif abs(q) < 100:
                    b_ = min(b_, 99 + rg.uniform(-6, 5))
                p = lauf(phi, min(von, b_ - 34), b_, sc, hoch * rg.uniform(0.8, 1.3), 0.10 * rg.choice([-1, 1]) * rg.uniform(0.6, 1.3), 7, 0.007 * rg.uniform(-0.3, 1.6), 0, rg.uniform(0, 3))
                f.locke(p, rr * rg.uniform(0.9, 1.2), 0.0036, (c if rg.random() < 0.62 else c2) * rg.uniform(0.88, 1.10))
        for lage in range(2):
            for i in range(13):
                x = -0.080 + 0.0132 * i + rg.uniform(-0.004, 0.004) + 0.006 * lage
                sw = rg.choice([-1, 1]) * rg.uniform(0.6, 1.3)
                l = rg.uniform(0.050, 0.072) - 0.010 * lage + abs(x) * 0.16
                a = np.array([x * 0.72, 1.788 + 0.006 * lage - abs(x) * 0.34, 0.052 - x * x * 5.0])
                v = 0.004 * lage
                p = [a, a + [x * 0.10, 0.004, 0.032 + v], a + [x * 0.20 + 0.006 * sw, -0.012, 0.050 + v], a + [x * 0.26 + 0.012 * sw, -l * 0.50, 0.058 + v], a + [x * 0.30 + 0.003 * sw, -l * 0.84, 0.056 + v], a + [x * 0.31 - 0.009 * sw, -l * 1.10, 0.053 + v]]
                f.locke(p, 0.0094 * rg.uniform(0.85, 1.15), 0.0030, (c2 if i % 3 == lage else c) * rg.uniform(0.92, 1.08))
        f.zelle = 0.0060
        m = f.netz(900)
        m.c *= 0.72
    elif art == "kurz":
        kappe(dick=1.028)
        sc = (0.0, 1.790, -0.060)
        for reihe, (von, bis, n, hoch) in enumerate(((0, 38, 14, 0.013), (22, 60, 24, 0.012), (42, 82, 30, 0.008), (64, 104, 32, 0.004))):
            for i in range(n):
                phi = 360 * i / n + rg.uniform(-6, 6)
                q = ((phi + 180) % 360) - 180
                b_ = bis
                if abs(q) < 60:
                    b_ = min(bis, 74)
                    if reihe == 3:
                        continue
                p = lauf(phi, von, b_, sc, hoch * rg.uniform(0.8, 1.3), 0.03 * rg.uniform(-1, 1), 5, 0.010 if abs(q) < 60 and reihe >= 1 else 0.002)
                f.locke(p, 0.0088, 0.0030, c if rg.random() < 0.65 else c2, k=0.0040)
        f.zelle = 0.0060
        m = f.netz(900)
        m.c *= 0.72
    elif art in ("lang", "zopf", "welle_lang", "dutt", "pferd"):
        f.ball(mitte, rad * 1.03, c, "haar", k=0.01)
        f.kasten((0, 1.440, 0.0), (0.3, 0.2, 0.3), 0.01, c, "haar", 0, 0.02, "-", (-24, 0, 0))
        f.ball((0, 1.638, 0.115), (0.092, 0.098, 0.076), c, "haar", 0, 0.010, "-")
        wv = {"welle_lang": 0.013, "lang": 0.004}.get(art, 0.0)
        if art in ("lang", "welle_lang"):
            sx = 0.020
            for s in (1, -1):
                for i in range(17):
                    u = i / 16
                    a = np.array([sx + 0.003 * s, 1.797 - 0.022 * (1 - u) ** 2 - 0.030 * u ** 3, 0.062 - 0.150 * u])
                    phi = (52 + 118 * u) * s
                    e = auf(phi, 4, 1.055)
                    mm = auf(phi, 46, 1.085)
                    l = 0.30 + 0.05 * math.sin(i * 2.3) - (0.05 if u < 0.2 else 0)
                    p = [a, (a + mm) / 2 + [0, 0.014, 0], mm, e]
                    for t in range(1, 7):
                        q_ = t / 6
                        aus = np.array([e[0], 0, e[2] - mitte[2]])
                        aus /= np.linalg.norm(aus) + 1e-9
                        vor = 0.030 * q_ if u < 0.35 else -0.012 * min(q_ * 2, 1)
                        p.append(e + np.array([0, -l * q_, vor]) + aus * (0.010 * math.sin(q_ * 2.6)) + np.array([1, 0, 0.6]) * wv * math.sin(q_ * 9 + i * 0.7) * min(q_ * 3, 1))
                    f.locke(p, 0.0135, 0.0050, (c if i % 3 else c2) * rg.uniform(0.92, 1.08), k=0.006)
        else:
            knoten = {"zopf": (0, 1.655, -0.112), "dutt": (0, 1.800, -0.062), "pferd": (0, 1.768, -0.100)}[art]
            for i in range(30):
                phi = 360 * i / 30
                q = ((phi + 180) % 360) - 180
                a = auf(q, 47 if abs(q) < 62 else (47 - (abs(q) - 62) * 1.15 if abs(q) < 105 else -4 - (abs(q) - 105) * 0.25), 1.030)
                e = np.array(knoten)
                p = []
                for t in (0, 0.25, 0.5, 0.75, 1.0):
                    x_ = a + (e - a) * t - mitte
                    lg = np.linalg.norm(x_ / rad)
                    p.append(mitte + x_ / lg * (1.045 + 0.02 * math.sin(math.pi * t)) if t < 1 else e)
                f.locke(p, 0.0095, 0.0085, c if i % 3 else c2, k=0.0045)
            if art == "zopf":
                for i in range(12):
                    t = i / 11
                    for s in (1, -1):
                        f.ball((0.010 * s * (1 - t * 0.4), 1.640 - (i + 0.5 * (s > 0)) * 0.0215, -0.128 - 0.016 * math.sin(t * 3)), (0.017 - 0.006 * t, 0.017, 0.017 - 0.006 * t), c if s > 0 else c2, "haar", k=0.003, dreh=(0, 0, 32 * s))
                for s in (1, -1):
                    a = np.array([0.094 * s, 1.700, 0.040])
                    f.locke([auf(50 * s, 50, 1.05), auf(66 * s, 30, 1.07), a], 0.010, 0.009, c2, k=0.004)
                    for i in range(9):
                        f.ball(a + [0.004 * (1 if i % 2 else -1) * s + 0.004 * s, -0.012 - i * 0.0185, 0.003 * i], (0.0098 - i * 0.0004, 0.0120, 0.0098), c2 if i % 2 else c, "haar", k=0.002)
                    f.ball(a + [0.004 * s, -0.190, 0.028], (0.008, 0.007, 0.008), "#c9b57a", "metall", k=0.001)
            elif art == "dutt":
                for i in range(9):
                    w = i / 9 * math.tau
                    f.locke([np.array(knoten) + [math.cos(w + t) * 0.034 * math.sin(0.4 + t * 0.5), 0.004 + t * 0.017, math.sin(w + t) * 0.034 * math.sin(0.4 + t * 0.5)] for t in (0, 0.8, 1.6, 2.4)], 0.015, 0.010, c if i % 2 else c2, k=0.004)
            else:
                f.ball(knoten, (0.021, 0.021, 0.016), c * 0.5, "stoff", k=0.002)
                for i in range(9):
                    w = i / 9 * math.tau
                    o_ = np.array([math.cos(w), math.sin(w) * 0.4, math.sin(w)]) * 0.016
                    k0 = np.array(knoten)
                    f.locke([k0, k0 + [0, 0.026, -0.038] + o_, k0 + [0, -0.010, -0.082] + o_ * 1.6, k0 + [0, -0.120, -0.096] + o_ * 2.0, k0 + [0.004, -0.240, -0.088] + o_ * 1.7, k0 + [0, -0.340 - 0.02 * math.sin(i * 2), -0.092] + o_ * 0.7], 0.0125, 0.0045, c if i % 3 else c2, k=0.005)
            for s in (1, -1):
                f.locke([auf(48 * s, 48, 1.04), auf(60 * s, 28, 1.10), auf(66 * s, 6, 1.10), auf(62 * s, -18, 1.06)], 0.0058, 0.0022, c2, k=0.003)
        f.zelle = 0.0060
        m = f.netz(1800)
        m.c *= 0.80
    elif art == "stachel":
        kappe(dick=1.045)
        for ho, n, l in ((14, 9, 0.05), (36, 10, 0.075), (60, 8, 0.095), (84, 3, 0.10)):
            for i in range(n):
                q = ((360 * i / n + ho * 2 + 180) % 360) - 180
                if ho < 20 and abs(q) < 65:
                    continue
                a = auf(q, ho, 0.98)
                aus = (a - mitte) / np.linalg.norm(a - mitte)
                ll = l * rg.uniform(0.85, 1.2)
                f.locke([a, a + aus * ll * 0.55 + [0, 0.012, 0], a + aus * ll + [0, 0.032, 0.012]], 0.026, 0.0035, c, k=0.008)
        m = f.netz(4500)
        m.faerbe(lambda p, q: q + (c2 - q) * min(max((np.linalg.norm((p - mitte) / rad) - 1.15) * 2.2, 0), 1))
    elif art == "iro":
        for i in range(9):
            w = math.radians(-20 + i * 24)
            a = mitte + [0, math.sin(w) * 0.10 if i else 0.04, math.cos(w) * 0.10]
            aus = np.array([0, math.sin(w), math.cos(w)])
            f.locke([a, a + aus * 0.055, a + aus * 0.085 + [0, 0.01, -0.012]], 0.024, 0.007, c if i % 2 else c2, k=0.012, flach=(0.6, 1, 1))
        m = f.netz(1500)
    elif art == "afro":
        for i in range(70):
            q = rg.uniform(-180, 180)
            ho = rg.uniform(-18, 90)
            if abs(q) < 66 and ho < 38:
                continue
            f.ball(auf(q, ho, 1.13), rg.uniform(0.026, 0.036), c if i % 2 else c2, "haar", k=0.012)
        f.ball(mitte + [0, 0.012, -0.012], rad * 1.06, c, "haar", k=0.02)
        f.ball((0, 1.628, 0.120), (0.082, 0.092, 0.074), c, "haar", 0, 0.012, "-")
        m = f.netz(3000)
    else:
        raise ValueError(art)
    if len(straenge.v):
        m.plus(straenge)
    return fest(anpassen(m), "kopf")


def bart(art, c="#4a3323"):
    c = farbe(c)
    f = Feld(0.0058)
    rg = np.random.default_rng(5)
    if art == "voll":
        for i in range(34):
            q = -1 + 2 * (i % 17) / 16
            r_ = i // 17
            x = q * 0.070
            a = np.array([x, 1.605 - 0.030 * (1 - abs(q)) - r_ * 0.008 + 0.022 * q * q, 0.092 - 0.062 * q * q])
            l = 0.034 + 0.026 * (1 - abs(q))
            f.locke([a, a + [0, -l * 0.5, 0.008], a + [-x * 0.25, -l, 0.002]], 0.013, 0.004, c * rg.uniform(0.85, 1.2), k=0.007)
        for s in (1, -1):
            f.locke([(0.003 * s, 1.612, 0.112), (0.018 * s, 1.608, 0.109), (0.033 * s, 1.596, 0.094)], 0.0085, 0.005, c * 1.1, k=0.005)
    elif art == "kinn":
        f.locke([(0, 1.575, 0.094), (0, 1.555, 0.098), (0, 1.532, 0.094)], 0.014, 0.004, c, k=0.006)
        for s in (1, -1):
            f.locke([(0.003 * s, 1.612, 0.111), (0.018 * s, 1.609, 0.108), (0.030 * s, 1.592, 0.095), (0.020 * s, 1.572, 0.092)], 0.0055, 0.0045, c, k=0.005)
    elif art == "schnurr":
        for s in (1, -1):
            f.locke([(0.002 * s, 1.612, 0.113), (0.020 * s, 1.611, 0.110), (0.042 * s, 1.606, 0.096), (0.054 * s, 1.618, 0.086)], 0.0085, 0.0028, c, k=0.005)
    return fest(anpassen(f.netz(2600 if art == "voll" else 700)), "kopf")


def umhang(c="#a3242c", c2=None, laenge=1.12, breit=0.20, glanz=0, kragen=None):
    c = farbe(c)
    c2 = farbe(c2) if c2 is not None else c * 0.7
    nx, ny = 28, 16
    vor, hin = [], []
    for j in range(ny + 1):
        t = j / ny
        for i in range(nx + 1):
            u = i / nx * 2 - 1
            w = breit * (0.72 + 0.62 * t)
            x = math.sin(u * 1.35) / math.sin(1.35) * w
            z = -0.105 - 0.105 * t + (abs(u) ** 2.2) * (0.085 * (1 - t) + 0.03) - 0.020 * (0.25 + t) * math.sin(u * 13 + 0.4) * (0.4 + 0.6 * t)
            y = 1.455 - t * laenge + (abs(u) ** 2) * (-0.030 + 0.01 * t) + 0.012 * t * math.sin(u * 13)
            vor.append((x, y, z))
            hin.append((x * 0.985, y, z + 0.012))
    n = nx + 1

    def fl(o, um):
        r = []
        for j in range(ny):
            for i in range(nx):
                q = (o + j * n + i, o + j * n + i + 1, o + (j + 1) * n + i + 1, o + (j + 1) * n + i)
                r.append(q if um else q[::-1])
        return r
    k = len(vor)
    f = fl(0, False) + fl(k, True)
    rand = [i for i in range(n)] + [j * n + nx for j in range(1, ny + 1)] + [ny * n + i for i in range(nx - 1, -1, -1)] + [j * n for j in range(ny - 1, 0, -1)]
    for a, b in zip(rand, rand[1:] + rand[:1]):
        f.append((a, b, b + k, a + k))
    m = form(vor + hin, f, c, "stoff", glanz, 0, 1, 60)
    m.faerbe(lambda p, q: q if p[2] < -0.105 - 0.105 * (1.455 - p[1]) / laenge + 0.0 + (abs(p[0]) / (breit * 1.3)) ** 2 * 0.09 else c2)
    y = m.v[:, 1]
    x = m.v[:, 0]
    st = np.array([1.46, 1.40, 1.05, 0.70, 0.30])
    kn = ["brust", "umhang1", "umhang2", "umhang3", "umhang3"]
    m.j[:] = 0
    m.w[:] = 0
    for i, yy in enumerate(y):
        a = 0
        while a < 3 and yy < st[a + 1]:
            a += 1
        t = min(max((st[a] - yy) / (st[a] - st[a + 1]), 0), 1)
        m.j[i, :2] = IDX[kn[a]], IDX[kn[a + 1]]
        m.w[i, :2] = 1 - t, t
    r = Netz().plus(m)
    if kragen is not None:
        r.plus(wiegen(ring(0.115, 0.026, 26, 10, kragen, "haar").skaliere(1.22, 1, 0.92).drehe(x=10).bewege(0, 1.452, -0.012), ("brust", "schulter")))
    return r


def kapuze(c="#1f5c3a", stoff="stoff", c2=None, tief=1.0):
    f = Feld(0.0075)
    c = farbe(c)
    f.ball((0, 1.685, -0.016), (0.128, 0.146, 0.142), c, stoff)
    f.stab((0, 1.805, 0.02), (0, 1.80, -0.11), 0.034, 0.026, c, stoff, k=0.05)
    f.ball((0, 1.50, -0.020), (0.150, 0.085, 0.115), c, stoff, k=0.05)
    f.ball((0, 1.672, 0.060), (0.103, 0.128, 0.150), c, stoff, 0, 0.012, "-")
    f.ball((0, 1.655, 0.0), (0.112, 0.126, 0.122), c, stoff, 0, 0.012, "-")
    f.stab((0, 1.36, 0.0), (0, 1.52, 0), 0.068, 0.075, c, stoff, 0, 0.012, "-")
    f.amp = 0.003
    m = anpassen(_mitfalten(f, 3600))
    return wiegen(m, ("kopf", "brust", "hals"), 0.02)


def rock(c="#4b4a52", stoff="stoff", laenge=0.24, stufen=3, weit=1.0, c2=None, glanz=0):
    c = farbe(c)
    r = Netz()
    for s in range(stufen):
        y0 = 1.02 - s * laenge / stufen
        n = 72
        ringe = []
        for j in range(5):
            t = j / 4
            pts = []
            for i in range(n):
                a = i / n * math.tau
                rr = (0.152 + 0.018 * s + 0.032 * t * (1 + s * 0.4)) * weit * (1 + 0.055 * t * math.sin(a * 18 + s))
                pts.append((math.cos(a) * rr, y0 - t * (laenge / stufen + 0.035), math.sin(a) * rr * 0.80))
            ringe.append(pts)
        r.plus(haut(ringe, c * (1.0 + 0.10 * (s % 2)) if c2 is None or s % 2 == 0 else farbe(c2), stoff, glanz, 60, False))
        innen = [[(x * 0.97, y, z * 0.97) for x, y, z in q] for q in reversed(ringe)]
        r.plus(haut(innen, c * 0.55, stoff, 0, 60, False))
    return wiegen(r, ("huefte", "oberschenkel"), 0.05)


def panzer(c="#8f98a3", rand="#d9b24c", stoff="metall", brust=True, schulter="rund", arme_=True, beine_=True, tasset=True, kern=None, bauch=True, glanz=0):
    r = Netz()
    c, rand = farbe(c), farbe(rand)
    if brust:
        f = Feld(0.0085)
        f.ball((0, 1.318, 0.006), (0.176, 0.135, 0.130), c, stoff, glanz)
        for s in (1, -1):
            f.kasten((0.062 * s, 1.342, 0.080), (0.062, 0.052, 0.046), 0.034, c, stoff, glanz, k=0.014, dreh=(-8, 16 * s, 0))
        f.stab((0, 1.21, 0.125), (0, 1.41, 0.118), 0.012, 0.012, c, stoff, 0, 0.012)
        f.ball((0, 1.505, 0.0), (0.100, 0.105, 0.115), c, stoff, 0, 0.006, "-")
        f.kasten((0, 1.02, 0), (0.4, 0.165, 0.4), 0.002, c, stoff, 0, 0.004, "-")
        for s in (1, -1):
            f.ball((0.205 * s, 1.36, 0), (0.058, 0.095, 0.085), c, stoff, 0, 0.006, "-")
        r.plus(wiegen(f.netz(1700), ("brust",)))
        r.plus(fest(ring(0.098, 0.010, 30, 8, rand, "metall").skaliere(1.02, 1, 1.02).drehe(x=14).bewege(0, 1.430, 0.004), "brust"))
        if bauch:
            for i in range(3):
                y = 1.165 - i * 0.052
                q = ring(0.140 - i * 0.002, 0.016, 32, 8, c * (0.94 - i * 0.05), stoff, 0, 360, 1.9).skaliere(1, 1, 0.78).bewege(0, y, 0.003)
                r.plus(wiegen(q, ("bauch", "huefte", "brust"), 0.03))
        if kern is not None:
            k = platte([(math.cos(math.radians(60 * i + 30)) * 0.034, math.sin(math.radians(60 * i + 30)) * 0.034) for i in range(6)], 0.016, kern, "glatt", 3.0, 0.004).bewege(0, 1.345, 0.136)
            k.plus(platte([(math.cos(math.radians(60 * i + 30)) * 0.046, math.sin(math.radians(60 * i + 30)) * 0.046) for i in range(6)], 0.012, rand, "metall", 0, 0.004).bewege(0, 1.345, 0.130))
            r.plus(fest(k, "brust"))
    if schulter:
        f = Feld(0.0078)
        p = SCH + [0.020, 0.022, 0]
        if schulter == "rund":
            f.ball(p, (0.088, 0.076, 0.090), c, stoff, glanz)
            f.ball(p + [0.022, -0.030, 0], (0.080, 0.062, 0.084), c * 0.88, stoff, glanz, k=0.004)
        elif schulter == "gross":
            f.ball(p + [0.006, 0.012, 0], (0.108, 0.082, 0.108), c, stoff, glanz)
            f.ball(p + [0.030, -0.030, 0], (0.092, 0.070, 0.096), c * 0.88, stoff, glanz, k=0.004)
        elif schulter == "zacken":
            f.ball(p, (0.092, 0.072, 0.092), c, stoff, glanz)
            for i in range(3):
                f.stab(p + [0.012, 0.040, (i - 1) * 0.045], p + [0.052, 0.128 - abs(i - 1) * 0.03, (i - 1) * 0.075], 0.022, 0.003, rand, stoff, glanz, k=0.012)
        f.ball(p + [-0.030, -0.060, 0], (0.075, 0.075, 0.080), c, stoff, 0, 0.006, "-")
        m = f.netz(800)
        m.plus(ring(0.082, 0.0075, 22, 6, rand, "metall").skaliere(1, 1, 1.05).drehe(z=-32).bewege(*(p + [0.016, -0.018, 0])))
        r.plus(paar(m, "oberarm"))
    if arme_:
        f = Feld(0.0074)
        a = ELL + (HAG - ELL) * 0.16
        b = ELL + (HAG - ELL) * 0.88
        f.stab(a, b, 0.055, 0.042, c, stoff, glanz)
        f.stab(a + [0.005, 0.012, 0.012], b + [0.004, 0.008, 0.008], 0.050, 0.039, c * 1.06, stoff, glanz, k=0.004)
        m = f.netz(500)
        for t, rr in ((0.14, 0.057), (0.90, 0.046)):
            q = ELL + (HAG - ELL) * t
            m.plus(ring(rr, 0.0075, 18, 6, rand, "metall").drehe(z=46).bewege(*q))
        r.plus(paar(m, "unterarm"))
        m = Feld(0.0078).ball(ELL + [0.004, 0.004, -0.012], (0.054, 0.054, 0.050), c * 0.92, stoff, glanz).netz(240)
        r.plus(paar(m, "unterarm"))
    if beine_:
        f = Feld(0.0085)
        a, b = KNI + [0, -0.07, 0.006], KNO + [0, 0.07, 0.006]
        f.stab(a, b, 0.068, 0.054, c, stoff, glanz)
        f.stab(a + [0, 0, 0.028], b + [0, 0, 0.022], 0.046, 0.040, c * 1.05, stoff, glanz, k=0.008)
        m = f.netz(560)
        m.plus(ring(0.066, 0.008, 20, 6, rand, "metall").bewege(*(a + [0, 0.026, 0.006])))
        r.plus(paar(m, "schienbein"))
        m = Feld(0.0085).ball(KNI + [0, 0.006, 0.030], (0.060, 0.066, 0.050), c, stoff, glanz).netz(260)
        m.plus(kugel(0.018, rand, "metall", 0, 12, 7, 1, 0.6).bewege(*(KNI + [0, 0.006, 0.079])))
        r.plus(paar(m, "schienbein"))
        f = Feld(0.0095)
        f.stab(HUE + [0.014, -0.09, 0.012], KNI + [0.004, 0.12, 0.012], 0.088, 0.070, c * 0.95, stoff, glanz)
        r.plus(paar(f.netz(420), "oberschenkel"))
    if tasset:
        for w, h in ((0, 0.15), (52, 0.17), (118, 0.15)):
            for s in ((1, -1) if w else (1,)):
                a = math.radians(w) * s
                q = platte([(-0.050, 0.06), (0.050, 0.06), (0.056, -h * 0.45), (0.030, -h * 0.75), (-0.030, -h * 0.75), (-0.056, -h * 0.45)], 0.014, c, stoff, glanz, 0.005)
                q.plus(platte([(-0.046, -h * 0.40), (0.046, -h * 0.40), (0.026, -h * 0.66), (-0.026, -h * 0.66)], 0.018, rand, "metall", 0, 0.004))
                q.drehe(x=-9).drehe(y=math.degrees(a)).bewege(math.sin(a) * 0.158, 0.935, math.cos(a) * 0.126)
                r.plus(wiegen(q, ("huefte",)) if w == 0 else wiegen(q, ("huefte", "oberschenkel"), 0.06))
    return r


def fertigen(id_, teile, ordner="figuren", ao=True):
    m = Netz()
    schaft = max([getattr(t, "schaft", 0) for t in teile])
    saum = min([getattr(t, "saum", 9) for t in teile])
    for t in teile:
        if saum < 0.95 and getattr(t, "hose", False):
            y = t.v[:, 1]
            k = 1 - 0.13 * np.clip((y - saum - 0.005) / 0.03, 0, 1)
            for i in (0, 2):
                t.v[:, i] *= k
            t.f = t.f[~(y[t.f] > max(saum + 0.07, 0.90)).all(1)]
        if schaft and getattr(t, "hose", False):
            y = t.v[:, 1]
            q = np.clip((KNI[1] - y) / (KNI[1] - KNO[1]), 0, 1.2)[:, None]
            s = np.sign(t.v[:, :1]) * [1, 0, 0] + [0, 1, 1]
            achse = (KNI + (KNO - KNI) * q) * s
            k = 1 - 0.42 * np.clip((schaft + 0.012 - y) / 0.03, 0, 1)
            for i in (0, 2):
                t.v[:, i] = achse[:, i] + (t.v[:, i] - achse[:, i]) * k
        m.plus(t)
    if ao:
        verschatten(m, 0.22, 0.8, 0.0, 24)
        hk = (m.s == S["haut"]) & (m.v[:, 1] > 1.52)
        m.ao[hk] = 0.68 + 0.32 * m.ao[hk]
    l1 = verringern(m, 6000)
    l2 = verringern(m, 1100)
    glb(ZIEL / ordner / f"{id_}.glb", {"L0": m, "L1": l1, "L2": l2}, SKELETT)
    return m


def kopfteil(m):
    return fest(anpassen(m), "kopf")


def hut(m):
    return kopfteil(m)


def helm_rund(c, visier=None, rand="#d9b24c", stoff="metall", offen=False, kamm=None, vglanz=0.0, dick=1.0):
    f = Feld(0.0075)
    f.ball((0, 1.672, 0.0), (0.128 * dick, 0.150 * dick, 0.142 * dick), c, stoff)
    f.ball((0, 1.60, 0.02), (0.108 * dick, 0.085, 0.118), c, stoff, k=0.05)
    if offen:
        f.ball((0, 1.640, 0.120), (0.088, 0.088, 0.110), c, stoff, 0, 0.012, "-")
        f.ball((0, 1.655, 0.0), (0.114, 0.126, 0.128), c, stoff, 0, 0.012, "-")
    f.stab((0, 1.40, 0.0), (0, 1.545, 0), 0.080, 0.080, c, stoff, 0, 0.010, "-")
    m = f.netz(2000)
    if visier is not None:
        f = Feld(0.0065)
        f.ball((0, 1.660, 0.026), (0.105 * dick, 0.070, 0.128 * dick), visier, "glatt", vglanz)
        f.kasten((0, 1.66, -0.10), (0.3, 0.3, 0.115), 0.005, visier, "glatt", 0, 0.01, "-")
        m.plus(f.netz(900))
        m.plus(ring(0.082, 0.0085, 30, 8, rand, "metall").skaliere(1.18 * dick, 1, 0.86).drehe(x=90).bewege(0, 1.660, 0.076))
    if kamm is not None:
        f = Feld(0.0075)
        for i in range(9):
            w = math.radians(28 + i * 17)
            a = np.array([0, 1.672 + math.sin(w) * 0.150, math.cos(w) * 0.142])
            f.stab(a, a + np.array([0, math.sin(w), math.cos(w)]) * 0.055, 0.018, 0.012, kamm, "haar", 0, 0.012)
        m.plus(f.netz(700))
    return kopfteil(m)


def maske(c, c2="#d9b24c", augen="#7dffc0", stoff="metall"):
    f = Feld(0.0060)
    f.ball((0, 1.660, 0.012), (0.106, 0.122, 0.118), c, stoff)
    f.ball((0, 1.590, 0.036), (0.080, 0.060, 0.082), c, stoff, k=0.03)
    f.kasten((0, 1.66, -0.13), (0.3, 0.3, 0.13), 0.004, c, stoff, 0, 0.006, "-")
    f.stab((0, 1.700, 0.128), (0, 1.630, 0.140), 0.008, 0.013, c, stoff, k=0.014)
    for s in (1, -1):
        f.stab((0.012 * s, 1.692, 0.125), (0.070 * s, 1.706, 0.098), 0.010, 0.008, c, stoff, k=0.012)
        f.stab((0.020 * s, 1.664, 0.134), (0.056 * s, 1.670, 0.114), 0.011, 0.009, c, stoff, 0, 0.004, "-")
    for i in range(5):
        f.stab(((i - 2) * 0.014, 1.603, 0.130), ((i - 2) * 0.013, 1.568, 0.124), 0.0035, 0.0035, c, stoff, 0, 0.002, "-")
    m = f.netz(1900)
    for s in (1, -1):
        m.plus(rohr([(0.020 * s, 1.664, 0.1235), (0.038 * s, 1.667, 0.1200), (0.056 * s, 1.670, 0.1080)], 0.0085, 8, augen, "glatt", 3.0))
        m.plus(kugel(0.007, c2, "metall", 0, 8, 5).bewege(0.092 * s, 1.700, 0.055))
        m.plus(kugel(0.007, c2, "metall", 0, 8, 5).bewege(0.088 * s, 1.610, 0.055))
    m.plus(rohr([(0, 1.785, 0.095), (0, 1.745, 0.122), (0, 1.712, 0.130)], [0.010, 0.008, 0.004], 8, c2, "metall"))
    return kopfteil(m)


def brille(rahmen="#1a1b1f", glas="#2a2f3a", glanz=0, art="rund"):
    m = Netz()
    for s in (1, -1):
        u = rundeck(0.052, 0.036 if art != "rund" else 0.046, 0.016 if art != "rund" else 0.022, 4)
        m.plus(platte(u, 0.005, glas, "glatt", glanz, 0.001).drehe(y=10 * s).bewege(0.036 * s, 1.664, 0.1185))
        pf = [(x * 1.02, y * 1.02, 0) for x, y in u] + [(u[0][0] * 1.02, u[0][1] * 1.02, 0)]
        m.plus(rohr(pf, 0.0032, 6, rahmen, "glatt").drehe(y=10 * s).bewege(0.036 * s, 1.664, 0.119))
        m.plus(rohr([(0.062 * s, 1.668, 0.112), (0.094 * s, 1.668, 0.060), (0.104 * s, 1.664, -0.010)], 0.0032, 6, rahmen, "glatt"))
    m.plus(rohr([(-0.012, 1.668, 0.121), (0, 1.672, 0.124), (0.012, 1.668, 0.121)], 0.0032, 6, rahmen, "glatt"))
    return kopfteil(m)


def kopfhoerer(c="#22242a", licht="#4fd8ff"):
    m = rohr([(math.cos(math.radians(a)) * 0.118, 1.672 + math.sin(math.radians(a)) * 0.152, -0.012) for a in range(-4, 185, 14)], 0.0105, 8, c, "leder")
    for s in (1, -1):
        m.plus(zylinder(0.042, 0.034, 20, c, "leder", 0, 0.010).drehe(z=90).bewege(0.118 * s, 1.655, -0.008))
        m.plus(ring(0.030, 0.0042, 20, 6, licht, "glatt", 2.5).drehe(z=90).bewege(0.137 * s, 1.655, -0.008))
    m.plus(rohr([(0.125, 1.640, 0.010), (0.112, 1.598, 0.075), (0.070, 1.585, 0.118)], 0.0036, 6, c, "glatt"))
    m.plus(kugel(0.009, "#111216", "stoff", 0, 8, 6).bewege(0.066, 1.585, 0.120))
    return kopfteil(m)


def krone(c="#f0c24a", stein="#d8304a"):
    n = 48
    r1, r2 = [], []
    for i in range(n):
        a = i / n * math.tau
        z = abs(((i / 6) % 1) - 0.5) * 2
        r1.append((math.cos(a) * 0.104, 0, math.sin(a) * 0.110))
        r2.append((math.cos(a) * 0.116, 0.030 + 0.048 * z, math.sin(a) * 0.122))
    i1 = [(x * 0.95, y, z * 0.95) for x, y, z in r1]
    i2 = [(x * 0.96, y, z * 0.96) for x, y, z in r2]
    m = haut([i1, r1, r2, i2, i1], c, "metall", 0, 30, False)
    for i in range(8):
        a = i / 8 * math.tau
        m.plus(kugel(0.0095, stein if i % 2 else "#58c8ff", "glatt", 0.5, 8, 6).bewege(math.cos(a) * 0.109, 0.016, math.sin(a) * 0.115))
        m.plus(kugel(0.0075, c, "metall", 0, 8, 5).bewege(math.cos(a) * 0.115, 0.082, math.sin(a) * 0.121))
    return kopfteil(m.drehe(x=-6).bewege(0, 1.752, -0.010))


def helm_schirm(c="#c8342c", c2="#f0c24a"):
    m = Feld(0.0075).ball((0, 1.700, -0.006), (0.128, 0.122, 0.142), c, "glatt").kasten((0, 1.50, 0), (0.3, 0.19, 0.3), 0.004, c, "glatt", 0, 0.006, "-").netz(1300)
    m.plus(dreher([(0.118, 0), (0.172, -0.014), (0.176, -0.008), (0.118, 0.012)], 34, c, "glatt", 0, 50, False).skaliere(1, 1, 1.22).drehe(x=10).bewege(0, 1.700, -0.018))
    m.plus(rohr([(0, 1.715, 0.142), (0, 1.80, 0.095), (0, 1.832, 0), (0, 1.80, -0.105), (0, 1.72, -0.15)], 0.012, 8, dunkler(c, 0.85), "glatt"))
    m.plus(platte([(-0.026, 0.030), (0, 0.038), (0.026, 0.030), (0.024, -0.012), (0, -0.034), (-0.024, -0.012)], 0.010, c2, "metall", 0, 0.003).drehe(x=-16).bewege(0, 1.752, 0.138))
    return kopfteil(m)


def dreispitz(c="#2a2018", rand="#d9b24c"):
    n = 48
    ringe = []
    for r_, h, q in ((0.108, 0, 0), (0.150, 0.012, 0.25), (0.196, 0.066, 1.0), (0.190, 0.070, 1.0), (0.146, 0.018, 0.25), (0.104, 0.012, 0)):
        p = []
        for i in range(n):
            a = i / n * math.tau
            k = 1 + 0.16 * q * math.cos(3 * (a - math.pi / 2))
            p.append((math.cos(a) * r_ * k, h * (1 - 0.55 * math.cos(3 * (a - math.pi / 2)) * q), math.sin(a) * r_ * k))
        ringe.append(p)
    m = haut(ringe, c, "leder", 0, 45, False)
    pf = [ringe[2][i % n] for i in range(n + 1)]
    m.plus(rohr(pf, 0.0055, 6, rand, "metall", zu=False))
    m.plus(Feld(0.008).ball((0, 0.012, 0), (0.112, 0.092, 0.118), c, "leder").kasten((0, -0.1, 0), (0.3, 0.1, 0.3), 0.004, c, "leder", 0, 0.004, "-").netz(500))
    m.plus(kugel(0.020, "#eeeade", "glatt", 0, 12, 8).bewege(0, 0.052, 0.148))
    return kopfteil(m.drehe(x=-5).bewege(0, 1.742, -0.008))


def kappe(c="#d83a3a", c2="#ffffff", rueck=False):
    f = Feld(0.0070)
    f.ball((0, 1.690, -0.008), (0.120, 0.128, 0.134), c, "stoff").kasten((0, 1.50, 0), (0.3, 0.195, 0.3), 0.004, c, "stoff", 0, 0.006, "-")
    f.stab((0, 1.703, 0.10), (0, 1.690, 0.180), 0.062, 0.050, c2, "stoff", 0, 0.008, "+", (1.15, 0.16, 1))
    m = f.netz(1500)
    m.plus(kugel(0.010, c2, "stoff", 0, 10, 6).bewege(0, 1.818, -0.008))
    if rueck:
        m.drehe(y=180, um=(0, 1.69, -0.004))
    return kopfteil(m)


def tuch(c="#26262c", augenfrei=True):
    f = Feld(0.0066)
    f.ball((0, 1.676, -0.006), (0.112, 0.128, 0.128), c, "stoff")
    f.ball((0, 1.598, 0.026), (0.082, 0.070, 0.092), c, "stoff", k=0.03)
    f.stab((0, 1.50, -0.01), (0, 1.58, -0.004), 0.068, 0.062, c, "stoff", k=0.02)
    f.ball((0, 1.668, 0.130), (0.086, 0.024, 0.052), c, "stoff", 0, 0.006, "-")
    f.amp = 0.0022
    return kopfteil(_mitfalten(f, 2000))


def schal(c="#c8342c", c2=None, lang=True):
    c2 = c2 or c
    m = ring(0.082, 0.026, 30, 10, c, "stoff").skaliere(1.12, 1, 1.05).drehe(x=12).bewege(0, 1.468, 0.0)
    m.plus(ring(0.078, 0.022, 30, 10, c2, "stoff").skaliere(1.1, 1, 1.05).drehe(x=5, z=6).bewege(0, 1.490, -0.002))
    r = wiegen(m, ("brust", "hals"))
    if lang:
        q = rohr([(0.05, 1.47, -0.09), (0.075, 1.40, -0.145), (0.085, 1.28, -0.165), (0.10, 1.12, -0.185), (0.115, 0.98, -0.20)], [0.026, 0.036, 0.040, 0.044, 0.050], 10, c, "stoff", 0, 0.28)
        y = q.v[:, 1]
        t = np.clip((1.42 - y) / 0.40, 0, 1)
        q.j[:, 0], q.j[:, 1] = IDX["brust"], IDX["umhang2"]
        q.j[:, 0] = IDX["umhang1"]
        q.w[:, 0], q.w[:, 1] = 1 - t, t
        r.plus(q)
    return r


def leuchtlinien(c="#4fd8ff", glanz=3.0, brust=True, beine_=True):
    r = Netz()
    if brust:
        for s in (1, -1):
            r.plus(wiegen(rohr([(0.045 * s, 1.42, 0.103), (0.060 * s, 1.36, 0.128), (0.060 * s, 1.27, 0.124), (0.028 * s, 1.21, 0.112), (0.028 * s, 1.08, 0.106)], 0.0042, 6, c, "glatt", glanz), ("brust", "bauch")))
    if beine_:
        for s in (1, -1):
            a, b = HUE * [s, 1, 1], KNI * [s, 1, 1]
            e = KNO * [s, 1, 1]
            r.plus(wiegen(rohr([a + [0.080 * s, -0.05, 0.01], b + [0.064 * s, 0.05, 0.004], b + [0.063 * s, -0.08, 0], e + [0.051 * s, 0.09, 0]], 0.0042, 6, c, "glatt", glanz), ("oberschenkel", "schienbein")))
    return r
