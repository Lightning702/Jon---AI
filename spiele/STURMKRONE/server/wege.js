const R = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]];

export class Wege {
  constructor(raum) {
    this.raum = raum;
    this.guthaben = 0;
    this.k = { x: 0, y: 0, z: 0 };
  }

  takt() {
    this.guthaben = Math.min(900, this.guthaben + 260);
  }

  frei(x, y, z) {
    const k = this.k;
    k.x = x; k.y = y; k.z = z;
    this.raum.schieben(k, 0.34, 1.7);
    return Math.abs(k.x - x) + Math.abs(k.z - z) < 0.12;
  }

  suchen(a, b, grenze = 700) {
    if (this.guthaben <= 0) return undefined;
    const raum = this.raum;
    const zx = Math.round(b.x), zz = Math.round(b.z), zy = b.y;
    const heu = (x, y, z) => { const dx = Math.abs(x - zx), dz = Math.abs(z - zz); return (Math.max(dx, dz) + 0.42 * Math.min(dx, dz) + (zy === undefined ? 0 : Math.abs(y - zy) * 1.6)) * 1.35; };
    const haufen = [], orte = new Map();
    const key = (x, y, z) => (x + 600) * 2e6 + (z + 600) * 1200 + Math.round(y / 1.4) + 40;
    const rein = (n) => { let i = haufen.push(n) - 1; while (i > 0) { const p = (i - 1) >> 1; if (haufen[p].f <= n.f) break; haufen[i] = haufen[p]; i = p; } haufen[i] = n; };
    const raus = () => {
      const o = haufen[0], n = haufen.pop();
      if (haufen.length) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= haufen.length) break; if (c + 1 < haufen.length && haufen[c + 1].f < haufen[c].f) c++; if (haufen[c].f >= n.f) break; haufen[i] = haufen[c]; i = c; } haufen[i] = n; }
      return o;
    };
    let sx = Math.round(a.x), sz = Math.round(a.z);
    if (!this.frei(sx, a.y, sz)) for (const [dx, dz] of R) if (this.frei(sx + dx, a.y, sz + dz)) { sx += dx; sz += dz; break; }
    const start = { x: sx, y: a.y, z: sz, g: 0, f: heu(sx, a.y, sz), v: null, zu: false };
    orte.set(key(sx, a.y, sz), start);
    rein(start);
    let n = 0, best = start, bh = start.f;
    while (haufen.length && n < grenze) {
      const o = raus();
      if (o.zu) continue;
      o.zu = true;
      n++;
      const h = o.f - o.g;
      if (h < bh) { bh = h; best = o; }
      if (Math.abs(o.x - zx) <= 1 && Math.abs(o.z - zz) <= 1 && (zy === undefined || Math.abs(o.y - zy) < 1.3)) { best = o; break; }
      for (const [dx, dz, w] of R) {
        const x = o.x + dx, z = o.z + dz;
        const y = raum.boden(x, z, o.y, 0.3, 0.8).y;
        if (y < -1.4 && raum.g.hoehe(x, z) !== -1000) continue;
        if (y < o.y - 3.6) continue;
        if (!this.frei(x, Math.max(y, o.y - 0.4), z)) continue;
        if (dx && dz && (!this.frei(o.x + dx, o.y, o.z) || !this.frei(o.x, o.y, o.z + dz))) continue;
        const g = o.g + w + Math.max(0, o.y - y - 1) * 0.6, s = key(x, y, z), q = orte.get(s);
        if (q && q.g <= g) continue;
        const e = { x, y, z, g, f: g + heu(x, y, z), v: o, zu: false };
        orte.set(s, e);
        if (q) q.zu = true;
        rein(e);
      }
    }
    this.guthaben -= n;
    const l = [];
    for (let q = best; q; q = q.v) l.push([q.x, q.y, q.z]);
    l.reverse();
    const kurz = [];
    for (let i = 0; i < l.length; i++) {
      const p = l[i - 1], q = l[i + 1];
      if (p && q && q[0] - l[i][0] === l[i][0] - p[0] && q[2] - l[i][2] === l[i][2] - p[2] && i % 6) continue;
      kurz.push(l[i]);
    }
    kurz.da = Math.hypot(best.x - zx, best.z - zz) < 2.2 && (zy === undefined || Math.abs(best.y - zy) < 1.6);
    return kurz;
  }
}
