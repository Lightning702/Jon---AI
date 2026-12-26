import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WAREN } from '../gemeinsam/katalog.js';
import { SPIELPASS, STUFENZAHL, waehlbar, imPass, imShop } from '../gemeinsam/spielpass.js';

const SPIEL = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const lesen = (d) => { try { return JSON.parse(fs.readFileSync(d, 'utf8')); } catch { return null; } };
const text = (t, n) => String(t ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

function schreiben(datei, was) {
  const neu = datei + '.neu', f = fs.openSync(neu, 'w');
  fs.writeSync(f, JSON.stringify(was, null, 1) + '\n');
  fs.fsyncSync(f);
  fs.closeSync(f);
  fs.renameSync(neu, datei);
}

export function belohnung(w) {
  if (Number.isInteger(w) && w > 0 && w <= 5000) return w;
  return waehlbar(w) ? w : null;
}

export function passPruefen(p) {
  if (!p || typeof p !== 'object' || !Array.isArray(p.stufen)) return null;
  const da = new Set();
  const stufen = Array.from({ length: STUFENZAHL }, (_, i) => {
    const w = belohnung(p.stufen[i]);
    if (typeof w !== 'string') return w;
    return da.has(w) ? null : (da.add(w), w);
  });
  const preis = Number.isInteger(p.preis) && p.preis >= 0 && p.preis <= 100000 ? p.preis : SPIELPASS.preis;
  return { an: p.an !== false, titel: text(p.titel, 40) || SPIELPASS.titel, preis, saison: text(p.saison, 24) || SPIELPASS.saison, stufen };
}

export function shopPruefen(s) {
  const aus = {};
  if (s && typeof s === 'object') for (const [id, an] of Object.entries(s)) if (waehlbar(id) && typeof an === 'boolean') aus[id] = an;
  return aus;
}

export class Angebot {
  constructor(ordner, spiel = SPIEL) {
    this.datei = path.join(ordner, 'angebot.json');
    this.vorgabedatei = path.join(spiel, 'gemeinsam', 'angebot.json');
    this.fuerAlle = fs.existsSync(path.join(spiel, 'bau.mjs'));
    const v = lesen(this.vorgabedatei);
    this.vorgabe = { shop: shopPruefen(v?.shop), pass: passPruefen(v?.pass) || passPruefen(SPIELPASS) };
    const e = lesen(this.datei);
    this.eigen = { shop: e?.shop ? shopPruefen(e.shop) : null, pass: passPruefen(e?.pass) };
  }

  get shop() { return this.eigen.shop || this.vorgabe.shop; }
  get pass() { return this.eigen.pass || this.vorgabe.pass; }

  verkauft(id) { return imShop(this, id); }

  sichern() { schreiben(this.datei, this.eigen); }

  passKopie() { return (this.eigen.pass ||= structuredClone(this.vorgabe.pass)); }

  aendern(m) {
    switch (m.tu) {
      case 'shop': {
        const ids = (Array.isArray(m.ids) ? m.ids : [m.id]).slice(0, WAREN.length);
        if (!ids.length || !ids.every(waehlbar)) throw new Error('Diesen Artikel gibt es nicht.');
        const frei = ids.filter((id) => imPass(this, id) < 0);
        if (!frei.length) throw new Error('Das liegt im Spielpass. Nimm es dort zuerst heraus.');
        this.eigen.shop ||= { ...this.vorgabe.shop };
        for (const id of frei) this.eigen.shop[id] = !!m.an;
        break;
      }
      case 'stufe': {
        const i = m.i;
        if (!Number.isInteger(i) || i < 0 || i >= STUFENZAHL) throw new Error('Diese Stufe gibt es nicht.');
        const w = m.was === null ? null : belohnung(m.was);
        if (m.was !== null && w === null) throw new Error('Das geht nicht als Belohnung.');
        const p = this.passKopie(), alt = typeof w === 'string' ? p.stufen.indexOf(w) : -1;
        if (alt >= 0) p.stufen[alt] = p.stufen[i];
        p.stufen[i] = w;
        break;
      }
      case 'pass': {
        const p = this.passKopie();
        if (m.an !== undefined) p.an = !!m.an;
        if (m.titel !== undefined) { const t = text(m.titel, 40); if (!t) throw new Error('Der Name darf nicht leer sein.'); p.titel = t; }
        if (m.preis !== undefined) { if (!Number.isInteger(m.preis) || m.preis < 0 || m.preis > 100000) throw new Error('Der Preis muss zwischen 0 und 100.000 liegen.'); p.preis = m.preis; }
        break;
      }
      case 'saison': this.passKopie().saison = 'e' + Date.now().toString(36); break;
      case 'standard': {
        const { saison } = this.pass;
        if (m.was === 'shop') this.eigen.shop = null;
        else if (m.was === 'pass') this.eigen.pass = saison === this.vorgabe.pass.saison ? null : { ...structuredClone(this.vorgabe.pass), saison };
        else throw new Error('Das gibt es nicht.');
        break;
      }
      case 'fueralle':
        if (!this.fuerAlle) throw new Error('Das geht nur, wenn das Spiel aus dem Projektordner läuft.');
        this.vorgabe = { shop: { ...this.shop }, pass: structuredClone(this.pass) };
        schreiben(this.vorgabedatei, this.vorgabe);
        break;
      default: throw new Error('Das gibt es nicht.');
    }
    this.sichern();
  }

  sicht() {
    return { nicht: WAREN.filter((w) => !w.start && !this.verkauft(w.id)).map((w) => w.id), pass: this.pass };
  }
}
