import test from 'node:test';
import assert from 'node:assert/strict';
import { Raum } from '../gemeinsam/raum.js';
import { neuerKoerper, schritt } from '../gemeinsam/bewegung.js';
import { TEILE, TEILNR } from '../gemeinsam/teile.js';
import { dachhoehe, erlaubt, felder, formenVon, haelften, maskeSetzen, maskeVon, treppenweg, wegFelder, wegViertel, wegWeiter } from '../gemeinsam/umbau.js';

const g = { hoehe: () => 0, roh: () => 0, steil: () => 0 };
const teil = (form, v, mehr = {}) => { const t = { id: 1, t: TEILNR[`s_${form}_holz`], x: 0, y: 0, z: 0, d: 0, form, v: 0, ...mehr }; maskeSetzen(t, v); return t; };
const gehen = (k, r, gier, n, t = 1) => { for (let i = 0; i < n; i++) schritt(k, { t, gier, neig: 0 }, r); return k; };

test('nur haltbare Muster sind erlaubt', () => {
  for (const v of [0, 1, 16, 18, 27, 448, 495, 510]) assert.ok(erlaubt('wand', v), String(v));
  for (const v of [511, 56, 512, -1, 1.5, '3', null, undefined, NaN]) assert.ok(!erlaubt('wand', v), String(v));
  for (const f of ['boden', 'dach']) { assert.ok(erlaubt(f, 14)); assert.ok(!erlaubt(f, 15)); }
  assert.ok(erlaubt('rampe', 28) && !erlaubt('rampe', 29));
  assert.ok(!erlaubt('unsinn', 0));
});
test('jede Wandform deckt genau die übrigen Felder, Schrägen decken halb', () => {
  for (let v = 1; v < 511; v++) {
    const k = formenVon({ t: TEILNR.s_wand_holz, v }), h = haelften(v), an = (x, y) => k.filter((f) => x > f[0] && x < f[3] && y > f[1] && y < f[4]).length;
    for (let q = 0; q < 9; q++) {
      const x = -2 + (q % 3) * (4 / 3), y = (q / 3) | 0, s = h.get(q);
      if (!s) { assert.equal(an(x + 2 / 3, y + 0.5), (v >> q) & 1 ? 0 : 1, `${v} ${q}`); continue; }
      const ort = (n) => an(x + (s[0] ? 1 - n : n) * (4 / 3), y + (s[1] ? 1 - n : n));
      assert.equal(ort(0.22), 1, `${v} ${q} ${s}`);
      assert.equal(ort(0.82), 0, `${v} ${q} ${s}`);
    }
  }
});
test('drei Eckfelder ergeben das Dreieck, mit Mitte den Bogen', () => {
  assert.deepEqual([...haelften(11).keys()].sort(), [1, 3].filter((q) => (11 >> q) & 1));
  assert.deepEqual([...haelften(27).keys()], [4]);
  assert.deepEqual([...haelften(23).keys()].sort(), [3, 5]);
  assert.equal(haelften(18).size + haelften(16).size + haelften(9).size + haelften(495).size, 0);
  const g = (x, y) => formenVon({ t: TEILNR.s_wand_holz, v: 11 }).some((f) => x > f[0] && x < f[3] && y > f[1] && y < f[4]);
  for (const [x, y, da] of [[-1.7, 0.4, false], [-1, 1.2, false], [0.3, 0.2, false], [0.5, 0.95, true], [-0.8, 1.9, true], [1.5, 0.3, true], [-1.7, 2.6, true]]) assert.equal(g(x, y), da, `${x} ${y}`);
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
    assert.equal(treppenweg(w), v);
    for (const q of w) { assert.ok(wegWeiter(neu, q), `${v} ${w} ${q}`); neu.push(q); }
    alle.add(w.join());
  }
  assert.equal(alle.size, 24);
  assert.ok(!wegWeiter([0], 4) && !wegWeiter([0, 1], 0) && !wegWeiter([0, 1], 4) && !wegWeiter([0, 1, 2], 1));
});
test('quer durch die Mitte gezogen dreht sich die ganze Treppe', () => {
  for (const [w, d] of [[[7, 4, 1], 0], [[5, 4, 3], 1], [[1, 4, 7], 2], [[3, 4, 5], 3], [[7, 4], 0], [[4, 5], 3]]) {
    for (let i = 1; i < w.length; i++) assert.ok(wegWeiter(w.slice(0, i), w[i]), `${w}`);
    assert.equal(treppenweg(w), 25 + d, `${w}`);
    const t = teil('rampe', treppenweg(w), { d: 1 });
    assert.equal(t.d, (1 + d) % 4);
    assert.equal(t.v, 0);
  }
});
test('jede Treppe führt über ihren Weg drei Meter hoch', () => {
  const ort = (q) => [q % 2 ? 1 : -1, q > 1 ? 1 : -1];
  for (let d = 0; d < 4; d++) for (let v = 1; v <= 24; v++) {
    const r = new Raum(g), t = teil('rampe', v, { d }), dreh = ([x, z]) => { const c = Math.round(Math.cos((d * Math.PI) / 2)), s = Math.round(Math.sin((d * Math.PI) / 2)); return [x * c + z * s, z * c - x * s]; };
    r.hinein(t);
    const w = wegViertel(v).map((q) => dreh(ort(q))), n = w.length, a = w[0], b = w[1], y = w[n - 2], z = w[n - 1];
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
test('ein bearbeitetes Dach hebt die gewählten Ecken', () => {
  for (let v = 1; v < 15; v++) {
    const r = new Raum(g);
    r.hinein(teil('dach', v));
    for (let q = 0; q < 4; q++) {
      const h = r.boden(q % 2 ? 1.95 : -1.95, q > 1 ? 1.95 : -1.95, 1.5).y;
      assert.ok((v >> q) & 1 ? h > 1.4 : h < 0.1, `${v} ${q} ${h}`);
    }
    for (let i = 0; i < 40; i++) { const h = dachhoehe(v, (i % 7) / 6, (i % 11) / 10); assert.ok(h >= 0 && h <= 1); }
  }
  assert.ok(Math.abs(dachhoehe(0, 0.5, 0.5) - 1) < 1e-9 && dachhoehe(0, 0, 0.5) === 0);
});
test('Schüsse gehen nur durch offene Felder', () => {
  const r = new Raum(g), v = 5;
  r.hinein(teil('wand', v));
  for (let q = 0; q < 9; q++) assert.equal(!!r.strahl([(q % 3 - 1) * 1.33, ((q / 3) | 0) + 0.5, -4], [0, 0, 1], 9).treffer, !felder(v, 9).includes(q));
  assert.equal(r.vollstrahl([-1.33, 0.5, -4], [0, 0, 1], 9, [...r.teile.values()].map((e) => e.t)).treffer.id, 1);
});
