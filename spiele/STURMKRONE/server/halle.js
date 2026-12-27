import { randomBytes } from 'node:crypto';
import { Runde, TICK } from './runde.js';
import { Konten } from './konten.js';
import { networkInterfaces } from 'node:os';
import { MODI, UNGEWERTET } from '../gemeinsam/katalog.js';

const HOECHSTENS = 5;
const KAMPF = ['e', 'slot', 'nutzen', 'bau', 'aendern', 'reparieren', 'weg', 'tausch', 'emote', 'zuschauen', 'training'];
const BESUCH = ['besuch', 'gruppe', 'spielen', 'verlassen', 'ping', 'rtt', 'stau'];
const GRUPPENCODE = /^[A-Z2-7]{8}$/, KENNUNG = /^[A-Z2-7]{12}$/;

const HEIM = /^(::1|(::ffff:)?127\.)/;
export class Halle {
  constructor(konten, opt = {}) {
    this.konten = konten;
    this.runden = new Set();
    this.leute = new Set();
    this.gruppen = new Map();
    this.nr = 1;
    this.gezaehlt = 0;
    this.warten = opt.warten ?? 20;
    this.wartenPrivat = opt.wartenPrivat ?? 5;
    this.plaetze = opt.plaetze ?? 100;
    this.kleider = opt.kleider ?? 0;
    this.zuletzt = performance.now();
    this.rest = 0;
    this.uhr = setInterval(() => this.takt(), 10);
  }

  schliessen() {
    clearInterval(this.uhr);
    for (const p of this.leute) p.l.schliessen();
  }

  takt() {
    const j = performance.now();
    this.rest = Math.min(0.25, this.rest + (j - this.zuletzt) / 1000);
    this.zuletzt = j;
    while (this.rest >= TICK) {
      this.rest -= TICK;
      for (const r of this.runden) this.rundeTakt(r);
    }
  }

  rundeTakt(r) {
    try {
      r.schrittRunde(TICK);
    } catch (f) {
      console.error('Rundenfehler', f);
      r.fertig = true;
    }
    let menschen = 0;
    for (const t of r.alle) {
      if (!t.senden) continue;
      menschen++;
      t.ping = t.mensch.l.ping;
      if (r.phase === 'lobby') { if (r.takt % 10 === 0) t.senden({ e: 'warten', rest: Math.max(0, r.wartezeit - r.zeit), dabei: r.alle.length, plaetze: r.plaetze }); } else if (!t.mensch.l.stau) t.mensch.l.senden(r.bild(t), false);
    }
    if (!menschen || r.fertig) {
      this.runden.delete(r);
      const g = new Set();
      for (const p of this.leute) if (p.runde === r) { p.runde = null; p.t = null; p.l.senden({ e: 'raus' }); if (p.gruppe) g.add(p.gruppe); }
      for (const x of g) this.gruppeZeigen(x);
    }
  }

  ankunft(l, adresse, besuch = false) {
    const p = { nr: ++this.gezaehlt, kennung: '', l, adresse, besuch, k: null, runde: null, t: null, gruppe: null, zaehler: 0, fenster: Date.now() };
    this.leute.add(p);
    l.empfang = (m) => {
      const j = Date.now();
      if (j - p.fenster > 1000) { p.fenster = j; p.zaehler = 0; }
      if (++p.zaehler > 160) return;
      this.nachricht(p, m).catch((f) => l.senden({ e: 'fehler', text: f instanceof TypeError ? 'Das hat nicht geklappt.' : f.message }));
    };
    return p;
  }

  abschied(p) {
    this.verlassen(p);
    this.gruppeWeg(p);
    this.leute.delete(p);
  }

  zeigen(p) {
    if (p.k && !p.besuch) p.l.senden(this.konten.sicht(p.k));
  }

  besuchen(p, m) {
    if (!p.k) {
      const g = this.gruppen.get(String(m.code || ''));
      if (!g) throw new Error('Diese Gruppe gibt es nicht mehr.');
      if (g.leute.length >= 4) throw new Error('Diese Gruppe ist voll.');
      p.k = { id: 'besuch-' + randomBytes(8).toString('hex') };
      p.gruppe = g;
      g.leute.push(p);
    }
    p.k.name = Konten.fremdname(m.name);
    p.k.ausruestung = Konten.fremdaussehen(m.kosmetik);
    this.kenne(p, m);
    if (p.gruppe) this.gruppeZeigen(p.gruppe);
  }

  kenne(p, m) { if (typeof m.kennung === 'string') p.kennung = KENNUNG.test(m.kennung) ? m.kennung : ''; }

  freunde(p) { p.l.senden({ e: 'freunde', s: p.k.freunde || '' }); }

  belohnen(p, k, e) {
    const { lohn, pass } = this.konten.match(k, e);
    if (!p) return;
    if (lohn.length) p.l.senden({ e: 'aufgaben', l: lohn });
    if (pass) p.l.senden({ e: 'spielpass', ...pass });
    this.zeigen(p);
  }

  async nachricht(p, m) {
    const K = this.konten;
    if (p.besuch) {
      if (!BESUCH.includes(m.a) && !(p.t && KAMPF.includes(m.a))) return;
      if (m.a === 'besuch') return this.besuchen(p, m);
      if (m.a === 'rtt') { p.l.rtt = Math.max(0, Math.min(600, +m.ms || 0)); return; }
      if (m.a === 'stau') { p.l.halt = !!m.an; return; }
    }
    if (m.a === 'hallo') {
      if (p.k) return;
      let k = K.mitToken(m.token);
      const hier = HEIM.test(p.adresse);
      if (!k) { const g = (hier && !m.neu && K.zuletztHier(new Set([...this.leute].map((q) => q.k?.id)))) || K.gast(); k = g.k; p.l.senden({ e: 'token', token: g.token }); }
      p.k = k;
      if (hier) K.merken(k);
      this.zeigen(p);
      return this.freunde(p);
    }
    if (m.a === 'anmelden') {
      if (p.runde) throw new Error('Bitte zuerst das Match verlassen.');
      const g = await K.anmelden(m.name, m.pass, p.adresse);
      this.gruppeWeg(p);
      p.k = g.k;
      p.l.senden({ e: 'token', token: g.token });
      this.zeigen(p);
      return this.freunde(p);
    }
    if (!p.k) throw new Error('Bitte zuerst anmelden.');
    if (p.t && KAMPF.includes(m.a)) { if (p.runde.phase !== 'lobby') p.runde.befehl(p.t, m); return; }
    switch (m.a) {
      case 'registrieren': await K.registrieren(p.k, m.name, m.pass); break;
      case 'name': K.umbenennen(p.k, m.name); break;
      case 'kaufen': K.kaufen(p.k, m.id); p.l.senden({ e: 'gekauft', id: m.id }); break;
      case 'spielpass': p.l.senden({ e: 'passda', neu: K.passKaufen(p.k) }); break;
      case 'angebot':
        K.angebotAendern(p.k, m);
        for (const q of this.leute) if (q !== p) this.zeigen(q);
        break;
      case 'ausruesten': K.ausruesten(p.k, m.was); break;
      case 'setsichern': K.setSpeichern(p.k, m.i | 0, m.name); break;
      case 'setladen': K.setLaden(p.k, m.i | 0); break;
      case 'entwickler': K.entwickler(p.k, m.code, p.adresse); break;
      case 'alles': K.alles(p.k); break;
      case 'spielen': return this.spielen(p, m);
      case 'verlassen': this.verlassen(p); p.l.senden({ e: 'raus' }); break;
      case 'gruppe': return this.gruppe(p, m);
      case 'lan': {
        if (!/^(::1|127\.|::ffff:127\.)/.test(p.adresse || '')) throw new Error('Das geht nur am PC, auf dem das Spiel läuft.');
        const port = await this.lan?.(!!m.an);
        const orte = port ? Object.values(networkInterfaces()).flat().filter((a) => a.family === 'IPv4' && !a.internal).map((a) => a.address).sort((a, b) => (a.startsWith('192.168.') ? 0 : 1) - (b.startsWith('192.168.') ? 0 : 1)) : [];
        return p.l.senden({ e: 'lan', an: !!port, adressen: orte.map((a) => `http://${a}:${port}`) });
      }
      case 'freunde': return K.freundeMerken(p.k, m.s);
      case 'ping': return p.l.senden({ e: 'pong', t: m.t });
      case 'gutschrift': {
        const e = HEIM.test(p.adresse || '') && !p.runde && Konten.fremdergebnis(m.was);
        return e ? this.belohnen(p, p.k, e) : undefined;
      }
      default: return;
    }
    this.zeigen(p);
    if (p.gruppe) this.gruppeZeigen(p.gruppe);
  }

  gruppe(p, m) {
    this.kenne(p, m);
    if (m.tu === 'neu') {
      const eigen = String(m.code || '');
      if (p.besuch) return;
      this.gruppeWeg(p);
      const g = { code: GRUPPENCODE.test(eigen) && !this.gruppen.has(eigen) ? eigen : randomBytes(3).toString('hex').toUpperCase(), leute: [p] };
      this.gruppen.set(g.code, g);
      p.gruppe = g;
    } else if (m.tu === 'raus') {
      const g = p.gruppe, q = g?.leute[m.i | 0];
      if (!g || g.leute[0] !== p || !q || q === p) return;
      this.verlassen(q);
      q.l.senden({ e: 'raus' });
      q.l.senden({ e: 'hinaus' });
      this.gruppeWeg(q);
      if (q.besuch) q.l.schliessen();
      return;
    } else if (m.tu === 'modus') {
      if (!p.gruppe || p.gruppe.leute[0] !== p || !Object.hasOwn(MODI, m.modus) || p.gruppe.modus === m.modus) return;
      p.gruppe.modus = m.modus;
    } else if (m.tu === 'bei') {
      if (p.besuch) return;
      const g = this.gruppen.get(String(m.code || '').trim().toUpperCase());
      if (!g) return p.l.senden({ e: 'gruppefehlt', code: String(m.code || '').slice(0, 12) });
      if (g.leute.length >= 4) throw new Error('Diese Gruppe ist voll.');
      if (g !== p.gruppe) { this.gruppeWeg(p); g.leute.push(p); p.gruppe = g; }
    } else return this.gruppeWeg(p);
    this.gruppeZeigen(p.gruppe);
  }

  gruppeZeigen(g) {
    const leute = g.leute.map((q) => ({ name: q.k.name, outfit: q.k.ausruestung.outfit, fern: q.besuch, kennung: q.kennung, nr: q.nr, im: !!q.runde, id: q.t?.id || 0 }));
    g.leute.forEach((p, i) => p.l.senden({ e: 'gruppe', code: g.code, modus: g.modus, leitung: i === 0, ich: i, leute }));
  }

  gruppeWeg(p) {
    const g = p.gruppe;
    if (!g) return;
    p.gruppe = null;
    g.leute.splice(g.leute.indexOf(p), 1);
    p.l.senden({ e: 'gruppe', code: null, leute: [] });
    if (g.leute.length) this.gruppeZeigen(g); else this.gruppen.delete(g.code);
  }

  spielen(p, m) {
    if (p.runde) throw new Error('Du bist schon in einem Match.');
    const modus = Object.hasOwn(MODI, m.modus) ? m.modus : 'krone';
    if (p.gruppe && p.gruppe.leute[0] !== p) throw new Error('Nur die Gruppenleitung startet das Match.');
    const leute = p.gruppe ? p.gruppe.leute.filter((q) => !q.runde) : [p];
    if (modus === 'duell' && leute.length > 2) throw new Error('Ein Duell geht nur zu zweit.');
    if (leute.length > 1 && modus !== 'uebung' && modus !== 'duell' && MODI[modus][1] < leute.length) throw new Error('Für eure Gruppe bitte einen größeren Teammodus wählen.');
    const privat = !!m.privat || UNGEWERTET.includes(modus) || (modus === 'duell' && leute.length === 2);
    let r = privat ? null : [...this.runden].find((x) => !x.privat && x.modus === modus && x.phase === 'lobby' && x.alle.length + leute.length <= x.plaetze);
    if (!r) {
      if (this.runden.size >= HOECHSTENS) throw new Error('Gerade laufen zu viele Matches. Bitte gleich noch einmal versuchen.');
      const schwere = privat ? Math.max(0, Math.min(3, m.schwere ?? 0)) | 0 : 0;
      r = new Runde({ nr: this.nr++, saat: randomBytes(3).readUIntBE(0, 3), modus, schwere, plaetze: { uebung: 12, duell: 2, training: 4 }[modus] || this.plaetze, wartezeit: modus === 'training' ? Math.min(1, this.wartenPrivat) : privat ? this.wartenPrivat : this.warten, melden: (t, e) => this.ergebnis(t, e) });
      r.privat = privat;
      r.kleider = this.kleider;
      this.runden.add(r);
    }
    if (modus === 'duell' && r.alle.length + leute.length >= 2 && !privat) r.wartezeit = Math.min(r.wartezeit, r.zeit + 3);
    const nr = leute.length > 1 && modus !== 'duell' ? randomBytes(4).toString('hex') : null;
    for (const q of leute) {
      const t = r.beitreten({ name: q.k.name, konto: q.k.id, kosmetik: q.k.ausruestung, senden: (o) => q.l.senden(o), truppnr: nr });
      if (!t) throw new Error('Das Match ist voll.');
      t.mensch = q;
      q.runde = r;
      q.t = t;
      q.l.senden(r.willkommen(t));
    }
    if (p.gruppe) this.gruppeZeigen(p.gruppe);
  }

  ergebnis(t, e) {
    if (t.mensch?.besuch) return t.mensch.l.senden({ e: 'gutschrift', was: e });
    const k = this.konten.s.konten.get(t.konto);
    if (k) this.belohnen(t.mensch, k, e);
  }

  verlassen(p) {
    if (!p.runde) return;
    const { runde, t } = p;
    p.runde = p.t = null;
    runde.verlassen(t);
    if (p.gruppe) this.gruppeZeigen(p.gruppe);
  }
}
