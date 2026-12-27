import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const w = path.dirname(fileURLToPath(import.meta.url)), ziel = path.join(w, 'oeffentlich'), netz = path.join(w, 'web', 'fertig');
const marke = createHash('sha256');
for (const o of ['gemeinsam', 'server']) for (const d of fs.readdirSync(path.join(w, o)).filter((n) => n.endsWith('.js')).sort()) marke.update(d + '\n' + fs.readFileSync(path.join(w, o, d), 'utf8').replace(/\r\n/g, '\n'));
const define = { __FASSUNG__: JSON.stringify(marke.digest('hex').slice(0, 12)) };
const gleich = { bundle: true, minify: true, target: 'es2022', logLevel: 'warning', legalComments: 'none' };
const angebot = path.join(w, 'gemeinsam', 'angebot.json');

fs.mkdirSync(netz, { recursive: true });
await Promise.all([
  build({ ...gleich, entryPoints: [path.join(w, 'client', 'main.js')], format: 'esm', outfile: path.join(ziel, 'spiel.js'), define }),
  build({ ...gleich, entryPoints: [path.join(w, 'web', 'entpacker.js')], format: 'iife', outfile: path.join(netz, 'entpacker.js') }),
  build({
    ...gleich, entryPoints: [path.join(w, 'web', 'halle.js')], format: 'iife', outfile: path.join(netz, 'halle.js'),
    alias: Object.fromEntries(['fs', 'path', 'os', 'url', 'util', 'crypto'].map((n) => ['node:' + n, path.join(w, 'web', 'ersatz', n + '.js')])),
    define: { ...define, 'import.meta.url': '"file:///spiel/server/halle.js"', __ANGEBOT__: JSON.stringify(fs.existsSync(angebot) ? fs.readFileSync(angebot, 'utf8') : '') },
  }),
]);
for (const d of ['index.html', 'stil.css', 'wache.js']) fs.copyFileSync(path.join(w, 'client', d), path.join(ziel, d));
fs.copyFileSync(path.join(w, 'gemeinsam', 'fahrzeugmasse.json'), path.join(ziel, 'fahrzeugmasse.json'));
const kb = (d) => Math.round(fs.statSync(d).size / 1024) + ' KB';
console.log('gebaut', kb(path.join(ziel, 'spiel.js')), 'Spiel,', kb(path.join(netz, 'halle.js')), 'Halle');
