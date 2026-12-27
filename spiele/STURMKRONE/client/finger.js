import { einstellungen } from './einstellungen.js';
import { alleTasten } from './tasten.js';
import { WEB } from './leitung.js';

const w = document.documentElement, hoerer = new Set();
const eigenesFenster = () => matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;
let an = matchMedia('(pointer: coarse)').matches, gesperrt = false, angebot = null;

export const finger = () => an;
export const beiWechsel = (f) => hoerer.add(f);

function setze(v) {
  if (v === an) return;
  an = v;
  w.classList.toggle('finger', an);
  for (const f of hoerer) f(an);
}

w.classList.toggle('finger', an);
addEventListener('pointerdown', (e) => setze(e.pointerType !== 'mouse'), true);
addEventListener('pointermove', (e) => { if (an && e.pointerType === 'mouse' && (e.movementX || e.movementY)) setze(false); }, true);
addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });

export async function vollbild() {
  if (!an && !(WEB && einstellungen().fenster === 'voll')) return;
  try {
    if (!document.fullscreenElement && !eigenesFenster()) await w.requestFullscreen?.({ navigationUI: 'hide' });
    if (an) await screen.orientation?.lock?.('landscape');
    else if (navigator.keyboard?.lock) { await navigator.keyboard.lock([...alleTasten()].filter((c) => !c.startsWith('Maus') && c !== 'Escape')); gesperrt = true; }
  } catch {}
}
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) gesperrt = false; });

export const strgGefahr = () => WEB && !an && !(gesperrt && document.fullscreenElement) && !/Mac|iPhone|iPad/.test(navigator.platform || '');

addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); angebot = e; for (const f of hoerer) f(an); });
addEventListener('appinstalled', () => { angebot = null; });
export function alsApp() {
  if (!WEB || eigenesFenster()) return null;
  if (angebot) return 'knopf';
  return an && /iPhone|iPad|iPod/.test(navigator.userAgent) || (an && /Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1) ? 'teilen' : null;
}
export async function appHolen() { const a = angebot; angebot = null; await a?.prompt(); }
