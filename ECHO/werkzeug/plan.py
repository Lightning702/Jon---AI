import math

HOCH = 4.0
LICHT = 3.1
BREIT, TIEF = 44.0, 24.0
GANG = (10.5, 13.5)
EBENEN = {"k": -4.0, "e": 0.0, "s1": 4.0, "s2": 8.0, "p": 12.0}

RAEUME = []
TUEREN = []
FENSTER = []
DINGE = []
LAMPEN = []
MARKEN = []
KISTEN = []


def raum(ebene, name, x0, z0, x1, z1, boden="LINO", wand="PUTZ", decke="PLATTEN", titel=""):
    RAEUME.append(dict(ebene=ebene, name=name, x0=x0, z0=z0, x1=x1, z1=z1, boden=boden, wand=wand, decke=decke, titel=titel or name))


def tuer(ebene, x, z, achse, art="holz", breit=1.1, schloss="", offen=0):
    TUEREN.append(dict(ebene=ebene, x=x, z=z, achse=achse, art=art, breit=breit, schloss=schloss, offen=offen, hoch=2.15 if art != "aufzug" else 2.2))


def ding(ebene, name, x, z, dreh=0, y=0.0, fest=1, id_=""):
    DINGE.append(dict(ebene=ebene, name=name, x=x, y=y, z=z, dreh=dreh, fest=fest, id=id_))


def lampe(ebene, x, z, kraft=1.0, art="roehre", flackern=0.0, farbe="kalt", y=None):
    LAMPEN.append(dict(ebene=ebene, x=x, z=z, y=LICHT - 0.06 if y is None else y, kraft=kraft, art=art, flackern=flackern, farbe=farbe))


def marke(ebene, art, name, x, z, dreh=0, y=0.0, wert=0):
    MARKEN.append(dict(ebene=ebene, art=art, name=name, x=x, y=y, z=z, dreh=dreh, wert=wert))


def gemeinsam(e, wand, boden, decke):
    raum(e, "gang", 3.2, GANG[0], 40.8, GANG[1], boden, wand, decke, "Flur")
    raum(e, "treppe_west", 0, 8, 3.2, 14.6, "BETON", "BETON", "OFFEN", "Treppenhaus West")
    raum(e, "treppe_ost", 40.8, 8, 44, 14.6, "BETON", "BETON", "OFFEN", "Treppenhaus Ost")
    raum(e, "aufzug", 20.6, 13.5, 23.4, 16.1, "METALL", "METALL", "OFFEN", "Aufzug")
    tuer(e, 22.0, 13.5, "x", "aufzug", 1.5, "strom")


def reihe(e, seite, felder):
    for name, x0, x1, boden, wand, titel, tx, art, schloss in felder:
        if seite == "n":
            raum(e, name, x0, 0, x1, GANG[0], boden, wand, "PLATTEN", titel)
            tuer(e, tx, GANG[0], "x", art, 1.8 if art == "schwing" else 1.1, schloss)
        else:
            raum(e, name, x0, GANG[1], x1, TIEF, boden, wand, "PLATTEN", titel)
            tuer(e, tx, GANG[1], "x", art, 1.8 if art == "schwing" else 1.1, schloss)


gemeinsam("s2", "PUTZ", "LINO", "PLATTEN")
tuer("s2", 3.2, 12, "z", "metall")
tuer("s2", 40.8, 12, "z", "metall", 1.1, "karte")
raum("s2", "ost_n", 40.8, 0, 44, 8, "FLIESEN", "KACHEL", "PLATTEN", "Bad")
reihe("s2", "n", [
    ("zimmer_201", 3.2, 10.4, "LINO", "FARBE", "Zimmer 201", 6.0, "holz", ""),
    ("zimmer_202", 10.4, 17.6, "LINO", "FARBE", "Zimmer 202", 14.0, "holz", ""),
    ("station", 17.6, 26.4, "LINO", "FARBE", "Stationszimmer", 22.0, "holz", ""),
    ("zimmer_203", 26.4, 33.6, "LINO", "FARBE", "Zimmer 203", 30.0, "holz", ""),
    ("spielzimmer", 33.6, 40.8, "LINO", "FARBE", "Spielzimmer", 37.0, "holz", ""),
])
reihe("s2", "s", [
    ("zimmer_204", 3.2, 11.4, "LINO", "FARBE", "Zimmer 204", 7.0, "holz", ""),
    ("bad", 11.4, 20.6, "FLIESEN", "KACHEL", "Baderaum", 16.0, "holz", ""),
    ("zimmer_205", 23.4, 32.0, "LINO", "FARBE", "Zimmer 205", 27.5, "holz", ""),
    ("archiv", 32.0, 40.8, "LINO", "PUTZ", "Archiv", 36.0, "holz", ""),
])
tuer("s2", 40.8, 4, "z", "holz")

gemeinsam("s1", "KACHELGRUEN", "SCHACH", "PLATTEN")
tuer("s1", 40.8, 12, "z", "metall")
tuer("s1", 3.2, 12, "z", "gitter", 1.1, "zu")
raum("s1", "west_n", 0, 0, 3.2, 8, "FLIESEN", "KACHEL", "PLATTEN", "Schleuse")
raum("s1", "ost_n", 40.8, 0, 44, 8, "FLIESEN", "KACHEL", "PLATTEN", "Umkleide")
reihe("s1", "n", [
    ("op_1", 3.2, 14.0, "FLIESEN", "KACHELGRUEN", "Operationssaal 1", 9.0, "schwing", ""),
    ("schleuse", 14.0, 20.0, "FLIESEN", "KACHEL", "Waschschleuse", 17.0, "holz", ""),
    ("op_2", 20.0, 31.0, "FLIESEN", "KACHELGRUEN", "Operationssaal 2", 26.0, "schwing", ""),
    ("aufwach", 31.0, 40.8, "LINO", "KACHEL", "Aufwachraum", 36.0, "holz", ""),
])
reihe("s1", "s", [
    ("labor", 3.2, 12.6, "FLIESEN", "KACHEL", "Labor", 8.0, "holz", ""),
    ("roentgen", 12.6, 20.6, "LINO", "PUTZ", "Röntgen", 16.0, "metall", ""),
    ("arzt", 23.4, 31.4, "LINO", "FARBE", "Chefarzt", 27.0, "holz", ""),
    ("blutbank", 31.4, 40.8, "FLIESEN", "KACHEL", "Blutbank", 36.0, "metall", ""),
])
tuer("s1", 3.2, 5, "z", "holz")
tuer("s1", 40.8, 4, "z", "holz")

raum("e", "gang", 3.2, GANG[0], 40.8, GANG[1], "SCHACH", "KACHEL", "PLATTEN", "Flur")
raum("e", "treppe_west", 0, 8, 3.2, 14.6, "BETON", "BETON", "OFFEN", "Treppenhaus West")
raum("e", "treppe_ost", 40.8, 8, 44, 14.6, "BETON", "BETON", "OFFEN", "Treppenhaus Ost")
raum("e", "aufzug", 20.6, 13.5, 23.4, 16.1, "METALL", "METALL", "OFFEN", "Aufzug")
tuer("e", 22.0, 13.5, "x", "aufzug", 1.5, "strom")
tuer("e", 40.8, 12, "z", "metall")
tuer("e", 3.2, 12, "z", "metall", 1.1, "keller")
raum("e", "west_n", 0, 0, 3.2, 8, "FLIESEN", "KACHEL", "PLATTEN", "Toilette")
raum("e", "ost_n", 40.8, 0, 44, 8, "FLIESEN", "KACHEL", "PLATTEN", "Toilette")
reihe("e", "n", [
    ("notaufnahme", 3.2, 16.0, "FLIESEN", "KACHEL", "Notaufnahme", 10.0, "schwing", ""),
    ("gips", 16.0, 23.0, "FLIESEN", "KACHEL", "Gipsraum", 19.5, "holz", ""),
    ("kapelle", 23.0, 32.0, "HOLZ", "PUTZ", "Kapelle", 27.5, "schwing", ""),
    ("kueche", 32.0, 40.8, "FLIESEN", "KACHEL", "Küche", 36.0, "holz", ""),
])
raum("e", "halle", 3.2, GANG[1], 20.6, TIEF, "SCHACH", "FARBE", "PLATTEN", "Eingangshalle")
tuer("e", 12.0, GANG[1], "x", "offen", 3.6)
raum("e", "warte", 23.4, GANG[1], 32.4, TIEF, "LINO", "FARBE", "PLATTEN", "Wartebereich")
tuer("e", 28.0, GANG[1], "x", "holz")
raum("e", "verwaltung", 32.4, GANG[1], 40.8, TIEF, "LINO", "FARBE", "PLATTEN", "Verwaltung")
tuer("e", 36.5, GANG[1], "x", "holz")
tuer("e", 3.2, 5, "z", "holz")
tuer("e", 40.8, 4, "z", "holz")
tuer("e", 12.0, TIEF, "x", "eingang", 3.6, "kette")

gemeinsam("k", "BETON", "BETON", "BETON")
tuer("k", 3.2, 12, "z", "metall")
tuer("k", 40.8, 12, "z", "gitter", 1.1, "zu")
reihe("k", "n", [
    ("waesche", 3.2, 13.0, "FLIESEN", "KACHEL", "Wäscherei", 8.0, "schwing", ""),
    ("heizung", 13.0, 24.0, "BETON", "BETON", "Heizung", 18.5, "metall", ""),
    ("generator", 24.0, 40.8, "BETON", "BETON", "Generatorraum", 32.0, "metall", ""),
])
reihe("k", "s", [
    ("leichenhalle", 3.2, 14.6, "FLIESEN", "KACHELGRUEN", "Leichenhalle", 9.0, "schwing", ""),
    ("obduktion", 14.6, 20.6, "FLIESEN", "KACHELGRUEN", "Obduktion", 17.6, "metall", ""),
    ("telefon", 23.4, 30.0, "BETON", "PUTZ", "Telefonzentrale", 26.5, "holz", ""),
    ("kellerlager", 30.0, 40.8, "BETON", "BETON", "Altes Lager", 35.0, "metall", ""),
])


def finde(e, n):
    return next(r for r in RAEUME if r["ebene"] == e and r["name"] == n)


def nach(e, n, u, v, name, dreh=0, y=0.0, fest=1, id_=""):
    r = finde(e, n)
    ding(e, name, r["x0"] + (r["x1"] - r["x0"]) * u, r["z0"] + (r["z1"] - r["z0"]) * v, dreh, y, fest, id_)


def an(e, n, wand, u, name, ab=0.35, y=0.0, fest=1, id_="", dreh=0):
    r = finde(e, n)
    b, t = r["x1"] - r["x0"], r["z1"] - r["z0"]
    x, z, d = {"n": (r["x0"] + b * u, r["z0"] + 0.1 + ab, 0), "s": (r["x0"] + b * u, r["z1"] - 0.1 - ab, 180),
               "w": (r["x0"] + 0.1 + ab, r["z0"] + t * u, 90), "o": (r["x1"] - 0.1 - ab, r["z0"] + t * u, 270)}[wand]
    ding(e, name, x, z, d + dreh, y, fest, id_)


def zimmer(e, n, seite="n"):
    fern, tuerseite = ("n", "s") if seite == "n" else ("s", "n")
    for w, d in (("w", 0), ("o", 0)):
        for u in ((0.24, 0.6) if seite == "n" else (0.4, 0.76)):
            an(e, n, w, u, "bett", 1.05)
            an(e, n, w, u + 0.105, "nachttisch", 0.28)
            an(e, n, w, u - 0.095, "infusion", 0.35)
    an(e, n, tuerseite, 0.88, "spind", 0.32, id_="versteck")
    an(e, n, tuerseite, 0.12, "waschbecken", 0.25)
    nach(e, n, 0.5, 0.32 if seite == "n" else 0.68, "vorhang", 0, 0, 0)
    an(e, n, fern, 0.5, "stuhl", 0.5)


for n in ("zimmer_201", "zimmer_202", "zimmer_203"):
    zimmer("s2", n)
for n in ("zimmer_204", "zimmer_205"):
    zimmer("s2", n, "s")
nach("s2", "station", 0.5, 0.42, "schreibtisch", 180)
nach("s2", "station", 0.5, 0.33, "stuhl", 0)
nach("s2", "station", 0.5, 0.42, "bildschirm", 180, 0.76, 0)
an("s2", "station", "w", 0.3, "aktenschrank", 0.35)
an("s2", "station", "w", 0.42, "aktenschrank", 0.35)
an("s2", "station", "w", 0.62, "medikamente", 0.3)
an("s2", "station", "o", 0.35, "regal", 0.3)
an("s2", "station", "o", 0.7, "spind", 0.32, id_="versteck")
an("s2", "station", "n", 0.5, "wagen", 0.4)
for i, (u, v, d) in enumerate(((0.3, 0.3, 20), (0.62, 0.36, 200), (0.45, 0.62, 110))):
    nach("s2", "spielzimmer", u, v, "kinderstuhl", d)
nach("s2", "spielzimmer", 0.46, 0.45, "kindertisch", 12)
an("s2", "spielzimmer", "n", 0.7, "schaukelpferd", 1.1)
an("s2", "spielzimmer", "w", 0.4, "regal", 0.3)
an("s2", "spielzimmer", "o", 0.8, "spind", 0.32, id_="versteck")
nach("s2", "spielzimmer", 0.2, 0.75, "puppe", 40, 0, 0)
for u in (0.25, 0.5, 0.75):
    nach("s2", "bad", u, 0.72, "wanne", 0)
an("s2", "bad", "w", 0.3, "waschbecken", 0.25)
an("s2", "bad", "w", 0.45, "waschbecken", 0.25)
an("s2", "bad", "o", 0.3, "rollstuhl", 0.6)
an("s2", "bad", "n", 0.12, "spind", 0.32, id_="versteck")
for i in range(4):
    nach("s2", "archiv", 0.2 + 0.2 * i, 0.55, "regal", 90)
    nach("s2", "archiv", 0.2 + 0.2 * i, 0.8, "regal", 90)
an("s2", "archiv", "o", 0.15, "spind", 0.32, id_="versteck")
an("s2", "archiv", "n", 0.15, "karton", 0.4)
for x, z, d, n in ((9.4, 10.95, 90, "trage"), (18.6, 13.0, 270, "rollstuhl"), (29.0, 13.0, 90, "wagen"), (33.2, 10.95, 90, "bett"), (24.6, 10.85, 0, "bank"), (12.6, 13.15, 180, "feuerloescher")):
    ding("s2", n, x, z, d)
an("s2", "ost_n", "n", 0.5, "toilette", 0.4)
an("s2", "ost_n", "o", 0.6, "waschbecken", 0.25)

for n in ("op_1", "op_2"):
    nach("s1", n, 0.5, 0.42, "op_tisch", 90)
    nach("s1", n, 0.5, 0.42, "op_lampe", 0, LICHT, 0)
    nach("s1", n, 0.68, 0.36, "monitorwagen", 250)
    nach("s1", n, 0.34, 0.38, "wagen", 100)
    nach("s1", n, 0.36, 0.56, "infusion", 0)
    an("s1", n, "n", 0.2, "medikamente", 0.3)
    an("s1", n, "n", 0.8, "medikamente", 0.3)
    an("s1", n, "o", 0.8, "spind", 0.32, id_="versteck")
for u in (0.2, 0.4, 0.6):
    an("s1", "schleuse", "w", u, "waschbecken", 0.25)
an("s1", "schleuse", "o", 0.4, "regal", 0.3)
for u in (0.2, 0.45, 0.7):
    an("s1", "aufwach", "n", u, "bett", 1.05)
an("s1", "aufwach", "s", 0.85, "spind", 0.32, id_="versteck")
nach("s1", "aufwach", 0.3, 0.3, "vorhang", 90, 0, 0)
for v in (0.45, 0.72):
    nach("s1", "labor", 0.5, v, "labortisch", 0)
an("s1", "labor", "w", 0.5, "medikamente", 0.3)
an("s1", "labor", "o", 0.75, "kuehlschrank", 0.35)
an("s1", "labor", "n", 0.15, "spind", 0.32, id_="versteck")
nach("s1", "roentgen", 0.5, 0.6, "roentgen", 0)
an("s1", "roentgen", "w", 0.3, "leuchtkasten", 0.06, 1.5, 0)
an("s1", "roentgen", "o", 0.25, "schreibtisch", 0.45)
nach("s1", "arzt", 0.5, 0.62, "schreibtisch", 180)
nach("s1", "arzt", 0.5, 0.72, "stuhl", 180)
an("s1", "arzt", "w", 0.6, "regal", 0.3)
an("s1", "arzt", "w", 0.4, "aktenschrank", 0.35)
an("s1", "arzt", "o", 0.5, "spind", 0.32, id_="versteck")
for u in (0.2, 0.4, 0.6, 0.8):
    an("s1", "blutbank", "s", u, "kuehlschrank", 0.35)
nach("s1", "blutbank", 0.5, 0.4, "labortisch", 0)
for x, z, d, n in ((12.0, 13.0, 90, "trage"), (19.4, 10.95, 90, "monitorwagen"), (33.0, 13.0, 90, "trage"), (37.8, 10.95, 90, "rollstuhl"), (5.6, 13.15, 180, "feuerloescher")):
    ding("s1", n, x, z, d)

for u in (0.18, 0.42, 0.66, 0.88):
    an("e", "notaufnahme", "n", u, "trage", 1.15)
    nach("e", "notaufnahme", u + 0.11, 0.16, "vorhang", 90, 0, 0)
an("e", "notaufnahme", "s", 0.12, "medikamente", 0.3)
an("e", "notaufnahme", "s", 0.85, "spind", 0.32, id_="versteck")
nach("e", "notaufnahme", 0.5, 0.55, "wagen", 30)
nach("e", "gips", 0.5, 0.45, "op_tisch", 0)
an("e", "gips", "w", 0.4, "regal", 0.3)
for v in (0.38, 0.52, 0.66, 0.8):
    nach("e", "kapelle", 0.28, v, "kirchenbank", 180)
    nach("e", "kapelle", 0.72, v, "kirchenbank", 180)
nach("e", "kapelle", 0.5, 0.14, "altar", 0)
for u in (0.25, 0.5, 0.75):
    nach("e", "kueche", u, 0.45, "labortisch", 90)
an("e", "kueche", "n", 0.3, "kuehlschrank", 0.35)
an("e", "kueche", "o", 0.7, "spind", 0.32, id_="versteck")
nach("e", "halle", 0.24, 0.42, "empfang", 90)
nach("e", "halle", 0.24, 0.42, "bildschirm", 90, 1.08, 0)
for v in (0.3, 0.5, 0.7):
    nach("e", "halle", 0.78, v, "bank", 270)
an("e", "halle", "o", 0.88, "automat", 0.42)
for x, z in ((8.0, 20.4), (15.8, 20.4)):
    ding("e", "saeule", x, z)
for v in (0.3, 0.5, 0.7):
    nach("e", "warte", 0.3, v, "bank", 90)
    nach("e", "warte", 0.7, v, "bank", 270)
an("e", "warte", "s", 0.88, "spind", 0.32, id_="versteck")
nach("e", "verwaltung", 0.35, 0.5, "schreibtisch", 0)
nach("e", "verwaltung", 0.7, 0.5, "schreibtisch", 0)
an("e", "verwaltung", "o", 0.5, "aktenschrank", 0.35)
an("e", "verwaltung", "o", 0.62, "aktenschrank", 0.35)
an("e", "verwaltung", "w", 0.8, "spind", 0.32, id_="versteck")
for x, z, d, n in ((17.4, 10.95, 90, "rollstuhl"), (25.0, 13.0, 180, "bank"), (33.4, 10.95, 90, "trage")):
    ding("e", n, x, z, d)

for u in (0.15, 0.32, 0.49, 0.66):
    an("k", "waesche", "n", u, "waschmaschine", 0.42)
nach("k", "waesche", 0.5, 0.55, "waeschewagen", 15)
nach("k", "waesche", 0.75, 0.7, "waeschewagen", 100)
an("k", "waesche", "o", 0.7, "spind", 0.32, id_="versteck")
nach("k", "heizung", 0.32, 0.4, "kessel", 0)
nach("k", "heizung", 0.7, 0.4, "kessel", 0)
an("k", "heizung", "s", 0.12, "spind", 0.32, id_="versteck")
nach("k", "generator", 0.5, 0.45, "generator", 0)
an("k", "generator", "s", 0.28, "sicherungskasten", 0.12, 1.35, 0)
an("k", "generator", "o", 0.4, "fass", 0.5)
an("k", "generator", "o", 0.52, "fass", 0.5)
an("k", "generator", "w", 0.75, "spind", 0.32, id_="versteck")
for u in (0.12, 0.27, 0.42, 0.57, 0.72):
    an("k", "leichenhalle", "s", u, "kuehlfach", 0.55)
nach("k", "leichenhalle", 0.35, 0.4, "leichentisch", 0)
nach("k", "leichenhalle", 0.68, 0.4, "leichentisch", 0)
an("k", "leichenhalle", "o", 0.2, "spind", 0.32, id_="versteck")
nach("k", "obduktion", 0.5, 0.55, "leichentisch", 90)
nach("k", "obduktion", 0.5, 0.55, "op_lampe", 0, LICHT, 0)
an("k", "obduktion", "o", 0.7, "medikamente", 0.3)
nach("k", "telefon", 0.5, 0.75, "schreibtisch", 180)
nach("k", "telefon", 0.5, 0.85, "stuhl", 180)
an("k", "telefon", "w", 0.6, "schaltschrank", 0.35)
an("k", "telefon", "o", 0.6, "schaltschrank", 0.35)
for u in (0.2, 0.5, 0.8):
    nach("k", "kellerlager", u, 0.55, "regal", 90)
an("k", "kellerlager", "s", 0.5, "karton", 0.5)
an("k", "kellerlager", "o", 0.15, "spind", 0.32, id_="versteck")
for x, z, d, n in ((11.0, 10.95, 90, "trage"), (29.0, 13.0, 90, "waeschewagen"), (37.4, 10.95, 90, "bett")):
    ding("k", n, x, z, d)

for x, d, n in ((12.0, 180, "auto_kombi"), (17.4, 180, "auto_limousine"), (28.2, 176, "auto_transporter"), (36.4, 183, "auto_limousine")):
    ding("p", n, x, 19.2, d, id_="eigenes" if n == "auto_kombi" else "")
ding("p", "auto_kombi", 33.6, 4.8, 4, id_="alt")
ding("p", "auto_limousine", 22.8, 4.6, 0)
for x in (6.0, 16.7, 27.4, 38.1):
    for z in (3.0, 9.4, 14.6, 21.0):
        ding("p", "pfeiler", x, z)
for x in (9.0, 14.7, 20.1, 25.5, 30.9, 36.4):
    ding("p", "radstopp", x, 22.6)
    ding("p", "radstopp", x, 1.4)
ding("p", "kassenautomat", 4.4, 15.4, 90)
ding("p", "karton", 40.0, 4.0, 20)
ding("p", "einkaufswagen", 25.2, 13.2, 60)

for e, art in (("s2", "kalt"), ("s1", "gruen"), ("e", "kalt"), ("k", "warm")):
    for i, x in enumerate((7.0, 13.4, 19.8, 26.2, 32.6, 38.4)):
        lampe(e, x, 12.0, 0.55 if (i + len(e)) % 3 else 1.0, "roehre", 0.55 if i in (1, 4) else 0.0, art)
    for r in [r for r in RAEUME if r["ebene"] == e and r["name"] not in ("gang", "aufzug")]:
        mx, mz = (r["x0"] + r["x1"]) / 2, (r["z0"] + r["z1"]) / 2
        z_ = sum(map(ord, e + r["name"]))
        if "treppe" in r["name"]:
            lampe(e, mx, r["z0"] + 0.5, 0.7, "wand", 0.3 if z_ % 3 == 0 else 0, "warm", 2.5)
        else:
            lampe(e, mx, mz, 0.65 if z_ % 3 == 0 else 0.0, "roehre", 0.6 if z_ % 4 == 0 else 0.0, art)
for x in (11.4, 22.0, 32.6):
    for z in (6.2, 17.8):
        lampe("p", x, z, 0.9 if (x, z) != (32.6, 6.2) else 0.5, "roehre", 0.5 if (x, z) == (32.6, 6.2) else 0, "natrium", 2.7)
lampe("p", 1.6, 12.4, 0.9, "wand", 0, "warm", 2.5)

marke("p", "start", "start", 14.0, 16.8, 300)
marke("p", "auto", "auto", 13.6, 19.4)
marke("p", "ding", "taschenlampe", 12.0, 16.65, 0, 0.86)
marke("s2", "ding", "karte", 22.9, 4.5, 15, 0.79)
marke("s2", "ding", "rekorder", 21.45, 4.3, 25, 0.79)
marke("s2", "zettel", "anruf", 21.2, 4.4, 340, 0.79, 0)
marke("s2", "zettel", "kind", 36.4, 4.8, 20, 0.56, 1)
marke("s2", "ding", "batterie", 5.0, 0.0, 0, 0.0)
marke("s1", "ding", "sicherung", 26.6, 4.3, 0, 0.95, 1)
marke("s1", "zettel", "arzt", 27.0, 20.0, 170, 0.79, 2)
marke("s1", "ding", "batterie2", 8.2, 18.2, 0, 0.93)
marke("s1", "ding", "sicherung", 36.4, 17.7, 0, 0.93, 2)
marke("e", "ding", "sicherung", 27.5, 1.45, 0, 1.02, 3)
marke("e", "ding", "kellerschluessel", 36.0, 18.7, 0, 0.79)
marke("e", "zettel", "pfoertner", 7.4, 17.6, 80, 1.09, 3)
marke("e", "ding", "batterie3", 34.2, 4.6, 0, 0.93)
marke("k", "kasten", "sicherungskasten", 28.7, 10.2)
marke("k", "hebel", "generator", 32.4, 6.6, 0, 1.1)
marke("k", "zettel", "letzte", 27.4, 21.3, 190, 0.79, 4)
marke("k", "band", "telefon", 26.3, 21.4, 180, 0.79)
del MARKEN[[m["name"] for m in MARKEN].index("batterie")]
marke("s2", "ding", "batterie", 24.0, 4.6, 0, 0.79)

for e, n in (("s2", "zimmer_202"), ("s2", "bad"), ("s1", "op_1"), ("s1", "schleuse"), ("e", "notaufnahme"), ("e", "kapelle"), ("e", "warte"), ("k", "leichenhalle"), ("k", "waesche"), ("k", "kellerlager")):
    r = finde(e, n)
    marke(e, "schreck", n, (r["x0"] + r["x1"]) / 2, (r["z0"] + r["z1"]) / 2)
for e in ("s2", "s1", "e", "k"):
    for i, x in enumerate((10.5, 22.0, 34.0)):
        marke(e, "schreck", f"gang_{i}", x, 12.0)


def oeffnungen(r, wand):
    aus = []
    fest = {"n": r["z0"], "s": r["z1"], "w": r["x0"], "o": r["x1"]}[wand]
    a, b = (r["x0"], r["x1"]) if wand in "ns" else (r["z0"], r["z1"])
    for t in TUEREN:
        if t["ebene"] != r["ebene"] or (t["achse"] == "x") != (wand in "ns"):
            continue
        q, lauf = (t["z"], t["x"]) if wand in "ns" else (t["x"], t["z"])
        if abs(q - fest) < 0.01 and a < lauf < b:
            aus.append((lauf - t["breit"] / 2, lauf + t["breit"] / 2, 0.0, 2.6 if t["art"] in ("offen", "eingang") else t["hoch"], "tuer"))
    if r["ebene"] in ("e", "s1", "s2") and "treppe" not in r["name"] and r["name"] != "aufzug":
        aussen = (wand == "n" and fest == 0) or (wand == "s" and fest == TIEF) or (wand == "w" and fest == 0) or (wand == "o" and fest == BREIT)
        if aussen:
            n = max(1, int((b - a) / 2.7))
            for i in range(n):
                m = a + (b - a) * (i + 0.5) / n
                if all(m + 0.95 < o[0] - 0.2 or m - 0.95 > o[1] + 0.2 for o in aus):
                    aus.append((m - 0.85, m + 0.85, 0.95, 2.55, "fenster"))
    return sorted(aus)


def pruefe():
    for e in ("k", "e", "s1", "s2"):
        fl = sum((r["x1"] - r["x0"]) * (r["z1"] - r["z0"]) for r in RAEUME if r["ebene"] == e)
        rs = [r for r in RAEUME if r["ebene"] == e]
        for i, a in enumerate(rs):
            for b in rs[:i]:
                ux = min(a["x1"], b["x1"]) - max(a["x0"], b["x0"])
                uz = min(a["z1"], b["z1"]) - max(a["z0"], b["z0"])
                assert ux < 1e-6 or uz < 1e-6, (e, a["name"], b["name"])
        print(e, "Fläche", round(fl, 1), "von", BREIT * TIEF)
    for m in DINGE + MARKEN:
        assert 0 <= m["x"] <= BREIT and 0 <= m["z"] <= TIEF, m
    print(len(RAEUME), "Räume", len(TUEREN), "Türen", len(DINGE), "Dinge", len(LAMPEN), "Lampen", len(MARKEN), "Marken")




def schreibe(ziel):
    z = []
    for r in RAEUME:
        z.append("raum|%s|%s|%s|%s|%s|%s|%s|%s|%s|%s" % (r["ebene"], r["name"], r["x0"], r["z0"], r["x1"], r["z1"], r["boden"], r["wand"], r["decke"], r["titel"]))
        for w in "nswo":
            for a, b, u, o, art in oeffnungen(r, w):
                z.append("loch|%s|%.3f|%.3f|%.3f|%.3f|%s" % (w, a, b, u, o, art))
    for e in ("e", "s1", "s2"):
        for wand, fest, lang in (("n", 0, BREIT), ("s", TIEF, BREIT), ("w", 0, TIEF), ("o", BREIT, TIEF)):
            loecher = []
            for r in RAEUME:
                if r["ebene"] == e and {"n": r["z0"], "s": r["z1"], "w": r["x0"], "o": r["x1"]}[wand] == fest:
                    loecher += [o for o in oeffnungen(r, wand)]
            for a, b, u, o, art in loecher:
                z.append("aussen|%s|%s|%.3f|%.3f|%.3f|%.3f|%s" % (e, wand, a, b, u, o, art))
            i = 1.35
            while i < lang - 1:
                if all(i + 0.85 < a - 0.5 or i - 0.85 > b + 0.5 for a, b, *_ in loecher):
                    z.append("aussen|%s|%s|%.3f|%.3f|0.95|2.55|blind" % (e, wand, i - 0.85, i + 0.85))
                    loecher.append((i - 0.85, i + 0.85))
                i += 0.45
    for t in TUEREN:
        z.append("tuer|%s|%s|%s|%s|%s|%s|%s|%s" % (t["ebene"], t["x"], t["z"], t["achse"], t["art"], t["breit"], t["hoch"], t["schloss"] or "-"))
    for d in DINGE:
        z.append("ding|%s|%s|%.3f|%.3f|%.3f|%s|%d|%s" % (d["ebene"], d["name"], d["x"], d["y"], d["z"], d["dreh"], d["fest"], d["id"] or "-"))
    for l in LAMPEN:
        z.append("lampe|%s|%.3f|%.3f|%.3f|%s|%s|%s|%s" % (l["ebene"], l["x"], l["y"], l["z"], l["kraft"], l["art"], l["flackern"], l["farbe"]))
    for m in MARKEN:
        z.append("marke|%s|%s|%s|%.3f|%.3f|%.3f|%s|%d" % (m["ebene"], m["art"], m["name"], m["x"], m["y"], m["z"], m["dreh"], m["wert"]))
    from pathlib import Path
    Path(ziel).write_text("\n".join(z) + "\n", encoding="utf8", newline="\n")
    print(ziel, len(z), "Zeilen")


if __name__ == "__main__":
    from pathlib import Path
    pruefe()
    schreibe(Path(__file__).resolve().parent.parent / "modelle" / "krankenhaus.txt")
