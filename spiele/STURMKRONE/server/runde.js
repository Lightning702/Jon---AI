import { zufall } from '../gemeinsam/zufall.js';
import { weltBauen, ortBei } from '../gemeinsam/welt.js';
import { Raum } from '../gemeinsam/raum.js';
import { TEILE, STOFFE, BAUFORM, bauwerte } from '../gemeinsam/teile.js';
import { neuerKoerper, schritt, blick, auge, kameraOrt, koerperhoehe, packen, DT, HOEHE, TASTE } from '../gemeinsam/bewegung.js';
import { erlaubt, maskeVon, maskeSetzen } from '../gemeinsam/umbau.js';
import { bauplatz, bauschluessel, darfBauen, bauteil, nachbarn, gestuetzt, heben, platzGueltig } from '../gemeinsam/bauen.js';
import { FAHRZEUGE, neuesFahrzeug, fahren } from '../gemeinsam/fahrzeuge.js';
import { WAFFEN, waffenfaktor, KREUZFELD, kreuzwinkel, HEILUNG, beuteZiehen, STARTAUSRUESTUNG, WARE, WAREN, PUNKTE, MODI, ALLTAG, DUELL, HILFE, WELTART, OHNESTURM, UNGEWERTET } from '../gemeinsam/katalog.js';
import { BotHirn, botname, landeplaetze } from './bots.js';
import { Wege } from './wege.js';
import { Kronenjagd } from './krone.js';
import { Training } from './training.js';

export const PLAETZE = 100;
export const TICK = 1 / 20;
const PHASEN = [
  { warten: 70, ziehen: 45, r: 270, schaden: 1 }, { warten: 50, ziehen: 40, r: 170, schaden: 2 }, { warten: 40, ziehen: 35, r: 100, schaden: 4 },
  { warten: 30, ziehen: 30, r: 55, schaden: 6 }, { warten: 22, ziehen: 28, r: 25, schaden: 8 }, { warten: 16, ziehen: 25, r: 8, schaden: 10 }, { warten: 10, ziehen: 25, r: 0, schaden: 12 },
];
const KREISE = [{ warten: 90, ziehen: 60, r: 300, schaden: 1 }, { warten: 90, ziehen: 60, r: 220, schaden: 2 }, { warten: 90, ziehen: 60, r: 160, schaden: 3 }];
const SICHT = 260;
const STURZ = 18.5;
const BAUTEN = 420;
const r1 = (x) => Math.round(x * 100) / 100;

const brief = (p) => [p.id, p.t, p.x, p.y, p.z, p.d, p.v || 0, p.wer];
export class Runde {
  constructor({ nr = 1, saat = Date.now() % 1e6, modus = 'solo', plaetze = PLAETZE, wartezeit = 12, schwere = 1, melden = () => {} } = {}) {
    Object.assign(this, { nr, saat, modus, plaetze, wartezeit, schwere, melden });
    this.z = zufall(saat * 13 + 5);
    this.hilfe = HILFE[schwere] || HILFE[1];
    this.welt = weltBauen(saat, WELTART[modus] || 'insel');
    this.phasen = modus.startsWith('krone') ? KREISE : PHASEN;
    this.raum = new Raum(this.welt.g);
    this.wege = new Wege(this.raum);
    this.lebend = [];
    this.alle = [];
    this.nachId = new Map();
    this.id = 1;
    this.phase = 'lobby';
    this.zeit = 0;
    this.takt = 0;
    this.plan = new Map();
    this.sperre = new Map();
    this.beute = new Map();
    this.wagen = new Map();
    this.raum.wagen = this.wagen;
    this.raketen = [];
    this.geraeusche = [];
    this.fertig = false;
    this.trupp = MODI[modus]?.[1] || 1;
    for (const t of this.welt.teile) {
      t.id = this.id++;
      t.hp = TEILE[t.t].hp;
      this.raum.hinein(t);
    }
    this.weltId = this.id;
    this.truhen = this.welt.truhen.filter((t) => t.edel || this.z() < 0.86).map((t) => ({ ...t, id: this.id++, auf: false }));
    const ort = (x, y, z) => ortBei(x, y, z, this.welt.orte)?.beute || 0.8;
    for (const f of this.welt.funde) if (this.z() < 0.9) this.legen(beuteZiehen(this.z, false, false, ort(...f)), f[0], f[1], f[2], 0.6);
    for (const m of this.welt.munition) this.legen([{ art: 'mun_' + this.z.aus(['leicht', 'mittel', 'schrot', 'schwer']), menge: 20 }], ...m, 0);
    this.kapseln = this.welt.plaetze.map((p) => ({ ...p, id: this.id++, voll: true }));
    this.sturm = { x: 0, z: 0, r: 460, x2: 0, z2: 0, r2: 460, x1: 0, z1: 0, r1: 460, nr: -1, zieht: false, rest: 0, schaden: 1 };
    const w = this.z() * Math.PI * 2, q = this.z.von(-90, 90);
    this.flug = { x: Math.cos(w) * -600 - Math.sin(w) * q, z: Math.sin(w) * -600 + Math.cos(w) * q, dx: Math.cos(w), dz: Math.sin(w), t: 0, v: 34, dauer: 1200 / 34, y: 190 };
    if (modus.startsWith('krone')) this.krone = new Kronenjagd(this);
    if (modus === 'training') this.training = new Training(this);
  }

  beitreten({ name, konto = null, kosmetik, senden = null, bot = false, truppnr = null, hirn = null }) {
    if (this.phase !== 'lobby' || this.alle.length >= this.plaetze) return null;
    const t = {
      id: this.id++, name, konto, senden, bot, kos: { ...STARTAUSRUESTUNG, ...kosmetik }, k: neuerKoerper(), leben: 100, schild: 0,
      inv: [null, null, null, null, null], slot: 0, mun: { leicht: 0, mittel: 0, schrot: 0, schwer: 0, rakete: 0 }, mat: { holz: 0, stein: 0, metall: 0 },
      warte: 0, laedt: null, heilt: null, rueck: 0, seq: 0, eingaben: [], letzte: { t: 0, gier: 0, neig: 0 }, spur: [], lebt: true, imFlug: true, sitz: null, emote: null,
      truppnr, stat: { ausschaltungen: 0, schaden: 0, truhen: 0, gebaut: 0, geerntet: 0, orte: 0, gefahren: 0, geheilt: 0, treffer: 0, schuesse: 0, punkte: 0, splitter: 0, krone: 0 }, gesehen: new Set(), kennt: new Map(), platz: 0, wasTraf: 0, letzterSchaden: null, hiebe: 0, schiesst: 0,
    };
    if (t.kos.gier === undefined) delete t.kos.gier;
    this.alle.push(t);
    this.lebend.push(t);
    this.nachId.set(t.id, t);
    if (bot) t.hirn = hirn || new BotHirn(this, t, this.schwere);
    return t;
  }

  verlassen(t) {
    if (!t) return;
    t.senden = null;
    if (this.phase === 'lobby') {
      this.alle.splice(this.alle.indexOf(t), 1);
      this.lebend.splice(this.lebend.indexOf(t), 1);
      this.nachId.delete(t.id);
    } else if (t.lebt) this.ausschalten(t, null, 'verlassen');
    else if (this.krone && !t.fertig) { t.wieder = 0; t.platz = this.krone.rang().indexOf(t.team) + 1; this.abrechnen(t); }
  }

  auffuellen() {
    const wenige = (l, n) => { const r = [...l]; while (n && r.length > n) r.splice(this.z.ganz(r.length), 1); return r; }, k = this.kleider;
    const outfits = wenige(WAREN.filter((w) => w.art === 'outfit' && !w.exklusiv).map((w) => w.id), k && Math.ceil(k * 0.6)), alltag = wenige(ALLTAG, k && Math.floor(k * 0.4));
    const aus = (art) => this.z.aus(WAREN.filter((w) => w.art === art && !w.exklusiv)).id;
    while (this.alle.length < this.plaetze) {
      this.beitreten({ name: botname(this.z, this.alle.length), bot: true, kosmetik: { outfit: this.z() < 0.45 ? this.z.aus(alltag) : this.z.aus(outfits), picke: aus('picke'), gleiter: aus('gleiter'), ruecken: aus('ruecken'), fahrzeug: aus('fahrzeug'), landung: aus('landung'), emotes: ['emote_jubel', aus('emote')] } });
    }
  }

  start() {
    if (this.training) return this.training.start();
    this.auffuellen();
    let nr = 1, voll = 0;
    const zugewiesen = new Map();
    for (const t of this.alle) if (t.truppnr) { if (!zugewiesen.has(t.truppnr)) zugewiesen.set(t.truppnr, { nr: nr++, n: 0 }); const g = zugewiesen.get(t.truppnr); t.team = g.nr; g.n++; }
    const offen = [...zugewiesen.values()].filter((g) => g.n < this.trupp);
    for (const t of this.alle) {
      if (t.team) continue;
      const g = offen.find((x) => x.n < this.trupp);
      if (g) { t.team = g.nr; g.n++; continue; }
      if (voll === 0) nr++;
      t.team = nr;
      voll = (voll + 1) % this.trupp;
    }
    if (this.modus === 'duell') return this.duellStart();
    this.phase = 'flug';
    this.zeit = 0;
    this.krone?.start();
    landeplaetze(this);
    if (this.modus === 'schnell') { this.sturm.r = this.sturm.r1 = this.sturm.r2 = 260; this.sturm.nr = 0; }
    this.naechsterKreis();
    for (const t of this.alle) {
      t.k.modus = 'luft';
      t.k.y = this.flug.y;
      if (this.modus === 'schnell' || this.modus === 'uebung') {
        if (this.modus === 'schnell') {
          t.inv[0] = { art: 'sturmgewehr', stufe: 2, mag: 30 };
          t.inv[1] = { art: 'schrotflinte', stufe: 2, mag: 6 };
          t.inv[2] = { art: 'schild_klein', menge: 3 };
          t.mun.mittel = 120; t.mun.schrot = 24; t.schild = 50;
        }
        if (this.modus === 'uebung' && !t.bot) {
          t.inv = [{ art: 'sturmgewehr', stufe: 4, mag: 30 }, { art: 'scharfschuetze', stufe: 4, mag: 1 }, { art: 'schrotflinte', stufe: 4, mag: 6 }, { art: 'raketenwerfer', stufe: 4, mag: 1 }, { art: 'schild_klein', menge: 6 }];
          Object.assign(t.mun, { leicht: 300, mittel: 400, schrot: 80, schwer: 60, rakete: 24 });
        }
        t.mat = this.modus === 'uebung' ? { holz: 500, stein: 500, metall: 500 } : { holz: 200, stein: 100, metall: 50 };
      } else if (t.bot) t.mat.holz = 40 + this.z.ganz(70);
    }
    this.ereignis({ e: 'start', flug: this.flug, lebend: this.lebend.length });
  }

  duellStart() {
    this.flug.t = this.flug.dauer;
    this.phase = 'kampf';
    this.zeit = 0;
    this.duell = { nr: 0, stand: new Map(this.alle.map((t) => [t.id, 0])), pause: 0, vorlauf: 0 };
    this.ereignis({ e: 'start', flug: null, lebend: this.lebend.length });
    this.duellRunde();
  }

  duellRunde() {
    const d = this.duell;
    d.nr++;
    d.pause = 0;
    d.vorlauf = DUELL.vorlauf;
    for (const p of [...this.plan.values()]) this.teilWeg(p, false);
    this.beute.clear();
    this.raketen.length = 0;
    this.lebend = [...this.alle];
    this.alle.forEach((t, i) => {
      const [x, y, z, gier] = this.welt.start[(i + d.nr) % 2];
      t.k = Object.assign(neuerKoerper(x, y + 0.02, z), { gier });
      Object.assign(t, { lebt: true, imFlug: false, leben: 100, schild: 100, slot: 1, laedt: null, heilt: null, emote: null, eingaben: [], spur: [], warte: 0, rueck: 0, letzterSchaden: null, sitz: null });
      t.inv = [{ art: 'sturmgewehr', stufe: 4, mag: 30 }, { art: 'schrotflinte', stufe: 4, mag: 6 }, { art: 'mp', stufe: 3, mag: 30 }, { art: 'schild_klein', menge: 6 }, null];
      t.mun = { leicht: 240, mittel: 240, schrot: 48, schwer: 12, rakete: 2 };
      t.mat = { holz: 500, stein: 500, metall: 500 };
      if (t.bot) t.hirn = new BotHirn(this, t, this.schwere);
      this.ereignis({ e: 'duell', nr: d.nr, gier, p: [x, y, z], ich: d.stand.get(t.id), er: Math.max(0, ...this.alle.filter((q) => q !== t).map((q) => d.stand.get(q.id))), vorlauf: d.vorlauf, ziel: DUELL.siege }, t);
    });
    this.legen([{ art: d.nr % 3 === 0 ? 'raketenwerfer' : 'scharfschuetze', stufe: 4, mag: d.nr % 3 === 0 ? 1 : 3 }], 6, this.welt.start[0][1] + 0.1, 0);
    this.legen([{ art: 'schild_gross', menge: 1 }], -6, this.welt.start[0][1] + 0.1, 0);
  }

  duellSchritt(dt) {
    const d = this.duell;
    if (!d || this.phase === 'ende') return;
    if (d.vorlauf > 0) d.vorlauf -= dt;
    if (d.pause > 0 && (d.pause -= dt) <= 0) {
      const bester = this.alle.find((t) => d.stand.get(t.id) >= DUELL.siege);
      if (bester) this.duellEnde(bester); else this.duellRunde();
    }
  }

  duellEnde(sieger) {
    this.phase = 'ende';
    this.zeit = 0;
    this.sieger = sieger.team;
    for (const t of this.alle) t.platz = t === sieger ? 1 : 2;
    sieger.emote = sieger.kos.sieg;
    this.ereignis({ e: 'sieg', team: sieger.team, namen: [sieger.name], ids: [sieger.id] });
    for (const t of [...this.alle]) if (!t.bot) this.abrechnen(t);
  }

  naechsterKreis() {
    const s = this.sturm;
    s.nr++;
    if (s.nr >= this.phasen.length) { s.rest = 1e9; s.zieht = false; return; }
    const p = this.phasen[s.nr];
    Object.assign(s, { x1: s.x, z1: s.z, r1: s.r, zieht: false, rest: p.warten * this.hilfe.zeit * (this.modus === 'schnell' ? 0.6 : 1), schaden: p.schaden });
    const r = Math.min(p.r, s.r * 0.8), frei = Math.max(0, s.r - r) * 0.8;
    if (this.krone) s.x2 = s.z2 = 0; else for (let i = 0; i < 30; i++) {
      const w = this.z() * Math.PI * 2, d = Math.sqrt(this.z()) * frei;
      s.x2 = s.x + Math.cos(w) * d;
      s.z2 = s.z + Math.sin(w) * d;
      if (this.welt.g.roh(s.x2, s.z2) > 1.5 && Math.hypot(s.x2, s.z2) < 380) break;
    }
    s.r2 = r;
    this.ereignis({ e: 'sturm', nr: s.nr, warten: s.rest });
  }

  sturmSchritt(dt) {
    const s = this.sturm;
    if (OHNESTURM.includes(this.modus) || this.phase !== 'kampf') return;
    s.rest -= dt;
    if (s.zieht) {
      const p = this.phasen[s.nr], q = 1 - Math.max(0, s.rest) / p.ziehen;
      s.x = s.x1 + (s.x2 - s.x1) * q;
      s.z = s.z1 + (s.z2 - s.z1) * q;
      s.r = s.r1 + (s.r2 - s.r1) * q;
      if (s.rest <= 0) this.naechsterKreis();
    } else if (s.rest <= 0 && s.nr < this.phasen.length) {
      s.zieht = true;
      s.rest = this.phasen[s.nr].ziehen;
      this.ereignis({ e: 'sturmzieht', nr: s.nr, dauer: s.rest });
    }
    if (this.takt % 20 === 0) for (const t of [...this.lebend]) {
      if (!t.imFlug && Math.hypot(t.k.x - s.x, t.k.z - s.z) > s.r) this.schaden(t, s.schaden, null, 'sturm', false, true);
    }
  }

  ereignis(e, an = null) {
    for (const t of an ? [an] : this.alle) if (t.senden) t.senden(e);
  }

  nahEreignis(e, x, z, weit = SICHT) {
    for (const t of this.alle) if (t.senden) {
      const p = this.standort(t);
      if (Math.hypot(p.x - x, p.z - z) < weit) t.senden(e);
    }
  }

  standort(t) {
    if (t.lebt) return t.k;
    const b = this.nachId.get(t.schautZu);
    return b ? b.k : t.k;
  }

  laut(x, z, weit, wer) {
    this.geraeusche.push({ x, z, weit, wer, takt: this.takt });
    if (this.geraeusche.length > 120) this.geraeusche.splice(0, 60);
  }

  legen(sachen, x, y, z, weit = 0.9) {
    sachen.forEach((s, i) => {
      const w = (i / sachen.length) * Math.PI * 2 + this.z() * 0.6;
      const o = { x: x + (sachen.length > 1 ? Math.cos(w) * weit : 0), y, z: z + (sachen.length > 1 ? Math.sin(w) * weit : 0) };
      if (sachen.length > 1 && this.raum.quer(x, z, o.x, o.z, y, 0.6, 0.25)) Object.assign(o, { x, z });
      this.raum.schieben(o, 0.2, 0.5, 0.2);
      const b = this.raum.boden(o.x, o.z, y + 0.4, 0.1, 0.4).y;
      const e = { id: this.id++, ...s, x: r1(o.x), y: r1(b < -100 ? y : this.welt.g.hoehe(o.x, o.z) === -1000 ? b : Math.max(b, -0.6)), z: r1(o.z) };
      this.beute.set(e.id, e);
    });
  }

  schrittRunde(dt = TICK) {
    this.takt++;
    this.zeit += dt;
    if (this.phase === 'lobby') {
      if (this.zeit >= this.wartezeit) this.start();
      return;
    }
    if (this.phase === 'ende') {
      if (this.zeit > 25) this.fertig = true;
    }
    if (this.phase === 'flug' || this.flug.t < this.flug.dauer) {
      const f = this.flug;
      f.t += dt;
      f.x += f.dx * f.v * dt;
      f.z += f.dz * f.v * dt;
      for (const t of this.lebend) if (t.imFlug) {
        t.k.x = f.x; t.k.z = f.z; t.k.y = f.y;
        if (f.t >= f.dauer - 1.5) this.abspringen(t);
      }
      if (this.phase === 'flug' && f.t > f.dauer * 0.55) this.phase = 'kampf';
    }
    this.duellSchritt(dt);
    this.krone?.schritt(dt);
    this.training?.schritt(dt);
    this.sturmSchritt(dt);
    this.wege.takt();
    for (const t of [...this.lebend]) this.teilnehmer(t, dt);
    for (const f of this.wagen.values()) this.wagenSchritt(f, dt);
    this.raketenSchritt(dt);
    this.bauSchritt(dt);
    if (this.phase !== 'ende') this.siegPruefen();
  }

  abspringen(t) {
    if (!t.imFlug) return;
    t.imFlug = false;
    t.k.modus = 'luft';
    t.k.vx = this.flug.dx * 20;
    t.k.vz = this.flug.dz * 20;
    t.k.vy = -8;
  }

  teilnehmer(t, dt) {
    if (t.warte > 0) t.warte -= dt;
    if (!t.bot && this.hilfe.regen && t.leben < 100 && this.modus !== 'duell' && this.zeit - (t.wund ?? -9) > 6) t.leben = Math.min(100, t.leben + this.hilfe.regen * dt);
    t.rueck = Math.max(0, t.rueck - dt * 0.09);
    t.schiesst = Math.max(0, t.schiesst - dt);
    if (t.bot) {
      if (t.imFlug) { t.hirn.imFlug(); return; }
      t.hirn.denken(dt);
      const oft = t.hirn.genau ? 2 : 1, d = dt / oft;
      const e = t.hirn.eingabe;
      for (let i = 0; i < oft; i++) this.eingabeWirken(t, e, d);
    } else {
      if (t.imFlug) { for (const e of t.eingaben) { if (e.tun) { if (Number.isInteger(e.tun.n)) t.baunr = e.tun.n; continue; } t.seq = e.s; if (e.t & 16 && this.flug.t > 1) this.abspringen(t); t.letzte = e; } t.eingaben.length = 0; } else {
        t.guthaben = Math.min(0.35, (t.guthaben || 0) + dt * 1.05);
        let n = 0;
        while (t.eingaben.length && (t.eingaben[0].tun || (t.guthaben >= DT * 0.98 && n++ < 8))) {
          const e = t.eingaben.shift();
          if (e.tun) { this.werken(t, e.tun); continue; }
          t.seq = e.s;
          t.letzte = e;
          t.guthaben -= DT;
          this.eingabeWirken(t, e, DT);
          if (!t.lebt) return;
        }
        if (t.eingaben.length > 24) for (const e of t.eingaben.splice(0, t.eingaben.length - 6)) if (e.tun) this.werken(t, e.tun);
        if (!n && this.takt % 2 === 0 && !t.senden) this.eingabeWirken(t, { t: 0, gier: t.k.gier, neig: 0 }, dt);
      }
    }
    if (!t.lebt) return;
    this.werkeln(t, dt);
    t.spur.push([this.zeit, t.k.x, t.k.y, t.k.z, t.k.duck]);
    if (t.spur.length > 22) t.spur.shift();
    if (this.takt % 20 === t.id % 20) this.ortPruefen(t);
  }

  ortPruefen(t) {
    const o = this.modus !== 'duell' && !this.training && t.k.modus === 'fuss' && ortBei(t.k.x, t.k.y, t.k.z);
    if (o && !t.gesehen.has(o.id)) {
      t.gesehen.add(o.id);
      t.stat.orte++;
      this.lohn(t, o.geheim ? PUNKTE.geheim : PUNKTE.ort, o.geheim ? 'Geheimer Ort: ' + o.name : 'Ort entdeckt: ' + o.name);
    }
  }

  lohn(t, p, text) {
    if (this.training) return;
    t.stat.punkte += p;
    this.ereignis({ e: 'punkte', p, text }, t);
  }

  eingabeWirken(t, e, dt) {
    const k = t.k;
    if (t.sitz) {
      const f = this.wagen.get(t.sitz.wagen);
      if (!f) { t.sitz = null; } else {
        k.gier = e.gier;
        k.neig = e.neig;
        if (t.sitz.platz === 0) { f.eingabe = e; f.dt = (f.dt || 0) + dt; }
        if (t.sitz.platz > 0 && e.t & 128) this.feuern(t);
        return;
      }
    }
    if (t.heilt && (e.t & 64 || e.t & 128)) t.heilt = null;
    if (t.emote && e.t & 31) t.emote = null;
    const lief = k.sprint, auf = schritt(k, e, this.raum, dt);
    if (lief && !k.sprint) t.warte = Math.max(t.warte, 0.18);
    if (auf === -1) { this.nahEreignis({ e: 'landung', id: t.id, art: t.kos.landung }, k.x, k.z, 150); } else if (auf > STURZ) this.schaden(t, Math.min(Math.ceil(t.leben) - 1, Math.round((auf - STURZ) * 8)), null, 'sturz');
    if (k.rutsch > 0) this.rempeln(t);
    if (e.t & TASTE.feuer && k.modus === 'fuss') this.feuern(t);
    else t.gedrueckt = false;
    if (e.t & TASTE.nachladen) this.nachladen(t);
  }

  rempeln(t) {
    const k = t.k, v = Math.hypot(k.vx, k.vz);
    if (v < 6) return;
    for (const p of this.lebend) {
      if (p === t || p.imFlug || p.sitz || p.fest || p.k.modus !== 'fuss' || (this.trupp > 1 && p.team === t.team) || (p.gerempelt || 0) > this.zeit) continue;
      const x = p.k.x - k.x, z = p.k.z - k.z;
      if (Math.abs(x) > 1.15 || Math.abs(z) > 1.15 || Math.hypot(x, z) > 1.15 || x * k.vx + z * k.vz < 0 || Math.abs(p.k.y - k.y) > 1.2 || this.raum.quer(k.x, k.z, p.k.x, p.k.z, k.y + 0.2, 1)) continue;
      p.gerempelt = this.zeit + 1;
      Object.assign(p.k, { vx: (k.vx / v) * (v + 1), vz: (k.vz / v) * (v + 1), vy: 5, boden: false, rutsch: 0, klett: 0 });
      this.nahEreignis({ e: 'rempler', id: p.id, p: [r1(p.k.x), r1(p.k.y), r1(p.k.z)] }, p.k.x, p.k.z, 80);
    }
  }

  halt(t) {
    return t.slot > 0 ? t.inv[t.slot - 1] : null;
  }

  nachladen(t) {
    const w = this.halt(t);
    if (!w || !WAFFEN[w.art] || t.laedt) return;
    const a = WAFFEN[w.art];
    if (w.mag >= a.magazin || t.mun[a.mun] <= 0) return;
    t.laedt = { rest: a.laden * (1 - w.stufe * 0.03), dauer: a.laden, w };
    t.heilt = null;
  }

  werkeln(t, dt) {
    if (t.laedt) {
      if (this.halt(t) !== t.laedt.w) t.laedt = null;
      else if ((t.laedt.rest -= dt) <= 0) {
        const a = WAFFEN[t.laedt.w.art], n = Math.min(a.magazin - t.laedt.w.mag, t.mun[a.mun]);
        t.laedt.w.mag += n;
        t.mun[a.mun] -= n;
        t.laedt = null;
      }
    }
    if (t.heilt) {
      const h = this.halt(t);
      if (!h || h !== t.heilt.h) t.heilt = null;
      else if ((t.heilt.rest -= dt) <= 0) {
        const a = HEILUNG[h.art];
        if (a.leben) t.leben = Math.max(t.leben, Math.min(a.bis, t.leben + a.leben));
        if (a.schild) t.schild = Math.max(t.schild, Math.min(a.bis, t.schild + a.schild));
        t.stat.geheilt++;
        if (--h.menge <= 0) t.inv[t.slot - 1] = null;
        t.heilt = null;
      }
    }
  }

  heilbar(t, art) {
    const a = HEILUNG[art];
    return a && ((a.leben && t.leben < a.bis) || (a.schild && t.schild < a.bis));
  }

  feuern(t) {
    if (t.warte > 0 || t.laedt || !t.lebt || this.phase === 'ende') return;
    const w = this.halt(t);
    if (!w) return this.hacken(t);
    if (HEILUNG[w.art]) {
      if (!t.heilt && this.heilbar(t, w.art)) t.heilt = { h: w, rest: HEILUNG[w.art].zeit, dauer: HEILUNG[w.art].zeit };
      return;
    }
    const a = WAFFEN[w.art];
    if (!a.auto && t.gedrueckt && !t.bot) return;
    t.gedrueckt = true;
    if (w.mag <= 0) return this.nachladen(t);
    w.mag--;
    t.warte = a.takt;
    t.schiesst = 0.25;
    t.stat.schuesse++;
    const k = t.k, zielt = k.zielt;
    const lauf = Math.hypot(k.vx, k.vz) / 7;
    const streu = (a.fern && zielt ? a.zielstreu : a.streu * (zielt ? 0.55 : 1)) * (1 + lauf * 0.7 + (k.boden ? 0 : 0.8) - (k.duck ? 0.3 : 0)) + t.rueck * 0.3;
    t.rueck = Math.min(0.09, t.rueck + a.rueck);
    const kam = t.bot ? auge(k) : kameraOrt(k, zielt, this.raum), mitte = blick(k.gier, k.neig), muendung = auge(k);
    muendung[1] -= 0.12;
    const c = Math.cos(k.gier), si = Math.sin(k.gier), sn = Math.sin(k.neig), cn = Math.cos(k.neig);
    const feld = a.kugeln && a.kreuz && !t.bot ? KREUZFELD * Math.tan(kreuzwinkel(a, zielt ? 1 : 0, lauf * 7, k.boden, k.duck)) * 0.9 : 0, reihe = Math.ceil(Math.sqrt(a.kugeln || 1));
    const linie = [], summe = new Map(), ort = (q) => (((q + this.z.von(0.12, 0.88)) / reihe) * 2 - 1) * feld;
    for (let i = 0; i < (a.kugeln || 1); i++) {
      const w1 = this.z() * Math.PI * 2, q = Math.sqrt(this.z()) * streu, x = feld ? ort(i % reihe) : Math.cos(w1) * q, y = feld ? ort((i / reihe) | 0) : Math.sin(w1) * q;
      const tr = this.schuss(t, kam, einheit([mitte[0] - c * x - si * sn * y, mitte[1] + cn * y, mitte[2] + si * x - c * sn * y]), muendung, a.weit * 2);
      if (a.rakete) {
        const d = tr.t > 0.8 ? einheit(tr.p.map((v, n) => v - muendung[n])) : mitte;
        this.raketen.push({ id: this.id++, x: muendung[0] + d[0], y: muendung[1] + d[1], z: muendung[2] + d[2], d, v: 42, rest: 6, wer: t, w });
        continue;
      }
      linie.push([...tr.p.map(r1), tr.wer ? 2 : tr.teil ? 1 : 0]);
      const fall = feld ? Math.max(0.3, Math.min(1, 1.25 - tr.t * 0.05)) : tr.t <= a.weit * 0.5 ? 1 : Math.max(0.35, 1 - (tr.t - a.weit * 0.5) / (a.weit * 1.7));
      if (tr.wer) {
        const s2 = summe.get(tr.wer) || { s: 0, kopf: false, t: tr.t };
        s2.s += a.schaden * waffenfaktor(w.stufe) * fall * (tr.kopf ? a.kopf : 1);
        s2.kopf ||= tr.kopf;
        summe.set(tr.wer, s2);
      } else if (tr.wagen) this.wagenSchaden(tr.wagen, a.schaden * fall, t);
      else if (tr.teil && tr.teil !== 'boden') this.teilSchaden(tr.teil, a.bau * waffenfaktor(w.stufe) * (a.kugeln ? 1 : 1), t);
    }
    for (const [o, s] of summe) { t.stat.treffer++; this.schaden(o, Math.round(s.s), t, w.art, s.kopf, false, s.t); }
    this.laut(k.x, k.z, w.art === 'pistole' || w.art === 'mp' ? 70 : 110, t);
    this.nahEreignis({ e: 'schuss', id: t.id, w: w.art, l: linie }, k.x, k.z, 300);
  }

  schuss(t, kam, r, muendung, weit) {
    const o = auge(t.k), v = Math.max(0, o.reduce((q, x, i) => q + (x - kam[i]) * r[i], 0)), s = kam.map((x, i) => x + r[i] * v);
    const tr = this.treffer(t, s, r, weit), p = s.map((x, i) => x + r[i] * tr.t), d = p.map((x, i) => x - muendung[i]), l = Math.hypot(...d) || 1e-6, n = d.map((x) => x / l);
    const nah = this.treffer(t, muendung, n, Math.min(l, 4));
    return nah.t < Math.min(l - 0.3, 3.99) ? { ...nah, p: muendung.map((x, i) => x + n[i] * nah.t) } : { ...tr, t: l, p };
  }

  treffer(t, o, r, weit) {
    const s = this.raum.strahl(o, r, weit);
    const aus = { t: s.t, teil: s.treffer, wer: null, wagen: null, kopf: false };
    const zurueck = t.senden ? this.zeit - Math.min(0.35, (t.ping || 0) / 1000 + 0.1) : null;
    for (const p of this.lebend) {
      if (p === t || p.imFlug || (p.team === t.team && this.trupp > 1)) continue;
      let x = p.k.x, y = p.k.y, z = p.k.z, d = p.k.duck;
      if (zurueck !== null) for (let i = p.spur.length - 1; i >= 0; i--) if (p.spur[i][0] <= zurueck) { [, x, y, z, d] = p.spur[i]; break; }
      const dx = x - o[0], dz = z - o[2], v = dx * r[0] + (y + 0.9 - o[1]) * r[1] + dz * r[2];
      if (v < -1 || v > aus.t + 2) continue;
      const q = Math.hypot(dx - r[0] * v, y + 0.9 - o[1] - r[1] * v, dz - r[2] * v);
      if (q > 1.5) continue;
      const h = d ? 1.25 : 1.8, gross = t.senden ? this.hilfe.treffer : 1;
      const kk = kugelTreffer(o, r, x, y + h - 0.17, z, 0.17 * Math.min(1.25, gross));
      const kt = saeulenTreffer(o, r, x, y, z, 0.31 * gross, h - 0.32);
      const kopf = kk !== null && (kt === null || kk <= kt + 0.2);
      const tt = kopf ? kk : kt;
      if (tt !== null && tt < aus.t && (!p.sitz || this.wagen.get(p.sitz.wagen)?.offen || this.z() < 0.5)) Object.assign(aus, { t: tt, wer: p, teil: null, wagen: null, kopf });
    }
    for (const f of this.wagen.values()) {
      const a = FAHRZEUGE[f.art], tt = kugelTreffer(o, r, f.x, f.y + a.h * 0.5, f.z, Math.max(a.r, a.h * 0.55));
      if (tt !== null && tt < aus.t && t.sitz?.wagen !== f.id) Object.assign(aus, { t: tt, wagen: f, wer: null, teil: null });
    }
    return aus;
  }

  hacken(t) {
    t.warte = 0.62;
    t.hiebe++;
    const k = t.k, o = auge(k), r = blick(k.gier, k.neig);
    this.laut(k.x, k.z, 22, t);
    const nah = this.lebend.find((p) => p !== t && !p.imFlug && !(this.trupp > 1 && p.team === t.team) && Math.hypot(p.k.x - k.x - r[0] * 1.1, p.k.y - k.y, p.k.z - k.z - r[2] * 1.1) < 1.35);
    if (nah && this.raum.sicht(o, [nah.k.x, nah.k.y + 1.1, nah.k.z])) return this.schaden(nah, 20, t, 'hacke');
    let s = this.raum.strahl(o, r, 3.1);
    if (!s.treffer || s.treffer === 'boden') s = this.raum.strahl([k.x, k.y + 0.7, k.z], [Math.sin(k.gier), 0, Math.cos(k.gier)], 2.4);
    if (s.treffer && s.treffer !== 'boden') {
      const teil = s.treffer, a = TEILE[teil.t], punkt = t.hiebe % 4 === 0;
      const hart = 50 * (punkt ? 2 : 1);
      if (a.hp < 90000) {
        if (!a.bau) {
          const n = Math.max(3, Math.round(Math.min(a.hp / 40, 9) + (punkt ? 4 : 0)));
          const vor = t.mat[a.stoff];
          t.mat[a.stoff] = Math.min(999, vor + n);
          t.stat.geerntet += t.mat[a.stoff] - vor;
          this.ereignis({ e: 'ernte', s: a.stoff, n, punkt }, t);
        }
        this.nahEreignis({ e: 'hieb', id: t.id, p: [r1(o[0] + r[0] * s.t), r1(o[1] + r[1] * s.t), r1(o[2] + r[2] * s.t)], s: a.stoff }, k.x, k.z, 60);
        this.teilSchaden(teil, hart, t);
      }
      return;
    }
    const f = [...this.wagen.values()].find((w) => Math.hypot(w.x - k.x - r[0], w.z - k.z - r[2]) < FAHRZEUGE[w.art].r + 1);
    if (f) this.wagenSchaden(f, 50, t);
  }

  teilSchaden(teil, n, wer) {
    const e = this.raum.teile.get(teil.id);
    if (!e || ((this.modus === 'duell' || this.training) && !teil.form)) return;
    teil.hp -= n;
    if (teil.hp <= 0) this.teilWeg(teil);
    else {
      teil.gesehen = this.takt;
      this.nahEreignis({ e: 'teilhp', id: teil.id, hp: Math.ceil(teil.hp) }, teil.x, teil.z, 80);
    }
  }

  teilWeg(teil, kette = true) {
    if (!this.raum.hinaus(teil.id)) return;
    this.weg ||= [];
    if (teil.id < this.weltId) this.weg.push(teil.id);
    this.ereignis({ e: 'weg', id: teil.id, p: [teil.x, teil.y, teil.z], t: teil.t });
    if (!teil.form) return;
    const s = bauschluessel(teil.form, teil);
    this.plan.delete(s);
    if (kette) { this.sperre.set(s, this.zeit + 0.15); this.haltPruefen(teil); }
  }

  haltPruefen(teil) {
    const offen = nachbarn(teil, teil.form).map((n) => this.plan.get(n)).filter(Boolean);
    const geprueft = new Set();
    for (const start of offen) {
      if (geprueft.has(start.id) || !this.raum.teile.has(start.id)) continue;
      const gruppe = new Map([[start.id, start]]), l = [start];
      let fest = false;
      while (l.length && gruppe.size < 500) {
        const p = l.pop();
        geprueft.add(p.id);
        if (gestuetzt(p, p.form, this.raum, LEER)) { fest = true; break; }
        for (const n of nachbarn(p, p.form)) {
          const q = this.plan.get(n);
          if (q && !gruppe.has(q.id)) { gruppe.set(q.id, q); l.push(q); }
        }
      }
      if (!fest) for (const p of gruppe.values()) this.teilWeg(p, false);
    }
  }

  werken(t, m) {
    if (Number.isInteger(m.n)) t.baunr = m.n;
    if (m.a === 'bau') this.bauen(t, m.f, m.s, m.d | 0, platzGueltig(t.k, m.f, m.p, m.h));
    else this.aendern(t, this.plan.get(String(m.k))?.id ?? m.id, m.v, m.d);
  }

  bauen(t, form, stoff, dreh, ort = null) {
    if (!t.lebt || t.sitz || t.k.modus !== 'fuss' || !STOFFE.includes(stoff) || this.phase === 'ende') return false;
    if (!BAUFORM.includes(form)) return false;
    const a = bauwerte(form, stoff), ab = Math.max(t.bauwarte || 0, this.zeit - 0.3);
    if (t.mat[stoff] < a.kosten || ab > this.zeit) return false;
    const p = ort || bauplatz(t.k, form, dreh | 0, this.raum, this.plan);
    if ((this.sperre.get(bauschluessel(form, p)) || 0) > this.zeit || !darfBauen(p, form, this.raum, this.plan)) return false;
    t.mat[stoff] -= a.kosten;
    t.bauwarte = ab + 0.05;
    t.stat.gebaut++;
    t.emote = null;
    const teil = { id: this.id++, t: bauteil(form, stoff), x: p.x, y: p.y, z: p.z, d: p.d, hp: a.start, max: a.hp, wuchs: (a.hp - a.start) / a.zeit, form, stoff, wer: t.team, bot: t.bot, seit: this.zeit };
    this.raum.hinein(teil);
    this.plan.set(bauschluessel(form, p), teil);
    const hub = p.hoch && this.plan.has(bauschluessel(form, { ...p, y: p.y - 3 })) ? 2 : 1;
    if (hub > 1) t.bauwarte = this.zeit + 0.3;
    this.ereignis({ e: 'teil', t: brief(teil), wer: t.id, h: hub, n: t.baunr });
    this.anheben(teil, t, hub);
    return teil;
  }

  anheben(teil, wer = null, hub = 1) {
    if (teil.form !== 'rampe' && teil.form !== 'dach') return;
    for (const t of this.lebend) if (!t.imFlug && !t.sitz && t.k.modus === 'fuss') heben(t.k, teil, this.raum, t === wer ? hub : 0);
  }

  aendern(t, id, v, d) {
    const teil = this.raum.teile.get(id)?.t;
    if (!t.lebt || t.sitz || t.k.modus !== 'fuss' || this.phase === 'ende') return false;
    if (!teil?.form || teil.wer !== t.team || Math.hypot(teil.x - t.k.x, teil.z - t.k.z) > 7 || Math.abs(teil.y - t.k.y) > 6) return false;
    if (!erlaubt(teil.form, v)) return false;
    const neu = teil.form === 'rampe' && [0, 1, 2, 3].includes(d) ? d : teil.d;
    if (v === maskeVon(teil) && neu === teil.d) return false;
    this.raum.hinaus(id);
    teil.d = neu;
    maskeSetzen(teil, v);
    this.raum.hinein(teil);
    this.anheben(teil);
    t.stat.umgebaut = (t.stat.umgebaut || 0) + 1;
    this.ereignis({ e: 'aendern', t: brief(teil), wer: t.id, n: t.baunr });
    return true;
  }

  reparieren(t, id) {
    const teil = this.raum.teile.get(id)?.t;
    if (!teil || !teil.form || Math.hypot(teil.x - t.k.x, teil.z - t.k.z) > 6 || teil.hp >= teil.max) return false;
    const k = Math.max(1, Math.ceil(8 * (1 - teil.hp / teil.max)));
    if (t.mat[teil.stoff] < k) return false;
    t.mat[teil.stoff] -= k;
    teil.wuchs = teil.max / 4;
    return true;
  }

  bauSchritt(dt) {
    if (this.takt % 4) return;
    if (this.sperre.size > 60) for (const [s, z] of this.sperre) if (z < this.zeit) this.sperre.delete(s);
    for (const p of this.plan.values()) if (p.wuchs && p.hp < p.max) {
      p.hp = Math.min(p.max, p.hp + p.wuchs * dt * 4);
      if (p.hp >= p.max) p.wuchs = 0;
    }
    if (this.plan.size > BAUTEN) this.altbauWeg();
  }

  altbauWeg() {
    const hier = this.alle.filter((t) => t.senden).map((t) => this.standort(t));
    let n = 5, q = 250;
    for (const p of this.plan.values()) {
      if (!n || !q--) return;
      if (!p.bot || this.zeit - p.seit < 30 || hier.some((k) => Math.hypot(k.x - p.x, k.z - p.z) < 55)) continue;
      this.teilWeg(p);
      n--;
    }
  }

  raketenSchritt(dt) {
    for (let i = this.raketen.length - 1; i >= 0; i--) {
      const r = this.raketen[i], w = r.v * dt;
      const tr = this.treffer(r.wer, [r.x, r.y, r.z], r.d, w);
      r.rest -= dt;
      if (tr.t < w || r.rest <= 0) {
        this.raketen.splice(i, 1);
        this.knall(r.x + r.d[0] * tr.t, r.y + r.d[1] * tr.t, r.z + r.d[2] * tr.t, 4.5, WAFFEN.raketenwerfer.schaden * waffenfaktor(r.w.stufe), 330, r.wer);
      } else { r.x += r.d[0] * w; r.y += r.d[1] * w; r.z += r.d[2] * w; }
    }
  }

  knall(x, y, z, weit, schaden, bau, wer) {
    this.nahEreignis({ e: 'knall', p: [r1(x), r1(y), r1(z)], r: weit }, x, z, 320);
    this.laut(x, z, 130, wer);
    for (const t of [...this.lebend]) {
      if (t.imFlug || (wer && t !== wer && this.trupp > 1 && t.team === wer.team)) continue;
      const d = Math.hypot(t.k.x - x, t.k.y + 0.9 - y, t.k.z - z);
      if (d < weit && (d < 1.5 || this.raum.sicht([x, y + 0.3, z], [t.k.x, t.k.y + 1, t.k.z]))) this.schaden(t, Math.round(schaden * (1 - (d / weit) * 0.6)), wer, 'raketenwerfer');
    }
    const teile = new Set(this.raum.nahe(x - weit * 0.7, z - weit * 0.7, x + weit * 0.7, z + weit * 0.7).filter((f) => f.y1 > y - weit * 0.7 && f.y0 < y + weit * 0.7).map((f) => f.teil));
    for (const t of teile) this.teilSchaden(t, bau, wer);
    for (const f of [...this.wagen.values()]) if (Math.hypot(f.x - x, f.y - y, f.z - z) < weit) this.wagenSchaden(f, schaden * 2.5, wer);
  }

  schaden(t, n, von, art, kopf = false, direkt = false, weit = 0) {
    if (!t.lebt || n <= 0 || this.phase === 'ende') return;
    if (this.duell && (this.duell.vorlauf > 0 || this.duell.pause > 0)) return;
    if (!t.bot) {
      if (von?.bot) n = Math.max(1, Math.round(n * this.hilfe.schaden));
      else if (art === 'sturm') n = Math.max(1, Math.round(n * this.hilfe.sturm));
      t.wund = this.zeit;
    }
    if (UNGEWERTET.includes(this.modus) && !t.bot) n = Math.min(n, t.leben + (direkt || art === 'sturz' ? 0 : t.schild) - 1);
    let rest = n;
    const vorher = t.schild;
    if (!direkt && art !== 'sturz') { const s = Math.min(t.schild, rest); t.schild -= s; rest -= s; }
    t.leben -= rest;
    t.heilt = null;
    t.emote = null;
    if (von && von !== t) { t.letzterSchaden = { von, zeit: this.zeit }; von.stat.schaden += n; t.wasTraf = this.takt; }
    if (t.bot) t.hirn.getroffen(von);
    if (von?.senden) this.ereignis({ e: 'traf', id: t.id, n, kopf, schild: vorher > 0, p: [r1(t.k.x), r1(t.k.y + koerperhoehe(t.k)), r1(t.k.z)], tot: t.leben <= 0 }, von);
    if (t.senden) this.ereignis({ e: 'getroffen', n, art, von: von ? [r1(von.k.x), r1(von.k.z)] : null }, t);
    if (t.leben <= 0) this.ausschalten(t, von && von !== t ? von : t.letzterSchaden && this.zeit - t.letzterSchaden.zeit < 12 ? t.letzterSchaden.von : null, art, kopf, weit);
  }

  ausschalten(t, von, art, kopf, weit = 0) {
    if (art !== 'verlassen' && this.phase === 'kampf' && !UNGEWERTET.includes(this.modus) && !this.duell && !this.krone && t.lebt && this.lebend.every((p) => p.team === t.team)) { t.leben = Math.max(1, t.leben); return; }
    if (!t.lebt) return;
    t.lebt = false;
    t.leben = 0;
    if (t.sitz) this.aussteigen(t);
    this.lebend.splice(this.lebend.indexOf(t), 1);
    const teams = new Set(this.lebend.map((p) => p.team));
    t.platz = teams.has(t.team) ? 0 : teams.size + 1;
    if (this.duell && art === 'verlassen') { const o = this.alle.find((p) => p !== t); if (!t.bot) this.abrechnen(t); if (o && this.phase !== 'ende') { if (!o.lebt) { o.lebt = true; o.leben = 1; this.lebend.push(o); } this.duellEnde(o); } return; }
    const sachen = t.inv.filter(Boolean).map((s) => ({ ...s }));
    for (const [m, n] of Object.entries(t.mun)) if (n > 0) sachen.push({ art: 'mun_' + m, menge: n });
    for (const [m, n] of Object.entries(t.mat)) if (n > 0) sachen.push({ art: 'mat_' + m, menge: Math.min(n, 200) });
    if (this.phase !== 'ende' && !t.imFlug && !this.duell && !this.training) this.legen(this.krone ? sachen.map((s) => ({ ...s, bis: this.zeit + 75 })) : sachen, t.k.x, t.k.y + 0.1, t.k.z, 1.1);
    if (von) {
      von.stat.ausschaltungen++;
      this.lohn(von, PUNKTE.ausschaltung, `${t.name} ausgeschaltet`);
      if (weit > 100) this.lohn(von, PUNKTE.weitschuss, `Weitschuss ${Math.round(weit)} m`);
      if (von.bot) von.hirn.sieg(t);
    }
    t.schautZu = von?.lebt ? von.id : this.lebend[0]?.id;
    this.ereignis({ e: 'aus', id: t.id, name: t.name, von: von?.id || 0, vonname: von?.name || '', art, kopf: !!kopf, lebend: this.lebend.length, p: [r1(t.k.x), r1(t.k.y), r1(t.k.z)] });
    if (this.duell) {
      const o = von || this.alle.find((p) => p !== t), d = this.duell;
      if (d.pause > 0) return;
      d.stand.set(o.id, d.stand.get(o.id) + 1);
      d.pause = DUELL.pause;
      for (const p of this.alle) this.ereignis({ e: 'duellpunkt', ich: d.stand.get(p.id), er: Math.max(0, ...this.alle.filter((q) => q !== p).map((q) => d.stand.get(q.id))), gewonnen: o === p }, p);
      return;
    }
    if (this.krone) {
      this.krone.aus(t);
      if (art !== 'verlassen') return;
      t.platz = this.krone.rang().indexOf(t.team) + 1;
    }
    if (!t.bot) this.abrechnen(t);
  }

  abrechnen(t) {
    if (t.fertig) return;
    const teams = new Set(this.lebend.map((p) => p.team));
    if (!this.krone && this.trupp > 1 && teams.has(t.team) && this.phase !== 'ende') return;
    t.fertig = true;
    t.platz ||= teams.has(t.team) ? 1 : teams.size + 1;
    if (UNGEWERTET.includes(this.modus)) t.stat.punkte = 0;
    else if (this.duell) { if (t.platz === 1) this.lohn(t, PUNKTE.duell, 'Duell gewonnen'); }
    else {
      const teile = [[PUNKTE.beendet, 'Match beendet']];
      if (t.platz === 1) teile.push([PUNKTE.sieg, 'Sturmkrone gewonnen']);
      else if (t.platz <= 3) teile.push([PUNKTE.top3, this.krone ? 'Unter den besten 3' : 'Unter den letzten 3']);
      else if (t.platz <= 10) teile.push([PUNKTE.top10, this.krone ? 'Unter den besten 10' : 'Unter den letzten 10']);
      else if (t.platz <= 25) teile.push([PUNKTE.top25, this.krone ? 'Unter den besten 25' : 'Unter den letzten 25']);
      for (const [p, s] of teile) this.lohn(t, p, s);
    }
    this.melden(t, { platz: t.platz, dauer: Math.round(this.zeit), modus: this.modus, ...t.stat });
    this.ereignis({ e: 'ergebnis', platz: t.platz, stat: t.stat }, t);
    if (!this.krone && this.trupp > 1) for (const p of this.alle) if (p.team === t.team && !p.bot) this.abrechnen(p);
  }

  siegPruefen() {
    if (this.phase === 'lobby' || this.duell || this.krone || this.training) return;
    const teams = new Set(this.lebend.map((p) => p.team));
    if (teams.size > 1 || (this.modus === 'uebung' && teams.size === 1 && this.plaetze === 1)) return;
    this.phase = 'ende';
    this.zeit = 0;
    this.sieger = [...teams][0] ?? 0;
    for (const t of this.lebend) { t.platz = 1; t.emote = t.kos.sieg; if (t.sitz) this.aussteigen(t); }
    this.ereignis({ e: 'sieg', team: this.sieger, namen: this.lebend.map((p) => p.name), ids: this.lebend.map((p) => p.id) });
    for (const t of [...this.alle]) if (!t.bot) this.abrechnen(t);
  }

  nimmt(t, b) {
    if (b.art.startsWith('mun_')) { t.mun[b.art.slice(4)] += b.menge; return true; }
    if (b.art.startsWith('mat_')) { const m = b.art.slice(4); if (t.mat[m] >= 999) return true; t.mat[m] = Math.min(999, t.mat[m] + b.menge); return true; }
    if (HEILUNG[b.art]) {
      const s = t.inv.find((x) => x && x.art === b.art && x.menge < HEILUNG[b.art].stapel);
      if (s) {
        const n = Math.min(b.menge, HEILUNG[b.art].stapel - s.menge);
        s.menge += n;
        b.menge -= n;
        if (b.menge <= 0) return true;
      }
    }
    const sache = WAFFEN[b.art] ? { art: b.art, stufe: b.stufe, mag: b.mag } : { art: b.art, menge: b.menge };
    let i = t.inv.indexOf(null);
    if (i < 0) {
      i = (t.slot || t.letzterSlot || 1) - 1;
      this.legen([t.inv[i]], t.k.x + Math.sin(t.k.gier), t.k.y + 0.2, t.k.z + Math.cos(t.k.gier));
    } else if (t.slot === 0 && WAFFEN[b.art] && !t.inv.some((x) => x && WAFFEN[x.art])) t.slot = i + 1;
    t.inv[i] = sache;
    t.laedt = t.heilt = null;
    return true;
  }

  nehmen(t, id) {
    const b = this.beute.get(id);
    if (!b || !t.lebt || t.sitz || Math.hypot(b.x - t.k.x, b.y - t.k.y, b.z - t.k.z) > 5) return false;
    if (!this.nimmt(t, b)) return false;
    this.beute.delete(id);
    this.nahEreignis({ e: 'griff', id: t.id, b: id }, b.x, b.z, 70);
    this.ereignis({ e: 'nahm', art: b.art, stufe: b.stufe, menge: b.menge }, t);
    return true;
  }

  selbstNehmen(t) {
    const G = 4, k = t.k, stand = Math.floor(this.takt / 5);
    if (this.kleinStand !== stand) {
      this.kleinStand = stand;
      this.klein = new Map();
      for (const b of this.beute.values()) if (b.art[3] === '_') {
        const s = Math.floor(b.x / G) * 1000 + Math.floor(b.z / G), l = this.klein.get(s);
        if (l) l.push(b); else this.klein.set(s, [b]);
      }
    }
    for (let i = Math.floor((k.x - 2.1) / G); i <= Math.floor((k.x + 2.1) / G); i++) for (let j = Math.floor((k.z - 2.1) / G); j <= Math.floor((k.z + 2.1) / G); j++) {
      for (const b of this.klein.get(i * 1000 + j) || []) if (Math.hypot(b.x - k.x, b.y - k.y, b.z - k.z) < 2.1) this.nehmen(t, b.id);
    }
  }

  fallenlassen(t, i) {
    const s = t.inv[i];
    if (!s) return;
    t.inv[i] = null;
    t.laedt = t.heilt = null;
    this.legen([s], t.k.x + Math.sin(t.k.gier) * 1.5, t.k.y + 0.4, t.k.z + Math.cos(t.k.gier) * 1.5);
  }

  oeffnen(t, id) {
    const c = this.truhen.find((x) => x.id === id);
    if (!c || c.auf || !t.lebt || Math.hypot(c.x - t.k.x, c.y - t.k.y, c.z - t.k.z) > 4) return false;
    c.auf = true;
    t.stat.truhen++;
    if (t.stat.truhen % 5 === 0) this.lohn(t, PUNKTE.truhen5, 'Fünf Truhen geöffnet');
    this.legen(beuteZiehen(this.z, true, c.edel, ortBei(c.x, c.y, c.z, this.welt.orte)?.beute || 1), c.x, c.y + 0.1, c.z + 1.0, 0.8);
    this.nahEreignis({ e: 'truhe', id }, c.x, c.z);
    this.laut(c.x, c.z, 25, t);
    return true;
  }

  nutzen(t, id = 0) {
    if (!t.lebt) return;
    if (t.imFlug) return this.flug.t > 1 && this.abspringen(t);
    if (t.sitz) return this.aussteigen(t);
    const k = t.k, r = blick(k.gier, 0);
    if (id) {
      const nah = (o, w) => o && Math.hypot(o.x - k.x, o.y - k.y, o.z - k.z) < w;
      if (this.beute.has(id)) return this.nehmen(t, id);
      if (nah(this.truhen.find((c) => c.id === id && !c.auf), 4)) return this.oeffnen(t, id);
      const c = this.kapseln.find((q) => q.id === id && q.voll), w = this.wagen.get(id);
      if (nah(c, 4.6)) return this.kapselOeffnen(t, c);
      if (nah(w, 3.8 + (w ? FAHRZEUGE[w.art].r : 0))) return this.einsteigen(t, w);
    }
    let b = null, bd = 9;
    const pr = (o, art, plus = 0) => {
      const dx = o.x - k.x, dz = o.z - k.z, d = Math.hypot(dx, o.y - k.y, dz);
      const w = d - (dx * r[0] + dz * r[2]) * 0.35 + plus;
      if (d < 3.6 + plus && w < bd) { bd = w; b = { o, art }; }
    };
    for (const o of this.beute.values()) pr(o, 'beute');
    for (const o of this.truhen) if (!o.auf) pr(o, 'truhe');
    for (const o of this.kapseln) if (o.voll) pr(o, 'kapsel', 0.8);
    for (const o of this.wagen.values()) pr(o, 'wagen', FAHRZEUGE[o.art].r);
    if (!b) return;
    if (b.art === 'beute') this.nehmen(t, b.o.id);
    else if (b.art === 'truhe') this.oeffnen(t, b.o.id);
    else if (b.art === 'kapsel') this.kapselOeffnen(t, b.o);
    else this.einsteigen(t, b.o);
  }

  kapselOeffnen(t, c) {
    if (!c.voll) return;
    c.voll = false;
    const w = WARE[t.kos.fahrzeug] || WARE.auto_gelaende;
    const f = { ...neuesFahrzeug(w.wagen, c.x, c.y + 0.3, c.z, t.k.gier), id: this.id++, lack: w.id, leute: [], offen: !!FAHRZEUGE[w.wagen].offen };
    this.wagen.set(f.id, f);
    this.nahEreignis({ e: 'kapsel', id: c.id, p: [c.x, c.y, c.z] }, c.x, c.z);
    this.einsteigen(t, f);
    return f;
  }

  einsteigen(t, f) {
    const a = FAHRZEUGE[f.art];
    const belegt = f.leute.map((x) => x.sitz.platz);
    if (f.leute.length && f.leute[0].team !== t.team) return false;
    for (let i = 0; i < a.sitze; i++) if (!belegt.includes(i)) {
      t.sitz = { wagen: f.id, platz: i };
      f.leute.push(t);
      t.heilt = t.laedt = t.emote = null;
      t.k.modus = 'fahrt';
      return true;
    }
    return false;
  }

  aussteigen(t) {
    const f = this.wagen.get(t.sitz?.wagen);
    t.sitz = null;
    t.k.modus = 'fuss';
    if (!f) return;
    f.leute.splice(f.leute.indexOf(t), 1);
    f.eingabe = null;
    const w = FAHRZEUGE[f.art].r + 0.7, s = Math.sin(f.gier), c = Math.cos(f.gier);
    Object.assign(t.k, { x: f.x, y: f.y + FAHRZEUGE[f.art].h, z: f.z });
    for (const [a, b] of [[w, 0], [-w, 0], [0, -w - 0.9], [0, w + 0.9], [w, -w], [-w, -w]]) {
      const x = f.x + c * a + s * b, z = f.z - s * a + c * b, y = Math.max(f.y - 1.5, this.raum.boden(x, z, f.y + 0.3, 0.3, 0.6).y);
      if (y > f.y + 1.4 || !this.raum.frei(x, y, z, 0.36, HOEHE) || this.raum.quer(f.x, f.z, x, z, f.y + 0.3, 1.2)) continue;
      Object.assign(t.k, { x, y, z });
      break;
    }
    Object.assign(t.k, { vx: Math.sin(f.gier) * f.tempo * 0.4, vz: Math.cos(f.gier) * f.tempo * 0.4, vy: 0, boden: false });
  }

  wagenSchritt(f, dt) {
    const fahrer = f.leute.find((t) => t.sitz.platz === 0);
    if (!fahrer && Math.abs(f.tempo) < 0.1 && f.boden && this.takt % 10) return;
    const vx = f.x, vz = f.z;
    let stoss = 0;
    const rest = fahrer && !fahrer.bot ? Math.min(f.dt || 0, 0.25) : dt;
    f.dt = 0;
    for (let d = rest; d > 1e-4; d -= DT) stoss = Math.max(stoss, fahren(f, fahrer ? f.eingabe : null, this.raum, Math.min(DT, d)));
    const weg = Math.hypot(f.x - vx, f.z - vz);
    for (const t of f.leute) {
      const s = FAHRZEUGE[f.art].sitz, q = t.sitz.platz % 2 ? -1 : 1, hz = t.sitz.platz > 1 ? -0.8 : FAHRZEUGE[f.art].offen && t.sitz.platz ? -0.45 : 0;
      const sx = s[0] * q, sz = s[2] + hz, c = Math.cos(f.gier), si = Math.sin(f.gier);
      Object.assign(t.k, { x: f.x + sx * c + sz * si, y: f.y + s[1], z: f.z - sx * si + sz * c, vx: 0, vy: 0, vz: 0, boden: true, duck: false });
      t.stat.gefahren += weg;
    }
    if (stoss > 13) this.wagenSchaden(f, (stoss - 11) * 8, null);
    if (Math.abs(f.tempo) > 5) {
      const a = FAHRZEUGE[f.art];
      this.laut(f.x, f.z, 45, fahrer);
      for (const t of [...this.lebend]) {
        if (t.sitz || t.imFlug || t.k.modus === 'luft' || (fahrer && t.team === fahrer.team)) continue;
        if (Math.hypot(t.k.x - f.x, t.k.z - f.z) < a.r + 0.5 && Math.abs(t.k.y - f.y) < a.h && (t.angefahren || 0) < this.zeit) {
          t.angefahren = this.zeit + 0.8;
          if (!t.fest) { t.k.vx = Math.sin(f.gier) * f.tempo * 0.9; t.k.vz = Math.cos(f.gier) * f.tempo * 0.9; t.k.vy = 5; t.k.boden = false; }
          this.schaden(t, Math.round(Math.abs(f.tempo) * 1.8 * Math.sqrt(a.schwer)), fahrer, 'fahrzeug');
        }
      }
      if (this.takt % 2 === 0) for (const q of new Set(this.raum.nahe(f.x - a.r - 0.4, f.z - a.r - 0.4, f.x + a.r + 0.4, f.z + a.r + 0.4).filter((x) => x.y1 > f.y + 0.4 && x.y0 < f.y + a.h).map((x) => x.teil))) {
        const art = TEILE[q.t];
        if (art.hp <= 120 || a.walze || art.bau) this.teilSchaden(q, Math.abs(f.tempo) * (a.walze ? 16 : 7) * a.schwer, fahrer);
      }
    }
  }

  wagenSchaden(f, n, von) {
    f.hp -= n;
    if (f.hp > 0 || !this.wagen.has(f.id)) return;
    const leute = [...f.leute];
    for (const t of leute) this.aussteigen(t);
    this.wagen.delete(f.id);
    this.knall(f.x, f.y + 0.6, f.z, 5, 45, 120, von);
  }

  waehlen(t, i) {
    if (i < 0 || i > 5 || i === t.slot) return;
    t.slot = i;
    if (i) t.letzterSlot = i;
    t.laedt = t.heilt = null;
    t.warte = Math.max(t.warte, 0.28);
  }

  tauschen(t, a, b) {
    if (![a, b].every((x) => Number.isInteger(x) && x >= 0 && x < 5)) return;
    [t.inv[a], t.inv[b]] = [t.inv[b], t.inv[a]];
    t.laedt = t.heilt = null;
  }

  emote(t, id) {
    if (!t.lebt || t.sitz || t.k.modus !== 'fuss' || (id && !t.kos.emotes.includes(id))) return;
    t.emote = id;
    t.emoteSeit = this.zeit;
  }

  befehl(t, m) {
    switch (m.a) {
      case 'e': {
        if (!Array.isArray(m.l)) return;
        for (const e of m.l.slice(0, 12)) {
          const [s, tt, g, n, q] = e;
          if (![s, tt, g, n].every(Number.isFinite) || s <= (t.letzteSeq || 0)) continue;
          t.letzteSeq = s;
          t.eingaben.push({ s, t: tt | 0, gier: g, neig: Math.max(-1.45, Math.min(1.45, n)), quer: Number.isFinite(q) ? Math.max(-0.4, Math.min(0.4, q)) : 0 });
        }
        return;
      }
      case 'slot': return this.waehlen(t, m.i | 0);
      case 'nutzen': return this.nutzen(t, m.id | 0);
      case 'bau':
      case 'aendern': { if (t.eingaben.length < 60) t.eingaben.push({ s: t.letzteSeq || 0, tun: m }); return; }
      case 'reparieren': return this.reparieren(t, m.id);
      case 'weg': return this.fallenlassen(t, m.i | 0);
      case 'tausch': return this.tauschen(t, m.x, m.y);
      case 'emote': return this.emote(t, m.id || null);
      case 'training': return this.training?.befehl(t, m);
      case 'zuschauen': { if (t.lebt || !this.lebend.length) return; const i = this.lebend.findIndex((p) => p.id === t.schautZu); t.schautZu = this.lebend[(i + (m.r < 0 ? this.lebend.length - 1 : 1)) % this.lebend.length].id; }
    }
  }

  steckbrief(t) {
    return [t.id, t.name, t.kos.outfit, t.kos.picke, t.kos.gleiter, t.kos.ruecken, t.kos.schuhe, t.kos.waffenlack, t.team || 0];
  }

  willkommen(t) {
    return { e: 'runde', nr: this.nr, saat: this.saat, modus: this.modus, id: t.id, phase: this.phase, warten: Math.max(0, this.wartezeit - this.zeit), dabei: this.alle.length, plaetze: this.plaetze, truhen: this.truhen.map((c) => [c.id, r1(c.x), r1(c.y), r1(c.z), c.d, c.edel ? 1 : 0, c.auf ? 1 : 0]), kapseln: this.kapseln.map((c) => [c.id, r1(c.x), r1(c.y), r1(c.z), c.voll ? 1 : 0]), weg: this.weg || [], teile: [...this.plan.values()].map(brief) };
  }

  bild(t) {
    const o = this.standort(t), leute = [], neu = [], wagen = [], beute = [], fern = this.takt % 5 === 0;
    for (const p of this.lebend) {
      if (p.imFlug) continue;
      const d = Math.hypot(p.k.x - o.x, p.k.z - o.z);
      const freund = this.trupp > 1 && p.team === t.team;
      if (p !== t && !freund && (d > SICHT || (d > 110 && !fern && !(p.schiesst > 0)))) continue;
      if (!t.kennt.has(p.id)) { t.kennt.set(p.id, 1); neu.push(this.steckbrief(p)); }
      const h = this.halt(p), k = p.k;
      leute.push([p.id, r1(k.x), r1(k.y), r1(k.z), r1(k.gier), r1(k.neig),
        (k.boden ? 1 : 0) | (k.duck ? 2 : 0) | (k.klett ? 32768 : 0) | (k.sprint ? 4 : 0) | (k.zielt ? 8 : 0) | (k.modus === 'luft' ? 16 : 0) | (k.gleiter ? 32 : 0) | (k.wasser ? 64 : 0) | (p.laedt ? 128 : 0) | (p.heilt ? 256 : 0) | (p.schiesst > 0 ? 512 : 0) | (p.sitz ? 1024 : 0) | (k.rutsch > 0 ? 2048 : 0) | ((p.hiebe & 7) << 12),
        h ? h.art : 0, p.emote || 0, p.sitz ? p.sitz.wagen : 0, h?.stufe || 0]);
    }
    for (const f of this.wagen.values()) if (Math.hypot(f.x - o.x, f.z - o.z) < SICHT) wagen.push([f.id, f.art, r1(f.x), r1(f.y), r1(f.z), r1(f.gier), r1(f.nx), r1(f.nz), r1(f.tempo), r1(f.lenk), f.lack, Math.round(f.hp), r1(f.quer), r1(f.vy)]);
    const b = { e: 'b', z: r1(this.zeit), s: t.seq, n: this.lebend.length, l: leute, w: wagen };
    if (neu.length) b.neu = neu;
    if (this.raketen.length) b.r = this.raketen.map((r) => [r.id, r1(r.x), r1(r.y), r1(r.z), r1(r.d[0]), r1(r.d[1]), r1(r.d[2])]);
    if (this.flug.t < this.flug.dauer) b.f = [r1(this.flug.x), this.flug.y, r1(this.flug.z), r1(Math.atan2(this.flug.dx, this.flug.dz)), t.imFlug ? 1 : 0];
    if (this.takt % 4 === t.id % 4) {
      const da = new Set();
      for (const q of this.beute.values()) if (Math.hypot(q.x - o.x, q.z - o.z) < 70) da.add(q.id);
      t.beute ||= new Set();
      const plus = [], minus = [];
      for (const id of da) if (!t.beute.has(id)) { const q = this.beute.get(id); plus.push([id, q.art, q.x, q.y, q.z, q.stufe || 0, q.menge || 0]); }
      for (const id of t.beute) if (!da.has(id)) minus.push(id);
      t.beute = da;
      if (plus.length) b.bp = plus;
      if (minus.length) b.bm = minus;
      if (this.krone) b.kj = this.krone.bild(t);
      if (this.trupp > 1 && t.team) b.tr = this.alle.filter((p) => p.team === t.team && p !== t).slice(0, 3).map((p) => [p.id, p.name, p.lebt ? Math.ceil(p.leben) : 0, p.lebt ? Math.ceil(p.schild) : 0]);
      const s = this.sturm;
      b.st = [r1(s.x), r1(s.z), r1(s.r), r1(s.x2), r1(s.z2), r1(s.r2), s.nr, s.zieht ? 1 : 0, Math.round(Math.max(0, Math.min(999, s.rest))), s.schaden];
    }
    if (t.lebt) {
      const k = t.k;
      b.ich = { k: packen(k), bn: t.baunr || 0, l: Math.ceil(t.leben), sch: Math.ceil(t.schild), slot: t.slot, inv: t.inv.map((x) => x && [x.art, x.stufe ?? 0, x.mag ?? x.menge]), mun: Object.values(t.mun), mat: Object.values(t.mat), la: t.laedt ? r1(1 - t.laedt.rest / t.laedt.dauer) : 0, he: t.heilt ? r1(1 - t.heilt.rest / t.heilt.dauer) : 0, sitz: t.sitz ? [t.sitz.wagen, t.sitz.platz] : 0, aus: t.stat.ausschaltungen, p: t.stat.punkte, rk: r1(t.rueck) };
      if (this.takt % 5 === 0) this.selbstNehmen(t);
    } else b.zu = t.schautZu;
    if (!t.lebt && !this.nachId.get(t.schautZu)?.lebt && this.lebend.length) t.schautZu = this.lebend[0].id;
    return b;
  }
}

const LEER = new Map();
const einheit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };

function kugelTreffer(o, r, x, y, z, R) {
  const dx = o[0] - x, dy = o[1] - y, dz = o[2] - z, b = dx * r[0] + dy * r[1] + dz * r[2], c = dx * dx + dy * dy + dz * dz - R * R, w = b * b - c;
  if (w < 0) return null;
  const t = -b - Math.sqrt(w);
  return t >= 0 ? t : c < 0 ? 0 : null;
}

function saeulenTreffer(o, r, x, y, z, R, h) {
  const dx = o[0] - x, dz = o[2] - z, a = r[0] * r[0] + r[2] * r[2], b = dx * r[0] + dz * r[2], c = dx * dx + dz * dz - R * R, w = b * b - a * c;
  if (a < 1e-9 || w < 0) return null;
  const t = Math.max(0, (-b - Math.sqrt(w)) / a), t2 = (-b + Math.sqrt(w)) / a;
  if (t2 < 0) return null;
  const yy = o[1] + r[1] * t;
  if (yy >= y && yy <= y + h) return t;
  const yk = yy < y ? y : y + h, tk = Math.abs(r[1]) > 1e-6 ? (yk - o[1]) / r[1] : -1;
  return tk > t && tk < t2 ? tk : null;
}
