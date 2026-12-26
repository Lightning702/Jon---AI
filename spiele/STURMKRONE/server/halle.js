import { randomBytes } from 'node:crypto';
import { Runde, TICK } from './runde.js';
import { networkInterfaces } from 'node:os';
import { MODI } from '../gemeinsam/katalog.js';

const HOECHSTENS = 5;

const HEIM = /^(::1|(::ffff:)?127\.)/;
export class Halle {
  constructor(konten, opt = {}) {
    this.konten = konten;
    this.runden = new Set();
    this.leute = new Set();
    this.gruppen = new Map();
    this.nr = 1;
    this.warten = opt.warten ?? 20;
    this.wartenPrivat = opt.wartenPrivat ?? 5;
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
      if (r.phase === 'lobby') { if (r.takt % 10 === 0) t.senden({ e: 'warten', rest: Math.max(0, r.wartezeit - r.zeit), dabei: r.alle.length, plaetze: r.plaetze }); } else t.mensch.l.senden(r.bild(t), false);
    }
    if (!menschen || r.fertig) {
      this.runden.delete(r);
      for (const p of this.leute) if (p.runde === r) { p.runde = null; p.t = null; p.l.senden({ e: 'raus' }); }
    }
  }

  ankunft(l, adresse) {
    const p = { l, adresse, k: null, runde: null, t: null, gruppe: null, zaehler: 0, fenster: Date.now() };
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
    if (p.k) p.l.senden(this.konten.sicht(p.k));
  }

  async nachricht(p, m) {
    const K = this.konten;
    if (m.a === 'hallo') {
      if (p.k) return;
      let k = K.mitToken(m.token);
      const hier = HEIM.test(p.adresse);
      if (!k) { const g = (hier && !m.neu && K.zuletztHier(new Set([...this.leute].map((q) => q.k?.id)))) || K.gast(); k = g.k; p.l.senden({ e: 'token', token: g.token }); }
      p.k = k;
      if (hier) K.merken(k);
      return this.zeigen(p);
    }
    if (m.a === 'anmelden') {
      if (p.runde) throw new Error('Bitte zuerst das Match verlassen.');
      const g = await K.anmelden(m.name, m.pass, p.adresse);
      this.gruppeWeg(p);
      p.k = g.k;
      p.l.senden({ e: 'token', token: g.token });
      return this.zeigen(p);
    }
    if (!p.k) throw new Error('Bitte zuerst anmelden.');
    if (p.t && ['e', 'slot', 'nutzen', 'bau', 'aendern', 'reparieren', 'weg', 'tausch', 'emote', 'zuschauen'].includes(m.a)) { if (p.runde.phase !== 'lobby') p.runde.befehl(p.t, m); return; }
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
      case 'ping': return p.l.senden({ e: 'pong', t: m.t });
      default: return;
    }
    this.zeigen(p);
    if (p.gruppe) this.gruppeZeigen(p.gruppe);
  }

  gruppe(p, m) {
    if (m.tu === 'neu') {
      this.gruppeWeg(p);
      const g = { code: randomBytes(3).toString('hex').toUpperCase(), leute: [p] };
      this.gruppen.set(g.code, g);
      p.gruppe = g;
    } else if (m.tu === 'bei') {
      const g = this.gruppen.get(String(m.code || '').trim().toUpperCase());
      if (!g) throw new Error('Diesen Gruppencode gibt es nicht.');
      if (g.leute.length >= 4) throw new Error('Diese Gruppe ist voll.');
      if (g !== p.gruppe) { this.gruppeWeg(p); g.leute.push(p); p.gruppe = g; }
    } else return this.gruppeWeg(p);
    this.gruppeZeigen(p.gruppe);
  }

  gruppeZeigen(g) {
    for (const p of g.leute) p.l.senden({ e: 'gruppe', code: g.code, leitung: g.leute[0] === p, leute: g.leute.map((q) => ({ name: q.k.name, outfit: q.k.ausruestung.outfit })) });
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
    const privat = !!m.privat || modus === 'uebung' || (modus === 'duell' && leute.length === 2);
    let r = privat ? null : [...this.runden].find((x) => !x.privat && x.modus === modus && x.phase === 'lobby' && x.alle.length + leute.length <= x.plaetze);
    if (!r) {
      if (this.runden.size >= HOECHSTENS) throw new Error('Gerade laufen zu viele Matches. Bitte gleich noch einmal versuchen.');
      const schwere = privat ? Math.max(0, Math.min(3, m.schwere ?? 0)) | 0 : 0;
      r = new Runde({ nr: this.nr++, saat: randomBytes(3).readUIntBE(0, 3), modus, schwere, plaetze: modus === 'uebung' ? 12 : modus === 'duell' ? 2 : 100, wartezeit: privat ? this.wartenPrivat : this.warten, melden: (t, e) => this.ergebnis(t, e) });
      r.privat = privat;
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
  }

  ergebnis(t, e) {
    const k = this.konten.s.konten.get(t.konto);
    if (!k) return;
    const { lohn, pass } = this.konten.match(k, e);
    if (!t.mensch) return;
    if (lohn.length) t.senden?.({ e: 'aufgaben', l: lohn });
    if (pass) t.senden?.({ e: 'spielpass', ...pass });
    this.zeigen(t.mensch);
  }

  verlassen(p) {
    if (!p.runde) return;
    const { runde, t } = p;
    p.runde = p.t = null;
    runde.verlassen(t);
  }
}
