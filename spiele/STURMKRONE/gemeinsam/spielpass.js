import { WARE, WAREN, UNGEWERTET } from './katalog.js';

export const STUFENZAHL = 30;
export const EP_STUFE = 400;
export const EP_AUFGABE = 150;
export const SPIELPASS = {
  an: true, titel: 'Saison 1 · Sturmkaiser', preis: 1000, saison: 's1',
  stufen: [
    'emote_blitztanz', 'lack_sturm', 'ruck_laterne', 'schuh_donner', 'donnerfuchs',
    'emote_pirouette', 'picke_blitz', 'auto_donnerkrad', 200, 'wolkenpilotin',
    'emote_gleitschritt', 'gleiter_doppeldecker', 'ruck_kristallkern', 'lack_amethyst', 'kristallwacht',
    'emote_schattenboxen', 'picke_feder', 'auto_rabenpfeil', 'gleiter_rabe', 'nachtrabe',
    'emote_kreisel', 'schuh_glut', 'ruck_drachenei', 'auto_drache', 'smaragddrache',
    'emote_schwebesitz', 'land_donner', 'auto_kaiser', 'sieg_sturmruf', 'sturmkaiser',
  ],
};

export const stufeVon = (ep) => Math.min(STUFENZAHL, Math.floor(Math.max(0, ep || 0) / EP_STUFE) + 1);
export const epBis = (stufe) => (stufe - 1) * EP_STUFE;

export function epVon(e) {
  if (UNGEWERTET.includes(e.modus)) return 0;
  const platz = e.modus === 'duell' ? (e.platz === 1 ? 120 : 30) : e.platz === 1 ? 260 : e.platz <= 3 ? 170 : e.platz <= 10 ? 110 : e.platz <= 25 ? 60 : 0;
  return Math.round(Math.min(1, (e.dauer || 0) / 90) * (140 + platz) + Math.min(20, e.ausschaltungen || 0) * 40 + Math.min(12, e.splitter || 0) * 20 + Math.min(11, e.orte || 0) * 10);
}

export const waehlbar = (id) => typeof id === 'string' && Object.hasOwn(WARE, id) && !WARE[id].start;
export const imPass = (a, id) => a.pass.stufen.indexOf(id);
export const imShop = (a, id) => waehlbar(id) && imPass(a, id) < 0 && (a.shop[id] ?? !WARE[id].exklusiv);
export const shopwaren = (a) => WAREN.filter((w) => imShop(a, w.id));
