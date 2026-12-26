import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const w = path.dirname(fileURLToPath(import.meta.url)), ziel = path.join(w, 'oeffentlich');
await build({ entryPoints: [path.join(w, 'client', 'main.js')], bundle: true, minify: true, format: 'esm', target: 'es2022', outfile: path.join(ziel, 'spiel.js'), logLevel: 'warning', legalComments: 'none' });
for (const d of ['index.html', 'stil.css']) fs.copyFileSync(path.join(w, 'client', d), path.join(ziel, d));
fs.copyFileSync(path.join(w, 'gemeinsam', 'fahrzeugmasse.json'), path.join(ziel, 'fahrzeugmasse.json'));
console.log('gebaut', Math.round(fs.statSync(path.join(ziel, 'spiel.js')).size / 1024), 'KB');
