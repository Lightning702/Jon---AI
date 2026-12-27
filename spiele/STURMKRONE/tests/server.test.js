import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { starten } from '../server/start.js';
import { Konten } from '../server/konten.js';
import { Runde } from '../server/runde.js';
import { Halle } from '../server/halle.js';
import { PUNKTE } from '../gemeinsam/katalog.js';

const ordner = () => fs.mkdtempSync(path.join(os.tmpdir(), 'krone-'));
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
async function gast(port, token) {
  const w = new WebSocket(`ws://127.0.0.1:${port}/spiel`), post = [];
  w.onmessage = (m) => post.push(JSON.parse(m.data));
  await new Promise((g, s) => { w.onopen = g; w.onerror = s; });
  const c = { w, post, sag: (o) => w.send(JSON.stringify(o)), async bis(e, f = () => true) { for (let i = 0; i < 400; i++) { const j = post.findLastIndex((m) => m.e === e && f(m)); if (j >= 0) return post[j]; await warte(10); } throw new Error('kein ' + e + ': ' + JSON.stringify(post.slice(-3)).slice(0, 300)); } };
  c.sag({ a: 'hallo', token });
  await c.bis('konto');
  return c;
}

test('Konten: Kauf, Ausrüstung, Entwicklerrecht und Neustart', async () => {
  const o = ordner(), K = new Konten(o), { k, token } = K.gast();
  assert.throws(() => K.kaufen(k, 'felix'), /fehlen/);
  assert.throws(() => K.kaufen(k, '__proto__'), /gibt es nicht/);
  assert.throws(() => K.ausruesten(k, { outfit: 'felix' }), /gehört dir nicht/);
  assert.throws(() => K.alles(k), /Entwickler/);
  assert.throws(() => K.entwickler(k, 'falsch', 'a'), /stimmt nicht/);
  const code = fs.readFileSync(K.codeDatei, 'utf8').trim();
  K.entwickler(k, code, 'a');
  const { k: b } = K.gast();
  assert.throws(() => K.entwickler(b, code, 'b'), /stimmt nicht/);
  K.kaufen(k, 'felix');
  assert.equal(k.punkte, 0);
  K.ausruesten(k, { outfit: 'felix' });
  await K.registrieren(k, 'Testkrone', 'geheim-geheim');
  const N = new Konten(o), n = N.mitToken(token);
  assert.equal(n.ausruestung.outfit, 'felix');
  assert.ok(n.entwickler);
  assert.equal((await N.anmelden('testkrone', 'geheim-geheim', 'c')).k.id, k.id);
  await assert.rejects(N.anmelden('testkrone', 'falsch-falsch', 'c'));
  for (let i = 0; i < 6; i++) await N.anmelden('testkrone', 'x', 'd').catch(() => {});
  await assert.rejects(N.anmelden('testkrone', 'geheim-geheim', 'd'), /Zu viele/);
});

test('Ausschaltung gibt genau 100 Punkte', () => {
  const r = new Runde({ saat: 3, wartezeit: 0, modus: 'schnell' });
  const post = [], a = r.beitreten({ name: 'A', senden: (m) => post.push(m) }), b = r.beitreten({ name: 'B', senden: () => {} });
  r.start();
  for (const t of [a, b]) { t.imFlug = false; t.k.modus = 'fuss'; }
  r.schaden(b, 999, a, 'pistole');
  assert.equal(PUNKTE.ausschaltung, 100);
  assert.equal(a.stat.punkte, 100);
  assert.equal(a.stat.ausschaltungen, 1);
  assert.ok(!b.lebt && r.lebend.length === 99 && r.alle.length === 100);
  r.schaden(b, 999, a, 'pistole');
  assert.equal(a.stat.punkte, 100);
});

test('Schuss, Schild, Bauen, Truhe und Fahrzeug wirken auf dem Server', () => {
  const r = new Runde({ saat: 4, wartezeit: 0, modus: 'uebung', plaetze: 2 });
  const a = r.beitreten({ name: 'A', senden: () => {} }), b = r.beitreten({ name: 'B', bot: true });
  r.start();
  r.phase = 'kampf';
  const x = 0, z = 20;
  for (const [t, dz] of [[a, 0], [b, 12]]) { t.imFlug = false; Object.assign(t.k, { x, y: 6, z: z + dz, modus: 'fuss', gier: 0, neig: 0, boden: true }); t.spur = []; }
  b.schild = 50;
  a.inv[0] = { art: 'sturmgewehr', stufe: 0, mag: 30 };
  a.slot = 1;
  Object.assign(a.k, { zielt: true, gier: 0.032, neig: -0.06 });
  for (let i = 0; i < 4; i++) { a.warte = 0; a.rueck = 0; r.feuern(a); }
  assert.ok(b.schild < 50, 'Treffer');
  assert.equal(a.inv[0].mag, 26);
  const holz = a.mat.holz;
  const teil = r.bauen(a, 'wand', 'holz', 0);
  assert.ok(teil && a.mat.holz === holz - 10);
  for (const falsch of ['tuer', 511, 56, -1, null, {}]) assert.equal(r.aendern(a, teil.id, falsch), false);
  assert.equal(r.aendern({ ...a, team: 'fremd' }, teil.id, 18), false);
  assert.equal(r.aendern({ ...a, k: { ...a.k, x: a.k.x + 30 } }, teil.id, 18), false);
  assert.ok(r.aendern(a, teil.id, 27));
  assert.equal(r.willkommen(a).teile.find((q) => q[0] === teil.id)[6], 27);
  assert.ok(r.aendern(a, teil.id, 18));
  r.teilSchaden(teil, 9999, b);
  assert.ok(!r.raum.teile.has(teil.id) && r.plan.size === 0);
  const c = r.truhen[0], vor = r.beute.size;
  Object.assign(a.k, { x: c.x, y: c.y, z: c.z + 1 });
  assert.ok(r.oeffnen(a, c.id) && r.beute.size > vor);
  assert.ok(!r.oeffnen(a, c.id));
  const f = r.kapselOeffnen(a, r.kapseln[0]);
  assert.equal(a.sitz.wagen, f.id);
  a.eingaben = [];
  const fx = f.x, fz = f.z;
  for (let i = 0; i < 60; i++) { f.eingabe = { t: 1 }; f.dt = 0.05; r.wagenSchritt(f, 0.05); }
  assert.ok(Math.hypot(f.x - fx, f.z - fz) > 3);
  r.aussteigen(a);
  assert.equal(a.sitz, null);
});

test('zwei Menschen im selben Match, Bots füllen auf 100 auf, fremde Herkunft fliegt raus', async () => {
  const s = await starten({ port: 0, daten: ordner(), warten: 0.6, wartenPrivat: 0.2 });
  try {
    const a = await gast(s.port), b = await gast(s.port);
    a.sag({ a: 'gruppe', tu: 'neu' });
    const g = await a.bis('gruppe', (m) => m.code);
    b.sag({ a: 'gruppe', tu: 'bei', code: g.code });
    await a.bis('gruppe', (m) => m.leute.length === 2);
    a.sag({ a: 'spielen', modus: 'duo' });
    const ra = await a.bis('runde'), rb = await b.bis('runde');
    assert.equal(ra.nr, rb.nr);
    await a.bis('b');
    const r = [...s.halle.runden][0];
    assert.equal(r.alle.length, 100);
    assert.equal(r.nachId.get(ra.id).team, r.nachId.get(rb.id).team);
    a.sag({ a: 'e', l: [[1, 16, 0, 0]] });
    await warte(1300);
    a.sag({ a: 'e', l: [[2, 0, 0, 0], [3, 16, 0, 0]] });
    await a.bis('b', (m) => m.f && m.f[4] === 0);
    a.sag({ a: 'verlassen' });
    await a.bis('raus');
    const antwort = await fetch(`http://127.0.0.1:${s.port}/..%2fserver%2fstart.js`);
    assert.ok([403, 404].includes(antwort.status));
    const { default: http } = await import('node:http');
    const abgewiesen = await new Promise((gut) => {
      const q = http.request({ port: s.port, host: '127.0.0.1', path: '/spiel', headers: { connection: 'Upgrade', upgrade: 'websocket', 'sec-websocket-key': 'AAAAAAAAAAAAAAAAAAAAAA==', 'sec-websocket-version': 13, origin: 'http://boese.example' } });
      q.on('upgrade', () => gut(false));
      q.on('error', () => gut(true));
      q.end();
    });
    assert.ok(abgewiesen);
    a.w.close(); b.w.close();
  } finally { await s.schliessen(); }
});

test('Bei voller Leitung wartet der Server mit Bildern, statt Neuigkeiten zu verlieren', () => {
  const post = [], h = new Halle({ mitToken: () => ({ id: 1, name: 'A', ausruestung: {} }), sicht: () => ({ e: 'konto' }), merken() {}, match: () => ({ lohn: [] }), s: { konten: new Map() } }, { wartenPrivat: 0 });
  clearInterval(h.uhr);
  const l = { senden: (m) => post.push(m), schliessen() {}, ping: 0, stau: true }, p = h.ankunft(l, '127.0.0.1');
  p.k = { id: 1, name: 'A', ausruestung: {} };
  h.spielen(p, { modus: 'training' });
  for (let i = 0; i < 25; i++) h.rundeTakt(p.runde);
  assert.equal(p.runde.phase, 'kampf');
  assert.equal(post.filter((m) => m.e === 'b').length, 0);
  l.stau = false;
  h.rundeTakt(p.runde);
  const b = post.filter((m) => m.e === 'b');
  assert.equal(b.length, 1);
  assert.ok(b[0].neu.some((s) => s[0] === p.t.id), 'der eigene Steckbrief kommt im ersten Bild an');
  h.verlassen(p);
});
