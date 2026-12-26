import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from basis import *

D, M, H = "#2b2e35", "#8d96a1", "#7a5230"
ROT, GELB, BLAU = "#c8342c", "#f0b93a", "#3f8fd8"
A = {}


def ding(fn):
    A[fn.__name__] = fn
    return fn


def lauf(r, a, b, c=M, st="metall", y=0.0, seg=14):
    return rohr([(0, y, a), (0, y, b)], r, seg, c, st)


def griff(z=0.0, y=-0.055, c=D, w=-16):
    return platte([(-0.020, 0.05), (0.022, 0.05), (0.026, -0.045), (0.018, -0.060), (-0.018, -0.060), (-0.022, -0.035)], 0.030, c, "leder", 0, 0.008).drehe(y=-90).drehe(x=w).bewege(0, y, z)


def abzug(z=0.045, y=-0.030):
    m = rohr([(0, y + 0.018, z - 0.026), (0, y - 0.010, z - 0.022), (0, y - 0.014, z + 0.012), (0, y + 0.018, z + 0.022)], 0.0040, 6, D, "metall")
    return m.plus(rohr([(0, y + 0.016, z), (0, y, z - 0.004)], 0.0035, 6, M, "metall"))


def kasten_z(b, h, z0, z1, y, c, st="metall", fase=0.007, oben=1.0):
    return quader(b, h, z1 - z0, c, st, 0, fase, 2, oben, 1.0).bewege(0, y, (z0 + z1) / 2)


@ding
def pistole():
    m = kasten_z(0.036, 0.040, -0.055, 0.175, 0.032, D, oben=0.8)
    m.plus(kasten_z(0.030, 0.030, -0.045, 0.165, 0.004, "#4a4f59", "glatt"), lauf(0.0085, 0.15, 0.192, M, y=0.034), griff(-0.020), abzug())
    for i in range(5):
        m.plus(quader(0.039, 0.026, 0.004, "#15171b", "metall", 0, 0.001).bewege(0, 0.034, -0.045 + i * 0.010))
    m.plus(quader(0.006, 0.012, 0.012, "#ff8a3c", "glatt", 1.0, 0.002).bewege(0, 0.058, 0.165), quader(0.020, 0.011, 0.012, "#15171b", "metall", 0, 0.002).bewege(0, 0.056, -0.045), quader(0.026, 0.012, 0.044, GELB, "glatt", 0, 0.004).drehe(x=-16).bewege(0, -0.118, -0.038))
    return m


@ding
def mp():
    m = kasten_z(0.044, 0.062, -0.10, 0.17, 0.028, "#3d5a73", "glatt", 0.012)
    m.plus(kasten_z(0.048, 0.022, -0.09, 0.15, 0.062, D), griff(-0.030), abzug(0.032), lauf(0.012, 0.16, 0.235, M, y=0.030), lauf(0.018, 0.225, 0.262, D, y=0.030))
    m.plus(quader(0.028, 0.150, 0.040, D, "metall", 0, 0.006).drehe(x=6).bewege(0, -0.068, 0.085), quader(0.032, 0.018, 0.046, GELB, "glatt", 0, 0.005).drehe(x=6).bewege(0, -0.140, 0.078))
    m.plus(rohr([(0.014, 0.040, -0.09), (0.014, 0.040, -0.235), (0.0, 0.010, -0.245), (0, -0.050, -0.240)], 0.0065, 8, M, "metall"), rohr([(-0.014, 0.040, -0.09), (-0.014, 0.040, -0.235), (0, 0.010, -0.245)], 0.0065, 8, M, "metall"))
    for i in range(4):
        m.plus(quader(0.050, 0.010, 0.016, "#15171b", "metall", 0, 0.002).bewege(0, 0.030, 0.07 + i * 0.024))
    m.plus(quader(0.010, 0.022, 0.012, "#ff8a3c", "glatt", 0.8, 0.002).bewege(0, 0.083, 0.14))
    return m


@ding
def sturmgewehr():
    c = "#5b6b48"
    m = kasten_z(0.044, 0.060, -0.09, 0.16, 0.030, D, oben=0.85)
    m.plus(kasten_z(0.050, 0.050, 0.15, 0.39, 0.032, c, "glatt", 0.012), lauf(0.0105, 0.38, 0.54, M, y=0.034), lauf(0.0165, 0.525, 0.585, D, y=0.034), griff(-0.045), abzug(0.018))
    m.plus(platte([(0.0, 0.03), (0.17, 0.028), (0.20, 0.040), (0.21, -0.085), (0.185, -0.090), (0.12, -0.032), (0.0, -0.022)], 0.036, c, "glatt", 0, 0.010).drehe(y=90).bewege(0, 0.028, -0.085))
    ma = haut([[(x, y - 0.045 * i, z + 0.012 * i * i * 0.5) for x, y, z in ((-0.013, -0.0, 0.055), (0.013, 0, 0.055), (0.013, 0, 0.110), (-0.013, 0, 0.110))] for i in range(5)], "#33373f", "metall", 0, 50, True)
    m.plus(ma, kasten_z(0.024, 0.012, -0.06, 0.34, 0.068, "#15171b"))
    for i in range(5):
        for s in (1, -1):
            m.plus(quader(0.006, 0.014, 0.026, "#15171b", "metall", 0, 0.002).bewege(0.025 * s, 0.036, 0.185 + i * 0.042))
    m.plus(quader(0.034, 0.036, 0.075, D, "metall", 0, 0.008).bewege(0, 0.096, 0.02), zylinder(0.012, 0.004, 14, "#ff5a4a", "glatt", 1.5, 0.001).drehe(x=90).bewege(0, 0.098, -0.019), rohr([(0, 0.072, 0.31), (0, 0.098, 0.31)], 0.005, 6, D, "metall"))
    return m


@ding
def schrotflinte():
    m = kasten_z(0.046, 0.064, -0.07, 0.13, 0.028, M, oben=0.85)
    m.plus(lauf(0.0150, 0.12, 0.56, D, y=0.044), lauf(0.0125, 0.12, 0.50, D, y=0.012), griff(-0.045, c=H), abzug(0.018))
    m.plus(platte([(0, 0.024), (0.24, 0.006), (0.25, -0.100), (0.23, -0.104), (0.10, -0.040), (0, -0.030)], 0.040, H, "holz", 0, 0.012).drehe(y=90).bewege(0, 0.026, -0.060))
    f = [[(math.cos(a / 14 * math.tau) * (0.027 if i % 2 else 0.031), 0.014 + math.sin(a / 14 * math.tau) * (0.024 if i % 2 else 0.028), 0.215 + i * 0.016) for a in range(14)] for i in range(10)]
    m.plus(haut(f, H, "holz", 0, 40), kugel(0.006, "#ffd23c", "metall", 0.3, 8, 6).bewege(0, 0.063, 0.545), quader(0.030, 0.014, 0.03, "#15171b", "metall", 0, 0.003).bewege(0, 0.030, 0.545))
    for i in range(4):
        m.plus(zylinder(0.0085, 0.030, 10, ROT, "glatt", 0, 0.002).bewege(0.031, 0.030, -0.035 + i * 0.022), zylinder(0.0088, 0.008, 10, "#d9b24c", "metall", 0, 0.001).bewege(0.031, 0.012, -0.035 + i * 0.022))
    return m


@ding
def scharfschuetze():
    c = "#4a5a6b"
    m = kasten_z(0.042, 0.056, -0.08, 0.17, 0.028, D, oben=0.85)
    m.plus(lauf(0.0125, 0.16, 0.74, M, y=0.034), kasten_z(0.044, 0.040, 0.15, 0.36, 0.018, c, "glatt", 0.012), griff(-0.045), abzug(0.018))
    m.plus(platte([(0, 0.030), (0.10, 0.026), (0.12, 0.048), (0.27, 0.048), (0.285, -0.095), (0.26, -0.098), (0.13, -0.030), (0, -0.024)], 0.038, c, "glatt", 0, 0.011).drehe(y=90).bewege(0, 0.024, -0.075))
    for i in range(3):
        m.plus(ring(0.018, 0.006, 14, 6, D, "metall").drehe(x=90).bewege(0, 0.034, 0.70 + i * 0.022))
    m.plus(dreher([(0, -0.13), (0.021, -0.13), (0.023, -0.075), (0.0145, -0.05), (0.0145, 0.055), (0.027, 0.09), (0.027, 0.145), (0, 0.145)], 18, "#1a1c21", "metall").drehe(x=90).bewege(0, 0.098, 0.04))
    m.plus(zylinder(0.024, 0.003, 18, "#58b8ff", "glatt", 0.8, 0.001).drehe(x=90).bewege(0, 0.098, 0.186), zylinder(0.018, 0.003, 18, "#58b8ff", "glatt", 0.4, 0.001).drehe(x=90).bewege(0, 0.098, -0.091))
    for z in (0.0, 0.07):
        m.plus(quader(0.020, 0.034, 0.016, D, "metall", 0, 0.003).bewege(0, 0.068, z))
    m.plus(rohr([(0.020, 0.040, 0.0), (0.050, 0.034, -0.004), (0.056, 0.026, -0.006)], [0.005, 0.005, 0.009], 8, M, "metall"), quader(0.028, 0.055, 0.07, "#15171b", "metall", 0, 0.006).bewege(0, -0.020, 0.10))
    for s in (1, -1):
        m.plus(rohr([(0.010 * s, 0.005, 0.34), (0.022 * s, -0.012, 0.20)], 0.006, 6, M, "metall"))
    return m


@ding
def raketenwerfer():
    c = "#4d6148"
    m = dreher([(0.050, -0.36), (0.062, -0.37), (0.066, -0.33), (0.046, -0.26), (0.046, 0.34), (0.060, 0.37), (0.060, 0.44), (0.050, 0.445), (0.042, 0.42), (0.042, -0.33)], 22, c, "glatt", 0, 40, False).drehe(x=90).bewege(0, 0.045, 0)
    m.plus(griff(-0.02), griff(0.20, c=c, w=6), abzug(0.040))
    for z in (-0.16, 0.10, 0.28):
        m.plus(ring(0.047, 0.007, 22, 6, D, "metall").drehe(x=90).bewege(0, 0.045, z))
    m.plus(quader(0.020, 0.07, 0.10, D, "metall", 0, 0.005).bewege(-0.055, 0.075, 0.06), platte(rundeck(0.030, 0.030, 0.006), 0.004, "#7dffb0", "glatt", 1.2, 0.001).bewege(-0.055, 0.115, 0.05))
    m.plus(rakete().bewege(0, 0.045, 0.34))
    for i in range(4):
        m.plus(quader(0.016, 0.002, 0.030, GELB if i % 2 else "#15171b", "glatt", 0, 0.0005).bewege(0, 0.092, 0.17 + i * 0.030))
    return m


@ding
def rakete():
    m = dreher([(0, -0.12), (0.020, -0.12), (0.026, -0.09), (0.028, 0.06), (0.020, 0.11), (0, 0.145)], 16, "#d8dde4", "glatt").drehe(x=90)
    m.plus(dreher([(0.0285, 0.055), (0.0205, 0.112), (0, 0.147)], 16, ROT, "glatt", 0, 40, False).drehe(x=90))
    for i in range(4):
        m.plus(platte([(0.02, -0.115), (0.056, -0.13), (0.056, -0.08), (0.022, -0.04)], 0.004, ROT, "glatt", 0, 0.001).drehe(x=90).drehe(z=90 * i + 45))
    return m


def flasche(c, hoch, breit, deckel="#d9b24c", glanz=1.2):
    m = dreher([(0, 0), (breit * 0.88, 0), (breit, 0.012), (breit, hoch * 0.52), (breit * 0.42, hoch * 0.72), (breit * 0.40, hoch * 0.86), (0, hoch * 0.86)], 20, c, "glatt", glanz)
    m.plus(zylinder(breit * 0.46, hoch * 0.14, 14, deckel, "metall", 0, 0.004).bewege(0, hoch * 0.92, 0), ring(breit * 1.01, 0.006, 22, 6, deckel, "metall").bewege(0, hoch * 0.12, 0), ring(breit * 1.01, 0.006, 22, 6, deckel, "metall").bewege(0, hoch * 0.46, 0))
    u = [(0, 0.030), (0.024, 0.020), (0.022, -0.012), (0, -0.032), (-0.022, -0.012), (-0.024, 0.020)]
    return m.plus(platte([(x * breit / 0.05, y * breit / 0.05) for x, y in u], 0.008, "#ffffff", "glatt", 0.5, 0.002).bewege(0, hoch * 0.29, breit))


@ding
def schild_klein():
    return flasche("#4fb8ff", 0.17, 0.042)


@ding
def schild_gross():
    m = flasche("#3f7dff", 0.27, 0.068, "#d8dde4", 1.5)
    return m.plus(rohr([(0.062, 0.06, 0), (0.105, 0.09, 0), (0.105, 0.15, 0), (0.055, 0.17, 0)], 0.008, 8, "#d8dde4", "metall"))


@ding
def verband():
    m = Netz()
    for i, x in enumerate((-0.045, 0.045, 0.0)):
        y = 0.040 if i < 2 else 0.112
        r_ = zylinder(0.040, 0.075, 20, "#f4efe4", "stoff", 0, 0.006).plus(zylinder(0.014, 0.078, 12, "#cdbfa6", "stoff", 0, 0.002)).drehe(x=90).bewege(x, y, 0)
        m.plus(r_, quader(0.034, 0.012, 0.002, ROT, "glatt", 0, 0.0005).bewege(x, y + 0.0, 0.0385), quader(0.012, 0.034, 0.002, ROT, "glatt", 0, 0.0005).bewege(x, y, 0.0386))
    return m


@ding
def medikit():
    m = quader(0.30, 0.20, 0.11, "#f2f2f0", "glatt", 0, 0.025, 3).bewege(0, 0.10, 0)
    m.plus(quader(0.305, 0.012, 0.115, "#b9bfc7", "metall", 0, 0.003).bewege(0, 0.115, 0), quader(0.090, 0.030, 0.010, ROT, "glatt", 0.3, 0.004).bewege(0, 0.085, 0.056), quader(0.030, 0.090, 0.010, ROT, "glatt", 0.3, 0.004).bewege(0, 0.085, 0.0565))
    m.plus(rohr([(-0.055, 0.195, 0), (-0.050, 0.235, 0), (0.050, 0.235, 0), (0.055, 0.195, 0)], 0.010, 8, D, "leder"))
    for s in (1, -1):
        m.plus(quader(0.026, 0.040, 0.012, "#8d96a1", "metall", 0, 0.003).bewege(0.105 * s, 0.115, 0.057))
    return m


def munition(c, patrone, zahl):
    m = quader(0.24, 0.12, 0.15, c, "glatt", 0, 0.012).bewege(0, 0.06, 0)
    m.plus(quader(0.25, 0.020, 0.16, dunkel(c), "glatt", 0, 0.005).bewege(0, 0.118, 0), quader(0.13, 0.05, 0.004, "#f4efe4", "glatt", 0, 0.002).bewege(0, 0.060, 0.076))
    for i in range(zahl):
        m.plus(patrone().bewege((i - (zahl - 1) / 2) * 0.034, 0.128, 0))
    return m


def dunkel(c):
    return farbe(c) * 0.7


def patrone(r_, h, spitze):
    return lambda: dreher([(0, 0), (r_, 0), (r_, h * 0.62), (r_ * 0.75, h * 0.70), (r_ * 0.7, h * 0.85), (0, h)], 12, "#d9b24c", "metall").plus(dreher([(r_ * 0.76, h * 0.70), (r_ * 0.71, h * 0.85), (0, h * 1.005)], 12, spitze, "metall", 0, 40, False))


@ding
def mun_leicht():
    return munition("#c99a3a", patrone(0.010, 0.055, "#c77b45"), 5)


@ding
def mun_mittel():
    return munition("#5b7a48", patrone(0.012, 0.085, "#c77b45"), 5)


@ding
def mun_schrot():
    return munition("#a83a30", lambda: zylinder(0.014, 0.07, 12, ROT, "glatt", 0, 0.003).bewege(0, 0.045, 0).plus(zylinder(0.0145, 0.018, 12, "#d9b24c", "metall", 0, 0.002).bewege(0, 0.010, 0)), 5)


@ding
def mun_schwer():
    return munition("#4a5a7a", patrone(0.015, 0.125, "#8d96a1"), 4)


@ding
def mun_rakete():
    m = quader(0.30, 0.10, 0.18, "#5d5548", "holz", 0, 0.008).bewege(0, 0.05, 0)
    for x in (-0.07, 0.07):
        m.plus(rakete().bewege(x, 0.115, 0))
    return m


@ding
def mat_holz():
    m = Netz()
    for i, (x, y, w) in enumerate(((-0.07, 0.03, 0), (0.07, 0.03, 3), (0.0, 0.085, -7), (-0.02, 0.135, 22))):
        m.plus(quader(0.12, 0.045, 0.52, ["#a8743f", "#96632f", "#b98350", "#a06c3a"][i], "holz", 0, 0.008).drehe(y=w).bewege(x, y, 0))
    return m


@ding
def mat_stein():
    m = Netz()
    for i, (x, y, z, w) in enumerate(((-0.1, 0.05, -0.05, 0), (0.1, 0.05, -0.05, 4), (0, 0.05, 0.10, -6), (0, 0.15, 0.0, 20))):
        m.plus(quader(0.19, 0.095, 0.12, ["#a8593f", "#98503a", "#b0624a", "#a45a44"][i], "ziegel", 0, 0.012).drehe(y=w).bewege(x, y, z))
    return m


@ding
def mat_metall():
    m = Netz()
    for i in range(3):
        u = [(-0.045, 0), (0.045, 0), (0.045, 0.012), (0.010, 0.018), (0.010, 0.052), (0.045, 0.058), (0.045, 0.070), (-0.045, 0.070), (-0.045, 0.058), (-0.010, 0.052), (-0.010, 0.018), (-0.045, 0.012)]
        m.plus(platte(u, 0.50, "#8d96a1", "metall", 0, 0.003).drehe(y=i * 9 - 9).bewege((i - 1) * 0.10 if i < 2 else 0.0, 0.0 if i < 2 else 0.072, 0))
    return m


@ding
def muenze():
    return zylinder(0.13, 0.030, 28, "#f0b93a", "metall", 0.25, 0.008).plus(ring(0.105, 0.008, 28, 6, "#ffdf80", "metall", 0.3).bewege(0, 0.015, 0), ring(0.105, 0.008, 28, 6, "#ffdf80", "metall", 0.3).bewege(0, -0.015, 0), kronenplatte(0.8).drehe(x=-90).bewege(0, 0.016, 0.012)).drehe(x=90).bewege(0, 0.13, 0)


def kronenplatte(k=1.0, c="#ffdf80"):
    u = [(-0.07, -0.04), (0.07, -0.04), (0.085, 0.045), (0.042, 0.005), (0, 0.065), (-0.042, 0.005), (-0.085, 0.045)]
    return platte([(x * k, y * k) for x, y in u], 0.012, c, "metall", 0.4, 0.003)


@ding
def krone_gross():
    u = []
    for i in range(48):
        u.append(i / 48 * math.tau)
    auf = lambda r_, f_: [(math.cos(a) * r_, f_(i), math.sin(a) * r_) for i, a in enumerate(u)]
    z = lambda i: 0.16 + 0.22 * abs(((i / 8) % 1) - 0.5) * 2
    m = haut([auf(0.27, lambda i: 0), auf(0.30, lambda i: 0), auf(0.33, z), auf(0.31, z), auf(0.27, lambda i: 0)], "#f0b93a", "metall", 0.2, 30, False)
    for i in range(6):
        a = i / 6 * math.tau
        m.plus(kugel(0.032, ["#ff4a6a", "#58c8ff", "#8dffb0"][i % 3], "glatt", 1.2, 12, 8).bewege(math.cos(a) * 0.315, 0.09, math.sin(a) * 0.315), kugel(0.026, "#ffdf80", "metall", 0.4, 10, 7).bewege(math.cos(a) * 0.325, 0.40, math.sin(a) * 0.325))
    return m


@ding
def kronensplitter():
    u = [(-0.17, -0.20), (-0.05, -0.27), (0.04, -0.19), (0.16, -0.24), (0.19, -0.02), (0.13, 0.07), (0.05, 0.02), (0.0, 0.34), (-0.07, 0.05), (-0.19, 0.12)]
    m = platte(u, 0.075, "#f0b93a", "metall", 0.25, 0.014)
    m.plus(platte([(x * 0.62, y * 0.62 - 0.01) for x, y in u], 0.095, "#ffdf80", "metall", 0.45, 0.010))
    m.plus(kristall(0.20, 0.050, "#58c8ff", 1.6).drehe(z=14).bewege(0.03, -0.17, 0.04), kristall(0.20, 0.050, "#58c8ff", 1.6).drehe(z=14).bewege(0.03, -0.17, -0.04))
    m.plus(kugel(0.036, "#ffdf80", "metall", 0.5, 14, 9).bewege(0, 0.36, 0), kugel(0.026, "#ff4a6a", "glatt", 1.3, 12, 8).bewege(-0.10, -0.12, 0.05), kugel(0.026, "#ff4a6a", "glatt", 1.3, 12, 8).bewege(-0.10, -0.12, -0.05))
    for x, y, h, w in ((0.17, -0.20, 0.13, -130), (-0.17, -0.17, 0.11, 130), (0.18, 0.04, 0.10, -60)):
        m.plus(kristall(h, 0.026, "#8fe0ff", 1.4).drehe(z=w).bewege(x, y, 0))
    return m


def truhe_teil(c, band, deckel):
    m = Netz()
    if not deckel:
        for i in range(3):
            m.plus(quader(1.0, 0.155, 0.62, farbe(c) * (0.94 + 0.06 * (i % 2)), "holz", 0, 0.014).bewege(0, 0.08 + i * 0.155, 0))
        for x in (-0.40, 0.40):
            m.plus(quader(0.11, 0.49, 0.66, band, "metall", 0, 0.014).bewege(x, 0.245, 0))
        for x in (-0.49, 0.49):
            for z in (-0.30, 0.30):
                m.plus(quader(0.07, 0.50, 0.07, band, "metall", 0, 0.014).bewege(x, 0.25, z))
        m.plus(quader(0.20, 0.17, 0.05, band, "metall", 0, 0.014).bewege(0, 0.40, 0.325), quader(0.07, 0.09, 0.03, "#7fe0ff", "glatt", 3.0, 0.010).bewege(0, 0.40, 0.350), quader(0.92, 0.02, 0.54, "#ffd27a", "glatt", 2.2, 0.004).bewege(0, 0.468, 0))
        for s in (1, -1):
            m.plus(ring(0.075, 0.014, 16, 7, band, "metall", 0, 180).drehe(x=90).drehe(y=90).bewege(0.53 * s, 0.30, 0))
        return m
    r_ = 0.31
    for i in range(6):
        a0, a1 = math.pi * i / 6, math.pi * (i + 1) / 6
        a = (a0 + a1) / 2
        m.plus(quader(1.0, 0.055, r_ * 0.545, farbe(c) * (0.94 + 0.08 * (i % 2)), "holz", 0, 0.012).drehe(x=-90 + math.degrees(a) if False else 90 - math.degrees(a)).bewege(0, math.sin(a) * r_ * 0.86, math.cos(a) * r_ * 0.93))
    for x in (-0.40, 0.40):
        q = [(math.cos(math.pi * i / 14) * (r_ + 0.025), math.sin(math.pi * i / 14) * (r_ * 0.92 + 0.03)) for i in range(15)]
        q += [(math.cos(math.pi * i / 14) * (r_ - 0.05), math.sin(math.pi * i / 14) * (r_ * 0.92 - 0.05)) for i in range(14, -1, -1)]
        m.plus(platte(q, 0.11, band, "metall", 0, 0.010).drehe(y=90).bewege(x, 0, 0))
    for x in (-0.485, 0.485):
        m.plus(platte([(math.cos(math.pi * i / 14) * r_ * 0.92, math.sin(math.pi * i / 14) * r_ * 0.86) for i in range(15)], 0.03, c, "holz", 0, 0.005).drehe(y=90).bewege(x, 0, 0))
    return m.bewege(0, 0, 0.31)


@ding
def truhe():
    return truhe_teil("#b5763a", "#f0b93a", False)


@ding
def truhe_deckel():
    return truhe_teil("#b5763a", "#f0b93a", True)


@ding
def edeltruhe():
    return truhe_teil("#5a3f9a", "#d8dde4", False)


@ding
def edeltruhe_deckel():
    return truhe_teil("#5a3f9a", "#d8dde4", True)


@ding
def munitionskiste():
    m = quader(0.70, 0.34, 0.42, "#5b6b48", "metall", 0, 0.02).bewege(0, 0.17, 0)
    m.plus(quader(0.73, 0.06, 0.45, "#46543a", "metall", 0, 0.014).bewege(0, 0.35, 0), quader(0.40, 0.12, 0.01, GELB, "glatt", 0.4, 0.003).bewege(0, 0.18, 0.212))
    for s in (1, -1):
        m.plus(quader(0.05, 0.10, 0.03, M, "metall", 0, 0.008).bewege(0.24 * s, 0.31, 0.222), ring(0.06, 0.011, 14, 6, D, "metall", 0, 180).drehe(x=90).drehe(y=90).bewege(0.37 * s, 0.22, 0))
    return m


@ding
def vorratskiste():
    m = quader(1.1, 1.0, 1.1, "#3f7fc4", "glatt", 0, 0.05, 3).bewege(0, 0.52, 0)
    for s in (1, -1):
        m.plus(quader(1.16, 0.10, 0.10, "#d8dde4", "metall", 0, 0.02).bewege(0, 0.98, 0.52 * s), quader(1.16, 0.10, 0.10, "#d8dde4", "metall", 0, 0.02).bewege(0, 0.06, 0.52 * s), quader(0.10, 0.10, 1.16, "#d8dde4", "metall", 0, 0.02).bewege(0.52 * s, 0.98, 0), quader(0.10, 0.10, 1.16, "#d8dde4", "metall", 0, 0.02).bewege(0.52 * s, 0.06, 0))
        m.plus(kronenplatte(3.2, "#ffdf80").drehe(y=90 - 90 * s).bewege(0, 0.52, 0.555 * s))
    return m


@ding
def ballon():
    m = dreher([(0.10, -1.05), (0.30, -0.95), (0.95, -0.35), (1.15, 0.2), (0.95, 0.75), (0.5, 1.05), (0, 1.13)], 24, "#f0b93a", "stoff", 0.1, 80, False)
    m.faerbe(lambda p, q: farbe("#e8544a") if int((math.atan2(p[2], p[0]) + math.pi) / math.tau * 8 + 0.01) % 2 else q)
    for i in range(4):
        a = i / 4 * math.tau + 0.785
        m.plus(rohr([(math.cos(a) * 0.3, -0.95, math.sin(a) * 0.3), (math.cos(a) * 0.6, -2.4, math.sin(a) * 0.6)], 0.012, 5, "#cdbfa6", "stoff"))
    return m.bewege(0, 3.4, 0)


STIEL = [(0, 0.40), (0, -0.42)]


def stiel(c=H, st="holz", r_=0.017):
    m = rohr([(0, 0.40, 0.0), (0.0, 0.0, 0.006), (0, -0.42, 0)], [r_, r_ * 0.92, r_ * 1.1], 12, c, st)
    for i in range(6):
        m.plus(ring(r_ * 1.12, 0.0042, 12, 5, D, "leder").drehe(x=12).bewege(0, -0.34 + i * 0.032, 0.001))
    return m.plus(kugel(r_ * 1.5, M, "metall", 0, 12, 7).bewege(0, -0.43, 0))


@ding
def picke_standard():
    m = stiel()
    m.plus(rohr([(0, 0.30, 0.34), (0, 0.375, 0.20), (0, 0.40, 0), (0, 0.375, -0.20), (0, 0.31, -0.32)], [0.004, 0.026, 0.036, 0.026, 0.004], 10, M, "metall", 0, 0.8), quader(0.070, 0.085, 0.085, D, "metall", 0, 0.012).bewege(0, 0.395, 0))
    return m


@ding
def picke_laserhammer():
    m = stiel("#3a3f49", "metall", 0.019)
    m.plus(quader(0.15, 0.15, 0.34, "#2b2e35", "metall", 0, 0.028, 3).bewege(0, 0.42, 0))
    for s in (1, -1):
        m.plus(quader(0.17, 0.17, 0.045, "#d8dde4", "metall", 0, 0.016).bewege(0, 0.42, 0.165 * s), zylinder(0.055, 0.02, 22, "#ff3f5a", "glatt", 3.5, 0.005).drehe(x=90).bewege(0, 0.42, 0.192 * s))
        m.plus(quader(0.012, 0.035, 0.22, "#ff3f5a", "glatt", 3.0, 0.004).bewege(0.076 * s, 0.42, 0))
    return m.plus(rohr([(0.02, 0.36, 0.03), (0.035, 0.20, 0.03), (0.022, 0.05, 0.015)], 0.006, 6, "#ff3f5a", "glatt", 1.5))


def kristall(h, r_, c, g=1.2):
    return dreher([(r_ * 0.5, 0), (r_, h * 0.25), (r_ * 0.75, h * 0.7), (0, h)], 6, c, "glatt", g, 10)


@ding
def picke_kristall():
    m = stiel("#d8d4f0", "metall")
    for i, (w, h) in enumerate(((68, 0.34), (92, 0.22), (-68, 0.30), (-95, 0.20), (0, 0.16), (35, 0.2), (-35, 0.18))):
        m.plus(kristall(h, 0.036, ["#8f6bff", "#b69aff", "#6fd4ff"][i % 3]).drehe(x=w).bewege(0, 0.39, 0))
    return m


@ding
def picke_goldhammer():
    m = stiel("#7a1f3d", "leder", 0.02)
    g = "#f0b93a"
    m.plus(dreher([(0, -0.21), (0.085, -0.21), (0.10, -0.19), (0.10, -0.12), (0.070, -0.09), (0.070, 0.09), (0.10, 0.12), (0.10, 0.19), (0.085, 0.21), (0, 0.21)], 24, g, "metall", 0.08).drehe(x=90).bewege(0, 0.42, 0))
    m.plus(krone_gross().skaliere(0.24).bewege(0, 0.485, 0), kugel(0.024, "#ff4a6a", "glatt", 1.5, 12, 8).bewege(0.072, 0.42, 0), kugel(0.024, "#ff4a6a", "glatt", 1.5, 12, 8).bewege(-0.072, 0.42, 0))
    return m


@ding
def picke_drache():
    m = stiel("#3a2a2a", "leder", 0.02)
    f = Feld(0.008)
    c, h = "#2f8f5a", "#f0b93a"
    f.stab((0, 0.38, -0.05), (0, 0.42, 0.08), 0.055, 0.050, c, "leder").stab((0, 0.43, 0.08), (0, 0.40, 0.20), 0.045, 0.026, c, "leder", k=0.02).stab((0, 0.385, 0.08), (0, 0.350, 0.17), 0.026, 0.016, c, "leder", k=0.01)
    for s in (1, -1):
        f.stab((0.030 * s, 0.455, 0.02), (0.062 * s, 0.53, -0.14), 0.017, 0.003, h, "glatt", k=0.01)
        f.ball((0.036 * s, 0.445, 0.095), 0.015, "#ff8a2a", "glatt", 3.0, k=0.002)
        for i in range(4):
            f.stab((0.018 * s, 0.392, 0.115 + i * 0.022), (0.018 * s, 0.372, 0.118 + i * 0.022), 0.006, 0.001, "#fff6e0", "glatt", k=0.002)
    f.stab((0, 0.40, -0.05), (0, 0.32, -0.32), 0.040, 0.003, h, "glatt", k=0.02)
    for i in range(5):
        f.stab((0, 0.455 - i * 0.006, 0.05 - i * 0.045), (0, 0.51 - i * 0.012, 0.02 - i * 0.055), 0.014, 0.002, h, "glatt", k=0.006)
    m.plus(f.netz(3200))
    return m.plus(rohr([(0, 0.375, 0.17), (0, 0.36, 0.24), (0.008, 0.35, 0.30)], [0.013, 0.020, 0.002], 8, "#ff7a2a", "glatt", 3.0))


@ding
def picke_neonschwert():
    m = rohr([(0, -0.40, 0), (0, -0.08, 0)], 0.018, 12, D, "leder")
    m.plus(quader(0.05, 0.05, 0.26, "#d8dde4", "metall", 0, 0.014).bewege(0, -0.06, 0), kugel(0.03, "#38e0ff", "glatt", 2.5, 12, 8).bewege(0, -0.42, 0))
    m.plus(platte([(-0.040, -0.04), (0.040, -0.04), (0.046, 0.50), (0.0, 0.62), (-0.046, 0.50)], 0.016, "#38e0ff", "glatt", 3.2, 0.006).drehe(y=90), platte([(-0.016, -0.04), (0.016, -0.04), (0.018, 0.48), (0, 0.55), (-0.018, 0.48)], 0.026, "#e8fbff", "glatt", 2.0, 0.006).drehe(y=90))
    return m


def zackenpicke(c, l, st, g, saat):
    rg = np.random.default_rng(saat)
    m = stiel("#3a3036", "holz")
    for s in (1, -1):
        for i in range(5):
            m.plus(kristall(0.15 - i * 0.012, 0.042 - i * 0.006, l if i % 2 else c, g if i % 2 else 0).drehe(x=(78 + i * 7) * s).bewege(rg.uniform(-0.012, 0.012), 0.41 - i * i * 0.006, (0.02 + i * 0.060) * s))
    return m.plus(Feld(0.008).ball((0, 0.40, 0), (0.055, 0.065, 0.075), c, st).netz(400))


@ding
def picke_feuer():
    m = zackenpicke("#3a2422", "#ff6a1e", "fels", 3.2, 1)
    for i, z in enumerate((-0.16, -0.05, 0.06, 0.17)):
        m.plus(rohr([(0, 0.43, z), (0.012, 0.49, z - 0.01), (-0.008, 0.55 - abs(z) * 0.3, z - 0.03)], [0.022, 0.018, 0.001], 7, "#ffb03a" if i % 2 else "#ff5a1e", "glatt", 3.0))
    return m


@ding
def picke_eis():
    return zackenpicke("#a8dcf2", "#e8fbff", "glatt", 0.9, 2)


@ding
def picke_roboterarm():
    m = rohr([(0, -0.42, 0), (0, 0.10, 0)], 0.026, 14, "#dfe4ea", "glatt")
    m.plus(zylinder(0.05, 0.075, 18, "#ff9a2e", "glatt").drehe(z=90).bewege(0, 0.12, 0), rohr([(0, 0.12, 0), (0, 0.34, 0.03)], [0.030, 0.024], 12, "#4a5058", "metall"), zylinder(0.042, 0.065, 18, "#ff9a2e", "glatt").drehe(z=90).bewege(0, 0.35, 0.03))
    for s in (1, -1):
        m.plus(rohr([(0, 0.36, 0.03), (0, 0.44, 0.03 + 0.10 * s), (0, 0.53, 0.03 + 0.10 * s), (0, 0.60, 0.03 + 0.03 * s)], [0.020, 0.018, 0.016, 0.004], 8, "#dfe4ea", "metall"), kugel(0.022, "#4a5058", "metall", 0, 10, 7).bewege(0, 0.44, 0.03 + 0.10 * s))
    for i in range(4):
        m.plus(ring(0.028, 0.006, 14, 6, D, "leder").bewege(0, -0.34 + i * 0.045, 0))
    return m.plus(rohr([(0.03, 0.02, 0), (0.05, 0.14, -0.03), (0.026, 0.30, 0.01)], 0.007, 6, "#5ff0ff", "glatt", 2.5))


@ding
def picke_knochen():
    m = Feld(0.008).stab((0, -0.40, 0), (0, 0.36, 0), 0.020, 0.022, "#ece3cd", "glatt").ball((0.014, -0.42, 0), 0.026, "#ece3cd", "glatt", k=0.01).ball((-0.014, -0.42, 0), 0.026, "#ece3cd", "glatt", k=0.01).netz(700)
    m.plus(rohr([(0, 0.27, 0.36), (0, 0.37, 0.20), (0, 0.39, 0), (0, 0.37, -0.20), (0, 0.27, -0.36)], [0.003, 0.028, 0.036, 0.028, 0.003], 9, "#f4ecd8", "glatt"))
    for s in (1, -1):
        m.plus(kugel(0.018, "#0b0a0c", "glatt", 0, 10, 7).bewege(0.032 * s, 0.40, 0.03), kugel(0.006, "#ff7a2a", "glatt", 4, 8, 6).bewege(0.048 * s, 0.40, 0.035))
    return m


@ding
def picke_sturmhammer():
    m = stiel("#3a2a1c", "leder", 0.02)
    m.plus(form([(-0.075, -0.075, -0.17), (0.075, -0.075, -0.17), (0.085, 0.085, -0.14), (-0.085, 0.085, -0.14), (-0.062, -0.062, 0.19), (0.062, -0.062, 0.19), (0.055, 0.045, 0.22), (-0.055, 0.045, 0.22)], [(0, 1, 2, 3), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], "#59636f", "metall", 0, 0.018).bewege(0, 0.42, 0))
    for s in (1, -1):
        m.plus(rohr([(0.080 * s, 0.47, -0.10), (0.076 * s, 0.41, -0.03), (0.078 * s, 0.45, 0.02), (0.068 * s, 0.39, 0.11)], 0.006, 6, "#7fe0ff", "glatt", 3.0))
    return m


RUCK = {}


@ding
def ruck_rucksack():
    m = quader(0.30, 0.36, 0.15, "#7a6a48", "stoff", 0, 0.05, 3).bewege(0, 0, -0.09)
    m.plus(quader(0.31, 0.13, 0.17, "#66583a", "stoff", 0, 0.045, 3).bewege(0, 0.13, -0.09), quader(0.20, 0.14, 0.06, "#8a7852", "stoff", 0, 0.022, 3).bewege(0, -0.08, -0.18), zylinder(0.055, 0.34, 18, "#4e7f93", "stoff", 0, 0.02).drehe(z=90).bewege(0, 0.235, -0.09))
    for s in (1, -1):
        m.plus(quader(0.025, 0.24, 0.012, "#4a3a28", "leder", 0, 0.004).bewege(0.08 * s, 0.05, -0.172), quader(0.032, 0.026, 0.012, "#d9b24c", "metall", 0, 0.004).bewege(0.08 * s, 0.0, -0.182), ring(0.06, 0.010, 18, 6, "#4a3a28", "leder").drehe(z=90).bewege(0.11 * s, 0.235, -0.09))
    return m


def fluegel(c, l, st, g, zahl, lang):
    m = Netz()
    for s in (1, -1):
        for i in range(zahl):
            w = 62 - i * (100 / zahl)
            h = lang * (1 - abs(i - 1.2) * 0.11)
            q = platte([(-0.022, 0), (0.022, 0), (0.044, h * 0.55), (0, h), (-0.044, h * 0.55)], 0.012, l if i % 2 else c, st, g if i % 2 else g * 0.4, 0.004)
            m.plus(q.drehe(z=-w if s > 0 else w).drehe(y=-22 * s).bewege(0.05 * s, 0.03 - i * 0.012, -0.05 - i * 0.006))
    return m.plus(kugel(0.045, l, st, g, 12, 8).bewege(0, 0.02, -0.04))


@ding
def ruck_kristallfluegel():
    return fluegel("#8f6bff", "#6fd4ff", "glatt", 1.2, 6, 0.52)


@ding
def ruck_lichtfluegel():
    return fluegel("#fff3d0", "#ffd24a", "glatt", 1.6, 7, 0.55)


@ding
def ruck_aeonwuerfel():
    m = quader(0.16, 0.16, 0.16, "#37d6a0", "glatt", 2.2, 0.012).drehe(x=35, y=45).bewege(0, 0.03, -0.20)
    for a in ((0, 0), (90, 0), (0, 90)):
        m.plus(ring(0.17, 0.010, 32, 7, "#8b949c", "metall").drehe(x=a[0] + 18, z=a[1] + 12).bewege(0, 0.03, -0.20))
    return m.plus(rohr([(0, -0.10, -0.03), (0, -0.14, -0.12), (0, -0.13, -0.20)], 0.014, 8, "#8b949c", "metall"))


@ding
def ruck_schild():
    m = dreher([(0, 0.05), (0.08, 0.045), (0.24, 0.012), (0.26, 0.0), (0.24, -0.008), (0, -0.008)], 32, "#59636f", "metall").plus(ring(0.25, 0.016, 32, 8, "#cfc4b2", "metall"), kugel(0.06, "#7fe0ff", "glatt", 1.2, 14, 9, 0.6).bewege(0, 0.045, 0))
    for i in range(6):
        a = i / 6 * math.tau
        m.plus(kugel(0.016, "#cfc4b2", "metall", 0, 8, 6).bewege(math.cos(a) * 0.19, 0.026, math.sin(a) * 0.19), rohr([(math.cos(a) * 0.07, 0.046, math.sin(a) * 0.07), (math.cos(a) * 0.17, 0.030, math.sin(a) * 0.17)], 0.008, 6, "#cfc4b2", "metall"))
    return m.drehe(x=-90).bewege(0, 0.0, -0.05)


@ding
def ruck_gitarre():
    f = Feld(0.009)
    f.ball((0, -0.12, 0), (0.135, 0.115, 0.030), "#c8342c", "glatt").ball((0, 0.05, 0), (0.095, 0.085, 0.030), "#c8342c", "glatt", k=0.05)
    m = f.netz(1500)
    m.plus(quader(0.048, 0.46, 0.022, "#5a3320", "holz", 0, 0.006).bewege(0, 0.32, 0.018), quader(0.075, 0.13, 0.020, "#1a1b20", "glatt", 0, 0.008).bewege(0, 0.60, 0.012), quader(0.06, 0.014, 0.012, "#d8dde4", "metall", 0, 0.003).bewege(0, -0.15, 0.034), quader(0.07, 0.026, 0.012, "#1a1b20", "glatt", 0, 0.004).bewege(0, -0.05, 0.034))
    for i in range(4):
        m.plus(rohr([(-0.015 + i * 0.010, -0.15, 0.042), (-0.015 + i * 0.010, 0.56, 0.033)], 0.0012, 4, "#e8ecf4", "metall"), kugel(0.010, "#d9b24c", "metall", 0, 8, 5).bewege(0.045 if i % 2 else -0.045, 0.57 + (i // 2) * 0.05, 0.012))
    return m.drehe(y=180).drehe(z=28).bewege(0, -0.06, -0.09)


@ding
def ruck_kaetzchen():
    c, w = "#e09a4a", "#fff2dc"
    f = Feld(0.0066)
    f.ball((0, 0.02, 0), (0.085, 0.075, 0.075), c, "haar").ball((0, 0.0, -0.045), (0.040, 0.030, 0.035), w, "haar", k=0.015).ball((0, -0.10, 0), (0.075, 0.085, 0.065), c, "haar", k=0.03)
    for s in (1, -1):
        f.stab((0.050 * s, 0.075, 0), (0.062 * s, 0.125, 0.0), 0.024, 0.005, c, "haar", k=0.012)
        f.stab((0.05 * s, -0.05, -0.05), (0.052 * s, -0.09, -0.085), 0.020, 0.022, w, "haar", k=0.01)
    m = f.netz(2400)
    for s in (1, -1):
        m.plus(kugel(0.0145, "#1a1b20", "glatt", 0, 12, 8).bewege(0.034 * s, 0.032, -0.063), kugel(0.004, "#ffffff", "glatt", 1, 6, 5).bewege(0.034 * s + 0.004, 0.039, -0.076))
    m.plus(kugel(0.008, "#e87a8a", "glatt", 0, 8, 6).bewege(0, 0.012, -0.079), quader(0.21, 0.17, 0.15, "#4e7f93", "stoff", 0, 0.045, 3).bewege(0, -0.17, -0.0))
    return m.bewege(0, 0.03, -0.12)


@ding
def ruck_raketenduesen():
    m = quader(0.18, 0.26, 0.09, "#dfe4ea", "glatt", 0, 0.03, 3).bewege(0, 0, -0.07)
    for s in (1, -1):
        m.plus(dreher([(0, 0.20), (0.035, 0.17), (0.058, 0.10), (0.058, -0.12), (0.040, -0.15), (0.060, -0.21), (0.050, -0.21), (0.030, -0.15), (0, -0.15)], 18, "#dfe4ea", "metall").bewege(0.12 * s, 0, -0.10), zylinder(0.060, 0.03, 18, "#ff9a2e", "glatt", 0, 0.006).bewege(0.12 * s, 0.05, -0.10), kugel(0.036, "#5ff0ff", "glatt", 3.0, 12, 8, 1.4).bewege(0.12 * s, -0.20, -0.10))
    return m


def griffstange(b=0.30):
    m = rohr([(-b, 0, 0), (b, 0, 0)], 0.016, 10, D, "metall")
    for s in (1, -1):
        m.plus(rohr([(b * 0.45 * s, 0, 0), (b * 0.95 * s, 0, 0)], 0.022, 10, "#4a3a28", "leder"))
    return m


@ding
def gleiter_standard():
    m = griffstange()
    n = 24
    ringe = []
    for j in range(7):
        v = j / 6
        z = 0.75 - v * 1.5
        ringe.append([(x := (i / (n - 1) * 2 - 1) * 1.45, 1.05 + 0.42 * math.cos(x * 0.95) + 0.05 * math.cos(i * 1.57) - 0.10 * v, z * (1 - 0.18 * abs(x))) for i in range(n)])
    p = [q for r_ in ringe for q in r_]
    k = len(p)
    f = []
    for j in range(6):
        for i in range(n - 1):
            a = j * n + i
            f += [(a, a + 1, a + n + 1, a + n), (a + k, a + n + k, a + n + 1 + k, a + 1 + k)]
    t = form(p + [(x, y - 0.02, z) for x, y, z in p], f, "#e8544a", "stoff", 0, 0, 1, 60)
    t.bemale(lambda q, c: farbe("#f4efe4") if int((q[0] + 3) / 0.42) % 2 else c, [((i * 0.42 - 3, 0, 0), (1, 0, 0)) for i in range(3, 12)])
    m.plus(t)
    for s in (1, -1):
        for x, z in ((1.25, 0.55), (1.25, -0.55), (0.6, 0.7), (0.6, -0.7)):
            m.plus(rohr([(0.24 * s, 0.01, 0), (x * s, 1.05 + 0.42 * math.cos(x * 0.95) - 0.06, z)], 0.006, 5, "#cdbfa6", "stoff"))
    return m


@ding
def gleiter_ufo():
    m = griffstange().plus(rohr([(-0.2, 0, 0), (-0.22, 0.75, 0)], 0.012, 8, M, "metall"), rohr([(0.2, 0, 0), (0.22, 0.75, 0)], 0.012, 8, M, "metall"))
    m.plus(dreher([(0, 0.66), (0.35, 0.68), (0.95, 0.82), (1.25, 0.94), (1.22, 1.0), (0.80, 1.10), (0.50, 1.14)], 40, "#a9b2bd", "metall", 0, 30, False), dreher([(0.52, 1.13), (0.48, 1.32), (0.30, 1.48), (0, 1.54)], 30, "#7dffb0", "glatt", 0.8, 80, False), ring(0.52, 0.03, 36, 8, D, "metall").bewege(0, 1.13, 0), dreher([(0, 0.655), (0.30, 0.66), (0.34, 0.69)], 30, "#7dffb0", "glatt", 2.5, 40, False))
    for i in range(12):
        a = i / 12 * math.tau
        m.plus(kugel(0.045, ["#ff5a8a", "#ffd23c", "#5ff0ff"][i % 3], "glatt", 2.5, 10, 7).bewege(math.cos(a) * 1.08, 0.92, math.sin(a) * 1.08))
    return m


@ding
def gleiter_feuerdrache():
    c, b, h = "#b3302a", "#f0a03a", "#ffe0a0"
    f = Feld(0.028)
    f.stab((0, 1.05, -0.55), (0, 1.15, 0.45), 0.20, 0.25, c, "leder").stab((0, 1.18, 0.45), (0, 1.50, 0.95), 0.18, 0.13, c, "leder", k=0.1).stab((0, 1.52, 0.95), (0, 1.46, 1.32), 0.14, 0.075, c, "leder", k=0.06).stab((0, 1.42, 1.0), (0, 1.34, 1.24), 0.07, 0.045, c, "leder", k=0.03)
    pf = [(0, 1.05, -0.5), (0, 1.0, -0.9), (0.08, 1.05, -1.3), (0, 1.15, -1.7), (-0.05, 1.2, -1.95)]
    for i in range(4):
        f.stab(pf[i], pf[i + 1], 0.17 - i * 0.04, 0.13 - i * 0.04, c, "leder", k=0.05)
    for s in (1, -1):
        f.stab((0.07 * s, 1.60, 0.95), (0.16 * s, 1.80, 0.62), 0.040, 0.006, h, "glatt", k=0.02).ball((0.085 * s, 1.565, 1.10), 0.034, "#ffe03a", "glatt", 3.0, k=0.004)
        f.stab((0.16 * s, 0.95, -0.35), (0.20 * s, 0.72, -0.45), 0.075, 0.045, c, "leder", k=0.05).stab((0.17 * s, 0.98, 0.35), (0.19 * s, 0.76, 0.42), 0.070, 0.045, c, "leder", k=0.05)
    for i in range(12):
        z = 0.75 - i * 0.20
        y = 1.36 if i < 2 else 1.33 - (i > 7) * 0.12
        f.stab((0, y - 0.05, z), (0, y + 0.10, z - 0.09), 0.045, 0.005, b, "glatt", k=0.02)
    m = f.netz(7000)
    for s in (1, -1):
        spitzen = [(0.25, 1.25, 0.35), (0.95, 1.75, 0.45), (1.75, 1.60, 0.15), (1.55, 1.28, -0.35), (1.10, 1.18, -0.55), (0.60, 1.10, -0.55), (0.18, 1.08, -0.40)]
        q = [(x * s, y, z) for x, y, z in spitzen]
        g = (0.70 * s, 1.52, 0.15)
        p = [g] + q
        fl = [(0, i, i + 1) for i in range(1, 7)] + [(0, 7, 1)]
        o = form(p, fl, b, "leder", 0.15, 0, 1, 70, 3)
        u = form([(x, y - 0.025, z) for x, y, z in p], fl, "#d8782a", "leder", 0.1, 0, 1, 70, 3)
        o.n[o.n[:, 1] < 0] *= -1
        u.n[u.n[:, 1] > 0] *= -1
        for net, vz in ((o, 1), (u, -1)):
            nn = np.cross(net.v[net.f[:, 1]] - net.v[net.f[:, 0]], net.v[net.f[:, 2]] - net.v[net.f[:, 0]])[:, 1] * vz < 0
            net.f[nn] = net.f[nn][:, ::-1]
        m.plus(o, u, rohr(q[:3], [0.055, 0.045, 0.012], 8, c, "leder"))
        for e in (q[3], q[4], q[5]):
            m.plus(rohr([q[1], [(a + b_) / 2 for a, b_ in zip(q[1], e)], e], [0.030, 0.022, 0.006], 6, c, "leder"))
        m.plus(rohr([(0.24 * s, 0, 0), (0.18 * s, 0.76, 0.40)], 0.012, 6, "#4a3a28", "leder"))
    return m.plus(griffstange())


@ding
def gleiter_jetpack():
    m = griffstange()
    for s in (1, -1):
        m.plus(rohr([(0.28 * s, 0, 0), (0.42 * s, 0.05, -0.12), (0.40 * s, 0.10, -0.42)], 0.018, 8, M, "metall"))
        m.plus(dreher([(0, 0.55), (0.08, 0.50), (0.15, 0.34), (0.16, -0.30), (0.11, -0.38), (0.17, -0.56), (0.14, -0.56), (0.08, -0.38), (0, -0.38)], 24, "#e8ebef", "metall").bewege(0.26 * s, 0.0, -0.55), dreher([(0.081, 0.50), (0.03, 0.56), (0, 0.60)], 20, ROT, "glatt", 0, 60, False).bewege(0.26 * s, -0.01, -0.55), zylinder(0.165, 0.06, 24, ROT, "glatt", 0, 0.012).bewege(0.26 * s, 0.16, -0.55))
        m.plus(dreher([(0.12, -0.54), (0.13, -0.70), (0.06, -0.98), (0, -1.12)], 18, "#ffb03a", "glatt", 3.5, 60, False).bewege(0.26 * s, 0, -0.55), platte([(0, 0.1), (0.36, -0.12), (0.36, -0.24), (0, -0.20)], 0.03, "#a9b2bd", "metall", 0, 0.01).skaliere(s, 1, 1).bewege(0.40 * s, 0, -0.55))
    return m.plus(quader(0.34, 0.5, 0.16, D, "metall", 0, 0.04).bewege(0, 0.02, -0.52))


@ding
def gleiter_rakete():
    m = griffstange()
    m.plus(dreher([(0, -1.25), (0.20, -1.25), (0.30, -1.0), (0.34, 0.3), (0.26, 0.85), (0.12, 1.25), (0, 1.42)], 28, "#f2f2f0", "glatt").drehe(x=90).bewege(0, 0.95, 0))
    m.bemale(lambda p, q: farbe(ROT) if p[1] > 0.5 and (p[2] > 0.80 or -0.35 < p[2] < -0.15) else q, [((0, 0, z), (0, 0, 1)) for z in (0.80, -0.35, -0.15)])
    for i in range(4):
        m.plus(platte([(0.24, -0.35), (0.72, -0.85), (0.72, -1.30), (0.22, -1.05)], 0.05, ROT, "glatt", 0, 0.014).drehe(x=90).drehe(z=45 + 90 * i).bewege(0, 0.95, 0))
    m.plus(dreher([(0.19, 1.24), (0.21, 1.45), (0.10, 1.85), (0, 2.05)], 20, "#ffb03a", "glatt", 3.5, 60, False).drehe(x=-90).bewege(0, 0.95, 0))
    for s in (1, -1):
        m.plus(zylinder(0.12, 0.03, 20, "#58b8ff", "glatt", 0.8, 0.008).drehe(z=90).bewege(0.325 * s, 0.98, 0.25), ring(0.12, 0.02, 22, 7, M, "metall").drehe(z=90).bewege(0.33 * s, 0.98, 0.25), rohr([(0.24 * s, 0, 0), (0.18 * s, 0.68, 0)], 0.014, 8, M, "metall"))
    return m


@ding
def gleiter_flugmotorrad():
    c = "#6a3fd0"
    f = Feld(0.018)
    f.stab((0, 0.62, -0.7), (0, 0.72, 0.15), 0.13, 0.17, c, "glatt").stab((0, 0.78, 0.15), (0, 0.70, 0.85), 0.16, 0.07, c, "glatt", k=0.08).ball((0, 0.80, -0.45), (0.13, 0.07, 0.30), "#1a1b20", "leder", k=0.02).stab((0, 0.70, -0.7), (0, 0.92, -1.05), 0.09, 0.02, c, "glatt", k=0.06)
    m = f.netz(3500)
    for s in (1, -1):
        m.plus(dreher([(0, -0.42), (0.11, -0.42), (0.15, -0.30), (0.15, 0.28), (0.10, 0.42), (0.07, 0.40), (0.07, -0.30)], 22, "#d8dde4", "metall", 0, 38, False).drehe(x=90).bewege(0.42 * s, 0.48, -0.25), zylinder(0.095, 0.03, 20, "#5ff0ff", "glatt", 3.5, 0.006).drehe(x=90).bewege(0.42 * s, 0.48, -0.66), quader(0.34, 0.05, 0.26, "#40454f", "metall", 0, 0.015).bewege(0.24 * s, 0.52, -0.22))
        m.plus(rohr([(0.03 * s, 0.86, 0.32), (0.10 * s, 1.02, 0.24), (0.34 * s, 1.04, 0.14)], 0.015, 8, D, "metall"), rohr([(0.16 * s, 0.58, 0.0), (0.24 * s, 0, 0)], 0.014, 8, M, "metall"))
    m.plus(ring(0.17, 0.035, 26, 9, "#5ff0ff", "glatt", 2.5).drehe(z=90).bewege(0, 0.62, 0.92), quader(0.10, 0.06, 0.05, "#ffffff", "glatt", 3, 0.015).bewege(0, 0.80, 0.72))
    return m.plus(griffstange())


@ding
def gleiter_kristall():
    return griffstange().plus(fluegel("#8f6bff", "#6fd4ff", "glatt", 1.3, 7, 1.55).bewege(0, 0.55, 0.04), rohr([(-0.2, 0, 0), (0, 0.55, 0), (0.2, 0, 0)], 0.018, 8, "#d8dde4", "metall"))


@ding
def gleiter_schwebe():
    m = griffstange()
    m.plus(platte([(0, 1.0), (0.35, 0.45), (1.35, -0.45), (1.40, -0.65), (0.5, -0.45), (0.2, -0.70), (-0.2, -0.70), (-0.5, -0.45), (-1.40, -0.65), (-1.35, -0.45), (-0.35, 0.45)], 0.07, "#1d2230", "metall", 0, 0.022).drehe(x=90).bewege(0, 0.85, 0))
    for s in (1, -1):
        m.plus(rohr([(0.03 * s, 0.895, 0.92), (0.33 * s, 0.895, 0.42), (1.30 * s, 0.895, -0.46)], 0.014, 6, "#38e0ff", "glatt", 3.5), zylinder(0.18, 0.05, 26, "#38e0ff", "glatt", 2.5, 0.01).bewege(0.75 * s, 0.81, -0.22), ring(0.19, 0.022, 26, 7, "#d8dde4", "metall").bewege(0.75 * s, 0.81, -0.22), rohr([(0.22 * s, 0, 0), (0.28 * s, 0.82, 0)], 0.013, 8, M, "metall"))
    return m


@ding
def ast_luftschiff():
    m = dreher([(0, -9), (1.2, -8.6), (2.6, -6.5), (3.5, -2.5), (3.6, 1.0), (3.0, 5.0), (1.6, 8.0), (0.5, 9.1), (0, 9.2)], 40, "#e8544a", "stoff", 0, 80).drehe(x=90).bewege(0, 7.5, 0)
    m.bemale(lambda p, q: farbe("#f7eeda") if int((math.atan2(p[1] - 7.5, p[0]) + math.pi) / math.tau * 12) % 2 else q, [((0, 7.5, 0), (math.cos(math.pi * i / 6), math.sin(math.pi * i / 6), 0)) for i in range(6)])
    for z in (-5.5, -1.5, 2.5, 6.0):
        k = {-5.5: 2.95, -1.5: 3.62, 2.5: 3.45, 6.0: 2.62}[z]
        m.plus(ring(k, 0.07, 40, 7, "#d9b24c", "metall").drehe(x=90).bewege(0, 7.5, z))
    for i in range(4):
        a = i * math.pi / 2 + 0.785
        m.plus(platte([(1.6, 0), (4.3, -1.2), (4.3, -2.7), (1.0, -2.2)], 0.12, "#f0b93a", "stoff", 0, 0.03).drehe(x=90).drehe(z=math.degrees(a)).bewege(0, 7.5, -5.6))
    rumpf = [[(x * b, y, z) for x, y in ((-1.25, 1.5), (-1.35, 0.9), (-0.95, 0.1), (-0.35, -0.25), (0.35, -0.25), (0.95, 0.1), (1.35, 0.9), (1.25, 1.5))] for z, b in ((-4.2, 0.55), (-3.4, 0.9), (-1.5, 1.05), (1.5, 1.05), (3.6, 0.8), (4.8, 0.15))]
    m.plus(haut(rumpf, "#8a5a32", "holz", 0, 45))
    for s in (1, -1):
        m.plus(rohr([(1.38 * s, 1.65, -3.2), (1.48 * s, 1.75, 0), (1.15 * s, 1.75, 3.4)], 0.07, 8, "#d9b24c", "metall"))
        for z in range(-3, 4):
            m.plus(rohr([(1.34 * s * (1 - max(z - 1, 0) * 0.06), 1.45, z), (2.0 * s, 4.9, z * 1.1)], 0.025, 5, "#cdbfa6", "stoff"), rohr([(1.36 * s * (1 - max(z - 1, 0) * 0.06), 1.2, z + 0.3), (1.40 * s * (1 - max(z - 1, 0) * 0.06), 1.75, z + 0.3)], 0.04, 6, "#6b4526", "holz"))
        m.plus(kugel(0.16, "#ffd27a", "glatt", 3, 12, 8).bewege(1.2 * s, 1.95, -3.4), zylinder(0.28, 0.8, 16, D, "metall", 0, 0.05).drehe(x=90).bewege(1.75 * s, 0.6, -3.6), rohr([(1.0 * s, 0.6, -3.5), (1.75 * s, 0.6, -3.5)], 0.08, 8, D, "metall"))
        for i in range(3):
            m.plus(platte([(-0.08, 0), (0.08, 0), (0.16, 0.95), (-0.06, 0.95)], 0.05, "#d9b24c", "metall", 0, 0.012).drehe(y=24).drehe(z=120 * i).bewege(1.75 * s, 0.6, -4.05))
    return m


if __name__ == "__main__":
    teile = {}
    for n, fn in A.items():
        m = fn()
        if n not in ("ast_luftschiff",):
            verschatten(m, 0.16 if not n.startswith("gleiter") else 0.5, 0.75, None, 20)
        else:
            verschatten(m, 2.5, 0.7, None, 16)
        teile[n] = m
        print(n, len(m.f), flush=True)
    for n in list(teile):
        if len(teile[n].f) > 700:
            teile[n + "__f"] = verringern(teile[n], 260 if not n.startswith(("gleiter", "ast")) else 900)
    glb(ZIEL / "dinge.glb", teile)
