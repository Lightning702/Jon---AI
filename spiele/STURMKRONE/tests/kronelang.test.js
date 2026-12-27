import test from 'node:test';
import assert from 'node:assert/strict';
import { Runde } from '../server/runde.js';

const lauf = (r, n) => { for (let i = 0; i < n && r.phase !== 'ende'; i++) r.schrittRunde(); };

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
