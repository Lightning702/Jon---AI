import * as THREE from 'three';
import { DINGE } from './modelle.js';
import { dingstoff } from './figur.js';
import { stoffWerte } from './stoffe.js';

const SAEULE = new THREE.CylinderGeometry(1, 1, 1, 24, 1, true).translate(0, 0.5, 0);
const KREIS = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
const lichtsaeule = (farbe) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { f: { value: new THREE.Color(farbe) }, z: stoffWerte.uZeit, k: { value: 1 } },
  vertexShader: 'varying vec2 u;varying float r;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);r=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}',
  fragmentShader: 'varying vec2 u;varying float r;uniform vec3 f;uniform float z,k;void main(){float h=clamp(1.0-u.y,0.0,1.0);float s=0.75+0.25*sin(u.y*42.0-z*5.0+sin(u.x*25.13)*1.5);float a=pow(clamp(r,0.0,1.0),1.7)*h*h*s;gl_FragColor=vec4(f*a*k,a);}',
});
const bannkreis = (farbe) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { f: { value: new THREE.Color(farbe) }, z: stoffWerte.uZeit, k: { value: 1 }, voll: { value: 0 } },
  vertexShader: 'varying vec2 u;void main(){u=uv*2.0-1.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader: 'varying vec2 u;uniform vec3 f;uniform float z,k,voll;void main(){float r=length(u),w=atan(u.y,u.x);float a=smoothstep(0.03,0.0,abs(r-0.94))+smoothstep(0.015,0.0,abs(r-0.8))*0.6;a+=smoothstep(0.05,0.0,abs(r-0.87))*step(0.55,fract(w*1.9099+z*0.15));a+=step(r,0.8)*step((w+3.14159)/6.28318,voll)*0.35;a+=smoothstep(1.0,0.2,r)*0.10*step(r,0.94);gl_FragColor=vec4(f*a*k,a);}',
});

export class Kronenbild {
  constructor(szene, y) {
    this.szene = szene;
    this.splitter = new Map();
    this.gold = lichtsaeule('#ffb52e');
    this.blau = lichtsaeule('#59c8ff');
    this.stoff = dingstoff();
    this.krone = new THREE.Group();
    this.kopf = new THREE.Mesh(DINGE.krone_gross, this.stoff);
    this.kopf.castShadow = true;
    this.saeule = new THREE.Mesh(SAEULE, this.gold);
    this.saeule.scale.set(1.1, 120, 1.1);
    this.krone.add(this.kopf, this.saeule);
    this.krone.visible = false;
    this.kreis = new THREE.Mesh(KREIS, bannkreis('#ffc24a'));
    this.kreis.scale.setScalar(7);
    this.kreis.position.set(0, y + 0.09, 0);
    this.licht = new THREE.Mesh(SAEULE, lichtsaeule('#ffc24a'));
    this.licht.scale.set(3.4, 150, 3.4);
    this.licht.position.set(0, y, 0);
    szene.add(this.krone, this.kreis, this.licht);
  }

  bild(j, leute, ich, zeit, dt, kamera, effekte) {
    if (!j) return;
    const da = new Set();
    for (const [id, x, y, z] of j.s) {
      da.add(id);
      let g = this.splitter.get(id);
      if (!g) {
        g = new THREE.Group();
        const o = new THREE.Mesh(DINGE.kronensplitter, this.stoff), s = new THREE.Mesh(SAEULE, this.blau);
        o.castShadow = true;
        s.scale.set(0.55, 90, 0.55);
        g.add(o, s);
        g.position.set(x, y, z);
        this.szene.add(g);
        this.splitter.set(id, g);
      }
      const o = g.children[0], d = Math.hypot(x - kamera.x, z - kamera.z);
      o.visible = d < 160;
      o.position.y = 0.75 + Math.sin(zeit * 2 + id) * 0.1;
      o.rotation.set(0.25, zeit * 1.3 + id, 0);
      g.children[1].scale.x = g.children[1].scale.z = 0.4 + Math.min(2.2, d * 0.008);
      if (d < 45 && Math.random() < dt * 7) effekte.teilchen(x + Math.random() - 0.5, y + 0.4 + Math.random(), z + Math.random() - 0.5, 0, 0.9, 0, { farbe: Math.random() < 0.5 ? '#8fe0ff' : '#ffd878', art: 1, gr: 0.12, gr2: 0.02, t: 1.1, a: 1.8 });
    }
    for (const [id, g] of this.splitter) if (!da.has(id)) { this.szene.remove(g); this.splitter.delete(id); }
    const k = j.k, bereit = !k && j.n >= 3;
    this.kreis.visible = !k;
    this.licht.visible = bereit;
    this.kreis.material.uniforms.k.value = bereit ? 1.3 : 0.35;
    this.kreis.material.uniforms.voll.value = j.f;
    this.krone.visible = !!k;
    if (!k) return;
    const f = k[0] && leute.get(k[0]);
    if (f) this.krone.position.set(f.x, f.y, f.z); else this.krone.position.lerp(V.set(k[1], k[2], k[3]), k[0] ? 1 - Math.exp(-dt * 6) : 1);
    this.kopf.position.y = k[0] ? 2.02 + Math.sin(zeit * 2.2) * 0.04 : 0.55 + Math.sin(zeit * 2) * 0.12;
    this.kopf.rotation.y = zeit * 1.1;
    this.kopf.scale.setScalar(k[0] === ich ? 0.5 : k[0] ? 0.72 : 1.5);
    this.saeule.visible = k[0] !== ich;
    this.gold.uniforms.k.value = k[0] ? 0.8 : 1.3;
    if (Math.random() < dt * 14) effekte.teilchen(this.krone.position.x + (Math.random() - 0.5) * 0.6, this.krone.position.y + this.kopf.position.y + 0.2, this.krone.position.z + (Math.random() - 0.5) * 0.6, 0, 0.5, 0, { farbe: '#ffd878', art: 1, gr: 0.1, gr2: 0.02, t: 0.9, a: 1.8 });
  }
}
const V = new THREE.Vector3();
