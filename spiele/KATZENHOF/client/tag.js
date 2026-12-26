import * as THREE from 'three';
import { Himmel, WETTER } from '../../STURMKRONE/client/szene/himmel.js';

const Z = [
  [0.0, '#070d24', '#16254a', '#9db8ff', 0.75, '#41578f', '#1c2536', 0.62, 1],
  [0.225, '#0b1534', '#2b3866', '#9db8ff', 0.5, '#4c5f92', '#232a38', 0.62, 0.8],
  [0.262, '#3a5da8', '#ffb98c', '#ffb277', 0.7, '#b9b6d8', '#7c6656', 0.85, 0.1],
  [0.31, '#3f79cf', '#ffd9ab', '#ffcf98', 2.9, '#c5d2f0', '#8f8060', 1.0, 0],
  [0.40, '#1f62d2', '#a9d9fa', '#ffeccb', 3.5, '#b9dcff', '#9c9068', 1.15, 0],
  [0.62, '#1f62d2', '#b4dbf6', '#ffe9c2', 3.5, '#bfdcfa', '#9c9068', 1.15, 0],
  [0.73, '#3557b4', '#ffcf94', '#ffc173', 3.3, '#d6c6e4', '#a07a58', 1.05, 0],
  [0.79, '#3a4a98', '#ff9d6c', '#ff9450', 2.0, '#c2a2cc', '#80604c', 0.95, 0.05],
  [0.825, '#24306e', '#c9708a', '#ff8a5a', 0.35, '#8b85bf', '#4a4148', 0.8, 0.35],
  [0.87, '#0d1740', '#3a3f74', '#a9c0ff', 0.55, '#5368a6', '#262d3e', 0.66, 0.9],
  [1.0, '#070d24', '#16254a', '#9db8ff', 0.75, '#41578f', '#1c2536', 0.62, 1],
].map((r) => ({ t: r[0], oben: new THREE.Color(r[1]), hor: new THREE.Color(r[2]), sonne: new THREE.Color(r[3]), kraft: r[4], himmel: new THREE.Color(r[5]), erde: new THREE.Color(r[6]), hell: r[7], nacht: r[8] }));

WETTER.klar.wolken = 0.4;
WETTER.klar.nebel = 0.0035;

export class Tag extends Himmel {
  constructor(szene, renderer) {
    super(szene, renderer);
    this.nacht = 0;
    this.stand = -9;
    const n = 1500, p = new Float32Array(n * 3), f = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 6.283, h = Math.random() * 0.97 + 0.03, r = Math.sqrt(1 - h * h), k = Math.pow(Math.random(), 3) * 0.9 + 0.12, q = Math.random();
      p.set([Math.cos(w) * r * 700, h * 700, Math.sin(w) * r * 700], i * 3);
      f.set([k * (q < 0.2 ? 1 : 0.85), k * 0.9, k * (q > 0.7 ? 1 : 0.86)], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    g.setAttribute('color', new THREE.BufferAttribute(f, 3));
    this.sterne = new THREE.Points(g, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    this.sterne.frustumCulled = false;
    this.sterne.renderOrder = -9;
    szene.add(this.sterne);
  }

  stunde(t) {
    let i = 0;
    while (i < Z.length - 2 && Z[i + 1].t <= t) i++;
    const a = Z[i], b = Z[i + 1], k = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))), u = this.uni;
    u.uOben.value.lerpColors(a.oben, b.oben, k);
    u.uHor.value.lerpColors(a.hor, b.hor, k);
    u.uSf.value.lerpColors(a.sonne, b.sonne, k);
    const kr = a.kraft + (b.kraft - a.kraft) * k;
    this.nacht = a.nacht + (b.nacht - a.nacht) * k;
    const tags = t > 0.24 && t < 0.832;
    if (tags) {
      const q = (t - 0.24) / 0.592, hoch = 0.05 + Math.sin(q * Math.PI) * 0.93, dreh = 2.7 - q * 2.9;
      this.richtung.set(Math.cos(dreh) * Math.cos(hoch), Math.sin(hoch), Math.sin(dreh) * Math.cos(hoch));
    } else {
      const q = t >= 0.832 ? t - 0.832 : t + 0.168, hoch = 0.35 + Math.min(0.45, q * 3);
      this.richtung.set(Math.cos(2.2 - q) * Math.cos(hoch), Math.sin(hoch), Math.sin(2.2 - q) * Math.cos(hoch));
    }
    for (const l of this.lichter) l.color.copy(u.uSf.value);
    this.sonne.intensity = kr;
    this.himmel.color.lerpColors(a.himmel, b.himmel, k);
    this.himmel.groundColor.lerpColors(a.erde, b.erde, k);
    this.himmel.intensity = a.hell + (b.hell - a.hell) * k;
    this.szene.fog.color.copy(u.uHor.value);
    this.sterne.material.opacity = this.nacht;
    this.sterne.visible = this.nacht > 0.02;
    if (Math.abs(t - this.stand) > 0.012) { this.stand = t; this.umwelt(); }
  }

  umwelt() {
    this.pm ||= new THREE.PMREMGenerator(this.renderer);
    if (!this.umszene) {
      this.umszene = new THREE.Scene();
      const k = this.kuppel.clone();
      k.scale.setScalar(0.05);
      this.umboden = new THREE.Mesh(new THREE.CircleGeometry(40, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial());
      this.umboden.position.y = -3;
      this.umszene.add(k, this.umboden);
    }
    this.umboden.material.color.copy(this.himmel.groundColor).multiplyScalar(1 - this.nacht * 0.7);
    this.kuppel.material.uniforms.uSch.value = 0.1;
    const alt = this.umgebung;
    this.umgebung = this.pm.fromScene(this.umszene, 0.02);
    this.kuppel.material.uniforms.uSch.value = 1;
    this.szene.environment = this.umgebung.texture;
    alt?.dispose();
  }

  folgen(kam, ziel, dt) {
    super.folgen(kam, ziel, dt);
    this.sterne.position.copy(kam.position);
  }
}
