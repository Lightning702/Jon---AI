import * as THREE from 'three';

const MAX = 1400;
export class Effekte {
  constructor(szene) {
    this.szene = szene;
    this.faktor = 1;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.ort = new Float32Array(MAX * 4);
    this.farbe = new Float32Array(MAX * 4);
    this.mehr = new Float32Array(MAX * 2);
    g.setAttribute('ort', (this.aO = new THREE.InstancedBufferAttribute(this.ort, 4).setUsage(THREE.DynamicDrawUsage)));
    g.setAttribute('fb', (this.aF = new THREE.InstancedBufferAttribute(this.farbe, 4).setUsage(THREE.DynamicDrawUsage)));
    g.setAttribute('mehr', (this.aM = new THREE.InstancedBufferAttribute(this.mehr, 2).setUsage(THREE.DynamicDrawUsage)));
    this.netz = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: 'attribute vec4 ort,fb;attribute vec2 mehr;varying vec2 vU;varying vec4 vF;varying float vA;void main(){vU=position.xy*2.0;vF=fb;vA=mehr.y;float c=cos(mehr.x),s=sin(mehr.x);vec4 p=viewMatrix*vec4(ort.xyz,1.0);p.xy+=mat2(c,-s,s,c)*position.xy*ort.w;gl_Position=projectionMatrix*p;}',
      fragmentShader: `varying vec2 vU;varying vec4 vF;varying float vA;void main(){float r=length(vU),a;float art=floor(vA+0.5);
        if(art<0.5)a=smoothstep(1.0,0.35,r);else if(art<1.5){a=smoothstep(1.0,0.0,r);a*=a;}else if(art<2.5)a=step(max(abs(vU.x),abs(vU.y)),0.82);else if(art<3.5)a=smoothstep(1.0,0.86,r)*smoothstep(0.6,0.84,r);else if(art<4.5){float w=atan(vU.y,vU.x);a=smoothstep(0.02,-0.02,r-(0.45+0.4*cos(w*5.0)));}else{float k=(vU.y+0.95)/1.1,o=abs(vU.x-mix(-0.2,0.24,(vU.y+0.12)/1.07))-0.2,u=abs(vU.x-mix(-0.24,0.2,k))-0.26*k;a=max(smoothstep(0.04,-0.04,o)*step(-0.12,vU.y)*step(vU.y,0.95),smoothstep(0.04,-0.04,u)*step(-0.95,vU.y)*step(vU.y,0.15));}
        if(a<0.01)discard;vec3 c=vF.rgb;a*=vF.a;float gl=art>0.5&&art<1.5?0.0:1.0;gl_FragColor=vec4(c*a,a*gl);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`,
    }));
    this.netz.frustumCulled = false;
    this.netz.renderOrder = 8;
    szene.add(this.netz);
    this.l = [];
    this.spuren = [];
    this.trumm = [];
    const sg = new THREE.CylinderGeometry(0.5, 0.5, 1, 5, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5);
    this.spurnetz = new THREE.InstancedMesh(sg, new THREE.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }), 90);
    this.spurnetz.count = 0;
    this.spurnetz.frustumCulled = false;
    this.trummnetz = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.85 }), 220);
    this.trummnetz.count = 0;
    this.trummnetz.frustumCulled = false;
    this.trummnetz.castShadow = true;
    this.trummnetz.setColorAt(0, C.set('#fff'));
    this.blitze = [];
    this.blitznetz = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.5, 1, 6, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 3.1, 3.6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 160);
    this.blitznetz.count = 0;
    this.blitznetz.frustumCulled = false;
    this.blitznetz.renderOrder = 9;
    szene.add(this.spurnetz, this.trummnetz, this.blitznetz);
    this.licht = new THREE.PointLight(0xffb060, 0, 16, 1.6);
    szene.add(this.licht);
    const rg = new THREE.BufferGeometry(), rp = new Float32Array(900 * 6);
    for (let i = 0; i < 900; i++) { const x = Math.random() * 40 - 20, y = Math.random() * 24, z = Math.random() * 40 - 20; rp.set([x, y, z, x + 0.05, y + 0.75, z], i * 6); }
    rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
    this.regennetz = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xc4d8ee, transparent: true, opacity: 0.34, depthWrite: false }));
    this.regennetz.frustumCulled = false;
    this.regennetz.visible = false;
    szene.add(this.regennetz);
  }

  teilchen(x, y, z, vx, vy, vz, { farbe = '#fff', a = 1, gr = 0.2, gr2 = gr, t = 0.6, schwer = 0, art = 0, brems = 0, dreh = 0 } = {}) {
    if (this.l.length >= MAX) return;
    C.set(farbe);
    this.l.push({ x, y, z, vx, vy, vz, r: C.r, g: C.g, b: C.b, a, gr, gr2, t, T: t, schwer, art, brems, w: Math.random() * 6.28, dreh });
  }

  wolke(p, n, o, wucht = 1, auf = 0.5) {
    n = Math.max(1, Math.round(n * this.faktor));
    for (let i = 0; i < n; i++) { const w = Math.random() * 6.28, h = Math.random() * 2 - 1, r = Math.sqrt(1 - h * h) * wucht * (0.4 + Math.random() * 0.6); this.teilchen(p[0] + Math.cos(w) * r * 0.06, p[1], p[2] + Math.sin(w) * r * 0.06, Math.cos(w) * r, h * wucht * 0.6 + auf, Math.sin(w) * r, { ...o, farbe: Array.isArray(o.farbe) ? o.farbe[i % o.farbe.length] : o.farbe, t: o.t * (0.6 + Math.random() * 0.6) }); }
  }

  spur(a, b, dick = 0.028) {
    if (this.spuren.length < 90) this.spuren.push({ a: new THREE.Vector3(...a), b: new THREE.Vector3(...b), t: 0.13, dick });
  }

  zacken(a, b, teile, streu, dick, t) {
    let v = new THREE.Vector3(...a);
    const e = new THREE.Vector3(...b), l = [v];
    for (let i = 1; i <= teile; i++) {
      const w = new THREE.Vector3(...a).lerp(e, i / teile), s = i === teile ? 0 : streu;
      w.x += (Math.random() - 0.5) * s; w.y += (Math.random() - 0.5) * s * 0.5; w.z += (Math.random() - 0.5) * s;
      if (this.blitze.length < 160) this.blitze.push({ a: v, b: w, t, T: t, dick: dick * (1.25 - (0.5 * i) / teile) });
      l.push(v = w);
    }
    return l;
  }

  muendung(p, gross = 1) {
    this.teilchen(...p, 0, 0, 0, { farbe: '#ffc860', art: 1, gr: 0.55 * gross, gr2: 0.2, t: 0.06, a: 1.6 });
    this.teilchen(...p, 0, 0, 0, { farbe: '#fff2c8', art: 4, gr: 0.42 * gross, gr2: 0.5 * gross, t: 0.05, a: 1.2 });
    this.licht.position.set(...p); this.licht.color.set(0xffb060); this.licht.intensity = 9 * gross; this.licht.distance = 14;
  }

  einschlag(p, stoff) {
    const f = { holz: ['#b98a55', '#8a6238'], stein: ['#b9b4aa', '#8d8880'], metall: ['#ffd27a', '#cfd6de'], boden: ['#8f7a55', '#6f8a48'], leib: ['#8fd8ff', '#ffffff'] }[stoff] || ['#ccc'];
    this.wolke(p, 5, { farbe: f, gr: 0.07, gr2: 0.02, t: 0.5, schwer: 11, art: 2 }, 2.6, 1.6);
    this.wolke(p, 2, { farbe: f[0], gr: 0.16, gr2: 0.5, t: 0.45, a: 0.45, brems: 3 }, 0.7, 0.4);
  }

  bruch(p, stoff, gross = 1) {
    const f = { holz: ['#b5834c', '#8f6237', '#cfa06a'], stein: ['#a9a49a', '#8a857c', '#c4bfb4'], metall: ['#9aa6b2', '#6f7c89', '#c3ccd6'] }[stoff];
    const n = Math.round(9 * gross * Math.max(0.4, this.faktor));
    for (let i = 0; i < n && this.trumm.length < 220; i++) this.trumm.push({ x: p[0] + (Math.random() - 0.5) * 3 * gross, y: p[1] + 0.3 + Math.random() * 2.4 * gross, z: p[2] + (Math.random() - 0.5) * 3 * gross, vx: (Math.random() - 0.5) * 5, vy: 1 + Math.random() * 4, vz: (Math.random() - 0.5) * 5, s: [0.08 + Math.random() * 0.4, 0.06 + Math.random() * 0.1, 0.1 + Math.random() * 0.3], w: Math.random() * 6, d: (Math.random() - 0.5) * 14, t: 1.3 + Math.random() * 0.6, boden: p[1], f: f[i % 3] });
    this.wolke([p[0], p[1] + 1, p[2]], 7, { farbe: f[0], gr: 0.7, gr2: 1.9, t: 0.8, a: 0.4, brems: 2.5 }, 2.6 * gross, 0.5);
  }

  knall(p, r) {
    this.wolke(p, 24, { farbe: ['#ffdf80', '#ff9a30', '#ff5a1c'], art: 1, gr: 1.7, gr2: 0.4, t: 0.42, a: 1.7, brems: 4 }, r * 3, 1);
    this.wolke(p, 18, { farbe: ['#4a4644', '#6c6661', '#322f2e'], gr: 1.1, gr2: 3.4, t: 1.6, a: 0.6, brems: 2.6 }, r * 1.7, 2.2);
    this.wolke(p, 20, { farbe: ['#ffd27a', '#ff8a30'], art: 1, gr: 0.16, gr2: 0.05, t: 0.9, schwer: 9, a: 2 }, r * 3.4, 4);
    this.teilchen(...p, 0, 0, 0, { farbe: '#ffe0b0', art: 3, gr: 1, gr2: r * 3.4, t: 0.3, a: 0.8 });
    this.licht.position.set(p[0], p[1] + 1, p[2]); this.licht.color.set(0xff9040); this.licht.intensity = 70; this.licht.distance = 34;
  }

  landung(p, art) {
    const s = { t: 0.9, brems: 2 }, q = [p[0], p[1] + 0.15, p[2]];
    if (art === 'land_donner') {
      for (let k = 0; k < 6; k++) {
        const w = k * 1.2566 + 0.3, r = k ? 1.9 : 0, x = p[0] + Math.cos(w) * r, z = p[2] + Math.sin(w) * r;
        const l = this.zacken([p[0] + Math.cos(w) * r * 0.35, p[1] + (k ? 6 + k * 0.5 : 13), p[2] + Math.sin(w) * r * 0.35], [x, p[1], z], k ? 12 : 22, k ? 0.55 : 0.75, k ? 0.022 : 0.06, 0.34 + k * 0.07);
        if (k) this.zacken(l[7].toArray(), [x + Math.cos(w + 0.6) * 1.3, p[1] + 1.2, z + Math.sin(w + 0.6) * 1.3], 6, 0.35, 0.014, 0.3 + k * 0.06);
        this.teilchen(x, p[1] + 0.2, z, 0, 0, 0, { farbe: '#8ff0ff', art: 1, gr: k ? 0.9 : 2.2, gr2: 0.3, t: 0.4, a: k ? 0.9 : 1.3 });
      }
      for (let i = 0; i < 36; i++) { const w = (i / 36) * 6.283, g = i % 4 === 0; this.teilchen(p[0] + Math.cos(w) * 0.5, p[1] + 0.12, p[2] + Math.sin(w) * 0.5, Math.cos(w) * (g ? 3.6 : 5.4), g ? 4.2 : 0.7, Math.sin(w) * (g ? 3.6 : 5.4), { farbe: g ? '#ffd65a' : '#72ecff', art: g ? 5 : 1, gr: g ? 0.46 : 0.24, gr2: g ? 0.3 : 0.06, t: g ? 1.1 : 0.8, a: g ? 1 : 1.8, brems: 2.6, schwer: g ? 7 : 0 }); }
      this.teilchen(q[0], q[1], q[2], 0, 0, 0, { farbe: '#a8f4ff', art: 3, gr: 0.6, gr2: 9, t: 0.55, a: 0.9 });
      this.licht.position.set(p[0], p[1] + 2.4, p[2]); this.licht.color.set(0x72ecff); this.licht.intensity = 90; this.licht.distance = 38;
    } else if (art === 'land_blitz') { this.zacken([p[0], p[1] + 11, p[2]], p, 18, 0.7, 0.05, 0.38); this.teilchen(p[0], p[1] + 0.2, p[2], 0, 0, 0, { farbe: '#bfe6ff', art: 1, gr: 1.7, gr2: 0.2, t: 0.35, a: 1.2 }); this.wolke(q, 16, { farbe: ['#8fd0ff', '#fff'], art: 1, gr: 0.24, gr2: 0.05, a: 2, ...s }, 6, 2); this.licht.position.set(p[0], p[1] + 2, p[2]); this.licht.color.set(0x90c8ff); this.licht.intensity = 60; this.licht.distance = 30; } else if (art === 'land_feuer') { for (let i = 0; i < 30; i++) { const w = (i / 30) * 6.28; this.teilchen(p[0] + Math.cos(w), p[1] + 0.1, p[2] + Math.sin(w), Math.cos(w) * 3.4, 1.6, Math.sin(w) * 3.4, { farbe: i % 2 ? '#ff7a2a' : '#ffc040', art: 1, gr: 0.8, gr2: 0.15, t: 0.7, a: 1.8, brems: 2 }); } } else if (art === 'land_blumen') this.wolke(q, 34, { farbe: ['#ff9ac8', '#ffd0e4', '#ff6aa8', '#fff2a8'], art: 4, gr: 0.24, gr2: 0.2, t: 2, schwer: 2.4, dreh: 3, brems: 1 }, 3.6, 3.6); else if (art === 'land_konfetti') this.wolke(q, 44, { farbe: ['#ff4a5a', '#ffd84a', '#4ab8ff', '#6ade6a', '#c86aff'], art: 2, gr: 0.12, gr2: 0.1, t: 1.9, schwer: 4, dreh: 8, brems: 1 }, 4, 5); else if (art === 'land_sterne') { this.wolke(q, 34, { farbe: ['#ffe9a0', '#fff', '#ffd060'], art: 4, gr: 0.3, gr2: 0.05, t: 1.7, schwer: 1.4, dreh: 4, brems: 1 }, 4, 3.4); this.teilchen(...q, 0, 0, 0, { farbe: '#ffe9a0', art: 1, gr: 3, gr2: 6, t: 0.4, a: 1 }); } else this.wolke(q, 14, { farbe: '#cbb892', gr: 0.5, gr2: 1.5, a: 0.5, ...s }, 3.4, 0.5);
  }

  verschwinden(p) {
    this.wolke([p[0], p[1] + 0.9, p[2]], 30, { farbe: ['#8fe6ff', '#d8f6ff', '#5ab8ff'], art: 1, gr: 0.4, gr2: 0.08, t: 1.1, a: 1.7, brems: 1.5, schwer: -2 }, 1.8, 1.4);
    this.teilchen(p[0], p[1] + 0.9, p[2], 0, 0, 0, { farbe: '#a8ecff', art: 3, gr: 0.4, gr2: 3.6, t: 0.45, a: 0.9 });
  }

  bild(kam, dt, regen, ort) {
    let n = 0;
    for (let i = this.l.length - 1; i >= 0; i--) {
      const p = this.l[i];
      p.t -= dt;
      if (p.t <= 0) { this.l[i] = this.l[this.l.length - 1]; this.l.pop(); continue; }
      const b = Math.exp(-p.brems * dt);
      p.vx *= b; p.vz *= b; p.vy = p.vy * b - p.schwer * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.w += p.dreh * dt;
    }
    for (const p of this.l) {
      const q = 1 - p.t / p.T, o = n * 4;
      this.ort[o] = p.x; this.ort[o + 1] = p.y; this.ort[o + 2] = p.z; this.ort[o + 3] = p.gr + (p.gr2 - p.gr) * q;
      this.farbe[o] = p.r; this.farbe[o + 1] = p.g; this.farbe[o + 2] = p.b; this.farbe[o + 3] = p.a * Math.min(1, (1 - q) * 2.4);
      this.mehr[n * 2] = p.w; this.mehr[n * 2 + 1] = p.art;
      n++;
    }
    this.netz.geometry.instanceCount = n;
    this.netz.visible = n > 0;
    if (n) for (const a of [this.aO, this.aF, this.aM]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; }
    n = 0;
    this.spuren = this.spuren.filter((s) => (s.t -= dt) > 0);
    for (const s of this.spuren) {
      const l = s.a.distanceTo(s.b), u = 1 - s.t / 0.13, von = Math.min(0.92, u), len = Math.min(l * (1 - von), 14);
      O.position.copy(s.a).lerp(s.b, von); O.lookAt(s.b); O.scale.set(s.dick, s.dick, Math.max(0.1, len)); O.updateMatrix(); this.spurnetz.setMatrixAt(n++, O.matrix);
    }
    this.spurnetz.count = n;
    n = 0;
    this.blitze = this.blitze.filter((s) => (s.t -= dt) > 0);
    for (const s of this.blitze) { const d = s.dick * Math.min(1, (s.t / s.T) * 1.8) * (0.65 + Math.random() * 0.5); O.position.copy(s.a); O.lookAt(s.b); O.scale.set(d, d, s.a.distanceTo(s.b) * 1.03); O.updateMatrix(); this.blitznetz.setMatrixAt(n++, O.matrix); }
    this.blitznetz.count = n;
    if (n) this.blitznetz.instanceMatrix.needsUpdate = true;
    if (n) this.spurnetz.instanceMatrix.needsUpdate = true;
    n = 0;
    this.trumm = this.trumm.filter((s) => (s.t -= dt) > 0);
    for (const s of this.trumm) {
      s.vy -= 15 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; s.w += s.d * dt;
      if (s.y < s.boden + 0.05) { s.y = s.boden + 0.05; s.vy *= -0.3; s.vx *= 0.6; s.vz *= 0.6; s.d *= 0.5; }
      const k = Math.min(1, s.t * 2.5); O.position.set(s.x, s.y, s.z); O.rotation.set(s.w, s.w * 0.7, 0); O.scale.set(s.s[0] * k, s.s[1] * k, s.s[2] * k); O.updateMatrix(); this.trummnetz.setMatrixAt(n, O.matrix); this.trummnetz.setColorAt(n++, C.set(s.f));
    }
    this.trummnetz.count = n;
    if (n) { this.trummnetz.instanceMatrix.needsUpdate = true; this.trummnetz.instanceColor.needsUpdate = true; }
    this.licht.intensity *= Math.exp(-dt * 14);
    this.regennetz.visible = regen && this.faktor > 0.3;
    if (this.regennetz.visible) { this.regenT = ((this.regenT || 0) + dt * 17) % 12; this.regennetz.position.set(ort.x, ort.y - 6 + 6 - this.regenT, ort.z); }
  }
}
const O = new THREE.Object3D(), C = new THREE.Color();
