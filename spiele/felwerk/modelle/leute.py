import sys
import time
from pathlib import Path

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER.parent.parent / "STURMKRONE" / "modelle"))
from figuren import *

LEUTE = {}


def mensch(fn):
    LEUTE[fn.__name__] = fn
    return fn


def mieder(c, naht_):
    c, n = farbe(c), farbe(naht_)

    def f(p, q):
        if 0.98 < p[1] < 1.27 and abs(p[0]) < 0.17:
            return n if p[2] > 0 and abs(p[0]) < 0.010 else c
        return q
    return {"muster": f, "ebenen": [((0, 0.98, 0), (0, 1, 0)), ((0, 1.27, 0), (0, 1, 0)), ((0.010, 0, 0), (1, 0, 0)), ((-0.010, 0, 0), (1, 0, 0))]}


def schuerze(c):
    c = farbe(c)
    return {"muster": lambda p, q: c if p[2] > 0.0 and p[1] < 1.33 and abs(p[0]) < 0.125 else q, "ebenen": [((0.125, 0, 0), (1, 0, 0)), ((-0.125, 0, 0), (1, 0, 0)), ((0, 1.33, 0), (0, 1, 0)), ((0, 0, 0), (0, 0, 1))]}


@mensch
def baeuerin():
    return [kopf(BLASS, "#5b7f5a", "#c07a74", "#6a3f22", True, wimpern=True), haare("zopf", "#8a5630", "#b57c48"), hals(BLASS, True), haende(BLASS, "haut", 0.9), oberteil("#efe6d2", weite=1.12, saum=0.93, aermel="lang", frau=True, falten=0.005, **mieder("#6a4a2c", "#d9c08a")),
        rock("#4f7a4a", "stoff", 0.50, 3, 1.06, "#446b40"), beine("#d9cdb4", "stoff", 0.95), schuhe("hoch", "#5a4030", "#8a6a45", "#2c231a"), guertel("#5a4030", "#c9a24a", 1.0, 0.035, 1.05, 1)]


@mensch
def schmied():
    return [kopf(OLIV, "#5b4030", None, "#2a1c14", breit=1.06, kinn=1.2, braue_winkel=0.4), haare("kurz", "#2a1c14"), bart("voll", "#2a1c14"), hals(OLIV), arme(OLIV, "haut", 1.16), haende("#4a3626", "leder", 1.15, "#6a4c32"),
        oberteil("#c9b48c", weite=1.18, saum=0.72, aermel="kurz", falten=0.005, **schuerze("#5f4028")), hose("#3f3a36", weite=1.12), schuhe("stiefel", "#3d2c20", "#2c2018", "#1c1612"), guertel("#3a2a1c", "#a9b0b8", 0.985, 0.05, 1.12, 2)]


@mensch
def haendler():
    return [kopf(BRAUN, "#4a3a2a", None, "#1f1612"), haare("welle_lang", "#1f1612", "#3a2a22"), bart("schnurr", "#1f1612"), dreispitz("#2f4a6a", "#d9b24c"), hals(BRAUN), haende(BRAUN),
        oberteil("#2f5f7a", weite=1.22, saum=0.74, aermel="lang", c2="#d9b24c", kragen="v", falten=0.0055, **streif_mitte("#efe2c4")), hose("#6a5638", weite=1.12), schuhe("hoch", "#4a3424", "#d9b24c", "#241a12"), guertel("#4a3424", "#d9b24c", 0.985, 0.055, 1.16, 2), schal("#c98a3a", "#a86f28", False)]


@mensch
def magd():
    return [kopf(DUNKEL, "#3a2417", "#8a4038", "#15100d", True, wimpern=True), haare("dutt", "#15100d", "#2c211b"), hals(DUNKEL, True), haende(DUNKEL, "haut", 0.9), oberteil("#c9603f", weite=1.10, saum=0.93, aermel="lang", c2="#f0dcb8", frau=True, falten=0.005, **mieder("#3f3048", "#e8c88a")),
        rock("#a84a34", "stoff", 0.50, 3, 1.06, "#efe2c8"), beine("#efe2c8", "stoff", 0.93), schuhe("hoch", "#3f3048", "#c9a24a", "#221a26"), guertel("#3f3048", "#e8c88a", 1.0, 0.035, 1.05)]


@mensch
def arzt():
    def kittel(p, q):
        if p[2] > 0.02 and p[1] > 1.03 and abs(p[0]) < 0.028 + (p[1] - 1.03) * 0.13:
            return farbe("#7a2a30") if abs(p[0]) < 0.013 else farbe("#a9bccb")
        return q
    return [kopf("#dcae8c", "#5f6f7a", None, "#5a5148", kinn=1.05, muede=0.6), haare("kurz", "#6a6158", "#8c857c"), brille("#2a2c30", "#cfe0e8", 0.05), hals("#dcae8c"), haende("#dcae8c"), oberteil("#dfe2dc", weite=1.20, saum=0.68, aermel="lang", kragen="v", muster=kittel, falten=0.0045, ebenen=[((0.028, 1.03, 0), (1, -0.13, 0)), ((-0.028, 1.03, 0), (1, 0.13, 0)), ((0.013, 0, 0), (1, 0, 0)), ((-0.013, 0, 0), (1, 0, 0)), ((0, 1.03, 0), (0, 1, 0))]),
        hose("#3c4048", weite=1.02, buendchen=False), schuhe("sneaker", "#1c1c20", "#1c1c20", "#121214")]


@mensch
def pfleger():
    g = "#6f9a98"
    return [kopf(BLASS, "#4a6a7a", "#b87a74", "#4a3022", True, muede=0.5, wimpern=True), haare("dutt", "#4a3022", "#6a4a36"), hals(BLASS, True), arme(BLASS, "haut", 0.84), haende("#cfe4e4", "glatt", 0.92), oberteil(g, weite=1.18, saum=0.86, aermel="kurz", kragen="v", frau=True, falten=0.005), hose(g, weite=1.12, frau=True), schuhe("sneaker", "#e4e6e2", "#9ab0ae", "#d8dad6")]


@mensch
def patient():
    return [kopf("#d9b8a0", "#6a7a80", "#a88478", "#6a5a4c", wange=0.75, muede=1.0), haare("kurz", "#5a4c40"), hals("#d9b8a0"), arme("#d9b8a0", "haut", 0.86), haende("#d9b8a0", "haut", 0.94), oberteil("#c4cfc8", weite=1.34, saum=0.62, aermel="kurz", falten=0.0065), beine("#d9b8a0", "haut", 0.88), schuhe("sneaker", "#b8b2a4", "#a8a294", "#8c877a")]


@mensch
def hausmeister():
    b = "#b08a34"
    return [kopf(OLIV, "#4a4038", None, "#4a4540", muede=0.5), kappe("#3a4048", "#8a8f96"), bart("schnurr", "#5a554e"), hals(OLIV), haende("#3a5a50", "glatt", 1.06), oberteil("#6a6f76", weite=1.18, saum=0.90, aermel="lang", falten=0.005, **schuerze(b)), hose(b, weite=1.22), schuhe("stiefel", "#26282c", "#3a3d42", "#17181a")]


@mensch
def wache():
    d = "#2c3340"
    return [kopf(DUNKEL, "#2c1c12", None, "#15100d", kinn=1.15, braue_winkel=0.5), kappe(d, "#c9b060"), hals(DUNKEL), haende("#1c1d20", "leder", 1.06), oberteil(d, weite=1.14, saum=0.90, aermel="lang", c2="#1f242e", kragen="v", falten=0.003), hose("#232833", weite=1.08), schuhe("stiefel", "#17181b", "#26282c", "#101113"), guertel("#17181b", "#a9b0b8", 0.985, 0.05, 1.10, 2)]


if __name__ == "__main__":
    import figurteile
    figurteile.ZIEL = HIER / "roh"
    for n in argumente() or list(LEUTE):
        t = time.time()
        fertigen(n, LEUTE[n](), "leute")
        print(n, round(time.time() - t, 1), "s", flush=True)
