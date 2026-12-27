export const STUFEN = [
  { id: 'gewoehnlich', name: 'Gewöhnlich', farbe: '#9aa3ab' },
  { id: 'ungewoehnlich', name: 'Ungewöhnlich', farbe: '#58b84a' },
  { id: 'selten', name: 'Selten', farbe: '#3f8fe8' },
  { id: 'episch', name: 'Episch', farbe: '#a45be0' },
  { id: 'legendaer', name: 'Legendär', farbe: '#eda53a' },
  { id: 'mythisch', name: 'Mythisch', farbe: '#ff5a6e' },
];

export const WAFFEN = {
  pistole: { name: 'Pistole', schaden: 25, takt: 0.16, magazin: 14, laden: 1.3, mun: 'leicht', streu: 0.012, weit: 60, kopf: 1.75, bau: 26, rueck: 0.010 },
  mp: { name: 'Maschinenpistole', schaden: 16, takt: 0.075, magazin: 30, laden: 1.9, mun: 'leicht', streu: 0.030, weit: 45, auto: true, kopf: 1.5, bau: 20, rueck: 0.006 },
  sturmgewehr: { name: 'Sturmgewehr', schaden: 31, takt: 0.18, magazin: 30, laden: 2.2, mun: 'mittel', streu: 0.014, weit: 120, auto: true, kopf: 1.5, bau: 32, rueck: 0.009 },
  schrotflinte: { name: 'Schrotflinte', schaden: 10.5, kugeln: 9, takt: 0.85, magazin: 6, laden: 3.2, mun: 'schrot', streu: 0.055, kreuz: [0.022, 0.2], weit: 16, kopf: 1.6, bau: 9, rueck: 0.030 },
  scharfschuetze: { name: 'Scharfschützengewehr', schaden: 100, takt: 1.4, magazin: 3, laden: 2.8, mun: 'schwer', streu: 0.045, zielstreu: 0.0006, weit: 400, kopf: 2.2, bau: 100, rueck: 0.040, fern: true },
  raketenwerfer: { name: 'Raketenwerfer', schaden: 95, takt: 1.2, magazin: 1, laden: 3.0, mun: 'rakete', streu: 0.006, kreuz: [0.055, 1], weit: 300, kopf: 1, bau: 330, rueck: 0.035, rakete: true },
};
export const waffenfaktor = (stufe) => 1 + stufe * 0.06;
export const KREUZFELD = 0.88;
export const kreuzwinkel = (a, zoom, v, boden, duck) => a.kreuz[0] * (1 - zoom * 0.45) * (1 + a.kreuz[1] * (v * 0.1 + (boden ? 0 : 0.8) - (duck ? 0.3 : 0)));

export const HEILUNG = {
  verband: { name: 'Verband', zeit: 3, leben: 15, bis: 75, stapel: 15, menge: 5 },
  medikit: { name: 'Medikit', zeit: 8, leben: 100, bis: 100, stapel: 3, menge: 1 },
  schild_klein: { name: 'Kleiner Schildtrank', zeit: 2, schild: 25, bis: 50, stapel: 6, menge: 3 },
  schild_gross: { name: 'Großer Schildtrank', zeit: 5, schild: 50, bis: 100, stapel: 3, menge: 1 },
};
export const MUNITION = { leicht: ['Leichte Munition', 30], mittel: ['Mittlere Munition', 20], schrot: ['Schrotpatronen', 8], schwer: ['Schwere Munition', 6], rakete: ['Raketen', 2] };
export const STOFFNAME = { holz: 'Holz', stein: 'Stein', metall: 'Metall' };

const WAFFENLOS = [['pistole', 16], ['mp', 18], ['sturmgewehr', 24], ['schrotflinte', 22], ['scharfschuetze', 7], ['raketenwerfer', 2.5]];
export function waffeZiehen(z, glueck = 1) {
  const art = z.gewicht(WAFFENLOS);
  let stufe = z.gewicht([[0, 46 / glueck], [1, 30], [2, 15 * glueck], [3, 6.5 * glueck], [4, 2.2 * glueck]]);
  if (art === 'raketenwerfer' || art === 'scharfschuetze') stufe = Math.max(2, stufe);
  return { art, stufe, mag: WAFFEN[art].magazin };
}
export function beuteZiehen(z, truhe, edel, glueck = 1) {
  const l = [];
  const mun = (m, k = 1) => l.push({ art: 'mun_' + m, menge: Math.ceil(MUNITION[m][1] * k) });
  if (truhe) {
    const w = waffeZiehen(z, glueck * (edel ? 2.4 : 1.35));
    l.push(w);
    mun(WAFFEN[w.art].mun, 1.2);
    const h = z.gewicht([['verband', 4], ['medikit', 2], ['schild_klein', 4], ['schild_gross', 2.4]]);
    l.push({ art: h, menge: HEILUNG[h].menge });
    l.push({ art: 'mat_' + z.aus(['holz', 'stein', 'metall']), menge: 30 });
    if (edel) l.push(waffeZiehen(z, 2.4), { art: 'schild_gross', menge: 1 });
    return l;
  }
  const r = z();
  if (r < 0.56) {
    const w = waffeZiehen(z, glueck);
    l.push(w);
    mun(WAFFEN[w.art].mun);
  } else if (r < 0.80) {
    const h = z.gewicht([['verband', 5], ['medikit', 1.6], ['schild_klein', 4], ['schild_gross', 1.8]]);
    l.push({ art: h, menge: HEILUNG[h].menge });
  } else if (r < 0.92) mun(z.aus(['leicht', 'mittel', 'schrot', 'schwer']), 1.3);
  else l.push({ art: 'mat_' + z.aus(['holz', 'stein', 'metall']), menge: 20 });
  return l;
}

const PREIS = [300, 500, 800, 1200, 1800, 2600];
const o = (id, name, stufe, art, mehr = {}) => ({ id, name, stufe, art, preis: PREIS[stufe], ...mehr });
const x = (id, name, stufe, art, mehr = {}) => o(id, name, stufe, art, { exklusiv: true, ...mehr });
export const WAREN = [
  o('rekrut', 'Rekrut Milo', 0, 'outfit', { start: true }), o('rekrutin', 'Rekrutin Ida', 0, 'outfit', { start: true }),
  o('felix', 'Felix', 5, 'outfit', { gang: 'felix' }), o('felix_kapuze', 'Felix – Kapuzenpulli', 3, 'outfit', { gang: 'felix' }), o('felix_gamer', 'Felix – Zockernacht', 4, 'outfit', { gang: 'felix' }), o('felix_winter', 'Felix – Wintertag', 3, 'outfit', { gang: 'felix' }),
  o('knochenmann', 'Knochenmann', 3, 'outfit'), o('glanzstern', 'Glanzstern', 4, 'outfit'), o('buehnenstern', 'Bühnenstern', 3, 'outfit'), o('sturmjarl', 'Sturmjarl', 5, 'outfit'),
  o('karminexo', 'Magenta-Exo', 5, 'outfit'), o('exopilot', 'Exo-Pilot', 4, 'outfit'), o('eisenregent', 'Eisenregent', 5, 'outfit'), o('raplegende', 'Raplegende', 4, 'outfit'),
  o('neonlaeufer', 'Neonläufer', 3, 'outfit'), o('strassenkoenig', 'Straßenkönig', 2, 'outfit'), o('astronaut', 'Raumpionier', 3, 'outfit'), o('astronaut_jj', 'Missionsastronaut', 4, 'outfit'), o('sternenforscher', 'Sternenforscher', 2, 'outfit'),
  o('ninja', 'Schattenninja', 3, 'outfit'), o('ritter', 'Ritter', 3, 'outfit'), o('koenig', 'König', 4, 'outfit'), o('roboter', 'Roboter R-7', 3, 'outfit'), o('pirat', 'Pirat', 2, 'outfit'), o('feuerwehr', 'Feuerwehr', 1, 'outfit'), o('agent', 'Geheimagent', 2, 'outfit'),
  o('forscherin', 'Forscherin', 1, 'outfit'), o('sportler', 'Sportler', 1, 'outfit'), o('zockerin', 'Zockerin', 2, 'outfit'), o('waldwaechterin', 'Waldwächterin', 3, 'outfit'), o('eiskrieger', 'Eiskrieger', 4, 'outfit'), o('lavakrieger', 'Lavakrieger', 4, 'outfit'), o('samurai', 'Samurai', 4, 'outfit'),
  o('rubina', 'Rubina', 3, 'outfit'), o('jaro', 'Jaro', 3, 'outfit'), o('leander', 'Leander', 2, 'outfit'), o('goldritter', 'Goldritter', 5, 'outfit'), o('knochenwacht', 'Knochenwacht', 4, 'outfit'), o('rostbart', 'Käpt’n Rostbart', 5, 'outfit'), o('sonnenklinge', 'Sonnenklinge', 5, 'outfit'),
  x('donnerfuchs', 'Donnerfuchs', 3, 'outfit'), x('wolkenpilotin', 'Wolkenpilotin', 3, 'outfit'), x('kristallwacht', 'Kristallwächter', 4, 'outfit'), x('nachtrabe', 'Nachtrabe', 4, 'outfit'), x('smaragddrache', 'Smaragddrache', 5, 'outfit'), x('sturmkaiser', 'Sturmkaiser', 5, 'outfit'),
  x('picke_blitz', 'Blitzspalter', 4, 'picke'), x('picke_feder', 'Federsense', 4, 'picke'), x('gleiter_doppeldecker', 'Doppeldecker', 4, 'gleiter'), x('gleiter_rabe', 'Rabenschwingen', 5, 'gleiter'),
  x('ruck_laterne', 'Sturmlaterne', 3, 'ruecken'), x('ruck_kristallkern', 'Kristallkern', 4, 'ruecken'), x('ruck_drachenei', 'Drachenei', 5, 'ruecken'),
  x('auto_donnerkrad', 'Donnerkrad', 4, 'fahrzeug', { wagen: 'dirtbike', form: 'donnerkrad' }), x('auto_rabenpfeil', 'Rabenpfeil', 4, 'fahrzeug', { wagen: 'sportwagen', form: 'rabenpfeil', zu: true }), x('auto_drache', 'Drachenwagen', 5, 'fahrzeug', { wagen: 'gelaende', form: 'drachenwagen', zu: true }), x('auto_kaiser', 'Kaisergleiter', 5, 'fahrzeug', { wagen: 'hover', form: 'kaisergleiter' }),
  x('emote_blitztanz', 'Blitztanz', 3, 'emote', { dauer: 0 }), x('emote_pirouette', 'Pirouette', 3, 'emote', { dauer: 0 }), x('emote_gleitschritt', 'Gleitschritt', 4, 'emote', { dauer: 0 }), x('emote_schattenboxen', 'Schattenboxen', 3, 'emote', { dauer: 0 }), x('emote_kreisel', 'Kreisel', 4, 'emote', { dauer: 0 }), x('emote_schwebesitz', 'Schwebesitz', 5, 'emote', { dauer: 0 }),
  x('schuh_donner', 'Donnertreter', 3, 'schuhe', { farbe: '#2f7bff', glut: 1 }), x('schuh_glut', 'Glutläufer', 4, 'schuhe', { farbe: '#ff5a1e', glut: 1 }),
  x('lack_sturm', 'Sturmblitz', 4, 'waffenlack', { farbe: '#4fd8ff', muster: 5 }), x('lack_amethyst', 'Amethyst', 4, 'waffenlack', { farbe: '#b06bff', muster: 6 }),
  x('land_donner', 'Donnerschlag', 5, 'landung', { farbe: '#72ecff' }), x('sieg_sturmruf', 'Sturmruf', 5, 'sieg'),
  o('picke_standard', 'Standardhacke', 0, 'picke', { start: true }), o('picke_laserhammer', 'Laserhammer', 4, 'picke'), o('picke_kristall', 'Kristallhacke', 3, 'picke'), o('picke_goldhammer', 'Goldhammer', 4, 'picke'), o('picke_drache', 'Drachenhacke', 4, 'picke'), o('picke_neonschwert', 'Neonschwert', 3, 'picke'), o('picke_feuer', 'Feuerhacke', 3, 'picke'), o('picke_eis', 'Eishacke', 2, 'picke'), o('picke_roboterarm', 'Roboterarm', 3, 'picke'), o('picke_knochen', 'Knochenhacke', 1, 'picke'), o('picke_sturmhammer', 'Sturmhammer', 5, 'picke'),
  o('gleiter_standard', 'Standardgleiter', 0, 'gleiter', { start: true }), o('gleiter_ufo', 'Ufo', 4, 'gleiter'), o('gleiter_feuerdrache', 'Feuerdrache', 5, 'gleiter'), o('gleiter_jetpack', 'Jetpack', 3, 'gleiter'), o('gleiter_rakete', 'Rakete', 3, 'gleiter'), o('gleiter_flugmotorrad', 'Flugmotorrad', 4, 'gleiter'), o('gleiter_kristall', 'Kristallgleiter', 2, 'gleiter'), o('gleiter_schwebe', 'Schwebebrett', 2, 'gleiter'),
  o('ruck_keins', 'Kein Rucksack', 0, 'ruecken', { start: true, leer: true }), o('ruck_rucksack', 'Rucksack', 0, 'ruecken', { start: true }), o('ruck_kristallfluegel', 'Kristallflügel', 4, 'ruecken'), o('ruck_lichtfluegel', 'Lichtflügel', 5, 'ruecken'), o('ruck_aeonwuerfel', 'Äonwürfel', 3, 'ruecken'), o('ruck_schild', 'Wappenschild', 2, 'ruecken'), o('ruck_gitarre', 'Gitarre', 2, 'ruecken'), o('ruck_kaetzchen', 'Kätzchen', 3, 'ruecken'), o('ruck_raketenduesen', 'Raketendüsen', 3, 'ruecken'),
  o('auto_buggy', 'Wüstenbuggy', 5, 'fahrzeug', { wagen: 'buggy', form: 'buggy' }), o('auto_motocross', 'Motocross Blau', 4, 'fahrzeug', { wagen: 'dirtbike', form: 'motocross' }), o('auto_rennquad', 'Quad Rennrot', 4, 'fahrzeug', { wagen: 'quad', form: 'rennquad' }), o('auto_flitzer', 'Flitzer Rot', 5, 'fahrzeug', { wagen: 'sportwagen', form: 'flitzer', zu: true }), o('auto_coupe', 'Coupé Blau', 4, 'fahrzeug', { wagen: 'sportwagen', form: 'coupe', zu: true }), o('auto_kleinwagen', 'Kleinwagen Himmelblau', 1, 'fahrzeug', { wagen: 'auto', form: 'kleinwagen', zu: true }), o('auto_kompakt', 'Kompaktwagen Gelb', 1, 'fahrzeug', { wagen: 'auto', form: 'kompakt', zu: true }), o('auto_limousine', 'Limousine Bronze', 2, 'fahrzeug', { wagen: 'auto', form: 'limousine', zu: true }), o('auto_kombi', 'Kombi Petrol', 2, 'fahrzeug', { wagen: 'auto', form: 'kombi', zu: true }), o('auto_familienbus', 'Familienbus Weinrot', 2, 'fahrzeug', { wagen: 'gelaende', form: 'familienbus', zu: true }), o('auto_wildfang', 'Wildfang Schwarz', 3, 'fahrzeug', { wagen: 'gelaende', form: 'wildfang', zu: true }), o('auto_pritsche', 'Pritschenwagen Grün', 3, 'fahrzeug', { wagen: 'gelaende', form: 'pritsche', zu: true }), o('auto_stadtgelaende', 'Stadtgeländewagen', 3, 'fahrzeug', { wagen: 'gelaende', form: 'stadtgelaende', zu: true }), o('auto_gelaende', 'Geländewagen Sand', 0, 'fahrzeug', { start: true, wagen: 'gelaende', lack: '#c9a25a' }), o('auto_gelaende_wald', 'Geländewagen Wald', 1, 'fahrzeug', { wagen: 'gelaende', lack: '#4c7a48' }), o('auto_sport_rot', 'Sportwagen Rubin', 3, 'fahrzeug', { wagen: 'sportwagen', lack: '#cf2f2a' }), o('auto_sport_nacht', 'Sportwagen Nacht', 4, 'fahrzeug', { wagen: 'sportwagen', lack: '#24243a' }), o('auto_monster', 'Monstertruck Gift', 4, 'fahrzeug', { wagen: 'monstertruck', lack: '#4fae42' }), o('auto_monster_glut', 'Monstertruck Glut', 5, 'fahrzeug', { wagen: 'monstertruck', lack: '#e0591f' }), o('auto_quad', 'Quad Welle', 2, 'fahrzeug', { wagen: 'quad', lack: '#2f78d8' }), o('auto_quad_sonne', 'Quad Sonne', 1, 'fahrzeug', { wagen: 'quad', lack: '#e8b52f' }), o('auto_dirtbike', 'Dirtbike Orange', 2, 'fahrzeug', { wagen: 'dirtbike', lack: '#ea6a26' }), o('auto_dirtbike_weiss', 'Dirtbike Frost', 2, 'fahrzeug', { wagen: 'dirtbike', lack: '#e8eef2' }), o('auto_hover', 'Hover-Car Violett', 5, 'fahrzeug', { wagen: 'hover', lack: '#7a4fd0' }), o('auto_hover_minze', 'Hover-Car Minze', 4, 'fahrzeug', { wagen: 'hover', lack: '#48c9a4' }),
  o('emote_winken', 'Winken', 0, 'emote', { start: true }), o('emote_jubel', 'Jubeln', 0, 'emote', { start: true }), o('emote_schritttanz', 'Schritttanz', 1, 'emote', { dauer: 0 }), o('emote_wellentanz', 'Wellentanz', 2, 'emote', { dauer: 0 }), o('emote_roboter', 'Robotertanz', 3, 'emote', { dauer: 0 }), o('emote_drehsprung', 'Drehsprung', 3, 'emote', { dauer: 0 }), o('emote_lachen', 'Lachen', 1, 'emote'), o('emote_siegerpose', 'Siegerpose', 2, 'emote'), o('emote_luftgitarre', 'Luftgitarre', 3, 'emote', { dauer: 0, musik: true }), o('emote_schlagzeug', 'Luftschlagzeug', 2, 'emote', { dauer: 0, musik: true }), o('emote_huhn', 'Hühnertanz', 1, 'emote', { dauer: 0 }), o('emote_gruppe', 'Kreistanz (Gruppe)', 4, 'emote', { dauer: 0, gruppe: true }), o('emote_felix', 'Felix-Schwung', 5, 'emote', { dauer: 0 }),
  o('schuh_original', 'Originalschuhe', 0, 'schuhe', { start: true, leer: true }), o('schuh_rot', 'Rote Renner', 1, 'schuhe', { farbe: '#d8322c' }), o('schuh_gold', 'Goldläufer', 4, 'schuhe', { farbe: '#e8b43a' }), o('schuh_neon', 'Neontreter', 3, 'schuhe', { farbe: '#38f0c0', glut: 1 }), o('schuh_nacht', 'Nachtschatten', 2, 'schuhe', { farbe: '#22222c' }), o('schuh_himmel', 'Himmelsstürmer', 2, 'schuhe', { farbe: '#4a9cf0' }),
  o('lack_keiner', 'Ohne Lackierung', 0, 'waffenlack', { start: true, leer: true }), o('lack_lava', 'Lava', 4, 'waffenlack', { farbe: '#ff5a22', muster: 1 }), o('lack_eis', 'Eisblume', 3, 'waffenlack', { farbe: '#8fdcff', muster: 2 }), o('lack_gold', 'Blattgold', 5, 'waffenlack', { farbe: '#f0c040', muster: 0 }), o('lack_tarn', 'Waldtarn', 1, 'waffenlack', { farbe: '#5f7a42', muster: 3 }), o('lack_neon', 'Neonstreif', 3, 'waffenlack', { farbe: '#ff3ac0', muster: 4 }), o('lack_kristall', 'Kristall', 2, 'waffenlack', { farbe: '#a07aff', muster: 2 }),
  o('land_staub', 'Staubwolke', 0, 'landung', { start: true, farbe: '#cbb892' }), o('land_blitz', 'Blitzschlag', 4, 'landung', { farbe: '#8fd0ff' }), o('land_blumen', 'Blütenregen', 2, 'landung', { farbe: '#ff9ac8' }), o('land_feuer', 'Feuerring', 3, 'landung', { farbe: '#ff7a2a' }), o('land_konfetti', 'Konfetti', 1, 'landung', { farbe: '#ffd84a' }), o('land_sterne', 'Sternenstaub', 5, 'landung', { farbe: '#ffe9a0' }),
  o('sieg_faust', 'Faust zum Himmel', 0, 'sieg', { start: true }), o('sieg_verbeugung', 'Verbeugung', 1, 'sieg'), o('sieg_salto', 'Freudensalto', 3, 'sieg'), o('sieg_krone', 'Krönung', 5, 'sieg'), o('sieg_tanz', 'Siegestanz', 2, 'sieg'),
];
export const WARE = Object.fromEntries(WAREN.map((w) => [w.id, w]));
export const KATEGORIEN = [['outfit', 'Outfits'], ['picke', 'Spitzhacken'], ['gleiter', 'Gleiter'], ['fahrzeug', 'Fahrzeuge'], ['emote', 'Emotes'], ['ruecken', 'Rücken'], ['schuhe', 'Schuhe'], ['waffenlack', 'Waffenlacke'], ['landung', 'Landeeffekte'], ['sieg', 'Siegesanimationen']];
export const STARTAUSRUESTUNG = { outfit: 'rekrut', picke: 'picke_standard', gleiter: 'gleiter_standard', fahrzeug: 'auto_gelaende', ruecken: 'ruck_rucksack', schuhe: 'schuh_original', waffenlack: 'lack_keiner', landung: 'land_staub', sieg: 'sieg_faust', emotes: ['emote_winken', 'emote_jubel', null, null, null, null] };
export const ALLTAG = '46m 47m 47w 48m 48w 49m 49w 50m 50w 51m 51w 52m 52w 53m 53w 54m 54w 55m 55w 57m'.split(' ').map((x) => 'alltag_' + x);

export const PUNKTE = { splitter: 15, schmieden: 120, ausschaltung: 100, beendet: 25, sieg: 300, top3: 150, top10: 75, top25: 40, ort: 10, geheim: 60, truhen5: 30, weitschuss: 50, duell: 60 };
export const DUELL = { siege: 5, pause: 3.5, vorlauf: 3 };
export const HILFE = [
  { schaden: 0.35, sturm: 0.4, zeit: 1.35, treffer: 1.55, regen: 5, jaeger: 1, scheu: 2.1 },
  { schaden: 0.6, sturm: 0.7, zeit: 1.15, treffer: 1.25, regen: 2.5, jaeger: 2, scheu: 1.4 },
  { schaden: 0.9, sturm: 1, zeit: 1, treffer: 1, regen: 0, jaeger: 4, scheu: 1 },
  { schaden: 1, sturm: 1, zeit: 1, treffer: 1, regen: 0, jaeger: 99, scheu: 0.9 },
];
export const AUFGABEN = [
  { id: 'aus3', name: 'Schalte 3 Gegner aus', wert: 'ausschaltungen', ziel: 3, lohn: 80 }, { id: 'aus10', name: 'Schalte 10 Gegner aus', wert: 'ausschaltungen', ziel: 10, lohn: 200 },
  { id: 'truhen', name: 'Öffne 8 Truhen', wert: 'truhen', ziel: 8, lohn: 90 }, { id: 'bauen', name: 'Baue 40 Teile', wert: 'gebaut', ziel: 40, lohn: 80 },
  { id: 'ernten', name: 'Ernte 500 Rohstoffe', wert: 'geerntet', ziel: 500, lohn: 80 }, { id: 'orte', name: 'Besuche 6 Orte', wert: 'orte', ziel: 6, lohn: 100 },
  { id: 'fahren', name: 'Fahre 1500 Meter', wert: 'gefahren', ziel: 1500, lohn: 90 }, { id: 'top10', name: 'Werde 2-mal Top 10', wert: 'top10', ziel: 2, lohn: 120 },
  { id: 'schaden', name: 'Verursache 800 Schaden', wert: 'schaden', ziel: 800, lohn: 110 }, { id: 'heilen', name: 'Benutze 6 Heilmittel', wert: 'geheilt', ziel: 6, lohn: 60 },
];
export const tag = (t = Date.now()) => Math.floor(t / 86400000);
const misch = (n) => { let a = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); a ^= a >>> 13; a = Math.imul(a, 0xc2b2ae35); return (a ^ (a >>> 16)) >>> 0; };
const tagesauswahl = (l, n, s) => l.map((x, i) => [misch(s * 1009 + i * 7919), x]).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
export const tagesaufgaben = (t = tag()) => tagesauswahl(AUFGABEN, 3, t);
export const tagesangebote = (t = tag(), erlaubt = (w) => !w.exklusiv) => tagesauswahl(WAREN.filter((w) => !w.start && erlaubt(w)), 8, t + 5).map((w, i) => ({ id: w.id, preis: Math.round((w.preis * (i < 2 ? 0.7 : 0.85)) / 10) * 10 }));
export const KRONE = {
  splitter: 3, offen: 9, nachschub: 9, schmieden: 3, weite: 7, halten: 90, dauer: 900, wieder: 6,
  hilfe: [{ jaeger: 5, ab: 150, bot: 0.4 }, { jaeger: 9, ab: 95, bot: 0.65 }, { jaeger: 16, ab: 60, bot: 1 }, { jaeger: 26, ab: 35, bot: 1 }],
};
export const INSEL = [
  ['tanke', 'Tanke 7', 'Die Laternen leuchten wieder. Hier fiel der erste Splitter vom Himmel.'],
  ['lindenhain', 'Lindenhain', 'Die Familien kehren in ihre Häuser zurück.'],
  ['goldacker', 'Goldacker', 'Das Korn wächst wieder, seit der Sturm hier schweigt.'],
  ['spiegelsee', 'Spiegelsee', 'Im klaren Wasser sieht man, wie die Krone einst zerbrach.'],
  ['muschelbucht', 'Muschelbucht', 'Die ersten Boote laufen wieder aus.'],
  ['fluesterwald', 'Flüsterwald', 'Die Bäume erzählen, wer den Sturm geweckt hat.'],
  ['altwerk', 'Altwerk', 'In den Hallen lagen Pläne für eine Maschine, die Wetter macht.'],
  ['stahlwerk', 'Stahlwerk Nord', 'Hier wurde die Sturmmaschine gegossen.'],
  ['sturmspitze', 'Sturmspitze', 'Vom Gipfel aus sieht man zum ersten Mal wieder den Himmel.'],
  ['anlage', 'Anlage Null', 'Die Sturmmaschine steht still. Jemand hat sie absichtlich gestartet.'],
  ['kronstadt', 'Kronstadt', 'Die Krone ist heil, die Insel ist frei.'],
].map(([id, name, text], i) => ({ id, name, text, ab: ((i + 1) * (i + 6)) / 2, lohn: 100 + i * 25 }));
export const inselstand = (n = 0) => INSEL.filter((o) => n >= o.ab).length;
export const MODI = { krone: ['Kronenjagd', 1], kronentrupp: ['Kronenjagd Trupp', 4], solo: ['Solo', 1], duo: ['Duo', 2], trupp: ['Trupp', 4], duell: ['1 gegen 1', 1], schnell: ['Schnelles Gefecht', 1], uebung: ['Übungsinsel', 1], training: ['Trainings-Map', 4] };
export const WELTART = { duell: 'arena', training: 'training' };
export const OHNESTURM = ['uebung', 'duell', 'training'];
export const UNGEWERTET = ['uebung', 'training'];
