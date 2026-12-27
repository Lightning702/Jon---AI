import { WAFFEN, HEILUNG, WAREN, WARE, ALLTAG } from '../gemeinsam/katalog.js';
import { bauteil, bauschluessel } from '../gemeinsam/bauen.js';
import { bauwerte } from '../gemeinsam/teile.js';
import { maskeSetzen, maskeVon } from '../gemeinsam/umbau.js';
import { neuerKoerper } from '../gemeinsam/bewegung.js';
import { FAHRZEUGE, neuesFahrzeug } from '../gemeinsam/fahrzeuge.js';
import { KURSE } from '../gemeinsam/training.js';

const VIELE = 900;
const KLEIDER = ALLTAG.slice(0, 7);
const stillstand = (gier, duck) => ({ eingabe: { t: duck ? 32 : 0, gier, neig: 0 }, denken() {}, getroffen() {}, sieg() {}, imFlug() {} });
const drin = (k, [x0, z0, x1, z1]) => k.x > x0 && k.x < x1 && k.z > z0 && k.z < z1;

export class Training {
  constructor(r) {
    this.r = r;
    r.raum.kraftfrei = true;
    this.vorlagen = r.welt.bauten.map((b) => ({ ...b, s: bauschluessel(b.form, b), seit: 0 }));
    this.fest = new Set(this.vorlagen.map((v) => v.s));
    for (const v of this.vorlagen) this.einsetzen(v);
    this.lager = r.welt.lager.map((l) => ({ ...l, id: 0, ab: 0 }));
    for (const l of this.lager) this.auslegen(l);
    this.parken = r.welt.parken.map((p, i) => ({ ...p, ware: WAREN.filter((w) => w.art === 'fahrzeug' && w.wagen === p.art)[i % 2] || WAREN.find((w) => w.art === 'fahrzeug' && w.wagen === p.art), id: 0, ab: 0 }));
    for (const p of this.parken) this.abstellen(p);
    this.figuren = [];
  }

  start() {
    const { r } = this, menschen = [...r.alle];
    r.plaetze = menschen.length + r.welt.figuren.length;
    this.figuren = r.welt.figuren.map((f, i) => Object.assign(r.beitreten({ name: f.name, bot: true, hirn: stillstand(f.gier, f.duck), kosmetik: { outfit: KLEIDER[i % KLEIDER.length] } }), { fest: f, team: 2 }));
    r.flug.t = r.flug.dauer;
    r.phase = 'kampf';
    r.zeit = 0;
    r.ereignis({ e: 'start', flug: null, lebend: r.lebend.length });
    for (const t of this.figuren) this.aufstellen(t);
    menschen.forEach((t, i) => {
      t.team = 1;
      t.imFlug = false;
      t.slot = 1;
      t.schild = 100;
      t.inv = ['sturmgewehr', 'schrotflinte', 'mp', 'scharfschuetze', 'raketenwerfer'].map((art) => ({ art, stufe: 4, mag: WAFFEN[art].magazin }));
      t.best = {};
      this.versorgen(t, 0);
      this.versetzen(t, r.welt.start[0], i);
    });
  }

  einsetzen(v, id = null) {
    const { r } = this, a = bauwerte(v.form, v.stoff);
    const p = { id: id || r.id++, t: bauteil(v.form, v.stoff), x: v.x, y: v.y, z: v.z, d: v.d, hp: a.hp, max: a.hp, wuchs: 0, form: v.form, stoff: v.stoff, wer: v.wer, bot: false, seit: 0 };
    if (v.v) maskeSetzen(p, v.v);
    r.raum.hinein(p);
    r.plan.set(v.s, p);
    v.seit = 0;
    return p;
  }

  auslegen(l) {
    const { r } = this;
    l.id = r.id++;
    l.ab = 0;
    r.beute.set(l.id, { id: l.id, art: l.art, x: l.x, y: l.y, z: l.z, lager: true, ...(WAFFEN[l.art] ? { stufe: l.stufe, mag: WAFFEN[l.art].magazin } : { menge: HEILUNG[l.art].stapel }) });
  }

  hinstellen(ware, x, y, z, gier) {
    const { r } = this, f = { ...neuesFahrzeug(ware.wagen, x, y, z, gier), id: r.id++, lack: ware.id, leute: [], offen: !!FAHRZEUGE[ware.wagen].offen };
    r.wagen.set(f.id, f);
    return f;
  }

  abstellen(p) {
    p.ab = 0;
    p.id = this.hinstellen(p.ware, p.x, p.y, p.z, p.gier).id;
  }

  aufstellen(t) {
    const { r } = this, f = t.fest;
    if (!t.lebt) { t.lebt = true; r.lebend.push(t); }
    t.k = Object.assign(neuerKoerper(f.x, f.y + 0.02, f.z), { gier: f.gier, duck: !!f.duck });
    Object.assign(t, { imFlug: false, leben: 100, schild: 100, emote: null, spur: [], fort: 0, zurueck: 0, letzterSchaden: null, sitz: null, eingaben: [] });
  }

  versetzen(t, [x, y, z, gier], platz = 0) {
    const { r } = this;
    if (t.sitz) r.aussteigen(t);
    const c = Math.cos(gier), s = Math.sin(gier), a = [0, 1.6, -1.6, 3.2][platz % 4], k = { x: x + c * a, y, z: z - s * a };
    r.raum.schieben(k, 0.36, 1.8, 0.5);
    k.y = r.raum.boden(k.x, k.z, y + 1.5, 0.3, 0.5).y + 0.02;
    t.k = Object.assign(neuerKoerper(k.x, k.y, k.z), { gier });
    t.eingaben = t.eingaben.filter((e) => e.tun);
    t.spur = [];
    t.kurs = null;
    t.laedt = t.heilt = t.emote = null;
    r.ereignis({ e: 'versetzt', p: [k.x, k.y, k.z], gier, s: t.letzteSeq || 0 }, t);
  }

  versorgen(t, dt) {
    const { r } = this;
    for (const m in t.mat) t.mat[m] = 999;
    for (const m in t.mun) t.mun[m] = 999;
    for (const x of t.inv) if (x) {
      if (HEILUNG[x.art]) x.menge = HEILUNG[x.art].stapel;
      else if (t.ohneladen) x.mag = WAFFEN[x.art].magazin;
    }
    if (r.zeit - (t.wund ?? -9) > 2.5) t.leben = Math.min(100, t.leben + 60 * dt);
    if (t.k.y < -6 || Math.hypot(t.k.x, t.k.z - 36) > 330) this.versetzen(t, r.welt.start[0]);
  }

  schritt(dt) {
    const { r } = this;
    if (r.phase !== 'kampf') return;
    const leute = r.lebend.filter((t) => !t.bot);
    for (const t of leute) { this.versorgen(t, dt); this.laufen(t); }
    if (r.takt % 4 === 0) this.figurenPruefen();
    if (r.takt % 5 === 1) this.bautenPruefen(leute);
    if (r.takt % 6 === 2) this.lagerPruefen();
    if (r.takt % 20 === 3) this.wagenPruefen(leute);
  }

  figurenPruefen() {
    const { r } = this;
    for (const t of this.figuren) {
      const f = t.fest, k = t.k, ganz = !f.gruppe || this.vorlagen.every((v) => v.gruppe !== f.gruppe || r.plan.has(v.s));
      if (!t.lebt) {
        t.zurueck ||= r.zeit + 1.6;
        if (r.zeit >= t.zurueck && ganz) this.aufstellen(t);
        continue;
      }
      if (Math.hypot(k.x - f.x, k.z - f.z) > 0.5 || Math.abs(k.y - f.y) > 0.6) { t.fort ||= r.zeit + 3; if (r.zeit >= t.fort && ganz) this.aufstellen(t); } else t.fort = 0;
      if (t.letzterSchaden && r.zeit - t.letzterSchaden.zeit > 4) { t.leben = t.schild = 100; t.letzterSchaden = null; }
    }
  }

  bautenPruefen(leute) {
    const { r } = this;
    for (const v of this.vorlagen) {
      const p = r.plan.get(v.s);
      if (p && p.form === v.form && p.stoff === v.stoff && p.wer === v.wer && p.d === v.d && maskeVon(p) === v.v) {
        v.seit = 0;
        if (p.hp < p.max && !p.wuchs && r.takt - (p.gesehen || 0) > 70) p.wuchs = p.max / 2;
        continue;
      }
      v.seit ||= r.zeit;
      if (r.zeit - v.seit < v.ruhe || leute.some((t) => Math.hypot(t.k.x - v.x, t.k.z - v.z) < v.abstand && Math.abs(t.k.y - v.y) < 8)) continue;
      if (p) { r.raum.hinaus(p.id); r.plan.delete(v.s); }
      const neu = this.einsetzen(v, p?.id);
      r.ereignis({ e: p ? 'aendern' : 'teil', t: [neu.id, neu.t, neu.x, neu.y, neu.z, neu.d, neu.v || 0, neu.wer], wer: 0, n: 0, still: 1 });
    }
    if (r.plan.size > VIELE + this.vorlagen.length) this.raeumen(r.plan.size - VIELE - this.vorlagen.length + 40);
  }

  raeumen(n = Infinity) {
    const { r } = this, weg = [];
    for (const [s, p] of r.plan) {
      if (weg.length >= n) break;
      if (this.fest.has(s)) continue;
      weg.push(p.id);
      r.raum.hinaus(p.id);
      r.plan.delete(s);
    }
    if (weg.length) r.ereignis({ e: 'raeumen', ids: weg });
  }

  lagerPruefen() {
    const { r } = this;
    for (const l of this.lager) if (!r.beute.has(l.id)) { l.ab ||= r.zeit + 0.6; if (r.zeit >= l.ab) this.auslegen(l); }
    for (const [id, b] of r.beute) if (!b.lager && (b.bis ||= r.zeit + 20) < r.zeit) r.beute.delete(id);
  }

  wagenPruefen(leute) {
    const { r } = this, eigen = new Set();
    for (const p of this.parken) {
      const f = r.wagen.get(p.id);
      if (f && Math.hypot(f.x - p.x, f.z - p.z) < 8) { p.ab = 0; eigen.add(f.id); continue; }
      p.ab ||= r.zeit + 5;
      if (r.zeit < p.ab || [...r.wagen.values()].some((w) => Math.hypot(w.x - p.x, w.z - p.z) < 5) || leute.some((t) => Math.hypot(t.k.x - p.x, t.k.z - p.z) < 3)) continue;
      this.abstellen(p);
      eigen.add(p.id);
    }
    let zuviel = r.wagen.size - eigen.size - 6;
    for (const f of [...r.wagen.values()]) {
      if (eigen.has(f.id) || f.leute.length) { f.leer = 0; continue; }
      f.leer ||= r.zeit;
      if (zuviel-- > 0 || (r.zeit - f.leer > 40 && !leute.some((t) => Math.hypot(t.k.x - f.x, t.k.z - f.z) < 25))) r.wagen.delete(f.id);
    }
  }

  laufen(t) {
    const { r } = this;
    for (const s of KURSE) {
      if (drin(t.k, s.start)) { t.kurs = { id: s.id, ab: 0 }; continue; }
      if (t.kurs?.id !== s.id) continue;
      if (!t.kurs.ab) { t.kurs.ab = r.zeit; r.ereignis({ e: 'kurs', name: s.name, best: t.best[s.id] || 0 }, t); }
      if (!drin(t.k, s.ziel) || (s.id === 'bewegung' && !t.kurs.oben)) { if (t.k.y > 26) t.kurs.oben = true; continue; }
      const zeit = r.zeit - t.kurs.ab, neu = !t.best[s.id] || zeit < t.best[s.id];
      if (neu) t.best[s.id] = zeit;
      t.kurs = null;
      r.ereignis({ e: 'kurs', name: s.name, zeit, best: t.best[s.id], neu }, t);
    }
  }

  befehl(t, m) {
    const { r } = this;
    if (!t.lebt || r.phase !== 'kampf') return;
    if (m.tu === 'sache') {
      const w = Object.hasOwn(WAFFEN, m.art), h = !w && Object.hasOwn(HEILUNG, m.art);
      if (!w && !h) return;
      const stufe = Math.max(0, Math.min(5, m.stufe | 0)), leer = t.inv.indexOf(null);
      const i = Number.isInteger(m.i) && m.i >= 0 && m.i < 5 ? m.i : leer >= 0 ? leer : (t.slot || t.letzterSlot || 1) - 1;
      t.inv[i] = w ? { art: m.art, stufe, mag: WAFFEN[m.art].magazin } : { art: m.art, menge: HEILUNG[m.art].stapel };
      t.slot = t.letzterSlot = i + 1;
      t.laedt = t.heilt = null;
      t.warte = Math.max(t.warte, 0.28);
    } else if (m.tu === 'laden') t.ohneladen = !!m.frei;
    else if (m.tu === 'raeumen') this.raeumen();
    else if (m.tu === 'ort') {
      const i = r.welt.orte.findIndex((o) => o.id === m.id);
      if (i >= 0) this.versetzen(t, r.welt.start[i], r.alle.filter((q) => !q.bot).indexOf(t));
    } else if (m.tu === 'wagen') {
      if (t.sitz || t.k.modus !== 'fuss' || (t.wagenab || 0) > r.zeit) return;
      const ware = WARE[t.kos.fahrzeug] || WARE.auto_gelaende, k = t.k, x = k.x + Math.sin(k.gier) * 4, z = k.z + Math.cos(k.gier) * 4;
      if (r.raum.quer(k.x, k.z, x, z, k.y + 0.4, 1.2) || !r.raum.frei(x, k.y + 0.4, z, 1.5, 1.4)) return r.ereignis({ e: 'meldetext', text: 'Hier ist kein Platz für ein Fahrzeug' }, t);
      t.wagenab = r.zeit + 1.5;
      this.hinstellen(ware, x, k.y + 0.4, z, k.gier + Math.PI / 2);
    }
  }
}
