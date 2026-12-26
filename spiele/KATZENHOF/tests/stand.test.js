import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../client/stand.js';

test('Alle Spuren und Bauplätze sind erreichbar', () => {
  const s = K.neuerStand(), da = new Set(), l = [[14, 13]];
  while (l.length) {
    const [x, y] = l.pop(), k = `${x},${y}`;
    if (da.has(k) || !K.frei(s, x + 0.5, y + 0.5)) continue;
    da.add(k);
    l.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  for (const [id, [x, y]] of Object.entries(K.SPUREN)) assert.ok(da.has(`${x},${y}`), id);
  for (let y = 8; y <= 11; y++) for (let x = 22; x <= 30; x++) assert.ok(da.has(`${x},${y}`));
  for (const o of K.RUND) assert.ok([...da].some((k) => { const [x, y] = k.split(',').map(Number); return Math.hypot(x + 0.5 - o.x, y + 0.5 - o.y) < o.r + 1; }), o.id);
});

test('Säen, gießen, schlafen, ernten', () => {
  const s = K.neuerStand();
  assert.equal(K.saeen(s, 2, 5).ok, false);
  assert.equal(K.saeen(s, 24, 9).ok, true);
  assert.equal(K.saeen(s, 24, 9).ok, false);
  assert.equal(K.ernten(s, 24, 9).ok, false);
  K.schlafen(s);
  assert.equal(s.pflanzen.get('24,9').stufe, 0);
  for (let i = 0; i < 2; i++) { assert.ok(K.giessen(s, 24, 9).ok); assert.equal(K.giessen(s, 24, 9).ok, false); K.schlafen(s); }
  assert.ok(K.ernten(s, 24, 9).ok);
  assert.equal(s.vorrat.minze, 2);
});

test('Streicheln bringt keine Münzen mehr am laufenden Band', () => {
  const s = K.neuerStand(), m = s.katzen[0];
  m.herz = 2;
  for (let i = 0; i < 200; i++) K.katzeTun(s, m);
  assert.equal(s.muenzen, 0);
  assert.equal(m.herz, 3);
  assert.equal(s.vorrat.futter, 1);
});

test('Der Händler kauft nur bis zur Tagesgrenze', () => {
  const s = K.neuerStand();
  s.vorrat.futter = 50;
  while (K.verkaufen(s, 'futter').ok);
  assert.equal(s.muenzen, K.HAENDLER);
  K.schlafen(s);
  assert.ok(K.verkaufen(s, 'futter').ok);
});

test('Alter Spielstand bleibt erhalten, kaputter wird verworfen', () => {
  const b = K.hofBoden();
  b[5][5] = K.ERDE;
  b[7][18] = K.ERDE;
  const alt = JSON.stringify({ tag: 9, muenzen: 13, vorrat: { minze: 3, weizen: 1, futter: 4 }, gebaut: { zaun: true }, schritt: 8, stat: { gehackt: 2, geerntet: 5, futter: 1 }, pflanzen: [['24,9', { sorte: 'weizen', stufe: 3, nass: false }], ['1,1', { sorte: 'weizen', stufe: 1 }], ['5,5', { sorte: 'quark' }]], boden: b, katzen: [{ id: 'mimi', name: 'Mimi', herz: 3, satt: 0.4, x: 100, y: 120 }] });
  const s = K.lesen(alt);
  assert.equal(s.tag, 9);
  assert.equal(s.muenzen, 13);
  assert.equal(s.boden[5][5], K.ERDE);
  assert.equal(s.boden[7][18], K.HAUS);
  assert.equal(s.pflanzen.size, 1);
  assert.deepEqual(s.katzen.map((k) => [k.id, k.herz]), [['mimi', 3], ['ruru', 0]]);
  assert.ok(K.fuehrt(s, s.katzen[0]));
  assert.deepEqual(K.schreiben(K.lesen(K.schreiben(s))), K.schreiben(s));
  assert.equal(K.lesen('{kaputt'), null);
  assert.equal(K.lesen('null'), null);
  assert.equal(K.lesen(null), null);
});

test('Das ganze Spiel lässt sich bis zum Fest durchspielen', () => {
  const s = K.neuerStand();
  let tage = 0;
  while (!K.festBereit(s) && tage < 60) {
    tage++;
    K.aufgabe(s);
    let n = 0;
    for (let y = 8; y <= 11; y++) for (let x = 22; x <= 30 && n < 16; x++, n++) {
      if (K.ernten(s, x, y).ok || !s.pflanzen.has(`${x},${y}`)) { s.sorte = n % 2 ? 'weizen' : 'minze'; assert.ok(K.saeen(s, x, y).ok); }
      K.giessen(s, x, y);
    }
    while (s.vorrat.futter < 6 && K.futterMachen(s).ok);
    for (const k of s.katzen) { K.katzeTun(s, k); if (K.fuehrt(s, k)) { const [x, y] = K.SPUREN[k.id]; assert.equal(K.spurHier(s, x, y).id, k.id); assert.ok(K.ausgraben(s, k).ok); } }
    for (const w of ['futter', 'minze', 'weizen']) while (s.vorrat[w] > 3 && K.verkaufen(s, w).ok);
    for (const b of K.BAUTEN) K.bauen(s, b.id);
    K.schlafen(s, () => 0.3);
  }
  assert.ok(K.festBereit(s));
  assert.ok(tage >= 6 && tage <= 25, `${tage} Tage`);
  console.log('Tage bis zum Fest:', tage);
});
