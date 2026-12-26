export const FELD_B = 40, FELD_H = 26, KACHEL = 16;
export const GRAS = 0, WEG = 1, ERDE = 2, WASSER = 3, HOLZ = 4, BUSCH = 5, HAUS = 6;
export const SCHLUESSEL = 'katzenhof';

export const PFLANZEN = {
  minze: { name: 'Katzenminze', tage: 2, ertrag: 2, preis: 1 },
  weizen: { name: 'Goldweizen', tage: 3, ertrag: 3, preis: 1 },
};
export const FUTTERPREIS = 2;

export const KATZEN = [
  { id: 'mimi', name: 'Mimi', fell: '#e8c07a', muster: '#c99a4e', text: 'Sie saß im Regen unter dem Karren.', hilft: 'bringt jeden Morgen 2 Münzen' },
  { id: 'ruru', name: 'Ruru', fell: '#8c8c96', muster: '#6e6e78', text: 'Schläft am liebsten auf dem warmen Stein.', hilft: 'findet jeden Morgen 1 Futter' },
  { id: 'pepp', name: 'Pepp', fell: '#3b3b46', muster: '#2b2b34', text: 'Hat vor der Scheune auf jemanden gewartet.', hilft: 'bringt jeden Morgen 1 Münze' },
  { id: 'kiki', name: 'Kiki', fell: '#f0e4d2', muster: '#d9c6ac', text: 'Kam mit dem ersten Sonnenstrahl über den Zaun.', hilft: 'gießt jeden Morgen 4 Beete' },
  { id: 'nino', name: 'Nino', fell: '#d18a5a', muster: '#a96b42', text: 'Bringt dir Dinge, die er unterwegs findet.', hilft: 'bringt jeden Morgen Minze oder Weizen' },
  { id: 'smoo', name: 'Smoo', fell: '#6a7f9c', muster: '#51647d', text: 'Traut sich erst, wenn es ruhig ist.', hilft: 'bringt jeden Morgen 2 Münzen' },
];

export const BAUTEN = [
  { id: 'zaun', name: 'Der Zaun', preis: 6, text: 'Der Hof hat wieder eine Grenze.', nutzen: 'Die Katzen fühlen sich sicher und verlieren kein Vertrauen mehr.', katze: 'ruru' },
  { id: 'brunnen', name: 'Der Brunnen', preis: 10, text: 'Frisches Wasser mitten auf dem Hof.', nutzen: 'Du gießt drei Beete auf einmal.', katze: 'pepp' },
  { id: 'scheune', name: 'Die Scheune', preis: 16, text: 'Ein Dach für Vorräte und für Katzen.', nutzen: 'Jede Ernte bringt eins mehr.', katze: 'kiki' },
  { id: 'beet', name: 'Das große Beet', preis: 22, text: 'Mehr Erde, mehr Ernte.', nutzen: '45 neue Beete, fertig umgegraben.', katze: 'nino' },
  { id: 'feuer', name: 'Die Feuerstelle', preis: 30, text: 'Abends wird es hier warm und hell.', nutzen: 'Hier feiert ihr das Fest, wenn das Hofbuch voll ist.', katze: 'smoo' },
];

export const WUENSCHE = {
  futter: { text: 'möchte Futter', kostet: 'futter' },
  minze: { text: 'möchte an Katzenminze schnuppern', kostet: 'minze' },
  weizen: { text: 'möchte mit einer Ähre spielen', kostet: 'weizen' },
  streicheln: { text: 'möchte gestreichelt werden', kostet: null },
};
const REIHE = ['futter', 'streicheln', 'minze', 'futter', 'streicheln', 'weizen'];

export const SPUREN = { mimi: [4, 11], ruru: [14, 19], pepp: [36, 10], kiki: [21, 5], nino: [32, 21], smoo: [25, 22] };

export const SEITEN = {
  mimi: { titel: 'Der erste Sommer', text: 'Ich war allein hier, bis eine nasse Katze unter dem Karren saß. Ich habe ihr eine Schale hingestellt und mich danebengesetzt. Am Morgen lag sie auf meinen Stiefeln. Da wusste ich: Das hier wird ein Zuhause. Lene' },
  ruru: { titel: 'Der warme Stein', text: 'Ruru sucht sich jeden Abend den Stein, der die Sonne am längsten hält. Ich habe ihn nie gestört. Wer einen Hof führt, muss wissen, wem welcher Platz gehört.' },
  pepp: { titel: 'Vor der Scheune', text: 'Als mein Bruder fortging, hat Pepp drei Wochen vor der Scheune gewartet. Ich habe mitgewartet. Er kam nicht zurück, aber seitdem warten wir wenigstens zu zweit.' },
  kiki: { titel: 'Der Zaun', text: 'Kiki kommt nie durchs Tor. Immer über den Zaun, immer mit der Sonne. Ich lasse eine Latte niedriger. Manche brauchen einen eigenen Weg nach Hause.' },
  nino: { titel: 'Sechs Knöpfe', text: 'Nino bringt mir Knöpfe, Federn und einmal einen Schlüssel. Ich hebe alles auf. Irgendwann wird jemand fragen, was das alles wert war. Alles, werde ich sagen.' },
  smoo: { titel: 'An dich', text: 'Ich ziehe ans Meer, meine Knie wollen es so. Die Katzen bleiben, denn der Hof ist ihrer. Sie laufen fort, wenn das Feuer ausgeht, und kommen heim, wenn es jemand neu anzündet. Wenn du das liest, haben sie dich ausgesucht. Lene' },
};

export const HAENDLER = 12;

export function hofBoden() {
  const b = [];
  for (let y = 0; y < FELD_H; y++) {
    const r = [];
    for (let x = 0; x < FELD_B; x++) {
      let a = GRAS;
      if (y >= 17 && y <= 22 && x >= 5 && x <= 11) a = WASSER;
      if (x === 16 && y > 6) a = WEG;
      if (y === 12 && x > 5 && x < 36) a = WEG;
      if (y < 3 || x < 2 || x > FELD_B - 3 || y > FELD_H - 3) a = BUSCH;
      if (y >= 8 && y <= 11 && x >= 22 && x <= 30) a = ERDE;
      if (y >= 6 && y <= 8 && x >= 9 && x <= 12) a = HOLZ;
      if (y >= 7 && y <= 8 && x >= 17 && x <= 19) a = HAUS;
      r.push(a);
    }
    b.push(r);
  }
  return b;
}

export const RUND = [
  { id: 'brunnen', x: 13.5, y: 14.5, r: 0.95 }, { id: 'feuer', x: 19.5, y: 21.5, r: 0.7 }, { id: 'stand', x: 34.5, y: 14, r: 0.95 }, { id: 'karren', x: 6.4, y: 9.2, r: 0.8 },
];
export const ECKIG = [
  { id: 'haus', x0: 16.95, x1: 20.25, y0: 5.75, y1: 8.75 }, { id: 'scheune', x0: 31.9, x1: 36.1, y0: 4.4, y1: 7.6 }, { id: 'holz', x0: 9.4, x1: 12.4, y0: 6.6, y1: 8.4 },
];

const neueKatze = (id) => ({ ...KATZEN.find((k) => k.id === id), x: 16 * KACHEL, y: 15 * KACHEL, satt: 0.55, herz: 0, gut: 0 });

export function neuerStand() {
  const s = { tag: 1, zeit: 0.34, muenzen: 0, vorrat: { minze: 0, weizen: 0, futter: 2 }, boden: hofBoden(), pflanzen: new Map(), gebaut: {}, katzen: [], stat: { gehackt: 0, geerntet: 0, futter: 0, gegossen: 0, gesaet: 0, wuensche: 0 }, schritt: 0, sorte: 'minze', seiten: {}, verkauft: 0, fest: false };
  s.katzen.push({ ...neueKatze('mimi'), x: 8 * KACHEL, y: 10 * KACHEL });
  return s;
}

const zahl = (v, ersatz, min = 0, max = 1e6) => (Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : ersatz);

export function lesen(roh) {
  if (!roh) return null;
  try {
    const d = JSON.parse(roh), s = neuerStand();
    if (!d || typeof d !== 'object') return null;
    s.tag = Math.round(zahl(d.tag, 1, 1));
    s.muenzen = Math.round(zahl(d.muenzen, 0));
    s.zeit = zahl(d.zeit, 0.34, 0, 1);
    for (const n of Object.keys(s.vorrat)) s.vorrat[n] = Math.round(zahl(d.vorrat?.[n], s.vorrat[n]));
    for (const n of Object.keys(s.stat)) s.stat[n] = zahl(d.stat?.[n], 0);
    for (const b of BAUTEN) if (d.gebaut?.[b.id]) s.gebaut[b.id] = true;
    for (const k of KATZEN) if (d.seiten?.[k.id]) s.seiten[k.id] = true;
    s.schritt = Math.round(zahl(d.schritt, 0));
    s.sorte = d.sorte === 'weizen' ? 'weizen' : 'minze';
    s.verkauft = Math.round(zahl(d.verkauft, 0));
    s.fest = !!d.fest;
    if (Array.isArray(d.boden) && d.boden.length === FELD_H && d.boden.every((r) => Array.isArray(r) && r.length === FELD_B)) {
      for (let y = 0; y < FELD_H; y++) for (let x = 0; x < FELD_B; x++) if (s.boden[y][x] === GRAS && d.boden[y][x] === ERDE) s.boden[y][x] = ERDE;
    }
    for (const e of Array.isArray(d.pflanzen) ? d.pflanzen : []) {
      const [k, p] = e, [x, y] = String(k).split(',').map(Number);
      if (!PFLANZEN[p?.sorte] || s.boden[y]?.[x] !== ERDE) continue;
      s.pflanzen.set(k, { sorte: p.sorte, stufe: Math.round(zahl(p.stufe, 0, 0, PFLANZEN[p.sorte].tage)), nass: !!p.nass });
    }
    const da = (Array.isArray(d.katzen) ? d.katzen : []).filter((k, i, l) => KATZEN.some((v) => v.id === k?.id) && l.findIndex((q) => q?.id === k.id) === i);
    if (da.length) s.katzen = da.map((k) => ({ ...neueKatze(k.id), x: zahl(k.x, 256, 0, FELD_B * KACHEL), y: zahl(k.y, 240, 0, FELD_H * KACHEL), satt: zahl(k.satt, 0.5, 0, 1), herz: Math.round(zahl(k.herz, 0, 0, 3)), gut: Math.round(zahl(k.gut, 0)) }));
    for (const b of BAUTEN) if (s.gebaut[b.id] && !s.katzen.some((k) => k.id === b.katze)) s.katzen.push(neueKatze(b.katze));
    return s;
  } catch {
    return null;
  }
}

export function schreiben(s) {
  return JSON.stringify({
    tag: s.tag, zeit: s.zeit, muenzen: s.muenzen, vorrat: s.vorrat, gebaut: s.gebaut, schritt: s.schritt, stat: s.stat, sorte: s.sorte, seiten: s.seiten, verkauft: s.verkauft, fest: s.fest,
    pflanzen: [...s.pflanzen], boden: s.boden,
    katzen: s.katzen.map(({ id, name, fell, muster, text, herz, satt, gut, x, y }) => ({ id, name, fell, muster, text, herz, satt, gut, x, y })),
  });
}

export const art = (s, x, y) => (x < 0 || y < 0 || x >= FELD_B || y >= FELD_H ? BUSCH : s.boden[y][x]);
export const reif = (p) => p.stufe >= PFLANZEN[p.sorte].tage;

export function frei(s, x, y, rand = 0.2) {
  const a = art(s, Math.floor(x), Math.floor(y));
  if (a === WASSER || a === BUSCH) return false;
  for (const o of RUND) {
    const r = o.id === 'feuer' && s.gebaut.feuer ? 0.75 : o.r;
    if (Math.hypot(x - o.x, y - o.y) < r + rand) return false;
  }
  for (const e of ECKIG) if (x > e.x0 - rand && x < e.x1 + rand && y > e.y0 - rand && y < e.y1 + rand) return false;
  return true;
}

export const umgrabbar = (s, x, y) => art(s, x, y) === GRAS && frei(s, x + 0.5, y + 0.5, 0.35);

export function wunsch(s, k) {
  if (k.gut === s.tag || fuehrt(s, k)) return null;
  if (s.tag <= 2 && k.id === 'mimi') return s.tag === 1 ? 'futter' : 'streicheln';
  return REIHE[(s.tag + KATZEN.findIndex((v) => v.id === k.id) * 2) % REIHE.length];
}
export const fuehrt = (s, k) => k.herz >= 3 && !s.seiten[k.id];

export function katzeTun(s, k) {
  if (fuehrt(s, k)) return { ok: false, text: `${k.name} will dir etwas zeigen. Geh hinterher.` };
  const w = wunsch(s, k);
  if (!w) return { ok: true, art: 'streicheln', text: `${k.name} schnurrt und reibt sich an dir.` };
  const was = WUENSCHE[w].kostet;
  if (was && s.vorrat[was] < 1) return { ok: false, art: 'streicheln', text: `${k.name} ${WUENSCHE[w].text}. ${was === 'futter' ? 'Futter machst du am Holzstapel.' : `Dir fehlt ${PFLANZEN[was].name}.`}` };
  if (was) s.vorrat[was]--;
  if (w === 'futter') k.satt = 1;
  k.gut = s.tag;
  s.stat.wuensche++;
  k.herz = Math.min(3, k.herz + 1);
  if (fuehrt(s, k)) return { ok: true, art: w, herz: true, text: `${k.name} vertraut dir ganz und läuft los. Geh hinterher.` };
  return { ok: true, art: w, herz: true, text: { futter: `${k.name} frisst und schnurrt.`, minze: `${k.name} wälzt sich in der Minze.`, weizen: `${k.name} jagt der Ähre nach.`, streicheln: `${k.name} schließt die Augen und schnurrt.` }[w] };
}

export function spurHier(s, x, y) {
  return s.katzen.find((k) => fuehrt(s, k) && Math.abs(SPUREN[k.id][0] - x) <= 1 && Math.abs(SPUREN[k.id][1] - y) <= 1) || null;
}

export function ausgraben(s, k) {
  if (!fuehrt(s, k)) return { ok: false, text: '' };
  s.seiten[k.id] = true;
  return { ok: true, art: 'seite', seite: k.id, text: `Eine Seite aus dem Hofbuch: ${SEITEN[k.id].titel}.` };
}

export function hacken(s, x, y) {
  const a = art(s, x, y), key = `${x},${y}`;
  if (a === ERDE) return { ok: false, text: s.pflanzen.has(key) ? 'Hier wächst schon etwas.' : 'Hier ist schon umgegraben.' };
  if (!umgrabbar(s, x, y)) return { ok: false, text: 'Hier geht das nicht.' };
  s.boden[y][x] = ERDE;
  s.stat.gehackt++;
  return { ok: true, art: 'hacke', text: 'Erde umgegraben.' };
}

export function saeen(s, x, y) {
  const key = `${x},${y}`;
  if (art(s, x, y) !== ERDE) return { ok: false, text: 'Samen brauchen umgegrabene Erde.' };
  if (s.pflanzen.has(key)) return { ok: false, text: 'Hier wächst schon etwas.' };
  s.pflanzen.set(key, { sorte: s.sorte, stufe: 0, nass: false });
  s.stat.gesaet++;
  return { ok: true, art: 'samen', text: `${PFLANZEN[s.sorte].name} gesät.` };
}

export function giessen(s, x, y, quer = false) {
  const p = s.pflanzen.get(`${x},${y}`);
  if (!p) return { ok: false, text: 'Hier ist nichts zu gießen.' };
  if (reif(p)) return { ok: false, text: 'Das ist reif und will geerntet werden.' };
  const ziele = [[x, y]];
  if (s.gebaut.brunnen) ziele.push(...(quer ? [[x, y - 1], [x, y + 1]] : [[x - 1, y], [x + 1, y]]));
  let n = 0;
  const felder = [];
  for (const [i, j] of ziele) {
    const q = s.pflanzen.get(`${i},${j}`);
    if (q && !q.nass && !reif(q)) { q.nass = true; n++; felder.push([i, j]); }
  }
  if (!n) return { ok: false, text: 'Schon gegossen.' };
  s.stat.gegossen += n;
  return { ok: true, art: 'kanne', felder, text: n > 1 ? `${n} Beete gegossen.` : 'Gegossen.' };
}

export function ernten(s, x, y) {
  const key = `${x},${y}`, p = s.pflanzen.get(key);
  if (!p || !reif(p)) return { ok: false, text: p ? 'Das braucht noch Zeit und Wasser.' : 'Hier ist nichts zu ernten.' };
  const w = PFLANZEN[p.sorte], n = w.ertrag + (s.gebaut.scheune ? 1 : 0);
  s.vorrat[p.sorte] += n;
  s.stat.geerntet++;
  s.pflanzen.delete(key);
  return { ok: true, art: 'ernte', sorte: p.sorte, n, text: `${n}x ${w.name} geerntet.` };
}

export function futterMachen(s) {
  const n = Math.min(s.vorrat.minze, s.vorrat.weizen, 3);
  if (n < 1) return { ok: false, text: 'Für Futter brauchst du 1 Minze und 1 Weizen.' };
  s.vorrat.minze -= n;
  s.vorrat.weizen -= n;
  s.vorrat.futter += 2 * n;
  s.stat.futter += n;
  return { ok: true, art: 'futter', text: `${2 * n} Portionen Futter gemacht.` };
}

export const preisVon = (w) => (w === 'futter' ? FUTTERPREIS : PFLANZEN[w].preis);

export function verkaufen(s, was) {
  const p = preisVon(was);
  if (s.vorrat[was] < 1) return { ok: false, text: 'Davon hast du nichts.' };
  if (s.verkauft + p > HAENDLER) return { ok: false, text: 'Die Kasse ist für heute leer. Morgen wieder.' };
  s.vorrat[was]--;
  s.verkauft += p;
  s.muenzen += p;
  return { ok: true, art: 'muenze', text: `Verkauft für ${p} ${p === 1 ? 'Münze' : 'Münzen'}.` };
}

export function bauen(s, id) {
  const b = BAUTEN.find((q) => q.id === id);
  if (!b || s.gebaut[id]) return { ok: false, text: '' };
  if (s.muenzen < b.preis) return { ok: false, text: `Dir fehlen noch ${b.preis - s.muenzen} Münzen.` };
  s.muenzen -= b.preis;
  s.gebaut[id] = true;
  let neu = null;
  if (!s.katzen.some((k) => k.id === b.katze)) s.katzen.push((neu = neueKatze(b.katze)));
  if (id === 'beet') for (let y = 15; y <= 19; y++) for (let x = 22; x <= 30; x++) if (s.boden[y][x] === GRAS) s.boden[y][x] = ERDE;
  return { ok: true, art: 'bau', bau: id, katze: neu?.id, text: `${b.text}${neu ? ` ${neu.name} schaut vorbei.` : ''}` };
}

export function schlafen(s, zufall = Math.random) {
  const m = [];
  s.tag++;
  s.zeit = 0.27;
  s.verkauft = 0;
  let gewachsen = 0, fertig = 0;
  for (const p of s.pflanzen.values()) {
    if (p.nass && !reif(p)) { p.stufe++; gewachsen++; if (reif(p)) fertig++; }
    p.nass = false;
  }
  if (gewachsen) m.push(`${gewachsen} ${gewachsen === 1 ? 'Pflanze ist' : 'Pflanzen sind'} gewachsen${fertig ? `, ${fertig} davon reif` : ''}.`);
  for (const k of s.katzen) {
    k.satt = Math.max(0, k.satt - 0.35);
    if (!s.gebaut.zaun && k.satt <= 0 && k.herz > 1 && k.herz < 3) { k.herz--; m.push(`${k.name} hat Hunger und ist scheuer geworden.`); }
    if (k.herz < 2) continue;
    if (k.id === 'mimi' || k.id === 'smoo') { s.muenzen += 2; m.push(`${k.name} hat dir 2 Münzen gebracht.`); }
    if (k.id === 'pepp') { s.muenzen += 1; m.push('Pepp hat dir 1 Münze gebracht.'); }
    if (k.id === 'ruru') { s.vorrat.futter += 1; m.push('Ruru hat 1 Futter gefunden.'); }
    if (k.id === 'nino') { const w = zufall() < 0.5 ? 'minze' : 'weizen'; s.vorrat[w] += 2; m.push(`Nino bringt 2x ${PFLANZEN[w].name}.`); }
    if (k.id === 'kiki') {
      let n = 0;
      for (const p of s.pflanzen.values()) if (n < 4 && !reif(p) && !p.nass) { p.nass = true; n++; }
      if (n) m.push(`Kiki hat ${n} ${n === 1 ? 'Beet' : 'Beete'} gegossen.`);
    }
  }
  return m;
}

export const festBereit = (s) => !s.fest && !!s.gebaut.feuer && KATZEN.every((k) => s.seiten[k.id]);

const SCHRITTE = [
  [(s) => s.stat.wuensche > 0 || s.katzen.some((k) => k.herz > 0), 'Mimi sitzt am Karren und hat Hunger. Geh zu ihr und drück E.'],
  [(s) => s.stat.gesaet > 0 || s.pflanzen.size > 0 || s.stat.geerntet > 0, 'Rechts vom Haus liegen Beete. Drück dort E und säe Katzenminze.'],
  [(s) => s.stat.gegossen > 0 || s.stat.geerntet > 0, 'Drück am gesäten Beet noch einmal E und gieß es.'],
  [(s) => s.tag > 1, 'Säe und gieß ein paar Beete. Dann schlaf mit der Leertaste.'],
  [(s) => s.stat.geerntet > 0, 'Gieß jeden Tag. Wenn die Minze blüht, ernte sie mit E.'],
  [(s) => s.stat.futter > 0, 'Säe auch Goldweizen (Taste 2 wechselt die Sorte). Am Holzstapel wird aus Minze und Weizen Futter.'],
  [(s) => !!s.gebaut.zaun, 'Verkauf deine Ernte am Marktstand rechts und bau mit Tab den Zaun.'],
];

export function aufgabe(s) {
  while (s.schritt < SCHRITTE.length && SCHRITTE[s.schritt][0](s)) s.schritt++;
  if (s.schritt < SCHRITTE.length) return SCHRITTE[s.schritt][1];
  if (s.fest) return 'Der Hof ist wieder ein Zuhause. Spiel weiter, so lang du magst.';
  if (festBereit(s)) return 'Das Hofbuch ist voll. Zünde an der Feuerstelle das Fest an.';
  const f = s.katzen.find((k) => fuehrt(s, k));
  if (f) return `${f.name} will dir etwas zeigen. Such die glitzernde Stelle und grab dort.`;
  const b = BAUTEN.find((q) => !s.gebaut[q.id]);
  if (b && s.muenzen >= b.preis) return `Du hast genug Münzen: Bau mit Tab ${b.name.replace(/^Der /, 'den ').replace(/^Die /, 'die ').replace(/^Das /, 'das ')}.`;
  const w = s.katzen.filter((k) => wunsch(s, k) && k.herz < 3);
  if (w.length) return `Erfüll heute die Wünsche von ${w.map((k) => k.name).join(', ')}. Wer dir vertraut, zeigt dir eine Seite aus dem Hofbuch.`;
  return b ? `Spar auf ${b.name.replace(/^Der /, 'den ').replace(/^Die /, 'die ').replace(/^Das /, 'das ')}: ${s.muenzen} von ${b.preis} Münzen.` : 'Schlaf eine Nacht. Morgen haben die Katzen neue Wünsche.';
}
