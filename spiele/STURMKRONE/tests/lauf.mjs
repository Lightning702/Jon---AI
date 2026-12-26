import { Runde } from '../server/runde.js';
const n = +(process.argv[2] || 1);
for (let q = 0; q < n; q++) {
  const r = new Runde({ saat: 100 + q, wartezeit: 0, schwere: 1, modus: process.argv[3] || 'solo' });
  let max = 0, sum = 0, takte = 0, naechst = 20;
  const arten = {};
  const alt = r.ausschalten.bind(r);
  r.ausschalten = (t, v, a, ...x) => { if (t.lebt) arten[a] = (arten[a] || 0) + 1; alt(t, v, a, ...x); };
  while (r.phase !== 'ende' && takte < 20 * 900) {
    const a = performance.now();
    r.schrittRunde();
    const d = performance.now() - a;
    max = Math.max(max, d);
    sum += d;
    takte++;
    if (r.zeit > naechst) { console.log(Math.round(r.zeit), 's lebend', r.lebend.length, 'Sturm', r.sturm.nr, Math.round(r.sturm.r), 'bewaffnet', r.lebend.filter((t) => t.hirn?.waffe()).length, 'Truhen', r.truhen.filter((c) => c.auf).length, 'Bauten', r.plan.size); naechst += 30; }
  }
  console.log('Ende', r.phase, takte / 20, 's Sieger', r.lebend[0]?.name, r.lebend[0]?.stat.ausschaltungen, 'ms/Takt', (sum / takte).toFixed(2), 'max', max.toFixed(1), arten);
}
