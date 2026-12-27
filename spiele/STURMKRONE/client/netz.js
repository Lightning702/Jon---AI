import { leitung } from './leitung.js';

const FERN = new Set(['e', 'slot', 'nutzen', 'bau', 'aendern', 'reparieren', 'weg', 'tausch', 'emote', 'zuschauen', 'training', 'spielen', 'verlassen', 'gruppe']);
const EIGEN = new Set(['token', 'konto', 'gekauft', 'passda', 'lan', 'aufgaben', 'spielpass', 'zweitertab', 'gruppefehlt', 'freunde', 'fehler']);
const merker = { get: () => { try { return localStorage.getItem('sturmkrone.token'); } catch { return null; } }, set(t) { try { localStorage.setItem('sturmkrone.token', t); } catch {} } };

export class Netz {
  constructor() {
    this.hoerer = new Map();
    this.offen = false;
    this.fern = null;
  }

  auf(e, fn) {
    if (!this.hoerer.has(e)) this.hoerer.set(e, []);
    this.hoerer.get(e).push(fn);
    return this;
  }

  rufen(e, m) {
    for (const f of this.hoerer.get(e) || []) f(m);
  }

  verbinden() {
    const l = (this.heim = leitung(false, {
      auf: () => {
        this.offen = true;
        l.sende(JSON.stringify({ a: 'hallo', token: merker.get() }));
        this.rufen('verbunden');
      },
      text: (t) => {
        const j = JSON.parse(t);
        if (j.e === 'token') merker.set(j.token);
        if (this.fern && !EIGEN.has(j.e)) return;
        this.rufen(j.e, j);
      },
      zu: () => {
        if (this.offen) this.rufen('getrennt');
        this.offen = false;
        setTimeout(() => this.verbinden(), 1500);
      },
    }));
  }

  vonFern(t) {
    if (!this.fern) return;
    let j;
    try { j = /[<>&']|\\["u]/.test(t) ? JSON.parse(t, (_k, w) => (typeof w === 'string' ? w.replace(/[<>&'"]/g, '') : w)) : JSON.parse(t); } catch { return; }
    if (!j || typeof j.e !== 'string') return;
    if (j.e === 'gutschrift') return this.heim.sende(JSON.stringify({ a: 'gutschrift', was: j.was }));
    if (j.e === 'fehler' || !EIGEN.has(j.e)) this.rufen(j.e, j);
  }

  sagen(o) {
    (this.fern && FERN.has(o.a) ? this.fern : this.heim)?.sende(JSON.stringify(o));
  }

  daheim(o) { this.heim?.sende(JSON.stringify(o)); }
}
