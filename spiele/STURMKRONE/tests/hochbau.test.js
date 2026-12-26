import test from 'node:test';
import assert from 'node:assert/strict';
import { Raum } from '../gemeinsam/raum.js';
import { neuerKoerper, schritt } from '../gemeinsam/bewegung.js';
import { TEILNR } from '../gemeinsam/teile.js';
import { bauplatz, bauschluessel, bauteil, darfBauen, heben, platzGueltig } from '../gemeinsam/bauen.js';
import { weltBauen } from '../gemeinsam/welt.js';
import { Runde } from '../server/runde.js';

const flach = { hoehe: () => 0, roh: () => 0, steil: () => 0 };
const zelle = (x) => Math.floor(x / 4) * 4 + 2;
class Platz {
  constructor(k, g = flach) { this.r = new Raum(g); this.plan = new Map(); this.k = k; this.id = 1; }
  setzen(form, p) {
    const t = { id: this.id++, t: bauteil(form, 'holz'), form, x: p.x, y: p.y, z: p.z, d: p.d || 0, v: 0 };
    this.r.hinein(t);
    this.plan.set(bauschluessel(form, t), t);
    return t;
  }
  bauen(form, dreh = 0) {
    const p = bauplatz(this.k, form, dreh, this.r, this.plan);
    if (!darfBauen(p, form, this.r, this.plan)) return null;
    const t = this.setzen(form, p);
    heben(this.k, t, this.r, p.hoch ? 2 : 1);
    return t;
  }
  lauf(n, t = 0, gier = this.k.gier, neig = this.k.neig) { for (let i = 0; i < n; i++) schritt(this.k, { t, gier, neig }, this.r); }
  kiste(x, z, y = 0) { for (const [a, b, d] of [[0, -2, 0], [0, 2, 0], [-2, 0, 1], [2, 0, 1]]) this.setzen('wand', { x: x + a, y, z: z + b, d }); }
}

test('im Sprung landet die Treppe unter den Füßen', () => {
  for (const gier of [0, 1.57, 3.14, -1.57, 0.6]) for (const [x, z] of [[1, 1], [3.2, 2.2], [0.8, 3.4]]) {
    const q = new Platz(Object.assign(neuerKoerper(x, 0, z), { gier }));
    q.lauf(5, 16);
    assert.ok(!q.k.boden && q.k.y > 0.5);
    const t = q.bauen('rampe');
    assert.ok(t && t.x === 2 && t.z === 2 && t.y === 0, JSON.stringify(t));
    q.lauf(20);
    assert.ok(Math.abs(q.k.y - Raum.flaeche(q.r.teile.get(t.id).fs[0], q.k.x, q.k.z)) < 0.05, `y ${q.k.y}`);
    assert.ok(q.k.boden);
  }
});

test('am Boden mit geradem Blick geht die Treppe weiter nach vorn', () => {
  const q = new Platz(neuerKoerper(2, 0, 2)), t = q.bauen('rampe');
  assert.deepEqual([t.x, t.y, t.z], [2, 0, 6]);
  assert.equal(q.k.y, 0);
});

test('in der eigenen Kiste baut man sich ohne Verlassen nach oben', () => {
  const q = new Platz(neuerKoerper(1.4, 0, 2.6));
  q.kiste(2, 2);
  const t = q.bauen('rampe');
  assert.deepEqual([t.x, t.y, t.z], [2, 0, 2]);
  q.lauf(10);
  assert.ok(q.k.y > 0.5 && zelle(q.k.x) === 2 && zelle(q.k.z) === 2);
});

test('mit Springen und Blick nach unten kommt man Stockwerk für Stockwerk hoch', () => {
  const q = new Platz(Object.assign(neuerKoerper(2, 0, 2), { neig: -0.9 }));
  for (let n = 0; n < 6; n++) {
    q.lauf(1, 0);
    q.lauf(6, 16);
    const t = q.bauen('rampe');
    assert.ok(t && t.x === 2 && t.z === 2 && t.y === n * 3, `${n}: ${JSON.stringify(t)}`);
    q.lauf(12);
    assert.ok(q.k.boden && zelle(q.k.x) === 2 && zelle(q.k.z) === 2 && q.k.y > n * 3 + 1, `${n}: y ${q.k.y}`);
  }
  assert.ok(q.k.y > 16, String(q.k.y));
});

test('unter einer Decke bleibt man im Raum und rutscht nicht hindurch', () => {
  for (const z of [0.6, 1.4, 2, 2.6, 3.4]) for (const springen of [0, 5]) {
    const q = new Platz(Object.assign(neuerKoerper(2, 0, z), { neig: -0.8 }));
    q.kiste(2, 2);
    q.setzen('boden', { x: 2, y: 3, z: 2 });
    q.lauf(springen, 16);
    q.bauen('rampe');
    q.lauf(30);
    assert.ok(q.k.y + 1.8 <= 2.95, `z ${z} y ${q.k.y}`);
    assert.ok(zelle(q.k.x) === 2 && zelle(q.k.z) === 2, `${q.k.x} ${q.k.z}`);
    q.lauf(2, 0);
    q.lauf(6, 16);
    assert.equal(bauplatz(q.k, 'rampe', 0, q.r, q.plan).hoch, undefined);
  }
});

test('wer nach oben schaut oder nebenan steht, wird nicht mitgehoben', () => {
  const q = new Platz(neuerKoerper(2, 0, 0.4)), t = q.setzen('rampe', { x: 2, y: 3, z: 2, d: 2 });
  assert.equal(heben(q.k, t, q.r, 1), false);
  assert.equal(heben(q.k, t, q.r, 0), false);
  const n = neuerKoerper(7, 0, 2), u = q.setzen('rampe', { x: 2, y: 0, z: 2, d: 2 });
  assert.equal(heben(n, u, q.r, 1), false);
});

test('auf fast jedem Gelände lässt sich vor den Füßen bauen', () => {
  const w = weltBauen(7), r = new Raum(w.g), plan = new Map();
  w.teile.forEach((t, i) => { t.id = i + 1; r.hinein(t); });
  let s = 5, n = 0, gut = 0;
  const z = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  while (n < 1500) {
    const x = z() * 760 - 380, y = z() * 760 - 380, h = w.g.roh(x, y);
    if (h < 0.5 || w.g.loch(x, y) || w.g.steil(x, y) > 0.35 || r.nahe(x - 5, y - 5, x + 5, y + 5).length) continue;
    n++;
    const k = Object.assign(neuerKoerper(x, h, y), { gier: z() * 6.28 });
    if (['wand', 'rampe'].every((f) => darfBauen(bauplatz(k, f, 0, r, plan), f, r, plan))) gut++;
  }
  assert.ok(gut / n > 0.97, `${gut} von ${n}`);
});

test('der Server nimmt nur echte Plätze in Reichweite an', () => {
  const k = neuerKoerper(2, 0, 2);
  assert.ok(platzGueltig(k, 'rampe', [2, 0, 2, 1]) && platzGueltig(k, 'wand', [4, 0, 2, 1]) && platzGueltig(k, 'wand', [2, 3, 4, 0]) && platzGueltig(k, 'boden', [6, 0, 2, 0]));
  for (const [f, p] of [['rampe', [3, 0, 2, 1]], ['rampe', [2, 1, 2, 1]], ['rampe', [2, 0, 2, 4]], ['rampe', [42, 0, 2, 0]], ['rampe', [2, 9, 2, 0]], ['boden', [2, 0, 2, 1]], ['wand', [2, 0, 2, 0]], ['wand', [4, 0, 2, 0]], ['wand', [4, 0, 2, 3]], ['rampe', '2,0,2,1'], ['rampe', [2, 0, 2]], ['rampe', [NaN, 0, 2, 0]], ['rampe', null]]) assert.equal(platzGueltig(k, f, p), null, f + JSON.stringify(p));
});

test('im Match hebt die Treppe auf dem Server und kostet Baustoff', () => {
  const post = [], r = new Runde({ saat: 4, wartezeit: 0, modus: 'duell', plaetze: 2 });
  const a = r.beitreten({ name: 'A', senden: (m) => post.push(m) });
  r.beitreten({ name: 'B', senden: () => {} });
  r.start();
  const k = a.k, y0 = Math.round(k.y / 3) * 3, vor = a.mat.holz;
  Object.assign(k, { x: zelle(k.x), z: zelle(k.z), y: k.y + 0.8, boden: false, vy: 2, neig: -0.8 });
  r.befehl(a, { a: 'bau', f: 'rampe', s: 'holz', d: 0, p: [zelle(k.x), y0, zelle(k.z), 2], h: 0 });
  assert.equal(a.mat.holz, vor - 10);
  assert.ok(k.y > y0 + 1.4 && k.boden, String(k.y));
  const m = post.findLast((q) => q.e === 'teil');
  assert.equal(m.wer, a.id);
  Object.assign(k, { y: k.y + 0.8, boden: false, vy: 2 });
  r.zeit += 1;
  r.befehl(a, { a: 'bau', f: 'rampe', s: 'holz', d: 0, p: [zelle(k.x), y0 + 3, zelle(k.z), 2], h: 1 });
  assert.ok(k.y > y0 + 4.4, String(k.y));
  assert.equal(post.findLast((q) => q.e === 'teil').h, 2);
  assert.ok(a.bauwarte > r.zeit + 0.2);
  assert.ok(TEILNR.s_rampe_holz >= 0);
});
