import { zufall, rauschen } from './zufall.js';
import { TEILNR, drehen } from './teile.js';
import { trainingBauen, trainingshoehe } from './training.js';

export const HALB = 512;
export const ZELLE = 4;
export const N = (HALB * 2) / ZELLE + 1;
export const LOCH = -1000;

export const ORTE = [
  { id: 'kronstadt', name: 'Kronstadt', x: 0, z: 0, r: 84, y: 6, beute: 1.25, grund: 'stadt' },
  { id: 'lindenhain', name: 'Lindenhain', x: -220, z: 72, r: 72, y: 6, beute: 1.0, grund: 'wiese' },
  { id: 'fluesterwald', name: 'Flüsterwald', x: -190, z: -190, r: 92, y: null, beute: 0.8, grund: 'wald' },
  { id: 'stahlwerk', name: 'Stahlwerk Nord', x: 130, z: -280, r: 74, y: 6, beute: 1.2, grund: 'beton' },
  { id: 'muschelbucht', name: 'Muschelbucht', x: 320, z: 210, r: 70, y: 3, beute: 0.9, grund: 'sand' },
  { id: 'sturmspitze', name: 'Sturmspitze', x: -60, z: -350, r: 90, y: null, beute: 0.9, grund: 'berg' },
  { id: 'goldacker', name: 'Goldacker', x: 60, z: 260, r: 80, y: 6, beute: 0.9, grund: 'acker' },
  { id: 'tanke', name: 'Tanke 7', x: 180, z: 60, r: 34, y: 6, beute: 0.9, grund: 'beton' },
  { id: 'spiegelsee', name: 'Spiegelsee', x: -130, z: 230, r: 62, y: null, beute: 0.8, grund: 'ufer' },
  { id: 'altwerk', name: 'Altwerk', x: 300, z: -80, r: 62, y: 6, beute: 1.15, grund: 'beton' },
  { id: 'anlage', name: 'Anlage Null', x: -100, z: -76, r: 24, y: 6, beute: 1.8, grund: 'wald', geheim: true },
];
export const ANLAGE = { x0: -120, z0: -96, x1: -80, z1: -56, tief: -6, oben: 6 };

const glatt = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export const ARENA = { r: 44, y: 6 };
export const ARENAORT = [{ id: 'arena', name: 'Kronenarena', x: 0, z: 0, r: 60, y: 6, beute: 1.2, grund: 'arena' }];

export class Gelaende {
  constructor(saat, art = 'insel') {
    this.saat = saat;
    this.art = art;
    this.h = new Float32Array(N * N);
    if (art === 'arena') return this.arena(rauschen(saat + 1), rauschen(saat + 2));
    if (art === 'training') return this.training(rauschen(saat + 1), rauschen(saat + 2));
    const r1 = rauschen(saat + 1), r2 = rauschen(saat + 2), r3 = rauschen(saat + 3);
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const x = i * ZELLE - HALB, z = j * ZELLE - HALB;
        const w = Math.atan2(z, x), d = Math.hypot(x, z);
        const kueste = 420 + 46 * (r2(Math.cos(w) * 2.2 + 5, Math.sin(w) * 2.2 + 5) - 0.5) * 2;
        const land = 1 - glatt(kueste - 46, kueste + 30, d);
        let y = 5.5 + (r1(x / 130 + 9, z / 130 + 4) - 0.42) * 22 + (r3(x / 34, z / 34, 3) - 0.5) * 2.4;
        const bd = Math.hypot(x + 60, z + 350);
        const gr = 1 - Math.abs(r2(x / 70 + 3, z / 70, 4) - 0.5) * 2;
        y += (1 - glatt(10, 125, bd)) * (34 + 26 * gr);
        const sd = Math.hypot((x + 130) * 1.0, (z - 230) * 1.15) + (r3(x / 26, z / 26, 2) - 0.5) * 14;
        y = y * glatt(34, 74, sd) + -5.5 * (1 - glatt(34, 58, sd)) + 1.2 * (glatt(34, 58, sd) - glatt(34, 74, sd));
        y = Math.max(y, 2.2 - 8 * (1 - glatt(34, 60, sd)));
        for (const o of ORTE) {
          if (o.y === null) continue;
          const e = Math.hypot(x - o.x, z - o.z);
          const k = 1 - glatt(o.r * 0.9, o.r * 0.9 + 34, e);
          y += (o.y - y) * k;
        }
        this.h[j * N + i] = -9 + (y + 9) * land;
      }
    }
  }

  arena(r1, r2) {
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = i * ZELLE - HALB, z = j * ZELLE - HALB, d = Math.hypot(x, z), w = Math.atan2(z, x);
      const rand = 150 + 26 * (r2(Math.cos(w) * 2.4 + 5, Math.sin(w) * 2.4 + 5) - 0.5) * 2;
      const huegel = 6 + glatt(62, 96, d) * (r1(x / 46 + 9, z / 46 + 4) * 26 - 3);
      const land = 1 - glatt(rand - 34, rand + 16, d);
      const fern = glatt(300, 360, d) * (1 - glatt(400, 470, d)) * Math.max(0, r2(x / 80 + 3, z / 80, 4) - 0.36) * 190;
      this.h[j * N + i] = Math.max(-9 + (huegel + 9) * land, -9 + fern);
    }
  }

  training(r1, r2) {
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) this.h[j * N + i] = trainingshoehe(i * ZELLE - HALB, j * ZELLE - HALB, r1, r2);
  }

  loch(x, z) {
    return this.art === 'insel' && x > ANLAGE.x0 && x < ANLAGE.x1 && z > ANLAGE.z0 && z < ANLAGE.z1;
  }

  roh(x, z) {
    const u = Math.min(N - 1.001, Math.max(0, (x + HALB) / ZELLE)), v = Math.min(N - 1.001, Math.max(0, (z + HALB) / ZELLE));
    const i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * N + i, h = this.h;
    return a + b <= 1 ? h[o] + (h[o + 1] - h[o]) * a + (h[o + N] - h[o]) * b : h[o + N + 1] + (h[o + N] - h[o + N + 1]) * (1 - a) + (h[o + 1] - h[o + N + 1]) * (1 - b);
  }

  hoehe(x, z) {
    return this.loch(x, z) ? LOCH : this.roh(x, z);
  }

  normale(x, z) {
    const e = 1.5, a = this.roh(x - e, z) - this.roh(x + e, z), b = this.roh(x, z - e) - this.roh(x, z + e), l = Math.hypot(a, 2 * e, b);
    return [a / l, (2 * e) / l, b / l];
  }

  steil(x, z) {
    return 1 - this.normale(x, z)[1];
  }
}

export function arenaBauen(saat) {
  const g = new Gelaende(saat, 'arena'), z = zufall(saat * 31 + 7), teile = [], y = ARENA.y;
  const setze = (name, x, yy, zz, d = 0) => teile.push({ t: TEILNR[name], x, y: yy, z: zz, d: ((d % 4) + 4) % 4 });
  const H = 44;
  for (let i = -H + 2; i < H; i += 4) for (const s of [0, 1, 2]) {
    const n = s === 1 ? 'fenster_putz' : 'wand_ziegel';
    const tor = Math.abs(i) < 3 && s < 1;
    setze(tor ? 'tor_blech' : n, i, y + s * 3, H, 0); setze(tor ? 'tor_blech' : n, i, y + s * 3, -H, 2);
    setze(n, H, y + s * 3, i, 1); setze(n, -H, y + s * 3, i, 3);
  }
  for (let i = -H + 2; i < H; i += 4) for (const q of [-1, 1]) {
    setze('boden_beton', i, y + 9.02, q * (H + 2)); setze('boden_beton', q * (H + 2), y + 9.02, i);
    setze('bruestung', i, y + 9, q * (H + 0.2), q > 0 ? 2 : 0); setze('bruestung', q * (H + 0.2), y + 9, i, q > 0 ? 3 : 1);
  }
  for (const i of [-1, 1]) for (const q of [-1, 1]) {
    setze('schornstein', i * (H + 3.4), y, q * (H + 3.4));
    setze('container', i * 24, y, q * 12, 0); setze('container', i * 12, y, q * 26, 1);
    setze('kiste', i * 24 + 2.2, y, q * 12 + 2, 0); setze('kiste', i * 12, y, q * 26 + 2.2, 1);
    setze('laterne', i * 40, y, q * 40, i > 0 ? 1 : 3);
    setze('laterne', i * 40, y, q * 14, i > 0 ? 1 : 3);
  }
  for (const [a, b, d] of [[-10, 2, 0], [10, -2, 2], [-2, -10, 1], [2, 10, 3]]) setze('treppe', a, y, b, d);
  for (const [a, b] of [[-10, -2], [10, 2], [2, -10], [-2, 10]]) { setze('boden_holz', a, y + 3.02, b); setze('wand_holz', a, y, b, 0); }
  setze('brunnen_krone', 0, y, 0);
  for (let i = 0; i < 260; i++) {
    const w = z() * 6.283, d = z.von(64, 138), x = Math.cos(w) * d, zz = Math.sin(w) * d, h = g.roh(x, zz);
    if (h < 2 || g.steil(x, zz) > 0.3) continue;
    setze(z.gewicht([['baum_ahorn', 4], ['baum_herbst', 3], ['baum_eiche', 4], ['baum_tanne', 4], ['fels_gross', 1.4], ['busch_rund', 3], ['busch_beere', 2]]), x, h - 0.05, zz, z.ganz(4));
  }
  const strassen = [[[0, -H - 24], [0, -H - 2]], [[0, H + 2], [0, H + 24]]];
  return { saat, art: 'arena', g, teile, truhen: [], funde: [], munition: [], plaetze: [], strassen, orte: ARENAORT, aufStrasse: () => false, start: [[0, y, -33, 0], [0, y, 33, Math.PI]] };
}

export function weltBauen(saat, art = 'insel') {
  if (art === 'arena') return arenaBauen(saat);
  const g = new Gelaende(saat, art);
  const z = zufall(saat * 31 + 7);
  const teile = [], truhen = [], funde = [], plaetze = [], strassen = [];
  const belegt = [];
  const setze = (name, x, y, zz, d = 0, w) => {
    const t = { t: TEILNR[name], x, y, z: zz, d: ((d % 4) + 4) % 4 };
    if (w !== undefined) t.w = w;
    teile.push(t);
    return t;
  };
  const frei = (x, zz, r) => {
    for (const b of belegt) if (x + r > b[0] && x - r < b[2] && zz + r > b[1] && zz - r < b[3]) return false;
    return true;
  };
  const sperre = (x0, z0, x1, z1) => belegt.push([x0, z0, x1, z1]);
  sperre(ANLAGE.x0 - 3, ANLAGE.z0 - 3, ANLAGE.x1 + 3, ANLAGE.z1 + 3);

  const moebel = (art, cx, y, cz, d) => {
    const [ox, oz] = drehen(0, -1.45, d);
    if (art === 'sitz') { setze('sofa', cx + ox, y, cz + oz, d); setze('tisch', cx, y, cz, d); } else if (art === 'essen') {
      setze('tisch', cx, y, cz, d);
      setze('stuhl', cx, y, cz + 0.85, 2);
      setze('stuhl', cx, y, cz - 0.85, 0);
    } else if (art === 'bett') { setze('bett', cx + ox * 0.55, y, cz + oz * 0.55, d); } else if (art === 'kueche') { setze('kueche', cx + ox, y, cz + oz, d); } else if (art === 'regal') { setze('regal', cx + ox * 1.1, y, cz + oz * 1.1, d); } else if (art === 'lager') {
      setze('kiste', cx - 0.8, y, cz + oz, d);
      setze('fass', cx + 0.7, y, cz + oz, d);
    }
  };

  const haus = (x0, z0, b, t, y, { art = 'putz', stock = 1, dach = 'rot', boden = 'holz', wohnen = true, laden = false, seite = 0, tor = false, truhe = 0.75, leer = false } = {}) => {
    sperre(x0 - 1.5, z0 - 1.5, x0 + b * 4 + 1.5, z0 + t * 4 + 1.5);
    const erstes = teile.length, ton = Math.abs(Math.round(x0 * 7.3 + z0 * 13.7));
    const tx = z.ganz(b), tz = Math.min(1, t - 1);
    for (let s = 0; s < stock; s++) {
      const yy = y + s * 3;
      const treppe = s < stock - 1, sx = s % 2 ? 0 : b - 1;
      for (let i = 0; i < b; i++) {
        for (let j = 0; j < t; j++) {
          const cx = x0 + i * 4 + 2, cz = z0 + j * 4 + 2;
          const ueberTreppe = s > 0 && i === (s % 2 ? b - 1 : 0) && j === tz;
          if (!ueberTreppe) setze(s ? 'boden_holz' : 'boden_' + boden, cx, yy + 0.02, cz, z.ganz(2));
          const aufTreppe = treppe && i === sx && j === tz;
          if (aufTreppe) setze('treppe', cx, yy, cz, 0);
          else if (!ueberTreppe && !(treppe && i === sx && j === tz + 1) && !(s === 0 && i === tx && (seite === 0 ? j === t - 1 : j === 0))) {
            const ecke = z();
            if (leer && (seite ? j === 0 : j === t - 1)) continue;
            if (wohnen && ecke < 0.62) moebel(z.aus(s ? ['bett', 'regal', 'bett', 'sitz'] : ['sitz', 'essen', 'kueche', 'regal']), cx, yy, cz, j === 0 ? 0 : j === t - 1 ? 2 : i === 0 ? 1 : 3);
            else if (!wohnen && ecke < 0.4) moebel(z.aus(['lager', 'regal']), cx, yy, cz, j === 0 ? 0 : 2);
            if (z() < 0.42) funde.push([cx + z.von(-0.9, 0.9), yy + 0.05, cz + z.von(-0.4, 0.4)]);
          }
        }
      }
      const kante = (cx, cz, d, i, vorn) => {
        const auf = s === 0 && vorn && i === tx;
        const name = auf ? (tor ? 'tor_blech' : 'tuer_' + art) : laden && s === 0 && vorn ? 'schaufenster' : z() < (wohnen || laden ? 0.6 : 0.3) ? 'fenster_' + art : 'wand_' + art;
        setze(name, cx, yy, cz, d);
      };
      for (let i = 0; i < b; i++) {
        kante(x0 + i * 4 + 2, z0 + t * 4, 0, i, seite === 0);
        kante(x0 + i * 4 + 2, z0, 2, i, seite === 2);
      }
      for (let j = 0; j < t; j++) {
        kante(x0, z0 + j * 4 + 2, 3, j, false);
        kante(x0 + b * 4, z0 + j * 4 + 2, 1, j, false);
      }
    }
    const oy = y + stock * 3;
    if (z() < truhe) {
      const s = stock - 1;
      truhen.push({ x: x0 + (stock > 1 ? 2 + (s % 2 ? 0 : (b - 1) * 4) : (b - 1) * 4 + 2) + 0.2, y: y + s * 3 + 0.03, z: z0 + 1.0, d: 0, edel: false });
    }
    if (dach === 'flach') {
      for (let i = 0; i < b; i++) for (let j = 0; j < t; j++) setze('boden_beton', x0 + i * 4 + 2, oy + 0.02, z0 + j * 4 + 2);
      for (let i = 0; i < b; i++) { setze('bruestung', x0 + i * 4 + 2, oy, z0 + t * 4 - 0.18, 0); setze('bruestung', x0 + i * 4 + 2, oy, z0 + 0.18, 2); }
      for (let j = 0; j < t; j++) { setze('bruestung', x0 + 0.18, oy, z0 + j * 4 + 2, 3); setze('bruestung', x0 + b * 4 - 0.18, oy, z0 + j * 4 + 2, 1); }
      if (z() < 0.5) truhen.push({ x: x0 + b * 2, y: oy + 0.05, z: z0 + 2, d: 0, edel: false });
    } else {
      const m = Math.floor(t / 2);
      for (let i = 0; i < b; i++) {
        for (let j = 0; j < t; j++) {
          const vorn = j >= t - m, hinten = j < m;
          const st = vorn ? t - 1 - j : hinten ? j : m;
          const cx = x0 + i * 4 + 2, cz = z0 + j * 4 + 2;
          if (vorn) setze('dach_' + dach, cx, oy + st * 3, cz, 0);
          else if (hinten) setze('dach_' + dach, cx, oy + st * 3, cz, 2);
          else setze('boden_holz', cx, oy + m * 3 + 0.02, cz, 0);
        }
      }
      for (const [gx, d] of [[x0 + 0.02, 3], [x0 + b * 4 - 0.02, 1]]) {
        for (let j = 0; j < t; j++) {
          const vorn = j >= t - m, hinten = j < m, st = vorn ? t - 1 - j : hinten ? j : m;
          for (let q = 0; q < st; q++) setze('wand_' + art, gx, oy + q * 3, z0 + j * 4 + 2, d);
          if (vorn || hinten) teile.push({ t: TEILNR['giebel_' + art], x: gx, y: oy + st * 3, z: z0 + j * 4 + 2, d: vorn ? 1 : 3 });
        }
      }
    }
    for (let i = erstes; i < teile.length; i++) teile[i].ton = ton;
  };

  if (art === 'training') return trainingBauen({ g, saat, z, teile, setze, haus });

  const ort = Object.fromEntries(ORTE.map((o) => [o.id, o]));
  const streu = (name, o, anzahl, r0, r1, abst, extra) => {
    for (let i = 0, v = 0; i < anzahl && v < anzahl * 8; v++) {
      const w = z() * Math.PI * 2, r = Math.sqrt(z.von(r0 * r0, r1 * r1)), x = o.x + Math.cos(w) * r, zz = o.z + Math.sin(w) * r;
      if (!frei(x, zz, abst)) continue;
      const y = g.hoehe(x, zz);
      if (y < 0.8) continue;
      setze(typeof name === 'string' ? name : z.aus(name), x, y - 0.03, zz, z.ganz(4));
      if (extra) sperre(x - abst, zz - abst, x + abst, zz + abst);
      i++;
    }
  };

  {
    const o = ort.kronstadt;
    sperre(-8, -8, 8, 8);
    setze('brunnen_krone', 0, o.y, 0);
    for (const x of [-10, 10]) strassen.push([[x, -76], [x, 76]]);
    for (const zz of [-10, 10]) strassen.push([[-76, zz], [76, zz]]);
    for (const x of [-46, 46]) strassen.push([[x, -60], [x, 60]]);
    sperre(-76, -14, 76, -6.5); sperre(-76, 6.5, 76, 14); sperre(-14, -76, -6.5, 76); sperre(6.5, -76, 14, 76); sperre(-49, -60, -43, 60); sperre(43, -60, 49, 60);
    const arten = [['putz', 'rot'], ['ziegel', 'flach'], ['putz', 'blau'], ['ziegel', 'rot'], ['putz', 'flach']];
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        let k = 0;
        for (const [px, pz, b, t] of [[16, 16, 3, 2], [32, 16, 2, 3], [16, 28, 3, 3], [30, 34, 3, 2], [16, 46, 2, 2], [30, 48, 3, 3], [52, 18, 3, 3], [52, 36, 3, 2]]) {
          const [art, dach] = arten[(k + (sx > 0 ? 1 : 0) + (sz > 0 ? 2 : 0)) % 5];
          const x0 = sx > 0 ? px : -px - b * 4, z0 = sz > 0 ? pz : -pz - t * 4;
          haus(x0, z0, b, t, o.y, { art, dach: t % 2 && dach !== 'flach' ? 'flach' : dach, stock: k < 3 ? 2 + z.ganz(2) : 1 + z.ganz(2), laden: k < 3 && z() < 0.7, seite: sz > 0 ? 2 : 0, boden: k < 3 ? 'fliese' : 'holz' });
          k++;
        }
      }
    }
    for (let i = -3; i <= 3; i++) for (const s of [-1, 1]) if (i) { setze('laterne', i * 20, o.y, s * 14.6, s > 0 ? 2 : 0); setze('laterne', s * 14.6, o.y, i * 20, s > 0 ? 3 : 1); }
    for (const [x, zz, d] of [[-5, -5.5, 0], [5, -5.5, 0], [-5, 5.5, 2], [5, 5.5, 2]]) setze('bank', x, o.y, zz, d);
    streu(['muelltonne', 'hydrant', 'kiste'], o, 26, 14, 74, 0.8, true);
    streu(['baum_ahorn', 'baum_herbst'], o, 24, 20, 82, 2.4, true);
  }
  {
    const o = ort.lindenhain;
    strassen.push([[-284, 72], [-156, 72]], [[-220, 10], [-220, 134]]);
    sperre(-284, 68, -156, 76); sperre(-224, 10, -216, 134);
    let k = 0;
    for (const zz of [44, 82, 108, 22]) for (const x of [-276, -252, -208, -184]) {
      if (Math.hypot(x + 5 - o.x, zz + 4 - o.z) > 66) continue;
      const vorn = zz < 72;
      haus(x, zz, 2 + (k % 2), 2, o.y, { art: ['holz', 'putz', 'ziegel'][k % 3], dach: k % 2 ? 'blau' : 'rot', stock: 1 + (k % 2), seite: vorn ? 0 : 2 });
      const zy = vorn ? zz + 13 : zz - 5;
      for (let i = 0; i < 4; i++) if (i !== 1) setze('lattenzaun', x + i * 4, o.y, zy, 0);
      setze('briefkasten', x + 7, o.y, zy, 0);
      k++;
    }
    for (let i = -2; i <= 2; i++) if (i) setze('laterne', o.x + i * 26, o.y, 76.8, 2);
    streu(['baum_eiche', 'baum_birke'], o, 26, 10, 70, 2.6, true);
    streu(['busch_rund', 'busch_beere', 'blumen'], o, 40, 8, 70, 0.9, true);
  }
  {
    const o = ort.stahlwerk;
    haus(o.x - 30, o.z - 20, 7, 5, o.y, { art: 'blech', dach: 'flach', stock: 2, wohnen: false, boden: 'beton', tor: true });
    haus(o.x + 14, o.z + 8, 4, 4, o.y, { art: 'blech', dach: 'blech', stock: 1, wohnen: false, boden: 'beton', tor: true });
    haus(o.x - 44, o.z + 22, 3, 2, o.y, { art: 'ziegel', dach: 'flach', stock: 2, wohnen: false, boden: 'beton' });
    for (const [n, x, zz, d, r] of [['schornstein', 24, -30, 0, 2.5], ['schornstein', 34, -22, 0, 2.5], ['silo', 42, 0, 0, 3], ['silo', 48, 6, 0, 3], ['tank_gross', -44, -18, 0, 3.5], ['tank_gross', -50, -10, 1, 3.5]]) { setze(n, o.x + x, o.y, o.z + zz, d); sperre(o.x + x - r, o.z + zz - r, o.x + x + r, o.z + zz + r); }
    for (let i = 0; i < 9; i++) {
      const x = o.x - 20 + (i % 5) * 7, zz = o.z + 34 + ((i / 5) | 0) * 9;
      setze('container', x, o.y, zz, i % 4 === 3 ? 1 : 0);
      if (i % 3 === 0) setze('container', x, o.y + 2.76, zz, 0);
      sperre(x - 3.2, zz - 3.2, x + 3.2, zz + 3.2);
    }
    truhen.push({ x: o.x - 20, y: o.y + 5.53, z: o.z + 34, d: 0, edel: true });
    streu(['fass', 'kiste', 'palette', 'maschine'], o, 34, 8, 70, 1.3, true);
  }
  {
    const o = ort.altwerk;
    haus(o.x - 22, o.z - 16, 6, 4, o.y, { art: 'ziegel', dach: 'rot', stock: 2, wohnen: false, boden: 'beton', tor: true, truhe: 1 });
    haus(o.x + 10, o.z - 34, 3, 3, o.y, { art: 'ziegel', dach: 'flach', stock: 1, wohnen: false, boden: 'beton' });
    haus(o.x - 34, o.z + 14, 4, 2, o.y, { art: 'ziegel', dach: 'blech', stock: 1, wohnen: false, boden: 'beton' });
    setze('schornstein', o.x + 14, o.y, o.z - 6); sperre(o.x + 11, o.z - 9, o.x + 17, o.z - 3);
    streu(['maschine', 'fass', 'kiste', 'fels_klein', 'busch_rund'], o, 42, 6, 58, 1.2, true);
    streu(['baum_birke', 'baum_herbst'], o, 14, 28, 60, 2.4, true);
  }
  {
    const o = ort.goldacker;
    haus(o.x - 34, o.z - 30, 3, 2, o.y, { art: 'holz', dach: 'rot', stock: 2, truhe: 1 });
    haus(o.x + 4, o.z - 34, 4, 4, o.y, { art: 'holz', dach: 'rot', stock: 1, wohnen: false, tor: true, truhe: 1 });
    setze('windmuehle', o.x - 30, o.y, o.z + 24); sperre(o.x - 34, o.z + 20, o.x - 26, o.z + 28);
    setze('windfluegel', o.x - 30, o.y + 9.9, o.z + 24 + 3.0);
    for (const x of [30, 36]) { setze('silo', o.x + x, o.y, o.z - 26); sperre(o.x + x - 3, o.z - 29, o.x + x + 3, o.z - 23); }
    for (let i = 0; i < 12; i++) { setze('zaun', o.x - 8 + i * 4, o.y, o.z + 4, 0); setze('zaun', o.x - 8 + i * 4, o.y, o.z + 52, 0); }
    for (let i = 0; i < 12; i++) if (i % 5 !== 2) { setze('zaun', o.x - 10, o.y, o.z + 6 + i * 4, 1); setze('zaun', o.x + 38, o.y, o.z + 6 + i * 4, 1); }
    streu('heuballen', o, 16, 6, 70, 1.4, true);
    streu(['baum_eiche', 'baum_ahorn'], o, 14, 50, 78, 2.6, true);
  }
  {
    const o = ort.tanke;
    setze('tankdach', o.x, o.y, o.z + 8); sperre(o.x - 7, o.z + 3, o.x + 7, o.z + 13);
    for (const x of [-3.5, 3.5]) for (const zz of [6.2, 9.8]) setze('zapfsaeule', o.x + x, o.y, o.z + zz, 1);
    haus(o.x - 8, o.z - 14, 4, 2, o.y, { art: 'putz', dach: 'flach', stock: 1, laden: true, boden: 'fliese', wohnen: false, truhe: 1 });
    streu(['fass', 'muelltonne', 'kiste'], o, 9, 12, 30, 1, true);
  }
  {
    const o = ort.muschelbucht;
    haus(o.x - 30, o.z - 20, 3, 2, o.y, { art: 'holz', dach: 'blau', stock: 1, truhe: 1 });
    haus(o.x - 8, o.z - 34, 3, 2, o.y, { art: 'putz', dach: 'blau', stock: 2, laden: true });
    haus(o.x - 38, o.z + 14, 2, 2, o.y, { art: 'holz', dach: 'rot', stock: 1 });
    setze('wachturm', o.x + 14, o.y, o.z + 8); sperre(o.x + 11, o.z + 5, o.x + 17, o.z + 11);
    truhen.push({ x: o.x + 14, y: o.y + 3.1, z: o.z + 8, d: 0, edel: false });
    setze('treppe', o.x + 14, o.y, o.z + 11.6, 0);
    streu('sonnenschirm', o, 12, 8, 48, 1.8, true);
    streu('liege', o, 18, 6, 50, 1.0, true);
    streu(['baum_palme'], o, 30, 12, 84, 2.2, true);
    for (let i = 0; i < 9; i++) setze('steg', o.x + 60 + i * 4, 1.1, o.z + 6, 1);
    setze('boot', o.x + 80, 0.05, o.z + 10, 1);
    setze('boot', o.x + 88, 0.05, o.z + 2, 3);
  }
  {
    const o = ort.spiegelsee;
    for (let i = 0; i < 7; i++) setze('steg', o.x - 52 + i * 4, 1.0, o.z, 1);
    setze('boot', o.x - 34, 0.05, o.z + 4, 1);
    setze('boot', o.x + 10, 0.05, o.z - 12, 2);
    const y = 3;
    haus(o.x - 76, o.z - 6, 2, 2, Math.max(y, Math.ceil(g.roh(o.x - 72, o.z - 2) / 3) * 3), { art: 'holz', dach: 'rot', stock: 1, truhe: 1 });
    streu(['baum_birke', 'baum_eiche'], o, 34, 52, 86, 2.4, true);
    streu(['fels_mittel', 'fels_klein', 'busch_rund'], o, 26, 46, 80, 1.2, true);
  }
  {
    const o = ort.fluesterwald;
    streu(['baum_tanne', 'baum_fichte', 'baum_tanne', 'baum_fichte', 'baum_birke'], o, 210, 6, 104, 1.9, true);
    streu(['fels_gross', 'fels_mittel'], o, 18, 8, 100, 2, true);
    streu(['busch_rund', 'busch_beere'], o, 40, 4, 100, 1, true);
    for (const [dx, dz] of [[0, 0], [38, -30], [-44, 26]]) {
      const x = Math.round((o.x + dx) / 4) * 4, zz = Math.round((o.z + dz) / 4) * 4;
      const y = Math.max(g.roh(x, zz), g.roh(x + 8, zz), g.roh(x, zz + 8), g.roh(x + 8, zz + 8), g.roh(x + 4, zz + 4)) + 0.15;
      truhen.push({ x: x + 4, y, z: zz + 4, d: 0, edel: false });
    }
  }
  {
    const o = ort.sturmspitze;
    streu(['fels_gross', 'fels_gross', 'fels_mittel'], o, 60, 6, 104, 2.4, true);
    streu(['baum_fichte'], o, 46, 46, 120, 2.4, true);
    const y = g.roh(o.x, o.z);
    truhen.push({ x: o.x, y: y + 0.05, z: o.z, d: 0, edel: true });
  }
  {
    const { x0, z0, x1, z1, tief, oben } = ANLAGE, nx = (x1 - x0) / 4, nz = (z1 - z0) / 4;
    const auf = 2;
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < nz; j++) {
        const cx = x0 + i * 4 + 2, cz = z0 + j * 4 + 2;
        setze('boden_beton', cx, tief, cz);
        if (!(i === auf && j >= nz - 5 && j < nz - 1)) setze(Math.abs(i - auf) < 2 && j >= nz - 5 ? 'boden_beton' : 'boden_gras', cx, oben, cz);
      }
    }
    for (let e = 0; e < 4; e++) {
      const y = tief + e * 3;
      for (let i = 0; i < nx; i++) { setze('wand_blech', x0 + i * 4 + 2, y, z0, 2); setze('wand_blech', x0 + i * 4 + 2, y, z1, 0); }
      for (let j = 0; j < nz; j++) { setze('wand_blech', x0, y, z0 + j * 4 + 2, 3); setze('wand_blech', x1, y, z0 + j * 4 + 2, 1); }
      setze('treppe', x0 + auf * 4 + 2, tief + e * 3, z1 - 18 + e * 4, 2);
      if (e < 3) for (let q = 0; q <= e; q++) setze('wand_blech', x0 + auf * 4 + 2, tief + q * 3, z1 - 16 + e * 4, 0);
    }
    const mx = (x0 + x1) / 2 + 4, mz = (z0 + z1) / 2 - 4;
    setze('reaktor', mx, tief, mz);
    for (let i = 0; i < 6; i++) { setze('serverschrank', x1 - 1, tief, z0 + 8 + i * 1.1, 3); setze('serverschrank', x0 + 1, tief, z0 + 4 + i * 1.1, 1); }
    for (const [x, zz] of [[x1 - 3, z0 + 2], [x1 - 3, z1 - 2], [mx, z0 + 2], [x0 + 3, z0 + 2]]) truhen.push({ x, y: tief + 0.03, z: zz, d: 0, edel: true });
    for (let j = 1; j < 5; j++) { setze(j === 3 ? 'tuer_blech' : 'fenster_blech', x0 + 16, tief, z0 + j * 4 - 2, 1); }
    for (let i = 0; i < 4; i++) setze(i === 1 ? 'tor_blech' : 'wand_blech', x0 + i * 4 + 2, tief, z0 + 16, 0);
    for (let i = 7; i < 10; i++) setze(i === 8 ? 'tuer_blech' : 'fenster_blech', x0 + i * 4 + 2, tief, z1 - 12, 0);
    for (let j = 0; j < 3; j++) setze(j === 1 ? 'tor_blech' : 'wand_blech', x0 + 28, tief, z1 - 10 + j * 4, 1);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) setze('boden_beton', x0 + i * 4 + 2, tief + 3.2, z0 + j * 4 + 2);
    for (let i = 7; i < 10; i++) for (let j = 0; j < 3; j++) setze('boden_beton', x0 + i * 4 + 2, tief + 3.2, z1 - 10 + j * 4);
    for (const [x, zz, d] of [[x0 + 6, z0 + 13, 0], [x0 + 10, z0 + 13, 0], [mx, mz + 6.5, 2], [mx - 4, mz + 6.5, 2], [mx + 4, mz + 6.5, 2], [x1 - 6, z1 - 1.4, 2]]) setze('schaltpult', x, tief, zz, d);
    for (let i = 0; i < 4; i++) setze('glastank', x1 - 11 + i * 2.6, tief, z1 - 9.4);
    for (const i of [4, 5, 6, 7, 8, 9]) { setze('rohrwand', x0 + i * 4 + 2, tief + 1.6, z0 + 0.1, 0); setze('rohrwand', x1 - 0.1, tief + 4, z0 + i * 4 - 8, 3); }
    for (const [x, zz] of [[x0 + 5, z0 + 7], [x0 + 11, z0 + 7], [x1 - 6, z1 - 6]]) setze('leuchte', x, tief + 2.8, zz, 0);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) if (i > 0 || j < 2) setze('leuchte', x0 + 8 + i * 12, oben - 0.5, z0 + 5 + j * 9, j % 2);
    for (const [n, x, zz, d] of [['maschine', x0 + 20, z0 + 1.6, 0], ['maschine', x0 + 24, z0 + 1.6, 0], ['tank_gross', x1 - 3, z0 + 20, 0], ['kiste', x0 + 19, z1 - 3, 0], ['kiste', x0 + 20.2, z1 - 2.6, 1], ['kiste', x0 + 3, z1 - 3, 0], ['fass', x0 + 22, z1 - 2, 0], ['fass', x0 + 22.8, z1 - 2.4, 0], ['fass', x0 + 1.4, z0 + 20, 0], ['container', x0 + 17, z0 + 24, 1], ['regal', x0 + 1.2, z0 + 14, 1], ['stuhl', x0 + 6, z0 + 14.3, 2], ['stuhl', x0 + 10, z0 + 14.3, 2], ['stuhl', mx, mz + 5.2, 0]]) setze(n, x, tief, zz, d);
    for (const [n, x, zz] of [['baum_tanne', 22, 8], ['baum_eiche', 32, 12], ['baum_tanne', 34, 30], ['baum_fichte', 24, 34], ['baum_birke', 4, 6], ['baum_tanne', 12, 4], ['baum_eiche', 24, 21], ['fels_gross', 30, 23], ['fels_mittel', 17, 15], ['fels_mittel', 36, 5], ['fels_gross', 5, 36], ['busch_rund', 19, 28], ['busch_beere', 28, 5], ['busch_rund', 36, 20], ['busch_beere', 4, 15], ['busch_rund', 30, 36], ['busch_rund', 14, 11], ['blumen', 20, 12], ['blumen', 28, 28], ['blumen', 8, 9], ['blumen', 35, 25]]) setze(n, x0 + x, oben, z0 + zz);
    for (let i = 0; i < 12; i++) funde.push([z.von(x0 + 14, x1 - 3), tief + 0.05, z.von(z0 + 3, z1 - 3)]);
    setze('tor_bunker', x0 + auf * 4 + 2, oben, z1 - 3.4, 0);
    streu(['baum_tanne', 'baum_eiche', 'busch_rund', 'fels_mittel'], ort.anlage, 40, 28, 52, 2, true);
  }

  strassen.push([[76, 10], [180, 40]], [[180, 40], [300, 180]], [[-76, 10], [-156, 72]], [[10, -76], [100, -220]], [[180, 40], [290, -30]], [[10, 76], [50, 200]], [[-10, 76], [-90, 170]], [[-46, -60], [-60, -260]]);
  const aufStrasse = (x, zz, r) => {
    for (const s of strassen) for (let i = 0; i < s.length - 1; i++) {
      const [ax, az] = s[i], [bx, bz] = s[i + 1], dx = bx - ax, dz = bz - az;
      const t = Math.min(1, Math.max(0, ((x - ax) * dx + (zz - az) * dz) / (dx * dx + dz * dz)));
      if (Math.hypot(x - ax - dx * t, zz - az - dz * t) < r) return true;
    }
    return false;
  };
  for (const [i, o] of ORTE.entries()) {
    if (o.geheim || o.y === null) continue;
    const w = i * 2.1, x = o.x + Math.cos(w) * (o.r + 8), zz = o.z + Math.sin(w) * (o.r + 8);
    if (g.roh(x, zz) > 1) setze('schild_ort', x, g.roh(x, zz) - 0.05, zz, i % 4).ort = o.id;
  }
  for (let i = 0, v = 0; i < 860 && v < 12000; v++) {
    const x = z.von(-430, 430), zz = z.von(-430, 430), y = g.roh(x, zz);
    if (y < 2.6 || g.steil(x, zz) > 0.35 || !frei(x, zz, 2) || aufStrasse(x, zz, 6)) continue;
    if (ORTE.some((o) => o.y !== null && Math.hypot(x - o.x, zz - o.z) < o.r)) continue;
    const berg = y > 22;
    const n = berg ? z.aus(['baum_fichte', 'fels_gross', 'fels_mittel']) : z.gewicht([['baum_eiche', 5], ['baum_ahorn', 4], ['baum_herbst', 1.4], ['baum_birke', 3], ['baum_tanne', 3], ['fels_gross', 1], ['fels_mittel', 1.5], ['busch_rund', 3], ['busch_beere', 1.5]]);
    setze(n, x, y - 0.05, zz, z.ganz(4));
    sperre(x - 1.6, zz - 1.6, x + 1.6, zz + 1.6);
    i++;
  }
  for (const [id, dx, dz] of [['kronstadt', -26, 10], ['kronstadt', 27, -10], ['lindenhain', 10, 0], ['lindenhain', -40, 0], ['stahlwerk', 5, 26], ['altwerk', 0, 34], ['goldacker', -10, -4], ['tanke', 14, -4], ['tanke', -16, 14], ['muschelbucht', -14, 2], ['goldacker', 52, 0], ['stahlwerk', -14, -36]]) {
    const o = ort[id], x = o.x + dx, zz = o.z + dz;
    plaetze.push({ x, y: g.roh(x, zz), z: zz });
    setze('kapsel_fahrzeug', x, g.roh(x, zz), zz, 0);
  }
  const draussen = [];
  for (let i = 0; i < 96; i++) {
    let b = null, bw = -1;
    for (let v = 0; v < 24; v++) {
      const x = z.von(-385, 385), zz = z.von(-385, 385), y = g.roh(x, zz);
      if (y < 2 || !frei(x, zz, 1.5) || g.steil(x, zz) > 0.25 || ORTE.some((o) => o.y !== null && Math.hypot(x - o.x, zz - o.z) < o.r * 0.8)) continue;
      const w = draussen.reduce((m, q) => Math.min(m, Math.hypot(q[0] - x, q[2] - zz)), 90);
      if (w > bw) { bw = w; b = [x, y + 0.05, zz]; }
    }
    if (!b) continue;
    draussen.push(b);
    if (i % 6 === 5) truhen.push({ x: b[0], y: b[1], z: b[2], d: 0, edel: false }); else funde.push(b);
  }
  const munition = [];
  for (const f of funde) if (z() < 0.22) munition.push([f[0] + 0.9, f[1], f[2]]);
  return { saat, art: 'insel', g, teile, truhen, funde, munition, plaetze, strassen, orte: ORTE, aufStrasse };
}

export function ortBei(x, y, z, orte = ORTE) {
  if (orte === ORTE && y < 4 && x > ANLAGE.x0 && x < ANLAGE.x1 && z > ANLAGE.z0 && z < ANLAGE.z1) return ORTE[10];
  let b = null, bd = 1e9;
  for (const o of orte) {
    if (o.geheim) continue;
    const d = Math.hypot(x - o.x, z - o.z);
    if (d < o.r + 6 && d < bd) { b = o; bd = d; }
  }
  return b;
}
