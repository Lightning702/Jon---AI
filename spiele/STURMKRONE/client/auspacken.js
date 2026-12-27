export function auspacken(roh) {
  const d = new Uint8Array(roh.buffer || roh, roh.byteOffset || 0, roh.byteLength), kl = d[0] | (d[1] << 8) | (d[2] << 16) | (d[3] << 24);
  const { g, n, r } = JSON.parse(new TextDecoder().decode(d.subarray(4, 4 + kl)));
  const lang = g.buffers[0].byteLength, V = g.bufferViews, text = new TextEncoder().encode(JSON.stringify(g)), tl = (text.length + 3) & ~3;
  const aus = new ArrayBuffer(28 + tl + lang), B = new Uint8Array(aus), W = new DataView(aus), start = 28 + tl;
  [0x46546c67, 2, aus.byteLength, tl, 0x4e4f534a].forEach((x, i) => W.setUint32(i * 4, x, true));
  B.fill(32, 20, 20 + tl);
  B.set(text, 20);
  W.setUint32(20 + tl, lang, true);
  W.setUint32(24 + tl, 0x004e4942, true);
  const summe = (f) => n.reduce((s, x) => s + f(x), 0), knochen = (x) => (x[5] === 32 ? x[3] * 4 : 0);
  const weiten = [(x) => x[10], (x) => x[11], (x) => x[3] * 3, (x) => x[3] * 3, (x) => x[3] * 3, (x) => x[3] * 4, (x) => x[3] * 4, knochen, knochen, (x) => (x[2] < 0 ? 0 : x[3] * 4)];
  let o = 4 + kl;
  const lauf = weiten.map((f) => { const a = o; o += summe(f); return a; });
  for (const x of n) {
    const [vi, ii, ui, K, M, s, q, mx, my, mz] = x, min = [mx, my, mz], [codes, rest, pl, ph, no, fa, st, kn, ge, uv] = lauf;
    const I = K < 65536 ? new Uint16Array(M) : new Uint32Array(M), bezug = new Int32Array(K), kanten = new Int32Array(32), ecken = new Int32Array(16);
    let eo = 0, vo = 0, letzt = 0, neu = 0, ro = rest;
    const kante = (a, b) => { kanten[eo * 2] = a; kanten[eo * 2 + 1] = b; eo = (eo + 1) & 15; };
    const zahl = () => { let v = 0, h = 0, b; do { b = d[ro++]; v |= (b & 127) << h; h += 7; } while (b > 127); letzt += (v >>> 1) ^ -(v & 1); return letzt; };
    for (let t = 0, co = codes; t < M; t += 3) {
      const c = d[co++], hit = c >> 4, w = c & 15;
      if (hit < 15) {
        const p = ((eo - 1 - hit) & 15) * 2, a = kanten[p], b = kanten[p + 1];
        let v;
        if (w === 0) { v = neu++; bezug[v] = b; } else v = w === 15 ? zahl() : ecken[(vo - w) & 15];
        if (w === 0 || w === 15) { ecken[vo] = v; vo = (vo + 1) & 15; }
        I[t] = a; I[t + 1] = b; I[t + 2] = v;
        kante(v, b); kante(a, v);
      } else {
        const z = d[ro++], e = [w, z >> 4, z & 15], u = [0, 0, 0];
        for (let k = 0; k < 3; k++) if (e[k] === 0) { u[k] = neu++; bezug[u[k]] = k ? -2 : u[k] - 1; } else if (e[k] < 15) u[k] = ecken[(vo - e[k]) & 15];
        for (let k = 0; k < 3; k++) if (e[k] === 15) u[k] = zahl();
        for (let k = 0; k < 3; k++) {
          if (e[k] === 0 && bezug[u[k]] === -2) bezug[u[k]] = u[k - 1];
          if (e[k] === 0 || e[k] === 15) { ecken[vo] = u[k]; vo = (vo + 1) & 15; }
          I[t + k] = u[k];
        }
        kante(u[1], u[0]); kante(u[2], u[1]); kante(u[0], u[2]);
      }
    }
    B.set(new Uint8Array(I.buffer), start + V[ii].byteOffset);
    const z = start + V[vi].byteOffset, Q = new Int32Array(K * 3), F = new Float32Array(K * 3);
    for (let i = 0; i < K; i++) {
      const b = bezug[i], a = z + i * s, v = z + b * s;
      for (let k = 0; k < 3; k++) {
        const c = d[pl + k * K + i] | (d[ph + k * K + i] << 8), w = ((c >>> 1) ^ -(c & 1)) + (b < 0 ? 0 : Q[b * 3 + k]), m = d[no + k * K + i];
        Q[i * 3 + k] = w;
        F[i * 3 + k] = min[k] + w * q;
        W.setFloat32(a + k * 4, F[i * 3 + k], true);
        B[a + 12 + k] = ((m >>> 1) ^ -(m & 1)) + (b < 0 ? 0 : B[v + 12 + k]);
      }
      for (let k = 0; k < 4; k++) {
        B[a + 16 + k] = d[fa + k * K + i] + (b < 0 ? 0 : B[v + 16 + k]);
        B[a + 20 + k] = d[st + k * K + i] + (b < 0 ? 0 : B[v + 20 + k]);
        if (s === 32) { B[a + 24 + k] = d[kn + k * K + i] ^ (b < 0 ? 0 : B[v + 24 + k]); B[a + 28 + k] = d[ge + k * K + i] + (b < 0 ? 0 : B[v + 28 + k]); }
      }
    }
    if (ui >= 0) {
      const y = start + V[ui].byteOffset, U = new Int32Array(K * 2);
      for (let i = 0; i < K; i++) for (let k = 0; k < 2; k++) {
        const c = d[uv + k * 2 * K + i] | (d[uv + (k * 2 + 1) * K + i] << 8);
        U[i * 2 + k] = ((c >>> 1) ^ -(c & 1)) + (bezug[i] < 0 ? 0 : U[bezug[i] * 2 + k]);
        W.setFloat32(y + i * 8 + k * 4, U[i * 2 + k] / 16384, true);
      }
    }
    weiten.forEach((f, i) => { lauf[i] += f(x); });
  }
  for (const i of r) { B.set(d.subarray(o, o + V[i].byteLength), start + V[i].byteOffset); o += V[i].byteLength; }
  return aus;
}
