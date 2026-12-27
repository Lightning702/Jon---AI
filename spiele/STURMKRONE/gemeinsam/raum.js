import { TEILE, TEILNR, drehen } from './teile.js';
import { LOCH } from './welt.js';
import { formenVon, dachhoehe } from './umbau.js';

const G = 4;
const V = 320;
const DICK = 0.2;
const FEIN = 0.25;
const schl = (i, j) => (i + V / 2) * V + (j + V / 2);
const klemm = (u) => (u < 0 ? 0 : u > 1 ? 1 : u);
const schraeg = (f) => f.art === 'rampe' || f.art === 'spitze';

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
        art: f[6] || 'kasten', d: (t.d + (f[7] || 0)) % 4, v: f[8] || 0, teil: t, m: 0,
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
    if (f.art === 'spitze') return f.y0 + (f.y1 - f.y0) * dachhoehe(f.v, klemm((x - f.x0) / (f.x1 - f.x0)), klemm((z - f.z0) / (f.z1 - f.z0)));
    const d = f.d;
    const u = d === 0 ? (f.z1 - z) / (f.z1 - f.z0) : d === 2 ? (z - f.z0) / (f.z1 - f.z0) : d === 1 ? (f.x1 - x) / (f.x1 - f.x0) : (x - f.x0) / (f.x1 - f.x0);
    return f.y0 + (f.y1 - f.y0) * klemm(u);
  }

  boden(x, z, y, r = 0.3, stufe = 0.55, l = null) {
    let b = this.g.hoehe(x, z), teil = null;
    for (const f of l || this.nahe(x - r, z - r, x + r, z + r, TMP1)) {
      let h;
      if (f.art === 'glas' || f.x0 > x + r || f.x1 < x - r || f.z0 > z + r || f.z1 < z - r) continue;
      if (schraeg(f)) {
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

  sperren(l, y, h, stufe, x0, z0, x1, z1, hang = stufe) {
    KA.length = KR.length = 0;
    const o = y + h;
    for (const f of l) {
      if (f.x0 > x1 || f.x1 < x0 || f.z0 > z1 || f.z1 < z0) continue;
      const s = schraeg(f), u = y + (s ? hang : stufe);
      if (f.y1 <= u || f.y0 - (s ? DICK : 0) >= o) continue;
      if (f.art === 'rund') KR.push((f.x0 + f.x1) / 2, (f.z0 + f.z1) / 2, (f.x1 - f.x0) / 2);
      else if (f.art === 'rampe') rampenstreifen(f, u, o);
      else if (f.art === 'spitze') dachstreifen(f, u, o, x0, z0, x1, z1);
      else KA.push(f.x0, f.z0, f.x1, f.z1);
    }
    return KA.length + KR.length > 0;
  }

  schieben(k, r, h, stufe = 0.55, l = null, hang = stufe) {
    const m = r + 0.35, x0 = k.x - m, z0 = k.z - m, x1 = k.x + m, z1 = k.z + m;
    if (!this.sperren(l || this.nahe(x0, z0, x1, z1, TMP2), k.y, h, stufe, x0, z0, x1, z1, hang)) return false;
    let getroffen = false;
    for (let n = 0; n < 5; n++) {
      let neu = false;
      for (let i = 0; i < KA.length; i += 4) {
        const a = KA[i], b = KA[i + 1], c = KA[i + 2], e = KA[i + 3];
        const px = Math.max(a, Math.min(k.x, c)), pz = Math.max(b, Math.min(k.z, e)), dx = k.x - px, dz = k.z - pz, d2 = dx * dx + dz * dz;
        if (d2 >= r * r - 1e-6) continue;
        neu = true;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          k.x = px + (dx / d) * r;
          k.z = pz + (dz / d) * r;
        } else {
          const p = k.x - a, q = c - k.x, s = k.z - b, t = e - k.z, w = Math.min(p, q, s, t);
          if (w === p) k.x = a - r; else if (w === q) k.x = c + r; else if (w === s) k.z = b - r; else k.z = e + r;
        }
      }
      for (let i = 0; i < KR.length; i += 3) {
        const mx = KR[i], mz = KR[i + 1], R = KR[i + 2] + r, dx = k.x - mx, dz = k.z - mz, d = Math.hypot(dx, dz);
        if (d >= R - 1e-6) continue;
        neu = true;
        k.x = mx + (d > 1e-4 ? (dx * R) / d : R);
        k.z = mz + (d > 1e-4 ? (dz * R) / d : 0);
      }
      if (!neu) break;
      getroffen = true;
    }
    return getroffen;
  }

  frei(x, y, z, r, h, stufe = 0.55, l = null) {
    const x0 = x - r, z0 = z - r, x1 = x + r, z1 = z + r;
    if (!this.sperren(l || this.nahe(x0, z0, x1, z1, TMP2), y, h, stufe, x0, z0, x1, z1)) return true;
    for (let i = 0; i < KA.length; i += 4) {
      const dx = x - Math.max(KA[i], Math.min(x, KA[i + 2])), dz = z - Math.max(KA[i + 1], Math.min(z, KA[i + 3]));
      if (dx * dx + dz * dz < r * r) return false;
    }
    for (let i = 0; i < KR.length; i += 3) if (Math.hypot(x - KR[i], z - KR[i + 1]) < KR[i + 2] + r) return false;
    return true;
  }

  quer(ax, az, bx, bz, y, h, stufe = 0.55) {
    const x0 = Math.min(ax, bx), z0 = Math.min(az, bz), x1 = Math.max(ax, bx), z1 = Math.max(az, bz);
    if (!this.sperren(this.nahe(x0, z0, x1, z1, TMP2), y, h, stufe, x0, z0, x1, z1)) return false;
    const dx = bx - ax, dz = bz - az;
    for (let i = 0; i < KA.length; i += 4) {
      let a = 0, b = 1;
      for (const [o, r, lo, hi] of [[ax, dx, KA[i], KA[i + 2]], [az, dz, KA[i + 1], KA[i + 3]]]) {
        if (Math.abs(r) < 1e-9) { if (o < lo || o > hi) { a = 2; break; } continue; }
        const u = (lo - o) / r, v = (hi - o) / r;
        a = Math.max(a, Math.min(u, v));
        b = Math.min(b, Math.max(u, v));
      }
      if (a <= b && a > 0) return true;
    }
    for (let i = 0; i < KR.length; i += 3) {
      const q = Math.max(0, Math.min(1, ((KR[i] - ax) * dx + (KR[i + 1] - az) * dz) / (dx * dx + dz * dz || 1)));
      if (Math.hypot(ax + dx * q - KR[i], az + dz * q - KR[i + 1]) < KR[i + 2] && Math.hypot(ax - KR[i], az - KR[i + 1]) > KR[i + 2]) return true;
    }
    return false;
  }

  decke(x, z, y, r, h, ohne = null, l = null) {
    let d = 1e9;
    const w = r * 0.7;
    for (const f of l || this.nahe(x - w, z - w, x + w, z + w, TMP1)) {
      if (f.art === 'glas' || f.teil === ohne || f.x0 > x + w || f.x1 < x - w || f.z0 > z + w || f.z1 < z - w) continue;
      let u = f.y0;
      if (f.art === 'rampe') u = Raum.flaeche(f, f.d === 1 ? x + w : f.d === 3 ? x - w : x, f.d === 0 ? z + w : f.d === 2 ? z - w : z) - DICK;
      else if (f.art === 'spitze') u = Math.min(Raum.flaeche(f, x - w, z - w), Raum.flaeche(f, x + w, z - w), Raum.flaeche(f, x - w, z + w), Raum.flaeche(f, x + w, z + w)) - DICK;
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

const TMP1 = [], TMP2 = [], KA = [], KR = [];

function rampenstreifen(f, u, o) {
  const H = f.y1 - f.y0, a = Math.max(0, (u - f.y0) / H), b = Math.min(1, (o + DICK - f.y0) / H);
  if (b - a < 1e-6) return;
  const X = f.x1 - f.x0, Z = f.z1 - f.z0;
  if (f.d === 0) KA.push(f.x0, f.z1 - b * Z, f.x1, f.z1 - a * Z);
  else if (f.d === 2) KA.push(f.x0, f.z0 + a * Z, f.x1, f.z0 + b * Z);
  else if (f.d === 1) KA.push(f.x1 - b * X, f.z0, f.x1 - a * X, f.z1);
  else KA.push(f.x0 + a * X, f.z0, f.x0 + b * X, f.z1);
}

function dachstreifen(f, u, o, x0, z0, x1, z1) {
  const H = f.y1 - f.y0, X = f.x1 - f.x0, Z = f.z1 - f.z0;
  const i0 = Math.max(0, Math.floor((x0 - f.x0) / FEIN)), i1 = Math.min(Math.round(X / FEIN) - 1, Math.floor((x1 - f.x0) / FEIN));
  const j0 = Math.max(0, Math.floor((z0 - f.z0) / FEIN)), j1 = Math.min(Math.round(Z / FEIN) - 1, Math.floor((z1 - f.z0) / FEIN));
  for (let j = j0; j <= j1; j++) {
    let an = -1;
    for (let i = i0; i <= i1 + 1; i++) {
      let zu = false;
      if (i <= i1) { const h = f.y0 + H * dachhoehe(f.v, ((i + 0.5) * FEIN) / X, ((j + 0.5) * FEIN) / Z); zu = h > u && h - DICK < o; }
      if (zu && an < 0) an = i;
      else if (!zu && an >= 0) { KA.push(f.x0 + an * FEIN, f.z0 + j * FEIN, f.x0 + i * FEIN, f.z0 + (j + 1) * FEIN); an = -1; }
    }
  }
}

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
    const lo = k === 0 ? f.x0 : k === 1 ? f.y0 - (schraeg(f) ? 0.15 : 0) : f.z0, hi = k === 0 ? f.x1 : k === 1 ? f.y1 : f.z1;
    if (Math.abs(r[k]) < 1e-9) { if (o[k] < lo || o[k] > hi) return null; continue; }
    let u = (lo - o[k]) / r[k], v = (hi - o[k]) / r[k];
    if (u > v) { const q = u; u = v; v = q; }
    if (u > a) a = u;
    if (v < b) b = v;
    if (a > b) return null;
  }
  if (!schraeg(f)) return a;
  const ab = (t) => o[1] + r[1] * t - Raum.flaeche(f, o[0] + r[0] * t, o[2] + r[2] * t) + 0.07;
  let vor = ab(a);
  if (Math.abs(vor) < 0.08) return a;
  const n = Math.max(2, Math.ceil((b - a) / 0.4));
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
