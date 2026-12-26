import { TEILE, TEILNR, BAUFORM } from './teile.js';
import { blick, HOEHE } from './bewegung.js';
import { Raum } from './raum.js';

const LEER = new Map();
const zelle = (x) => Math.floor(x / 4) * 4 + 2;

export function bauplatz(k, form, dreh, raum, plan = LEER) {
  const vor = vorne(k, form, dreh), luft = !k.boden, gut = (p) => !!p && darfBauen(p, form, raum, plan);
  if (form !== 'wand' && !k.wasser && k.neig <= 0.12 && (luft || (k.neig < -0.5 && !abgrund(k, vor, raum)) || versperrt(k, vor, raum))) {
    const p = unterMir(k, form, vor.d, raum, luft);
    if (gut(p)) return p;
  }
  const tiefer = { ...vor, y: vor.y - 3 };
  return vor.y > k.y + 0.3 && k.neig <= 0.25 && !gut(vor) && gut(tiefer) ? tiefer : vor;
}

function vorne(k, form, dreh) {
  const r = blick(k.gier, Math.max(-0.9, Math.min(0.9, k.neig)));
  const weit = 3.0;
  const px = k.x + r[0] * weit, pz = k.z + r[2] * weit;
  const vorn = ((Math.round(k.gier / (Math.PI / 2)) % 4) + 4) % 4;
  const fuss = k.y + (k.neig > 0.45 ? 3 : k.neig < -0.62 && k.y > 3 ? -3 : 0);
  const y = Math.round((form === 'boden' ? k.y + (k.neig > 0.25 ? 3 : 0) : fuss) / 3) * 3;
  if (form === 'wand') {
    const s = Math.sin(k.gier), c = Math.cos(k.gier);
    if ((vorn + dreh) % 2 === 1) return { x: s >= 0 ? Math.ceil((k.x + 0.6) / 4) * 4 : Math.floor((k.x - 0.6) / 4) * 4, y, z: Math.floor(k.z / 4 + c * 0.12) * 4 + 2, d: 1 };
    return { x: Math.floor(k.x / 4 + s * 0.12) * 4 + 2, y, z: c >= 0 ? Math.ceil((k.z + 0.6) / 4) * 4 : Math.floor((k.z - 0.6) / 4) * 4, d: 0 };
  }
  return { x: zelle(px), y, z: zelle(pz), d: form === 'rampe' ? (vorn + 2 + dreh) % 4 : 0 };
}

const daheim = (k, p) => p.x === zelle(k.x) && p.z === zelle(k.z);
const abgrund = (k, p, raum) => !daheim(k, p) && raum.boden(p.x, p.z, k.y, 0.3, 0.3).y < k.y - 2;

function versperrt(k, p, raum) {
  if (daheim(k, p)) return false;
  const r = [Math.sin(k.gier), 0, Math.cos(k.gier)], weg = (a, b) => (Math.abs(b) < 1e-6 ? 1e9 : ((b > 0 ? 2 : -2) - (a - zelle(a))) / b);
  const t = raum.strahl([k.x, k.y + 1.1, k.z], r, Math.min(weg(k.x, r[0]), weg(k.z, r[2])) + 0.2, false).treffer, a = t && t !== 'boden' && TEILE[t.t];
  return !!a && (a.bau === 'wand' || a.traeger === 'wand');
}

function unterMir(k, form, d, raum, luft) {
  const x = zelle(k.x), z = zelle(k.z), b = raum.boden(k.x, k.z, k.y, 0.3, 0.3), t = b.teil;
  if (!t || (t.form !== 'rampe' && t.form !== 'dach') || t.x !== x || t.z !== z) return { x, y: Math.round((k.y - b.y < 2.4 ? b.y : k.y - 0.5) / 3) * 3, z, d };
  if (form !== 'rampe' || !luft || k.neig > -0.3) return null;
  const p = { x, y: t.y + 3, z, d, hoch: true };
  return raum.decke(k.x, k.z, k.y, 0.3, HOEHE) > rampenhoehe(p, k) + HOEHE + 0.05 ? p : null;
}

const rampenhoehe = (p, k) => p.y + 1.5 + 0.75 * [p.z - k.z, p.x - k.x, k.z - p.z, k.x - p.x][p.d];

export function heben(k, teil, raum, eigen = 0) {
  if (teil.form !== 'rampe' && teil.form !== 'dach') return false;
  const grenze = eigen ? 3.1 : teil.v ? 1 : 2.2, tief = eigen > 1 ? 3.1 : 1;
  for (const f of raum.teile.get(teil.id).fs) {
    if (k.x < f.x0 || k.x > f.x1 || k.z < f.z0 || k.z > f.z1 || k.y < teil.y - tief || k.y > teil.y + 3) continue;
    let h = f.art === 'kasten' ? f.y1 : Raum.flaeche(f, k.x, k.z);
    if (k.y >= h || k.y <= h - grenze) continue;
    const frei = raum.decke(k.x, k.z, k.y, 0.3, HOEHE, teil) - HOEHE - 0.05;
    if (h > frei) {
      if (h - 0.15 >= k.y + HOEHE || f.art !== 'rampe' || frei < f.y0 + 0.4) continue;
      const w = ((h - frei) / (f.y1 - f.y0)) * (f.d % 2 ? f.x1 - f.x0 : f.z1 - f.z0) * (f.d < 2 ? 1 : -1);
      if (f.d % 2) k.x = Math.max(f.x0 + 0.5, Math.min(f.x1 - 0.5, k.x + w)); else k.z = Math.max(f.z0 + 0.5, Math.min(f.z1 - 0.5, k.z + w));
      h = Raum.flaeche(f, k.x, k.z);
    }
    k.y = Math.max(k.y, h + 0.02);
    if (eigen) Object.assign(k, { vy: Math.min(0, k.vy), boden: true, klett: 0 });
    return true;
  }
  return false;
}

export function platzGueltig(k, form, p, hoch) {
  if (!Array.isArray(p) || p.length !== 4 || !p.every(Number.isInteger)) return null;
  const [x, y, z, d] = p, auf = (v, r) => (((v - r) % 4) + 4) % 4 === 0;
  if (y % 3 || d < 0 || d > 3 || Math.hypot(x - k.x, z - k.z) > 7.5 || Math.abs(y - k.y) > 5.5) return null;
  if (form === 'wand' ? d > 1 || !auf(x, d ? 0 : 2) || !auf(z, d ? 2 : 0) : !auf(x, 2) || !auf(z, 2) || (form !== 'rampe' && d)) return null;
  return { x, y, z, d, hoch: !!hoch && form === 'rampe' && daheim(k, { x, z }) };
}

export const bauschluessel = (form, p) => `${form === 'wand' ? 'w' + (p.d % 2) : form === 'boden' ? 'b' : 'r'}:${p.x}:${p.y}:${p.z}`;

export function gestuetzt(p, form, raum, plan) {
  const g = raum.g;
  const e = form === 'wand' ? (p.d % 2 ? [[0, -2], [0, 2], [0, 0]] : [[-2, 0], [2, 0], [0, 0]]) : [[-2, -2], [2, -2], [-2, 2], [2, 2], [0, 0]];
  let tief = 1e9;
  for (const [a, b] of e) {
    const h = g.hoehe(p.x + a, p.z + b);
    if (h > p.y - 0.35 && h < p.y + 3) return true;
    tief = Math.min(tief, p.y - h);
  }
  for (const n of nachbarn(p, form)) if (plan.has(n)) return true;
  const r = 2.05;
  for (const f of raum.nahe(p.x - r, p.z - r, p.x + r, p.z + r)) {
    const a = TEILE[f.teil.t];
    if (a.natur || a.bau) continue;
    if (f.y1 > p.y - 0.4 && f.y0 < p.y + (form === 'boden' ? 0.3 : 3.1)) return true;
  }
  return false;
}

export function nachbarn(p, form) {
  const l = [];
  const alle = (x, y, z) => {
    l.push(`b:${x}:${y}:${z}`, `r:${x}:${y}:${z}`, `b:${x}:${y + 3}:${z}`, `r:${x}:${y + 3}:${z}`, `r:${x}:${y - 3}:${z}`);
  };
  const waende = (x, y, z) => l.push(`w1:${x - 2}:${y}:${z}`, `w1:${x + 2}:${y}:${z}`, `w0:${x}:${y}:${z - 2}`, `w0:${x}:${y}:${z + 2}`);
  if (form === 'wand') {
    if (p.d % 2) {
      alle(p.x - 2, p.y, p.z); alle(p.x + 2, p.y, p.z);
      l.push(`w1:${p.x}:${p.y}:${p.z - 4}`, `w1:${p.x}:${p.y}:${p.z + 4}`);
      for (const a of [-2, 2]) for (const b of [-2, 2]) l.push(`w0:${p.x + a}:${p.y}:${p.z + b}`);
    } else {
      alle(p.x, p.y, p.z - 2); alle(p.x, p.y, p.z + 2);
      l.push(`w0:${p.x - 4}:${p.y}:${p.z}`, `w0:${p.x + 4}:${p.y}:${p.z}`);
      for (const a of [-2, 2]) for (const b of [-2, 2]) l.push(`w1:${p.x + a}:${p.y}:${p.z + b}`);
    }
    l.push(`w${p.d % 2}:${p.x}:${p.y - 3}:${p.z}`, `w${p.d % 2}:${p.x}:${p.y + 3}:${p.z}`);
  } else {
    waende(p.x, p.y, p.z);
    waende(p.x, p.y - 3, p.z);
    for (const [a, b] of [[4, 0], [-4, 0], [0, 4], [0, -4]]) {
      l.push(`b:${p.x + a}:${p.y}:${p.z + b}`, `r:${p.x + a}:${p.y}:${p.z + b}`, `r:${p.x + a}:${p.y - 3}:${p.z + b}`, `r:${p.x + a}:${p.y + 3}:${p.z + b}`, `b:${p.x + a}:${p.y + 3}:${p.z + b}`);
    }
    l.push(form === 'boden' ? `r:${p.x}:${p.y}:${p.z}` : `b:${p.x}:${p.y}:${p.z}`, `r:${p.x}:${p.y - 3}:${p.z}`, `r:${p.x}:${p.y + 3}:${p.z}`, `b:${p.x}:${p.y + 3}:${p.z}`, `b:${p.x}:${p.y - 3}:${p.z}`);
  }
  return l;
}

export function darfBauen(p, form, raum, plan, leiber = []) {
  if (!BAUFORM.includes(form)) return false;
  if (plan.has(bauschluessel(form, p))) return false;
  if (p.y < -3 || p.y > 120 || Math.abs(p.x) > 500 || Math.abs(p.z) > 500) return false;
  const e = 0.3;
  const kasten = form === 'wand' ? (p.d % 2 ? [p.x - 0.05, p.z - 2 + e, p.x + 0.05, p.z + 2 - e] : [p.x - 2 + e, p.z - 0.05, p.x + 2 - e, p.z + 0.05]) : [p.x - 2 + e, p.z - 2 + e, p.x + 2 - e, p.z + 2 - e];
  const y0 = form === 'boden' ? p.y - 0.12 : p.y + 0.2, y1 = form === 'boden' ? p.y - 0.02 : p.y + 2.8;
  for (const f of raum.nahe(...kasten)) {
    const a = TEILE[f.teil.t];
    if (a.bau || a.natur) continue;
    if (f.y1 > y0 && f.y0 < y1) return false;
  }
  return gestuetzt(p, form, raum, plan);
}

export const bauteil = (form, stoff) => TEILNR[`s_${form}_${stoff}`];
