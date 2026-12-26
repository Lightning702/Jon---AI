import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Konten } from '../server/konten.js';
import { Halle } from '../server/halle.js';
import { WAREN } from '../gemeinsam/katalog.js';

const warten = (ms) => new Promise((r) => setTimeout(r, ms));
async function kommen(halle, token, adresse = '127.0.0.1') {
  const post = [], l = { senden: (m) => post.push(m), schliessen() {} }, p = halle.ankunft(l, adresse);
  l.empfang({ a: 'hallo', token });
  await warten(5);
  return { p, l, post, letzte: (e) => post.filter((m) => m.e === e).at(-1) };
}

test('Outfit bleibt nach Neustart, auch ohne Kennung, und ist im Match angezogen', async () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'krone-')), wahl = WAREN.filter((w) => w.art === 'outfit' && w.start).at(-1).id;
  let k = new Konten(d), h = new Halle(k);
  const a = await kommen(h);
  const id = a.p.k.id;
  a.l.empfang({ a: 'ausruesten', was: { outfit: wahl } });
  await warten(5);
  assert.equal(a.letzte('konto').ausruestung.outfit, wahl);
  h.schliessen();
  k = new Konten(d);
  h = new Halle(k);
  const b = await kommen(h, a.letzte('token').token);
  assert.equal(b.p.k.id, id);
  assert.equal(b.letzte('konto').ausruestung.outfit, wahl);
  h.abschied(b.p);
  const c = await kommen(h);
  assert.equal(c.p.k.id, id);
  assert.equal(c.letzte('konto').ausruestung.outfit, wahl);
  c.l.empfang({ a: 'spielen', modus: 'uebung', privat: true });
  await warten(30);
  assert.equal(c.p.t.kos.outfit, wahl);
  const fremd = await kommen(h, null, '192.168.0.9');
  assert.notEqual(fremd.p.k.id, id);
  h.schliessen();
});
