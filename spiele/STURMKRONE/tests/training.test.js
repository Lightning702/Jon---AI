import test from 'node:test';
import assert from 'node:assert/strict';
import { Runde, TICK } from '../server/runde.js';
import { Raum } from '../gemeinsam/raum.js';
import { weltBauen } from '../gemeinsam/welt.js';
import { TEILE } from '../gemeinsam/teile.js';
import { maskeVon } from '../gemeinsam/umbau.js';
import { WAFFEN, MODI, OHNESTURM } from '../gemeinsam/katalog.js';

function beginnen(leute = 1) {
  const post = [], r = new Runde({ saat: 5, modus: 'training', plaetze: 4, wartezeit: 0 });
  const ich = Array.from({ length: leute }, (_, i) => r.beitreten({ name: 'Mensch' + i, senden: (m) => post.push([i, m]) }));
  r.schrittRunde(TICK);
  const laufen = (s, tun) => { for (let i = 0; i < s / TICK; i++) { tun?.(i); r.schrittRunde(TICK); } };
  let nr = 0;
  const eingabe = (t, taste, gier = t.k.gier, neig = 0) => r.befehl(t, { a: 'e', l: [[++nr, taste, gier, neig]] });
  return { r, ich, t: ich[0], post, laufen, eingabe };
}

test('Die Trainings-Map steht auf festem Boden, und kein Bot steckt in einer Wand', () => {
  const w = weltBauen(5, 'training'), raum = new Raum(w.g);
  w.teile.forEach((t, i) => { t.id = i + 1; raum.hinein(t); });
  assert.ok(MODI.training && OHNESTURM.includes('training'));
  for (const f of w.figuren) {
    if (f.gruppe) continue;
    assert.ok(raum.frei(f.x, f.y + 0.03, f.z, 0.34, 1.75), `${f.name} bei ${f.x}, ${f.z} steckt fest`);
    assert.ok(Math.abs(raum.boden(f.x, f.z, f.y + 0.3, 0.3, 0.5).y - f.y) < 0.1, `${f.name} bei ${f.x}, ${f.z} schwebt`);
  }
  for (const [x, y, z] of w.start) assert.ok(raum.frei(x, y + 0.05, z, 0.36, 1.8), `Startpunkt ${x}, ${z} ist belegt`);
  for (const l of w.lager) assert.ok(raum.frei(l.x, l.y + 0.05, l.z, 0.2, 0.4));
});

test('Training: sofort am Boden, alles unendlich, kein Sturm und kein Ende', () => {
  const { r, t, laufen, eingabe } = beginnen();
  assert.equal(r.phase, 'kampf');
  assert.equal(t.imFlug, false);
  assert.ok(Math.abs(t.k.y - 6) < 0.1);
  for (const m of ['holz', 'stein', 'metall']) assert.equal(t.mat[m], 999);
  t.k.gier = 0;
  for (let i = 0; i < 90; i++) { eingabe(t, 128, Math.PI, -0.4); eingabe(t, 128, Math.PI, -0.4); r.schrittRunde(TICK); }
  assert.ok(t.stat.schuesse > 15, 'schießt');
  assert.equal(t.mun.mittel, 999);
  laufen(200);
  assert.equal(r.phase, 'kampf');
  assert.equal(r.fertig, false);
  assert.ok(t.lebt);
  assert.equal(t.stat.punkte, 0);
});

test('Trainingsbots stehen still, wehren sich nicht und kommen wieder', () => {
  const { r, t, post, laufen } = beginnen();
  const vorher = r.training.figuren.map((b) => [b.k.x, b.k.y, b.k.z]);
  laufen(20);
  r.training.figuren.forEach((b, i) => { assert.ok(b.lebt); assert.ok(Math.hypot(b.k.x - vorher[i][0], b.k.y - vorher[i][1], b.k.z - vorher[i][2]) < 0.05, b.name + ' hat sich bewegt'); assert.equal(b.stat.schuesse, 0); });
  assert.equal(t.leben, 100);
  const b = r.training.figuren[0];
  r.schaden(b, 150, t, 'sturmgewehr');
  assert.ok(b.lebt);
  assert.equal(Math.round(b.leben + b.schild), 50);
  laufen(5);
  assert.equal(b.leben + b.schild, 200);
  r.schaden(b, 250, t, 'sturmgewehr');
  assert.equal(b.lebt, false);
  assert.equal(t.stat.ausschaltungen, 1);
  assert.ok(post.some(([, m]) => m.e === 'aus' && m.id === b.id));
  assert.equal(r.beute.size, r.training.lager.length);
  laufen(2);
  assert.ok(b.lebt);
  assert.ok(Math.hypot(b.k.x - b.fest.x, b.k.z - b.fest.z) < 0.1);
});

test('Im Training kann der eigene Mensch nicht ausscheiden, und Freunde treffen sich nicht', () => {
  const { r, ich: [a, b], laufen } = beginnen(2);
  assert.equal(a.team, b.team);
  assert.ok(Math.hypot(a.k.x - b.k.x, a.k.z - b.k.z) > 0.8);
  r.schaden(a, 5000, null, 'sturz');
  assert.ok(a.lebt);
  laufen(5);
  assert.equal(a.leben, 100);
  Object.assign(a.k, { x: 0, z: -15, gier: 0 });
  Object.assign(b.k, { x: 0, z: -11 });
  const s = r.treffer(a, [0, a.k.y + 1, -15], [0, 0, 1], 20);
  assert.notEqual(s.wer, b);
});

test('Gebautes lässt sich bearbeiten, und jede Übungswand stellt sich zurück', () => {
  const { r, t, laufen } = beginnen(), T = r.training, v = T.vorlagen.find((q) => q.form === 'wand' && q.wer === 1);
  T.versetzen(t, [v.x, 6, v.z - 2.4, 0]);
  const p = r.plan.get(v.s), id = p.id;
  assert.ok(r.aendern(t, p.id, 18, 0), 'Tür in die Übungswand');
  assert.equal(maskeVon(r.plan.get(v.s)), 18);
  laufen(4);
  assert.equal(maskeVon(r.plan.get(v.s)), 18, 'bleibt offen, solange jemand davor steht');
  T.versetzen(t, r.welt.start[0]);
  laufen(3);
  assert.equal(maskeVon(r.plan.get(v.s)), 0);
  assert.equal(r.plan.get(v.s).id, id);
  r.teilWeg(r.plan.get(v.s));
  laufen(3);
  assert.ok(r.plan.has(v.s));
  const fremd = T.vorlagen.find((q) => q.form === 'wand' && q.wer === 2);
  T.versetzen(t, [fremd.x - 2.4, 6, fremd.z, Math.PI / 2]);
  assert.equal(r.aendern(t, r.plan.get(fremd.s).id, 18, 0), false, 'gegnerische Wand bleibt zu');
});

test('Arsenal, Orte, Aufräumen, Nachladen und Fahrzeug über Befehle', () => {
  const { r, t, laufen, post } = beginnen();
  r.befehl(t, { a: 'training', tu: 'sache', art: 'raketenwerfer', stufe: 5, i: 2 });
  assert.deepEqual([t.inv[2].art, t.inv[2].stufe, t.slot], ['raketenwerfer', 5, 3]);
  r.befehl(t, { a: 'training', tu: 'sache', art: 'medikit', i: 4 });
  assert.equal(t.inv[4].art, 'medikit');
  for (const m of [{ art: 'gibtsnicht' }, { art: '__proto__' }, { art: null }, {}]) r.befehl(t, { a: 'training', tu: 'sache', i: 0, ...m });
  assert.equal(t.inv[0].art, 'sturmgewehr');
  r.befehl(t, { a: 'training', tu: 'laden', frei: true });
  t.inv[0].mag = 2;
  laufen(0.1);
  assert.equal(t.inv[0].mag, WAFFEN.sturmgewehr.magazin);
  for (const o of r.welt.orte) {
    r.befehl(t, { a: 'training', tu: 'ort', id: o.id });
    assert.ok(Math.hypot(t.k.x - o.ziel[0], t.k.z - o.ziel[1]) < 2.2, o.name);
    assert.ok(r.raum.frei(t.k.x, t.k.y, t.k.z, 0.34, 1.75), o.name + ' ist frei');
    laufen(0.3);
  }
  assert.equal(post.filter(([, m]) => m.e === 'versetzt').length, 1 + r.welt.orte.length);
  r.befehl(t, { a: 'training', tu: 'ort', id: 'baufeld' });
  laufen(0.4);
  const vor = r.plan.size;
  assert.ok(r.bauen(t, 'wand', 'holz', 0));
  laufen(0.4);
  assert.ok(r.bauen(t, 'rampe', 'metall', 0));
  assert.equal(r.plan.size, vor + 2);
  r.befehl(t, { a: 'training', tu: 'raeumen' });
  assert.equal(r.plan.size, vor);
  const n = r.wagen.size;
  r.befehl(t, { a: 'training', tu: 'wagen' });
  assert.equal(r.wagen.size, n + 1);
});

test('Waffen, Fahrzeuge und eigene Bauteile gehen nie aus und werden nie zu viele', () => {
  const { r, t, laufen } = beginnen(), T = r.training, l = T.lager[7], alt = l.id;
  T.versetzen(t, [l.x, 6, l.z - 1, 0]);
  r.nutzen(t, l.id);
  assert.equal(r.beute.has(alt), false);
  laufen(1.2);
  assert.ok(l.id !== alt && r.beute.has(l.id));
  laufen(25);
  assert.equal(r.beute.size, T.lager.length);
  const p = T.parken[2], f = r.wagen.get(p.id);
  Object.assign(f, { x: 0, z: -60 });
  laufen(8);
  assert.ok(p.id !== f.id && r.wagen.has(p.id));
  for (let i = 0; i < 60; i++) T.hinstellen({ id: 'auto_gelaende', wagen: 'gelaende' }, 60 + i, 8, 0, 0);
  laufen(3);
  assert.ok(r.wagen.size <= T.parken.length + 7, r.wagen.size + ' Fahrzeuge');
  for (let i = 0; i < 1300; i++) T.einsetzen({ form: 'boden', stoff: 'holz', x: -178 + (i % 25) * 4, y: 6 + ((i / 625) | 0) * 3, z: -30 + (((i / 25) | 0) % 25) * 4, d: 0, wer: 1, v: 0, s: 'probe' + i });
  laufen(6);
  assert.ok(r.plan.size <= 900 + T.vorlagen.length, r.plan.size + ' Teile');
  assert.ok(TEILE.length);
});

test('Die Kurse messen die Zeit und merken sich die Bestzeit', () => {
  const { r, t, post, laufen } = beginnen(), hin = (x, z, y = 6) => { Object.assign(t.k, { x, y, z, vx: 0, vz: 0, vy: 0 }); };
  hin(-42, 30); laufen(0.1);
  hin(-42, 40); laufen(2);
  hin(-42, 97); laufen(0.1);
  const l = post.filter(([, m]) => m.e === 'kurs').map(([, m]) => m);
  assert.equal(l.length, 2);
  assert.ok(l[1].zeit > 1.9 && l[1].zeit < 2.4 && l[1].neu);
  hin(-42, 30); laufen(0.1);
  hin(-42, 40); laufen(1);
  hin(-42, 97); laufen(0.1);
  assert.ok(t.best.bearbeiten < 1.4);
});
