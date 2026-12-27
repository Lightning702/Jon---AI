import http from 'node:http';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { verbinden } from './leitung.js';
import { Konten } from './konten.js';
import { Halle } from './halle.js';

const WURZEL = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'oeffentlich');
const ARTEN = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

const FEST = ['index.html', 'spiel.js', 'stil.css', 'fahrzeugmasse.json'];
const HIER = path.dirname(fileURLToPath(import.meta.url));
const zeitpunkt = (d) => { try { return fs.statSync(d).mtimeMs; } catch { return 0; } };
const stempel = () => [path.join(WURZEL, 'spiel.js'), ...[HIER, path.join(HIER, '..', 'gemeinsam')].flatMap((o) => { try { return fs.readdirSync(o).filter((d) => d.endsWith('.js')).sort().map((d) => path.join(o, d)); } catch { return []; } })].map(zeitpunkt).join();

export function starten({ port = 8770, adresse = '127.0.0.1', daten, warten, wartenPrivat } = {}) {
  const konten = new Konten(daten);
  const halle = new Halle(konten, { warten, wartenPrivat });
  const fest = new Map(FEST.filter((d) => fs.existsSync(path.join(WURZEL, d))).map((d) => { const inhalt = fs.readFileSync(path.join(WURZEL, d)); return [d, { inhalt, marke: `"${createHash('sha256').update(inhalt).digest('hex').slice(0, 20)}"` }]; }));
  const bedienen = (q, a) => {
    if (q.method !== 'GET' && q.method !== 'HEAD') { a.writeHead(405).end(); return; }
    let p;
    try { p = decodeURIComponent(new URL(q.url, 'http://x').pathname); } catch { a.writeHead(400).end(); return; }
    if (p === '/gesund') { a.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ spiel: 'STURMKRONE', runden: halle.runden.size, leute: halle.leute.size })); return; }
    const datei = path.normalize(path.join(WURZEL, p === '/' ? 'index.html' : p));
    if (!datei.startsWith(WURZEL + path.sep)) { a.writeHead(403).end(); return; }
    const g = fest.get(path.relative(WURZEL, datei));
    if (g) {
      const kopf = { 'content-type': ARTEN[path.extname(datei)], 'cache-control': 'no-cache', etag: g.marke, 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer' };
      if (q.headers['if-none-match'] === g.marke) a.writeHead(304, kopf).end(); else a.writeHead(200, { ...kopf, 'content-length': g.inhalt.length }).end(q.method === 'HEAD' ? undefined : g.inhalt);
      return;
    }
    fs.stat(datei, (f, s) => {
      if (f || !s.isFile()) { a.writeHead(404).end('Nicht gefunden'); return; }
      const marke = `"${s.size.toString(36)}-${s.mtimeMs.toString(36)}"`;
      const kopf = { 'content-type': ARTEN[path.extname(datei)] || 'application/octet-stream', 'cache-control': 'no-cache', etag: marke, 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer' };
      if (q.headers['if-none-match'] === marke) { a.writeHead(304, kopf).end(); return; }
      a.writeHead(200, { ...kopf, 'content-length': s.size });
      if (q.method === 'HEAD') a.end(); else fs.createReadStream(datei).on('error', () => a.destroy()).pipe(a);
    });
  };
  const aufwerten = (q, b, k) => {
    let fremd = true;
    try { fremd = q.headers.origin ? new URL(q.headers.origin).host !== q.headers.host : false; } catch { fremd = true; }
    const besuch = q.url === '/spiel?besuch' && /^(::1|(::ffff:)?127\.)/.test(q.socket.remoteAddress || '');
    if (fremd || (q.url !== '/spiel' && !besuch) || halle.leute.size > 220) return b.destroy();
    let p;
    verbinden(q, b, k, { auf: (l) => { p = halle.ankunft(l, q.socket.remoteAddress, besuch); }, zu: () => p && halle.abschied(p) });
  };
  const server = http.createServer(bedienen);
  server.on('upgrade', aufwerten);
  let offen = null;
  halle.lan = async (an) => {
    if (!an) {
      if (offen) { offen.closeAllConnections?.(); offen.close(); offen = null; }
      return 0;
    }
    if (offen) return offen.address().port;
    const s = http.createServer(bedienen);
    s.on('upgrade', aufwerten);
    await new Promise((gut, schlecht) => { s.once('error', () => schlecht(new Error('Der Port für das Heimnetz ist belegt.'))); s.listen(port ? port + 1 : 0, '0.0.0.0', gut); });
    offen = s;
    return s.address().port;
  };
  return new Promise((gut, schlecht) => {
    server.once('error', schlecht);
    server.listen(port, adresse, () => gut({ server, halle, konten, port: server.address().port, schliessen: () => { halle.schliessen(); halle.lan(false); server.closeAllConnections?.(); return new Promise((r) => server.close(r)); } }));
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = (n, v) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : process.env['STURMKRONE_' + n.toUpperCase()] || v; };
  const daten = path.resolve(arg('daten', path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'daten')));
  try {
    const s = await starten({ port: +arg('port', 8770), adresse: arg('adresse', '127.0.0.1'), daten });
    console.log(`STURMKRONE bereit: http://${arg('adresse', '127.0.0.1')}:${s.port}`);
    console.log(`Entwicklercode liegt in ${s.konten.codeDatei}`);
    const ende = () => s.schliessen().then(() => process.exit(0));
    process.on('SIGINT', ende);
    process.on('SIGTERM', ende);
    const eltern = +arg('eltern', 0);
    if (eltern) setInterval(() => { try { process.kill(eltern, 0); } catch (f) { if (f.code === 'ESRCH') ende(); } }, 4000);
    const leerNach = +arg('leerlauf', 0);
    if (leerNach) {
      let seit = Date.now();
      const da = stempel();
      setInterval(() => { if (s.halle.leute.size) seit = Date.now(); else if (Date.now() - seit > (stempel() === da ? leerNach * 1000 : 4000)) ende(); }, 2000);
    }
  } catch (f) {
    console.error(f.code === 'EADDRINUSE' ? 'Der Port ist schon belegt.' : f);
    process.exit(1);
  }
}
