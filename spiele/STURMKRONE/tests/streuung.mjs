import { Runde } from '../server/runde.js';
const modus = process.argv[2] || 'solo', bis = +(process.argv[3] || 200), saaten = (process.argv[4] || '101').split(',').map(Number), schwere = +(process.argv[5] ?? 1);
const mitte = (l) => [...l].sort((a, b) => a - b)[l.length >> 1] ?? 0;
for (const saat of saaten) {
  const r = new Runde({ saat, wartezeit: 0, schwere, modus });
  let sum = 0, max = 0, takte = 0, naechst = 30;
  const bau = {}, wer = new Set(), alt = r.bauen.bind(r);
  r.bauen = (t, f, ...x) => { const e = alt(t, f, ...x); if (e) { bau[f] = (bau[f] || 0) + 1; wer.add(t.id); } return e; };
  while (r.phase !== 'ende' && r.zeit < bis) {
    const a = performance.now();
    r.schrittRunde();
    const d = performance.now() - a;
    sum += d; takte++;
    if (takte > 40) max = Math.max(max, d);
    if (r.zeit < naechst) continue;
    naechst += 30;
    const l = r.lebend.filter((t) => !t.imFlug), ab = l.map((t) => Math.min(...l.filter((q) => q.team !== t.team).map((q) => Math.hypot(q.k.x - t.k.x, q.k.z - t.k.z))));
    const haufen = Math.max(0, ...l.map((t) => l.filter((q) => Math.hypot(q.k.x - t.k.x, q.k.z - t.k.z) < 30).length));
    console.log(modus, saat, Math.round(r.zeit) + 's', 'lebend', r.lebend.length, 'Sturm', Math.round(r.sturm.r), 'Abstand', mitte(ab).toFixed(0), 'unter 15 m', Math.round((100 * ab.filter((x) => x < 15).length) / Math.max(1, l.length)) + '%', 'dichtester Haufen', haufen, 'Bauten', r.plan.size);
  }
  console.log(modus, saat, 'gebaut', JSON.stringify(bau), 'von', wer.size, 'Bots', 'ms/Takt', (sum / takte).toFixed(2), 'max', max.toFixed(0), 'Ende', Math.round(r.zeit));
}
