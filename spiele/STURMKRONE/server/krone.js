import { KRONE, PUNKTE } from '../gemeinsam/katalog.js';
import { neuerKoerper } from '../gemeinsam/bewegung.js';
import { ortBei } from '../gemeinsam/welt.js';
import { BotHirn } from './bots.js';

const r1 = (x) => Math.round(x * 100) / 100;
const nah = (a, x, y, z, w) => Math.hypot(a.x - x, a.z - z) < w && Math.abs(a.y - y) < 2.8;

export class Kronenjagd {
  constructor(r) {
    this.r = r;
    this.h = KRONE.hilfe[r.schwere] || KRONE.hilfe[0];
    this.splitter = new Map();
    this.zeiten = new Map();
    this.krone = null;
    this.neu = 0;
    this.y = r.welt.g.hoehe(0, 0);
    this.funde = r.welt.funde.filter((f) => Math.hypot(f[0], f[2]) > 60 && ortBei(f[0], f[1], f[2], r.welt.orte));
  }

  start() {
    const bots = this.r.alle.filter((t) => t.bot);
    for (let i = 0; i < this.h.jaeger && bots.length; i++) bots.splice(this.r.z.ganz(bots.length - 1), 1)[0].jaeger = true;
    for (const t of this.r.alle) Object.assign(t, { splitter: 0, schmiede: 0, gezaehlt: new Set() });
    while (this.splitter.size < KRONE.offen) this.saeen();
  }

  saeen() {
    const { r } = this, s = r.sturm;
    let b = null, bw = -1;
    for (let i = 0; i < 40; i++) {
      const f = r.z.aus(this.funde), rand = Math.min(s.r, s.r2) - Math.hypot(f[0] - s.x2, f[2] - s.z2);
      let w = 300;
      for (const o of this.splitter.values()) w = Math.min(w, Math.hypot(o.x - f[0], o.z - f[2]));
      if (rand < 12) w *= 0.05;
      if (w > bw) { bw = w; b = f; }
      if (w > 110) break;
    }
    this.legen(b[0], b[1], b[2]);
  }

  legen(x, y, z) {
    const { r } = this, o = { x, y, z };
    r.raum.schieben(o, 0.3, 0.6, 0.3);
    const b = r.raum.boden(o.x, o.z, y + 0.4, 0.1, 0.4).y;
    if (b < -0.4) return this.saeen();
    const id = r.id++;
    this.splitter.set(id, { id, x: r1(o.x), y: r1(b), z: r1(o.z) });
  }

  kroneLegen(x, y, z) {
    const { r } = this, o = { x, y, z };
    r.raum.schieben(o, 0.4, 0.8, 0.4);
    const b = r.raum.boden(o.x, o.z, y + 0.4, 0.1, 0.4).y, s = r.sturm;
    this.krone = b < -0.4 || Math.hypot(o.x - s.x, o.z - s.z) > s.r - 3 ? { traeger: null, x: 5, y: r1(this.y), z: 0, ruhe: 0.8, uhr: 0 } : { traeger: null, x: r1(o.x), y: r1(b), z: r1(o.z), ruhe: 0.8, uhr: 0 };
  }

  schritt(dt) {
    const { r } = this;
    if (r.phase === 'lobby' || r.phase === 'ende') return;
    for (const t of r.alle) if (!t.lebt && t.wieder && r.zeit >= t.wieder) this.zurueck(t);
    if (r.takt % 40 === 0) for (const [id, b] of r.beute) if (b.bis && b.bis < r.zeit) r.beute.delete(id);
    if (!this.krone) {
      if (this.splitter.size < KRONE.offen && (this.neu -= dt) <= 0) { this.neu = KRONE.nachschub; this.saeen(); }
      const s = r.sturm;
      if (r.takt % 60 === 0) for (const o of [...this.splitter.values()]) if (Math.hypot(o.x - s.x, o.z - s.z) > s.r + 4) { this.splitter.delete(o.id); this.saeen(); }
      for (const t of r.lebend) if (!t.imFlug && !t.sitz && t.k.modus === 'fuss') { this.sammeln(t); if (this.schmieden(t, dt)) break; }
    } else this.tragen(dt);
    if (r.phase !== 'ende' && r.zeit > KRONE.dauer) this.ende(this.rang()[0]);
  }

  sammeln(t) {
    if (t.splitter >= KRONE.splitter || (t.bot && !t.jaeger)) return;
    for (const o of this.splitter.values()) if (nah(t.k, o.x, o.y, o.z, 1.9)) {
      this.splitter.delete(o.id);
      t.splitter++;
      this.neu = Math.max(this.neu, KRONE.nachschub);
      if (!o.von?.has(t.id)) { t.stat.splitter++; this.r.lohn(t, PUNKTE.splitter, 'Kronensplitter gefunden'); }
      this.r.ereignis({ e: 'splitter', n: t.splitter, voll: t.splitter >= KRONE.splitter }, t);
      if (t.splitter >= KRONE.splitter) return;
    }
  }

  schmieden(t, dt) {
    if (t.splitter < KRONE.splitter || !nah(t.k, 0, this.y, 0, KRONE.weite)) { t.schmiede = 0; return false; }
    t.schmiede += dt;
    if (t.schmiede < KRONE.schmieden) return false;
    for (const p of this.r.alle) p.splitter = p.schmiede = 0;
    this.splitter.clear();
    this.krone = { traeger: null, uhr: 0 };
    this.r.lohn(t, PUNKTE.schmieden, 'Sturmkrone geschmiedet');
    this.nehmen(t, true);
    return true;
  }

  nehmen(t, frisch = false) {
    this.krone.traeger = t;
    t.schild = Math.min(100, t.schild + 50);
    this.r.ereignis({ e: 'krone', id: t.id, name: t.name, team: t.team, frisch });
  }

  tragen(dt) {
    const { r, krone: k } = this, t = k.traeger;
    if (t) {
      Object.assign(k, { x: r1(t.k.x), y: r1(t.k.y), z: r1(t.k.z) });
      k.steht = !!t.sitz || t.k.modus !== 'fuss' || t.k.wasser;
      if (k.steht) return;
      const zeit = (this.zeiten.get(t.team) || 0) + dt * (t.bot ? this.h.bot : 1);
      this.zeiten.set(t.team, zeit);
      t.stat.krone += dt;
      if (zeit >= KRONE.halten) this.ende(t.team);
      return;
    }
    k.uhr += dt;
    if ((k.ruhe -= dt) > 0) return;
    if (k.uhr > 30 || Math.hypot(k.x - r.sturm.x, k.z - r.sturm.z) > r.sturm.r) this.kroneLegen(5, this.y, 0);
    let b = null, bd = 2.1;
    for (const p of r.lebend) if (!p.imFlug && !p.sitz && p.k.modus === 'fuss' && Math.abs(p.k.y - k.y) < 2.8) { const d = Math.hypot(p.k.x - k.x, p.k.z - k.z); if (d < bd) { bd = d; b = p; } }
    if (b) this.nehmen(b);
  }

  aus(t) {
    const { r } = this;
    if (this.krone?.traeger === t) { this.kroneLegen(t.k.x, t.k.y, t.k.z); r.ereignis({ e: 'krone', id: 0, name: t.name }); }
    for (let i = 0; i < t.splitter; i++) {
      const w = i * 2.1, n = r.id;
      this.legen(t.k.x + Math.cos(w) * 1.6, t.k.y + 0.1, t.k.z + Math.sin(w) * 1.6);
      const o = this.splitter.get(n);
      if (o) o.von = new Set([t.id]);
    }
    t.splitter = t.schmiede = 0;
    if (r.phase === 'ende' || (!t.bot && !t.senden)) return;
    t.wieder = r.zeit + (t.bot ? KRONE.wieder * 2 : KRONE.wieder);
    r.ereignis({ e: 'wieder', in: KRONE.wieder }, t);
  }

  zurueck(t) {
    const { r } = this, s = r.sturm;
    t.wieder = 0;
    if (!t.bot && !t.senden) return;
    let x = 0, z = 0;
    for (let i = 0; i < 40; i++) {
      const w = r.z() * 6.283, d = r.z.von(70, 120);
      x = t.k.x + Math.cos(w) * d; z = t.k.z + Math.sin(w) * d;
      if (Math.hypot(x - s.x, z - s.z) < s.r * 0.88 && r.welt.g.roh(x, z) > 1) break;
      if (i === 39) { x = Math.cos(w) * 50; z = Math.sin(w) * 50; }
    }
    t.k = Object.assign(neuerKoerper(x, Math.max(0, r.welt.g.hoehe(x, z)) + 80, z), { modus: 'luft', boden: false, gleiter: true, gier: Math.atan2(-x, -z) });
    Object.assign(t, { lebt: true, imFlug: false, leben: 100, schild: 50, slot: 1, laedt: null, heilt: null, emote: null, eingaben: [], spur: [], warte: 0, rueck: 0, letzterSchaden: null, sitz: null, platz: 0 });
    t.inv = [{ art: t.bot ? 'pistole' : 'sturmgewehr', stufe: t.bot ? 0 : 2, mag: t.bot ? 12 : 30 }, null, null, null, null];
    if (!t.bot) { t.inv[1] = { art: 'schild_klein', menge: 2 }; t.mun = { leicht: 0, mittel: 120, schrot: 0, schwer: 0, rakete: 0 }; } else t.mun = { leicht: 48, mittel: 0, schrot: 0, schwer: 0, rakete: 0 };
    t.mat = { holz: 150, stein: 0, metall: 0 };
    r.lebend.push(t);
    if (t.bot) { t.hirn = new BotHirn(r, t, r.schwere); t.hirn.landen = [x + r.z.von(-25, 25), z + r.z.von(-25, 25)]; } else r.ereignis({ e: 'zurueck', p: [t.k.x, t.k.y, t.k.z], gier: t.k.gier }, t);
  }

  auftrag(t) {
    const { r, krone: k } = this;
    if (!t.jaeger || r.zeit < this.h.ab) return null;
    if (k) {
      if (k.traeger === t || (k.traeger && k.traeger.team === t.team)) return null;
      const w = t.id * 2.4, d = k.traeger ? 9 : 0;
      return { art: 'krone', x: k.x + Math.cos(w) * d, z: k.z + Math.sin(w) * d, y: k.traeger ? undefined : k.y };
    }
    if (t.splitter >= KRONE.splitter) { const w = Math.atan2(t.k.z, t.k.x); return { art: 'krone', x: Math.cos(w) * 4.6, z: Math.sin(w) * 4.6, y: this.y }; }
    let b = null, bd = 260;
    const andere = r.lebend.filter((p) => p.jaeger && p !== t && p.team !== t.team && p.hirn.ziel?.art === 'krone');
    for (const o of this.splitter.values()) { const d = Math.hypot(o.x - t.k.x, o.z - t.k.z); if (d < bd && !andere.some((p) => p.hirn.ziel.id === o.id && Math.hypot(o.x - p.k.x, o.z - p.k.z) < d) && (t.hirn.gemieden.get(o.id) || 0) < r.zeit) { bd = d; b = o; } }
    return b && { art: 'krone', id: b.id, x: b.x, y: b.y, z: b.z };
  }

  rang() {
    const teams = new Map();
    for (const t of this.r.alle) { const g = teams.get(t.team) || { team: t.team, w: (this.zeiten.get(t.team) || 0) * 1e6 }; g.w += t.stat.splitter * 1000 + t.stat.ausschaltungen; teams.set(t.team, g); }
    return [...teams.values()].sort((a, b) => b.w - a.w).map((g) => g.team);
  }

  ende(team) {
    const { r } = this, rang = [team, ...this.rang().filter((x) => x !== team)], sieger = r.alle.filter((t) => t.team === team);
    r.phase = 'ende';
    r.zeit = 0;
    r.sieger = team;
    this.schluss = true;
    for (const t of r.alle) { t.platz = rang.indexOf(t.team) + 1; t.wieder = 0; }
    for (const t of sieger) if (t.lebt) { t.emote = t.kos.sieg; if (t.sitz) r.aussteigen(t); }
    r.ereignis({ e: 'sieg', team, namen: sieger.map((p) => p.name), ids: sieger.map((p) => p.id) });
    for (const t of [...r.alle]) if (!t.bot) r.abrechnen(t);
  }

  bild(t) {
    let best = null, bw = 0;
    for (const [team, w] of this.zeiten) if (team !== t.team && w > bw) { bw = w; best = team; }
    const k = this.krone;
    return { s: [...this.splitter.values()].map((o) => [o.id, o.x, o.y, o.z]), k: k ? [k.traeger?.id || 0, k.x, k.y, k.z, k.steht ? 1 : 0, k.traeger?.team === t.team ? 1 : 0] : 0, n: t.splitter, z: r1(this.zeiten.get(t.team) || 0), g: r1(bw), gn: best ? this.r.alle.find((p) => p.team === best)?.name : '', f: r1(t.schmiede / KRONE.schmieden), r: Math.max(0, Math.round(KRONE.dauer - this.r.zeit)) };
  }
}
