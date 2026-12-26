import * as THREE from 'three';
import { Himmel } from '../szene/himmel.js';
import { Figur, waffenstoff, dingstoff } from '../szene/figur.js';
import { Effekte } from '../szene/effekte.js';
import { TEILGEO, DINGE } from '../szene/modelle.js';
import { stoffmaterial, stoffWerte } from '../szene/stoffe.js';
import { wagenBauen } from '../spiel.js';
import { WARE } from '../../gemeinsam/katalog.js';
import { einstellungen } from '../einstellungen.js';
import { zufall } from '../../gemeinsam/zufall.js';

export class Schauraum {
  constructor(buehne, bilder = false) {
    this.buehne = buehne;
    this.szene = new THREE.Scene();
    this.kamera = new THREE.PerspectiveCamera(30, 1, 0.1, 1200);
    this.himmel = new Himmel(this.szene, buehne.r);
    this.himmel.setze(bilder ? 'bedeckt' : 'klar');
    this.dreh = 0.35;
    this.zoom = 1;
    this.mitte = new THREE.Vector3(0, 1, 0);
    this.t = 0;
    this.stand = new THREE.Group();
    this.szene.add(this.stand);
    this.effekte = new Effekte(this.szene);
    if (!bilder) this.kulisse();
    const f = new THREE.DirectionalLight(0xdfeaff, bilder ? 0.5 : 0.9), r = new THREE.DirectionalLight(0xffd9a0, bilder ? 0.6 : 1.1);
    f.position.set(4, 2.5, 7);
    r.position.set(-3, 4, -6);
    this.szene.add(f, r);
    this.regeln();
  }

  regeln() { this.himmel.schatten(Math.max(1, einstellungen().schatten), 11); }

  kulisse() {
    const m = stoffmaterial({ wind: 0.02 }), z = zufall(12), s = (n, x, y, q, d = 0, k = 1) => { const o = new THREE.Mesh(TEILGEO[n], m); o.position.set(x, y, q); o.rotation.y = d; o.scale.setScalar(k); o.castShadow = o.receiveShadow = true; this.szene.add(o); };
    const g = new THREE.CircleGeometry(160, 90).rotateX(-Math.PI / 2), p = g.attributes.position;
    const boden = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x6b9a3e, roughness: 1 }));
    boden.receiveShadow = true; boden.position.y = -0.36; this.szene.add(boden);
    const podest = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.05, 0.34, 48), new THREE.MeshStandardMaterial({ color: 0x4d4668, roughness: 0.55 })), ring = new THREE.Mesh(new THREE.TorusGeometry(1.76, 0.035, 10, 80).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffc94a, emissive: 0xffa820, emissiveIntensity: 1.5 }));
    podest.position.y = -0.18; podest.receiveShadow = true; ring.position.y = -0.03; this.szene.add(podest, ring);
    for (const [n, x, q, d, k] of [['baum_ahorn', -7, -9, 0, 1.1], ['baum_eiche', 8, -12, 1, 1.2], ['baum_herbst', -13, -16, 2, 1.2], ['baum_tanne', 13, -20, 0, 1.3], ['baum_fichte', 17, -17, 0, 1.2], ['baum_tanne', -20, -22, 0, 1.3], ['fels_gross', 5.6, -5.5, 1, 1], ['fels_mittel', -5, -4.2, 2, 1], ['busch_beere', 4.2, -4.4, 0, 0.9], ['busch_rund', -3.8, -5.6, 0, 1], ['windmuehle', -26, -48, 0.4, 1.3], ['brunnen_krone', 0, -13, 0, 1], ['laterne', 3.6, -7, 2.5, 1], ['zaun', -6, -7.5, 0.2, 1], ['zaun', -10, -7.9, 0, 1]]) s(n, x, -0.36, q, d, k);
    for (let i = 0; i < 70; i++) { const w = z.von(-2.6, -0.5), r = z.von(28, 110); s(z.aus(['baum_eiche__f', 'baum_tanne__f', 'baum_ahorn__f', 'baum_fichte__f']), Math.cos(w) * r, -0.36, Math.sin(w) * r, z() * 6, z.von(1, 1.5)); }
    for (let i = 0; i < 46; i++) { const w = z() * 6.28, r = z.von(2.6, 9); s(z() < 0.85 ? 'gras' : 'blumen', Math.cos(w) * r, -0.36, Math.sin(w) * r, z() * 6, z.von(0.8, 1.2)); }
    const b = new THREE.Mesh(new THREE.ConeGeometry(70, 46, 9), new THREE.MeshStandardMaterial({ color: 0x7d7a96, roughness: 1, flatShading: true }));
    b.position.set(48, 18, -170); this.szene.add(b);
  }

  leeren() { for (const c of [...this.stand.children]) this.stand.remove(c); this.figur?.entfernen(); this.figur = null; this.stueck = null; }

  zeigen(kos, probe = null) {
    const s = JSON.stringify([kos, probe]);
    if (s === this.schluessel) return;
    this.schluessel = s;
    this.leeren();
    this.t = 0;
    const w = WARE[probe], art = w?.art;
    this.probe = w;
    this.zustand = { boden: true, halt: null };
    const k = { ...kos };
    this.mitte.set(0, 0.95, 0);
    this.weit = 6.4;
    if (['picke', 'gleiter', 'ruecken', 'fahrzeug', 'waffenlack'].includes(art) && !w.leer) {
      const g = art === 'fahrzeug' ? wagenBauen(w.id) : new THREE.Mesh(DINGE[art === 'waffenlack' ? 'sturmgewehr' : w.id], art === 'waffenlack' ? waffenstoff(w.id) : dingstoff());
      if (art !== 'fahrzeug') { g.geometry.computeBoundingBox(); const b = g.geometry.boundingBox, gr = b.getSize(V), f = 1.75 / Math.max(gr.x, gr.y, gr.z), m = b.getCenter(new THREE.Vector3()); g.scale.setScalar(f); g.position.copy(m).multiplyScalar(-f); g.castShadow = true; const h = new THREE.Group(); h.add(g); h.position.y = 1.1; if (art === 'picke') h.rotation.z = -0.5; this.stueck = h; this.schwebt = true; } else { g.scale.setScalar(w.wagen === 'monstertruck' ? 0.72 : 0.84); this.stueck = g; this.schwebt = false; this.weit = 9; this.mitte.y = 0.75; g.traverse((o) => { o.castShadow = true; }); }
      this.stand.add(this.stueck);
      if (art === 'ruecken') { this.stueck.rotation.y = Math.PI; this.umgedreht = Math.PI; } else this.umgedreht = 0;
      return;
    }
    this.umgedreht = 0;
    if (w) { if (art === 'emote' || art === 'sieg') this.zustand.emote = w.id; else k[art] = w.id; }
    if (art === 'schuhe') { this.mitte.y = 0.25; this.weit = 2.6; }
    this.figur = new Figur(k);
    this.figur.setzeStufe(0);
    this.stand.add(this.figur.wurzel);
  }

  jubeln(id) { if (this.figur) { this.zustand.emote = id; this.jubel = 2.6; } }
  funkeln(f = ['#ffd84a', '#fff', '#8fd0ff']) { this.effekte.wolke([0, 1.1, 0], 50, { farbe: f, art: 4, gr: 0.16, gr2: 0.03, t: 1.4, schwer: 2, dreh: 5, brems: 1 }, 3.4, 2.4); this.effekte.teilchen(0, 1, 0, 0, 0, 0, { farbe: f[0], art: 3, gr: 0.5, gr2: 5, t: 0.5, a: 0.7 }); }

  bild(dt, versatz = 0) {
    this.t += dt;
    stoffWerte.uZeit.value += dt;
    this.himmel.folgen(this.kamera, NULL, dt);
    if (this.jubel > 0 && (this.jubel -= dt) <= 0) this.zustand.emote = null;
    if (this.figur) {
      if (this.probe?.art === 'landung' && this.figur.bereit && Math.floor(this.t / 2.6) !== this.landet) { this.landet = Math.floor(this.t / 2.6); this.effekte.landung([0, 0, 0], this.probe.id); this.figur.stauch = 1; }
      this.figur.bewegen(dt, this.zustand);
    }
    if (this.stueck && this.schwebt) this.stueck.position.y = 1.1 + Math.sin(this.t * 1.6) * 0.05;
    if (!this.zieht) this.eigen = (this.eigen || 0) + dt * (this.stueck ? 0.5 : 0);
    this.stand.rotation.y = this.dreh + (this.stueck ? this.eigen : 0) + this.umgedreht;
    const c = this.kamera, w = this.weit * this.zoom, a = innerWidth / innerHeight;
    this.ist = this.ist ? this.ist + (w - this.ist) * (1 - Math.exp(-dt * 8)) : w;
    this.vs = (this.vs || 0) + (versatz - (this.vs || 0)) * (1 - Math.exp(-dt * 7));
    this.my = (this.my ?? 0.95) + (this.mitte.y - (this.my ?? 0.95)) * (1 - Math.exp(-dt * 8));
    c.position.set(0, this.my + this.ist * 0.1, this.ist);
    c.lookAt(0, this.my, 0);
    c.setViewOffset(innerWidth, innerHeight, -this.vs * innerWidth, 0, innerWidth, innerHeight);
    c.aspect = a;
    c.updateProjectionMatrix();
    c.updateMatrixWorld();
    this.effekte.bild(c, dt, false, NULL);
  }
}
const V = new THREE.Vector3(), NULL = new THREE.Vector3(0, 1, 0);
