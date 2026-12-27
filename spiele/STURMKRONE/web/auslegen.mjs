import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { packen } from './packen.mjs';

const WEB = path.dirname(fileURLToPath(import.meta.url)), SPIEL = path.join(WEB, '..'), OFFEN = path.join(SPIEL, 'oeffentlich');
const arg = (n, v) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : v; };
const ziel = path.resolve(arg('ziel', path.join(SPIEL, '..', '..', 'website', 'sturmkrone'))), basis = arg('basis', '/sturmkrone/'), lager = arg('lager', '');
const MARKE = '.ausgelegt';
if (!/^[./][\w./-]*$/.test(basis)) throw new Error('Die Basis muss ein Pfad wie /sturmkrone/ sein.');
const kurz = (b) => createHash('sha256').update(b).digest('hex').slice(0, 10);

if (fs.existsSync(ziel) && fs.readdirSync(ziel).length && !fs.existsSync(path.join(ziel, MARKE))) throw new Error(`In ${ziel} liegen fremde Dateien.`);
fs.rmSync(ziel, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 });
fs.mkdirSync(ziel, { recursive: true });
fs.writeFileSync(path.join(ziel, MARKE), 'STURMKRONE\n');

const verzeichnis = {}, namen = {};
let summe = 0;
function legen(name, inhalt) {
  const e = path.extname(name), neu = `${name.slice(0, -e.length)}.${kurz(inhalt)}${e}`, d = path.join(ziel, neu);
  fs.mkdirSync(path.dirname(d), { recursive: true });
  fs.writeFileSync(d, inhalt);
  summe += inhalt.length;
  return neu;
}

const verfahren = kurz(fs.readFileSync(path.join(WEB, 'packen.mjs')));
function modell(datei) {
  const roh = fs.readFileSync(datei), d = lager && path.join(lager, `${kurz(roh)}-${verfahren}.skm`);
  if (d && fs.existsSync(d)) return fs.readFileSync(d);
  const b = packen(roh);
  if (d) { fs.mkdirSync(lager, { recursive: true }); fs.writeFileSync(d, b); }
  return b;
}

const modelle = [];
for (const o of ['', 'figuren', 'wagen']) for (const n of fs.readdirSync(path.join(OFFEN, 'modelle', o)).sort()) if (n.endsWith('.glb')) modelle.push(path.posix.join('modelle', o, n));
for (const n of modelle) verzeichnis[n] = legen(n.replace(/\.glb$/, '.skm'), modell(path.join(OFFEN, n)));
verzeichnis['fahrzeugmasse.json'] = legen('fahrzeugmasse.json', fs.readFileSync(path.join(OFFEN, 'fahrzeugmasse.json')));
for (const [n, o] of [['spiel.js', OFFEN], ['stil.css', OFFEN], ['wache.js', OFFEN], ['halle.js', path.join(WEB, 'fertig')], ['entpacker.js', path.join(WEB, 'fertig')]]) namen[n] = legen(n, fs.readFileSync(path.join(o, n)));
fs.cpSync(path.join(OFFEN, 'bilder'), path.join(ziel, 'bilder'), { recursive: true });
for (const n of fs.readdirSync(path.join(WEB, 'beilagen'))) fs.copyFileSync(path.join(WEB, 'beilagen', n), path.join(ziel, n));
const seite = fs.readFileSync(path.join(WEB, 'index.html'), 'utf8').replace(/\{\{([^}]+)\}\}/g, (_, n) => {
  if (n === 'BASIS') return basis;
  if (n === 'VERZEICHNIS') return JSON.stringify(verzeichnis);
  if (!namen[n]) throw new Error('Unbekannte Datei ' + n);
  return namen[n];
});
fs.writeFileSync(path.join(ziel, 'index.html'), seite);
console.log(`STURMKRONE ausgelegt: ${modelle.length} Modelle, ${(summe / 1e6).toFixed(1)} MB ohne Bilder, in ${ziel}`);
