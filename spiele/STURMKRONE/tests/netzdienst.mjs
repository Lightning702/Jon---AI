import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';

const arg = (n, v) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : v; };
const ordner = path.resolve(arg('ordner', 'website')), port = +arg('port', 8831);
const ART = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const verkehr = { zahl: 0, menge: 0 };

const server = http.createServer((q, a) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (p === '/verkehr') { a.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(verkehr)); verkehr.zahl = verkehr.menge = 0; return; }
  let d = path.join(ordner, p);
  if (!d.startsWith(ordner)) { a.writeHead(403).end(); return; }
  if (fs.existsSync(d) && fs.statSync(d).isDirectory()) d = path.join(d, 'index.html');
  if (!fs.existsSync(d)) { a.writeHead(404).end('fehlt'); return; }
  let b = fs.readFileSync(d);
  const e = path.extname(d), kopf = { 'content-type': ART[e] || 'application/octet-stream', 'cache-control': /\.[0-9a-f]{10}\.\w+$/.test(d) ? 'public, max-age=31536000, immutable' : 'no-cache' };
  if (['.html', '.js', '.css', '.json'].includes(e)) { b = zlib.gzipSync(b); kopf['content-encoding'] = 'gzip'; }
  verkehr.zahl++;
  verkehr.menge += b.length;
  a.writeHead(200, { ...kopf, 'content-length': b.length }).end(b);
});

const boten = new Set();
const lang = (n) => { const l = []; do { let b = n & 127; n >>>= 7; if (n) b |= 128; l.push(b); } while (n); return Buffer.from(l); };
const passt = (f, t) => { const a = f.split('/'), b = t.split('/'); for (let i = 0; i < a.length; i++) { if (a[i] === '#') return true; if (a[i] !== '+' && a[i] !== b[i]) return false; } return a.length === b.length; };
const behalten = new Map();
const zaehler = { nachrichten: 0, menge: 0 };

server.on('upgrade', (q, s) => {
  s.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Protocol: mqtt\r\nSec-WebSocket-Accept: ${createHash('sha1').update(q.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')}\r\n\r\n`);
  let rest = Buffer.alloc(0), strom = Buffer.alloc(0);
  const c = { filter: new Set(), sende(b) { const n = b.length, k = n < 126 ? Buffer.from([130, n]) : n < 65536 ? Buffer.from([130, 126, n >> 8, n & 255]) : Buffer.concat([Buffer.from([130, 127, 0, 0, 0, 0]), Buffer.from([n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255])]); s.write(Buffer.concat([k, b])); } };
  boten.add(c);
  const paket = (art, k) => {
    const t = art >> 4;
    if (t === 1) c.sende(Buffer.from([32, 2, 0, 0]));
    if (t === 12) c.sende(Buffer.from([208, 0]));
    if (t === 8 || t === 10) {
      let o = 2;
      const neu = [];
      while (o < k.length) { const n = k.readUInt16BE(o), f = k.subarray(o + 2, o + 2 + n).toString(); o += 2 + n + (t === 8 ? 1 : 0); if (t === 8) { c.filter.add(f); neu.push(f); } else c.filter.delete(f); }
      c.sende(t === 8 ? Buffer.from([144, 2 + neu.length, k[0], k[1], ...neu.map(() => 0)]) : Buffer.from([176, 2, k[0], k[1]]));
      for (const [thema, b] of behalten) if (neu.some((f) => passt(f, thema))) c.sende(b);
    }
    if (t === 3) {
      const n = k.readUInt16BE(0), thema = k.subarray(2, 2 + n).toString(), b = Buffer.concat([Buffer.from([48]), lang(k.length), k]);
      zaehler.nachrichten++; zaehler.menge += k.length;
      if (art & 1) { if (k.length > 2 + n) behalten.set(thema, Buffer.concat([Buffer.from([49]), lang(k.length), k])); else behalten.delete(thema); }
      for (const x of boten) if ([...x.filter].some((f) => passt(f, thema))) x.sende(b);
    }
  };
  s.on('data', (d) => {
    rest = Buffer.concat([rest, d]);
    while (rest.length >= 2) {
      let n = rest[1] & 127, o = 2;
      if (n === 126) { if (rest.length < 4) return; n = rest.readUInt16BE(2); o = 4; } else if (n === 127) { if (rest.length < 10) return; n = Number(rest.readBigUInt64BE(2)); o = 10; }
      if (rest.length < o + 4 + n) return;
      const m = rest.subarray(o, o + 4), p = Buffer.from(rest.subarray(o + 4, o + 4 + n)), art = rest[0] & 15;
      for (let i = 0; i < n; i++) p[i] ^= m[i & 3];
      rest = rest.subarray(o + 4 + n);
      if (art === 8) return s.end();
      if (art === 9) { s.write(Buffer.concat([Buffer.from([138, p.length]), p])); continue; }
      strom = Buffer.concat([strom, p]);
      while (strom.length >= 2) {
        let l = 0, h = 0, i = 1, b;
        do { b = strom[i++]; l |= (b & 127) << h; h += 7; } while (b > 127 && i < strom.length);
        if (strom.length < i + l) break;
        paket(strom[0], strom.subarray(i, i + l));
        strom = strom.subarray(i + l);
      }
    }
  });
  const zu = () => boten.delete(c);
  s.on('close', zu);
  s.on('error', zu);
});
server.listen(port, '127.0.0.1', () => console.log(`Testseite http://127.0.0.1:${port}/ aus ${ordner}`));
