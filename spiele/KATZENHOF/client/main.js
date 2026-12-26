import * as THREE from 'three';
import { Buehne } from '../../STURMKRONE/client/buehne.js';
import { einstellungen, setzen, stufeWaehlen } from '../../STURMKRONE/client/einstellungen.js';
import { stoffWerte } from '../../STURMKRONE/client/szene/stoffe.js';
import { Figur } from '../../STURMKRONE/client/szene/figur.js';
import { Effekte } from '../../STURMKRONE/client/szene/effekte.js';
import { laden, G } from './teile.js';
import { Tag } from './tag.js';
import { Hof, X, Z, T, hoehe } from './hof.js';
import { Katze } from './katze.js';
import * as S from './stand.js';
import * as K from './klang.js';

const $ = (n) => document.getElementById(n);
const I = {
  hacke: '<path d="M14 4l6 6M4 21L16 7M9 3c3-1 6 0 9 3s4 6 3 9l-5-5z"/>', samen: '<path d="M12 21v-9M12 12C7 12 5 9 5 5c5 0 7 3 7 7zM12 15c0-4 2-7 7-7 0 4-2 7-7 7z"/>', kanne: '<path d="M6 10h9v10H6zM15 13l6-5M19 6l3 3M6 12c-5 0-5 6 0 6M8 10c0-5 5-5 5 0"/>',
  hand: '<path d="M7 12V6a1.5 1.5 0 013 0v5-7a1.5 1.5 0 013 0v7-6a1.5 1.5 0 013 0v8-4a1.5 1.5 0 013 0v5c0 5-3 7-6 7-4 0-5-2-8-7-1-2 1-3 2-2z"/>', muenze: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/>', futter: '<path d="M3 11h18l-2 8H5zM7 11c0-4 3-3 3-6M12 11c0-4 3-3 3-6"/>',
  minze: '<path d="M12 21V9M12 13c-5 0-6-3-6-6 4 0 6 2 6 6zM12 13c5 0 6-3 6-6-4 0-6 2-6 6zM12 7c-2-2-1-4 0-5 1 1 2 3 0 5z"/>', weizen: '<path d="M12 22V8M12 8c-2-2-1-4 0-6 1 2 2 4 0 6zM12 13c-4 0-5-2-5-4 3 0 5 1 5 4zM12 13c4 0 5-2 5-4-3 0-5 1-5 4zM12 18c-4 0-5-2-5-4 3 0 5 1 5 4zM12 18c4 0 5-2 5-4-3 0-5 1-5 4z"/>',
  herz: '<path fill="currentColor" d="M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0112 7a4.500 4.500 0 019 1.500C21 12 19 15 12 20z"/>', katze: '<path d="M5 20V5l4 3h6l4-3v15zM9 13v1M15 13v1M11 17h2"/>', buch: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>',
};
const z = (n, f = 'currentColor') => `<svg class="z" style="--f:${f}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${I[n]}</svg>`;
const FB = { muenze: '#ffcf6b', futter: '#e0a06a', minze: '#8fd08a', weizen: '#f0cc62', streicheln: '#d0567a', hacke: '#d9b48a', samen: '#8fd08a', kanne: '#7fc4e8', hand: '#f2c9a4' };
const WERK = [['hacke', 'Hacke'], ['samen', 'Samen'], ['kanne', 'Kanne'], ['hand', 'Hand']];
const PLAETZE = [[19.5, 19.5, 'sitzen'], [21.4, 20.5, 'schlafen'], [17.6, 20.5, 'sitzen'], [21.4, 22.4, 'sitzen'], [17.6, 22.4, 'schlafen'], [19.5, 23, 'sitzen']];
const TAGLANG = 460, ABEND = 0.915;

let s, buehne, szene, kam, himmel, hof, figur, fx, katzen = [], laeuft = false, werk = 3, sperre = 0, uhr = 0, sicher = 0, fest = 0, offen = null, reiter = 'hof', nachts = false, schrittuhr = 0;
const sp = { x: 14.5, y: 13.5, gier: Math.PI * 0.6, vx: 0, vz: 0 }, blick = { gier: 2.4, neig: 0.34, weit: 7.6 }, tasten = new Set(), ziehen = { an: false, weg: 0 };
const V = new THREE.Vector3(), W = new THREE.Vector3(), ORT = new THREE.Vector3();
let rahmen, kiste;

const sichern = () => { if (s) try { localStorage.setItem(S.SCHLUESSEL, S.schreiben(s)); } catch {} };
let mUhr = 0;
function melden(t, ok = true) { if (!t) return; const m = $('meldung'); m.textContent = t; m.className = ok ? 'an' : 'an nein'; mUhr = 3.6; }

let letzterVorrat = '';
function hud() {
  const st = Math.floor(s.zeit * 24), mi = Math.floor(((s.zeit * 24) % 1) * 6) * 10;
  $('tag').innerHTML = `Tag ${s.tag}<small>${String(st).padStart(2, '0')}:${String(mi).padStart(2, '0')}</small>`;
  const l = [['muenze', s.muenzen, 'Münzen'], ['futter', s.vorrat.futter, 'Futter'], ['minze', s.vorrat.minze, 'Katzenminze'], ['weizen', s.vorrat.weizen, 'Goldweizen'], ['buch', `${Object.keys(s.seiten).length}/6`, 'Seiten im Hofbuch']], k = JSON.stringify(l);
  if (k !== letzterVorrat) {
    const alt = letzterVorrat ? JSON.parse(letzterVorrat) : l;
    $('vorrat').innerHTML = l.map(([n, w, t], i) => `<span title="${t}" class="${alt[i][1] !== w ? 'neu' : ''}">${z(n, FB[n] || '#f3e6ca')}${w}</span>`).join('');
    letzterVorrat = k;
  }
  $('aufgabe').textContent = S.aufgabe(s);
  $('werkzeug').innerHTML = WERK.map(([n, t], i) => `<div class="${i === werk ? 'an' : ''}"><kbd>${i + 1}</kbd>${z(n === 'samen' ? s.sorte : n, FB[n === 'samen' ? s.sorte : n])}${n === 'samen' ? (s.sorte === 'minze' ? 'Minze' : 'Weizen') : t}</div>`).join('');
}

function feldVor() { return [Math.floor(sp.x + Math.sin(sp.gier) * 0.95), Math.floor(sp.y + Math.cos(sp.gier) * 0.95)]; }
function vorMir(x, y, weit, eng = 0.35) { const dx = x - sp.x, dy = y - sp.y, d = Math.hypot(dx, dy); return d < weit && (d < 0.5 || (dx * Math.sin(sp.gier) + dy * Math.cos(sp.gier)) / d > eng) ? d : 0; }

function tat() {
  const [x, y] = feldVor(), a = S.art(s, x, y), p = s.pflanzen.get(`${x},${y}`), hand = WERK[werk][0];
  const nah = S.RUND.find((o) => vorMir(o.x, o.y, o.r + (o.id === 'feuer' ? 2.1 : 1.25))), quer = Math.abs(Math.sin(sp.gier)) > 0.707;
  let kz = null, best = 1.7;
  for (const k of katzen) { const d = vorMir(k.x, k.y, best, 0.1); if (d) { best = d; kz = k; } }
  const spur = S.spurHier(s, x, y) || S.spurHier(s, Math.floor(sp.x), Math.floor(sp.y));
  if (spur) return { t: 'Hier graben', w: 0, tu: () => S.ausgraben(s, spur) };
  if (kz && S.wunsch(s, kz.k)) return { t: { futter: `${kz.k.name} füttern`, minze: `${kz.k.name} Minze geben`, weizen: `Mit ${kz.k.name} spielen`, streicheln: `${kz.k.name} streicheln` }[S.wunsch(s, kz.k)], w: 3, kz, tu: () => S.katzeTun(s, kz.k) };
  if (nah?.id === 'stand') return { t: 'Ernte verkaufen', w: 3, tu: () => (tafel('stand'), { ok: true }) };
  if (nah?.id === 'feuer' && S.festBereit(s)) return { t: 'Das Fest beginnen', w: 3, tu: festBeginnen };
  if (nah && !s.gebaut[nah.id] && S.BAUTEN.some((b) => b.id === nah.id)) return { t: 'Aufbauen', w: 3, tu: () => (tafel('hof'), { ok: true }) };
  if (vorMir(10.9, 7.9, 2.3, 0.2)) return { t: 'Futter machen', w: 3, tu: () => S.futterMachen(s) };
  if (!s.gebaut.scheune && vorMir(34, 7, 2.6)) return { t: 'Aufbauen', w: 3, tu: () => (tafel('hof'), { ok: true }) };
  if (p && S.reif(p)) return { t: `${S.PFLANZEN[p.sorte].name} ernten`, w: 3, feld: [x, y], tu: () => S.ernten(s, x, y) };
  if (p && !p.nass) return { t: 'Gießen', w: 2, feld: [x, y], tu: () => S.giessen(s, x, y, quer) };
  if (a === S.ERDE && !p) return { t: `${S.PFLANZEN[s.sorte].name} säen`, w: 1, feld: [x, y], tu: () => S.saeen(s, x, y) };
  if (hand === 'hacke' && S.umgrabbar(s, x, y)) return { t: 'Umgraben', w: 0, feld: [x, y], tu: () => S.hacken(s, x, y) };
  if (kz) return { t: S.fuehrt(s, kz.k) ? `${kz.k.name} folgen` : `${kz.k.name} streicheln`, w: 3, kz, tu: () => S.katzeTun(s, kz.k) };
  if (p) return { t: `${S.PFLANZEN[p.sorte].name} wächst, morgen weiter`, feld: [x, y] };
  return null;
}

function handeln() {
  if (!laeuft || offen || sperre > 0 || fest > 0 || nachts) return;
  const t = tat();
  if (!t?.tu) return;
  if (t.w !== undefined) werk = t.w;
  const m = t.tu();
  sperre = 0.42;
  melden(m.text, m.ok);
  if (!m.ok) { K.spiele('nein'); return; }
  if (m.art) K.spiele(m.herz ? 'herz' : m.art === 'streicheln' ? 'schnurr' : m.art);
  const [x, y] = t.feld || feldVor(), wx = X(x + 0.5), wz = Z(y + 0.5);
  if (m.art === 'hacke' || m.art === 'seite') { figur.hieb = 0; fx.wolke([wx, 0.1, wz], 12, { farbe: ['#6a4630', '#8a6440'], gr: 0.09, gr2: 0.03, t: 0.7, schwer: 9, art: 2, dreh: 6 }, 1.4, 2.4); } else if (m.art) figur.greif = 1;
  if (m.art === 'hacke') { hof.maskeMalen(); hof.beeteSetzen(); }
  if (['samen', 'kanne', 'ernte'].includes(m.art)) hof.beeteSetzen();
  if (m.art === 'samen') fx.wolke([wx, 0.5, wz], 10, { farbe: ['#e8d29a', '#c9a25a'], gr: 0.035, gr2: 0.03, t: 0.5, schwer: 7, art: 0 }, 0.7, 0.6);
  if (m.art === 'kanne') for (const [i, j] of m.felder) for (let n = 0; n < 26; n++) fx.teilchen(X(i + 0.5) + (Math.random() - 0.5) * 1.1, 0.95 + Math.random() * 0.4, Z(j + 0.5) + (Math.random() - 0.5) * 1.1, 0, -1, 0, { farbe: '#bfe6ff', a: 0.75, gr: 0.035, gr2: 0.02, t: 0.45, schwer: 6 });
  if (m.art === 'ernte') fx.wolke([wx, 0.6, wz], 16, { farbe: m.sorte === 'minze' ? ['#b58cf0', '#7abf58'] : ['#f0cc62', '#ffe9a8'], gr: 0.09, gr2: 0.03, t: 0.9, schwer: 3, art: 4, dreh: 4, brems: 1 }, 1.3, 2);
  if (t.kz && m.ok) {
    const k = t.kz, o = k.oben();
    k.lage = 'sitzen'; k.weg = []; k.warte = 3.2; k.freude = 2.6; k.blick = [sp.x, sp.y];
    if (m.art === 'futter') k.frisst = 2.4;
    for (let i = 0; i < (m.herz ? 9 : 3); i++) herzTeil(o);
    if (S.fuehrt(s, k.k)) { k.warte = 1.4; setTimeout(() => K.spiele('miau'), 900); }
  }
  if (m.art === 'seite') { const k = katzen.find((q) => q.k.id === m.seite); k.freude = 5; fx.wolke([wx, 0.4, wz], 40, { farbe: ['#ffd84a', '#fff', '#ffe9a8'], art: 4, gr: 0.15, gr2: 0.03, t: 1.5, schwer: 2, dreh: 5, brems: 1 }, 2, 3); kiste.visible = true; kiste.position.set(wx, 0, wz); kiste.userData.t = 0; setTimeout(() => tafel('seite', m.seite), 1100); sichern(); }
  hud();
}
function herzTeil(o) { fx.teilchen(o.x + (Math.random() - 0.5) * 0.5, o.y + Math.random() * 0.3, o.z + (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.4, 0.9 + Math.random() * 0.5, (Math.random() - 0.5) * 0.4, { farbe: Math.random() < 0.6 ? '#ff6f8e' : '#ffd0a0', art: 4, gr: 0.16, gr2: 0.05, t: 1.3, brems: 1, dreh: 2 }); }

function katzenAbgleich() {
  for (const k of s.katzen) if (!katzen.some((q) => q.k === k)) katzen.push(new Katze(k, szene));
}

function bauTun(id) {
  const m = S.bauen(s, id);
  melden(m.text, m.ok);
  if (!m.ok) { K.spiele('nein'); return; }
  K.spiele('bau');
  hof.alles();
  katzenAbgleich();
  const o = { zaun: [20, 13], brunnen: [13.5, 14.5], scheune: [34, 6], beet: [26.5, 17.5], feuer: [19.5, 21.5] }[id];
  fx.wolke([X(o[0]), 1, Z(o[1])], 50, { farbe: ['#ffd84a', '#fff', '#e9d2a8'], art: 4, gr: 0.24, gr2: 0.05, t: 1.6, schwer: 2, dreh: 5, brems: 1 }, 4, 3);
  sichern();
  tafel('hof');
  hud();
}

function schlafen() {
  if (nachts || offen || fest > 0 || !laeuft) return;
  nachts = true;
  K.spiele('nacht');
  const n = $('nacht');
  n.firstElementChild.innerHTML = '<b>Gute Nacht</b>';
  n.classList.add('an');
  setTimeout(() => {
    const m = S.schlafen(s);
    hof.beeteSetzen();
    himmel.stand = -9;
    sichern();
    n.firstElementChild.innerHTML = `<b>Tag ${s.tag}</b>${m.slice(0, 7).map((t) => `<p>${t}</p>`).join('') || '<p>Ein neuer Morgen auf dem Hof.</p>'}`;
    hud();
  }, 1000);
  setTimeout(() => { n.classList.remove('an'); nachts = false; K.spiele('morgen'); }, 2700);
}

function festBeginnen() {
  s.fest = true;
  s.zeit = 0.9;
  fest = 17;
  himmel.stand = -9;
  for (const [i, k] of katzen.entries()) { const [x, y] = PLAETZE[i]; k.weg = []; k.x = x; k.y = y; k.lage = 'sitzen'; k.warte = 60; k.freude = 16; k.blick = [19.5, 21.5]; }
  sp.x = 20.9; sp.y = 23.1; sp.gier = Math.atan2(-1.4, -1.6);
  K.spiele('fest');
  $('festtext').classList.add('an');
  $('hud').hidden = true;
  sichern();
  return { ok: true };
}

function tafel(n, mehr) {
  offen = n;
  const t = $('tafel');
  t.hidden = false;
  tasten.clear();
  const zu = '<button data-tu="zu">Schließen</button>';
  if (n === 'seite') {
    const q = S.SEITEN[mehr];
    t.innerHTML = `<div class="karte seite"><h2>${q.titel}</h2><p>${q.text}</p><button class="gold" data-tu="zu">In das Hofbuch legen</button></div>`;
  } else if (n === 'stand') {
    const rest = S.HAENDLER - s.verkauft;
    t.innerHTML = `<div class="karte"><header><h2>Marktstand</h2>${zu}</header><p>Heute sind noch ${rest} Münzen in der Kasse. Du hast ${s.muenzen}.</p><div class="liste">${['futter', 'minze', 'weizen'].map((w) => { const p = S.preisVon(w); return `<div><b>${w === 'futter' ? 'Futter' : S.PFLANZEN[w].name}</b><small>Du hast ${s.vorrat[w]}. Preis: ${p} ${p === 1 ? 'Münze' : 'Münzen'} pro Stück.</small><span class="r"><button data-tu="verkauf" data-w="${w}" ${s.vorrat[w] < 1 || rest < p ? 'disabled' : ''}>Eins verkaufen</button><button class="gold" data-tu="alles" data-w="${w}" ${s.vorrat[w] < 1 || rest < p ? 'disabled' : ''}>Alles</button></span></div>`; }).join('')}</div></div>`;
  } else if (n === 'menue') {
    const e = einstellungen();
    t.innerHTML = `<div class="karte"><header><h2>Pause</h2>${zu}</header><div class="wahl"><label for="w-stufe">Grafik</label><select id="w-stufe">${[['niedrig', 'Niedrig'], ['mittel', 'Mittel'], ['hoch', 'Hoch'], ['episch', 'Episch'], ['maximal', 'Maximal']].map(([v, k]) => `<option value="${v}" ${e.stufe === v ? 'selected' : ''}>${k}</option>`).join('')}</select><label for="w-laut">Lautstärke</label><input id="w-laut" type="range" min="0" max="1" step="0.05" value="${laut()}"></div><p class="tasten"><kbd>W A S D</kbd> laufen, <kbd>Umschalt</kbd> rennen, <kbd>Maus ziehen</kbd> umsehen, <kbd>Mausrad</kbd> näher<br><kbd>E</kbd> oder Klick: benutzen (halten geht auch), <kbd>1</kbd> bis <kbd>4</kbd> Werkzeug, <kbd>2</kbd> noch einmal: Samen wechseln<br><kbd>Leertaste</kbd> schlafen, <kbd>Tab</kbd> Hofübersicht, <kbd>Esc</kbd> Pause</p><div class="fuss"><button class="gold" data-tu="zu">Weiterspielen</button></div></div>`;
  } else {
    reiter = n;
    const kopf = `<header><h2>${{ hof: 'Aufbauen', katzen: 'Katzen', buch: 'Hofbuch' }[n]}</h2>${[['hof', 'Aufbauen'], ['katzen', 'Katzen'], ['buch', 'Hofbuch']].map(([v, k]) => `<button class="${v === n ? 'an' : ''}" data-tu="reiter" data-w="${v}">${k}</button>`).join('')}${zu}</header>`;
    let i = '';
    if (n === 'hof') i = `<p>Du hast ${s.muenzen} Münzen. Mit jeder Reparatur traut sich eine Katze zurück.</p><div class="liste">${S.BAUTEN.map((b, k) => `<div><b>${b.name}</b><small>${b.nutzen} ${s.gebaut[b.id] ? '' : `Lockt ${S.KATZEN.find((q) => q.id === b.katze).name} an.`}</small><span class="r">${s.gebaut[b.id] ? '<span class="fertig">Steht</span>' : `<button class="${s.muenzen >= b.preis ? 'gold' : ''}" data-tu="bau" data-w="${b.id}" ${s.muenzen < b.preis ? 'disabled' : ''}>${k + 1}: Bauen für ${b.preis} Münzen</button>`}</span></div>`).join('')}</div>`;
    if (n === 'katzen') i = `<div class="liste">${S.KATZEN.map((v) => { const k = s.katzen.find((q) => q.id === v.id), w = k && S.wunsch(s, k); return k ? `<div><b>${v.name}</b><small>${v.text} Ab zwei Herzen: ${v.hilft}. ${S.fuehrt(s, k) ? 'Will dir etwas zeigen.' : w ? `Heute: ${S.WUENSCHE[w].text}.` : 'Für heute zufrieden.'}</small><span class="r herzen">${[1, 2, 3].map((q) => `<span class="${k.herz >= q ? '' : 'leer'}">${z('herz')}</span>`).join('')}</span></div>` : `<div><b>Noch nicht da</b><small>Bau ${S.BAUTEN.find((b) => b.katze === v.id).name.replace(/^Der /, 'den ').replace(/^Die /, 'die ').replace(/^Das /, 'das ')} auf.</small></div>`; }).join('')}</div>`;
    if (n === 'buch') i = `<div class="buch">${S.KATZEN.map((v) => (s.seiten[v.id] ? `<article><h3>${S.SEITEN[v.id].titel}</h3><p>${S.SEITEN[v.id].text}</p></article>` : `<article class="leer"><span>Diese Seite hat ${s.katzen.some((k) => k.id === v.id) ? v.name : 'eine Katze'} versteckt.<br>Bei drei Herzen führt sie dich hin.</span></article>`)).join('')}</div>`;
    t.innerHTML = `<div class="karte">${kopf}${i}</div>`;
  }
  t.querySelector('.gold:not(:disabled),button')?.focus({ preventScroll: true });
}
function zu() { offen = null; $('tafel').hidden = true; hud(); if (S.festBereit(s)) melden('Das Hofbuch ist voll. Geh zur Feuerstelle.'); }
const laut = () => { const v = parseFloat(localStorage.getItem('katzenhof.laut')); return Number.isFinite(v) ? v : 0.6; };

function eingaben() {
  $('tafel').addEventListener('click', (e) => {
    if (e.target === $('tafel') && offen !== 'seite') return zu();
    const b = e.target.closest('[data-tu]');
    if (!b) return;
    const w = b.dataset.w;
    ({ zu, reiter: () => tafel(w), bau: () => bauTun(w), verkauf: () => { const m = S.verkaufen(s, w); K.spiele(m.ok ? 'muenze' : 'nein'); tafel('stand'); hud(); }, alles: () => { let n = 0; while (S.verkaufen(s, w).ok) n++; if (n) K.spiele('muenze'); tafel('stand'); hud(); } })[b.dataset.tu]?.();
  });
  $('tafel').addEventListener('input', (e) => {
    if (e.target.id === 'w-laut') { localStorage.setItem('katzenhof.laut', e.target.value); K.lautstaerke(+e.target.value); }
    if (e.target.id === 'w-stufe') { stufeWaehlen(e.target.value); setzen({ automatik: e.target.value !== 'maximal' }); buehne.anwenden(); himmel.schatten(einstellungen().schatten, SCHATTEN); hof.grasSetzen(); }
  });
  $('uebersicht').onclick = () => (offen ? zu() : tafel(reiter));
  addEventListener('keydown', (e) => {
    if (!laeuft) return;
    if (e.code === 'Tab') { e.preventDefault(); if (e.repeat) return; if (offen && offen !== 'seite') zu(); else if (!offen && fest <= 0 && !nachts) tafel(reiter); return; }
    if (e.code === 'Escape') { if (offen) zu(); else if (fest <= 0) tafel('menue'); return; }
    if (offen) { const n = +e.key; if (offen === 'hof' && n >= 1 && n <= 5) bauTun(S.BAUTEN[n - 1].id); return; }
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    if (e.code === 'Space') { if (!e.repeat) schlafen(); return; }
    tasten.add(e.code);
    if (e.repeat) return;
    const n = +e.key;
    if (n >= 1 && n <= 4) { if (n === 2 && werk === 1) s.sorte = s.sorte === 'minze' ? 'weizen' : 'minze'; werk = n - 1; hud(); }
    if (e.code === 'KeyE') handeln();
  });
  addEventListener('keyup', (e) => tasten.delete(e.code));
  addEventListener('blur', () => tasten.clear());
  const l = $('bild');
  l.addEventListener('pointerdown', (e) => { ziehen.an = true; ziehen.weg = 0; ziehen.x = e.clientX; ziehen.y = e.clientY; try { l.setPointerCapture(e.pointerId); } catch {} });
  l.addEventListener('pointermove', (e) => {
    if (!ziehen.an || !laeuft) return;
    const dx = e.clientX - ziehen.x, dy = e.clientY - ziehen.y;
    ziehen.x = e.clientX; ziehen.y = e.clientY; ziehen.weg += Math.abs(dx) + Math.abs(dy);
    blick.gier -= dx * 0.0052; blick.neig = Math.min(1.25, Math.max(0.08, blick.neig + dy * 0.004)); blick.ruhe = 2.5;
  });
  l.addEventListener('pointerup', (e) => { if (ziehen.an && ziehen.weg < 6 && e.button === 0) handeln(); ziehen.an = false; });
  l.addEventListener('pointercancel', () => { ziehen.an = false; });
  l.addEventListener('contextmenu', (e) => e.preventDefault());
  l.addEventListener('wheel', (e) => { e.preventDefault(); blick.weit = Math.min(16, Math.max(3.4, blick.weit * (e.deltaY > 0 ? 1.1 : 0.91))); }, { passive: false });
  addEventListener('pagehide', sichern);
  document.addEventListener('visibilitychange', () => { if (document.hidden) sichern(); });
}

function laufen(dt) {
  let u = 0, v = 0;
  if (!offen && fest <= 0 && !nachts) {
    if (tasten.has('KeyW') || tasten.has('ArrowUp')) v += 1;
    if (tasten.has('KeyS') || tasten.has('ArrowDown')) v -= 1;
    if (tasten.has('KeyA') || tasten.has('ArrowLeft')) u += 1;
    if (tasten.has('KeyD') || tasten.has('ArrowRight')) u -= 1;
  }
  const da = u || v, renn = tasten.has('ShiftLeft') || tasten.has('ShiftRight'), t = sperre > 0.12 ? 0 : renn ? 5.6 : 3.5;
  let wx = 0, wz = 0;
  if (da) {
    const l = Math.hypot(u, v), a = Math.sin(blick.gier), c = Math.cos(blick.gier);
    wx = ((v * a + u * c) / l) * t; wz = ((v * c - u * a) / l) * t;
    const q = ((Math.atan2(wx || a * v + c * u, wz || c * v - a * u) - sp.gier + 9.4248) % 6.2832) - 3.1416;
    sp.gier += q * Math.min(1, dt * 11);
    blick.ruhe = (blick.ruhe || 0) - dt;
    if (blick.ruhe <= 0 && !ziehen.an && u) blick.gier += u * dt * 0.55;
  }
  const k = Math.min(1, dt * 11);
  sp.vx += (wx - sp.vx) * k; sp.vz += (wz - sp.vz) * k;
  const nx = sp.x + (sp.vx * dt) / T, ny = sp.y + (sp.vz * dt) / T;
  if (S.frei(s, nx, sp.y, 0.22)) sp.x = nx; else sp.vx = 0;
  if (S.frei(s, sp.x, ny, 0.22)) sp.y = ny; else sp.vz = 0;
  schrittuhr += Math.hypot(sp.vx, sp.vz) * dt;
  if (schrittuhr > 1.5) { schrittuhr = 0; K.spiele('schritt'); }
}

function kamera(dt) {
  ORT.set(X(sp.x), 0, Z(sp.y));
  if (!laeuft) { const w = uhr * 0.03 + 2.6; kam.position.set(X(20) + Math.sin(w) * 21, 7.5, Z(14) + Math.cos(w) * 17); kam.lookAt(X(21), 1, Z(11)); ORT.set(X(20), 0, Z(13)); return; }
  if (fest > 0) { const w = (17 - fest) * 0.16 + 2.4; W.set(X(19.5) + Math.sin(w) * 7.2, 2.6 + Math.sin(fest * 0.3) * 0.5, Z(21.2) + Math.cos(w) * 5.4); if (W.z > Z(23.6)) W.z = Z(23.6); kam.position.lerp(W, 1 - Math.exp(-dt * 2)); kam.lookAt(X(19.5), 1.1, Z(21.5)); ORT.set(X(19.5), 0, Z(21.5)); return; }
  const c = Math.cos(blick.neig), rx = -Math.sin(blick.gier) * c, ry = Math.sin(blick.neig), rz = -Math.cos(blick.gier) * c;
  V.set(ORT.x, 1.35, ORT.z);
  let w = blick.weit;
  for (let d = 0.8; d < blick.weit; d += 0.25) {
    const x = V.x + rx * d, y = V.y + ry * d, q = V.z + rz * d, tx = x / T + 20, ty = q / T + 13;
    if (S.ECKIG.some((e) => e.id !== 'holz' && (e.id !== 'scheune' || s.gebaut.scheune) && y < 4.6 - Math.abs(ty - (e.y0 + e.y1) / 2) * 0.9 && tx > e.x0 - 0.35 && tx < e.x1 + 0.35 && ty > e.y0 - 0.35 && ty < e.y1 + 0.35) || (s.gebaut.brunnen && y < 3.5 && Math.abs(tx - 13.5) < 1.25 && Math.abs(ty - 14.5) < 1.1)) { w = d - 0.3; break; }
  }
  blick.ist = (blick.ist ?? w) + (w - (blick.ist ?? w)) * (w < blick.ist ? 1 : Math.min(1, dt * 4));
  W.set(V.x + rx * blick.ist, V.y + ry * blick.ist, V.z + rz * blick.ist);
  W.y = Math.max(W.y, hoehe(W.x, W.z) + 0.4);
  blick.ziel ||= V.clone();
  kam.position.copy(W);
  kam.lookAt(V);
}

const blasen = new Map();
function blasenSetzen() {
  const da = new Set();
  if (laeuft && fest <= 0 && !offen) for (const k of katzen) {
    const w = S.wunsch(s, k.k), f = S.fuehrt(s, k.k), nah = Math.hypot(k.x - sp.x, k.y - sp.y) < 3.5;
    const o = k.oben();
    V.set(o.x, o.y, o.z).project(kam);
    if (V.z > 1 || Math.abs(V.x) > 1.1 || Math.abs(V.y) > 1.1) continue;
    const x = ((V.x + 1) / 2) * innerWidth, y = ((1 - V.y) / 2) * innerHeight;
    for (const [n, art] of [[k.k.id, f ? 'buch' : w], [`${k.k.id}-n`, nah ? 'name' : null]]) {
      if (!art) continue;
      da.add(n);
      let b = blasen.get(n);
      if (!b) { b = document.createElement('div'); blasen.set(n, b); $('blasen').append(b); }
      if (b.dataset.a !== art) { b.dataset.a = art; if (art === 'name') { b.className = 'name'; b.textContent = k.k.name; } else b.innerHTML = z(art === 'streicheln' ? 'hand' : art, art === 'buch' ? '#9a6b20' : { futter: '#a8622a', minze: '#4a8f3c', weizen: '#b88a1c', streicheln: '#c2486c' }[art]); }
      b.style.transform = art === 'name' ? `translate(${x}px,${y}px)` : '';
      if (art !== 'name') { b.style.left = `${x}px`; b.style.top = `${y - 6 + Math.sin(uhr * 2.4 + k.x) * 3}px`; }
    }
  }
  for (const [n, b] of blasen) if (!da.has(n)) { b.remove(); blasen.delete(n); }
}

function gluehen(dt) {
  const n = himmel.nacht;
  if (n > 0.3 && Math.random() < dt * 9) { const w = Math.random() * 6.28, r = 3 + Math.random() * 13; fx.teilchen(ORT.x + Math.cos(w) * r, 0.4 + Math.random() * 1.4, ORT.z + Math.sin(w) * r, (Math.random() - 0.5) * 0.5, (Math.random() - 0.3) * 0.25, (Math.random() - 0.5) * 0.5, { farbe: '#d8ff7a', art: 1, gr: 0.11, gr2: 0.09, t: 3.4, a: 1.6 }); }
  if (n < 0.2 && Math.random() < dt * 3) { const w = Math.random() * 6.28, r = 2 + Math.random() * 12; fx.teilchen(ORT.x + Math.cos(w) * r, 0.8 + Math.random() * 2, ORT.z + Math.sin(w) * r, 0.3, 0.02, 0.2, { farbe: '#fff3c8', art: 1, gr: 0.05, gr2: 0.05, t: 4, a: 0.5 }); }
  if (hof.glut > 0.4 && Math.random() < dt * 16) fx.teilchen(X(19.5) + (Math.random() - 0.5) * 0.5, 0.7, Z(21.5) + (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.4, 1.4 + Math.random(), (Math.random() - 0.5) * 0.4, { farbe: '#ffb050', art: 1, gr: 0.07, gr2: 0.02, t: 1.6, a: 2 });
  for (const k of s.katzen) if (S.fuehrt(s, k) && Math.random() < dt * 14) { const [x, y] = S.SPUREN[k.id]; fx.teilchen(X(x + 0.5) + (Math.random() - 0.5) * 0.9, 0.05, Z(y + 0.5) + (Math.random() - 0.5) * 0.9, 0, 0.9 + Math.random() * 0.8, 0, { farbe: Math.random() < 0.5 ? '#ffd84a' : '#fff6d0', art: 4, gr: 0.13, gr2: 0.03, t: 1.5, dreh: 3 }); }
}

const SCHATTEN = 34;
let letzte = 0, hinw = '';
function schleife(jetzt) {
  requestAnimationFrame(schleife);
  const echt = Math.min(0.4, (jetzt - letzte) / 1000 || 0.016), dt = Math.min(0.05, echt);
  letzte = jetzt;
  uhr += dt;
  stoffWerte.uZeit.value += dt;
  sperre = Math.max(0, sperre - echt);
  if (laeuft && !offen && !nachts && fest <= 0) { s.zeit = Math.min(ABEND, s.zeit + (echt / TAGLANG) * 0.65); if (tasten.has('KeyE')) handeln(); }
  if (fest > 0) { fest -= echt; if (fest <= 0) { $('festtext').classList.remove('an'); $('hud').hidden = false; for (const k of katzen) k.warte = 5; hud(); } }
  laufen(dt);
  himmel.stunde(s.zeit);
  const abend = s.zeit > 0.8 && s.gebaut.feuer;
  katzen.forEach((k, i) => { if (!offen) k.bild(dt, s, sp, abend || fest > 0 ? PLAETZE[i] : null); });
  figur.wurzel.position.set(X(sp.x), 0, Z(sp.y));
  figur.wurzel.rotation.y = sp.gier;
  const halt = fest > 0 ? null : ['hacke', 'kh_beutel', 'kh_kanne', null][werk];
  figur.bewegen(dt, { vx: sp.vx, vz: sp.vz, gier: sp.gier, boden: true, halt, neig: 0.5, emote: fest > 0 && fest < 15.5 ? 'emote_jubel' : null });
  kamera(dt);
  himmel.folgen(kam, ORT, dt);
  hof.bild(dt, ORT, s.zeit);
  if (kiste.visible) { kiste.userData.t += dt; const t = kiste.userData.t; kiste.position.y = Math.min(0.25, -0.2 + t * 0.7); kiste.rotation.y = t * 0.8; if (t > 1.6 && !offen) kiste.visible = false; }
  gluehen(dt);
  fx.bild(kam, dt, false, ORT);
  const t = laeuft && !offen && fest <= 0 && !nachts ? tat() : null, txt = t ? `${t.tu ? '<kbd>E</kbd> ' : ''}${t.t}` : '';
  if (txt !== hinw) { hinw = txt; $('hinweis').hidden = !txt; $('hinweis').innerHTML = txt; }
  rahmen.visible = !!t?.feld;
  if (t?.feld) rahmen.position.set(X(t.feld[0] + 0.5), 0.13, Z(t.feld[1] + 0.5));
  if (mUhr > 0 && (mUhr -= dt) <= 0) $('meldung').className = '';
  if (laeuft) { sicher += dt; if (sicher > 1) { sicher = 0; hud(); schrittSichern(); } }
  K.umgebung(dt, himmel.nacht);
  blasenSetzen();
  buehne.zeichnen(szene, kam, dt);
}
let sn = 0;
function schrittSichern() { if (++sn >= 8) { sn = 0; sichern(); } }

function losgehts(neu) {
  if (neu) { s = S.neuerStand(); for (const k of katzen) k.weg_(); katzen = []; hof.s = s; hof.alles(); katzenAbgleich(); sichern(); }
  K.start();
  K.lautstaerke(laut());
  laeuft = true;
  $('start').classList.add('weg');
  $('hud').hidden = false;
  document.activeElement?.blur();
  if (neu) melden('Ein alter Hof, eine Katze im Regen.');
  hud();
}

async function anfang() {
  const bal = $('balken').firstElementChild;
  await laden((f) => { bal.style.width = `${f * 80}%`; });
  let roh = null;
  try { roh = localStorage.getItem(S.SCHLUESSEL); } catch {}
  s = S.lesen(roh);
  const alt = !!s;
  s ||= S.neuerStand();
  const erst = einstellungen().neu;
  buehne = new Buehne($('bild'));
  if (erst) setzen({ automatik: true });
  szene = new THREE.Scene();
  kam = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 1200);
  himmel = new Tag(szene, buehne.r);
  himmel.setze('klar');
  himmel.schatten(einstellungen().schatten, SCHATTEN);
  hof = new Hof(szene, himmel, s);
  szene.userData.sonne = himmel.richtung;
  fx = new Effekte(szene);
  figur = new Figur({ outfit: 'hof', schuhe: 'schuh_original', ruecken: null, picke: 'kh_hacke', gleiter: null });
  figur.setzeStufe(0);
  szene.add(figur.wurzel);
  katzenAbgleich();
  kiste = new THREE.Mesh(G.kistchen, hof.festmat);
  kiste.visible = false;
  kiste.castShadow = true;
  const rg = new THREE.RingGeometry(0.98, 1.05, 4, 1, Math.PI / 4).rotateX(-Math.PI / 2);
  rahmen = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: 0.85, depthWrite: false }));
  rahmen.renderOrder = 5;
  szene.add(kiste, rahmen);
  eingaben();
  bal.style.width = '90%';
  await buehne.vorbereiten(szene, kam);
  bal.style.width = '100%';
  requestAnimationFrame(schleife);
  $('balken').hidden = true;
  $('lade').textContent = alt ? `Tag ${s.tag}, ${s.katzen.length} von 6 Katzen sind da.` : 'Lene ist ans Meer gezogen, das Feuer ist aus, die Katzen sind fort. Bring sie heim.';
  const kn = $('knoepfe');
  kn.hidden = false;
  kn.innerHTML = alt ? '<button class="gold" id="weiter">Weiterspielen</button><button id="neu">Neu beginnen</button>' : '<button class="gold" id="weiter">Auf den Hof</button>';
  $('weiter').onclick = () => losgehts(!alt);
  if (alt) $('neu').onclick = (e) => { if (e.target.dataset.sicher) losgehts(true); else { e.target.dataset.sicher = 1; e.target.textContent = 'Wirklich? Der alte Hof geht verloren'; } };
  if (location.search.includes('pruefung')) window.kh = { get s() { return s; }, sp, blick, katzen: () => katzen, hof, himmel, tat, handeln, tafel, zu, schlafen, bauTun, tasten, S, hud, figur, buehne, katzenAbgleich, setz: (o) => Object.assign(s, o), kam };
}
anfang().catch((e) => { console.error(e); $('lade').textContent = 'Der Hof konnte nicht geladen werden. Dein Gerät braucht WebGL 2 und einen aktuellen Browser.'; });
