import { Netz } from './netz.js';
import { Buehne } from './buehne.js';
import { Spiel } from './spiel.js';
import { Hud } from './ui/hud.js';
import { Menue } from './ui/menue.js';
import { Schauraum } from './ui/schauraum.js';
import { modelleLaden } from './szene/modelle.js';
import { klangStarten, klangRegeln, musik } from './klang.js';
import { einstellungen } from './einstellungen.js';

const $ = (s) => document.querySelector(s), leinwand = $('#welt'), laden = $('#laden');
const e = einstellungen();
let menue, spiel, raum, hud, buehne;

function scheitern(t) { laden.classList.remove('weg'); laden.querySelector('p').textContent = t; }
addEventListener('pointerdown', () => { klangStarten(); klangRegeln({ gesamt: einstellungen().gesamt, effekte: einstellungen().effekte, musik: einstellungen().musik }); if (!spiel?.laeuft) musik(true); }, true);

try {
  buehne = new Buehne(leinwand);
  await modelleLaden((q) => { laden.querySelector('i').style.width = q * 100 + '%'; });
} catch (f) {
  scheitern(/webgl/i.test(f.message) ? 'Dieser Browser kann keine 3D-Grafik anzeigen.' : 'Das Spiel konnte nicht geladen werden. Bitte neu laden.');
  throw f;
}
const netz = new Netz();
const wege = { konto: () => menue.k, karte: () => buehne.karte.replace(/^ANGLE \([^,]*, ?|(?: Direct3D.*| \(0x.*)$/g, ''), grafik() { buehne.anwenden(); raum.regeln(); spiel.regeln(); }, regler() { const f = $('#reglerfenster'); f.querySelector('.inhalt').innerHTML = menue.reglerHtml(); f.hidden = false; }, nochmal: false };
raum = new Schauraum(buehne);
hud = new Hud(netz, wege);
spiel = new Spiel(buehne, netz, hud);
menue = new Menue(netz, raum, wege);

const rf = $('#reglerfenster');
rf.addEventListener('click', (x) => { if (x.target.closest('[data-zu]')) rf.hidden = true; else if (x.target.closest('[data-grafik],[data-aktion],[data-tu]')) menue.klick(x); });
rf.addEventListener('input', (x) => menue.wert(x));
netz.auf('konto', () => { if (!spiel.laeuft && menue.w.hidden) menue.zeigen(true); laden.classList.add('weg'); })
  .auf('runde', (m) => { menue.zeigen(false); $('#blende').className = 'an'; musik(false); setTimeout(() => { spiel.starten(m); spiel.fangen(); buehne.wartet = true; buehne.vorbereiten(spiel.szene, spiel.kamera).catch(() => {}).then(() => { buehne.wartet = false; $('#blende').className = ''; }); }, 60); })
  .auf('warten', (m) => hud.s && hud.warten(m))
  .auf('raus', () => { spiel.beenden(); rf.hidden = true; menue.zeigen(true); musik(true); if (wege.nochmal) { wege.nochmal = false; setTimeout(() => menue.los(), 150); } })
  .auf('getrennt', () => { spiel.beenden(); menue.zeigen(true); menue.hinweis('Verbindung zum Spielserver verloren. Ich verbinde neu …', true); });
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
  if (spiel.laeuft) { spiel.schleife(dt); if (spiel.laeuft && !buehne.wartet) buehne.zeichnen(spiel.szene, spiel.kamera, dt); } else if (menue.k) { raum.bild(dt, menue.versatz); buehne.zeichnen(raum.szene, raum.kamera, dt); }
}
plan();
if (new URLSearchParams(location.search).has('pruefung')) window.krone = { spiel, netz, menue, raum, buehne, hud };
