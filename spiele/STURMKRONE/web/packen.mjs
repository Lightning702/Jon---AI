import zlib from 'node:zlib';

const STUFEN = 16383, POLSTER = 4;
const zz = (x) => ((x << 1) ^ (x >> 31)) >>> 0;
const rund = (n) => (n + POLSTER - 1) & ~(POLSTER - 1);

function ordnen(I, N) {
  const T = I.length / 3, ab = new Uint32Array(N + 1);
  for (const v of I) ab[v + 1]++;
  for (let i = 0; i < N; i++) ab[i + 1] += ab[i];
  const an = new Uint32Array(I.length), pos = ab.slice(), lebt = new Uint32Array(N);
  for (let t = 0; t < T; t++) for (let k = 0; k < 3; k++) { an[pos[I[t * 3 + k]]++] = t; lebt[I[t * 3 + k]]++; }
  const fertig = new Uint8Array(T), aus = new Uint32Array(I.length), stapel = [], zeit = new Uint32Array(N), K = 16;
  let s = K + 1, f = I[0], o = 0, lauf = 0;
  while (f >= 0) {
    const nach = [];
    for (let e = ab[f]; e < ab[f + 1]; e++) {
      const t = an[e];
      if (fertig[t]) continue;
      for (let k = 0; k < 3; k++) { const v = I[t * 3 + k]; aus[o++] = v; stapel.push(v); nach.push(v); lebt[v]--; if (s - zeit[v] > K) zeit[v] = s++; }
      fertig[t] = 1;
    }
    let best = -1, bp = -1;
    for (const v of nach) if (lebt[v] > 0) { const p = s - zeit[v] + 2 * lebt[v] <= K ? s - zeit[v] : 0; if (p > bp) { bp = p; best = v; } }
    if (best < 0) {
      while (stapel.length && best < 0) { const v = stapel.pop(); if (lebt[v] > 0) best = v; }
      while (best < 0 && lauf < N) { if (lebt[lauf] > 0) best = lauf; lauf++; }
    }
    f = best;
  }
  return aus;
}

function dreiecke(I, N) {
  const neu = new Int32Array(N).fill(-1), alt = [], codes = [], rest = [], bezug = [], kanten = new Int32Array(32).fill(-1), ecken = new Int32Array(16).fill(-1);
  let eo = 0, vo = 0, letzt = 0;
  const nummer = (v) => { if (neu[v] < 0) { neu[v] = alt.length; alt.push(v); } return neu[v]; };
  const kante = (a, b) => { kanten[eo * 2] = a; kanten[eo * 2 + 1] = b; eo = (eo + 1) & 15; };
  const ecke = (v) => { ecken[vo] = v; vo = (vo + 1) & 15; };
  const suche = (v) => { for (let i = 0; i < 14; i++) if (ecken[(vo - 1 - i) & 15] === v) return i + 1; return 15; };
  const zahl = (v) => { let d = zz(v - letzt); while (d > 127) { rest.push((d & 127) | 128); d >>>= 7; } rest.push(d); letzt = v; };
  for (let t = 0; t < I.length; t += 3) {
    const e = [I[t], I[t + 1], I[t + 2]];
    let hit = -1, dreh = 0;
    for (let i = 0; i < 15 && hit < 0; i++) {
      const p = ((eo - 1 - i) & 15) * 2;
      for (let k = 0; k < 3; k++) { const a = neu[e[k]]; if (a >= 0 && kanten[p] === a && kanten[p + 1] === neu[e[(k + 1) % 3]]) { hit = i; dreh = k; break; } }
    }
    if (hit >= 0) {
      const a = neu[e[dreh]], b = neu[e[(dreh + 1) % 3]], v = e[(dreh + 2) % 3], frisch = neu[v] < 0, c = nummer(v), code = frisch ? 0 : suche(c);
      codes.push((hit << 4) | code);
      if (frisch) bezug.push(b);
      if (code === 15) zahl(c);
      if (code === 0 || code === 15) ecke(c);
      kante(c, b); kante(a, c);
    } else {
      let k0 = 0;
      for (let k = 0; k < 3; k++) if (neu[e[k]] < 0) { k0 = k; break; }
      const n = [], c = [];
      for (let k = 0; k < 3; k++) {
        const v = e[(k0 + k) % 3], frisch = neu[v] < 0, x = nummer(v);
        if (frisch) bezug.push(k ? n[k - 1] : x - 1);
        n.push(x); c.push(frisch ? 0 : suche(x));
      }
      codes.push(240 | c[0]); rest.push((c[1] << 4) | c[2]);
      for (let k = 0; k < 3; k++) if (c[k] === 15) zahl(n[k]);
      for (let k = 0; k < 3; k++) if (c[k] === 0 || c[k] === 15) ecke(n[k]);
      kante(n[1], n[0]); kante(n[2], n[1]); kante(n[0], n[2]);
    }
  }
  return { alt, bezug, codes: Buffer.from(codes), rest: Buffer.from(rest) };
}

export function packen(glb) {
  const lang = glb.readUInt32LE(12), g = JSON.parse(glb.subarray(20, 20 + lang).toString()), bin = glb.subarray(28 + lang);
  const S = Array.from({ length: 10 }, () => []), netze = [], belegt = new Set(), sichten = g.bufferViews.map((v) => ({ ...v }));
  const ort = (i) => g.bufferViews[i].byteOffset || 0;
  for (const m of g.meshes) for (const p of m.primitives) {
    const A = p.attributes, pa = g.accessors[A.POSITION], vi = pa.bufferView, ia = g.accessors[p.indices], s = g.bufferViews[vi].byteStride, o = ort(vi), oi = ort(ia.bufferView);
    if (belegt.has(vi) || belegt.has(ia.bufferView) || (s !== 24 && s !== 32)) throw new Error('Unbekannter Aufbau');
    const breit = ia.componentType === 5125;
    let I = new Uint32Array(ia.count);
    for (let i = 0; i < I.length; i++) I[i] = breit ? bin.readUInt32LE(oi + i * 4) : bin.readUInt16LE(oi + i * 2);
    I = ordnen(I, pa.count);
    const { alt, bezug, codes, rest } = dreiecke(I, pa.count), K = alt.length, q = Math.max(1e-6, ...pa.max.map((x, k) => x - pa.min[k])) / STUFEN;
    const Q = new Int32Array(K * 3);
    for (let i = 0; i < K; i++) for (let k = 0; k < 3; k++) Q[i * 3 + k] = Math.round((bin.readFloatLE(o + alt[i] * s + k * 4) - pa.min[k]) / q);
    const pl = Buffer.alloc(K * 3), ph = Buffer.alloc(K * 3), no = Buffer.alloc(K * 3), fa = Buffer.alloc(K * 4), st = Buffer.alloc(K * 4), kn = Buffer.alloc(s === 32 ? K * 4 : 0), ge = Buffer.alloc(s === 32 ? K * 4 : 0);
    for (let i = 0; i < K; i++) {
      const r = bezug[i], a = o + alt[i] * s, b = r < 0 ? -1 : o + alt[r] * s, x = (n) => (b < 0 ? 0 : bin[b + n]);
      for (let k = 0; k < 3; k++) {
        const c = zz(Q[i * 3 + k] - (r < 0 ? 0 : Q[r * 3 + k]));
        pl[k * K + i] = c & 255; ph[k * K + i] = c >> 8;
        no[k * K + i] = zz(((bin[a + 12 + k] - x(12 + k)) << 24) >> 24);
      }
      for (let k = 0; k < 4; k++) {
        fa[k * K + i] = bin[a + 16 + k] - x(16 + k);
        st[k * K + i] = bin[a + 20 + k] - x(20 + k);
        if (s === 32) { kn[k * K + i] = bin[a + 24 + k] ^ x(24 + k); ge[k * K + i] = bin[a + 28 + k] - x(28 + k); }
      }
    }
    let uv = Buffer.alloc(0), ui = -1;
    if (A.TEXCOORD_1 !== undefined) {
      ui = g.accessors[A.TEXCOORD_1].bufferView;
      uv = Buffer.alloc(K * 4);
      const u = (i, k) => Math.round(Math.max(-1, Math.min(2, bin.readFloatLE(ort(ui) + alt[i] * 8 + k * 4))) * 16384);
      for (let i = 0; i < K; i++) for (let k = 0; k < 2; k++) { const c = zz(u(i, k) - (bezug[i] < 0 ? 0 : u(bezug[i], k))); uv[k * 2 * K + i] = c & 255; uv[(k * 2 + 1) * K + i] = c >> 8; }
      g.accessors[A.TEXCOORD_1].count = K;
      sichten[ui].byteLength = K * 8;
      belegt.add(ui);
    }
    [codes, rest, pl, ph, no, fa, st, kn, ge, uv].forEach((b, n) => S[n].push(b));
    for (const n of Object.values(A)) g.accessors[n].count = K;
    const klein = K < 65536;
    Object.assign(ia, { componentType: klein ? 5123 : 5125 });
    sichten[vi].byteLength = K * s;
    sichten[ia.bufferView].byteLength = I.length * (klein ? 2 : 4);
    belegt.add(vi).add(ia.bufferView);
    netze.push([vi, ia.bufferView, ui, K, I.length, s, q, ...pa.min, codes.length, rest.length]);
  }
  const roh = g.bufferViews.map((_, i) => i).filter((i) => !belegt.has(i));
  let o = 0;
  sichten.forEach((v) => { v.byteOffset = o; o = rund(o + v.byteLength); });
  const kopf = Buffer.from(JSON.stringify({ g: { ...g, bufferViews: sichten, buffers: [{ byteLength: o }] }, n: netze, r: roh }));
  const anfang = Buffer.alloc(4);
  anfang.writeUInt32LE(kopf.length);
  return zlib.deflateSync(Buffer.concat([anfang, kopf, ...S.flat(), ...roh.map((i) => bin.subarray(ort(i), ort(i) + g.bufferViews[i].byteLength))]), { level: 9, memLevel: 9 });
}
