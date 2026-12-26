import { starten } from '../server/start.js';
import { WARE } from '../gemeinsam/katalog.js';
import { neuesFahrzeug, FAHRZEUGE } from '../gemeinsam/fahrzeuge.js';
const s = await starten({ port: +process.argv[3], daten: process.argv[5], wartenPrivat: 3 });
console.log('Fahrserver bereit');
const liste = (process.env.FAHRZEUGLISTE || 'auto_buggy').split(',');
let n = -1, seit = 0;
setInterval(() => {
  for (const r of s.halle.runden.values?.() ?? s.halle.runden) {
    const m = r.alle.find((t) => !t.bot);
    if (!m) continue;
    if (process.env.OUTFIT) m.kos.outfit = process.env.OUTFIT;
    if (r.phase !== 'kampf' && r.phase !== 'flug') continue;
    if (!m.lebt || m.imFlug || (n < 0 && m.k.modus !== 'fuss')) continue;
    m.leben = 100;
    if (Date.now() - seit < 7000 || n + 1 >= liste.length) continue;
    seit = Date.now();
    n++;
    if (m.sitz) { const f = r.wagen.get(m.sitz.wagen); r.aussteigen(m); if (f) r.wagen.delete(f.id); }
    const w = WARE[liste[n]], x = 14, z = 3, y = r.welt.g.hoehe(x, z);
    Object.assign(m.k, { x, z, y: y + 1 });
    const f = { ...neuesFahrzeug(w.wagen, x, y + 0.3, z, 0), id: r.id++, lack: w.id, leute: [], offen: !!FAHRZEUGE[w.wagen].offen };
    r.wagen.set(f.id, f);
    r.einsteigen(m, f);
  }
}, 100);
