import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { starten } from '../server/start.js';
import { Halle } from '../server/halle.js';
import { Konten } from '../server/konten.js';
import { Runde } from '../server/runde.js';
import { ALLTAG, WARE } from '../gemeinsam/katalog.js';
import { Raum } from '../gemeinsam/raum.js';
import { neuerKoerper, schritt, DT } from '../gemeinsam/bewegung.js';

const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const ordner = () => fs.mkdtempSync(path.join(os.tmpdir(), 'krone-'));

function halle(opt = {}) {
  const h = new Halle(new Konten(ordner()), { warten: 0, wartenPrivat: 0, ...opt });
  clearInterval(h.uhr);
  const an = async (besuch = false) => {
    const post = [], l = { senden: (o) => post.push(structuredClone(o)), schliessen() { l.weg = true; h.abschied(p); }, ping: 0, stau: false }, p = h.ankunft(l, '127.0.0.1', besuch);
    const m = { p, l, post, sag: (o) => h.nachricht(p, o), letzte: (e) => post.findLast((x) => x.e === e) };
    if (!besuch) await m.sag({ a: 'hallo', neu: true });
    return m;
  };
  return { h, an };
}

test('Besuch darf nur in die Gruppe, bekommt seinen Lohn mit und fliegt sauber raus', async () => {
  const { h, an } = halle(), a = await an(), b = await an(true), c = await an(true);
  await a.sag({ a: 'gruppe', tu: 'neu', code: 'ABCDEFG2', kennung: 'AAAABBBBCCCC' });
  assert.equal(a.letzte('gruppe').code, 'ABCDEFG2');
  assert.equal(a.letzte('gruppe').leute[0].kennung, 'AAAABBBBCCCC');
  for (const o of [{ a: 'hallo' }, { a: 'konto' }, { a: 'kaufen', id: 'felix' }, { a: 'entwickler', code: 'x' }, { a: 'anmelden', name: 'x', pass: 'y' }, { a: 'freunde', s: 'x' }, { a: 'lan', an: true }]) await b.sag(o);
  assert.deepEqual(b.post, []);
  await assert.rejects(b.sag({ a: 'besuch', name: 'Mia', code: 'FALSCH22' }), /nicht mehr/);
  await b.sag({ a: 'besuch', name: '<b>Mia</b>', kosmetik: { outfit: 'gibtsnicht', picke: 7, emotes: ['x'] }, code: 'ABCDEFG2', kennung: 'nicht gut' });
  await c.sag({ a: 'besuch', name: 'Jonas', kosmetik: { outfit: 'felix' }, code: 'ABCDEFG2', kennung: 'DDDDEEEEFFFF' });
  const g = a.letzte('gruppe');
  assert.deepEqual(g.leute.map((l) => l.name), [g.leute[0].name, 'Gast', 'Jonas']);
  assert.equal(WARE[g.leute[1].outfit].art, 'outfit');
  assert.equal(g.leute[2].outfit, 'felix');
  assert.deepEqual(g.leute.map((l) => l.kennung), ['AAAABBBBCCCC', '', 'DDDDEEEEFFFF']);
  assert.equal(new Set(g.leute.map((l) => l.nr)).size, 3);
  await b.sag({ a: 'gruppe', tu: 'neu' });
  await b.sag({ a: 'gruppe', tu: 'raus', i: 0 });
  await b.sag({ a: 'gruppe', tu: 'modus', modus: 'duo' });
  assert.equal(a.letzte('gruppe').leute.length, 3);
  assert.equal(a.letzte('gruppe').modus, undefined);
  await a.sag({ a: 'gruppe', tu: 'modus', modus: 'trupp' });
  assert.equal(c.letzte('gruppe').modus, 'trupp');
  await assert.rejects(b.sag({ a: 'spielen', modus: 'trupp' }), /Gruppenleitung/);
  await assert.rejects(a.sag({ a: 'spielen', modus: 'duo' }), /größeren/);
  await a.sag({ a: 'spielen', modus: 'trupp', privat: true, schwere: 2 });
  const r = a.p.runde;
  assert.equal(r, b.p.runde);
  assert.equal(r.schwere, 2);
  assert.ok(b.letzte('runde') && c.letzte('runde'));
  assert.ok(a.letzte('gruppe').leute.every((l) => l.im && l.id));
  for (let i = 0; i < 12; i++) h.rundeTakt(r);
  assert.equal(new Set([a, b, c].map((m) => m.p.t.team)).size, 1);
  const tr = c.post.filter((m) => m.e === 'b' && m.tr).at(-1).tr;
  assert.equal(tr.length, 3);
  assert.ok(tr.some((x) => x[1] === 'Gast'));
  const nr = c.p.t;
  h.ergebnis(nr, { modus: 'trupp', platz: 3, ausschaltungen: 2, punkte: 900 });
  assert.deepEqual(c.letzte('gutschrift').was, { modus: 'trupp', platz: 3, ausschaltungen: 2, punkte: 900 });
  await a.sag({ a: 'gruppe', tu: 'raus', i: 2 });
  assert.ok(c.l.weg);
  assert.deepEqual(c.post.slice(-3).map((m) => m.e).sort(), ['gruppe', 'hinaus', 'raus']);
  assert.ok(c.post.findLastIndex((m) => m.e === 'hinaus') < c.post.findLastIndex((m) => m.e === 'gruppe'));
  assert.equal(a.letzte('gruppe').leute.length, 2);
  h.abschied(a.p);
  assert.equal(b.letzte('gruppe').leitung, true);
});

test('Eine volle Gruppe nimmt niemanden mehr auf, unbekannte Codes meldet der Server zurück', async () => {
  const { an } = halle(), a = await an();
  await a.sag({ a: 'gruppe', tu: 'neu', code: 'ABCDEFG2' });
  for (let i = 0; i < 3; i++) await (await an(true)).sag({ a: 'besuch', name: 'Gast' + i, code: 'ABCDEFG2' });
  const d = await an(true), e = await an();
  await assert.rejects(d.sag({ a: 'besuch', name: 'Vier', code: 'ABCDEFG2' }), /voll/);
  await assert.rejects(e.sag({ a: 'gruppe', tu: 'bei', code: 'ABCDEFG2' }), /voll/);
  await e.sag({ a: 'gruppe', tu: 'bei', code: 'ZZZZZZZZ' });
  assert.equal(e.letzte('gruppefehlt').code, 'ZZZZZZZZ');
  await e.sag({ a: 'gruppe', tu: 'neu', code: 'zu kurz' });
  assert.match(e.letzte('gruppe').code, /^[0-9A-F]{6}$/);
});

test('Gutschriften von anderswo sind gedeckelt und gehen nur vom eigenen Gerät aus', async () => {
  const { h, an } = halle(), a = await an();
  await a.sag({ a: 'gutschrift', was: { modus: 'solo', platz: 1, punkte: 1e9, ausschaltungen: -4, dauer: 'x' } });
  assert.equal(a.p.k.stat.matches, 1);
  assert.equal(a.p.k.stat.siege, 1);
  assert.equal(a.p.k.stat.ausschaltungen, 0);
  assert.ok(a.p.k.punkte <= 12000 && a.p.k.punkte > 0, String(a.p.k.punkte));
  for (const was of [null, 5, {}, { modus: 'training', punkte: 5 }, { modus: '__proto__', punkte: 5 }]) await a.sag({ a: 'gutschrift', was });
  assert.equal(a.p.k.stat.matches, 1);
  a.p.adresse = '192.168.1.20';
  await a.sag({ a: 'gutschrift', was: { modus: 'solo', platz: 1, punkte: 50 } });
  assert.equal(a.p.k.stat.matches, 1);
  assert.equal(h.leute.size, 1);
});

test('Die Freundesliste liegt beim Konto, übersteht einen Neustart und bleibt klein', async () => {
  const o = ordner(), K = new Konten(o), { k, token } = K.gast();
  K.freundeMerken(k, '{"liste":[1]}');
  K.freundeMerken(k, 'x'.repeat(40001));
  K.freundeMerken(k, { a: 1 });
  assert.equal(new Konten(o).mitToken(token).freunde, '{"liste":[1]}');
  assert.equal(K.sicht(k).freunde, undefined);
});

test('Besuch kommt über den Server nur vom selben Gerät herein', async () => {
  const s = await starten({ port: 0, daten: ordner(), warten: 0.2, wartenPrivat: 0.2 });
  try {
    const auf = (pfad) => new Promise((gut) => { const w = new WebSocket(`ws://127.0.0.1:${s.port}${pfad}`); w.onopen = () => gut(w); w.onerror = () => gut(null); });
    const w = await auf('/spiel?besuch');
    assert.ok(w);
    assert.equal(await auf('/spiel?besuch=1'), null);
    await warte(50);
    assert.equal([...s.halle.leute][0].besuch, true);
    w.close();
  } finally { await s.schliessen(); }
});

test('Weniger verschiedene Skins für schwache Geräte, aber weiterhin volle Runden', () => {
  const r = new Runde({ saat: 5, modus: 'solo', plaetze: 60 });
  r.kleider = 10;
  r.auffuellen();
  const l = new Set(r.alle.map((t) => t.kos.outfit));
  assert.equal(r.alle.length, 60);
  assert.ok(l.size <= 10 && l.size >= 6, String(l.size));
  assert.ok([...l].some((x) => ALLTAG.includes(x)));
  const voll = new Runde({ saat: 5, modus: 'solo', plaetze: 60 });
  voll.auffuellen();
  assert.ok(new Set(voll.alle.map((t) => t.kos.outfit)).size > 15);
});

test('Der Daumenstick lenkt stufenlos, aber nie schneller und nie weiter als erlaubt', () => {
  const flach = new Raum({ hoehe: () => 0, roh: () => 0, steil: () => 0 });
  const lauf = (quer, t = 1) => { const k = neuerKoerper(0, 0, 0); for (let i = 0; i < 60; i++) schritt(k, { t, gier: 0.7, neig: 0, quer }, flach, DT); return [Math.atan2(k.x, k.z), Math.hypot(k.x, k.z)]; };
  const [w0, d0] = lauf(0), [w1, d1] = lauf(0.3);
  assert.ok(Math.abs(w0 - 0.7) < 0.01);
  assert.ok(Math.abs(Math.abs(w1 - w0) - 0.3) < 0.01, String(w1 - w0));
  assert.ok(Math.abs(d0 - d1) < 0.02);
  const r = new Runde({ saat: 9, modus: 'uebung', wartezeit: 0 }), t = r.beitreten({ name: 'A', konto: 'a', kosmetik: { outfit: 'rekrut_a', emotes: [] }, senden() {} });
  r.befehl(t, { a: 'e', l: [[1, 1, 0, 0, 9], [2, 1, 0, 0, -9], [3, 1, 0, 0, 'x'], [4, 1, 0, 0]] });
  assert.deepEqual(t.eingaben.map((e) => e.quer), [0.4, -0.4, 0, 0]);
});
