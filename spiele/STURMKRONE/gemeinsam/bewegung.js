import { wagenMeiden } from './fahrzeuge.js';

export const TASTE = { vor: 1, zurueck: 2, links: 4, rechts: 8, sprung: 16, ducken: 32, sprint: 64, feuer: 128, zielen: 256, nachladen: 512, nutzen: 1024 };
export const DT = 1 / 30;
export const RADIUS = 0.36;
export const HOEHE = 1.8;
export const GEDUCKT = 1.25;
export const STUFE = 0.55;
export const TEMPO = { lauf: 5.48, sprint: 7.39, ducken: 4.18, zielen: 3.4, wasser: 3.6, rutschmin: 2.6, rutschan: 9, rutschmax: 13.5 };
export const KRAFT = { voll: 100, sprint: 15, fuellen: 45, warten: 4 };
const LUFTSTUFE = 0.35;
const FALL = 19;
const SPRUNG = 7.0;
const NAH = [];

export const koerperhoehe = (k) => (k.duck ? GEDUCKT : HOEHE);

export function neuerKoerper(x = 0, y = 0, z = 0) {
  return { x, y, z, vx: 0, vy: 0, vz: 0, gier: 0, neig: 0, boden: true, duck: false, sprint: false, zielt: false, wasser: false, modus: 'fuss', fall: 0, sprungalt: false, gleiter: false, rutsch: 0, rutschalt: false, klett: 0, kraft: KRAFT.voll, ruhe: 0, leer: false };
}

const MODI = ['fuss', 'luft', 'fahrt'];
const BITS = ['boden', 'duck', 'gleiter', 'sprungalt', 'wasser', 'rutschalt', 'leer', 'sprint'];
const rund = (x) => Math.round(x * 1e4) / 1e4;

export const packen = (k) => [rund(k.x), rund(k.y), rund(k.z), rund(k.vx), rund(k.vy), rund(k.vz), BITS.reduce((s, n, i) => s | (k[n] ? 1 << i : 0), 0), Math.max(0, MODI.indexOf(k.modus)), rund(k.rutsch), rund(k.klett), rund(k.kraft), rund(k.ruhe)];

export function entpacken(k, l) {
  [k.x, k.y, k.z, k.vx, k.vy, k.vz] = l;
  BITS.forEach((n, i) => { k[n] = !!((l[6] >> i) & 1); });
  k.modus = MODI[l[7]] || 'fuss';
  k.rutsch = l[8];
  k.klett = l[9];
  k.kraft = l[10];
  k.ruhe = l[11];
  return k;
}

export function befreien(k, raum, nah) {
  const h = koerperhoehe(k), r = RADIUS - 0.05;
  if (raum.frei(k.x, k.y, k.z, r, h, STUFE, nah)) return true;
  if (!k.duck && raum.frei(k.x, k.y, k.z, r, GEDUCKT, STUFE, nah)) { k.duck = true; return true; }
  const passt = (x, y, z) => (raum.frei(x, y, z, r, HOEHE) ? HOEHE : raum.frei(x, y, z, r, GEDUCKT) ? GEDUCKT : 0);
  const setze = (x, y, z, hoch) => { k.x = x; k.y = y; k.z = z; if (hoch < HOEHE) k.duck = true; return true; };
  const unten = raum.boden(k.x, k.z, k.y, 0.3, 0.2).y;
  if (!k.boden) for (let y = k.y - 0.15; y > Math.max(unten, k.y - 1.2); y -= 0.15) { const p = passt(k.x, y, k.z); if (p) { k.vy = Math.min(0, k.vy); return setze(k.x, y, k.z, p); } }
  const oben = raum.boden(k.x, k.z, k.y, 0.3, 0.95).y;
  if (oben > k.y) { const p = passt(k.x, oben, k.z); if (p) return setze(k.x, oben, k.z, p); }
  for (let d = 0.15; d < 2.3; d += 0.15) for (let i = 0; i < 16; i++) {
    const w = (i * Math.PI) / 8, x = k.x + Math.sin(w) * d, z = k.z + Math.cos(w) * d, b = raum.boden(x, z, k.y, 0.3, 0.7).y, y = k.boden || b > k.y ? (k.y - b < 2 ? b : k.y) : k.y;
    const p = passt(x, y, z);
    if (p && !raum.quer(k.x, k.z, x, z, Math.min(y, k.y), GEDUCKT, 0.4)) return setze(x, y, z, p);
  }
  return false;
}

function teilschritt(k, raum, nah, dx, dz, h, r) {
  const st = k.boden ? STUFE : LUFTSTUFE, { x, z } = k;
  k.x += dx;
  k.z += dz;
  if (raum.wagen?.size) {
    wagenMeiden(k, raum.wagen.values());
    const a = k.x - x - dx, b = k.z - z - dz, d = Math.hypot(a, b);
    if (d > 0.2) { k.x = x + dx + (a * 0.2) / d; k.z = z + dz + (b * 0.2) / d; }
  }
  if (nah.length && raum.schieben(k, r, h, st, nah)) {
    const d = Math.hypot(k.x - x, k.z - z);
    if (d > Math.hypot(dx, dz) + 0.1 && (d > 0.6 || raum.quer(x, z, k.x, k.z, k.y, h, st))) return false;
  }
  const g = raum.g.hoehe(k.x, k.z);
  if (g > k.y + 0.6) return false;
  if (k.boden) {
    const b = raum.boden(k.x, k.z, k.y, 0.3, 0.6, nah);
    if (g > k.y + 0.02 && b.teil === null && raum.g.steil(k.x, k.z) > 0.42) return false;
    if (b.y > k.y + 1e-4) {
      if (nah.length && raum.decke(k.x, k.z, k.y, r, h, null, nah) < b.y + h) return false;
      k.y = b.y;
    } else if (k.vy <= 0 && k.y - b.y < STUFE) k.y = b.y;
  }
  return !nah.length || raum.frei(k.x, k.y, k.z, r - 0.02, h, st, nah);
}

function gehen(k, raum, nah, dt, h, r) {
  const n = Math.max(1, Math.ceil((Math.hypot(k.vx, k.vz) * dt) / 0.2));
  for (let i = 0; i < n; i++) {
    const { x, y, z } = k, dx = (k.vx * dt) / n, dz = (k.vz * dt) / n;
    const versuch = (a, b) => { k.x = x; k.y = y; k.z = z; return teilschritt(k, raum, nah, a, b, h, r); };
    if (versuch(dx, dz)) continue;
    const quer = Math.abs(dx) > Math.abs(dz);
    if (quer ? versuch(dx, 0) : versuch(0, dz)) { if (quer) k.vz = 0; else k.vx = 0; continue; }
    if (quer ? versuch(0, dz) : versuch(dx, 0)) { if (quer) k.vx = 0; else k.vz = 0; continue; }
    k.x = x;
    k.y = y;
    k.z = z;
    k.vx *= 0.4;
    k.vz *= 0.4;
    break;
  }
}

function kante(k, raum, s, c, nah) {
  const x = k.x + s * 0.72, z = k.z + c * 0.72, y = raum.boden(x, z, k.y + 1.6, 0.12, 0, nah).y, h = y - k.y;
  if (h < 0.62 || h > 1.6) return 0;
  if (raum.decke(k.x, k.z, k.y, RADIUS, HOEHE, null, nah) < y + HOEHE + 0.1) return 0;
  if (!raum.frei(x, y, z, 0.28, HOEHE, 0.3) || raum.quer(k.x, k.z, x, z, y, HOEHE, 0.15)) return 0;
  return y;
}

function klettern(k, raum, t, s, c, dt) {
  if (t & 2 || k.klett - k.y > 3) { k.klett = 0; return false; }
  const b = raum.decke(k.x, k.z, k.y, RADIUS, HOEHE) - HOEHE, y = Math.min(k.klett + 0.08, b, k.y + 5.4 * dt), fest = y <= k.y + 0.001 && k.y < k.klett;
  k.vx = k.vz = k.vy = 0;
  k.y = Math.max(k.y, y);
  k.boden = k.sprint = k.zielt = false;
  k.fall = 0;
  if (fest) k.klett = 0;
  else if (k.y >= k.klett) { k.klett = 0; k.vx = s * 4.6; k.vz = c * 4.6; k.vy = 1.6; }
  return true;
}

function gefaelle(k, raum, rx, rz, nah) {
  const h = (q) => { const y = raum.boden(k.x + rx * q, k.z + rz * q, k.y, 0.05, 0.6, nah).y; return Math.abs(y - k.y) > 0.6 ? k.y : y; };
  const a = (h(-0.35) - h(0.35)) / 0.7;
  return a / Math.hypot(1, a);
}

function rutschen(k, raum, wx, wz, dt, nah) {
  let v = Math.hypot(k.vx, k.vz);
  let rx = k.vx / (v || 1), rz = k.vz / (v || 1);
  if (wx || wz) {
    const w = Math.atan2(rx, rz), z = Math.atan2(wx, wz);
    let d = z - w;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    if (Math.abs(d) < 2.2) { const n = w + Math.max(-1.9 * dt, Math.min(1.9 * dt, d)); rx = Math.sin(n); rz = Math.cos(n); }
  }
  if (k.boden) v += (gefaelle(k, raum, rx, rz, nah) * 17 - 2.4 - Math.max(0, v - 9) * 1.1) * dt;
  v = Math.min(TEMPO.rutschmax, v);
  k.vx = rx * v;
  k.vz = rz * v;
  k.rutsch += dt;
  if (v < TEMPO.rutschmin) k.rutsch = 0;
}

export function schritt(k, e, raum, dt = DT) {
  k.gier = e.gier;
  k.neig = e.neig;
  const t = e.t;
  let vx = ((t & 8 ? 1 : 0) - (t & 4 ? 1 : 0)), vz = ((t & 1 ? 1 : 0) - (t & 2 ? 1 : 0));
  const l = Math.hypot(vx, vz);
  if (l > 0) { vx /= l; vz /= l; }
  const s = Math.sin(k.gier), c = Math.cos(k.gier), qs = e.quer ? Math.sin(k.gier - e.quer) : s, qc = e.quer ? Math.cos(k.gier - e.quer) : c;
  const wx = qs * vz - qc * vx, wz = qc * vz + qs * vx;
  const sprungneu = !!(t & 16) && !k.sprungalt;
  k.sprungalt = !!(t & 16);
  if (k.modus === 'luft') return luft(k, wx, wz, vz, sprungneu, raum, dt);
  if (k.klett && klettern(k, raum, t, s, c, dt)) return 0;

  const weit = 1.3 + Math.hypot(k.vx, k.vz) * dt;
  const nah = raum.nahe(k.x - weit, k.z - weit, k.x + weit, k.z + weit, NAH);
  const eng = nah.length > 0 && !befreien(k, raum, nah), r = eng ? 0.12 : RADIUS;
  if (t & 1 && t & 16 && !k.boden && k.vy < 4.5 && k.vy > -26 && !k.wasser) {
    const y = kante(k, raum, s, c, nah);
    if (y) { k.klett = y; k.duck = false; k.rutsch = 0; return 0; }
  }

  k.zielt = !!(t & 256);
  const will = !!(t & 32), lief = k.sprint;
  let v = Math.hypot(k.vx, k.vz);
  if (will && !k.rutsch && !k.rutschalt && k.boden && !k.wasser && v > 4.4) {
    k.rutsch = dt;
    const n = Math.max(v, Math.min(TEMPO.rutschan, v + (lief ? 1.3 : 0.7)));
    k.vx *= n / v;
    k.vz *= n / v;
  }
  if (!will || k.wasser) k.rutsch = 0;
  if (k.boden) k.rutschalt = will;
  if (will) k.duck = true;
  else if (k.duck && (!nah.length || (raum.decke(k.x, k.z, k.y, RADIUS, HOEHE, null, nah) > k.y + HOEHE && raum.frei(k.x, k.y, k.z, r - 0.02, HOEHE, STUFE, nah)))) k.duck = false;

  if (k.leer && (k.kraft >= 40 || (!(t & 64) && k.kraft >= 12))) k.leer = false;
  k.sprint = !!(t & 64) && vz > 0.3 && !k.duck && !k.zielt && !(t & 128) && !k.wasser && !k.leer;
  if (raum.kraftfrei) k.kraft = KRAFT.voll;
  else if (k.sprint) {
    k.kraft = Math.max(0, k.kraft - KRAFT.sprint * dt);
    k.ruhe = KRAFT.warten;
    if (!k.kraft) { k.leer = true; k.sprint = false; }
  } else if ((k.ruhe = Math.max(0, k.ruhe - dt)) <= 0) k.kraft = Math.min(KRAFT.voll, k.kraft + KRAFT.fuellen * dt);

  if (k.rutsch > 0) rutschen(k, raum, wx, wz, dt, nah);
  else {
    const seite = vz > 0.3 ? 1 : vz < -0.3 ? 0.88 : 0.95;
    const tempo = (k.wasser ? TEMPO.wasser : k.duck ? TEMPO.ducken : k.zielt ? TEMPO.zielen : k.sprint ? TEMPO.sprint : TEMPO.lauf) * seite;
    const schwung = !k.boden && v > tempo && k.vx * wx + k.vz * wz > v * 0.3;
    const q = 1 - Math.exp(-(k.boden ? 13 : schwung ? 0.25 : 3.2) * dt);
    k.vx += (wx * tempo - k.vx) * q;
    k.vz += (wz * tempo - k.vz) * q;
  }
  v = Math.hypot(k.vx, k.vz);
  if (sprungneu && k.boden && !eng) {
    k.vy = SPRUNG * (k.rutsch > 0 ? 1.05 + 0.2 * Math.max(0, Math.min(1, (v - 6) / 5)) : k.sprint ? 1.2 : 1);
    k.boden = false;
    k.rutsch = 0;
    k.rutschalt = false;
  }

  const h = koerperhoehe(k), warBoden = k.boden;
  if (k.vx || k.vz || raum.wagen?.size) gehen(k, raum, nah, dt, h, r);
  k.vy -= FALL * dt;
  if (k.vy < -42) k.vy = -42;
  let ny = k.y + k.vy * dt;
  if (k.vy > 0 && nah.length) {
    const d = raum.decke(k.x, k.z, k.y, r, h, null, nah);
    if (ny + h > d) { ny = Math.max(k.y, d - h); k.vy = 0; }
  }
  let b = raum.boden(k.x, k.z, Math.max(k.y, ny), 0.3, warBoden ? 0.6 : LUFTSTUFE, nah);
  if (nah.length && b.y > k.y + 0.02 && raum.decke(k.x, k.z, k.y, r, h, null, nah) < b.y + h) b = raum.boden(k.x, k.z, k.y, 0.3, 0.02, nah);
  let auf = 0;
  if (ny <= b.y || (k.boden && k.vy <= 0 && k.y - b.y < 0.55)) {
    if (!k.boden) auf = -k.vy;
    ny = b.y;
    k.vy = 0;
    k.boden = true;
  } else k.boden = false;
  k.wasser = ny < -1.05 && b.y < -1.05;
  if (k.wasser || ny < -1.1) {
    if (b.y < -1.1 && raum.g.hoehe(k.x, k.z) !== -1000) {
      ny = Math.max(ny, -1.1);
      k.vy = Math.max(k.vy, 0);
      k.boden = true;
      k.wasser = true;
    }
  }
  k.y = ny;
  const g = 505;
  k.x = Math.max(-g, Math.min(g, k.x));
  k.z = Math.max(-g, Math.min(g, k.z));
  k.fall = auf;
  return auf;
}

function luft(k, wx, wz, vor, sprungneu, raum, dt) {
  const grund = Math.max(raum.g.hoehe(k.x, k.z), 0);
  const ueber = k.y - grund;
  if (!k.gleiter && (ueber < 62 || (sprungneu && ueber < 260))) k.gleiter = true;
  else if (k.gleiter && sprungneu && ueber > 70) k.gleiter = false;
  const steil = Math.max(0, -k.neig);
  const waag = k.gleiter ? 15 : 13 + steil * 8;
  const sink = k.gleiter ? 6.5 + steil * 2.5 : 24 + steil * 16;
  const q = 1 - Math.exp(-2.2 * dt);
  k.vx += (wx * waag - k.vx) * q;
  k.vz += (wz * waag - k.vz) * q;
  k.vy += (-sink - k.vy) * q;
  const weit = 0.8 + Math.hypot(k.vx, k.vz) * dt, nah = raum.nahe(k.x - weit, k.z - weit, k.x + weit, k.z + weit, NAH);
  const n = nah.length ? Math.max(1, Math.ceil((Math.hypot(k.vx, k.vz) * dt) / 0.2)) : 1;
  for (let i = 0; i < n; i++) {
    const { x, z } = k;
    k.x = Math.max(-505, Math.min(505, x + (k.vx * dt) / n));
    k.z = Math.max(-505, Math.min(505, z + (k.vz * dt) / n));
    if (!nah.length) continue;
    raum.schieben(k, RADIUS, HOEHE, 0.1, nah);
    if (!raum.frei(k.x, k.y, k.z, RADIUS - 0.02, HOEHE, 0.1, nah) && raum.frei(x, k.y, z, RADIUS - 0.02, HOEHE, 0.1, nah)) { k.x = x; k.z = z; k.vx = k.vz = 0; break; }
  }
  const y = k.y + k.vy * dt;
  const b = raum.boden(k.x, k.z, k.y, 0.3, 0.2, nah);
  const wasser = b.y < -1.1 && raum.g.hoehe(k.x, k.z) !== -1000 ? -1.1 : b.y;
  if (y <= wasser) {
    k.y = wasser;
    k.vy = 0;
    k.modus = 'fuss';
    k.gleiter = false;
    k.boden = true;
    k.fall = 0;
    return -1;
  }
  k.y = y;
  k.boden = false;
  return 0;
}

export function blick(gier, neig) {
  const c = Math.cos(neig);
  return [Math.sin(gier) * c, Math.sin(neig), Math.cos(gier) * c];
}

export function auge(k) {
  return [k.x, k.y + koerperhoehe(k) - 0.22, k.z];
}

export function kameraOrt(k, zielt, raum) {
  const r = blick(k.gier, k.neig), s = Math.sin(k.gier), c = Math.cos(k.gier);
  const weit = zielt ? 1.25 : 2.15, seite = zielt ? 0.42 : 0.47, hoch = koerperhoehe(k) - 0.05;
  const o = [k.x, k.y + hoch, k.z];
  const z = [o[0] - c * seite - r[0] * weit, o[1] + 0.12 - r[1] * weit, o[2] + s * seite - r[2] * weit];
  const d = [z[0] - o[0], z[1] - o[1], z[2] - o[2]], l = Math.hypot(d[0], d[1], d[2]);
  const t = raum ? Math.max(0.25, Math.min(l, raum.strahl(o, [d[0] / l, d[1] / l, d[2] / l], l + 0.25, false).t - 0.25)) : l;
  return [o[0] + (d[0] / l) * t, o[1] + (d[1] / l) * t, o[2] + (d[2] / l) * t];
}
