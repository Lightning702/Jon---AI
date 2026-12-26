import { starten } from '../server/start.js';
import { WAREN } from '../gemeinsam/katalog.js';
import { TEILE } from '../gemeinsam/teile.js';
const s = await starten({ port: +process.argv[3], daten: process.argv[5], wartenPrivat: 3 });
const alt = s.halle.konten.gast.bind(s.halle.konten);
s.halle.konten.gast = () => {
  const g = alt();
  g.k.besitz = WAREN.map((w) => w.id);
  Object.assign(g.k.ausruestung, JSON.parse(process.env.TRACHT || '{}'));
  s.halle.konten.s.sichern(g.k);
  return g;
};
console.log('Trachtserver bereit');
const ort = process.env.ORT;
if (ort) setInterval(() => {
  for (const r of s.halle.runden.values?.() ?? s.halle.runden) {
    const m = r.alle.find((t) => !t.bot);
    if (!m || !m.lebt || m.imFlug || m.k.modus !== 'fuss' || m.fertig) continue;
    m.fertig = true;
    let [x, z] = ort.split(',').map(Number);
    if (/^(baum|busch)/.test(ort)) { const b = [...r.raum.teile.values()].map((q) => q.t).filter((q) => TEILE[q.t].name === ort && Math.hypot(q.x, q.z) < 300).sort((a, b) => a.id - b.id)[3]; x = b.x + 0.3; z = b.z + 1.2; }
    Object.assign(m.k, { x, z, y: r.welt.g.hoehe(x, z) + 0.4 });
    m.eingaben = [];
    console.log('ORT', x.toFixed(1), z.toFixed(1));
  }
}, 100);
