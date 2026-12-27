export const STUFEN = {
  niedrig: { skala: 0.85, schatten: 1, sicht: 220, gras: 4500, texturen: 256, kanten: 'fxaa', nachbearbeitung: false, partikel: 0.5, verdeckung: false, figuren: 1, detail: 0.9, himmel: 0, strahlen: false, spiegel: false },
  mittel: { skala: 1, schatten: 2, sicht: 340, gras: 14000, texturen: 512, kanten: 'msaa', nachbearbeitung: true, partikel: 0.8, verdeckung: false, figuren: 2, detail: 1.4, himmel: 1, strahlen: false, spiegel: false },
  hoch: { skala: 1, schatten: 3, sicht: 520, gras: 40000, texturen: 1024, kanten: 'msaa', nachbearbeitung: true, partikel: 1.1, verdeckung: false, figuren: 2, detail: 2, himmel: 1, strahlen: true, spiegel: false },
  episch: { skala: 1, schatten: 4, sicht: 760, gras: 90000, texturen: 1024, kanten: 'msaa', nachbearbeitung: true, partikel: 1.4, verdeckung: true, figuren: 3, detail: 3, himmel: 2, strahlen: true, spiegel: false },
  maximal: { skala: 1, schatten: 5, sicht: 1100, gras: 260000, texturen: 2048, kanten: 'msaa8', nachbearbeitung: true, partikel: 2, verdeckung: true, figuren: 4, detail: 5, himmel: 3, strahlen: true, spiegel: true },
};
const FASSUNG = 5;
const UMZUG = { 3: { modus: 'krone', umbauLos: true }, 4: { umbauLos: true } };
const REST = { stufe: 'maximal', vonselbst: false, fenster: document.documentElement.hasAttribute('data-web') ? 'voll' : 'fenster', vsync: true, grenze: 0, automatik: false, sensX: 0.188, sensY: 0.188, sensZiel: 1, sensFern: 1, sensBau: 1.2, sensUmbau: 1.7, umbauLos: true, einfach: false, umkehren: false, sensTast: 1, tastgroesse: 1, autofeuer: false, zielhilfe: true, aufheben: true, blickfeld: 80, tasten: {}, gesamt: 0.7, effekte: 1, musik: 0.5, stimmen: 1, mikroart: 'druck', fps: false, schwere: 0, modus: 'krone', privat: true };
const SCHL = 'sturmkrone.einstellungen';
let e = null;
export function einstellungen() {
  if (e) return e;
  let g = {};
  try { g = JSON.parse(localStorage.getItem(SCHL)) || {}; } catch {}
  if (g.fassung !== FASSUNG) g = UMZUG[g.fassung] ? { ...g, ...UMZUG[g.fassung] } : Object.fromEntries(['gesamt', 'effekte', 'musik', 'fps', 'fenster', 'privat'].filter((n) => n in g).map((n) => [n, g[n]]));
  e = { ...STUFEN.maximal, ...REST, ...g, fassung: FASSUNG };
  e.neu = !g.stufe;
  return e;
}
export function setzen(o) {
  Object.assign(einstellungen(), o);
  const { neu, ...s } = e;
  try { localStorage.setItem(SCHL, JSON.stringify(s)); } catch {}
}
export function stufeWaehlen(n) { setzen({ ...STUFEN[n], stufe: n }); }
export const senkrecht = (waag) => (2 * Math.atan((Math.tan((waag * Math.PI) / 360) * 9) / 16) * 180) / Math.PI;
