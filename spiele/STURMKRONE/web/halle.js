import { dateien, beobachten } from './ersatz/fs.js';
import { Konten } from '../server/konten.js';
import { Halle } from '../server/halle.js';

const ORDNER = '/daten', BLEIBT = ['konten.json', 'angebot.json'].map((n) => `${ORDNER}/${n}`), VOLL = 400000;
let lager = null, gesperrt = false, uhr = 0, schreibt = false;
const seiten = new Set(), klein = self.name === 'klein';

function rechenzeit() {
  const l = Array.from({ length: 400 }, (_, i) => ({ x: i * 1.7, z: i * 0.9, n: new Map([[i, i]]) }));
  let best = 1e9, s = 0;
  for (let r = 0; r < 4; r++) {
    const a = performance.now();
    for (let i = 0; i < l.length; i++) for (let j = 0; j < l.length; j++) { const d = Math.hypot(l[i].x - l[j].x, l[i].z - l[j].z); if (d < 200) s += Math.sin(d) + (l[j].n.get(i) ?? 1); }
    best = Math.min(best, performance.now() - a);
  }
  return s ? best : 1e9;
}

const oeffnen = () => new Promise((gut) => {
  try {
    const a = indexedDB.open('sturmkrone', 1);
    a.onupgradeneeded = () => a.result.createObjectStore('dateien');
    a.onsuccess = () => { a.result.onversionchange = () => a.result.close(); gut(a.result); };
    a.onerror = a.onblocked = () => gut(null);
  } catch { gut(null); }
});

const holen = (n) => new Promise((gut) => {
  if (!lager) return gut(null);
  try {
    const a = lager.transaction('dateien').objectStore('dateien').get(n);
    a.onsuccess = () => gut(a.result ?? null);
    a.onerror = () => gut(null);
  } catch { gut(null); }
});

function sperren() {
  const l = self.navigator?.locks;
  if (!l) return;
  l.request('sturmkrone', { steal: true }, () => new Promise(() => {})).catch(() => {
    gesperrt = true;
    for (const p of seiten) p.senden({ e: 'zweitertab' });
  });
}

function ablegen() {
  clearTimeout(uhr);
  uhr = 0;
  if (!lager || gesperrt || !halle) return;
  schreibt = true;
  halle.konten.s.verdichten();
  schreibt = false;
  try {
    const s = lager.transaction('dateien', 'readwrite').objectStore('dateien');
    for (const n of BLEIBT) if (dateien.has(n)) s.put(dateien.get(n), n);
  } catch {}
}

let halle = null;
const bereit = (async () => {
  if (__ANGEBOT__) dateien.set('/spiel/gemeinsam/angebot.json', __ANGEBOT__);
  lager = await oeffnen();
  for (const n of BLEIBT) { const t = await holen(n); if (typeof t === 'string') dateien.set(n, t); }
  let konten;
  try { konten = new Konten(ORDNER); } catch (f) {
    if (lager) try { lager.transaction('dateien', 'readwrite').objectStore('dateien').put(dateien.get(BLEIBT[0]), BLEIBT[0] + '.kaputt'); } catch {}
    for (const n of BLEIBT) dateien.delete(n);
    konten = new Konten(ORDNER);
  }
  const ms = rechenzeit();
  self.rechenzeit = ms;
  halle = new Halle(konten, { warten: 5, wartenPrivat: 5, kleider: klein ? 10 : 18, plaetze: ms > 60 ? 40 : ms > 32 ? 60 : 100 });
  beobachten(() => { if (!schreibt && !uhr) uhr = setTimeout(ablegen, 300); });
  sperren();
})();

function leitung(port) {
  let weg = false, unterwegs = 0;
  const l = {
    rtt: 0, halt: false,
    senden(o, wichtig = true) {
      if (weg || (!wichtig && l.stau)) return;
      const t = JSON.stringify(o);
      unterwegs += t.length;
      port.postMessage(t);
    },
    schliessen() { if (!weg) port.postMessage(null); l.ende(); },
    ende() { if (weg) return; weg = true; port.close(); seiten.delete(l); l.zu?.(); },
    get ping() { return l.rtt; },
    get stau() { return l.halt || unterwegs > VOLL; },
    empfang: () => {},
  };
  port.onmessage = ({ data }) => {
    if (data === null) return l.ende();
    if (typeof data === 'number') { unterwegs = Math.max(0, unterwegs - data); return; }
    let j;
    try { j = JSON.parse(data); } catch { return; }
    if (j && typeof j === 'object' && !Array.isArray(j)) l.empfang(j);
  };
  return l;
}

self.onmessage = async ({ data, ports: [port] }) => {
  if (data?.a === 'sichern') { await bereit; if (uhr) ablegen(); return; }
  if (data?.a !== 'leitung' || !port) return;
  await bereit;
  const l = leitung(port), p = halle.ankunft(l, '127.0.0.1', !!data.besuch);
  l.zu = () => halle.abschied(p);
  if (!data.besuch) seiten.add(l);
  port.postMessage('{"e":"offen"}');
  if (gesperrt) l.senden({ e: 'zweitertab' });
};
