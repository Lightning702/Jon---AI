import json
import re
import struct
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fremd import *

TYP = {5120: "i1", 5121: "u1", 5122: "<i2", 5123: "<u2", 5125: "<u4", 5126: "<f4"}
BREITE = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}


class Datei:
    def __init__(self, pfad):
        d = Path(pfad).read_bytes()
        n = struct.unpack("<I", d[12:16])[0]
        self.j, self.b = json.loads(d[20:20 + n]), d[28 + n:]
        self.welt = [None] * len(self.j["nodes"])
        self.eltern = {}
        for i, k in enumerate(self.j["nodes"]):
            for c in k.get("children", []):
                self.eltern[c] = i
        for i in range(len(self.welt)):
            self.matrix(i)

    def lesen(self, i):
        a = self.j["accessors"][i]
        v = self.j["bufferViews"][a["bufferView"]]
        t, k = np.dtype(TYP[a["componentType"]]), BREITE[a["type"]]
        s = v.get("byteStride", t.itemsize * k)
        o = v.get("byteOffset", 0) + a.get("byteOffset", 0)
        r = np.ndarray((a["count"], k), t, self.b, o, (s, t.itemsize))
        r = r.astype(float) if a["componentType"] == 5126 or not a.get("normalized") else r / np.iinfo(t).max
        return r

    def matrix(self, i):
        if self.welt[i] is None:
            k = self.j["nodes"][i]
            if "matrix" in k:
                m = np.array(k["matrix"], float).reshape(4, 4).T
            else:
                x, y, z, w = k.get("rotation", (0, 0, 0, 1))
                r = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
                              [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
                              [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])
                m = np.eye(4)
                m[:3, :3] = r * np.array(k.get("scale", (1, 1, 1)), float)
                m[:3, 3] = k.get("translation", (0, 0, 0))
            self.welt[i] = (self.matrix(self.eltern[i]) if i in self.eltern else np.eye(4)) @ m
        return self.welt[i]

    def pixel(self, nr):
        q = self.j["images"][self.j["textures"][nr]["source"]]
        v = self.j["bufferViews"][q["bufferView"]]
        o = v.get("byteOffset", 0)
        with tempfile.NamedTemporaryFile(suffix=".png" if "png" in q["mimeType"] else ".jpg", delete=False) as f:
            f.write(self.b[o:o + v["byteLength"]])
        b = bpy.data.images.load(f.name)
        px = np.empty(b.size[0] * b.size[1] * 4, "<f4")
        b.pixels.foreach_get(px)
        px = px.reshape(b.size[1], b.size[0], 4)
        bpy.data.images.remove(b)
        Path(f.name).unlink()
        return px

    def teile(self):
        for i, k in enumerate(self.j["nodes"]):
            if "mesh" not in k:
                continue
            for p in self.j["meshes"][k["mesh"]]["primitives"]:
                a = p["attributes"]
                v, n = self.lesen(a["POSITION"]), self.lesen(a["NORMAL"])
                uv = self.lesen(a["TEXCOORD_0"]) if "TEXCOORD_0" in a else np.zeros((len(v), 2))
                f = self.lesen(p["indices"]).astype(int).reshape(-1, 3)
                w = None
                if "skin" in k:
                    h = self.j["skins"][k["skin"]]
                    ib = self.lesen(h["inverseBindMatrices"]).reshape(-1, 4, 4).transpose(0, 2, 1)
                    M = np.stack([self.welt[x] for x in h["joints"]]) @ ib
                    jo, ge = self.lesen(a["JOINTS_0"]).astype(int), self.lesen(a["WEIGHTS_0"])
                    ge = ge / np.maximum(ge.sum(1, keepdims=True), 1e-9)
                    G = (M[jo] * ge[..., None, None]).sum(1)
                    w = (np.array(h["joints"])[jo], ge)
                else:
                    G = np.tile(self.welt[i], (len(v), 1, 1))
                v = np.einsum("nij,nj->ni", G[:, :3, :3], v) + G[:, :3, 3]
                n = np.einsum("nij,nj->ni", np.linalg.inv(G[:, :3, :3]).transpose(0, 2, 1), n)
                n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
                mat = self.j["materials"][p["material"]]
                yield k.get("name", ""), mat, v, n, uv, f, w


CC = [("toe", "zeh"), ("pelvis|hip", "huefte"), ("waist|spine01", "bauch"), ("spine02|ribs|breast", "brust"), ("neck", "hals"),
      ("head|facial|jaw|tongue|teeth|eye", "kopf"), ("clavicle", "schulter"), ("upperarm", "oberarm"), ("forearm|elbow", "unterarm"),
      ("hand|thumb|index|mid[0-9]|ring|pinky", "hand"), ("thigh", "oberschenkel"), ("calf|knee", "schienbein"), ("foot", "fuss")]
PAAR = ("schulter", "oberarm", "unterarm", "hand", "oberschenkel", "schienbein", "zeh", "fuss")


def cc_name(d, i):
    while i is not None:
        n = d.j["nodes"][i].get("name", "").lower()
        if n.startswith("cc_base"):
            s = re.search(r"_([lr])_", n)
            for m, z in CC:
                if re.search(m, n[8:]):
                    if z not in PAAR:
                        return z
                    if s:
                        return z + s[1].upper()
        i = d.eltern.get(i)
    return "kopf"


def sammeln(d, weg="$^", farben=None, stoffe=None, dreh=0, bild=2048, gewicht=None, ohne=None, betonen=None, gelenk=None):
    stuecke = []
    for name, mat, v, n, uv, f, w in d.teile():
        mn = mat.get("name", "")
        if re.search(weg, name + "|" + mn, re.I):
            continue
        p = mat.get("pbrMetallicRoughness", {})
        faktor = np.array(p.get("baseColorFactor", (1, 1, 1, 1)), float)
        faktor[:3] = np.where(faktor[:3] <= 0.0031308, faktor[:3] * 12.92, 1.055 * np.power(np.maximum(faktor[:3], 1e-6), 1 / 2.4) - 0.055)
        fest = next((farbe(c) for m, c in (farben or {}).items() if re.search(m, name + "|" + mn, re.I)), None)
        px = d.pixel(p["baseColorTexture"]["index"]) if "baseColorTexture" in p and fest is None else None
        if px is None:
            px = np.ones((8, 8, 4), "<f4")
            if fest is not None:
                faktor = np.append(fest, 1.0)
        px = px * faktor
        uv = uv * [1, -1] + [0, 1]
        ver = np.zeros((len(v), 2))
        ver[f.ravel()] = np.repeat(np.floor(uv[f].mean(1)), 3, axis=0)
        uv = np.clip(uv - ver, 0, 1)
        h, b = px.shape[:2]
        if re.search("hair|taper|lambert10|H1pilot|H1:pilot", name + mn, re.I) and mat.get("alphaMode") in ("MASK", "BLEND") and px[..., 3].min() < 0.5:
            voll = np.zeros(len(f))
            for g in ((1 / 3, 1 / 3, 1 / 3), (0.7, 0.15, 0.15), (0.15, 0.7, 0.15), (0.15, 0.15, 0.7)):
                q = (uv[f] * np.array(g)[None, :, None]).sum(1)
                voll += px[np.minimum((q[:, 1] * h).astype(int), h - 1), np.minimum((q[:, 0] * b).astype(int), b - 1), 3] / 4
            f = f[voll > 0.42]
        if ohne is not None:
            f = f[~ohne(name, mn, v[f].mean(1))]
        if not len(f):
            print("leer", name, mn, flush=True)
            continue
        be, um = np.unique(f, return_inverse=True)
        f = um.reshape(-1, 3)
        v, n, uv = v[be], n[be], uv[be]
        fl = np.linalg.norm(np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]), axis=1).sum() / 2
        lo, hi = uv.min(0), uv.max(0)
        x0, y0 = np.floor(lo * [b, h]).astype(int)
        x1, y1 = np.maximum(np.ceil(hi * [b, h]).astype(int), [x0 + 1, y0 + 1])
        aus = px[y0:y1, x0:x1]
        uv = (uv * [b, h] - [x0, y0]) / [aus.shape[1], aus.shape[0]]
        art = next((s for m, s in (stoffe or {}).items() if re.search(m, name + "|" + mn, re.I)), "stoff")
        plus = next((s for m, s in (betonen or {}).items() if re.search(m, name + "|" + mn, re.I)), 1.0)
        jw = None
        if w is not None:
            zu = {i: gelenk(d, i) if gelenk else IDX[cc_name(d, i)] for i in np.unique(w[0])}
            W = np.zeros((len(be), len(SKELETT)))
            for k in range(4):
                np.add.at(W, (np.arange(len(be)), np.array([zu[x] for x in w[0][be, k]])), w[1][be, k])
            jw = W
        elif gewicht:
            W = np.zeros((len(be), len(SKELETT)))
            g = gewicht(name)
            if g == "ohnebein":
                W[:, 0] = 0.25
            elif g:
                W[:, IDX[g]] = 1
            jw = W
        stuecke.append(dict(name=name, v=v, n=n, uv=uv, f=f, px=aus, fl=fl * plus ** 2, art=art, W=jw, glatt=min(aus.shape[:2]) <= 8 and px.std() < 1e-3))
    ordnung = sorted(stuecke, key=lambda s: -s["fl"] ** 0.5 * (s["px"].shape[0] / s["px"].shape[1]) ** 0.5)

    def legen(k):
        x = y = zeile = 0
        plan = []
        for s in ordnung:
            v = s["px"].shape[0] / s["px"].shape[1]
            if s["glatt"]:
                b = h = 16
            else:
                b = max(int(k * (s["fl"] / v) ** 0.5), 12)
                h = max(int(b * v), 12)
            if b + 8 > bild:
                return None
            if x + b + 8 > bild:
                x, y, zeile = 0, y + zeile, 0
            if y + h + 8 > bild:
                return None
            plan.append((x + 4, y + 4, b, h))
            x += b + 8
            zeile = max(zeile, h + 8)
        return plan
    lo, hi = 1.0, 30000.0
    for _ in range(40):
        k = (lo * hi) ** 0.5
        if legen(k):
            lo = k
        else:
            hi = k
    A = np.ones((bild, bild, 4), "<f4") * 0.5
    r, uvs, Ws = Netz(), [], []
    for s, (x, y, b, h) in zip(ordnung, legen(lo)):
        q = s["px"]
        H, B = q.shape[:2]
        summe = np.pad(q.astype(float), ((1, 0), (1, 0), (0, 0))).cumsum(0).cumsum(1)
        ya, xa = np.arange(-4, h + 4), np.arange(-4, b + 4)
        y0 = np.clip((ya / h * H).astype(int), 0, H - 1)
        x0 = np.clip((xa / b * B).astype(int), 0, B - 1)
        y1 = np.clip(np.maximum(((ya + 1) / h * H).astype(int), y0 + 1), 1, H)
        x1 = np.clip(np.maximum(((xa + 1) / b * B).astype(int), x0 + 1), 1, B)
        z = summe[y1][:, x1] - summe[y0][:, x1] - summe[y1][:, x0] + summe[y0][:, x0]
        A[y - 4:y + h + 4, x - 4:x + b + 4] = z / ((y1 - y0)[:, None, None] * (x1 - x0)[None, :, None])
        m = Netz()
        z = len(s["v"])
        m.v, m.n, m.f = s["v"], s["n"], s["f"]
        m.c, m.s, m.g, m.ao = np.ones((z, 3)), np.full(z, S[s["art"]]), np.zeros(z), np.ones(z)
        m.j, m.w = np.zeros((z, 4), int), np.tile([1.0, 0, 0, 0], (z, 1))
        r.plus(m)
        uvs.append((s["uv"] * [b, h] + [x, y]) / bild)
        Ws.append(s["W"])
    A[..., 3] = 1
    r.uv = np.concatenate(uvs)
    r.W = np.concatenate(Ws) if Ws[0] is not None else None
    r.bild = bpy.data.images.new("atlas", bild, bild)
    r.bild.pixels.foreach_set(A.ravel())
    r.bild.update()
    r.bild.pack()
    r.drehe(y=dreh)
    r.v[:, 1] -= r.v[:, 1].min()
    return r


def binden(m, W):
    o = np.argsort(-W, axis=1)[:, :4]
    w = np.take_along_axis(W, o, 1)
    w[w < 0.02] = 0
    m.j, m.w = o, w / np.maximum(w.sum(1, keepdims=True), 1e-9)


def ausgeben(id_, m, L, kante):
    bild = bilddaten(m.bild, kante)
    farben = einfaerben(m).c
    m.c = np.ones_like(m.c)
    einpassen(m, L)
    verschatten(m, 0.22, 0.6, 0.0, 16)
    fern = m.kopie()
    fern.c = farben
    n1 = fernstufe(fern, 7000)
    glb(ZIEL / "figuren" / f"{id_}.glb", {"L0": m, "L1": n1, "L2": klumpen(fern, 1800) if id_ in ("rubina", "rostbart", "sonnenklinge") else fernstufe(fern, 1200)}, SKELETT, bild=bild, uv={"L0": m.uv})
    uhr(id_)


class Geteilt(Datei):
    teilung, handnur = None, False

    def ort(self, name):
        return next(self.welt[i][:3, 3] for i, k in enumerate(self.j["nodes"]) if re.sub(r"_0\d+.*$", "", k.get("name", "")) == "CC_Base_" + name)

    def teile(self):
        for name, mat, v, n, uv, f, w in super().teile():
            mn = mat.get("name", "")
            if self.teilung and self.teilung[0] in mn:
                unten = v[f][:, :, 1].mean(1) < self.ort("Hip")[1] * (1 - self.teilung[1]) + self.ort("Waist")[1] * self.teilung[1]
                yield name, dict(mat, name="Unterteil"), v, n, uv, f[unten], w
                f = f[~unten]
            if self.handnur and "Skin_Arm" in mn:
                q = v[f].mean(1)
                bleibt = np.zeros(len(f), bool)
                for s in "LR":
                    h, u = self.ort(s + "_Hand"), self.ort(s + "_Forearm")
                    seite = (q[:, 0] - self.ort("Hip")[0]) * (h[0] - self.ort("Hip")[0]) > 0
                    bleibt |= seite & ((q - h) @ (h - u) > -0.16 * ((h - u) @ (h - u)))
                f = f[bleibt]
            yield name, mat, v, n, uv, f, w


def cc_figur(id_, datei, kante=1536, teilung=None, handnur=False, **mehr):
    leeren()
    d = Geteilt(ROH / datei)
    d.teilung, d.handnur = teilung, handnur
    m = sammeln(d, **mehr)
    ort = {}
    for i, k in enumerate(d.j["nodes"]):
        ort.setdefault(re.sub(r"_0\d+.*$", "", k.get("name", "")), d.welt[i][:3, 3])
    P = lambda n: ort["CC_Base_" + n]
    k = 1.80 / (m.v[:, 1].max() - m.v[:, 1].min())
    boden = m.v[:, 1].min()
    zu = lambda p: (np.array(p) - [P("Hip")[0], boden, P("Head")[2]]) * k
    L = {"huefte": zu(P("Hip")), "bauch": zu(P("Waist")), "brust": zu(P("Spine02")), "hals": zu(P("NeckTwist01")), "kopf": zu(P("Head")), "scheitel": np.array([0, 1.80, 0.0])}
    for s in "LR":
        for a, b in (("schulter", "Clavicle"), ("oberarm", "Upperarm"), ("unterarm", "Forearm"), ("hand", "Hand"), ("finger", "Mid3"), ("oberschenkel", "Thigh"), ("schienbein", "Calf"), ("fuss", "Foot"), ("zeh", "ToeBase")):
            L[a + s] = zu(P(f"{s}_{b}"))
        L["zehe" + s] = L["zeh" + s] + [0, 0, 0.08]
    m.v = zu(m.v)
    print({a: np.round(b, 2).tolist() for a, b in L.items() if not a.endswith("R")}, len(m.f), flush=True)
    binden(m, m.W)
    ausgeben(id_, m, L, kante)


KNOCHENTEIL = [("skull|jaw", "kopf"), ("spine0[123]", "bauch"), ("spine0[4567]", "brust"), ("spine0[89]", "hals"), ("rib|sternum", "brust"), ("clavicle|scapula", "schulter"), ("humerus", "oberarm"),
               ("radius|ulna", "unterarm"), ("toe", "zeh"), ("wrist|thumb|index|middle|ring|pinky", "hand"), ("pelvis|tailbone", "huefte"), ("femur", "oberschenkel"), ("tibia|fibula|kneecap", "schienbein"), ("foot", "fuss")]


def knochenteil(name):
    n = name.lower()
    for m, z in KNOCHENTEIL:
        if re.search(m, n):
            return z + name[0] if z in PAAR else z
    raise ValueError(name)


def skelett():
    leeren()
    m = sammeln(Datei(ROH / "skelett.glb"), gewicht=knochenteil, stoffe={".": "glatt"}, bild=2048)
    k = 1.80 / m.v[:, 1].max()
    m.v *= k
    L = {"huefte": (0, 1.0, 0.0), "bauch": (0, 1.08, 0.0), "brust": (0, 1.25, -0.04), "hals": (0, 1.47, -0.06), "kopf": (0, 1.55, -0.03), "scheitel": (0, 1.70, -0.03)}
    for s, e in (("L", 1), ("R", -1)):
        L |= {"schulter" + s: (0.03 * e, 1.43, 0.03), "oberarm" + s: (0.20 * e, 1.405, -0.045), "unterarm" + s: (0.42 * e, 1.24, -0.045), "hand" + s: (0.645 * e, 1.02, -0.005), "finger" + s: (0.785 * e, 0.875, 0.015),
              "oberschenkel" + s: (0.088 * e, 0.955, 0.03), "schienbein" + s: (0.112 * e, 0.545, 0.045), "fuss" + s: (0.105 * e, 0.09, -0.01), "zeh" + s: (0.09 * e, 0.02, 0.165), "zehe" + s: (0.09 * e, 0.02, 0.245)}
    L = {a: np.array(b, float) * k for a, b in L.items()}
    binden(m, m.W)
    ausgeben("knochenwacht", m, L, 1024)


def ausgeduennt(datei, ziel, dreh, weg=None, stoff=lambda *a: "stoff", naht=1e-5, je=None):
    leeren()
    bpy.ops.import_scene.gltf(filepath=str(ROH / datei))
    bpy.context.view_layer.update()
    o = [x for x in bpy.data.objects if x.type == "MESH" and len(x.data.polygons) and not x.name.startswith("Icosphere")]
    for x in o if je else ():
        w = x.modifiers.new("w", "WELD")
        w.merge_threshold = naht
        d = x.modifiers.new("d", "DECIMATE")
        d.ratio = next((q for n, q in je.items() if re.search(n, x.material_slots[0].material.name)), 1.0)
    if je:
        bpy.context.view_layer.update()
        return holen(o, dreh=dreh, stoff=stoff)
    bpy.ops.object.select_all(action="DESELECT")
    for x in o:
        x.select_set(True)
    bpy.context.view_layer.objects.active = o[0]
    bpy.ops.object.join()
    x = bpy.context.view_layer.objects.active
    w = x.modifiers.new("w", "WELD")
    w.merge_threshold = naht
    n = sum(len(p.vertices) - 2 for p in x.data.polygons)
    d = x.modifiers.new("d", "DECIMATE")
    d.ratio = ziel / n
    bpy.context.view_layer.update()
    m = holen([x], dreh=dreh, stoff=stoff)
    if weg is not None:
        k = 1.80 / m.v[:, 1].max()
        m.f = m.f[~weg(m.v[m.f].mean(1) * k)]
        be, um = np.unique(m.f, return_inverse=True)
        m.f = um.reshape(-1, 3)
        for a in ("v", "n", "c", "s", "g", "ao", "j", "w", "uv"):
            setattr(m, a, getattr(m, a)[be])
        ei, um, _, insel = teile(m)
        p = m.v[ei] * k
        nah = abstand(p, np.array([-0.15, 0.93, -0.50]), np.array([-0.62, 0.34, 0.52])) < 0.12
        rest = [i for i in np.unique(insel) if (insel == i).sum() < 160 and nah[insel == i].all() and p[insel == i][:, 1].max() < 0.74]
        m.f = m.f[~np.isin(insel[um[m.f[:, 0]]], rest)]
    return m


ARMKNOCHEN = [IDX[a + b] for a in ("oberarm", "unterarm", "hand") for b in "LR"]


def armfrei(m, frei):
    q = np.isin(m.j, ARMKNOCHEN)
    w = np.where(q & frei[:, None], 0, m.w)
    leer = w.sum(1) < 0.05
    m.j[leer], w[leer] = 0, 0
    m.j[leer, 0], w[leer, 0] = np.where(m.v[leer, 1] < 0.98 * m.v[:, 1].max() / 1.8, IDX["huefte"], IDX["brust"]), 1
    m.w = w / w.sum(1, keepdims=True)


def haende_loesen(m, L, unter, weite):
    d = np.min([abstand(m.v, L[a + s], L[b + s]) for s in "LR" for a, b in (("unterarm", "hand"), ("hand", "finger"))], axis=0)
    frei = (m.v[:, 1] < unter) & (d > weite) | (np.abs(m.v[:, 0]) < 0.21) & (m.v[:, 1] < 1.16)
    armfrei(m, frei)
    arm = np.where(np.isin(m.j, ARMKNOCHEN), m.w, 0).sum(1)
    a = arm[m.f]
    m.f = m.f[~((a.max(1) - a.min(1) > 0.35) & (m.v[m.f][:, :, 1].max(1) < 1.14))]
    _, um, _, insel = teile(m)
    groesse = np.bincount(insel[um[m.f[:, 0]]], minlength=insel.max() + 1)
    m.f = m.f[groesse[insel[um[m.f[:, 0]]]] > 1500]


def fernstufe(m, ziel):
    from mathutils.kdtree import KDTree
    r = verringern(m, ziel)
    kd = KDTree(len(m.v))
    for i, p in enumerate(m.v):
        kd.insert(p, i)
    kd.balance()
    for i, p in enumerate(r.v):
        q, _, d = kd.find(p)
        if d > 0.03:
            r.v[i] = q
    k = np.linalg.norm(r.v[r.f] - r.v[np.roll(r.f, 1, 1)], axis=2).max(1)
    r.f = r.f[k < 0.45]
    return r


def klumpen(m, ziel):
    zelle = 0.02
    while True:
        _, ei, um = np.unique(np.round(m.v / zelle).astype(int), axis=0, return_index=True, return_inverse=True)
        um = um.ravel()
        f = um[m.f]
        f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
        f = f[np.unique(np.sort(f, axis=1), axis=0, return_index=True)[1]]
        if len(f) <= ziel:
            break
        zelle *= 1.08
    r = m.kopie()
    r.f = f
    for a in ("v", "n", "c", "s", "g", "ao", "j", "w"):
        setattr(r, a, getattr(m, a)[ei].copy())
    z = np.bincount(um).astype(float)[:, None]
    for a in ("v", "n", "c"):
        q = np.zeros((len(ei), 3))
        np.add.at(q, um, getattr(m, a))
        setattr(r, a, q / z)
    r.n /= np.maximum(np.linalg.norm(r.n, axis=1, keepdims=True), 1e-9)
    return r


def von_hand(id_, m, mitte_, arme, beine, kante=1536, mass=1.0, loesen=None):
    m.v *= 1.80 / m.v[:, 1].max()
    L = {k: np.array([0, y, z], float) for k, (y, z) in mitte_.items()}
    for s, e in (("L", 1), ("R", -1)):
        for k, p in {**arme, **beine}.items():
            if k[-1] in "LR" and k[-1] != s:
                continue
            L[k.rstrip("LR") + s] = np.array(p, float) * [e, 1, 1]
        L["zehe" + s] = L["zeh" + s] + [0, 0, 0.08]
    m.v *= mass
    L = {k: p * mass for k, p in L.items()}
    fest = getattr(m, "W", None)
    anhaengen(m, L)
    if loesen:
        haende_loesen(m, L, *loesen)
    if fest is not None:
        k = fest.sum(1) > 0.5
        m.j[k], m.w[k] = 0, 0
        m.j[k, 0], m.w[k, 0] = fest[k].argmax(1), 1
        k = (fest.sum(1) > 0.1) & ~k
        q = m.j[k]
        q[np.isin(q, [IDX[a + b] for a in ("oberschenkel", "schienbein", "fuss", "zeh") for b in "LR"])] = IDX["bauch"]
        m.j[k] = q
        links, rechts = np.where(k & (m.v[:, 0] > 0))[0], np.where(k & (m.v[:, 0] <= 0))[0]
        tausch = np.array([IDX.get(n[0][:-1] + "L" if n[0][-1] == "R" else n[0][:-1] + "R" if n[0][-1] == "L" else n[0], 0) for n in SKELETT])
        for s in range(0, len(links), 400):
            t = links[s:s + 400]
            nah = rechts[((m.v[t][:, None] * [-1, 1, 1] - m.v[rechts][None]) ** 2).sum(2).argmin(1)]
            m.j[t], m.w[t] = tausch[m.j[nah]], m.w[nah]
        armfrei(m, k & (m.v[:, 2] > L["brust"][2]) & ((np.abs(m.v[:, 0]) < 0.32 * mass) | (np.abs(m.v[:, 0]) < 0.62 * mass) & (m.v[:, 1] < 0.86 * mass)))
    ausgeben(id_, m, L, kante)


def klingen(p):
    hr, hl = np.array([-0.30, 0.755, -0.19]), np.array([0.28, 0.76, 0.0])
    da = abstand(p, np.array([-0.15, 0.93, -0.50]), np.array([-0.62, 0.34, 0.52]))
    db = abstand(p, np.array([0.08, 0.95, 0.20]), np.array([0.43, 0.49, -0.16]))
    a = (da < 0.075) & (np.linalg.norm(p - hr, axis=1) > 0.08) | (da < 0.035) & (p[:, 1] < 0.705)
    b = (db < 0.055) & (np.linalg.norm(p - hl, axis=1) > 0.075) | (db < 0.032) & (p[:, 1] < 0.70)
    c = (p[:, 0] < -0.40) & (p[:, 1] < 0.72) | (p[:, 0] < -0.33) & (p[:, 2] > 0.02) & (p[:, 1] < 0.80)
    return a | b | c


PIRATENTEIL = [("hat|beard|earring|eyebrow|eyepatch|eyes", "kopf"), ("bandage|bracelet", "unterarmR"), ("indexring|thumbring", "handL"), ("middlering", "handR"),
               ("bootsole|^boot_", "fussR"), ("bootflaps", "schienbeinR"), ("pinleg|stump|metalguard", "schienbeinL"), ("rope", "huefte"), ("coat|button|tie", "ohnebein")]


def piratenteil(name):
    return next((z for m, z in PIRATENTEIL if re.search(m, name.lower())), None)


def bildfarben(m):
    alt = m.c
    neu = einfaerben(m).c
    m.c = alt
    return neu


def auswahl(m, k):
    r = Netz()
    be, um = np.unique(m.f[k], return_inverse=True)
    r.f = um.reshape(-1, 3)
    for a in ("v", "n", "c", "s", "g", "ao", "j", "w", "uv"):
        setattr(r, a, getattr(m, a)[be].copy())
    return r


def radteile(m, naben):
    ei, um, _, insel = teile(m)
    p, zu = m.v[ei], np.zeros(len(ei), int)
    for i in np.unique(insel):
        k = insel == i
        for n, (x, y, z, R, b) in enumerate(naben):
            d = np.linalg.norm((p[k] - [x, y, z])[:, 1:], axis=1)
            if d.max() < R * 1.05 and np.abs(p[k][:, 0] - x).max() < b:
                zu[k] = n + 1
    zu = zu[um][m.f[:, 0]]
    q, dunkel = m.v[m.f].mean(1), m.c[m.f].mean((1, 2)) < 0.24
    for n, (x, y, z, R, b) in enumerate(naben):
        d = np.linalg.norm((q - [x, y, z])[:, 1:], axis=1)
        zu[dunkel & (d > R * 0.72) & (d < R * 1.06) & (np.abs(q[:, 0] - x) < b)] = n + 1
    return zu


def grob(m, ziel):
    r = verringern(m, ziel)
    zelle = 0.012
    while len(r.f) > ziel * 1.4 and zelle < 0.2:
        g, ei, um = np.unique(np.round(m.v / zelle).astype(int), axis=0, return_index=True, return_inverse=True)
        f = um.ravel()[m.f]
        f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
        f = f[np.unique(np.sort(f, axis=1), axis=0, return_index=True)[1]]
        r = m.kopie()
        r.f = f
        for a in ("v", "n", "c", "s", "g", "ao", "j", "w"):
            setattr(r, a, getattr(m, a)[ei].copy())
        zelle *= 1.25
    return r


def wagen(id_, m, lang, rad, kante=1024, ziel=None):
    lo, hi = m.v.min(0), m.v.max(0)
    k = lang / (hi[2] - lo[2])
    m.v = (m.v - [(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2]) * k
    z = rad(m)
    bild = bilddaten(m.bild, kante) if m.bild else None
    farben = bildfarben(m) if bild else m.c
    if bild:
        m.c = np.ones_like(m.c)
    verschatten(m, 0.4, 0.65, 0.0, 14)
    netze, uv, orte = {}, {}, {}
    for i in np.unique(z):
        n = id_ if i == 0 else f"{id_}_rad{i - 1}"
        q = auswahl(m, z == i)
        be = np.unique(m.f[z == i])
        f = q.kopie()
        f.c = farben[be].copy()
        if i:
            o = (q.v.min(0) + q.v.max(0)) / 2
            q.v, f.v, orte[n] = q.v - o, f.v - o, o
            orte[n + "__f"] = o
        netze[n], uv[n] = q, q.uv
        netze[n + "__f"] = grob(f, 420 if i else 1800)
    glb(ZIEL / "wagen" / f"{id_}.glb", netze, None, orte, bild=bild, uv=uv if bild else None)
    print({a: np.round(b, 2).tolist() for a, b in orte.items() if "__f" not in a}, np.round(m.v.min(0), 2), np.round(m.v.max(0), 2), flush=True)


AUTOS = {"kleinwagen": "Compact", "kompakt": "Hatchback", "limousine": "Sedan", "kombi": "Wagon", "coupe": "Coupe",
         "flitzer": "Sport", "familienbus": "minivan", "wildfang": "Offroad", "pritsche": "Pickup", "stadtgelaende": "SUV"}
RADNAMEN = list(IDX)[1:5]


class Einzelauto(Datei):
    def __init__(self, pfad, art):
        super().__init__(pfad)
        self.art = art
        self.alle = list(super().teile())
        mitte_ = {}
        for i, k in enumerate(self.j["nodes"]):
            q = re.match(r"(.+?) body_body", k.get("name", ""), re.I)
            if q and "mesh" in k:
                v = next(s[2] for s in self.alle if s[0] == k["name"])
                mitte_[q[1]] = ((v.min(0) + v.max(0)) / 2, self.welt[i][:3, :3])
        self.mitte, achsen = mitte_[art]
        self.raeder = []
        for s in self.alle:
            o = (s[2].min(0) + s[2].max(0)) / 2
            if s[0].startswith("Wheel") and min(mitte_, key=lambda a: np.linalg.norm((mitte_[a][0] - o)[[0, 2]])) == art:
                self.raeder.append((o, s))
        gross = [r for r in self.raeder if len(r[1][2]) > 100]
        o = np.array([r[0] for r in gross])[:, [0, 2]]
        ab = np.linalg.norm(o[:, None] - o[None], axis=2)
        paare = [(a, b) for a in range(4) for b in range(a) if 1.9 < ab[a, b] < ab.max() * 0.95]
        a, b = min(paare, key=lambda q: -ab[q])
        r = o[a] - o[b]
        r /= np.linalg.norm(r)
        g = max((achsen[[0, 2], k] / max(np.linalg.norm(achsen[:, k]), 1e-9) for k in range(3)), key=lambda q: abs(q @ r))
        r = r * np.sign(g @ r) * (1 if art == "Coupe" else -1)
        self.dreh = np.array([[r[1], 0, -r[0]], [0, 1, 0], [r[0], 0, r[1]]])
        orte = np.array([q[0] for q in gross]) @ self.dreh.T
        orte -= orte.mean(0)
        print(art, len(gross), np.round(orte, 2).tolist(), flush=True)

    def teile(self):
        for name, mat, v, n, uv, f, w in self.alle:
            if name.startswith("Wheel"):
                o = (v.min(0) + v.max(0)) / 2
                if not any(s[2] is v for _, s in self.raeder):
                    continue
                q = self.dreh @ (o - self.mitte)
                name = "rad_" + RADNAMEN[(0 if q[2] > 0 else 2) + (q[0] < 0)]
            elif not name.startswith(self.art + " "):
                continue
            yield name, mat, (v - self.mitte) @ self.dreh.T, n @ self.dreh.T, uv, f, w


def auto(id_, art):
    leeren()
    m = sammeln(Einzelauto(ROH / "autos.glb", art), stoffe={"wheel|rad_": "leder", ".": "glatt"}, bild=1024, gewicht=lambda n: n[4:] if n.startswith("rad_") else None)
    wagen(id_, m, float(np.ptp(m.v[:, 2])), lambda m: m.W.argmax(1)[m.f[:, 0]], 1024)


def cad_stoff(n, a, b):
    return "leder" if n.endswith(("2828838", "2829873")) else "metall" if n.endswith(("10988977", "12561038", "6383466", "12568524")) else "glatt"


def buggyrad(d, i):
    while i is not None:
        n = d.j["nodes"][i].get("name", "").lower()
        for k, s in enumerate(("fl", "fr", "rl|bl", "rr|br")):
            if re.search(f"wheel_({s})", n):
                return k + 1
        i = d.eltern.get(i)
    return 0


CC_WEG = "lambert17|lambert20|teeth|tongue|cornea|tearline|occlusion|eyelash|lambert13_|lambert15_|Skate|Icosphere"

if __name__ == "__main__":
    wahl = argumente()
    if not wahl or "rubina" in wahl:
        cc_figur("rubina", "maedchen.glb", weg="teeth|tongue|cornea|tearline|occlusion|eyelash|nails|Default_OBJ", teilung=("Skin_Body", 1.0), farben={"Unterteil": "#1c2140", "Skin_Body": "#f1f1f4", "Skin_Leg": "#23232e"}, stoffe={"Skin_Head|Skin_Arm": "haut", "lambert10": "haar", "Eye": "glatt", "lambert4": "leder"}, betonen={"Skin_Head": 1.9, "Eye": 2.5})
    if not wahl or "jaro" in wahl:
        cc_figur("jaro", "junge.glb", weg=CC_WEG, ohne=lambda n, a, p: ("Skin_Leg" in a) & (p[:, 1] > 0.0365), stoffe={"Skin": "haut", "Hair": "haar", "Eye": "glatt", "shoes": "leder"}, betonen={"Skin_Head": 1.9, "Eye": 2.5})
    if not wahl or "leander" in wahl:
        cc_figur("leander", "mann.glb", handnur=True, weg="teeth|tongue|cornea|tearline|occlusion|eyelash|nails|Skin_Body|Skin_Leg", stoffe={"Skin": "haut", "Taper": "haar", "Eye": "glatt", "Shoe|Sole|Laces|lambert5": "leder"}, betonen={"Skin_Head": 1.9, "Eye": 2.5})
    if not wahl or "goldritter" in wahl:
        leeren()
        von_hand("goldritter", sammeln(Datei(ROH / "ritter.glb"), stoffe={".": "metall"}, bild=1024),
                 {"huefte": (0.98, 0), "bauch": (1.06, 0), "brust": (1.21, 0), "hals": (1.45, 0.02), "kopf": (1.50, 0.05), "scheitel": (1.80, 0.05)},
                 {"schulter": (0.06, 1.42, -0.02), "oberarm": (0.22, 1.41, -0.03), "unterarm": (0.30, 1.17, -0.05), "hand": (0.385, 0.93, 0.0), "finger": (0.38, 0.76, 0.05)},
                 {"oberschenkel": (0.13, 0.93, 0), "schienbein": (0.175, 0.53, 0.02), "fuss": (0.20, 0.11, -0.04), "zeh": (0.25, 0.04, 0.09)}, 1024)
    if not wahl or "knochenwacht" in wahl:
        skelett()
    if not wahl or "sonnenklinge" in wahl:
        von_hand("sonnenklinge", ausgeduennt("samurai.glb", 44000, -90, klingen),
                 {"huefte": (0.95, -0.17), "bauch": (1.03, -0.17), "brust": (1.18, -0.17), "hals": (1.39, -0.14), "kopf": (1.45, -0.10), "scheitel": (1.80, -0.10)},
                 {"schulter": (0.06, 1.34, -0.17), "oberarm": (0.21, 1.32, -0.18), "unterarmL": (0.32, 1.06, -0.14), "handL": (0.30, 0.83, 0.0), "fingerL": (0.27, 0.70, 0.02), "unterarmR": (0.31, 1.06, -0.24), "handR": (0.31, 0.83, -0.19), "fingerR": (0.29, 0.70, -0.18)},
                 {"oberschenkel": (0.13, 0.90, -0.17), "schienbein": (0.19, 0.44, -0.16), "fuss": (0.20, 0.10, -0.21), "zeh": (0.24, 0.03, -0.03)}, loesen=(0.93, 0.085))
    if not wahl or "rostbart" in wahl:
        leeren()
        von_hand("rostbart", sammeln(Datei(ROH / "pirat.glb"), weg="anchor", gewicht=piratenteil, betonen={"^Body": 1.5}),
                 {"huefte": (0.62, -0.18), "bauch": (0.72, -0.2), "brust": (0.88, -0.2), "hals": (1.10, -0.12), "kopf": (1.16, 0.0), "scheitel": (1.80, 0.0)},
                 {"schulter": (0.15, 1.10, -0.2), "oberarm": (0.36, 1.08, -0.22), "unterarm": (0.64, 0.98, -0.20), "hand": (0.92, 0.95, -0.10), "finger": (1.22, 0.77, 0.0)},
                 {"oberschenkel": (0.16, 0.58, -0.2), "schienbein": (0.20, 0.36, -0.19), "fuss": (0.20, 0.11, -0.2), "zeh": (0.22, 0.03, 0.0)}, mass=0.70)
    if not wahl or "buggy" in wahl:
        leeren()
        m = sammeln(Datei(ROH / "buggy.glb"), dreh=-90, gelenk=buggyrad, stoffe={r"Mat\.4": "leder", ".": "metall"}, bild=2048)
        wagen("buggy", m, 3.95, lambda m: m.W.argmax(1)[m.f[:, 0]], 1536)
    if not wahl or "motocross" in wahl:
        m = ausgeduennt("motocross.glb", 0, -90, naht=0.004, je={"12561038": 0.03, "10988977": 0.12, "15277357": 0.15, "color_0$": 0.3, "2829873": 0.4, "4634441": 0.6}, stoff=cad_stoff)
        wagen("motocross", m, 2.10, lambda m: radteile(m, [(0, 0.332, 0.718, 0.332, 0.10), (0, 0.332, -0.718, 0.332, 0.10)]))
    if not wahl or "rennquad" in wahl:
        m = ausgeduennt("quad.glb", 0, -90, naht=0.002, je={"12568524": 0.25, "16768282": 0.6, "24813": 0.6, "2829873": 0.5}, stoff=cad_stoff)
        print("Maße", np.ptp(m.v, axis=0) * 1.95 / np.ptp(m.v[:, 2]), flush=True)
        wagen("rennquad", m, 1.95, lambda m: radteile(m, [(s * 0.53, h, z, h, 0.17) for z, h in ((0.695, 0.28), (-0.68, 0.295)) for s in (1, -1)]))
    for id_, art in AUTOS.items():
        if not wahl or id_ in wahl:
            auto(id_, art)
