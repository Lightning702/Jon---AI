import * as THREE from 'three';
import { finger, strgGefahr } from '../finger.js';
import { belegung, tastenname } from '../tasten.js';

const PM = 150, RAND = 0.07;
function passend(text) {
  const d = belegung('ducken'), taste = (strgGefahr() && d.find((c) => !/^Control/.test(c))) || d[0];
  return text.replace('Mit Tab öffnest du', finger() ? 'Der Rucksack öffnet' : `Mit ${tastenname(belegung('inventar')[0]) || 'Tab'} öffnest du`)
    .replace('Strg halten', finger() ? 'Rutschknopf halten' : `${tastenname(taste) || 'Strg'} halten`);
}

const schrift = (g, px) => `${g} ${px}px Bahnschrift, "Segoe UI", sans-serif`;

function tafel(text, breit) {
  const [kopf, ...rest] = text.split('. '), klein = rest.join('. '), c = document.createElement('canvas'), x = c.getContext('2d'), w = Math.round(breit * PM);
  let px = 74;
  x.font = schrift(700, px);
  px = Math.min(px, (px * (w - 48)) / x.measureText(kopf).width);
  let q = klein ? px * 0.62 : 0;
  x.font = schrift(500, q);
  if (klein) q = Math.min(q, (q * (w - 48)) / x.measureText(klein).width);
  c.width = w;
  c.height = Math.round(px * 1.12 + q * 1.35 + 34);
  x.fillStyle = '#122250';
  x.fillRect(0, 0, w, c.height);
  x.strokeStyle = '#ffc94a';
  x.lineWidth = 7;
  x.strokeRect(9, 9, w - 18, c.height - 18);
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = '#fff';
  x.font = schrift(700, px);
  x.fillText(kopf, w / 2, 18 + px * 0.6);
  if (klein) { x.fillStyle = '#ffd97c'; x.font = schrift(500, q); x.fillText(klein, w / 2, 20 + px * 1.12 + q * 0.6); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return { t, hoch: c.height / PM };
}

export class Schilder {
  constructor(szene, liste) {
    this.gruppe = new THREE.Group();
    this.holz = new THREE.MeshStandardMaterial({ color: '#6d4a2c', roughness: 0.85 });
    this.stoffe = [];
    this.netze = [];
    for (const s of liste) {
      const { t, hoch } = tafel(passend(s.text), s.breit), m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0.22, roughness: 0.6 });
      const brett = new THREE.Mesh(new THREE.BoxGeometry(s.breit, hoch, RAND), [this.holz, this.holz, this.holz, this.holz, m, m]), g = new THREE.Group();
      brett.position.y = s.hoch + hoch / 2;
      g.add(brett);
      for (const q of s.breit > 2 ? [-1, 1] : [0]) {
        const l = s.hoch + (q ? hoch + 0.12 : 0.02), p = new THREE.Mesh(new THREE.BoxGeometry(0.11, l, 0.11), this.holz);
        p.position.set(q * (s.breit / 2 - 0.16), l / 2, q ? -0.09 : 0);
        g.add(p);
        this.netze.push(p.geometry);
      }
      g.traverse((o) => { o.castShadow = o.receiveShadow = true; });
      g.position.set(s.x, s.y, s.z);
      g.rotation.y = s.gier;
      this.gruppe.add(g);
      this.stoffe.push(t, m);
      this.netze.push(brett.geometry);
    }
    szene.add(this.gruppe);
  }

  entfernen() {
    this.gruppe.removeFromParent();
    for (const o of [...this.stoffe, ...this.netze, this.holz]) o.dispose();
  }
}
