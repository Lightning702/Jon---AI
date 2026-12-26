import { wagenMeiden } from './fahrzeuge.js';

export const TASTE = { vor: 1, zurueck: 2, links: 4, rechts: 8, sprung: 16, ducken: 32, sprint: 64, feuer: 128, zielen: 256, nachladen: 512, nutzen: 1024 };
export const DT = 1 / 30;
export const RADIUS = 0.36;
export const HOEHE = 1.8;
export const GEDUCKT = 1.25;
const TEMPO = { gehen: 5.0, sprint: 7.8, ducken: 2.7, zielen: 3.3, wasser: 3.2, rutsch: 9.6 };

export const koerperhoehe = (k) => (k.duck ? GEDUCKT : HOEHE);

export function neuerKoerper(x = 0, y = 0, z = 0) {
  return { x, y, z, vx: 0, vy: 0, vz: 0, gier: 0, neig: 0, boden: true, duck: false, sprint: false, zielt: false, wasser: false, modus: 'fuss', fall: 0, sprungalt: false, gleiter: false, rutsch: 0, klett: 0 };
}

export function schritt(k, e, raum, dt = DT) {
  k.gier = e.gier;
  k.neig = e.neig;
  const t = e.t;
  let vx = ((t & 8 ? 1 : 0) - (t & 4 ? 1 : 0)), vz = ((t & 1 ? 1 : 0) - (t & 2 ? 1 : 0));
  const l = Math.hypot(vx, vz);
  if (l > 0) { vx /= l; vz /= l; }
  const s = Math.sin(k.gier), c = Math.cos(k.gier);
  let wx = s * vz - c * vx, wz = c * vz + s * vx;
  const sprungneu = !!(t & 16) && !k.sprungalt;
  k.sprungalt = !!(t & 16);
  if (k.modus === 'luft') return luft(k, wx, wz, vz, sprungneu, raum, dt);

  if (k.klett) {
    if (t & 2 || k.klett - k.y > 3) k.klett = 0;
    else {
      const b = raum.decke(k.x, k.z, k.y, 0.2, HOEHE) - HOEHE, y = Math.min(k.klett + 0.08, b, k.y + 5.4 * dt);
      const fest = y <= k.y + 0.001 && k.y < k.klett;
      k.vx = k.vz = 0;
      k.y = Math.max(k.y, y);
      k.vy = 0;
      k.boden = false;
      k.sprint = k.zielt = false;
      if (fest) k.klett = 0;
      else if (k.y >= k.klett) { k.klett = 0; k.vx = s * 4.6; k.vz = c * 4.6; k.vy = 1.6; }
      k.fall = 0;
      return 0;
    }
  }
  if (t & 1 && t & 16 && !k.boden && k.vy < 4.5 && !k.wasser) {
    const px = k.x + s * 0.72, pz = k.z + c * 0.72, b = raum.boden(px, pz, k.y + 1.6, 0.12, 0), h = b.y - k.y;
    if (h > 0.62 && h < 1.6 && raum.decke(px, pz, b.y + 0.05, 0.25, HOEHE) >= b.y + HOEHE && raum.decke(k.x, k.z, k.y, 0.2, HOEHE) > b.y + 1.0) { k.klett = b.y; k.duck = false; return 0; }
  }
  k.zielt = !!(t & 256);
  const will = !!(t & 32);
  if (will) k.duck = true;
  else if (k.duck && raum.decke(k.x, k.z, k.y, RADIUS, HOEHE) > k.y + HOEHE) k.duck = false;
  const schnell = Math.hypot(k.vx, k.vz);
  if (will && !k.rutschalt && k.boden && schnell > 5.4) k.rutsch = 0.95;
  k.rutschalt = will;
  if (!will || !k.boden || sprungneu) k.rutsch = 0; else k.rutsch = Math.max(0, k.rutsch - dt);
  k.sprint = !!(t & 64) && vz > 0.3 && !k.duck && !k.zielt;
  if (k.rutsch > 0 && schnell > 0.5) { wx = k.vx / schnell; wz = k.vz / schnell; }
  const tempo = k.rutsch > 0 ? TEMPO.ducken + (TEMPO.rutsch - TEMPO.ducken) * Math.min(1, k.rutsch * 1.6) : k.wasser ? TEMPO.wasser : k.duck ? TEMPO.ducken : k.zielt ? TEMPO.zielen : k.sprint ? TEMPO.sprint : TEMPO.gehen;
  const griff = k.boden ? 14 : 3.2;
  const q = 1 - Math.exp(-griff * dt);
  k.vx += (wx * tempo - k.vx) * q;
  k.vz += (wz * tempo - k.vz) * q;
  if (sprungneu && k.boden) {
    k.vy = 7.0;
    k.boden = false;
  }
  const n = Math.max(1, Math.ceil(Math.hypot(k.vx, k.vz) * dt / 0.25));
  const h = koerperhoehe(k);
  for (let i = 0; i < n; i++) {
    const ax = k.x, az = k.z;
    k.x += (k.vx * dt) / n;
    k.z += (k.vz * dt) / n;
    if (raum.wagen) wagenMeiden(k, raum.wagen.values());
    raum.schieben(k, RADIUS, h);
    const steil = k.boden && raum.g.hoehe(k.x, k.z) > k.y + 0.02;
    const b = raum.boden(k.x, k.z, k.y);
    if (b.y > k.y + 0.6 || (steil && raum.g.steil(k.x, k.z) > 0.42 && raum.g.hoehe(k.x, k.z) > k.y && b.teil === null)) {
      if (b.y > k.y + 0.6 + 1.5) { k.x = ax; k.z = az; } else { k.x = ax; k.z = az; }
      k.vx *= 0.5;
      k.vz *= 0.5;
      break;
    }
  }
  k.vy -= 19 * dt;
  if (k.vy < -42) k.vy = -42;
  let ny = k.y + k.vy * dt;
  if (k.vy > 0) {
    const d = raum.decke(k.x, k.z, k.y, RADIUS, h);
    if (ny + h > d) { ny = Math.max(k.y, d - h); k.vy = 0; }
  }
  const b = raum.boden(k.x, k.z, Math.max(k.y, ny), 0.3, k.boden ? 0.6 : 0.25);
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
  k.x += k.vx * dt;
  k.z += k.vz * dt;
  k.x = Math.max(-505, Math.min(505, k.x));
  k.z = Math.max(-505, Math.min(505, k.z));
  raum.schieben(k, RADIUS, HOEHE, 0.1);
  const y = k.y + k.vy * dt;
  const b = raum.boden(k.x, k.z, k.y, 0.3, 0.2);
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
