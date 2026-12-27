import * as THREE from 'three';
import './szene/kaskaden.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import { stoffWerte } from './szene/stoffe.js';
import { stofftextur, blatt, stoff } from './szene/malerei.js';
import { einstellungen, setzen, stufeWaehlen } from './einstellungen.js';

const KOPIE = 'precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB;bool gut(vec3 c){return c.r>=0.0&&c.g>=0.0&&c.b>=0.0&&c.r<1e4&&c.g<1e4&&c.b<1e4;}void main(){vec3 c=texture(uB,vU).rgb;if(!gut(c)){vec2 p=1.0/vec2(textureSize(uB,0));c=vec3(0.0);for(int i=0;i<8;i++){float w=float(i)*0.7854;vec3 q=textureLod(uB,vU+vec2(cos(w),sin(w))*p*2.5,0.0).rgb;if(gut(q)){c=q;break;}}}aus=vec4(min(c,vec3(60.0)),1.0);}';
const MASKE = 'precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB,uT;uniform vec2 uS;uniform float uA;void main(){float d=texture(uT,vU).r;vec2 q=vU-uS;q.x*=uA;vec3 c=min(texture(uB,vU).rgb,vec3(3.0));float m=step(0.99999,d)*exp(-dot(q,q)*7.0);aus=vec4(c*c*m*0.5,1.0);}';
const STRAHL = 'precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB;uniform vec2 uS;uniform float uN;void main(){vec2 d=(uS-vU)*uN/16.0;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));vec3 c=vec3(0.0);float g=0.0;for(int i=0;i<16;i++){float w=exp(-float(i)*0.09);c+=texture(uB,vU+d*(float(i)+j)).rgb*w;g+=w;}aus=vec4(c/g,1.0);}';
const ENDE = `precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB,uL;uniform vec2 uP;uniform float uStr,uSchaerfe,uFarbe;
vec3 ton(vec3 c){float x=min(c.r,min(c.g,c.b));float o=x<0.08?x-6.25*x*x:0.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<0.76)return c;float d=0.24;float n=1.0-d*d/(p+d-0.76);c*=n/p;float g=1.0-1.0/(0.15*(p-n)+1.0);return mix(c,vec3(n),g);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.0)),vec3(0.41667))-0.055,step(0.0031308,c));}
void main(){vec3 c=texture(uB,vU).rgb;if(uSchaerfe>0.0){vec3 a=texture(uB,vU+vec2(uP.x,0)).rgb,b=texture(uB,vU-vec2(uP.x,0)).rgb,d=texture(uB,vU+vec2(0,uP.y)).rgb,e=texture(uB,vU-vec2(0,uP.y)).rgb;vec3 lo=min(c,min(min(a,b),min(d,e))),ho=max(c,max(max(a,b),max(d,e)));c=clamp(c+(c*4.0-a-b-d-e)*uSchaerfe,lo,ho);}
c+=texture(uL,vU).rgb*uStr;c=srgb(ton(c));if(uFarbe>0.0){float l=dot(c,vec3(0.2126,0.7152,0.0722));c=mix(vec3(l),c,1.0+0.1*uFarbe);c=mix(c,c*c*(3.0-2.0*c),0.2*uFarbe);c*=mix(vec3(0.97,0.99,1.05),vec3(1.03,1.0,0.965),smoothstep(0.1,0.75,l));vec2 q=vU-0.5;c*=1.0-dot(q,q)*0.16*uFarbe;}
float r=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));aus=vec4(clamp(c+(r-0.5)/255.0,0.0,1.0),1.0);}`;

export class Buehne {
  constructor(leinwand) {
    const r = (this.r = new THREE.WebGLRenderer({ canvas: leinwand, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }));
    r.toneMapping = THREE.NeutralToneMapping;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.info.autoReset = false;
    const d = r.getContext().getExtension('WEBGL_debug_renderer_info');
    this.karte = d ? String(r.getContext().getParameter(d.UNMASKED_RENDERER_WEBGL)) : '';
    const e = einstellungen();
    if (e.neu) {
      const hand = matchMedia('(pointer: coarse)').matches, langsam = /swiftshader|llvmpipe|basic render|mali-(t|4|g3|g5)|adreno \(tm\) ([2-5]\d\d|6[01]\d)|powervr/i.test(this.karte);
      stufeWaehlen(langsam ? 'niedrig' : hand || /intel|uhd|iris|vega \d+ |radeon\(tm\) graphics/i.test(this.karte) ? 'mittel' : 'maximal');
      if (hand) setzen({ automatik: true, vonselbst: true });
      e.neu = false;
    }
    const t = { uB: { value: null } };
    this.m = {
      kopie: stoff(KOPIE, { uB: { value: null } }), maske: stoff(MASKE, { ...t, uT: { value: null }, uS: { value: new THREE.Vector2() }, uA: { value: 1 } }),
      strahl: stoff(STRAHL, { uB: { value: null }, uS: { value: new THREE.Vector2() }, uN: { value: 0.5 } }),
      ende: stoff(ENDE, { uB: { value: null }, uL: { value: null }, uP: { value: new THREE.Vector2() }, uStr: { value: 0 }, uSchaerfe: { value: 0 }, uFarbe: { value: 1 } }),
      fxaa: new THREE.ShaderMaterial({ uniforms: THREE.UniformsUtils.clone(FXAAShader.uniforms), vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}', fragmentShader: FXAAShader.fragmentShader, depthTest: false, depthWrite: false, toneMapped: false }),
    };
    this.auto = 1;
    this.lang = 0;
    addEventListener('resize', () => this.groesse());
    this.anwenden();
  }

  anwenden() {
    const e = einstellungen();
    if (this.texgr !== e.texturen) { stoffWerte.uDetail.value?.weg?.(); stoffWerte.uDetail.value = stofftextur(this.r, e.texturen); this.texgr = e.texturen; }
    this.r.shadowMap.enabled = e.schatten > 0;
    this.auto = 1;
    this.groesse();
  }

  weg() {
    for (const n of ['ziel', 'rein', 'a', 'b', 'l1', 'l2']) { this[n]?.depthTexture?.dispose(); this[n]?.dispose(); this[n] = null; }
    this.glanz?.dispose();
    this.eck?.dispose();
    this.glanz = this.eck = this.szene = null;
  }

  groesse() {
    this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2) * einstellungen().skala * this.auto);
    this.r.setSize(innerWidth, innerHeight, false);
    this.weg();
  }

  aufbauen(szene, kamera) {
    this.weg();
    const e = einstellungen(), g = this.r.getDrawingBufferSize(V2), b = g.x, h = g.y, o = { type: THREE.HalfFloatType, depthBuffer: false };
    this.szene = szene;
    this.kamera = kamera;
    this.einfach = !e.nachbearbeitung && !e.verdeckung && !e.strahlen && e.kanten === 'aus';
    if (this.einfach) return;
    this.ziel = new THREE.WebGLRenderTarget(b, h, { type: THREE.HalfFloatType, samples: { msaa: 4, msaa8: 8 }[e.kanten] || 0, depthTexture: new THREE.DepthTexture(b, h, THREE.UnsignedIntType) });
    this.a = new THREE.WebGLRenderTarget(b, h, o);
    this.l1 = new THREE.WebGLRenderTarget(b >> 1, h >> 1, o);
    this.l2 = new THREE.WebGLRenderTarget(b >> 1, h >> 1, o);
    if (e.kanten === 'fxaa') this.b = new THREE.WebGLRenderTarget(b, h, { depthBuffer: false });
    if (e.verdeckung) {
      this.rein = new THREE.WebGLRenderTarget(b, h, o);
      this.eck = new GTAOPass(szene, kamera, b, h);
      this.eck.setGBuffer(this.ziel.depthTexture, undefined);
      this.eck.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.4, thickness: 1.2, scale: 1.15, samples: e.kanten === 'msaa8' ? 24 : 16 });
      this.eck.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, rings: 2, samples: 16 });
      this.eck.gtaoMaterial.needsUpdate = this.eck.pdMaterial.needsUpdate = true;
    }
    if (e.nachbearbeitung) this.glanz = new UnrealBloomPass(new THREE.Vector2(b, h), 0.2, 0.6, 1.02);
  }

  async vorbereiten(szene, kamera) {
    if (!this.r.extensions.has('KHR_parallel_shader_compile')) return;
    this.aufbauen(szene, kamera);
    this.r.setRenderTarget(this.ziel || null);
    const fertig = this.r.compileAsync(szene, kamera);
    this.r.setRenderTarget(null);
    await Promise.race([fertig, new Promise((r) => setTimeout(r, 15000))]);
  }

  sonne() {
    const l = this.szene.userData.sonne, k = this.kamera;
    if (!l) return 0;
    k.getWorldDirection(V3);
    const vor = V3.dot(l);
    if (vor < 0.12) return 0;
    V3.copy(k.position).addScaledVector(l, 500).project(k);
    this.m.maske.uniforms.uS.value.set(V3.x * 0.5 + 0.5, V3.y * 0.5 + 0.5);
    this.m.strahl.uniforms.uS.value.copy(this.m.maske.uniforms.uS.value);
    return Math.min(1, (vor - 0.12) * 1.8);
  }

  zeichnen(szene, kamera, dt) {
    const a = innerWidth / innerHeight, r = this.r, e = einstellungen(), m = this.m;
    if (kamera.aspect !== a) { kamera.aspect = a; kamera.updateProjectionMatrix(); }
    if (szene !== this.szene || kamera !== this.kamera) this.aufbauen(szene, kamera);
    r.info.reset();
    if (this.einfach) r.render(szene, kamera); else {
      r.setRenderTarget(this.ziel);
      r.render(szene, kamera);
      r.setRenderTarget(null);
      m.kopie.uniforms.uB.value = this.ziel.texture;
      blatt(r, m.kopie, this.rein || this.a);
      if (this.eck) this.eck.render(r, this.a, this.rein);
      if (this.glanz) this.glanz.render(r, null, this.a, dt, false);
      const s = e.strahlen ? this.sonne() : 0;
      if (s) {
        m.maske.uniforms.uB.value = (this.rein || this.a).texture;
        m.maske.uniforms.uT.value = this.ziel.depthTexture;
        m.maske.uniforms.uA.value = a;
        blatt(r, m.maske, this.l1);
        for (const n of [0.32, 0.6]) { m.strahl.uniforms.uB.value = this.l1.texture; m.strahl.uniforms.uN.value = n; blatt(r, m.strahl, this.l2); [this.l1, this.l2] = [this.l2, this.l1]; }
      }
      const u = m.ende.uniforms;
      u.uB.value = this.a.texture;
      u.uL.value = this.l1.texture;
      u.uStr.value = s * 0.34;
      u.uP.value.set(1 / this.a.width, 1 / this.a.height);
      u.uSchaerfe.value = e.nachbearbeitung ? 0.1 : 0;
      u.uFarbe.value = e.nachbearbeitung ? 1 : 0;
      blatt(r, m.ende, this.b);
      if (this.b) { m.fxaa.uniforms.tDiffuse.value = this.b.texture; m.fxaa.uniforms.resolution.value.copy(u.uP.value); blatt(r, m.fxaa, null); }
    }
    if (e.automatik) {
      this.lang += ((dt > 1 / 32 ? 1 : dt < 1 / 50 ? -0.4 : 0) - this.lang * 0.01);
      if (this.lang > 45 && this.auto > 0.6) { this.auto = Math.max(0.6, this.auto - 0.1); this.lang = 0; this.groesse(); } else if (this.lang < -120 && this.auto < 1) { this.auto = Math.min(1, this.auto + 0.05); this.lang = 0; this.groesse(); }
      if (this.lang > 45 && this.auto <= 0.6 && e.vonselbst && e.stufe !== 'niedrig') { this.knapp = true; this.lang = 0; }
      this.lang = Math.max(-130, this.lang);
    }
  }
}
const V2 = new THREE.Vector2(), V3 = new THREE.Vector3();
