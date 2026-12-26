import { TEILE, TEILNR, drehen } from './teile.js';
import { LOCH } from './welt.js';
import { formenVon } from './umbau.js';

const G = 8;
const V = 160;
const schl = (i, j) => (i + V / 2) * V + (j + V / 2);

export class Raum {
  constructor(gelaende) {
    this.g = gelaende;
    this.gitter = new Map();
    this.teile = new Map();
    this.marke = 0;
  }

  formen(t) {
    const aus = [];
    for (const f of formenVon(t)) {
      const [ax, az] = drehen(f[0], f[2], t.d), [bx, bz] = drehen(f[3], f[5], t.d);
      const k = {
        x0: t.x + Math.min(ax, bx), y0: t.y + f[1], z0: t.z + Math.min(az, bz), x1: t.x + Math.max(ax, bx), y1: t.y + f[4], z1: t.z + Math.max(az, bz),
        art: f[6] || 'kasten', d: (t.d + (f[7] || 0)) % 4, teil: t, m: 0,
      };
      aus.push(k);
    }
    return aus;
  }

  hinein(t) {
    const fs = this.formen(t);
    this.teile.set(t.id, { t, fs });
    for (const f of fs) this.zellen(f, (l) => l.push(f));
    return t;
  }

  hinaus(id) {
    const e = this.teile.get(id);
    if (!e) return null;
    for (const f of e.fs) this.zellen(f, (l) => { const i = l.indexOf(f); if (i >= 0) { l[i] = l[l.length - 1]; l.pop(); } });
    this.teile.delete(id);
    return e.t;
  }

  zellen(f, fn) {
    const i0 = Math.floor(f.x0 / G), i1 = Math.floor(f.x1 / G), j0 = Math.floor(f.z0 / G), j1 = Math.floor(f.z1 / G);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const s = schl(i, j);
      let l = this.gitter.get(s);
      if (!l) this.gitter.set(s, (l = []));
      fn(l);
    }
  }

  nahe(x0, z0, x1, z1, aus = []) {
    aus.length = 0;
    const m = ++this.marke;
    const i1 = Math.floor(x1 / G), j1 = Math.floor(z1 / G);
    for (let i = Math.floor(x0 / G); i <= i1; i++) for (let j = Math.floor(z0 / G); j <= j1; j++) {
      const l = this.gitter.get(schl(i, j));
      if (!l) continue;
      for (const f of l) {
        if (f.m === m || f.x0 > x1 || f.x1 < x0 || f.z0 > z1 || f.z1 < z0) continue;
        f.m = m;
        aus.push(f);
      }
    }
    return aus;
  }

  static flaeche(f, x, z) {
    if (f.art === 'spitze') {
      const u = 1 - Math.max(Math.abs(x - f.teil.x), Math.abs(z - f.teil.z)) / 2;
      return f.y0 + (f.y1 - f.y0) * Math.max(0, Math.min(1, u));
    }
    const d = f.d;
    const u = d === 0 ? (f.z1 - z) / (f.z1 - f.z0) : d === 2 ? (z - f.z0) / (f.z1 - f.z0) : d === 1 ? (f.x1 - x) / (f.x1 - f.x0) : (x - f.x0) / (f.x1 - f.x0);
    return f.y0 + (f.y1 - f.y0) * Math.max(0, Math.min(1, u));
  }

  boden(x, z, y, r = 0.3, stufe = 0.55) {
    let b = this.g.hoehe(x, z);
    if (b > y + 1.2 && b !== LOCH) b = Math.max(b, -1e9);
    let teil = null;
    for (const f of this.nahe(x - r, z - r, x + r, z + r, TMP1)) {
      let h;
      if (f.art === 'glas') continue;
      if (f.art === 'rampe' || f.art === 'spitze') {
        if (x < f.x0 - 0.05 || x > f.x1 + 0.05 || z < f.z0 - 0.05 || z > f.z1 + 0.05) continue;
        h = Raum.flaeche(f, x, z);
      } else {
        if (f.art === 'rund') {
          const mx = (f.x0 + f.x1) / 2, mz = (f.z0 + f.z1) / 2;
          if (Math.hypot(x - mx, z - mz) > (f.x1 - f.x0) / 2 + r * 0.6) continue;
        }
        h = f.y1;
      }
      if (h <= y + stufe && h > b) { b = h; teil = f.teil; }
    }
    return { y: b, teil };
  }

  schieben(k, r, h, stufe = 0.55) {
    let getroffen = false;
    for (const f of this.nahe(k.x - r - 0.1, k.z - r - 0.1, k.x + r + 0.1, k.z + r + 0.1, TMP2)) {
      if (f.art === 'rampe' || f.art === 'spitze') continue;
      if (f.y1 <= k.y + stufe || f.y0 >= k.y + h) continue;
      if (f.art === 'rund') {
        const mx = (f.x0 + f.x1) / 2, mz = (f.z0 + f.z1) / 2, R = (f.x1 - f.x0) / 2 + r;
        const dx = k.x - mx, dz = k.z - mz, d = Math.hypot(dx, dz);
        if (d < R) {
          const q = d > 1e-4 ? R / d : 0;
          k.x = mx + (d > 1e-4 ? dx * q : R);
          k.z = mz + dz * q;
          getroffen = true;
        }
        continue;
      }
      const px = Math.max(f.x0, Math.min(k.x, f.x1)), pz = Math.max(f.z0, Math.min(k.z, f.z1));
      const dx = k.x - px, dz = k.z - pz, d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      getroffen = true;
      if (d2 > 1e-8) {
        const d = Math.sqrt(d2);
        k.x = px + (dx / d) * r;
        k.z = pz + (dz / d) * r;
      } else {
        const a = k.x - f.x0, b = f.x1 - k.x, c = k.z - f.z0, e = f.z1 - k.z, m = Math.min(a, b, c, e);
        if (m === a) k.x = f.x0 - r; else if (m === b) k.x = f.x1 + r; else if (m === c) k.z = f.z0 - r; else k.z = f.z1 + r;
      }
    }
    return getroffen;
  }

  decke(x, z, y, r, h, ohne = null) {
    let d = 1e9;
    for (const f of this.nahe(x - r * 0.7, z - r * 0.7, x + r * 0.7, z + r * 0.7, TMP1)) {
      if (f.art === 'glas' || f.teil === ohne) continue;
      if (f.teil.v && (f.art === 'rampe' || f.art === 'spitze') && (x < f.x0 || x > f.x1 || z < f.z0 || z > f.z1)) continue;
      const u = f.art === 'rampe' || f.art === 'spitze' ? Raum.flaeche(f, x, z) - 0.15 : f.y0;
      if (u > y + 0.6 && u < d) d = u;
    }
    return d;
  }

  strahl(o, r, weit, ohneGlas = true, ignoriere = null) {
    let t = weit, treffer = null, n = null;
    for (let s = 0, alt = 0; s <= weit; ) {
      const x = o[0] + r[0] * s, y = o[1] + r[1] * s, z = o[2] + r[2] * s, h = this.g.hoehe(x, z);
      if (y < h) {
        let a = alt, b = s;
        for (let i = 0; i < 8; i++) {
          const m = (a + b) / 2;
          if (o[1] + r[1] * m < this.g.hoehe(o[0] + r[0] * m, o[2] + r[2] * m)) b = m; else a = m;
        }
        t = b;
        treffer = 'boden';
        break;
      }
      alt = s;
      s += h === LOCH ? 1.5 : Math.max(1.2, Math.min(12, (y - h) * 0.6));
    }
    const m = ++this.marke;
    let i = Math.floor(o[0] / G), j = Math.floor(o[2] / G);
    const si = r[0] > 0 ? 1 : -1, sj = r[2] > 0 ? 1 : -1;
    const di = Math.abs(r[0]) > 1e-9 ? G / Math.abs(r[0]) : 1e9, dj = Math.abs(r[2]) > 1e-9 ? G / Math.abs(r[2]) : 1e9;
    let ti = Math.abs(r[0]) > 1e-9 ? ((i + (si > 0 ? 1 : 0)) * G - o[0]) / r[0] : 1e9, tj = Math.abs(r[2]) > 1e-9 ? ((j + (sj > 0 ? 1 : 0)) * G - o[2]) / r[2] : 1e9;
    for (let ein = 0; ein <= t; ) {
      const l = this.gitter.get(schl(i, j));
      if (l) for (const f of l) {
        if (f.m === m) continue;
        f.m = m;
        if (ohneGlas && f.art === 'glas') continue;
        if (ignoriere && f.teil === ignoriere) continue;
        const q = schnitt(f, o, r, t);
        if (q !== null && q < t) { t = q; treffer = f.teil; }
      }
      if (ti < tj) { ein = ti; ti += di; i += si; } else { ein = tj; tj += dj; j += sj; }
    }
    return { t, treffer };
  }

  vollstrahl(o, r, weit, teile) {
    let t = weit, treffer = null;
    for (const p of teile) for (const f of this.formen({ ...p, t: TEILNR[`s_${p.form}_${TEILE[p.t].stoff}`], v: 0 })) {
      const q = schnitt(f, o, r, t);
      if (q !== null && q < t) { t = q; treffer = p; }
    }
    return { t, treffer };
  }

  sicht(a, b) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]);
    if (l < 0.01) return true;
    return this.strahl(a, [d[0] / l, d[1] / l, d[2] / l], l).treffer === null;
  }
}

const TMP1 = [], TMP2 = [];

function schnitt(f, o, r, max) {
  if (f.art === 'rund') {
    const mx = (f.x0 + f.x1) / 2, mz = (f.z0 + f.z1) / 2, R = (f.x1 - f.x0) / 2;
    const dx = o[0] - mx, dz = o[2] - mz, a = r[0] * r[0] + r[2] * r[2];
    if (a < 1e-9) return null;
    const b = dx * r[0] + dz * r[2], c = dx * dx + dz * dz - R * R, w = b * b - a * c;
    if (w < 0) return null;
    const t = (-b - Math.sqrt(w)) / a, y = o[1] + r[1] * t;
    return t >= 0 && y >= f.y0 && y <= f.y1 ? t : null;
  }
  let a = 0, b = max;
  for (let k = 0; k < 3; k++) {
    const lo = k === 0 ? f.x0 : k === 1 ? f.y0 - (f.art === 'rampe' ? 0.15 : 0) : f.z0, hi = k === 0 ? f.x1 : k === 1 ? f.y1 : f.z1;
    if (Math.abs(r[k]) < 1e-9) { if (o[k] < lo || o[k] > hi) return null; continue; }
    let u = (lo - o[k]) / r[k], v = (hi - o[k]) / r[k];
    if (u > v) { const q = u; u = v; v = q; }
    if (u > a) a = u;
    if (v < b) b = v;
    if (a > b) return null;
  }
  if (f.art !== 'rampe' && f.art !== 'spitze') return a;
  const ab = (t) => o[1] + r[1] * t - Raum.flaeche(f, o[0] + r[0] * t, o[2] + r[2] * t) + 0.07;
  let vor = ab(a);
  if (Math.abs(vor) < 0.08) return a;
  const n = Math.max(2, Math.ceil((b - a) / 0.5));
  for (let i = 1; i <= n; i++) {
    const t = a + ((b - a) * i) / n, w = ab(t);
    if (w * vor < 0 || Math.abs(w) < 0.08) {
      let u = t - (b - a) / n, v = t;
      for (let q = 0; q < 6; q++) { const m = (u + v) / 2; if (ab(m) * vor > 0) u = m; else v = m; }
      return u;
    }
    vor = w;
  }
  return null;
}
