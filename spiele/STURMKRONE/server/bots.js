import { TEILE } from '../gemeinsam/teile.js';
import { WAFFEN, HEILUNG } from '../gemeinsam/katalog.js';
import { auge } from '../gemeinsam/bewegung.js';
import { Baumeister } from './baumeister.js';

const VOR = 'Nebel Funken Mond Sturm Pixel Turbo Waffel Donner Karamell Frost Salz Komet Brezel Glut Schatten Limo Kiesel Rost Honig Blitz Wolken Pfeffer Kupfer Zimt Radio Kaktus Lava Minz Eulen Keks'.split(' ');
const NACH = 'fuchs dachs held hexe jäger kapitän marder rabe igel ritter luchs otter falke bär wolf eule krabbe hase biber drache käfer panda lama hai'.split(' ');
export const botname = (z, i) => z.aus(VOR) + z.aus(NACH) + (z() < 0.4 ? String(z.ganz(99)) : '');

const STUFE = [
  { blick: 34, reakt: 1.7, streu: 0.21, dreh: 2.6, bau: 0.35, tempo: 0.6 },
  { blick: 45, reakt: 1.1, streu: 0.13, dreh: 3.5, bau: 0.5, tempo: 0.45 }, { blick: 62, reakt: 0.75, streu: 0.085, dreh: 5, bau: 0.7, tempo: 0.32 },
  { blick: 80, reakt: 0.5, streu: 0.055, dreh: 7, bau: 0.85, tempo: 0.22 }, { blick: 100, reakt: 0.3, streu: 0.03, dreh: 10, bau: 0.95, tempo: 0.15 },
];
const ENG = 26;
const weg = (a, b, x, z) => Math.hypot(a - x, b - z);

export function landeplaetze(r) {
  const { z } = r, orte = [...r.welt.funde, ...r.truhen.map((c) => [c.x, c.y, c.z])].filter(([x, , y]) => Math.hypot(x, y) < 410), frei = orte.map(() => 160), teams = new Map();
  if (!orte.length) return;
  for (const t of r.alle) if (t.bot) { if (!teams.has(t.team)) teams.set(t.team, []); teams.get(t.team).push(t); }
  for (const l of teams.values()) {
    let b = null, bw = -1;
    orte.forEach((f, i) => { const w = frei[i] * z.von(0.75, 1); if (w > bw) { bw = w; b = f; } });
    orte.forEach((f, i) => { frei[i] = Math.min(frei[i], weg(f[0], f[2], b[0], b[2])); });
    const um = orte.filter((f) => f !== b && weg(f[0], f[2], b[0], b[2]) < 28);
    l.forEach((t, i) => { const f = (i && z.aus(um)) || b; t.hirn.landen = [f[0] + z.von(-4, 4), f[2] + z.von(-4, 4)]; });
  }
}
const winkel = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

export class BotHirn {
  constructor(runde, t, schwere) {
    this.r = runde;
    this.t = t;
    this.z = runde.z;
    const w = this.z.gewicht([[6, 3, 1, 0, 0], [2, 5, 3, 1, 0], [0, 1, 4, 4, 1.5], [0, 0, 2, 4, 4]][schwere].map((g, i) => [i, g]));
    this.k = STUFE[w];
    this.eingabe = { t: 0, gier: 0, neig: 0 };
    this.genau = false;
    this.uhr = this.z() * 0.4;
    this.sprung = this.z.von(0.08, 0.9);
    this.ort = this.z.gewicht(runde.welt.orte.filter((o) => o.id !== 'spiegelsee').map((o) => [o, o.geheim ? 0.6 : o.beute]));
    const a = this.z() * 6.3, d = Math.sqrt(this.z()) * this.ort.r * 0.95;
    this.landen = [this.ort.x + Math.cos(a) * d, this.ort.z + Math.sin(a) * d];
    if (this.z() < 0.42 && runde.welt.funde.length) {
      const f = this.z() < 0.7 ? this.z.aus(runde.welt.funde.slice(-34)) : this.z.aus(runde.truhen.map((c) => [c.x, c.y, c.z]));
      this.landen = [f[0] + this.z.von(-9, 9), f[2] + this.z.von(-9, 9)];
    }
    this.mut = this.z.von(0.45, 1.1);
    this.ziel = null;
    this.feind = null;
    this.seit = 0;
    this.klemmt = 0;
    this.alt = [0, 0];
    this.umweg = 0;
    this.gemieden = new Map();
    this.wut = this.z.von(0.5, 1.3);
    this.bau = new Baumeister(runde, t, this.k);
  }

  andere(weit) {
    const { r, t } = this, { x, z } = t.k;
    return r.lebend.filter((p) => p !== t && p.team !== t.team && !p.imFlug && Math.abs(p.k.x - x) < weit && Math.abs(p.k.z - z) < weit);
  }

  enge(x, z, l) {
    let s = 0;
    for (const p of l) {
      const g = p.hirn?.ziel, d = Math.min(weg(p.k.x, p.k.z, x, z), g ? weg(g.x, g.z, x, z) : 1e9);
      if (d < ENG) s += 1 - d / ENG;
    }
    return s;
  }

  freierPlatz(n, ziehen, scheu = 0.2) {
    const { r, t } = this, l = this.andere(1e4);
    let b = null, bw = -1e9;
    for (let i = 0; i < n; i++) {
      const [x, z] = ziehen(i);
      if (r.welt.g.roh(x, z) < 1) continue;
      let m = 110;
      for (const p of l) { const g = p.hirn?.ziel; m = Math.min(m, weg(p.k.x, p.k.z, x, z), g ? weg(g.x, g.z, x, z) : 1e9); }
      const w = m - weg(t.k.x, t.k.z, x, z) * scheu;
      if (w > bw) { bw = w; b = [x, z]; }
    }
    return b || ziehen(0);
  }

  imFlug() {
    const f = this.r.flug, dx = this.landen[0] - f.x, dz = this.landen[1] - f.z;
    const vorn = dx * f.dx + dz * f.dz;
    if (f.t > 2 && (vorn < 60 + this.sprung * 60 || f.t > f.dauer * (0.62 + this.sprung * 0.3)) && Math.hypot(f.x, f.z) < 430) this.r.abspringen(this.t);
  }

  getroffen(von) {
    if (von && von !== this.t && von.lebt) {
      if (!this.feind || !this.feind.lebt || this.z() < 0.5) { this.feind = von; this.seit = this.r.zeit; this.gesehen = this.r.zeit; }
      this.angst = this.r.zeit;
    }
  }

  sieg() {
    this.feind = null;
    this.ziel = null;
    if (this.z() < 0.18) this.r.emote(this.t, 'emote_jubel');
  }

  waffe() {
    const { t } = this, d = this.feind ? Math.hypot(this.feind.k.x - t.k.x, this.feind.k.z - t.k.z) : 20;
    let b = 0, bw = 0;
    t.inv.forEach((s, i) => {
      const a = s && WAFFEN[s.art];
      if (!a || (s.mag <= 0 && t.mun[a.mun] <= 0)) return;
      let w = 1 + s.stufe * 0.25;
      if (s.art === 'schrotflinte') w *= d < 12 ? 3 : 0.2;
      else if (s.art === 'mp') w *= d < 25 ? 2 : 0.6;
      else if (s.art === 'sturmgewehr') w *= d < 60 ? 2 : 1.6;
      else if (s.art === 'scharfschuetze') w *= d > 45 ? 3 : 0.25;
      else if (s.art === 'raketenwerfer') w *= d > 9 && d < 60 ? 1.4 : 0.05;
      if (s.mag <= 0) w *= 0.4;
      if (w > bw) { bw = w; b = i + 1; }
    });
    return b;
  }

  denken(dt) {
    const { r, t, k, z } = this;
    this.uhr -= dt;
    if (this.uhr <= 0) {
      let nah = 1e9;
      for (const p of r.alle) if (p.senden) { const o = r.standort(p); nah = Math.min(nah, Math.hypot(o.x - t.k.x, o.z - t.k.z)); }
      this.genau = nah < 90;
      this.uhr = nah < 120 ? 0.15 : nah < 280 ? 0.35 : 0.7;
      this.umschauen();
      this.entscheiden();
    }
    this.lenken(dt);
  }

  umschauen() {
    const { r, t, k, z } = this;
    if (t.k.modus === 'luft') return;
    if (this.feind && (!this.feind.lebt || this.feind.imFlug || r.zeit - this.gesehen > 6)) this.feind = null;
    let b = null, bd = k.blick * this.mut * Math.min(1, 0.32 + r.zeit / 420);
    const o = auge(t.k), soll = r.krone ? r.plaetze * 0.93 : r.plaetze * 0.97 * (r.modus === 'schnell' ? Math.exp(-Math.max(0, r.zeit - 22) / 80) : Math.exp(-Math.max(0, r.zeit - 45) / 165));
    const friedlich = r.lebend.length < soll && r.zeit - (this.angst || -9) > 5;
    this.friedlich = friedlich;
    if (friedlich && this.feind?.bot && r.krone?.krone?.traeger !== this.feind) this.feind = null;
    for (const p of r.lebend) {
      if (p === t || p.imFlug || p.team === t.team || p.k.modus === 'luft') continue;
      if (friedlich && p.bot && !(t.jaeger && r.krone.krone?.traeger === p)) continue;
      const dx = p.k.x - t.k.x, dz = p.k.z - t.k.z, d = Math.hypot(dx, dz);
      const offen = Math.abs(winkel(Math.atan2(dx, dz) - t.k.gier)) < 1.15 || d < 9;
      if (!p.bot && p !== this.feind && r.lebend.reduce((n, q) => n + (q.bot && q !== t && q.hirn.feind === p ? 1 : 0), 0) >= r.hilfe.jaeger) continue;
      const w = d * (p.bot || r.duell ? 1 : r.hilfe.scheu) * (p === this.feind ? 0.6 : 1) * (p.schiesst > 0 ? 0.6 : 1) * (p.k.duck ? 1.5 : 1);
      if (!offen || w > bd) continue;
      if (r.raum.sicht(o, [p.k.x, p.k.y + 1.3, p.k.z])) { b = p; bd = w; }
    }
    if (b) {
      if (this.feind !== b) { this.feind = b; this.seit = r.zeit; }
      this.gesehen = r.zeit;
      this.sieht = true;
    } else {
      this.sieht = false;
      if (r.duell && !this.horcht) { const g = r.lebend.find((p) => p !== t); if (g) this.horcht = { x: g.k.x + z.von(-7, 7), z: g.k.z + z.von(-7, 7), bis: r.zeit + 3 }; }
      if (!this.feind) for (const g of r.geraeusche) {
        if ((friedlich && g.wer?.bot) || g.wer === t || r.takt - g.takt > 30 || !g.wer?.lebt || g.wer.team === t.team) continue;
        const d = Math.hypot(g.x - t.k.x, g.z - t.k.z);
        if (d < g.weit && !this.horcht && (g.n || 0) < 2 && z() < 0.05 * this.wut && this.waffe()) { g.n = (g.n || 0) + 1; this.horcht = { x: g.x + z.von(-8, 8), z: g.z + z.von(-8, 8), bis: r.zeit + 9 }; }
      }
      if (this.horcht && r.zeit > this.horcht.bis) this.horcht = null;
    }
  }

  entscheiden() {
    const { r, t, z } = this, k = t.k, s = r.sturm;
    if (k.modus === 'luft') return;
    const d = Math.hypot(k.x - s.x2, k.z - s.z2);
    const fern = Math.hypot(k.x - s.x, k.z - s.z);
    const zeit = s.zieht ? 0 : s.rest, eile = d > s.r2 && (fern > s.r - 25 || zeit < Math.max(12, (d - s.r2) / 6 + 6));
    this.eile = eile;
    const w = this.waffe(), bau = this.bau;
    if (eile && !(this.feind && this.sieht && fern < s.r - 5)) {
      if (!this.ziel || this.ziel.art !== 'zone' || this.ziel.nr !== s.nr) {
        const a = Math.atan2(k.x - s.x2, k.z - s.z2), [x, y] = this.freierPlatz(12, () => { const w = a + z.von(-1.3, 1.3), q = s.r2 * Math.sqrt(z.von(0.05, 0.85)); return [s.x2 + Math.sin(w) * q, s.z2 + Math.cos(w) * q]; }, 0.35);
        this.ziel = { art: 'zone', nr: s.nr, x, z: y };
      }
      this.modus = 'laufen';
    } else if (this.feind && w && !(t.leben < 45 && !this.sieht && r.zeit - this.gesehen > 0.8 && this.heilung() >= 0)) this.modus = 'kampf';
    else if (this.lager > r.zeit && !this.feind && bau.turm) this.modus = 'lager';
    else if (this.feind && this.bedroht()) this.modus = 'flucht';
    else {
      const heil = this.heilung();
      if (heil >= 0 && (t.leben < 85 || t.schild < 50)) { this.modus = 'heilen'; this.heil = heil; } else {
        this.modus = 'suchen';
        const auftrag = r.krone && (w || t.splitter) && r.krone.auftrag(t);
        if (auftrag) this.ziel = auftrag;
        else if (this.horcht) this.ziel = { art: 'horchen', ...this.horcht };
        else if (w && this.friedlich && (this.weichUhr || 0) < r.zeit && this.andere(20).length) {
          this.weichUhr = r.zeit + z.von(6, 11);
          this.ziel = this.streifen(28, 85);
        } else if (!this.ziel || !this.gueltig(this.ziel)) { if (this.lagern(d)) this.modus = 'lager'; else this.ziel = this.suchen(); }
      }
    }
    if (this.modus === 'suchen' && t.mat.holz + t.mat.stein < 40 + this.k.bau * 130 && this.ziel?.art !== 'ernten' && this.ziel?.art !== 'krone' && z() < 0.3) {
      const f = r.raum.nahe(k.x - 16, k.z - 16, k.x + 16, k.z + 16).find((f) => TEILE[f.teil.t].natur && Math.abs(f.y0 - k.y) < 2);
      if (f) this.ziel = { art: 'ernten', teil: f.teil, x: f.teil.x, z: f.teil.z, bis: r.zeit + 9 };
    }
  }

  heilung() { return this.t.inv.findIndex((x) => x && HEILUNG[x.art] && this.r.heilbar(this.t, x.art)); }

  lagern(d) {
    const { r, t, z, bau } = this, k = t.k;
    if (r.duell || r.sturm.nr < 1 || d > r.sturm.r2 * 0.9 || (this.lagerRuhe || 0) > r.zeit || !bau.bereit() || Math.hypot(k.x, k.z) < 12) return false;
    this.lagerRuhe = r.zeit + z.von(12, 30);
    const v = bau.vorrat(), w = z() * 6.3;
    if (v < 60 || z() > this.k.bau * 0.75 || !bau.hochbauen(Math.sin(w), Math.cos(w), v >= 120 && z() < this.k.bau ? 2 : 1)) return false;
    this.lager = r.zeit + z.von(14, 28);
    this.ziel = null;
    return true;
  }

  streifen(von, bis) {
    const { r, t, z } = this, s = r.sturm;
    if (r.duell) { const w = z() * 6.3, q = z.von(4, 32); return { art: 'streifen', x: Math.sin(w) * q, z: Math.cos(w) * q, bis: r.zeit + 12 }; }
    const [x, y] = this.freierPlatz(14, () => { for (let i = 0; i < 6; i++) { const w = z() * 6.3, q = z.von(von, bis), a = t.k.x + Math.sin(w) * q, b = t.k.z + Math.cos(w) * q; if (weg(a, b, s.x2, s.z2) < Math.max(s.r2 * 0.92, 12)) return [a, b]; } const w = z() * 6.3, q = Math.sqrt(z()) * s.r2 * 0.85; return [s.x2 + Math.sin(w) * q, s.z2 + Math.cos(w) * q]; });
    return { art: 'streifen', x, z: y, bis: r.zeit + 40 };
  }

  bedroht() {
    const { r, t } = this, f = this.feind, d = Math.hypot(f.k.x - t.k.x, f.k.z - t.k.z);
    if (!f.lebt) return false;
    if (r.zeit - (this.angst || -9) < 4) return true;
    const h = r.halt(f);
    return this.sieht && ((h && WAFFEN[h.art] && d < 22) || d < 3);
  }

  gueltig(g) {
    const { r } = this;
    if (g.bis && r.zeit > g.bis) return false;
    if (g.art === 'beute') return r.beute.has(g.id);
    if (g.art === 'truhe') return !g.o.auf;
    if (g.art === 'ernten') return r.raum.teile.has(g.teil.id);
    if (g.art === 'zone' || g.art === 'krone') return false;
    return Math.hypot(g.x - this.t.k.x, g.z - this.t.k.z) > 3;
  }

  suchen() {
    const { r, t, z } = this, k = t.k;
    let b = null, bw = 75;
    const l = this.andere(85), waffen = t.inv.filter((x) => x && WAFFEN[x.art]).length, voll = !t.inv.includes(null);
    const pr = (o, w, was) => {
      let d = Math.hypot(o.x - k.x, (o.y - k.y) * 2.5, o.z - k.z) * w;
      if (d < bw) d *= 1 + this.enge(o.x, o.z, l) * (waffen ? 1.6 : 0.6);
      if (d < bw && (this.gemieden.get(o.id) || 0) < r.zeit && Math.hypot(o.x - r.sturm.x, o.z - r.sturm.z) < r.sturm.r - 4) { bw = d; b = was(o, d); }
    };
    for (const o of r.beute.values()) {
      if (Math.abs(o.x - k.x) > 45 || Math.abs(o.z - k.z) > 45) continue;
      const wa = !!WAFFEN[o.art];
      if (wa && (waffen >= 3 || voll)) continue;
      if (!wa && HEILUNG[o.art] && voll && !t.inv.some((x) => x?.art === o.art && x.menge < HEILUNG[o.art].stapel)) continue;
      pr(o, wa && !waffen ? 0.35 : wa ? 0.8 : 1, (q, d) => ({ art: 'beute', id: q.id, x: q.x, y: q.y, z: q.z, bis: r.zeit + 6 + d / 3 }));
    }
    for (const c of r.truhen) if (!c.auf) pr(c, 0.6, (q, d) => ({ art: 'truhe', id: q.id, o: q, x: q.x, y: q.y, z: q.z + 0.9, bis: r.zeit + 8 + d / 3 }));
    if (b) return b;
    return this.streifen(45, 150);
  }

  wegpunkt(x, zz, y) {
    const { r, t } = this, k = t.k;
    const d = Math.hypot(x - k.x, zz - k.z);
    let ax = x, az = zz, ay = y;
    if (d > 34) { ax = k.x + ((x - k.x) / d) * 30; az = k.z + ((zz - k.z) / d) * 30; ay = undefined; }
    const w = this.weg;
    const alt = !w || Math.hypot(w.zx - x, w.zz - zz) > 4 || w.i >= w.l.length || r.zeit > w.bis;
    if (alt && (this.wegRuhe || 0) < r.zeit) {
      const l = r.wege.suchen(k, { x: ax, y: ay, z: az }, this.klemmt > 2 ? 900 : 450);
      if (l === undefined) this.wegRuhe = r.zeit + 0.1;
      else {
        this.wegRuhe = r.zeit + 0.8;
        this.weg = { l, i: 1, zx: x, zz, bis: r.zeit + 7, da: l.da };
        if (d <= 34 && !l.da && l.length < 3 && this.ziel?.id) { this.gemieden.set(this.ziel.id, r.zeit + 45); this.ziel = null; }
      }
    }
    const g = this.weg;
    if (!g) return [x, 0, zz];
    while (g.i < g.l.length && Math.hypot(g.l[g.i][0] - k.x, g.l[g.i][2] - k.z) < 0.55) g.i++;
    return g.i < g.l.length ? g.l[g.i] : g.da ? [x, 0, zz] : [ax, 0, az];
  }

  hin(p, gier, dt) {
    const { r, t } = this, k = t.k;
    if (p.q && r.zeit > (p.uhr || 0)) { p.uhr = r.zeit + r.z.von(0.7, 1.6); p.v = r.z.von(-1.1, 1.1); }
    const x = p.x + (p.q ? p.q[1] * p.v : 0) - k.x, z = p.z + (p.q ? p.q[0] * p.v : 0) - k.z, d = Math.hypot(x, z);
    if (d < 0.35) return 0;
    const w = Math.atan2(x, z) - gier, c = Math.cos(w), s = Math.sin(w);
    return (c > 0.38 ? 1 : c < -0.38 ? 2 : 0) | (s > 0.38 ? 4 : s < -0.38 ? 8 : 0);
  }

  lenken(dt) {
    const { r, t, z } = this, k = t.k, e = this.eingabe;
    let tasten = 0, gier = k.gier, neig = 0;
    if (k.modus === 'luft') {
      const dx = this.landen[0] - k.x, dz = this.landen[1] - k.z;
      e.gier = Math.atan2(dx, dz);
      e.neig = k.gleiter ? 0 : -0.5;
      const d = Math.hypot(dx, dz), hoch = k.y - Math.max(0, r.welt.g.roh(k.x, k.z));
      e.t = (d > 4 ? 1 : 0) | (!k.gleiter && !(e.t & 16) && hoch > 66 && d > 110 + (hoch - 62) * 0.5 ? 16 : 0);
      return;
    }
    const bau = this.bau;
    if (bau.kiste || bau.turm || bau.steg) {
      const g = this.feind || this.ziel, q = this.feind ? this.feind.k : this.ziel || { x: r.sturm.x2, z: r.sturm.z2 };
      if (this.modus === 'kampf' ? !!bau.kiste && !bau.liste.length && !bau.turm : this.modus !== 'heilen' && this.modus !== 'lager') bau.hinaus(q.x - k.x, q.z - k.z, !!g && this.modus === 'kampf');
    }
    tasten |= bau.schritt(dt);
    if (t.sitz) r.aussteigen(t);
    if (r.phase === 'ende') { e.t = 0; return; }
    if (t.laedt === null && t.slot && !this.feind) { const w = r.halt(t); if (w && WAFFEN[w.art] && w.mag < WAFFEN[w.art].magazin * 0.5) tasten |= 512; }
    const zu = (x, zz, schnell = true, y = undefined) => {
      const p = this.wegpunkt(x, zz, y);
      gier = Math.atan2(p[0] - k.x, p[2] - k.z);
      tasten |= 1 | (schnell ? 64 : 0);
    };
    if (this.modus === 'kampf' && this.feind) {
      const f = this.feind, dx = f.k.x - k.x, dz = f.k.z - k.z, d = Math.hypot(dx, dz) || 1;
      const w = this.waffe();
      if (w && w !== t.slot && !t.laedt) r.waehlen(t, w);
      const h = r.halt(t), a = h && WAFFEN[h.art];
      this.zitter = this.zitter || [0, 0];
      const q = Math.min(1, dt * 3);
      this.zitter[0] += (z.von(-1, 1) * this.k.streu * 2.2 - this.zitter[0]) * q * 2;
      this.zitter[1] += (z.von(-1, 1) * this.k.streu * 1.3 - this.zitter[1]) * q * 2;
      const vor = Math.min(0.25, d / 300);
      gier = Math.atan2(dx + f.k.vx * vor, dz + f.k.vz * vor) + this.zitter[0];
      neig = Math.atan2(f.k.y + (f.k.duck ? 0.75 : 1.15) - (k.y + (k.duck ? 1.03 : 1.58)), d) + this.zitter[1];
      const bereit = r.zeit - this.seit > this.k.reakt;
      const nah = a ? (h.art === 'schrotflinte' ? 7 : h.art === 'mp' ? 14 : h.art === 'scharfschuetze' ? 60 : 26) : 2;
      this.seitUhr = (this.seitUhr || 0) - dt;
      if (this.seitUhr <= 0) { this.seitUhr = z.von(0.5, 1.6); this.seite = z() < 0.5 ? 4 : 8; this.hocken = z() < 0.22; }
      const zurMitte = bau.platz || bau.sprung;
      if (zurMitte) tasten |= this.hin(zurMitte, gier, dt);
      else if (!this.sieht) {
        zu(f.k.x, f.k.z, true, f.k.y);
        if (d < 9 && this.weg && !this.weg.da && this.k.bau > 0.4) { gier = Math.atan2(dx, dz); neig = 0; r.waehlen(t, 0); tasten |= 128; }
      } else {
        tasten |= this.seite;
        if (d > nah * 1.2) tasten |= 1; else if (d < nah * 0.5) tasten |= 2;
        if (this.hocken && d > 15) tasten |= 32;
        if (d < 12 && z() < dt * 0.8) tasten |= 16;
      }
      if (d > 18) tasten |= 256;
      if (bereit && this.sieht && a && Math.abs(winkel(gier - k.gier)) < 0.22) tasten |= 128;
      if (h && a && h.mag <= 0) tasten |= 512;
      if (d > 4 && bau.bereit()) {
        if (r.zeit - (this.angst || -9) < 0.6) { if (z() < this.k.bau) bau.deckung(dx, dz); else bau.ruhe = r.zeit + z.von(1.5, 3); } else if (this.sieht && d > 9 && d < 48 && z() < dt * this.k.bau * 0.4) bau.angriff(dx, dz);
      }
    } else if (this.modus === 'flucht' && this.feind) {
      zu(k.x * 2 - this.feind.k.x + (this.seite === 4 ? 6 : -6), k.z * 2 - this.feind.k.z);
      if (Math.hypot(this.feind.k.x - k.x, this.feind.k.z - k.z) < 3) { zu(this.feind.k.x, this.feind.k.z); r.waehlen(t, 0); tasten |= 128; }
      if (z() < dt * 0.5) this.feind = null;
    } else if (this.modus === 'heilen') {
      if (!bau.kiste && !bau.turm && bau.bereit() && bau.vorrat() >= 40) {
        const f = this.feind, neu = f || r.zeit - (this.angst || -99) < 14, w = z() * 6.3;
        if (z() < (neu ? 0.4 + this.k.bau * 0.6 : this.k.bau * 0.3)) bau.einmauern(f ? f.k.x - k.x : Math.sin(w), f ? f.k.z - k.z : Math.cos(w), bau.vorrat() >= 50 && z() < this.k.bau - 0.3);
        else bau.ruhe = r.zeit + 8;
      }
      if (t.slot !== this.heil + 1) r.waehlen(t, this.heil + 1);
      tasten |= t.heilt ? 32 : 128;
      gier = k.gier;
    } else if (this.modus === 'lager') {
      gier = k.gier + dt * Math.sin(r.zeit * 0.5 + t.id) * 2.4;
      neig = -0.12;
      if (bau.platz) tasten |= this.hin(bau.platz, k.gier, dt);
      if (t.slot === 0) { const w = this.waffe(); if (w) r.waehlen(t, w); }
    } else if (bau.sprung) {
      gier = Math.atan2(bau.sprung.x - k.x, bau.sprung.z - k.z);
      tasten |= 65;
    } else if (this.ziel) {
      const g = this.ziel, d = Math.hypot(g.x - k.x, g.z - k.z);
      if (g.art === 'beute' && d < 2.2 && Math.abs(g.y - k.y) < 2.4) { if (!r.nehmen(t, g.id)) this.gemieden.set(g.id, r.zeit + 40); this.ziel = null; } else if (g.art === 'truhe' && d < 2.2 && Math.abs(g.y - k.y) < 2.4) { r.oeffnen(t, g.id); this.ziel = null; this.uhr = 0.8; } else if (g.art === 'ernten' && d < 2.3) {
        gier = Math.atan2(g.x - k.x, g.z - k.z);
        r.waehlen(t, 0);
        tasten |= 128;
        neig = -0.25;
      } else if (d > 0.8 || (g.y !== undefined && Math.abs(g.y - k.y) > 2)) zu(g.x, g.z, this.eile || d > 6, g.y);
      if (g.art !== 'ernten' && t.slot === 0) { const w = this.waffe(); if (w) r.waehlen(t, w); }
    }
    r.takt % 5 === t.id % 5 && r.selbstNehmen(t);
    if (tasten & 1 && this.modus !== 'kampf') {
      this.klemmUhr = (this.klemmUhr || 0) + dt;
      if (this.klemmUhr > 0.6) {
        const weg = Math.hypot(k.x - this.alt[0], k.z - this.alt[1]);
        if (weg < 0.7) this.weg = null;
        this.klemmt = weg < 0.7 ? this.klemmt + 1 : Math.max(0, this.klemmt - 1);
        this.alt = [k.x, k.z];
        this.klemmUhr = 0;
        if (this.klemmt === 1) this.sprungZeit = r.zeit + 0.1;
        if (this.klemmt === 2 && this.modus !== 'lager' && bau.hinueber(gier)) { this.sprungZeit = 0; this.klemmt = 0; this.weg = null; this.wegRuhe = r.zeit + 1.2; } else if (this.klemmt >= 2) { this.umweg = r.zeit + z.von(0.7, 1.8); this.umSeite = (z() < 0.5 ? 1 : -1) * z.von(0.8, 2.0); }
        if (this.klemmt >= 4) { this.brechen = r.zeit + 2.5; }
        if (this.klemmt >= 8) { if (this.ziel?.id) this.gemieden.set(this.ziel.id, r.zeit + 60); this.ziel = null; this.klemmt = 0; }
      }
      if (this.brechen > r.zeit) { r.waehlen(t, 0); tasten |= 128; } else if (this.umweg > r.zeit) gier += this.umSeite;
      if (this.sprungZeit > r.zeit) tasten |= 16;
    }
    const dg = winkel(gier - k.gier), mg = this.k.dreh * dt * (this.modus === 'kampf' ? 1 : 1.6);
    e.gier = winkel(k.gier + Math.max(-mg, Math.min(mg, dg)));
    e.neig = k.neig + Math.max(-mg, Math.min(mg, neig - k.neig));
    if (Math.abs(dg) > 1.4 && this.modus !== 'kampf') tasten &= ~65;
    e.t = tasten;
  }
}
