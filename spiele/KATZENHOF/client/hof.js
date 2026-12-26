import * as THREE from 'three';
import { stoffmaterial, stoffWerte } from '../../STURMKRONE/client/szene/stoffe.js';
import { HIMMEL_GLSL, RAUSCH } from '../../STURMKRONE/client/szene/himmel.js';
import { zufall } from '../../STURMKRONE/gemeinsam/zufall.js';
import { einstellungen } from '../../STURMKRONE/client/einstellungen.js';
import { G, nassMachen } from './teile.js';
import { FELD_B, FELD_H, ERDE, WEG, WASSER, BUSCH, RUND, ECKIG, frei } from './stand.js';

export const T = 1.5;
export const X = (tx) => (tx - 20) * T;
export const Z = (ty) => (ty - 13) * T;
const Q = 8, MB = FELD_B * Q, MH = FELD_H * Q, HB = (FELD_B * T) / 2, HH = (FELD_H * T) / 2;
const M = new THREE.Matrix4(), QU = new THREE.Quaternion(), V = new THREE.Vector3(), W = new THREE.Vector3(), E = new THREE.Euler();
const glatt = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const teich = (x, z) => { const u = (x - X(8.5)) / 5.05, v = (z - Z(20)) / 4.35, w = Math.atan2(v, u); return 1 - Math.hypot(u, v) + Math.sin(w * 3 + 1) * 0.045 + Math.sin(w * 5) * 0.03; };
export function hoehe(x, z) {
  const t = teich(x, z), d = Math.hypot(Math.max(0, Math.abs(x) - HB + 1), Math.max(0, Math.abs(z) - HH + 1));
  let h = -1.15 * glatt(-0.06, 0.5, t);
  if (d > 0) h += glatt(0, 9, d) * 0.5 + glatt(8, 90, d) * (9 + Math.sin(x * 0.043 + 1) * 5 + Math.cos(z * 0.051) * 5 + Math.sin((x + z) * 0.021) * 6) + Math.sin(x * 0.21) * Math.cos(z * 0.19) * 0.35 * glatt(2, 14, d);
  return h;
}

const MASKE = `uniform sampler2D uMaske;vec4 maske(vec2 p){return texture2D(uMaske,(p+vec2(${HB.toFixed(2)},${HH.toFixed(2)}))/vec2(${(HB * 2).toFixed(2)},${(HH * 2).toFixed(2)}));}`;

export class Hof {
  constructor(szene, himmel, stand) {
    this.szene = szene;
    this.himmel = himmel;
    this.s = stand;
    this.g = new THREE.Group();
    szene.add(this.g);
    this.mat = stoffmaterial({ wind: 0.03 });
    this.festmat = stoffmaterial({ fein: false });
    this.pflmat = stoffmaterial({ fein: true });
    this.blattwind(this.pflmat);
    this.maske = new THREE.DataTexture(new Uint8Array(MB * MH * 4), MB, MH);
    Object.assign(this.maske, { magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 8 });
    this.mUni = { value: this.maske };
    this.boden();
    this.wasser();
    this.natur();
    this.beete();
    this.bauten = new THREE.Group();
    this.g.add(this.bauten);
    this.lampen = [];
    this.lichterBauen();
    this.graeser = [];
    this.grasSetzen();
    this.alles();
  }

  blattwind(m) {
    const alt = m.onBeforeCompile;
    m.onBeforeCompile = (s) => {
      alt(s);
      s.vertexShader = s.vertexShader.replace('#include <project_vertex>', `
        #ifdef USE_INSTANCING
        if(vStoff==12){vec3 iw=instanceMatrix[3].xyz;float k=max(transformed.y-0.05,0.0);float b=sin(uZeit*1.7+iw.x*0.5+transformed.x*1.3)+0.6*sin(uZeit*3.1+iw.z*0.8+transformed.z*2.1);transformed.x+=b*k*0.045;transformed.z+=b*k*0.03;}
        #endif
        #include <project_vertex>`);
    };
    m.customProgramCacheKey = () => 'pflanzenwind';
  }

  maskeMalen() {
    const d = this.maske.image.data, b = this.s.boden, roh = new Float32Array(MB * MH * 2);
    for (let j = 0; j < MH; j++) for (let i = 0; i < MB; i++) {
      const a = b[(j / Q) | 0][(i / Q) | 0], o = (j * MB + i) * 2;
      roh[o] = a === WEG ? 1 : 0;
      roh[o + 1] = a === ERDE ? 1 : 0;
    }
    const w = (i, j, c) => roh[(Math.min(MH - 1, Math.max(0, j)) * MB + Math.min(MB - 1, Math.max(0, i))) * 2 + c];
    const kahl = [...RUND.map((r) => ({ x: X(r.x), z: Z(r.y), r: r.id === 'feuer' ? 3.0 : r.r * T + 0.35 })), { x: X(17.6), z: Z(9.6), r: 1.3 }, { x: X(34), z: Z(8.6), r: 1.9 }, { x: X(10.9), z: Z(8.3), r: 1.8 }];
    for (let j = 0; j < MH; j++) for (let i = 0; i < MB; i++) {
      const o = (j * MB + i) * 4;
      for (let c = 0; c < 2; c++) {
        let s = 0;
        const r = c ? 2 : 3;
        for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) s += w(i + u, j + v, c);
        d[o + c] = (s / ((2 * r + 1) ** 2)) * 255;
      }
      const x = ((i + 0.5) / Q) * T - HB, z = ((j + 0.5) / Q) * T - HH;
      let k = 0, h = 0;
      for (const q of kahl) k = Math.max(k, 1 - glatt(q.r * 0.6, q.r, Math.hypot(x - q.x, z - q.z)));
      for (const e of ECKIG) { const ax = Math.max(X(e.x0) - x, x - X(e.x1)), az = Math.max(Z(e.y0) - z, z - Z(e.y1)); h = Math.max(h, 1 - glatt(-0.2, 0.25, Math.max(ax, az))); }
      d[o + 2] = k * 255;
      d[o + 3] = Math.max(h, glatt(-0.12, 0.0, teich(x, z))) * 255;
    }
    this.maske.needsUpdate = true;
  }

  boden() {
    const linie = (halb, fein, weit) => { const l = []; for (let v = -halb; v <= halb + 1e-6; v += fein) l.push(v); let s = fein * 1.5, v = halb; while (v < weit) { v += s; s *= 1.16; l.push(Math.min(v, weit)); l.unshift(-Math.min(v, weit)); } return l; };
    const lx = linie(HB, 0.4, 210), lz = linie(HH, 0.39, 210), nx = lx.length, nz = lz.length, p = new Float32Array(nx * nz * 3), n = new Float32Array(nx * nz * 3), idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
    let o = 0;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++, o += 3) {
      const x = lx[i], z = lz[j], e = 0.35;
      p[o] = x; p[o + 1] = hoehe(x, z); p[o + 2] = z;
      V.set(hoehe(x - e, z) - hoehe(x + e, z), 2 * e, hoehe(x, z - e) - hoehe(x, z + e)).normalize().toArray(n, o);
    }
    o = 0;
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; idx.set([a, a + nx, a + 1, a + 1, a + nx, a + nx + 1], o); o += 6; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    const m = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 });
    m.envMapIntensity = 0.5;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uDetail: stoffWerte.uDetail, uMaske: this.mUni });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vNw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vNw=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        precision highp sampler2DArray;uniform sampler2DArray uDetail;varying vec3 vW;varying vec3 vNw;vec4 dT;
        ${RAUSCH}${MASKE}
        vec4 zwei(vec2 u,float l){float k=texture(uDetail,vec3(u*0.083,8.0)).b;vec4 a=texture(uDetail,vec3(u,l)),b=texture(uDetail,vec3(mat2(0.8,-0.6,0.6,0.8)*u*0.73+0.37,l));return mix(a,b,smoothstep(0.62,0.76,k+(b.b-a.b)*0.5));}`)
        .replace('#include <map_fragment>', `
        vec2 wv=(vec2(rau(vW.xz*1.7),rau(vW.zx*1.7+4.0))-0.5)*0.55+(vec2(rau(vW.xz*6.0),rau(vW.zx*6.0+9.0))-0.5)*0.16;
        vec4 k=maske(vW.xz+wv);float drin=step(abs(vW.x),${HB.toFixed(1)})*step(abs(vW.z),${HH.toFixed(1)});k*=drin;
        vec4 gr=zwei(vW.xz*0.55,15.0),sa=zwei(vW.xz*0.45,8.0),er=zwei(vW.xz*0.36,4.0),st=zwei(vW.xz*0.34,9.0);
        float gross=0.62+fbm(vW.xz*0.06)*0.55+fbm(vW.xz*0.35+7.0)*0.18;
        float weg=smoothstep(0.32,0.62,k.r+(sa.b-0.6)*0.3),erd=smoothstep(0.4,0.7,k.g),kahl=smoothstep(0.35,0.85,k.b+(er.b-0.6)*0.4),nass=smoothstep(-0.015,-0.16,vW.y)*drin;
        vec3 wiese=mix(vec3(0.085,0.19,0.03),vec3(0.20,0.29,0.055),smoothstep(0.65,1.2,gross))*(gr.b*1.45);
        vec3 sand=vec3(0.42,0.32,0.20)*(sa.b*1.42)*mix(0.8,1.1,gross);
        vec3 kies=mix(sand,vec3(0.40,0.37,0.32)*(st.b*1.45),smoothstep(0.52,0.62,fbm(vW.xz*0.9+3.0))*0.7);
        vec3 erde=vec3(0.17,0.098,0.052)*(er.b*1.5);
        vec3 f=mix(wiese,mix(erde,sand,0.35),kahl*0.8);f=mix(f,kies,weg);f=mix(f,erde,erd);f=mix(f,vec3(0.24,0.20,0.12)*(sa.b*1.3),nass);
        dT=mix(gr,sa,max(weg,nass));dT=mix(dT,er,max(erd,kahl*0.7));
        diffuseColor.rgb=f*mix(1.0,0.55,smoothstep(0.02,-0.3,vW.y)*drin);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(clamp(dT.a+0.03,0.4,1.0),0.35,nass*0.7);')
        .replace('#include <normal_fragment_maps>', 'vec2 bn=dT.rg*2.0-1.0;normal=normalize(normal+mat3(viewMatrix)*vec3(bn.x,0.0,bn.y)*0.95);')
        .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=0.55+0.65*dT.b;');
    };
    const o3 = new THREE.Mesh(g, m);
    o3.receiveShadow = true;
    this.g.add(o3);
  }

  wasser() {
    const u = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...this.himmel.uni, uZeit: stoffWerte.uZeit, uDetail: stoffWerte.uDetail, uLicht: { value: 1 } };
    this.wUni = u;
    const m = new THREE.ShaderMaterial({
      transparent: true, uniforms: u, depthWrite: false,
      vertexShader: 'attribute float tief;varying vec3 vW;varying float vT;void main(){vW=(modelMatrix*vec4(position,1.0)).xyz;vT=tief;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.0);}',
      fragmentShader: `precision highp sampler2DArray;varying vec3 vW;varying float vT;uniform float uZeit,uLicht;uniform sampler2DArray uDetail;${RAUSCH}${HIMMEL_GLSL}
        vec2 wl(vec2 p,vec2 v){return texture(uDetail,vec3(p+v*uZeit,17.0)).rg*2.0-1.0;}
        void main(){float t=vT;vec2 g=wl(vW.xz*0.10,vec2(0.012,0.008))*0.5+wl(vW.zx*0.23+0.3,vec2(-0.018,0.013))*0.35+wl(vW.xz*0.6,vec2(0.03,-0.025))*0.18;
        vec3 n=normalize(vec3(-g.x*0.2,1.0,-g.y*0.2)),v=normalize(cameraPosition-vW);float f=0.03+0.97*pow(1.0-max(dot(n,v),0.0),5.0);
        vec3 c=mix(vec3(0.05,0.36,0.33),vec3(0.008,0.10,0.13),1.0-exp(-max(t,0.0)*2.2))*(0.12+0.9*uLicht);
        vec3 r=reflect(-v,n);r.y=abs(r.y)+0.02;c=mix(c,himmelfarbe(normalize(r),0.0),min(f,0.75));
        c+=uSf*pow(max(dot(normalize(r),uSonne),0.0),500.0)*10.0*uLicht;
        float s=smoothstep(0.09,0.0,t+sin(t*40.0-uZeit*1.2+rau(vW.xz)*5.0)*0.02);c=mix(c,vec3(0.85,0.93,0.95)*(0.15+0.6*uLicht),s*0.55);
        gl_FragColor=vec4(c,clamp(0.35+t*1.4+f+s*0.4,0.0,0.97)*smoothstep(0.0,0.05,t));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`,
    });
    const g = new THREE.PlaneGeometry(12, 11, 60, 56).rotateX(-Math.PI / 2).translate(X(8.5), -0.14, Z(20)), p = g.attributes.position, t = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) t[i] = -0.14 - hoehe(p.getX(i), p.getZ(i));
    g.setAttribute('tief', new THREE.BufferAttribute(t, 1));
    const o = new THREE.Mesh(g, m);
    o.renderOrder = 3;
    this.g.add(o);
  }

  viele(name, l, mat = this.mat, schatten = true) {
    if (!l.length || !G[name]) return null;
    const o = new THREE.InstancedMesh(G[name], mat, l.length);
    l.forEach(([x, y, z, d = 0, k = 1, n = 0], i) => o.setMatrixAt(i, M.compose(V.set(x, y, z), QU.setFromEuler(E.set(n, d, 0, 'YXZ')), W.setScalar(k))));
    o.castShadow = schatten;
    o.receiveShadow = true;
    o.computeBoundingSphere();
    this.g.add(o);
    return o;
  }

  natur() {
    const z = zufall(77), l = {}, dazu = (n, x, zz, d, k, y = 0) => (l[n] ||= []).push([x, hoehe(x, zz) + y, zz, d, k]);
    for (let y = 0; y < FELD_H; y++) for (let x = 0; x < FELD_B; x++) {
      if (this.s.boden[y][x] !== BUSCH) continue;
      if (y === 12 && x > 36) continue;
      const innen = x >= 1 && y >= 2 && x <= FELD_B - 2 && y <= FELD_H - 2;
      if (z() < (innen ? 0.42 : 0.5)) dazu(z() < 0.75 ? 'busch_rund' : 'busch_beere', X(x + 0.2 + z() * 0.6), Z(y + 0.2 + z() * 0.6), z() * 6.28, z.von(0.75, 1.15), -0.05);
    }
    const art = ['baum_eiche', 'baum_ahorn', 'baum_birke', 'baum_tanne', 'baum_fichte', 'baum_eiche', 'baum_herbst'];
    let n = 0;
    for (let i = 0; i < 900 && n < 260; i++) {
      const w = z() * 6.283, r = Math.pow(z(), 0.7), x = Math.cos(w) * (HB + 1.5 + r * 95), q = Math.sin(w) * (HH + 1.5 + r * 95), d = Math.hypot(Math.max(0, Math.abs(x) - HB), Math.max(0, Math.abs(q) - HH));
      if (d < 1.2 || (q > HH - 2 && Math.abs(x) < 26 && d < 16 && z() < 0.75) || (Math.abs(q - Z(12.5)) < 4 && x > 0)) continue;
      dazu(z.aus(art) + (d > 26 ? '__f' : ''), x, q, z() * 6.28, z.von(0.85, 1.4), -0.1);
      n++;
    }
    for (let i = 0; i < 44; i++) { const w = z() * 6.283, x = X(8.5) + Math.cos(w) * z.von(5.0, 5.5), q = Z(20) + Math.sin(w) * z.von(4.3, 4.75); if (z() < 0.4) dazu('fels_klein', x, q, z() * 6, z.von(0.35, 0.8), -0.03); else dazu('gras', x, q, z() * 6, z.von(1.0, 1.7)); }
    for (let i = 0; i < 70; i++) { const x = z.von(-HB + 3, HB - 3), q = z.von(-HH + 5, HH - 5), tx = x / T + 20, ty = q / T + 13; if (this.s.boden[ty | 0][tx | 0] === 0 && frei(this.s, tx, ty, 0.5) && teich(x, q) < -0.15) dazu('blumen', x, q, z() * 6, z.von(0.7, 1)); }
    for (const [x, y, d, k] of [[38.6, 5.4, 1, 1], [1.6, 23.4, 2, 1.1], [38, 21.5, 0, 0.9]]) dazu('fels_gross', X(x), Z(y), d, k);
    for (const [x, y, d] of [[31, 8.7, 0.3], [30.7, 7.8, 1.2], [36.8, 8.4, 2]]) dazu('heuballen', X(x), Z(y), d, 0.8);
    dazu('bank', X(18.2), Z(9.35), 0, 1);
    dazu('laterne', X(15.2), Z(11.2), 1.57, 0.8);
    dazu('laterne', X(30.9), Z(13.1), Math.PI, 0.8);
    for (const [k, v] of Object.entries(l)) this.viele(k, v);
    this.fest = new THREE.Group();
    this.g.add(this.fest);
    const setz = (n, x, y, d, eltern = this.fest, h = 0) => { const o = new THREE.Mesh(G[n], this.festmat); o.position.set(X(x), h, Z(y)); o.rotation.y = d; o.castShadow = o.receiveShadow = true; eltern.add(o); return o; };
    this.setz = setz;
    setz('haus', 18.6, 7.25, 0);
    setz('karren', 6.4, 9.2, 0.5);
    setz('holzstapel', 10.9, 7.4, 0);
    setz('stand', 34.5, 14, 0);
  }

  beete() {
    const n = FELD_B * FELD_H, neu = (g, m = this.festmat) => { const o = new THREE.InstancedMesh(g, m, n); o.count = 0; o.frustumCulled = false; o.receiveShadow = true; this.g.add(o); return o; };
    this.beet = [neu(G.beet), neu(nassMachen(G.beet))];
    this.pfl = {};
    for (const k of ['minze0', 'minze1', 'minze2', 'weizen0', 'weizen1', 'weizen2', 'weizen3']) { this.pfl[k] = neu(G[k], this.pflmat); this.pfl[k].castShadow = true; }
  }

  beeteSetzen() {
    const nr = [0, 0], pn = Object.fromEntries(Object.keys(this.pfl).map((k) => [k, 0]));
    for (let y = 0; y < FELD_H; y++) for (let x = 0; x < FELD_B; x++) {
      if (this.s.boden[y][x] !== ERDE) continue;
      const p = this.s.pflanzen.get(`${x},${y}`), k = p?.nass ? 1 : 0;
      M.makeRotationY((x * 7 + y * 3) % 2 ? Math.PI : 0).setPosition(X(x + 0.5), 0, Z(y + 0.5));
      this.beet[k].setMatrixAt(nr[k]++, M);
      if (p) { const n = p.sorte + p.stufe; this.pfl[n].setMatrixAt(pn[n]++, M); }
    }
    this.beet.forEach((o, i) => { o.count = nr[i]; o.instanceMatrix.needsUpdate = true; });
    for (const [k, o] of Object.entries(this.pfl)) { o.count = pn[k]; o.visible = pn[k] > 0; o.instanceMatrix.needsUpdate = true; }
  }

  bautenSetzen() {
    const b = this.s.gebaut, g = this.bauten;
    g.clear();
    const zaun = b.zaun ? 'zaun' : 'zaun_alt', z = zufall(3), l = [];
    for (let i = 0; i < 18; i++) for (const y of [2.35, 23.65]) if (b.zaun || z() < 0.4) l.push([X(3) + i * 3 + 1.5, 0, Z(y), 0]);
    for (let i = 0; i < 11; i++) for (const x of [2.05, 38]) { const q = Z(2.4) + i * 3 + 1.4; if (x > 30 && Math.abs(q - Z(12.5)) < 1.6) continue; if (b.zaun || z() < 0.4) l.push([X(x), 0, q, Math.PI / 2]); }
    const o = new THREE.InstancedMesh(G[zaun], this.festmat, l.length);
    l.forEach(([x, y, q, d], i) => o.setMatrixAt(i, M.makeRotationY(d).setPosition(x, y, q)));
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    this.setz(b.brunnen ? 'brunnen' : 'brunnen_alt', 13.5, 14.5, 0.3, g).scale.setScalar(b.brunnen ? 0.92 : 1);
    this.setz(b.scheune ? 'scheune' : 'scheune_alt', 34, 6, 0, g).scale.setScalar(0.94);
    this.setz(b.feuer ? 'feuer' : 'feuer_alt', 19.5, 21.5, 0.4, g);
    this.flamme = b.feuer ? this.setz('flamme', 19.5, 21.5, 0, g) : null;
    if (this.flamme) this.flamme.castShadow = false;
    this.lampions = [];
    if (b.feuer) {
      const mx = X(19.5), mz = Z(21.5), r = 5.2, m = [];
      for (let i = 0; i < 6; i++) { const w = (i / 6) * 6.283 + 0.5; m.push([mx + Math.cos(w) * r, Math.min(mz + Math.sin(w) * r, Z(23.4))]); }
      const seil = new THREE.LineBasicMaterial({ color: 0x3a3028 });
      m.forEach(([x, q], i) => {
        const p = new THREE.Mesh(G.mast, this.festmat); p.position.set(x, hoehe(x, q), q); p.castShadow = true; g.add(p);
        const [x2, q2] = m[(i + 1) % 6], pk = [];
        for (let k = 0; k <= 12; k++) { const t = k / 12; pk.push(new THREE.Vector3(x + (x2 - x) * t, 3.25 - Math.sin(t * Math.PI) * 0.7, q + (q2 - q) * t)); }
        g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pk), seil));
        for (const k of [2, 4, 6, 8, 10]) { const a = new THREE.Mesh(G.lampion, this.festmat); a.position.copy(pk[k]); a.position.y -= 0.25; g.add(a); this.lampions.push(a); }
      });
    }
  }

  lichterBauen() {
    const punkt = (x, y, h, farbe, weit) => { const l = new THREE.PointLight(farbe, 0, weit, 1.7); l.position.set(X(x), h, Z(y)); this.szene.add(l); return l; };
    this.hauslicht = punkt(18.5, 9.3, 1.9, 0xffb45a, 11);
    this.scheunenlicht = punkt(34.9, 8.2, 2, 0xffb45a, 11);
    this.feuerlicht = punkt(19.5, 21.5, 1.1, 0xff9c55, 19);
    this.wegelicht = punkt(15.6, 11.2, 3, 0xffd28a, 13);
    this.standlicht = punkt(30.9, 12.6, 3, 0xffd28a, 13);
  }

  grasSetzen() {
    for (const g of this.graeser) { this.g.remove(g); g.geometry.dispose(); }
    const n = einstellungen().gras;
    this.graeser = n ? [this.halme(Math.min(n, 60000) * 0.62, 15, 0, 1), this.halme(Math.min(n, 60000) * 0.38, 38, 12, 1.9)] : [];
    for (const g of this.graeser) this.g.add(g);
  }

  halme(menge, weite, ab, gross) {
    menge = Math.round(menge);
    const g = new THREE.InstancedBufferGeometry(), p = [], h = [], a = [], idx = [], z = zufall(5), stufen = ab ? [[0, 1], [0.6, 0.7], [1, 0]] : [[0, 1], [0.35, 0.92], [0.7, 0.62], [1, 0]];
    for (let i = 0; i < 7; i++) {
      const w = z() * 6.28, r = z() * 0.2, bx = Math.cos(w) * r, bz = Math.sin(w) * r, d = z() * 6.28, b = 0.011 + z() * 0.01, l = 0.13 + z() * 0.17, nx = Math.cos(w + z()) * 0.13, nz = Math.sin(w + z()) * 0.13, o = p.length / 3;
      let n = 0;
      for (const [k, s] of stufen) for (const q of s ? [-1, 1] : [0]) { p.push(bx + Math.cos(d) * b * q * s + nx * k * k, l * k * (1 - k * 0.12), bz + Math.sin(d) * b * q * s + nz * k * k); h.push(k); a.push(Math.cos(d) * q * 0.5, Math.sin(d) * q * 0.5); n++; }
      for (let q = 0; q < n - 3; q += 2) idx.push(o + q, o + q + 1, o + q + 2, o + q + 2, o + q + 1, o + q + 3);
      idx.push(o + n - 3, o + n - 2, o + n - 1);
    }
    const off = new Float32Array(menge * 3);
    for (let i = 0; i < off.length; i++) off[i] = z();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('k', new THREE.Float32BufferAttribute(h, 1));
    g.setAttribute('na', new THREE.Float32BufferAttribute(a, 2));
    g.setAttribute('wo', new THREE.InstancedBufferAttribute(off, 3));
    g.setIndex(idx);
    g.instanceCount = menge;
    this.ortUni ||= { value: new THREE.Vector3() };
    const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uOrt: this.ortUni, uRing: { value: new THREE.Vector3(weite, ab, gross) }, uZeit: stoffWerte.uZeit, uMaske: this.mUni });
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float k;attribute vec3 wo;attribute vec2 na;uniform vec3 uOrt,uRing;uniform float uZeit;varying vec4 vG;${RAUSCH}${MASKE}`)
        .replace('#include <beginnormal_vertex>', 'float w=wo.z*6.28,c=cos(w),s=sin(w);mat2 dr=mat2(c,-s,s,c);vec3 objectNormal=normalize(vec3(dr*na*0.9,1.0).xzy);')
        .replace('#include <begin_vertex>', `float W=uRing.x;vec2 q=mod(wo.xy*W*2.0-uOrt.xz,vec2(W*2.0))-W+uOrt.xz;float e=distance(q,uOrt.xz);
          float inn=step(abs(q.x),${(HB - 0.6).toFixed(1)})*step(abs(q.y),${(HH - 0.6).toFixed(1)});vec4 f=maske(q);
          float gut=inn*(1.0-smoothstep(0.7,1.0,e/W))*smoothstep(uRing.y*0.55,uRing.y+0.01,e+0.01)*(1.0-smoothstep(0.12,0.4,f.r))*(1.0-smoothstep(0.1,0.35,f.g))*(1.0-smoothstep(0.3,0.8,f.b))*(1.0-smoothstep(0.02,0.4,f.a));
          float bu=rau(q*0.4);vec3 p=position*vec3(uRing.z,1.0,uRing.z)*(0.6+wo.z*0.5)*(0.7+bu*0.8)*gut;p.xz=dr*p.xz;
          float bo=rau(q*0.09-vec2(uZeit*0.45,uZeit*0.3));p.xz+=vec2(0.8,0.5)*(bo*bo*0.2+sin(uZeit*2.4+q.x*0.7+q.y*0.5+wo.z*6.0)*0.02)*k*k*gut;
          vec2 tr=q-uOrt.xz;float na2=smoothstep(0.55,0.1,length(tr));p.xz+=normalize(tr+1e-4)*na2*0.16*k;p.y*=1.0-na2*0.6;
          vec3 transformed=vec3(q.x,0.0,q.y)+p;
          vec3 fa=mix(vec3(0.075,0.18,0.028),vec3(0.24,0.33,0.06),bu*0.75+wo.z*0.25)*mix(0.45,1.35,k);vG=vec4(fa,k);`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vG;').replace('#include <map_fragment>', 'diffuseColor.rgb=vG.rgb;').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');
    };
    m.customProgramCacheKey = () => 'hofgras';
    const o = new THREE.Mesh(g, m);
    o.frustumCulled = false;
    o.receiveShadow = true;
    return o;
  }

  alles() { this.maskeMalen(); this.beeteSetzen(); this.bautenSetzen(); }

  bild(dt, ort, t) {
    const n = this.himmel.nacht, k = glatt(0.15, 0.7, n), z = stoffWerte.uZeit.value;
    if (this.ortUni) this.ortUni.value.copy(ort);
    this.wUni.uLicht.value = 1 - n * 0.88;
    this.hauslicht.intensity = 7 * k;
    this.wegelicht.intensity = this.standlicht.intensity = 9 * k;
    this.scheunenlicht.intensity = this.s.gebaut.scheune ? 7 * k : 0;
    const an = this.s.gebaut.feuer && t > 0.7;
    this.glut = (this.glut || 0) + ((an ? 1 : 0) - (this.glut || 0)) * Math.min(1, dt * 1.5);
    if (this.flamme) {
      this.flamme.visible = this.glut > 0.03;
      const f = this.glut;
      this.flamme.scale.set(f * (0.95 + Math.sin(z * 9) * 0.06), f * (1 + Math.sin(z * 13) * 0.11 + Math.sin(z * 7.3) * 0.08), f * (0.95 + Math.cos(z * 11) * 0.06));
      this.flamme.rotation.y = z * 0.9;
    }
    this.feuerlicht.intensity = this.glut * (0.25 + 0.75 * k) * (26 + Math.sin(z * 11) * 4 + Math.sin(z * 17.3) * 3);
    for (const [i, a] of (this.lampions || []).entries()) { a.visible = this.s.fest; a.rotation.z = Math.sin(z * 1.4 + i) * 0.09; }
  }
}
