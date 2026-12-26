import * as THREE from 'three';
import { TEILE } from '../../gemeinsam/teile.js';
import { felder, treppenstuecke } from '../../gemeinsam/umbau.js';
import { mittelwert, netzAus } from './fernteile.js';
import { TEILGEO } from './modelle.js';

const UNEND = 99;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

class Zuschnitt {
  constructor() { this.P = []; this.N = []; this.C = []; this.S = []; this.I = []; }

  ecke(e) {
    this.P.push(e[0], e[1], e[2]);
    this.N.push(e[3], e[4], e[5]);
    this.C.push(e[6], e[7], e[8], e[9]);
    this.S.push(e[10], e[11]);
  }

  stueck(g, kasten, d = 0, ab = null, hin = null) {
    const { position: p, normal: n, farbe: c, stoff: s } = g.attributes, ix = g.index, co = Math.round(Math.cos((d * Math.PI) / 2)), si = Math.round(Math.sin((d * Math.PI) / 2));
    for (let j = 0; j < ix.count; j += 3) {
      let l = [0, 1, 2].map((k) => { const i = ix.getX(j + k); return [p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i), c.getX(i), c.getY(i), c.getZ(i), c.getW(i), s.getX(i), s.getY(i)]; });
      for (let a = 0; a < 6 && l.length; a++) {
        const k = a % 3, vz = a < 3 ? 1 : -1, w = kasten[a];
        if (Math.abs(w) >= UNEND) continue;
        const neu = [];
        for (let i = 0; i < l.length; i++) {
          const u = l[i], v = l[(i + 1) % l.length], du = (u[k] - w) * vz, dv = (v[k] - w) * vz;
          if (du >= 0) neu.push(u);
          if ((du > 0 && dv < 0) || (du < 0 && dv > 0)) { const t = du / (du - dv); neu.push(u.map((x, q) => (q > 9 ? x : x + (v[q] - x) * t))); }
        }
        l = neu;
      }
      if (l.length < 3) continue;
      const o = this.P.length / 3;
      for (const e of l) {
        const f = [...e];
        if (ab) {
          const x = e[0] - ab[0], z = e[2] - ab[2];
          f[0] = x * co + z * si + hin[0]; f[1] = e[1] - ab[1] + hin[1]; f[2] = z * co - x * si + hin[2];
          f[3] = e[3] * co + e[5] * si; f[5] = e[5] * co - e[3] * si;
        }
        this.ecke(f);
      }
      for (let i = 2; i < l.length; i++) this.I.push(o, o + i - 1, o + i);
    }
  }

  balken(a, b, breit, hoch, [f, st]) {
    const r = b.clone().sub(a).normalize(), quer = Math.abs(r.y) > 0.99 ? V(1, 0, 0) : V(0, 1, 0).cross(r).normalize(), auf = r.clone().cross(quer), e = [];
    for (const m of [a, b]) for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) e.push(m.clone().addScaledVector(quer, (x * breit) / 2).addScaledVector(auf, (y * hoch) / 2));
    for (const q of [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]]) {
      const [x, y, z, w] = q.map((i) => e[i]), n = y.clone().sub(x).cross(z.clone().sub(x)).normalize(), o = this.P.length / 3;
      for (const p of [x, y, z, w]) this.ecke([p.x, p.y, p.z, n.x, n.y, n.z, ...f, 0.95, st, 0]);
      this.I.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
  }
}

function wand(z, g, v, holz) {
  const weg = new Set(felder(v, 9)), L = 4 / 3;
  for (let q = 0; q < 9; q++) {
    if (weg.has(q)) continue;
    const x = q % 3, y = (q / 3) | 0;
    z.stueck(g, [x ? -2 + x * L : -UNEND, y || -UNEND, -UNEND, x < 2 ? -2 + (x + 1) * L : UNEND, y < 2 ? y + 1 : UNEND, UNEND]);
  }
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
    const q = y * 3 + x, a = weg.has(q), X = -2 + (x + 1) * L;
    if (x < 2 && a !== weg.has(q + 1)) z.balken(V(X, y - (y ? 0.06 : 0), 0), V(X, y + 1 + (y < 2 ? 0.06 : 0), 0), 0.12, 0.21, holz);
    if (y < 2 && a !== weg.has(q + 3)) z.balken(V(X - L - (x ? 0.05 : 0), y + 1, 0), V(X + (x < 2 ? 0.05 : 0), y + 1, 0), 0.215, 0.12, holz);
  }
}

function viertel(z, g, v, holz, dach) {
  const weg = new Set(felder(v, 4)), y = -0.07;
  for (const q of felder(~v & 15, 4)) z.stueck(g, [q % 2 ? 0 : -UNEND, -UNEND, q > 1 ? 0 : -UNEND, q % 2 ? UNEND : 0, UNEND, q > 1 ? UNEND : 0]);
  for (const [a, b, r] of [[0, 1, V(0, 0, -2)], [2, 3, V(0, 0, 2)], [0, 2, V(-2, 0, 0)], [1, 3, V(2, 0, 0)]]) {
    if (weg.has(a) === weg.has(b)) continue;
    z.balken(r.clone().setY(y), V(0, dach ? 1.5 + y : y, 0), 0.14, 0.17, holz);
  }
}

function treppe(z, g, boden, v, holz) {
  for (const k of treppenstuecke(v)) {
    const m = [(k.x0 + k.x1) / 2, 0, (k.z0 + k.z1) / 2], lang = k.y1 - k.y0 > 2;
    if (k.art === 'absatz') {
      z.stueck(boden, [0, -UNEND, 0, UNEND, UNEND, UNEND], 0, [1, 0, 1], [m[0], 1.5, m[2]]);
      for (const s of [-0.93, 0.93]) { z.balken(V(m[0] + s, 1.42, m[2] - 1), V(m[0] + s, 1.42, m[2] + 1), 0.14, 0.2, holz); z.balken(V(m[0] - 1, 1.42, m[2] + s), V(m[0] + 1, 1.42, m[2] + s), 0.14, 0.2, holz); }
      continue;
    }
    const h = lang ? 2 : 1, dreh = (x, y, w) => { const c = Math.round(Math.cos((k.d * Math.PI) / 2)), s = Math.round(Math.sin((k.d * Math.PI) / 2)); return V(m[0] + x * c + w * s, y, m[2] + w * c - x * s); };
    z.stueck(g, [-UNEND, -UNEND, lang ? -UNEND : 0, 0, UNEND, UNEND], k.d, [-1, 0, lang ? 0 : 1], [m[0], k.y0, m[2]]);
    z.balken(dreh(0.93, k.y0 - 0.06, h), dreh(0.93, k.y1 - 0.06, -h), 0.14, 0.18, holz);
  }
}

const speicher = new Map();
export function umbaunetz(t, v) {
  const s = t * 1000 + v;
  if (speicher.has(s)) return speicher.get(s);
  const a = TEILE[t], g = TEILGEO[a.name], z = new Zuschnitt(), holz = mittelwert(TEILGEO['s_wand_' + a.stoff], -1.98, 0.4, -0.1, -1.85, 2.6, 0.1);
  if (a.bau === 'wand') wand(z, TEILGEO['s_wand_' + a.stoff], v, holz);
  else if (a.bau === 'rampe') treppe(z, g, TEILGEO['s_boden_' + a.stoff], v, holz);
  else viertel(z, g, v, holz, a.bau === 'dach');
  const n = netzAus(g, z.P, z.N, z.C, z.S, z.I);
  speicher.set(s, n);
  return n;
}
