const { sin, cos, PI, abs, max, min } = Math;
export const F = {
  hx: 0, hy: 1, hz: 2, hrx: 3, hry: 4, hrz: 5, bx: 6, by: 7, bz: 8, kx: 9, ky: 10, kz: 11, rx: 12, ry: 13, rz: 14, lx: 15, ly: 16, lz: 17,
  prx: 18, pry: 19, prz: 20, plx: 21, ply: 22, plz: 23, flx: 24, fly: 25, flz: 26, flp: 27, flw: 28, frx: 29, fry: 30, frz: 31, frp: 32, frw: 33, wx: 34, wy: 35, wz: 36, griff: 37, spin: 38, salto: 39,
};
export const LAENGE = 40;
const KNOECHEL = 0.095;

export const GANG = {
  normal: { arm: 1, wiegen: 1, lehnen: 1, feder: 1, breit: 0, kopf: 0, tief: 0 },
  felix: { arm: 0.72, wiegen: 1.55, lehnen: 0.7, feder: 1.45, breit: 0.012, kopf: 0.09, tief: 0.012 },
  schwer: { arm: 0.8, wiegen: 1.7, lehnen: 0.8, feder: 0.8, breit: 0.03, kopf: 0, tief: 0.02 },
  steif: { arm: 0.55, wiegen: 0.35, lehnen: 0.4, feder: 0.6, breit: 0, kopf: 0, tief: 0 },
};
const GANGART = { ritter: 'schwer', goldritter: 'schwer', sonnenklinge: 'schwer', rostbart: 'schwer', knochenwacht: 'steif', eisenregent: 'schwer', lavakrieger: 'schwer', eiskrieger: 'schwer', sturmjarl: 'schwer', roboter: 'steif', astronaut: 'schwer', astronaut_jj: 'schwer', knochenmann: 'steif', kristallwacht: 'schwer', smaragddrache: 'schwer', sturmkaiser: 'schwer' };
export const gangVon = (outfit) => GANG[outfit?.startsWith('felix') ? 'felix' : GANGART[outfit] || 'normal'];

export function grund(p, t = 0, g = GANG.normal) {
  p.fill(0);
  const a = sin(t * 1.7), b = sin(t * 0.83);
  p[1] = -0.012 + a * 0.005 - g.tief;
  p[0] = b * 0.012 * g.wiegen;
  p[4] = 0.05; p[5] = b * 0.02 * g.wiegen;
  p[6] = 0.02 + a * 0.012; p[7] = -0.04; p[8] = -b * 0.015 * g.wiegen;
  p[9] = 0.02 - a * 0.01; p[10] = sin(t * 0.41) * 0.18; p[11] = g.kopf * b;
  p[12] = -0.27; p[13] = -0.235 + a * 0.004; p[14] = 0.05;
  p[15] = 0.27; p[16] = -0.235 + a * 0.004; p[17] = 0.06;
  p[18] = -0.35; p[19] = -0.2; p[20] = -1; p[21] = 0.35; p[22] = -0.2; p[23] = -1;
  p[24] = 0.115 + g.breit; p[25] = KNOECHEL; p[26] = 0.01; p[28] = 0.16;
  p[29] = -0.115 - g.breit; p[30] = KNOECHEL; p[31] = -0.03; p[33] = -0.22;
  p[34] = 1.15;
  return p;
}

function fuss(p, o, ph, s, tempo, dx, dz, lauf, breite, heben) {
  const T = (0.92 + tempo * 0.27), D = min(0.92, (tempo / T) * s);
  let w, h = 0, n;
  if (ph < s) {
    const u = ph / s;
    w = 0.5 - u;
    n = u < 0.18 ? -0.32 * (1 - u / 0.18) * (0.4 + lauf * 0.3) : u > 0.62 ? ((u - 0.62) / 0.38) * (0.62 + lauf * 0.3) : 0;
    h = max(0, n) * 0.115;
  } else {
    const u = (ph - s) / (1 - s), e = u * u * (3 - 2 * u);
    w = -0.5 + e;
    h = sin(PI * Math.pow(u, 0.72)) * (0.085 + lauf * 0.24) * heben + (1 - u) * 0.07;
    n = u < 0.55 ? (0.62 + lauf * 0.75) * cos(u * 2.4) : -0.32 * ((u - 0.55) / 0.45) * (0.4 + lauf * 0.3);
  }
  p[o] = breite + dx * w * D;
  p[o + 1] = KNOECHEL + h;
  p[o + 2] = dz * w * D + (lauf > 0.5 ? 0.03 : 0);
  p[o + 3] = n * (dz < -0.3 ? -0.6 : 1);
  p[o + 4] = dx * 0.35 * (dz < 0 ? -1 : 1) + (breite > 0 ? 0.08 : -0.08);
}

export function gehen(p, phase, vx, vz, t, g = GANG.normal, geduckt = false) {
  const v = Math.hypot(vx, vz);
  grund(p, t, g);
  if (geduckt) { hocke(p, t); }
  if (v < 0.25) return p;
  const lauf = min(1, max(0, (v - 2.2) / 4.2)) * (geduckt ? 0.25 : 1), dx = vx / v, dz = vz / v, s = 0.6 - lauf * 0.24, w = phase * 2 * PI;
  const spur = (0.085 - lauf * 0.03 + g.breit) * (1 + abs(dx) * 0.5) + (geduckt ? 0.05 : 0);
  fuss(p, 24, phase % 1, s, v, dx, dz, lauf, spur, geduckt ? 0.6 : 1);
  fuss(p, 29, (phase + 0.5) % 1, s, v, dx, dz, lauf, -spur, geduckt ? 0.6 : 1);
  const duck = geduckt ? -0.27 : 0;
  p[1] = duck - 0.035 - lauf * 0.055 - g.tief + (lauf > 0.35 ? cos(w * 2 - 1.1) : -cos(w * 2 + 0.5)) * (0.014 + lauf * 0.034) * g.feder;
  p[0] = sin(w + 0.6) * 0.028 * g.wiegen * (1 - lauf * 0.5);
  p[2] = geduckt ? -0.04 : 0;
  const seit = Math.atan2(dx * (dz < -0.1 ? -1 : 1), abs(dz) + 0.35) * 0.62;
  p[3] = lauf * 0.12 * dz * g.lehnen + (geduckt ? 0.25 : 0);
  p[4] = seit + cos(w) * (0.09 + lauf * 0.11) * dz;
  p[5] = sin(w + 0.4) * 0.05 * g.wiegen;
  p[6] = (0.05 + lauf * 0.24 * g.lehnen) * dz + (geduckt ? 0.45 : 0);
  p[7] = -cos(w) * (0.10 + lauf * 0.16) * g.wiegen * dz + seit * 0.25;
  p[8] = -sin(w + 0.4) * 0.035 * g.wiegen - dx * lauf * 0.1;
  p[9] = 0.02 - (geduckt ? 0.1 : 0) + cos(w * 2) * g.kopf * 0.4;
  p[10] = 0; p[11] = sin(w) * g.kopf * 0.6;
  const sch = cos(w) * (0.17 + lauf * 0.17) * g.arm * dz, beug = 0.02 + lauf * 0.235;
  p[12] = -0.255 + lauf * 0.03 + max(0, sch) * lauf * 0.24; p[13] = -0.235 + beug * 0.75 + max(0, sch) * (0.12 + lauf * 0.55); p[14] = 0.05 + sch + lauf * 0.06;
  p[15] = 0.255 - lauf * 0.03 - max(0, -sch) * lauf * 0.24; p[16] = -0.235 + beug * 0.75 + max(0, -sch) * (0.12 + lauf * 0.55); p[17] = 0.05 - sch + lauf * 0.06;
  p[19] = p[22] = -0.45;
  return p;
}

export const schrittfrequenz = (v) => (v < 0.25 ? 0 : 0.92 + v * 0.27);

function hocke(p, t) {
  p[1] = -0.36; p[2] = -0.06; p[3] = 0.25; p[6] = 0.42 + sin(t * 1.7) * 0.012; p[9] = -0.05;
  p[24] = 0.15; p[26] = 0.2; p[28] = 0.25; p[29] = -0.15; p[31] = -0.24; p[32] = 0.75; p[30] = 0.155; p[33] = -0.1;
}

export function waffe(p, art, zielt, neig, t, rueck = 0, laden = 0) {
  const lang = art !== 'pistole', rohr = art === 'raketenwerfer';
  const dreh = zielt ? (lang ? -0.62 : -0.2) : lang ? -0.5 : -0.25;
  p[7] = p[7] * 0.3 + dreh;
  p[6] = p[6] * 0.55 - neig * 0.42;
  p[8] *= 0.4;
  p[9] = -neig * 0.85; p[10] = zielt ? -0.05 : 0; p[11] = zielt && lang ? -0.14 : 0;
  p[35] = 0; p[36] = 0; p[37] = 1;
  if (zielt) {
    p[34] = -neig;
    if (rohr) { p[12] = -0.13; p[13] = 0.27; p[14] = 0.14; } else if (lang) { p[12] = 0.035; p[13] = 0.235; p[14] = 0.25; } else { p[12] = 0.09; p[13] = 0.25; p[14] = 0.42; }
  } else {
    p[34] = -neig * 0.9 + (lang ? 0.32 : 0.2); p[35] = lang ? 0.42 : 0.1;
    if (rohr) { p[12] = -0.15; p[13] = 0.22; p[14] = 0.14; } else if (lang) { p[12] = -0.13; p[13] = 0.03; p[14] = 0.24; } else { p[12] = -0.02; p[13] = 0.10; p[14] = 0.36; }
  }
  p[14] -= rueck * 0.09; p[13] += rueck * 0.018; p[34] -= rueck * 0.14;
  p[18] = -0.55; p[19] = -0.9; p[20] = -0.25; p[21] = 0.45; p[22] = -1; p[23] = -0.05;
  if (laden) {
    const s = sin(laden * PI), q = sin(laden * PI * 4);
    p[34] -= 0.4 * s; p[36] += 0.35 * s; p[37] = 1 - s;
    p[15] = 0.03 + 0.05 * q; p[16] = -0.03 - 0.13 * s * max(0, -q); p[17] = 0.28;
    p[9] += 0.25 * s;
  }
  return p;
}

export function hacke(p, neig, u) {
  p[37] = 0.0;
  if (u >= 1 || u < 0) {
    p[12] = -0.24; p[13] = -0.12; p[14] = 0.16; p[34] = 0.9; p[35] = 0.15; p[36] = 0.25;
    p[18] = -0.6; p[19] = -0.7; p[20] = -0.9;
    return p;
  }
  const h = u < 0.32 ? u / 0.32 : 1 - min(1, (u - 0.32) / 0.2), e = h * h * (3 - 2 * h), n = u > 0.52 ? min(1, (u - 0.52) / 0.48) : 0, r = n * n * (3 - 2 * n);
  const mix = (hoch, tief, ruhe) => (u < 0.52 ? tief + (hoch - tief) * e : tief + (ruhe - tief) * r);
  p[12] = mix(-0.2, 0.04, -0.24); p[13] = mix(0.5, -0.04, -0.12) - neig * -0.12; p[14] = mix(-0.02, 0.46, 0.16);
  p[34] = mix(-0.75, 1.75, 0.9) - neig * 0.5; p[35] = mix(-0.2, 0.45, 0.15); p[36] = mix(-0.2, 0.25, 0.25);
  p[6] += mix(-0.14, 0.34, 0) - neig * 0.35; p[7] += mix(-0.55, 0.5, 0);
  p[9] = -neig * 0.8;
  p[15] = mix(0.1, 0.2, 0.27); p[16] = mix(0.28, -0.05, -0.2); p[17] = mix(0.2, 0.2, 0.08);
  p[18] = -1; p[19] = -0.3; p[20] = -0.6;
  return p;
}

export function trinken(p, u) {
  const s = min(1, u * 5, (1 - u) * 5 + 0.2);
  p[12] = -0.13 * (1 - s) + -0.03 * s; p[13] = -0.05 + 0.3 * s; p[14] = 0.2 + 0.06 * s;
  p[34] = 0.2 - 1.2 * s; p[9] = -0.32 * s; p[15] = 0.16; p[16] = -0.02; p[17] = 0.24;
  p[18] = -0.9; p[19] = -0.6; p[20] = 0;
  return p;
}

export function luft(p, vy, t) {
  const auf = max(-1, min(1, vy / 6));
  p[1] = 0.02; p[3] = 0.08; p[6] = 0.12 - auf * 0.1; p[9] = auf < 0 ? 0.18 : -0.08;
  p[24] = 0.11; p[25] = 0.30 + auf * 0.1; p[26] = 0.16; p[27] = 0.4; p[29] = -0.11; p[30] = 0.22 - auf * 0.08; p[31] = -0.2; p[32] = 0.85;
  p[12] = -0.38; p[13] = 0.02 - auf * 0.1; p[14] = 0.12; p[15] = 0.38; p[16] = 0.02 - auf * 0.1; p[17] = 0.12;
  return p;
}

export function rutschen(p, t, zielt, waffe) {
  const w = sin(t * 23) * 0.006;
  p[0] = 0; p[1] = -0.69 + w; p[2] = -0.14; p[3] = -0.42; p[4] = 0.16; p[5] = 0.07;
  p[24] = 0.1; p[25] = 0.11 + w; p[26] = 0.74; p[27] = -0.75; p[28] = 0.12;
  p[29] = -0.17; p[30] = KNOECHEL; p[31] = 0.24; p[32] = 0; p[33] = -0.3;
  if (zielt) { p[6] = p[6] * 0.6 - 0.12; return p; }
  p[6] = -0.42; p[7] = -0.22; p[8] = 0.12; p[9] = 0.02; p[10] = 0;
  p[15] = 0.36; p[16] = -0.44; p[17] = -0.22; p[21] = 0.6; p[22] = 0; p[23] = -1; p[37] = 0;
  if (waffe) { p[12] = -0.2; p[13] = -0.02; p[14] = 0.3; p[34] = 0.05; p[35] = 0.12; } else { p[12] = -0.34; p[13] = 0.02; p[14] = 0.22; }
  return p;
}

export function sturz(p, t) {
  p[39] = 1.25; p[6] = -0.28; p[9] = -0.5; p[1] = 0;
  const w = sin(t * 9) * 0.02;
  p[12] = -0.5; p[13] = 0.24 + w; p[14] = 0.05; p[15] = 0.5; p[16] = 0.24 - w; p[17] = 0.05;
  p[18] = -0.2; p[19] = -1; p[20] = -0.4; p[21] = 0.2; p[22] = -1; p[23] = -0.4;
  p[24] = 0.24; p[25] = 0.25 + w; p[26] = -0.34; p[27] = 1.0; p[29] = -0.24; p[30] = 0.25 - w; p[31] = -0.34; p[32] = 1.0;
  return p;
}

export function haengen(p, t, vx, vz) {
  p[39] = min(0.4, vz * 0.02); p[8] = vx * 0.015;
  p[12] = -0.24; p[13] = 0.72; p[14] = 0.03; p[15] = 0.24; p[16] = 0.72; p[17] = 0.03;
  p[18] = -1; p[19] = -0.2; p[20] = 0.3; p[21] = 1; p[22] = -0.2; p[23] = 0.3;
  const w = sin(t * 2.2) * 0.04;
  p[1] = 0.02; p[24] = 0.10; p[25] = 0.15; p[26] = -0.12 + w; p[27] = 0.7; p[29] = -0.10; p[30] = 0.12; p[31] = -0.16 - w; p[32] = 0.7; p[9] = 0.12;
  return p;
}

const SITZ = { auto: [0.32, 0.55, 0.30, 0.24], buggy: [0.36, 0.55, 0.30, 0.24], sportwagen: [0.30, 0.55, 0.30, 0.24], gelaende: [0.36, 0.5, 0.3, 0.30], monstertruck: [0.36, 0.5, 0.3, 0.30], quad: [0.46, 0.10, 0.52, 0.30], dirtbike: [0.50, 0.02, 0.50, 0.30], hover: [0.30, 0.55, 0.32, 0.26] };
export function sitzen(p, art, platz, lenk, t) {
  const [hoch, fz, hz, fb] = SITZ[art] || SITZ.gelaende, offen = art === 'quad' || art === 'dirtbike';
  p[1] = hoch - 0.96; p[2] = -0.05;
  p[6] = offen ? 0.38 : -0.08; p[9] = offen ? -0.25 : 0.05; p[8] = lenk * (offen ? -0.12 : -0.04);
  const b = offen ? 0.30 : 0.13;
  p[24] = b; p[29] = -b; p[25] = p[30] = offen ? 0.06 : 0.13; p[26] = p[31] = fz + (offen ? 0.02 : 0.05); p[27] = p[32] = offen ? 0 : -0.5;
  if (platz === 0) {
    const r = offen ? 0.30 : 0.16;
    p[12] = -r; p[15] = r; p[13] = 0.03 + (offen ? 0 : lenk * 0.1); p[16] = 0.03 - (offen ? 0 : lenk * 0.1); p[14] = hz + 0.1 + (offen ? lenk * 0.1 : 0); p[17] = hz + 0.1 - (offen ? lenk * 0.1 : 0);
  } else { p[12] = -0.18; p[15] = 0.18; p[13] = p[16] = -0.12; p[14] = p[17] = 0.3; }
  p[18] = -0.9; p[19] = -0.8; p[20] = -0.2; p[21] = 0.9; p[22] = -0.8; p[23] = -0.2;
  return p;
}

export function schwimmen(p, t, v) {
  const w = t * 5;
  p[39] = min(0.9, v * 0.35); p[1] = -0.05; p[9] = -min(0.8, v * 0.3);
  p[12] = -0.22 + sin(w) * 0.1; p[13] = 0.2 + cos(w) * 0.2; p[14] = 0.35 + sin(w) * 0.2; p[15] = 0.22 - sin(w + 3) * 0.1; p[16] = 0.2 + cos(w + PI) * 0.2; p[17] = 0.35 + sin(w + PI) * 0.2;
  p[24] = 0.09; p[25] = 0.12; p[26] = sin(w * 1.6) * 0.18; p[27] = 0.8; p[29] = -0.09; p[30] = 0.12; p[31] = -sin(w * 1.6) * 0.18; p[32] = 0.8;
  return p;
}

const hand = (p, r, l) => { p[12] = r[0]; p[13] = r[1]; p[14] = r[2]; p[15] = l[0]; p[16] = l[1]; p[17] = l[2]; };
const fuesse = (p, l, r) => { p[24] = l[0]; p[25] = KNOECHEL + l[1]; p[26] = l[2]; p[27] = l[3] || 0; p[29] = r[0]; p[30] = KNOECHEL + r[1]; p[31] = r[2]; p[32] = r[3] || 0; };
const hub = (x) => max(0, x);
const seitlich = (p) => { p[18] = -1; p[19] = -0.5; p[20] = -0.3; p[21] = 1; p[22] = -0.5; p[23] = -0.3; };

export const EMOTES = {
  emote_winken(p, t) {
    seitlich(p); const w = sin(t * 9);
    hand(p, [-0.34 + w * 0.09, 0.58, 0.1], [0.27, -0.23, 0.06]); p[8] = 0.06; p[11] = -0.12; p[10] = 0; p[0] = 0.02; p[5] = -0.05;
  },
  emote_jubel(p, t) {
    seitlich(p); const s = abs(sin(t * 5.2));
    p[1] = -0.06 + s * 0.14; hand(p, [-0.24, 0.52 + s * 0.12, 0.06], [0.24, 0.52 + s * 0.12, 0.06]);
    const h = hub(s * 0.14 - 0.05); fuesse(p, [0.13, h, 0, h * 6], [-0.13, h, 0, h * 6]); p[9] = -0.25; p[6] = -0.06;
  },
  emote_schritttanz(p, t) {
    seitlich(p); const b = t * 4.1, s = sin(b), c = cos(b * 2);
    p[0] = s * 0.09; p[1] = -0.05 - c * 0.03; p[4] = s * 0.35; p[5] = s * 0.09; p[7] = -s * 0.35; p[8] = -s * 0.1;
    hand(p, [-0.28 + s * 0.12, -0.02 + hub(s) * 0.25, 0.26], [0.28 + s * 0.12, -0.02 + hub(-s) * 0.25, 0.26]);
    fuesse(p, [0.12 + s * 0.1, hub(s) * 0.1, 0.02, hub(s) * 0.3], [-0.12 + s * 0.1, hub(-s) * 0.1, 0.02, hub(-s) * 0.3]); p[11] = s * 0.12; p[10] = -s * 0.2;
  },
  emote_wellentanz(p, t) {
    seitlich(p); const w = t * 4.4;
    p[0] = sin(w / 2) * 0.07; p[1] = -0.05 + sin(w) * 0.03; p[8] = sin(w / 2) * 0.14; p[5] = -sin(w / 2) * 0.1; p[4] = sin(w / 2) * 0.2;
    hand(p, [-0.5, 0.18 + sin(w) * 0.17, 0.08], [0.5, 0.18 + sin(w + PI) * 0.17, 0.08]); p[19] = -1 + sin(w + 0.8) * 0.9; p[22] = -1 + sin(w + PI + 0.8) * 0.9; p[11] = sin(w / 2) * 0.16;
    fuesse(p, [0.14, hub(sin(w / 2)) * 0.03, 0, hub(sin(w / 2)) * 0.5], [-0.14, hub(-sin(w / 2)) * 0.03, 0, hub(-sin(w / 2)) * 0.5]);
  },
  emote_roboter(p, t) {
    const n = Math.floor(t * 2.4), e = min(1, (t * 2.4 - n) * 4), A = [[-0.3, 0.14, 0.26, 0.3, -0.2, 0.16, 0.5, -0.3], [-0.3, -0.2, 0.16, 0.3, 0.14, 0.26, -0.5, 0.3], [-0.42, 0.2, 0.05, 0.42, 0.2, 0.05, 0, 0.5], [-0.2, 0.3, 0.3, 0.42, -0.05, 0.05, 0.3, 0]];
    const a = A[(n + 3) % 4], b = A[n % 4], m = a.map((x, i) => x + (b[i] - x) * e);
    seitlich(p); hand(p, m.slice(0, 3), m.slice(3, 6)); p[7] = m[6]; p[10] = m[7]; p[1] = -0.03 - (n % 2) * 0.035 * e; p[4] = m[6] * -0.3; p[6] = 0.05;
  },
  emote_drehsprung(p, t) {
    const T = 1.7, u = (t % T) / T, a = max(0, min(1, (u - 0.25) / 0.45));
    seitlich(p); const h = sin(a * PI) * 0.55; p[1] = u < 0.25 ? -sin((u / 0.25) * PI) * 0.22 : h; p[38] = a * a * (3 - 2 * a) * PI * 2;
    const o = a > 0 && a < 1 ? 1 : 0; hand(p, [-0.2 - 0.15 * (1 - o), 0.02 + 0.2 * o, 0.18], [0.2 + 0.15 * (1 - o), 0.02 + 0.2 * o, 0.18]);
    fuesse(p, [0.1, h * 1.02, o * 0.05, o * 0.6], [-0.1, h * 1.02 + o * 0.1, -o * 0.1, o * 0.9]); if (u > 0.7) p[1] = -sin(((u - 0.7) / 0.3) * PI) * 0.12;
  },
  emote_lachen(p, t) {
    seitlich(p); const s = sin(t * 17) * 0.02; p[6] = 0.3 + sin(t * 1.4) * 0.22 + s; p[9] = -0.1 + sin(t * 1.4) * -0.35 + s * 2; p[1] = -0.05 + s * 0.4;
    hand(p, [-0.06, -0.16, 0.2], [0.09, -0.1, 0.2]); p[8] = sin(t * 0.7) * 0.06;
  },
  emote_siegerpose(p, t) {
    seitlich(p); const e = min(1, t * 2.4), a = sin(t * 1.8) * 0.01;
    hand(p, [-0.2, 0.05 + 0.62 * e + a, 0.06], [0.23, -0.17, 0.02]); p[21] = 1; p[22] = 0; p[23] = -0.1; p[9] = -0.24 * e; p[6] = -0.1 * e; p[7] = 0.2 * e; p[0] = 0.04; p[5] = -0.06;
    fuesse(p, [0.2, 0, 0.04], [-0.17, 0, -0.03]);
  },
  emote_luftgitarre(p, t) {
    seitlich(p); const s = sin(t * 15), b = sin(t * 5);
    hand(p, [-0.12, -0.12 + s * 0.06, 0.24], [0.42, 0.14 + sin(t * 2.3) * 0.05, 0.22]); p[1] = -0.12 + abs(b) * 0.04; p[6] = 0.12 + b * 0.09; p[9] = 0.15 + b * 0.22; p[7] = -0.25; p[4] = -0.15;
    fuesse(p, [0.24, hub(sin(t * 2.5)) * 0.06, 0.16, hub(sin(t * 2.5)) * -0.4], [-0.22, 0, -0.14, 0.2]);
  },
  emote_schlagzeug(p, t) {
    seitlich(p); const a = abs(sin(t * 8)), b = abs(cos(t * 8)), q = sin(t * 2) * 0.12;
    p[1] = -0.34; p[2] = -0.1; hand(p, [-0.17 + q, -0.04 + a * 0.2, 0.34], [0.17 + q, -0.04 + b * 0.2, 0.34]); p[6] = 0.16; p[9] = 0.08 + a * 0.18; p[7] = q * 1.6;
    fuesse(p, [0.22, hub(sin(t * 8)) * 0.03, 0.22, -hub(sin(t * 8)) * 0.3], [-0.22, 0, 0.22]);
  },
  emote_huhn(p, t) {
    const s = sin(t * 9), k = sin(t * 4.5); p[18] = -1; p[19] = 0.4 + s * 0.6; p[20] = -0.5; p[21] = 1; p[22] = 0.4 + s * 0.6; p[23] = -0.5;
    hand(p, [-0.15, 0.03, 0.08], [0.15, 0.03, 0.08]); p[1] = -0.22 + abs(k) * 0.05; p[6] = 0.35; p[2] = -0.08; p[9] = -0.25 + hub(s) * 0.25; p[4] = k * 0.3;
    fuesse(p, [0.14, hub(k) * 0.12, 0.04], [-0.14, hub(-k) * 0.12, 0.04]);
  },
  emote_gruppe(p, t) {
    seitlich(p); const b = t * 4, s = sin(b); p[38] = -t * 0.9; p[1] = -0.04 + abs(s) * 0.05;
    hand(p, [-0.52, 0.2 + s * 0.05, 0.02], [0.52, 0.2 + s * 0.05, 0.02]); fuesse(p, [0.12, hub(s) * 0.16, hub(s) * 0.26, -hub(s) * 0.4], [-0.12, hub(-s) * 0.16, hub(-s) * 0.26, -hub(-s) * 0.4]); p[8] = s * 0.08; p[6] = -0.05;
  },
  emote_felix(p, t) {
    seitlich(p); const b = t * 3.7, s = sin(b), c = cos(b), n = (t % 6.8) / 6.8;
    p[0] = s * 0.07; p[1] = -0.055 + abs(c) * 0.045; p[4] = s * 0.42; p[5] = c * 0.09; p[7] = -s * 0.5; p[8] = -c * 0.09; p[9] = 0.06 + abs(s) * 0.12; p[11] = s * 0.2; p[10] = -s * 0.25;
    hand(p, [-0.18 - hub(s) * 0.26, 0.06 + hub(s) * 0.42, 0.26 - hub(s) * 0.12], [0.18 + hub(-s) * 0.26, 0.06 + hub(-s) * 0.42, 0.26 - hub(-s) * 0.12]);
    fuesse(p, [0.12 + hub(s) * 0.08, hub(c) * 0.07, s * 0.1, hub(c) * 0.5], [-0.12 - hub(-s) * 0.08, hub(-c) * 0.07, -s * 0.1, hub(-c) * 0.5]);
    if (n > 0.72) { const q = (n - 0.72) / 0.28, e = q * q * (3 - 2 * q); p[38] = e * PI * 2; p[1] -= sin(q * PI) * 0.06; }
  },
  emote_blitztanz(p, t) {
    seitlich(p); const b = t * 5.2, n = Math.floor(b / PI) % 4, s = sin(b), a = abs(s), z = n < 2 ? 1 : -1;
    p[0] = s * 0.06; p[1] = -0.07 + a * 0.05; p[4] = s * 0.30; p[5] = -s * 0.10; p[7] = -s * 0.30 + z * 0.12; p[8] = z * 0.10; p[11] = z * 0.14; p[10] = -z * 0.28; p[9] = -0.05 + a * 0.08;
    const hoch = [0.40, 0.62 - a * 0.10, 0.10], tief = [0.14 + a * 0.06, -0.20 + a * 0.05, 0.24];
    if (z > 0) hand(p, [-hoch[0], hoch[1], hoch[2]], tief); else hand(p, [-tief[0], tief[1], tief[2]], hoch);
    fuesse(p, [0.15 + hub(s) * 0.07, hub(s) * 0.09, 0.03, hub(s) * 0.5], [-0.15 - hub(-s) * 0.07, hub(-s) * 0.09, 0.03, hub(-s) * 0.5]);
  },
  emote_pirouette(p, t) {
    seitlich(p); const T = 3.4, u = (t % T) / T, e = u < 0.16 ? u / 0.16 : u > 0.86 ? (1 - u) / 0.14 : 1, q = e * e * (3 - 2 * e), d = max(0, min(1, (u - 0.10) / 0.76));
    p[38] = (d * d * (3 - 2 * d)) * PI * 8; p[1] = -0.10 * (1 - q) + 0.035 * q; p[9] = -0.10 * q; p[6] = -0.03;
    hand(p, [-0.42 + 0.30 * q, -0.05 + 0.70 * q, 0.16 - 0.10 * q], [0.42 - 0.30 * q, -0.05 + 0.70 * q, 0.16 - 0.10 * q]);
    fuesse(p, [0.10 * (1 - q) + 0.015 * q, 0.045 * q, 0, 0.75 * q], [-0.12 - 0.07 * q, 0.36 * q, 0.02 + 0.05 * q, 0.7 * q]); p[33] = -0.22 - 0.9 * q;
  },
  emote_gleitschritt(p, t) {
    seitlich(p); const b = t * 0.95, w = b % 1, k = Math.floor(b) % 2 ? -1 : 1, e = w * w * (3 - 2 * w), v = (Math.floor(t / 6.4) % 2) * PI, dr = min(1, (t % 6.4) / 0.5);
    p[38] = v + (dr < 1 && t > 1 ? (1 - dr * dr * (3 - 2 * dr)) * -PI : 0);
    const gleit = [0.20 - 0.40 * e, 0, 0], stand = [-0.20 + 0.40 * e, 0.0, 0.62 * sin(PI * min(1, w * 1.15)) + 0.12];
    if (k > 0) fuesse(p, [0.10, 0, gleit[0]], [-0.10, stand[2] * 0.10, stand[0], stand[2]]); else fuesse(p, [0.10, stand[2] * 0.10, stand[0], stand[2]], [-0.10, 0, gleit[0]]);
    p[1] = -0.075 + sin(w * PI) * 0.012; p[2] = 0.02; p[6] = 0.12; p[0] = k * 0.02; p[5] = k * 0.03; p[7] = k * 0.16 * (1 - 2 * e); p[9] = 0.10 + sin(b * PI * 2) * 0.07; p[8] = -k * 0.04;
    hand(p, [-0.26, -0.16 + 0.10 * hub(k * (1 - 2 * e)), 0.10 + 0.16 * k * (1 - 2 * e)], [0.26, -0.16 + 0.10 * hub(-k * (1 - 2 * e)), 0.10 - 0.16 * k * (1 - 2 * e)]);
  },
  emote_schattenboxen(p, t) {
    seitlich(p); const b = t * 2.6, n = Math.floor(b) % 6, w = b % 1, st = w < 0.34 ? sin((w / 0.34) * PI) : 0, f = abs(sin(t * 8.2)) * 0.028, art = [0, 1, 0, 2, 1, 3][n];
    const l = [0.13, 0.16, 0.24], r = [-0.13, 0.14, 0.20];
    if (art === 0) { l[0] -= 0.11 * st; l[1] += 0.10 * st; l[2] += 0.36 * st; p[7] = -0.30 * st; }
    if (art === 1) { r[0] += 0.13 * st; r[1] += 0.12 * st; r[2] += 0.40 * st; p[7] = 0.55 * st; p[4] = 0.20 * st; }
    if (art === 2) { l[0] -= 0.16 * st; l[1] += 0.18 * st; l[2] += 0.20 * st; p[7] = -0.75 * st; p[8] = -0.10 * st; }
    if (art === 3) { r[1] += 0.30 * st; r[2] += 0.16 * st; p[7] = 0.35 * st; p[1] = 0.03 * st; }
    hand(p, r, l); p[7] -= 0.28; p[1] += -0.10 + f; p[6] = 0.14; p[9] = 0.02; p[0] = sin(t * 2.6) * 0.035; p[8] += sin(t * 2.6) * 0.06; p[4] -= 0.18;
    fuesse(p, [0.15, f, 0.17, 0.12 + f * 4], [-0.15, f, -0.15, 0.42 + f * 4]);
  },
  emote_kreisel(p, t) {
    seitlich(p); const T = 5.6, u = (t % T) / T, e = max(0, min(1, u < 0.5 ? (u - 0.06) / 0.12 : (0.94 - u) / 0.12)), q = e * e * (3 - 2 * e), d = max(0, min(1, (u - 0.12) / 0.76));
    p[38] = d * PI * 14; p[39] = -1.42 * q; p[1] = -0.10 * (1 - q) - 0.76 * q; p[6] = 0.55 * q; p[9] = 0.35 * q;
    const g = sin(t * 7) * 0.05 * q;
    hand(p, [-0.24 + 0.08 * q, -0.05 + 0.14 * q, 0.10 + 0.22 * q], [0.24 - 0.08 * q, -0.05 + 0.14 * q, 0.10 + 0.22 * q]);
    fuesse(p, [0.12 + 0.10 * q, 0.34 * q + g, 0.30 * q, 0.4 * q], [-0.12 - 0.10 * q, 0.34 * q - g, 0.30 * q, 0.4 * q]);
  },
  emote_schwebesitz(p, t) {
    seitlich(p); const e = min(1, t / 1.1), q = e * e * (3 - 2 * e), w = sin(t * 1.6) * 0.045 * q;
    p[1] = -0.05 * (1 - q) + (-0.22 + w) * q; p[6] = -0.03 * q; p[9] = -0.06 * q + sin(t * 0.8) * 0.03; p[38] = q * sin(t * 0.35) * 0.35;
    hand(p, [-0.27 - 0.05 * q, -0.23 - 0.02 * q, 0.05 + 0.20 * q], [0.27 + 0.05 * q, -0.23 - 0.02 * q, 0.06 + 0.20 * q]);
    fuesse(p, [0.115 - 0.25 * q, (0.52 + w) * q, 0.24 * q, 0.5 * q], [-0.115 + 0.25 * q, (0.49 + w) * q, 0.30 * q, 0.5 * q]); p[28] = 0.16 + 1.1 * q; p[33] = -0.22 - 1.1 * q;
  },
  sieg_sturmruf(p, t) {
    const T = 3.6, u = (t % T) / T, a = u < 0.22 ? u / 0.22 : 1, k = a * a * (3 - 2 * a), h = max(0, min(1, (u - 0.30) / 0.14)), q = h * h * (3 - 2 * h), z = u > 0.88 ? (u - 0.88) / 0.12 : 0, o = q * (1 - z), b = sin(t * 24) * 0.006 * o;
    seitlich(p); const tief = k * (1 - q);
    p[1] = -0.34 * tief + (0.17 + sin(t * 3) * 0.02) * o; p[6] = 0.55 * tief - 0.16 * o; p[9] = 0.35 * tief - 0.34 * o; p[3] = 0.15 * tief;
    hand(p, [-0.27 + 0.18 * tief - 0.17 * o, -0.23 - 0.05 * tief + 0.78 * o + b, 0.05 + 0.26 * tief], [0.27 - 0.02 * tief + 0.17 * o, -0.23 + 0.02 * tief + 0.78 * o - b, 0.06 + 0.10 * tief]);
    fuesse(p, [0.14 + 0.03 * tief, (0.17 + sin(t * 3) * 0.02) * o, 0.10 * tief, 0.55 * o], [-0.14 - 0.03 * tief, (0.17 + sin(t * 3) * 0.02) * o + 0.02 * o, -0.16 * tief - 0.08 * o, 0.5 * tief + 0.75 * o]);
  },
  sieg_faust(p, t) { EMOTES.emote_siegerpose(p, t); p[13] += abs(sin(t * 4)) * -0.12 * (t % 3 < 1.6 ? 1 : 0); },
  sieg_verbeugung(p, t) { const u = min(1, max(0, sin(t * 1.3))); seitlich(p); p[6] = u * 0.95; p[3] = u * 0.35; p[2] = -u * 0.12; p[9] = u * 0.5; hand(p, [-0.05 - 0.22 * (1 - u), -0.02 - 0.2 * (1 - u), 0.2 * u + 0.05], [0.3 + u * 0.2, -0.2 + u * 0.3, -u * 0.1]); fuesse(p, [0.1, 0, u * 0.16], [-0.1, 0, -u * 0.1, u * 0.2]); },
  sieg_salto(p, t) {
    const T = 2.2, u = (t % T) / T, a = max(0, min(1, (u - 0.22) / 0.42)); seitlich(p); const h = sin(a * PI) * 0.95, o = sin(a * PI);
    p[1] = u < 0.22 ? -sin((u / 0.22) * PI) * 0.26 : h; p[39] = -a * PI * 2; if (u > 0.64) { p[1] = -sin(min(1, (u - 0.64) / 0.2) * PI) * 0.16; hand(p, [-0.24, 0.5, 0.05], [0.24, 0.5, 0.05]); } else hand(p, [-0.2, 0.3 - o * 0.4, 0.2], [0.2, 0.3 - o * 0.4, 0.2]);
    fuesse(p, [0.1, h + o * 0.35, o * 0.22], [-0.1, h + o * 0.35, o * 0.22]);
  },
  sieg_krone(p, t) { const e = min(1, t / 1.2), q = e * e * (3 - 2 * e); seitlich(p); hand(p, [-0.13, -0.05 + 0.62 * q, 0.22 - 0.16 * q], [0.13, -0.05 + 0.62 * q, 0.22 - 0.16 * q]); p[6] = -0.06; p[9] = -0.2 + 0.1 * sin(t * 2); fuesse(p, [0.16, 0, 0.02], [-0.16, 0, -0.02]); },
  sieg_tanz(p, t) { EMOTES.emote_schritttanz(p, t * 1.15); p[13] += 0.3; p[16] += 0.3; },
};
