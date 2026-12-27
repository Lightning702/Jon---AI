import { zufallshex } from './geheim.js';

const ORTE = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
const rein = new TextEncoder(), raus = new TextDecoder();
const kurz = (t) => { const b = rein.encode(t); return Uint8Array.of(b.length >> 8, b.length & 255, ...b); };

function paket(art, ...teile) {
  let n = 0;
  for (const t of teile) n += t.length;
  const kopf = [art];
  for (let r = n; ;) { const b = r & 127; r >>>= 7; kopf.push(r ? b | 128 : b); if (!r) break; }
  const p = new Uint8Array(kopf.length + n);
  p.set(kopf);
  let o = kopf.length;
  for (const t of teile) { p.set(t, o); o += t.length; }
  return p;
}

const passt = (filter, thema) => filter === thema || (filter.endsWith('/+') && thema.startsWith(filter.slice(0, -1)) && !thema.includes('/', filter.length - 1));

class Draht {
  constructor(ort, boten) {
    this.ort = ort;
    this.boten = boten;
    this.nr = 0;
    this.pause = 1500;
    this.wartend = [];
    this.auf();
  }

  auf() {
    if (this.boten.zu) return;
    this.da = false;
    this.rest = new Uint8Array(0);
    let w;
    try { w = new WebSocket(this.ort, 'mqtt'); } catch { return; }
    this.w = w;
    w.binaryType = 'arraybuffer';
    const frist = setTimeout(() => { if (!this.da) w.close(); }, 9000);
    w.onopen = () => w.send(paket(16, kurz('MQTT'), Uint8Array.of(4, 2, 0, 90), kurz('sk' + zufallshex(9))));
    w.onmessage = ({ data }) => { if (w === this.w) this.lesen(new Uint8Array(data)); };
    w.onerror = () => {};
    w.onclose = () => {
      clearTimeout(frist);
      clearInterval(this.uhr);
      if (w !== this.w) return;
      this.da = false;
      this.boten.lage();
      if (this.boten.zu) return;
      this.neu = setTimeout(() => this.auf(), this.pause);
      this.pause = Math.min(60000, this.pause * 2);
    };
  }

  lesen(d) {
    this.zuletzt = Date.now();
    let b = d;
    if (this.rest.length) { b = new Uint8Array(this.rest.length + d.length); b.set(this.rest); b.set(d, this.rest.length); }
    let o = 0;
    while (b.length - o >= 2) {
      let n = 0, s = 0, i = o + 1, x = 0;
      do { x = b[i++]; n += (x & 127) * 2 ** s; s += 7; } while (x > 127 && s < 28 && i < b.length);
      if (x > 127 || b.length < i + n) break;
      this.paket(b[o], b.subarray(i, i + n));
      o = i + n;
    }
    this.rest = b.slice(o);
    if (this.rest.length > 300000) this.w.close();
  }

  paket(art, k) {
    const t = art >> 4;
    if (t === 2) {
      if (k[1]) return this.w.close();
      this.da = true;
      this.pause = 1500;
      for (const f of this.boten.themen.keys()) this.hoeren(f);
      const j = Date.now();
      for (const [zeit, p] of this.wartend.splice(0)) if (j - zeit < 20000) this.w.send(p);
      this.uhr = setInterval(() => {
        if (Date.now() - this.zuletzt > 150000) return this.w.close();
        this.w.send(paket(192));
      }, 40000);
      this.boten.lage();
    } else if (t === 3) {
      const n = (k[0] << 8) | k[1], q = (art >> 1) & 3;
      this.boten.kommt(raus.decode(k.subarray(2, 2 + n)), k.slice(2 + n + (q ? 2 : 0)));
    }
  }

  melden(p, merken) {
    if (this.da && this.w.readyState === 1) this.w.send(p);
    else if (merken) { this.wartend.push([Date.now(), p]); if (this.wartend.length > 60) this.wartend.shift(); }
  }

  marke() { this.nr = (this.nr % 65535) + 1; return Uint8Array.of(this.nr >> 8, this.nr & 255); }
  hoeren(f) { this.melden(paket(130, this.marke(), kurz(f), Uint8Array.of(0)), false); }
  schweigen(f) { this.melden(paket(162, this.marke(), kurz(f)), false); }
  ende() { clearTimeout(this.neu); clearInterval(this.uhr); if (this.da) this.w.send(paket(224)); this.w?.close(); }
}

export class Boten {
  constructor(orte = ORTE) {
    this.themen = new Map();
    this.gesehen = new Set();
    this.beiLage = new Set();
    this.zu = false;
    this.draehte = orte.map((o) => new Draht(o, this));
  }

  get da() { return this.draehte.some((d) => d.da); }

  lage() { for (const f of this.beiLage) f(this.da); }

  hoeren(thema, f) {
    this.themen.set(thema, f);
    for (const d of this.draehte) d.hoeren(thema);
  }

  schweigen(thema) {
    if (!this.themen.delete(thema)) return;
    for (const d of this.draehte) d.schweigen(thema);
  }

  senden(thema, b, bleibt = false) {
    const p = paket(bleibt ? 49 : 48, kurz(thema), b);
    for (const d of this.draehte) d.melden(p, true);
  }

  leeren(thema) { this.senden(thema, new Uint8Array(0), true); }

  kommt(thema, b) {
    if (!b.length) { for (const [f, h] of this.themen) if (h.leer && passt(f, thema)) h.leer(thema); return; }
    const m = thema + String.fromCharCode(...b.subarray(0, 16));
    if (this.gesehen.has(m)) return;
    this.gesehen.add(m);
    if (this.gesehen.size > 800) this.gesehen.delete(this.gesehen.values().next().value);
    for (const [f, h] of this.themen) if (passt(f, thema)) h(b, thema);
  }

  ende() {
    this.zu = true;
    for (const d of this.draehte) d.ende();
  }
}

function orte() {
  if (typeof location === 'undefined' || !/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) return ORTE;
  const q = new URLSearchParams(location.search);
  return q.has('pruefung') && q.get('boten') ? [q.get('boten')] : ORTE;
}
export const NUR_HIER = orte() !== ORTE;
let eine = null;
export const boten = () => (eine ||= new Boten(orte()));
export const botenDa = () => eine;
