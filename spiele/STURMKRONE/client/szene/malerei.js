import * as THREE from 'three';

export const SCHICHTEN = 18;
const RAU = [0.55, 0.92, 0.62, 0.5, 0.52, 0.34, 0.78, 0.9, 0.94, 0.9, 0.74, 0.95, 0.72, 0.92, 0.5, 0.97, 0.24, 0.1];
const KRAFT = [0, 0.5, 0.35, 1.2, 0.9, 0.35, 1.5, 2.6, 0.8, 1.2, 2.6, 3.4, 2.0, 3.2, 3.4, 1.7, 3.2, 1.6];

const VOLL = 'out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.0,1.0);}';

const MUSTER = `precision highp float;precision highp int;in vec2 vU;out vec4 aus;const int uL=SCHICHT;
uvec3 mi(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 z3(ivec2 c,int s){return vec3(mi(uvec3(uint(c.x)+7u,uint(c.y)+13u,uint(s+uL*31))))/4294967295.0;}
ivec2 um(ivec2 c,ivec2 n){return ivec2(((c.x%n.x)+n.x)%n.x,((c.y%n.y)+n.y)%n.y);}
float pn(vec2 u,ivec2 n,int s){vec2 p=u*vec2(n),i=floor(p),f=p-i;vec2 q=f*f*f*(f*(f*6.0-15.0)+10.0);ivec2 c=ivec2(i);
  vec2 a=z3(um(c,n),s).xy*2.0-1.0,b=z3(um(c+ivec2(1,0),n),s).xy*2.0-1.0,d=z3(um(c+ivec2(0,1),n),s).xy*2.0-1.0,e=z3(um(c+ivec2(1,1),n),s).xy*2.0-1.0;
  return 0.5+0.72*mix(mix(dot(a,f),dot(b,f-vec2(1,0)),q.x),mix(dot(d,f-vec2(0,1)),dot(e,f-vec2(1,1)),q.x),q.y);}
float fb(vec2 u,ivec2 n,int o,int s){float w=0.0,a=0.5,m=0.0;for(int i=0;i<o;i++){w+=a*pn(u,n,s+i);m+=a;a*=0.52;n*=2;}return w/m;}
vec4 wo(vec2 u,ivec2 n,int s){vec2 p=u*vec2(n),i=floor(p),f=p-i;float a=9.0,b=9.0;vec2 r=vec2(0);float id=0.0;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 z=z3(um(ivec2(i)+ivec2(x,y),n),s);vec2 d=vec2(x,y)+0.15+0.7*z.xy-f;float l=length(d);if(l<a){b=a;a=l;id=z.z;r=d;}else if(l<b)b=l;}return vec4(a,b,id,atan(r.y,r.x));}
float fu(float q,float b){return smoothstep(0.0,b,min(q,1.0-q));}
void main(){vec2 u=vU;float h=0.5,al=1.0,ra=0.0;float g=fb(u,ivec2(4),6,1),f=fb(u,ivec2(32),5,9);
if(uL==1){vec2 q=u*96.0,c=floor(q),r=fract(q)-0.5;float o=mod(c.x+c.y,2.0);float fa=o>0.5?cos(r.x*3.0)*(0.7+0.3*cos(r.y*3.1)):cos(r.y*3.0)*(0.7+0.3*cos(r.x*3.1));h=fa*0.5+f*0.25;al=0.87+fa*0.11+(g-0.5)*0.16+(f-0.5)*0.08;}
else if(uL==2){vec4 w=wo(u,ivec2(120),3);h=0.5+smoothstep(0.0,0.6,w.x)*0.08+f*0.1;al=0.985+(g-0.5)*0.05;ra=(g-0.5)*0.12;}
else if(uL==3){float s=fb(u,ivec2(160,4),4,2)*0.55+fb(u+vec2(0.0,g*0.1),ivec2(48,3),3,5)*0.45;h=s;al=0.68+s*0.62;ra=(s-0.5)*0.3;}
else if(uL==4){vec4 w=wo(u+0.01*f,ivec2(40),4);float k=smoothstep(0.02,0.22,w.y-w.x);h=0.35+k*0.35+f*0.2;al=0.86+k*0.1+(g-0.5)*0.24;ra=-k*0.08;}
else if(uL==5){float s=fb(u,ivec2(3,220),4,2);float kr=smoothstep(0.012,0.0,abs(pn(u,ivec2(5,9),41)-0.5))*step(0.62,pn(u,ivec2(7),44));h=0.5+s*0.12-kr*0.3;al=0.93+(s-0.5)*0.14+(g-0.5)*0.12+kr*0.14;ra=(g-0.5)*0.3+(s-0.5)*0.1;}
else if(uL==6){float b=floor(u.x*4.0),q=fract(u.x*4.0);vec3 z=z3(ivec2(int(b),3),5);float fg=smoothstep(0.012,0.04,min(q,1.0-q));vec2 v=vec2(u.x,fract(u.y+z.x));
  float st=min(1.0,abs(fract(v.y)-0.5)*200.0);float ast=length((vec2(q,v.y)-vec2(0.3+0.4*z.y,0.2+0.6*z.z))*vec2(1.0,4.0));
  float ri=q*7.0+z.y*9.0+fb(v,ivec2(4,2),4,int(b)+20)*5.0+2.2*exp(-ast*ast*22.0)*6.0;float ma=0.5+0.5*sin(ri*6.283);float fa=fb(v,ivec2(180,5),4,8);
  float kn=smoothstep(0.13,0.06,ast);h=fg*(0.5+ma*0.12+fa*0.28)*(0.4+0.6*st)-kn*0.12;al=(0.8+z.z*0.2+(ma-0.5)*0.16+(fa-0.5)*0.26)*mix(0.5,1.0,fg)*mix(0.6,1.0,st)*(1.0-kn*0.36);
  vec2 na=vec2((abs(q-0.5)-0.32)*0.25,(abs(fract(v.y+0.5)-0.5)-0.03));float ng=smoothstep(0.0062,0.004,length(na));al*=1.0-ng*0.5;h+=ng*0.14;ra=(fa-0.5)*0.2;}
else if(uL==7){vec2 e=u+0.0025*(vec2(pn(u,ivec2(40),3),pn(u,ivec2(40),4))-0.5)*2.0;float re=floor(e.y*8.0);vec2 q=vec2(e.x*4.0+mod(re,2.0)*0.5,e.y*8.0);ivec2 c=um(ivec2(floor(q)),ivec2(4,8));vec3 z=z3(c,7);q=fract(q);
  float a=min(min(q.x,1.0-q.x)*2.0,min(q.y,1.0-q.y));float k=smoothstep(0.045,0.15,a+(f-0.5)*0.05);float ab=smoothstep(0.66,0.74,fb(u,ivec2(22),4,14));h=k*(0.62+z.x*0.14+f*0.22-ab*0.2);
  al=mix(1.06+(f-0.5)*0.24,0.78+z.y*0.3+(f-0.5)*0.34+ab*0.12,k)*(0.9+0.2*g);}
else if(uL==8){float s=fb(u,ivec2(64),5,3),w=fb(u,ivec2(9),4,6);float ri=smoothstep(0.012,0.0,abs(fb(u,ivec2(5),5,51)-0.5))*smoothstep(0.55,0.7,pn(u,ivec2(4),58));h=0.4+s*0.45+w*0.3-ri*0.4;al=0.96+(g-0.5)*0.26+(s-0.5)*0.14-ri*0.25;}
else if(uL==9){vec2 q=u*2.0;ivec2 c=um(ivec2(floor(q)),ivec2(2));vec3 z=z3(c,9);q=fract(q);float k=smoothstep(0.004,0.02,min(min(q.x,1.0-q.x),min(q.y,1.0-q.y)));vec4 w=wo(u,ivec2(70),4);float po=smoothstep(0.16,0.05,w.x)*step(0.72,w.z);
  float ri=smoothstep(0.007,0.0,abs(fb(u+z.xy*0.0,ivec2(3),6,31)-0.5))*smoothstep(0.5,0.66,pn(u,ivec2(3),37));h=k*(0.6+f*0.22)-po*0.3-ri*0.4;al=mix(0.6,0.9+z.z*0.08+(g-0.5)*0.5+(f-0.5)*0.22,k)*(1.0-po*0.3)*(1.0-ri*0.45);ra=(g-0.5)*0.2;}
else if(uL==10){vec2 q=vec2(u.x*6.0+mod(floor(u.y*6.0),2.0)*0.5,u.y*6.0);ivec2 c=um(ivec2(floor(q)),ivec2(6));vec3 z=z3(c,3);q=fract(q);q.y+=(z.x-0.5)*0.06;float bo=0.2*pow(abs(q.x*2.0-1.0),3.0)+0.03+(f-0.5)*0.05;
  float ka=smoothstep(0.0,0.05,min(q.x,1.0-q.x)),un=smoothstep(bo,bo+0.05,q.y);float fa=fb(u,ivec2(110,8),3,6);h=un*ka*(0.38+(1.0-q.y)*0.55+fa*0.1+z.y*0.08);al=mix(0.48,0.76+z.z*0.28+(fa-0.5)*0.24+(g-0.5)*0.16,un)*mix(0.6,1.0,ka)*mix(0.82,1.0,smoothstep(1.0,0.7,q.y));}
else if(uL==11){vec2 e=u+vec2((fb(u,ivec2(6),3,2)-0.5)*0.09,0.0);vec4 w=wo(e,ivec2(11,3),5),w2=wo(e+0.13,ivec2(24,7),6);float k=smoothstep(0.02,0.32,w.y-w.x),k2=smoothstep(0.0,0.3,w2.y-w2.x);float fa=fb(e,ivec2(70,12),4,7);h=k*0.55+k2*0.2+fa*0.25;al=0.5+k*0.3+k2*0.14+(fa-0.5)*0.36+w.z*0.1;}
else if(uL==12){float ho=0.0;al=0.6;for(int i=0;i<4;i++){ivec2 n=ivec2(9+i*2);vec2 p=(u+float(i)*0.137)*vec2(n),b=floor(p),r=p-b;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 z=z3(um(ivec2(b)+ivec2(x,y),n),60+i);vec2 d=r-vec2(x,y)-0.2-0.6*z.xy;float w=z.z*6.283,c=cos(w),s=sin(w);d=mat2(c,-s,s,c)*d;
  float br=0.24*(1.0-pow(abs(d.x)/0.62,1.6))*smoothstep(-0.62,-0.2,d.x+0.0);float m=smoothstep(0.0,0.05,br-abs(d.y))*step(abs(d.x),0.62);float ri=smoothstep(0.0,0.03,abs(d.y))*(0.93+0.07*sin((d.x*1.2-abs(d.y))*46.0));float hh=float(i)*0.2+0.18+z.x*0.14-abs(d.y)*0.35;if(m>0.5&&hh>ho){ho=hh;al=(0.62+float(i)*0.09+z.y*0.24)*(0.86+0.14*ri);}}}h=ho;ra=-ho*0.16;al*=1.08;}
else if(uL==13){vec2 e=u+0.05*(vec2(fb(u,ivec2(4),4,2),fb(u,ivec2(4),4,5))-0.5);vec4 w=wo(e,ivec2(5,7),3),w2=wo(e+0.31,ivec2(13,17),4);float k=smoothstep(0.0,0.16,w.y-w.x),k2=smoothstep(0.0,0.2,w2.y-w2.x);float r2=1.0-abs(fb(u,ivec2(8),6,7)-0.5)*4.0;h=0.16+k*0.24+k2*0.1+w.z*0.18+r2*0.18+f*0.16;al=0.6+k*0.14+k2*0.06+w.z*0.1+(f-0.5)*0.34+(g-0.5)*0.3+r2*0.06;}
else if(uL==14){float w=sin(u.x*50.265);float ro=smoothstep(0.52,0.7,fb(u,ivec2(5,3),6,4));h=0.5+w*0.5+ro*f*0.1;al=0.92+w*0.08-ro*0.3+(f-0.5)*0.12;ra=ro*0.4;}
else if(uL==15){float ho=0.0;al=0.66;for(int i=0;i<4;i++){ivec2 n=ivec2(22+i*7);vec2 p=(u+float(i)*0.21)*vec2(n),b=floor(p),r=p-b;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 z=z3(um(ivec2(b)+ivec2(x,y),n),70+i);vec2 d=r-vec2(x,y)-z.xy;float w=z.z*6.283,c=cos(w),s=sin(w);d=mat2(c,-s,s,c)*d;d.y+=d.x*d.x*0.35;float m=step(abs(d.y),0.085*(1.0-abs(d.x)/0.75))*step(abs(d.x),0.75);float hh=float(i)*0.2+0.15+z.x*0.1+d.x*0.12;if(m>0.5&&hh>ho){ho=hh;al=0.72+float(i)*0.08+z.y*0.26+d.x*0.12;}}}h=ho+f*0.1;al+=(g-0.5)*0.34;}
else if(uL==16){vec2 q=vec2(u.x*32.0+mod(floor(u.y*32.0),2.0)*0.5,u.y*32.0);ivec2 c=um(ivec2(floor(q)),ivec2(32));vec3 z=z3(c,3);q=fract(q)-0.5;float r=length(q),k=smoothstep(0.47,0.42,r);h=mix(0.1,0.5+dot(q,z.xy-0.5)*1.6,k);al=mix(0.4,0.75+z.z*0.62,k);}
else if(uL==17){vec4 w=wo(u+0.05*(vec2(pn(u,ivec2(5),2),pn(u,ivec2(5),3))-0.5),ivec2(7),4),w2=wo(u+0.4+0.03*(vec2(pn(u,ivec2(9),6),pn(u,ivec2(9),7))-0.5),ivec2(15),5);h=w.x*0.55+w2.x*0.25+fb(u,ivec2(10),4,8)*0.35;float ka=smoothstep(0.16,0.0,w.y-w.x)*0.8+smoothstep(0.14,0.0,w2.y-w2.x)*0.45;al=ka;}
aus=vec4(h,al,ra,1.0);}`;

const FERTIG = `precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uM;uniform float uK,uR,uG;
float hh(ivec2 p){int g=int(uG);return texelFetch(uM,ivec2((p.x+g)%g,(p.y+g)%g),0).r;}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 m=texelFetch(uM,p,0);vec2 d=vec2(hh(p+ivec2(1,0))-hh(p-ivec2(1,0)),hh(p+ivec2(0,1))-hh(p-ivec2(0,1)))*uK*uG/256.0;vec3 n=normalize(vec3(-d,1.0));
aus=vec4(n.xy*0.5+0.5,clamp(m.g*0.7059,0.0,1.0),clamp(uR+m.b,0.04,1.0));}`;

const WOLKE = `precision highp float;precision highp int;in vec2 vU;out vec4 aus;uniform float uZ;
uvec3 mi(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 z3(ivec3 c,int n){c=ivec3(((c.x%n)+n)%n,((c.y%n)+n)%n,((c.z%n)+n)%n);return vec3(mi(uvec3(c)+uint(n)*17u))/4294967295.0;}
float pn(vec3 u,int n){vec3 p=u*float(n),i=floor(p),f=p-i,q=f*f*f*(f*(f*6.0-15.0)+10.0);ivec3 c=ivec3(i);float s[8];for(int k=0;k<8;k++){ivec3 o=ivec3(k&1,(k>>1)&1,k>>2);s[k]=dot(z3(c+o,n)*2.0-1.0,f-vec3(o));}
return 0.5+0.62*mix(mix(mix(s[0],s[1],q.x),mix(s[2],s[3],q.x),q.y),mix(mix(s[4],s[5],q.x),mix(s[6],s[7],q.x),q.y),q.z);}
float wo(vec3 u,int n){vec3 p=u*float(n),i=floor(p),f=p-i;float a=9.0;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 d=vec3(x,y,z)+z3(ivec3(i)+ivec3(x,y,z),n)-f;a=min(a,dot(d,d));}return 1.0-min(1.0,sqrt(a));}
void main(){vec3 p=vec3(vU,uZ);float a=wo(p,4)*0.6+wo(p,8)*0.27+wo(p,16)*0.13,b=pn(p,3)*0.55+pn(p,6)*0.28+pn(p,12)*0.17;float c=wo(p,8)*0.55+wo(p,16)*0.3+wo(p,32)*0.15;float m=mix(b,a,0.55)*1.25-0.12;aus=vec4(clamp((m-0.31)*2.7,0.0,1.0),clamp((c-0.2)*1.9,0.0,1.0),clamp((b-0.33)*2.9,0.0,1.0),1.0);}`;

const stoff = (f, uniforms) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VOLL, fragmentShader: f, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
let bogen = null;
function bogenHolen() {
  if (!bogen) { bogen = { s: new THREE.Scene(), k: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), n: new THREE.Mesh(new THREE.PlaneGeometry(2, 2)) }; bogen.n.frustumCulled = false; bogen.s.add(bogen.n); }
  return bogen;
}
function vorab(r, m, ziel) {
  const alt = r.getRenderTarget();
  bogenHolen().n.material = m;
  r.setRenderTarget(ziel);
  r.compile(bogen.s, bogen.k);
  r.setRenderTarget(alt);
}
export function blatt(r, m, ziel, schicht = 0) {
  bogenHolen();
  const alt = r.getRenderTarget(), a = r.autoClear, sch = r.shadowMap.autoUpdate;
  r.autoClear = false;
  r.shadowMap.autoUpdate = false;
  bogen.n.material = m;
  r.setRenderTarget(ziel, schicht);
  r.render(bogen.s, bogen.k);
  r.setRenderTarget(alt);
  r.autoClear = a;
  r.shadowMap.autoUpdate = sch;
}

export function stofftextur(r, gr = 1024) {
  const roh = new THREE.WebGLRenderTarget(gr, gr, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const z = new THREE.WebGLArrayRenderTarget(gr, gr, SCHICHTEN, { depthBuffer: false });
  const t = z.texture;
  Object.assign(t, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, anisotropy: Math.min(gr >= 1024 ? 16 : 8, r.capabilities.getMaxAnisotropy()) });
  const teile = Array.from({ length: SCHICHTEN }, (_, l) => stoff(MUSTER.replace('SCHICHT', l), {})), b = stoff(FERTIG, { uM: { value: roh.texture }, uK: { value: 0 }, uR: { value: 0 }, uG: { value: gr } });
  for (const m of [...teile, b]) vorab(r, m, roh);
  for (let l = 0; l < SCHICHTEN; l++) {
    b.uniforms.uK.value = KRAFT[l];
    b.uniforms.uR.value = RAU[l];
    blatt(r, teile[l], roh);
    t.generateMipmaps = l === SCHICHTEN - 1;
    blatt(r, b, z, l);
  }
  roh.dispose();
  for (const a of teile) a.dispose();
  b.dispose();
  t.weg = () => z.dispose();
  return t;
}

let rauschbild = null;
export function wolkenrauschen(r) {
  if (rauschbild) return rauschbild;
  const n = 64, z = new THREE.WebGL3DRenderTarget(n, n, n, { depthBuffer: false });
  Object.assign(z.texture, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, wrapR: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const m = stoff(WOLKE, { uZ: { value: 0 } });
  for (let i = 0; i < n; i++) { m.uniforms.uZ.value = (i + 0.5) / n; blatt(r, m, z, i); }
  m.dispose();
  return (rauschbild = z.texture);
}
export { stoff, WOLKE };
