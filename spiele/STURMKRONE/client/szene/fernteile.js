import * as THREE from 'three';
import { TEILE } from '../../gemeinsam/teile.js';

export function mittelwert(nah, x0, y0, z0, x1, y1, z1, glas) {
  const p = nah.attributes.position, c = nah.attributes.farbe, s = nah.attributes.stoff;
  const r = [0, 0, 0], z = new Map();
  let n = 0;
  const ix = nah.index, A = new THREE.Vector3(), B = new THREE.Vector3(), D = new THREE.Vector3();
  for (let j = 0; j < ix.count; j += 3) {
    const i = ix.getX(j);
    A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, ix.getX(j + 1)); D.fromBufferAttribute(p, ix.getX(j + 2));
    const x = (A.x + B.x + D.x) / 3, y = (A.y + B.y + D.y) / 3, q = (A.z + B.z + D.z) / 3;
    const w = B.sub(A).cross(D.sub(A)).length();
    if (x < x0 - 0.04 || x > x1 + 0.04 || y < y0 - 0.04 || y > y1 + 0.04 || q < z0 - 0.2 || q > z1 + 0.2) continue;
    const f = [c.getX(i), c.getY(i), c.getZ(i)];
    if (glas && f[2] < f[0] * 1.1) continue;
    for (let k = 0; k < 3; k++) r[k] += f[k] * w;
    n += w;
    const l = Math.round(s.getX(i));
    z.set(l, (z.get(l) || 0) + w);
  }
  return n > 1e-6 ? [r.map((v) => v / n), [...z].sort((a, b) => b[1] - a[1])[0][0]] : [[0.7, 0.7, 0.7], 8];
}

export function netzAus(nah, P, N, C, S, I) {
  const g = new THREE.BufferGeometry();
  for (const [n, w, d] of [['position', P, 3], ['normal', N, 3], ['farbe', C, 4], ['stoff', S, 2]]) {
    const v = nah.attributes[n], art = v.isInterleavedBufferAttribute ? v.data.array.constructor : v.array.constructor;
    const a = new THREE.BufferAttribute(new art((w.length / d) * v.itemSize), v.itemSize, v.normalized);
    for (let i = 0; i < w.length / d; i++) for (let k = 0; k < Math.min(d, v.itemSize); k++) a.setComponent(i, k, w[i * d + k]);
    g.setAttribute(n, a);
  }
  g.setIndex(I);
  return g;
}

export function fernteile(geos) {
  for (const t of TEILE) {
    const nah = geos[t.name];
    if (!nah) continue;
    if (/^(baum|busch)/.test(t.name)) { const f = geos[t.name + '__f']?.attributes.farbe; if (f) for (let i = 0; i < f.count; i++) f.setW(i, 0.62 + 0.38 * f.getW(i)); }
    if (!/^(wand|fenster|tuer|giebel|schaufenster|tor_blech|dach|treppe|boden|bruestung|s_)/.test(t.name)) continue;
    const mittel = (...a) => mittelwert(nah, ...a);
    const P = [], N = [], C = [], S = [], I = [];
    const flaeche = (e, f, st, a = 1) => {
      const u = new THREE.Vector3().subVectors(e[1], e[0]), v = new THREE.Vector3().subVectors(e[2], e[0]), n = u.cross(v).normalize(), o = P.length / 3;
      for (const q of e) { P.push(q.x, q.y, q.z); N.push(n.x, n.y, n.z); C.push(...f, a); S.push(st, 0); }
      for (let i = 2; i < e.length; i++) I.push(o, o + i - 1, o + i);
    };
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const kasten = (x0, y0, z0, x1, y1, z1, f, st) => {
      const e = [V(x0, y0, z0), V(x1, y0, z0), V(x1, y1, z0), V(x0, y1, z0), V(x0, y0, z1), V(x1, y0, z1), V(x1, y1, z1), V(x0, y1, z1)];
      for (const q of [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]]) flaeche(q.map((i) => e[i]), f, st, 0.95);
    };
    if (t.name.startsWith('giebel')) {
      const [f, st] = mittel(-2, 0, -0.12, 2, 3, 0.12);
      for (const z of [0.11, -0.11]) flaeche(z > 0 ? [V(-2, 0, z), V(2, 0, z), V(2, 3, z)] : [V(2, 0, z), V(-2, 0, z), V(2, 3, z)], f, st);
    } else for (const b of t.formen) {
      const [x0, y0, z0, x1, y1, z1, art] = b;
      const [f, st] = mittel(x0, y0, z0, x1, y1, z1, art === 'glas');
      if (art === 'rampe') {
        const d = 0.18;
        flaeche([V(x0, y0, z1), V(x1, y0, z1), V(x1, y1, z0), V(x0, y1, z0)], f, st);
        flaeche([V(x1, y0 - d, z1), V(x0, y0 - d, z1), V(x0, y1 - d, z0), V(x1, y1 - d, z0)], f, st, 0.5);
        flaeche([V(x0, y0 - d, z1), V(x0, y0, z1), V(x0, y1, z0), V(x0, y1 - d, z0)], f, st);
        flaeche([V(x1, y0, z1), V(x1, y0 - d, z1), V(x1, y1 - d, z0), V(x1, y1, z0)], f, st);
      } else if (art === 'spitze') {
        const m = V(0, y1, 0), e = [V(x0, y0, z1), V(x1, y0, z1), V(x1, y0, z0), V(x0, y0, z0)];
        for (let i = 0; i < 4; i++) { flaeche([e[i], e[(i + 1) % 4], m], f, st); flaeche([e[(i + 1) % 4], e[i], m], f, st, 0.5); }
      } else if (art === 'glas') kasten(x0, y0, -0.05, x1, y1, 0.05, f, st); else kasten(x0, y0, z0, x1, y1, z1, f, st);
    }
    geos[t.name + '__f'] = netzAus(nah, P, N, C, S, I);
  }
}
