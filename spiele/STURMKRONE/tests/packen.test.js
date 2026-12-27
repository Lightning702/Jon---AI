import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { packen } from '../web/packen.mjs';
import { auspacken } from '../client/auspacken.js';

const M = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'oeffentlich', 'modelle');

function netze(b) {
  const n = b.readUInt32LE(12), g = JSON.parse(b.subarray(20, 20 + n).toString()), bin = b.subarray(28 + n), aus = new Map();
  for (const m of g.meshes) for (const p of m.primitives) {
    const A = p.attributes, a = g.accessors[A.POSITION], v = g.bufferViews[a.bufferView], i = g.accessors[p.indices], w = g.bufferViews[i.bufferView], s = v.byteStride, u = A.TEXCOORD_1 === undefined ? null : g.bufferViews[g.accessors[A.TEXCOORD_1].bufferView];
    const l = [];
    for (let t = 0; t < i.count; t += 3) {
      const e = [0, 1, 2].map((k) => (i.componentType === 5125 ? bin.readUInt32LE((w.byteOffset || 0) + (t + k) * 4) : bin.readUInt16LE((w.byteOffset || 0) + (t + k) * 2))).map((x) => {
        const o = (v.byteOffset || 0) + x * s;
        return { p: [0, 4, 8].map((k) => bin.readFloatLE(o + k)), r: bin.subarray(o + 12, o + 15).toString('hex') + bin.subarray(o + 16, o + s).toString('hex'), u: u ? [0, 4].map((k) => bin.readFloatLE((u.byteOffset || 0) + x * 8 + k)) : [] };
      });
      l.push(e);
    }
    aus.set(m.name, { l, weite: Math.max(...a.max.map((x, k) => x - a.min[k])) });
  }
  return { g, bin, aus };
}

for (const datei of ['figuren/rekrut.glb', 'figuren/leander.glb', 'figuren/alltag_46m.glb', 'fahrzeuge.glb', 'wagen/buggy.glb']) test(`Packen und Auspacken ergibt dasselbe Modell: ${datei}`, () => {
  const roh = fs.readFileSync(path.join(M, datei)), kurz = packen(roh), neu = Buffer.from(auspacken(zlib.inflateSync(kurz)));
  const a = netze(roh), b = netze(neu), bilder = (a.g.images || []).reduce((s, x) => s + a.g.bufferViews[x.bufferView].byteLength, 0);
  assert.ok(kurz.length - bilder < (roh.length - bilder) * 0.35, `${kurz.length} von ${roh.length}`);
  assert.deepEqual([...a.aus.keys()], [...b.aus.keys()]);
  assert.deepEqual(a.g.nodes, b.g.nodes);
  for (const [name, { l, weite }] of a.aus) {
    const m = b.aus.get(name).l, tol = weite / 16383;
    assert.equal(l.length, m.length, name);
    const schl = (e) => { const r = e.map((x) => x.r), k = [0, 1, 2].map((d) => r[d] + r[(d + 1) % 3] + r[(d + 2) % 3]); return k.sort()[0]; };
    const da = new Map();
    for (const e of m) { const k = schl(e); if (!da.has(k)) da.set(k, []); da.get(k).push(e); }
    const nah = (x, y) => [0, 1, 2].some((d) => x.every((q, i) => { const z = y[(i + d) % 3]; return q.r === z.r && q.p.every((w, j) => Math.abs(w - z.p[j]) <= tol) && q.u.every((w, j) => Math.abs(w - z.u[j]) < 1e-4); }));
    for (const e of l) {
      const f = da.get(schl(e)), i = f ? f.findIndex((x) => nah(e, x)) : -1;
      assert.ok(i >= 0, `${name}: Dreieck fehlt`);
      f.splice(i, 1);
    }
  }
  for (const [i, v] of a.g.bufferViews.entries()) if (!v.target) { const w = b.g.bufferViews[i]; assert.ok(a.bin.subarray(v.byteOffset, v.byteOffset + v.byteLength).equals(b.bin.subarray(w.byteOffset, w.byteOffset + w.byteLength))); }
});
