import test from 'node:test';
import assert from 'node:assert/strict';
import { Runde } from '../server/runde.js';
import { KRONE, INSEL, inselstand } from '../gemeinsam/katalog.js';
import { neuerKoerper } from '../gemeinsam/bewegung.js';

const lauf = (r, n) => { for (let i = 0; i < n && r.phase !== 'ende'; i++) r.schrittRunde(); };

test('Kronenjagd: sammeln, schmieden, verlieren, wiederkommen, halten, gewinnen', () => {
  const post = [], ende = [], r = new Runde({ saat: 5, modus: 'krone', plaetze: 3, wartezeit: 0, melden: (t, e) => ende.push(e) });
  const a = r.beitreten({ name: 'A', senden: (m) => post.push(m) }), b = r.beitreten({ name: 'B', senden: () => {} });
  r.beitreten({ name: 'C', bot: true }).hirn.denken = () => {};
  r.start();
  r.flug.t = r.flug.dauer;
  r.phase = 'kampf';
  for (const t of r.alle) { t.imFlug = false; t.k = neuerKoerper(40, r.welt.g.hoehe(40, 0), 0); }
  assert.equal(r.krone.splitter.size, KRONE.offen);
  for (let i = 0; i < KRONE.splitter; i++) { const s = [...r.krone.splitter.values()][0]; a.k = neuerKoerper(s.x, s.y, s.z); lauf(r, 1); }
  assert.equal(a.splitter, KRONE.splitter);
  assert.equal(r.krone.bild(a).n, 3);
  a.k = neuerKoerper(5, r.krone.y, 0);
  lauf(r, KRONE.schmieden * 20 + 2);
  assert.equal(r.krone.krone.traeger, a);
  assert.equal(r.krone.splitter.size, 0);
  lauf(r, 200);
  const zeit = r.krone.zeiten.get(a.team);
  assert.ok(zeit > 9 && zeit < 11);
  r.schaden(a, 999, b, 'pistole');
  assert.equal(b.stat.ausschaltungen, 1);
  assert.ok(!a.lebt && !r.krone.krone.traeger && a.wieder);
  const k = r.krone.krone;
  b.k = neuerKoerper(k.x, k.y, k.z);
  lauf(r, 40);
  assert.equal(r.krone.krone.traeger, b);
  lauf(r, KRONE.wieder * 20);
  assert.ok(a.lebt && a.k.modus === 'luft' && a.inv[0].art === 'sturmgewehr');
  lauf(r, KRONE.halten * 20 + 5);
  assert.equal(r.phase, 'ende');
  assert.equal(b.platz, 1);
  assert.equal(a.platz, 2);
  assert.equal(ende.length, 2);
  assert.ok(post.some((m) => m.e === 'sieg'));
});

test('Kronenjagd: Bots spielen das Ziel zu Ende, Verlassen im Aus wird gewertet', () => {
  const ende = [], r = new Runde({ saat: 11, modus: 'krone', plaetze: 60, wartezeit: 0, schwere: 2, melden: (t, e) => ende.push(e) });
  const a = r.beitreten({ name: 'A', senden: () => {} });
  let geschmiedet = 0, wechsel = 0;
  const alt = r.ereignis.bind(r);
  r.ereignis = (e, an) => { if (e.e === 'krone' && e.frisch) geschmiedet = r.zeit; if (e.e === 'krone') wechsel++; alt(e, an); };
  lauf(r, 20 * 240);
  r.verlassen(a);
  assert.equal(ende.length, 1);
  lauf(r, 20 * 700);
  console.log('geschmiedet nach', Math.round(geschmiedet), 'Kronenwechsel', wechsel, 'Beute', r.beute.size, 'lebend', r.lebend.length);
  assert.equal(r.phase, 'ende');
  assert.ok(geschmiedet > 0);
});

test('Die Insel wird Ort für Ort befreit', () => {
  assert.equal(inselstand(0), 0);
  assert.equal(inselstand(INSEL[0].ab), 1);
  assert.equal(inselstand(INSEL.at(-1).ab), 11);
});
