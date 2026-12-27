import { einstellungen, setzen } from './einstellungen.js';

export const AKTIONEN = [
  ['Bewegung', [['vor', 'Vorwärts bewegen', ['KeyW', 'ArrowUp']], ['links', 'Nach links bewegen', ['KeyA', 'ArrowLeft']], ['zurueck', 'Rückwärts bewegen', ['KeyS', 'ArrowDown']], ['rechts', 'Nach rechts bewegen', ['KeyD', 'ArrowRight']], ['ducken', 'Ducken, im Sprint rutschen', ['ControlLeft', 'KeyC']], ['sprint', 'Sprinten', ['ShiftLeft']], ['autolauf', 'Automatisch rennen', ['Equal', 'NumLock']], ['sprung', 'Springen, Gleiter', ['Space']]]],
  ['Kampf', [['feuer', 'Schießen', ['Maus0']], ['zielen', 'Zielen', ['Maus2']], ['nachladen', 'Nachladen', ['KeyR']], ['nutzen', 'Aufheben und benutzen', ['KeyE']], ['hacke', 'Spitzhacke', ['KeyF']], ['slot1', 'Waffenslot 1', ['Digit1']], ['slot2', 'Waffenslot 2', ['Digit2']], ['slot3', 'Waffenslot 3', ['Digit3']], ['slot4', 'Waffenslot 4', ['Digit4']], ['slot5', 'Waffenslot 5', ['Digit5']], ['fernrohr', 'Zielfernrohr umschalten', ['CapsLock']]]],
  ['Bauen', [['modus', 'Baumodus wechseln', ['KeyQ']], ['wand', 'Wand', ['Maus4', 'KeyZ']], ['boden', 'Boden', ['KeyT', 'KeyX']], ['rampe', 'Treppen', ['CapsLock']], ['dach', 'Dach', ['KeyV']], ['setzen', 'Gebäude platzieren', ['Maus0']], ['reparieren', 'Reparieren', ['KeyH']], ['drehen', 'Gebäude drehen', ['KeyR']], ['material', 'Baumaterial ändern', ['Maus2']], ['bearbeiten', 'Gebäude bearbeiten', ['Maus3', 'KeyG']], ['bestaetigen', 'Änderung bestätigen', ['KeyG']], ['zurueckbau', 'Änderung zurücksetzen', ['Maus2']]]],
  ['Sonstiges', [['emote', 'Emotes', ['KeyB']], ['karte', 'Karte', ['KeyM']], ['inventar', 'Inventar', ['Tab', 'KeyI']], ['ablegen', 'Im Inventar fallen lassen', ['KeyX']], ['funken', 'Im Voicechat sprechen', ['KeyY']]]],
];
const ALLE = Object.fromEntries(AKTIONEN.flatMap(([, l]) => l.map(([id, name, std]) => [id, { name, std }])));

export const belegung = (id) => einstellungen().tasten?.[id] || ALLE[id].std;
export const passt = (id, code) => code === 'T:' + id || belegung(id).includes(code);
export const alleTasten = () => new Set(Object.keys(ALLE).flatMap(belegung));

export function belegen(id, platz, code) {
  const l = [...belegung(id)];
  if (code) { const i = l.indexOf(code); if (i >= 0) l.splice(i, 1); l.splice(platz, platz < l.length ? 1 : 0, code); } else l.splice(platz, 1);
  setzen({ tasten: { ...einstellungen().tasten, [id]: l.slice(0, 2) } });
}
export const tastenZurueck = () => setzen({ tasten: {} });

let plan = null;
navigator.keyboard?.getLayoutMap?.().then((m) => { plan = m; }).catch(() => {});
const NAMEN = { Space: 'Leer', ShiftLeft: 'Shift', ShiftRight: 'Shift R', ControlLeft: 'Strg', ControlRight: 'Strg R', AltLeft: 'Alt', AltRight: 'Alt Gr', CapsLock: 'Caps', Tab: 'Tab', NumLock: 'Num', Enter: 'Enter', Backspace: 'Rück', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Equal: '=', Maus0: 'LMB', Maus1: 'Rad', Maus2: 'RMB', Maus3: 'M4', Maus4: 'M5' };
export function tastenname(code) {
  if (!code) return '';
  if (NAMEN[code]) return NAMEN[code];
  const p = plan?.get(code);
  if (p) return p.toUpperCase();
  return code.replace(/^Key|^Digit/, '').replace(/^Numpad/, 'Num ');
}
export const taste1 = (id) => tastenname(belegung(id)[0]);
