import test from 'node:test';
import assert from 'node:assert/strict';
import { Runde } from '../server/runde.js';
import { DUELL, WAFFEN } from '../gemeinsam/katalog.js';
import { neuerKoerper, schritt } from '../gemeinsam/bewegung.js';
import { Raum } from '../gemeinsam/raum.js';

const still = () => {};

test('Duell: Runden bis fünf Siege, hundert Punkte je Ausschaltung, alles wird zurückgesetzt', () => {
  const post = [], r = new Runde({ saat: 5, modus: 'duell', plaetze: 2, wartezeit: 0, schwere: 0 });
  const a = r.beitreten({ name: 'A', senden: (m) => post.push(m) }), b = r.beitreten({ name: 'B', senden: still });
  r.schrittRunde();
  assert.equal(r.welt.art, 'arena');
  assert.equal(r.phase, 'kampf');
  for (let n = 0; n < DUELL.siege; n++) {
    assert.ok(a.lebt && b.lebt && a.schild === 100 && a.k.modus === 'fuss');
    r.schaden(b, 999, a, 'pistole');
    assert.ok(b.lebt, 'Vorlauf schützt');
    for (let i = 0; i < 70; i++) r.schrittRunde();
    r.bauen(a, 'wand', 'holz', 0);
    r.schaden(b, 999, a, 'pistole');
    assert.ok(!b.lebt);
    for (let i = 0; i < 80; i++) r.schrittRunde();
  }
  assert.equal(r.phase, 'ende');
  assert.equal(a.stat.ausschaltungen, DUELL.siege);
  assert.equal(a.stat.punkte, DUELL.siege * 100 + 60 + 0);
  assert.equal(r.plan.size > 1, false);
  assert.ok(post.some((m) => m.e === 'ergebnis' && m.platz === 1));
});

test('Duell gegen Bot läuft durch und Verlassen beendet es', () => {
  const r = new Runde({ saat: 9, modus: 'duell', plaetze: 2, wartezeit: 0, schwere: 3 });
  const a = r.beitreten({ name: 'A', senden: still });
  for (let i = 0; i < 20 * 300 && r.phase !== 'ende'; i++) r.schrittRunde();
  assert.equal(r.phase, 'ende', 'ein starker Bot schlägt eine Figur, die nur steht');
  const q = new Runde({ saat: 9, modus: 'duell', plaetze: 2, wartezeit: 0 });
  const c = q.beitreten({ name: 'C', senden: still });
  q.beitreten({ name: 'D', senden: still });
  q.schrittRunde();
  q.verlassen(c);
  assert.equal(q.phase, 'ende');
  assert.equal(a.stat.ausschaltungen < 5, true);
});

test('Waffen lassen sich gezielt aufheben und bei vollem Inventar tauschen', () => {
  const post = [], r = new Runde({ saat: 4, modus: 'uebung', plaetze: 2, wartezeit: 0 });
  const a = r.beitreten({ name: 'A', senden: (m) => post.push(m) });
  r.beitreten({ name: 'B', bot: true });
  r.start();
  r.phase = 'kampf';
  a.imFlug = false;
  Object.assign(a.k, neuerKoerper(0, 6, 20));
  a.inv = [null, null, null, null, null];
  r.beute.clear();
  r.legen([{ art: 'mp', stufe: 2, mag: 30 }], 1, 6, 21);
  r.legen([{ art: 'sturmgewehr', stufe: 4, mag: 30 }], -1, 6, 21);
  const [m, s] = [...r.beute.keys()];
  r.befehl(a, { a: 'nutzen', id: s });
  assert.equal(a.inv[0].art, 'sturmgewehr');
  assert.equal(a.slot, 1);
  assert.ok(post.some((q) => q.e === 'griff' && q.b === s));
  for (let i = 1; i < 5; i++) a.inv[i] = { art: 'pistole', stufe: 0, mag: 14 };
  r.waehlen(a, 3);
  r.waehlen(a, 0);
  r.befehl(a, { a: 'nutzen', id: m });
  assert.equal(a.inv[2].art, 'mp');
  assert.ok([...r.beute.values()].some((q) => q.art === 'pistole'));
  assert.ok(WAFFEN[a.inv[2].art]);
});

test('Leicht schont Menschen und heilt nach, Schwer nicht', () => {
  const wert = (schwere) => {
    const r = new Runde({ saat: 3, modus: 'solo', wartezeit: 0, schwere, plaetze: 6 });
    const a = r.beitreten({ name: 'A', senden: still }), b = r.beitreten({ name: 'B', bot: true });
    r.start();
    r.phase = 'kampf';
    a.imFlug = false;
    a.k.modus = 'fuss';
    r.schaden(a, 50, b, 'pistole');
    const nach = a.leben;
    r.zeit += 10;
    for (let i = 0; i < 40; i++) r.teilnehmer(a, 0.05);
    return [nach, a.leben];
  };
  const l = wert(0), s = wert(3);
  assert.ok(l[0] > 80 && l[1] > l[0], String(l));
  assert.ok(s[0] === 50 && s[1] === 50, String(s));
});

test('Rutschen ist schneller als Laufen und klingt ab', () => {
  const r = new Raum({ hoehe: () => 0, roh: () => 0, steil: () => 0 }), k = neuerKoerper();
  for (let i = 0; i < 40; i++) schritt(k, { t: 65, gier: 0, neig: 0 }, r);
  let hoch = 0;
  for (let i = 0; i < 12; i++) { schritt(k, { t: 33, gier: 0, neig: 0 }, r); hoch = Math.max(hoch, k.vz); }
  assert.ok(hoch > 7.3, String(hoch));
  for (let i = 0; i < 60; i++) schritt(k, { t: 33, gier: 0, neig: 0 }, r);
  assert.ok(k.vz < 3, String(k.vz));
});

test('Klettern zieht an Kanten hoch, aber nicht über volle Wände', () => {
  const lauf = (hoch) => {
    const r = new Raum({ hoehe: (x, z) => (z > 3 ? hoch : 0), roh: () => 0, steil: () => 0 }), k = neuerKoerper();
    for (let i = 0; i < 110; i++) schritt(k, { t: i % 34 < 26 ? 17 : 1, gier: 0, neig: 0 }, r);
    return k;
  };
  const a = lauf(2.2), b = lauf(3.1);
  assert.ok(a.y >= 2.1 && a.z > 3.2, `${a.y} ${a.z}`);
  assert.ok(b.y < 2.9, `${b.y} ${b.z}`);
});
