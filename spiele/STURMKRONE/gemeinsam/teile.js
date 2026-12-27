const W = 0.12;

const wand = [[-2, 0, -W, 2, 3, W]];
const fenster = [[-2, 0, -W, -0.8, 3, W], [0.8, 0, -W, 2, 3, W], [-0.8, 0, -W, 0.8, 0.95, W], [-0.8, 2.25, -W, 0.8, 3, W], [-0.8, 0.95, -0.02, 0.8, 2.25, 0.02, 'glas']];
const tuer = [[-2, 0, -W, -0.65, 3, W], [0.65, 0, -W, 2, 3, W], [-0.65, 2.3, -W, 0.65, 3, W]];
const boden = [[-2, -0.2, -2, 2, 0, 2]];
const rampe = [[-2, 0, -2, 2, 3, 2, 'rampe']];
const saeule = (r, h) => [[-r, 0, -r, r, h, r, 'rund']];

const T = {};
const neu = (name, hp, stoff, formen, mehr = {}) => { T[name] = { name, hp, stoff, formen, ...mehr }; };

for (const [a, s, hp] of [['putz', 'stein', 260], ['ziegel', 'stein', 320], ['holz', 'holz', 200], ['blech', 'metall', 380]]) {
  neu('wand_' + a, hp, s, wand, { traeger: 'wand' });
  neu('fenster_' + a, hp * 0.8, s, fenster, { traeger: 'wand' });
  neu('tuer_' + a, hp * 0.8, s, tuer, { traeger: 'wand' });
  neu('giebel_' + a, hp * 0.6, s, [[-2, 0, -W, 2, 1.5, W], [0, 1.5, -W, 2, 3, W]], { traeger: 'wand' });
}
neu('tor_blech', 300, 'metall', [[-2, 0, -W, -1.6, 3, W], [1.6, 0, -W, 2, 3, W], [-1.6, 2.6, -W, 1.6, 3, W]]);
neu('schaufenster', 220, 'stein', [[-2, 0, -W, -1.7, 3, W], [1.7, 0, -W, 2, 3, W], [-1.7, 0, -W, 1.7, 0.5, W], [-1.7, 2.4, -W, 1.7, 3, W], [-1.7, 0.5, -0.02, 1.7, 2.4, 0.02, 'glas']]);
neu('boden_holz', 240, 'holz', boden);
neu('boden_beton', 420, 'stein', boden);
neu('boden_gras', 420, 'stein', boden);
neu('boden_fliese', 320, 'stein', boden);
neu('treppe', 220, 'holz', rampe);
for (const d of ['rot', 'blau']) neu('dach_' + d, 180, 'stein', rampe);
neu('dach_blech', 240, 'metall', rampe);
neu('bruestung', 160, 'stein', [[-2, 0, -W, 2, 1, W]]);

export const BAUSTOFF = {
  holz: { hp: 150, start: 90, kosten: 10, zeit: 4, flach: { hp: 140, start: 84, zeit: 3.5 } },
  stein: { hp: 300, start: 99, kosten: 10, zeit: 11.5, flach: { hp: 280, start: 93, zeit: 12 } },
  metall: { hp: 500, start: 110, kosten: 10, zeit: 24.5, flach: { hp: 460, start: 101, zeit: 22 } },
};
export const bauwerte = (form, stoff) => ({ ...BAUSTOFF[stoff], ...(form === 'wand' ? null : BAUSTOFF[stoff].flach) });
export const BAUFORM = ['wand', 'boden', 'rampe', 'dach'];
export const STOFFE = ['holz', 'stein', 'metall'];
for (const m of STOFFE) {
  const hp = BAUSTOFF[m].hp, tief = BAUSTOFF[m].flach.hp;
  neu('s_wand_' + m, hp, m, wand, { bau: 'wand' });
  neu('s_tuer_' + m, hp * 0.9, m, tuer, { bau: 'wand' });
  neu('s_fenster_' + m, hp * 0.9, m, fenster.slice(0, 4), { bau: 'wand' });
  neu('s_boden_' + m, tief, m, [[-2, -0.14, -2, 2, 0, 2]], { bau: 'boden' });
  neu('s_rampe_' + m, tief, m, rampe, { bau: 'rampe' });
  neu('s_dach_' + m, tief, m, [[-2, 0, -2, 2, 1.5, 2, 'spitze']], { bau: 'dach' });
}

for (const [n, r, h, hp] of [['eiche', 0.32, 5, 260], ['ahorn', 0.34, 6, 280], ['herbst', 0.3, 5, 240], ['birke', 0.18, 6, 160], ['tanne', 0.3, 7, 240], ['fichte', 0.38, 9, 320], ['palme', 0.25, 6, 180]]) neu('baum_' + n, hp, 'holz', saeule(r, h), { natur: true });
neu('fels_gross', 420, 'stein', [[-1.4, 0, -1.2, 1.4, 2.4, 1.2, 'rund']], { natur: true });
neu('fels_mittel', 260, 'stein', saeule(0.85, 1.15), { natur: true });
neu('fels_klein', 90, 'stein', saeule(0.4, 0.45), { natur: true });
neu('busch_rund', 40, 'holz', [], { natur: true, deckung: true });
neu('busch_beere', 40, 'holz', [], { natur: true, deckung: true });
neu('blumen', 1, 'holz', [], { zier: true });
neu('gras', 1, 'holz', [], { zier: true });

const k = (x, h, z) => [[-x, 0, -z, x, h, z]];
for (const [n, hp, s, f] of [
  ['zaun', 60, 'holz', [[-2, 0, -0.08, 2, 1.1, 0.08]]], ['lattenzaun', 50, 'holz', [[-2, 0, -0.06, 2, 1, 0.06]]],
  ['laterne', 160, 'metall', saeule(0.14, 4)], ['bank', 80, 'holz', k(0.9, 0.5, 0.28)], ['muelltonne', 80, 'metall', saeule(0.34, 1.05)],
  ['hydrant', 120, 'metall', saeule(0.2, 0.8)], ['briefkasten', 50, 'holz', k(0.13, 1.35, 0.3)], ['container', 900, 'metall', k(1.22, 2.75, 3)],
  ['silo', 900, 'metall', saeule(2.25, 10.2)], ['fass', 70, 'metall', saeule(0.31, 0.88)], ['kiste', 90, 'holz', k(0.5, 1, 0.5)],
  ['palette', 40, 'holz', k(0.6, 0.15, 0.6)], ['heuballen', 120, 'holz', k(0.66, 1.4, 0.66)], ['windmuehle', 1200, 'stein', saeule(2.8, 11)],
  ['zapfsaeule', 200, 'metall', k(0.45, 1.95, 0.32)], ['tankdach', 900, 'metall', [[-6, 4.7, -4, 6, 5.3, 4], [-3.72, 0, -0.22, -3.28, 4.7, 0.22], [3.28, 0, -0.22, 3.72, 4.7, 0.22]]],
  ['schild_ort', 60, 'holz', k(1.4, 2.3, 0.1)], ['sofa', 90, 'holz', k(1.1, 0.6, 0.45)], ['tisch', 70, 'holz', [[-0.8, 0.7, -0.47, 0.8, 0.79, 0.47]]],
  ['stuhl', 30, 'holz', k(0.22, 0.48, 0.22)], ['bett', 120, 'holz', k(0.85, 0.62, 1.05)], ['regal', 100, 'holz', k(0.82, 2, 0.2)],
  ['kueche', 160, 'holz', k(1.22, 0.93, 0.32)], ['kuehlschrank', 180, 'metall', k(0.4, 1.9, 0.35)], ['steg', 200, 'holz', [[-1.2, -0.12, -2, 1.2, 0.04, 2]]],
  ['boot', 150, 'holz', k(0.7, 0.5, 1.7)], ['sonnenschirm', 40, 'holz', saeule(0.06, 2.4)], ['liege', 40, 'holz', k(0.32, 0.38, 0.9)],
  ['wachturm', 400, 'holz', [[-1.6, 2.92, -1.6, 1.6, 3.08, 1.6], [-1.8, 5.38, -1.8, 1.8, 5.52, 1.8], [-1.5, 0, -1.5, -1.3, 5.4, -1.3], [1.3, 0, -1.5, 1.5, 5.4, -1.3], [-1.5, 0, 1.3, -1.3, 5.4, 1.5], [1.3, 0, 1.3, 1.5, 5.4, 1.5]]],
  ['schornstein', 1500, 'stein', saeule(1.4, 17.8)], ['tank_gross', 900, 'metall', k(1.5, 3.7, 2.5)], ['maschine', 400, 'metall', k(1.1, 1.7, 0.7)],
  ['reaktor', 3000, 'metall', saeule(2.4, 6.4)], ['serverschrank', 220, 'metall', k(0.4, 2.1, 0.45)], ['brunnen_krone', 1500, 'stein', [[-3.2, 0, -3.2, 3.2, 0.75, 3.2, 'rund'], [-0.5, 0, -0.5, 0.5, 4, 0.5, 'rund']]],
  ['leuchte', 40, 'metall', []], ['schaltpult', 220, 'metall', k(1.22, 0.95, 0.42)], ['rohrwand', 200, 'metall', []], ['glastank', 260, 'metall', saeule(0.8, 2.75)],
  ['tor_bunker', 1500, 'stein', [[-2.6, 0, -0.45, -2, 4.1, 0.45], [2, 0, -0.45, 2.6, 4.1, 0.45], [-2.6, 3.4, -0.45, 2.6, 4.1, 0.45]]],
  ['kapsel_fahrzeug', 99999, 'metall', []], ['windfluegel', 99999, 'holz', []],
]) neu(n, hp, s, f, { ding: true });

export const TEILE = Object.values(T);
TEILE.forEach((t, i) => { t.nr = i; });
export const TEILNR = Object.fromEntries(TEILE.map((t) => [t.name, t.nr]));
export const teil = (name) => T[name];

export function drehen(x, z, d) {
  const w = ((d % 4) + 4) % 4;
  return w === 0 ? [x, z] : w === 1 ? [z, -x] : w === 2 ? [-x, -z] : [-z, x];
}
