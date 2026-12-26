import bpy
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from figurteile import *

ROH = Path(__file__).resolve().parent / "roh"


def leeren():
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)


def laden(pfad):
    leeren()
    bpy.ops.import_scene.gltf(filepath=str(pfad))
    bpy.context.view_layer.update()
    return [o for o in bpy.data.objects if o.type == "MESH" and len(o.data.polygons)]


def grundfarbe(mat):
    b = next((n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None) if mat and mat.node_tree else None
    if b is None:
        return np.array([0.8, 0.8, 0.8]), None, 0.0, 0.7, 0.0
    e = b.inputs["Base Color"]
    bild = None
    offen = [l.from_node for l in e.links]
    while offen:
        n = offen.pop()
        if n.type == "TEX_IMAGE":
            bild = n.image
            break
        offen += [l.from_node for i in n.inputs for l in i.links]
    c = np.array(e.default_value[:3])
    c = np.where(c <= 0.0031308, c * 12.92, 1.055 * np.power(np.maximum(c, 1e-6), 1 / 2.4) - 0.055)
    g = max(b.inputs["Emission Color"].default_value[:3]) * b.inputs["Emission Strength"].default_value
    return c, bild, float(b.inputs["Metallic"].default_value), float(b.inputs["Roughness"].default_value), min(float(g), 3.0)


def holen(objekte, dreh=0, stoff=None, gruppen=None):
    dg = bpy.context.evaluated_depsgraph_get()
    r, bild, knochen = Netz(), None, []
    uvs = []
    for o in objekte:
        ev = o.evaluated_get(dg)
        me = ev.to_mesh()
        me.calc_loop_triangles()
        mw = np.array(o.matrix_world)
        v = np.array([x.co for x in me.vertices]) @ mw[:3, :3].T + mw[:3, 3]
        v = v[:, [0, 2, 1]] * [1, 1, -1]
        nm = np.array([x.vector for x in me.corner_normals]) @ np.linalg.inv(mw[:3, :3])
        nm = nm[:, [0, 2, 1]] * [1, 1, -1]
        nm /= np.maximum(np.linalg.norm(nm, axis=1, keepdims=True), 1e-9)
        uv = np.array([x.uv for x in me.uv_layers.active.data]) if me.uv_layers.active else np.zeros((len(me.loops), 2))
        lv = np.array([l.vertex_index for l in me.loops])
        tri = np.array([t.loops for t in me.loop_triangles])
        mi = np.array([t.material_index for t in me.loop_triangles])
        for k in np.unique(mi):
            mat = o.material_slots[k].material if len(o.material_slots) > k else None
            c, b, metall, rau, gl = grundfarbe(mat)
            bild = bild or b
            t = tri[mi == k]
            schl = np.round(np.concatenate([v[lv[t.ravel()]] * 1e4 / max(np.ptp(v), 1e-6), nm[t.ravel()] * 50, uv[t.ravel()] * 4096], 1)).astype(np.int64)
            _, ei, um = np.unique(schl, axis=0, return_index=True, return_inverse=True)
            l = t.ravel()[ei]
            m = Netz()
            m.v, m.n = v[lv[l]].copy(), nm[l].copy()
            m.f = um.reshape(-1, 3)
            z = len(l)
            m.c = np.tile(c if not b else [1, 1, 1], (z, 1)).astype(float)
            art = stoff(mat.name if mat else "", metall, rau) if stoff else ("metall" if metall > 0.5 else "glatt" if rau < 0.45 else "stoff")
            m.s = np.full(z, S[art])
            m.g = np.full(z, gl)
            m.ao = np.ones(z)
            m.j, m.w = np.zeros((z, 4), int), np.tile([1.0, 0, 0, 0], (z, 1))
            r.plus(m)
            uvs.append(uv[l])
        ev.to_mesh_clear()
    r.uv = np.concatenate(uvs)
    r.bild = bild
    r.drehe(y=dreh)
    r.v = r.v - [np.median(r.v[:, 0]), r.v[:, 1].min(), 0]
    return r


def groesse(m, hoch=1.80):
    m.v *= hoch / m.v[:, 1].max()
    b = m.v[(m.v[:, 1] > 0.8) & (m.v[:, 1] < 1.0)]
    k = m.v[m.v[:, 1] > 1.6]
    m.v[:, 0] -= (k[:, 0].min() + k[:, 0].max()) / 2
    m.v[:, 2] -= np.median(m.v[(np.abs(m.v[:, 0]) < 0.12) & (m.v[:, 1] > 1.35) & (m.v[:, 1] < 1.5)][:, 2])
    return m


def schnitt(m, y):
    a, b = m.v[m.f], np.roll(m.v[m.f], -1, axis=1)
    a, b = a.reshape(-1, 3), b.reshape(-1, 3)
    k = (a[:, 1] - y) * (b[:, 1] - y) < 0
    a, b = a[k], b[k]
    return a + (b - a) * ((y - a[:, 1]) / (b[:, 1] - a[:, 1]))[:, None]


def haufen(p, spalt):
    if not len(p):
        return []
    p = p[np.argsort(p[:, 0])]
    g = np.where(np.diff(p[:, 0]) > spalt)[0] + 1
    return np.split(p, g)


def mitte(p):
    return (p.min(0) + p.max(0)) / 2


def marken(m, spalt=0.012, hand=0.18, tiefe=None):
    L = {}
    hs = [(np.ptp(q[np.abs(q[:, 0]) < 0.25][:, 0]) if len(q := schnitt(m, y)) else 9, y) for y in np.arange(1.40, 1.60, 0.01)]
    hy = min(hs)[1]
    schritt = 0.6
    for y in np.arange(0.62, 1.05, 0.01):
        q = schnitt(m, y)
        if len(q) and np.abs(q[:, 0]).min() > 0.004:
            schritt = y
    L["schritt"], L["halsy"] = schritt, hy
    zh = mitte(schnitt(m, hy))[2] if tiefe is None else tiefe
    for n, s in (("L", 1), ("R", -1)):
        laeufe, letzter = [], None
        for y in np.arange(1.36, 0.45, -0.01):
            q = schnitt(m, y)
            q = q[q[:, 0] * s > 0.01] * [s, 1, 1]
            h = [x for x in haufen(q, spalt) if len(x) > 3 or np.ptp(x[:, 0]) > 0.01]
            p = None
            if len(h) >= 2:
                h = [x for x in h[1:] if mitte(x)[0] > 0.2]
                if h:
                    p = mitte(np.concatenate(h))
            if p is None:
                letzter = None
            elif letzter is not None and np.linalg.norm(p - letzter) < 0.07:
                laeufe[-1].append(p)
                letzter = p
            else:
                laeufe.append([p])
                letzter = p
        linie = np.array(max(laeufe, key=lambda l: len(l) + 40 * (l[0][1] > 1.1))[::-1])
        spitze, oben = linie[0], linie[-1]
        sch = np.array([min(max(oben[0] - 0.03, 0.155), 0.21), hy - 0.085, zh - 0.005])
        weg = np.concatenate([[sch], linie[::-1]])
        le = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(weg, axis=0), axis=1))])
        ges = le[-1]
        an = lambda t: np.array([np.interp(t, le, weg[:, i]) for i in range(3)])
        hg, el = an(ges - hand), an((ges - hand) * 0.52)
        e = np.array([s, 1, 1])
        L["oberarm" + n], L["unterarm" + n], L["hand" + n], L["finger" + n] = sch * e, el * e, hg * e, spitze * e
        L["schulter" + n] = np.array([0.05 * s, hy - 0.065, zh])

        def bein(y):
            q = schnitt(m, y)
            return mitte(haufen(q[q[:, 0] * s > 0.002] * e, spalt)[0]) * e
        kn, fu = bein(0.505), bein(0.115)
        ob = bein(schritt - 0.05)
        L["oberschenkel" + n] = np.array([0.092 * s, schritt + 0.075, ob[2]])
        L["schienbein" + n] = kn
        L["fuss" + n] = np.array([fu[0], 0.095, fu[2]])
        f = m.v[(m.v[:, 0] * s > 0.01) & (m.v[:, 1] < 0.06)]
        L["zeh" + n] = np.array([mitte(f)[0], 0.03, f[:, 2].max() - 0.09])
        L["zehe" + n] = L["zeh" + n] + [0, 0, 0.08]
    hz = (L["oberschenkelL"][2] + L["oberschenkelR"][2]) / 2
    a, b = schritt + 0.105, hy - 0.02
    L["huefte"] = np.array([0, a, hz])
    L["bauch"] = np.array([0, a + (b - a) * 0.20, hz])
    L["brust"] = np.array([0, a + (b - a) * 0.50, (hz + zh) / 2])
    L["hals"] = np.array([0, b, zh])
    L["kopf"] = np.array([0, b + 0.08, zh + 0.008])
    L["scheitel"] = np.array([0, 1.80, zh + 0.008])
    return L


ENDE = {"huefte": "bauch", "bauch": "brust", "brust": "hals", "hals": "kopf", "kopf": "scheitel"}
for _n in "LR":
    ENDE.update({"schulter" + _n: "oberarm" + _n, "oberarm" + _n: "unterarm" + _n, "unterarm" + _n: "hand" + _n, "hand" + _n: "finger" + _n,
                 "oberschenkel" + _n: "schienbein" + _n, "schienbein" + _n: "fuss" + _n, "fuss" + _n: "zeh" + _n, "zeh" + _n: "zehe" + _n})

SOLL = {s[0]: np.array(s[2], float) for s in SKELETT}
SOLL["scheitel"] = np.array([0, 1.80, 0.0])
for _n, _s in (("L", 1), ("R", -1)):
    SOLL["finger" + _n] = (HAG + np.array([0.125, -0.128, 0.012])) * [_s, 1, 1]
    SOLL["zehe" + _n] = SOLL["zeh" + _n] + [0, 0, 0.08]


def teile(m):
    k = len(m.v)
    schl = np.round(m.v * 5000).astype(np.int64)
    _, ei, um = np.unique(schl, axis=0, return_index=True, return_inverse=True)
    um = um.ravel()
    e = list(range(len(ei)))

    def wurzel(x):
        while e[x] != x:
            e[x] = e[e[x]]
            x = e[x]
        return x
    f = um[m.f]
    for a, b, c in f.tolist():
        a, b, c = wurzel(a), wurzel(b), wurzel(c)
        k = min(a, b, c)
        e[a] = e[b] = e[c] = k
    return ei, um, f, np.array([wurzel(x) for x in range(len(e))])


def abstand(p, a, b):
    ab = b - a
    t = np.clip(((p - a) @ ab) / max(ab @ ab, 1e-9), 0, 1)
    return np.linalg.norm(p - a - t[:, None] * ab, axis=1)


def anhaengen(m, L, starr=()):
    ei, um, f, insel = teile(m)
    p = m.v[ei]
    namen = [n for n in ENDE]
    leeren()
    me = bpy.data.meshes.new("k")
    me.from_pydata(p.tolist(), [], [t for t in f.tolist() if len(set(t)) == 3])
    ob = bpy.data.objects.new("k", me)
    bpy.context.scene.collection.objects.link(ob)
    ar = bpy.data.armatures.new("a")
    ao = bpy.data.objects.new("a", ar)
    bpy.context.scene.collection.objects.link(ao)
    bpy.context.view_layer.objects.active = ao
    bpy.ops.object.mode_set(mode="EDIT")
    for n in namen:
        b = ar.edit_bones.new(n)
        b.head, b.tail = L[n].tolist(), L[ENDE[n]].tolist()
    bpy.ops.object.mode_set(mode="OBJECT")
    ob.select_set(True)
    ao.select_set(True)
    bpy.context.view_layer.objects.active = ao
    try:
        bpy.ops.object.parent_set(type="ARMATURE_AUTO")
    except RuntimeError as x:
        print("Waerme", x)
    W = np.zeros((len(p), len(SKELETT)))
    vg = [IDX[g.name] for g in ob.vertex_groups]
    for v in ob.data.vertices:
        for g in v.groups:
            W[v.index, vg[g.group]] = g.weight
    summe = W.sum(1)
    leer = summe < 0.05
    print("Marken", {k: np.round(x, 2).tolist() for k, x in L.items() if k in ("schritt", "halsy", "oberarmL", "handL", "fingerL")}, "ohne Gewicht", int(leer.sum()), "von", len(p), flush=True)
    if leer.any():
        D = np.stack([abstand(p[leer], L[n], L[ENDE[n]]) - (0.10 if n in ("bauch", "brust", "huefte") else 0.05) for n in namen], 1)
        if (~leer).sum() > 200:
            q = p[~leer]
            wq = W[~leer] / summe[~leer][:, None]
            if len(q) > 4000:
                za = np.random.default_rng(1).choice(len(q), 4000, False)
                q, wq = q[za], wq[za]
            idx = np.where(leer)[0]
            for s in range(0, len(idx), 400):
                t = idx[s:s + 400]
                d = ((p[t][:, None] - q[None]) ** 2).sum(2)
                o = np.argpartition(d, 6, axis=1)[:, :6]
                g = 1 / (np.take_along_axis(d, o, 1) + 1e-6)
                W[t] = (wq[o] * g[..., None]).sum(1) / g.sum(1)[:, None]
        else:
            g = np.exp(-(D - D.min(1, keepdims=True)) / 0.02)
            for i, n in enumerate(namen):
                W[leer, IDX[n]] = g[:, i]
    for nr in np.unique(insel):
        k = insel == nr
        pk = p[k]
        gr = np.ptp(pk, axis=0)
        for art, bed in starr:
            if bed(pk, gr):
                W[k] = 0
                W[k, IDX[art]] = 1
                break
        else:
            if gr.max() < 0.14:
                W[k] = W[k].mean(0)
    W /= np.maximum(W.sum(1, keepdims=True), 1e-9)
    kn = p[:, 1] > L["kopf"][1] + 0.03
    zk = np.clip((p[:, 1] - L["kopf"][1] - 0.01) / 0.03, 0, 1)[:, None]
    ko = np.zeros_like(W)
    ko[:, IDX["kopf"]] = 1
    zk = zk * (np.abs(p[:, :1]) < 0.22)
    W = W * (1 - zk) + ko * zk
    o = np.argsort(-W, axis=1)[:, :4]
    w = np.take_along_axis(W, o, 1)
    w[w < 0.03] = 0
    w /= w.sum(1, keepdims=True)
    m.j, m.w = o[um], w[um]
    return m


def dreh_zu(a, b):
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b)
    v, c = np.cross(a, b), a @ b
    k = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) + k + k @ k / (1 + c)


def einpassen(m, L):
    M, R = np.zeros((len(SKELETT), 3, 4)), np.tile(np.eye(3), (len(SKELETT), 1, 1))
    M[:, :, :3] = np.eye(3)
    for n, e in ENDE.items():
        a, b, A, B = L[n], L[e], SOLL[n], SOLL[e]
        d = (b - a) / np.linalg.norm(b - a)
        k = np.linalg.norm(B - A) / np.linalg.norm(b - a)
        if n.startswith(("fuss", "zeh")):
            r, k = np.eye(3), 1.0
        elif n in ("huefte", "bauch", "brust", "hals", "kopf") or n.startswith("schulter"):
            r = np.eye(3)
            k = 1.0 if n in ("kopf", "hals") else k
            d = np.array([0, 1.0, 0]) if not n.startswith("schulter") else np.array([1.0, 0, 0])
            k = (B - A)[1] / (b - a)[1] if n in ("huefte", "bauch", "brust") else k
        else:
            r = dreh_zu(b - a, B - A)
            k = 1.0 if n.startswith("hand") else k
        g = r @ (np.eye(3) + (k - 1) * np.outer(d, d))
        M[IDX[n], :, :3], R[IDX[n]] = g, r
        M[IDX[n], :, 3] = A - g @ a
    G = (M[m.j] * m.w[..., None, None]).sum(1)
    m.v = np.einsum("nij,nj->ni", G[:, :, :3], m.v) + G[:, :, 3]
    N = (R[m.j] * m.w[..., None, None]).sum(1)
    m.n = np.einsum("nij,nj->ni", N, m.n)
    m.n /= np.maximum(np.linalg.norm(m.n, axis=1, keepdims=True), 1e-9)
    m.v[:, 1] -= max(m.v[:, 1].min(), -1)
    return m


def einfaerben(m):
    if not m.bild:
        return m
    b, h = m.bild.size
    px = np.empty(b * h * 4, "<f4")
    m.bild.pixels.foreach_get(px)
    px = px.reshape(h, b, 4)
    u = np.clip((m.uv % 1.0) * [b, h], 0, [b - 1, h - 1]).astype(int)
    m.c = px[u[:, 1], u[:, 0], :3].astype(float)
    return m


def bilddaten(bild, kante=1024):
    b = bild.copy()
    f = kante / max(b.size)
    if f < 1:
        b.scale(int(b.size[0] * f), int(b.size[1] * f))
    p = ZIEL / "tmp_bild.jpg"
    sz = bpy.context.scene
    sz.render.image_settings.file_format = "JPEG"
    sz.render.image_settings.quality = 88
    sz.view_settings.view_transform = "Standard"
    b.save_render(str(p), scene=sz)
    d = p.read_bytes()
    p.unlink()
    return d


def uhr(x):
    print(round(time.time() - START, 1), x, flush=True)


START = time.time()


def figur(id_, m, starr=(), hand=0.18, spalt=0.012, kante=1024, tiefe=None, setzen=None):
    groesse(m)
    L = marken(m, spalt, hand, tiefe)
    for n, p in (setzen or {}).items():
        for e, s in (("L", 1), ("R", -1)):
            L[n + e] = np.array(p, float) * [s, 1, 1]
    uhr("marken")
    bild = bilddaten(m.bild, kante) if m.bild else None
    if bild:
        farben = einfaerben(m).c
        m.c = np.ones_like(m.c)
    anhaengen(m, L, starr)
    uhr("anhaengen")
    einpassen(m, L)
    uhr("einpassen")
    verschatten(m, 0.22, 0.6, 0.0, 16)
    uhr("verschatten")
    print({k: np.round(x, 2).tolist() for k, x in L.items()}, flush=True)
    fern = m.kopie()
    if bild:
        fern.c = farben
    ziel1 = 6000 if len(m.f) > 7000 else len(m.f)
    n1 = verringern(fern, ziel1) if ziel1 < len(m.f) else fern
    glb(ZIEL / "figuren" / f"{id_}.glb", {"L0": m, "L1": n1, "L2": verringern(fern, 1100)}, SKELETT, bild=bild, uv={"L0": m.uv} if bild else None)


def astro_stoff(name, metall, rau):
    n = name.lower()
    if "fabric" in n or "webbing" in n:
        return "stoff"
    if "rubber" in n:
        return "leder"
    if any(x in n for x in ("silver", "gunmetal", "visor")):
        return "metall"
    return "glatt"


ALLTAG = {}


def alltag():
    objekte = laden(ROH / "extras.glb")
    return {o.name: o for o in objekte}


if __name__ == "__main__":
    wahl = argumente()
    if not wahl or "astronaut_jj" in wahl:
        m = holen(laden(ROH / "astro.glb"), stoff=astro_stoff)
        figur("astronaut_jj", m, tiefe=-0.07, setzen={"oberarm": (0.20, 1.42, -0.08), "unterarm": (0.375, 1.225, -0.08), "hand": (0.530, 1.0, -0.03), "finger": (0.61, 0.83, 0.02)}, starr=[
            ("kopf", lambda p, g: p[:, 1].mean() > 1.57 and abs(p[:, 0].mean()) < 0.2 and p[:, 2].mean() > -0.12),
            ("brust", lambda p, g: p[:, 2].mean() < -0.12 and 0.85 < p[:, 1].mean() < 1.65 and abs(p[:, 0].mean()) < 0.22)])
    if "alltag" in wahl:
        for n in sorted(o.name for o in laden(ROH / "extras.glb")):
            if "Exotic" in n or "Male_56" in n or "57_Female" in n:
                continue
            kurz = "alltag_" + "".join(x for x in n.split("_Character")[0] if x.isdigit()) + ("w" if "Female" in n else "m")
            objekte = [q for q in bpy.data.objects if q.name == n] or [q for q in laden(ROH / "extras.glb") if q.name == n]
            m = holen(objekte, dreh=-90, stoff=lambda *a: "stoff")
            try:
                figur(kurz, m)
            except Exception as x:
                print("FEHLT", kurz, repr(x), flush=True)
    if "liste" in wahl:
        for n, o in sorted(alltag().items()):
            m = holen([o])
            print(n, np.round(m.v.min(0), 2), np.round(m.v.max(0), 2), len(m.f), m.bild and m.bild.size[:])
