import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { starten } from '../server/start.js';
import { Konten } from '../server/konten.js';
import { Angebot } from '../server/angebot.js';
import { WAREN, WARE, tagesangebote } from '../gemeinsam/katalog.js';
import { SPIELPASS, STUFENZAHL, EP_STUFE, stufeVon, epBis, epVon } from '../gemeinsam/spielpass.js';

const HIER = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ordner = () => fs.mkdtempSync(path.join(os.tmpdir(), 'krone-'));
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const spiel = (mehr = {}) => ({ modus: 'solo', platz: 1, punkte: 0, ausschaltungen: 20, dauer: 600, splitter: 0, orte: 11, schaden: 0, truhen: 0, gebaut: 0, geerntet: 0, gefahren: 0, geheilt: 0, schuesse: 0, treffer: 0, ...mehr });
const PASSWAREN = SPIELPASS.stufen.filter((w) => typeof w === 'string');
const alsEntwickler = (K, k) => K.entwickler(k, fs.readFileSync(K.codeDatei, 'utf8').trim(), 'test');

test('Spielpass: 30 Stufen, alle fünf ein Skin, alles exklusiv und mit Bild und Modell', () => {
  assert.equal(SPIELPASS.stufen.length, STUFENZAHL);
  assert.equal(SPIELPASS.preis, 1000);
  SPIELPASS.stufen.forEach((w, i) => assert.equal(WARE[w]?.art === 'outfit', i % 5 === 4, `Stufe ${i + 1}`));
  assert.equal(new Set(PASSWAREN).size, PASSWAREN.length);
  assert.deepEqual([...PASSWAREN].sort(), WAREN.filter((w) => w.exklusiv).map((w) => w.id).sort());
  for (const id of PASSWAREN) {
    const w = WARE[id];
    assert.ok(w.exklusiv && !w.start, id);
    assert.ok(fs.existsSync(path.join(HIER, 'oeffentlich', 'bilder', id + '.webp')), 'Bild ' + id);
    if (w.art === 'outfit') assert.ok(fs.existsSync(path.join(HIER, 'oeffentlich', 'modelle', 'figuren', id + '.glb')), 'Modell ' + id);
    if (w.form) assert.ok(fs.existsSync(path.join(HIER, 'oeffentlich', 'modelle', 'wagen', w.form + '.glb')), 'Modell ' + id);
  }
  for (const art of ['emote', 'fahrzeug', 'picke', 'gleiter', 'ruecken', 'schuhe', 'waffenlack', 'landung', 'sieg']) assert.ok(PASSWAREN.some((id) => WARE[id].art === art), art);
});

test('Exklusives gibt es weder im Shop noch in den Tagesangeboten', () => {
  for (let t = 0; t < 800; t++) for (const a of tagesangebote(t)) assert.ok(!WARE[a.id].exklusiv, a.id);
  const K = new Konten(ordner()), { k } = K.gast();
  k.punkte = 1e6;
  for (const id of PASSWAREN) assert.throws(() => K.kaufen(k, id), /nur im Spielpass/);
  assert.equal(k.punkte, 1e6);
  const s = K.sicht(k);
  for (const id of PASSWAREN) assert.ok(s.nicht.includes(id));
  assert.equal(s.nicht.length, PASSWAREN.length);
  K.kaufen(k, 'felix');
  assert.ok(k.besitz.includes('felix'));
});

test('Spielpass kostet 1000 Punkte und gibt alles Erspielte sofort, danach Stufe für Stufe', () => {
  const o = ordner(), K = new Konten(o), { k, token } = K.gast(), frei = k.besitz.length;
  k.punkte = 999;
  assert.throws(() => K.passKaufen(k), /fehlen 1 Punkte/);
  let p;
  for (let i = 0; i < 3; i++) p = K.match(k, spiel()).pass;
  assert.equal(p.da, false);
  assert.deepEqual(p.neu, []);
  assert.ok(p.stufe >= 5 && p.stufe < 20, 'Stufe ' + p.stufe);
  assert.equal(k.besitz.length, frei);
  k.punkte = 1000;
  const neu = K.passKaufen(k), bis = SPIELPASS.stufen.slice(0, p.stufe);
  assert.equal(neu.length, p.stufe);
  assert.equal(k.punkte, bis.filter((w) => typeof w === 'number').reduce((a, b) => a + b, 0));
  SPIELPASS.stufen.forEach((w, i) => typeof w === 'string' && assert.equal(k.besitz.includes(w), i < p.stufe, w));
  assert.throws(() => K.passKaufen(k), /schon/);
  const stand = k.punkte;
  K.sicht(k);
  assert.equal(k.punkte, stand);
  const N = new Konten(o), n = N.mitToken(token);
  assert.equal(n.spielpass.ep, k.spielpass.ep);
  let gesamt = 0, runden = 0;
  while (stufeVon(n.spielpass.ep) < STUFENZAHL) { const e = N.match(n, spiel()).pass; assert.ok(e.da); gesamt += e.neu.length; assert.ok(++runden < 40); }
  assert.equal(gesamt, STUFENZAHL - p.stufe);
  for (const id of PASSWAREN) assert.ok(n.besitz.includes(id), id);
  const mit = n.punkte;
  assert.deepEqual(N.match(n, spiel()).pass.neu, []);
  assert.ok(n.punkte - mit < 1000);
  N.ausruesten(n, { outfit: 'sturmkaiser', fahrzeug: 'auto_kaiser' });
  assert.equal(n.ausruestung.outfit, 'sturmkaiser');
});

test('EP und Stufen', () => {
  assert.equal(stufeVon(0), 1);
  assert.equal(stufeVon(EP_STUFE - 1), 1);
  assert.equal(stufeVon(EP_STUFE), 2);
  assert.equal(stufeVon(1e9), STUFENZAHL);
  for (let s = 1; s <= STUFENZAHL; s++) assert.equal(stufeVon(epBis(s)), s);
  assert.equal(epVon(spiel({ modus: 'uebung' })), 0);
  assert.ok(epVon(spiel({ platz: 100, dauer: 20, ausschaltungen: 0, orte: 0 })) < 60);
  assert.ok(epVon(spiel({ platz: 40, ausschaltungen: 2, orte: 3 })) > 150);
  assert.ok(epVon(spiel()) > epVon(spiel({ platz: 30 })));
  assert.ok(epVon(spiel({ ausschaltungen: 1e9, splitter: 1e9, orte: 1e9 })) < 2000);
  const K = new Konten(ordner()), { k } = K.gast();
  assert.equal(K.match(k, spiel({ modus: 'uebung' })).pass, null);
});

test('Nur das Entwicklerkonto bestimmt Shop und Spielpass', () => {
  const o = ordner(), K = new Konten(o), { k } = K.gast(), { k: g } = K.gast();
  g.punkte = 1e6;
  for (const m of [{ tu: 'shop', id: 'felix', an: false }, { tu: 'stufe', i: 0, was: null }, { tu: 'pass', preis: 0 }, { tu: 'saison' }, { tu: 'standard', was: 'shop' }, { tu: 'fueralle' }]) assert.throws(() => K.angebotAendern(g, m), /Entwicklerkonto/);
  alsEntwickler(K, k);
  K.angebotAendern(k, { tu: 'shop', id: 'felix', an: false });
  assert.throws(() => K.kaufen(g, 'felix'), /nicht im Item-Shop/);
  assert.ok(K.sicht(g).nicht.includes('felix'));
  K.angebotAendern(k, { tu: 'shop', id: 'felix', an: true });
  K.kaufen(g, 'felix');
  const alle = WAREN.filter((w) => !w.start).map((w) => w.id);
  K.angebotAendern(k, { tu: 'shop', ids: alle, an: false });
  assert.equal(K.angebote().length, 0);
  assert.equal(K.sicht(g).nicht.length, alle.length);
  K.angebotAendern(k, { tu: 'shop', ids: ['picke_eis', 'gleiter_ufo'], an: true });
  assert.deepEqual(K.angebote().map((a) => a.id).sort(), ['gleiter_ufo', 'picke_eis']);
  K.angebotAendern(k, { tu: 'standard', was: 'shop' });
  assert.equal(K.sicht(g).nicht.length, PASSWAREN.length);
  assert.throws(() => K.angebotAendern(k, { tu: 'shop', id: 'sturmkaiser', an: true }), /Spielpass/);
  K.angebotAendern(k, { tu: 'stufe', i: 29, was: 'felix' });
  assert.throws(() => K.kaufen(K.gast().k, 'felix'), /nur im Spielpass/);
  assert.throws(() => K.kaufen(g, 'sturmkaiser'), /nicht im Item-Shop/);
  K.angebotAendern(k, { tu: 'shop', id: 'sturmkaiser', an: true });
  K.kaufen(g, 'sturmkaiser');
  const vor = [...K.angebot.pass.stufen];
  K.angebotAendern(k, { tu: 'stufe', i: 0, was: vor[4] });
  assert.equal(K.angebot.pass.stufen[0], vor[4]);
  assert.equal(K.angebot.pass.stufen[4], vor[0]);
  K.angebotAendern(k, { tu: 'stufe', i: 1, was: 500 });
  K.angebotAendern(k, { tu: 'stufe', i: 2, was: null });
  const N = new Konten(o);
  assert.deepEqual(N.angebot.pass, K.angebot.pass);
  assert.equal(N.angebot.pass.stufen[1], 500);
  assert.equal(N.angebot.pass.stufen[2], null);
  assert.ok(N.angebot.verkauft('sturmkaiser') && !N.angebot.verkauft('felix'));
});

test('Unsinnige Eingaben werden abgelehnt', () => {
  const o = ordner(), K = new Konten(o), { k } = K.gast();
  alsEntwickler(K, k);
  const vorher = JSON.stringify(K.angebot.sicht());
  for (const m of [{}, { tu: 'x' }, { tu: 'shop' }, { tu: 'shop', id: '__proto__', an: true }, { tu: 'shop', ids: [], an: true }, { tu: 'shop', ids: ['felix', 7], an: true }, { tu: 'stufe', i: 30, was: 'felix' }, { tu: 'stufe', i: -1, was: 'felix' }, { tu: 'stufe', i: '1', was: 'felix' }, { tu: 'stufe', i: 1, was: 'gibtsnicht' }, { tu: 'stufe', i: 1, was: 0 }, { tu: 'stufe', i: 1, was: -5 }, { tu: 'stufe', i: 1, was: 1.5 }, { tu: 'stufe', i: 1, was: 99999 }, { tu: 'stufe', i: 1, was: WAREN.find((w) => w.start).id }, { tu: 'stufe', i: 1 }, { tu: 'pass', preis: -1 }, { tu: 'pass', preis: 1.5 }, { tu: 'pass', preis: 1e9 }, { tu: 'pass', titel: '  ' }, { tu: 'standard', was: 'x' }]) assert.throws(() => K.angebotAendern(k, m), Error, JSON.stringify(m));
  assert.equal(JSON.stringify(K.angebot.sicht()), vorher);
  fs.writeFileSync(K.angebot.datei, '{kaputt');
  assert.equal(JSON.stringify(new Konten(o).angebot.sicht()), vorher);
  fs.writeFileSync(K.angebot.datei, JSON.stringify({ shop: { felix: false, unbekannt: true, picke_eis: 'ja' }, pass: { stufen: ['felix', 'felix'] } }));
  const N = new Konten(o);
  assert.ok(!N.angebot.verkauft('felix') && N.angebot.verkauft('picke_eis'));
  assert.deepEqual(N.angebot.pass, { ...JSON.parse(vorher).pass, stufen: ['felix', ...Array(STUFENZAHL - 1).fill(null)] });
  fs.writeFileSync(K.angebot.datei, JSON.stringify({ pass: { stufen: 'x' } }));
  assert.deepEqual(new Konten(o).angebot.pass, JSON.parse(vorher).pass);
});

test('Preis, Name, Pause und neue Saison', () => {
  const K = new Konten(ordner()), { k } = K.gast(), { k: g } = K.gast();
  alsEntwickler(K, k);
  K.angebotAendern(k, { tu: 'pass', preis: 250, titel: 'Saison 2 · Donner' });
  g.punkte = 300;
  K.passKaufen(g);
  assert.equal(g.punkte, 50);
  assert.ok(g.besitz.includes(SPIELPASS.stufen[0]));
  K.match(g, spiel());
  const besitz = [...g.besitz];
  K.angebotAendern(k, { tu: 'saison' });
  const s = K.sicht(g).pass;
  assert.equal(s.ep, 0);
  assert.equal(s.da, false);
  assert.equal(s.titel, 'Saison 2 · Donner');
  assert.deepEqual(g.besitz, besitz);
  K.angebotAendern(k, { tu: 'pass', an: false });
  g.punkte = 5000;
  assert.throws(() => K.passKaufen(g), /kein Spielpass/);
  K.passStand(k);
  K.angebotAendern(k, { tu: 'pass', an: true });
  K.passKaufen(k);
  assert.equal(k.punkte, 0);
  K.passKaufen(g);
  K.match(g, spiel());
  const ep = K.sicht(g).pass.ep;
  assert.ok(ep > 0);
  K.angebotAendern(k, { tu: 'standard', was: 'pass' });
  const z = K.sicht(g).pass;
  assert.equal(z.preis, SPIELPASS.preis);
  assert.equal(z.titel, SPIELPASS.titel);
  assert.equal(z.ep, ep);
  assert.equal(z.da, true);
});

test('Als Standard übernehmen geht nur aus dem Projektordner und gilt dann für neue Daten', () => {
  const s = ordner(), a = new Angebot(ordner(), s);
  assert.equal(a.fuerAlle, false);
  assert.throws(() => a.aendern({ tu: 'fueralle' }), /Projektordner/);
  fs.writeFileSync(path.join(s, 'bau.mjs'), '');
  fs.mkdirSync(path.join(s, 'gemeinsam'));
  const b = new Angebot(ordner(), s);
  b.aendern({ tu: 'shop', id: 'felix', an: false });
  b.aendern({ tu: 'pass', preis: 800 });
  b.aendern({ tu: 'fueralle' });
  const c = new Angebot(ordner(), s);
  assert.equal(c.verkauft('felix'), false);
  assert.equal(c.pass.preis, 800);
  c.aendern({ tu: 'shop', id: 'felix', an: true });
  assert.ok(c.verkauft('felix'));
  c.aendern({ tu: 'standard', was: 'shop' });
  assert.equal(c.verkauft('felix'), false);
});

test('Über die Leitung: Kauf, Änderung für alle und Ablehnung', async () => {
  const o = ordner(), S = await starten({ port: 0, daten: o });
  const gast = async () => {
    const w = new WebSocket(`ws://127.0.0.1:${S.port}/spiel`), post = [];
    w.onmessage = (m) => post.push(JSON.parse(m.data));
    await new Promise((g, f) => { w.onopen = g; w.onerror = f; });
    const c = { w, post, sag: (m) => w.send(JSON.stringify(m)), async bis(e, f = () => true) { for (let i = 0; i < 300; i++) { const m = post.findLast((x) => x.e === e && f(x)); if (m) return m; await warte(10); } throw new Error('kein ' + e); } };
    c.sag({ a: 'hallo', neu: true });
    await c.bis('konto');
    return c;
  };
  try {
    const a = await gast(), b = await gast();
    b.sag({ a: 'angebot', tu: 'shop', id: 'felix', an: false });
    assert.match((await b.bis('fehler')).text, /Entwicklerkonto/);
    b.sag({ a: 'spielpass' });
    assert.match((await b.bis('fehler', (m) => /fehlen/.test(m.text))).text, /1000 Punkte/);
    a.sag({ a: 'entwickler', code: fs.readFileSync(path.join(o, 'entwickler-code.txt'), 'utf8').trim() });
    await a.bis('konto', (m) => m.entwickler);
    a.sag({ a: 'angebot', tu: 'shop', id: 'felix', an: false });
    await b.bis('konto', (m) => m.nicht.includes('felix'));
    a.sag({ a: 'spielpass' });
    const m = await a.bis('passda');
    assert.deepEqual(m.neu, [{ stufe: 1, id: SPIELPASS.stufen[0] }]);
    const k = await a.bis('konto', (x) => x.pass.da);
    assert.ok(k.besitz.includes(SPIELPASS.stufen[0]));
    assert.equal(b.post.findLast((x) => x.e === 'konto').fuerAlle, false);
    a.w.close(); b.w.close();
  } finally { await S.schliessen(); }
});
