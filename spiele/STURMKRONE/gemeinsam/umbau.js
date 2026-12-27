import { TEILE, TEILNR } from './teile.js';

const W = 0.12, L = 4 / 3, RING = [0, 1, 3, 2], FELDRING = [0, 1, 2, 5, 8, 7, 6, 3], ECKFELD = [0, 2, 6, 8];
const mitte = (q) => [q % 2 ? 1 : -1, q > 1 ? 1 : -1];
const richtung = (a, b) => { const [x, z] = mitte(a), [u, w] = mitte(b); return w < z ? 0 : u < x ? 1 : w > z ? 2 : 3; };
const ringweg = (a, b) => (FELDRING.indexOf(b) - FELDRING.indexOf(a) + 8) % 8;

export const FELDER = { wand: 9, boden: 4, dach: 4, rampe: 9 };
export const felder = (maske, n) => Array.from({ length: n }, (_, i) => i).filter((i) => (maske >> i) & 1);

export function wegZahl(weg) {
  if (weg.length < 2) return 0;
  const a = RING.indexOf(weg[0]), sinn = RING[(a + 1) % 4] === weg[1] ? 0 : 1;
  return 1 + a + 4 * sinn + 8 * (weg.length - 2);
}

export function wegViertel(v) {
  if (!v || v > 24) return [];
  const n = v - 1, a = n % 4, s = n & 4 ? 3 : 1;
  return Array.from({ length: (n >> 3) + 2 }, (_, i) => RING[(a + s * i) % 4]);
}

export function wegFelder(v) {
  const l = wegViertel(v).map((q) => ECKFELD[q]);
  return l.flatMap((q, i) => (i ? [(l[i - 1] + q) / 2, q] : [q]));
}

export function wegWeiter(weg, q) {
  if (!Number.isInteger(q) || q < 0 || q > 8 || weg.includes(q)) return false;
  if (!weg.length) return true;
  const a = weg[weg.length - 1];
  if (Math.abs((a % 3) - (q % 3)) + Math.abs(((a / 3) | 0) - ((q / 3) | 0)) !== 1) return false;
  if (q === 4) return weg.length === 1;
  if (weg.includes(4)) return weg.length === 1 || (weg.length === 2 && weg[0] + q === 8);
  if (weg.length === 1) return true;
  return weg.length < 7 && ringweg(a, q) === ringweg(weg[0], weg[1]);
}

export function treppenweg(l) {
  if (l.length < 2) return 0;
  const m = l.indexOf(4);
  if (m >= 0) {
    const a = l[Math.max(0, m - 1)], b = l[Math.min(l.length - 1, m + 1)], dx = (b % 3) - (a % 3), dz = ((b / 3) | 0) - ((a / 3) | 0);
    return 25 + (dz < 0 ? 0 : dx < 0 ? 1 : dz > 0 ? 2 : 3);
  }
  const s = ringweg(l[0], l[1]) === 1 ? 1 : -1, a = FELDRING.indexOf(l[0]);
  let von = a, bis = a + s * (l.length - 1);
  if (von % 2) von += l.length > 2 ? s : -s;
  if (bis % 2) bis += s;
  if (von === bis) bis += 2 * s;
  const ecken = [];
  for (let q = von; ecken.length < 4; q += 2 * s) { ecken.push(RING[(((q % 8) + 8) % 8) / 2]); if (q === bis) break; }
  return wegZahl(ecken);
}

export function erlaubt(form, v) {
  if (!Number.isInteger(v) || v < 0) return false;
  if (form === 'rampe') return v <= 28;
  const n = FELDER[form];
  if (!n || v >= 2 ** n - 1) return false;
  if (form !== 'wand') return true;
  const da = felder(~v & 511, 9), gesehen = new Set([da[0]]), l = [da[0]];
  while (l.length) {
    const q = l.pop(), x = q % 3, y = (q / 3) | 0;
    for (const [a, b] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
      const p = b * 3 + a;
      if (a < 0 || a > 2 || b < 0 || b > 2 || (v >> p) & 1 || gesehen.has(p)) continue;
      gesehen.add(p);
      l.push(p);
    }
  }
  return gesehen.size === da.length;
}

export function maskeVon(teil) {
  const n = TEILE[teil.t].name;
  return teil.v || (n.startsWith('s_tuer') ? 18 : n.startsWith('s_fenster') ? 16 : 0);
}

export function maskeSetzen(teil, v, stoff = TEILE[teil.t].stoff) {
  const fertig = teil.form === 'wand' && (v === 18 ? 'tuer' : v === 16 ? 'fenster' : null);
  if (teil.form === 'rampe' && v > 24) { teil.d = (teil.d + v - 25) % 4; v = 0; }
  teil.t = TEILNR[`s_${fertig || teil.form}_${stoff}`];
  teil.v = fertig ? 0 : v;
}

export function einfach(form, feld, v) {
  if (v) return 0;
  if (form === 'wand') return [11, 18, 38, 73, 16, 292, 200, 448, 416][feld] ?? 0;
  if (form === 'rampe') return feld % 3 === 1 ? 27 : treppenweg(feld % 3 ? [8, 5, 2] : [6, 3, 0]);
  return 1 << feld;
}

export function haelften(v) {
  const weg = (x, y) => ((v >> (y * 3 + x)) & 1) === 1, h = new Map();
  for (const y of [0, 2]) {
    const seite = y ? 0 : 1;
    if (weg(0, y) && weg(1, y) && weg(2, y) && weg(1, 1) && !weg(0, 1) && !weg(2, 1) && !weg(1, 2 - y)) { h.set(3, [0, seite]); h.set(5, [1, seite]); continue; }
    for (const x of [0, 2]) {
      const quer = x ? 0 : 1, gx = 2 - x, gy = 2 - y;
      if (!weg(x, y) || !weg(1, y) || !weg(x, 1) || weg(gx, y) || weg(x, gy)) continue;
      if (!weg(1, 1)) { h.set(y * 3 + 1, [quer, seite]); h.set(3 + x, [quer, seite]); } else if (!weg(gx, 1) && !weg(1, gy) && !weg(gx, gy)) h.set(4, [quer, seite]);
    }
  }
  return h;
}

function wandkaesten(v) {
  const halb = haelften(v), frei = new Set(felder(~v & 511, 9).filter((q) => !halb.has(q))), aus = [];
  for (let q = 0; q < 9; q++) {
    if (!frei.has(q)) continue;
    const x = q % 3, y = (q / 3) | 0;
    let b = 1, h = 1;
    while (x + b < 3 && frei.has(q + b)) b++;
    while (y + h < 3 && Array.from({ length: b }, (_, i) => q + h * 3 + i).every((p) => frei.has(p))) h++;
    for (let j = 0; j < h; j++) for (let i = 0; i < b; i++) frei.delete(q + j * 3 + i);
    aus.push([-2 + x * L, y, -W, -2 + (x + b) * L, y + h, W]);
  }
  for (const [q, [sx, sy]] of halb) {
    const x = -2 + (q % 3) * L, y = (q / 3) | 0, n = 6;
    for (let i = 0; i < n; i++) {
      const t = 1 - Math.abs((i + 0.5) / n - sx);
      aus.push([x + (i * L) / n, sy ? y + 1 - t : y, -W, x + ((i + 1) * L) / n, sy ? y + 1 : y + t, W]);
    }
  }
  return aus;
}

const DACH = [
  (u, w) => 1 - 2 * Math.max(Math.abs(u - 0.5), Math.abs(w - 0.5)),
  (u, w) => Math.min(1 - u, 1 - w), (u, w) => Math.min(u, 1 - w), (u, w) => 1 - w,
  (u, w) => Math.min(1 - u, w), (u) => 1 - u, (u, w) => 1 - Math.abs(u + w - 1), (u, w) => Math.max(1 - u, 1 - w),
  (u, w) => Math.min(u, w), (u, w) => 1 - Math.abs(u - w), (u) => u, (u, w) => Math.max(u, 1 - w),
  (u, w) => w, (u, w) => Math.max(1 - u, w), (u, w) => Math.max(u, w), () => 1,
];
export const dachhoehe = (v, u, w) => DACH[v & 15](u, w);

export function treppenstuecke(v) {
  const w = wegViertel(v), o = w.map(mitte);
  if (w.length === 2) return [{ art: 'lauf', x0: Math.min(o[0][0], o[1][0]) - 1, x1: Math.max(o[0][0], o[1][0]) + 1, z0: Math.min(o[0][1], o[1][1]) - 1, z1: Math.max(o[0][1], o[1][1]) + 1, y0: 0, y1: 3, d: richtung(w[0], w[1]) }];
  return w.map((q, i) => {
    const k = { x0: o[i][0] - 1, x1: o[i][0] + 1, z0: o[i][1] - 1, z1: o[i][1] + 1 };
    if (i > 0 && i < w.length - 1) return { ...k, art: 'absatz', y0: 1.36, y1: 1.5, d: 0 };
    return i ? { ...k, art: 'lauf', y0: 1.5, y1: 3, d: richtung(w[i - 1], q) } : { ...k, art: 'lauf', y0: 0, y1: 1.5, d: richtung(q, w[1]) };
  });
}

const speicher = new Map();
export function formenVon(teil) {
  const a = TEILE[teil.t];
  if (!teil.v) return a.formen;
  const s = a.bau + teil.v;
  let f = speicher.get(s);
  if (f) return f;
  if (a.bau === 'wand') f = wandkaesten(teil.v);
  else if (a.bau === 'rampe') f = treppenstuecke(teil.v).map((k) => [k.x0, k.y0, k.z0, k.x1, k.y1, k.z1, k.art === 'lauf' ? 'rampe' : 'kasten', k.d]);
  else if (a.bau === 'dach') f = [[-2, 0, -2, 2, 1.5, 2, 'spitze', 0, teil.v]];
  else f = felder(~teil.v & 15, 4).map((q) => { const [x, z] = mitte(q); return [x - 1, -0.14, z - 1, x + 1, 0, z + 1]; });
  speicher.set(s, f);
  return f;
}
