import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const w = path.dirname(fileURLToPath(import.meta.url)), kr = path.join(w, '..', 'STURMKRONE');
const esbuild = await import(pathToFileURL(createRequire(path.join(kr, 'package.json')).resolve('esbuild')).href);

function auszug(datei, will) {
  const b = fs.readFileSync(datei), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString('utf8')), bin = b.subarray(28 + n);
  const acc = new Map(), sicht = new Map(), a2 = [], v2 = [], st = [];
  let lang = 0;
  const nimmSicht = (i) => {
    if (sicht.has(i)) return sicht.get(i);
    const v = j.bufferViews[i], d = bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength), rest = (4 - (lang % 4)) % 4;
    if (rest) { st.push(Buffer.alloc(rest)); lang += rest; }
    v2.push({ ...v, byteOffset: lang });
    st.push(d);
    lang += d.length;
    sicht.set(i, v2.length - 1);
    return v2.length - 1;
  };
  const nimm = (i) => { if (!acc.has(i)) { a2.push({ ...j.accessors[i], bufferView: nimmSicht(j.accessors[i].bufferView) }); acc.set(i, a2.length - 1); } return acc.get(i); };
  const weg = new Set(j.nodes.map((o, i) => (o.mesh !== undefined && !will(o.name) ? i : -1)).filter((i) => i >= 0)), neu = new Map();
  j.nodes.forEach((o, i) => { if (!weg.has(i)) neu.set(i, neu.size); });
  const netze = [], knoten = j.nodes.filter((_, i) => !weg.has(i)).map((o) => {
    const k = { ...o };
    if (k.children) k.children = k.children.map((c) => neu.get(c));
    if (k.mesh !== undefined) {
      const m = j.meshes[k.mesh];
      netze.push({ ...m, primitives: m.primitives.map((p) => ({ ...p, indices: nimm(p.indices), attributes: Object.fromEntries(Object.entries(p.attributes).map(([x, y]) => [x, nimm(y)])) })) });
      k.mesh = netze.length - 1;
    }
    return k;
  });
  const d = { ...j, nodes: knoten, meshes: netze, scenes: [{ nodes: j.scenes[0].nodes.filter((i) => !weg.has(i)).map((i) => neu.get(i)) }] };
  if (j.skins) d.skins = j.skins.map((s) => ({ ...s, joints: s.joints.map((i) => neu.get(i)), skeleton: neu.get(s.skeleton), inverseBindMatrices: nimm(s.inverseBindMatrices) }));
  if (lang % 4) { st.push(Buffer.alloc(4 - (lang % 4))); lang += 4 - (lang % 4); }
  Object.assign(d, { accessors: a2, bufferViews: v2, buffers: [{ byteLength: lang }] });
  let js = Buffer.from(JSON.stringify(d));
  if (js.length % 4) js = Buffer.concat([js, Buffer.alloc(4 - (js.length % 4), 32)]);
  const k = Buffer.alloc(20), m = Buffer.alloc(8);
  k.writeUInt32LE(0x46546c67, 0); k.writeUInt32LE(2, 4); k.writeUInt32LE(28 + js.length + lang, 8); k.writeUInt32LE(js.length, 12); k.writeUInt32LE(0x4e4f534a, 16);
  m.writeUInt32LE(lang, 0); m.writeUInt32LE(0x004e4942, 4);
  return Buffer.concat([k, js, m, ...st]);
}

const NATUR = new Set(['baum_eiche', 'baum_ahorn', 'baum_birke', 'baum_tanne', 'baum_fichte', 'baum_herbst', 'busch_rund', 'busch_beere', 'fels_klein', 'fels_gross', 'gras', 'blumen', 'heuballen', 'bank', 'laterne'].flatMap((n) => (n.startsWith('baum') ? [n, `${n}__f`] : [n])));
const katze = /^(mimi|ruru|pepp|kiki|nino|smoo)\./;
const teile = {
  'd-hof': auszug(path.join(w, 'modelle', 'roh', 'hofteile.glb'), () => true),
  'd-natur': auszug(path.join(kr, 'oeffentlich', 'modelle', 'welt.glb'), (n) => NATUR.has(n)),
  'd-tiere': auszug(path.join(w, '..', 'felwerk', 'modelle', 'roh', 'tiere.glb'), (n) => katze.test(n)),
  'd-figur': auszug(path.join(w, 'modelle', 'roh', 'hof.glb'), (n) => n === 'L0'),
};
const r = await esbuild.build({ entryPoints: [path.join(w, 'client', 'main.js')], bundle: true, minify: true, format: 'esm', target: 'es2022', write: false, nodePaths: [path.join(kr, 'node_modules')], logLevel: 'warning', legalComments: 'none' });
const lies = (n) => fs.readFileSync(path.join(w, 'client', n), 'utf8');
const stil = (await esbuild.transform(lies('stil.css'), { loader: 'css', minify: true })).code;
const daten = Object.entries(teile).map(([id, b]) => `<script type="text/plain" id="${id}">${zlib.gzipSync(b, { level: 9 }).toString('base64')}</script>`).join('\n');
const html = lies('seite.html').replace('/*STIL*/', () => stil).replace('<!--DATEN-->', () => daten).replace('/*SPIEL*/', () => r.outputFiles[0].text.replaceAll('</script', '<\\/script'));
const ziel = path.join(w, '..', '..', 'backend', 'app', 'static', 'katzenhof.html');
fs.writeFileSync(ziel, html);
console.log('gebaut', Math.round(html.length / 1024), 'KB', Object.fromEntries(Object.entries(teile).map(([k, b]) => [k, Math.round(b.length / 1024)])));
