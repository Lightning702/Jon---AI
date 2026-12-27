const HEX = Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, '0'));

export class Bytes extends Uint8Array {
  toString(art) {
    if (art === 'hex') return Array.from(this, (x) => HEX[x]).join('');
    if (art === 'base64url' || art === 'base64') {
      const t = btoa(String.fromCharCode(...this));
      return art === 'base64' ? t : t.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    return new TextDecoder().decode(this);
  }
  readUIntBE(o, n) { let z = 0; for (let i = 0; i < n; i++) z = z * 256 + this[o + i]; return z; }
  readUInt16BE(o = 0) { return this.readUIntBE(o, 2); }
}

export const randomBytes = (n) => crypto.getRandomValues(new Bytes(n));

function vonText(t, art) {
  if (typeof t !== 'string') return Bytes.from(t);
  if (art === 'hex') return Bytes.from(t.match(/../g) || [], (x) => parseInt(x, 16));
  return Bytes.from(new TextEncoder().encode(t));
}
globalThis.Buffer ||= { from: vonText };

export function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}

const K = [], H0 = [];
for (let n = 2; K.length < 64; n++) {
  let prim = true;
  for (let t = 2; t * t <= n; t++) if (n % t === 0) { prim = false; break; }
  if (!prim) continue;
  if (H0.length < 8) H0.push((Math.sqrt(n) % 1) * 4294967296 | 0);
  K.push((Math.cbrt(n) % 1) * 4294967296 | 0);
}
const dreh = (x, n) => (x >>> n) | (x << (32 - n));

export function sha256(daten) {
  const n = daten.length, b = new Uint8Array(((n + 8) >> 6 << 6) + 64), v = new DataView(b.buffer), h = H0.slice(), w = new Int32Array(64);
  b.set(daten);
  b[n] = 128;
  v.setUint32(b.length - 8, Math.floor(n / 536870912));
  v.setUint32(b.length - 4, n << 3);
  for (let o = 0; o < b.length; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = v.getInt32(o + i * 4);
    for (let i = 16; i < 64; i++) {
      const x = w[i - 15], y = w[i - 2];
      w[i] = (w[i - 16] + (dreh(x, 7) ^ dreh(x, 18) ^ (x >>> 3)) + w[i - 7] + (dreh(y, 17) ^ dreh(y, 19) ^ (y >>> 10))) | 0;
    }
    let [p, q, r, s, t, u, x, y] = h;
    for (let i = 0; i < 64; i++) {
      const a = (y + (dreh(t, 6) ^ dreh(t, 11) ^ dreh(t, 25)) + ((t & u) ^ (~t & x)) + K[i] + w[i]) | 0;
      const c = ((dreh(p, 2) ^ dreh(p, 13) ^ dreh(p, 22)) + ((p & q) ^ (p & r) ^ (q & r))) | 0;
      y = x; x = u; u = t; t = (s + a) | 0; s = r; r = q; q = p; p = (a + c) | 0;
    }
    [p, q, r, s, t, u, x, y].forEach((z, i) => { h[i] = (h[i] + z) | 0; });
  }
  const a = new Bytes(32), d = new DataView(a.buffer);
  h.forEach((z, i) => d.setInt32(i * 4, z));
  return a;
}

export function createHash() {
  const teile = [];
  return {
    update(t) { teile.push(vonText(t)); return this; },
    digest(art) {
      const g = new Bytes(teile.reduce((s, t) => s + t.length, 0));
      let o = 0;
      for (const t of teile) { g.set(t, o); o += t.length; }
      const h = sha256(g);
      return art ? h.toString(art) : h;
    },
  };
}

export const scrypt = (_p, _s, _n, fertig) => fertig(new Error('Das geht nur in Jon.'));
export default { randomBytes, createHash, timingSafeEqual, scrypt };
