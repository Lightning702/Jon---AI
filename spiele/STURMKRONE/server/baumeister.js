import { bauschluessel, darfBauen, bauplatz } from '../gemeinsam/bauen.js';
import { STOFFE } from '../gemeinsam/teile.js';

const SEITEN = [[0, 1], [1, 0], [0, -1], [-1, 0]];
const TUER = 18, GRENZE = 1500;
const zelle = (x) => Math.floor(x / 4) * 4 + 2;
const seite = (dx, dz) => (Math.abs(dx) > Math.abs(dz) ? (dx > 0 ? 1 : 3) : dz > 0 ? 0 : 2);
const wand = (c, i) => ({ x: c.x + SEITEN[i][0] * 2, y: c.y, z: c.z + SEITEN[i][1] * 2, d: i % 2 });
const neben = (c, i, n = 1, hoch = 0) => ({ x: c.x + SEITEN[i][0] * 4 * n, y: c.y + hoch * 3, z: c.z + SEITEN[i][1] * 4 * n });
const rampe = (c, i, hoch = false) => ({ ...c, d: (i + 2) % 4, hoch });

export class Baumeister {
  constructor(r, t, stufe) {
    Object.assign(this, { r, t, bau: stufe.bau, tempo: stufe.tempo, liste: [], uhr: 0, ruhe: 0, bis: 0, platz: null, kiste: null, turm: null, steg: null, sprung: null });
  }

  stoff(n = 1) {
    const m = this.t.mat;
    return STOFFE.filter((s) => m[s] >= 10).sort((a, b) => m[b] - m[a]).find((s) => m[s] >= 10 * n);
  }

  vorrat() { const m = this.t.mat; return m.holz + m.stein + m.metall; }
  hier() { const k = this.t.k; return { x: zelle(k.x), y: Math.floor((k.y + 0.45) / 3) * 3, z: zelle(k.z) }; }
  darf(f, p) { return darfBauen(p, f, this.r.raum, this.r.plan); }
  bereit() { return !this.liste.length && this.ruhe < this.r.zeit && this.t.k.boden && !this.t.k.wasser && this.r.plan.size < GRENZE && !!this.stoff(); }

  planen(liste, dauer, platz = null) {
    this.liste = liste;
    this.bis = this.r.zeit + dauer;
    this.platz = platz && { ...platz, bis: this.r.zeit + platz.dauer };
    this.ruhe = this.r.zeit + this.r.z.von(2.2, 5);
    this.kiste = this.turm = this.steg = this.sprung = null;
    this.uhr = 0;
    return true;
  }

  stand(c, i, dauer) { return { x: c.x + SEITEN[i][0] * 0.9, z: c.z + SEITEN[i][1] * 0.9, q: SEITEN[i], dauer }; }

  deckung(dx, dz) {
    const { r, t } = this, i = seite(dx, dz), [ax, az] = SEITEN[i], c = this.hier();
    const rand = 2 - (ax ? (t.k.x - c.x) * ax : (t.k.z - c.z) * az), ort = rand < 0.5 ? neben(c, i) : c;
    if (!this.darf('wand', wand(ort, i))) return false;
    const l = [{ f: 'wand', p: wand(ort, i) }], hoch = r.z() < this.bau * 0.8 && this.vorrat() >= 20 && this.darf('rampe', rampe(ort, i));
    if (hoch) l.push({ f: 'rampe', p: rampe(ort, i), wart: r.z.von(0.4, 1.6) });
    this.planen(l, 4, hoch ? this.stand(ort, i, r.z.von(3, 6)) : { x: t.k.x, z: t.k.z, q: [az, ax], dauer: r.z.von(0.7, 1.8) });
    if (hoch) this.steg = { ...ort, i };
    return true;
  }

  angriff(dx, dz) {
    const { r } = this, i = seite(dx, dz), c = this.hier(), n = this.vorrat() >= 40 && r.z() < this.bau * 0.6 ? 2 : 1;
    if (!this.darf('rampe', rampe(neben(c, i), i))) return false;
    const l = [];
    for (let q = 0; q < n; q++) { const o = neben(c, i, q + 1, q); l.push({ f: 'rampe', p: rampe(o, i) }, { f: 'wand', p: wand(o, i) }); }
    return this.planen(l, 5, this.stand(neben(c, i, n), i, 2.5 + n * 1.6));
  }

  einmauern(dx, dz, dach = false) {
    const { r } = this, i = seite(dx, dz), c = this.hier(), l = [0, 1, 3, 2].map((q) => ({ f: 'wand', p: wand(c, (i + q) % 4) })).filter((s) => !r.plan.has(bauschluessel('wand', s.p)));
    if (r.raum.decke(this.t.k.x, this.t.k.z, this.t.k.y + 0.2, 0.3, 1.8) < c.y + 6.5 || l.some((s) => !this.darf('wand', s.p))) return false;
    if (dach) l.push({ f: 'dach', p: { ...c, y: c.y + 3, d: 0 } });
    this.planen(l, 5);
    this.kiste = { ...c, dach };
    return true;
  }

  hochbauen(dx, dz, stock) {
    const { r } = this, i = seite(dx, dz), c = this.hier(), l = [];
    if (!this.einmauern(dx, dz)) return false;
    for (let q = 0; q < stock; q++) {
      const o = { ...c, y: c.y + q * 3 };
      if (q) for (const w of [0, 1, 3, 2]) l.push({ f: 'wand', p: wand(o, (i + w) % 4) });
      l.push({ f: 'rampe', p: rampe(o, i, q > 0) });
    }
    this.planen([...this.liste, ...l], 4 + stock * 5, this.stand(c, i, r.z.von(12, 24)));
    this.turm = { ...c, i };
    return true;
  }

  hinueber(gier) {
    const { r, t } = this;
    if (!this.stoff() || !t.k.boden || r.plan.size > GRENZE) return false;
    const p = bauplatz({ ...t.k, gier, neig: 0 }, 'rampe', 0, r.raum, r.plan);
    return !!r.bauen(t, 'rampe', this.stoff(), 0, p);
  }

  drin(c) { const k = this.t.k; return !!c && zelle(k.x) === c.x && zelle(k.z) === c.z && k.y > c.y - 1; }

  hinaus(dx, dz, kampf = false) {
    const { r, t, kiste: c } = this, h = this.turm || this.steg;
    this.liste = [];
    this.platz = this.kiste = this.turm = this.steg = null;
    if (h) { if (this.drin(h)) this.sprung = { x: h.x + SEITEN[h.i][0] * 5.5, z: h.z + SEITEN[h.i][1] * 5.5, bis: r.zeit + 2.2 }; return; }
    if (!this.drin(c)) return;
    const i = seite(dx, dz);
    if (kampf && !c.dach && this.stoff()) { this.planen([{ f: 'rampe', p: rampe({ x: c.x, y: c.y, z: c.z }, i) }], 2, this.stand(c, i, r.z.von(3, 6))); this.steg = { ...c, i }; return; }
    for (const q of [0, 1, 3, 2]) {
      const w = r.plan.get(bauschluessel('wand', wand(c, (i + q) % 4)));
      if (!w || r.aendern(t, w.id, TUER)) return;
    }
  }

  schritt(dt) {
    const { r, t, liste } = this, k = t.k;
    this.uhr -= dt;
    if (this.platz && r.zeit > this.platz.bis && !this.turm) this.platz = null;
    if (this.sprung && (r.zeit > this.sprung.bis || Math.hypot(this.sprung.x - k.x, this.sprung.z - k.z) < 1)) this.sprung = null;
    if (!liste.length) return 0;
    const s = liste[0], m = this.stoff();
    if (!m || r.zeit > this.bis || Math.hypot(s.p.x - k.x, s.p.z - k.z) > 9) { this.liste = []; return 0; }
    if (this.uhr > 0) return 0;
    if (s.wart) { this.uhr = s.wart; s.wart = 0; return 0; }
    if (s.p.hoch && (k.boden || k.vy > 3)) return k.boden ? 16 : 0;
    liste.shift();
    this.uhr = this.tempo * r.z.von(0.8, 1.3);
    r.bauen(t, s.f, m, 0, s.p);
    return 0;
  }
}
