import { starten } from '../server/start.js';
const s = await starten({ port: +process.argv[3], daten: process.argv[5], wartenPrivat: 3 });
const alt = s.halle.konten.gast.bind(s.halle.konten);
s.halle.konten.gast = () => { const g = alt(); Object.assign(s.halle.konten.passStand(g.k), { ep: 3100, da: true }); s.halle.konten.belohnen(g.k); return g; };
console.log('Siegserver bereit');
setInterval(() => {
  for (const r of s.halle.runden.values?.() ?? s.halle.runden) {
    if (r.phase !== 'kampf' && r.phase !== 'flug') continue;
    const m = r.alle.find((t) => !t.bot);
    if (!m || !m.lebt || m.imFlug || m.k.modus !== 'fuss') continue;
    m.leben = 100;
    if (!m.wart && !r.duell) { Object.assign(m.k, { x: 14, z: 3, y: r.welt.g.hoehe(14, 3) + 1 }); m.eingaben = []; }
    m.wart = (m.wart || 0) + 1;
    if (r.duell) { const o = r.alle.find((t) => t.bot); if (m.wart > 24 && o.lebt && !(r.duell.vorlauf > 0) && !(r.duell.pause > 0)) { m.wart = 0; r.ausschalten(o, m, 'sturmgewehr'); } continue; }
    if (r.krone) { if (m.wart === 60) { r.krone.splitter.clear(); r.krone.krone = { traeger: null, uhr: 0 }; r.krone.nehmen(m, true); r.krone.zeiten.set(m.team, 82); } continue; }
    r.phase = 'kampf';
    if (m.wart > 60) for (const t of [...r.lebend]) if (t.team !== m.team) r.ausschalten(t, m, 'sturmgewehr');
  }
}, 250);
