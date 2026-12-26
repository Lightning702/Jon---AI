import * as THREE from 'three';
import { STUFE } from './kaskaden.js';
import { blatt, stoff, wolkenrauschen } from './malerei.js';
import { einstellungen } from '../einstellungen.js';

export const WETTER = {
  klar: { oben: '#0f52cf', horizont: '#9fd6fb', sonne: '#ffeccb', kraft: 3.5, himmel: '#b9dcff', erde: '#9c9068', hell: 1.15, nebel: 0.0007, wolken: 0.43, hoch: 0.8, dreh: 0.7, regen: 0 },
  abend: { oben: '#3350ae', horizont: '#ffbd86', sonne: '#ffb768', kraft: 3.5, himmel: '#d5bfe6', erde: '#a07458', hell: 1.1, nebel: 0.0009, wolken: 0.52, hoch: 0.36, dreh: 2.3, regen: 0 },
  bedeckt: { oben: '#5d86b4', horizont: '#cfdfea', sonne: '#fff3e2', kraft: 2.5, himmel: '#d2e2f2', erde: '#80806a', hell: 1.25, nebel: 0.0014, wolken: 0.66, hoch: 0.8, dreh: -0.6, regen: 0 },
  regen: { oben: '#42566e', horizont: '#a3b4c4', sonne: '#e6eefa', kraft: 1.5, himmel: '#b6c8dc', erde: '#6a6f66', hell: 1.3, nebel: 0.0024, wolken: 0.82, hoch: 0.8, dreh: 0.2, regen: 1 },
};

const RAUSCH = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float rau(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.0,a=0.5;for(int i=0;i<4;i++){s+=a*rau(p);p=p*2.03+vec2(7.1,3.7);a*=0.5;}return s;}
`;
export const HIMMEL_GLSL = `uniform vec3 uOben,uHor,uSonne,uSf;uniform float uWolken,uArt,uMisch,uHz;uniform sampler2D uWa,uWb;
vec4 wolke2(vec3 r){vec2 q=r.xz/(r.y+0.12)*1.1;float w=fbm(q*1.5+uHz*0.006),w2=fbm(q*1.5+uHz*0.006+uSonne.xz*0.16);float d=smoothstep(1.0-uWolken,1.0-uWolken+0.28,w);float li=clamp(0.72+(w-w2)*2.2,0.45,1.15);vec3 c=mix(uHor*0.8,mix(vec3(1.0),uSf,0.35),li);return vec4(c,1.0)*d*0.88;}
vec3 himmelfarbe(vec3 r,float sch){float h=max(r.y,0.0);vec3 c=mix(uHor,uOben,pow(h,0.5));float s=max(dot(r,uSonne),0.0);
c+=uSf*(pow(s,48.0)*0.2+pow(s,7.0)*0.12);vec4 w=vec4(0.0);if(r.y>0.004){vec2 u=r.xz/(1.0+r.y)*0.4808+0.5;w=uArt>0.5?mix(texture2D(uWa,u),texture2D(uWb,u),uMisch):wolke2(r);w*=smoothstep(0.004,0.11,r.y);}
c+=uSf*pow(s,1400.0)*22.0*sch*(1.0-w.a);return c*(1.0-w.a)+w.rgb;}`;

const MARSCH = `precision highp float;precision highp sampler3D;in vec2 vU;out vec4 aus;uniform sampler3D uR;uniform vec3 uOben,uHor,uSonne,uSf;uniform float uWolken,uT;uniform int uN;
const float R0=7000.0,H0=620.0,H1=1180.0;
float dichte(vec3 p,bool fein){float h=(length(p)-R0-H0)/(H1-H0);if(h<0.0||h>1.0)return 0.0;vec3 q=p+vec3(uT*9.0,0.0,uT*4.0);
float ge=textureLod(uR,vec3(q.xz/5200.0,0.37),0.0).b;float b=textureLod(uR,q/1900.0,0.0).r*0.72+textureLod(uR,q/760.0,0.0).r*0.28;float v=smoothstep(0.0,0.09,h)*(1.0-smoothstep(0.35,1.0,h*(1.35-ge*0.5)));
float d=b*mix(0.7,1.25,ge)*(0.62+0.38*v)-(1.0-uWolken*1.12);d*=v;if(d<=0.0)return 0.0;d*=4.2;if(fein){float e=textureLod(uR,q/290.0+vec3(0.0,uT*0.004,0.0),0.0).g*0.62+textureLod(uR,q/97.0,0.0).g*0.38;d-=(1.0-e)*0.95*(1.0-min(d,1.0)*0.72);}return clamp(d,0.0,1.0);}
float schnitt(vec3 o,vec3 r,float R){float b=dot(o,r),c=dot(o,o)-R*R;return -b+sqrt(max(b*b-c,0.0));}
void main(){vec2 p=(vU-0.5)/0.4808;float r2=dot(p,p);vec3 r=vec3(2.0*p.x,1.0-r2,2.0*p.y)/(1.0+r2);if(r.y<-0.03){aus=vec4(0.0);return;}
vec3 o=vec3(0.0,R0,0.0);float a=schnitt(o,r,R0+H0),b=min(schnitt(o,r,R0+H1),a+2600.0);float n=float(uN),st=(b-a)/n;float ji=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));
float mu=dot(r,uSonne),ph=mix(0.62+0.38*mu*mu,1.0,0.35)+0.9*pow(max(mu,0.0),9.0);float tr=1.0;vec3 li=vec3(0.0);float tm=0.0,tg=0.0;
for(int i=0;i<uN;i++){float t=a+st*(float(i)+ji);vec3 q=o+r*t;float d=dichte(q,true);if(d>0.004){float l=0.0,w=28.0;vec3 s=q;for(int k=0;k<5;k++){s+=uSonne*w;l+=dichte(s,k<2)*w;w*=1.75;}
float h=(length(q)-R0-H0)/(H1-H0);float be=max(exp(-l*0.017),0.45*exp(-l*0.0045));float pu=1.0-0.45*exp(-d*7.0);
vec3 c=uSf*be*pu*ph*1.28+mix(mix(uHor,uOben,0.35)*0.62,mix(uHor,vec3(1.0),0.5)*0.62,h);float ab=exp(-d*st*0.021);li+=tr*(1.0-ab)*c;tm+=t*tr*(1.0-ab);tg+=tr*(1.0-ab);tr*=ab;if(tr<0.01)break;}}
float al=1.0-tr;if(tg>0.0){float f=1.0-exp(-max(tm/tg-900.0,0.0)*0.00034);li=mix(li,uHor*al,f*0.8);}aus=vec4(li,al);}`;
const KACHEL = 8;

export class Himmel {
  constructor(szene, renderer) {
    this.szene = szene;
    this.renderer = renderer;
    this.uni = { uOben: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSonne: { value: new THREE.Vector3(0, 1, 0) }, uSf: { value: new THREE.Color() }, uHz: { value: 0 }, uWolken: { value: 0.4 }, uArt: { value: 0 }, uMisch: { value: 0 }, uWa: { value: null }, uWb: { value: null } };
    this.kuppel = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 32), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { ...this.uni, uSch: { value: 1 } },
      vertexShader: 'varying vec3 vR;void main(){vR=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.0);gl_Position=p.xyww;}',
      fragmentShader: `varying vec3 vR;uniform float uSch;${RAUSCH}${HIMMEL_GLSL}
      void main(){vec3 r=normalize(vR);vec3 c=himmelfarbe(r,uSch);float k=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));gl_FragColor=vec4(c+(k-0.5)/200.0,1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
    }));
    this.kuppel.frustumCulled = false;
    this.kuppel.renderOrder = -10;
    this.lichter = [0, 1, 2].map(() => new THREE.DirectionalLight(0xffffff, 0));
    this.sonne = this.lichter[0];
    this.himmel = new THREE.HemisphereLight(0xffffff, 0x888888, 1.5);
    this.richtung = this.uni.uSonne.value;
    szene.add(this.kuppel, this.himmel);
    for (const l of this.lichter) szene.add(l, l.target);
    szene.fog = new THREE.FogExp2(0xffffff, 0.001);
    this.takt = 0;
  }

  setze(name) {
    const w = (this.w = WETTER[name] || WETTER.klar);
    this.name = name;
    this.uni.uOben.value.set(w.oben);
    this.uni.uHor.value.set(w.horizont);
    this.uni.uSf.value.set(w.sonne);
    this.uni.uWolken.value = w.wolken;
    this.richtung.set(Math.cos(w.dreh) * Math.cos(w.hoch), Math.sin(w.hoch), Math.sin(w.dreh) * Math.cos(w.hoch));
    for (const l of this.lichter) l.color.set(w.sonne);
    this.sonne.intensity = w.kraft;
    this.himmel.color.set(w.himmel);
    this.himmel.groundColor.set(w.erde);
    this.himmel.intensity = w.hell;
    this.szene.fog.color.set(w.horizont);
    this.szene.fog.density = w.nebel;
    this.wolkenBauen();
    const p = new THREE.PMREMGenerator(this.renderer), s = new THREE.Scene(), k = this.kuppel.clone();
    k.scale.setScalar(0.05);
    s.add(k);
    const boden = new THREE.Mesh(new THREE.CircleGeometry(40, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: w.erde }));
    boden.position.y = -3;
    s.add(boden);
    this.umgebung?.dispose();
    this.kuppel.material.uniforms.uSch.value = 0.1;
    this.umgebung = p.fromScene(s, 0.02);
    this.kuppel.material.uniforms.uSch.value = 1;
    this.szene.environment = this.umgebung.texture;
    this.szene.environmentIntensity = 0.5;
    p.dispose();
  }

  wolkenBauen() {
    const n = (this.stufe = einstellungen().himmel | 0);
    this.uni.uArt.value = n ? 1 : 0;
    for (const z of this.ziele || []) z.dispose();
    this.ziele = null;
    if (!n) return;
    const g = [0, 1024, 1536, 2048][n];
    this.ziele = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(g, g, { type: THREE.HalfFloatType, depthBuffer: false }));
    const { uOben, uHor, uSonne, uSf, uWolken } = this.uni;
    this.marsch ||= stoff(MARSCH, { uR: { value: wolkenrauschen(this.renderer) }, uOben, uHor, uSonne, uSf, uWolken, uT: { value: 0 }, uN: { value: 32 } });
    this.marsch.uniforms.uN.value = [0, 26, 44, 72][n];
    this.kachel = 0;
    for (const [i, z] of this.ziele.entries()) if (i < 2) { this.marsch.uniforms.uT.value = this.uni.uHz.value + i * 1.1; blatt(this.renderer, this.marsch, z); }
    this.marsch.uniforms.uT.value = this.uni.uHz.value + 2.2;
    this.tausch();
  }

  tausch() { this.uni.uWa.value = this.ziele[0].texture; this.uni.uWb.value = this.ziele[1].texture; this.uni.uMisch.value = 0; }

  wolkenSchritt(dt) {
    if (!this.ziele) return;
    this.takt += dt;
    if (this.takt < 1 / 60) return;
    this.takt = 0;
    const z = this.ziele[2], g = z.width / KACHEL, k = this.kachel++;
    z.scissorTest = true;
    z.scissor.set((k % KACHEL) * g, Math.floor(k / KACHEL) * g, g, g);
    blatt(this.renderer, this.marsch, z);
    z.scissorTest = false;
    this.uni.uMisch.value = this.kachel / (KACHEL * KACHEL);
    if (this.kachel < KACHEL * KACHEL) return;
    this.kachel = 0;
    this.ziele.push(this.ziele.shift());
    this.marsch.uniforms.uT.value += 1.1;
    this.tausch();
  }

  schatten(stufe, einzeln = 0) {
    const s = STUFE[stufe], g = s?.[0] || 0, weiten = !s ? [] : einzeln ? [einzeln] : s[1];
    if (this.stufe !== undefined && this.stufe !== (einstellungen().himmel | 0)) this.setze(this.name);
    this.kaskaden = [];
    this.lichter.forEach((l, i) => {
      const w = weiten[i], c = l.shadow.camera;
      l.castShadow = !!w;
      l.visible = i === 0 || !!w;
      l.shadow.map?.dispose();
      l.shadow.map = null;
      if (!w) return;
      l.shadow.mapSize.set(g, g);
      Object.assign(c, { left: -w, right: w, top: w, bottom: -w, near: 1, far: 420 + w });
      c.updateProjectionMatrix();
      l.shadow.bias = einzeln ? -0.0002 : [-0.00012, -0.0002, -0.0005][i];
      l.shadow.normalBias = einzeln ? 0.02 : [0.028, 0.07, 0.25][i];
      l.shadow.autoUpdate = i < 1;
      l.shadow.needsUpdate = true;
      this.kaskaden.push({ l, w, korn: (2 * w) / g, i });
    });
    this.bildnr = 0;
  }

  folgen(kam, ziel, dt) {
    this.uni.uHz.value += dt;
    this.kuppel.position.copy(kam.position);
    this.wolkenSchritt(dt);
    const r = V1.set(0, 0, 0), n = this.bildnr++;
    kam.getWorldDirection(r);
    r.y = 0;
    r.normalize();
    X.set(0, 1, 0).cross(this.richtung).normalize();
    Y.crossVectors(this.richtung, X);
    for (const { l, w, korn, i } of this.kaskaden || []) {
      if (n > 2 && i && (n + i) % (i === 1 ? 2 : 6)) continue;
      const p = l.target.position.set(ziel.x, ziel.y, ziel.z).addScaledVector(r, w * (i ? 0.4 : 0.55)), a = p.dot(X), b = p.dot(Y);
      p.addScaledVector(X, Math.round(a / korn) * korn - a).addScaledVector(Y, Math.round(b / korn) * korn - b);
      l.position.copy(p).addScaledVector(this.richtung, 210 + w * 0.5);
      l.target.updateMatrixWorld();
      l.shadow.needsUpdate = true;
    }
  }

  entfernen() {
    this.umgebung?.dispose();
    for (const z of this.ziele || []) z.dispose();
    this.marsch?.dispose();
    for (const l of this.lichter) l.shadow.map?.dispose();
  }
}
const V1 = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3();
export { RAUSCH };
