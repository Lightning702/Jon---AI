import * as THREE from 'three';
import { stoffmaterial } from './stoffe.js';
import { figurLaden, DINGE } from './modelle.js';
import * as H from './haltung.js';
import { WAFFEN, HEILUNG, WARE } from '../../gemeinsam/katalog.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const RUHE = {
  bauch: V(0, 1.06, 0), brust: V(0, 1.22, 0), hals: V(0, 1.475, -0.01), armL: V(0.172, 1.405, -0.005), armR: V(-0.172, 1.405, -0.005), beinL: V(0.092, 0.93, 0), beinR: V(-0.092, 0.93, 0),
};
const SEG = { oaL: V(0.194, -0.186, -0.007), uaL: V(0.179, -0.169, 0.018), oaR: V(-0.194, -0.186, -0.007), uaR: V(-0.179, -0.169, 0.018), osL: V(0.013, -0.415, 0.012), usL: V(0.007, -0.42, -0.03), osR: V(-0.013, -0.415, 0.012), usR: V(-0.007, -0.42, -0.03) };
const VORGRIFF = { pistole: [0.0, -0.03, 0.02], mp: [0, -0.01, 0.17], sturmgewehr: [0, 0.0, 0.3], schrotflinte: [0, -0.02, 0.27], scharfschuetze: [0, 0, 0.3], raketenwerfer: [0, -0.06, 0.24] };
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4(), e1 = new THREE.Euler(0, 0, 0, 'YXZ');
const v1 = V(), v2 = V(), v3 = V(), v4 = V(), v5 = V();
const QH = new THREE.Quaternion(), QB = new THREE.Quaternion(), QM = new THREE.Quaternion(), QK = new THREE.Quaternion(), QO = new THREE.Quaternion(), QU = new THREE.Quaternion(), QF = new THREE.Quaternion(), QW = new THREE.Quaternion();
const PH = V(), PB = V(), PS = V(), PE = V(), PZ = V(), POL = V(), PR = V();

function basis(m, dir, pol) {
  v3.copy(dir).normalize();
  v4.crossVectors(v3, pol).normalize();
  v5.crossVectors(v4, v3);
  return m.makeBasis(v4, v3, v5);
}
const ruheBasis = {};
for (const s of 'LR') {
  ruheBasis['oa' + s] = new THREE.Matrix4().copy(basis(m1, SEG['oa' + s], V(0, 0, -1))).transpose();
  ruheBasis['ua' + s] = new THREE.Matrix4().copy(basis(m1, SEG['ua' + s], V(0, 0, -1))).transpose();
  ruheBasis['os' + s] = new THREE.Matrix4().copy(basis(m1, SEG['os' + s], V(0, 0, 1))).transpose();
  ruheBasis['us' + s] = new THREE.Matrix4().copy(basis(m1, SEG['us' + s], V(0, 0, 1))).transpose();
}
const LANG = Object.fromEntries(Object.entries(SEG).map(([k, v]) => [k, v.length()]));

const AMRUECKEN = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0, -1), V(0.825, 0.565, 0), V(0.565, -0.825, 0)));
const HACKENRUHE = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 1.57, 0.5, 'YXZ'));
const LACKSTOFF = new Map();
export function waffenstoff(lack) {
  if (!LACKSTOFF.has(lack)) {
    const m = stoffmaterial({ fein: true, lack: true }), w = WARE[lack];
    m.userData.lack = { value: new THREE.Vector4(1, 1, 1, -1) };
    if (w?.farbe) { const c = new THREE.Color(w.farbe); m.userData.lack.value.set(c.r, c.g, c.b, w.muster); }
    LACKSTOFF.set(lack, m);
  }
  return LACKSTOFF.get(lack);
}
let SCHIRM = null;
export const dingstoff = () => waffenstoff('lack_keiner');

const GRIFFLAGE = { rostbart: [1.3, 0.05, 0.2] };
const RUECKENLAGE = { astronaut_jj: -0.34, astronaut: -0.26, goldritter: -0.24, sonnenklinge: -0.21, rostbart: -0.26, jaro: -0.2, rubina: -0.13, leander: -0.15, kristallwacht: -0.2, nachtrabe: -0.145, sturmkaiser: -0.155, donnerfuchs: -0.14 };

export class Figur {
  constructor(kos, { schatten = true } = {}) {
    this.kos = kos;
    this.wurzel = new THREE.Group();
    this.leib = new THREE.Group();
    this.wurzel.add(this.leib);
    this.halter = new THREE.Group();
    this.leib.add(this.halter);
    this.p = new Float32Array(H.LAENGE);
    this.ziel = new Float32Array(H.LAENGE);
    this.von = new Float32Array(H.LAENGE);
    this.misch = 1;
    this.zustand = '';
    this.phase = Math.random();
    this.t = Math.random() * 20;
    this.gang = H.gangVon(kos.outfit);
    this.stufe = -1;
    this.schatten = schatten;
    this.netze = [];
    this.bereit = false;
    this.inhalt = null;
    this.rueck = 0;
    this.hieb = 9;
    this.stauch = 0;
    this.uw = [0, 0, 0];
    H.grund(this.p, this.t, this.gang);
    this.laden(kos.outfit);
  }

  async laden(id) {
    let f;
    try { f = await figurLaden(id); } catch { f = await figurLaden('rekrut'); }
    if (this.weg) return;
    const kn = f.knochen.map((k) => { const b = new THREE.Bone(); b.name = k.name; b.position.copy(k.ort); return b; });
    f.knochen.forEach((k, i) => (k.eltern >= 0 ? kn[k.eltern] : this.leib).add(kn[i]));
    this.k = Object.fromEntries(kn.map((b) => [b.name, b]));
    const sk = new THREE.Skeleton(kn, f.umkehr);
    this.stoff = stoffmaterial({ fein: true, blitz: true, schuh: true, bild: f.bild });
    this.stoff.userData.blitz = { value: new THREE.Vector4(1, 1, 1, 0) };
    this.stoff.userData.schuh = { value: new THREE.Vector4(1, 1, 1, 0) };
    const s = WARE[this.kos.schuhe];
    if (s?.farbe) { const c = new THREE.Color(s.farbe); this.stoff.userData.schuh.value.set(c.r, c.g, c.b, 1); }
    f.netze.forEach((g, i) => {
      const n = new THREE.SkinnedMesh(g, this.stoff);
      n.boundingSphere = new THREE.Sphere(V(0, 1, 0), 1.9);
      n.bind(sk, new THREE.Matrix4());
      n.castShadow = this.schatten;
      n.receiveShadow = true;
      n.visible = false;
      this.leib.add(n);
      this.netze[i] = n;
    });
    const w = WARE[this.kos.ruecken];
    if (w && !w.leer && DINGE[w.id]) {
      const r = new THREE.Mesh(DINGE[w.id], dingstoff());
      r.position.set(0, 0.1, RUECKENLAGE[id] ?? -0.115);
      r.castShadow = this.schatten;
      this.k.brust.add(r);
      this.ruecken = r;
    }
    this.bereit = true;
    this.stufe = -1;
    this.setzeStufe(this.sollStufe ?? 0);
  }

  setzeStufe(s) {
    this.sollStufe = s;
    if (!this.bereit || s === this.stufe) return;
    this.stufe = s;
    this.netze.forEach((n, i) => { n.visible = i === s; });
    if (this.ruecken) this.ruecken.geometry = (s > 0 && DINGE[this.kos.ruecken + '__f']) || DINGE[this.kos.ruecken];
    if (this.ding) this.ding.geometry = (s > 1 && DINGE[this.inhalt + '__f']) || DINGE[this.inhalt];
  }

  halten(id) {
    if (this.inhalt === id) return;
    this.inhalt = id;
    if (this.ding) this.halter.remove(this.ding);
    this.ding = null;
    if (!id || !DINGE[id]) return;
    this.ding = new THREE.Mesh(DINGE[id], WAFFEN[id] ? waffenstoff(this.kos.waffenlack || 'lack_keiner') : dingstoff());
    this.ding.castShadow = this.schatten;
    if (GRIFFLAGE[this.kos.outfit]) { const [s, y, z] = GRIFFLAGE[this.kos.outfit]; this.ding.scale.setScalar(s); this.ding.position.set(0, y, z); }
    this.halter.add(this.ding);
  }

  gleiten(an) {
    if (!!this.gleiter === an) return;
    if (an) {
      this.gleiter = new THREE.Mesh(DINGE[this.kos.gleiter] || DINGE.gleiter_standard, (SCHIRM ||= stoffmaterial({ fein: true, beidseitig: true })));
      this.gleiter.castShadow = true;
      this.gleiter.position.set(0, 1.96, 0.03);
      this.gleiter.scale.setScalar(0.01);
      this.wurzel.add(this.gleiter);
    } else { this.wurzel.remove(this.gleiter); this.gleiter = null; }
  }

  blitzen(r = 1, g = 1, b = 1) {
    if (this.stoff) this.stoff.userData.blitz.value.set(r, g, b, 0.7);
  }

  bewegen(dt, z) {
    this.t += dt;
    const p = this.ziel, s = Math.sin(z.gier || 0), c = Math.cos(z.gier || 0);
    const vx = (z.vx || 0) * c - (z.vz || 0) * s, vz = (z.vx || 0) * s + (z.vz || 0) * c, v = Math.hypot(vx, vz);
    this.phase = (this.phase + H.schrittfrequenz(v) * dt) % 1;
    this.hieb += dt;
    this.rueck = Math.max(0, this.rueck - dt * 7);
    this.stauch = Math.max(0, this.stauch - dt * 3.4);
    let zu;
    this.stecken = false;
    if (z.emote && H.EMOTES[z.emote]) {
      if (this.emote !== z.emote) { this.emote = z.emote; this.emoteT = 0; }
      this.emoteT += dt;
      H.grund(p, this.t, this.gang);
      H.EMOTES[z.emote](p, this.emoteT);
      zu = z.emote;
      this.halten(null);
    } else {
      this.emote = null;
      if (z.sitz) { H.grund(p, this.t, this.gang); H.sitzen(p, z.sitz.art, z.sitz.platz, z.sitz.lenk || 0, this.t); zu = 'sitz'; this.halten(null); } else if (z.modus === 'luft') {
        H.grund(p, this.t, this.gang);
        this.halten(null);
        if (z.gleiter) H.haengen(p, this.t, vx, vz); else H.sturz(p, this.t);
        zu = z.gleiter ? 'gleiter' : 'sturz';
      } else {
        const wasser = z.wasser;
        H.gehen(p, this.phase, vx, vz, this.t, this.gang, z.duck);
        if (z.sprint && v > 4.8) { p[3] += 0.07; p[6] += 0.17; p[2] -= 0.03; p[9] -= 0.05; }
        zu = (z.duck ? 'duck' : 'steh') + (z.zielt ? 'z' : '');
        if (wasser) { H.schwimmen(p, this.t, v); zu = 'wasser'; this.halten(null); } else {
          if (!z.boden) { H.luft(p, z.vy || 0, this.t); zu = 'luft'; }
          const h = z.halt;
          this.stecken = z.sprint && v > 4.8 && !z.schiesst && !z.laedt && !z.zielt && !z.klettert;
          if (this.stecken && (WAFFEN[h] || h === 'hacke')) { this.halten(h === 'hacke' ? this.kos.picke : h); this.ladeT = 0; zu += 's'; } else if (WAFFEN[h]) {
            this.halten(h);
            const zielt = z.zielt || z.schiesst;
            H.waffe(p, h, zielt && !(z.sprint && !z.schiesst), z.neig || 0, this.t, this.rueck, z.laedt ? (this.ladeT = ((this.ladeT || 0) + dt / WAFFEN[h].laden) % 1) || 0.01 : (this.ladeT = 0));
            zu += h + (zielt ? 'a' : '');
          } else if (HEILUNG[h]) { this.halten(h); if (z.heilt) H.trinken(p, (this.heilT = Math.min(1, (this.heilT || 0) + dt / HEILUNG[h].zeit))); else { this.heilT = 0; p[12] = -0.2; p[13] = -0.05; p[14] = 0.26; p[34] = 0; } zu += h; } else if (h === 'hacke') { this.halten(this.kos.picke); H.hacke(p, z.neig || 0, this.hieb / 0.56); zu += 'h'; } else { this.halten(h || null); if (h) { p[12] = -0.06; p[13] = 0.0; p[14] = 0.3; p[15] = 0.14; p[16] = 0.0; p[17] = 0.3; p[34] = -0.5; } zu += h; }
        }
      }
      if (this.stauch > 0) { const q = Math.sin(this.stauch * Math.PI) * 0.2; p[1] -= q; p[6] += q * 1.2; }
    }
    if (this.greif > 0) {
      this.greif = Math.max(0, this.greif - dt * 2.8);
      const q = Math.sin(Math.min(1, this.greif) * Math.PI);
      p[6] += q * 0.5; p[1] -= q * 0.1; p[15] += (0.12 - p[15]) * q; p[16] += (-0.42 - p[16]) * q; p[17] += (0.4 - p[17]) * q; p[37] *= 1 - q;
    }
    if (z.klettert) { p[1] = 0.02; p[6] = 0.22; p[12] = -0.15; p[13] = 0.62; p[14] = 0.36; p[15] = 0.15; p[16] = 0.62; p[17] = 0.36; p[24] = -0.06; p[26] = 0.1; p[27] = 0.34; p[29] = 0.02; p[31] = 0.22; p[32] = 0.1; p[37] = 0; zu += 'k'; }
    if (z.rutscht) { H.rutschen(p, this.t, z.zielt || z.schiesst || z.laedt, !!WAFFEN[z.halt]); zu += z.zielt || z.schiesst ? 'ra' : 'r'; }
    if (zu !== this.zustand) { this.zustand = zu; this.von.set(this.p); this.misch = 0; }
    this.misch = Math.min(1, this.misch + dt * (z.schnellmisch || 7.5));
    const m = this.misch * this.misch * (3 - 2 * this.misch);
    for (let i = 0; i < H.LAENGE; i++) this.p[i] = this.von[i] + (p[i] - this.von[i]) * m;
    if (this.gleiter) this.gleiter.scale.setScalar(Math.min(1, this.gleiter.scale.x + dt * 3.5));
    if (this.stoff) { const b = this.stoff.userData.blitz.value; b.w = Math.max(0, b.w - dt * 4.5); }
    if (this.bereit) this.anwenden(dt, v, z);
  }

  anwenden(dt, v, z) {
    const p = this.p, k = this.k;
    const sprung = Math.abs(p[39]) > 1.3 ? Math.max(0, p[1]) : 0;
    this.leib.rotation.set(p[39], p[38], 0, 'YXZ');
    if (p[39]) { const h = 0.95 + Math.min(0, p[1]); this.leib.position.set(0, h - h * Math.cos(p[39]), -h * Math.sin(p[39])).applyAxisAngle(v1.set(0, 1, 0), p[38]); } else this.leib.position.set(0, 0, 0);
    this.leib.position.y += sprung;
    PH.set(p[0], 0.96 + p[1] - sprung, p[2]);
    this.sprung = sprung;
    QH.setFromEuler(e1.set(p[3], p[4], p[5]));
    QB.setFromEuler(e1.set(p[6], p[7], p[8]));
    QM.slerpQuaternions(QH, QB, 0.45);
    QK.setFromEuler(e1.set(p[9], p[10], p[11]));
    k.huefte.position.copy(PH);
    k.huefte.quaternion.copy(QH);
    k.bauch.quaternion.copy(QH).invert().multiply(QM);
    k.brust.quaternion.copy(QM).invert().multiply(QB);
    q1.slerpQuaternions(QB, QK, 0.5);
    k.hals.quaternion.copy(QB).invert().multiply(q1);
    k.kopf.quaternion.copy(q1).invert().multiply(QK);
    PB.set(0, 0.1, 0).applyQuaternion(QH).add(PH).add(v1.set(0, 0.16, 0).applyQuaternion(QM));
    PR.set(p[12], p[13], p[14]).applyQuaternion(QB).add(PB);
    QW.setFromEuler(e1.set(p[34], p[35], p[36]));
    this.halter.position.copy(PR);
    this.halter.quaternion.copy(QW);
    this.arm('R', PR, p, 18);
    this.amRuecken = (this.amRuecken || 0) + ((this.stecken ? 1 : 0) - (this.amRuecken || 0)) * (1 - Math.exp(-dt * 15));
    if (this.amRuecken > 0.01 && this.ding) {
      const w = WAFFEN[this.inhalt], tief = (RUECKENLAGE[this.kos.outfit] ?? -0.115) - (this.ruecken ? 0.17 : 0.055);
      v1.set(...(w ? [-0.085, 0.23] : [0.08, -0.2]), tief);
      this.halter.position.lerp(v1.applyQuaternion(QB).add(PB), this.amRuecken);
      this.halter.quaternion.slerp(q2.copy(w ? AMRUECKEN : HACKENRUHE).premultiply(QB), this.amRuecken);
    }
    v2.set(p[15], p[16], p[17]).applyQuaternion(QB).add(PB);
    const g = VORGRIFF[this.inhalt];
    if (g && p[37] > 0.01) v2.lerp(v1.set(...g).applyQuaternion(QW).add(PR), p[37]);
    this.arm('L', PZ.copy(v2), p, 21);
    this.bein('L', p, 24);
    this.bein('R', p, 29);
    const u = this.uw, zieh = Math.min(1.15, v * 0.13 + (z?.modus === 'luft' ? 0.9 : 0) + Math.max(0, -(z?.vy || 0)) * 0.05), f = 1 - Math.exp(-dt * 7);
    for (let i = 0; i < 3; i++) {
      const soll = (zieh * [0.55, 0.4, 0.3][i] + Math.sin(this.t * (2.1 + i * 0.4) + i) * (0.02 + v * 0.008)) + Math.max(0, p[6]) * (i === 0 ? 0.6 : 0) + (p[1] < -0.2 ? 0.16 : 0);
      u[i] += (soll - u[i]) * f;
      if (k['umhang' + (i + 1)]) k['umhang' + (i + 1)].rotation.set(u[i], 0, 0);
    }
  }

  glied(PA, QE, ziel, pol, a, b, sa, sb, kn1, kn2) {
    v1.copy(ziel).sub(PA);
    const la = LANG[a], lb = LANG[b], d = Math.min(la + lb - 0.004, Math.max(0.12, v1.length()));
    v1.normalize();
    v2.copy(pol).addScaledVector(v1, -pol.dot(v1)).normalize();
    const c = (la * la + d * d - lb * lb) / (2 * la * d), s = Math.sqrt(Math.max(0, 1 - c * c));
    PE.copy(v1).multiplyScalar(c).addScaledVector(v2, s);
    m1.copy(basis(m2, PE, pol)).multiply(ruheBasis[a]);
    QO.setFromRotationMatrix(m1);
    v3.copy(v1).multiplyScalar(d).addScaledVector(PE, -la);
    v2.copy(v3);
    m1.copy(basis(m2, v2, pol)).multiply(ruheBasis[b]);
    QU.setFromRotationMatrix(m1);
    kn1.quaternion.copy(QE).invert().multiply(QO);
    kn2.quaternion.copy(QO).invert().multiply(QU);
  }

  arm(s, ziel, p, o) {
    const k = this.k;
    PS.copy(RUHE['arm' + s]).sub(RUHE.brust).applyQuaternion(QB).add(PB);
    POL.set(p[o], p[o + 1], p[o + 2]).applyQuaternion(QB).normalize();
    this.glied(PS, QB, ziel, POL, 'oa' + s, 'ua' + s, 0, 0, k['oberarm' + s], k['unterarm' + s]);
  }

  bein(s, p, o) {
    const k = this.k;
    PS.copy(RUHE['bein' + s]).setY(-0.03).applyQuaternion(QH).add(PH);
    PZ.set(p[o], p[o + 1] - this.sprung, p[o + 2]);
    POL.set(Math.sin(p[o + 4]) + (s === 'L' ? 0.1 : -0.1), 0, Math.cos(p[o + 4])).applyQuaternion(q2.setFromAxisAngle(v1.set(0, 1, 0), p[4] * 0.5));
    this.glied(PS, QH, PZ, POL, 'os' + s, 'us' + s, 0, 0, k['oberschenkel' + s], k['schienbein' + s]);
    QF.setFromEuler(e1.set(p[o + 3], p[o + 4] + p[4] * 0.5, 0));
    k['fuss' + s].quaternion.copy(QU).invert().multiply(QF);
    k['zeh' + s].rotation.set(-Math.max(0, p[o + 3]) * 0.55, 0, 0);
  }

  entfernen() {
    this.weg = true;
    this.wurzel.removeFromParent();
    this.stoff?.dispose();
    this.netze[0]?.skeleton.dispose();
  }
}
