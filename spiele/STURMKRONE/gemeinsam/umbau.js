import { TEILE, TEILNR } from './teile.js';

const W = 0.12, RING = [0, 1, 3, 2];
const mitte = (q) => [q % 2 ? 1 : -1, q > 1 ? 1 : -1];
const richtung = (a, b) => { const [x, z] = mitte(a), [u, w] = mitte(b); return w < z ? 0 : u < x ? 1 : w > z ? 2 : 3; };

export const FELDER = { wand: 9, boden: 4, dach: 4, rampe: 4 };
export const felder = (maske, n) => Array.from({ length: n }, (_, i) => i).filter((i) => (maske >> i) & 1);

export function wegZahl(weg) {
  if (weg.length < 2) return 0;
  const a = RING.indexOf(weg[0]), sinn = RING[(a + 1) % 4] === weg[1] ? 0 : 1;
  return 1 + a + 4 * sinn + 8 * (weg.length - 2);
}

export function wegFelder(v) {
  if (!v) return [];
  const n = v - 1, a = n % 4, s = n & 4 ? 3 : 1;
  return Array.from({ length: (n >> 3) + 2 }, (_, i) => RING[(a + s * i) % 4]);
}

export function wegWeiter(weg, q) {
  if (weg.includes(q) || weg.length > 3) return false;
  if (!weg.length) return true;
  const i = RING.indexOf(weg[weg.length - 1]), j = RING.indexOf(q);
  if (weg.length === 1) return (i + 1) % 4 === j || (i + 3) % 4 === j;
  const s = RING[(RING.indexOf(weg[0]) + 1) % 4] === weg[1] ? 1 : 3;
  return (i + s) % 4 === j;
}

export function erlaubt(form, v) {
  if (!Number.isInteger(v) || v < 0) return false;
  if (form === 'rampe') return v <= 24;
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
  teil.t = TEILNR[`s_${fertig || teil.form}_${stoff}`];
  teil.v = fertig ? 0 : v;
}

function wandkaesten(v) {
  const frei = new Set(felder(~v & 511, 9)), aus = [];
  for (let q = 0; q < 9; q++) {
    if (!frei.has(q)) continue;
    const x = q % 3, y = (q / 3) | 0;
    let b = 1, h = 1;
    while (x + b < 3 && frei.has(q + b)) b++;
    while (y + h < 3 && Array.from({ length: b }, (_, i) => q + h * 3 + i).every((p) => frei.has(p))) h++;
    for (let j = 0; j < h; j++) for (let i = 0; i < b; i++) frei.delete(q + j * 3 + i);
    aus.push([-2 + (x * 4) / 3, y, -W, -2 + ((x + b) * 4) / 3, y + h, W]);
  }
  return aus;
}

export function treppenstuecke(v) {
  const w = wegFelder(v), o = w.map(mitte);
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
  else f = felder(~teil.v & 15, 4).map((q) => { const [x, z] = mitte(q); return a.bau === 'boden' ? [x - 1, -0.14, z - 1, x + 1, 0, z + 1] : [x - 1, 0, z - 1, x + 1, 1.5, z + 1, 'spitze']; });
  speicher.set(s, f);
  return f;
}
