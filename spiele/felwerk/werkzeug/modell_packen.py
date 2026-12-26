import json
import struct
import sys
from pathlib import Path

import numpy as np

HIER = Path(__file__).resolve().parent.parent
STURM = HIER.parent / "STURMKRONE" / "oeffentlich" / "modelle"
ROH = HIER / "modelle" / "roh"
ARTEN = ["glatt", "stoff", "holz", "stein", "laub", "metall", "licht"]
STOFFE = "glatt stoff haut haar leder metall holz ziegel putz beton dach rinde laub fels wellblech erde glitzer".split()
KLASSE = {"glatt": 0, "stoff": 1, "haut": 1, "haar": 1, "leder": 1, "metall": 5, "holz": 2, "ziegel": 3, "putz": 3, "beton": 3, "dach": 3, "rinde": 2, "laub": 4, "fels": 3, "wellblech": 5, "erde": 3, "glitzer": 5}
TYP = {5120: "i1", 5121: "u1", 5123: "<u2", 5125: "<u4", 5126: "<f4"}
BREITE = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}
TEILE = 18


class Stueck:
    def __init__(self, p, n, c, a, k, f, angel=(0, 0, 0)):
        self.p, self.n, self.c, self.a, self.k, self.f, self.angel = p, n, c, a, k, f, np.array(angel, float)


class Datei:
    def __init__(self, pfad):
        b = Path(pfad).read_bytes()
        n = struct.unpack_from("<I", b, 12)[0]
        self.j = json.loads(b[20:20 + n])
        self.b = b[28 + n:]
        self.netze = {m["name"]: m["primitives"][0] for m in self.j["meshes"]}
        self.knoten = {k["name"]: k.get("translation", [0, 0, 0]) for k in self.j["nodes"]}

    def feld(self, i):
        a = self.j["accessors"][i]
        v = self.j["bufferViews"][a["bufferView"]]
        t = np.dtype(TYP[a["componentType"]])
        w = BREITE[a["type"]]
        s = v.get("byteStride", t.itemsize * w)
        o = v.get("byteOffset", 0) + a.get("byteOffset", 0)
        roh = np.frombuffer(self.b, np.uint8, s * (a["count"] - 1) + t.itemsize * w, o)
        r = np.lib.stride_tricks.as_strided(roh, (a["count"], t.itemsize * w), (s, 1))
        return np.ascontiguousarray(r).view(t).reshape(a["count"], w)

    def lies(self, name):
        q = self.netze[name]
        g = q["attributes"]
        p = self.feld(g["POSITION"]).astype(float)
        n = self.feld(g["NORMAL"]).astype(float) / 127
        n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-6)
        c = self.feld(g["COLOR_0"]).astype(float) / 255
        u = self.feld(g["TEXCOORD_0"]).astype(int)
        k = np.array([KLASSE[STOFFE[x]] for x in u[:, 0]])
        k[u[:, 1] >= 30] = 6
        s = Stueck(p, n, c[:, :3], c[:, 3], k, self.feld(q["indices"]).reshape(-1, 3).astype(int), self.knoten.get(name, (0, 0, 0)))
        s.haut = (self.feld(g["JOINTS_0"]).astype(int), self.feld(g["WEIGHTS_0"]).astype(float) / 255) if "JOINTS_0" in g else None
        return s


def packen(ziel, stuecke):
    ziel = Path(ziel)
    ziel.parent.mkdir(parents=True, exist_ok=True)
    aus = [b"FWM2", struct.pack("<I", len(stuecke))]
    dreiecke = 0
    for name, s in stuecke.items():
        f = s.f
        achse = np.abs(s.n[f].sum(1)).argmax(1)
        klasse = np.max(np.where(s.k[f] == 6, 6, np.sort(s.k[f], axis=1)[:, 1:2]), axis=1)
        o = np.argsort(klasse, kind="stable")
        f, achse, klasse = f[o], achse[o], klasse[o]
        schl = f.astype(np.int64) * 4 + achse[:, None]
        eindeutig, inv = np.unique(schl.reshape(-1), return_inverse=True)
        v, ax = eindeutig // 4, eindeutig % 4
        a = np.zeros(len(v), dtype=[("p", "<f4", 3), ("n", "i1", 3), ("x", "u1"), ("c", "u1", 4)])
        a["p"] = s.p[v]
        a["n"] = np.round(np.clip(s.n[v], -1, 1) * 127)
        a["x"] = ax
        a["c"][:, :3] = np.round(np.clip(s.c[v], 0, 1) * 255)
        a["c"][:, 3] = np.round(np.clip(s.a[v], 0, 1) * 255)
        sub = [(int(k), int((klasse < k).sum() * 3), int((klasse == k).sum() * 3)) for k in np.unique(klasse)]
        nb = name.encode()
        aus.append(struct.pack("<H", len(nb)) + nb + struct.pack("<3fIII", *s.angel, len(v), f.size, len(sub)))
        aus += [struct.pack("<III", *x) for x in sub]
        aus += [a.tobytes(), inv.reshape(-1).astype("<u4").tobytes()]
        dreiecke += len(f)
    ziel.write_bytes(b"".join(aus))
    print(ziel.name, len(stuecke), "Teile", dreiecke, "Dreiecke", ziel.stat().st_size // 1024, "KB")


def drehung(von, nach):
    a, b = von / np.linalg.norm(von), nach / np.linalg.norm(nach)
    v, c = np.cross(a, b), a @ b
    k = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) + k + k @ k / (1 + c)


def zerlegen(pfad, name, netz="L1", einfarbig=True):
    d = Datei(pfad)
    s = d.lies(netz)
    if einfarbig:
        s.k = np.where((s.k == 5) | (s.k == 6), s.k, 1)
    haut = d.j["skins"][0]
    namen = [d.j["nodes"][i]["name"] for i in haut["joints"]]
    inv = np.frombuffer(d.b, "<f4", len(namen) * 16, d.j["bufferViews"][d.j["accessors"][haut["inverseBindMatrices"]]["bufferView"]].get("byteOffset", 0)).reshape(-1, 16)
    ort = {n: -inv[i, 12:15].astype(float) for i, n in enumerate(namen)}
    um = np.array([-1, 1, -1.0])
    ziel = {}
    for i, n in enumerate(namen):
        z = {"huefte": 0, "bauch": 1, "brust": 2, "hals": 3, "kopf": 4, "umhang1": 2, "umhang2": 2, "umhang3": 2}.get(n)
        if z is None:
            r = n[-1] == "R"
            st = n[:-1]
            z = {"schulter": 2, "oberarm": 9 if r else 6, "unterarm": 10 if r else 7, "hand": 11 if r else 8, "oberschenkel": 15 if r else 12, "schienbein": 16 if r else 13, "fuss": 17 if r else 14, "zeh": 17 if r else 14}[st]
        ziel[i] = z
    J, W = s.haut
    T = np.zeros((len(s.p), TEILE))
    for k in range(4):
        np.add.at(T, (np.arange(len(s.p)), np.array([ziel.get(x, 2) for x in J[:, k]])), W[:, k])
    F = T[s.f].mean(1)
    haupt = F.argmax(1)
    unten = np.array([0, -1.0, 0])
    rahmen = {0: (0, 0.96, 0), 1: (0, 1.075, 0), 2: (0, 1.24, 0), 3: (0, 1.415, 0.006), 4: (0, 1.5, 0.006)}
    glied = {}
    for r, sx in (("L", 0), ("R", 1)):
        glied[6 + 3 * sx] = ("oberarm" + r, "unterarm" + r, 0.270)
        glied[7 + 3 * sx] = ("unterarm" + r, "hand" + r, 0.250)
        glied[8 + 3 * sx] = ("hand" + r, None, 0.250)
        glied[12 + 3 * sx] = ("oberschenkel" + r, "schienbein" + r, 0.400)
        glied[13 + 3 * sx] = ("schienbein" + r, "fuss" + r, 0.395)
        glied[14 + 3 * sx] = ("fuss" + r, None, 0.395)
    aus = {}
    for t in range(TEILE):
        m = (haupt == t) | (F[:, t] > 0.22)
        if not m.any():
            continue
        f = s.f[m]
        p, n = s.p * um, s.n * um
        if t in rahmen:
            p = p - np.array(rahmen[t])
        else:
            a, b, l = glied[t]
            o = ort[a] * um
            if b is None:
                eltern = {"hand": "unterarm", "fuss": "schienbein"}[a[:-1]] + a[-1]
                richt = o - ort[eltern] * um
            else:
                richt = ort[b] * um - o
            R = drehung(richt, unten) if a[:4] != "fuss" else np.eye(3)
            laenge = np.linalg.norm(richt)
            p = (p - o) @ R.T
            n = n @ R.T
            p[:, 1] *= l / laenge if b is not None else 1
        w = np.unique(f)
        neu = np.full(len(p), -1)
        neu[w] = np.arange(len(w))
        aus[f"{name}.{t}"] = Stueck(p[w], n[w], s.c[w], s.a[w], s.k[w], neu[f])
    return aus


def aus(datei, namen, vorsatz=""):
    d = Datei(datei)
    r = {}
    for n in namen:
        von, nach = n if isinstance(n, tuple) else (n, n)
        r[vorsatz + nach] = d.lies(von)
        if von + "__f" in d.netze:
            r[vorsatz + nach + "__f"] = d.lies(von + "__f")
    return r


def leichter(s, klasse):
    s.k[:] = klasse
    return s


def aetheria():
    t = aus(STURM / "welt.glb", ["baum_tanne", "baum_fichte", "baum_eiche", "baum_ahorn", "baum_birke", "baum_herbst", "busch_rund", "busch_beere", "gras", "fels_gross", "fels_mittel", "fels_klein"])
    t.update(aus(ROH / "dorf.glb", ["haus_klein", "haus_gross", "turm", "brunnen", "stand", "zaun", "banner", "feuer", "schrein", "bogen", "stein", "wegweiser", "pilz", "kristall", "totbaum", "farn", "blume", "schwert"]))
    for n, s in t.items():
        if n.endswith("__f") and n.startswith(("baum", "busch")):
            leichter(s, 4)
    d = Datei(ROH / "tiere.glb")
    for n in d.netze:
        if n.split(".")[0] in ("hase", "schleim", "kobold", "kaefer", "geist", "schaf", "huhn", "mimi", "ruru", "nino"):
            s = d.lies(n)
            s.k = np.where(s.k == 6, 6, 1)
            t[n] = s
    for n in ("koenig", "waldwaechterin", "sturmjarl", "ritter"):
        t.update(zerlegen(STURM / "figuren" / f"{n}.glb", n))
    for n in ("baeuerin", "schmied", "haendler", "magd"):
        t.update(zerlegen(ROH / "leute" / f"{n}.glb", n))
    packen(HIER.parent.parent / "ECHO" / "modelle" / "aetheria.fwm", t)


def klinik():
    t = {}
    for n in ("arzt", "pfleger", "patient", "hausmeister", "wache"):
        t.update(zerlegen(ROH / "leute" / f"{n}.glb", n))
    packen(HIER.parent.parent / "ECHO" / "modelle" / "klinik.fwm", t)


def echo():
    d = Datei(ROH / "echo.glb")
    t = {n: d.lies(n) for n in d.netze}
    t.update(aus(STURM / "welt.glb", ["baum_tanne", "baum_fichte", "busch_rund"]))
    t.update(aus(ROH / "dorf.glb", ["totbaum"]))
    for n in ("nachtschwester", "verbunden", "chirurg"):
        t.update(zerlegen(ROH / "leute" / f"{n}.glb", n, "L0"))
    for n in ("patient", "hausmeister"):
        t.update(zerlegen(ROH / "leute" / f"{n}.glb", n))
    packen(HIER.parent.parent / "ECHO" / "modelle" / "echo.fwm", t)


def blockwelt():
    d = Datei(ROH / "tiere.glb")
    t = {}
    for n in d.netze:
        if n.split(".")[0] in ("hase", "schaf", "huhn", "ruru"):
            t[n] = d.lies(n)
    t.update(aus(STURM / "dinge.glb", ["picke_standard", "kronensplitter", "krone_gross"]))
    for n in ("magd", "schmied"):
        t.update(zerlegen(ROH / "leute" / f"{n}.glb", n))
    packen(HIER.parent / "BLOCKWELT" / "modelle" / "blockwelt.fwm", {k: v for k, v in t.items() if not k.endswith("__f")})


if __name__ == "__main__":
    for n in sys.argv[1:] or ["aetheria", "echo", "blockwelt"]:
        globals()[n]()
