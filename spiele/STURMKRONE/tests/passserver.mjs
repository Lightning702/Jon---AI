import { starten } from '../server/start.js';
const s = await starten({ port: +process.argv[3], daten: process.argv[5], wartenPrivat: 3 });
const alt = s.halle.konten.gast.bind(s.halle.konten);
s.halle.konten.gast = () => {
  const g = alt();
  g.k.punkte = 1250;
  s.halle.konten.passStand(g.k).ep = 3420;
  s.halle.konten.s.sichern(g.k);
  return g;
};
console.log('Passserver bereit');
