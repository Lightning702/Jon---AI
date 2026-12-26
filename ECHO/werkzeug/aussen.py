from formen import *


def wagenbau(lack, spanten, raeder, scheiben, dachkante, extra=None):
    m = karosserie(spanten, raeder, lack)
    return m


def auto(lack, heck, dach_hinten, hoehe=1.46):
    r = [(0.76, 0.32, 1.38, 0.32, 0.21), (-0.76, 0.32, 1.38, 0.32, 0.21), (0.76, 0.32, -1.32, 0.32, 0.21), (-0.76, 0.32, -1.32, 0.32, 0.21)]
    l = karosserie([(-2.24, 0.78, 0.36, 0.86, 0.74), (-2.12, 0.86, 0.24, 0.94, 0.82), (-1.3, 0.88, 0.20, 0.96, 0.84), (0.0, 0.88, 0.19, 0.95, 0.84), (0.95, 0.88, 0.20, 0.93, 0.83), (1.95, 0.85, 0.24, 0.84, 0.78), (2.18, 0.78, 0.34, 0.74, 0.70)], r, lack)
    o = hoehe
    l.plus(koerper([[(0.62, o - 0.05, z), (0.60, o, z), (0.3, o + 0.02, z), (-0.3, o + 0.02, z), (-0.60, o, z), (-0.62, o - 0.05, z)] for z in (dach_hinten, 0.22)], lack))
    t = setz(scheibe([(0.76, 0.94, 0.92), (-0.76, 0.94, 0.92), (-0.60, o - 0.01, 0.22), (0.60, o - 0.01, 0.22)], [(0, 3, 2, 1)]), scheibe([(0.76, 0.96, heck), (-0.76, 0.96, heck), (-0.60, o - 0.01, dach_hinten), (0.60, o - 0.01, dach_hinten)], [(0, 1, 2, 3)]))
    m_ = -0.52
    for a, b, a2, b2 in ((0.84, m_ + 0.05, 0.20, m_ + 0.05), (m_ - 0.05, heck + 0.08, m_ - 0.05, dach_hinten + 0.03)):
        t.plus(beide(lambda: scheibe([(0.835, 0.96, a), (0.835, 0.96, b), (0.615, o - 0.03, b2), (0.615, o - 0.03, a2)], [(0, 1, 2, 3)])))
    for z0, z1 in ((0.92, 0.22), (m_, m_), (heck, dach_hinten)):
        l.plus(beide(lambda: rohr([(0.82, 0.94, z0), (0.61, o - 0.02, z1)], 0.040, 8, lack, "glatt", 0, 0.7)))
    t.plus(leuchte(0.60, 0.66, 2.10, 0.30, 0.15, "#b9c0b8", 0), leuchte(0.62, 0.74, -2.20, 0.30, 0.14, "#6a1e1a", 0))
    t.plus(k(0.72, 0.13, 0.04, 0, 0.63, 2.15, SCHWARZ, "metall"), *[k(0.70, 0.010, 0.02, 0, 0.59 + i * 0.03, 2.175, STAHL, "metall") for i in range(4)], k(1.66, 0.13, 0.14, 0, 0.42, 2.16, SCHWARZ, "metall", 0, 0.04), k(1.66, 0.13, 0.14, 0, 0.46, -2.22, SCHWARZ, "metall", 0, 0.04), k(0.52, 0.11, 0.012, 0, 0.46, 2.236, "#d8d8cc", "glatt"), k(0.52, 0.11, 0.012, 0, 0.58, -2.262, "#d8d8cc", "glatt"))
    for z in (0.10, -0.72):
        t.plus(beide(lambda: k(0.02, 0.028, 0.15, 0.885, 0.80, z, STAHL, "metall")))
    t.plus(beide(lambda: k(0.014, 0.60, 0.012, 0.878, 0.62, m_, SCHWARZ, "glatt")), beide(lambda: k(0.014, 0.55, 0.012, 0.882, 0.60, 0.80, SCHWARZ, "glatt")))
    t.plus(beide(lambda: setz(k(0.16, 0.11, 0.09, 0.96, 1.0, 0.72, SCHWARZ, "glatt", 0, 0.03), rr([(0.82, 0.95, 0.74), (0.92, 0.98, 0.72)], 0.016, SCHWARZ))), sitz(0.36, 0.52, -0.05, "#3d3a35"), sitz(-0.36, 0.52, -0.05, "#3d3a35"), k(1.2, 0.18, 0.46, 0, 0.50, -1.0, "#3d3a35", "leder"), k(1.2, 0.5, 0.14, 0, 0.76, -1.28, "#3d3a35", "leder"), lenkrad(0.36, 0.92, 0.42), k(1.5, 0.16, 0.26, 0, 0.88, 0.70, SCHWARZ, "leder"), k(1.55, 0.04, 3.6, 0, 0.20, 0, SCHWARZ))
    t.plus(rr([(0.45, 0.28, -2.0), (0.45, 0.26, -2.30)], 0.026, STAHL))
    for x, y, z, ra, b in r:
        t.plus(rad(ra, b, "#8f9698", 0, 6, 0.60).bewege(x, y, z))
    return l.plus(t)


@modell
def auto_kombi():
    m = auto("#4d6470", -2.10, -1.90, 1.48)
    m.plus(*[k(1.14, 0.025, 0.03, 0, 1.55, z, SCHWARZ, "metall") for z in (-0.2, -1.5)], beide(lambda: rr([(0.54, 1.50, 0.0), (0.54, 1.55, -0.1), (0.54, 1.55, -1.6), (0.54, 1.50, -1.7)], 0.014, STAHL)))
    return schmutz(m, 0.3, 0.6, 0.1)


@modell
def auto_limousine():
    return schmutz(auto("#6e2f2b", -1.62, -1.02, 1.43), 0.45, 0.8, 0.45, 12)


def kasten_wagen(lack, streifen=None):
    r = [(0.84, 0.36, 1.65, 0.36, 0.24), (-0.84, 0.36, 1.65, 0.36, 0.24), (0.84, 0.36, -1.55, 0.36, 0.24), (-0.84, 0.36, -1.55, 0.36, 0.24)]
    l = karosserie([(-2.60, 0.96, 0.34, 2.28, 0.90), (-2.52, 0.99, 0.28, 2.34, 0.93), (0.70, 0.99, 0.26, 2.34, 0.93), (0.95, 0.99, 0.26, 2.26, 0.92), (1.62, 0.97, 0.28, 1.28, 0.90), (2.42, 0.92, 0.32, 1.02, 0.84), (2.56, 0.84, 0.40, 0.92, 0.76)], r, lack)
    t = setz(scheibe([(0.83, 1.33, 1.64), (-0.83, 1.33, 1.64), (-0.80, 2.20, 1.04), (0.80, 2.20, 1.04)], [(0, 3, 2, 1)]), beide(lambda: scheibe([(0.998, 1.34, 1.44), (0.998, 1.34, 0.52), (0.965, 2.02, 0.52), (0.965, 2.02, 1.04)], [(0, 1, 2, 3)])), beide(lambda: scheibe([(0.42, 1.40, -2.625), (0.05, 1.40, -2.625), (0.05, 1.95, -2.61), (0.42, 1.95, -2.61)], [(0, 1, 2, 3)])).bewege(0.0, 0, 0))
    t.plus(leuchte(0.66, 0.74, 2.54, 0.26, 0.20, "#c4cac2", 0), leuchte(0.86, 1.05, -2.62, 0.12, 0.34, "#6a1e1a", 0), k(1.0, 0.22, 0.03, 0, 0.74, 2.56, SCHWARZ, "metall"), k(1.80, 0.18, 0.16, 0, 0.44, 2.54, SCHWARZ, "metall", 0, 0.04), k(1.86, 0.16, 0.16, 0, 0.42, -2.64, SCHWARZ, "metall", 0, 0.04), k(0.012, 1.70, 0.015, 0, 1.30, -2.615, SCHWARZ), beide(lambda: k(0.014, 1.55, 0.012, 0.995, 1.12, 0.42, SCHWARZ)), beide(lambda: k(0.014, 1.55, 0.012, 0.995, 1.12, -0.75, SCHWARZ)), beide(lambda: k(0.02, 0.035, 0.20, 1.0, 1.10, 0.28, SCHWARZ)), beide(lambda: setz(k(0.12, 0.28, 0.12, 1.15, 1.55, 1.32, SCHWARZ, "glatt", 0, 0.03), rr([(0.96, 1.45, 1.36), (1.1, 1.5, 1.34)], 0.02, SCHWARZ))), sitz(0.45, 0.95, 0.60), sitz(-0.45, 0.95, 0.60), lenkrad(0.45, 1.30, 1.05), k(1.75, 0.05, 4.4, 0, 0.26, 0, SCHWARZ))
    for x, y, z, ra, b in r:
        t.plus(rad(ra, b, "#9aa1a2", 0, 5, 0.58).bewege(x, y, z))
    if streifen:
        t.plus(beide(lambda: k(0.012, 0.22, 3.9, 0.997, 1.02, -0.62, streifen, "glatt", 0, 0.004)), k(1.72, 0.12, 0.30, 0, 2.42, 0.62, "#d9dbd2", "metall", 0, 0.03), beide(lambda: k(0.50, 0.15, 0.24, 0.55, 2.47, 0.62, "#2f62c8", "glatt", 1.0, 0.04)))
        t.plus(schild("RETTUNGSDIENST", 0.24, streifen, 0.012).drehe(y=90).bewege(1.0, 1.42, -1.0), schild("RETTUNGSDIENST", 0.24, streifen, 0.012).drehe(y=-90).bewege(-1.0, 1.42, -1.0))
    return l.plus(t)


@modell
def auto_transporter():
    return schmutz(kasten_wagen("#a9aa9c"), 0.45, 1.0, 0.45, 5)


@modell
def krankenwagen():
    return schmutz(kasten_wagen("#dcdccf", "#b5562a"), 0.35, 0.9, 0.2, 7)


@modell
def blatt_holz():
    m = setz(k(1.08, 2.12, 0.045, 0.55, 1.07, 0, "#8a8f7d", "holz", 0, 0.006))
    for s in (1, -1):
        m.plus(k(0.86, 0.30, 0.008, 0.55, 0.24, 0.025 * s, STAHL, "metall"), k(0.10, 0.22, 0.010, 1.00, 1.03, 0.026 * s, STAHL, "metall"), rr([(1.01, 1.06, 0.03 * s), (1.01, 1.06, 0.075 * s), (0.88, 1.06, 0.078 * s)], 0.010), k(0.30, 0.50, 0.012, 0.55, 1.65, 0.022 * s, "#6b7060", "holz"), k(0.24, 0.44, 0.012, 0.55, 1.65, 0.0245 * s, "#22302e", "glatt"))
        for i in range(3):
            m.plus(rr([(0.44 + i * 0.11, 1.44, 0.032 * s), (0.44 + i * 0.11, 1.86, 0.032 * s)], 0.0022, STAHL, seg=5))
    m.plus(*[rr([(0.0, y, 0.0), (0.0, y + 0.12, 0.0)], 0.013) for y in (0.25, 1.0, 1.8)])
    return schmutz(m, 0.35, 0.6)


@modell
def blatt_metall():
    m = setz(k(1.08, 2.12, 0.05, 0.55, 1.07, 0, "#56665f", "metall", 0, 0.006))
    for s in (1, -1):
        m.plus(k(0.90, 0.02, 0.012, 0.55, 0.50, 0.027 * s, "#465550", "metall"), k(0.90, 0.02, 0.012, 0.55, 1.55, 0.027 * s, "#465550", "metall"), k(0.80, 0.05, 0.05, 0.55, 1.05, 0.075 * s, STAHL, "metall"), k(0.08, 0.12, 0.05, 0.98, 1.05, 0.045 * s, DUNKEL, "metall"), k(0.08, 0.12, 0.05, 0.14, 1.05, 0.045 * s, DUNKEL, "metall"), k(0.34, 0.14, 0.004, 0.55, 1.80, 0.028 * s, "#3f8f5a", "glatt", 0.5))
    m.plus(*[rr([(0.0, y, 0.0), (0.0, y + 0.14, 0.0)], 0.015) for y in (0.25, 1.0, 1.8)])
    return schmutz(m, 0.4, 0.8, 0.5)


@modell
def blatt_schwing():
    m = setz(k(0.88, 2.12, 0.045, 0.45, 1.07, 0, "#b8beae", "glatt", 0, 0.006))
    for s in (1, -1):
        m.plus(k(0.86, 0.75, 0.008, 0.45, 0.42, 0.025 * s, STAHL, "metall"), k(0.12, 0.60, 0.010, 0.80, 1.10, 0.025 * s, STAHL, "metall"), ring(0.17, 0.018, 26, 8, STAHL, "metall").drehe(x=90).bewege(0.45, 1.60, 0.024 * s), zylinder(0.165, 0.006, 24, "#1c2a28", "glatt", 0, 0.001).drehe(x=90).bewege(0.45, 1.60, 0.024 * s))
    m.plus(k(0.02, 2.1, 0.03, 0.892, 1.07, 0, "#1b1c1e", "leder"))
    return schmutz(m, 0.4, 0.7)


@modell
def blatt_gitter():
    m = setz(*[k(0.05, 2.12, 0.05, x, 1.07, 0, DUNKEL, "metall") for x in (0.03, 1.06)], *[k(1.06, 0.05, 0.05, 0.55, y, 0, DUNKEL, "metall") for y in (0.05, 0.75, 1.40, 2.10)], *[rr([(0.13 + i * 0.105, 0.05, 0), (0.13 + i * 0.105, 2.10, 0)], 0.011, "#4a4d50") for i in range(9)], k(0.16, 0.22, 0.09, 0.97, 1.05, 0, "#6a5a3a", "metall"))
    ps = [(0.95 + 0.10 * math.sin(i * 0.9), 0.95 - i * 0.012, 0.055 * math.cos(i * 0.9)) for i in range(26)]
    m.plus(rohr(ps, 0.012, 6, "#77706a", "metall"))
    return schmutz(m, 0.4, 0.8, 0.8)


@modell
def blatt_aufzug():
    m = setz(k(0.76, 2.18, 0.04, 0.38, 1.10, 0, "#8d9594", "metall", 0, 0.004))
    for i in range(3):
        m.plus(k(0.006, 2.1, 0.046, 0.19 + i * 0.19, 1.10, 0, "#5b6362", "metall", 0, 0.001))
    return schmutz(m, 0.4, 0.8, 0.3)


@modell
def blatt_eingang():
    m = setz(*[k(0.09, 2.55, 0.06, x, 1.29, 0, "#4b3a2c", "holz") for x in (0.05, 1.74)], *[k(1.7, y1 - y0, 0.06, 0.9, (y0 + y1) / 2, 0, "#4b3a2c", "holz") for y0, y1 in ((0.02, 0.40), (1.12, 1.20), (2.44, 2.56))], k(1.62, 2.1, 0.012, 0.9, 1.42, 0, "#20302f", "glatt"), rr([(1.62, 0.95, 0.03), (1.62, 0.95, 0.10), (1.62, 1.45, 0.10), (1.62, 1.45, 0.03)], 0.016, MESSING), rr([(1.62, 0.95, -0.03), (1.62, 0.95, -0.10), (1.62, 1.45, -0.10), (1.62, 1.45, -0.03)], 0.016, MESSING))
    return schmutz(m, 0.35, 0.6)


def rahmen(b, h, c="#6d7a72", st="metall", tief=0.27, breit=0.07):
    return setz(beide(lambda: k(breit, h + breit, tief, b / 2 + breit / 2 - 0.01, (h + breit) / 2, 0, c, st, 0, 0.008)), k(b + breit * 2 - 0.02, breit, tief, 0, h + breit / 2 - 0.005, 0, c, st, 0, 0.008))


@modell
def rahmen_schmal():
    return schmutz(rahmen(1.1, 2.15), 0.35, 0.6, 0.35)


@modell
def rahmen_breit():
    return schmutz(rahmen(1.8, 2.15), 0.35, 0.6, 0.35)


@modell
def rahmen_aufzug():
    m = rahmen(1.5, 2.2, "#9aa3a1", "metall", 0.30, 0.12)
    m.plus(k(0.12, 0.20, 0.02, 1.02, 1.15, -0.155, STAHL, "metall"), k(0.04, 0.04, 0.02, 1.02, 1.18, -0.165, "#d8b15a", "glatt", 0.8), k(0.42, 0.12, 0.03, 0, 2.42, -0.155, DUNKEL, "metall"))
    return schmutz(m, 0.3, 0.6, 0.2)


@modell
def rahmen_eingang():
    return schmutz(rahmen(3.6, 2.6, "#4b3a2c", "holz", 0.30, 0.12), 0.3, 0.5)


@modell
def fenster():
    b, h, c = 1.70, 1.60, "#c6c8bb"
    m = setz(beide(lambda: k(0.07, h, 0.12, b / 2 - 0.03, h / 2, 0, c, "holz")), k(b, 0.07, 0.12, 0, 0.035, 0, c, "holz"), k(b, 0.07, 0.12, 0, h - 0.035, 0, c, "holz"), k(0.08, h, 0.09, 0, h / 2, 0, c, "holz"), k(b, 0.06, 0.08, 0, h * 0.68, 0, c, "holz"), k(b + 0.14, 0.045, 0.30, 0, -0.02, 0.02, "#8f8d83", "beton"), beide(lambda: rr([(0.07, 0.62, 0.05), (0.07, 0.62, 0.09), (0.07, 0.52, 0.09)], 0.008)))
    return schmutz(m, 0.4, 0.4)


@modell
def fenster_licht():
    return k(1.62, 1.54, 0.01, 0, 0.80, 0, "#f0d9a0", "glatt", 1.0, 0.001)


@modell
def lampe_roehre():
    m = setz(k(0.32, 0.05, 1.30, 0, 0.03, 0, WEISS, "metall"), beide(lambda: k(0.03, 0.09, 1.30, 0.17, -0.005, 0, WEISS, "metall", dreh=(0, 0, 25))), *[k(0.30, 0.06, 0.03, 0, 0, z, WEISS, "metall") for z in (-0.64, 0.64)])
    return schmutz(m, 0.35, 0.05, 0.3)


@modell
def lampe_glut():
    return beide(lambda: rohr([(0.07, -0.015, -0.60), (0.07, -0.015, 0.60)], 0.018, 10, "#ffffff", "glatt", 1.0))


@modell
def lampe_wand():
    return schmutz(setz(k(0.26, 0.16, 0.05, 0, 0, 0, DUNKEL, "metall"), *[rohr([(-0.10 + i * 0.10, -0.08, 0.06), (-0.10 + i * 0.10, -0.08, 0.13), (-0.10 + i * 0.10, 0.08, 0.13), (-0.10 + i * 0.10, 0.08, 0.06)], 0.006, 5, DUNKEL, "metall") for i in range(3)]), 0.3, 0.2)


@modell
def lampe_wand_glut():
    f = Feld(0.012)
    f.kasten((0, 0, 0.07), (0.11, 0.055, 0.045), 0.04, "#ffffff", "glatt", 1.0)
    return f.netz(260)


@modell
def exit_schild():
    return setz(k(0.52, 0.24, 0.06, 0, 0, 0, DUNKEL, "metall"), k(0.48, 0.20, 0.004, 0, 0, 0.032, "#1f7a45", "glatt", 1.0, 0.001), k(0.48, 0.20, 0.004, 0, 0, -0.032, "#1f7a45", "glatt", 1.0, 0.001), schild("AUSGANG", 0.062, "#e9fff0", 0.006, "glatt", 1.0).bewege(0, -0.03, 0.036), schild("AUSGANG", 0.062, "#e9fff0", 0.006, "glatt", 1.0).drehe(y=180).bewege(0, -0.03, -0.036))


@modell
def taschenlampe():
    return dreher([(0, -0.10), (0.017, -0.10), (0.018, -0.085), (0.016, -0.08), (0.016, 0.03), (0.020, 0.045), (0.028, 0.07), (0.029, 0.10), (0.025, 0.10), (0.022, 0.085), (0, 0.075)], 22, "#1d2022", "metall").plus(zylinder(0.0235, 0.004, 20, "#fff3d0", "glatt", 1.0, 0.0005).bewege(0, 0.094, 0), k(0.012, 0.03, 0.008, 0, 0.0, 0.018, ROT, "glatt"), *[ring(0.0165, 0.0018, 18, 5, "#33383a", "metall").bewege(0, -0.07 + i * 0.012, 0) for i in range(5)]).drehe(x=90)


@modell
def karte():
    return setz(k(0.090, 0.003, 0.056, 0, 0.0015, 0, "#e2e4dc", "glatt", 0, 0.001), k(0.090, 0.0034, 0.013, 0, 0.0016, -0.018, "#2f7a5a", "glatt", 0, 0.0005), k(0.022, 0.0036, 0.026, -0.028, 0.0017, 0.010, "#6a5a4d", "glatt", 0, 0.0005), rr([(0.04, 0.002, 0), (0.09, 0.003, 0.03), (0.14, 0.003, -0.02), (0.08, 0.003, -0.07), (0.04, 0.003, -0.02)], 0.003, "#2b4a86", "stoff", 6))


@modell
def batterie():
    return setz(*[setz(zylinder(0.016, 0.058, 16, "#26292b", "metall", 0, 0.002), zylinder(0.0163, 0.018, 16, "#c98a2b", "metall", 0, 0.001).bewege(0, 0.02, 0), zylinder(0.005, 0.004, 8, STAHL, "metall", 0, 0.001).bewege(0, 0.031, 0)).bewege(x, 0.030, z) for x, z in ((-0.02, 0), (0.018, 0.012))])


@modell
def sicherung():
    return setz(zylinder(0.030, 0.15, 18, "#e0d8c0", "glatt", 0, 0.004), zylinder(0.032, 0.03, 18, MESSING, "metall", 0, 0.003).bewege(0, 0.075, 0), zylinder(0.032, 0.03, 18, MESSING, "metall", 0, 0.003).bewege(0, -0.075, 0), k(0.012, 0.022, 0.07, 0, 0.10, 0, MESSING, "metall"), k(0.012, 0.022, 0.07, 0, -0.10, 0, MESSING, "metall"), zylinder(0.0305, 0.035, 18, ROT, "glatt", 0, 0.001)).drehe(z=90).bewege(0, 0.034, 0)


@modell
def schluessel():
    return setz(ring(0.020, 0.0035, 20, 7, MESSING, "metall"), rr([(0.02, 0, 0), (0.085, 0, 0)], 0.0036, MESSING), k(0.010, 0.004, 0.016, 0.078, 0, 0.009, MESSING, "metall", 0, 0.001), k(0.008, 0.004, 0.012, 0.064, 0, 0.007, MESSING, "metall", 0, 0.001), ring(0.030, 0.002, 22, 6, STAHL, "metall").bewege(-0.045, 0, 0), k(0.05, 0.004, 0.03, -0.095, 0, 0.01, "#a5332b", "leder", 0, 0.001)).bewege(0, 0.005, 0)


@modell
def zettel():
    m = setz(k(0.20, 0.002, 0.28, 0, 0.002, 0, "#d9cfae", "glatt", 0, 0.0005))
    rng = np.random.default_rng(8)
    for i in range(13):
        l = 0.15 if i % 5 else 0.09
        m.plus(k(l * rng.uniform(0.8, 1.0), 0.0008, 0.003, -0.08 + l / 2, 0.0036, -0.11 + i * 0.017, "#33383f", "glatt", 0, 0.0001))
    return m


@modell
def telefon():
    f = Feld(0.010)
    f.kasten((0, 0.045, 0), (0.105, 0.045, 0.10), 0.03, "#16181a", "glatt", dreh=(10, 0, 0))
    m = f.netz(700)
    m.plus(zylinder(0.055, 0.012, 26, "#26292b", "glatt").drehe(x=16).bewege(0, 0.094, 0.03), *[zylinder(0.0075, 0.014, 10, "#d8d3bd", "glatt").bewege(math.cos(a) * 0.04, 0, math.sin(a) * 0.04).drehe(x=16).bewege(0, 0.095, 0.03) for a in np.linspace(0.4, 5.6, 10)], rr([(-0.105, 0.125, -0.045), (-0.07, 0.145, -0.045), (0.07, 0.145, -0.045), (0.105, 0.125, -0.045)], [0.022, 0.014, 0.014, 0.022], "#16181a", "glatt", 10), *[zylinder(0.024, 0.03, 14, "#16181a", "glatt").bewege(0.105 * s, 0.110, -0.045) for s in (1, -1)], rohr([(-0.12 - 0.012 * math.cos(i * 1.3), 0.02 + 0.010 * math.sin(i * 1.3), -0.04 + i * 0.006) for i in range(28)], 0.003, 5, "#16181a", "leder"))
    return m


@modell
def hebel():
    return setz(rr([(0, 0, 0), (0, 0.30, 0)], 0.014), kugel(0.034, ROT, "glatt", 0, 16, 10).bewege(0, 0.32, 0), zylinder(0.045, 0.03, 16, DUNKEL, "metall").drehe(z=90))


@modell
def laterne():
    return schmutz(setz(dreher([(0, 0), (0.14, 0), (0.14, 0.25), (0.08, 0.35), (0.055, 3.2), (0.045, 6.0), (0, 6.0)], 14, "#3b4341", "metall"), rr([(0, 5.9, 0), (0, 6.5, 0.15), (0, 6.7, 0.6), (0, 6.65, 1.2)], 0.045, "#3b4341"), k(0.30, 0.12, 0.70, 0, 6.62, 1.45, "#3b4341", "metall", 0, 0.05)), 0.4, 1.5, 0.4).plus(k(0.22, 0.03, 0.52, 0, 6.555, 1.45, "#ffc983", "glatt", 1.0))


@modell
def vordach():
    m = setz(k(8.4, 0.34, 4.2, 0, 3.15, 2.1, "#a29f92", "beton", 0, 0.05), *[zylinder(0.16, 3.0, 18, "#8f8c80", "beton").bewege(x, 1.5, 3.7) for x in (-3.8, 3.8)], k(7.2, 0.16, 3.4, 0, -0.02, 1.9, "#85827a", "beton"), k(6.0, 0.62, 0.22, 0, 3.72, 3.9, "#2b2f31", "metall", 0, 0.03), k(5.85, 0.50, 0.02, 0, 3.72, 4.015, "#a5221c", "glatt", 0.8, 0.002), schild("NOTAUFNAHME", 0.32, "#fff4e8", 0.03, "glatt", 1.4).bewege(0, 3.60, 4.03), *[k(0.5, 0.04, 0.5, x, 2.97, 2.1, "#ffe9c0", "glatt", 1.0) for x in (-2.4, 2.4)])
    return schmutz(m, 0.35, 1.0)


@modell
def schild_a():
    return schild("KLINIK ST.", 1.35, "#e4f3ee", 0.16, "glatt", 1.4)


@modell
def schild_b():
    return schild("ELIAS", 1.35, "#e4f3ee", 0.16, "glatt", 1.4)


@modell
def lueftung():
    m = setz(k(2.6, 1.3, 1.7, 0, 0.80, 0, "#8a9290", "metall", 0, 0.03), k(2.7, 0.16, 1.8, 0, 0.08, 0, "#6a6861", "beton"), *[setz(ring(0.48, 0.05, 26, 8, DUNKEL, "metall"), *[rr([(0, 0, 0), (math.cos(a) * 0.46, 0, math.sin(a) * 0.46)], 0.02, DUNKEL, seg=5) for a in np.linspace(0, math.tau, 7)[:6]], zylinder(0.46, 0.02, 26, "#16181a", "metall").bewege(0, -0.04, 0)).bewege(x, 1.48, 0) for x in (-0.62, 0.62)], *[k(2.3, 0.03, 0.05, 0, 0.35 + i * 0.12, 0.86, "#5b6362", "metall", dreh=(30, 0, 0)) for i in range(8)], rr([(1.3, 0.6, 0.3), (1.9, 0.6, 0.3), (1.9, 0.05, 0.3)], 0.12, "#7d8583"))
    return schmutz(m, 0.45, 0.8, 0.5)


@modell
def antenne():
    m = setz(*[rr([(math.cos(a) * 0.45, 0, math.sin(a) * 0.45), (math.cos(a) * 0.10, 8.0, math.sin(a) * 0.10)], 0.03, "#8a3a30") for a in (0.5, 2.6, 4.7)], rr([(0, 8.0, 0), (0, 10.4, 0)], 0.025, STAHL), kugel(0.13, "#ff3a2a", "glatt", 1.6, 14, 9).bewege(0, 8.2, 0))
    for i in range(10):
        r1, r2, y = 0.45 - i * 0.035, 0.45 - (i + 1) * 0.035, i * 0.8
        for a, b in ((0.5, 2.6), (2.6, 4.7), (4.7, 6.78)):
            m.plus(rr([(math.cos(a) * r1, y, math.sin(a) * r1), (math.cos(b) * r2, y + 0.8, math.sin(b) * r2)], 0.012, "#8a3a30", seg=5))
    return m


@modell
def schranke():
    m = setz(k(0.36, 1.05, 0.36, 0, 0.53, 0, "#c2a23a", "metall", 0, 0.03), k(0.42, 0.06, 0.42, 0, 0.03, 0, DUNKEL, "metall"), k(0.10, 0.07, 0.02, 0, 0.85, 0.185, "#a5221c", "glatt", 0.9))
    for i in range(9):
        m.plus(k(0.42, 0.10, 0.05, 0.25 + i * 0.42, 1.00, 0, "#b5302a" if i % 2 else "#dcdccf", "glatt", 0, 0.006))
    return schmutz(m, 0.35, 0.6, 0.2)


@modell
def zaun():
    m = setz(*[k(0.10, 2.3, 0.10, x, 1.15, 0, "#2f3335", "metall") for x in (-2.0,)], *[k(4.0, 0.05, 0.04, 0, y, 0, "#2f3335", "metall") for y in (0.25, 1.85)])
    for i in range(20):
        x = -1.9 + i * 0.2
        m.plus(rr([(x, 0.05, 0), (x, 2.05, 0), (x, 2.22, 0)], [0.012, 0.012, 0.002], "#2f3335", seg=5))
    return schmutz(m, 0.3, 0.6, 0.6)


@modell
def hochhaus():
    m = setz(k(14, 26, 12, 0, 13, 0, "#2b2f36", "beton", 0, 0.05), k(5, 2.5, 4, 2, 27, 0, "#23262c", "beton"))
    rng = np.random.default_rng(12)
    for s in (0, 1, 2, 3):
        b, t = (14, 6.0) if s % 2 == 0 else (12, 7.0)
        for r in range(8):
            for i in range(7 if s % 2 == 0 else 6):
                an_ = rng.random() < 0.16
                x = -b / 2 + (i + 0.5) * b / (7 if s % 2 == 0 else 6)
                m.plus(k(1.1, 1.5, 0.05, x, 3 + r * 3, t + 0.01, "#ffd08a" if an_ else "#14171c", "glatt", 1.0 if an_ else 0, 0.002).drehe(y=90 * s))
    return m


@modell
def muellcontainer():
    return schmutz(setz(k(1.3, 0.95, 0.95, 0, 0.70, 0, "#3f5a4a", "metall", 0, 0.03), k(1.36, 0.08, 1.02, 0, 1.22, 0.02, "#34493d", "metall", 0, 0.03, (4, 0, 0)), rollen(0.50, 0.34, 0.09), beide(lambda: rr([(0.68, 0.95, -0.2), (0.74, 0.95, -0.2), (0.74, 0.95, 0.2), (0.68, 0.95, 0.2)], 0.018))), 0.5, 0.6, 0.6)


@modell
def barrikade():
    m = setz(BAU["bett"]().drehe(x=62).drehe(y=20).bewege(0.1, 0.9, 0.2), BAU["aktenschrank"]().drehe(z=78).bewege(0.5, 0.5, -0.3), BAU["stuhl"]().drehe(x=130).bewege(-0.7, 1.3, 0.1), BAU["karton"]().bewege(-0.8, 0, 0.4)) if "bett" in BAU else Netz()
    rng = np.random.default_rng(1)
    for i in range(12):
        m.plus(k(rng.uniform(0.1, 0.35), rng.uniform(0.08, 0.2), rng.uniform(0.1, 0.3), rng.uniform(-1.3, 1.3), 0.08, rng.uniform(-0.6, 0.8), "#77746a", "beton", 0, 0.02, (rng.uniform(-30, 30), rng.uniform(0, 90), 0)))
    return m
