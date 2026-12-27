import { ausweisNeu, ausweisLesen, kennungVon, paarort, postort, zu, auf, codeRein } from './geheim.js';
import { boten, botenDa } from './boten.js';
import { onlineGeht } from './bund.js';

const FRISCH = 100000, HOECHSTENS = 60, EINLADUNG = 180000, ALT = 40 * 86400000;
const kurzname = (t) => String(t || '').replace(/[<>&'"]/g, '').trim().slice(0, 16) || 'Gast';
const kleid = (t) => (/^[a-z0-9_]{2,40}$/.test(t || '') ? t : '');

export class Freunde {
  constructor(netz, bund) {
    Object.assign(this, { netz, bund, code: '', liste: [], gefragt: [], fragen: [], nein: [], einladungen: [], orte: new Map(), bereit: false, lage: 'menue' });
    netz.auf('freunde', (m) => { this.laden(m.s).catch(() => {}); })
      .auf('konto', (k) => { const alt = this.k; this.k = k; if (alt && (alt.name !== k.name || alt.ausruestung.outfit !== k.ausruestung.outfit)) this.rund('da'); })
      .auf('runde', () => { this.lage = 'match'; this.rund('da'); })
      .auf('raus', () => { this.lage = 'menue'; this.rund('da'); });
    setInterval(() => this.takt(), 5000);
    addEventListener('pagehide', () => this.rund('weg'));
  }

  get da() { return onlineGeht(); }
  get online() { return this.liste.filter((f) => this.istDa(f)); }
  get neues() { return this.fragen.length + this.einladungen.length; }
  istDa(f) { return Date.now() - (f.gehoert || 0) < FRISCH; }
  zeigen() { this.netz.rufen('freundesstand', {}); }

  async laden(s) {
    if (!this.da) return;
    this.abmelden();
    let j = {};
    try { j = JSON.parse(s) || {}; } catch {}
    const neu = !j.ausweis;
    if (neu) j = { ausweis: await ausweisNeu() };
    this.jwk = j.ausweis;
    this.ausweis = await ausweisLesen(j.ausweis);
    this.code = this.bund.kennung = this.ausweis.code;
    this.aktiv = !!j.aktiv;
    this.liste = (j.liste || []).map((f) => ({ code: f.code, pub: f.pub, name: f.name, outfit: f.outfit }));
    this.gefragt = (j.gefragt || []).filter((f) => Date.now() - f.t < ALT);
    this.fragen = [];
    this.nein = j.nein || [];
    this.bereit = true;
    this.bund.vorstellen();
    if (neu) this.merken();
    if (this.aktiv || this.liste.length || this.gefragt.length) await this.anmelden();
    this.zeigen();
  }

  merken() {
    this.netz.daheim({ a: 'freunde', s: JSON.stringify({ ausweis: this.jwk, aktiv: this.aktiv, liste: this.liste.map(({ code, pub, name, outfit }) => ({ code, pub, name, outfit })), gefragt: this.gefragt, nein: this.nein.slice(-80) }) });
  }

  aktivieren() {
    if (!this.bereit || this.aktiv) return;
    this.aktiv = true;
    this.merken();
    this.anmelden();
  }

  abmelden() {
    this.rund('weg');
    const b = botenDa();
    if (b) { for (const o of this.orte.values()) b.schweigen(o.thema); if (this.post) b.schweigen(this.post.thema + '/+'); }
    this.orte.clear();
    this.post = null;
    this.bereit = false;
  }

  async anmelden() {
    if (this.post || this.meldet) return this.meldet;
    this.meldet = (async () => {
      const mein = this.code, p = await postort(mein);
      if (mein !== this.code) return;
      this.post = p;
      const b = boten();
      b.hoeren(p.thema + '/+', Object.assign((d, t) => this.posteingang(d, t), { leer: (t) => this.zurueckgezogen(t) }));
      await Promise.all(this.liste.map((f) => this.verbinden(f)));
      for (const g of this.gefragt) this.anfrageSenden(g.code);
    })();
    await this.meldet;
    this.meldet = null;
  }

  async verbinden(f) {
    if (this.orte.has(f.code)) return;
    const o = await paarort(this.ausweis, f.pub);
    this.orte.set(f.code, o);
    boten().hoeren(o.thema, async (d) => { const m = await auf(o.schluessel, o.thema, d); if (m && m.von === f.code) this.vomFreund(f, m); });
    this.an(f, 'hallo');
  }

  async an(f, w, mehr = {}) {
    const o = this.orte.get(f.code);
    if (o && this.k) boten().senden(o.thema, await zu(o.schluessel, o.thema, { w, von: this.code, name: this.k.name, outfit: this.k.ausruestung.outfit, lage: this.lage, t: Date.now(), ...mehr }));
  }

  rund(w) { if (this.post) for (const f of this.liste) this.an(f, w).catch(() => {}); }

  takt() {
    const j = Date.now();
    if (this.post && j - (this.gerufen || 0) > 30000) { this.gerufen = j; this.rund('da'); }
    const vor = this.einladungen.length, bild = this.liste.map((f) => +this.istDa(f)).join('');
    this.einladungen = this.einladungen.filter((e) => j - e.t < EINLADUNG);
    if (vor !== this.einladungen.length || bild !== this.bild) { this.bild = bild; this.zeigen(); }
  }

  vomFreund(f, m) {
    const alt = [this.istDa(f), f.lage, f.name, f.outfit].join();
    if (m.w === 'weg') f.gehoert = 0;
    else if (m.w === 'aus') return this.streichen(f.code, true);
    else {
      f.gehoert = Date.now();
      f.lage = m.lage === 'match' ? 'match' : 'menue';
      const name = kurzname(m.name), outfit = kleid(m.outfit);
      if (name !== f.name || outfit !== f.outfit) { f.name = name; f.outfit = outfit; this.merken(); }
      if (m.w === 'hallo') this.an(f, 'da');
      if (m.w === 'komm' && /^[A-Z2-7]{8}$/.test(m.gruppe || '') && Math.abs(Date.now() - m.t) < 3600000) {
        this.einladungen = [...this.einladungen.filter((e) => e.code !== f.code), { code: f.code, gruppe: m.gruppe, t: Date.now() }];
        this.netz.rufen('einladung', { von: f, gruppe: m.gruppe });
        return this.zeigen();
      }
      if (m.w === 'abgelehnt') return this.netz.rufen('absage', { von: f });
    }
    if (alt !== [this.istDa(f), f.lage, f.name, f.outfit].join()) this.zeigen();
  }

  zurueckgezogen(thema) {
    const rest = this.fragen.filter((f) => f.thema !== thema);
    if (rest.length === this.fragen.length) return;
    this.fragen = rest;
    this.zeigen();
  }

  async posteingang(d, thema) {
    const p = this.post, m = p && (await auf(p.schluessel, thema, d));
    if (!m || typeof m.pub !== 'string') return;
    let von;
    try { von = await kennungVon(m.pub); } catch { return; }
    if (von === this.code) return;
    const wer = { code: von, pub: m.pub, name: kurzname(m.name), outfit: kleid(m.outfit) }, kennt = this.liste.some((f) => f.code === von);
    if (m.w === 'ja') {
      if (this.gefragt.some((g) => g.code === von)) { this.gefragt = this.gefragt.filter((g) => g.code !== von); await this.aufnehmen(wer); this.netz.rufen('freundneu', { von: wer }); }
      return boten().leeren(thema);
    }
    if (m.w !== 'frage') return;
    wer.thema = thema;
    if (kennt || this.gefragt.some((g) => g.code === von)) return this.annehmen(wer);
    if (this.nein.includes(von) || this.fragen.some((f) => f.code === von) || this.fragen.length >= 30) return;
    this.fragen.push(wer);
    this.netz.rufen('anfrage', { von: wer });
    this.zeigen();
  }

  async anfrageSenden(code, w = 'frage') {
    const [ziel, mein] = await Promise.all([postort(code), postort(this.code)]), thema = `${ziel.thema}/${mein.thema.slice(-16)}`;
    boten().senden(thema, await zu(ziel.schluessel, thema, { w, pub: this.ausweis.pub, name: this.k.name, outfit: this.k.ausruestung.outfit, t: Date.now() }), true);
  }

  async hinzufuegen(text) {
    const code = codeRein(text);
    if (!this.bereit) throw new Error('Freunde gehen nur in Jon am PC oder unter getjon.info/sturmkrone.');
    if (!/^[A-Z2-7]{12}$/.test(code)) throw new Error('Ein Freundescode hat 12 Zeichen, zum Beispiel ABCD-EFGH-2345.');
    if (code === this.code) throw new Error('Das ist dein eigener Code.');
    if (this.liste.some((f) => f.code === code)) throw new Error('Ihr seid schon befreundet.');
    if (this.liste.length + this.gefragt.length >= HOECHSTENS) throw new Error('Deine Freundesliste ist voll.');
    this.nein = this.nein.filter((c) => c !== code);
    const frage = this.fragen.find((f) => f.code === code);
    if (frage) { await this.annehmen(frage); return true; }
    if (!this.gefragt.some((g) => g.code === code)) this.gefragt.push({ code, t: Date.now() });
    this.aktiv = true;
    this.merken();
    this.zeigen();
    if (this.post) await this.anfrageSenden(code); else await this.anmelden();
    return false;
  }

  zuruecknehmen(code) {
    this.gefragt = this.gefragt.filter((g) => g.code !== code);
    this.merken();
    this.zeigen();
    Promise.all([postort(code), postort(this.code)]).then(([z, m]) => boten().leeren(`${z.thema}/${m.thema.slice(-16)}`));
  }

  async aufnehmen(wer) {
    this.fragen = this.fragen.filter((f) => f.code !== wer.code);
    let f = this.liste.find((x) => x.code === wer.code);
    if (!f) { f = { code: wer.code, pub: wer.pub, name: wer.name, outfit: wer.outfit }; this.liste.push(f); this.merken(); }
    this.zeigen();
    await this.verbinden(f);
  }

  async annehmen(wer) {
    this.gefragt = this.gefragt.filter((g) => g.code !== wer.code);
    await this.aufnehmen(wer);
    await this.anfrageSenden(wer.code, 'ja');
    if (wer.thema) boten().leeren(wer.thema);
  }

  ablehnen(code) {
    const f = this.fragen.find((x) => x.code === code);
    if (!f) return;
    this.fragen = this.fragen.filter((x) => x !== f);
    this.nein.push(code);
    this.merken();
    boten().leeren(f.thema);
    this.zeigen();
  }

  streichen(code, still = false) {
    const f = this.liste.find((x) => x.code === code), o = this.orte.get(code);
    if (!f) return;
    if (!still) this.an(f, 'aus');
    this.liste = this.liste.filter((x) => x !== f);
    this.einladungen = this.einladungen.filter((e) => e.code !== code);
    this.orte.delete(code);
    if (o) boten().schweigen(o.thema);
    this.merken();
    this.zeigen();
  }

  einladen(code, gruppe) { const f = this.liste.find((x) => x.code === code); if (f) this.an(f, 'komm', { gruppe }); }

  einladungWeg(code, absagen) {
    const f = this.liste.find((x) => x.code === code);
    this.einladungen = this.einladungen.filter((e) => e.code !== code);
    if (absagen && f) this.an(f, 'abgelehnt');
    this.zeigen();
  }
}
