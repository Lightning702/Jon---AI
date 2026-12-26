import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from figurteile import *

REZEPTE = {}


def rezept(fn):
    REZEPTE[fn.__name__] = fn
    return fn


HELL = "#eebd9b"
FH = "#5a4030"


def felix_basis():
    return [kopf(HELL, "#6d8a86", None, "#4a3426", breit=0.95, kinn=0.98, muede=0.30, nase=1.08, wange=0.92), haare("wellig", FH, "#75553d")]


def armband():
    e = HAG + (ELL - HAG) * 0.14
    m = ring(0.034, 0.0085, 20, 8, "#16171a", "stoff", 0, 360, 1.4).drehe(z=46).bewege(*e)
    return fest(m.spiegel(), "unterarmR")


@rezept
def felix():
    return felix_basis() + [hals(HELL), arme(HELL, "haut", 0.92, 0.35), haende(HELL),
        oberteil("#f4f4f1", weite=1.24, saum=0.845, aermel="kurz", c2="#e2e2de"),
        hose("#4c5056", weite=1.12, c2="#3f4348"), schuhe("sneaker", "#f3f3f0", "#30343a", "#ffffff"), armband()]


DUNKEL = "#8a5a3c"
BRAUN = "#b67c55"
OLIV = "#d6a27a"
BLASS = "#f3cdb0"


@rezept
def felix_kapuze():
    return felix_basis() + [hals(HELL), haende(HELL),
        bauchtasche(oberteil("#2f6f7c", weite=1.25, saum=0.875, aermel="lang", c2="#235661", falten=0.0055), "#2f6f7c", 0.875),
        wulst("#2f6f7c"), kordeln("#f4f4f1"), hose("#25282d", weite=1.1), schuhe("sneaker", "#2f6f7c", "#f4f4f1", "#f4f4f1"), armband()]


@rezept
def felix_gamer():
    return felix_basis() + [kopfhoerer("#1d1f26", "#4fd8ff"), hals(HELL), arme(HELL, "haut", 0.92, 0.35), haende(HELL),
        oberteil("#17191f", weite=1.16, saum=0.87, aermel="kurz", c2="#4fd8ff", armfarbe="#262a33", **streif_quer("#4fd8ff", 1.235, 0.012)),
        hose("#34383f", weite=1.12, streifen="#4fd8ff"), schuhe("sneaker", "#17191f", "#4fd8ff", "#dffaff"), armband()]


@rezept
def felix_winter():
    return felix_basis() + [schal("#c9493b", "#a83a2e", True), haende("#2b2e35", "stoff", 1.08), hals(HELL),
        oberteil("#d9a441", weite=1.34, saum=0.89, aermel="lang", c2="#3a3d44", falten=0.0045, muster=stepp, ebenen=[((0, i / 13 + d, 0), (0, 1, 0)) for i in range(11, 20) for d in (0, 0.008)]),
        hose("#39424f", weite=1.12), schuhe("stiefel", "#6b4a2f", "#4c3421", "#2c2722")]


def streif_quer(c, y, b):
    c = farbe(c)
    return {"muster": lambda p, q: c if abs(p[1] - y) < b and abs(p[0]) < 0.20 else q, "ebenen": [((0, y + b, 0), (0, 1, 0)), ((0, y - b, 0), (0, 1, 0))]}


def stepp(p, q):
    return q * (0.74 if (p[1] * 13) % 1 < 0.104 else 1.0)


def wulst(c):
    f = Feld(0.0085)
    c = farbe(c)
    f.locke([(-0.085, 1.435, 0.055), (-0.115, 1.455, -0.01), (-0.075, 1.455, -0.085), (0, 1.435, -0.125), (0.075, 1.455, -0.085), (0.115, 1.455, -0.01), (0.085, 1.435, 0.055)], 0.032, 0.032, c * 0.94, "stoff", k=0.03)
    f.ball((0, 1.385, -0.125), (0.095, 0.085, 0.040), c * 0.94, "stoff", k=0.04)
    f.locke([(-0.085, 1.435, 0.055), (-0.03, 1.405, 0.098), (0.03, 1.405, 0.098), (0.085, 1.435, 0.055)], 0.024, 0.024, c * 0.94, "stoff", k=0.02)
    f.amp = 0.003
    from figurteile import _mitfalten
    return wiegen(_mitfalten(f, 1100), ("brust", "schulter"))


def kordeln(c):
    r = Netz()
    for s in (1, -1):
        r.plus(rohr([(0.030 * s, 1.410, 0.112), (0.034 * s, 1.365, 0.132), (0.032 * s, 1.315, 0.134)], 0.0042, 6, c, "stoff"))
        r.plus(kugel(0.007, c, "metall", 0, 8, 6, 1.6).bewege(0.032 * s, 1.308, 0.135))
    return wiegen(r, ("brust",))


@rezept
def knochenmann():
    w = "#ece3cd"
    f = Feld(0.0062)
    f.ball((0, 1.695, -0.012), (0.098, 0.104, 0.114), w, "glatt")
    f.ball((0, 1.635, 0.045), (0.072, 0.050, 0.058), w, "glatt", k=0.03)
    for s in (1, -1):
        f.stab((0.062 * s, 1.650, 0.080), (0.092 * s, 1.655, 0.020), 0.013, 0.010, w, "glatt", k=0.018)
        f.stab((0.075 * s, 1.625, 0.000), (0.062 * s, 1.568, 0.030), 0.014, 0.013, w, "glatt", k=0.012)
        f.stab((0.062 * s, 1.566, 0.032), (0.012 * s, 1.556, 0.082), 0.014, 0.016, w, "glatt", k=0.012)
        f.ball((0.037 * s, 1.676, 0.098), (0.029, 0.031, 0.040), w, "glatt", 0, 0.008, "-")
        f.stab((0.006 * s, 1.638, 0.118), (0.011 * s, 1.622, 0.112), 0.007, 0.009, w, "glatt", 0, 0.004, "-")
    m = f.netz(3000)
    for s in (1, -1):
        m.plus(kugel(0.027, "#0b0a0c", "glatt", 0, 12, 8).bewege(0.037 * s, 1.676, 0.072))
        m.plus(kugel(0.0075, "#ff7a2a", "glatt", 4.0, 10, 7).bewege(0.037 * s, 1.674, 0.0985))
        for i in range(4):
            x = (0.006 + i * 0.0118) * s
            z = 0.106 - (abs(x) * 9) ** 2 * 0.09
            m.plus(quader(0.0102, 0.018, 0.010, "#fbf6e6", "glatt", 0, 0.003).bewege(x, 1.600, z))
            m.plus(quader(0.0098, 0.015, 0.010, "#f3ecd8", "glatt", 0, 0.003).bewege(x, 1.5815, z - 0.005))
    m.plus(quader(0.07, 0.03, 0.03, "#0b0a0c", "glatt").bewege(0, 1.592, 0.078))
    kopf_ = kopfteil(m)
    r = Netz()
    for i in range(16):
        y = 1.515 - i * 0.034
        z = -0.020 - 0.030 * math.sin((1.5 - y) * 5.5)
        k = zylinder(0.024 + i * 0.0010, 0.022, 12, w, "glatt", 0, 0.006).bewege(0, y, z)
        k.plus(rohr([(0, y, z - 0.015), (0, y - 0.010, z - 0.048)], [0.009, 0.004], 6, w))
        for s in (1, -1):
            k.plus(rohr([(0.012 * s, y, z - 0.010), (0.042 * s, y - 0.004, z - 0.022)], [0.007, 0.004], 6, w))
        r.plus(wiegen(k, ("hals", "brust", "bauch", "huefte"), 0.03))
    for i in range(9):
        y = 1.425 - i * 0.031
        b = [0.080, 0.112, 0.132, 0.143, 0.148, 0.147, 0.142, 0.134, 0.120][i]
        lang = [180, 180, 180, 180, 178, 172, 160, 142, 118][i]
        for s in (1, -1):
            pf = []
            for j in range(9):
                a = math.radians(j / 8 * lang)
                pf.append((math.sin(a) * b * s, y - 0.020 * math.sin(a / 2) * 1.6 - 0.012 * j / 8, -0.030 - math.cos(a) * b * 0.72 + 0.010))
            r.plus(wiegen(rohr(pf, [0.0085] * 8 + [0.006], 7, w, "glatt", 0, 1.3), ("brust",)))
    r.plus(wiegen(platte([(-0.016, 0.075), (0.016, 0.075), (0.012, 0.02), (0.017, -0.05), (0, -0.085), (-0.017, -0.05), (-0.012, 0.02)], 0.014, w, "glatt", 0, 0.005).bewege(0, 1.315, 0.082), ("brust",)))
    for s in (1, -1):
        r.plus(wiegen(rohr([(0.014 * s, 1.400, 0.080), (0.075 * s, 1.418, 0.070), (0.150 * s, 1.420, 0.015)], [0.011, 0.009, 0.012], 8, w), ("brust", "schulter")))
        q = platte([(0.0, 0.05), (0.075, 0.035), (0.055, -0.03), (0.022, -0.105)], 0.010, w, "glatt", 0, 0.004)
        if s < 0:
            q.skaliere(-1, 1, 1)
        r.plus(wiegen(q.bewege(0.055 * s, 1.365, -0.115), ("brust",)))
    f = Feld(0.0075)
    for s in (1, -1):
        f.stab((0.030 * s, 0.975, -0.045), (0.118 * s, 1.035, -0.018), 0.022, 0.020, w, "glatt", k=0.02)
        f.stab((0.118 * s, 1.035, -0.018), (0.128 * s, 0.965, 0.030), 0.018, 0.018, w, "glatt", k=0.02)
        f.stab((0.128 * s, 0.965, 0.030), (0.080 * s, 0.920, 0.010), 0.020, 0.024, w, "glatt", k=0.02)
        f.stab((0.080 * s, 0.920, 0.010), (0.008 * s, 0.895, 0.040), 0.018, 0.012, w, "glatt", k=0.012)
        f.stab((0.070 * s, 0.910, 0.000), (0.040 * s, 0.850, -0.010), 0.014, 0.012, w, "glatt", k=0.012)
        f.stab((0.040 * s, 0.850, -0.010), (0.012 * s, 0.888, 0.030), 0.012, 0.010, w, "glatt", k=0.01)
    f.stab((0, 1.00, -0.050), (0, 0.900, -0.062), 0.036, 0.010, w, "glatt", k=0.02)
    r.plus(fest(f.netz(1700), "huefte"))

    def knochen(a, b, r1, r2, r3):
        g = Feld(0.0068)
        a, b = np.array(a), np.array(b)
        g.stab(a, b, r2, r2, w, "glatt")
        q = (b - a) / np.linalg.norm(b - a)
        v = np.array([0, 0, 1.0])
        for z in (1, -1):
            g.ball(a + v * r1 * 0.55 * z, r1, w, "glatt", k=0.012)
            g.ball(b + v * r3 * 0.55 * z, r3, w, "glatt", k=0.012)
        return g.netz(420)
    r.plus(paar(knochen(SCH, ELL + (SCH - ELL) * 0.05, 0.021, 0.0125, 0.017), "oberarm"))
    r.plus(paar(knochen(ELL + [0.004, 0, 0.010], HAG + [0, 0, 0.012], 0.014, 0.0085, 0.012).plus(knochen(ELL + [-0.004, 0, -0.012], HAG + [0, 0, -0.012], 0.012, 0.0075, 0.011)), "unterarm"))
    r.plus(paar(knochen(HUE + [0, 0.005, 0], KNI + [0, 0.03, 0], 0.024, 0.0165, 0.024), "oberschenkel"))
    r.plus(paar(knochen(KNI + [-0.004, 0, 0], KNO + [0, 0.02, 0], 0.023, 0.0135, 0.018).plus(knochen(KNI + [0.022, -0.03, -0.012], KNO + [0.016, 0.02, -0.004], 0.011, 0.0065, 0.011)).plus(kugel(0.022, w, "glatt", 0, 12, 8, 1.1, 0.7).bewege(*(KNI + [0, 0.018, 0.034]))), "schienbein"))
    ha = haende(w, "glatt", 0.74)
    fu = Netz()
    for i in range(5):
        x = 0.090 + i * 0.013
        fu.plus(rohr([(0.112, 0.060, -0.02), (x, 0.036, 0.045), (x + (i - 2) * 0.003, 0.022, 0.095)], [0.014, 0.0095, 0.0095], 7, w))
        fu.plus(rohr([(x + (i - 2) * 0.003, 0.020, 0.100), (x + (i - 2) * 0.004, 0.015, 0.140 - i * 0.004)], [0.0095, 0.007], 7, w))
    fu.plus(kugel(0.026, w, "glatt", 0, 12, 8, 0.9, 1.2).bewege(0.112, 0.036, -0.050))
    a, b = wiegen(fu.kopie(), ("fuss", "zeh")), wiegen(fu.spiegel(), ("fuss", "zeh"))
    r.plus(a, b)
    return [kopf_, r, ha]


@rezept
def glanzstern():
    ob = oberteil("#c9d1de", "glitzer", weite=0.98, saum=0.93, aermel="", kragen="rund", frau=True, falten=0.0008, c2="#e8ecf4")
    ro = rock("#c9d1de", "glitzer", 0.46, 1, 1.0)
    return [kopf(OLIV, "#6b4a30", "#b8545c", "#2a1a14", True, 0.95, 0.9, wimpern=True), haare("lang", "#241712", "#4b2a5c"), hals(OLIV, True),
        arme(OLIV, "haut", 0.80), haende(OLIV, "haut", 0.86), ob, ro, beine("#23232b", "stoff", 0.92), schuhe("kurz", "#c4ccd8", "#8e96a6", "#2b2d33"), ohrringe("#eef6ff"), mikro()]


def ohrringe(c):
    m = Netz()
    for s in (1, -1):
        for i in range(3):
            m.plus(kugel(0.0062 - i * 0.0008, c, "metall", 0.4, 8, 6).bewege(0.105 * s, 1.618 - i * 0.014, 0.004))
    return kopfteil(m)


def mikro():
    m = rohr([(0.106, 1.640, 0.012), (0.098, 1.600, 0.070), (0.052, 1.588, 0.112)], 0.0032, 6, "#1b1c21", "glatt")
    m.plus(kugel(0.0095, "#ff5fa8", "glatt", 1.4, 10, 7).bewege(0.048, 1.588, 0.114))
    return kopfteil(m)


@rezept
def buehnenstern():
    g = "#5d5b68"
    return [kopf(OLIV, "#5d4a38", "#b5646a", "#241812", True, 0.95, 0.9, wimpern=True), haare("pferd", "#1e1512", "#3c2230"), hals(OLIV, True),
        arme(OLIV, "haut", 0.80), haende("#2c2b33", "leder", 0.90, "#ff5fa8"),
        oberteil(g, weite=0.96, saum=0.95, aermel="", kragen="rund", frau=True, falten=0.002, c2="#77748a"),
        rock(g, "stoff", 0.24, 3, 1.0, "#6e6b7c"), beine("#2a2932", "stoff", 0.93), schuhe("hoch", "#3a3943", "#ff5fa8", "#1c1b21"),
        guertel("#2c2b33", "#ff5fa8", 1.02, 0.03, 0.94), ohrringe("#ffd1e4"), mikro()]


@rezept
def sturmjarl():
    blau = "#2c3f5c"
    schuppe = lambda p, q: q * (0.72 if (math.sin(p[0] * 210 + (int(p[1] * 60) % 2) * 1.6) + math.sin(p[1] * 377)) < -0.4 else 1.08)
    return [kopf("#e9b792", "#4d86b8", None, "#a87c3e", breit=1.05, kinn=1.25, braue_winkel=0.6), haare("zopf", "#d2a04e", "#eac57c"), bart("voll", "#b98a42"),
        hals("#e9b792"), haende("#5a4632", "leder", 1.1, "#8f98a3"),
        oberteil("#6d7683", "metall", weite=1.06, saum=0.84, aermel="lang", muster=schuppe, falten=0.001, c2="#3a2f26"),
        panzer("#59636f", "#6fc6e8", schulter="gross", tasset=False, bauch=False, beine_=False, kern="#7fe0ff"), umhang("#1f4f86", "#152f52", 1.18, 0.21, kragen="#cfc4b2"),
        hose(blau, "leder", 1.0), schuhe("hoch", "#4a3826", "#cfc4b2", "#241d16"), guertel("#3a2a1c", "#6fc6e8", 0.985, 0.05, 1.04, 2), stirnreif()]


def stirnreif():
    m = ring(0.106, 0.0075, 32, 6, "#aeb8c4", "metall", 0, 360, 1.7).skaliere(1, 1, 1.09).drehe(x=-8).bewege(0, 1.728, -0.006)
    m.plus(platte([(0, 0.026), (0.016, 0), (0, -0.026), (-0.016, 0)], 0.012, "#7fe0ff", "glatt", 1.8, 0.003).bewege(0, 1.730, 0.114))
    return kopfteil(m)


def exo_koerper(c, rand, licht):
    c2 = "#40454f"
    return [oberteil(c2, "metall", weite=0.98, saum=0.93, aermel="lang", falten=0.0008, c2=dunkler(c2, 0.7)),
        hose(dunkler(c2, 0.55), "metall", 0.95, falten=0.0008), panzer(c, rand, schulter="rund", kern=licht), schuhe("hoch", c, rand, "#26272c"),
        haende(c2, "metall", 1.12, c), handlicht(licht), leuchtlinien(licht, 2.5, False)]


def handlicht(c):
    d = (HAG - ELL) / np.linalg.norm(HAG - ELL)
    m = zylinder(0.017, 0.012, 14, c, "glatt", 3.5, 0.003)
    m.plus(ring(0.019, 0.004, 14, 6, "#d8dde4", "metall"))
    m.drehe(z=46).drehe(z=90).bewege(*(HAG + d * 0.062 + np.array([-0.020, -0.021, 0])))
    return paar(m, "hand")


@rezept
def karminexo():
    c, g, l = "#6d1f6b", "#b9c2cc", "#b8ff5a"
    h = helm_rund(c, "#10262c", g, "metall", vglanz=0.0)
    f = Feld(0.006)
    for s in (1, -1):
        f.stab((0.070 * s, 1.585, 0.105), (0.118 * s, 1.690, 0.040), 0.018, 0.012, g, "metall", k=0.01)
        f.stab((0.128 * s, 1.700, -0.03), (0.150 * s, 1.800, -0.09), 0.016, 0.003, g, "metall", k=0.01)
    f.kasten((0, 1.575, 0.118), (0.034, 0.024, 0.016), 0.010, g, "metall")
    h.plus(kopfteil(f.netz(700)))
    v = Netz()
    for s in (1, -1):
        v.plus(rohr([(0.020 * s, 1.655, 0.1545), (0.045 * s, 1.663, 0.1450), (0.070 * s, 1.678, 0.1220)], [0.0065, 0.0075, 0.003], 8, l, "glatt", 4.0))
    h.plus(kopfteil(v))
    return [h, hals("#2a2c33")] + exo_koerper(c, g, l)


@rezept
def exopilot():
    c, g, l = "#dfe4ea", "#e87a2a", "#5ab8ff"
    kr = wiegen(ring(0.098, 0.022, 28, 10, c, "metall").skaliere(1.05, 1.3, 1).drehe(x=10).bewege(0, 1.452, -0.002), ("brust",))
    return [kopf("#dba67e", "#7a4f2c", None, "#33241b", breit=0.99, braue_winkel=0.4), haare("kurz", "#33241b", "#5a4434"), hals("#dba67e"), kr,
        brille("#c98a4a", "#8ff0ff", 0.7, "eckig")] + exo_koerper(c, g, l)


@rezept
def eisenregent():
    gr, me, go = "#2c3a63", "#5d5560", "#c77b45"
    return [maske(me, go, "#ffb45a"), hals("#2a2c33"), kapuze(gr), oberteil(gr, weite=1.08, saum=0.83, aermel="lang", c2="#212c4d", falten=0.006),
        panzer(me, go, brust=False, schulter="zacken", tasset=False), hose("#2a2c38", weite=1.0), umhang("#5a2233", "#2d1420", 1.24, 0.23),
        schuhe("hoch", me, go, "#24282b"), haende(me, "metall", 1.12, go), guertel("#3a2620", go, 0.985, 0.055, 1.10, 1), spangen(go, "#ffb45a")]


def spangen(c, l):
    r = Netz()
    for s in (1, -1):
        r.plus(zylinder(0.030, 0.014, 18, c, "metall", 0, 0.005).drehe(x=78).bewege(0.082 * s, 1.418, 0.088))
        r.plus(zylinder(0.017, 0.018, 14, l, "glatt", 1.2, 0.005).drehe(x=78).bewege(0.082 * s, 1.419, 0.091))
    r.plus(rohr([(-0.082, 1.410, 0.098), (0, 1.372, 0.128), (0.082, 1.410, 0.098)], 0.0055, 6, c, "metall"))
    return wiegen(r, ("brust",))


@rezept
def rekrut():
    return [kopf(BRAUN, "#5b4030", None, "#241a14"), haare("kurz", "#241a14"), hals(BRAUN), arme(BRAUN, "haut", 0.96, 0.35), haende("#3a3f36", "leder", 1.05),
        oberteil("#6f7f5a", weite=1.05, saum=0.92, aermel="kurz"), hose("#8a7a5c", weite=1.12), schuhe("stiefel", "#5a4632", "#3d3024", "#2a241e"), guertel("#4a3a28", "#b9a06a", taschen=2)]


@rezept
def rekrutin():
    return [kopf(BLASS, "#4f8a5a", "#c4787a", "#7a3d22", True, wimpern=True), haare("pferd", "#8c4526", "#b86238"), hals(BLASS, True), arme(BLASS, "haut", 0.82, 0.35), haende("#3a3f36", "leder", 0.92),
        oberteil("#4e7f93", weite=1.0, saum=0.93, aermel="kurz", frau=True), hose("#4c4a46", weite=1.0, frau=True), schuhe("stiefel", "#6b4a34", "#45301f", "#2a241e"), guertel("#3d2f22", "#b9a06a", taschen=2)]


@rezept
def raplegende():
    return [kopf(DUNKEL, "#3a2417", None, "#15100d", breit=1.02), kappe("#f2f2f2", "#d9b24c", False), bart("kinn", "#15100d"), brille("#d9b24c", "#15161a"), hals(DUNKEL), haende(DUNKEL),
        oberteil("#7a2fd0", weite=1.32, saum=0.85, aermel="lang", c2="#f2f2f2", falten=0.0055, **streif_quer("#f2c84a", 1.17, 0.03)), wulst("#7a2fd0"), kette("#f2c84a"),
        hose("#f2f2f2", weite=1.3, streifen="#7a2fd0"), schuhe("sneaker", "#f2c84a", "#f2f2f2", "#ffffff")]


def kette(c, stern=True):
    r = Netz()
    n = 22
    for i in range(n):
        a = math.pi * i / (n - 1)
        x = math.cos(a) * 0.082
        y = 1.425 - math.sin(a) * 0.135
        z = 0.100 + math.sin(a) * 0.045
        r.plus(ring(0.0095, 0.0036, 10, 5, c, "metall").drehe(x=90 if i % 2 else 25, z=math.degrees(a)).bewege(x, y, z))
    if stern:
        u = [(math.sin(i * math.pi / 5) * (0.036 if i % 2 == 0 else 0.016), math.cos(i * math.pi / 5) * (0.036 if i % 2 == 0 else 0.016)) for i in range(10)]
        r.plus(platte(u, 0.012, c, "metall", 0.15, 0.003).bewege(0, 1.262, 0.150))
    return wiegen(r, ("brust",))


@rezept
def neonlaeufer():
    l = "#ff3fa4"
    return [kopf(OLIV, "#38e0ff", None, "#111114", breit=0.97), haare("iro", "#ff3fa4", "#ffd0ea"), visierband("#38e0ff"), hals(OLIV), arme("#30343f", "metall", 1.0, 0.3), haende("#30343f", "metall", 1.05),
        oberteil("#14151d", "leder", weite=1.12, saum=0.93, aermel="kurz", c2=l, armfarbe="#23253a", kragen="v"), leuchtlinien(l), hose("#1c1d29", "leder", 1.02, knie="#2c2e40"), schuhe("hoch", "#14151d", "#38e0ff", l, 1.2), guertel("#23253a", "#38e0ff", taschen=1)]


def visierband(c):
    m = Feld(0.0060).ball((0, 1.668, 0.006), (0.108, 0.030, 0.124), c, "glatt", 1.6).kasten((0, 1.66, -0.12), (0.3, 0.3, 0.125), 0.004, c, "glatt", 0, 0.006, "-").netz(700)
    m.plus(ring(0.108, 0.006, 30, 6, "#14151d", "glatt", 0, 360, 1.6).skaliere(1, 1, 1.12).bewege(0, 1.668, 0))
    return kopfteil(m)


@rezept
def strassenkoenig():
    return [kopf(BRAUN, "#6b4a2a", None, "#1c1410"), haare("afro", "#1c1410", "#3a2a20"), brille("#f2f2f2", "#ff8a3c", 0.3, "eckig"), hals(BRAUN), haende(BRAUN),
        reissverschluss(bauchtasche(oberteil("#ff8a3c", weite=1.3, saum=0.88, aermel="lang", c2="#1d1e24", armfarbe="#1d1e24", falten=0.006), "#ff8a3c", 0.88, "#1d1e24"), 0.88, band="#1d1e24"), wulst("#1d1e24"), kordeln("#ffffff"), hose("#3b4a2f", weite=1.3), schuhe("sneaker", "#ff8a3c", "#1d1e24", "#ffffff")]


def rueckentornister(c, l):
    m = quader(0.24, 0.34, 0.11, c, "glatt", 0, 0.035, 3).bewege(0, 1.27, -0.175)
    m.plus(quader(0.15, 0.05, 0.02, l, "glatt", 1.6, 0.008).bewege(0, 1.36, -0.235))
    for s in (1, -1):
        m.plus(zylinder(0.030, 0.26, 14, "#9aa3ad", "metall", 0, 0.012).bewege(0.075 * s, 1.24, -0.238))
        m.plus(rohr([(0.07 * s, 1.42, -0.16), (0.13 * s, 1.47, -0.06), (0.10 * s, 1.44, 0.07)], 0.012, 8, "#5a6068", "leder"))
    return fest(m, "brust")


def astro(c, akzent, visier, glut=0.0):
    return [helm_rund(c, visier, akzent, "glatt", vglanz=glut, dick=1.10), hals("#2a2c33"), oberteil(c, weite=1.30, saum=0.93, aermel="lang", c2=akzent, falten=0.007), hose(c, weite=1.4, c2=akzent, falten=0.007),
        schuhe("hoch", c, akzent, "#5a6068"), haende(akzent, "leder", 1.18, c), rueckentornister(c, akzent), guertel("#5a6068", akzent, 0.985, 0.045, 1.16),
        fest(quader(0.12, 0.075, 0.03, "#5a6068", "glatt", 0, 0.01).plus(quader(0.03, 0.016, 0.01, "#ff5a4a", "glatt", 1.5, 0.003).bewege(-0.03, 0.012, 0.016), quader(0.03, 0.016, 0.01, "#58e08a", "glatt", 1.5, 0.003).bewege(0.012, 0.012, 0.016)).bewege(0, 1.27, 0.150), "brust")]


@rezept
def astronaut():
    return astro("#eef0f2", "#ff8a3c", "#e0a33a")


@rezept
def sternenforscher():
    return astro("#2a3560", "#58e0c8", "#58e0c8", 0.5) + [leuchtlinien("#58e0c8", 2.2)]


@rezept
def ninja():
    return [kopf(BLASS, "#2c2420", None, "#1a1512", braue_winkel=0.8), tuch("#22242e"), hals("#22242e"), oberteil("#22242e", weite=1.05, saum=0.86, aermel="lang", kragen="v", c2="#8e1f2f"), schal("#b3283a"),
        hose("#1b1d26", weite=1.12, c2="#8e1f2f"), schuhe("stiefel", "#22242e", "#8e1f2f", "#15161b"), haende("#22242e", "stoff", 1.03, "#4a4d5a"), guertel("#8e1f2f", "#4a4d5a", 0.985, 0.05, 1.05), klinge()]


def klinge():
    m = quader(0.035, 0.62, 0.022, "#15161b", "leder", 0, 0.008).plus(zylinder(0.030, 0.012, 14, "#c9a24a", "metall").bewege(0, 0.32, 0), zylinder(0.014, 0.20, 10, "#8e1f2f", "stoff").bewege(0, 0.42, 0))
    return fest(m.drehe(z=38).bewege(0.02, 1.26, -0.165), "brust")


@rezept
def ritter():
    h = helm_rund("#a9b2bd", None, "#d9b24c", kamm="#2f5fc4")
    f = Netz()
    for s in (1, -1):
        f.plus(rohr([(0.016 * s, 1.672, 0.146), (0.050 * s, 1.674, 0.132), (0.082 * s, 1.680, 0.100)], 0.0075, 6, "#0d0e12", "glatt"))
    f.plus(quader(0.014, 0.19, 0.016, "#d9b24c", "metall", 0, 0.004).bewege(0, 1.64, 0.146))
    for i in range(4):
        for s in (1, -1):
            f.plus(kugel(0.0055, "#0d0e12", "glatt", 0, 6, 5).bewege((0.024 + (i % 2) * 0.018) * s, 1.605 - (i // 2) * 0.020, 0.134 - (i % 2) * 0.008))
    h.plus(kopfteil(f))
    return [h, hals("#4a5058"), oberteil("#6d757f", "metall", weite=1.0, saum=0.90, aermel="lang", falten=0.001), panzer("#a9b2bd", "#d9b24c", schulter="gross"), hose("#4a5058", "metall", 0.98), schuhe("hoch", "#a9b2bd", "#d9b24c", "#2a2c31"),
        haende("#8b949f", "metall", 1.1, "#a9b2bd"), umhang("#2f5fc4", "#1d3d82", 1.05)]


@rezept
def koenig():
    herm = lambda p, q: q
    return [kopf("#e8b48f", "#4b6a8a", None, "#d8d2c6"), haare("welle_lang", "#d8d2c6", "#f2eee4"), bart("voll", "#d8d2c6"), krone(), hals("#e8b48f"), haende("#f2eee4", "stoff", 1.04, "#f0c24a"),
        oberteil("#7a1f3d", weite=1.14, saum=0.82, aermel="lang", c2="#f0c24a", falten=0.005, **streif_mitte("#f0c24a")), umhang("#a3203f", "#f2eee4", 1.28, 0.24, kragen="#f7f3ea"), hose("#3a2433", weite=1.05), schuhe("hoch", "#4a2a1c", "#f0c24a", "#241711"),
        guertel("#4a2a1c", "#f0c24a", 0.985, 0.055, 1.12)]


def streif_mitte(c):
    c = farbe(c)
    return {"muster": lambda p, q: c if abs(p[0]) < 0.018 and p[2] > 0 or p[1] < 0.845 else q, "ebenen": [((0.018, 0, 0), (1, 0, 0)), ((-0.018, 0, 0), (1, 0, 0)), ((0, 0.845, 0), (0, 1, 0))]}


@rezept
def roboter():
    w, o = "#dfe4ea", "#ff9a2e"
    f = Feld(0.0070)
    f.kasten((0, 1.675, 0.0), (0.118, 0.105, 0.108), 0.045, w, "glatt")
    f.kasten((0, 1.672, 0.110), (0.094, 0.066, 0.020), 0.020, "#14161c", "glatt", k=0.004)
    m = f.netz(1700)
    for s in (1, -1):
        m.plus(platte(rundeck(0.034, 0.044, 0.014), 0.008, "#5ff0ff", "glatt", 3.5, 0.002).bewege(0.040 * s, 1.682, 0.131))
        m.plus(zylinder(0.040, 0.028, 18, o, "glatt", 0, 0.008).drehe(z=90).bewege(0.124 * s, 1.675, 0))
    m.plus(rohr([(-0.022, 1.632, 0.131), (0, 1.625, 0.132), (0.022, 1.632, 0.131)], 0.0040, 6, "#5ff0ff", "glatt", 3.5))
    m.plus(rohr([(0.05, 1.775, 0), (0.055, 1.850, -0.01)], 0.0050, 6, "#7c8590", "metall"), kugel(0.015, o, "glatt", 2.0, 10, 7).bewege(0.055, 1.858, -0.01))
    hg = wiegen(rohr([(0, 1.42 + i * 0.012, -0.008) for i in range(13)], [0.040 if i % 2 else 0.050 for i in range(13)], 14, "#4a5058", "metall"), ("hals", "brust", "kopf"))
    return [kopfteil(m), hg, arme("#4a5058", "metall", 0.9), hose("#4a5058", "metall", 0.85, falten=0.0), panzer(w, o, "glatt", schulter="rund", kern="#5ff0ff"), schuhe("hoch", w, o, "#3a3f46"), haende("#4a5058", "metall", 1.15, w)]


@rezept
def pirat():
    return [kopf(OLIV, "#3d6b5a", None, "#3a1f14", braue_winkel=0.5), haare("welle_lang", "#3a1f14", "#5c3322"), bart("kinn", "#3a1f14"), dreispitz(), augenklappe(), hals(OLIV), haende(OLIV),
        oberteil("#7c1f2b", weite=1.18, saum=0.78, aermel="lang", c2="#d9b24c", falten=0.0055, kragen="v", **streif_mitte("#efe6d2")), hose("#3d3a34", weite=1.15), schuhe("hoch", "#33241a", "#5a4030", "#1e1712"), guertel("#33241a", "#d9b24c", 0.985, 0.065, 1.16)]


def augenklappe():
    m = platte(rundeck(0.044, 0.042, 0.018), 0.008, "#15120f", "leder", 0, 0.003).drehe(y=12).bewege(0.037, 1.664, 0.116)
    m.plus(rohr([(0.055, 1.680, 0.110), (0.10, 1.71, 0.03), (0.07, 1.73, -0.09)], 0.0035, 6, "#15120f", "leder"), rohr([(0.018, 1.682, 0.118), (-0.05, 1.735, 0.090), (-0.10, 1.755, 0.0)], 0.0035, 6, "#15120f", "leder"))
    return kopfteil(m)


@rezept
def feuerwehr():
    g = farbe("#e8e23c")

    def streif(p, q):
        return g if any(abs(p[1] - y) < 0.016 for y in (1.02, 1.22)) and abs(p[0]) < 0.2 or abs(p[1] - 0.33) < 0.016 else q
    h = hose("#2a2d36", weite=1.32)
    e = [((0, y + d, 0), (0, 1, 0)) for y in (0.33, 1.02, 1.22) for d in (-0.016, 0.016)]
    h.bemale(streif, e)
    return [kopf(BLASS, "#4a7a9a", None, "#8a5a2c"), haare("kurz", "#8a5a2c"), helm_schirm(), bart("schnurr", "#8a5a2c"), hals(BLASS), oberteil("#2a2d36", weite=1.28, saum=0.86, aermel="lang", c2="#e8e23c", falten=0.0045, muster=streif, ebenen=e), h,
        schuhe("stiefel", "#1a1b20", "#e8e23c", "#c8342c"), haende("#c8342c", "leder", 1.12, "#2a2d36"), guertel("#c8342c", "#e8e2c8", 0.985, 0.045, 1.18, 1)]


@rezept
def agent():
    def anzug(p, q):
        if p[2] > 0.02 and p[1] > 1.18 and abs(p[0]) < (p[1] - 1.18) * 0.27:
            return farbe("#f4f4f4")
        return q
    return [kopf("#e2ad87", "#4b5a66", None, "#1f1813", kinn=1.15), haare("kurz", "#1f1813"), brille("#15161a", "#15161a", 0, "eckig"), hals("#e2ad87"), haende("#e2ad87"), revers(oberteil("#2b3040", weite=1.10, saum=0.86, aermel="lang", c2="#f4f4f4", kragen="v", falten=0.0025, muster=anzug, ebenen=[((0, 1.18, 0), (1, -0.27, 0)), ((0, 1.18, 0), (1, 0.27, 0)), ((0, 1.18, 0), (0, 1, 0))]), "#2b3040", krawatte="#b3283a", tuch_="#f4f4f4"),
        hose("#2b3040", weite=1.05, buendchen=False, falten=0.003), schuhe("sneaker", "#14151a", "#14151a", "#0f1013"), headset_klein()]


def headset_klein():
    return kopfteil(kugel(0.010, "#15161a", "glatt", 0, 8, 6).bewege(0.108, 1.655, 0.004).plus(rohr([(0.108, 1.648, 0.0), (0.104, 1.60, -0.02), (0.080, 1.55, -0.03)], 0.0025, 5, "#c8ccd2", "glatt")))


def kittelbesatz(ob):
    m = revers(ob, "#e6eaee", "#58c08a", 1.13, 0.24, "#8e9aa6", 4, None, False, 0.70, 0.052)
    s = Schneider(m)
    for k in (1, -1):
        s.tasche(0.092 * k, 0.905, 0.088, 0.105, "#e9edf0", "#dfe5ea")
    s.tasche(0.082, 1.285, 0.060, 0.062, "#e9edf0", "#dfe5ea")
    p, _ = s.tiefe(0.082, 1.318)
    s.dran(rohr([p + [-0.010, -0.018, 0.012], p + [-0.010, 0.022, 0.013]], 0.0042, 8, "#2f7fd0", "glatt"), rohr([p + [0.006, -0.018, 0.012], p + [0.006, 0.018, 0.013]], 0.0042, 8, "#7dffb0", "glatt", 1.6))
    return s.fertig()


@rezept
def forscherin():
    def kittel(p, q):
        return farbe("#58c08a") if p[2] > 0.02 and p[1] > 1.13 and abs(p[0]) < (p[1] - 1.13) * 0.24 else q
    return [kopf("#c98d64", "#3d2a1c", "#a8574f", "#1a1210", True, wimpern=True), haare("dutt", "#1a1210", "#3a2a24"), brille("#c9a24a", "#cfe8f4", 0.1), hals("#c98d64", True), haende("#58c0c0", "glatt", 0.92), kittelbesatz(oberteil("#f3f5f6", weite=1.26, saum=0.70, aermel="lang", frau=True, kragen="v", muster=kittel, falten=0.004, ebenen=[((0, 1.13, 0), (1, -0.24, 0)), ((0, 1.13, 0), (1, 0.24, 0)), ((0, 1.13, 0), (0, 1, 0))])),
        hose("#4a5668", weite=0.98, frau=True), schuhe("sneaker", "#f3f5f6", "#58c08a", "#ffffff")]


@rezept
def sportler():
    def nr(p, q):
        return farbe("#ffffff") if p[2] < 0 and abs(p[0]) < 0.012 and 1.12 < p[1] < 1.32 or abs(p[1] - 0.93) < 0.012 else q
    return [kopf(DUNKEL, "#3a2417", None, "#15100d"), haare("kurz", "#15100d", "#2a201a"), stirnband("#ffffff"), hals(DUNKEL), arme(DUNKEL, "haut", 1.05), haende(DUNKEL), oberteil("#1f9a5a", weite=1.16, saum=0.89, aermel="", kragen="traeger", c2="#ffffff", muster=nr, ebenen=[((x, 0, 0), (1, 0, 0)) for x in (0.012, -0.012)] + [((0, y, 0), (0, 1, 0)) for y in (0.918, 0.942, 1.12, 1.32)]),
        hose("#1f9a5a", weite=1.35, bis="knie", c2="#ffffff"), beine(DUNKEL, "haut", 1.03), schuhe("sneaker", "#ffffff", "#1f9a5a", "#ffd23c"), paar(ring(0.036, 0.010, 18, 8, "#ffffff", "stoff", 0, 360, 1.8).drehe(z=46).bewege(*(HAG + (ELL - HAG) * 0.12)), "unterarm")]


def stirnband(c):
    return kopfteil(ring(0.104, 0.009, 34, 8, c, "stoff", 0, 360, 1.9).skaliere(1, 1, 1.12).drehe(x=-9).bewege(0, 1.722, -0.006))


@rezept
def zockerin():
    return [kopf(BLASS, "#a04fd0", "#d0607a", "#5a2a7a", True, wimpern=True), haare("welle_lang", "#7a3fc0", "#ff7ad0"), kopfhoerer("#f2f2f6", "#ff7ad0"), katzenohren("#f2f2f6", "#ff7ad0"), hals(BLASS, True), haende(BLASS, "haut", 0.88), oberteil("#f2f2f6", weite=1.34, saum=0.82, aermel="lang", c2="#ff7ad0", armfarbe="#7a3fc0", frau=True, falten=0.006), wulst("#7a3fc0"),
        hose("#2a2a3a", weite=0.95, frau=True), schuhe("sneaker", "#ff7ad0", "#f2f2f6", "#ffffff", 0.3)]


def katzenohren(c, l):
    m = Netz()
    for s in (1, -1):
        m.plus(platte([(-0.030, 0), (0.030, 0), (0.008, 0.058)], 0.016, c, "glatt", 0, 0.005).drehe(z=-20 * s).bewege(0.066 * s, 1.806, -0.010))
        m.plus(platte([(-0.017, 0.008), (0.017, 0.008), (0.005, 0.040)], 0.020, l, "glatt", 1.8, 0.003).drehe(z=-20 * s).bewege(0.066 * s, 1.806, -0.010))
    return kopfteil(m)


@rezept
def waldwaechterin():
    f = Feld(0.006)
    for s in (1, -1):
        f.stab((0.100 * s, 1.655, -0.010), (0.170 * s, 1.700, -0.045), 0.020, 0.003, BLASS, "haut", 0, 0.01, "+", (1, 1, 0.5))
    return [kopf(BLASS, "#4fb07a", "#c07a74", "#b88a4a", True, ohren=False, wimpern=True), kopfteil(f.netz(400)), haare("welle_lang", "#d9b46a", "#f2dca0"), hals(BLASS, True), haende("#5a4630", "leder", 0.95, "#c9a24a"), oberteil("#3f6b45", "leder", weite=1.02, saum=0.84, aermel="lang", c2="#5a4630", frau=True, kragen="v"),
        panzer("#6f8a4a", "#c9a24a", "leder", brust=False, schulter="rund", beine_=False, tasset=True), hose("#5a4a36", "leder", 0.98, frau=True), schuhe("hoch", "#5a4630", "#c9a24a", "#2c231a"), umhang("#2f5538", "#1d3624", 1.08, 0.18), guertel("#5a4630", "#c9a24a", taschen=1)]


def element(c, c2, l, haarart, hautf, augen, stoff="fels"):
    adern = lambda p, q: farbe(l) if abs(math.sin(p[0] * 34 + math.sin(p[1] * 27) * 2.1) * math.cos(p[1] * 21 + p[2] * 17)) < 0.05 else q
    ob = oberteil(c2, stoff, weite=1.05, saum=0.88, aermel="lang", falten=0.002, muster=adern)
    ho = hose(c2, stoff, 1.02, falten=0.002).faerbe(adern)
    for m in (ob, ho):
        m.g[np.linalg.norm(m.c - farbe(l), axis=1) < 0.02] = 2.6
    return [kopf(hautf, augen, dunkler(hautf, 0.7), l, braue_winkel=0.9), haare(haarart, c, l), hals(hautf), ob, ho, panzer(c, l, stoff if stoff != "fels" else "metall", schulter="zacken", kern=l, bauch=False), schuhe("hoch", c, l, dunkler(c2, 0.6)), haende(c, "metall", 1.12, l), guertel(dunkler(c2, 0.6), l, glanz=1.0)]


@rezept
def eiskrieger():
    return element("#a8dcf2", "#2f5f86", "#c8f6ff", "stachel", "#c4dcea", "#3aa8ff", "glatt") + [umhang("#dff2fa", "#8ec4de", 1.1, kragen="#ffffff")]


@rezept
def lavakrieger():
    return element("#3a2a2a", "#241a1c", "#ff6a1e", "stachel", "#6a3a30", "#ffb03a")


@rezept
def samurai():
    r, g = "#a3242c", "#d9b24c"
    h = helm_schirm("#23242c", g)
    f = Netz()
    for s in (1, -1):
        f.plus(rohr([(0.018 * s, 1.775, 0.135), (0.075 * s, 1.835, 0.130), (0.105 * s, 1.925, 0.095)], [0.012, 0.011, 0.002], 8, g, "metall", 0, 0.5))
        for i in range(3):
            f.plus(quader(0.012, 0.036, 0.17 - i * 0.012, r if i % 2 else "#23242c", "metall", 0, 0.004).drehe(z=24 * s).bewege((0.148 + i * 0.014) * s, 1.655 - i * 0.030, -0.045))
    h.plus(kopfteil(f))
    return [kopf(BLASS, "#33241b", None, "#15100d", braue_winkel=0.9), bart("kinn", "#15100d"), h, hals(BLASS), oberteil("#23242c", weite=1.12, saum=0.90, aermel="lang", c2=r, kragen="v"), panzer(r, g, schulter="gross"), hose("#23242c", weite=1.35), schuhe("stiefel", "#23242c", r, "#15151a"), haende("#33241b", "leder", 1.06, r), klinge(), guertel("#23242c", g, 0.985, 0.05, 1.08)]


if __name__ == "__main__":
    wahl = argumente() or list(REZEPTE)
    for n in wahl:
        t = time.time()
        fertigen(n, REZEPTE[n]())
        print(n, round(time.time() - t, 1), "s", flush=True)
