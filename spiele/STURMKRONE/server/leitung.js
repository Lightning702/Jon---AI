import { createHash } from 'node:crypto';

const GRENZE = 64 * 1024;

export function verbinden(anfrage, buchse, kopf, { auf, zu }) {
  const schluessel = anfrage.headers['sec-websocket-key'];
  if (!schluessel || anfrage.headers['sec-websocket-version'] !== '13') return buchse.destroy();
  const antwort = createHash('sha1').update(schluessel + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  buchse.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${antwort}\r\n\r\n`);
  buchse.setNoDelay(true);
  let rest = kopf?.length ? Buffer.from(kopf) : Buffer.alloc(0), teile = [], teilgroesse = 0, offen = true, lebt = Date.now(), ping = 0, pingzeit = 0;
  const rahmen = (art, daten) => {
    const n = daten.length;
    const k = n < 126 ? Buffer.alloc(2) : n < 65536 ? Buffer.alloc(4) : Buffer.alloc(10);
    k[0] = 0x80 | art;
    if (n < 126) k[1] = n;
    else if (n < 65536) { k[1] = 126; k.writeUInt16BE(n, 2); } else { k[1] = 127; k.writeBigUInt64BE(BigInt(n), 2); }
    if (!offen) return;
    buchse.cork();
    buchse.write(k);
    buchse.write(daten);
    buchse.uncork();
  };
  const ende = () => {
    if (!offen) return;
    offen = false;
    clearInterval(uhr);
    buchse.destroy();
    zu();
  };
  const l = {
    senden(o, wichtig = true) {
      if (!offen) return;
      if (!wichtig && l.stau) return;
      if (buchse.writableLength > 8e6) return ende();
      rahmen(1, Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)));
    },
    schliessen() { rahmen(8, Buffer.alloc(0)); ende(); },
    rtt: 0,
    halt: false,
    get ping() { return ping + l.rtt; },
    get stau() { return l.halt || buchse.writableLength > 200000; },
    empfang: () => {},
  };
  const uhr = setInterval(() => {
    if (Date.now() - lebt > 30000) return ende();
    pingzeit = performance.now();
    rahmen(9, Buffer.alloc(0));
  }, 4000);
  buchse.on('data', (d) => {
    rest = rest.length ? Buffer.concat([rest, d]) : d;
    lebt = Date.now();
    while (rest.length >= 2) {
      const art = rest[0] & 15, fin = rest[0] & 128, maske = rest[1] & 128;
      let n = rest[1] & 127, o = 2;
      if (n === 126) { if (rest.length < 4) return; n = rest.readUInt16BE(2); o = 4; } else if (n === 127) return ende();
      if (!maske || n > GRENZE) return ende();
      if (rest.length < o + 4 + n) return;
      const m = rest.subarray(o, o + 4), p = Buffer.from(rest.subarray(o + 4, o + 4 + n));
      for (let i = 0; i < n; i++) p[i] ^= m[i & 3];
      rest = rest.subarray(o + 4 + n);
      if (art === 8) return ende();
      if (art === 9) { rahmen(10, p); continue; }
      if (art === 10) { ping = ping ? ping * 0.7 + (performance.now() - pingzeit) * 0.3 : performance.now() - pingzeit; continue; }
      if (art !== 0 && art !== 1) return ende();
      teile.push(p);
      teilgroesse += n;
      if (teilgroesse > GRENZE) return ende();
      if (!fin) continue;
      const text = Buffer.concat(teile).toString('utf8');
      teile = [];
      teilgroesse = 0;
      let j;
      try { j = JSON.parse(text); } catch { return ende(); }
      if (!j || typeof j !== 'object' || Array.isArray(j)) return ende();
      l.empfang(j);
      if (!offen) return;
    }
  });
  buchse.on('close', ende);
  buchse.on('error', ende);
  auf(l);
}
