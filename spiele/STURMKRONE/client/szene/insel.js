import * as THREE from 'three';
import { stoffWerte, stoffmaterial } from './stoffe.js';
import { TEILGEO } from './modelle.js';
import { umbaunetz } from './umbaunetz.js';
import { RAUSCH, HIMMEL_GLSL } from './himmel.js';
import { einstellungen } from '../einstellungen.js';
import { TEILE, TEILNR } from '../../gemeinsam/teile.js';
import { HALB, N, ZELLE, ANLAGE } from '../../gemeinsam/welt.js';
import { rauschen, zufall } from '../../gemeinsam/zufall.js';

const K = 1024;
const farbe = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const F = { wiese: farbe('#5da23a'), wiese2: farbe('#82b843'), wald: farbe('#4c7d38'), sand: farbe('#e2c487'), nass: farbe('#c9b07a'), fels: farbe('#99928a'), schnee: farbe('#eef4fa'), erde: farbe('#8f6b42'), acker: farbe('#d8b045'), acker2: farbe('#a6843a'), beton: farbe('#8d8a84'), asphalt: farbe('#605f70'), rand: farbe('#c9bcb2'), pflaster: farbe('#b9a8a2'), grund: farbe('#4f8f84') };
const glatt = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function farbkarte(welt) {
  const g = welt.g, d = new Uint8Array(K * K * 4), r1 = rauschen(welt.saat + 11), r2 = rauschen(welt.saat + 12);
  const c = [0, 0, 0], mix = (f, k) => { c[0] += (f[0] - c[0]) * k; c[1] += (f[1] - c[1]) * k; c[2] += (f[2] - c[2]) * k; };
  for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) {
    const x = (i + 0.5) - HALB, z = (j + 0.5) - HALB, y = g.roh(x, z), o = (j * K + i) * 4;
    const n = r1(x / 42, z / 42, 3), n2 = r2(x / 7, z / 7, 2);
    c[0] = F.wiese[0]; c[1] = F.wiese[1]; c[2] = F.wiese[2];
    mix(F.wiese2, glatt(0.42, 0.62, n));
    let hart = 0;
    for (const q of welt.orte) {
      const e = Math.hypot(x - q.x, z - q.z) + (n2 - 0.5) * 16;
      if (e > q.r * 1.25) continue;
      const k = 1 - glatt(q.r * 0.82, q.r * 1.12, e);
      if (q.grund === 'wald') mix(F.wald, k);
      else if (q.grund === 'sand') mix(F.sand, k);
      else if (q.grund === 'platz') { const p = 1 - glatt(q.r * 0.94, q.r * 0.99, Math.hypot(x - q.x, z - q.z)); mix(F.pflaster, p * 0.92); hart = Math.max(hart, p * 0.96); } else if (q.grund === 'arena') { mix(F.pflaster, (1 - glatt(q.r * 0.86, q.r * 0.96, e)) * 0.35); } else if (q.grund === 'beton') { mix(n2 > 0.55 ? F.beton : F.erde, k * 0.82); hart = Math.max(hart, k * (n2 > 0.55 ? 0.8 : 0.5)); } else if (q.grund === 'stadt') { mix(F.pflaster, glatt(0.4, 0.6, k) * glatt(0.47, 0.52, n2)); hart = Math.max(hart, glatt(0.4, 0.6, k) * 0.95 * glatt(0.47, 0.52, n2)); } else if (q.grund === 'acker' && x > q.x - 9 && x < q.x + 37 && z > q.z + 5 && z < q.z + 51) { mix(Math.floor(x) % 3 ? F.acker : F.acker2, 0.92); hart = 0.55; }
    }
    for (const [a, b, e, f] of welt.flaechen || []) if (x > a && x < e && z > b && z < f) { mix(F.beton, 0.9); hart = 0.95; }
    if (y > 24 && welt.art !== 'training') mix(F.fels, glatt(24, 38, y + n2 * 8) * 0.8);
    if (y > 40) mix(F.schnee, glatt(44, 52, y + (n - 0.5) * 16));
    mix(F.sand, 1 - glatt(1.5, 3.0, y + (n2 - 0.5) * 1.6));
    mix(F.nass, 1 - glatt(0.1, 0.9, y));
    mix(F.grund, 1 - glatt(-4, -0.4, y));
    if (y < 2.4) hart = Math.max(hart, 0.45);
    const v = 0.9 + n2 * 0.2;
    d[o] = Math.min(255, c[0] * v); d[o + 1] = Math.min(255, c[1] * v); d[o + 2] = Math.min(255, c[2] * v); d[o + 3] = hart * 255;
  }
  for (const s of welt.strassen) for (let q = 0; q < s.length - 1; q++) {
    const [ax, az] = s[q], [bx, bz] = s[q + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    const stadt = Math.hypot(ax, az) < 110 && Math.hypot(bx, bz) < 110;
    for (let j = Math.max(0, Math.floor(Math.min(az, bz) - 6 + HALB)); j < Math.min(K, Math.max(az, bz) + 6 + HALB); j++) for (let i = Math.max(0, Math.floor(Math.min(ax, bx) - 6 + HALB)); i < Math.min(K, Math.max(ax, bx) + 6 + HALB); i++) {
      const x = i + 0.5 - HALB, z = j + 0.5 - HALB, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / l2)), e = Math.hypot(x - ax - dx * t, z - az - dz * t);
      const o = (j * K + i) * 4;
      if (g.roh(x, z) < 0.6) continue;
      const innen = 1 - glatt(2.6, 3.4, e), aussen = 1 - glatt(4.0, 4.8, e), f = stadt ? F.asphalt : F.erde, rand = stadt ? F.rand : null;
      if (rand && d[o] !== f[0]) for (let m = 0; m < 3; m++) d[o + m] += (rand[m] - d[o + m]) * aussen * (d[o + 3] > 250 ? 0 : 1);
      for (let m = 0; m < 3; m++) d[o + m] += (f[m] - d[o + m]) * innen;
      d[o + 3] = Math.max(d[o + 3], (innen || (stadt ? aussen * 0.9 : aussen * 0.45)) * 255);
    }
  }
  for (const t of welt.teile) {
    if (!/^boden_(?!gras)/.test(TEILE[t.t].name) || Math.abs(t.y - g.hoehe(t.x, t.z)) > 0.9) continue;
    const x = Math.floor(t.x - 2 + HALB), z = Math.floor(t.z - 2 + HALB);
    for (let j = Math.max(0, z); j < Math.min(K, z + 4); j++) for (let i = Math.max(0, x); i < Math.min(K, x + 4); i++) { const o = (j * K + i) * 4; d[o + 3] = Math.max(d[o + 3], 128); }
  }
  return d;
}

const SCHLUESSEL = 'uniform sampler2D uHoehe;';
const HOEHE_GLSL = `
float hoehe(vec2 p){vec2 u=clamp((p+${HALB.toFixed(1)})/${ZELLE.toFixed(1)},vec2(0.0),vec2(${(N - 1.001).toFixed(3)}));ivec2 i=ivec2(u);vec2 f=u-vec2(i);
float a=texelFetch(uHoehe,i,0).r,b=texelFetch(uHoehe,i+ivec2(1,0),0).r,c=texelFetch(uHoehe,i+ivec2(0,1),0).r,d=texelFetch(uHoehe,i+ivec2(1,1),0).r;
return f.x+f.y<=1.0?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.0-f.x)+(b-d)*(1.0-f.y);}`;

const TON = new THREE.Color();
const PUTZ = [[1, 1, 1], [1.05, 0.7, 0.55], [0.55, 0.82, 1.08], [1.08, 0.86, 0.46], [0.62, 0.95, 0.78], [1.06, 0.74, 0.8], [0.8, 0.74, 1.06]];
const ZIEGEL = [[1, 1, 1], [1.16, 1, 0.86], [0.86, 0.8, 0.9], [1.2, 0.86, 0.74]];
const DACH = [[1, 1, 1], [1.12, 0.9, 0.7], [0.8, 0.95, 1.05]];

export class Insel {
  constructor(szene, welt, himmel) {
    this.szene = szene;
    this.welt = welt;
    this.himmel = himmel;
    this.gruppe = new THREE.Group();
    szene.add(this.gruppe);
    this.teile = new Map();
    this.sicht = 260;
    this.nah = 1;
    this.karte = farbkarte(welt);
    this.farbtex = new THREE.DataTexture(this.karte, K, K);
    Object.assign(this.farbtex, { colorSpace: THREE.SRGBColorSpace, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 16, needsUpdate: true });
    this.hoehentex = new THREE.DataTexture(welt.g.h, N, N, THREE.RedFormat, THREE.FloatType);
    this.hoehentex.needsUpdate = true;
    this.gelaende();
    this.wasser();
    this.batch();
    szene.userData.sonne = himmel.richtung;
    this.sturmwand();
    this.ferne();
  }

  gelaende() {
    const g = this.welt.g, C = 32, mat = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 });
    mat.envMapIntensity = 0.5;
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uDetail: stoffWerte.uDetail, uFarbe: { value: this.farbtex } });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vNw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vNw=normal;');
      s.uniforms.uZeit = stoffWerte.uZeit;
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
          precision highp sampler2DArray;uniform sampler2DArray uDetail;uniform sampler2D uFarbe;uniform float uZeit;varying vec3 vW;varying vec3 vNw;vec4 dT;
          ${RAUSCH}
          vec4 zwei(vec2 u,float l){float k=texture(uDetail,vec3(u*0.083,8.0)).b;vec4 a=texture(uDetail,vec3(u,l)),b=texture(uDetail,vec3(mat2(0.8,-0.6,0.6,0.8)*u*0.73+0.37,l));return mix(a,b,smoothstep(0.62,0.76,k+(b.b-a.b)*0.5));}`)
        .replace('#include <map_fragment>', `
          vec2 wv=(vec2(fbm(vW.xz*0.55),fbm(vW.zx*0.55+9.0))-0.47)*3.4+(vec2(rau(vW.xz*3.1),rau(vW.zx*3.1+4.0))-0.5)*0.5;
          vec4 kf=texture2D(uFarbe,(vW.xz+wv+${HALB.toFixed(1)})/${(HALB * 2).toFixed(1)});
          float ab=length(vViewPosition),fern=smoothstep(30.0,170.0,ab);
          float gruen=smoothstep(1.02,1.3,kf.g/max(kf.r,0.02)),sandig=(1.0-gruen)*smoothstep(0.42,0.62,kf.r)*(1.0-smoothstep(0.55,0.8,kf.a));
          vec4 gr=zwei(vW.xz*0.55,15.0),st=zwei(vW.xz*0.30,9.0),sa=zwei(vW.xz*0.42,8.0),er=zwei(vW.xz*0.36,4.0);
          float gross=0.62+fbm(vW.xz*0.045)*0.55+fbm(vW.xz*0.31+7.0)*0.18;
          float felsig=smoothstep(0.17,0.34,1.0-vNw.y+(gross-0.95)*0.12+(gr.b-0.6)*0.12);
          vec3 tb=pow(abs(vNw),vec3(4.0));tb/=tb.x+tb.y+tb.z;
          vec4 fe=texture(uDetail,vec3(vW.zy*0.11,13.0))*tb.x+texture(uDetail,vec3(vW.xz*0.11,13.0))*tb.y+texture(uDetail,vec3(vW.xy*0.11,13.0))*tb.z;
          vec4 fe2=texture(uDetail,vec3((abs(vNw.x)>abs(vNw.z)?vW.zy:vW.xy)*0.031,13.0));
          float hart=smoothstep(0.62,0.9,kf.a);
          dT=mix(er,gr,gruen);dT=mix(dT,sa,sandig);dT=mix(dT,st,hart);
          float hell=mix(dT.b*1.4167,0.94,fern*0.55)*mix(1.0,gross,0.5*(1.0-hart));
          vec3 boden=kf.rgb*hell;boden*=mix(vec3(1.0),mix(vec3(0.86,1.02,0.74),vec3(1.16,1.05,0.7),smoothstep(0.7,1.15,gross)),gruen*0.75);
          float lage=0.5+0.5*sin(vW.y*1.7+(fe2.b-0.6)*9.0);
          vec3 stein=mix(vec3(0.30,0.265,0.235),vec3(0.47,0.42,0.36),lage*0.6+0.2)*(fe.b*1.5)*(0.55+fe2.b*0.75);stein=mix(stein,vec3(0.86,0.92,0.98)*(0.8+fe.b*0.3),smoothstep(42.0,52.0,vW.y)*step(0.0,vNw.y-0.62));
          diffuseColor.rgb=mix(boden,stein,felsig);
          dT.rg=mix(dT.rg*1.0,vec2(0.5),fern*0.8);fe.rg=mix(fe.rg,fe2.rg,0.35+fern*0.4);
          float nass=1.0-smoothstep(0.15,0.75,vW.y+(gross-0.9)*0.4);diffuseColor.rgb*=mix(1.0,0.62,nass);
          if(vW.y<0.1){float ka=texture(uDetail,vec3(vW.xz*0.16+uZeit*0.018,17.0)).b*texture(uDetail,vec3(vW.zx*0.13-uZeit*0.014,17.0)).b;diffuseColor.rgb+=diffuseColor.rgb*ka*3.4*exp(vW.y*0.16);}`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(clamp(mix(dT.a,fe.a,felsig)+0.03,0.4,1.0),0.3,nass*step(0.0,vW.y));')
        .replace('#include <normal_fragment_maps>', 'vec2 bn=dT.rg*2.0-1.0,fn=fe.rg*2.0-1.0;vec3 fw=abs(vNw.x)>abs(vNw.z)?vec3(0.0,fn.y,fn.x):vec3(fn.x,fn.y,0.0);normal=normalize(normal+mat3(viewMatrix)*mix(vec3(bn.x,0.0,bn.y)*0.95,fw*1.25,felsig));')
        .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=mix(1.0,0.55+0.65*dT.b,1.0-fern);');
    };
    this.bodenmat = mat;
    for (let cj = 0; cj < (N - 1) / C; cj++) for (let ci = 0; ci < (N - 1) / C; ci++) {
      const m = C + 1, p = new Float32Array(m * m * 3), n = new Float32Array(m * m * 3), idx = [];
      let hoch = -99;
      for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
        const gi = ci * C + i, gj = cj * C + j, o = (j * m + i) * 3, x = gi * ZELLE - HALB, z = gj * ZELLE - HALB;
        p[o] = x; p[o + 1] = g.h[gj * N + gi]; p[o + 2] = z;
        hoch = Math.max(hoch, p[o + 1]);
        const L = g.h[gj * N + Math.max(0, gi - 1)], R = g.h[gj * N + Math.min(N - 1, gi + 1)], U = g.h[Math.max(0, gj - 1) * N + gi], D = g.h[Math.min(N - 1, gj + 1) * N + gi], l = Math.hypot(L - R, 8, U - D);
        n[o] = (L - R) / l; n[o + 1] = 8 / l; n[o + 2] = (U - D) / l;
      }
      if (hoch < -7) continue;
      for (let j = 0; j < C; j++) for (let i = 0; i < C; i++) {
        const x = (ci * C + i) * ZELLE - HALB + 2, z = (cj * C + j) * ZELLE - HALB + 2;
        if (this.welt.art === 'insel' && x > ANLAGE.x0 && x < ANLAGE.x1 && z > ANLAGE.z0 && z < ANLAGE.z1) continue;
        const a = j * m + i;
        idx.push(a, a + m, a + 1, a + 1, a + m, a + m + 1);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(n, 3));
      geo.setIndex(idx);
      const o = new THREE.Mesh(geo, mat);
      o.receiveShadow = true;
      this.gruppe.add(o);
    }
  }

  wasser() {
    const h = this.himmel.uni;
    this.spiegel = { m: new THREE.Matrix4(), k: new THREE.PerspectiveCamera(), z: null, an: { value: 0 }, t: { value: null } };
    this.wasserUni = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...h, uZeit: stoffWerte.uZeit, uHoehe: { value: this.hoehentex }, uDetail: stoffWerte.uDetail, uSpan: this.spiegel.an, uSpt: this.spiegel.t, uSpm: { value: this.spiegel.m } };
    const m = new THREE.ShaderMaterial({
      transparent: true, fog: true, uniforms: this.wasserUni, depthWrite: false,
      vertexShader: `varying vec3 vW;varying vec4 vS;uniform float uZeit;uniform mat4 uSpm;
        #include <common>
        #include <fog_pars_vertex>
        void main(){vec3 p=position;p.xz+=floor(cameraPosition.xz/8.0)*8.0;p.y=sin(p.x*0.09+uZeit*0.9)*0.09+cos(p.z*0.11+uZeit*0.7)*0.09+sin((p.x+p.z)*0.23+uZeit*1.3)*0.04-0.1;vW=p;vS=uSpm*vec4(p,1.0);vec4 mvPosition=viewMatrix*vec4(p,1.0);gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
        }`,
      fragmentShader: `precision highp sampler2DArray;varying vec3 vW;varying vec4 vS;uniform float uZeit,uSpan;uniform sampler2DArray uDetail;uniform sampler2D uSpt;${SCHLUESSEL}
        #include <common>
        #include <fog_pars_fragment>
        ${HOEHE_GLSL}${RAUSCH}${HIMMEL_GLSL}
        vec2 wl(vec2 p,vec2 v){return texture(uDetail,vec3(p+v*uZeit,17.0)).rg*2.0-1.0;}
        void main(){float t=(abs(vW.x)>511.0||abs(vW.z)>511.0)?14.0:-hoehe(vW.xz)+vW.y;
        if(t<-0.35)discard;
        float ab=distance(vW,cameraPosition),nf=1.0-smoothstep(30.0,420.0,ab);
        vec2 g=wl(vW.xz*0.021,vec2(0.006,0.004))*0.5+wl(vW.zx*0.047+0.3,vec2(-0.011,0.008))*0.42+wl(vW.xz*0.13,vec2(0.021,-0.017))*0.34*nf+wl(vW.zx*0.41,vec2(0.04,0.033))*0.2*nf*nf;
        g+=0.12*vec2(cos(vW.x*0.35+vW.z*0.2+uZeit*1.4),cos(vW.z*0.41-vW.x*0.13+uZeit*1.2));
        vec3 n=normalize(vec3(-g.x*0.42,1.0,-g.y*0.42)),v=normalize(cameraPosition-vW);float f=0.02+0.98*pow(1.0-max(dot(n,v),0.0),5.0);f=mix(f,min(f,0.62),smoothstep(300.0,40.0,ab));
        float li=0.35+0.75*max(uSonne.y,0.2);vec3 tief=vec3(0.004,0.115,0.25),flach=vec3(0.03,0.52,0.56);
        vec3 c=mix(flach,tief,1.0-exp(-max(t,0.0)*0.3))*li;
        float durch=pow(clamp(dot(v,-uSonne)*0.5+0.5,0.0,1.0),3.0)*max(0.0,g.x+g.y+0.4);c+=vec3(0.05,0.42,0.36)*durch*0.4*uSf;
        vec3 r=reflect(-v,n);r.y=abs(r.y)+0.02;vec3 hi=himmelfarbe(normalize(r),0.0);
        if(uSpan>0.5){vec2 su=vS.xy/vS.w+n.xz*0.09*vec2(1.0,1.6);vec4 sp=texture2D(uSpt,clamp(su,0.002,0.998));hi=mix(hi,sp.rgb,sp.a);}
        c=mix(c,hi,f);float gl=pow(max(dot(r,uSonne),0.0),420.0);c+=uSf*gl*14.0*(0.4+nf);
        float ru=texture(uDetail,vec3(vW.xz*0.10+uZeit*0.01,17.0)).b*0.6+texture(uDetail,vec3(vW.zx*0.23-uZeit*0.013,17.0)).b*0.6;
        float ufer=smoothstep(1.25,0.0,t+sin(t*4.2-uZeit*1.3+rau(vW.xz*0.25)*5.0)*0.24);float s=clamp(ufer*ufer*(0.25+ru*1.5)+smoothstep(0.32,0.05,t)*0.8,0.0,1.0);
        s=max(s,smoothstep(0.62,1.1,ru+g.x*0.5)*0.22*nf);c=mix(c,vec3(0.92,0.97,1.0)*(0.5+li*0.55),s);
        float fe=smoothstep(600.0,1700.0,ab);c=mix(c,uHor,fe);
        gl_FragColor=vec4(c,max(fe,clamp(0.22+t*0.3+s+f,0.0,0.985)*smoothstep(-0.05,0.12,t)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
        }`,
    });
    const o = (this.wassernetz = new THREE.Mesh(new THREE.PlaneGeometry(4400, 4400, 200, 200).rotateX(-Math.PI / 2), m));
    o.renderOrder = 3;
    o.frustumCulled = false;
    o.onBeforeRender = (r, s, k) => this.spiegeln(r, s, k);
    this.gruppe.add(o);
  }

  spiegeln(r, szene, kam) {
    const s = this.spiegel, an = einstellungen().spiegel && kam.position.y > 0.4 && kam.position.y < 70 && kam.isPerspectiveCamera;
    s.an.value = an ? 1 : 0;
    if (!an || s.innen) return;
    const g = r.getDrawingBufferSize(G2), b = Math.round(g.x * 0.6), h = Math.round(g.y * 0.6);
    if (!s.z || s.z.width !== b || s.z.height !== h) { s.z?.dispose(); s.z = new THREE.WebGLRenderTarget(b, h, { type: THREE.HalfFloatType, samples: 2 }); s.t.value = s.z.texture; }
    const k = s.k, p = kam.position;
    k.position.set(p.x, -p.y, p.z);
    kam.getWorldDirection(G3);
    k.up.set(0, 1, 0);
    k.lookAt(p.x + G3.x, -p.y - G3.y, p.z + G3.z);
    k.projectionMatrix.copy(kam.projectionMatrix);
    k.updateMatrixWorld();
    k.matrixWorldInverse.copy(k.matrixWorld).invert();
    s.m.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse);
    E3.setFromNormalAndCoplanarPoint(G3.set(0, 1, 0), S.set(0, 0.02, 0)).applyMatrix4(k.matrixWorldInverse);
    const q = k.projectionMatrix.elements, w = E4.set(E3.normal.x, E3.normal.y, E3.normal.z, E3.constant);
    G4.set((Math.sign(w.x) + q[8]) / q[0], (Math.sign(w.y) + q[9]) / q[5], -1, (1 + q[10]) / q[14]);
    w.multiplyScalar(2 / w.dot(G4));
    q[2] = w.x; q[6] = w.y; q[10] = w.z + 1; q[14] = w.w;
    k.projectionMatrixInverse.copy(k.projectionMatrix).invert();
    const weg = [this.wassernetz, this.himmel.kuppel, this.wand, ...(this.graeser || [])].map((o) => [o, o.visible]), ziel = r.getRenderTarget(), sch = r.shadowMap.autoUpdate, nb = szene.background;
    for (const [o] of weg) o.visible = false;
    s.innen = true;
    r.shadowMap.autoUpdate = false;
    r.getClearColor(FARBE);
    const alpha = r.getClearAlpha();
    r.setClearColor(0, 0);
    r.setRenderTarget(s.z);
    r.clear();
    r.render(szene, k);
    r.setClearColor(FARBE, alpha);
    r.setRenderTarget(ziel);
    r.shadowMap.autoUpdate = sch;
    szene.background = nb;
    s.innen = false;
    for (const [o, v] of weg) o.visible = v;
  }

  ferne() {
    const r = rauschen(77), n = 440, m = 30, ri = (a, b, o) => 1 - Math.abs(2 * r(a, b, o) - 1), p = [], f = [], idx = [], C = new THREE.Color(), oben = [new THREE.Color('#3f7a45'), new THREE.Color('#7d776f'), new THREE.Color('#f4f8ff')];
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
      const w = (i / n) * Math.PI * 2, cx = Math.cos(w), cz = Math.sin(w), R = 1150 + j * 30, u = [cx * 5 + 20, cz * 5 + 20], ket = Math.max(0, r(u[0] * 0.7, u[1] * 0.7, 2) - 0.4) * 3.2, buck = Math.sin((j / m) * Math.PI), gr = ri(cx * R / 230 + 40, cz * R / 230 + 40, 3), kl = ri(cx * R / 62 + 90, cz * R / 62 + 90, 3);
      const h = -14 + ket * buck * (45 + 210 * gr * gr * (0.45 + 0.75 * kl) * r(cx * R / 420 + 9, cz * R / 420 + 9, 2) * 1.5);
      p.push(cx * R, h, cz * R);
      C.copy(oben[0]).lerp(oben[1], glatt(24, 80, h + kl * 40 - 10)).lerp(oben[2], glatt(105, 135, h + kl * 50 - 20));
      f.push(C.r, C.g, C.b);
      if (i < n && j < m) { const a = j * (n + 1) + i; idx.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(f, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    this.gruppe.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false, color: 0x9aa8c0, emissive: new THREE.Color(this.himmel.w?.horizont || '#a8cdf0').multiplyScalar(0.34) })));
  }

  batch() {
    const namen = TEILE.map((t) => t.name), geos = [];
    let v = 0, ix = 0;
    for (const n of namen) for (const s of ['', '__f']) { const g = TEILGEO[n + s]; if (g) { v += g.attributes.position.count; ix += g.index.count; geos.push([n + s, g]); } }
    this.mat = stoffmaterial({ wind: 0.028 });
    const b = (this.b = new THREE.BatchedMesh(12000, v + 60000, ix + 120000, this.mat));
    b.castShadow = b.receiveShadow = true;
    b.sortObjects = false;
    b.frustumCulled = false;
    this.geo = {};
    for (const [n, g] of geos) { this.geo[n] = b.addGeometry(g); }
    this.art = TEILE.map((t) => {
      const g = TEILGEO[t.name];
      g.computeBoundingSphere();
      const r = g.boundingSphere.radius, haus = /^(wand|fenster|tuer|giebel|dach|boden|schaufenster|tor_blech|s_|treppe|bruestung)/.test(t.name);
      return { r, nah: this.geo[t.name], fern: this.geo[t.name + '__f'] ?? this.geo[t.name], ab: haus ? 30 : 9 + r * 7, weg: haus || r > 3.4 ? 9999 : t.zier ? 45 : 26 + r * 62 };
    });
    this.sonder = new Map();
    this.gruppe.add(b);
    for (const t of this.welt.teile) this.hinein(t);
  }

  sonderart(t) {
    const s = t.t * 1000 + t.v;
    if (!this.sonder.has(s)) {
      const g = umbaunetz(t.t, t.v), b = this.b, v = g.attributes.position.count, i = g.index.count;
      if (b.unusedVertexCount < v || b.unusedIndexCount < i) b.setGeometrySize(b._maxVertexCount + v + 200000, b._maxIndexCount + i + 400000);
      const n = b.addGeometry(g);
      this.sonder.set(s, { ...this.art[t.t], nah: n, fern: n });
    }
    return this.sonder.get(s);
  }

  hinein(t) {
    const a = t.v ? this.sonderart(t) : this.art[t.t];
    if (!a || a.nah === undefined) return;
    const i = this.b.addInstance(a.nah);
    M.makeRotationY((t.d * Math.PI) / 2);
    if (TEILE[t.t].natur) { const z = zufall(t.id * 7 + 1), s = z.von(0.85, 1.2); M.makeRotationY(z() * 6.28); M.scale(S.setScalar(s)); }
    M.setPosition(t.x, t.y, t.z);
    this.b.setMatrixAt(i, M);
    const n = TEILE[t.t].name;
    TON.setRGB(1, 1, 1);
    if (t.ton !== undefined) { if (/putz|schaufenster/.test(n)) TON.setRGB(...PUTZ[t.ton % PUTZ.length]); else if (n.includes('ziegel')) TON.setRGB(...ZIEGEL[t.ton % ZIEGEL.length]); else if (n.startsWith('dach')) TON.setRGB(...DACH[t.ton % DACH.length]); }
    this.b.setColorAt(i, TON);
    this.teile.set(t.id, { i, t, a, s: 0, wackel: 0 });
    if (TEILNR.windfluegel === t.t) this.fluegel = { i, t };
  }

  hinaus(id) {
    const e = this.teile.get(id);
    if (!e) return null;
    this.b.deleteInstance(e.i);
    this.teile.delete(id);
    return e.t;
  }

  sortieren(kam) {
    const x = kam.x, y = kam.y, z = kam.z, q = this.nah, sicht = this.sicht;
    for (const e of this.teile.values()) {
      const t = e.t, a = e.a, d = Math.max(Math.abs(t.x - x), Math.abs(t.z - z), Math.abs(t.y - y));
      const s = d > Math.min(sicht, a.weg * q) ? 2 : d > a.ab * q ? 1 : 0;
      if (s === e.s) continue;
      if (e.s === 2) this.b.setVisibleAt(e.i, true);
      if (s === 2) this.b.setVisibleAt(e.i, false);
      else this.b.setGeometryIdAt(e.i, s ? a.fern : a.nah);
      e.s = s;
    }
  }

  gras(menge) {
    for (const o of this.graeser || []) { o.removeFromParent(); o.geometry.dispose(); o.material.dispose(); }
    this.graeser = [];
    if (!menge) return;
    const nah = menge > 60000 ? 30 : menge > 20000 ? 24 : 18, fern = menge > 60000 ? 95 : menge > 20000 ? 62 : 40;
    this.halme(Math.round(menge * 0.55), nah, 0, 1);
    this.halme(Math.round(menge * 0.55), fern, nah * 0.7, menge > 60000 ? 2.1 : 2.4);
    this.halme(Math.round(menge * 0.02), nah * 1.5, 0, 1, true);
  }

  halme(menge, weite, ab, gross, blume = false) {
    const g = new THREE.InstancedBufferGeometry(), p = [], h = [], a = [], idx = [], z = zufall(blume ? 9 : 5), viele = blume ? 1 : ab ? 6 : 7, stufen = ab ? [[0, 1], [0.6, 0.7], [1, 0]] : [[0, 1], [0.3, 0.95], [0.6, 0.72], [0.84, 0.4], [1, 0]];
    for (let i = 0; i < viele; i++) {
      const w = z() * 6.28, r = blume ? 0 : z() * 0.2, bx = Math.cos(w) * r, bz = Math.sin(w) * r, d = z() * 6.28, b = blume ? 0.007 : 0.012 + z() * 0.011, l = blume ? 0.42 : 0.2 + z() * 0.24, nx = Math.cos(w + z()) * 0.17, nz = Math.sin(w + z()) * 0.17, o = p.length / 3;
      let n = 0;
      for (const [k, s] of stufen) for (const q of s ? [-1, 1] : [0]) { p.push(bx + Math.cos(d) * b * q * s + nx * k * k, l * k * (1 - k * 0.12), bz + Math.sin(d) * b * q * s + nz * k * k); h.push(k); a.push(Math.cos(d) * q * 0.5, Math.sin(d) * q * 0.5, 0); n++; }
      for (let q = 0; q < n - 3; q += 2) idx.push(o + q, o + q + 1, o + q + 2, o + q + 2, o + q + 1, o + q + 3);
      idx.push(o + n - 3, o + n - 2, o + n - 1);
      if (blume) for (let q = 0; q < 6; q++) {
        const w2 = (q / 6) * 6.283, m = p.length / 3, cx = nx, cy = l * 0.88, cz = nz;
        for (const [r2, dw, y, art] of [[0.004, 0, 0.006, 2], [0.045, -0.42, 0.014, 1], [0.062, 0, 0.004, 1], [0.045, 0.42, 0.014, 1]]) { p.push(cx + Math.cos(w2 + dw) * r2, cy + y, cz + Math.sin(w2 + dw) * r2); h.push(1); a.push(0, 0, art); }
        idx.push(m, m + 1, m + 2, m, m + 2, m + 3);
      }
    }
    const off = new Float32Array(menge * 3);
    for (let i = 0; i < off.length; i++) off[i] = z();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('k', new THREE.Float32BufferAttribute(h, 1));
    g.setAttribute('na', new THREE.Float32BufferAttribute(a, 3));
    g.setAttribute('wo', new THREE.InstancedBufferAttribute(off, 3));
    g.setIndex(idx);
    g.instanceCount = menge;
    this.grasUni ||= { uOrt: { value: new THREE.Vector3() }, uHoehe: { value: this.hoehentex }, uFarbe: { value: this.farbtex } };
    const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), hier = { uRing: { value: new THREE.Vector3(weite, ab, gross) } };
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.grasUni, hier, { uZeit: stoffWerte.uZeit, uSonneW: { value: this.himmel.richtung } });
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float k;attribute vec3 wo,na;uniform vec3 uOrt,uRing;uniform float uZeit;uniform sampler2D uFarbe;${SCHLUESSEL}varying vec4 vG;varying vec3 vP;${HOEHE_GLSL}${RAUSCH}`)
        .replace('#include <beginnormal_vertex>', 'float w=wo.z*6.28,c=cos(w),s=sin(w);mat2 dr=mat2(c,-s,s,c);vec3 objectNormal=normalize(vec3(dr*na.xy*0.9,1.0).xzy);')
        .replace('#include <begin_vertex>', `float W=uRing.x;vec2 q=mod(wo.xy*W*2.0-uOrt.xz,vec2(W*2.0))-W+uOrt.xz;vec4 f=texture2D(uFarbe,(q+${HALB.toFixed(1)})/${(HALB * 2).toFixed(1)});float e=distance(q,uOrt.xz);
          float bu=rau(q*0.13),gut=step(f.a,0.3)*smoothstep(1.02,1.35,f.g/max(f.r,0.02))*(1.0-smoothstep(0.7,1.0,e/W))*smoothstep(uRing.y*0.55,uRing.y+0.01,e+0.01);${this.welt.art !== 'insel' ? '' : `if(q.x>${(ANLAGE.x0 - 1).toFixed(1)}&&q.x<${(ANLAGE.x1 + 1).toFixed(1)}&&q.y>${(ANLAGE.z0 - 1).toFixed(1)}&&q.y<${(ANLAGE.z1 + 1).toFixed(1)})gut=0.0;`}
          ${blume ? 'gut*=step(0.56,rau(q*0.06+31.0));' : ''}
          float hq=hoehe(q),st=abs(hoehe(q+vec2(1.0,0.0))-hq)+abs(hoehe(q+vec2(0.0,1.0))-hq);gut*=1.0-smoothstep(0.55,0.95,st);
          vec3 p=position*vec3(uRing.z,1.0,uRing.z)*(0.5+wo.z*0.4)*(${blume ? '1.0' : '0.8+bu*0.8'})*gut;p.xz=dr*p.xz;
          float bo=rau(q*0.045-vec2(uZeit*0.5,uZeit*0.32));p.xz+=vec2(0.8,0.5)*(bo*bo*0.24+sin(uZeit*2.6+q.x*0.7+q.y*0.5+wo.z*6.0)*0.025)*k*k*gut;
          vec2 tr=q-uOrt.xz;float na2=smoothstep(0.75,0.15,length(tr))*step(abs(uOrt.y-hq),1.3);p.xz+=normalize(tr+1e-4)*na2*0.2*k;p.y*=1.0-na2*0.6;
          vec3 transformed=vec3(q.x,hq,q.y)+p;vP=transformed;
          vec3 fa=f.rgb*mix(vec3(0.86,1.02,0.74),vec3(1.22,1.1,0.62),bu*0.8+wo.z*0.25)*mix(0.4,1.28,k);
          ${blume ? 'float bf=fract(wo.z*7.13);vec3 bl=bf<0.4?vec3(0.95,0.93,0.98):bf<0.65?vec3(1.0,0.72,0.08):bf<0.85?vec3(0.62,0.36,0.95):vec3(0.98,0.3,0.34);if(na.z>1.5)fa=vec3(1.0,0.66,0.08);else if(na.z>0.5)fa=bl;' : ''}
          vG=vec4(fa,k);`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vG;varying vec3 vP;uniform vec3 uSonneW;').replace('#include <map_fragment>', 'diffuseColor.rgb=vG.rgb;')
        .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
        .replace('#include <aomap_fragment>', '#if NUM_DIR_LIGHTS > 0\nreflectedLight.directDiffuse+=reflectedLight.directDiffuse*vec3(1.0,1.15,0.4)*pow(clamp(dot(normalize(vP-cameraPosition),uSonneW),0.0,1.0),4.0)*1.2*vG.a;\n#endif');
    };
    m.customProgramCacheKey = () => `halm-${blume}-${this.welt.art}`;
    const o = new THREE.Mesh(g, m);
    o.frustumCulled = false;
    o.receiveShadow = true;
    this.graeser.push(o);
    this.gruppe.add(o);
  }

  sturmwand() {
    this.sturmUni = { uZeit: stoffWerte.uZeit, uNah: { value: 0 } };
    this.wand = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 128, 1, true), new THREE.ShaderMaterial({
      transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: this.sturmUni,
      vertexShader: 'varying vec3 vW;varying float vH;void main(){vec4 p=modelMatrix*vec4(position,1.0);vW=p.xyz;vH=position.y+0.5;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader: `varying vec3 vW;varying float vH;uniform float uZeit;${RAUSCH}
        void main(){float w=atan(vW.z,vW.x)*60.0;float a=fbm(vec2(w*0.16+vW.x*0.02,vW.y*0.03-uZeit*0.35)),b=fbm(vec2(w*0.4-uZeit*0.2,vW.y*0.09+uZeit*0.15));
        float bl=smoothstep(0.985,1.0,rau(vec2(floor(uZeit*7.0),floor(w*0.12))))*smoothstep(0.03,0.0,abs(fract(w*0.12+b*0.6)-0.5));
        vec3 c=mix(vec3(0.22,0.10,0.58),vec3(0.52,0.36,1.0),a)+vec3(0.65,0.8,1.0)*(smoothstep(0.62,0.75,b)*0.35+bl*2.0);
        float al=(0.20+a*0.40)*(1.0-smoothstep(0.08,0.62,vH))*smoothstep(0.0,60.0,distance(vW,cameraPosition)+22.0)+bl*0.6;gl_FragColor=vec4(c,al);
        #include <colorspace_fragment>
        }`,
    }));
    this.wand.renderOrder = 6;
    this.wand.frustumCulled = false;
    this.wand.visible = false;
    this.gruppe.add(this.wand);
  }

  sturm(x, z, r) {
    this.wand.visible = r > 0.05 && r < 455;
    this.wand.position.set(x, 90, z);
    this.wand.scale.set(Math.max(0.1, r), 220, Math.max(0.1, r));
  }

  bild(kam, ziel, dt) {
    this.uhr = (this.uhr || 0) - dt;
    if (this.uhr <= 0) { this.uhr = 0.2; this.sortieren(kam.position); }
    if (this.grasUni) this.grasUni.uOrt.value.copy(ziel);
    if (this.fluegel && this.teile.has(this.fluegel.t.id)) {
      const { i, t } = this.fluegel;
      M.makeRotationZ(stoffWerte.uZeit.value * 0.7).setPosition(t.x, t.y, t.z);
      this.b.setMatrixAt(i, M);
    }
  }

  kartenbild(gr = 512) {
    const c = document.createElement('canvas');
    c.width = c.height = gr;
    const x = c.getContext('2d'), b = x.createImageData(gr, gr), f = K / gr, g = this.welt.g;
    for (let j = 0; j < gr; j++) for (let i = 0; i < gr; i++) {
      const o = (j * gr + i) * 4, q = (Math.floor(j * f) * K + Math.floor(i * f)) * 4, wx = i * f - HALB, wz = j * f - HALB, y = g.roh(wx, wz);
      const s = 0.95 + Math.max(-0.35, Math.min(0.35, (g.roh(wx + 4, wz + 4) - g.roh(wx - 4, wz - 4)) * -0.06));
      if (y < 0) { const t = Math.min(1, -y / 7); b.data[o] = 70 - 40 * t; b.data[o + 1] = 170 - 75 * t; b.data[o + 2] = 200 - 50 * t; } else for (let m = 0; m < 3; m++) b.data[o + m] = this.karte[q + m] * s;
      b.data[o + 3] = 255;
    }
    x.putImageData(b, 0, 0);
    const s = gr / (HALB * 2);
    for (const t of this.welt.teile) {
      const n = TEILE[t.t].name;
      if (n.startsWith('dach_') || (n.startsWith('boden_') && t.y > 3 && t.y < 7)) { x.fillStyle = n === 'dach_rot' ? '#c0503c' : n === 'dach_blau' ? '#4a78a8' : n === 'dach_blech' ? '#8a949c' : '#b8b2a8'; x.fillRect((t.x - 2 + HALB) * s, (t.z - 2 + HALB) * s, 4 * s + 0.4, 4 * s + 0.4); } else if (n.startsWith('baum_')) { x.fillStyle = 'rgba(40,84,36,.55)'; x.beginPath(); x.arc((t.x + HALB) * s, (t.z + HALB) * s, 2.2 * s, 0, 7); x.fill(); }
    }
    return c;
  }

  entfernen() {
    this.gruppe.removeFromParent();
    this.gruppe.traverse((o) => { if (o.geometry && o !== this.b) o.geometry.dispose(); });
    this.b.dispose();
    this.farbtex.dispose();
    this.hoehentex.dispose();
    this.bodenmat.dispose();
    this.spiegel.z?.dispose();
  }
}
const M = new THREE.Matrix4(), S = new THREE.Vector3(), G2 = new THREE.Vector2(), G3 = new THREE.Vector3(), G4 = new THREE.Vector4(), E3 = new THREE.Plane(), E4 = new THREE.Vector4(), FARBE = new THREE.Color();
