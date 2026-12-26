import json
import math
import struct
import sys
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

ZIEL = Path(__file__).resolve().parent.parent / "oeffentlich" / "modelle"

STOFFE = [
    "glatt", "stoff", "haut", "haar", "leder", "metall", "holz", "ziegel",
    "putz", "beton", "dach", "rinde", "laub", "fels", "wellblech", "erde", "glitzer",
]
S = {n: i for i, n in enumerate(STOFFE)}


def farbe(h):
    if isinstance(h, str):
        h = h.lstrip("#")
        return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])
    return np.array(h, float)


def linear(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def drehung(x=0, y=0, z=0):
    m = Matrix.Rotation(math.radians(y), 3, "Y") @ Matrix.Rotation(math.radians(x), 3, "X") @ Matrix.Rotation(math.radians(z), 3, "Z")
    return np.array(m)


class Netz:
    def __init__(self):
        self.v = np.zeros((0, 3))
        self.n = np.zeros((0, 3))
        self.c = np.zeros((0, 3))
        self.s = np.zeros(0)
        self.g = np.zeros(0)
        self.ao = np.zeros(0)
        self.f = np.zeros((0, 3), int)
        self.j = np.zeros((0, 4), int)
        self.w = np.zeros((0, 4))

    @staticmethod
    def aus(v, n, c, s, g, f):
        m = Netz()
        k = len(v)
        m.v = np.asarray(v, float).reshape(-1, 3)
        m.n = np.asarray(n, float).reshape(-1, 3)
        m.c = np.broadcast_to(np.asarray(c, float), (k, 3)).copy()
        m.s = np.broadcast_to(np.asarray(s, float), (k,)).copy()
        m.g = np.broadcast_to(np.asarray(g, float), (k,)).copy()
        m.ao = np.ones(k)
        m.f = np.asarray(f, int).reshape(-1, 3)
        m.j = np.zeros((k, 4), int)
        m.w = np.zeros((k, 4))
        return m

    def plus(self, *andere):
        for a in andere:
            if a is None or len(a.v) == 0:
                continue
            self.f = np.vstack([self.f, a.f + len(self.v)])
            for k in ("v", "n", "c", "s", "g", "ao", "j", "w"):
                setattr(self, k, np.concatenate([getattr(self, k), getattr(a, k)]))
        return self

    def kopie(self):
        m = Netz()
        for k in ("v", "n", "c", "s", "g", "ao", "f", "j", "w"):
            setattr(m, k, getattr(self, k).copy())
        return m

    def bewege(self, x=0, y=0, z=0):
        self.v = self.v + np.array([x, y, z], float)
        return self

    def drehe(self, x=0, y=0, z=0, um=(0, 0, 0)):
        r = drehung(x, y, z)
        um = np.array(um, float)
        self.v = (self.v - um) @ r.T + um
        self.n = self.n @ r.T
        return self

    def skaliere(self, x, y=None, z=None):
        y = x if y is None else y
        z = x if z is None else z
        s = np.array([x, y, z], float)
        self.v = self.v * s
        n = self.n / s
        self.n = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
        if x * y * z < 0:
            self.f = self.f[:, ::-1]
        return self

    def spiegel(self):
        return self.kopie().skaliere(-1, 1, 1)

    def schneide(self, punkt, normale):
        punkt, normale = np.array(punkt, float), np.array(normale, float)
        d = (self.v - punkt) @ normale
        d[np.abs(d) < 1e-6] = 1e-6
        seite = d > 0
        ft = seite[self.f]
        quer = ft.any(1) & ~ft.all(1)
        if not quer.any():
            return self
        neu = {k: [] for k in ("v", "n", "c", "s", "g", "ao", "j", "w")}
        zahl = len(self.v)
        merk = {}
        fs = []

        def mitte(a, b):
            nonlocal zahl
            key = (min(a, b), max(a, b))
            if key not in merk:
                q = d[a] / (d[a] - d[b])
                for k in ("v", "n", "c", "ao", "w"):
                    x = getattr(self, k)
                    neu[k].append(x[a] + (x[b] - x[a]) * q)
                for k in ("s", "g", "j"):
                    neu[k].append(getattr(self, k)[a])
                merk[key] = zahl
                zahl += 1
            return merk[key]
        for a, b, c in self.f[quer]:
            while not (seite[a] != seite[b] and seite[a] != seite[c]):
                a, b, c = b, c, a
            ab, ac = mitte(a, b), mitte(a, c)
            fs += [(a, ab, ac), (ab, b, c), (ab, c, ac)]
        self.f = np.vstack([self.f[~quer], np.array(fs, int)])
        for k, x in neu.items():
            setattr(self, k, np.concatenate([getattr(self, k), np.array(x)]))
        return self

    def bemale(self, fn, ebenen=()):
        for pu, no in ebenen:
            self.schneide(pu, no)
        m = self.v[self.f].mean(1)
        alt = self.c[self.f].mean(1)
        fc = np.array([fn(a, b) for a, b in zip(m, alt)])
        art = [tuple(np.round(x, 3)) for x in fc]
        merk, wahl, farben = {}, [], []
        nf = np.zeros_like(self.f)
        for i, tri in enumerate(self.f):
            for k in range(3):
                key = (tri[k], art[i])
                if key not in merk:
                    merk[key] = len(wahl)
                    wahl.append(tri[k])
                    farben.append(fc[i])
                nf[i, k] = merk[key]
        wahl = np.array(wahl)
        for k in ("v", "n", "s", "g", "ao", "j", "w"):
            setattr(self, k, getattr(self, k)[wahl])
        self.c = np.array(farben)
        self.f = nf
        return self

    def knochen(self, index):
        self.j[:] = 0
        self.w[:] = 0
        self.j[:, 0] = index
        self.w[:, 0] = 1
        return self

    def faerbe(self, fn):
        self.c = np.array([fn(p, c) for p, c in zip(self.v, self.c)])
        return self


def _aus_bmesh(bm, c, stoff, glanz, winkel):
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.normal_update()
    grenze = math.cos(math.radians(winkel))
    v, n, f, merk = [], [], [], {}
    for fl in bm.faces:
        ids = []
        for vert in fl.verts:
            s = Vector((0, 0, 0))
            for nb in vert.link_faces:
                if nb.normal.dot(fl.normal) >= grenze:
                    s += nb.normal * max(nb.calc_area(), 1e-9)
            s = s.normalized() if s.length > 1e-12 else fl.normal
            key = (vert.index, round(s.x, 2), round(s.y, 2), round(s.z, 2))
            if key not in merk:
                merk[key] = len(v)
                v.append(vert.co[:])
                n.append(s[:])
            ids.append(merk[key])
        f.append(ids)
    bm.free()
    return Netz.aus(v, n, farbe(c), S[stoff], glanz, f)


def form(punkte, flaechen, c="#ffffff", stoff="glatt", glanz=0, fase=0, stufen=2, winkel=38, glaetten=0):
    bm = bmesh.new()
    vs = [bm.verts.new(p) for p in punkte]
    for fl in flaechen:
        try:
            bm.faces.new([vs[i] for i in fl])
        except ValueError:
            pass
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if glaetten:
        bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=glaetten, use_grid_fill=True, smooth=1.0)
    if fase:
        kanten = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > 0.35]
        bmesh.ops.bevel(bm, geom=kanten, offset=fase, segments=stufen, profile=0.6, affect="EDGES", clamp_overlap=True)
    bm.verts.index_update()
    return _aus_bmesh(bm, c, stoff, glanz, winkel)


def quader(b, h, t, c="#ffffff", stoff="glatt", glanz=0, fase=0.02, stufen=2, oben=1.0, oben_t=None, winkel=38):
    ot = oben if oben_t is None else oben_t
    x, y, z = b / 2, h / 2, t / 2
    p = [(-x, -y, -z), (x, -y, -z), (x, -y, z), (-x, -y, z),
         (-x * oben, y, -z * ot), (x * oben, y, -z * ot), (x * oben, y, z * ot), (-x * oben, y, z * ot)]
    f = [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)]
    return form(p, f, c, stoff, glanz, min(fase, min(b, h, t) * 0.45), stufen, winkel)


def dreher(profil, seg=20, c="#ffffff", stoff="glatt", glanz=0, winkel=38, zu=True):
    p, f = [], []
    ringe = []
    for r, y in profil:
        if r < 1e-5:
            ringe.append([len(p)])
            p.append((0, y, 0))
        else:
            ringe.append(list(range(len(p), len(p) + seg)))
            for i in range(seg):
                a = i / seg * math.tau
                p.append((math.cos(a) * r, y, math.sin(a) * r))
    for a, b in zip(ringe, ringe[1:]):
        for i in range(seg):
            k = (i + 1) % seg
            if len(a) == 1 and len(b) == 1:
                continue
            if len(a) == 1:
                f.append((a[0], b[i], b[k]))
            elif len(b) == 1:
                f.append((a[i], b[0], a[k]))
            else:
                f.append((a[i], b[i], b[k], a[k]))
    if zu:
        if len(ringe[0]) > 1:
            f.append(tuple(ringe[0]))
        if len(ringe[-1]) > 1:
            f.append(tuple(reversed(ringe[-1])))
    return form(p, f, c, stoff, glanz, 0, 1, winkel)


def zylinder(r, h, seg=18, c="#ffffff", stoff="glatt", glanz=0, fase=0.015, r2=None):
    r2 = r if r2 is None else r2
    k = min(fase, r * 0.4 if r else fase, h * 0.4)
    q = min(k, r2 * 0.9)
    return dreher([(0, -h / 2), (r - k, -h / 2), (r, -h / 2 + k), (r2, h / 2 - k), (max(r2 - q, 0), h / 2), (0, h / 2)], seg, c, stoff, glanz)


def kugel(r, c="#ffffff", stoff="glatt", glanz=0, seg=18, ringe=11, sy=1, sz=1):
    prof = [(math.sin(i / ringe * math.pi) * r, -math.cos(i / ringe * math.pi) * r * sy) for i in range(ringe + 1)]
    prof[0] = (0, prof[0][1])
    prof[-1] = (0, prof[-1][1])
    m = dreher(prof, seg, c, stoff, glanz, 80)
    if sz != 1:
        m.skaliere(1, 1, sz)
    return m


def rohr(pfad, radius, seg=10, c="#ffffff", stoff="glatt", glanz=0, flach=1.0, zu=True, winkel=60):
    pf = [Vector(p) for p in pfad]
    n = len(pf)
    rad = radius if isinstance(radius, (list, tuple)) else [radius] * n
    p, ringe = [], []
    oben = None
    for i in range(n):
        d = (pf[min(i + 1, n - 1)] - pf[max(i - 1, 0)]).normalized()
        if oben is None:
            oben = Vector((0, 0, 1)) if abs(d.z) < 0.9 else Vector((0, 1, 0))
        seite = d.cross(oben).normalized()
        oben = seite.cross(d).normalized()
        ring = []
        for k in range(seg):
            a = k / seg * math.tau
            q = pf[i] + seite * math.cos(a) * rad[i] + oben * math.sin(a) * rad[i] * flach
            ring.append(len(p))
            p.append(q[:])
        ringe.append(ring)
    f = []
    for a, b in zip(ringe, ringe[1:]):
        for i in range(seg):
            k = (i + 1) % seg
            f.append((a[i], a[k], b[k], b[i]))
    if zu:
        f.append(tuple(reversed(ringe[0])))
        f.append(tuple(ringe[-1]))
    return form(p, f, c, stoff, glanz, 0, 1, winkel)


def ring(R, r, seg=24, seg2=10, c="#ffffff", stoff="glatt", glanz=0, bogen=360, flach=1.0):
    n = seg if bogen == 360 else seg + 1
    p, f = [], []
    for i in range(n):
        a = math.radians(bogen) * i / seg
        for k in range(seg2):
            b = k / seg2 * math.tau
            rr = R + math.cos(b) * r
            p.append((math.cos(a) * rr, math.sin(b) * r * flach, math.sin(a) * rr))
    for i in range(seg):
        i2 = (i + 1) % n
        for k in range(seg2):
            k2 = (k + 1) % seg2
            f.append((i * seg2 + k, i * seg2 + k2, i2 * seg2 + k2, i2 * seg2 + k))
    if bogen != 360:
        f.append(tuple(range(seg2)))
        f.append(tuple(range(seg * seg2, seg * seg2 + seg2)))
    return form(p, f, c, stoff, glanz, 0, 1, 60)


def platte(umriss, dicke, c="#ffffff", stoff="glatt", glanz=0, fase=0.01, stufen=2, winkel=38):
    n = len(umriss)
    p = [(x, y, -dicke / 2) for x, y in umriss] + [(x, y, dicke / 2) for x, y in umriss]
    f = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))]
    f += [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)]
    return form(p, f, c, stoff, glanz, fase, stufen, winkel)


def haut(ringe, c="#ffffff", stoff="glatt", glanz=0, winkel=50, zu=True, fase=0):
    p, f = [], []
    seg = len(ringe[0])
    for r in ringe:
        p += [tuple(q) for q in r]
    for i in range(len(ringe) - 1):
        for k in range(seg):
            k2 = (k + 1) % seg
            f.append((i * seg + k, i * seg + k2, (i + 1) * seg + k2, (i + 1) * seg + k))
    if zu:
        f.append(tuple(range(seg)))
        f.append(tuple(range((len(ringe) - 1) * seg, len(ringe) * seg)))
    return form(p, f, c, stoff, glanz, fase, 2, winkel)


def rundeck(b, h, r, seg=4, x=0, y=0):
    r = min(r, b / 2, h / 2)
    aus = []
    for mx, my, a0 in ((b / 2 - r, h / 2 - r, 0), (-b / 2 + r, h / 2 - r, 90), (-b / 2 + r, -h / 2 + r, 180), (b / 2 - r, -h / 2 + r, 270)):
        for i in range(seg + 1):
            a = math.radians(a0 + 90 * i / seg)
            aus.append((x + mx + math.cos(a) * r, y + my + math.sin(a) * r))
    return aus


class Feld:
    def __init__(self, zelle=0.012):
        self.zelle = zelle
        self.teile = []

    def _neu(self, art, fn, lo, hi, c, stoff, glanz, k):
        self.teile.append((art, fn, np.array(lo, float), np.array(hi, float), farbe(c), S[stoff], glanz, k))
        return self

    def ball(self, p, r, c="#ffffff", stoff="glatt", glanz=0, k=0.02, art="+", dreh=None):
        p = np.array(p, float)
        r = np.array([r, r, r] if np.isscalar(r) else r, float)
        R = drehung(*dreh) if dreh else None
        g = r.max() if dreh else r

        def fn(q):
            d = q - p
            if R is not None:
                d = d @ R
            k0 = np.linalg.norm(d / r, axis=-1)
            k1 = np.linalg.norm(d / (r * r), axis=-1)
            return np.where(k0 < 1e-6, -r.min(), k0 * (k0 - 1) / np.maximum(k1, 1e-9))
        return self._neu(art, fn, p - g, p + g, c, stoff, glanz, k)

    def stab(self, a, b, r1, r2=None, c="#ffffff", stoff="glatt", glanz=0, k=0.02, art="+", flach=None):
        a, b = np.array(a, float), np.array(b, float)
        r2 = r1 if r2 is None else r2
        ab = b - a
        L = max(ab @ ab, 1e-9)
        z = np.array(flach if flach else (1, 1, 1), float)
        rm = max(r1, r2) * max(1, z.max())

        def fn(q):
            t = np.clip(((q - a) @ ab) / L, 0, 1)
            d = (q - a - t[..., None] * ab) / z
            return (np.linalg.norm(d, axis=-1) - (r1 + (r2 - r1) * t)) * z.min()
        return self._neu(art, fn, np.minimum(a, b) - rm, np.maximum(a, b) + rm, c, stoff, glanz, k)

    def kasten(self, p, halb, rund=0.02, c="#ffffff", stoff="glatt", glanz=0, k=0.01, art="+", dreh=None):
        p, halb = np.array(p, float), np.array(halb, float)
        R = drehung(*dreh) if dreh else None
        g = np.linalg.norm(halb) if dreh else halb

        def fn(q):
            d = q - p
            if R is not None:
                d = d @ R
            e = np.abs(d) - (halb - rund)
            return np.linalg.norm(np.maximum(e, 0), axis=-1) + np.minimum(e.max(axis=-1), 0) - rund
        return self._neu(art, fn, p - g, p + g, c, stoff, glanz, k)

    def locke(self, punkte, r1, r2, c, stoff="haar", k=0.008, flach=None):
        n = len(punkte) - 1
        for i in range(n):
            self.stab(punkte[i], punkte[i + 1], r1 + (r2 - r1) * i / n, r1 + (r2 - r1) * (i + 1) / n, c, stoff, 0, k, "+", flach)
        return self

    def netz(self, dreiecke=None, hohl=None):
        h = self.zelle
        plus = [t for t in self.teile if t[0] == "+"]
        lo = np.min([t[2] for t in plus], axis=0) - 3 * h
        hi = np.max([t[3] for t in plus], axis=0) + 3 * h
        dim = np.ceil((hi - lo) / h).astype(int) + 1
        ax = [lo[i] + np.arange(dim[i]) * h for i in range(3)]
        D = np.full(dim, 0.2, np.float32)
        for art, fn, a, b, *_, k in self.teile:
            r = k + 2.5 * h
            i0 = np.clip(np.floor((a - r - lo) / h).astype(int), 0, dim)
            i1 = np.clip(np.ceil((b + r - lo) / h).astype(int) + 1, 0, dim)
            if (i1 <= i0).any():
                continue
            g = np.stack(np.meshgrid(*[ax[i][i0[i]:i1[i]] for i in range(3)], indexing="ij"), -1)
            d = fn(g).astype(np.float32)
            sl = tuple(slice(i0[i], i1[i]) for i in range(3))
            alt = D[sl]
            if art == "+":
                m = np.maximum(k - np.abs(alt - d), 0) / k if k > 0 else 0
                D[sl] = np.minimum(alt, d) - m * m * k * 0.25
            else:
                d = -d
                m = np.maximum(k - np.abs(alt - d), 0) / k if k > 0 else 0
                D[sl] = np.maximum(alt, d) + m * m * k * 0.25
        if hohl:
            D = np.maximum(D, -(D + hohl))
        v, f = _flaechennetz(D)
        G = np.stack(np.gradient(D), -1)
        if dreiecke and len(f) * 2 > dreiecke:
            v, tris = _ausduennen(v, f, dreiecke / (len(f) * 2))
        else:
            tris = np.vstack([f[:, [0, 1, 2]], f[:, [0, 2, 3]]])
        n = _abtasten(G, v)
        n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
        P = lo + v * h
        beste = np.full(len(P), 9.0)
        c = np.zeros((len(P), 3))
        s = np.zeros(len(P))
        gl = np.zeros(len(P))
        for art, fn, a, b, cc, st, g, k in self.teile:
            if art != "+":
                continue
            d = fn(P)
            m = d < beste
            beste[m] = d[m]
            c[m] = cc
            s[m] = st
            gl[m] = g
        return Netz.aus(P, n, c, s, gl, tris)


def _abtasten(G, p):
    i = np.clip(np.floor(p).astype(int), 0, np.array(G.shape[:3]) - 2)
    t = p - i
    aus = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = (t[:, 0] if dx else 1 - t[:, 0]) * (t[:, 1] if dy else 1 - t[:, 1]) * (t[:, 2] if dz else 1 - t[:, 2])
                aus = aus + G[i[:, 0] + dx, i[:, 1] + dy, i[:, 2] + dz] * w[:, None]
    return aus


def _flaechennetz(D):
    innen = D < 0
    nx, ny, nz = D.shape
    ecken = [(x, y, z) for x in (0, 1) for y in (0, 1) for z in (0, 1)]
    zahl = sum(innen[x:nx - 1 + x, y:ny - 1 + y, z:nz - 1 + z].astype(np.int8) for x, y, z in ecken)
    aktiv = (zahl > 0) & (zahl < 8)
    ix = np.argwhere(aktiv)
    nummer = np.full(aktiv.shape, -1, int)
    nummer[aktiv] = np.arange(len(ix))
    summe = np.zeros((len(ix), 3))
    menge = np.zeros(len(ix))
    for a in ecken:
        for b in ecken:
            if sum(b) - sum(a) != 1 or any(q < p for p, q in zip(a, b)):
                continue
            da = D[tuple((ix + a).T)]
            db = D[tuple((ix + b).T)]
            m = (da < 0) != (db < 0)
            t = np.where(m, da / np.where(da == db, 1, da - db), 0)
            pt = np.array(a) + t[:, None] * (np.array(b) - np.array(a))
            summe += pt * m[:, None]
            menge += m
    v = ix + summe / np.maximum(menge, 1)[:, None]
    fs = []
    for ax in range(3):
        o1, o2 = (ax + 1) % 3, (ax + 2) % 3
        a = np.take(innen, range(0, D.shape[ax] - 1), ax)
        b = np.take(innen, range(1, D.shape[ax]), ax)
        q = np.argwhere(a != b)
        q = q[(q[:, o1] > 0) & (q[:, o2] > 0) & (q[:, o1] < D.shape[o1] - 1) & (q[:, o2] < D.shape[o2] - 1)]
        vorne = innen[tuple(q.T)]
        e1 = np.eye(3, dtype=int)[o1]
        e2 = np.eye(3, dtype=int)[o2]
        i = [nummer[tuple(k.T)] for k in (q - e1 - e2, q - e2, q, q - e1)]
        fl = np.stack(i, 1)
        fs.append(np.where(vorne[:, None], fl, fl[:, ::-1]))
    f = np.vstack(fs)
    return v, f[(f >= 0).all(1)]


def _ausduennen(v, f, anteil):
    f = np.asarray(f)
    if f.shape[1] == 3:
        gut = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])
        f = f[gut]
        f = f[np.unique(np.sort(f, axis=1), axis=0, return_index=True)[1]]
    me = bpy.data.meshes.new("t")
    me.from_pydata(v.tolist(), [], f.tolist())
    ob = bpy.data.objects.new("t", me)
    bpy.context.scene.collection.objects.link(ob)
    mo = ob.modifiers.new("d", "DECIMATE")
    mo.ratio = max(anteil, 0.002)
    mo.use_collapse_triangulate = True
    dg = bpy.context.evaluated_depsgraph_get()
    dg.update()
    fertig = ob.evaluated_get(dg).to_mesh()
    vv = np.empty(len(fertig.vertices) * 3)
    fertig.vertices.foreach_get("co", vv)
    tris = np.array([list(p.vertices) for p in fertig.polygons if len(p.vertices) == 3], int)
    bpy.data.objects.remove(ob)
    bpy.data.meshes.remove(me)
    return vv.reshape(-1, 3), tris


def verringern(m, ziel):
    if len(m.f) <= ziel:
        return m.kopie()
    ecken, umkehr = np.unique(np.round(m.v, 5), axis=0, return_inverse=True)
    umkehr = umkehr.reshape(-1)
    v, t = _ausduennen(ecken, umkehr[m.f], ziel / len(m.f))
    from mathutils.kdtree import KDTree
    kd = KDTree(len(m.v))
    for i, p in enumerate(m.v):
        kd.insert(p, i)
    kd.balance()
    fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    vn = np.zeros_like(v)
    for k in range(3):
        np.add.at(vn, t[:, k], fn)
    vn /= np.maximum(np.linalg.norm(vn, axis=1, keepdims=True), 1e-12)
    wahl = np.zeros(len(v), int)
    for i, p in enumerate(v):
        kand = kd.find_n(p, 4)
        wahl[i] = max(kand, key=lambda q: -q[2] * 40 + float(m.n[q[1]] @ vn[i]) * 0.5)[1]
    laub = (m.s[wahl] == S["laub"]) | (np.linalg.norm(vn, axis=1) < 0.5)
    vn[laub] = m.n[wahl][laub]
    leer = np.linalg.norm(vn, axis=1) < 0.5
    vn[leer] = (0, 1, 0)
    r = Netz.aus(v, vn, m.c[wahl], m.s[wahl], m.g[wahl], t)
    r.ao, r.j, r.w = m.ao[wahl].copy(), m.j[wahl].copy(), m.w[wahl].copy()
    return r


_ZR = np.random.default_rng(7)
_u = _ZR.normal(size=(40, 3))
_STRAHLEN = _u / np.linalg.norm(_u, axis=1, keepdims=True)


def verschatten(m, weite=0.5, staerke=0.85, boden=None, strahlen=28):
    baum = BVHTree.FromPolygons(m.v.tolist(), m.f.tolist())
    eps = weite * 0.012
    for i in range(len(m.v)):
        n = m.n[i]
        o = m.v[i] + n * eps
        d = _STRAHLEN[:strahlen]
        cs = d @ n
        d = np.where(cs[:, None] < 0, -d, d)
        cs = np.abs(cs)
        summe = frei = 0.0
        for q, c in zip(d, cs):
            treffer = baum.ray_cast(o, q, weite)
            w = 1.0
            if treffer[0] is not None:
                w = (treffer[3] / weite) ** 0.8
            elif boden is not None and q[1] < -1e-3 and (o[1] - boden) / -q[1] < weite:
                w = (max(o[1] - boden, 0) / -q[1] / weite) ** 0.8
            summe += c
            frei += c * w
        m.ao[i] = 1 - staerke * (1 - frei / max(summe, 1e-6))
    return m


def glb(pfad, netze, skelett=None, knoten=None, bild=None, uv=None):
    bin_ = bytearray()
    views, accs, meshes, nodes = [], [], [], []

    def sicht(daten, ziel=None, schritt=None):
        while len(bin_) % 4:
            bin_.append(0)
        v = {"buffer": 0, "byteOffset": len(bin_), "byteLength": len(daten)}
        if ziel:
            v["target"] = ziel
        if schritt:
            v["byteStride"] = schritt
        bin_.extend(daten)
        views.append(v)
        return len(views) - 1

    for name, m in netze.items():
        k = len(m.v)
        haut_ = skelett is not None
        felder = [("p", "<f4", 3), ("n", "i1", 4), ("c", "u1", 4), ("u", "<u2", 2)]
        if haut_:
            felder += [("j", "u1", 4), ("w", "u1", 4)]
        kurz = np.linalg.norm(m.n, axis=1) < 0.3
        if kurz.any():
            print("Normalen ersetzt", name, int(kurz.sum()))
            m.n[kurz] = (0, 1, 0)
        a = np.zeros(k, dtype=[(x, t, (d,)) for x, t, d in felder])
        a["p"] = m.v
        a["n"][:, :3] = np.round(np.clip(m.n, -1, 1) * 127)
        a["c"][:, :3] = np.round(np.clip(m.c, 0, 1) * 255)
        a["c"][:, 3] = np.round(np.clip(m.ao, 0, 1) * 255)
        a["u"][:, 0] = m.s
        a["u"][:, 1] = np.round(m.g * 100)
        if haut_:
            w = m.w / np.maximum(m.w.sum(1, keepdims=True), 1e-9)
            wi = np.floor(w * 255).astype(int)
            wi[:, 0] += 255 - wi.sum(1)
            a["w"] = wi
            a["j"] = np.where(wi > 0, m.j, 0)
        b = sicht(a.tobytes(), 34962, a.dtype.itemsize)
        attr = {}
        for (x, t, d), ziel in zip(felder, ("POSITION", "NORMAL", "COLOR_0", "TEXCOORD_0", "JOINTS_0", "WEIGHTS_0")):
            typ = {"<f4": 5126, "i1": 5120, "u1": 5121, "<u2": 5123}[t]
            e = {"bufferView": b, "byteOffset": a.dtype.fields[x][1], "componentType": typ, "count": k,
                 "type": {2: "VEC2", 3: "VEC3", 4: "VEC4"}[3 if x == "n" else d]}
            if x in "ncw":
                e["normalized"] = True
            if x == "p":
                e["min"], e["max"] = a["p"].min(0).tolist(), a["p"].max(0).tolist()
            accs.append(e)
            attr[ziel] = len(accs) - 1
        mit = bool(uv and name in uv)
        if mit:
            q = np.asarray(uv[name], "<f4") * [1, -1] + [0, 1]
            accs.append({"bufferView": sicht(q.astype("<f4").tobytes(), 34962), "componentType": 5126, "count": k, "type": "VEC2"})
            attr["TEXCOORD_1"] = len(accs) - 1
        breit = k > 65535
        iv = sicht(m.f.astype("<u4" if breit else "<u2").tobytes(), 34963)
        accs.append({"bufferView": iv, "componentType": 5125 if breit else 5123, "count": int(m.f.size), "type": "SCALAR"})
        meshes.append({"name": name, "primitives": [{"attributes": attr, "indices": len(accs) - 1, "material": int(mit)}]})
        kn = {"name": name, "mesh": len(meshes) - 1}
        if knoten and name in knoten:
            kn["translation"] = [float(x) for x in knoten[name]]
        if haut_:
            kn["skin"] = 0
        nodes.append(kn)
    wurzeln = list(range(len(nodes)))
    daten = {"asset": {"version": "2.0", "generator": "STURMKRONE Modellbau mit Blender"},
             "extensionsUsed": ["KHR_mesh_quantization"], "extensionsRequired": ["KHR_mesh_quantization"],
             "materials": [{"name": "stoff", "pbrMetallicRoughness": {"metallicFactor": 0, "roughnessFactor": 0.8}}]}
    if bild:
        daten["images"] = [{"bufferView": sicht(bild), "mimeType": "image/jpeg"}]
        daten["textures"] = [{"source": 0}]
        daten["materials"].append({"name": "bild", "pbrMetallicRoughness": {"baseColorTexture": {"index": 0, "texCoord": 1}, "metallicFactor": 0, "roughnessFactor": 0.8}})
    if skelett:
        start = len(nodes)
        namen = [s[0] for s in skelett]
        ort = {s[0]: np.array(s[2], float) for s in skelett}
        for n, elter, p in skelett:
            t = ort[n] - (ort[elter] if elter else 0)
            nodes.append({"name": n, "translation": [float(x) for x in t]})
        for n, elter, p in skelett:
            if elter:
                nodes[start + namen.index(elter)].setdefault("children", []).append(start + namen.index(n))
        inv = np.zeros((len(skelett), 16), "<f4")
        for i, n in enumerate(namen):
            inv[i, [0, 5, 10, 15]] = 1
            inv[i, 12:15] = -ort[n]
        iv = sicht(inv.tobytes())
        accs.append({"bufferView": iv, "componentType": 5126, "count": len(skelett), "type": "MAT4"})
        daten["skins"] = [{"joints": list(range(start, start + len(skelett))), "inverseBindMatrices": len(accs) - 1, "skeleton": start}]
        wurzeln.append(start)
    daten.update(meshes=meshes, nodes=nodes, accessors=accs, bufferViews=views, scenes=[{"nodes": wurzeln}], scene=0)
    while len(bin_) % 4:
        bin_.append(0)
    daten["buffers"] = [{"byteLength": len(bin_)}]
    js = json.dumps(daten, separators=(",", ":")).encode()
    js += b" " * (-len(js) % 4)
    pfad = Path(pfad)
    pfad.parent.mkdir(parents=True, exist_ok=True)
    pfad.write_bytes(struct.pack("<III", 0x46546C67, 2, 28 + len(js) + len(bin_)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(bin_), 0x004E4942) + bytes(bin_))
    print(pfad.name, {n: len(m.f) for n, m in list(netze.items())[:6]}, round(pfad.stat().st_size / 1024), "KB", flush=True)


def argumente():
    return sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
