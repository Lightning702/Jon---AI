import test from 'node:test';
import assert from 'node:assert/strict';
import { weltBauen, ANLAGE, ORTE } from '../gemeinsam/welt.js';
import { Raum } from '../gemeinsam/raum.js';
import { neuerKoerper, schritt, DT } from '../gemeinsam/bewegung.js';
import { bauplatz, darfBauen, bauteil, bauschluessel } from '../gemeinsam/bauen.js';
import { neuesFahrzeug, fahren, FAHRZEUGE } from '../gemeinsam/fahrzeuge.js';
import { TEILE, TEILNR, BAUFORM } from '../gemeinsam/teile.js';

const w = weltBauen(7);
const raum = new Raum(w.g);
w.teile.forEach((t, i) => { t.id = i + 1; raum.hinein(t); });
const laufen = (k, t, gier, n) => { for (let i = 0; i < n; i++) schritt(k, { t, gier, neig: 0 }, raum); return k; };
const leer = new Raum({ hoehe: () => 0, roh: () => 0, steil: () => 0 });

test('gleiche Saat ergibt dieselbe Welt', () => {
  const b = weltBauen(7);
  assert.equal(JSON.stringify(b.teile.map((t) => [t.t, t.x, t.z])), JSON.stringify(w.teile.map((t) => [t.t, t.x, t.z])));
  assert.notEqual(JSON.stringify(weltBauen(8).teile.slice(0, 400)), JSON.stringify(b.teile.slice(0, 400)));
});
test('alle elf Orte liegen über Wasser oder sind der See', () => {
  assert.equal(ORTE.length, 11);
  for (const o of ORTE) if (o.id !== 'spiegelsee') assert.ok(w.g.roh(o.x, o.z) > 1.5, o.id);
});
test('laufen, sprinten und stehen bleiben', () => {
  const a = laufen(neuerKoerper(), 1, 0, 60), b = laufen(neuerKoerper(), 65, 0, 60);
  const q = new Raum({ hoehe: () => 0, roh: () => 0, steil: () => 0 });
  const c = neuerKoerper(), d = neuerKoerper();
  for (let i = 0; i < 60; i++) { schritt(c, { t: 1, gier: 0, neig: 0 }, q); schritt(d, { t: 65, gier: 0, neig: 0 }, q); }
  assert.ok(c.z > 9 && d.z > c.z * 1.25, `${c.z} ${d.z}`);
});
test('Sprung kommt hoch und landet wieder', () => {
  const k = neuerKoerper();
  let hoch = 0;
  for (let i = 0; i < 60; i++) { schritt(k, { t: i === 0 ? 16 : 0, gier: 0, neig: 0 }, leer); hoch = Math.max(hoch, k.y); }
  assert.ok(hoch > 1.0 && hoch < 1.6, String(hoch));
  assert.equal(k.y, 0);
});
test('Wand hält auf, Tür lässt durch, Rampe trägt nach oben', () => {
  for (const [n, ziel] of [['s_wand_holz', false], ['s_tuer_holz', true]]) {
    const r = new Raum(leer.g), k = neuerKoerper(0, 0, 0);
    r.hinein({ id: 1, t: TEILNR[n], x: 0, y: 0, z: 4, d: 0 });
    for (let i = 0; i < 90; i++) schritt(k, { t: 1, gier: 0, neig: 0 }, r);
    assert.equal(k.z > 5, ziel, n);
  }
  const r = new Raum(leer.g), k = neuerKoerper(0, 0, 0);
  r.hinein({ id: 1, t: TEILNR.s_rampe_holz, x: 0, y: 0, z: 6, d: 2 });
  r.hinein({ id: 2, t: TEILNR.s_boden_holz, x: 0, y: 3, z: 10, d: 0 });
  for (let i = 0; i < 60; i++) schritt(k, { t: 1, gier: 0, neig: 0 }, r);
  assert.ok(Math.abs(k.y - 3) < 0.05, `y ${k.y} z ${k.z}`);
});
test('Treppe in die Anlage Null ist begehbar', () => {
  const k = neuerKoerper(ANLAGE.x0 + 10, 6.1, ANLAGE.z1 - 2);
  laufen(k, 1, Math.PI, 260);
  assert.ok(k.y < -5.5, `y ${k.y} z ${k.z}`);
  laufen(k, 1, 0, 215);
  assert.ok(k.y > 5.5, `zurueck y ${k.y} z ${k.z}`);
});
test('Schuss trifft Wand, Boden und geht durch das Fenster', () => {
  const r = new Raum(leer.g);
  r.hinein({ id: 1, t: TEILNR.fenster_putz, x: 0, y: 0, z: 5, d: 0 });
  assert.equal(r.strahl([0, 1.5, 0], [0, 0, 1], 50).treffer, null);
  assert.equal(r.strahl([1.5, 1.5, 0], [0, 0, 1], 50).treffer.id, 1);
  assert.ok(Math.abs(r.strahl([0, 2, 0], [0, -1, 0], 50).t - 2) < 0.05);
});
test('Bauen rastet ein, braucht Halt und sperrt belegte Plätze', () => {
  const r = new Raum(leer.g), plan = new Map(), k = neuerKoerper(2, 0, 2);
  for (const f of BAUFORM) {
    const p = bauplatz(k, f, 0, r);
    assert.equal(((p.y % 3) + 3) % 3, 0);
    assert.ok(darfBauen(p, f, r, plan), f);
    plan.set(bauschluessel(f, p), 1);
    assert.ok(!darfBauen(p, f, r, plan), f + ' doppelt');
    r.hinein({ id: 10 + BAUFORM.indexOf(f), t: bauteil(f, 'holz'), ...p });
    plan.delete(bauschluessel(f, p));
  }
  assert.ok(!darfBauen({ x: 102, y: 9, z: 102, d: 0 }, 'boden', r, new Map()));
});
test('alle sechs Fahrzeuge fahren und halten an Mauern', () => {
  for (const art of Object.keys(FAHRZEUGE)) {
    const r = new Raum(leer.g), f = neuesFahrzeug(art, 0, 0, 0);
    for (let i = 0; i < 90; i++) fahren(f, { t: 1 }, r, DT);
    assert.ok(f.z > 20, art + f.z);
    const m = f.z + 12;
    r.hinein({ id: 1, t: TEILNR.container, x: f.x, y: 0, z: m, d: 1 });
    for (let i = 0; i < 90; i++) fahren(f, { t: 1 }, r, DT);
    assert.ok(f.z < m, art + ' durch Mauer');
  }
});
test('niemand fällt durch die Karte', () => {
  let s = 3;
  const z = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 60; i++) {
    const x = z() * 700 - 350, y = z() * 700 - 350;
    if (w.g.loch(x, y)) continue;
    const k = neuerKoerper(x, w.g.roh(x, y) + 0.1, y);
    for (let q = 0; q < 200; q++) schritt(k, { t: 65 | (q % 40 === 0 ? 16 : 0), gier: z() * 0.3 + i, neig: 0 }, raum);
    const h = w.g.hoehe(k.x, k.z);
    assert.ok(k.y >= (h === -1000 ? ANLAGE.tief - 0.1 : Math.max(h, -1.2) - 0.7), `${i}: ${k.y} < ${h}`);
  }
});
