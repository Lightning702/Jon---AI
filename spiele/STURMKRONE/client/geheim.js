const rein = new TextEncoder(), raus = new TextDecoder(), ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const S = () => globalThis.crypto?.subtle;

export const geheimGeht = () => !!S();
export const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
export const zufallshex = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
export const zufallscode = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) => ABC[x & 31]).join('');
export const codeRein = (t) => String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
export const codeSchoen = (t) => String(t || '').replace(/(.{4})(?=.)/g, '$1-');
const text64 = (b) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const von64 = (t) => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

const aes = (b) => S().importKey('raw', b, 'AES-GCM', false, ['encrypt', 'decrypt']);

async function dehnen(text, salz) {
  const k = await S().importKey('raw', rein.encode(text), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await S().deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: rein.encode(salz), iterations: 200000 }, k, 384));
}

const fertig = new Map();
function ort(art, text) {
  const n = art + text;
  if (!fertig.has(n)) fertig.set(n, dehnen(text, `sturmkrone/${art}/1`).then(async (b) => ({ thema: `sk1/${art}/${hex(b.subarray(0, 16))}`, schluessel: await aes(b.subarray(16, 48)) })));
  return fertig.get(n);
}
export const gruppenort = (code) => ort('g', code);
export const postort = (code) => ort('p', code);

export async function zu(schluessel, thema, o) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const c = new Uint8Array(await S().encrypt({ name: 'AES-GCM', iv, additionalData: rein.encode(thema) }, schluessel, rein.encode(JSON.stringify(o))));
  const b = new Uint8Array(12 + c.length);
  b.set(iv);
  b.set(c, 12);
  return b;
}

export async function auf(schluessel, thema, b) {
  if (b.length < 29 || b.length > 60000) return null;
  try {
    const o = JSON.parse(raus.decode(await S().decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: rein.encode(thema) }, schluessel, b.subarray(12))));
    return o && typeof o === 'object' && !Array.isArray(o) ? o : null;
  } catch { return null; }
}

const KURVE = { name: 'ECDH', namedCurve: 'P-256' };

export async function kennungVon(pub) {
  const b = von64(pub);
  if (b.length !== 65 || b[0] !== 4) throw new Error('Kein gültiger Schlüssel');
  const h = new Uint8Array(await S().digest('SHA-256', b));
  let t = '';
  for (let i = 0; i < 12; i++) { const n = i * 5, w = (h[n >> 3] << 8) | h[(n >> 3) + 1]; t += ABC[(w >> (11 - (n & 7))) & 31]; }
  return t;
}

export async function ausweisNeu() {
  const p = await S().generateKey(KURVE, true, ['deriveBits']);
  return S().exportKey('jwk', p.privateKey);
}

export async function ausweisLesen(jwk) {
  const geheim = await S().importKey('jwk', { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y, d: jwk.d }, KURVE, false, ['deriveBits']);
  const pub = text64(Uint8Array.of(4, ...von64(jwk.x), ...von64(jwk.y)));
  return { geheim, pub, code: await kennungVon(pub) };
}

export async function paarort(ausweis, pub) {
  const fremd = await S().importKey('raw', von64(pub), KURVE, false, []);
  const z = await S().deriveBits({ name: 'ECDH', public: fremd }, ausweis.geheim, 256);
  const k = await S().importKey('raw', z, 'HKDF', false, ['deriveBits']);
  const b = new Uint8Array(await S().deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: rein.encode('sturmkrone/f/1'), info: new Uint8Array(0) }, k, 384));
  return { thema: 'sk1/f/' + hex(b.subarray(0, 16)), schluessel: await aes(b.subarray(16, 48)) };
}
