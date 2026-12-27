import { Raum } from './raum.js';

export const FAHRZEUGE = {
  sportwagen: { name: 'Sportwagen', tempo: 34, zug: 15, lenk: 1.9, griff: 6.5, r: 1.35, h: 1.25, hp: 700, schwer: 1.0, sitz: [0.36, 0.12, -0.1], boden: 0, gelaende: 0.55, sitze: 2 },
  auto: { name: 'Auto', tempo: 29, zug: 13, lenk: 1.9, griff: 6.3, r: 1.4, h: 1.45, hp: 850, schwer: 1.1, sitz: [0.36, 0.14, -0.05], boden: 0, gelaende: 0.7, sitze: 4 },
  gelaende: { name: 'Geländewagen', tempo: 24, zug: 11, lenk: 1.8, griff: 6, r: 1.45, h: 2.0, hp: 1000, schwer: 1.4, sitz: [0.4, 0.5, 0.05], boden: 0, gelaende: 0.95, sitze: 4 },
  monstertruck: { name: 'Monstertruck', tempo: 21, zug: 10, lenk: 1.6, griff: 5, r: 1.9, h: 3.0, hp: 1500, schwer: 2.4, sitz: [0.38, 1.5, 0], boden: 0, gelaende: 1, sitze: 2, walze: true },
  buggy: { name: 'Buggy', tempo: 30, zug: 16, lenk: 2.1, griff: 5.6, r: 1.4, h: 1.45, hp: 750, schwer: 0.9, sitz: [0.33, 0.02, -0.12], boden: 0, gelaende: 0.95, sitze: 2 },
  quad: { name: 'Quad', tempo: 23, zug: 14, lenk: 2.5, griff: 7, r: 0.8, h: 1.3, hp: 500, schwer: 0.6, sitz: [0, 0.42, -0.3], boden: 0, gelaende: 0.95, sitze: 2, offen: true },
  dirtbike: { name: 'Dirtbike', tempo: 29, zug: 17, lenk: 2.7, griff: 7.5, r: 0.55, h: 1.3, hp: 400, schwer: 0.4, sitz: [0, 0.52, -0.25], boden: 0, gelaende: 0.9, sitze: 1, offen: true },
  hover: { name: 'Hover-Car', tempo: 28, zug: 12, lenk: 2.1, griff: 2.2, r: 1.4, h: 1.3, hp: 750, schwer: 0.9, sitz: [0, 0.15, -0.1], boden: 0.45, gelaende: 1, sitze: 1, schwebt: true },
};

for (const a of Object.values(FAHRZEUGE)) {
  a.breit = a.offen ? a.r * 0.75 : a.walze ? 1.35 : 1.02;
  a.enden = a.offen ? [0.5, -0.5] : [1.25, -1.25];
}

export function wagenMeiden(k, wagen, r = 0.36) {
  for (const f of wagen) {
    const a = FAHRZEUGE[f.art];
    if (k.y > f.y + a.h - 0.35 || k.y + 1.6 < f.y) continue;
    const s = Math.sin(f.gier), c = Math.cos(f.gier);
    const dx = k.x - f.x, dz = k.z - f.z, l = Math.max(-1, Math.min(1, (dx * s + dz * c) / a.enden[0])) * a.enden[0];
    const qx = dx - s * l, qz = dz - c * l, d = Math.hypot(qx, qz), R = a.breit * 0.96 + r;
    if (d < R && d > 0.001) { k.x += (qx / d) * (R - d); k.z += (qz / d) * (R - d); }
  }
}

export function neuesFahrzeug(art, x, y, z, gier = 0) {
  return { art, x, y, z, gier, tempo: 0, quer: 0, vy: 0, nx: 0, nz: 0, lenk: 0, hp: FAHRZEUGE[art].hp, boden: true };
}

function auffahrt(raum, x, z, f) {
  let h = -1e9;
  for (const q of raum.nahe(x, z, x, z)) {
    if (q.art !== 'rampe') continue;
    const o = Raum.flaeche(q, x, z), m = Raum.flaeche(q, f.x, f.z) - f.y;
    if (o > h && o < f.y + 2.4 && m < (Math.abs(q.d % 2 ? Math.sin(f.gier) : Math.cos(f.gier)) > 0.5 ? 1.9 : 0.8)) h = o;
  }
  return h;
}

export function fahren(f, e, raum, dt) {
  const a = FAHRZEUGE[f.art];
  const gas = e ? (e.t & 1 ? 1 : 0) - (e.t & 2 ? 1 : 0) : 0, l = e ? (e.t & 4 ? 1 : 0) - (e.t & 8 ? 1 : 0) : 0, brems = e ? !!(e.t & 16) : true;
  const schub = e && e.t & 64 ? 1.18 : 1;
  const nass = f.y < -0.3 && !a.schwebt;
  const max = a.tempo * schub * (nass ? 0.3 : 1);
  if (f.boden || a.schwebt) {
    if (gas > 0) f.tempo += a.zug * schub * (1 - Math.max(0, f.tempo) / max) * dt * (f.tempo < 0 ? 2 : 1);
    else if (gas < 0) f.tempo -= (f.tempo > 0 ? a.zug * 2 : a.zug * 0.6 * (1 + f.tempo / (max * 0.35))) * dt;
    else f.tempo *= Math.exp(-0.55 * dt);
    if (brems) f.tempo *= Math.exp(-(e ? 1.8 : 3) * dt);
  }
  f.lenk += (l - f.lenk) * (1 - Math.exp(-9 * dt));
  const v = Math.abs(f.tempo);
  const wirk = Math.min(1, v / 5) * (1 - 0.45 * Math.min(1, v / a.tempo));
  f.gier += f.lenk * a.lenk * wirk * Math.sign(f.tempo || 1) * dt * (brems && e ? 1.45 : 1);
  f.quer += -f.lenk * v * (brems && e ? 0.9 : 0.35) * dt * 3;
  f.quer *= Math.exp(-(brems && e ? a.griff * 0.35 : a.griff) * dt);
  const s = Math.sin(f.gier), c = Math.cos(f.gier);
  const vx = s * f.tempo + c * f.quer, vz = c * f.tempo - s * f.quer;
  const n = Math.max(1, Math.ceil((v * dt) / 0.5));
  let stoss = 0;
  for (let i = 0; i < n; i++) {
    const ax = f.x, az = f.z;
    f.x += (vx * dt) / n;
    f.z += (vz * dt) / n;
    const x = f.x, z = f.z;
    let an = false;
    for (const o of a.enden) {
      const p = { x: f.x + s * o, y: f.y, z: f.z + c * o }, qx = p.x, qz = p.z;
      p.y = Math.max(f.y, auffahrt(raum, p.x, p.z, f));
      if (raum.schieben(p, a.breit, a.h, 0.75, null, a.breit * 0.75 + 0.45)) { an = true; f.x += p.x - qx; f.z += p.z - qz; f.gier += Math.max(-0.05, Math.min(0.05, ((p.x - qx) * c - (p.z - qz) * s) / (o * 3))); }
    }
    if (an) {
      const weg = Math.hypot(f.x - x, f.z - z);
      if (weg > 0.01) { stoss = Math.max(stoss, v * Math.min(1, weg * 6)); f.tempo *= 0.80; f.quer *= 0.5; }
    }
    const h = raum.boden(f.x, f.z, f.y, 0.4, 0.9);
    if (h.y > f.y + 1.15) { f.x = ax; f.z = az; stoss = Math.max(stoss, v); f.tempo *= -0.25; break; }
  }
  f.x = Math.max(-500, Math.min(500, f.x));
  f.z = Math.max(-500, Math.min(500, f.z));
  const L = 1.35;
  const ho = (px, pz) => { const b = Math.max(raum.boden(px, pz, f.y, 0.2, 1.1).y, auffahrt(raum, px, pz, f)); return a.schwebt || b > -1.2 ? Math.max(b, a.schwebt ? 0 : -1.2) : -1.2; };
  const v1 = ho(f.x + s * L, f.z + c * L), h1 = ho(f.x - s * L, f.z - c * L), l1 = ho(f.x + c * 0.8, f.z - s * 0.8), r1 = ho(f.x - c * 0.8, f.z + s * 0.8);
  const mitte = raum.boden(f.x, f.z, f.y, 0.3, 1.1).y;
  const grund = Math.max((v1 + h1 + l1 + r1) / 4, Math.min(mitte, Math.max(v1, h1)), a.schwebt ? 0 : -1.2) + a.boden;
  f.vy -= 19 * dt;
  let y = f.y + f.vy * dt;
  if (y <= grund) {
    if (!f.boden && f.vy < -11) stoss = Math.max(stoss, -f.vy * 0.6);
    y = f.y + (grund - f.y) * (1 - Math.exp(-(a.schwebt ? 7 : 18) * dt));
    if (y < grund - 0.4) y = grund - 0.4;
    f.vy = Math.max(f.vy, f.boden && grund > f.y ? Math.min(7, ((grund - f.y) / dt) * 0.25) : 0);
    f.boden = true;
    const zn = Math.atan2(v1 - h1, 2 * L), zr = Math.atan2(l1 - r1, 1.6);
    const k = 1 - Math.exp(-10 * dt);
    f.nx += (zn - f.nx) * k;
    f.nz += (zr - f.nz) * k;
    f.tempo -= Math.sin(f.nx) * (a.schwebt ? 5 : 11) * (1.25 - a.gelaende) * dt * 2;
  } else f.boden = y - grund < 0.12;
  f.y = y;
  return stoss;
}
