import test from 'node:test';
import assert from 'node:assert/strict';
import { Raum } from '../gemeinsam/raum.js';
import { neuerKoerper, schritt, packen, entpacken, HOEHE, GEDUCKT, TEMPO, DT, kameraOrt } from '../gemeinsam/bewegung.js';
import { bauteil, bauschluessel, heben } from '../gemeinsam/bauen.js';
import { erlaubt, haelften, maskeSetzen } from '../gemeinsam/umbau.js';
import { weltBauen } from '../gemeinsam/welt.js';
import { TEILE, TEILNR } from '../gemeinsam/teile.js';
import { zufall } from '../gemeinsam/zufall.js';
import { neuesFahrzeug, fahren, FAHRZEUGE } from '../gemeinsam/fahrzeuge.js';
import { KREUZFELD, WAFFEN, kreuzwinkel } from '../gemeinsam/katalog.js';
import { Runde } from '../server/runde.js';

const flach = { hoehe: () => 0, roh: () => 0, steil: () => 0 };
class Bau {
  constructor() { this.r = new Raum(flach); this.plan = new Map(); this.id = 1; }
  teil(form, x, y, z, d = 0, v = 0) {
    const t = { id: this.id++, t: bauteil(form, 'holz'), x, y, z, d, v: 0, form, stoff: 'holz' };
    if (v) maskeSetzen(t, v, 'holz');
    this.r.hinein(t);
    this.plan.set(bauschluessel(form, t), t);
    return t;
  }
  weg(t) { this.r.hinaus(t.id); this.plan.delete(bauschluessel(t.form, t)); }
  kiste(x, z, y = 0, stock = 1, dach = true) {
    for (let e = 0; e < stock; e++) for (const [a, b, d] of [[0, -2, 0], [0, 2, 0], [-2, 0, 1], [2, 0, 1]]) this.teil('wand', x + a, y + e * 3, z + b, d);
    if (dach) this.teil('boden', x, y + stock * 3, z);
  }
}
const wandern = (z) => { let gier = z() * 6.28, t = 1; return (n) => { if (n % 9 === 0) { gier += (z() - 0.5) * 3.4; t = (z() < 0.92 ? 1 : 0) | (z() < 0.7 ? 64 : 0) | (z() < 0.35 ? 32 : 0) | (z() < 0.45 ? 16 : 0) | (z() < 0.2 ? 4 : 0) | (z() < 0.2 ? 8 : 0) | (z() < 0.1 ? 2 : 0); } return { t: t & (n % 9 < 4 ? ~16 : ~0), gier, neig: 0 }; }; };
const drin = (k, x, z, y0, y1) => Math.abs(k.x - x) < 2 && Math.abs(k.z - z) < 2 && k.y > y0 - 0.3 && k.y + GEDUCKT * 0.8 < y1 + 0.05;

test('aus einer geschlossenen Kiste kommt niemand, egal was darin gebaut wird', () => {
  for (let saat = 1; saat <= 60; saat++) {
    const z = zufall(saat * 31), b = new Bau(), stock = 1 + (saat % 2), k = neuerKoerper(2, 0.02, 2), e = wandern(z);
    b.kiste(2, 2, 0, stock);
    let ding = null;
    for (let n = 0; n < 900; n++) {
      if (n % 60 === 30) {
        if (ding) { b.weg(ding); ding = null; } else {
          const form = z() < 0.6 ? 'rampe' : 'dach', y = stock > 1 && z() < 0.4 ? 3 : 0, v = z() < 0.4 ? (form === 'rampe' ? 1 + z.ganz(23) : 1 + z.ganz(13)) : 0;
          ding = b.teil(form, 2, y, 2, form === 'rampe' ? z.ganz(3) : 0, v);
          heben(k, ding, b.r, z() < 0.5 ? 1 : 0);
        }
      }
      const vor = { ...k };
      schritt(k, e(n), b.r);
      assert.ok(Number.isFinite(k.x + k.y + k.z + k.vx + k.vy + k.vz), `${saat} ${n}`);
      assert.ok(drin(k, 2, 2, 0, stock * 3), `Saat ${saat} Schritt ${n} ${ding ? ding.form + ding.v : 'leer'}: ${JSON.stringify([vor.x, vor.y, vor.z].map((q) => +q.toFixed(2)))} -> ${k.x.toFixed(2)} ${k.y.toFixed(2)} ${k.z.toFixed(2)}`);
    }
  }
});

test('von außen kommt niemand in eine geschlossene Kiste', () => {
  for (let saat = 1; saat <= 40; saat++) {
    const z = zufall(saat * 57), b = new Bau(), w = z() * 6.28, k = neuerKoerper(2 + Math.sin(w) * 5, 0, 2 + Math.cos(w) * 5), e = wandern(z);
    b.kiste(2, 2);
    if (saat % 3 === 0) b.teil('rampe', 6, 0, 2, 3);
    if (saat % 3 === 1) { b.teil('rampe', 2, 0, 6, 0); b.teil('dach', 2, 3, 2); }
    for (let n = 0; n < 700; n++) {
      const c = e(n);
      if (n % 9 < 6) c.gier = Math.atan2(2 - k.x, 2 - k.z) + (z() - 0.5) * 0.8;
      schritt(k, c, b.r);
      assert.ok(!drin(k, 2, 2, 0, 3), `Saat ${saat} Schritt ${n}: ${k.x.toFixed(2)} ${k.y.toFixed(2)} ${k.z.toFixed(2)}`);
    }
  }
});

test('Wände halten bei jedem Tempo, Winkel und Sprung', () => {
  for (let i = 0; i < 160; i++) {
    const b = new Bau(), z = zufall(i + 1), k = neuerKoerper(0.4 + z() * 3.2, z() < 0.5 ? 0 : z() * 1.2, -6 - z() * 3), gier = (z() - 0.5) * 1.6;
    for (let x = -46; x <= 50; x += 4) for (const y of [0, 3]) b.teil('wand', x, y, 0, 0);
    const v = 6 + z() * 34;
    Object.assign(k, { vx: Math.sin(gier) * v, vz: Math.cos(gier) * v, boden: k.y === 0 });
    for (let n = 0; n < 70; n++) { schritt(k, { t: 65 | (n % 20 < 6 ? 16 : 0) | (i % 3 === 0 ? 32 : 0), gier, neig: 0 }, b.r); assert.ok(k.z < -0.4, `${i} ${n} v ${v.toFixed(0)} z ${k.z}`); }
  }
});

test('unter Rampen und Dächern läuft man nur durch, wo Platz ist', () => {
  for (const [form, seite] of [['rampe', true], ['rampe', false], ['dach', true], ['dach', false]]) for (let i = 0; i < 40; i++) {
    const b = new Bau(), u = 0.3 + (i / 40) * 3.4, k = neuerKoerper(...(seite ? [-1.2, 0, u] : [u, 0, -1.4]));
    b.teil(form, 2, 0, 2, 0);
    for (let s = 0; s < 80; s++) {
      schritt(k, { t: 65, gier: seite ? Math.PI / 2 : 0, neig: 0 }, b.r);
      if (k.x < 0.1 || k.x > 3.9 || k.z < 0.1 || k.z > 3.9) continue;
      const h = Raum.flaeche(b.r.teile.get(1).fs[0], k.x, k.z);
      assert.ok(k.y >= h - 0.12 || k.y + HOEHE <= h - 0.05, `${form} ${seite} ${i}: y ${k.y.toFixed(2)} Fläche ${h.toFixed(2)}`);
    }
  }
});

test('bearbeitete Wände lassen nur durch ihre Öffnungen', () => {
  let offen = 0;
  for (let v = 1; v < 511; v += 1) {
    if (!erlaubt('wand', v)) continue;
    const b = new Bau(), h = haelften(v), voll = (q) => !((v >> q) & 1) && !h.has(q);
    b.teil('wand', 0, 0, 0, 0, v);
    for (let s = 0; s < 3; s++) {
      const k = neuerKoerper(-1.33 + s * 1.33, 0, -2);
      for (let n = 0; n < 45; n++) schritt(k, { t: 1, gier: 0, neig: 0 }, b.r);
      if (voll(s) && voll(s + 3) && (s === 1 || voll(1))) assert.ok(k.z < -0.4 || Math.abs(k.x + 1.33 - s * 1.33) > 0.6, `${v} Spalte ${s} z ${k.z}`);
      if (((v >> s) & 1) && ((v >> (s + 3)) & 1) && !h.has(s) && !h.has(s + 3)) { offen++; assert.ok(k.z > 0.4, `${v} Spalte ${s} sollte offen sein, z ${k.z}`); }
    }
  }
  assert.ok(offen > 100);
});

test('jede Treppe der Insel lässt sich hinauf und hinunter gehen', () => {
  const w = weltBauen(7), r = new Raum(w.g);
  w.teile.forEach((t, i) => { t.id = i + 1; r.hinein(t); });
  let n = 0, hoch = 0, runter = 0;
  for (const t of w.teile) {
    if (TEILE[t.t].name !== 'treppe') continue;
    const s = Math.sin((t.d * Math.PI) / 2), c = Math.cos((t.d * Math.PI) / 2), ort = (q) => [t.x + s * q, t.z + c * q];
    const unten = ort(2.3), oben = ort(-2.3);
    if (!r.frei(unten[0], t.y, unten[1], 0.36, HOEHE) || r.boden(unten[0], unten[1], t.y, 0.3, 0.3).y < t.y - 0.3) continue;
    n++;
    const k = neuerKoerper(unten[0], t.y, unten[1]);
    for (let i = 0; i < 110 && Math.hypot(oben[0] - k.x, oben[1] - k.z) > 0.6; i++) schritt(k, { t: 1, gier: Math.atan2(oben[0] - k.x, oben[1] - k.z), neig: 0 }, r);
    if (k.y > t.y + 2.5) hoch++;
    const q = neuerKoerper(oben[0], t.y + 3, oben[1]);
    if (!r.frei(q.x, q.y, q.z, 0.36, HOEHE)) { runter++; continue; }
    for (let i = 0; i < 110 && Math.hypot(unten[0] - q.x, unten[1] - q.z) > 0.6; i++) schritt(q, { t: 1, gier: Math.atan2(unten[0] - q.x, unten[1] - q.z), neig: 0 }, r);
    if (q.y < t.y + 0.5) runter++;
  }
  assert.ok(n > 20, `nur ${n} Treppen`);
  assert.ok(hoch / n > 0.97 && runter / n > 0.97, `${hoch} hoch, ${runter} runter von ${n}`);
});

test('Sprint kostet Kraft, füllt sich wieder und im Training nie leer', () => {
  const r = new Raum(flach), k = neuerKoerper(), lauf = (t, s) => { for (let i = 0; i < s * 30; i++) schritt(k, { t, gier: 0, neig: 0 }, r); return Math.hypot(k.vx, k.vz); };
  assert.ok(Math.abs(lauf(1, 1) - TEMPO.lauf) < 0.05);
  assert.ok(Math.abs(lauf(65, 1) - TEMPO.sprint) < 0.05);
  assert.ok(k.kraft < 86 && k.kraft > 80, String(k.kraft));
  assert.ok(Math.abs(lauf(65, 6.4) - TEMPO.lauf) < 0.1, 'leer');
  assert.ok(k.leer && k.kraft < 1);
  lauf(1, 7);
  assert.equal(k.kraft, 100);
  assert.ok(Math.abs(lauf(66, 1) - TEMPO.lauf * 0.88) < 0.05, 'rückwärts');
  r.kraftfrei = true;
  lauf(65, 12);
  assert.equal(k.kraft, 100);
  assert.ok(k.sprint);
});

test('Rutschen: schneller Start, trägt bergab, Sprung nimmt den Schwung mit', () => {
  const ebene = new Raum(flach), hang = new Raum({ hoehe: (x, z) => 100 - z * 0.35, roh: () => 0, steil: () => 0.06 });
  const start = (r) => { const k = neuerKoerper(0, r.g.hoehe(0, 0), 0); for (let i = 0; i < 30; i++) schritt(k, { t: 65, gier: 0, neig: 0 }, r); return k; };
  const a = start(ebene), v0 = Math.hypot(a.vx, a.vz);
  let weit = a.z, bis = 0;
  schritt(a, { t: 97, gier: 0, neig: 0 }, ebene);
  assert.ok(Math.hypot(a.vx, a.vz) > v0 + 1);
  for (let i = 0; i < 120 && a.rutsch > 0; i++) { schritt(a, { t: 33, gier: 0, neig: 0 }, ebene); bis = i / 30; }
  weit = a.z - weit;
  assert.ok(weit > 9 && weit < 18 && bis > 1.4 && bis < 3.4, `${weit} m ${bis} s`);
  assert.ok(a.duck && a.rutsch === 0);
  const b = start(hang);
  for (let i = 0; i < 90; i++) schritt(b, { t: 33, gier: 0, neig: 0 }, hang);
  assert.ok(b.rutsch > 2 && Math.hypot(b.vx, b.vz) > 9, `${b.rutsch} ${b.vz}`);
  const tempo = b.vz;
  schritt(b, { t: 49, gier: 0, neig: 0 }, hang);
  assert.ok(!b.boden && b.vy > 7.5 && b.vz > tempo - 0.6);
  let c = 0;
  for (; c < 80 && !b.boden; c++) schritt(b, { t: 33, gier: 0, neig: 0 }, hang);
  schritt(b, { t: 33, gier: 0, neig: 0 }, hang);
  assert.ok(b.rutsch > 0, 'weiter rutschen nach der Landung');
  assert.ok(b.vz > tempo * 0.8, `${b.vz} ${tempo}`);
});

test('ein Sprintsprung geht höher und weiter als ein normaler', () => {
  const r = new Raum(flach), spring = (t) => { const k = neuerKoerper(); for (let i = 0; i < 30; i++) schritt(k, { t, gier: 0, neig: 0 }, r); let hoch = 0; const z = k.z; for (let i = 0; i < 60; i++) { schritt(k, { t: i ? t : t | 16, gier: 0, neig: 0 }, r); hoch = Math.max(hoch, k.y); if (i > 2 && k.boden) return [hoch, k.z - z]; } return null; };
  const [h1, w1] = spring(1), [h2, w2] = spring(65);
  assert.ok(h2 > h1 * 1.3 && w2 > w1 * 1.4, `${h1} ${w1} ${h2} ${w2}`);
  assert.ok(h2 < 2, String(h2));
});

test('Körperstand reist verlustarm über die Leitung', () => {
  const k = neuerKoerper(1.23456, 2, 3);
  Object.assign(k, { vx: 1, duck: true, rutsch: 0.5, klett: 3, kraft: 44, ruhe: 1.5, leer: true, sprint: true, modus: 'luft', gleiter: true, boden: false });
  const n = entpacken(neuerKoerper(), JSON.parse(JSON.stringify(packen(k))));
  for (const q of ['y', 'z', 'vx', 'duck', 'rutsch', 'klett', 'kraft', 'ruhe', 'leer', 'sprint', 'modus', 'gleiter', 'boden', 'wasser']) assert.equal(n[q], k[q], q);
  assert.ok(Math.abs(n.x - k.x) < 1e-4);
});

test('Fahrzeuge kommen Rampen hoch und bleiben an ihrer Rückseite hängen', () => {
  for (const art of Object.keys(FAHRZEUGE)) {
    const b = new Bau(), f = neuesFahrzeug(art, 2, 0, -14), h = neuesFahrzeug(art, 2, 0, 22, Math.PI);
    b.teil('rampe', 2, 0, 2, 2); b.teil('rampe', 2, 3, 6, 2); b.teil('boden', 2, 6, 10);
    let oben = 0;
    for (let i = 0; i < 100; i++) { fahren(f, { t: 1 }, b.r, DT); oben = Math.max(oben, f.y); }
    assert.ok(oben > 4.5, `${art} nur ${oben.toFixed(1)} m hoch`);
    const c = new Bau();
    c.teil('rampe', 2, 0, 2, 2);
    for (let i = 0; i < 100; i++) fahren(h, { t: 1 }, c.r, DT);
    assert.ok(h.z > 2, `${art} durch die Rückseite ${h.z}`);
  }
});

test('Aussteigen führt nie durch eine Wand', () => {
  const r = new Runde({ saat: 4, modus: 'duell', plaetze: 2, wartezeit: 0 }), a = r.beitreten({ name: 'A', senden: () => {} });
  r.beitreten({ name: 'B', senden: () => {} });
  r.start();
  const y = r.welt.start[0][1];
  for (const art of ['quad', 'sportwagen']) for (let n = 0; n < 16; n++) {
    for (const p of [...r.plan.values()]) r.teilWeg(p, false);
    for (const [x, z, d] of [[14, 16, 0], [14, 20, 0], [12, 18, 1], [16, 18, 1]]) { a.bauwarte = 0; a.mat.holz = 500; if (n & (1 << [[14, 16], [14, 20], [12, 18], [16, 18]].findIndex((q) => q[0] === x && q[1] === z))) assert.ok(r.bauen(a, 'wand', 'holz', 0, { x, y, z, d })); }
    const f = { ...neuesFahrzeug(art, 14, y, 18, 0), id: 9000 + n, leute: [], lack: 'auto_quad' };
    r.wagen.set(f.id, f);
    a.sitz = null;
    r.einsteigen(a, f);
    r.aussteigen(a);
    assert.ok(!r.raum.quer(14, 18, a.k.x, a.k.z, y + 0.3, 1.2), `${art} ${n} ${a.k.x} ${a.k.z}`);
    r.wagen.delete(f.id);
  }
});

test('alle Kugeln der Pumpe landen im sichtbaren Viereck', () => {
  const post = [], r = new Runde({ saat: 4, modus: 'duell', plaetze: 2, wartezeit: 0 }), a = r.beitreten({ name: 'A', senden: (m) => post.push(m) }), b = r.beitreten({ name: 'B', senden: () => {} });
  r.start();
  r.duell.vorlauf = 0;
  const y = r.welt.start[0][1];
  let n = 0;
  for (const zielt of [false, true]) for (const [vx, boden, duck] of [[0, true, false], [5.5, true, false], [0, true, true], [3, false, false]]) for (const [x, gier, neig] of [[0, 0, 0], [6, 0.4, -0.2], [-8, 3, 0.1], [3, -1.7, -0.5]]) for (let i = 0; i < 4; i++) {
    post.length = 0;
    a.k = Object.assign(neuerKoerper(x, y, -12), { zielt, vx, boden, duck, gier, neig });
    b.k = neuerKoerper(x + Math.sin(gier) * 7, y, -12 + Math.cos(gier) * 7);
    b.leben = 1e6;
    a.inv[0] = { art: 'schrotflinte', stufe: 2, mag: 6 };
    Object.assign(a, { slot: 1, warte: 0, laedt: null, gedrueckt: false });
    r.feuern(a);
    const s = post.find((m) => m.e === 'schuss'), k = kameraOrt(a.k, zielt, r.raum), halb = KREUZFELD * Math.tan(kreuzwinkel(WAFFEN.schrotflinte, zielt ? 1 : 0, vx, boden, duck));
    assert.equal(s.l.length, 9);
    const si = Math.sin(gier), c = Math.cos(gier), sn = Math.sin(neig), cn = Math.cos(neig);
    for (const l of s.l) {
      const d = [l[0] - k[0], l[1] - k[1], l[2] - k[2]], v = d[0] * si * cn + d[1] * sn + d[2] * c * cn, u = (-d[0] * c + d[2] * si) / v, h = (-d[0] * si * sn + d[1] * cn - d[2] * c * sn) / v;
      n++;
      assert.ok(Math.abs(u) <= halb + 0.012 / v && Math.abs(h) <= halb + 0.012 / v, `${zielt} ${vx} ${gier} ${neig}: ${(u / halb).toFixed(2)} ${(h / halb).toFixed(2)} bei ${v.toFixed(1)} m`);
    }
  }
  assert.ok(n > 1000);
  assert.ok(TEILNR.s_wand_holz >= 0);
});
