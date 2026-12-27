import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { starten } from '../server/start.js';
const s = await starten({ port: +process.argv[3], daten: process.argv[5], wartenPrivat: 1 });
console.log('Bauserver bereit');
const fertig = new WeakSet();
let n = 0;
setInterval(() => {
  for (const r of s.halle.runden.values?.() ?? s.halle.runden) {
    const m = r.alle.find((t) => !t.bot);
    if (!m || r.phase === 'lobby') continue;
    if (fertig.has(r)) {
      if (++n % 5 === 0) writeFileSync(join(process.argv[5], 'plan.json'), JSON.stringify([...r.plan.entries()].filter(([, t]) => t.wer === m.team).map(([k, t]) => [k, t.id, t.t, t.v || 0, t.d]).sort()));
      continue;
    }
    const g = r.welt.g;
    suche: for (let x = -300; x < 300; x += 12) for (let z = -300; z < 300; z += 12) {
      const h = g.hoehe(x, z);
      if (h < 2 || Math.abs(h - Math.round(h / 3) * 3) > (process.env.HUEGEL ? 9 : 0.12) || r.raum.nahe(x - 11, z - 11, x + 11, z + 11).length) continue;
      if ([[-9, 0], [9, 0], [0, -9], [0, 9], [-9, -9], [9, 9]].some(([a, b]) => Math.abs(g.hoehe(x + a, z + b) - h) > 0.5)) continue;
      r.abspringen(m);
      Object.assign(m.k, { x: x + 2, z: z + 2, y: h + 0.1, vx: 0, vy: 0, vz: 0, modus: 'fuss', gleiter: false, boden: true });
      break suche;
    }
    for (const b of r.alle) if (b.bot) b.hirn.denken = () => {};
    fertig.add(r);
  }
}, 100);
