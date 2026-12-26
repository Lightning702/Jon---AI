import test from 'node:test';
import assert from 'node:assert/strict';
import { Raum } from '../gemeinsam/raum.js';
import { neuerKoerper, schritt } from '../gemeinsam/bewegung.js';
import { TEILE, TEILNR } from '../gemeinsam/teile.js';
import { erlaubt, felder, formenVon, maskeSetzen, maskeVon, wegFelder, wegWeiter, wegZahl } from '../gemeinsam/umbau.js';

const g = { hoehe: () => 0, roh: () => 0, steil: () => 0 };
const teil = (form, v, mehr = {}) => { const t = { id: 1, t: TEILNR[`s_${form}_holz`], x: 0, y: 0, z: 0, d: 0, form, v: 0, ...mehr }; maskeSetzen(t, v); return t; };
const gehen = (k, r, gier, n, t = 1) => { for (let i = 0; i < n; i++) schritt(k, { t, gier, neig: 0 }, r); return k; };

test('nur haltbare Muster sind erlaubt', () => {
  for (const v of [0, 1, 16, 18, 27, 448, 495, 510]) assert.ok(erlaubt('wand', v), String(v));
  for (const v of [511, 56, 512, -1, 1.5, '3', null, undefined, NaN]) assert.ok(!erlaubt('wand', v), String(v));
  for (const f of ['boden', 'dach']) { assert.ok(erlaubt(f, 14)); assert.ok(!erlaubt(f, 15)); }
  assert.ok(erlaubt('rampe', 24) && !erlaubt('rampe', 25));
  assert.ok(!erlaubt('unsinn', 0));
});
test('jede Wandform deckt genau die übrigen Felder', () => {
  for (let v = 1; v < 511; v++) {
    const k = formenVon({ t: TEILNR.s_wand_holz, v });
    for (let q = 0; q < 9; q++) {
      const x = -2 + ((q % 3) + 0.5) * (4 / 3), y = ((q / 3) | 0) + 0.5;
      assert.equal(k.filter((f) => x > f[0] && x < f[3] && y > f[1] && y < f[4]).length, (v >> q) & 1 ? 0 : 1);
    }
  }
});
test('Tür und Fenster behalten ihr eigenes Modell', () => {
  for (const [v, n] of [[18, 's_tuer_holz'], [16, 's_fenster_holz'], [0, 's_wand_holz'], [27, 's_wand_holz']]) {
    const t = teil('wand', v);
    assert.equal(TEILE[t.t].name, n);
    assert.equal(maskeVon(t), v);
  }
});
test('Treppenwege lassen sich hin und zurück umrechnen', () => {
  const alle = new Set();
  for (let v = 1; v <= 24; v++) {
    const w = wegFelder(v), neu = [];
    assert.equal(wegZahl(w), v);
    for (const q of w) { assert.ok(wegWeiter(neu, q)); neu.push(q); }
    alle.add(w.join());
  }
  assert.equal(alle.size, 24);
  assert.ok(!wegWeiter([0], 3) && !wegWeiter([0, 1], 0) && !wegWeiter([0, 1], 2));
});
test('jede Treppe führt über ihren Weg drei Meter hoch', () => {
  const ort = (q) => [q % 2 ? 1 : -1, q > 1 ? 1 : -1];
  for (let d = 0; d < 4; d++) for (let v = 1; v <= 24; v++) {
    const r = new Raum(g), t = teil('rampe', v, { d }), dreh = ([x, z]) => { const c = Math.round(Math.cos((d * Math.PI) / 2)), s = Math.round(Math.sin((d * Math.PI) / 2)); return [x * c + z * s, z * c - x * s]; };
    r.hinein(t);
    const w = wegFelder(v).map((q) => dreh(ort(q))), n = w.length, a = w[0], b = w[1], y = w[n - 2], z = w[n - 1];
    const k = neuerKoerper(a[0] * 1.5 - b[0] * 0.5 - (b[0] - a[0]) * 0.3, 0, a[1] * 1.5 - b[1] * 0.5 - (b[1] - a[1]) * 0.3);
    const ziele = [...w.slice(1), [z[0] + (z[0] - y[0]) * 0.42, z[1] + (z[1] - y[1]) * 0.42]];
    for (const [x, q] of ziele) for (let i = 0; i < 90 && Math.hypot(x - k.x, q - k.z) > 0.12; i++) schritt(k, { t: 257, gier: Math.atan2(x - k.x, q - k.z), neig: 0 }, r);
    assert.ok(k.y > 2.6, `d ${d} v ${v} y ${k.y} x ${k.x} z ${k.z}`);
  }
});
test('offene Felder lassen durch, geschlossene halten auf', () => {
  for (const [v, x, durch] of [[9, -1.33, true], [9, 0.4, false], [36, 1.33, true], [7, 0, false], [63, 0, true]]) {
    const r = new Raum(g), k = neuerKoerper(x, 0, -3);
    r.hinein(teil('wand', v));
    gehen(k, r, 0, 60);
    assert.equal(k.z > 1, durch, `${v} ${x} ${k.z}`);
  }
});
test('durch ein Bodenloch fällt man, daneben steht man', () => {
  for (let q = 0; q < 4; q++) for (let p = 0; p < 4; p++) {
    const r = new Raum(g), k = neuerKoerper(p % 2 ? 1 : -1, 3, p > 1 ? 1 : -1);
    r.hinein(teil('boden', 1 << q, { y: 3 }));
    gehen(k, r, 0, 60, 0);
    assert.equal(k.y < 1, p === q, `${q} ${p} ${k.y}`);
  }
});
test('ein geöffnetes Dach trägt nur auf den übrigen Vierteln', () => {
  const r = new Raum(g);
  r.hinein(teil('dach', 1));
  assert.equal(r.boden(-1, -1, 2).y, 0);
  for (const [x, z] of [[1, -1], [-1, 1], [1, 1]]) assert.ok(Math.abs(r.boden(x, z, 2).y - 0.75) < 0.01);
});
test('Schüsse gehen nur durch offene Felder', () => {
  const r = new Raum(g), v = 5;
  r.hinein(teil('wand', v));
  for (let q = 0; q < 9; q++) assert.equal(!!r.strahl([(q % 3 - 1) * 1.33, ((q / 3) | 0) + 0.5, -4], [0, 0, 1], 9).treffer, !felder(v, 9).includes(q));
  assert.equal(r.vollstrahl([-1.33, 0.5, -4], [0, 0, 1], 9, [...r.teile.values()].map((e) => e.t)).treffer.id, 1);
});
