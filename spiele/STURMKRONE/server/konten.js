import { randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import fs from 'node:fs';
import path from 'node:path';
import { WAREN, WARE, STARTAUSRUESTUNG, MODI, tagesangebote, tagesaufgaben, tag, INSEL, inselstand, UNGEWERTET } from '../gemeinsam/katalog.js';
import { EP_AUFGABE, epVon, stufeVon, imPass } from '../gemeinsam/spielpass.js';
import { Angebot } from './angebot.js';

const kdf = promisify(scrypt);
const hash = (t) => createHash('sha256').update(t).digest('hex');
const gleich = (a, b) => { const x = Buffer.from(hash(a)), y = Buffer.from(hash(b)); return timingSafeEqual(x, y); };
const HOECHST = { platz: 100, dauer: 3600, punkte: 12000, ausschaltungen: 200, schaden: 60000, truhen: 200, gebaut: 5000, geerntet: 50000, orte: 60, gefahren: 60000, geheilt: 20000, treffer: 5000, schuesse: 9000, splitter: 60, krone: 900 };
const LEERSTAT = { matches: 0, siege: 0, ausschaltungen: 0, schaden: 0, truhen: 0, gebaut: 0, geerntet: 0, orte: 0, gefahren: 0, geheilt: 0, spielzeit: 0, splitter: 0, top10: 0, meiste: 0, schuesse: 0, treffer: 0 };

export class Speicher {
  constructor(ordner) {
    this.ordner = ordner;
    fs.mkdirSync(ordner, { recursive: true });
    this.stand = path.join(ordner, 'konten.json');
    this.buch = path.join(ordner, 'konten.log');
    this.konten = new Map();
    this.tokens = new Map();
    this.namen = new Map();
    if (fs.existsSync(this.stand)) for (const k of JSON.parse(fs.readFileSync(this.stand, 'utf8'))) this.konten.set(k.id, k);
    if (fs.existsSync(this.buch)) for (const z of fs.readFileSync(this.buch, 'utf8').split('\n')) {
      if (!z) continue;
      try { const k = JSON.parse(z); this.konten.set(k.id, k); } catch { break; }
    }
    for (const k of this.konten.values()) {
      for (const w of WAREN) if (w.start && !k.besitz.includes(w.id)) k.besitz.push(w.id);
      for (const t of k.tokens) this.tokens.set(t, k.id);
      if (k.pass) this.namen.set(k.name.toLowerCase(), k.id);
    }
    this.verdichten();
  }

  verdichten() {
    const neu = this.stand + '.neu', f = fs.openSync(neu, 'w');
    fs.writeSync(f, JSON.stringify([...this.konten.values()]));
    fs.fsyncSync(f);
    fs.closeSync(f);
    fs.renameSync(neu, this.stand);
    fs.writeFileSync(this.buch, '');
    this.zeilen = 0;
  }

  sichern(k) {
    fs.appendFileSync(this.buch, JSON.stringify(k) + '\n');
    if (++this.zeilen > 400) this.verdichten();
  }
}

export class Konten {
  constructor(ordner) {
    this.s = new Speicher(ordner);
    this.angebot = new Angebot(ordner);
    this.codeDatei = path.join(ordner, 'entwickler-code.txt');
    if (!fs.existsSync(this.codeDatei)) fs.writeFileSync(this.codeDatei, randomBytes(9).toString('base64url') + '\n', { mode: 0o600 });
    this.fehl = new Map();
  }

  sperre(wer) {
    const f = this.fehl.get(wer);
    return f && f.n >= 6 && Date.now() < f.bis;
  }

  daneben(wer) {
    const f = this.fehl.get(wer) || { n: 0, bis: 0 };
    if (Date.now() > f.bis) f.n = 0;
    f.n++;
    f.bis = Date.now() + 120000;
    this.fehl.set(wer, f);
  }

  token(k) {
    const t = randomBytes(24).toString('base64url');
    k.tokens = [...k.tokens.slice(-4), hash(t)];
    this.s.tokens.set(hash(t), k.id);
    return t;
  }

  gast() {
    const k = {
      id: randomBytes(8).toString('hex'), name: 'Gast' + (1000 + (randomBytes(2).readUInt16BE() % 9000)), pass: null, tokens: [], entwickler: false, punkte: 0,
      besitz: WAREN.filter((w) => w.start).map((w) => w.id), ausruestung: structuredClone(STARTAUSRUESTUNG), sets: [], stat: { ...LEERSTAT }, aufgaben: { tag: tag(), stand: {}, fertig: [] }, verlauf: [], seit: Date.now(),
    };
    const t = this.token(k);
    this.s.konten.set(k.id, k);
    this.s.sichern(k);
    return { k, token: t };
  }

  mitToken(t) {
    const id = typeof t === 'string' && this.s.tokens.get(hash(t));
    return id ? this.s.konten.get(id) : null;
  }

  merken(k) {
    k.daheim = Date.now();
    this.s.sichern(k);
  }

  zuletztHier(belegt) {
    let b = null;
    for (const k of this.s.konten.values()) if (k.daheim && !k.pass && !belegt.has(k.id) && (!b || k.daheim > b.daheim)) b = k;
    if (!b) return null;
    const token = this.token(b);
    this.s.sichern(b);
    return { k: b, token };
  }

  static name(n) {
    n = String(n || '').trim().replace(/\s+/g, ' ');
    if (!/^[\p{L}\p{N} _.-]{3,16}$/u.test(n)) throw new Error('Der Name braucht 3 bis 16 Buchstaben oder Ziffern.');
    return n;
  }

  freundeMerken(k, s) {
    if (typeof s !== 'string' || s.length > 40000 || s === (k.freunde || '')) return;
    k.freunde = s;
    this.s.sichern(k);
  }

  static fremdname(n) {
    try { return Konten.name(n); } catch { return 'Gast'; }
  }

  static fremdaussehen(a) {
    const aus = structuredClone(STARTAUSRUESTUNG), art = (id) => typeof id === 'string' && Object.hasOwn(WARE, id) && WARE[id].art;
    if (!a || typeof a !== 'object') return aus;
    for (const n of Object.keys(STARTAUSRUESTUNG)) if (n !== 'emotes' && art(a[n]) === n) aus[n] = a[n];
    if (Array.isArray(a.emotes)) aus.emotes = Array.from({ length: 6 }, (_, i) => (art(a.emotes[i]) === 'emote' ? a.emotes[i] : null));
    return aus;
  }

  static fremdergebnis(e) {
    if (!e || typeof e !== 'object' || !Object.hasOwn(MODI, e.modus) || UNGEWERTET.includes(e.modus)) return null;
    const aus = { modus: e.modus };
    for (const [n, bis] of Object.entries(HOECHST)) aus[n] = Math.max(0, Math.min(bis, Math.round(+e[n]) || 0));
    aus.platz ||= 100;
    return aus;
  }

  async registrieren(k, name, pass) {
    if (k.pass) throw new Error('Dieses Konto ist schon gesichert.');
    name = Konten.name(name);
    if (typeof pass !== 'string' || pass.length < 8 || pass.length > 128) throw new Error('Das Passwort braucht mindestens 8 Zeichen.');
    if (this.s.namen.has(name.toLowerCase())) throw new Error('Dieser Name ist schon vergeben.');
    this.s.namen.set(name.toLowerCase(), k.id);
    const salz = randomBytes(16);
    k.pass = salz.toString('hex') + ':' + (await kdf(pass, salz, 32)).toString('hex');
    k.name = name;
    this.s.sichern(k);
  }

  async anmelden(name, pass, wer) {
    if (this.sperre(wer)) throw new Error('Zu viele Versuche. Bitte zwei Minuten warten.');
    const k = this.s.konten.get(this.s.namen.get(String(name || '').trim().toLowerCase()));
    const [salz, soll] = (k?.pass || '00000000000000000000000000000000:' + '00'.repeat(32)).split(':');
    const ist = await kdf(String(pass || '').slice(0, 128), Buffer.from(salz, 'hex'), 32);
    if (!k || !timingSafeEqual(ist, Buffer.from(soll, 'hex'))) { this.daneben(wer); throw new Error('Name oder Passwort stimmt nicht.'); }
    const t = this.token(k);
    this.s.sichern(k);
    return { k, token: t };
  }

  umbenennen(k, name) {
    name = Konten.name(name);
    const n = name.toLowerCase();
    if (this.s.namen.has(n) && this.s.namen.get(n) !== k.id) throw new Error('Dieser Name ist schon vergeben.');
    if (k.pass) { this.s.namen.delete(k.name.toLowerCase()); this.s.namen.set(n, k.id); }
    k.name = name;
    this.s.sichern(k);
  }

  entwickler(k, code, wer) {
    if (this.sperre('e' + wer)) throw new Error('Zu viele Versuche. Bitte zwei Minuten warten.');
    const soll = fs.existsSync(this.codeDatei) ? fs.readFileSync(this.codeDatei, 'utf8').trim() : '';
    if (!soll || !gleich(String(code || '').trim(), soll)) { this.daneben('e' + wer); throw new Error('Der Entwicklercode stimmt nicht.'); }
    k.entwickler = true;
    fs.writeFileSync(this.codeDatei, randomBytes(9).toString('base64url') + '\n', { mode: 0o600 });
    this.s.sichern(k);
  }

  angebote() {
    return tagesangebote(tag(), (w) => this.angebot.verkauft(w.id));
  }

  preis(id) {
    return this.angebote().find((a) => a.id === id)?.preis ?? WARE[id].preis;
  }

  passStand(k) {
    const { saison } = this.angebot.pass;
    if (k.spielpass?.saison !== saison) k.spielpass = { saison, ep: 0, da: false, punkte: [] };
    return k.spielpass;
  }

  belohnen(k) {
    const s = this.passStand(k), neu = [];
    if (!s.da) return neu;
    this.angebot.pass.stufen.slice(0, stufeVon(s.ep)).forEach((w, i) => {
      if (typeof w === 'number') {
        if (!s.punkte.includes(i)) { s.punkte.push(i); k.punkte += w; neu.push({ stufe: i + 1, punkte: w }); }
      } else if (w && !k.besitz.includes(w)) { k.besitz.push(w); neu.push({ stufe: i + 1, id: w }); }
    });
    return neu;
  }

  passKaufen(k) {
    const p = this.angebot.pass, s = this.passStand(k), preis = k.entwickler ? 0 : p.preis;
    if (s.da) throw new Error('Den Spielpass hast du schon.');
    if (!p.an) throw new Error('Gerade wird kein Spielpass verkauft.');
    if (k.punkte < preis) throw new Error(`Dir fehlen ${preis - k.punkte} Punkte.`);
    k.punkte -= preis;
    s.da = true;
    const neu = this.belohnen(k);
    this.s.sichern(k);
    return neu;
  }

  passSammeln(k, ep) {
    const s = this.passStand(k), vorher = stufeVon(s.ep);
    s.ep += ep;
    return { plus: ep, ep: s.ep, vorher, stufe: stufeVon(s.ep), da: s.da, an: this.angebot.pass.an, neu: this.belohnen(k) };
  }

  angebotAendern(k, m) {
    if (!k.entwickler) throw new Error('Nur für das Entwicklerkonto.');
    this.angebot.aendern(m);
  }

  kaufen(k, id) {
    const w = Object.hasOwn(WARE, id) && WARE[id];
    if (!w) throw new Error('Diesen Artikel gibt es nicht.');
    if (k.besitz.includes(id)) throw new Error('Gehört dir schon.');
    if (!k.entwickler && !this.angebot.verkauft(id)) throw new Error(imPass(this.angebot, id) >= 0 ? 'Das gibt es nur im Spielpass.' : 'Das ist gerade nicht im Item-Shop.');
    const p = k.entwickler ? 0 : this.preis(id);
    if (k.punkte < p) throw new Error(`Dir fehlen ${p - k.punkte} Punkte.`);
    k.punkte -= p;
    k.besitz.push(id);
    this.s.sichern(k);
  }

  alles(k) {
    if (!k.entwickler) throw new Error('Nur für das Entwicklerkonto.');
    k.besitz = WAREN.map((w) => w.id);
    this.s.sichern(k);
  }

  pruefen(k, a) {
    const aus = structuredClone(k.ausruestung);
    for (const art of Object.keys(STARTAUSRUESTUNG)) {
      if (art === 'emotes' || a[art] === undefined) continue;
      if (WARE[a[art]]?.art !== art || !k.besitz.includes(a[art])) throw new Error('Dieser Artikel gehört dir nicht.');
      aus[art] = a[art];
    }
    if (Array.isArray(a.emotes)) {
      aus.emotes = [...a.emotes.slice(0, 6), null, null, null, null, null, null].slice(0, 6).map((e) => {
        if (!e) return null;
        if (WARE[e]?.art !== 'emote' || !k.besitz.includes(e)) throw new Error('Dieses Emote gehört dir nicht.');
        return e;
      });
    }
    return aus;
  }

  ausruesten(k, a) {
    k.ausruestung = this.pruefen(k, a || {});
    this.s.sichern(k);
  }

  setSpeichern(k, i, name) {
    if (!(i >= 0 && i < 8)) throw new Error('Diesen Platz gibt es nicht.');
    k.sets[i] = { name: String(name || 'Set ' + (i + 1)).slice(0, 20), a: structuredClone(k.ausruestung) };
    for (let j = 0; j < i; j++) k.sets[j] ||= null;
    this.s.sichern(k);
  }

  setLaden(k, i) {
    if (!k.sets[i]) throw new Error('Dieser Platz ist leer.');
    this.ausruesten(k, k.sets[i].a);
  }

  heute(k) {
    if (k.aufgaben.tag !== tag()) k.aufgaben = { tag: tag(), stand: {}, fertig: [] };
    return k.aufgaben;
  }

  match(k, e) {
    const s = k.stat;
    const lohn = [];
    let pass = null;
    if (!UNGEWERTET.includes(e.modus)) {
      k.punkte += e.punkte;
      s.matches++;
      if (e.platz === 1) s.siege++;
      if (e.platz <= 10 && e.modus !== 'duell') s.top10++;
      s.spielzeit += e.dauer;
      s.meiste = Math.max(s.meiste, e.ausschaltungen);
      for (const f of ['ausschaltungen', 'schaden', 'truhen', 'gebaut', 'geerntet', 'orte', 'gefahren', 'geheilt', 'schuesse', 'treffer']) s[f] = Math.round((s[f] || 0) + e[f]);
      const frei = inselstand(s.splitter);
      s.splitter = (s.splitter || 0) + (e.splitter || 0) + (e.modus.startsWith('krone') && e.platz === 1 ? 5 : 0);
      for (const o of INSEL.slice(frei, inselstand(s.splitter))) { k.punkte += o.lohn; lohn.push({ name: `${o.name} ist frei`, lohn: o.lohn, insel: 1 }); }
      const a = this.heute(k), plus = { ...e, top10: e.platz <= 10 && e.modus !== 'duell' ? 1 : 0 };
      for (const t of tagesaufgaben()) {
        a.stand[t.id] = Math.min(t.ziel, Math.round((a.stand[t.id] || 0) + (plus[t.wert] || 0)));
        if (a.stand[t.id] >= t.ziel && !a.fertig.includes(t.id)) { a.fertig.push(t.id); k.punkte += t.lohn; lohn.push(t); }
      }
      pass = this.passSammeln(k, epVon(e) + lohn.filter((t) => !t.insel).length * EP_AUFGABE);
      k.verlauf = [{ zeit: Date.now(), platz: e.platz, aus: e.ausschaltungen, punkte: e.punkte, modus: e.modus }, ...k.verlauf].slice(0, 15);
    }
    this.s.sichern(k);
    return { lohn, pass };
  }

  sicht(k) {
    if (this.belohnen(k).length) this.s.sichern(k);
    const a = this.heute(k), { nicht, pass } = this.angebot.sicht(), { ep, da } = this.passStand(k);
    return { e: 'konto', nicht, pass: { ...pass, ep, da }, fuerAlle: k.entwickler && this.angebot.fuerAlle, name: k.name, gesichert: !!k.pass, entwickler: k.entwickler, punkte: k.punkte, besitz: k.besitz, ausruestung: k.ausruestung, sets: k.sets, stat: k.stat, verlauf: k.verlauf, angebote: this.angebote(), aufgaben: tagesaufgaben().map((t) => ({ ...t, stand: a.stand[t.id] || 0, fertig: a.fertig.includes(t.id) })), bis: (tag() + 1) * 86400000 - Date.now() };
  }
}
