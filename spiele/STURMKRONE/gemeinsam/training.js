const Y = 6;
const GANG = Math.PI / 2;

export const TRAININGSORTE = [
  { id: 'start', name: 'Startplatz', x: 0, z: 0, r: 26, y: Y, beute: 1, grund: 'platz', ziel: [0, -15, 0] },
  { id: 'schiessstand', name: 'Schießstand', x: 0, z: 118, r: 96, y: Y, beute: 1, grund: 'rasen', ziel: [0, 23, 0] },
  { id: 'bearbeiten', name: 'Bearbeitungskurs', x: -46, z: 62, r: 38, y: Y, beute: 1, grund: 'rasen', ziel: [-42, 25, 0] },
  { id: 'kasten', name: 'Kastenkampf', x: 62, z: 54, r: 30, y: Y, beute: 1, grund: 'rasen', ziel: [36, 54, GANG] },
  { id: 'baufeld', name: 'Baufeld', x: -128, z: 40, r: 58, y: Y, beute: 1, grund: 'rasen', ziel: [-84, 40, -GANG] },
  { id: 'bewegung', name: 'Bewegungskurs', x: 100, z: -50, r: 62, y: Y, beute: 1, grund: 'rasen', ziel: [41, -36, GANG] },
  { id: 'fuhrpark', name: 'Fuhrpark', x: -56, z: -36, r: 28, y: Y, beute: 1, grund: 'rasen', ziel: [-56, -55, 0] },
  { id: 'siedlung', name: 'Häuserkampf', x: 0, z: -88, r: 34, y: Y, beute: 1, grund: 'stadt', ziel: [0, -58, Math.PI] },
];

export const WEITEN = [[10, -12], [25, 12], [50, -8], [75, 8], [100, -4], [150, 4], [200, 0]];
export const KURSE = [
  { id: 'bearbeiten', name: 'Bearbeitungskurs', start: [-44, 22, -40, 33], ziel: [-44, 93, -40, 99] },
  { id: 'bewegung', name: 'Bewegungskurs', start: [38, -42, 46, -30], ziel: [128, -20, 152, -8] },
];

const linie = 28;
const zwischen = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function trainingshoehe(x, z, r1, r2) {
  const q = (((x / 200) ** 4 + ((z - 36) / 226) ** 4)) ** 0.25;
  const berg = 22 * (1 - zwischen(9, 62, Math.hypot(x - 140, z + 80)));
  const huegel = Y + berg + zwischen(1.03, 1.24, q) * (r1(x / 46 + 9, z / 46 + 4) * 26 - 3);
  const land = 1 - zwischen(1.26 + 0.08 * r2(x / 60 + 5, z / 60 + 5), 1.46, q);
  const fern = zwischen(1.72, 1.9, q) * (1 - zwischen(2.05, 2.24, q)) * Math.max(0, r2(x / 80 + 3, z / 80, 4) - 0.36) * 190;
  return Math.max(-9 + (huegel + 9) * land, -9 + fern);
}

export function trainingBauen({ g, saat, z, teile, setze, haus }) {
  const bauten = [], figuren = [], schilder = [], lager = [], parken = [];
  const bau = (form, stoff, x, y, zz, d = 0, wer = 1, mehr = {}) => bauten.push({ form, stoff, x, y, z: zz, d, wer, v: 0, abstand: 3.2, ruhe: 1.5, ...mehr });
  const bot = (name, x, y, zz, gier, mehr = {}) => figuren.push({ name, x, y, z: zz, gier, ...mehr });
  const schild = (text, x, zz, gier, breit = 3, hoch = 2.1, y = Y) => schilder.push({ text, x, y, z: zz, gier, breit, hoch });

  ['pistole', 'mp', 'sturmgewehr', 'schrotflinte', 'scharfschuetze', 'raketenwerfer'].forEach((art, i) => { for (let s = 0; s < 6; s++) lager.push({ art, stufe: s, x: -10 + i * 4, y: Y + 0.02, z: s * 2 }); });
  ['schild_klein', 'schild_gross', 'verband', 'medikit'].forEach((art, i) => lager.push({ art, x: 15, y: Y + 0.02, z: 1 + i * 2.6 }));
  for (const [x, zz, d] of [[-21, -14, 1], [21, -14, 3], [-21, 14, 1], [21, 14, 3]]) setze('laterne', x, Y, zz, d);
  for (const [x, zz, d] of [[-17, -17, 0], [17, -17, 0], [-19, 4, 1], [19, 4, 3]]) setze('bank', x, Y, zz, d);
  schild('Alle Waffen. Mit Tab öffnest du das Arsenal', 0, 13.4, Math.PI, 8.4, 2.3);

  for (const x of [-14, -10, -6, 6, 10, 14]) setze('bruestung', x, Y, linie, 2);
  for (const x of [-18, 18]) for (let i = 0; i < 52; i++) setze('lattenzaun', x, Y, linie + 2 + i * 4, 1);
  for (const x of [-13, -6.5, 0, 6.5, 13]) for (const h of [0, 2.76]) setze('container', x, Y + h, 244, 1);
  for (const [w, x] of WEITEN) {
    bot(`Bot ${w} m`, x, Y, linie + w, Math.PI);
    schild(`${w} m`, x + (x > 0 ? 1.7 : -1.7), linie + w, Math.PI, 1.5, 1.2);
  }
  bot('Bot geduckt', -13, Y, linie + 17, Math.PI, { duck: true });
  bot('Bot geduckt', 13, Y, linie + 36, Math.PI, { duck: true });
  schild('Schießstand', -9, 26.4, Math.PI, 4.4, 2.2);

  [[27, -9], [30, -3], [33, 3], [29, 8], [38, -1]].forEach(([x, zz], i) => bot(`Bot ${i + 1}`, x, Y, zz, -GANG));
  schild('Nahkampf', 25, 12.5, -GANG, 3.4);

  for (let i = 0; i < 18; i++) for (const [x, d] of [[-44, 3], [-40, 1]]) setze(i % 4 === 1 ? 'fenster_ziegel' : i % 2 ? 'wand_putz' : 'wand_ziegel', x, Y, 30 + i * 4, d);
  ['holz', 'holz', 'stein', 'holz', 'metall', 'stein', 'holz', 'metall'].forEach((s, i) => bau('wand', s, -42, Y, 36 + i * 8, 0));
  schild('Bearbeitungskurs. Zeit läuft ab der ersten Wand', -48, 30, Math.PI, 4.2, 2.6);

  for (let s = 0; s < 3; s++) {
    for (const [x, zz, d] of [[-64, 42, 3], [-60, 42, 1], [-62, 44, 0], [-62, 40, 2]]) setze(!s && d === 2 ? 'tuer_putz' : s === 1 ? 'fenster_putz' : 'wand_putz', x, Y + s * 3, zz, d);
    bau('boden', s === 1 ? 'stein' : 'holz', -62, Y + 3 + s * 3, 42, 0, 1, { abstand: 5 });
  }
  schild('Turm: nach oben arbeiten', -57.4, 38.6, Math.PI, 3.6);
  [['wand', 0], ['rampe', 2], ['dach', 0], ['boden', 0]].forEach(([f, d], i) => {
    const zz = 62 + i * 8;
    if (f === 'boden') for (const [x, w] of [[-64, 1], [-60, 1]]) bau('wand', 'holz', x, Y, zz, w, 1, { v: 146 });
    bau(f, ['holz', 'stein', 'metall', 'holz'][i], -62, f === 'boden' ? Y + 3 : Y, f === 'wand' ? zz + 2 : zz, d, 1, { abstand: 4.4, ruhe: 5 });
  });
  schild('Jedes Teil bearbeiten', -57.4, 58, Math.PI, 3.6);

  ['holz', 'stein', 'metall'].forEach((s, i) => {
    const zz = 38 + i * 16, mehr = { abstand: 7, ruhe: 4, gruppe: 'kasten' + i };
    bau('boden', s, 50, Y, zz, 0, 2, mehr);
    for (const [x, q, d] of [[48, zz, 1], [52, zz, 1], [50, zz - 2, 0], [50, zz + 2, 0]]) bau('wand', s, x, Y, q, d, 2, mehr);
    bau('dach', s, 50, Y + 3, zz, 0, 2, mehr);
    bot(`Kastenbot ${i + 1}`, 50, Y + 0.02, zz, -GANG, { gruppe: 'kasten' + i });
  });
  schild('Kastenkampf', 41, 47, -GANG, 4);
  [[74, 42, 3], [74, 66, 4]].forEach(([x, zz, n], i) => {
    const mehr = { abstand: 9, ruhe: 5, gruppe: 'turm' + i };
    for (let s = 0; s < n; s++) {
      for (const [a, b, d] of [[x - 2, zz, 1], [x + 2, zz, 1], [x, zz - 2, 0], [x, zz + 2, 0]]) bau('wand', i ? 'stein' : 'holz', a, Y + s * 3, b, d, 2, mehr);
      bau('boden', i ? 'stein' : 'holz', x, Y + 3 + s * 3, zz, 0, 2, mehr);
    }
    bot(`Turmbot ${i + 1}`, x, Y + n * 3 + 0.02, zz, -GANG, { gruppe: 'turm' + i });
  });

  ['sportwagen', 'auto', 'gelaende', 'monstertruck', 'buggy', 'quad', 'dirtbike', 'hover'].forEach((art, i) => {
    const x = -34 - i * 6.2;
    parken.push({ art, x, y: Y + 0.3, z: -34, gier: Math.PI });
  });
  schild('Fuhrpark', -28, -26.6, 0, 3.4);
  for (const [x, d] of [[-188, 2], [-184, 2]]) setze('treppe', x, Y, 34, d);

  for (const zz of [-38, -34]) for (const x of [58, 63]) setze('bruestung', x, Y, zz, 1);
  setze('heuballen', 70.2, Y, -36, 0);
  setze('heuballen', 70.2, Y, -34.6, 0);
  for (const x of [72.1, 78.9, 86.7, 95.5]) setze('container', x, Y, -36, 0);
  schild('Bewegungskurs. Über die Kisten, auf den Berg, runterrutschen', 41, -43.4, 0, 5.4, 2.7);
  schild('Jetzt rutschen: rennen und Strg halten', 137, -88, 0, 4.6, 2.3, g.roh(137, -88));
  schild('Ziel', 140, -7, Math.PI, 3, 2.4, g.roh(140, -7));

  haus(-38, -98, 3, 2, Y, { art: 'putz', dach: 'rot', seite: 0, truhe: 0, leer: true });
  haus(-14, -102, 3, 3, Y, { art: 'ziegel', dach: 'flach', stock: 2, seite: 0, truhe: 0, leer: true });
  haus(12, -98, 2, 2, Y, { art: 'holz', dach: 'blau', seite: 0, truhe: 0, leer: true });
  haus(28, -100, 3, 3, Y, { art: 'putz', dach: 'flach', stock: 1, seite: 0, truhe: 0, leer: true });
  for (const [x, y, zz] of [[-36, 0, -91.6], [-11, 3.02, -91.6], [-3, 6.03, -91.2], [15, 0, -91.8], [38, 0, -89.6], [31, 3.03, -89.4], [6, 0, -84]]) bot('Hausbot', x, Y + y, zz, 0);
  for (const x of [-40, -16, 8, 26]) setze('laterne', x, Y, -82, 0);
  schild('Häuserkampf', 0, -72, 0, 4);
  schild('Baufeld. Hier ist alles frei', -78, 44, GANG, 4.4, 2.4);

  const arten = [['baum_ahorn', 4], ['baum_herbst', 3], ['baum_eiche', 4], ['baum_tanne', 4], ['fels_gross', 1.4], ['busch_rund', 3], ['busch_beere', 2]];
  for (let i = 0; i < 520; i++) {
    const w = z() * 6.283, d = z.von(1.02, 1.32), x = Math.cos(w) * 200 * d, zz = 36 + Math.sin(w) * 226 * d, h = g.roh(x, zz);
    if (h < 2 || g.steil(x, zz) > 0.3) continue;
    setze(z.gewicht(arten), x, h - 0.05, zz, z.ganz(4));
  }
  for (const [x, zz] of [[-24, -24], [24, -26], [-25, 22], [25, 23], [58, -66], [66, 8], [90, 18], [112, 60], [118, 96], [60, 110], [38, 122], [44, 170], [-34, 130], [-38, 176], [-60, -78], [-80, -96], [60, -104], [84, -118], [-110, -74], [-150, -92], [150, 40], [164, 100], [128, 150], [-118, 160], [-160, 176]]) {
    for (let i = 0; i < 2; i++) setze(z.gewicht(arten), x + z.von(-4, 4), Y - 0.05, zz + z.von(-3, 3), z.ganz(4));
  }
  const strassen = [[[-20, -46], [-186, -46], [-186, 126], [-74, 126], [-74, -46]], [[0, -26], [0, -76]]];
  return { saat, art: 'training', g, teile, truhen: [], funde: [], munition: [], plaetze: [], strassen, orte: TRAININGSORTE, flaechen: [[-82, -41, -29, -28], [-17, 21, 17, 27.8], [-43.9, 26, -40.1, 101], [40, -40.4, 98, -31.6]], aufStrasse: () => false, start: TRAININGSORTE.map((o) => [o.ziel[0], g.roh(o.ziel[0], o.ziel[1]), o.ziel[1], o.ziel[2]]), bauten, figuren, schilder, lager, parken };
}
