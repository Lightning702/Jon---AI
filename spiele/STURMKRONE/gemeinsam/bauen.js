import { TEILE, TEILNR, BAUFORM } from './teile.js';
import { blick } from './bewegung.js';

export function bauplatz(k, form, dreh, raum) {
  const r = blick(k.gier, Math.max(-0.9, Math.min(0.9, k.neig)));
  const weit = 3.0;
  const px = k.x + r[0] * weit, pz = k.z + r[2] * weit;
  const i = Math.floor(px / 4), j = Math.floor(pz / 4);
  const vorn = ((Math.round(k.gier / (Math.PI / 2)) % 4) + 4) % 4;
  const d = (vorn + 2 + dreh) % 4;
  const fuss = k.y + 0.3 + (k.neig > 0.45 ? 3 : k.neig < -0.62 && k.y > 3 ? -3 : 0);
  const y = Math.round((form === 'boden' ? k.y + (k.neig > 0.25 ? 3 : 0) : fuss - 0.3) / 3) * 3;
  if (form === 'wand') {
    const s = Math.sin(k.gier), c = Math.cos(k.gier);
    const quer = (vorn + dreh) % 2 === 1;
    if (quer) {
      const x = s >= 0 ? Math.ceil((k.x + 0.6) / 4) * 4 : Math.floor((k.x - 0.6) / 4) * 4;
      return { x, y, z: Math.floor(k.z / 4 + c * 0.12) * 4 + 2, d: 1 };
    }
    const z = c >= 0 ? Math.ceil((k.z + 0.6) / 4) * 4 : Math.floor((k.z - 0.6) / 4) * 4;
    return { x: Math.floor(k.x / 4 + s * 0.12) * 4 + 2, y, z, d: 0 };
  }
  return { x: i * 4 + 2, y, z: j * 4 + 2, d: form === 'rampe' ? d : 0 };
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
