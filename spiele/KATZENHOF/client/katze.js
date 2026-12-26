import * as THREE from 'three';
import { stoffmaterial } from '../../STURMKRONE/client/szene/stoffe.js';
import { TIER } from './teile.js';
import { X, Z, T } from './hof.js';
import { FELD_B, FELD_H, KACHEL, SPUREN, frei, fuehrt } from './stand.js';

let STOFF = null;
const V = new THREE.Vector3(), W = new THREE.Vector3();
const HUEFTE = new THREE.Vector3(0, 0.2, -0.13);

export function pfad(s, x0, y0, x1, y1) {
  const a = [Math.floor(x0), Math.floor(y0)], b = [Math.floor(x1), Math.floor(y1)], key = (x, y) => y * FELD_B + x, von = new Map([[key(...a), -1]]), l = [a];
  for (let i = 0; i < l.length; i++) {
    const [x, y] = l[i];
    if (x === b[0] && y === b[1]) {
      const w = [[x1, y1]];
      let k = von.get(key(x, y));
      while (k > 0 && von.get(k) !== -1) { w.unshift([(k % FELD_B) + 0.5, Math.floor(k / FELD_B) + 0.5]); k = von.get(k); }
      return w;
    }
    for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const p = x + u, q = y + v;
      if (p < 0 || q < 0 || p >= FELD_B || q >= FELD_H || von.has(key(p, q)) || !frei(s, p + 0.5, q + 0.5, 0.05)) continue;
      if (u && v && (!frei(s, x + u + 0.5, y + 0.5, 0.05) || !frei(s, x + 0.5, y + v + 0.5, 0.05))) continue;
      von.set(key(p, q), key(x, y));
      l.push([p, q]);
    }
  }
  return null;
}

export class Katze {
  constructor(k, szene) {
    this.k = k;
    STOFF ||= stoffmaterial({ fein: true });
    this.g = new THREE.Group();
    this.leib = new THREE.Group();
    this.g.add(this.leib);
    this.t = {};
    for (const [n, { g, p }] of Object.entries(TIER[k.id])) {
      const o = new THREE.Mesh(g, STOFF);
      o.position.copy(p);
      o.castShadow = o.receiveShadow = true;
      o.userData.p = p;
      this.t[n] = o;
      (n === 'schlaf' ? this.g : this.leib).add(o);
    }
    this.t.schlaf.visible = false;
    szene.add(this.g);
    this.x = k.x / KACHEL + 0.5;
    this.y = k.y / KACHEL + 0.5;
    this.gier = Math.random() * 6;
    this.phase = 0;
    this.uhr = Math.random() * 6;
    this.sitz = 0;
    this.lage = 'sitzen';
    this.warte = 1 + Math.random() * 3;
    this.weg = [];
    this.freude = 0;
    this.v = 0;
  }

  dahin(s, x, y, lage = 'sitzen') {
    const w = pfad(s, this.x, this.y, x, y);
    if (!w) return false;
    this.weg = w;
    this.danach = lage;
    this.lage = 'gehen';
    return true;
  }

  waehlen(s, sp, platz) {
    const k = this.k;
    if (fuehrt(s, k)) {
      const [x, y] = SPUREN[k.id], d = Math.hypot(this.x - x - 0.5, this.y - y - 0.5), fern = Math.hypot(sp.x - this.x, sp.y - this.y);
      if (d < 0.9) { this.lage = 'sitzen'; this.warte = 1; this.blick = [sp.x, sp.y]; return; }
      if (fern > 6 && d < 40) { this.lage = 'sitzen'; this.warte = 0.6; this.blick = [sp.x, sp.y]; return; }
      this.dahin(s, x + 0.5, y + 0.5);
      return;
    }
    if (platz) {
      const d = Math.hypot(this.x - platz[0], this.y - platz[1]);
      if (d < 0.3) { this.lage = platz[2]; this.warte = 4; this.blick = [19.5, 21.5]; return; }
      if (this.dahin(s, platz[0], platz[1], platz[2])) return;
    }
    if (k.herz >= 2 && Math.random() < 0.4 && Math.hypot(sp.x - this.x, sp.y - this.y) < 14) {
      const w = Math.random() * 6.28, x = sp.x + Math.cos(w) * 1.3, y = sp.y + Math.sin(w) * 1.3;
      if (frei(s, x, y) && this.dahin(s, x, y)) return;
    }
    for (let i = 0; i < 12; i++) {
      const x = 4 + Math.random() * (FELD_B - 8), y = 4 + Math.random() * (FELD_H - 8);
      if (Math.hypot(x - this.x, y - this.y) < 11 && frei(s, x, y, 0.3) && this.dahin(s, x, y, Math.random() < 0.3 ? 'schlafen' : 'sitzen')) return;
    }
    this.warte = 2;
  }

  bild(dt, s, sp, platz) {
    this.uhr += dt;
    const k = this.k;
    this.freude = Math.max(0, this.freude - dt);
    let v = 0;
    if (this.lage === 'gehen') {
      const z = this.weg[0];
      if (!z) { this.lage = this.danach || 'sitzen'; this.warte = this.lage === 'schlafen' ? 9 + Math.random() * 10 : 2.5 + Math.random() * 5; this.blick = null; } else {
        const dx = z[0] - this.x, dy = z[1] - this.y, d = Math.hypot(dx, dy);
        if (d < 0.12) this.weg.shift(); else {
          v = fuehrt(s, k) || (platz && Math.hypot(dx, dy) > 0.1) ? 1.7 : k.herz >= 2 ? 1.05 : 0.8;
          const soll = Math.atan2(dx, dy);
          let q = ((soll - this.gier + 9.4248) % 6.2832) - 3.1416;
          this.gier += q * Math.min(1, dt * 7);
          if (Math.abs(q) > 1.2) v *= 0.35;
          this.x += (dx / d) * Math.min(d, v * dt); this.y += (dy / d) * Math.min(d, v * dt);
        }
      }
    } else {
      this.warte -= dt;
      if (this.blick && this.lage === 'sitzen') { const q = ((Math.atan2(this.blick[0] - this.x, this.blick[1] - this.y) - this.gier + 9.4248) % 6.2832) - 3.1416; this.gier += q * Math.min(1, dt * 3); }
      if (this.warte <= 0 && !this.halten) this.waehlen(s, sp, platz);
    }
    this.v += (v * T - this.v) * Math.min(1, dt * 8);
    k.x = (this.x - 0.5) * KACHEL;
    k.y = (this.y - 0.5) * KACHEL;
    this.stellen(dt, sp);
  }

  stellen(dt, sp) {
    const t = this.t, u = this.uhr, schl = this.lage === 'schlafen';
    this.g.position.set(X(this.x), 0, Z(this.y));
    this.g.rotation.y = this.gier;
    this.leib.visible = !schl;
    t.schlaf.visible = schl;
    if (schl) { t.schlaf.scale.set(1, 1 + Math.sin(u * 1.7) * 0.022, 1); return; }
    const ziel = this.lage === 'sitzen' ? 1 : 0;
    this.sitz += (ziel - this.sitz) * Math.min(1, dt * 5);
    const s = this.sitz, w = this.v, a = Math.min(1, w / 1.2) * 0.62;
    this.phase += dt * (w * 4.6);
    const neig = -0.62 * s, tief = -0.085 * s, wipp = Math.abs(Math.sin(this.phase)) * 0.012 * Math.min(1, w) + (this.freude > 0 ? Math.abs(Math.sin(u * 9)) * 0.05 * Math.min(1, this.freude) : 0);
    const setz = (n, rx, ry = 0, rz = 0, mit = 1) => {
      const o = t[n];
      if (!o) return;
      V.copy(o.userData.p).sub(HUEFTE).applyAxisAngle(ACHSE, neig * mit).add(HUEFTE);
      o.position.set(V.x, V.y + tief + wipp, V.z);
      o.rotation.set(rx, ry, rz);
    };
    setz('koerper', neig);
    let kx = 0, ky = 0;
    const dx = sp.x - this.x, dy = sp.y - this.y, d = Math.hypot(dx, dy);
    if (d < 4) { ky = ((Math.atan2(dx, dy) - this.gier + 9.4248) % 6.2832) - 3.1416; ky = Math.abs(ky) < 1.7 ? Math.max(-0.85, Math.min(0.85, ky)) : 0; kx = ky || d < 2 ? -0.3 / Math.max(0.7, d) : 0; }
    this.kx = (this.kx || 0) + (kx - (this.kx || 0)) * Math.min(1, dt * 4);
    this.ky = (this.ky || 0) + (ky - (this.ky || 0)) * Math.min(1, dt * 4);
    setz('kopf', this.kx + Math.sin(u * 0.9) * 0.03 + (this.frisst > 0 ? 0.95 + Math.sin(u * 14) * 0.08 : 0), this.ky, Math.sin(u * 0.6) * 0.04);
    if (this.frisst > 0) this.frisst -= dt;
    const p = this.phase;
    setz('beinVL', Math.sin(p) * a);
    setz('beinHR', Math.sin(p + 0.5) * a - 1.0 * s);
    setz('beinVR', Math.sin(p + Math.PI) * a);
    setz('beinHL', Math.sin(p + Math.PI + 0.5) * a - 1.0 * s);
    for (const n of ['beinVL', 'beinVR']) t[n].scale.y = 1 + 0.17 * s;
    for (const n of ['beinHL', 'beinHR']) { t[n].position.y -= 0.02 * s; t[n].position.x *= 1 + 0.35 * s; t[n].scale.y = 1 - 0.28 * s; }
    setz('schwanz', Math.sin(u * 1.3) * 0.12 - 0.15 * s, 0, Math.sin(u * (this.freude > 0 ? 5 : 1.9)) * 0.28);
  }

  oben() { return W.set(this.g.position.x, this.lage === 'schlafen' ? 0.42 : 0.78, this.g.position.z); }
  weg_() { this.g.removeFromParent(); }
}
const ACHSE = new THREE.Vector3(1, 0, 0);
