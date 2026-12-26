export function zufall(saat) {
  let a = saat >>> 0;
  const z = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  z.von = (x, y) => x + (y - x) * z();
  z.ganz = (n) => Math.floor(z() * n);
  z.aus = (l) => l[Math.floor(z() * l.length)];
  z.gewicht = (l) => {
    let s = 0;
    for (const e of l) s += e[1];
    let r = z() * s;
    for (const e of l) if ((r -= e[1]) <= 0) return e[0];
    return l[l.length - 1][0];
  };
  return z;
}

export function rauschen(saat) {
  const h = (x, y) => {
    let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(saat, 144665);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  const glatt = (t) => t * t * (3 - 2 * t);
  const eins = (x, y) => {
    const ix = Math.floor(x), iy = Math.floor(y), tx = glatt(x - ix), ty = glatt(y - iy);
    const a = h(ix, iy), b = h(ix + 1, iy), c = h(ix, iy + 1), d = h(ix + 1, iy + 1);
    return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  };
  return (x, y, o = 4) => {
    let s = 0, k = 0.5, w = 0;
    for (let i = 0; i < o; i++) {
      s += eins(x, y) * k;
      w += k;
      k *= 0.5;
      x = x * 2.03 + 17.1;
      y = y * 2.03 - 9.7;
    }
    return s / w;
  };
}
