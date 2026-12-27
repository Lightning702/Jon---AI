import { Netz } from './netz.js';
import { Buehne } from './buehne.js';
import { Spiel } from './spiel.js';
import { Hud } from './ui/hud.js';
import { Menue } from './ui/menue.js';
import { Schauraum } from './ui/schauraum.js';
import { modelleLaden } from './szene/modelle.js';
import { klangStarten, klangRegeln, musik } from './klang.js';
import { einstellungen, stufeWaehlen } from './einstellungen.js';
import { WEB } from './leitung.js';
import { Bund } from './bund.js';
import { Funk } from './funk.js';
import { Freunde } from './freunde.js';
import { Tastenfeld } from './ui/tastenfeld.js';

const $ = (s) => document.querySelector(s), leinwand = $('#welt'), laden = $('#laden');
const e = einstellungen();
let menue, spiel, raum, hud, buehne;

function scheitern(t) { laden.classList.remove('weg'); laden.dataset.grund = 'da'; laden.querySelector('p').textContent = t; }
function anhalten(t, knopf) {
  laden.className = 'zweit';
  laden.innerHTML = `<h1>STURM<em>KRONE</em></h1><p>${t}</p><button class="gross">${knopf}</button>`;
  laden.querySelector('button').onclick = () => location.reload();
}
for (const n of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(n, () => { klangStarten(); klangRegeln({ gesamt: einstellungen().gesamt, effekte: einstellungen().effekte, musik: einstellungen().musik }); if (!spiel?.laeuft) musik(true); }, true);

try {
  buehne = new Buehne(leinwand);
  await modelleLaden((q) => { laden.querySelector('i').style.width = q * 100 + '%'; });
} catch (f) {
  scheitern(!/webgl/i.test(f.message) ? 'Das Spiel konnte nicht ganz geladen werden. Prüfe die Verbindung und lade die Seite neu.'
    : WEB ? 'Die 3D-Grafik startet nicht. Schalte in den Einstellungen deines Browsers die Grafikbeschleunigung ein und starte ihn neu.' : 'Die 3D-Grafik startet nicht. Starte Jon neu oder aktualisiere den Grafiktreiber.');
  throw f;
}
const netz = new Netz(), bund = new Bund(netz), funk = new Funk(netz, bund), freunde = new Freunde(netz, bund);
const wege = { bund, funk, freunde, gruppe: () => menue.gruppe, hinweis: (t, s) => menue.hinweis(t, s), konto: () => menue.k, karte: () => buehne.karte.replace(/^ANGLE \([^,]*, ?|(?: Direct3D.*| \(0x.*)$/g, ''), grafik() { buehne.anwenden(); raum.regeln(); spiel.regeln(); }, regler() { const f = $('#reglerfenster'); f.querySelector('.inhalt').innerHTML = menue.reglerHtml(); f.hidden = false; }, nochmal: false };
raum = new Schauraum(buehne);
hud = new Hud(netz, wege);
spiel = new Spiel(buehne, netz, hud);
spiel.feld = new Tastenfeld(spiel);
menue = new Menue(netz, raum, wege);

const rf = $('#reglerfenster');
rf.addEventListener('click', (x) => { if (x.target.closest('[data-zu]')) rf.hidden = true; else if (x.target.closest('[data-grafik],[data-aktion],[data-tu]')) menue.klick(x); });
rf.addEventListener('input', (x) => menue.wert(x));
netz.auf('konto', () => { if (!spiel.laeuft && menue.w.hidden) menue.zeigen(true); laden.classList.add('weg'); })
  .auf('runde', (m) => { menue.zeigen(false); $('#blende').className = 'an'; musik(false); spiel.vorrat = []; setTimeout(() => { if (!spiel.vorrat) return; spiel.starten(m); spiel.fangen(); buehne.wartet = true; buehne.vorbereiten(spiel.szene, spiel.kamera).catch(() => {}).then(() => { buehne.wartet = false; $('#blende').className = ''; }); }, 60); })
  .auf('warten', (m) => hud.s && hud.warten(m))
  .auf('raus', () => { spiel.beenden(); rf.hidden = true; menue.zeigen(true); musik(true); if (wege.nochmal) { wege.nochmal = false; setTimeout(() => menue.los(), 150); } })
  .auf('getrennt', () => { spiel.beenden(); menue.zeigen(true); menue.hinweis('Verbindung zum Spielserver verloren. Ich verbinde neu …', true); });
addEventListener('veraltet', () => menue.hinweis('Es gibt eine neue Version von STURMKRONE. Lade die Seite neu.', true));
netz.auf('hinaus', () => menue.hinweis('Du bist nicht mehr in der Gruppe.', true)).auf('zweitertab', () => {
  if (spiel.laeuft) spiel.beenden();
  menue.zeigen(false);
  anhalten('Das Spiel läuft schon in einem anderen Tab.', 'Hier weiterspielen');
});
leinwand.addEventListener('webglcontextlost', () => {
  if (spiel.laeuft) spiel.beenden();
  menue.zeigen(false);
  anhalten('Die 3D-Grafik ist ausgefallen. Passiert das öfter, stelle die Grafik in den Einstellungen niedriger.', 'Neu laden');
});
if (WEB) document.documentElement.classList.add('web');
const [, wort, wert] = /^#(g|f)=([A-Za-z0-9-]{6,20})$/.exec(location.hash) || [];
if (wort) {
  history.replaceState(null, '', location.pathname + location.search);
  let da = false;
  netz.auf('freunde', () => { if (!da) { da = true; menue.gerufen(wort, wert); } });
}
netz.verbinden();

let zieht = null;
addEventListener('pointerdown', (x) => { if (x.target === leinwand && !spiel.laeuft) { zieht = [x.clientX, raum.dreh]; raum.zieht = true; } });
addEventListener('pointermove', (x) => { if (zieht) raum.dreh = zieht[1] + (x.clientX - zieht[0]) * 0.009; });
addEventListener('pointerup', () => { zieht = null; raum.zieht = false; });
leinwand.addEventListener('wheel', (x) => { if (!spiel.laeuft) raum.zoom = Math.max(0.42, Math.min(1.5, raum.zoom * (x.deltaY > 0 ? 1.09 : 0.92))); }, { passive: true });

let alt = performance.now(), faellig = 0;
const kanal = new MessageChannel();
function plan() { if (einstellungen().vsync || document.hidden) requestAnimationFrame(bild); else kanal.port2.postMessage(0); }
kanal.port1.onmessage = () => bild(performance.now());
function bild(j) {
  plan();
  const g = spiel.laeuft ? einstellungen().grenze : Math.min(60, einstellungen().grenze || 60);
  if (g && j < faellig - 1) return;
  if (g) faellig = Math.max(j - 1000 / g, faellig) + 1000 / g;
  const dt = Math.min(0.1, (j - alt) / 1000);
  alt = j;
  if (dt <= 0) return;
  if (buehne.knapp) { buehne.knapp = false; stufeWaehlen('niedrig'); wege.grafik(); }
  if (spiel.laeuft) { spiel.schleife(dt); if (spiel.laeuft && !buehne.wartet) buehne.zeichnen(spiel.szene, spiel.kamera, dt); } else if (menue.k) { raum.bild(dt, menue.versatz); buehne.zeichnen(raum.szene, raum.kamera, dt); }
}
plan();
if (new URLSearchParams(location.search).has('pruefung')) window.krone = { spiel, netz, menue, raum, buehne, hud, bund, funk, freunde };
