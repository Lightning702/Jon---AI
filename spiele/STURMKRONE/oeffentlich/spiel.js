var vl=class{constructor(){this.hoerer=new Map,this.offen=!1}auf(e,t){return this.hoerer.has(e)||this.hoerer.set(e,[]),this.hoerer.get(e).push(t),this}rufen(e,t){for(let n of this.hoerer.get(e)||[])n(t)}verbinden(){let e=this.w=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/spiel`);e.onopen=()=>{this.offen=!0,this.sagen({a:"hallo",token:localStorage.getItem("sturmkrone.token")}),this.rufen("verbunden")},e.onmessage=t=>{let n=JSON.parse(t.data);n.e==="token"&&localStorage.setItem("sturmkrone.token",n.token),this.rufen(n.e,n)},e.onclose=()=>{this.offen&&this.rufen("getrennt"),this.offen=!1,setTimeout(()=>this.verbinden(),1500)}}sagen(e){this.w?.readyState===1&&this.w.send(JSON.stringify(e))}};var jp=0,Wu=1,Jp=2;var $u=1,cc=2,Xi=3,si=0,yn=1,Bt=2,gn=0,rr=1,jn=2,Xu=3,qu=4,va=5,ri=100,Qp=101,e0=102,t0=103,n0=104,xr=200,hc=201,i0=202,s0=203,$l=204,na=205,Co=206,r0=207,zo=208,a0=209,o0=210,l0=211,c0=212,h0=213,u0=214,uc=0,fc=1,dc=2,ar=3,pc=4,mc=5,gc=6,vc=7,xc=0,f0=1,d0=2,xs=0,p0=1,m0=2,g0=3,v0=4,x0=5,_0=6,_c=7,Iu="attached",y0="detached",Yu=300,_r=301,yr=302,yc=303,bc=304,Io=306,an=1e3,Oi=1001,ia=1002,Gt=1003,Mc=1004;var br=1005;var en=1006,xa=1007;var Dn=1008;var oi=1009,Ku=1010,Zu=1011,_a=1012,Sc=1013,Ii=1014,wn=1015,Kt=1016,wc=1017,Ec=1018,Fs=1020,ju=35902,Ju=35899,Qu=1021,ef=1022,xn=1023,sa=1026,Os=1027,ya=1028,Po=1029,tf=1030,Tc=1031;var Ac=1033,Do=33776,Lo=33777,ko=33778,No=33779,Rc=35840,Cc=35841,zc=35842,Ic=35843,Pc=36196,Dc=37492,Lc=37496,kc=37808,Nc=37809,Uc=37810,Fc=37811,Oc=37812,Bc=37813,Hc=37814,Vc=37815,Gc=37816,Wc=37817,$c=37818,Xc=37819,qc=37820,Yc=37821,Kc=36492,Zc=36494,jc=36495,Jc=36283,Qc=36284,eh=36285,th=36286;var or=2300,lr=2301,Wl=2302,Pu=2400,Du=2401,Lu=2402,b0=2500;var nf=0,Uo=1,ba=2,M0=3200,S0=3201;var Fo=0,w0=1,_s="",Qt="srgb",_n="srgb-linear",no="linear",xt="srgb";var sr=7680;var ku=519,E0=512,T0=513,A0=514,sf=515,R0=516,C0=517,z0=518,I0=519,Xl=35044,Oo=35048;var Bo="300 es",vi=2e3,io=2001;var us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],up=1234567,eo=Math.PI/180,cr=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function rf(i,e){return(i%e+e)%e}function Xg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qg(i,e,t){return i!==e?(t-i)/(e-i):0}function to(i,e,t){return(1-t)*i+t*e}function Yg(i,e,t,n){return to(i,e,1-Math.exp(-t*n))}function Kg(i,e=1){return e-Math.abs(rf(i,e*2)-e)}function Zg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Qg(i,e){return i+Math.random()*(e-i)}function ev(i){return i*(.5-Math.random())}function tv(i){i!==void 0&&(up=i);let e=up+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nv(i){return i*eo}function iv(i){return i*cr}function sv(i){return(i&i-1)===0&&i!==0}function rv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function av(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ov(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ai(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var af={DEG2RAD:eo,RAD2DEG:cr,generateUUID:Ri,clamp:it,euclideanModulo:rf,mapLinear:Xg,inverseLerp:qg,lerp:to,damp:Yg,pingpong:Kg,smoothstep:Zg,smootherstep:jg,randInt:Jg,randFloat:Qg,randFloatSpread:ev,seededRandom:tv,degToRad:nv,radToDeg:iv,isPowerOfTwo:sv,ceilPowerOfTwo:rv,floorPowerOfTwo:av,setQuaternionFromProperEuler:ov,normalize:vt,denormalize:Ai},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],v=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==v){let m=1-o,p=l*f+c*d+h*v+u*x,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let _=Math.sqrt(b),M=Math.atan2(_,p*y);m=Math.sin(m*M)/_,o=Math.sin(o*M)/_}let g=o*y;if(l=l*m+f*g,c=c*m+d*g,h=h*m+v*g,u=u*m+x*g,m===1-o){let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return e[t]=o*v+h*u+l*d-c*f,e[t+1]=l*v+h*f+c*u-o*d,e[t+2]=c*v+h*d+o*f-l*u,e[t+3]=h*v-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new I,fp=new Wt,Je=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],x=s[0],m=s[3],p=s[6],y=s[1],b=s[4],g=s[7],_=s[2],M=s[5],E=s[8];return r[0]=a*x+o*y+l*_,r[3]=a*m+o*b+l*M,r[6]=a*p+o*g+l*E,r[1]=c*x+h*y+u*_,r[4]=c*m+h*b+u*M,r[7]=c*p+h*g+u*E,r[2]=f*x+d*y+v*_,r[5]=f*m+d*b+v*M,r[8]=f*p+d*g+v*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,v=t*u+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(iu.makeScale(e,t)),this}rotate(e){return this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},iu=new Je;function of(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function P0(){let i=ra("canvas");return i.style.display="block",i}var dp={};function aa(i){i in dp||(dp[i]=!0,console.warn(i))}function D0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pp=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mp=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lv(){let i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return aa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return aa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:no,toXYZ:pp,fromXYZ:mp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:pp,fromXYZ:mp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}var nt=lv();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hr,ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=ra("canvas")),Hr.width=e.width,Hr.height=e.height;let s=Hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cv=0,oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(su(s[a].image)):r.push(su(s[a]))}else r=su(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hv=0,ru=new I,cn=class i extends us{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=en,a=Dn,o=xn,l=oi,c=i.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Ri(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case an:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case an:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Yu;cn.DEFAULT_ANISOTROPY=1;var Ke=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,g=(d+1)/2,_=(p+1)/2,M=(h+f)/4,E=(u+x)/4,R=(v+m)/4;return b>g&&b>_?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=E/n):g>_?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=M/s,r=R/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=E/r,s=R/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-v)*(m-v)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new cn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ft=class extends Yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},la=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},so=class extends ft{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new la(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},ro=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ao=class extends ft{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ro(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},vn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xl.copy(n.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($a),_l.subVectors(this.max,$a),Vr.subVectors(e.a,$a),Gr.subVectors(e.b,$a),Wr.subVectors(e.c,$a),Ts.subVectors(Gr,Vr),As.subVectors(Wr,Gr),Js.subVectors(Vr,Wr);let t=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-Js.z,Js.y,Ts.z,0,-Ts.x,As.z,0,-As.x,Js.z,0,-Js.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-Js.y,Js.x,0];return!au(t,Vr,Gr,Wr,_l)||(t=[1,0,0,0,1,0,0,0,1],!au(t,Vr,Gr,Wr,_l))?!1:(yl.crossVectors(Ts,As),t=[yl.x,yl.y,yl.z],au(t,Vr,Gr,Wr,_l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new I,new I,new I,new I,new I,new I,new I,new I],wi=new I,xl=new vn,Vr=new I,Gr=new I,Wr=new I,Ts=new I,As=new I,Js=new I,$a=new I,_l=new I,yl=new I,Qs=new I;function au(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qs.fromArray(i,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var uv=new vn,Xa=new I,ou=new I,rn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):uv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xa.subVectors(e,this.center);let t=Xa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xa.copy(e.center).add(ou)),this.expandByPoint(Xa.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rs=new I,lu=new I,bl=new I,Rs=new I,cu=new I,Ml=new I,hu=new I,Ds=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lu.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),Rs.copy(this.origin).sub(lu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bl),o=Rs.dot(this.direction),l=-Rs.dot(bl),c=Rs.lengthSq(),h=Math.abs(1-a*a),u,f,d,v;if(h>0)if(u=a*l-o,f=a*o-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lu).addScaledVector(bl,f),d}intersectSphere(e,t){rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){cu.subVectors(t,e),Ml.subVectors(n,e),hu.crossVectors(cu,Ml);let a=this.direction.dot(hu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rs.subVectors(this.origin,e);let l=o*this.direction.dot(Ml.crossVectors(Rs,Ml));if(l<0)return null;let c=o*this.direction.dot(cu.cross(Rs));if(c<0||l+c>a)return null;let h=-o*Rs.dot(hu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,v,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,v,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=v,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),a=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,v=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+v*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,v=c*h,x=c*u;t[0]=f+x*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-v,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,v=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,v=o*h,x=o*u;t[0]=l*h,t[4]=v*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,v=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=v*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+v,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,d=a*c,v=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-v,t[2]=v*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fv,e,dv)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Cs.crossVectors(n,ni),Cs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Cs.crossVectors(n,ni)),Cs.normalize(),Sl.crossVectors(ni,Cs),s[0]=Cs.x,s[4]=Sl.x,s[8]=ni.x,s[1]=Cs.y,s[5]=Sl.y,s[9]=ni.y,s[2]=Cs.z,s[6]=Sl.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],x=n[6],m=n[10],p=n[14],y=n[3],b=n[7],g=n[11],_=n[15],M=s[0],E=s[4],R=s[8],S=s[12],w=s[1],C=s[5],P=s[9],U=s[13],F=s[2],L=s[6],N=s[10],Y=s[14],V=s[3],J=s[7],re=s[11],ge=s[15];return r[0]=a*M+o*w+l*F+c*V,r[4]=a*E+o*C+l*L+c*J,r[8]=a*R+o*P+l*N+c*re,r[12]=a*S+o*U+l*Y+c*ge,r[1]=h*M+u*w+f*F+d*V,r[5]=h*E+u*C+f*L+d*J,r[9]=h*R+u*P+f*N+d*re,r[13]=h*S+u*U+f*Y+d*ge,r[2]=v*M+x*w+m*F+p*V,r[6]=v*E+x*C+m*L+p*J,r[10]=v*R+x*P+m*N+p*re,r[14]=v*S+x*U+m*Y+p*ge,r[3]=y*M+b*w+g*F+_*V,r[7]=y*E+b*C+g*L+_*J,r[11]=y*R+b*P+g*N+_*re,r[15]=y*S+b*U+g*Y+_*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],v=e[3],x=e[7],m=e[11],p=e[15];return v*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+x*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],v=e[12],x=e[13],m=e[14],p=e[15],y=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,b=v*f*c-h*m*c-v*l*d+a*m*d+h*l*p-a*f*p,g=h*x*c-v*u*c+v*o*d-a*x*d-h*o*p+a*u*p,_=v*u*l-h*x*l-v*o*f+a*x*f+h*o*m-a*u*m,M=t*y+n*b+s*g+r*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=y*E,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*E,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*E,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*E,e[4]=b*E,e[5]=(h*m*r-v*f*r+v*s*d-t*m*d-h*s*p+t*f*p)*E,e[6]=(v*l*r-a*m*r-v*s*c+t*m*c+a*s*p-t*l*p)*E,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*E,e[8]=g*E,e[9]=(v*u*r-h*x*r-v*n*d+t*x*d+h*n*p-t*u*p)*E,e[10]=(a*x*r-v*o*r+v*n*c-t*x*c-a*n*p+t*o*p)*E,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*E,e[12]=_*E,e[13]=(h*x*s-v*u*s+v*n*f-t*x*f-h*n*m+t*u*m)*E,e[14]=(v*o*s-a*x*s-v*n*l+t*x*l+a*n*m-t*o*m)*E,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,v=r*u,x=a*h,m=a*u,p=o*u,y=l*c,b=l*h,g=l*u,_=n.x,M=n.y,E=n.z;return s[0]=(1-(x+p))*_,s[1]=(d+g)*_,s[2]=(v-b)*_,s[3]=0,s[4]=(d-g)*M,s[5]=(1-(f+p))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(v+b)*E,s[9]=(m-y)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$r.set(s[0],s[1],s[2]).length(),a=$r.set(s[4],s[5],s[6]).length(),o=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ei.copy(this);let c=1/r,h=1/a,u=1/o;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=vi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),v,x;if(l)v=r/(a-r),x=a*r/(a-r);else if(o===vi)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===io)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),v,x;if(l)v=1/(a-r),x=a/(a-r);else if(o===vi)v=-2/(a-r),x=-(a+r)/(a-r);else if(o===io)v=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$r=new I,Ei=new Re,fv=new I(0,0,0),dv=new I(1,1,1),Cs=new I,Sl=new I,ni=new I,gp=new Re,vp=new Wt,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vp.setFromEuler(this),this.setFromQuaternion(vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pv=0,xp=new I,Xr=new Wt,as=new Re,wl=new I,qa=new I,mv=new I,gv=new Wt,_p=new I(1,0,0),yp=new I(0,1,0),bp=new I(0,0,1),Mp={type:"added"},vv={type:"removed"},qr={type:"childadded",child:null},uu={type:"childremoved",child:null},Dt=class i extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Xn,n=new Wt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new Je}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(_p,e)}rotateY(e){return this.rotateOnAxis(yp,e)}rotateZ(e){return this.rotateOnAxis(bp,e)}translateOnAxis(e,t){return xp.copy(e).applyQuaternion(this.quaternion),this.position.add(xp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_p,e)}translateY(e){return this.translateOnAxis(yp,e)}translateZ(e){return this.translateOnAxis(bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wl.copy(e):wl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(qa,wl,this.up):as.lookAt(wl,qa,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(as),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mp),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vv),uu.child=e,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mp),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,e,mv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,gv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dt.DEFAULT_UP=new I(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new I,os=new I,fu=new I,ls=new I,Yr=new I,Kr=new I,Sp=new I,du=new I,pu=new I,mu=new I,gu=new Ke,vu=new Ke,xu=new Ke,Ps=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ti.subVectors(s,t),os.subVectors(n,t),fu.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(os),l=Ti.dot(fu),c=os.dot(os),h=os.dot(fu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(a,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return gu.setScalar(0),vu.setScalar(0),xu.setScalar(0),gu.fromBufferAttribute(e,t),vu.fromBufferAttribute(e,n),xu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gu,r.x),a.addScaledVector(vu,r.y),a.addScaledVector(xu,r.z),a}static isFrontFacing(e,t,n,s){return Ti.subVectors(n,t),os.subVectors(e,t),Ti.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ti.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Yr.subVectors(s,n),Kr.subVectors(r,n),du.subVectors(e,n);let l=Yr.dot(du),c=Kr.dot(du);if(l<=0&&c<=0)return t.copy(n);pu.subVectors(e,s);let h=Yr.dot(pu),u=Kr.dot(pu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Yr,a);mu.subVectors(e,r);let d=Yr.dot(mu),v=Kr.dot(mu);if(v>=0&&d<=v)return t.copy(r);let x=d*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Kr,o);let m=h*v-d*u;if(m<=0&&u-h>=0&&d-v>=0)return Sp.subVectors(r,s),o=(u-h)/(u-h+(d-v)),t.copy(s).addScaledVector(Sp,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Yr,a).addScaledVector(Kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},L0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},El={h:0,s:0,l:0};function _u(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=rf(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_u(a,r,e+1/3),this.g=_u(a,r,e),this.b=_u(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=L0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return nt.workingToColorSpace(Mn.copy(this),e),Math.round(it(Mn.r*255,0,255))*65536+Math.round(it(Mn.g*255,0,255))*256+Math.round(it(Mn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Qt){nt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zs),this.setHSL(zs.h+e,zs.s+t,zs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zs),e.getHSL(El);let n=to(zs.h,El.h,t),s=to(zs.s,El.s,t),r=to(zs.l,El.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new le;le.NAMES=L0;var xv=0,En=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=rr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=na,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$l&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ot=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var sn=new I,Tl=new be,_v=0,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_v++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xl&&(e.usage=this.usage),e}};var oo=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lo=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},yv=0,mi=new Re,yu=new Dt,Zr=new I,ii=new vn,Ya=new vn,pn=new I,ht=class i extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(of(e)?lo:oo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ya.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(ii.min,Ya.min),ii.expandByPoint(pn),pn.addVectors(ii.max,Ya.max),ii.expandByPoint(pn)):(ii.expandByPoint(Ya.min),ii.expandByPoint(Ya.max))}ii.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pn.fromBufferAttribute(o,c),l&&(Zr.fromBufferAttribute(e,c),pn.add(Zr)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;let c=new I,h=new I,u=new I,f=new be,d=new be,v=new be,x=new I,m=new I;function p(R,S,w){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),v.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),v.sub(f);let C=1/(d.x*v.y-v.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(C),o[R].add(x),o[S].add(x),o[w].add(x),l[R].add(m),l[S].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,S=y.length;R<S;++R){let w=y[R],C=w.start,P=w.count;for(let U=C,F=C+P;U<F;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new I,g=new I,_=new I,M=new I;function E(R){_.fromBufferAttribute(s,R),M.copy(_);let S=o[R];b.copy(S),b.sub(_.multiplyScalar(_.dot(S))).normalize(),g.crossVectors(M,S);let C=g.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,C)}for(let R=0,S=y.length;R<S;++R){let w=y[R],C=w.start,P=w.count;for(let U=C,F=C+P;U<F;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,v=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[v++]=c[d++]}return new _t(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wp=new Re,er=new Ds,Al=new rn,Ep=new I,Rl=new I,Cl=new I,zl=new I,bu=new I,Il=new I,Tp=new I,Pl=new I,xe=class extends Dt{constructor(e=new ht,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(bu.fromBufferAttribute(u,e),a?Il.addScaledVector(bu,h):Il.addScaledVector(bu.sub(t),h))}t.add(Il)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(r),er.copy(e.ray).recast(e.near),!(Al.containsPoint(er.origin)===!1&&(er.intersectSphere(Al,Ep)===null||er.origin.distanceToSquared(Ep)>(e.far-e.near)**2))&&(wp.copy(r).invert(),er.copy(e.ray).applyMatrix4(wp),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){let m=f[v],p=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let g=y,_=b;g<_;g+=3){let M=o.getX(g),E=o.getX(g+1),R=o.getX(g+2);s=Dl(this,p,e,n,c,h,u,M,E,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=v,p=x;m<p;m+=3){let y=o.getX(m),b=o.getX(m+1),g=o.getX(m+2);s=Dl(this,a,e,n,c,h,u,y,b,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){let m=f[v],p=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let g=y,_=b;g<_;g+=3){let M=g,E=g+1,R=g+2;s=Dl(this,p,e,n,c,h,u,M,E,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=v,p=x;m<p;m+=3){let y=m,b=m+1,g=m+2;s=Dl(this,a,e,n,c,h,u,y,b,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bv(i,e,t,n,s,r,a,o){let l;if(e.side===yn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===si,o),l===null)return null;Pl.copy(o),Pl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pl);return c<t.near||c>t.far?null:{distance:c,point:Pl.clone(),object:i}}function Dl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Rl),i.getVertexPosition(l,Cl),i.getVertexPosition(c,zl);let h=bv(i,e,t,n,Rl,Cl,zl,Tp);if(h){let u=new I;Ps.getBarycoord(Tp,Rl,Cl,zl,u),s&&(h.uv=Ps.getInterpolatedAttribute(s,o,l,c,u,new be)),r&&(h.uv1=Ps.getInterpolatedAttribute(r,o,l,c,u,new be)),a&&(h.normal=Ps.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Ps.getNormal(Rl,Cl,zl,f.normal),h.face=f,h.barycoord=u}return h}var Ls=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function v(x,m,p,y,b,g,_,M,E,R,S){let w=g/E,C=_/R,P=g/2,U=_/2,F=M/2,L=E+1,N=R+1,Y=0,V=0,J=new I;for(let re=0;re<N;re++){let ge=re*C-U;for(let Ee=0;Ee<L;Ee++){let de=Ee*w-P;J[x]=de*y,J[m]=ge*b,J[p]=F,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=M>0?1:-1,h.push(J.x,J.y,J.z),u.push(Ee/E),u.push(1-re/R),Y+=1}}for(let re=0;re<R;re++)for(let ge=0;ge<E;ge++){let Ee=f+ge+L*re,de=f+ge+L*(re+1),Oe=f+(ge+1)+L*(re+1),Fe=f+(ge+1)+L*re;l.push(Ee,de,Fe),l.push(de,Oe,Fe),V+=6}o.addGroup(d,V,S),d+=V,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=Mr(i[t]);for(let s in n)e[s]=n[s]}return e}function Mv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Ln={clone:Mr,merge:Tn},Sv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ot=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sv,this.fragmentShader=wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=Mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},co=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Is=new I,Ap=new be,Rp=new be,Ft=class extends co{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Ap,Rp),t.subVectors(Rp,Ap)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,Jr=1,Kl=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(jr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new Ft(jr,Jr,e,t);r.layers=this.layers,this.add(r);let a=new Ft(jr,Jr,e,t);a.layers=this.layers,this.add(a);let o=new Ft(jr,Jr,e,t);o.layers=this.layers,this.add(o);let l=new Ft(jr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new Ft(jr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ho=class extends cn{constructor(e=[],t=_r,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zl=class extends ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ho(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ls(5,5,5),r=new ot({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:gn});r.uniforms.tEquirect.value=t;let a=new xe(s,r),o=t.minFilter;return t.minFilter===Dn&&(t.minFilter=en),new Kl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},pt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ev={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ev)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new le(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ci=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ua=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new I,fa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ai(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Cp=new I,zp=new Ke,Ip=new Ke,Tv=new I,Pp=new Re,Ll=new I,Mu=new rn,Dp=new Re,Su=new Ds,hr=class extends xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Iu,this.bindMatrix=new Re,this.bindMatrixInverse=new Re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ll),this.boundingBox.expandByPoint(Ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ll),this.boundingSphere.expandByPoint(Ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mu.copy(this.boundingSphere),Mu.applyMatrix4(s),e.ray.intersectsSphere(Mu)!==!1&&(Dp.copy(s).invert(),Su.copy(e.ray).applyMatrix4(Dp),!(this.boundingBox!==null&&Su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Su)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ke,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;zp.fromBufferAttribute(s.attributes.skinIndex,e),Ip.fromBufferAttribute(s.attributes.skinWeight,e),Cp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Ip.getComponent(r);if(a!==0){let o=zp.getComponent(r);Pp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Tv.copy(Cp).applyMatrix4(Pp),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ks=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pn=class extends cn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Gt,h=Gt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lp=new Re,Av=new Re,ur=class i{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Re)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Re;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Av;Lp.multiplyMatrices(o,t[r]),Lp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pn(t,e,e,xn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ks),this.bones.push(a),this.boneInverses.push(new Re().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},qn=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new Re,kp=new Re,kl=[],Np=new vn,Rv=new Re,Ka=new xe,Za=new rn,fs=class extends xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Np.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Np)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Za.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(n),e.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),kp.multiplyMatrices(n,Qr),Ka.matrixWorld=kp,Ka.raycast(e,kl);for(let a=0,o=kl.length;a<o;a++){let l=kl[a];l.instanceId=r,l.object=this,t.push(l)}kl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pn(new Float32Array(s*this.count),s,this.count,ya,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wu=new I,Cv=new I,zv=new Je,gi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wu.subVectors(n,t).cross(Cv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zv.getNormalMatrix(e),s=this.coplanarPoint(wu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new rn,Iv=new be(.5,.5),Nl=new I,Ns=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],v=r[8],x=r[9],m=r[10],p=r[11],y=r[12],b=r[13],g=r[14],_=r[15];if(s[0].setComponents(c-a,d-h,p-v,_-y).normalize(),s[1].setComponents(c+a,d+h,p+v,_+y).normalize(),s[2].setComponents(c+o,d+u,p+x,_+b).normalize(),s[3].setComponents(c-o,d-u,p-x,_-b).normalize(),n)s[4].setComponents(l,f,m,g).normalize(),s[5].setComponents(c-l,d-f,p-m,_-g).normalize();else if(s[4].setComponents(c-l,d-f,p-m,_-g).normalize(),t===vi)s[5].setComponents(c+l,d+f,p+m,_+g).normalize();else if(t===io)s[5].setComponents(l,f,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=Iv.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Nl.x=s.normal.x>0?e.max.x:e.min.x,Nl.y=s.normal.y>0?e.max.y:e.min.y,Nl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ui=new Re,Fi=new Ns,jl=class i{constructor(){this.coordinateSystem=vi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Ui.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Fi.setFromProjectionMatrix(Ui,s.coordinateSystem,s.reversedDepth),Fi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Ui.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Fi.setFromProjectionMatrix(Ui,s.coordinateSystem,s.reversedDepth),Fi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Ui.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Fi.setFromProjectionMatrix(Ui,s.coordinateSystem,s.reversedDepth),Fi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Ui.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Fi.setFromProjectionMatrix(Ui,s.coordinateSystem,s.reversedDepth),Fi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Ui.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Fi.setFromProjectionMatrix(Ui,s.coordinateSystem,s.reversedDepth),Fi.containsPoint(e))return!0}return!1}clone(){return new i}};function Eu(i,e){return i-e}function Pv(i,e){return i.z-e.z}function Dv(i,e){return e.z-i.z}var Nu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},$n=new Re,Lv=new le(1,1,1),Up=new Ns,kv=new jl,Ul=new vn,nr=new rn,ja=new I,Fp=new I,Nv=new I,Tu=new Nu,Sn=new xe,Fl=[];function Uv(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function ir(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var fo=class extends xe{constructor(e,t,n=t*2,s){super(new ht,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Pn(t,e,e,xn,wn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Pn(t,e,e,Po,Ii);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Pn(t,e,e,xn,wn);n.colorSpace=nt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new _t(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new _t(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,$n),this.getBoundingBoxAt(r,Ul).applyMatrix4($n),e.union(Ul)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,$n),this.getBoundingSphereAt(r,nr).applyMatrix4($n),e.union(nr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Eu),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;$n.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Lv.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Eu),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);Uv(u,f,l);let d=u.itemSize;for(let v=u.count,x=c;v<x;v++){let m=l+v;for(let p=0;p<d;p++)f.setComponent(m,p,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,v=d.array,x=e-u;for(let m=h;m<h+f;m++)v[m]=v[m]+x;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let v=f[d],{array:x,itemSize:m}=v;x.copyWithin(e*m,h*m,(h+u)*m),v.addUpdateRange(e*m,u*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new vn,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(ja.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new rn;this.getBoundingBoxAt(e,Ul),Ul.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),ja.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(ja))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Eu);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);ir(this._multiDrawCounts,s),ir(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),ir(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),ir(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),ir(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ht,this._initializeGeometry(r));let a=this.geometry;r.index&&ir(r.index.array,a.index.array);for(let o in r.attributes)ir(r.attributes[o].array,a.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Sn.material=this.material,Sn.geometry.index=a.index,Sn.geometry.attributes=a.attributes,Sn.geometry.boundingBox===null&&(Sn.geometry.boundingBox=new vn),Sn.geometry.boundingSphere===null&&(Sn.geometry.boundingSphere=new rn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];Sn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Sn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Sn.geometry.boundingBox),this.getBoundingSphereAt(c,Sn.geometry.boundingSphere),Sn.raycast(e,Fl);for(let u=0,f=Fl.length;u<f;u++){let d=Fl[u];d.object=this,d.batchId=o,t.push(d)}Fl.length=0}Sn.material=null,Sn.geometry.index=null,Sn.geometry.attributes={},Sn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=s.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,v=d.image.data,x=n.isArrayCamera?kv:Up;f&&!n.isArrayCamera&&($n.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Up.setFromProjectionMatrix($n,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){$n.copy(this.matrixWorld).invert(),ja.setFromMatrixPosition(n.matrixWorld).applyMatrix4($n),Fp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection($n);for(let b=0,g=l.length;b<g;b++)if(l[b].visible&&l[b].active){let _=l[b].geometryIndex;this.getMatrixAt(b,$n),this.getBoundingSphereAt(_,nr).applyMatrix4($n);let M=!1;if(f&&(M=!x.intersectsSphere(nr,n)),!M){let E=u[_],R=Nv.subVectors(nr.center,ja).dot(Fp);Tu.push(E.start,E.count,R,b)}}let p=Tu.list,y=this.customSort;y===null?p.sort(r.transparent?Dv:Pv):y.call(this,p,n);for(let b=0,g=p.length;b<g;b++){let _=p[b];c[m]=_.start*o,h[m]=_.count,v[m]=_.index,m++}Tu.reset()}else for(let p=0,y=l.length;p<y;p++)if(l[p].visible&&l[p].active){let b=l[p].geometryIndex,g=!1;if(f&&(this.getMatrixAt(p,$n),this.getBoundingSphereAt(b,nr).applyMatrix4($n),g=!x.intersectsSphere(nr,n)),!g){let _=u[b];c[m]=_.start*o,h[m]=_.count,v[m]=p,m++}}d.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,n,s,r,a){this.onBeforeRender(e,null,s,r,a)}},Us=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jl=new I,Ql=new I,Op=new Re,Ja=new Ds,Ol=new rn,Au=new I,Bp=new I,fr=class extends Dt{constructor(e=new ht,t=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Jl.fromBufferAttribute(t,s-1),Ql.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Jl.distanceTo(Ql);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,e.ray.intersectsSphere(Ol)===!1)return;Op.copy(s).invert(),Ja.copy(e.ray).applyMatrix4(Op);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let x=d,m=v-1;x<m;x+=c){let p=h.getX(x),y=h.getX(x+1),b=Bl(this,e,Ja,l,p,y,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(v-1),m=h.getX(d),p=Bl(this,e,Ja,l,x,m,v-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let x=d,m=v-1;x<m;x+=c){let p=Bl(this,e,Ja,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Bl(this,e,Ja,l,v-1,d,v-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Jl.fromBufferAttribute(o,s),Ql.fromBufferAttribute(o,r),t.distanceSqToSegment(Jl,Ql,Au,Bp)>n)return;Au.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Au);if(!(c<e.near||c>e.far))return{distance:c,point:Bp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Hp=new I,Vp=new I,dr=class extends fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hp.fromBufferAttribute(t,s),Vp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hp.distanceTo(Vp);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},po=class extends fr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},da=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gp=new Re,Uu=new Ds,Hl=new rn,Vl=new I,mo=class extends Dt{constructor(e=new ht,t=new da){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(s),Hl.radius+=r,e.ray.intersectsSphere(Hl)===!1)return;Gp.copy(s).invert(),Uu.copy(e.ray).applyMatrix4(Gp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,x=d;v<x;v++){let m=c.getX(v);Vl.fromBufferAttribute(u,m),Wp(Vl,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=f,x=d;v<x;v++)Vl.fromBufferAttribute(u,v),Wp(Vl,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wp(i,e,t,n,s,r,a){let o=Uu.distanceSqToPoint(i);if(o<t){let l=new I;Uu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var pa=class extends cn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends cn{constructor(e,t,n=Ii,s,r,a,o=Gt,l=Gt,c,h=sa,u=1){if(h!==sa&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},go=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var pr=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ai=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],v=0,x=[],m=n/2,p=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function y(){let g=new I,_=new I,M=0,E=(t-e)/n;for(let R=0;R<=r;R++){let S=[],w=R/r,C=w*(t-e)+e;for(let P=0;P<=s;P++){let U=P/s,F=U*l+o,L=Math.sin(F),N=Math.cos(F);_.x=C*L,_.y=-w*n+m,_.z=C*N,u.push(_.x,_.y,_.z),g.set(L,E,N).normalize(),f.push(g.x,g.y,g.z),d.push(U,1-w),S.push(v++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let w=x[S][R],C=x[S+1][R],P=x[S+1][R+1],U=x[S][R+1];(e>0||S!==0)&&(h.push(w,C,U),M+=3),(t>0||S!==r-1)&&(h.push(C,P,U),M+=3)}c.addGroup(p,M,0),p+=M}function b(g){let _=v,M=new be,E=new I,R=0,S=g===!0?e:t,w=g===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),v++;let C=v;for(let P=0;P<=s;P++){let F=P/s*l+o,L=Math.cos(F),N=Math.sin(F);E.x=S*N,E.y=m*w,E.z=S*L,u.push(E.x,E.y,E.z),f.push(0,w,0),M.x=L*.5+.5,M.y=N*.5*w+.5,d.push(M.x,M.y),v++}for(let P=0;P<s;P++){let U=_+P,F=C+P;g===!0?h.push(F,F+1,U):h.push(F+1,F,U),R+=3}c.addGroup(p,R,g===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vo=class i extends ai{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yn=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],v=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-a;for(let b=0;b<c;b++){let g=b*u-r;v.push(g,-y,0),x.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let b=y+c*p,g=y+c*(p+1),_=y+1+c*(p+1),M=y+1+c*p;d.push(b,g,M),d.push(g,_,M)}this.setIndex(d),this.setAttribute("position",new et(v,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xo=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],v=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],b=p/n,g=0;p===0&&a===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){let M=_/t;u.x=-e*Math.cos(s+M*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+M*r)*Math.sin(a+b*o),v.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(M+g,1-b),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let b=h[p][y+1],g=h[p][y],_=h[p+1][y],M=h[p+1][y+1];(p!==0||a>0)&&d.push(b,g,M),(p!==n-1||l<Math.PI)&&d.push(g,_,M)}this.setIndex(d),this.setAttribute("position",new et(v,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _o=class i extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let v=0;v<=s;v++){let x=v/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let v=1;v<=s;v++){let x=(s+1)*d+v-1,m=(s+1)*(d-1)+v-1,p=(s+1)*(d-1)+v,y=(s+1)*d+v;a.push(x,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mn=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kn=class extends mn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yo=class extends En{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},ma=class extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ec=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tc=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ov(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function $p(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function k0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ps=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends ps{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Du:r=e,o=2*t-n;break;case Lu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Du:a=e,l=2*n-t;break;case Lu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(s-t),x=v*v,m=x*v,p=-f*m+2*f*x-f*v,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*v+1,b=(-1-d)*m+(1.5+d)*x+.5*v,g=d*m-d*x;for(let _=0;_!==o;++_)r[_]=p*a[h+_]+y*a[c+_]+b*a[l+_]+g*a[u+_];return r}},ic=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},sc=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gl(t,this.TimeBufferType),this.values=Gl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gl(e.times,Array),values:Gl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Fv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let v=0;v!==n;++v){let x=t[u+v];if(x!==t[f+v]||x!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=lr;var ms=class extends Zn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=or;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="color";var Hi=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Hi.prototype.ValueTypeName="number";var rc=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vi=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Zn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=or;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Gi.prototype.ValueTypeName="vector";var Mo=class{constructor(e="",t=-1,n=[],s=b0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Hv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Ov(l);l=$p(l,1,h),c=$p(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Hi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,v,x){if(d.length!==0){let m=[],p=[];k0(d,m,p,v),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},v;for(v=0;v<f.length;v++)if(f[v].morphTargets)for(let x=0;x<f[v].morphTargets.length;x++)d[f[v].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let y=0;y!==f[v].morphTargets.length;++y){let b=f[v];m.push(b.time),p.push(b.morphTarget===x?1:0)}s.push(new Hi(".morphTargetInfluence["+x+"]",m,p))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(Gi,d+".position",f,"pos",s),n(Vi,d+".quaternion",f,"rot",s),n(Gi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Bv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return bo;case"quaternion":return Vi;case"bool":case"boolean":return ms;case"string":return gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Hv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Bv(i.type);if(i.times===void 0){let t=[],n=[];k0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ac=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},N0=new ac,Wi=class{constructor(e){this.manager=e!==void 0?e:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},Fu=class extends Error{constructor(e,t){super(e),this.response=t}},ga=class extends Wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:s});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=cs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,v=d!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:b,value:g})=>{if(b)p.close();else{x+=g.byteLength;let _=new ProgressEvent("progress",{lengthComputable:v,loaded:x,total:d});for(let M=0,E=h.length;M<E;M++){let R=h[M];R.onProgress&&R.onProgress(_)}p.enqueue(g),y()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Fu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(v=>d.decode(v))}}}).then(c=>{Bi.add(`file:${e}`,c);let h=cs[e];delete cs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=cs[e];if(h===void 0)throw this.manager.itemError(e),c;delete cs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ea=new WeakMap,oc=class extends Wi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ea.get(a);u===void 0&&(u=[],ea.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ra("img");function l(){h(),t&&t(this);let u=ea.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ea.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Bi.remove(`image:${e}`);let f=ea.get(this)||[];for(let d=0;d<f.length;d++){let v=f[d];v.onError&&v.onError(u)}ea.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var So=class extends Wi{constructor(e){super(e)}load(e,t,n,s){let r=new cn,a=new oc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},mr=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wo=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ru=new Re,Xp=new I,qp=new I,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xp),qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qp),t.updateMatrixWorld(),Ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ou=class extends Eo{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=cr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},To=class extends mr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yp=new Re,Qa=new I,Cu=new I,Bu=class extends Eo{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qa),Cu.copy(n.position),Cu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cu),n.updateMatrixWorld(),s.makeTranslation(-Qa.x,-Qa.y,-Qa.z),Yp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yp,n.coordinateSystem,n.reversedDepth)}},gr=class extends mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zi=class extends co{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hu=class extends Eo{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$i=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Hu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},vr=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var zu=new WeakMap,Ao=class extends Wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(zu.has(a)===!0)s&&s(zu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),zu.set(l,c),Bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Bi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var lc=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var cf="\\[\\]\\.:\\/",Vv=new RegExp("["+cf+"]","g"),hf="[^"+cf+"]",Gv="[^"+cf.replace("\\.","")+"]",Wv=/((?:WC+[\/:])*)/.source.replace("WC",hf),$v=/(WCOD+)?/.source.replace("WCOD",Gv),Xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hf),qv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hf),Yv=new RegExp("^"+Wv+$v+Xv+qv+"$"),Kv=["material","materials","bones","map"],Vu=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vv,"")}static parseTrackName(e){let t=Yv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Vu;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i2=new Float32Array(1);var Kp=new Re,Ro=class{constructor(e,t,n=0,s=1/0){this.ray=new Ds(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kp),this}intersectObject(e,t=!0,n=[]){return Gu(e,this,n,t),n.sort(Zp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Gu(e[s],this,n,t);return n.sort(Zp),n}};function Zp(i,e){return i.distance-e.distance}function Gu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Gu(r[a],e,t,!0)}}function uf(i,e,t,n){let s=Zv(n);switch(t){case Qu:return i*e;case ya:return i*e/s.components*s.byteLength;case Po:return i*e/s.components*s.byteLength;case tf:return i*e*2/s.components*s.byteLength;case Tc:return i*e*2/s.components*s.byteLength;case ef:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case Ac:return i*e*4/s.components*s.byteLength;case Do:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Ic:return Math.max(i,16)*Math.max(e,8)/4;case Rc:case zc:return Math.max(i,8)*Math.max(e,8)/2;case Pc:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kc:case Zc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case eh:case th:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zv(i){switch(i){case oi:case Ku:return{byteLength:1,components:1};case _a:case Zu:case Kt:return{byteLength:2,components:1};case wc:case Ec:return{byteLength:2,components:4};case Ii:case Sc:case wn:return{byteLength:4,components:1};case ju:case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function am(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jv(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){let v=u[f],x=u[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ox=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ux=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ix=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$x=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,l1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,M1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,R1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,N1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,U1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,F1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,B1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,q1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,j1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,r_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,a_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,o_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,u_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,d_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,v_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,__=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,y_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,S_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,A_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,z_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,I_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Qv,alphahash_pars_fragment:ex,alphamap_fragment:tx,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:sx,aomap_fragment:rx,aomap_pars_fragment:ax,batching_pars_vertex:ox,batching_vertex:lx,begin_vertex:cx,beginnormal_vertex:hx,bsdfs:ux,iridescence_fragment:fx,bumpmap_pars_fragment:dx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:vx,color_fragment:xx,color_pars_fragment:_x,color_pars_vertex:yx,color_vertex:bx,common:Mx,cube_uv_reflection_fragment:Sx,defaultnormal_vertex:wx,displacementmap_pars_vertex:Ex,displacementmap_vertex:Tx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Rx,colorspace_fragment:Cx,colorspace_pars_fragment:zx,envmap_fragment:Ix,envmap_common_pars_fragment:Px,envmap_pars_fragment:Dx,envmap_pars_vertex:Lx,envmap_physical_pars_fragment:$x,envmap_vertex:kx,fog_vertex:Nx,fog_pars_vertex:Ux,fog_fragment:Fx,fog_pars_fragment:Ox,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:Hx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Gx,lights_pars_begin:Wx,lights_toon_fragment:Xx,lights_toon_pars_fragment:qx,lights_phong_fragment:Yx,lights_phong_pars_fragment:Kx,lights_physical_fragment:Zx,lights_physical_pars_fragment:jx,lights_fragment_begin:Jx,lights_fragment_maps:Qx,lights_fragment_end:e1,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:n1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:s1,map_fragment:r1,map_pars_fragment:a1,map_particle_fragment:o1,map_particle_pars_fragment:l1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:h1,morphinstance_vertex:u1,morphcolor_vertex:f1,morphnormal_vertex:d1,morphtarget_pars_vertex:p1,morphtarget_vertex:m1,normal_fragment_begin:g1,normal_fragment_maps:v1,normal_pars_fragment:x1,normal_pars_vertex:_1,normal_vertex:y1,normalmap_pars_fragment:b1,clearcoat_normal_fragment_begin:M1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:w1,iridescence_pars_fragment:E1,opaque_fragment:T1,packing:A1,premultiplied_alpha_fragment:R1,project_vertex:C1,dithering_fragment:z1,dithering_pars_fragment:I1,roughnessmap_fragment:P1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:k1,shadowmap_vertex:N1,shadowmask_pars_fragment:U1,skinbase_vertex:F1,skinning_pars_vertex:O1,skinning_vertex:B1,skinnormal_vertex:H1,specularmap_fragment:V1,specularmap_pars_fragment:G1,tonemapping_fragment:W1,tonemapping_pars_fragment:$1,transmission_fragment:X1,transmission_pars_fragment:q1,uv_pars_fragment:Y1,uv_pars_vertex:K1,uv_vertex:Z1,worldpos_vertex:j1,background_vert:J1,background_frag:Q1,backgroundCube_vert:e_,backgroundCube_frag:t_,cube_vert:n_,cube_frag:i_,depth_vert:s_,depth_frag:r_,distanceRGBA_vert:a_,distanceRGBA_frag:o_,equirect_vert:l_,equirect_frag:c_,linedashed_vert:h_,linedashed_frag:u_,meshbasic_vert:f_,meshbasic_frag:d_,meshlambert_vert:p_,meshlambert_frag:m_,meshmatcap_vert:g_,meshmatcap_frag:v_,meshnormal_vert:x_,meshnormal_frag:__,meshphong_vert:y_,meshphong_frag:b_,meshphysical_vert:M_,meshphysical_frag:S_,meshtoon_vert:w_,meshtoon_frag:E_,points_vert:T_,points_frag:A_,shadow_vert:R_,shadow_frag:C_,sprite_vert:z_,sprite_frag:I_},fe={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},qi={basic:{uniforms:Tn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Tn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new le(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Tn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Tn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Tn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new le(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Tn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Tn([fe.points,fe.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Tn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Tn([fe.common,fe.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Tn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Tn([fe.sprite,fe.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Tn([fe.common,fe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Tn([fe.lights,fe.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};qi.physical={uniforms:Tn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var nh={r:0,b:0,g:0},Sr=new Xn,P_=new Re;function D_(i,e,t,n,s,r,a){let o=new le(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function v(b){let g=b.isScene===!0?b.background:null;return g&&g.isTexture&&(g=(b.backgroundBlurriness>0?t:e).get(g)),g}function x(b){let g=!1,_=v(b);_===null?p(o,l):_&&_.isColor&&(p(_,1),g=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,g){let _=v(g);_&&(_.isCubeTexture||_.mapping===Io)?(h===void 0&&(h=new xe(new Ls(1,1,1),new ot({name:"BackgroundCubeMaterial",uniforms:Mr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Sr.copy(g.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(P_.makeRotationFromEuler(Sr)),h.material.toneMapped=nt.getTransfer(_.colorSpace)!==xt,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new xe(new Yn(2,2),new ot({name:"BackgroundMaterial",uniforms:Mr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=nt.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,g){b.getRGB(nh,lf(i)),n.buffers.color.setClear(nh.r,nh.g,nh.b,g,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,g=1){o.set(b),l=g,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:x,addToRenderList:m,dispose:y}}function L_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(w,C,P,U,F){let L=!1,N=u(U,P,C);r!==N&&(r=N,c(r.object)),L=d(w,U,P,F),L&&v(w,U,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,g(w,C,P,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,C,P){let U=P.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let L=F[C.id];L===void 0&&(L={},F[C.id]=L);let N=L[U];return N===void 0&&(N=f(l()),L[U]=N),N}function f(w){let C=[],P=[],U=[];for(let F=0;F<t;F++)C[F]=0,P[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:U,object:w,attributes:{},index:null}}function d(w,C,P,U){let F=r.attributes,L=C.attributes,N=0,Y=P.getAttributes();for(let V in Y)if(Y[V].location>=0){let re=F[V],ge=L[V];if(ge===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor)),re===void 0||re.attribute!==ge||ge&&re.data!==ge.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function v(w,C,P,U){let F={},L=C.attributes,N=0,Y=P.getAttributes();for(let V in Y)if(Y[V].location>=0){let re=L[V];re===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(re=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(re=w.instanceColor));let ge={};ge.attribute=re,re&&re.data&&(ge.data=re.data),F[V]=ge,N++}r.attributes=F,r.attributesNum=N,r.index=U}function x(){let w=r.newAttributes;for(let C=0,P=w.length;C<P;C++)w[C]=0}function m(w){p(w,0)}function p(w,C){let P=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;P[w]=1,U[w]===0&&(i.enableVertexAttribArray(w),U[w]=1),F[w]!==C&&(i.vertexAttribDivisor(w,C),F[w]=C)}function y(){let w=r.newAttributes,C=r.enabledAttributes;for(let P=0,U=C.length;P<U;P++)C[P]!==w[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function b(w,C,P,U,F,L,N){N===!0?i.vertexAttribIPointer(w,C,P,F,L):i.vertexAttribPointer(w,C,P,U,F,L)}function g(w,C,P,U){x();let F=U.attributes,L=P.getAttributes(),N=C.defaultAttributeValues;for(let Y in L){let V=L[Y];if(V.location>=0){let J=F[Y];if(J===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),J!==void 0){let re=J.normalized,ge=J.itemSize,Ee=e.get(J);if(Ee===void 0)continue;let de=Ee.buffer,Oe=Ee.type,Fe=Ee.bytesPerElement,$=Oe===i.INT||Oe===i.UNSIGNED_INT||J.gpuType===Sc;if(J.isInterleavedBufferAttribute){let Z=J.data,ee=Z.stride,pe=J.offset;if(Z.isInstancedInterleavedBuffer){for(let he=0;he<V.locationSize;he++)p(V.location+he,Z.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let he=0;he<V.locationSize;he++)m(V.location+he);i.bindBuffer(i.ARRAY_BUFFER,de);for(let he=0;he<V.locationSize;he++)b(V.location+he,ge/V.locationSize,Oe,re,ee*Fe,(pe+ge/V.locationSize*he)*Fe,$)}else{if(J.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)p(V.location+Z,J.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z);i.bindBuffer(i.ARRAY_BUFFER,de);for(let Z=0;Z<V.locationSize;Z++)b(V.location+Z,ge/V.locationSize,Oe,re,ge*Fe,ge/V.locationSize*Z*Fe,$)}}else if(N!==void 0){let re=N[Y];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(V.location,re);break;case 3:i.vertexAttrib3fv(V.location,re);break;case 4:i.vertexAttrib4fv(V.location,re);break;default:i.vertexAttrib1fv(V.location,re)}}}}y()}function _(){R();for(let w in n){let C=n[w];for(let P in C){let U=C[P];for(let F in U)h(U[F].object),delete U[F];delete C[P]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let C=n[w.id];for(let P in C){let U=C[P];for(let F in U)h(U[F].object),delete U[F];delete C[P]}delete n[w.id]}function E(w){for(let C in n){let P=n[C];if(P[w.id]===void 0)continue;let U=P[w.id];for(let F in U)h(U[F].object),delete U[F];delete P[w.id]}}function R(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function k_(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let v=0;v<u;v++)d+=h[v];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)a(c[v],h[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let v=0;for(let x=0;x<u;x++)v+=h[x]*f[x];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function N_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==xn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==oi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==wn&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=v>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:g,vertexTextures:_,maxSamples:M}}function U_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,b=y*4,g=p.clippingState||null;l.value=g,g=h(v,f,b,d);for(let _=0;_!==b;++_)g[_]=t[_];p.clippingState=g,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,v){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,v!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,g=d;b!==x;++b,g+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,g),m[g+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function F_(i){let e=new WeakMap;function t(a,o){return o===yc?a.mapping=_r:o===bc&&(a.mapping=yr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yc||o===bc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Zl(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Sa=4,U0=[.125,.215,.35,.446,.526,.582],Tr=20,ff=new zi,F0=new le,df=null,pf=0,mf=0,gf=!1,Er=(1+Math.sqrt(5))/2,Ma=1/Er,O0=[new I(-Er,Ma,0),new I(Er,Ma,0),new I(-Ma,0,Er),new I(Ma,0,Er),new I(0,Er,-Ma),new I(0,Er,Ma),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],O_=new I,Ea=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=O_}=r;df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(df,pf,mf),this._renderer.xr.enabled=gf,e.scissorTest=!1,ih(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Kt,format:xn,colorSpace:_n,depthBuffer:!1},s=B0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=B0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B_(r)),this._blurMaterial=H_(r,e,t)}return s}_compileMaterial(e){let t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,ff)}_sceneToCubeUV(e,t,n,s,r){let l=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(F0),u.toneMapping=xs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ot({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new xe(new Ls,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(F0),p=!0);for(let b=0;b<6;b++){let g=b%3;g===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):g===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let _=this._cubeSize;ih(s,g*_,b>2?_:0,_,_),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===_r||e.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=H0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ih(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ff)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=O0[(s-r-1)%O0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Tr-1),x=r/v,m=isFinite(r)?1+Math.floor(h*x):Tr;m>Tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Tr}`);let p=[],y=0;for(let E=0;E<Tr;++E){let R=E/x,S=Math.exp(-R*R/2);p.push(S),E===0?y+=S:E<m&&(y+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=v,f.mipInt.value=b-n;let g=this._sizeLods[s],_=3*g*(s>b-Sa?s-b+Sa:0),M=4*(this._cubeSize-g);ih(t,_,M,3*g,2*g),l.setRenderTarget(t),l.render(u,ff)}};function B_(i){let e=[],t=[],n=[],s=i,r=i-Sa+1+U0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Sa?l=U0[a-i+Sa-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,x=3,m=2,p=1,y=new Float32Array(x*v*d),b=new Float32Array(m*v*d),g=new Float32Array(p*v*d);for(let M=0;M<d;M++){let E=M%3*2/3-1,R=M>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(S,x*v*M),b.set(f,m*v*M);let w=[M,M,M,M,M,M];g.set(w,p*v*M)}let _=new ht;_.setAttribute("position",new _t(y,x)),_.setAttribute("uv",new _t(b,m)),_.setAttribute("faceIndex",new _t(g,p)),e.push(_),s>Sa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function B0(i,e,t){let n=new ft(i,e,t);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ih(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function H_(i,e,t){let n=new Float32Array(Tr),s=new I(0,1,0);return new ot({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function H0(){return new ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function V0(){return new ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Tf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function V_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===yc||l===bc,h=l===_r||l===yr;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ea(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ea(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function G_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&aa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function W_(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,v=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let b=0,g=y.length;b<g;b+=3){let _=y[b+0],M=y[b+1],E=y[b+2];f.push(_,M,M,E,E,_)}}else if(v!==void 0){let y=v.array;x=v.version;for(let b=0,g=y.length/3-1;b<g;b+=3){let _=b+0,M=b+1,E=b+2;f.push(_,M,M,E,E,_)}}else return;let m=new(of(f)?lo:oo)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function $_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,f*a,v),t.update(d,n,v))}function h(f,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,v);let m=0;for(let p=0;p<v;p++)m+=d[p];t.update(m,n,1)}function u(f,d,v,x){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,v);let p=0;for(let y=0;y<v;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function X_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function q_(i,e,t){let n=new WeakMap,s=new Ke;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),v===!0&&(b=2),x===!0&&(b=3);let g=o.attributes.position.count*b,_=1;g>e.maxTextureSize&&(_=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let M=new Float32Array(g*_*4*u),E=new la(M,g,_,u);E.type=wn,E.needsUpdate=!0;let R=b*4;for(let w=0;w<u;w++){let C=m[w],P=p[w],U=y[w],F=g*_*4*w;for(let L=0;L<C.count;L++){let N=L*R;d===!0&&(s.fromBufferAttribute(C,L),M[F+N+0]=s.x,M[F+N+1]=s.y,M[F+N+2]=s.z,M[F+N+3]=0),v===!0&&(s.fromBufferAttribute(P,L),M[F+N+4]=s.x,M[F+N+5]=s.y,M[F+N+6]=s.z,M[F+N+7]=0),x===!0&&(s.fromBufferAttribute(U,L),M[F+N+8]=s.x,M[F+N+9]=s.y,M[F+N+10]=s.z,M[F+N+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new be(g,_)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Y_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var om=new cn,G0=new ds(1,1),lm=new la,cm=new ro,hm=new ho,W0=[],$0=[],X0=new Float32Array(16),q0=new Float32Array(9),Y0=new Float32Array(4);function Ta(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=W0[s];if(r===void 0&&(r=new Float32Array(s),W0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ah(i,e){let t=$0[e];t===void 0&&(t=new Int32Array(e),$0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function Q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Y0.set(n),i.uniformMatrix2fv(this.addr,!1,Y0),un(t,n)}}function ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;q0.set(n),i.uniformMatrix3fv(this.addr,!1,q0),un(t,n)}}function ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;X0.set(n),i.uniformMatrix4fv(this.addr,!1,X0),un(t,n)}}function ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function ay(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(G0.compareFunction=sf,r=G0):r=om,t.setTexture2D(e||r,s)}function uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cm,s)}function fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||hm,s)}function dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lm,s)}function py(i){switch(i){case 5126:return K_;case 35664:return Z_;case 35665:return j_;case 35666:return J_;case 35674:return Q_;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return dy}}function my(i,e){i.uniform1fv(this.addr,e)}function gy(i,e){let t=Ta(e,this.size,2);i.uniform2fv(this.addr,t)}function vy(i,e){let t=Ta(e,this.size,3);i.uniform3fv(this.addr,t)}function xy(i,e){let t=Ta(e,this.size,4);i.uniform4fv(this.addr,t)}function _y(i,e){let t=Ta(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yy(i,e){let t=Ta(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function by(i,e){let t=Ta(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function My(i,e){i.uniform1iv(this.addr,e)}function Sy(i,e){i.uniform2iv(this.addr,e)}function wy(i,e){i.uniform3iv(this.addr,e)}function Ey(i,e){i.uniform4iv(this.addr,e)}function Ty(i,e){i.uniform1uiv(this.addr,e)}function Ay(i,e){i.uniform2uiv(this.addr,e)}function Ry(i,e){i.uniform3uiv(this.addr,e)}function Cy(i,e){i.uniform4uiv(this.addr,e)}function zy(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||om,r[a])}function Iy(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cm,r[a])}function Py(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||hm,r[a])}function Dy(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lm,r[a])}function Ly(i){switch(i){case 5126:return my;case 35664:return gy;case 35665:return vy;case 35666:return xy;case 35674:return _y;case 35675:return yy;case 35676:return by;case 5124:case 35670:return My;case 35667:case 35671:return Sy;case 35668:case 35672:return wy;case 35669:case 35673:return Ey;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Dy}}var xf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=py(t.type)}},_f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ly(t.type)}},yf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vf=/(\w+)(\])?(\[|\.)?/g;function K0(i,e){i.seq.push(e),i.map[e.id]=e}function ky(i,e,t){let n=i.name,s=n.length;for(vf.lastIndex=0;;){let r=vf.exec(n),a=vf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){K0(t,c===void 0?new xf(o,i,e):new _f(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new yf(o),K0(t,u)),t=u}}}var wa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ky(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Z0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ny=37297,Uy=0;function Fy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var j0=new Je;function Oy(i){nt._getMatrix(j0,nt.workingColorSpace,i);let e=`mat3( ${j0.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case no:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function J0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Fy(i.getShaderSource(e),o)}else return r}function By(i,e){let t=Oy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hy(i,e){let t;switch(e){case p0:t="Linear";break;case m0:t="Reinhard";break;case g0:t="Cineon";break;case v0:t="ACESFilmic";break;case _0:t="AgX";break;case _c:t="Neutral";break;case x0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sh=new I;function Vy(){nt.getLuminanceCoefficients(sh);let i=sh.x.toFixed(4),e=sh.y.toFixed(4),t=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function Wy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $y(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ho(i){return i!==""}function Q0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function em(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(i){return i.replace(Xy,Yy)}var qy=new Map;function Yy(i,e){let t=Qe[e];if(t===void 0){let n=qy.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bf(t)}var Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tm(i){return i.replace(Ky,Zy)}function Zy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$u?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Jy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case yr:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yr:e="ENVMAP_MODE_REFRACTION";break}return e}function eb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xc:e="ENVMAP_BLENDING_MULTIPLY";break;case f0:e="ENVMAP_BLENDING_MIX";break;case d0:e="ENVMAP_BLENDING_ADD";break}return e}function tb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=jy(t),c=Jy(t),h=Qy(t),u=eb(t),f=tb(t),d=Gy(t),v=Wy(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ho).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ho).join(`
`),p.length>0&&(p+=`
`)):(m=[nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),p=[nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xs?"#define TONE_MAPPING":"",t.toneMapping!==xs?Qe.tonemapping_pars_fragment:"",t.toneMapping!==xs?Hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,By("linearToOutputTexel",t.outputColorSpace),Vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),a=bf(a),a=Q0(a,t),a=em(a,t),o=bf(o),o=Q0(o,t),o=em(o,t),a=tm(a),o=tm(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Bo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+m+a,g=y+p+o,_=Z0(s,s.VERTEX_SHADER,b),M=Z0(s,s.FRAGMENT_SHADER,g);s.attachShader(x,_),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(M)||"",L=P.trim(),N=U.trim(),Y=F.trim(),V=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,M);else{let re=J0(s,_,"vertex"),ge=J0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+re+`
`+ge)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||Y==="")&&(J=!1);J&&(C.diagnostics={runnable:V,programLog:L,vertexShader:{log:N,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(_),s.deleteShader(M),R=new wa(s,x),S=$y(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Ny)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=M,this}var ib=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sf(e),t.set(e,n)),n}},Sf=class{constructor(e){this.id=ib++,this.code=e,this.usedTimes=0}};function sb(i,e,t,n,s,r,a){let o=new ca,l=new Mf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,C,P,U){let F=P.fog,L=U.geometry,N=S.isMeshStandardMaterial?P.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||N),V=Y&&Y.mapping===Io?Y.image.height:null,J=v[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let re=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ge=re!==void 0?re.length:0,Ee=0;L.morphAttributes.position!==void 0&&(Ee=1),L.morphAttributes.normal!==void 0&&(Ee=2),L.morphAttributes.color!==void 0&&(Ee=3);let de,Oe,Fe,$;if(J){let gt=qi[J];de=gt.vertexShader,Oe=gt.fragmentShader}else de=S.vertexShader,Oe=S.fragmentShader,l.update(S),Fe=l.getVertexShaderID(S),$=l.getFragmentShaderID(S);let Z=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),pe=U.isInstancedMesh===!0,he=U.isBatchedMesh===!0,$e=!!S.map,It=!!S.matcap,D=!!Y,ct=!!S.aoMap,Ve=!!S.lightMap,De=!!S.bumpMap,Me=!!S.normalMap,Et=!!S.displacementMap,Se=!!S.emissiveMap,Ye=!!S.metalnessMap,qt=!!S.roughnessMap,kt=S.anisotropy>0,z=S.clearcoat>0,T=S.dispersion>0,H=S.iridescence>0,K=S.sheen>0,Q=S.transmission>0,q=kt&&!!S.anisotropyMap,Te=z&&!!S.clearcoatMap,ae=z&&!!S.clearcoatNormalMap,ye=z&&!!S.clearcoatRoughnessMap,ze=H&&!!S.iridescenceMap,ie=H&&!!S.iridescenceThicknessMap,me=K&&!!S.sheenColorMap,ke=K&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,ue=!!S.specularColorMap,Be=!!S.specularIntensityMap,k=Q&&!!S.transmissionMap,te=Q&&!!S.thicknessMap,oe=!!S.gradientMap,we=!!S.alphaMap,ne=S.alphaTest>0,j=!!S.alphaHash,Ce=!!S.extensions,je=xs;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(je=i.toneMapping);let Pt={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:de,fragmentShader:Oe,defines:S.defines,customVertexShaderID:Fe,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:he,batchingColor:he&&U._colorsTexture!==null,instancing:pe,instancingColor:pe&&U.instanceColor!==null,instancingMorph:pe&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:_n,alphaToCoverage:!!S.alphaToCoverage,map:$e,matcap:It,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:V,aoMap:ct,lightMap:Ve,bumpMap:De,normalMap:Me,displacementMap:f&&Et,emissiveMap:Se,normalMapObjectSpace:Me&&S.normalMapType===w0,normalMapTangentSpace:Me&&S.normalMapType===Fo,metalnessMap:Ye,roughnessMap:qt,anisotropy:kt,anisotropyMap:q,clearcoat:z,clearcoatMap:Te,clearcoatNormalMap:ae,clearcoatRoughnessMap:ye,dispersion:T,iridescence:H,iridescenceMap:ze,iridescenceThicknessMap:ie,sheen:K,sheenColorMap:me,sheenRoughnessMap:ke,specularMap:Ie,specularColorMap:ue,specularIntensityMap:Be,transmission:Q,transmissionMap:k,thicknessMap:te,gradientMap:oe,opaque:S.transparent===!1&&S.blending===rr&&S.alphaToCoverage===!1,alphaMap:we,alphaTest:ne,alphaHash:j,combine:S.combine,mapUv:$e&&x(S.map.channel),aoMapUv:ct&&x(S.aoMap.channel),lightMapUv:Ve&&x(S.lightMap.channel),bumpMapUv:De&&x(S.bumpMap.channel),normalMapUv:Me&&x(S.normalMap.channel),displacementMapUv:Et&&x(S.displacementMap.channel),emissiveMapUv:Se&&x(S.emissiveMap.channel),metalnessMapUv:Ye&&x(S.metalnessMap.channel),roughnessMapUv:qt&&x(S.roughnessMap.channel),anisotropyMapUv:q&&x(S.anisotropyMap.channel),clearcoatMapUv:Te&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(S.sheenRoughnessMap.channel),specularMapUv:Ie&&x(S.specularMap.channel),specularColorMapUv:ue&&x(S.specularColorMap.channel),specularIntensityMapUv:Be&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:te&&x(S.thicknessMap.channel),alphaMapUv:we&&x(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Me||kt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&($e||we),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:U.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ee,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:$e&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===xt,decodeVideoTextureEmissive:Se&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Bt,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ce&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&S.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)w.push(C),w.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(w,S),b(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function b(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function g(S){let w=v[S.type],C;if(w){let P=qi[w];C=Ln.clone(P.uniforms)}else C=S.uniforms;return C}function _(S,w){let C;for(let P=0,U=h.length;P<U;P++){let F=h[P];if(F.cacheKey===w){C=F,++C.usedTimes;break}}return C===void 0&&(C=new nb(i,w,S,r),h.push(C)),C}function M(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:_,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:R}}function rb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ab(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function im(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,v,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,f,d,v,x,m){let p=a(u,f,d,v,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,v,x,m){let p=a(u,f,d,v,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||ab),n.length>1&&n.sort(f||im),s.length>1&&s.sort(f||im)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function ob(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sm,i.set(n,[a])):s>=r.length?(a=new sm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new le};break;case"SpotLight":t={position:new I,direction:new I,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function cb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hb=0;function ub(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fb(i){let e=new lb,t=cb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Re,a=new Re;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,v=0,x=0,m=0,p=0,y=0,b=0,g=0,_=0,M=0,E=0;c.sort(ub);for(let S=0,w=c.length;S<w;S++){let C=c[S],P=C.color,U=C.intensity,F=C.distance,L=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*U,u+=P.g*U,f+=P.b*U;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],U);E++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,V=t.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=N,d++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(P).multiplyScalar(U),N.distance=F,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[x]=N;let Y=C.shadow;if(C.map&&(n.spotLightMap[_]=C.map,_++,Y.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[x]=Y.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=L,g++}x++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(P).multiplyScalar(U),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let Y=C.shadow,V=t.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,n.pointShadow[v]=V,n.pointShadowMap[v]=L,n.pointShadowMatrix[v]=C.shadow.matrix,b++}n.point[v]=N,v++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(U),N.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==v||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==g||R.numSpotMaps!==_||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=g+_-M,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,R.directionalLength=d,R.pointLength=v,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=g,R.numSpotMaps=_,R.numLightProbes=E,n.version=hb++)}function l(c,h){let u=0,f=0,d=0,v=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let b=c[p];if(b.isDirectionalLight){let g=n.directional[u];g.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),u++}else if(b.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let g=n.rectArea[v];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),g.halfWidth.set(b.width*.5,0,0),g.halfHeight.set(0,b.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let g=n.point[f];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let g=n.hemi[x];g.direction.setFromMatrixPosition(b.matrixWorld),g.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function rm(i){let e=new fb(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function db(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rm(i),e.set(s,[o])):r>=a.length?(o=new rm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gb(i,e,t){let n=new Ns,s=new be,r=new be,a=new Ke,o=new ec({depthPacking:S0}),l=new tc,c={},h=t.maxTextureSize,u={[si]:yn,[yn]:si,[Bt]:Bt},f=new ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:pb,fragmentShader:mb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new ht;v.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let p=this.type;this.render=function(M,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(gn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=p!==Xi&&this.type===Xi,F=p===Xi&&this.type!==Xi;for(let L=0,N=M.length;L<N;L++){let Y=M[L],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();if(s.multiply(J),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,V.mapSize.y=r.y)),V.map===null||U===!0||F===!0){let ge=this.type!==Xi?{minFilter:Gt,magFilter:Gt}:{};V.map!==null&&V.map.dispose(),V.map=new ft(s.x,s.y,ge),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let re=V.getViewportCount();for(let ge=0;ge<re;ge++){let Ee=V.getViewport(ge);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),P.viewport(a),V.updateMatrices(Y,ge),n=V.getFrustum(),g(E,R,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===Xi&&y(V,R),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,w,C)};function y(M,E){let R=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ft(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,R,d,x,null)}function b(M,E,R,S){let w=null,C=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)w=C;else if(w=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=w.uuid,U=E.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let L=F[U];L===void 0&&(L=w.clone(),F[U]=L,E.addEventListener("dispose",_)),w=L}if(w.visible=E.visible,w.wireframe=E.wireframe,S===Xi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=i.properties.get(w);P.light=R}return w}function g(M,E,R,S,w){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Xi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let U=e.update(M),F=M.material;if(Array.isArray(F)){let L=U.groups;for(let N=0,Y=L.length;N<Y;N++){let V=L[N],J=F[V.materialIndex];if(J&&J.visible){let re=b(M,J,S,w);M.onBeforeShadow(i,M,E,R,U,re,V),i.renderBufferDirect(R,null,U,re,M,V),M.onAfterShadow(i,M,E,R,U,re,V)}}}else if(F.visible){let L=b(M,F,S,w);M.onBeforeShadow(i,M,E,R,U,L,null),i.renderBufferDirect(R,null,U,L,M,null),M.onAfterShadow(i,M,E,R,U,L,null)}}let P=M.children;for(let U=0,F=P.length;U<F;U++)g(P[U],E,R,S,w)}function _(M){M.target.removeEventListener("dispose",_);for(let R in c){let S=c[R],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var vb={[uc]:fc,[dc]:gc,[pc]:vc,[ar]:mc,[fc]:uc,[gc]:dc,[vc]:pc,[mc]:ar};function xb(i,e){function t(){let k=!1,te=new Ke,oe=null,we=new Ke(0,0,0,0);return{setMask:function(ne){oe!==ne&&!k&&(i.colorMask(ne,ne,ne,ne),oe=ne)},setLocked:function(ne){k=ne},setClear:function(ne,j,Ce,je,Pt){Pt===!0&&(ne*=je,j*=je,Ce*=je),te.set(ne,j,Ce,je),we.equals(te)===!1&&(i.clearColor(ne,j,Ce,je),we.copy(te))},reset:function(){k=!1,oe=null,we.set(-1,0,0,0)}}}function n(){let k=!1,te=!1,oe=null,we=null,ne=null;return{setReversed:function(j){if(te!==j){let Ce=e.get("EXT_clip_control");j?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),te=j;let je=ne;ne=null,this.setClear(je)}},getReversed:function(){return te},setTest:function(j){j?Z(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(j){oe!==j&&!k&&(i.depthMask(j),oe=j)},setFunc:function(j){if(te&&(j=vb[j]),we!==j){switch(j){case uc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case pc:i.depthFunc(i.EQUAL);break;case mc:i.depthFunc(i.GEQUAL);break;case gc:i.depthFunc(i.GREATER);break;case vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=j}},setLocked:function(j){k=j},setClear:function(j){ne!==j&&(te&&(j=1-j),i.clearDepth(j),ne=j)},reset:function(){k=!1,oe=null,we=null,ne=null,te=!1}}}function s(){let k=!1,te=null,oe=null,we=null,ne=null,j=null,Ce=null,je=null,Pt=null;return{setTest:function(gt){k||(gt?Z(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(gt){te!==gt&&!k&&(i.stencilMask(gt),te=gt)},setFunc:function(gt,is,Ni){(oe!==gt||we!==is||ne!==Ni)&&(i.stencilFunc(gt,is,Ni),oe=gt,we=is,ne=Ni)},setOp:function(gt,is,Ni){(j!==gt||Ce!==is||je!==Ni)&&(i.stencilOp(gt,is,Ni),j=gt,Ce=is,je=Ni)},setLocked:function(gt){k=gt},setClear:function(gt){Pt!==gt&&(i.clearStencil(gt),Pt=gt)},reset:function(){k=!1,te=null,oe=null,we=null,ne=null,j=null,Ce=null,je=null,Pt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],v=null,x=!1,m=null,p=null,y=null,b=null,g=null,_=null,M=null,E=new le(0,0,0),R=0,S=!1,w=null,C=null,P=null,U=null,F=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Y=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=Y>=2);let J=null,re={},ge=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),de=new Ke().fromArray(ge),Oe=new Ke().fromArray(Ee);function Fe(k,te,oe,we){let ne=new Uint8Array(4),j=i.createTexture();i.bindTexture(k,j),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<oe;Ce++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(te+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return j}let $={};$[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(ar),De(!1),Me(Wu),Z(i.CULL_FACE),ct(gn);function Z(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ee(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function pe(k,te){return u[k]!==te?(i.bindFramebuffer(k,te),u[k]=te,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=te),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=te),!0):!1}function he(k,te){let oe=d,we=!1;if(k){oe=f.get(te),oe===void 0&&(oe=[],f.set(te,oe));let ne=k.textures;if(oe.length!==ne.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Ce=ne.length;j<Ce;j++)oe[j]=i.COLOR_ATTACHMENT0+j;oe.length=ne.length,we=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,we=!0);we&&i.drawBuffers(oe)}function $e(k){return v!==k?(i.useProgram(k),v=k,!0):!1}let It={[ri]:i.FUNC_ADD,[Qp]:i.FUNC_SUBTRACT,[e0]:i.FUNC_REVERSE_SUBTRACT};It[t0]=i.MIN,It[n0]=i.MAX;let D={[xr]:i.ZERO,[hc]:i.ONE,[i0]:i.SRC_COLOR,[$l]:i.SRC_ALPHA,[o0]:i.SRC_ALPHA_SATURATE,[zo]:i.DST_COLOR,[Co]:i.DST_ALPHA,[s0]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[a0]:i.ONE_MINUS_DST_COLOR,[r0]:i.ONE_MINUS_DST_ALPHA,[l0]:i.CONSTANT_COLOR,[c0]:i.ONE_MINUS_CONSTANT_COLOR,[h0]:i.CONSTANT_ALPHA,[u0]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(k,te,oe,we,ne,j,Ce,je,Pt,gt){if(k===gn){x===!0&&(ee(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),k!==va){if(k!==m||gt!==S){if((p!==ri||g!==ri)&&(i.blendEquation(i.FUNC_ADD),p=ri,g=ri),gt)switch(k){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,b=null,_=null,M=null,E.set(0,0,0),R=0,m=k,S=gt}return}ne=ne||te,j=j||oe,Ce=Ce||we,(te!==p||ne!==g)&&(i.blendEquationSeparate(It[te],It[ne]),p=te,g=ne),(oe!==y||we!==b||j!==_||Ce!==M)&&(i.blendFuncSeparate(D[oe],D[we],D[j],D[Ce]),y=oe,b=we,_=j,M=Ce),(je.equals(E)===!1||Pt!==R)&&(i.blendColor(je.r,je.g,je.b,Pt),E.copy(je),R=Pt),m=k,S=!1}function Ve(k,te){k.side===Bt?ee(i.CULL_FACE):Z(i.CULL_FACE);let oe=k.side===yn;te&&(oe=!oe),De(oe),k.blending===rr&&k.transparent===!1?ct(gn):ct(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let we=k.stencilWrite;o.setTest(we),we&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function Me(k){k!==jp?(Z(i.CULL_FACE),k!==C&&(k===Wu?i.cullFace(i.BACK):k===Jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),C=k}function Et(k){k!==P&&(N&&i.lineWidth(k),P=k)}function Se(k,te,oe){k?(Z(i.POLYGON_OFFSET_FILL),(U!==te||F!==oe)&&(i.polygonOffset(te,oe),U=te,F=oe)):ee(i.POLYGON_OFFSET_FILL)}function Ye(k){k?Z(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function qt(k){k===void 0&&(k=i.TEXTURE0+L-1),J!==k&&(i.activeTexture(k),J=k)}function kt(k,te,oe){oe===void 0&&(J===null?oe=i.TEXTURE0+L-1:oe=J);let we=re[oe];we===void 0&&(we={type:void 0,texture:void 0},re[oe]=we),(we.type!==k||we.texture!==te)&&(J!==oe&&(i.activeTexture(oe),J=oe),i.bindTexture(k,te||$[k]),we.type=k,we.texture=te)}function z(){let k=re[J];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(k){de.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),de.copy(k))}function ke(k){Oe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Oe.copy(k))}function Ie(k,te){let oe=c.get(te);oe===void 0&&(oe=new WeakMap,c.set(te,oe));let we=oe.get(k);we===void 0&&(we=i.getUniformBlockIndex(te,k.name),oe.set(k,we))}function ue(k,te){let we=c.get(te).get(k);l.get(te)!==we&&(i.uniformBlockBinding(te,we,k.__bindingPointIndex),l.set(te,we))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,re={},u={},f=new WeakMap,d=[],v=null,x=!1,m=null,p=null,y=null,b=null,g=null,_=null,M=null,E=new le(0,0,0),R=0,S=!1,w=null,C=null,P=null,U=null,F=null,de.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:ee,bindFramebuffer:pe,drawBuffers:he,useProgram:$e,setBlending:ct,setMaterial:Ve,setFlipSided:De,setCullFace:Me,setLineWidth:Et,setPolygonOffset:Se,setScissorTest:Ye,activeTexture:qt,bindTexture:kt,unbindTexture:z,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:ze,texImage3D:ie,updateUBOMapping:Ie,uniformBlockBinding:ue,texStorage2D:ae,texStorage3D:ye,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Te,scissor:me,viewport:ke,reset:Be}}function _b(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(z,T){return d?new OffscreenCanvas(z,T):ra("canvas")}function x(z,T,H){let K=1,Q=kt(z);if((Q.width>H||Q.height>H)&&(K=H/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let q=Math.floor(K*Q.width),Te=Math.floor(K*Q.height);u===void 0&&(u=v(q,Te));let ae=T?v(q,Te):u;return ae.width=q,ae.height=Te,ae.getContext("2d").drawImage(z,0,0,q,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Te+")."),ae}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),z;return z}function m(z){return z.generateMipmaps}function p(z){i.generateMipmap(z)}function y(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,T,H,K,Q=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let q=T;if(T===i.RED&&(H===i.FLOAT&&(q=i.R32F),H===i.HALF_FLOAT&&(q=i.R16F),H===i.UNSIGNED_BYTE&&(q=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.R8UI),H===i.UNSIGNED_SHORT&&(q=i.R16UI),H===i.UNSIGNED_INT&&(q=i.R32UI),H===i.BYTE&&(q=i.R8I),H===i.SHORT&&(q=i.R16I),H===i.INT&&(q=i.R32I)),T===i.RG&&(H===i.FLOAT&&(q=i.RG32F),H===i.HALF_FLOAT&&(q=i.RG16F),H===i.UNSIGNED_BYTE&&(q=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RG8UI),H===i.UNSIGNED_SHORT&&(q=i.RG16UI),H===i.UNSIGNED_INT&&(q=i.RG32UI),H===i.BYTE&&(q=i.RG8I),H===i.SHORT&&(q=i.RG16I),H===i.INT&&(q=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(q=i.RGB16UI),H===i.UNSIGNED_INT&&(q=i.RGB32UI),H===i.BYTE&&(q=i.RGB8I),H===i.SHORT&&(q=i.RGB16I),H===i.INT&&(q=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),H===i.UNSIGNED_INT&&(q=i.RGBA32UI),H===i.BYTE&&(q=i.RGBA8I),H===i.SHORT&&(q=i.RGBA16I),H===i.INT&&(q=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),T===i.RGBA){let Te=Q?no:nt.getTransfer(K);H===i.FLOAT&&(q=i.RGBA32F),H===i.HALF_FLOAT&&(q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(q=Te===xt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function g(z,T){let H;return z?T===null||T===Ii||T===Fs?H=i.DEPTH24_STENCIL8:T===wn?H=i.DEPTH32F_STENCIL8:T===_a&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ii||T===Fs?H=i.DEPTH_COMPONENT24:T===wn?H=i.DEPTH_COMPONENT32F:T===_a&&(H=i.DEPTH_COMPONENT16),H}function _(z,T){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==Gt&&z.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?T.mipmaps.length:1}function M(z){let T=z.target;T.removeEventListener("dispose",M),R(T),T.isVideoTexture&&h.delete(T)}function E(z){let T=z.target;T.removeEventListener("dispose",E),w(T)}function R(z){let T=n.get(z);if(T.__webglInit===void 0)return;let H=z.source,K=f.get(H);if(K){let Q=K[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(z),Object.keys(K).length===0&&f.delete(H)}n.remove(z)}function S(z){let T=n.get(z);i.deleteTexture(T.__webglTexture);let H=z.source,K=f.get(H);delete K[T.__cacheKey],a.memory.textures--}function w(z){let T=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let Q=0;Q<T.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=z.textures;for(let K=0,Q=H.length;K<Q;K++){let q=n.get(H[K]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(H[K])}n.remove(z)}let C=0;function P(){C=0}function U(){let z=C;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),C+=1,z}function F(z){let T=[];return T.push(z.wrapS),T.push(z.wrapT),T.push(z.wrapR||0),T.push(z.magFilter),T.push(z.minFilter),T.push(z.anisotropy),T.push(z.internalFormat),T.push(z.format),T.push(z.type),T.push(z.generateMipmaps),T.push(z.premultiplyAlpha),T.push(z.flipY),T.push(z.unpackAlignment),T.push(z.colorSpace),T.join()}function L(z,T){let H=n.get(z);if(z.isVideoTexture&&Ye(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&H.__version!==z.version){let K=z.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,z,T);return}}else z.isExternalTexture&&(H.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function N(z,T){let H=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&H.__version!==z.version){$(H,z,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function Y(z,T){let H=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&H.__version!==z.version){$(H,z,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function V(z,T){let H=n.get(z);if(z.version>0&&H.__version!==z.version){Z(H,z,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let J={[an]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},re={[Gt]:i.NEAREST,[Mc]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},ge={[E0]:i.NEVER,[I0]:i.ALWAYS,[T0]:i.LESS,[sf]:i.LEQUAL,[A0]:i.EQUAL,[z0]:i.GEQUAL,[R0]:i.GREATER,[C0]:i.NOTEQUAL};function Ee(z,T){if(T.type===wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===en||T.magFilter===xa||T.magFilter===br||T.magFilter===Dn||T.minFilter===en||T.minFilter===xa||T.minFilter===br||T.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,J[T.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,J[T.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,J[T.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,re[T.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Gt||T.minFilter!==br&&T.minFilter!==Dn||T.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function de(z,T){let H=!1;z.__webglInit===void 0&&(z.__webglInit=!0,T.addEventListener("dispose",M));let K=T.source,Q=f.get(K);Q===void 0&&(Q={},f.set(K,Q));let q=F(T);if(q!==z.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[q].usedTimes++;let Te=Q[z.__cacheKey];Te!==void 0&&(Q[z.__cacheKey].usedTimes--,Te.usedTimes===0&&S(T)),z.__cacheKey=q,z.__webglTexture=Q[q].texture}return H}function Oe(z,T,H){return Math.floor(Math.floor(z/H)/T)}function Fe(z,T,H,K){let q=z.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,K,T.data);else{q.sort((ie,me)=>ie.start-me.start);let Te=0;for(let ie=1;ie<q.length;ie++){let me=q[Te],ke=q[ie],Ie=me.start+me.count,ue=Oe(ke.start,T.width,4),Be=Oe(me.start,T.width,4);ke.start<=Ie+1&&ue===Be&&Oe(ke.start+ke.count-1,T.width,4)===ue?me.count=Math.max(me.count,ke.start+ke.count-me.start):(++Te,q[Te]=ke)}q.length=Te+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),ze=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ie=0,me=q.length;ie<me;ie++){let ke=q[ie],Ie=Math.floor(ke.start/4),ue=Math.ceil(ke.count/4),Be=Ie%T.width,k=Math.floor(Ie/T.width),te=ue,oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Be,k,te,oe,H,K,T.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,ze)}}function $(z,T,H){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);let Q=de(z,T),q=T.source;t.bindTexture(K,z.__webglTexture,i.TEXTURE0+H);let Te=n.get(q);if(q.version!==Te.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);let ae=nt.getPrimaries(nt.workingColorSpace),ye=T.colorSpace===_s?null:nt.getPrimaries(T.colorSpace),ze=T.colorSpace===_s||ae===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let ie=x(T.image,!1,s.maxTextureSize);ie=qt(T,ie);let me=r.convert(T.format,T.colorSpace),ke=r.convert(T.type),Ie=b(T.internalFormat,me,ke,T.colorSpace,T.isVideoTexture);Ee(K,T);let ue,Be=T.mipmaps,k=T.isVideoTexture!==!0,te=Te.__version===void 0||Q===!0,oe=q.dataReady,we=_(T,ie);if(T.isDepthTexture)Ie=g(T.format===Os,T.type),te&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ie,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ie.width,ie.height,0,me,ke,null));else if(T.isDataTexture)if(Be.length>0){k&&te&&t.texStorage2D(i.TEXTURE_2D,we,Ie,Be[0].width,Be[0].height);for(let ne=0,j=Be.length;ne<j;ne++)ue=Be[ne],k?oe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,me,ke,ue.data):t.texImage2D(i.TEXTURE_2D,ne,Ie,ue.width,ue.height,0,me,ke,ue.data);T.generateMipmaps=!1}else k?(te&&t.texStorage2D(i.TEXTURE_2D,we,Ie,ie.width,ie.height),oe&&Fe(T,ie,me,ke)):t.texImage2D(i.TEXTURE_2D,0,Ie,ie.width,ie.height,0,me,ke,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ie,Be[0].width,Be[0].height,ie.depth);for(let ne=0,j=Be.length;ne<j;ne++)if(ue=Be[ne],T.format!==xn)if(me!==null)if(k){if(oe)if(T.layerUpdates.size>0){let Ce=uf(ue.width,ue.height,T.format,T.type);for(let je of T.layerUpdates){let Pt=ue.data.subarray(je*Ce/ue.data.BYTES_PER_ELEMENT,(je+1)*Ce/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,je,ue.width,ue.height,1,me,Pt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,ie.depth,me,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ie,ue.width,ue.height,ie.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,ie.depth,me,ke,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ie,ue.width,ue.height,ie.depth,0,me,ke,ue.data)}else{k&&te&&t.texStorage2D(i.TEXTURE_2D,we,Ie,Be[0].width,Be[0].height);for(let ne=0,j=Be.length;ne<j;ne++)ue=Be[ne],T.format!==xn?me!==null?k?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,me,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ie,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?oe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ue.width,ue.height,me,ke,ue.data):t.texImage2D(i.TEXTURE_2D,ne,Ie,ue.width,ue.height,0,me,ke,ue.data)}else if(T.isDataArrayTexture)if(k){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ie,ie.width,ie.height,ie.depth),oe)if(T.layerUpdates.size>0){let ne=uf(ie.width,ie.height,T.format,T.type);for(let j of T.layerUpdates){let Ce=ie.data.subarray(j*ne/ie.data.BYTES_PER_ELEMENT,(j+1)*ne/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ie.width,ie.height,1,me,ke,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,ke,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ie.width,ie.height,ie.depth,0,me,ke,ie.data);else if(T.isData3DTexture)k?(te&&t.texStorage3D(i.TEXTURE_3D,we,Ie,ie.width,ie.height,ie.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,ke,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ie.width,ie.height,ie.depth,0,me,ke,ie.data);else if(T.isFramebufferTexture){if(te)if(k)t.texStorage2D(i.TEXTURE_2D,we,Ie,ie.width,ie.height);else{let ne=ie.width,j=ie.height;for(let Ce=0;Ce<we;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Ie,ne,j,0,me,ke,null),ne>>=1,j>>=1}}else if(Be.length>0){if(k&&te){let ne=kt(Be[0]);t.texStorage2D(i.TEXTURE_2D,we,Ie,ne.width,ne.height)}for(let ne=0,j=Be.length;ne<j;ne++)ue=Be[ne],k?oe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,me,ke,ue):t.texImage2D(i.TEXTURE_2D,ne,Ie,me,ke,ue);T.generateMipmaps=!1}else if(k){if(te){let ne=kt(ie);t.texStorage2D(i.TEXTURE_2D,we,Ie,ne.width,ne.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,ke,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ie,me,ke,ie);m(T)&&p(K),Te.__version=q.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function Z(z,T,H){if(T.image.length!==6)return;let K=de(z,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+H);let q=n.get(Q);if(Q.version!==q.__version||K===!0){t.activeTexture(i.TEXTURE0+H);let Te=nt.getPrimaries(nt.workingColorSpace),ae=T.colorSpace===_s?null:nt.getPrimaries(T.colorSpace),ye=T.colorSpace===_s||Te===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ze=T.isCompressedTexture||T.image[0].isCompressedTexture,ie=T.image[0]&&T.image[0].isDataTexture,me=[];for(let j=0;j<6;j++)!ze&&!ie?me[j]=x(T.image[j],!0,s.maxCubemapSize):me[j]=ie?T.image[j].image:T.image[j],me[j]=qt(T,me[j]);let ke=me[0],Ie=r.convert(T.format,T.colorSpace),ue=r.convert(T.type),Be=b(T.internalFormat,Ie,ue,T.colorSpace),k=T.isVideoTexture!==!0,te=q.__version===void 0||K===!0,oe=Q.dataReady,we=_(T,ke);Ee(i.TEXTURE_CUBE_MAP,T);let ne;if(ze){k&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Be,ke.width,ke.height);for(let j=0;j<6;j++){ne=me[j].mipmaps;for(let Ce=0;Ce<ne.length;Ce++){let je=ne[Ce];T.format!==xn?Ie!==null?k?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce,0,0,je.width,je.height,Ie,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce,Be,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce,0,0,je.width,je.height,Ie,ue,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce,Be,je.width,je.height,0,Ie,ue,je.data)}}}else{if(ne=T.mipmaps,k&&te){ne.length>0&&we++;let j=kt(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Be,j.width,j.height)}for(let j=0;j<6;j++)if(ie){k?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,me[j].width,me[j].height,Ie,ue,me[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Be,me[j].width,me[j].height,0,Ie,ue,me[j].data);for(let Ce=0;Ce<ne.length;Ce++){let Pt=ne[Ce].image[j].image;k?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce+1,0,0,Pt.width,Pt.height,Ie,ue,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce+1,Be,Pt.width,Pt.height,0,Ie,ue,Pt.data)}}else{k?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ie,ue,me[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Be,Ie,ue,me[j]);for(let Ce=0;Ce<ne.length;Ce++){let je=ne[Ce];k?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce+1,0,0,Ie,ue,je.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ce+1,Be,Ie,ue,je.image[j])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),q.__version=Q.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function ee(z,T,H,K,Q,q){let Te=r.convert(H.format,H.colorSpace),ae=r.convert(H.type),ye=b(H.internalFormat,Te,ae,H.colorSpace),ze=n.get(T),ie=n.get(H);if(ie.__renderTarget=T,!ze.__hasExternalTextures){let me=Math.max(1,T.width>>q),ke=Math.max(1,T.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,ye,me,ke,T.depth,0,Te,ae,null):t.texImage2D(Q,q,ye,me,ke,0,Te,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,ie.__webglTexture,0,Et(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,ie.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(z,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,z),T.depthBuffer){let K=T.depthTexture,Q=K&&K.isDepthTexture?K.type:null,q=g(T.stencilBuffer,Q),Te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=Et(T);Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,q,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,z)}else{let K=T.textures;for(let Q=0;Q<K.length;Q++){let q=K[Q],Te=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),ye=b(q.internalFormat,Te,ae,q.colorSpace),ze=Et(T);H&&Se(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,ye,T.width,T.height):Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,ye,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ye,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(z,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),L(T.depthTexture,0);let Q=K.__webglTexture,q=Et(T);if(T.depthTexture.format===sa)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Os)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function $e(z){let T=n.get(z),H=z.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==z.depthTexture){let K=z.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=K}if(z.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=z.texture.mipmaps;K&&K.length>0?he(T.__webglFramebuffer[0],z):he(T.__webglFramebuffer,z)}else if(H){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),pe(T.__webglDepthbuffer[K],z,!1);else{let Q=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else{let K=z.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),pe(T.__webglDepthbuffer,z,!1);else{let Q=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(z,T,H){let K=n.get(z);T!==void 0&&ee(K.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&$e(z)}function D(z){let T=z.texture,H=n.get(z),K=n.get(T);z.addEventListener("dispose",E);let Q=z.textures,q=z.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,a.memory.textures++),q){H.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[ae]=[];for(let ye=0;ye<T.mipmaps.length;ye++)H.__webglFramebuffer[ae][ye]=i.createFramebuffer()}else H.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)H.__webglFramebuffer[ae]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ae=0,ye=Q.length;ae<ye;ae++){let ze=n.get(Q[ae]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&Se(z)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ae=0;ae<Q.length;ae++){let ye=Q[ae];H.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ae]);let ze=r.convert(ye.format,ye.colorSpace),ie=r.convert(ye.type),me=b(ye.internalFormat,ze,ie,ye.colorSpace,z.isXRRenderTarget===!0),ke=Et(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,me,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,H.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(H.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)ee(H.__webglFramebuffer[ae][ye],z,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye);else ee(H.__webglFramebuffer[ae],z,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ae=0,ye=Q.length;ae<ye;ae++){let ze=Q[ae],ie=n.get(ze),me=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(me=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ie.__webglTexture),Ee(me,ze),ee(H.__webglFramebuffer,z,ze,i.COLOR_ATTACHMENT0+ae,me,0),m(ze)&&p(me)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ae=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,K.__webglTexture),Ee(ae,T),T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)ee(H.__webglFramebuffer[ye],z,T,i.COLOR_ATTACHMENT0,ae,ye);else ee(H.__webglFramebuffer,z,T,i.COLOR_ATTACHMENT0,ae,0);m(T)&&p(ae),t.unbindTexture()}z.depthBuffer&&$e(z)}function ct(z){let T=z.textures;for(let H=0,K=T.length;H<K;H++){let Q=T[H];if(m(Q)){let q=y(z),Te=n.get(Q).__webglTexture;t.bindTexture(q,Te),p(q),t.unbindTexture()}}}let Ve=[],De=[];function Me(z){if(z.samples>0){if(Se(z)===!1){let T=z.textures,H=z.width,K=z.height,Q=i.COLOR_BUFFER_BIT,q=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(z),ae=T.length>1;if(ae)for(let ze=0;ze<T.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let ye=z.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ze=0;ze<T.length;ze++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ze]);let ie=n.get(T[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,Q,i.NEAREST),l===!0&&(Ve.length=0,De.length=0,Ve.push(i.COLOR_ATTACHMENT0+ze),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Ve.push(q),De.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let ze=0;ze<T.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ze]);let ie=n.get(T[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let T=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Et(z){return Math.min(s.maxSamples,z.samples)}function Se(z){let T=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ye(z){let T=a.render.frame;h.get(z)!==T&&(h.set(z,T),z.update())}function qt(z,T){let H=z.colorSpace,K=z.format,Q=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||H!==_n&&H!==_s&&(nt.getTransfer(H)===xt?(K!==xn||Q!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function kt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=L,this.setTexture2DArray=N,this.setTexture3D=Y,this.setTextureCube=V,this.rebindTextures=It,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Se}function yb(i,e){function t(n,s=_s){let r,a=nt.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return i.BYTE;if(n===Zu)return i.SHORT;if(n===_a)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Kt)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===ef)return i.RGB;if(n===xn)return i.RGBA;if(n===sa)return i.DEPTH_COMPONENT;if(n===Os)return i.DEPTH_STENCIL;if(n===ya)return i.RED;if(n===Po)return i.RED_INTEGER;if(n===tf)return i.RG;if(n===Tc)return i.RG_INTEGER;if(n===Ac)return i.RGBA_INTEGER;if(n===Do||n===Lo||n===ko||n===No)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===zc||n===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Dc||n===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pc||n===Dc)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===Hc||n===Vc||n===Gc||n===Wc||n===$c||n===Xc||n===qc||n===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Zc||n===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kc)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Qc||n===eh||n===th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ot({vertexShader:bb,fragmentShader:Mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends us{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null,x=typeof XRWebGLBinding<"u",m=new wf,p={},y=t.getContextAttributes(),b=null,g=null,_=[],M=[],E=new be,R=null,S=new Ft;S.viewport=new Ke;let w=new Ft;w.viewport=new Ke;let C=[S,w],P=new lc,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=_[$];return Z===void 0&&(Z=new ha,_[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=_[$];return Z===void 0&&(Z=new ha,_[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=_[$];return Z===void 0&&(Z=new ha,_[$]=Z),Z.getHandSpace()};function L($){let Z=M.indexOf($.inputSource);if(Z===-1)return;let ee=_[Z];ee!==void 0&&(ee.update($.inputSource,$.frame,c||a),ee.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<_.length;$++){let Z=M[$];Z!==null&&(M[$]=null,_[$].disconnect(Z))}U=null,F=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(b),d=null,f=null,u=null,s=null,g=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,pe=null,he=null;y.depth&&(he=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=y.stencil?Os:sa,pe=y.stencil?Fs:Ii);let $e={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer($e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),g=new ft(f.textureWidth,f.textureHeight,{format:xn,type:oi,depthTexture:new ds(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new ft(d.framebufferWidth,d.framebufferHeight,{format:xn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let Z=0;Z<$.removed.length;Z++){let ee=$.removed[Z],pe=M.indexOf(ee);pe>=0&&(M[pe]=null,_[pe].disconnect(ee))}for(let Z=0;Z<$.added.length;Z++){let ee=$.added[Z],pe=M.indexOf(ee);if(pe===-1){for(let $e=0;$e<_.length;$e++)if($e>=M.length){M.push(ee),pe=$e;break}else if(M[$e]===null){M[$e]=ee,pe=$e;break}if(pe===-1)break}let he=_[pe];he&&he.connect(ee)}}let V=new I,J=new I;function re($,Z,ee){V.setFromMatrixPosition(Z.matrixWorld),J.setFromMatrixPosition(ee.matrixWorld);let pe=V.distanceTo(J),he=Z.projectionMatrix.elements,$e=ee.projectionMatrix.elements,It=he[14]/(he[10]-1),D=he[14]/(he[10]+1),ct=(he[9]+1)/he[5],Ve=(he[9]-1)/he[5],De=(he[8]-1)/he[0],Me=($e[8]+1)/$e[0],Et=It*De,Se=It*Me,Ye=pe/(-De+Me),qt=Ye*-De;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qt),$.translateZ(Ye),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),he[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let kt=It+Ye,z=D+Ye,T=Et-qt,H=Se+(pe-qt),K=ct*D/z*kt,Q=Ve*D/z*kt;$.projectionMatrix.makePerspective(T,H,K,Q,kt,z),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ge($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Z=$.near,ee=$.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),P.near=w.near=S.near=Z,P.far=w.far=S.far=ee,(U!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,F=P.far),P.layers.mask=$.layers.mask|6,S.layers.mask=P.layers.mask&3,w.layers.mask=P.layers.mask&5;let pe=$.parent,he=P.cameras;ge(P,pe);for(let $e=0;$e<he.length;$e++)ge(he[$e],pe);he.length===2?re(P,S,w):P.projectionMatrix.copy(S.projectionMatrix),Ee($,P,pe)};function Ee($,Z,ee){ee===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(ee.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=cr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function($){return p[$]};let de=null;function Oe($,Z){if(h=Z.getViewerPose(c||a),v=Z,h!==null){let ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let pe=!1;ee.length!==P.cameras.length&&(P.cameras.length=0,pe=!0);for(let D=0;D<ee.length;D++){let ct=ee[D],Ve=null;if(d!==null)Ve=d.getViewport(ct);else{let Me=u.getViewSubImage(f,ct);Ve=Me.viewport,D===0&&(e.setRenderTargetTextures(g,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(g))}let De=C[D];De===void 0&&(De=new Ft,De.layers.enable(D),De.viewport=new Ke,C[D]=De),De.matrix.fromArray(ct.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(ct.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),D===0&&(P.matrix.copy(De.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),pe===!0&&P.cameras.push(De)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(ee[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ee.length;D++){let ct=ee[D].camera;if(ct){let Ve=p[ct];Ve||(Ve=new go,p[ct]=Ve);let De=u.getCameraImage(ct);Ve.sourceTexture=De}}}}for(let ee=0;ee<_.length;ee++){let pe=M[ee],he=_[ee];pe!==null&&he!==void 0&&he.update(pe,Z,c||a)}de&&de($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),v=null}let Fe=new am;Fe.setAnimationLoop(Oe),this.setAnimationLoop=function($){de=$},this.dispose=function(){}}},wr=new Xn,Sb=new Re;function wb(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,b,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,g=y.envMapRotation;b&&(m.envMap.value=b,wr.copy(g),wr.x*=-1,wr.y*=-1,wr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),m.envMapRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(wr)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let g=b.program;n.uniformBlockBinding(y,g)}function c(y,b){let g=s[y.id];g===void 0&&(v(y),g=h(y),s[y.id]=g,y.addEventListener("dispose",m));let _=b.program;n.updateUBOMapping(y,_);let M=e.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){let b=u();y.__bindingPointIndex=b;let g=i.createBuffer(),_=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,g),g}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let b=s[y.id],g=y.uniforms,_=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,E=g.length;M<E;M++){let R=Array.isArray(g[M])?g[M]:[g[M]];for(let S=0,w=R.length;S<w;S++){let C=R[S];if(d(C,M,S,_)===!0){let P=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],F=0;for(let L=0;L<U.length;L++){let N=U[L],Y=x(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,P+F,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,F),F+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,b,g,_){let M=y.value,E=b+"_"+g;if(_[E]===void 0)return typeof M=="number"||typeof M=="boolean"?_[E]=M:_[E]=M.clone(),!0;{let R=_[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return _[E]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function v(y){let b=y.uniforms,g=0,_=16;for(let E=0,R=b.length;E<R;E++){let S=Array.isArray(b[E])?b[E]:[b[E]];for(let w=0,C=S.length;w<C;w++){let P=S[w],U=Array.isArray(P.value)?P.value:[P.value];for(let F=0,L=U.length;F<L;F++){let N=U[F],Y=x(N),V=g%_,J=V%Y.boundary,re=V+J;g+=J,re!==0&&_-re<Y.storage&&(g+=_-re),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=g,g+=Y.storage}}}let M=g%_;return M>0&&(g+=_-M),y.__size=g,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let g=a.indexOf(b.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var rh=class{constructor(e={}){let{canvas:t=P0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,_=!1;this._outputColorSpace=Qt;let M=0,E=0,R=null,S=-1,w=null,C=new Ke,P=new Ke,U=null,F=new le(0),L=0,N=t.width,Y=t.height,V=1,J=null,re=null,ge=new Ke(0,0,N,Y),Ee=new Ke(0,0,N,Y),de=!1,Oe=new Ns,Fe=!1,$=!1,Z=new Re,ee=new I,pe=new Ke,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function It(){return R===null?V:1}let D=n;function ct(A,O){return t.getContext(A,O)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ne,!1),D===null){let O="webgl2";if(D=ct(O,A),D===null)throw ct(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ve,De,Me,Et,Se,Ye,qt,kt,z,T,H,K,Q,q,Te,ae,ye,ze,ie,me,ke,Ie,ue,Be;function k(){Ve=new G_(D),Ve.init(),Ie=new yb(D,Ve),De=new N_(D,Ve,e,Ie),Me=new xb(D,Ve),De.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Et=new X_(D),Se=new rb,Ye=new _b(D,Ve,Me,Se,De,Ie,Et),qt=new F_(g),kt=new V_(g),z=new Jv(D),ue=new L_(D,z),T=new W_(D,z,Et,ue),H=new Y_(D,T,z,Et),ie=new q_(D,De,Ye),ae=new U_(Se),K=new sb(g,qt,kt,Ve,De,ue,ae),Q=new wb(g,Se),q=new ob,Te=new db(Ve),ze=new D_(g,qt,kt,Me,H,d,l),ye=new gb(g,H,De),Be=new Eb(D,Et,De,Me),me=new k_(D,Ve,Et),ke=new $_(D,Ve,Et),Et.programs=K.programs,g.capabilities=De,g.extensions=Ve,g.properties=Se,g.renderLists=q,g.shadowMap=ye,g.state=Me,g.info=Et}k();let te=new Ef(g,D);this.xr=te,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(N,Y,!1))},this.getSize=function(A){return A.set(N,Y)},this.setSize=function(A,O,G=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,Y=O,t.width=Math.floor(A*V),t.height=Math.floor(O*V),G===!0&&(t.style.width=A+"px",t.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(N*V,Y*V).floor()},this.setDrawingBufferSize=function(A,O,G){N=A,Y=O,V=G,t.width=Math.floor(A*G),t.height=Math.floor(O*G),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(ge)},this.setViewport=function(A,O,G,W){A.isVector4?ge.set(A.x,A.y,A.z,A.w):ge.set(A,O,G,W),Me.viewport(C.copy(ge).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(Ee)},this.setScissor=function(A,O,G,W){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,O,G,W),Me.scissor(P.copy(Ee).multiplyScalar(V).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){Me.setScissorTest(de=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,G=!0){let W=0;if(A){let B=!1;if(R!==null){let se=R.texture.format;B=se===Ac||se===Tc||se===Po}if(B){let se=R.texture.type,ve=se===oi||se===Ii||se===_a||se===Fs||se===wc||se===Ec,Ae=ze.getClearColor(),_e=ze.getClearAlpha(),Ue=Ae.r,He=Ae.g,Pe=Ae.b;ve?(v[0]=Ue,v[1]=He,v[2]=Pe,v[3]=_e,D.clearBufferuiv(D.COLOR,0,v)):(x[0]=Ue,x[1]=He,x[2]=Pe,x[3]=_e,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}O&&(W|=D.DEPTH_BUFFER_BIT),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),ze.dispose(),q.dispose(),Te.dispose(),Se.dispose(),qt.dispose(),kt.dispose(),H.dispose(),ue.dispose(),Be.dispose(),K.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ni),te.removeEventListener("sessionend",rp),Zs.stop()};function oe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let A=Et.autoReset,O=ye.enabled,G=ye.autoUpdate,W=ye.needsUpdate,B=ye.type;k(),Et.autoReset=A,ye.enabled=O,ye.autoUpdate=G,ye.needsUpdate=W,ye.type=B}function ne(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function j(A){let O=A.target;O.removeEventListener("dispose",j),Ce(O)}function Ce(A){je(A),Se.remove(A)}function je(A){let O=Se.get(A).programs;O!==void 0&&(O.forEach(function(G){K.releaseProgram(G)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,G,W,B,se){O===null&&(O=he);let ve=B.isMesh&&B.matrixWorld.determinant()<0,Ae=Bg(A,O,G,W,B);Me.setMaterial(W,ve);let _e=G.index,Ue=1;if(W.wireframe===!0){if(_e=T.getWireframeAttribute(G),_e===void 0)return;Ue=2}let He=G.drawRange,Pe=G.attributes.position,at=He.start*Ue,Tt=(He.start+He.count)*Ue;se!==null&&(at=Math.max(at,se.start*Ue),Tt=Math.min(Tt,(se.start+se.count)*Ue)),_e!==null?(at=Math.max(at,0),Tt=Math.min(Tt,_e.count)):Pe!=null&&(at=Math.max(at,0),Tt=Math.min(Tt,Pe.count));let Yt=Tt-at;if(Yt<0||Yt===1/0)return;ue.setup(B,W,Ae,G,_e);let Nt,Rt=me;if(_e!==null&&(Nt=z.get(_e),Rt=ke,Rt.setIndex(Nt)),B.isMesh)W.wireframe===!0?(Me.setLineWidth(W.wireframeLinewidth*It()),Rt.setMode(D.LINES)):Rt.setMode(D.TRIANGLES);else if(B.isLine){let Le=W.linewidth;Le===void 0&&(Le=1),Me.setLineWidth(Le*It()),B.isLineSegments?Rt.setMode(D.LINES):B.isLineLoop?Rt.setMode(D.LINE_LOOP):Rt.setMode(D.LINE_STRIP)}else B.isPoints?Rt.setMode(D.POINTS):B.isSprite&&Rt.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)aa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Rt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Le=B._multiDrawStarts,Ht=B._multiDrawCounts,ut=B._multiDrawCount,ei=_e?z.get(_e).bytesPerElement:1,Br=Se.get(W).currentProgram.getUniforms();for(let ti=0;ti<ut;ti++)Br.setValue(D,"_gl_DrawID",ti),Rt.render(Le[ti]/ei,Ht[ti])}else if(B.isInstancedMesh)Rt.renderInstances(at,Yt,B.count);else if(G.isInstancedBufferGeometry){let Le=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ht=Math.min(G.instanceCount,Le);Rt.renderInstances(at,Yt,Ht)}else Rt.render(at,Yt)};function Pt(A,O,G){A.transparent===!0&&A.side===Bt&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,gl(A,O,G),A.side=si,A.needsUpdate=!0,gl(A,O,G),A.side=Bt):gl(A,O,G)}this.compile=function(A,O,G=null){G===null&&(G=A),p=Te.get(G),p.init(O),b.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==G&&A.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let se=B.material;if(se)if(Array.isArray(se))for(let ve=0;ve<se.length;ve++){let Ae=se[ve];Pt(Ae,G,B),W.add(Ae)}else Pt(se,G,B),W.add(se)}),p=b.pop(),W},this.compileAsync=function(A,O,G=null){let W=this.compile(A,O,G);return new Promise(B=>{function se(){if(W.forEach(function(ve){Se.get(ve).currentProgram.isReady()&&W.delete(ve)}),W.size===0){B(A);return}setTimeout(se,10)}Ve.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let gt=null;function is(A){gt&&gt(A)}function Ni(){Zs.stop()}function rp(){Zs.start()}let Zs=new am;Zs.setAnimationLoop(is),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(A){gt=A,te.setAnimationLoop(A),A===null?Zs.stop():Zs.start()},te.addEventListener("sessionstart",Ni),te.addEventListener("sessionend",rp),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(O),O=te.getCamera()),A.isScene===!0&&A.onBeforeRender(g,A,O,R),p=Te.get(A,b.length),p.init(O),b.push(p),Z.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Oe.setFromProjectionMatrix(Z,vi,O.reversedDepth),$=this.localClippingEnabled,Fe=ae.init(this.clippingPlanes,$),m=q.get(A,y.length),m.init(),y.push(m),te.enabled===!0&&te.isPresenting===!0){let se=g.xr.getDepthSensingMesh();se!==null&&eu(se,O,-1/0,g.sortObjects)}eu(A,O,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(J,re),$e=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,$e&&ze.addToRenderList(m,A),this.info.render.frame++,Fe===!0&&ae.beginShadows();let G=p.state.shadowsArray;ye.render(G,A,O),Fe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let se=O.cameras;if(B.length>0)for(let ve=0,Ae=se.length;ve<Ae;ve++){let _e=se[ve];op(W,B,A,_e)}$e&&ze.render(A);for(let ve=0,Ae=se.length;ve<Ae;ve++){let _e=se[ve];ap(m,A,_e,_e.viewport)}}else B.length>0&&op(W,B,A,O),$e&&ze.render(A),ap(m,A,O);R!==null&&E===0&&(Ye.updateMultisampleRenderTarget(R),Ye.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(g,A,O),ue.resetDefaultState(),S=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],Fe===!0&&ae.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function eu(A,O,G,W){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Oe.intersectsSprite(A)){W&&pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Z);let ve=H.update(A),Ae=A.material;Ae.visible&&m.push(A,ve,Ae,G,pe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Oe.intersectsObject(A))){let ve=H.update(A),Ae=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),pe.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),pe.copy(ve.boundingSphere.center)),pe.applyMatrix4(A.matrixWorld).applyMatrix4(Z)),Array.isArray(Ae)){let _e=ve.groups;for(let Ue=0,He=_e.length;Ue<He;Ue++){let Pe=_e[Ue],at=Ae[Pe.materialIndex];at&&at.visible&&m.push(A,ve,at,G,pe.z,Pe)}}else Ae.visible&&m.push(A,ve,Ae,G,pe.z,null)}}let se=A.children;for(let ve=0,Ae=se.length;ve<Ae;ve++)eu(se[ve],O,G,W)}function ap(A,O,G,W){let B=A.opaque,se=A.transmissive,ve=A.transparent;p.setupLightsView(G),Fe===!0&&ae.setGlobalState(g.clippingPlanes,G),W&&Me.viewport(C.copy(W)),B.length>0&&ml(B,O,G),se.length>0&&ml(se,O,G),ve.length>0&&ml(ve,O,G),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function op(A,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ft(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Kt:oi,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let se=p.state.transmissionRenderTarget[W.id],ve=W.viewport||C;se.setSize(ve.z*g.transmissionResolutionScale,ve.w*g.transmissionResolutionScale);let Ae=g.getRenderTarget(),_e=g.getActiveCubeFace(),Ue=g.getActiveMipmapLevel();g.setRenderTarget(se),g.getClearColor(F),L=g.getClearAlpha(),L<1&&g.setClearColor(16777215,.5),g.clear(),$e&&ze.render(G);let He=g.toneMapping;g.toneMapping=xs;let Pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Fe===!0&&ae.setGlobalState(g.clippingPlanes,W),ml(A,G,W),Ye.updateMultisampleRenderTarget(se),Ye.updateRenderTargetMipmap(se),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Tt=0,Yt=O.length;Tt<Yt;Tt++){let Nt=O[Tt],Rt=Nt.object,Le=Nt.geometry,Ht=Nt.material,ut=Nt.group;if(Ht.side===Bt&&Rt.layers.test(W.layers)){let ei=Ht.side;Ht.side=yn,Ht.needsUpdate=!0,lp(Rt,G,W,Le,Ht,ut),Ht.side=ei,Ht.needsUpdate=!0,at=!0}}at===!0&&(Ye.updateMultisampleRenderTarget(se),Ye.updateRenderTargetMipmap(se))}g.setRenderTarget(Ae,_e,Ue),g.setClearColor(F,L),Pe!==void 0&&(W.viewport=Pe),g.toneMapping=He}function ml(A,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let B=0,se=A.length;B<se;B++){let ve=A[B],Ae=ve.object,_e=ve.geometry,Ue=ve.group,He=ve.material;He.allowOverride===!0&&W!==null&&(He=W),Ae.layers.test(G.layers)&&lp(Ae,O,G,_e,He,Ue)}}function lp(A,O,G,W,B,se){A.onBeforeRender(g,O,G,W,B,se),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(g,O,G,W,A,se),B.transparent===!0&&B.side===Bt&&B.forceSinglePass===!1?(B.side=yn,B.needsUpdate=!0,g.renderBufferDirect(G,O,W,B,A,se),B.side=si,B.needsUpdate=!0,g.renderBufferDirect(G,O,W,B,A,se),B.side=Bt):g.renderBufferDirect(G,O,W,B,A,se),A.onAfterRender(g,O,G,W,B,se)}function gl(A,O,G){O.isScene!==!0&&(O=he);let W=Se.get(A),B=p.state.lights,se=p.state.shadowsArray,ve=B.state.version,Ae=K.getParameters(A,B.state,se,O,G),_e=K.getProgramCacheKey(Ae),Ue=W.programs;W.environment=A.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(A.isMeshStandardMaterial?kt:qt).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",j),Ue=new Map,W.programs=Ue);let He=Ue.get(_e);if(He!==void 0){if(W.currentProgram===He&&W.lightsStateVersion===ve)return hp(A,Ae),He}else Ae.uniforms=K.getUniforms(A),A.onBeforeCompile(Ae,g),He=K.acquireProgram(Ae,_e),Ue.set(_e,He),W.uniforms=Ae.uniforms;let Pe=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),hp(A,Ae),W.needsLights=Vg(A),W.lightsStateVersion=ve,W.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=He,W.uniformsList=null,He}function cp(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=wa.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function hp(A,O){let G=Se.get(A);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Bg(A,O,G,W,B){O.isScene!==!0&&(O=he),Ye.resetTextureUnits();let se=O.fog,ve=W.isMeshStandardMaterial?O.environment:null,Ae=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:_n,_e=(W.isMeshStandardMaterial?kt:qt).get(W.envMap||ve),Ue=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,He=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pe=!!G.morphAttributes.position,at=!!G.morphAttributes.normal,Tt=!!G.morphAttributes.color,Yt=xs;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Yt=g.toneMapping);let Nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Rt=Nt!==void 0?Nt.length:0,Le=Se.get(W),Ht=p.state.lights;if(Fe===!0&&($===!0||A!==w)){let zn=A===w&&W.id===S;ae.setState(W,A,zn)}let ut=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Ht.state.version||Le.outputColorSpace!==Ae||B.isBatchedMesh&&Le.batching===!1||!B.isBatchedMesh&&Le.batching===!0||B.isBatchedMesh&&Le.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Le.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Le.instancing===!1||!B.isInstancedMesh&&Le.instancing===!0||B.isSkinnedMesh&&Le.skinning===!1||!B.isSkinnedMesh&&Le.skinning===!0||B.isInstancedMesh&&Le.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Le.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Le.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Le.instancingMorph===!1&&B.morphTexture!==null||Le.envMap!==_e||W.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==Ue||Le.vertexTangents!==He||Le.morphTargets!==Pe||Le.morphNormals!==at||Le.morphColors!==Tt||Le.toneMapping!==Yt||Le.morphTargetsCount!==Rt)&&(ut=!0):(ut=!0,Le.__version=W.version);let ei=Le.currentProgram;ut===!0&&(ei=gl(W,O,B));let Br=!1,ti=!1,Wa=!1,Vt=ei.getUniforms(),di=Le.uniforms;if(Me.useProgram(ei.program)&&(Br=!0,ti=!0,Wa=!0),W.id!==S&&(S=W.id,ti=!0),Br||w!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Vt.setValue(D,"projectionMatrix",A.projectionMatrix),Vt.setValue(D,"viewMatrix",A.matrixWorldInverse);let Wn=Vt.map.cameraPosition;Wn!==void 0&&Wn.setValue(D,ee.setFromMatrixPosition(A.matrixWorld)),De.logarithmicDepthBuffer&&Vt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Vt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,ti=!0,Wa=!0)}if(B.isSkinnedMesh){Vt.setOptional(D,B,"bindMatrix"),Vt.setOptional(D,B,"bindMatrixInverse");let zn=B.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Vt.setValue(D,"boneTexture",zn.boneTexture,Ye))}B.isBatchedMesh&&(Vt.setOptional(D,B,"batchingTexture"),Vt.setValue(D,"batchingTexture",B._matricesTexture,Ye),Vt.setOptional(D,B,"batchingIdTexture"),Vt.setValue(D,"batchingIdTexture",B._indirectTexture,Ye),Vt.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Vt.setValue(D,"batchingColorTexture",B._colorsTexture,Ye));let pi=G.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&ie.update(B,G,ei),(ti||Le.receiveShadow!==B.receiveShadow)&&(Le.receiveShadow=B.receiveShadow,Vt.setValue(D,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(di.envMap.value=_e,di.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(di.envMapIntensity.value=O.environmentIntensity),ti&&(Vt.setValue(D,"toneMappingExposure",g.toneMappingExposure),Le.needsLights&&Hg(di,Wa),se&&W.fog===!0&&Q.refreshFogUniforms(di,se),Q.refreshMaterialUniforms(di,W,V,Y,p.state.transmissionRenderTarget[A.id]),wa.upload(D,cp(Le),di,Ye)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(wa.upload(D,cp(Le),di,Ye),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Vt.setValue(D,"center",B.center),Vt.setValue(D,"modelViewMatrix",B.modelViewMatrix),Vt.setValue(D,"normalMatrix",B.normalMatrix),Vt.setValue(D,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let zn=W.uniformsGroups;for(let Wn=0,tu=zn.length;Wn<tu;Wn++){let js=zn[Wn];Be.update(js,ei),Be.bind(js,ei)}}return ei}function Hg(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Vg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,O,G){let W=Se.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Se.get(A.texture).__webglTexture=O,Se.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let G=Se.get(A);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};let Gg=D.createFramebuffer();this.setRenderTarget=function(A,O=0,G=0){R=A,M=O,E=G;let W=!0,B=null,se=!1,ve=!1;if(A){let _e=Se.get(A);if(_e.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(_e.__webglFramebuffer===void 0)Ye.setupRenderTarget(A);else if(_e.__hasExternalTextures)Ye.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Pe=A.depthTexture;if(_e.__boundDepthTexture!==Pe){if(Pe!==null&&Se.has(Pe)&&(A.width!==Pe.image.width||A.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ve=!0);let He=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[O])?B=He[O][G]:B=He[O],se=!0):A.samples>0&&Ye.useMultisampledRTT(A)===!1?B=Se.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?B=He[G]:B=He,C.copy(A.viewport),P.copy(A.scissor),U=A.scissorTest}else C.copy(ge).multiplyScalar(V).floor(),P.copy(Ee).multiplyScalar(V).floor(),U=de;if(G!==0&&(B=Gg),Me.bindFramebuffer(D.FRAMEBUFFER,B)&&W&&Me.drawBuffers(A,B),Me.viewport(C),Me.scissor(P),Me.setScissorTest(U),se){let _e=Se.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,G)}else if(ve){let _e=O;for(let Ue=0;Ue<A.textures.length;Ue++){let He=Se.get(A.textures[Ue]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ue,He.__webglTexture,G,_e)}}else if(A!==null&&G!==0){let _e=Se.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(A,O,G,W,B,se,ve,Ae=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(_e=_e[ve]),_e){Me.bindFramebuffer(D.FRAMEBUFFER,_e);try{let Ue=A.textures[Ae],He=Ue.format,Pe=Ue.type;if(!De.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-W&&G>=0&&G<=A.height-B&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ae),D.readPixels(O,G,W,B,Ie.convert(He),Ie.convert(Pe),se))}finally{let Ue=R!==null?Se.get(R).__webglFramebuffer:null;Me.bindFramebuffer(D.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,O,G,W,B,se,ve,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(_e=_e[ve]),_e)if(O>=0&&O<=A.width-W&&G>=0&&G<=A.height-B){Me.bindFramebuffer(D.FRAMEBUFFER,_e);let Ue=A.textures[Ae],He=Ue.format,Pe=Ue.type;if(!De.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.bufferData(D.PIXEL_PACK_BUFFER,se.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ae),D.readPixels(O,G,W,B,Ie.convert(He),Ie.convert(Pe),0);let Tt=R!==null?Se.get(R).__webglFramebuffer:null;Me.bindFramebuffer(D.FRAMEBUFFER,Tt);let Yt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await D0(D,Yt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,se),D.deleteBuffer(at),D.deleteSync(Yt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,G=0){let W=Math.pow(2,-G),B=Math.floor(A.image.width*W),se=Math.floor(A.image.height*W),ve=O!==null?O.x:0,Ae=O!==null?O.y:0;Ye.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,ve,Ae,B,se),Me.unbindTexture()};let Wg=D.createFramebuffer(),$g=D.createFramebuffer();this.copyTextureToTexture=function(A,O,G=null,W=null,B=0,se=null){se===null&&(B!==0?(aa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=B,B=0):se=0);let ve,Ae,_e,Ue,He,Pe,at,Tt,Yt,Nt=A.isCompressedTexture?A.mipmaps[se]:A.image;if(G!==null)ve=G.max.x-G.min.x,Ae=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,Ue=G.min.x,He=G.min.y,Pe=G.isBox3?G.min.z:0;else{let pi=Math.pow(2,-B);ve=Math.floor(Nt.width*pi),Ae=Math.floor(Nt.height*pi),A.isDataArrayTexture?_e=Nt.depth:A.isData3DTexture?_e=Math.floor(Nt.depth*pi):_e=1,Ue=0,He=0,Pe=0}W!==null?(at=W.x,Tt=W.y,Yt=W.z):(at=0,Tt=0,Yt=0);let Rt=Ie.convert(O.format),Le=Ie.convert(O.type),Ht;O.isData3DTexture?(Ye.setTexture3D(O,0),Ht=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ye.setTexture2DArray(O,0),Ht=D.TEXTURE_2D_ARRAY):(Ye.setTexture2D(O,0),Ht=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let ut=D.getParameter(D.UNPACK_ROW_LENGTH),ei=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Br=D.getParameter(D.UNPACK_SKIP_PIXELS),ti=D.getParameter(D.UNPACK_SKIP_ROWS),Wa=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Nt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Nt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ue),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pe);let Vt=A.isDataArrayTexture||A.isData3DTexture,di=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let pi=Se.get(A),zn=Se.get(O),Wn=Se.get(pi.__renderTarget),tu=Se.get(zn.__renderTarget);Me.bindFramebuffer(D.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,tu.__webglFramebuffer);for(let js=0;js<_e;js++)Vt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,B,Pe+js),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(O).__webglTexture,se,Yt+js)),D.blitFramebuffer(Ue,He,ve,Ae,at,Tt,ve,Ae,D.DEPTH_BUFFER_BIT,D.NEAREST);Me.bindFramebuffer(D.READ_FRAMEBUFFER,null),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||Se.has(A)){let pi=Se.get(A),zn=Se.get(O);Me.bindFramebuffer(D.READ_FRAMEBUFFER,Wg),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,$g);for(let Wn=0;Wn<_e;Wn++)Vt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pi.__webglTexture,B,Pe+Wn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pi.__webglTexture,B),di?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,zn.__webglTexture,se,Yt+Wn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,zn.__webglTexture,se),B!==0?D.blitFramebuffer(Ue,He,ve,Ae,at,Tt,ve,Ae,D.COLOR_BUFFER_BIT,D.NEAREST):di?D.copyTexSubImage3D(Ht,se,at,Tt,Yt+Wn,Ue,He,ve,Ae):D.copyTexSubImage2D(Ht,se,at,Tt,Ue,He,ve,Ae);Me.bindFramebuffer(D.READ_FRAMEBUFFER,null),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else di?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ht,se,at,Tt,Yt,ve,Ae,_e,Rt,Le,Nt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ht,se,at,Tt,Yt,ve,Ae,_e,Rt,Nt.data):D.texSubImage3D(Ht,se,at,Tt,Yt,ve,Ae,_e,Rt,Le,Nt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,se,at,Tt,ve,Ae,Rt,Le,Nt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,se,at,Tt,Nt.width,Nt.height,Rt,Nt.data):D.texSubImage2D(D.TEXTURE_2D,se,at,Tt,ve,Ae,Rt,Le,Nt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ut),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ei),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Br),D.pixelStorei(D.UNPACK_SKIP_ROWS,ti),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wa),se===0&&O.generateMipmaps&&D.generateMipmap(Ht),Me.unbindTexture()},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&Ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ye.setTextureCube(A,0):A.isData3DTexture?Ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ye.setTexture2DArray(A,0):Ye.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){M=0,E=0,R=null,Me.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var um=Qe;um.lights_fragment_begin=um.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )",`#if defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS == 3 ) && defined( RE_Direct )
	getDirectionalLightInfo( directionalLights[ 0 ], directLight );
	if ( receiveShadow ) {
		vec3 ks0 = vDirectionalShadowCoord[ 0 ].xyz / vDirectionalShadowCoord[ 0 ].w, ks1 = vDirectionalShadowCoord[ 1 ].xyz / vDirectionalShadowCoord[ 1 ].w, ks2 = vDirectionalShadowCoord[ 2 ].xyz / vDirectionalShadowCoord[ 2 ].w;
		vec2 kd0 = abs( ks0.xy - 0.5 ), kd1 = abs( ks1.xy - 0.5 ), kd2 = abs( ks2.xy - 0.5 );
		float ka = smoothstep( 0.42, 0.485, max( kd0.x, kd0.y ) ), kb = smoothstep( 0.42, 0.485, max( kd1.x, kd1.y ) ), kc = smoothstep( 0.4, 0.49, max( kd2.x, kd2.y ) );
		float schattenwert = 1.0;
		if ( kc < 1.0 && kb > 0.0 ) schattenwert = mix( getShadow( directionalShadowMap[ 2 ], directionalLightShadows[ 2 ].shadowMapSize, 1.0, directionalLightShadows[ 2 ].shadowBias, 1.0, vDirectionalShadowCoord[ 2 ] ), 1.0, kc );
		if ( kb < 1.0 && ka > 0.0 ) schattenwert = mix( getShadow( directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, 1.0, directionalLightShadows[ 1 ].shadowBias, 1.0, vDirectionalShadowCoord[ 1 ] ), schattenwert, kb );
		if ( ka < 1.0 ) schattenwert = mix( getShadow( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, 1.0, directionalLightShadows[ 0 ].shadowBias, 1.0, vDirectionalShadowCoord[ 0 ] ), schattenwert, ka );
		directLight.color *= schattenwert;
	}
	RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#elif ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`);var fm=[null,[1024,[38]],[2048,[52]],[2048,[20,70,250]],[3072,[22,80,330]],[4096,[24,95,420]]];var Aa=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Tb=new zi(-1,1,1,-1,0,1),Af=class extends ht{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},Ab=new Af,Ra=class{constructor(e){this._mesh=new xe(Ab,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Tb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Bs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var dm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ca=class i extends Aa{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ft(r,a,{type:Kt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ft(r,a,{type:Kt});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new ft(r,a,{type:Kt});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=dm;this.highPassUniforms=Ln.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ot({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ln.clone(Bs.uniforms),this.blendMaterial=new ot({uniforms:this.copyUniforms,vertexShader:Bs.vertexShader,fragmentShader:Bs.fragmentShader,blending:jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new le,this._oldClearAlpha=1,this._basic=new Ot,this._fsQuad=new Ra(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ot({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new ot({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ca.BlurDirectionX=new be(1,0);Ca.BlurDirectionY=new be(0,1);var Vo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new be},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Re},cameraProjectionMatrixInverse:{value:new Re},cameraWorldMatrix:{value:new Re},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Go={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},oh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function pm(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Rb(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],l=2*Math.PI*o/n,c=new I(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new Pn(s,e,e);return r.wrapS=an,r.wrapT=an,r.needsUpdate=!0,r}function Rb(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}var Wo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Rf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new be},cameraProjectionMatrixInverse:{value:new Re},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Rf(i,e,t){let n=Cb(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function Cb(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new I(Math.cos(r),Math.sin(r),a))}return n}var lh=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,v=e-f,x=t-d,m,p;v>x?(m=1,p=0):(m=0,p=1);let y=v-m+h,b=x-p+h,g=v-1+2*h,_=x-1+2*h,M=l&255,E=c&255,R=this.perm[M+this.perm[E]]%12,S=this.perm[M+m+this.perm[E+p]]%12,w=this.perm[M+1+this.perm[E+1]]%12,C=.5-v*v-x*x;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[R],v,x));let P=.5-y*y-b*b;P<0?s=0:(P*=P,s=P*P*this._dot(this.grad3[S],y,b));let U=.5-g*g-_*_;return U<0?r=0:(U*=U,r=U*U*this._dot(this.grad3[w],g,_)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),f=Math.floor(n+c),d=1/6,v=(h+u+f)*d,x=h-v,m=u-v,p=f-v,y=e-x,b=t-m,g=n-p,_,M,E,R,S,w;y>=b?b>=g?(_=1,M=0,E=0,R=1,S=1,w=0):y>=g?(_=1,M=0,E=0,R=1,S=0,w=1):(_=0,M=0,E=1,R=1,S=0,w=1):b<g?(_=0,M=0,E=1,R=0,S=1,w=1):y<g?(_=0,M=1,E=0,R=0,S=1,w=1):(_=0,M=1,E=0,R=1,S=1,w=0);let C=y-_+d,P=b-M+d,U=g-E+d,F=y-R+2*d,L=b-S+2*d,N=g-w+2*d,Y=y-1+3*d,V=b-1+3*d,J=g-1+3*d,re=h&255,ge=u&255,Ee=f&255,de=this.perm[re+this.perm[ge+this.perm[Ee]]]%12,Oe=this.perm[re+_+this.perm[ge+M+this.perm[Ee+E]]]%12,Fe=this.perm[re+R+this.perm[ge+S+this.perm[Ee+w]]]%12,$=this.perm[re+1+this.perm[ge+1+this.perm[Ee+1]]]%12,Z=.6-y*y-b*b-g*g;Z<0?s=0:(Z*=Z,s=Z*Z*this._dot3(this.grad3[de],y,b,g));let ee=.6-C*C-P*P-U*U;ee<0?r=0:(ee*=ee,r=ee*ee*this._dot3(this.grad3[Oe],C,P,U));let pe=.6-F*F-L*L-N*N;pe<0?a=0:(pe*=pe,a=pe*pe*this._dot3(this.grad3[Fe],F,L,N));let he=.6-Y*Y-V*V-J*J;return he<0?o=0:(he*=he,o=he*he*this._dot3(this.grad3[$],Y,V,J)),32*(s+r+a+o)}noise4d(e,t,n,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,f,d,v,x=(e+t+n+s)*l,m=Math.floor(e+x),p=Math.floor(t+x),y=Math.floor(n+x),b=Math.floor(s+x),g=(m+p+y+b)*c,_=m-g,M=p-g,E=y-g,R=b-g,S=e-_,w=t-M,C=n-E,P=s-R,U=S>w?32:0,F=S>C?16:0,L=w>C?8:0,N=S>P?4:0,Y=w>P?2:0,V=C>P?1:0,J=U+F+L+N+Y+V,re=a[J][0]>=3?1:0,ge=a[J][1]>=3?1:0,Ee=a[J][2]>=3?1:0,de=a[J][3]>=3?1:0,Oe=a[J][0]>=2?1:0,Fe=a[J][1]>=2?1:0,$=a[J][2]>=2?1:0,Z=a[J][3]>=2?1:0,ee=a[J][0]>=1?1:0,pe=a[J][1]>=1?1:0,he=a[J][2]>=1?1:0,$e=a[J][3]>=1?1:0,It=S-re+c,D=w-ge+c,ct=C-Ee+c,Ve=P-de+c,De=S-Oe+2*c,Me=w-Fe+2*c,Et=C-$+2*c,Se=P-Z+2*c,Ye=S-ee+3*c,qt=w-pe+3*c,kt=C-he+3*c,z=P-$e+3*c,T=S-1+4*c,H=w-1+4*c,K=C-1+4*c,Q=P-1+4*c,q=m&255,Te=p&255,ae=y&255,ye=b&255,ze=o[q+o[Te+o[ae+o[ye]]]]%32,ie=o[q+re+o[Te+ge+o[ae+Ee+o[ye+de]]]]%32,me=o[q+Oe+o[Te+Fe+o[ae+$+o[ye+Z]]]]%32,ke=o[q+ee+o[Te+pe+o[ae+he+o[ye+$e]]]]%32,Ie=o[q+1+o[Te+1+o[ae+1+o[ye+1]]]]%32,ue=.6-S*S-w*w-C*C-P*P;ue<0?h=0:(ue*=ue,h=ue*ue*this._dot4(r[ze],S,w,C,P));let Be=.6-It*It-D*D-ct*ct-Ve*Ve;Be<0?u=0:(Be*=Be,u=Be*Be*this._dot4(r[ie],It,D,ct,Ve));let k=.6-De*De-Me*Me-Et*Et-Se*Se;k<0?f=0:(k*=k,f=k*k*this._dot4(r[me],De,Me,Et,Se));let te=.6-Ye*Ye-qt*qt-kt*kt-z*z;te<0?d=0:(te*=te,d=te*te*this._dot4(r[ke],Ye,qt,kt,z));let oe=.6-T*T-H*H-K*K-Q*Q;return oe<0?v=0:(oe*=oe,v=oe*oe*this._dot4(r[Ie],T,H,K,Q)),27*(h+u+f+d+v)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var $o=class i extends Aa{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=pm(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ft(this.width,this.height,{type:Kt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ot({defines:Object.assign({},Vo.defines),uniforms:Ln.clone(Vo.uniforms),vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader,blending:gn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new yo,this.normalMaterial.blending=gn,this.pdMaterial=new ot({defines:Object.assign({},Wo.defines),uniforms:Ln.clone(Wo.uniforms),vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ot({defines:Object.assign({},Go.defines),uniforms:Ln.clone(Go.uniforms),vertexShader:Go.vertexShader,fragmentShader:Go.fragmentShader,blending:gn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ot({uniforms:Ln.clone(Bs.uniforms),vertexShader:Bs.vertexShader,fragmentShader:Bs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:zo,blendDst:xr,blendEquation:ri,blendSrcAlpha:Co,blendDstAlpha:xr,blendEquationAlpha:ri}),this.blendMaterial=new ot({uniforms:Ln.clone(oh.uniforms),vertexShader:oh.vertexShader,fragmentShader:oh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:va,blendSrc:zo,blendDst:xr,blendEquation:ri,blendSrcAlpha:Co,blendDstAlpha:xr,blendEquationAlpha:ri}),this._fsQuad=new Ra(null),this._originalClearColor=new le,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new ds,this.depthTexture.format=Os,this.depthTexture.type=Fs,this.normalRenderTarget=new ft(this.width,this.height,{minFilter:Gt,magFilter:Gt,type:Kt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Rf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=gn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new lh,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;s[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new Pn(s,e,e,xn,oi);return r.wrapS=an,r.wrapT=an,r.needsUpdate=!0,r}};$o.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Cf={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new be(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var tn={uDetail:{value:null},uZeit:{value:0},uRand:{value:.35},uSturm:{value:new Ke(0,0,99999,0)}},zb="1.0,14.0,8.0,9.0,5.0,3.0,0.7,1.0,0.7,0.35,0.55,0.9,1.1,0.33,0.5,0.6,5.0",Ib="1.0,7.0,6.0,7.0,5.0,3.0,3.0,1.0,1.0,1.0,1.0,2.0,2.0,1.0,1.0,1.0,1.0",Pb=`
attribute vec4 farbe;
attribute vec2 stoff;
flat varying int vStoff;
varying float vGlut;
varying vec4 vFarbe;
varying vec3 vOrt;
varying vec3 vOrtN;
varying vec3 vTx;
varying vec3 vTy;
`,Db=`
precision highp sampler2DArray;
uniform sampler2DArray uDetail;
uniform float uZeit;
uniform float uRand;
flat varying int vStoff;
varying float vGlut;
varying vec4 vFarbe;
varying vec3 vOrt;
varying vec3 vOrtN;
varying vec3 vTx;
varying vec3 vTy;
vec4 gDetail;
vec3 gBasis1;
vec3 gBasis2;
const float DICHTE[17] = float[17](${zb});
const float FEIN[17] = float[17](${Ib});
`;function Lb(i,{fein:e=!1,wind:t=0,blitz:n=!1,bild:s=null,schuh:r=!1,lack:a=!1}={}){i.onBeforeCompile=l=>{l.uniforms.uDetail=tn.uDetail,l.uniforms.uZeit=tn.uZeit,l.uniforms.uRand=tn.uRand,s&&(l.uniforms.uBild={value:s}),n&&(l.uniforms.uBlitz=i.userData.blitz||(i.userData.blitz={value:new Ke(1,1,1,0)})),r&&(l.uniforms.uSchuh=i.userData.schuh||(i.userData.schuh={value:new Ke(1,1,1,0)})),a&&(l.uniforms.uLack=i.userData.lack||(i.userData.lack={value:new Ke(1,1,1,-1)})),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${Pb}
uniform float uZeit;${s?"attribute vec2 bildort; varying vec2 vBild;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vStoff = int(stoff.x + 0.5);
        vGlut = stoff.y * 0.01;
        vFarbe = vec4(pow(farbe.rgb, vec3(2.2)), farbe.a);
        vOrt = position;
        ${s?"vBild = bildort;":""}
        vOrtN = normal;
        vec3 tx = vec3(1.0, 0.0, 0.0);
        vec3 ty = vec3(0.0, 1.0, 0.0);
        #ifdef USE_SKINNING
          mat4 sm = bindMatrixInverse * (skinWeight.x * boneMatX + skinWeight.y * boneMatY + skinWeight.z * boneMatZ + skinWeight.w * boneMatW) * bindMatrix;
          tx = mat3(sm) * tx;
          ty = mat3(sm) * ty;
        #endif
        #ifdef USE_BATCHING
          tx = mat3(batchingMatrix) * tx;
          ty = mat3(batchingMatrix) * ty;
        #endif
        #ifdef USE_INSTANCING
          tx = mat3(instanceMatrix) * tx;
          ty = mat3(instanceMatrix) * ty;
        #endif
        vTx = normalize(normalMatrix * tx);
        vTy = normalize(normalMatrix * ty);
        ${t?`
        float schwung = vStoff == 12 ? 1.0 : (vStoff == 11 ? 0.25 : 0.0);
        if (schwung > 0.0) {
          vec3 wo = vec3(0.0);
          #ifdef USE_BATCHING
            wo = batchingMatrix[3].xyz;
          #endif
          float wh = max(transformed.y - 0.6, 0.0) * ${t.toFixed(3)} * schwung;
          transformed.x += sin(uZeit * 1.6 + wo.x * 0.35 + transformed.y * 0.7) * wh;
          transformed.z += cos(uZeit * 1.25 + wo.z * 0.35 + transformed.x * 0.9) * wh * 0.7;
        }`:""}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
${Db}${n?"uniform vec4 uBlitz;":""}${r?"uniform vec4 uSchuh;":""}${a?"uniform vec4 uLack;":""}${s?"uniform sampler2D uBild; varying vec2 vBild;":""}`).replace("#include <map_fragment>",`
        ${t?"if (vStoff == 12) { float nah = length(vViewPosition); if (nah < 4.4 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) > smoothstep(1.8, 4.4, nah)) discard; }":""}
        vec3 an = abs(vOrtN);
        float dd = ${e?"DICHTE[vStoff] * FEIN[vStoff]":"DICHTE[vStoff]"};
        vec2 duv;
        if (an.y > an.x && an.y > an.z) { duv = vOrt.xz; gBasis1 = vTx; gBasis2 = cross(vTx, vTy); }
        else if (an.x > an.z) { duv = vOrt.zy; gBasis1 = cross(vTx, vTy); gBasis2 = vTy; }
        else { duv = vOrt.xy; gBasis1 = vTx; gBasis2 = vTy; }
        gDetail = texture(uDetail, vec3(duv * dd, float(vStoff)));
        diffuseColor.rgb = vFarbe.rgb * (gDetail.b * 1.4167) * diffuse;
        ${s?"if (vBild.x + vBild.y > 1e-5) diffuseColor.rgb *= texture2D(uBild, vBild).rgb;":""}
        ${r?`if (uSchuh.a > 0.0 && vOrt.y < 0.105) {
          float hell = dot(diffuseColor.rgb, vec3(0.35, 0.5, 0.15));
          diffuseColor.rgb = vOrt.y < 0.022 ? diffuseColor.rgb : uSchuh.rgb * (0.45 + 0.75 * sqrt(hell));
        }`:""}
        ${a?`float glanzlack = 0.0;
        if (uLack.a >= 0.0) {
          float hell = dot(diffuseColor.rgb, vec3(0.35, 0.5, 0.15));
          float m = 1.0;
          vec3 zweit = uLack.rgb * 0.25;
          if (uLack.a > 5.5) {
            vec2 g = vOrt.zy * vec2(26.0, 30.0) + vec2(0.0, vOrt.x * 9.0), zelle = floor(g), rest = fract(g) - 0.5;
            float wurf = fract(sin(dot(zelle, vec2(12.9898, 78.233))) * 43758.5453);
            float schliff = abs(rest.x + rest.y * (wurf - 0.5) * 2.4);
            m = clamp(0.35 + 0.65 * fract(wurf * 7.0 + schliff * 1.6), 0.0, 1.0);
            zweit = uLack.rgb * 0.10;
            glanzlack = pow(max(0.0, 1.0 - schliff * 2.6), 6.0) * step(0.55, wurf) * (0.55 + 0.45 * sin(uZeit * 2.2 + wurf * 40.0));
          } else if (uLack.a > 4.5) {
            float lauf = vOrt.z * 7.0, zack = abs(fract(lauf * 0.9) - 0.5) * 0.055 + abs(fract(lauf * 2.3 + 0.3) - 0.5) * 0.022;
            float linie = abs(vOrt.y - 0.012 - zack), zweig = abs(vOrt.y + 0.030 - abs(fract(lauf * 1.4 + 0.6) - 0.5) * 0.050);
            float hellauf = smoothstep(0.0075, 0.0015, linie) + 0.7 * smoothstep(0.0055, 0.0010, zweig);
            m = clamp(hellauf + smoothstep(0.030, 0.0, linie) * 0.30, 0.0, 1.0);
            zweit = vec3(0.012, 0.022, 0.075);
            glanzlack = hellauf * (0.75 + 0.45 * sin(uZeit * 9.0 + vOrt.z * 30.0) * sin(uZeit * 5.3));
          } else if (uLack.a > 3.5) m = step(0.5, fract((vOrt.z + vOrt.y) * 9.0));
          else if (uLack.a > 2.5) m = step(0.5, texture(uDetail, vec3(vOrt.zy * 2.6, 15.0)).b * 1.3);
          else if (uLack.a > 1.5) m = smoothstep(0.2, 0.9, abs(sin(vOrt.z * 38.0 + vOrt.y * 60.0) * sin(vOrt.z * 21.0 - vOrt.y * 74.0)) + 0.15);
          else if (uLack.a > 0.5) m = smoothstep(0.52, 0.66, texture(uDetail, vec3(vOrt.zy * 1.9 + vec2(uZeit * 0.02, 0.0), 13.0)).b * 1.4);
          diffuseColor.rgb = mix(zweit, uLack.rgb, m) * (0.5 + 0.9 * sqrt(hell));
        }`:""}
        diffuseColor.rgb *= mix(vec3(0.62, 0.60, 0.74), vec3(1.0), smoothstep(0.0, 1.0, vFarbe.a));`).replace("#include <color_fragment>",`#if defined( USE_COLOR )
if (vStoff == 7 || vStoff == 8 || vStoff == 10 || vStoff == 14) diffuseColor.rgb *= vColor.rgb;
#endif`).replace("#include <roughnessmap_fragment>",`float roughnessFactor = clamp(gDetail.a, 0.05, 1.0);${t?"bool glas = vStoff == 0 && vGlut < 0.01 && vFarbe.b > vFarbe.r * 1.5; if (glas) roughnessFactor = 0.07;":""}`).replace("#include <metalnessmap_fragment>",`float metalnessFactor = vStoff == 5 ? 0.72 : (vStoff == 14 ? 0.35 : (vStoff == 16 ? 0.6 : 0.0));${t?"if (glas) { metalnessFactor = 0.55; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.55, 0.75, 0.9), 0.35); }":""}`).replace("#include <normal_fragment_maps>",`
        if (!(dot(normal, normal) > 0.25)) normal = normalize(vViewPosition);
        vec2 dn = (gDetail.rg * 2.0 - 1.0);
        if (vStoff > 0) { vec3 nn = normal + (gBasis1 * dn.x + gBasis2 * dn.y) * 0.9; if (dot(nn, nn) > 0.01) normal = normalize(nn); }`).replace("#include <emissivemap_fragment>",`
        totalEmissiveRadiance += vFarbe.rgb * vGlut * (0.9 + 0.1 * sin(uZeit * 3.0));
        ${t?"if (glas) { float hs = vOrt.x + vOrt.z + vOrt.y * 0.8; float st = smoothstep(0.0, 0.02, fract(hs * 0.62) - 0.34) * smoothstep(0.02, 0.0, fract(hs * 0.62) - 0.52) + smoothstep(0.0, 0.02, fract(hs * 0.62) - 0.57) * smoothstep(0.02, 0.0, fract(hs * 0.62) - 0.61); vec3 rs = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); totalEmissiveRadiance += mix(vec3(0.16, 0.24, 0.26), vec3(0.20, 0.42, 0.72), smoothstep(-0.05, 0.45, rs.y)) * (0.45 + st * 0.55); }":""}
        ${a?"totalEmissiveRadiance += uLack.rgb * glanzlack * 1.6;":""}
        ${n?"totalEmissiveRadiance += uBlitz.rgb * uBlitz.a;":""}`).replace("#include <aomap_fragment>",`
        float schatt = mix(0.35, 1.0, vFarbe.a);
        reflectedLight.indirectDiffuse *= schatt;
        reflectedLight.indirectSpecular *= schatt;
        #if NUM_DIR_LIGHTS > 0
          if (vStoff == 12) reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.15, 1.25, 0.45) * directionalLights[0].color * pow(clamp(dot(-normalize(vViewPosition), directionalLights[0].direction), 0.0, 1.0), 3.0) * 0.32 * vFarbe.a;
        #endif
        reflectedLight.directDiffuse *= mix(0.8, 1.0, vFarbe.a);
        float randL = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
        reflectedLight.indirectDiffuse += diffuseColor.rgb * randL * uRand * schatt * (0.55 + 0.45 * normal.y);`)};let o=i.onBeforeCompile;return i.onBeforeCompile=l=>{o(l),l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`if (!(outgoingLight.r >= 0.0 && outgoingLight.g >= 0.0 && outgoingLight.b >= 0.0)) outgoingLight = diffuseColor.rgb * 0.5;
outgoingLight = min(outgoingLight, vec3(40.0));
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>`stoff-${e}-${t}-${n}-${!!s}-${r}-${a}`,i}function Pi(i={}){let e=new mn({color:16777215,roughness:1,metalness:1,transparent:!!i.durchsichtig,opacity:i.deck??1,side:i.beidseitig?Bt:si});return e.envMapIntensity=i.umgebung??.8,Lb(e,i)}function ch(i){return i.attributes.color&&(i.setAttribute("farbe",i.attributes.color),i.deleteAttribute("color")),i.attributes.uv&&(i.setAttribute("stoff",i.attributes.uv),i.deleteAttribute("uv")),i.attributes.uv1&&(i.setAttribute("bildort",i.attributes.uv1),i.deleteAttribute("uv1")),i}var hh=18,kb=[.55,.92,.62,.5,.52,.34,.78,.9,.94,.9,.74,.95,.72,.92,.5,.97,.24,.1],Nb=[0,.5,.35,1.2,.9,.35,1.5,2.6,.8,1.2,2.6,3.4,2,3.2,3.4,1.7,3.2,1.6],Ub="out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.0,1.0);}",Fb=`precision highp float;precision highp int;in vec2 vU;out vec4 aus;const int uL=SCHICHT;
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
aus=vec4(h,al,ra,1.0);}`,Ob=`precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uM;uniform float uK,uR,uG;
float hh(ivec2 p){int g=int(uG);return texelFetch(uM,ivec2((p.x+g)%g,(p.y+g)%g),0).r;}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 m=texelFetch(uM,p,0);vec2 d=vec2(hh(p+ivec2(1,0))-hh(p-ivec2(1,0)),hh(p+ivec2(0,1))-hh(p-ivec2(0,1)))*uK*uG/256.0;vec3 n=normalize(vec3(-d,1.0));
aus=vec4(n.xy*0.5+0.5,clamp(m.g*0.7059,0.0,1.0),clamp(uR+m.b,0.04,1.0));}`,Bb=`precision highp float;precision highp int;in vec2 vU;out vec4 aus;uniform float uZ;
uvec3 mi(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 z3(ivec3 c,int n){c=ivec3(((c.x%n)+n)%n,((c.y%n)+n)%n,((c.z%n)+n)%n);return vec3(mi(uvec3(c)+uint(n)*17u))/4294967295.0;}
float pn(vec3 u,int n){vec3 p=u*float(n),i=floor(p),f=p-i,q=f*f*f*(f*(f*6.0-15.0)+10.0);ivec3 c=ivec3(i);float s[8];for(int k=0;k<8;k++){ivec3 o=ivec3(k&1,(k>>1)&1,k>>2);s[k]=dot(z3(c+o,n)*2.0-1.0,f-vec3(o));}
return 0.5+0.62*mix(mix(mix(s[0],s[1],q.x),mix(s[2],s[3],q.x),q.y),mix(mix(s[4],s[5],q.x),mix(s[6],s[7],q.x),q.y),q.z);}
float wo(vec3 u,int n){vec3 p=u*float(n),i=floor(p),f=p-i;float a=9.0;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 d=vec3(x,y,z)+z3(ivec3(i)+ivec3(x,y,z),n)-f;a=min(a,dot(d,d));}return 1.0-min(1.0,sqrt(a));}
void main(){vec3 p=vec3(vU,uZ);float a=wo(p,4)*0.6+wo(p,8)*0.27+wo(p,16)*0.13,b=pn(p,3)*0.55+pn(p,6)*0.28+pn(p,12)*0.17;float c=wo(p,8)*0.55+wo(p,16)*0.3+wo(p,32)*0.15;float m=mix(b,a,0.55)*1.25-0.12;aus=vec4(clamp((m-0.31)*2.7,0.0,1.0),clamp((c-0.2)*1.9,0.0,1.0),clamp((b-0.33)*2.9,0.0,1.0),1.0);}`,Yi=(i,e)=>new ot({glslVersion:Bo,vertexShader:Ub,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1}),Di=null;function mm(){return Di||(Di={s:new Ci,k:new zi(-1,1,1,-1,0,1),n:new xe(new Yn(2,2))},Di.n.frustumCulled=!1,Di.s.add(Di.n)),Di}function Hb(i,e,t){let n=i.getRenderTarget();mm().n.material=e,i.setRenderTarget(t),i.compile(Di.s,Di.k),i.setRenderTarget(n)}function xi(i,e,t,n=0){mm();let s=i.getRenderTarget(),r=i.autoClear,a=i.shadowMap.autoUpdate;i.autoClear=!1,i.shadowMap.autoUpdate=!1,Di.n.material=e,i.setRenderTarget(t,n),i.render(Di.s,Di.k),i.setRenderTarget(s),i.autoClear=r,i.shadowMap.autoUpdate=a}function gm(i,e=1024){let t=new ft(e,e,{type:Kt,depthBuffer:!1,minFilter:Gt,magFilter:Gt}),n=new so(e,e,hh,{depthBuffer:!1}),s=n.texture;Object.assign(s,{wrapS:an,wrapT:an,minFilter:Dn,magFilter:en,generateMipmaps:!1,anisotropy:Math.min(e>=1024?16:8,i.capabilities.getMaxAnisotropy())});let r=Array.from({length:hh},(o,l)=>Yi(Fb.replace("SCHICHT",l),{})),a=Yi(Ob,{uM:{value:t.texture},uK:{value:0},uR:{value:0},uG:{value:e}});for(let o of[...r,a])Hb(i,o,t);for(let o=0;o<hh;o++)a.uniforms.uK.value=Nb[o],a.uniforms.uR.value=kb[o],xi(i,r[o],t),s.generateMipmaps=o===hh-1,xi(i,a,n,o);t.dispose();for(let o of r)o.dispose();return a.dispose(),s.weg=()=>n.dispose(),s}var zf=null;function vm(i){if(zf)return zf;let e=64,t=new ao(e,e,e,{depthBuffer:!1});Object.assign(t.texture,{wrapS:an,wrapT:an,wrapR:an,minFilter:en,magFilter:en});let n=Yi(Bb,{uZ:{value:0}});for(let s=0;s<e;s++)n.uniforms.uZ.value=(s+.5)/e,xi(i,n,t,s);return n.dispose(),zf=t.texture}var uh={niedrig:{skala:.85,schatten:1,sicht:220,gras:4500,texturen:256,kanten:"fxaa",nachbearbeitung:!1,partikel:.5,verdeckung:!1,figuren:1,detail:.9,himmel:0,strahlen:!1,spiegel:!1},mittel:{skala:1,schatten:2,sicht:340,gras:14e3,texturen:512,kanten:"msaa",nachbearbeitung:!0,partikel:.8,verdeckung:!1,figuren:2,detail:1.4,himmel:1,strahlen:!1,spiegel:!1},hoch:{skala:1,schatten:3,sicht:520,gras:4e4,texturen:1024,kanten:"msaa",nachbearbeitung:!0,partikel:1.1,verdeckung:!1,figuren:2,detail:2,himmel:1,strahlen:!0,spiegel:!1},episch:{skala:1,schatten:4,sicht:760,gras:9e4,texturen:1024,kanten:"msaa",nachbearbeitung:!0,partikel:1.4,verdeckung:!0,figuren:3,detail:3,himmel:2,strahlen:!0,spiegel:!1},maximal:{skala:1,schatten:5,sicht:1100,gras:26e4,texturen:2048,kanten:"msaa8",nachbearbeitung:!0,partikel:2,verdeckung:!0,figuren:4,detail:5,himmel:3,strahlen:!0,spiegel:!0}},xm=5,_m={3:{modus:"krone",umbauLos:!0},4:{umbauLos:!0}},Vb={stufe:"maximal",fenster:"fenster",vsync:!0,grenze:0,automatik:!1,sensX:.188,sensY:.188,sensZiel:1,sensFern:1,sensBau:1.2,sensUmbau:1.7,umbauLos:!0,umkehren:!1,blickfeld:80,tasten:{},gesamt:.7,effekte:1,musik:.5,fps:!1,schwere:0,modus:"krone",privat:!0},ym="sturmkrone.einstellungen",za=null;function Xe(){if(za)return za;let i={};try{i=JSON.parse(localStorage.getItem(ym))||{}}catch{}return i.fassung!==xm&&(i=_m[i.fassung]?{...i,..._m[i.fassung]}:Object.fromEntries(["gesamt","effekte","musik","fps","fenster","privat"].filter(e=>e in i).map(e=>[e,i[e]]))),za={...uh.maximal,...Vb,...i,fassung:xm},za.neu=!i.stufe,za}function Hs(i){Object.assign(Xe(),i);let{neu:e,...t}=za;localStorage.setItem(ym,JSON.stringify(t))}function fh(i){Hs({...uh[i],stufe:i})}var If=i=>2*Math.atan(Math.tan(i*Math.PI/360)*9/16)*180/Math.PI;var Gb="precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB;bool gut(vec3 c){return c.r>=0.0&&c.g>=0.0&&c.b>=0.0&&c.r<1e4&&c.g<1e4&&c.b<1e4;}void main(){vec3 c=texture(uB,vU).rgb;if(!gut(c)){vec2 p=1.0/vec2(textureSize(uB,0));c=vec3(0.0);for(int i=0;i<8;i++){float w=float(i)*0.7854;vec3 q=textureLod(uB,vU+vec2(cos(w),sin(w))*p*2.5,0.0).rgb;if(gut(q)){c=q;break;}}}aus=vec4(min(c,vec3(60.0)),1.0);}",Wb="precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB,uT;uniform vec2 uS;uniform float uA;void main(){float d=texture(uT,vU).r;vec2 q=vU-uS;q.x*=uA;vec3 c=min(texture(uB,vU).rgb,vec3(3.0));float m=step(0.99999,d)*exp(-dot(q,q)*7.0);aus=vec4(c*c*m*0.5,1.0);}",$b="precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB;uniform vec2 uS;uniform float uN;void main(){vec2 d=(uS-vU)*uN/16.0;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));vec3 c=vec3(0.0);float g=0.0;for(int i=0;i<16;i++){float w=exp(-float(i)*0.09);c+=texture(uB,vU+d*(float(i)+j)).rgb*w;g+=w;}aus=vec4(c/g,1.0);}",Xb=`precision highp float;in vec2 vU;out vec4 aus;uniform sampler2D uB,uL;uniform vec2 uP;uniform float uStr,uSchaerfe,uFarbe;
vec3 ton(vec3 c){float x=min(c.r,min(c.g,c.b));float o=x<0.08?x-6.25*x*x:0.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<0.76)return c;float d=0.24;float n=1.0-d*d/(p+d-0.76);c*=n/p;float g=1.0-1.0/(0.15*(p-n)+1.0);return mix(c,vec3(n),g);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.0)),vec3(0.41667))-0.055,step(0.0031308,c));}
void main(){vec3 c=texture(uB,vU).rgb;if(uSchaerfe>0.0){vec3 a=texture(uB,vU+vec2(uP.x,0)).rgb,b=texture(uB,vU-vec2(uP.x,0)).rgb,d=texture(uB,vU+vec2(0,uP.y)).rgb,e=texture(uB,vU-vec2(0,uP.y)).rgb;vec3 lo=min(c,min(min(a,b),min(d,e))),ho=max(c,max(max(a,b),max(d,e)));c=clamp(c+(c*4.0-a-b-d-e)*uSchaerfe,lo,ho);}
c+=texture(uL,vU).rgb*uStr;c=srgb(ton(c));if(uFarbe>0.0){float l=dot(c,vec3(0.2126,0.7152,0.0722));c=mix(vec3(l),c,1.0+0.1*uFarbe);c=mix(c,c*c*(3.0-2.0*c),0.2*uFarbe);c*=mix(vec3(0.97,0.99,1.05),vec3(1.03,1.0,0.965),smoothstep(0.1,0.75,l));vec2 q=vU-0.5;c*=1.0-dot(q,q)*0.16*uFarbe;}
float r=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));aus=vec4(clamp(c+(r-0.5)/255.0,0.0,1.0),1.0);}`,dh=class{constructor(e){let t=this.r=new rh({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});t.toneMapping=_c,t.shadowMap.type=cc,t.info.autoReset=!1;let n=t.getContext().getExtension("WEBGL_debug_renderer_info");this.karte=n?String(t.getContext().getParameter(n.UNMASKED_RENDERER_WEBGL)):"";let s=Xe();s.neu&&(fh(/swiftshader|llvmpipe|basic render/i.test(this.karte)?"niedrig":/intel|uhd|iris|vega \d+ |radeon\(tm\) graphics/i.test(this.karte)?"mittel":"maximal"),s.neu=!1);let r={uB:{value:null}};this.m={kopie:Yi(Gb,{uB:{value:null}}),maske:Yi(Wb,{...r,uT:{value:null},uS:{value:new be},uA:{value:1}}),strahl:Yi($b,{uB:{value:null},uS:{value:new be},uN:{value:.5}}),ende:Yi(Xb,{uB:{value:null},uL:{value:null},uP:{value:new be},uStr:{value:0},uSchaerfe:{value:0},uFarbe:{value:1}}),fxaa:new ot({uniforms:Ln.clone(Cf.uniforms),vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:Cf.fragmentShader,depthTest:!1,depthWrite:!1,toneMapped:!1})},this.auto=1,this.lang=0,addEventListener("resize",()=>this.groesse()),this.anwenden()}anwenden(){let e=Xe();this.texgr!==e.texturen&&(tn.uDetail.value?.weg?.(),tn.uDetail.value=gm(this.r,e.texturen),this.texgr=e.texturen),this.r.shadowMap.enabled=e.schatten>0,this.auto=1,this.groesse()}weg(){for(let e of["ziel","rein","a","b","l1","l2"])this[e]?.depthTexture?.dispose(),this[e]?.dispose(),this[e]=null;this.glanz?.dispose(),this.eck?.dispose(),this.glanz=this.eck=this.szene=null}groesse(){this.r.setPixelRatio(Math.min(devicePixelRatio||1,2)*Xe().skala*this.auto),this.r.setSize(innerWidth,innerHeight,!1),this.weg()}aufbauen(e,t){this.weg();let n=Xe(),s=this.r.getDrawingBufferSize(qb),r=s.x,a=s.y,o={type:Kt,depthBuffer:!1};this.szene=e,this.kamera=t,this.einfach=!n.nachbearbeitung&&!n.verdeckung&&!n.strahlen&&n.kanten==="aus",!this.einfach&&(this.ziel=new ft(r,a,{type:Kt,samples:{msaa:4,msaa8:8}[n.kanten]||0,depthTexture:new ds(r,a,Ii)}),this.a=new ft(r,a,o),this.l1=new ft(r>>1,a>>1,o),this.l2=new ft(r>>1,a>>1,o),n.kanten==="fxaa"&&(this.b=new ft(r,a,{depthBuffer:!1})),n.verdeckung&&(this.rein=new ft(r,a,o),this.eck=new $o(e,t,r,a),this.eck.setGBuffer(this.ziel.depthTexture,void 0),this.eck.updateGtaoMaterial({radius:.9,distanceExponent:1.4,thickness:1.2,scale:1.15,samples:n.kanten==="msaa8"?24:16}),this.eck.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16}),this.eck.gtaoMaterial.needsUpdate=this.eck.pdMaterial.needsUpdate=!0),n.nachbearbeitung&&(this.glanz=new Ca(new be(r,a),.2,.6,1.02)))}async vorbereiten(e,t){if(!this.r.extensions.has("KHR_parallel_shader_compile"))return;this.aufbauen(e,t),this.r.setRenderTarget(this.ziel||null);let n=this.r.compileAsync(e,t);this.r.setRenderTarget(null),await Promise.race([n,new Promise(s=>setTimeout(s,15e3))])}sonne(){let e=this.szene.userData.sonne,t=this.kamera;if(!e)return 0;t.getWorldDirection(Xo);let n=Xo.dot(e);return n<.12?0:(Xo.copy(t.position).addScaledVector(e,500).project(t),this.m.maske.uniforms.uS.value.set(Xo.x*.5+.5,Xo.y*.5+.5),this.m.strahl.uniforms.uS.value.copy(this.m.maske.uniforms.uS.value),Math.min(1,(n-.12)*1.8))}zeichnen(e,t,n){let s=innerWidth/innerHeight,r=this.r,a=Xe(),o=this.m;if(t.aspect!==s&&(t.aspect=s,t.updateProjectionMatrix()),(e!==this.szene||t!==this.kamera)&&this.aufbauen(e,t),r.info.reset(),this.einfach)r.render(e,t);else{r.setRenderTarget(this.ziel),r.render(e,t),r.setRenderTarget(null),o.kopie.uniforms.uB.value=this.ziel.texture,xi(r,o.kopie,this.rein||this.a),this.eck&&this.eck.render(r,this.a,this.rein),this.glanz&&this.glanz.render(r,null,this.a,n,!1);let l=a.strahlen?this.sonne():0;if(l){o.maske.uniforms.uB.value=(this.rein||this.a).texture,o.maske.uniforms.uT.value=this.ziel.depthTexture,o.maske.uniforms.uA.value=s,xi(r,o.maske,this.l1);for(let h of[.32,.6])o.strahl.uniforms.uB.value=this.l1.texture,o.strahl.uniforms.uN.value=h,xi(r,o.strahl,this.l2),[this.l1,this.l2]=[this.l2,this.l1]}let c=o.ende.uniforms;c.uB.value=this.a.texture,c.uL.value=this.l1.texture,c.uStr.value=l*.34,c.uP.value.set(1/this.a.width,1/this.a.height),c.uSchaerfe.value=a.nachbearbeitung?.1:0,c.uFarbe.value=a.nachbearbeitung?1:0,xi(r,o.ende,this.b),this.b&&(o.fxaa.uniforms.tDiffuse.value=this.b.texture,o.fxaa.uniforms.resolution.value.copy(c.uP.value),xi(r,o.fxaa,null))}a.automatik&&(this.lang+=(n>1/32?1:n<1/50?-.4:0)-this.lang*.01,this.lang>45&&this.auto>.6?(this.auto=Math.max(.6,this.auto-.1),this.lang=0,this.groesse()):this.lang<-120&&this.auto<1&&(this.auto=Math.min(1,this.auto+.05),this.lang=0,this.groesse()),this.lang=Math.max(-130,this.lang))}},qb=new be,Xo=new I;function Vs(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.von=(n,s)=>n+(s-n)*t(),t.ganz=n=>Math.floor(t()*n),t.aus=n=>n[Math.floor(t()*n.length)],t.gewicht=n=>{let s=0;for(let a of n)s+=a[1];let r=t()*s;for(let a of n)if((r-=a[1])<=0)return a[0];return n[n.length-1][0]},t}function Ki(i){let e=(s,r)=>{let a=Math.imul(s,374761393)+Math.imul(r,668265263)+Math.imul(i,144665);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},t=s=>s*s*(3-2*s),n=(s,r)=>{let a=Math.floor(s),o=Math.floor(r),l=t(s-a),c=t(r-o),h=e(a,o),u=e(a+1,o),f=e(a,o+1),d=e(a+1,o+1);return h+(u-h)*l+(f-h)*c+(h-u-f+d)*l*c};return(s,r,a=4)=>{let o=0,l=.5,c=0;for(let h=0;h<a;h++)o+=n(s,r)*l,c+=l,l*=.5,s=s*2.03+17.1,r=r*2.03-9.7;return o/c}}var bm=[[-2,0,-.12,2,3,.12]],Mm=[[-2,0,-.12,-.8,3,.12],[.8,0,-.12,2,3,.12],[-.8,0,-.12,.8,.95,.12],[-.8,2.25,-.12,.8,3,.12],[-.8,.95,-.02,.8,2.25,.02,"glas"]],Sm=[[-2,0,-.12,-.65,3,.12],[.65,0,-.12,2,3,.12],[-.65,2.3,-.12,.65,3,.12]],ph=[[-2,-.2,-2,2,0,2]],mh=[[-2,0,-2,2,3,2,"rampe"]],li=(i,e)=>[[-i,0,-i,i,e,i,"rund"]],wm={},yt=(i,e,t,n,s={})=>{wm[i]={name:i,hp:e,stoff:t,formen:n,...s}};for(let[i,e,t]of[["putz","stein",260],["ziegel","stein",320],["holz","holz",200],["blech","metall",380]])yt("wand_"+i,t,e,bm,{traeger:"wand"}),yt("fenster_"+i,t*.8,e,Mm,{traeger:"wand"}),yt("tuer_"+i,t*.8,e,Sm,{traeger:"wand"}),yt("giebel_"+i,t*.6,e,[[-2,0,-.12,2,1.5,.12],[0,1.5,-.12,2,3,.12]],{traeger:"wand"});yt("tor_blech",300,"metall",[[-2,0,-.12,-1.6,3,.12],[1.6,0,-.12,2,3,.12],[-1.6,2.6,-.12,1.6,3,.12]]);yt("schaufenster",220,"stein",[[-2,0,-.12,-1.7,3,.12],[1.7,0,-.12,2,3,.12],[-1.7,0,-.12,1.7,.5,.12],[-1.7,2.4,-.12,1.7,3,.12],[-1.7,.5,-.02,1.7,2.4,.02,"glas"]]);yt("boden_holz",240,"holz",ph);yt("boden_beton",420,"stein",ph);yt("boden_gras",420,"stein",ph);yt("boden_fliese",320,"stein",ph);yt("treppe",220,"holz",mh);for(let i of["rot","blau"])yt("dach_"+i,180,"stein",mh);yt("dach_blech",240,"metall",mh);yt("bruestung",160,"stein",[[-2,0,-.12,2,1,.12]]);var Pf={holz:{hp:150,start:80,kosten:10,zeit:3},stein:{hp:300,start:90,kosten:10,zeit:9},metall:{hp:500,start:100,kosten:10,zeit:16}},Gs=["wand","boden","rampe","dach"],ys=["holz","stein","metall"];for(let i of ys){let e=Pf[i].hp;yt("s_wand_"+i,e,i,bm,{bau:"wand"}),yt("s_tuer_"+i,e*.9,i,Sm,{bau:"wand"}),yt("s_fenster_"+i,e*.9,i,Mm.slice(0,4),{bau:"wand"}),yt("s_boden_"+i,e,i,[[-2,-.14,-2,2,0,2]],{bau:"boden"}),yt("s_rampe_"+i,e,i,mh,{bau:"rampe"}),yt("s_dach_"+i,e,i,[[-2,0,-2,2,1.5,2,"spitze"]],{bau:"dach"})}for(let[i,e,t,n]of[["eiche",.32,5,260],["ahorn",.34,6,280],["herbst",.3,5,240],["birke",.18,6,160],["tanne",.3,7,240],["fichte",.38,9,320],["palme",.25,6,180]])yt("baum_"+i,n,"holz",li(e,t),{natur:!0});yt("fels_gross",420,"stein",[[-1.4,0,-1.2,1.4,2.4,1.2,"rund"]],{natur:!0});yt("fels_mittel",260,"stein",li(.85,1.15),{natur:!0});yt("fels_klein",90,"stein",li(.4,.45),{natur:!0});yt("busch_rund",40,"holz",[],{natur:!0,deckung:!0});yt("busch_beere",40,"holz",[],{natur:!0,deckung:!0});yt("blumen",1,"holz",[],{zier:!0});yt("gras",1,"holz",[],{zier:!0});var on=(i,e,t)=>[[-i,0,-t,i,e,t]];for(let[i,e,t,n]of[["zaun",60,"holz",[[-2,0,-.08,2,1.1,.08]]],["lattenzaun",50,"holz",[[-2,0,-.06,2,1,.06]]],["laterne",160,"metall",li(.14,4)],["bank",80,"holz",on(.9,.5,.28)],["muelltonne",80,"metall",li(.34,1.05)],["hydrant",120,"metall",li(.2,.8)],["briefkasten",50,"holz",on(.13,1.35,.3)],["container",900,"metall",on(1.22,2.75,3)],["silo",900,"metall",li(2.25,10.2)],["fass",70,"metall",li(.31,.88)],["kiste",90,"holz",on(.5,1,.5)],["palette",40,"holz",on(.6,.15,.6)],["heuballen",120,"holz",on(.66,1.4,.66)],["windmuehle",1200,"stein",li(2.8,11)],["zapfsaeule",200,"metall",on(.45,1.95,.32)],["tankdach",900,"metall",[[-6,4.7,-4,6,5.3,4],[-3.72,0,-.22,-3.28,4.7,.22],[3.28,0,-.22,3.72,4.7,.22]]],["schild_ort",60,"holz",on(1.4,2.3,.1)],["sofa",90,"holz",on(1.1,.6,.45)],["tisch",70,"holz",[[-.8,.7,-.47,.8,.79,.47]]],["stuhl",30,"holz",on(.22,.48,.22)],["bett",120,"holz",on(.85,.62,1.05)],["regal",100,"holz",on(.82,2,.2)],["kueche",160,"holz",on(1.22,.93,.32)],["kuehlschrank",180,"metall",on(.4,1.9,.35)],["steg",200,"holz",[[-1.2,-.12,-2,1.2,.04,2]]],["boot",150,"holz",on(.7,.5,1.7)],["sonnenschirm",40,"holz",li(.06,2.4)],["liege",40,"holz",on(.32,.38,.9)],["wachturm",400,"holz",[[-1.6,2.92,-1.6,1.6,3.08,1.6],[-1.8,5.38,-1.8,1.8,5.52,1.8],[-1.5,0,-1.5,-1.3,5.4,-1.3],[1.3,0,-1.5,1.5,5.4,-1.3],[-1.5,0,1.3,-1.3,5.4,1.5],[1.3,0,1.3,1.5,5.4,1.5]]],["schornstein",1500,"stein",li(1.4,17.8)],["tank_gross",900,"metall",on(1.5,3.7,2.5)],["maschine",400,"metall",on(1.1,1.7,.7)],["reaktor",3e3,"metall",li(2.4,6.4)],["serverschrank",220,"metall",on(.4,2.1,.45)],["brunnen_krone",1500,"stein",[[-3.2,0,-3.2,3.2,.75,3.2,"rund"],[-.5,0,-.5,.5,4,.5,"rund"]]],["leuchte",40,"metall",[]],["schaltpult",220,"metall",on(1.22,.95,.42)],["rohrwand",200,"metall",[]],["glastank",260,"metall",li(.8,2.75)],["tor_bunker",1500,"stein",[[-2.6,0,-.45,-2,4.1,.45],[2,0,-.45,2.6,4.1,.45],[-2.6,3.4,-.45,2.6,4.1,.45]]],["kapsel_fahrzeug",99999,"metall",[]],["windfluegel",99999,"holz",[]]])yt(i,e,t,n,{ding:!0});var Lt=Object.values(wm);Lt.forEach((i,e)=>{i.nr=e});var Zi=Object.fromEntries(Lt.map(i=>[i.name,i.nr]));function qo(i,e,t){let n=(t%4+4)%4;return n===0?[i,e]:n===1?[e,-i]:n===2?[-i,-e]:[-e,i]}var st=512,ci=4,bt=st*2/ci+1,vh=-1e3,bs=[{id:"kronstadt",name:"Kronstadt",x:0,z:0,r:84,y:6,beute:1.25,grund:"stadt"},{id:"lindenhain",name:"Lindenhain",x:-220,z:72,r:72,y:6,beute:1,grund:"wiese"},{id:"fluesterwald",name:"Fl\xFCsterwald",x:-190,z:-190,r:92,y:null,beute:.8,grund:"wald"},{id:"stahlwerk",name:"Stahlwerk Nord",x:130,z:-280,r:74,y:6,beute:1.2,grund:"beton"},{id:"muschelbucht",name:"Muschelbucht",x:320,z:210,r:70,y:3,beute:.9,grund:"sand"},{id:"sturmspitze",name:"Sturmspitze",x:-60,z:-350,r:90,y:null,beute:.9,grund:"berg"},{id:"goldacker",name:"Goldacker",x:60,z:260,r:80,y:6,beute:.9,grund:"acker"},{id:"tanke",name:"Tanke 7",x:180,z:60,r:34,y:6,beute:.9,grund:"beton"},{id:"spiegelsee",name:"Spiegelsee",x:-130,z:230,r:62,y:null,beute:.8,grund:"ufer"},{id:"altwerk",name:"Altwerk",x:300,z:-80,r:62,y:6,beute:1.15,grund:"beton"},{id:"anlage",name:"Anlage Null",x:-100,z:-76,r:24,y:6,beute:1.8,grund:"wald",geheim:!0}],Zt={x0:-120,z0:-96,x1:-80,z1:-56,tief:-6,oben:6},_i=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Yb={r:44,y:6},Kb=[{id:"arena",name:"Kronenarena",x:0,z:0,r:60,y:6,beute:1.2,grund:"arena"}],gh=class{constructor(e,t="insel"){if(this.saat=e,this.art=t,this.h=new Float32Array(bt*bt),t==="arena")return this.arena(Ki(e+1),Ki(e+2));let n=Ki(e+1),s=Ki(e+2),r=Ki(e+3);for(let a=0;a<bt;a++)for(let o=0;o<bt;o++){let l=o*ci-st,c=a*ci-st,h=Math.atan2(c,l),u=Math.hypot(l,c),f=420+46*(s(Math.cos(h)*2.2+5,Math.sin(h)*2.2+5)-.5)*2,d=1-_i(f-46,f+30,u),v=5.5+(n(l/130+9,c/130+4)-.42)*22+(r(l/34,c/34,3)-.5)*2.4,x=Math.hypot(l+60,c+350),m=1-Math.abs(s(l/70+3,c/70,4)-.5)*2;v+=(1-_i(10,125,x))*(34+26*m);let p=Math.hypot((l+130)*1,(c-230)*1.15)+(r(l/26,c/26,2)-.5)*14;v=v*_i(34,74,p)+-5.5*(1-_i(34,58,p))+1.2*(_i(34,58,p)-_i(34,74,p)),v=Math.max(v,2.2-8*(1-_i(34,60,p)));for(let y of bs){if(y.y===null)continue;let b=Math.hypot(l-y.x,c-y.z),g=1-_i(y.r*.9,y.r*.9+34,b);v+=(y.y-v)*g}this.h[a*bt+o]=-9+(v+9)*d}}arena(e,t){for(let n=0;n<bt;n++)for(let s=0;s<bt;s++){let r=s*ci-st,a=n*ci-st,o=Math.hypot(r,a),l=Math.atan2(a,r),c=150+26*(t(Math.cos(l)*2.4+5,Math.sin(l)*2.4+5)-.5)*2,h=6+_i(62,96,o)*(e(r/46+9,a/46+4)*26-3),u=1-_i(c-34,c+16,o),f=_i(300,360,o)*(1-_i(400,470,o))*Math.max(0,t(r/80+3,a/80,4)-.36)*190;this.h[n*bt+s]=Math.max(-9+(h+9)*u,-9+f)}}loch(e,t){return this.art==="insel"&&e>Zt.x0&&e<Zt.x1&&t>Zt.z0&&t<Zt.z1}roh(e,t){let n=Math.min(bt-1.001,Math.max(0,(e+st)/ci)),s=Math.min(bt-1.001,Math.max(0,(t+st)/ci)),r=n|0,a=s|0,o=n-r,l=s-a,c=a*bt+r,h=this.h;return o+l<=1?h[c]+(h[c+1]-h[c])*o+(h[c+bt]-h[c])*l:h[c+bt+1]+(h[c+bt]-h[c+bt+1])*(1-o)+(h[c+1]-h[c+bt+1])*(1-l)}hoehe(e,t){return this.loch(e,t)?vh:this.roh(e,t)}normale(e,t){let s=this.roh(e-1.5,t)-this.roh(e+1.5,t),r=this.roh(e,t-1.5)-this.roh(e,t+1.5),a=Math.hypot(s,2*1.5,r);return[s/a,2*1.5/a,r/a]}steil(e,t){return 1-this.normale(e,t)[1]}};function Zb(i){let e=new gh(i,"arena"),t=Vs(i*31+7),n=[],s=Yb.y,r=(l,c,h,u,f=0)=>n.push({t:Zi[l],x:c,y:h,z:u,d:(f%4+4)%4}),a=44;for(let l=-a+2;l<a;l+=4)for(let c of[0,1,2]){let h=c===1?"fenster_putz":"wand_ziegel",u=Math.abs(l)<3&&c<1;r(u?"tor_blech":h,l,s+c*3,a,0),r(u?"tor_blech":h,l,s+c*3,-a,2),r(h,a,s+c*3,l,1),r(h,-a,s+c*3,l,3)}for(let l=-a+2;l<a;l+=4)for(let c of[-1,1])r("boden_beton",l,s+9.02,c*(a+2)),r("boden_beton",c*(a+2),s+9.02,l),r("bruestung",l,s+9,c*(a+.2),c>0?2:0),r("bruestung",c*(a+.2),s+9,l,c>0?3:1);for(let l of[-1,1])for(let c of[-1,1])r("schornstein",l*(a+3.4),s,c*(a+3.4)),r("container",l*24,s,c*12,0),r("container",l*12,s,c*26,1),r("kiste",l*24+2.2,s,c*12+2,0),r("kiste",l*12,s,c*26+2.2,1),r("laterne",l*40,s,c*40,l>0?1:3),r("laterne",l*40,s,c*14,l>0?1:3);for(let[l,c,h]of[[-10,2,0],[10,-2,2],[-2,-10,1],[2,10,3]])r("treppe",l,s,c,h);for(let[l,c]of[[-10,-2],[10,2],[2,-10],[-2,10]])r("boden_holz",l,s+3.02,c),r("wand_holz",l,s,c,0);r("brunnen_krone",0,s,0);for(let l=0;l<260;l++){let c=t()*6.283,h=t.von(64,138),u=Math.cos(c)*h,f=Math.sin(c)*h,d=e.roh(u,f);d<2||e.steil(u,f)>.3||r(t.gewicht([["baum_ahorn",4],["baum_herbst",3],["baum_eiche",4],["baum_tanne",4],["fels_gross",1.4],["busch_rund",3],["busch_beere",2]]),u,d-.05,f,t.ganz(4))}let o=[[[0,-a-24],[0,-a-2]],[[0,a+2],[0,a+24]]];return{saat:i,art:"arena",g:e,teile:n,truhen:[],funde:[],munition:[],plaetze:[],strassen:o,orte:Kb,aufStrasse:()=>!1,start:[[0,s,-33,0],[0,s,33,Math.PI]]}}function Em(i,e="insel"){if(e==="arena")return Zb(i);let t=new gh(i),n=Vs(i*31+7),s=[],r=[],a=[],o=[],l=[],c=[],h=(g,_,M,E,R=0,S)=>{let w={t:Zi[g],x:_,y:M,z:E,d:(R%4+4)%4};return S!==void 0&&(w.w=S),s.push(w),w},u=(g,_,M)=>{for(let E of c)if(g+M>E[0]&&g-M<E[2]&&_+M>E[1]&&_-M<E[3])return!1;return!0},f=(g,_,M,E)=>c.push([g,_,M,E]);f(Zt.x0-3,Zt.z0-3,Zt.x1+3,Zt.z1+3);let d=(g,_,M,E,R)=>{let[S,w]=qo(0,-1.45,R);g==="sitz"?(h("sofa",_+S,M,E+w,R),h("tisch",_,M,E,R)):g==="essen"?(h("tisch",_,M,E,R),h("stuhl",_,M,E+.85,2),h("stuhl",_,M,E-.85,0)):g==="bett"?h("bett",_+S*.55,M,E+w*.55,R):g==="kueche"?h("kueche",_+S,M,E+w,R):g==="regal"?h("regal",_+S*1.1,M,E+w*1.1,R):g==="lager"&&(h("kiste",_-.8,M,E+w,R),h("fass",_+.7,M,E+w,R))},v=(g,_,M,E,R,{art:S="putz",stock:w=1,dach:C="rot",boden:P="holz",wohnen:U=!0,laden:F=!1,seite:L=0,tor:N=!1,truhe:Y=.75}={})=>{f(g-1.5,_-1.5,g+M*4+1.5,_+E*4+1.5);let V=s.length,J=Math.abs(Math.round(g*7.3+_*13.7)),re=n.ganz(M),ge=Math.min(1,E-1);for(let de=0;de<w;de++){let Oe=R+de*3,Fe=de<w-1,$=de%2?0:M-1;for(let ee=0;ee<M;ee++)for(let pe=0;pe<E;pe++){let he=g+ee*4+2,$e=_+pe*4+2,It=de>0&&ee===(de%2?M-1:0)&&pe===ge;if(It||h(de?"boden_holz":"boden_"+P,he,Oe+.02,$e,n.ganz(2)),Fe&&ee===$&&pe===ge)h("treppe",he,Oe,$e,0);else if(!It&&!(Fe&&ee===$&&pe===ge+1)&&!(de===0&&ee===re&&(L===0?pe===E-1:pe===0))){let ct=n();U&&ct<.62?d(n.aus(de?["bett","regal","bett","sitz"]:["sitz","essen","kueche","regal"]),he,Oe,$e,pe===0?0:pe===E-1?2:ee===0?1:3):!U&&ct<.4&&d(n.aus(["lager","regal"]),he,Oe,$e,pe===0?0:2),n()<.42&&a.push([he+n.von(-.9,.9),Oe+.05,$e+n.von(-.4,.4)])}}let Z=(ee,pe,he,$e,It)=>{let ct=de===0&&It&&$e===re?N?"tor_blech":"tuer_"+S:F&&de===0&&It?"schaufenster":n()<(U||F?.6:.3)?"fenster_"+S:"wand_"+S;h(ct,ee,Oe,pe,he)};for(let ee=0;ee<M;ee++)Z(g+ee*4+2,_+E*4,0,ee,L===0),Z(g+ee*4+2,_,2,ee,L===2);for(let ee=0;ee<E;ee++)Z(g,_+ee*4+2,3,ee,!1),Z(g+M*4,_+ee*4+2,1,ee,!1)}let Ee=R+w*3;if(n()<Y){let de=w-1;r.push({x:g+(w>1?2+(de%2?0:(M-1)*4):(M-1)*4+2)+.2,y:R+de*3+.03,z:_+1,d:0,edel:!1})}if(C==="flach"){for(let de=0;de<M;de++)for(let Oe=0;Oe<E;Oe++)h("boden_beton",g+de*4+2,Ee+.02,_+Oe*4+2);for(let de=0;de<M;de++)h("bruestung",g+de*4+2,Ee,_+E*4-.18,0),h("bruestung",g+de*4+2,Ee,_+.18,2);for(let de=0;de<E;de++)h("bruestung",g+.18,Ee,_+de*4+2,3),h("bruestung",g+M*4-.18,Ee,_+de*4+2,1);n()<.5&&r.push({x:g+M*2,y:Ee+.05,z:_+2,d:0,edel:!1})}else{let de=Math.floor(E/2);for(let Oe=0;Oe<M;Oe++)for(let Fe=0;Fe<E;Fe++){let $=Fe>=E-de,Z=Fe<de,ee=$?E-1-Fe:Z?Fe:de,pe=g+Oe*4+2,he=_+Fe*4+2;$?h("dach_"+C,pe,Ee+ee*3,he,0):Z?h("dach_"+C,pe,Ee+ee*3,he,2):h("boden_holz",pe,Ee+de*3+.02,he,0)}for(let[Oe,Fe]of[[g+.02,3],[g+M*4-.02,1]])for(let $=0;$<E;$++){let Z=$>=E-de,ee=$<de,pe=Z?E-1-$:ee?$:de;for(let he=0;he<pe;he++)h("wand_"+S,Oe,Ee+he*3,_+$*4+2,Fe);(Z||ee)&&s.push({t:Zi["giebel_"+S],x:Oe,y:Ee+pe*3,z:_+$*4+2,d:Z?1:3})}}for(let de=V;de<s.length;de++)s[de].ton=J},x=Object.fromEntries(bs.map(g=>[g.id,g])),m=(g,_,M,E,R,S,w)=>{for(let C=0,P=0;C<M&&P<M*8;P++){let U=n()*Math.PI*2,F=Math.sqrt(n.von(E*E,R*R)),L=_.x+Math.cos(U)*F,N=_.z+Math.sin(U)*F;if(!u(L,N,S))continue;let Y=t.hoehe(L,N);Y<.8||(h(typeof g=="string"?g:n.aus(g),L,Y-.03,N,n.ganz(4)),w&&f(L-S,N-S,L+S,N+S),C++)}};{let g=x.kronstadt;f(-8,-8,8,8),h("brunnen_krone",0,g.y,0);for(let M of[-10,10])l.push([[M,-76],[M,76]]);for(let M of[-10,10])l.push([[-76,M],[76,M]]);for(let M of[-46,46])l.push([[M,-60],[M,60]]);f(-76,-14,76,-6.5),f(-76,6.5,76,14),f(-14,-76,-6.5,76),f(6.5,-76,14,76),f(-49,-60,-43,60),f(43,-60,49,60);let _=[["putz","rot"],["ziegel","flach"],["putz","blau"],["ziegel","rot"],["putz","flach"]];for(let M of[-1,1])for(let E of[-1,1]){let R=0;for(let[S,w,C,P]of[[16,16,3,2],[32,16,2,3],[16,28,3,3],[30,34,3,2],[16,46,2,2],[30,48,3,3],[52,18,3,3],[52,36,3,2]]){let[U,F]=_[(R+(M>0?1:0)+(E>0?2:0))%5],L=M>0?S:-S-C*4,N=E>0?w:-w-P*4;v(L,N,C,P,g.y,{art:U,dach:P%2&&F!=="flach"?"flach":F,stock:R<3?2+n.ganz(2):1+n.ganz(2),laden:R<3&&n()<.7,seite:E>0?2:0,boden:R<3?"fliese":"holz"}),R++}}for(let M=-3;M<=3;M++)for(let E of[-1,1])M&&(h("laterne",M*20,g.y,E*14.6,E>0?2:0),h("laterne",E*14.6,g.y,M*20,E>0?3:1));for(let[M,E,R]of[[-5,-5.5,0],[5,-5.5,0],[-5,5.5,2],[5,5.5,2]])h("bank",M,g.y,E,R);m(["muelltonne","hydrant","kiste"],g,26,14,74,.8,!0),m(["baum_ahorn","baum_herbst"],g,24,20,82,2.4,!0)}{let g=x.lindenhain;l.push([[-284,72],[-156,72]],[[-220,10],[-220,134]]),f(-284,68,-156,76),f(-224,10,-216,134);let _=0;for(let M of[44,82,108,22])for(let E of[-276,-252,-208,-184]){if(Math.hypot(E+5-g.x,M+4-g.z)>66)continue;let R=M<72;v(E,M,2+_%2,2,g.y,{art:["holz","putz","ziegel"][_%3],dach:_%2?"blau":"rot",stock:1+_%2,seite:R?0:2});let S=R?M+13:M-5;for(let w=0;w<4;w++)w!==1&&h("lattenzaun",E+w*4,g.y,S,0);h("briefkasten",E+7,g.y,S,0),_++}for(let M=-2;M<=2;M++)M&&h("laterne",g.x+M*26,g.y,76.8,2);m(["baum_eiche","baum_birke"],g,26,10,70,2.6,!0),m(["busch_rund","busch_beere","blumen"],g,40,8,70,.9,!0)}{let g=x.stahlwerk;v(g.x-30,g.z-20,7,5,g.y,{art:"blech",dach:"flach",stock:2,wohnen:!1,boden:"beton",tor:!0}),v(g.x+14,g.z+8,4,4,g.y,{art:"blech",dach:"blech",stock:1,wohnen:!1,boden:"beton",tor:!0}),v(g.x-44,g.z+22,3,2,g.y,{art:"ziegel",dach:"flach",stock:2,wohnen:!1,boden:"beton"});for(let[_,M,E,R,S]of[["schornstein",24,-30,0,2.5],["schornstein",34,-22,0,2.5],["silo",42,0,0,3],["silo",48,6,0,3],["tank_gross",-44,-18,0,3.5],["tank_gross",-50,-10,1,3.5]])h(_,g.x+M,g.y,g.z+E,R),f(g.x+M-S,g.z+E-S,g.x+M+S,g.z+E+S);for(let _=0;_<9;_++){let M=g.x-20+_%5*7,E=g.z+34+(_/5|0)*9;h("container",M,g.y,E,_%4===3?1:0),_%3===0&&h("container",M,g.y+2.76,E,0),f(M-3.2,E-3.2,M+3.2,E+3.2)}r.push({x:g.x-20,y:g.y+5.53,z:g.z+34,d:0,edel:!0}),m(["fass","kiste","palette","maschine"],g,34,8,70,1.3,!0)}{let g=x.altwerk;v(g.x-22,g.z-16,6,4,g.y,{art:"ziegel",dach:"rot",stock:2,wohnen:!1,boden:"beton",tor:!0,truhe:1}),v(g.x+10,g.z-34,3,3,g.y,{art:"ziegel",dach:"flach",stock:1,wohnen:!1,boden:"beton"}),v(g.x-34,g.z+14,4,2,g.y,{art:"ziegel",dach:"blech",stock:1,wohnen:!1,boden:"beton"}),h("schornstein",g.x+14,g.y,g.z-6),f(g.x+11,g.z-9,g.x+17,g.z-3),m(["maschine","fass","kiste","fels_klein","busch_rund"],g,42,6,58,1.2,!0),m(["baum_birke","baum_herbst"],g,14,28,60,2.4,!0)}{let g=x.goldacker;v(g.x-34,g.z-30,3,2,g.y,{art:"holz",dach:"rot",stock:2,truhe:1}),v(g.x+4,g.z-34,4,4,g.y,{art:"holz",dach:"rot",stock:1,wohnen:!1,tor:!0,truhe:1}),h("windmuehle",g.x-30,g.y,g.z+24),f(g.x-34,g.z+20,g.x-26,g.z+28),h("windfluegel",g.x-30,g.y+9.9,g.z+24+3);for(let _ of[30,36])h("silo",g.x+_,g.y,g.z-26),f(g.x+_-3,g.z-29,g.x+_+3,g.z-23);for(let _=0;_<12;_++)h("zaun",g.x-8+_*4,g.y,g.z+4,0),h("zaun",g.x-8+_*4,g.y,g.z+52,0);for(let _=0;_<12;_++)_%5!==2&&(h("zaun",g.x-10,g.y,g.z+6+_*4,1),h("zaun",g.x+38,g.y,g.z+6+_*4,1));m("heuballen",g,16,6,70,1.4,!0),m(["baum_eiche","baum_ahorn"],g,14,50,78,2.6,!0)}{let g=x.tanke;h("tankdach",g.x,g.y,g.z+8),f(g.x-7,g.z+3,g.x+7,g.z+13);for(let _ of[-3.5,3.5])for(let M of[6.2,9.8])h("zapfsaeule",g.x+_,g.y,g.z+M,1);v(g.x-8,g.z-14,4,2,g.y,{art:"putz",dach:"flach",stock:1,laden:!0,boden:"fliese",wohnen:!1,truhe:1}),m(["fass","muelltonne","kiste"],g,9,12,30,1,!0)}{let g=x.muschelbucht;v(g.x-30,g.z-20,3,2,g.y,{art:"holz",dach:"blau",stock:1,truhe:1}),v(g.x-8,g.z-34,3,2,g.y,{art:"putz",dach:"blau",stock:2,laden:!0}),v(g.x-38,g.z+14,2,2,g.y,{art:"holz",dach:"rot",stock:1}),h("wachturm",g.x+14,g.y,g.z+8),f(g.x+11,g.z+5,g.x+17,g.z+11),r.push({x:g.x+14,y:g.y+3.1,z:g.z+8,d:0,edel:!1}),h("treppe",g.x+14,g.y,g.z+11.6,0),m("sonnenschirm",g,12,8,48,1.8,!0),m("liege",g,18,6,50,1,!0),m(["baum_palme"],g,30,12,84,2.2,!0);for(let _=0;_<9;_++)h("steg",g.x+60+_*4,1.1,g.z+6,1);h("boot",g.x+80,.05,g.z+10,1),h("boot",g.x+88,.05,g.z+2,3)}{let g=x.spiegelsee;for(let M=0;M<7;M++)h("steg",g.x-52+M*4,1,g.z,1);h("boot",g.x-34,.05,g.z+4,1),h("boot",g.x+10,.05,g.z-12,2),v(g.x-76,g.z-6,2,2,Math.max(3,Math.ceil(t.roh(g.x-72,g.z-2)/3)*3),{art:"holz",dach:"rot",stock:1,truhe:1}),m(["baum_birke","baum_eiche"],g,34,52,86,2.4,!0),m(["fels_mittel","fels_klein","busch_rund"],g,26,46,80,1.2,!0)}{let g=x.fluesterwald;m(["baum_tanne","baum_fichte","baum_tanne","baum_fichte","baum_birke"],g,210,6,104,1.9,!0),m(["fels_gross","fels_mittel"],g,18,8,100,2,!0),m(["busch_rund","busch_beere"],g,40,4,100,1,!0);for(let[_,M]of[[0,0],[38,-30],[-44,26]]){let E=Math.round((g.x+_)/4)*4,R=Math.round((g.z+M)/4)*4,S=Math.max(t.roh(E,R),t.roh(E+8,R),t.roh(E,R+8),t.roh(E+8,R+8),t.roh(E+4,R+4))+.15;r.push({x:E+4,y:S,z:R+4,d:0,edel:!1})}}{let g=x.sturmspitze;m(["fels_gross","fels_gross","fels_mittel"],g,60,6,104,2.4,!0),m(["baum_fichte"],g,46,46,120,2.4,!0);let _=t.roh(g.x,g.z);r.push({x:g.x,y:_+.05,z:g.z,d:0,edel:!0})}{let{x0:g,z0:_,x1:M,z1:E,tief:R,oben:S}=Zt,w=(M-g)/4,C=(E-_)/4,P=2;for(let L=0;L<w;L++)for(let N=0;N<C;N++){let Y=g+L*4+2,V=_+N*4+2;h("boden_beton",Y,R,V),L===P&&N>=C-5&&N<C-1||h(Math.abs(L-P)<2&&N>=C-5?"boden_beton":"boden_gras",Y,S,V)}for(let L=0;L<4;L++){let N=R+L*3;for(let Y=0;Y<w;Y++)h("wand_blech",g+Y*4+2,N,_,2),h("wand_blech",g+Y*4+2,N,E,0);for(let Y=0;Y<C;Y++)h("wand_blech",g,N,_+Y*4+2,3),h("wand_blech",M,N,_+Y*4+2,1);if(h("treppe",g+P*4+2,R+L*3,E-18+L*4,2),L<3)for(let Y=0;Y<=L;Y++)h("wand_blech",g+P*4+2,R+Y*3,E-16+L*4,0)}let U=(g+M)/2+4,F=(_+E)/2-4;h("reaktor",U,R,F);for(let L=0;L<6;L++)h("serverschrank",M-1,R,_+8+L*1.1,3),h("serverschrank",g+1,R,_+4+L*1.1,1);for(let[L,N]of[[M-3,_+2],[M-3,E-2],[U,_+2],[g+3,_+2]])r.push({x:L,y:R+.03,z:N,d:0,edel:!0});for(let L=1;L<5;L++)h(L===3?"tuer_blech":"fenster_blech",g+16,R,_+L*4-2,1);for(let L=0;L<4;L++)h(L===1?"tor_blech":"wand_blech",g+L*4+2,R,_+16,0);for(let L=7;L<10;L++)h(L===8?"tuer_blech":"fenster_blech",g+L*4+2,R,E-12,0);for(let L=0;L<3;L++)h(L===1?"tor_blech":"wand_blech",g+28,R,E-10+L*4,1);for(let L=0;L<4;L++)for(let N=0;N<4;N++)h("boden_beton",g+L*4+2,R+3.2,_+N*4+2);for(let L=7;L<10;L++)for(let N=0;N<3;N++)h("boden_beton",g+L*4+2,R+3.2,E-10+N*4);for(let[L,N,Y]of[[g+6,_+13,0],[g+10,_+13,0],[U,F+6.5,2],[U-4,F+6.5,2],[U+4,F+6.5,2],[M-6,E-1.4,2]])h("schaltpult",L,R,N,Y);for(let L=0;L<4;L++)h("glastank",M-11+L*2.6,R,E-9.4);for(let L of[4,5,6,7,8,9])h("rohrwand",g+L*4+2,R+1.6,_+.1,0),h("rohrwand",M-.1,R+4,_+L*4-8,3);for(let[L,N]of[[g+5,_+7],[g+11,_+7],[M-6,E-6]])h("leuchte",L,R+2.8,N,0);for(let L=0;L<3;L++)for(let N=0;N<4;N++)(L>0||N<2)&&h("leuchte",g+8+L*12,S-.5,_+5+N*9,N%2);for(let[L,N,Y,V]of[["maschine",g+20,_+1.6,0],["maschine",g+24,_+1.6,0],["tank_gross",M-3,_+20,0],["kiste",g+19,E-3,0],["kiste",g+20.2,E-2.6,1],["kiste",g+3,E-3,0],["fass",g+22,E-2,0],["fass",g+22.8,E-2.4,0],["fass",g+1.4,_+20,0],["container",g+17,_+24,1],["regal",g+1.2,_+14,1],["stuhl",g+6,_+14.3,2],["stuhl",g+10,_+14.3,2],["stuhl",U,F+5.2,0]])h(L,N,R,Y,V);for(let[L,N,Y]of[["baum_tanne",22,8],["baum_eiche",32,12],["baum_tanne",34,30],["baum_fichte",24,34],["baum_birke",4,6],["baum_tanne",12,4],["baum_eiche",24,21],["fels_gross",30,23],["fels_mittel",17,15],["fels_mittel",36,5],["fels_gross",5,36],["busch_rund",19,28],["busch_beere",28,5],["busch_rund",36,20],["busch_beere",4,15],["busch_rund",30,36],["busch_rund",14,11],["blumen",20,12],["blumen",28,28],["blumen",8,9],["blumen",35,25]])h(L,g+N,S,_+Y);for(let L=0;L<12;L++)a.push([n.von(g+14,M-3),R+.05,n.von(_+3,E-3)]);h("tor_bunker",g+P*4+2,S,E-3.4,0),m(["baum_tanne","baum_eiche","busch_rund","fels_mittel"],x.anlage,40,28,52,2,!0)}l.push([[76,10],[180,40]],[[180,40],[300,180]],[[-76,10],[-156,72]],[[10,-76],[100,-220]],[[180,40],[290,-30]],[[10,76],[50,200]],[[-10,76],[-90,170]],[[-46,-60],[-60,-260]]);let p=(g,_,M)=>{for(let E of l)for(let R=0;R<E.length-1;R++){let[S,w]=E[R],[C,P]=E[R+1],U=C-S,F=P-w,L=Math.min(1,Math.max(0,((g-S)*U+(_-w)*F)/(U*U+F*F)));if(Math.hypot(g-S-U*L,_-w-F*L)<M)return!0}return!1};for(let[g,_]of bs.entries()){if(_.geheim||_.y===null)continue;let M=g*2.1,E=_.x+Math.cos(M)*(_.r+8),R=_.z+Math.sin(M)*(_.r+8);t.roh(E,R)>1&&(h("schild_ort",E,t.roh(E,R)-.05,R,g%4).ort=_.id)}for(let g=0,_=0;g<860&&_<12e3;_++){let M=n.von(-430,430),E=n.von(-430,430),R=t.roh(M,E);if(R<2.6||t.steil(M,E)>.35||!u(M,E,2)||p(M,E,6)||bs.some(C=>C.y!==null&&Math.hypot(M-C.x,E-C.z)<C.r))continue;let w=R>22?n.aus(["baum_fichte","fels_gross","fels_mittel"]):n.gewicht([["baum_eiche",5],["baum_ahorn",4],["baum_herbst",1.4],["baum_birke",3],["baum_tanne",3],["fels_gross",1],["fels_mittel",1.5],["busch_rund",3],["busch_beere",1.5]]);h(w,M,R-.05,E,n.ganz(4)),f(M-1.6,E-1.6,M+1.6,E+1.6),g++}for(let[g,_,M]of[["kronstadt",-26,10],["kronstadt",27,-10],["lindenhain",10,0],["lindenhain",-40,0],["stahlwerk",5,26],["altwerk",0,34],["goldacker",-10,-4],["tanke",14,-4],["tanke",-16,14],["muschelbucht",-14,2],["goldacker",52,0],["stahlwerk",-14,-36]]){let E=x[g],R=E.x+_,S=E.z+M;o.push({x:R,y:t.roh(R,S),z:S}),h("kapsel_fahrzeug",R,t.roh(R,S),S,0)}let y=[];for(let g=0;g<96;g++){let _=null,M=-1;for(let E=0;E<24;E++){let R=n.von(-385,385),S=n.von(-385,385),w=t.roh(R,S);if(w<2||!u(R,S,1.5)||t.steil(R,S)>.25||bs.some(P=>P.y!==null&&Math.hypot(R-P.x,S-P.z)<P.r*.8))continue;let C=y.reduce((P,U)=>Math.min(P,Math.hypot(U[0]-R,U[2]-S)),90);C>M&&(M=C,_=[R,w+.05,S])}_&&(y.push(_),g%6===5?r.push({x:_[0],y:_[1],z:_[2],d:0,edel:!1}):a.push(_))}let b=[];for(let g of a)n()<.22&&b.push([g[0]+.9,g[1],g[2]]);return{saat:i,art:"insel",g:t,teile:s,truhen:r,funde:a,munition:b,plaetze:o,strassen:l,orte:bs,aufStrasse:p}}function Tm(i,e,t,n=bs){if(n===bs&&e<4&&i>Zt.x0&&i<Zt.x1&&t>Zt.z0&&t<Zt.z1)return bs[10];let s=null,r=1e9;for(let a of n){if(a.geheim)continue;let o=Math.hypot(i-a.x,t-a.z);o<a.r+6&&o<r&&(s=a,r=o)}return s}var Am=.12,Ar=[0,1,3,2],xh=i=>[i%2?1:-1,i>1?1:-1],Df=(i,e)=>{let[t,n]=xh(i),[s,r]=xh(e);return r<n?0:s<t?1:r>n?2:3},Lf={wand:9,boden:4,dach:4,rampe:4},Ms=(i,e)=>Array.from({length:e},(t,n)=>n).filter(t=>i>>t&1);function Cm(i){if(i.length<2)return 0;let e=Ar.indexOf(i[0]),t=Ar[(e+1)%4]===i[1]?0:1;return 1+e+4*t+8*(i.length-2)}function kf(i){if(!i)return[];let e=i-1,t=e%4,n=e&4?3:1;return Array.from({length:(e>>3)+2},(s,r)=>Ar[(t+n*r)%4])}function zm(i,e){if(i.includes(e)||i.length>3)return!1;if(!i.length)return!0;let t=Ar.indexOf(i[i.length-1]),n=Ar.indexOf(e);if(i.length===1)return(t+1)%4===n||(t+3)%4===n;let s=Ar[(Ar.indexOf(i[0])+1)%4]===i[1]?1:3;return(t+s)%4===n}function Im(i,e){if(!Number.isInteger(e)||e<0)return!1;if(i==="rampe")return e<=24;let t=Lf[i];if(!t||e>=2**t-1)return!1;if(i!=="wand")return!0;let n=Ms(~e&511,9),s=new Set([n[0]]),r=[n[0]];for(;r.length;){let a=r.pop(),o=a%3,l=a/3|0;for(let[c,h]of[[o-1,l],[o+1,l],[o,l-1],[o,l+1]]){let u=h*3+c;c<0||c>2||h<0||h>2||e>>u&1||s.has(u)||(s.add(u),r.push(u))}}return s.size===n.length}function Nf(i){let e=Lt[i.t].name;return i.v||(e.startsWith("s_tuer")?18:e.startsWith("s_fenster")?16:0)}function jb(i){let e=new Set(Ms(~i&511,9)),t=[];for(let n=0;n<9;n++){if(!e.has(n))continue;let s=n%3,r=n/3|0,a=1,o=1;for(;s+a<3&&e.has(n+a);)a++;for(;r+o<3&&Array.from({length:a},(l,c)=>n+o*3+c).every(l=>e.has(l));)o++;for(let l=0;l<o;l++)for(let c=0;c<a;c++)e.delete(n+l*3+c);t.push([-2+s*4/3,r,-Am,-2+(s+a)*4/3,r+o,Am])}return t}function Uf(i){let e=kf(i),t=e.map(xh);return e.length===2?[{art:"lauf",x0:Math.min(t[0][0],t[1][0])-1,x1:Math.max(t[0][0],t[1][0])+1,z0:Math.min(t[0][1],t[1][1])-1,z1:Math.max(t[0][1],t[1][1])+1,y0:0,y1:3,d:Df(e[0],e[1])}]:e.map((n,s)=>{let r={x0:t[s][0]-1,x1:t[s][0]+1,z0:t[s][1]-1,z1:t[s][1]+1};return s>0&&s<e.length-1?{...r,art:"absatz",y0:1.36,y1:1.5,d:0}:s?{...r,art:"lauf",y0:1.5,y1:3,d:Df(e[s-1],n)}:{...r,art:"lauf",y0:0,y1:1.5,d:Df(n,e[1])}})}var Rm=new Map;function Pm(i){let e=Lt[i.t];if(!i.v)return e.formen;let t=e.bau+i.v,n=Rm.get(t);return n||(e.bau==="wand"?n=jb(i.v):e.bau==="rampe"?n=Uf(i.v).map(s=>[s.x0,s.y0,s.z0,s.x1,s.y1,s.z1,s.art==="lauf"?"rampe":"kasten",s.d]):n=Ms(~i.v&15,4).map(s=>{let[r,a]=xh(s);return e.bau==="boden"?[r-1,-.14,a-1,r+1,0,a+1]:[r-1,0,a-1,r+1,1.5,a+1,"spitze"]}),Rm.set(t,n),n)}var Jn=8,Ff=160,Of=(i,e)=>(i+Ff/2)*Ff+(e+Ff/2),Ws=class i{constructor(e){this.g=e,this.gitter=new Map,this.teile=new Map,this.marke=0}formen(e){let t=[];for(let n of Pm(e)){let[s,r]=qo(n[0],n[2],e.d),[a,o]=qo(n[3],n[5],e.d),l={x0:e.x+Math.min(s,a),y0:e.y+n[1],z0:e.z+Math.min(r,o),x1:e.x+Math.max(s,a),y1:e.y+n[4],z1:e.z+Math.max(r,o),art:n[6]||"kasten",d:(e.d+(n[7]||0))%4,teil:e,m:0};t.push(l)}return t}hinein(e){let t=this.formen(e);this.teile.set(e.id,{t:e,fs:t});for(let n of t)this.zellen(n,s=>s.push(n));return e}hinaus(e){let t=this.teile.get(e);if(!t)return null;for(let n of t.fs)this.zellen(n,s=>{let r=s.indexOf(n);r>=0&&(s[r]=s[s.length-1],s.pop())});return this.teile.delete(e),t.t}zellen(e,t){let n=Math.floor(e.x0/Jn),s=Math.floor(e.x1/Jn),r=Math.floor(e.z0/Jn),a=Math.floor(e.z1/Jn);for(let o=n;o<=s;o++)for(let l=r;l<=a;l++){let c=Of(o,l),h=this.gitter.get(c);h||this.gitter.set(c,h=[]),t(h)}}nahe(e,t,n,s,r=[]){r.length=0;let a=++this.marke,o=Math.floor(n/Jn),l=Math.floor(s/Jn);for(let c=Math.floor(e/Jn);c<=o;c++)for(let h=Math.floor(t/Jn);h<=l;h++){let u=this.gitter.get(Of(c,h));if(u)for(let f of u)f.m===a||f.x0>n||f.x1<e||f.z0>s||f.z1<t||(f.m=a,r.push(f))}return r}static flaeche(e,t,n){if(e.art==="spitze"){let a=1-Math.max(Math.abs(t-e.teil.x),Math.abs(n-e.teil.z))/2;return e.y0+(e.y1-e.y0)*Math.max(0,Math.min(1,a))}let s=e.d,r=s===0?(e.z1-n)/(e.z1-e.z0):s===2?(n-e.z0)/(e.z1-e.z0):s===1?(e.x1-t)/(e.x1-e.x0):(t-e.x0)/(e.x1-e.x0);return e.y0+(e.y1-e.y0)*Math.max(0,Math.min(1,r))}boden(e,t,n,s=.3,r=.55){let a=this.g.hoehe(e,t);a>n+1.2&&a!==vh&&(a=Math.max(a,-1e9));let o=null;for(let l of this.nahe(e-s,t-s,e+s,t+s,Dm)){let c;if(l.art!=="glas"){if(l.art==="rampe"||l.art==="spitze"){if(e<l.x0-.05||e>l.x1+.05||t<l.z0-.05||t>l.z1+.05)continue;c=i.flaeche(l,e,t)}else{if(l.art==="rund"){let h=(l.x0+l.x1)/2,u=(l.z0+l.z1)/2;if(Math.hypot(e-h,t-u)>(l.x1-l.x0)/2+s*.6)continue}c=l.y1}c<=n+r&&c>a&&(a=c,o=l.teil)}}return{y:a,teil:o}}schieben(e,t,n,s=.55){let r=!1;for(let a of this.nahe(e.x-t-.1,e.z-t-.1,e.x+t+.1,e.z+t+.1,Jb)){if(a.art==="rampe"||a.art==="spitze"||a.y1<=e.y+s||a.y0>=e.y+n)continue;if(a.art==="rund"){let f=(a.x0+a.x1)/2,d=(a.z0+a.z1)/2,v=(a.x1-a.x0)/2+t,x=e.x-f,m=e.z-d,p=Math.hypot(x,m);if(p<v){let y=p>1e-4?v/p:0;e.x=f+(p>1e-4?x*y:v),e.z=d+m*y,r=!0}continue}let o=Math.max(a.x0,Math.min(e.x,a.x1)),l=Math.max(a.z0,Math.min(e.z,a.z1)),c=e.x-o,h=e.z-l,u=c*c+h*h;if(!(u>=t*t))if(r=!0,u>1e-8){let f=Math.sqrt(u);e.x=o+c/f*t,e.z=l+h/f*t}else{let f=e.x-a.x0,d=a.x1-e.x,v=e.z-a.z0,x=a.z1-e.z,m=Math.min(f,d,v,x);m===f?e.x=a.x0-t:m===d?e.x=a.x1+t:m===v?e.z=a.z0-t:e.z=a.z1+t}}return r}decke(e,t,n,s,r,a=null){let o=1e9;for(let l of this.nahe(e-s*.7,t-s*.7,e+s*.7,t+s*.7,Dm)){if(l.art==="glas"||l.teil===a||l.teil.v&&(l.art==="rampe"||l.art==="spitze")&&(e<l.x0||e>l.x1||t<l.z0||t>l.z1))continue;let c=l.art==="rampe"||l.art==="spitze"?i.flaeche(l,e,t)-.15:l.y0;c>n+.6&&c<o&&(o=c)}return o}strahl(e,t,n,s=!0,r=null){let a=n,o=null,l=null;for(let y=0,b=0;y<=n;){let g=e[0]+t[0]*y,_=e[1]+t[1]*y,M=e[2]+t[2]*y,E=this.g.hoehe(g,M);if(_<E){let R=b,S=y;for(let w=0;w<8;w++){let C=(R+S)/2;e[1]+t[1]*C<this.g.hoehe(e[0]+t[0]*C,e[2]+t[2]*C)?S=C:R=C}a=S,o="boden";break}b=y,y+=E===vh?1.5:Math.max(1.2,Math.min(12,(_-E)*.6))}let c=++this.marke,h=Math.floor(e[0]/Jn),u=Math.floor(e[2]/Jn),f=t[0]>0?1:-1,d=t[2]>0?1:-1,v=Math.abs(t[0])>1e-9?Jn/Math.abs(t[0]):1e9,x=Math.abs(t[2])>1e-9?Jn/Math.abs(t[2]):1e9,m=Math.abs(t[0])>1e-9?((h+(f>0?1:0))*Jn-e[0])/t[0]:1e9,p=Math.abs(t[2])>1e-9?((u+(d>0?1:0))*Jn-e[2])/t[2]:1e9;for(let y=0;y<=a;){let b=this.gitter.get(Of(h,u));if(b)for(let g of b){if(g.m===c||(g.m=c,s&&g.art==="glas")||r&&g.teil===r)continue;let _=Lm(g,e,t,a);_!==null&&_<a&&(a=_,o=g.teil)}m<p?(y=m,m+=v,h+=f):(y=p,p+=x,u+=d)}return{t:a,treffer:o}}vollstrahl(e,t,n,s){let r=n,a=null;for(let o of s)for(let l of this.formen({...o,t:Zi[`s_${o.form}_${Lt[o.t].stoff}`],v:0})){let c=Lm(l,e,t,r);c!==null&&c<r&&(r=c,a=o)}return{t:r,treffer:a}}sicht(e,t){let n=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=Math.hypot(n[0],n[1],n[2]);return s<.01?!0:this.strahl(e,[n[0]/s,n[1]/s,n[2]/s],s).treffer===null}},Dm=[],Jb=[];function Lm(i,e,t,n){if(i.art==="rund"){let c=(i.x0+i.x1)/2,h=(i.z0+i.z1)/2,u=(i.x1-i.x0)/2,f=e[0]-c,d=e[2]-h,v=t[0]*t[0]+t[2]*t[2];if(v<1e-9)return null;let x=f*t[0]+d*t[2],m=f*f+d*d-u*u,p=x*x-v*m;if(p<0)return null;let y=(-x-Math.sqrt(p))/v,b=e[1]+t[1]*y;return y>=0&&b>=i.y0&&b<=i.y1?y:null}let s=0,r=n;for(let c=0;c<3;c++){let h=c===0?i.x0:c===1?i.y0-(i.art==="rampe"?.15:0):i.z0,u=c===0?i.x1:c===1?i.y1:i.z1;if(Math.abs(t[c])<1e-9){if(e[c]<h||e[c]>u)return null;continue}let f=(h-e[c])/t[c],d=(u-e[c])/t[c];if(f>d){let v=f;f=d,d=v}if(f>s&&(s=f),d<r&&(r=d),s>r)return null}if(i.art!=="rampe"&&i.art!=="spitze")return s;let a=c=>e[1]+t[1]*c-Ws.flaeche(i,e[0]+t[0]*c,e[2]+t[2]*c)+.07,o=a(s);if(Math.abs(o)<.08)return s;let l=Math.max(2,Math.ceil((r-s)/.5));for(let c=1;c<=l;c++){let h=s+(r-s)*c/l,u=a(h);if(u*o<0||Math.abs(u)<.08){let f=h-(r-s)/l,d=h;for(let v=0;v<6;v++){let x=(f+d)/2;a(x)*o>0?f=x:d=x}return f}o=u}return null}var Qn={sportwagen:{name:"Sportwagen",tempo:34,zug:15,lenk:1.9,griff:6.5,r:1.35,h:1.25,hp:700,schwer:1,sitz:[.36,.12,-.1],boden:0,gelaende:.55,sitze:2},auto:{name:"Auto",tempo:29,zug:13,lenk:1.9,griff:6.3,r:1.4,h:1.45,hp:850,schwer:1.1,sitz:[.36,.14,-.05],boden:0,gelaende:.7,sitze:4},gelaende:{name:"Gel\xE4ndewagen",tempo:24,zug:11,lenk:1.8,griff:6,r:1.45,h:2,hp:1e3,schwer:1.4,sitz:[.4,.5,.05],boden:0,gelaende:.95,sitze:4},monstertruck:{name:"Monstertruck",tempo:21,zug:10,lenk:1.6,griff:5,r:1.9,h:3,hp:1500,schwer:2.4,sitz:[.38,1.5,0],boden:0,gelaende:1,sitze:2,walze:!0},buggy:{name:"Buggy",tempo:30,zug:16,lenk:2.1,griff:5.6,r:1.4,h:1.45,hp:750,schwer:.9,sitz:[.33,.02,-.12],boden:0,gelaende:.95,sitze:2},quad:{name:"Quad",tempo:23,zug:14,lenk:2.5,griff:7,r:.8,h:1.3,hp:500,schwer:.6,sitz:[0,.42,-.3],boden:0,gelaende:.95,sitze:2,offen:!0},dirtbike:{name:"Dirtbike",tempo:29,zug:17,lenk:2.7,griff:7.5,r:.55,h:1.3,hp:400,schwer:.4,sitz:[0,.52,-.25],boden:0,gelaende:.9,sitze:1,offen:!0},hover:{name:"Hover-Car",tempo:28,zug:12,lenk:2.1,griff:2.2,r:1.4,h:1.3,hp:750,schwer:.9,sitz:[0,.15,-.1],boden:.45,gelaende:1,sitze:1,schwebt:!0}};for(let i of Object.values(Qn))i.breit=i.offen?i.r*.75:i.walze?1.35:1.02,i.enden=i.offen?[.5,-.5]:[1.25,-1.25];function km(i,e,t=.36){for(let n of e){let s=Qn[n.art];if(i.y>n.y+s.h-.35||i.y+1.6<n.y)continue;let r=Math.sin(n.gier),a=Math.cos(n.gier),o=i.x-n.x,l=i.z-n.z,c=Math.max(-1,Math.min(1,(o*r+l*a)/s.enden[0]))*s.enden[0],h=o-r*c,u=l-a*c,f=Math.hypot(h,u),d=s.breit*.96+t;f<d&&f>.001&&(i.x+=h/f*(d-f),i.z+=u/f*(d-f))}}function Bf(i,e,t,n){let s=Qn[i.art],r=e?(e.t&1?1:0)-(e.t&2?1:0):0,a=e?(e.t&4?1:0)-(e.t&8?1:0):0,o=e?!!(e.t&16):!0,l=e&&e.t&64?1.18:1,c=i.y<-.3&&!s.schwebt,h=s.tempo*l*(c?.3:1);(i.boden||s.schwebt)&&(r>0?i.tempo+=s.zug*l*(1-Math.max(0,i.tempo)/h)*n*(i.tempo<0?2:1):r<0?i.tempo-=(i.tempo>0?s.zug*2:s.zug*.6*(1+i.tempo/(h*.35)))*n:i.tempo*=Math.exp(-.55*n),o&&(i.tempo*=Math.exp(-(e?1.8:3)*n))),i.lenk+=(a-i.lenk)*(1-Math.exp(-9*n));let u=Math.abs(i.tempo),f=Math.min(1,u/5)*(1-.45*Math.min(1,u/s.tempo));i.gier+=i.lenk*s.lenk*f*Math.sign(i.tempo||1)*n*(o&&e?1.45:1),i.quer+=-i.lenk*u*(o&&e?.9:.35)*n*3,i.quer*=Math.exp(-(o&&e?s.griff*.35:s.griff)*n);let d=Math.sin(i.gier),v=Math.cos(i.gier),x=d*i.tempo+v*i.quer,m=v*i.tempo-d*i.quer,p=Math.max(1,Math.ceil(u*n/.5)),y=0;for(let P=0;P<p;P++){let U=i.x,F=i.z;i.x+=x*n/p,i.z+=m*n/p;let L=i.x,N=i.z,Y=!1;for(let J of s.enden){let re={x:i.x+d*J,y:i.y,z:i.z+v*J},ge=re.x,Ee=re.z;t.schieben(re,s.breit,s.h,.75)&&(Y=!0,i.x+=re.x-ge,i.z+=re.z-Ee,i.gier+=Math.max(-.05,Math.min(.05,((re.x-ge)*v-(re.z-Ee)*d)/(J*3))))}if(Y){let J=Math.hypot(i.x-L,i.z-N);J>.01&&(y=Math.max(y,u*Math.min(1,J*6)),i.tempo*=.8,i.quer*=.5)}if(t.boden(i.x,i.z,i.y,.4,.9).y>i.y+1.15){i.x=U,i.z=F,y=Math.max(y,u),i.tempo*=-.25;break}}i.x=Math.max(-500,Math.min(500,i.x)),i.z=Math.max(-500,Math.min(500,i.z));let b=1.35,g=(P,U)=>{let F=t.boden(P,U,i.y,.2,1.1).y;return s.schwebt||F>-1.2?Math.max(F,s.schwebt?0:-1.2):-1.2},_=g(i.x+d*b,i.z+v*b),M=g(i.x-d*b,i.z-v*b),E=g(i.x+v*.8,i.z-d*.8),R=g(i.x-v*.8,i.z+d*.8),S=t.boden(i.x,i.z,i.y,.3,1.1).y,w=Math.max((_+M+E+R)/4,Math.min(S,Math.max(_,M)),s.schwebt?0:-1.2)+s.boden;i.vy-=19*n;let C=i.y+i.vy*n;if(C<=w){!i.boden&&i.vy<-11&&(y=Math.max(y,-i.vy*.6)),C=i.y+(w-i.y)*(1-Math.exp(-(s.schwebt?7:18)*n)),C<w-.4&&(C=w-.4),i.vy=Math.max(i.vy,i.boden&&w>i.y?Math.min(7,(w-i.y)/n*.25):0),i.boden=!0;let P=Math.atan2(_-M,2*b),U=Math.atan2(E-R,1.6),F=1-Math.exp(-10*n);i.nx+=(P-i.nx)*F,i.nz+=(U-i.nz)*F,i.tempo-=Math.sin(i.nx)*(s.schwebt?5:11)*(1.25-s.gelaende)*n*2}else i.boden=C-w<.12;return i.y=C,y}var Rr={vor:1,zurueck:2,links:4,rechts:8,sprung:16,ducken:32,sprint:64,feuer:128,zielen:256,nachladen:512,nutzen:1024},Xs=1/30,_h=.36,Nn=1.8,Qb=1.25,$s={gehen:5,sprint:7.8,ducken:2.7,zielen:3.3,wasser:3.2,rutsch:9.6},Nm=i=>i.duck?Qb:Nn;function yh(i=0,e=0,t=0){return{x:i,y:e,z:t,vx:0,vy:0,vz:0,gier:0,neig:0,boden:!0,duck:!1,sprint:!1,zielt:!1,wasser:!1,modus:"fuss",fall:0,sprungalt:!1,gleiter:!1,rutsch:0,klett:0}}function Hf(i,e,t,n=Xs){i.gier=e.gier,i.neig=e.neig;let s=e.t,r=(s&8?1:0)-(s&4?1:0),a=(s&1?1:0)-(s&2?1:0),o=Math.hypot(r,a);o>0&&(r/=o,a/=o);let l=Math.sin(i.gier),c=Math.cos(i.gier),h=l*a-c*r,u=c*a+l*r,f=!!(s&16)&&!i.sprungalt;if(i.sprungalt=!!(s&16),i.modus==="luft")return eM(i,h,u,a,f,t,n);if(i.klett)if(s&2||i.klett-i.y>3)i.klett=0;else{let R=t.decke(i.x,i.z,i.y,.2,Nn)-Nn,S=Math.min(i.klett+.08,R,i.y+5.4*n),w=S<=i.y+.001&&i.y<i.klett;return i.vx=i.vz=0,i.y=Math.max(i.y,S),i.vy=0,i.boden=!1,i.sprint=i.zielt=!1,w?i.klett=0:i.y>=i.klett&&(i.klett=0,i.vx=l*4.6,i.vz=c*4.6,i.vy=1.6),i.fall=0,0}if(s&1&&s&16&&!i.boden&&i.vy<4.5&&!i.wasser){let R=i.x+l*.72,S=i.z+c*.72,w=t.boden(R,S,i.y+1.6,.12,0),C=w.y-i.y;if(C>.62&&C<1.6&&t.decke(R,S,w.y+.05,.25,Nn)>=w.y+Nn&&t.decke(i.x,i.z,i.y,.2,Nn)>w.y+1)return i.klett=w.y,i.duck=!1,0}i.zielt=!!(s&256);let d=!!(s&32);d?i.duck=!0:i.duck&&t.decke(i.x,i.z,i.y,_h,Nn)>i.y+Nn&&(i.duck=!1);let v=Math.hypot(i.vx,i.vz);d&&!i.rutschalt&&i.boden&&v>5.4&&(i.rutsch=.95),i.rutschalt=d,!d||!i.boden||f?i.rutsch=0:i.rutsch=Math.max(0,i.rutsch-n),i.sprint=!!(s&64)&&a>.3&&!i.duck&&!i.zielt,i.rutsch>0&&v>.5&&(h=i.vx/v,u=i.vz/v);let x=i.rutsch>0?$s.ducken+($s.rutsch-$s.ducken)*Math.min(1,i.rutsch*1.6):i.wasser?$s.wasser:i.duck?$s.ducken:i.zielt?$s.zielen:i.sprint?$s.sprint:$s.gehen,m=i.boden?14:3.2,p=1-Math.exp(-m*n);i.vx+=(h*x-i.vx)*p,i.vz+=(u*x-i.vz)*p,f&&i.boden&&(i.vy=7,i.boden=!1);let y=Math.max(1,Math.ceil(Math.hypot(i.vx,i.vz)*n/.25)),b=Nm(i);for(let R=0;R<y;R++){let S=i.x,w=i.z;i.x+=i.vx*n/y,i.z+=i.vz*n/y,t.wagen&&km(i,t.wagen.values()),t.schieben(i,_h,b);let C=i.boden&&t.g.hoehe(i.x,i.z)>i.y+.02,P=t.boden(i.x,i.z,i.y);if(P.y>i.y+.6||C&&t.g.steil(i.x,i.z)>.42&&t.g.hoehe(i.x,i.z)>i.y&&P.teil===null){P.y>i.y+.6+1.5,i.x=S,i.z=w,i.vx*=.5,i.vz*=.5;break}}i.vy-=19*n,i.vy<-42&&(i.vy=-42);let g=i.y+i.vy*n;if(i.vy>0){let R=t.decke(i.x,i.z,i.y,_h,b);g+b>R&&(g=Math.max(i.y,R-b),i.vy=0)}let _=t.boden(i.x,i.z,Math.max(i.y,g),.3,i.boden?.6:.25),M=0;g<=_.y||i.boden&&i.vy<=0&&i.y-_.y<.55?(i.boden||(M=-i.vy),g=_.y,i.vy=0,i.boden=!0):i.boden=!1,i.wasser=g<-1.05&&_.y<-1.05,(i.wasser||g<-1.1)&&_.y<-1.1&&t.g.hoehe(i.x,i.z)!==-1e3&&(g=Math.max(g,-1.1),i.vy=Math.max(i.vy,0),i.boden=!0,i.wasser=!0),i.y=g;let E=505;return i.x=Math.max(-E,Math.min(E,i.x)),i.z=Math.max(-E,Math.min(E,i.z)),i.fall=M,M}function eM(i,e,t,n,s,r,a){let o=Math.max(r.g.hoehe(i.x,i.z),0),l=i.y-o;!i.gleiter&&(l<62||s&&l<260)?i.gleiter=!0:i.gleiter&&s&&l>70&&(i.gleiter=!1);let c=Math.max(0,-i.neig),h=i.gleiter?15:13+c*8,u=i.gleiter?6.5+c*2.5:24+c*16,f=1-Math.exp(-2.2*a);i.vx+=(e*h-i.vx)*f,i.vz+=(t*h-i.vz)*f,i.vy+=(-u-i.vy)*f,i.x+=i.vx*a,i.z+=i.vz*a,i.x=Math.max(-505,Math.min(505,i.x)),i.z=Math.max(-505,Math.min(505,i.z)),r.schieben(i,_h,Nn,.1);let d=i.y+i.vy*a,v=r.boden(i.x,i.z,i.y,.3,.2),x=v.y<-1.1&&r.g.hoehe(i.x,i.z)!==-1e3?-1.1:v.y;return d<=x?(i.y=x,i.vy=0,i.modus="fuss",i.gleiter=!1,i.boden=!0,i.fall=0,-1):(i.y=d,i.boden=!1,0)}function ji(i,e){let t=Math.cos(e);return[Math.sin(i)*t,Math.sin(e),Math.cos(i)*t]}function Vf(i,e,t){let n=ji(i.gier,i.neig),s=Math.sin(i.gier),r=Math.cos(i.gier),a=e?1.25:2.15,o=e?.42:.47,l=Nm(i)-.05,c=[i.x,i.y+l,i.z],h=[c[0]-r*o-n[0]*a,c[1]+.12-n[1]*a,c[2]+s*o-n[2]*a],u=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],f=Math.hypot(u[0],u[1],u[2]),d=t?Math.max(.25,Math.min(f,t.strahl(c,[u[0]/f,u[1]/f,u[2]/f],f+.25,!1).t-.25)):f;return[c[0]+u[0]/f*d,c[1]+u[1]/f*d,c[2]+u[2]/f*d]}function Gf(i,e){let t=new ht,n=[0,1,2].map(s=>i.reduce((r,a)=>r+a[s],0)/i.length);return t.setAttribute("position",new et(i.flatMap(s=>s.map((r,a)=>n[a]+(r-n[a])*.95)),3)),t.setIndex(e),new xe(t,new Ot({transparent:!0,side:Bt,depthTest:!1,depthWrite:!1,fog:!1}))}function Um(i){let e=new pt,t=[0,1,2,0,2,3];if(i==="wand")for(let n=0;n<9;n++){let s=-2+n%3*4/3,r=n/3|0;e.add(Gf([[s,r,0],[s+4/3,r,0],[s+4/3,r+1,0],[s,r+1,0]],t))}else for(let n=0;n<4;n++){let s=n%2?2:-2,r=n>1?2:-2,a=i==="rampe"?o=>(2-o)*3/4+.04:()=>.03;i==="dach"?e.add(Gf([[s,.04,r],[0,.04,r],[0,1.54,0],[s,.04,0]],t)):e.add(Gf([[s,a(r),r],[0,a(r),r],[0,a(0),0],[s,a(0),0]],t))}return e.children.forEach((n,s)=>{n.userData.feld=s,n.renderOrder=8}),e}var tM=new Map,Cr=i=>Math.floor(i/4)*4+2;function Fm(i,e,t,n,s=tM){let r=nM(i,e,t),a=!i.boden,o=c=>!!c&&Wf(c,e,n,s);if(e!=="wand"&&!i.wasser&&i.neig<=.12&&(a||i.neig<-.5&&!iM(i,r,n)||sM(i,r,n))){let c=rM(i,e,r.d,n,a);if(o(c))return c}let l={...r,y:r.y-3};return r.y>i.y+.3&&i.neig<=.25&&!o(r)&&o(l)?l:r}function nM(i,e,t){let n=ji(i.gier,Math.max(-.9,Math.min(.9,i.neig))),s=3,r=i.x+n[0]*s,a=i.z+n[2]*s,o=(Math.round(i.gier/(Math.PI/2))%4+4)%4,l=i.y+(i.neig>.45?3:i.neig<-.62&&i.y>3?-3:0),c=Math.round((e==="boden"?i.y+(i.neig>.25?3:0):l)/3)*3;if(e==="wand"){let h=Math.sin(i.gier),u=Math.cos(i.gier);return(o+t)%2===1?{x:h>=0?Math.ceil((i.x+.6)/4)*4:Math.floor((i.x-.6)/4)*4,y:c,z:Math.floor(i.z/4+u*.12)*4+2,d:1}:{x:Math.floor(i.x/4+h*.12)*4+2,y:c,z:u>=0?Math.ceil((i.z+.6)/4)*4:Math.floor((i.z-.6)/4)*4,d:0}}return{x:Cr(r),y:c,z:Cr(a),d:e==="rampe"?(o+2+t)%4:0}}var Om=(i,e)=>e.x===Cr(i.x)&&e.z===Cr(i.z),iM=(i,e,t)=>!Om(i,e)&&t.boden(e.x,e.z,i.y,.3,.3).y<i.y-2;function sM(i,e,t){if(Om(i,e))return!1;let n=[Math.sin(i.gier),0,Math.cos(i.gier)],s=(o,l)=>Math.abs(l)<1e-6?1e9:((l>0?2:-2)-(o-Cr(o)))/l,r=t.strahl([i.x,i.y+1.1,i.z],n,Math.min(s(i.x,n[0]),s(i.z,n[2]))+.2,!1).treffer,a=r&&r!=="boden"&&Lt[r.t];return!!a&&(a.bau==="wand"||a.traeger==="wand")}function rM(i,e,t,n,s){let r=Cr(i.x),a=Cr(i.z),o=n.boden(i.x,i.z,i.y,.3,.3),l=o.teil;if(!l||l.form!=="rampe"&&l.form!=="dach"||l.x!==r||l.z!==a)return{x:r,y:Math.round((i.y-o.y<2.4?o.y:i.y-.5)/3)*3,z:a,d:t};if(e!=="rampe"||!s||i.neig>-.3)return null;let c={x:r,y:l.y+3,z:a,d:t,hoch:!0};return n.decke(i.x,i.z,i.y,.3,Nn)>aM(c,i)+Nn+.05?c:null}var aM=(i,e)=>i.y+1.5+.75*[i.z-e.z,i.x-e.x,e.z-i.z,e.x-i.x][i.d];function Bm(i,e,t,n=0){if(e.form!=="rampe"&&e.form!=="dach")return!1;let s=n?3.1:e.v?1:2.2,r=n>1?3.1:1;for(let a of t.teile.get(e.id).fs){if(i.x<a.x0||i.x>a.x1||i.z<a.z0||i.z>a.z1||i.y<e.y-r||i.y>e.y+3)continue;let o=a.art==="kasten"?a.y1:Ws.flaeche(a,i.x,i.z);if(i.y>=o||i.y<=o-s)continue;let l=t.decke(i.x,i.z,i.y,.3,Nn,e)-Nn-.05;if(o>l){if(o-.15>=i.y+Nn||a.art!=="rampe"||l<a.y0+.4)continue;let c=(o-l)/(a.y1-a.y0)*(a.d%2?a.x1-a.x0:a.z1-a.z0)*(a.d<2?1:-1);a.d%2?i.x=Math.max(a.x0+.5,Math.min(a.x1-.5,i.x+c)):i.z=Math.max(a.z0+.5,Math.min(a.z1-.5,i.z+c)),o=Ws.flaeche(a,i.x,i.z)}return i.y=Math.max(i.y,o+.02),n&&Object.assign(i,{vy:Math.min(0,i.vy),boden:!0,klett:0}),!0}return!1}var Yo=(i,e)=>`${i==="wand"?"w"+e.d%2:i==="boden"?"b":"r"}:${e.x}:${e.y}:${e.z}`;function oM(i,e,t,n){let s=t.g,r=e==="wand"?i.d%2?[[0,-2],[0,2],[0,0]]:[[-2,0],[2,0],[0,0]]:[[-2,-2],[2,-2],[-2,2],[2,2],[0,0]],a=1e9;for(let[l,c]of r){let h=s.hoehe(i.x+l,i.z+c);if(h>i.y-.35&&h<i.y+3)return!0;a=Math.min(a,i.y-h)}for(let l of lM(i,e))if(n.has(l))return!0;let o=2.05;for(let l of t.nahe(i.x-o,i.z-o,i.x+o,i.z+o)){let c=Lt[l.teil.t];if(!(c.natur||c.bau)&&l.y1>i.y-.4&&l.y0<i.y+(e==="boden"?.3:3.1))return!0}return!1}function lM(i,e){let t=[],n=(r,a,o)=>{t.push(`b:${r}:${a}:${o}`,`r:${r}:${a}:${o}`,`b:${r}:${a+3}:${o}`,`r:${r}:${a+3}:${o}`,`r:${r}:${a-3}:${o}`)},s=(r,a,o)=>t.push(`w1:${r-2}:${a}:${o}`,`w1:${r+2}:${a}:${o}`,`w0:${r}:${a}:${o-2}`,`w0:${r}:${a}:${o+2}`);if(e==="wand"){if(i.d%2){n(i.x-2,i.y,i.z),n(i.x+2,i.y,i.z),t.push(`w1:${i.x}:${i.y}:${i.z-4}`,`w1:${i.x}:${i.y}:${i.z+4}`);for(let r of[-2,2])for(let a of[-2,2])t.push(`w0:${i.x+r}:${i.y}:${i.z+a}`)}else{n(i.x,i.y,i.z-2),n(i.x,i.y,i.z+2),t.push(`w0:${i.x-4}:${i.y}:${i.z}`,`w0:${i.x+4}:${i.y}:${i.z}`);for(let r of[-2,2])for(let a of[-2,2])t.push(`w1:${i.x+r}:${i.y}:${i.z+a}`)}t.push(`w${i.d%2}:${i.x}:${i.y-3}:${i.z}`,`w${i.d%2}:${i.x}:${i.y+3}:${i.z}`)}else{s(i.x,i.y,i.z),s(i.x,i.y-3,i.z);for(let[r,a]of[[4,0],[-4,0],[0,4],[0,-4]])t.push(`b:${i.x+r}:${i.y}:${i.z+a}`,`r:${i.x+r}:${i.y}:${i.z+a}`,`r:${i.x+r}:${i.y-3}:${i.z+a}`,`r:${i.x+r}:${i.y+3}:${i.z+a}`,`b:${i.x+r}:${i.y+3}:${i.z+a}`);t.push(e==="boden"?`r:${i.x}:${i.y}:${i.z}`:`b:${i.x}:${i.y}:${i.z}`,`r:${i.x}:${i.y-3}:${i.z}`,`r:${i.x}:${i.y+3}:${i.z}`,`b:${i.x}:${i.y+3}:${i.z}`,`b:${i.x}:${i.y-3}:${i.z}`)}return t}function Wf(i,e,t,n,s=[]){if(!Gs.includes(e)||n.has(Yo(e,i))||i.y<-3||i.y>120||Math.abs(i.x)>500||Math.abs(i.z)>500)return!1;let r=.3,a=e==="wand"?i.d%2?[i.x-.05,i.z-2+r,i.x+.05,i.z+2-r]:[i.x-2+r,i.z-.05,i.x+2-r,i.z+.05]:[i.x-2+r,i.z-2+r,i.x+2-r,i.z+2-r],o=e==="boden"?i.y-.12:i.y+.2,l=e==="boden"?i.y-.02:i.y+2.8;for(let c of t.nahe(...a)){let h=Lt[c.teil.t];if(!(h.bau||h.natur)&&c.y1>o&&c.y0<l)return!1}return oM(i,e,t,n)}var Un=[{id:"gewoehnlich",name:"Gew\xF6hnlich",farbe:"#9aa3ab"},{id:"ungewoehnlich",name:"Ungew\xF6hnlich",farbe:"#58b84a"},{id:"selten",name:"Selten",farbe:"#3f8fe8"},{id:"episch",name:"Episch",farbe:"#a45be0"},{id:"legendaer",name:"Legend\xE4r",farbe:"#eda53a"},{id:"mythisch",name:"Mythisch",farbe:"#ff5a6e"}],St={pistole:{name:"Pistole",schaden:25,takt:.16,magazin:14,laden:1.3,mun:"leicht",streu:.012,weit:60,kopf:1.75,bau:26,rueck:.01},mp:{name:"Maschinenpistole",schaden:16,takt:.075,magazin:30,laden:1.9,mun:"leicht",streu:.03,weit:45,auto:!0,kopf:1.5,bau:20,rueck:.006},sturmgewehr:{name:"Sturmgewehr",schaden:31,takt:.18,magazin:30,laden:2.2,mun:"mittel",streu:.014,weit:120,auto:!0,kopf:1.5,bau:32,rueck:.009},schrotflinte:{name:"Schrotflinte",schaden:10.5,kugeln:9,takt:.85,magazin:6,laden:3.2,mun:"schrot",streu:.055,kreuz:[.022,.2],weit:16,kopf:1.6,bau:9,rueck:.03},scharfschuetze:{name:"Scharfsch\xFCtzengewehr",schaden:100,takt:1.4,magazin:3,laden:2.8,mun:"schwer",streu:.045,zielstreu:6e-4,weit:400,kopf:2.2,bau:100,rueck:.04,fern:!0},raketenwerfer:{name:"Raketenwerfer",schaden:95,takt:1.2,magazin:1,laden:3,mun:"rakete",streu:.006,kreuz:[.055,1],weit:300,kopf:1,bau:330,rueck:.035,rakete:!0}};var Ss={verband:{name:"Verband",zeit:3,leben:15,bis:75,stapel:15,menge:5},medikit:{name:"Medikit",zeit:8,leben:100,bis:100,stapel:3,menge:1},schild_klein:{name:"Kleiner Schildtrank",zeit:2,schild:25,bis:50,stapel:6,menge:3},schild_gross:{name:"Gro\xDFer Schildtrank",zeit:5,schild:50,bis:100,stapel:3,menge:1}},Ko={leicht:["Leichte Munition",30],mittel:["Mittlere Munition",20],schrot:["Schrotpatronen",8],schwer:["Schwere Munition",6],rakete:["Raketen",2]},Hm={holz:"Holz",stein:"Stein",metall:"Metall"};var cM=[300,500,800,1200,1800,2600],X=(i,e,t,n,s={})=>({id:i,name:e,stufe:t,art:n,preis:cM[t],...s}),Mt=(i,e,t,n,s={})=>X(i,e,t,n,{exklusiv:!0,...s}),Li=[X("rekrut","Rekrut Milo",0,"outfit",{start:!0}),X("rekrutin","Rekrutin Ida",0,"outfit",{start:!0}),X("felix","Felix",5,"outfit",{gang:"felix"}),X("felix_kapuze","Felix \u2013 Kapuzenpulli",3,"outfit",{gang:"felix"}),X("felix_gamer","Felix \u2013 Zockernacht",4,"outfit",{gang:"felix"}),X("felix_winter","Felix \u2013 Wintertag",3,"outfit",{gang:"felix"}),X("knochenmann","Knochenmann",3,"outfit"),X("glanzstern","Glanzstern",4,"outfit"),X("buehnenstern","B\xFChnenstern",3,"outfit"),X("sturmjarl","Sturmjarl",5,"outfit"),X("karminexo","Magenta-Exo",5,"outfit"),X("exopilot","Exo-Pilot",4,"outfit"),X("eisenregent","Eisenregent",5,"outfit"),X("raplegende","Raplegende",4,"outfit"),X("neonlaeufer","Neonl\xE4ufer",3,"outfit"),X("strassenkoenig","Stra\xDFenk\xF6nig",2,"outfit"),X("astronaut","Raumpionier",3,"outfit"),X("astronaut_jj","Missionsastronaut",4,"outfit"),X("sternenforscher","Sternenforscher",2,"outfit"),X("ninja","Schattenninja",3,"outfit"),X("ritter","Ritter",3,"outfit"),X("koenig","K\xF6nig",4,"outfit"),X("roboter","Roboter R-7",3,"outfit"),X("pirat","Pirat",2,"outfit"),X("feuerwehr","Feuerwehr",1,"outfit"),X("agent","Geheimagent",2,"outfit"),X("forscherin","Forscherin",1,"outfit"),X("sportler","Sportler",1,"outfit"),X("zockerin","Zockerin",2,"outfit"),X("waldwaechterin","Waldw\xE4chterin",3,"outfit"),X("eiskrieger","Eiskrieger",4,"outfit"),X("lavakrieger","Lavakrieger",4,"outfit"),X("samurai","Samurai",4,"outfit"),X("rubina","Rubina",3,"outfit"),X("jaro","Jaro",3,"outfit"),X("leander","Leander",2,"outfit"),X("goldritter","Goldritter",5,"outfit"),X("knochenwacht","Knochenwacht",4,"outfit"),X("rostbart","K\xE4pt\u2019n Rostbart",5,"outfit"),X("sonnenklinge","Sonnenklinge",5,"outfit"),Mt("donnerfuchs","Donnerfuchs",3,"outfit"),Mt("wolkenpilotin","Wolkenpilotin",3,"outfit"),Mt("kristallwacht","Kristallw\xE4chter",4,"outfit"),Mt("nachtrabe","Nachtrabe",4,"outfit"),Mt("smaragddrache","Smaragddrache",5,"outfit"),Mt("sturmkaiser","Sturmkaiser",5,"outfit"),Mt("picke_blitz","Blitzspalter",4,"picke"),Mt("picke_feder","Federsense",4,"picke"),Mt("gleiter_doppeldecker","Doppeldecker",4,"gleiter"),Mt("gleiter_rabe","Rabenschwingen",5,"gleiter"),Mt("ruck_laterne","Sturmlaterne",3,"ruecken"),Mt("ruck_kristallkern","Kristallkern",4,"ruecken"),Mt("ruck_drachenei","Drachenei",5,"ruecken"),Mt("auto_donnerkrad","Donnerkrad",4,"fahrzeug",{wagen:"dirtbike",form:"donnerkrad"}),Mt("auto_rabenpfeil","Rabenpfeil",4,"fahrzeug",{wagen:"sportwagen",form:"rabenpfeil",zu:!0}),Mt("auto_drache","Drachenwagen",5,"fahrzeug",{wagen:"gelaende",form:"drachenwagen",zu:!0}),Mt("auto_kaiser","Kaisergleiter",5,"fahrzeug",{wagen:"hover",form:"kaisergleiter"}),Mt("emote_blitztanz","Blitztanz",3,"emote",{dauer:0}),Mt("emote_pirouette","Pirouette",3,"emote",{dauer:0}),Mt("emote_gleitschritt","Gleitschritt",4,"emote",{dauer:0}),Mt("emote_schattenboxen","Schattenboxen",3,"emote",{dauer:0}),Mt("emote_kreisel","Kreisel",4,"emote",{dauer:0}),Mt("emote_schwebesitz","Schwebesitz",5,"emote",{dauer:0}),Mt("schuh_donner","Donnertreter",3,"schuhe",{farbe:"#2f7bff",glut:1}),Mt("schuh_glut","Glutl\xE4ufer",4,"schuhe",{farbe:"#ff5a1e",glut:1}),Mt("lack_sturm","Sturmblitz",4,"waffenlack",{farbe:"#4fd8ff",muster:5}),Mt("lack_amethyst","Amethyst",4,"waffenlack",{farbe:"#b06bff",muster:6}),Mt("land_donner","Donnerschlag",5,"landung",{farbe:"#72ecff"}),Mt("sieg_sturmruf","Sturmruf",5,"sieg"),X("picke_standard","Standardhacke",0,"picke",{start:!0}),X("picke_laserhammer","Laserhammer",4,"picke"),X("picke_kristall","Kristallhacke",3,"picke"),X("picke_goldhammer","Goldhammer",4,"picke"),X("picke_drache","Drachenhacke",4,"picke"),X("picke_neonschwert","Neonschwert",3,"picke"),X("picke_feuer","Feuerhacke",3,"picke"),X("picke_eis","Eishacke",2,"picke"),X("picke_roboterarm","Roboterarm",3,"picke"),X("picke_knochen","Knochenhacke",1,"picke"),X("picke_sturmhammer","Sturmhammer",5,"picke"),X("gleiter_standard","Standardgleiter",0,"gleiter",{start:!0}),X("gleiter_ufo","Ufo",4,"gleiter"),X("gleiter_feuerdrache","Feuerdrache",5,"gleiter"),X("gleiter_jetpack","Jetpack",3,"gleiter"),X("gleiter_rakete","Rakete",3,"gleiter"),X("gleiter_flugmotorrad","Flugmotorrad",4,"gleiter"),X("gleiter_kristall","Kristallgleiter",2,"gleiter"),X("gleiter_schwebe","Schwebebrett",2,"gleiter"),X("ruck_keins","Kein Rucksack",0,"ruecken",{start:!0,leer:!0}),X("ruck_rucksack","Rucksack",0,"ruecken",{start:!0}),X("ruck_kristallfluegel","Kristallfl\xFCgel",4,"ruecken"),X("ruck_lichtfluegel","Lichtfl\xFCgel",5,"ruecken"),X("ruck_aeonwuerfel","\xC4onw\xFCrfel",3,"ruecken"),X("ruck_schild","Wappenschild",2,"ruecken"),X("ruck_gitarre","Gitarre",2,"ruecken"),X("ruck_kaetzchen","K\xE4tzchen",3,"ruecken"),X("ruck_raketenduesen","Raketend\xFCsen",3,"ruecken"),X("auto_buggy","W\xFCstenbuggy",5,"fahrzeug",{wagen:"buggy",form:"buggy"}),X("auto_motocross","Motocross Blau",4,"fahrzeug",{wagen:"dirtbike",form:"motocross"}),X("auto_rennquad","Quad Rennrot",4,"fahrzeug",{wagen:"quad",form:"rennquad"}),X("auto_flitzer","Flitzer Rot",5,"fahrzeug",{wagen:"sportwagen",form:"flitzer",zu:!0}),X("auto_coupe","Coup\xE9 Blau",4,"fahrzeug",{wagen:"sportwagen",form:"coupe",zu:!0}),X("auto_kleinwagen","Kleinwagen Himmelblau",1,"fahrzeug",{wagen:"auto",form:"kleinwagen",zu:!0}),X("auto_kompakt","Kompaktwagen Gelb",1,"fahrzeug",{wagen:"auto",form:"kompakt",zu:!0}),X("auto_limousine","Limousine Bronze",2,"fahrzeug",{wagen:"auto",form:"limousine",zu:!0}),X("auto_kombi","Kombi Petrol",2,"fahrzeug",{wagen:"auto",form:"kombi",zu:!0}),X("auto_familienbus","Familienbus Weinrot",2,"fahrzeug",{wagen:"gelaende",form:"familienbus",zu:!0}),X("auto_wildfang","Wildfang Schwarz",3,"fahrzeug",{wagen:"gelaende",form:"wildfang",zu:!0}),X("auto_pritsche","Pritschenwagen Gr\xFCn",3,"fahrzeug",{wagen:"gelaende",form:"pritsche",zu:!0}),X("auto_stadtgelaende","Stadtgel\xE4ndewagen",3,"fahrzeug",{wagen:"gelaende",form:"stadtgelaende",zu:!0}),X("auto_gelaende","Gel\xE4ndewagen Sand",0,"fahrzeug",{start:!0,wagen:"gelaende",lack:"#c9a25a"}),X("auto_gelaende_wald","Gel\xE4ndewagen Wald",1,"fahrzeug",{wagen:"gelaende",lack:"#4c7a48"}),X("auto_sport_rot","Sportwagen Rubin",3,"fahrzeug",{wagen:"sportwagen",lack:"#cf2f2a"}),X("auto_sport_nacht","Sportwagen Nacht",4,"fahrzeug",{wagen:"sportwagen",lack:"#24243a"}),X("auto_monster","Monstertruck Gift",4,"fahrzeug",{wagen:"monstertruck",lack:"#4fae42"}),X("auto_monster_glut","Monstertruck Glut",5,"fahrzeug",{wagen:"monstertruck",lack:"#e0591f"}),X("auto_quad","Quad Welle",2,"fahrzeug",{wagen:"quad",lack:"#2f78d8"}),X("auto_quad_sonne","Quad Sonne",1,"fahrzeug",{wagen:"quad",lack:"#e8b52f"}),X("auto_dirtbike","Dirtbike Orange",2,"fahrzeug",{wagen:"dirtbike",lack:"#ea6a26"}),X("auto_dirtbike_weiss","Dirtbike Frost",2,"fahrzeug",{wagen:"dirtbike",lack:"#e8eef2"}),X("auto_hover","Hover-Car Violett",5,"fahrzeug",{wagen:"hover",lack:"#7a4fd0"}),X("auto_hover_minze","Hover-Car Minze",4,"fahrzeug",{wagen:"hover",lack:"#48c9a4"}),X("emote_winken","Winken",0,"emote",{start:!0}),X("emote_jubel","Jubeln",0,"emote",{start:!0}),X("emote_schritttanz","Schritttanz",1,"emote",{dauer:0}),X("emote_wellentanz","Wellentanz",2,"emote",{dauer:0}),X("emote_roboter","Robotertanz",3,"emote",{dauer:0}),X("emote_drehsprung","Drehsprung",3,"emote",{dauer:0}),X("emote_lachen","Lachen",1,"emote"),X("emote_siegerpose","Siegerpose",2,"emote"),X("emote_luftgitarre","Luftgitarre",3,"emote",{dauer:0,musik:!0}),X("emote_schlagzeug","Luftschlagzeug",2,"emote",{dauer:0,musik:!0}),X("emote_huhn","H\xFChnertanz",1,"emote",{dauer:0}),X("emote_gruppe","Kreistanz (Gruppe)",4,"emote",{dauer:0,gruppe:!0}),X("emote_felix","Felix-Schwung",5,"emote",{dauer:0}),X("schuh_original","Originalschuhe",0,"schuhe",{start:!0,leer:!0}),X("schuh_rot","Rote Renner",1,"schuhe",{farbe:"#d8322c"}),X("schuh_gold","Goldl\xE4ufer",4,"schuhe",{farbe:"#e8b43a"}),X("schuh_neon","Neontreter",3,"schuhe",{farbe:"#38f0c0",glut:1}),X("schuh_nacht","Nachtschatten",2,"schuhe",{farbe:"#22222c"}),X("schuh_himmel","Himmelsst\xFCrmer",2,"schuhe",{farbe:"#4a9cf0"}),X("lack_keiner","Ohne Lackierung",0,"waffenlack",{start:!0,leer:!0}),X("lack_lava","Lava",4,"waffenlack",{farbe:"#ff5a22",muster:1}),X("lack_eis","Eisblume",3,"waffenlack",{farbe:"#8fdcff",muster:2}),X("lack_gold","Blattgold",5,"waffenlack",{farbe:"#f0c040",muster:0}),X("lack_tarn","Waldtarn",1,"waffenlack",{farbe:"#5f7a42",muster:3}),X("lack_neon","Neonstreif",3,"waffenlack",{farbe:"#ff3ac0",muster:4}),X("lack_kristall","Kristall",2,"waffenlack",{farbe:"#a07aff",muster:2}),X("land_staub","Staubwolke",0,"landung",{start:!0,farbe:"#cbb892"}),X("land_blitz","Blitzschlag",4,"landung",{farbe:"#8fd0ff"}),X("land_blumen","Bl\xFCtenregen",2,"landung",{farbe:"#ff9ac8"}),X("land_feuer","Feuerring",3,"landung",{farbe:"#ff7a2a"}),X("land_konfetti","Konfetti",1,"landung",{farbe:"#ffd84a"}),X("land_sterne","Sternenstaub",5,"landung",{farbe:"#ffe9a0"}),X("sieg_faust","Faust zum Himmel",0,"sieg",{start:!0}),X("sieg_verbeugung","Verbeugung",1,"sieg"),X("sieg_salto","Freudensalto",3,"sieg"),X("sieg_krone","Kr\xF6nung",5,"sieg"),X("sieg_tanz","Siegestanz",2,"sieg")],tt=Object.fromEntries(Li.map(i=>[i.id,i])),$f=[["outfit","Outfits"],["picke","Spitzhacken"],["gleiter","Gleiter"],["fahrzeug","Fahrzeuge"],["emote","Emotes"],["ruecken","R\xFCcken"],["schuhe","Schuhe"],["waffenlack","Waffenlacke"],["landung","Landeeffekte"],["sieg","Siegesanimationen"]];var GE="46m 47m 47w 48m 48w 49m 49w 50m 50w 51m 51w 52m 52w 53m 53w 54m 54w 55m 55w 57m".split(" ").map(i=>"alltag_"+i);var Ji={splitter:3,offen:9,nachschub:9,schmieden:3,weite:7,halten:90,dauer:900,wieder:6,hilfe:[{jaeger:5,ab:150,bot:.4},{jaeger:9,ab:95,bot:.65},{jaeger:16,ab:60,bot:1},{jaeger:26,ab:35,bot:1}]},zr=[["tanke","Tanke 7","Die Laternen leuchten wieder. Hier fiel der erste Splitter vom Himmel."],["lindenhain","Lindenhain","Die Familien kehren in ihre H\xE4user zur\xFCck."],["goldacker","Goldacker","Das Korn w\xE4chst wieder, seit der Sturm hier schweigt."],["spiegelsee","Spiegelsee","Im klaren Wasser sieht man, wie die Krone einst zerbrach."],["muschelbucht","Muschelbucht","Die ersten Boote laufen wieder aus."],["fluesterwald","Fl\xFCsterwald","Die B\xE4ume erz\xE4hlen, wer den Sturm geweckt hat."],["altwerk","Altwerk","In den Hallen lagen Pl\xE4ne f\xFCr eine Maschine, die Wetter macht."],["stahlwerk","Stahlwerk Nord","Hier wurde die Sturmmaschine gegossen."],["sturmspitze","Sturmspitze","Vom Gipfel aus sieht man zum ersten Mal wieder den Himmel."],["anlage","Anlage Null","Die Sturmmaschine steht still. Jemand hat sie absichtlich gestartet."],["kronstadt","Kronstadt","Die Krone ist heil, die Insel ist frei."]].map(([i,e,t],n)=>({id:i,name:e,text:t,ab:(n+1)*(n+6)/2,lohn:100+n*25})),bh=(i=0)=>zr.filter(e=>i>=e.ab).length,ws={krone:["Kronenjagd",1],kronentrupp:["Kronenjagd Trupp",4],solo:["Solo",1],duo:["Duo",2],trupp:["Trupp",4],duell:["1 gegen 1",1],schnell:["Schnelles Gefecht",1],uebung:["\xDCbungsinsel",1]};var Sh={klar:{oben:"#0f52cf",horizont:"#9fd6fb",sonne:"#ffeccb",kraft:3.5,himmel:"#b9dcff",erde:"#9c9068",hell:1.15,nebel:7e-4,wolken:.43,hoch:.8,dreh:.7,regen:0},abend:{oben:"#3350ae",horizont:"#ffbd86",sonne:"#ffb768",kraft:3.5,himmel:"#d5bfe6",erde:"#a07458",hell:1.1,nebel:9e-4,wolken:.52,hoch:.36,dreh:2.3,regen:0},bedeckt:{oben:"#5d86b4",horizont:"#cfdfea",sonne:"#fff3e2",kraft:2.5,himmel:"#d2e2f2",erde:"#80806a",hell:1.25,nebel:.0014,wolken:.66,hoch:.8,dreh:-.6,regen:0},regen:{oben:"#42566e",horizont:"#a3b4c4",sonne:"#e6eefa",kraft:1.5,himmel:"#b6c8dc",erde:"#6a6f66",hell:1.3,nebel:.0024,wolken:.82,hoch:.8,dreh:.2,regen:1}},Pa=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float rau(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.0,a=0.5;for(int i=0;i<4;i++){s+=a*rau(p);p=p*2.03+vec2(7.1,3.7);a*=0.5;}return s;}
`,qf=`uniform vec3 uOben,uHor,uSonne,uSf;uniform float uWolken,uArt,uMisch,uHz;uniform sampler2D uWa,uWb;
vec4 wolke2(vec3 r){vec2 q=r.xz/(r.y+0.12)*1.1;float w=fbm(q*1.5+uHz*0.006),w2=fbm(q*1.5+uHz*0.006+uSonne.xz*0.16);float d=smoothstep(1.0-uWolken,1.0-uWolken+0.28,w);float li=clamp(0.72+(w-w2)*2.2,0.45,1.15);vec3 c=mix(uHor*0.8,mix(vec3(1.0),uSf,0.35),li);return vec4(c,1.0)*d*0.88;}
vec3 himmelfarbe(vec3 r,float sch){float h=max(r.y,0.0);vec3 c=mix(uHor,uOben,pow(h,0.5));float s=max(dot(r,uSonne),0.0);
c+=uSf*(pow(s,48.0)*0.2+pow(s,7.0)*0.12);vec4 w=vec4(0.0);if(r.y>0.004){vec2 u=r.xz/(1.0+r.y)*0.4808+0.5;w=uArt>0.5?mix(texture2D(uWa,u),texture2D(uWb,u),uMisch):wolke2(r);w*=smoothstep(0.004,0.11,r.y);}
c+=uSf*pow(s,1400.0)*22.0*sch*(1.0-w.a);return c*(1.0-w.a)+w.rgb;}`,hM=`precision highp float;precision highp sampler3D;in vec2 vU;out vec4 aus;uniform sampler3D uR;uniform vec3 uOben,uHor,uSonne,uSf;uniform float uWolken,uT;uniform int uN;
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
float al=1.0-tr;if(tg>0.0){float f=1.0-exp(-max(tm/tg-900.0,0.0)*0.00034);li=mix(li,uHor*al,f*0.8);}aus=vec4(li,al);}`,Ir=8,Ia=class{constructor(e,t){this.szene=e,this.renderer=t,this.uni={uOben:{value:new le},uHor:{value:new le},uSonne:{value:new I(0,1,0)},uSf:{value:new le},uHz:{value:0},uWolken:{value:.4},uArt:{value:0},uMisch:{value:0},uWa:{value:null},uWb:{value:null}},this.kuppel=new xe(new xo(900,48,32),new ot({side:yn,depthWrite:!1,fog:!1,uniforms:{...this.uni,uSch:{value:1}},vertexShader:"varying vec3 vR;void main(){vR=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.0);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vR;uniform float uSch;${Pa}${qf}
      void main(){vec3 r=normalize(vR);vec3 c=himmelfarbe(r,uSch);float k=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));gl_FragColor=vec4(c+(k-0.5)/200.0,1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),this.kuppel.frustumCulled=!1,this.kuppel.renderOrder=-10,this.lichter=[0,1,2].map(()=>new $i(16777215,0)),this.sonne=this.lichter[0],this.himmel=new wo(16777215,8947848,1.5),this.richtung=this.uni.uSonne.value,e.add(this.kuppel,this.himmel);for(let n of this.lichter)e.add(n,n.target);e.fog=new uo(16777215,.001),this.takt=0}setze(e){let t=this.w=Sh[e]||Sh.klar;this.name=e,this.uni.uOben.value.set(t.oben),this.uni.uHor.value.set(t.horizont),this.uni.uSf.value.set(t.sonne),this.uni.uWolken.value=t.wolken,this.richtung.set(Math.cos(t.dreh)*Math.cos(t.hoch),Math.sin(t.hoch),Math.sin(t.dreh)*Math.cos(t.hoch));for(let o of this.lichter)o.color.set(t.sonne);this.sonne.intensity=t.kraft,this.himmel.color.set(t.himmel),this.himmel.groundColor.set(t.erde),this.himmel.intensity=t.hell,this.szene.fog.color.set(t.horizont),this.szene.fog.density=t.nebel,this.wolkenBauen();let n=new Ea(this.renderer),s=new Ci,r=this.kuppel.clone();r.scale.setScalar(.05),s.add(r);let a=new xe(new pr(40,24).rotateX(-Math.PI/2),new Ot({color:t.erde}));a.position.y=-3,s.add(a),this.umgebung?.dispose(),this.kuppel.material.uniforms.uSch.value=.1,this.umgebung=n.fromScene(s,.02),this.kuppel.material.uniforms.uSch.value=1,this.szene.environment=this.umgebung.texture,this.szene.environmentIntensity=.5,n.dispose()}wolkenBauen(){let e=this.stufe=Xe().himmel|0;this.uni.uArt.value=e?1:0;for(let l of this.ziele||[])l.dispose();if(this.ziele=null,!e)return;let t=[0,1024,1536,2048][e];this.ziele=[0,1,2].map(()=>new ft(t,t,{type:Kt,depthBuffer:!1}));let{uOben:n,uHor:s,uSonne:r,uSf:a,uWolken:o}=this.uni;this.marsch||=Yi(hM,{uR:{value:vm(this.renderer)},uOben:n,uHor:s,uSonne:r,uSf:a,uWolken:o,uT:{value:0},uN:{value:32}}),this.marsch.uniforms.uN.value=[0,26,44,72][e],this.kachel=0;for(let[l,c]of this.ziele.entries())l<2&&(this.marsch.uniforms.uT.value=this.uni.uHz.value+l*1.1,xi(this.renderer,this.marsch,c));this.marsch.uniforms.uT.value=this.uni.uHz.value+2.2,this.tausch()}tausch(){this.uni.uWa.value=this.ziele[0].texture,this.uni.uWb.value=this.ziele[1].texture,this.uni.uMisch.value=0}wolkenSchritt(e){if(!this.ziele||(this.takt+=e,this.takt<1/60))return;this.takt=0;let t=this.ziele[2],n=t.width/Ir,s=this.kachel++;t.scissorTest=!0,t.scissor.set(s%Ir*n,Math.floor(s/Ir)*n,n,n),xi(this.renderer,this.marsch,t),t.scissorTest=!1,this.uni.uMisch.value=this.kachel/(Ir*Ir),!(this.kachel<Ir*Ir)&&(this.kachel=0,this.ziele.push(this.ziele.shift()),this.marsch.uniforms.uT.value+=1.1,this.tausch())}schatten(e,t=0){let n=fm[e],s=n?.[0]||0,r=n?t?[t]:n[1]:[];this.stufe!==void 0&&this.stufe!==(Xe().himmel|0)&&this.setze(this.name),this.kaskaden=[],this.lichter.forEach((a,o)=>{let l=r[o],c=a.shadow.camera;a.castShadow=!!l,a.visible=o===0||!!l,a.shadow.map?.dispose(),a.shadow.map=null,l&&(a.shadow.mapSize.set(s,s),Object.assign(c,{left:-l,right:l,top:l,bottom:-l,near:1,far:420+l}),c.updateProjectionMatrix(),a.shadow.bias=t?-2e-4:[-12e-5,-2e-4,-5e-4][o],a.shadow.normalBias=t?.02:[.028,.07,.25][o],a.shadow.autoUpdate=o<1,a.shadow.needsUpdate=!0,this.kaskaden.push({l:a,w:l,korn:2*l/s,i:o}))}),this.bildnr=0}folgen(e,t,n){this.uni.uHz.value+=n,this.kuppel.position.copy(e.position),this.wolkenSchritt(n);let s=uM.set(0,0,0),r=this.bildnr++;e.getWorldDirection(s),s.y=0,s.normalize(),Mh.set(0,1,0).cross(this.richtung).normalize(),Xf.crossVectors(this.richtung,Mh);for(let{l:a,w:o,korn:l,i:c}of this.kaskaden||[]){if(r>2&&c&&(r+c)%(c===1?2:6))continue;let h=a.target.position.set(t.x,t.y,t.z).addScaledVector(s,o*(c?.4:.55)),u=h.dot(Mh),f=h.dot(Xf);h.addScaledVector(Mh,Math.round(u/l)*l-u).addScaledVector(Xf,Math.round(f/l)*l-f),a.position.copy(h).addScaledVector(this.richtung,210+o*.5),a.target.updateMatrixWorld(),a.shadow.needsUpdate=!0}}entfernen(){this.umgebung?.dispose();for(let e of this.ziele||[])e.dispose();this.marsch?.dispose();for(let e of this.lichter)e.shadow.map?.dispose()}},uM=new I,Mh=new I,Xf=new I;function Yf(i,e){if(e===nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ba||e===Uo){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ba)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var wh=class extends Wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=vs.extractUrlBase(e);a=vs.resolveURL(c,this.path)}else a=vs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ga(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xm){try{a[rt.KHR_BINARY_GLTF]=new gd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Sd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:a[u]=new Qf;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[u]=new vd(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[u]=new xd;break;case rt.KHR_MESH_QUANTIZATION:a[u]=new _d;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function fM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jf=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],_n);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $i(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new gr(h),c.distance=u;break;case"spot":c=new To(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Qi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Qf=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let s=[];e.color=new le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],_n),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Qt))}return Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(o,o)}return Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},id=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new le(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],_n)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Qt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},ad=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new le().setRGB(o[0],o[1],o[2],_n),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ld=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new le().setRGB(o[0],o[1],o[2],_n),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Qt)),Promise.all(r)}},cd=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},hd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},ud=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},fd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},dd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},pd=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},md=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==yi.TRIANGLES&&c.mode!==yi.TRIANGLE_STRIP&&c.mode!==yi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let v of u){let x=new Re,m=new I,p=new Wt,y=new I(1,1,1),b=new fs(v.geometry,v.material,f);for(let g=0;g<f;g++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,g),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,g),l.SCALE&&y.fromBufferAttribute(l.SCALE,g),b.setMatrixAt(g,x.compose(m,p,y));for(let g in l)if(g==="_COLOR_0"){let _=l[g];b.instanceColor=new qn(_.array,_.itemSize,_.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&v.geometry.setAttribute(g,l[g]);Dt.prototype.copy.call(b,v),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Xm="glTF",Zo=12,Vm={JSON:1313821514,BIN:5130562},gd=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Zo,r=new DataView(e,Zo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Vm.JSON){let c=new Uint8Array(e,Zo+a,o);this.content=n.decode(c)}else if(l===Vm.BIN){let c=Zo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=bd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=bd[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Da[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let v in d.attributes){let x=d.attributes[v],m=l[v];m!==void 0&&(x.normalized=m)}u(d)},o,c,_n,f)})})}},xd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_d=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Eh=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,v=e*c,x=v-c,m=-2*d+3*f,p=d-f,y=1-m,b=p-f+u;for(let g=0;g!==o;g++){let _=a[x+g+o],M=a[x+g+l]*h,E=a[v+g+o],R=a[v+g]*h;r[g]=y*_+b*M+m*E+p*R}return r}},dM=new Wt,yd=class extends Eh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return dM.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Da={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gm={9728:Gt,9729:en,9984:Mc,9985:xa,9986:br,9987:Dn},Wm={33071:Oi,33648:ia,10497:an},Kf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pM={CUBICSPLINE:void 0,LINEAR:lr,STEP:or},Zf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new mn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function Pr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function vM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xM(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+jf(t.attributes):e=i.indices+":"+jf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+jf(i.targets[n]);return e}function jf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Md(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _M(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yM=new Re,Sd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new So(this.options.manager):this.textureLoader=new Ao(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ga(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Pr(r,o,s),Qi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(vs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Kf[s.type],o=Da[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new _t(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Kf[s.type],c=Da[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,v=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(y);b||(x=new c(o,p*d,s.count*d/h),b=new ua(x,d/h),t.cache.add(y,b)),m=new fa(b,l,f%d/h,v)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),m=new _t(x,l,v);if(s.sparse!==void 0){let p=Kf.SCALAR,y=Da[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,_=new y(a[1],b,s.sparse.count*p),M=new c(a[2],g,s.sparse.count*l);o!==null&&(m=new _t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,R=_.length;E<R;E++){let S=_[E];if(m.setX(S,M[E*l]),l>=2&&m.setY(S,M[E*l+1]),l>=3&&m.setZ(S,M[E*l+2]),l>=4&&m.setW(S,M[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=v}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Gm[f.magFilter]||en,h.minFilter=Gm[f.minFilter]||Dn,h.wrapS=Wm[f.wrapS]||an,h.wrapT=Wm[f.wrapT]||an,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==en,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let v=f;t.isImageBitmapLoader===!0&&(v=function(x){let m=new cn(x);m.needsUpdate=!0,f(m)}),t.load(vs.resolveURL(u,r.path),v,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Qi(u,a),u.userData.mimeType=a.mimeType||_M(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new da,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Us,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return mn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let u=s[rt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],_n),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Qt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Bt);let h=r.alphaMode||Zf.OPAQUE;if(h===Zf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Zf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ot&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ot&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ot){let u=r.emissiveFactor;o.emissive=new le().setRGB(u[0],u[1],u[2],_n)}return r.emissiveTexture!==void 0&&a!==Ot&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Qt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Qi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Pr(s,u,r),u})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $m(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=xM(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=$m(new ht,c,t),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?mM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,v=h.length;d<v;d++){let x=h[d],m=a[d],p,y=c[d];if(m.mode===yi.TRIANGLES||m.mode===yi.TRIANGLE_STRIP||m.mode===yi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new hr(x,y):new xe(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===yi.TRIANGLE_STRIP?p.geometry=Yf(p.geometry,Uo):m.mode===yi.TRIANGLE_FAN&&(p.geometry=Yf(p.geometry,ba));else if(m.mode===yi.LINES)p=new dr(x,y);else if(m.mode===yi.LINE_STRIP)p=new fr(x,y);else if(m.mode===yi.LINE_LOOP)p=new po(x,y);else if(m.mode===yi.POINTS)p=new mo(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&vM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Qi(p,r),m.extensions&&Pr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,v=u.length;d<v;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Pr(s,u[0],r),u[0];let f=new pt;r.extensions&&Pr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,v=u.length;d<v;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(af.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new zi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Re;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ur(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],v=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[v.input]:v.input,y=s.parameters!==void 0?s.parameters[v.output]:v.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(v),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],v=u[2],x=u[3],m=u[4],p=[];for(let b=0,g=f.length;b<g;b++){let _=f[b],M=d[b],E=v[b],R=x[b],S=m[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let w=n._createAnimationTracks(_,M,E,R,S);if(w)for(let C=0;C<w.length;C++)p.push(w[C])}let y=new Mo(r,void 0,p);return Qi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,yM)});for(let d=0,v=u.length;d<v;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ks:c.length>1?h=new pt:c.length===1?h=c[0]:h=new Dt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Qi(h,r),r.extensions&&Pr(n,h,r),r.matrix!==void 0){let u=new Re;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new pt;n.name&&(r.name=s.createUniqueName(n.name)),Qi(r,n),n.extensions&&Pr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof En||f instanceof cn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];qs[r.path]===qs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(qs[r.path]){case qs.weights:c=Hi;break;case qs.rotation:c=Vi;break;case qs.translation:case qs.scale:c=Gi;break;default:switch(n.itemSize){case 1:c=Hi;break;case 2:case 3:default:c=Gi;break}break}let h=s.interpolation!==void 0?pM[s.interpolation]:lr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let v=new c(l[f]+"."+qs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Md(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Vi?yd:Eh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function bM(i,e,t){let n=e.attributes,s=new vn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=Md(Da[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,v=f.max;if(d!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(v[2]))),f.normalized){let x=Md(Da[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new rn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function $m(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=bd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return nt.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Qi(i,e),bM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?gM(i,e.targets,t):i})}function wd(i,e,t,n,s,r,a,o){let l=i.attributes.position,c=i.attributes.farbe,h=i.attributes.stoff,u=[0,0,0],f=new Map,d=0,v=i.index,x=new I,m=new I,p=new I;for(let y=0;y<v.count;y+=3){let b=v.getX(y);x.fromBufferAttribute(l,b),m.fromBufferAttribute(l,v.getX(y+1)),p.fromBufferAttribute(l,v.getX(y+2));let g=(x.x+m.x+p.x)/3,_=(x.y+m.y+p.y)/3,M=(x.z+m.z+p.z)/3,E=m.sub(x).cross(p.sub(x)).length();if(g<e-.04||g>s+.04||_<t-.04||_>r+.04||M<n-.2||M>a+.2)continue;let R=[c.getX(b),c.getY(b),c.getZ(b)];if(o&&R[2]<R[0]*1.1)continue;for(let w=0;w<3;w++)u[w]+=R[w]*E;d+=E;let S=Math.round(h.getX(b));f.set(S,(f.get(S)||0)+E)}return d>1e-6?[u.map(y=>y/d),[...f].sort((y,b)=>b[1]-y[1])[0][0]]:[[.7,.7,.7],8]}function Ed(i,e,t,n,s,r){let a=new ht;for(let[o,l,c]of[["position",e,3],["normal",t,3],["farbe",n,4],["stoff",s,2]]){let h=i.attributes[o],u=h.isInterleavedBufferAttribute?h.data.array.constructor:h.array.constructor,f=new _t(new u(l.length/c*h.itemSize),h.itemSize,h.normalized);for(let d=0;d<l.length/c;d++)for(let v=0;v<Math.min(c,h.itemSize);v++)f.setComponent(d,v,l[d*c+v]);a.setAttribute(o,f)}return a.setIndex(r),a}function qm(i){for(let e of Lt){let t=i[e.name];if(!t)continue;if(/^(baum|busch)/.test(e.name)){let f=i[e.name+"__f"]?.attributes.farbe;if(f)for(let d=0;d<f.count;d++)f.setW(d,.62+.38*f.getW(d))}if(!/^(wand|fenster|tuer|giebel|schaufenster|tor_blech|dach|treppe|boden|bruestung|s_)/.test(e.name))continue;let n=(...f)=>wd(t,...f),s=[],r=[],a=[],o=[],l=[],c=(f,d,v,x=1)=>{let m=new I().subVectors(f[1],f[0]),p=new I().subVectors(f[2],f[0]),y=m.cross(p).normalize(),b=s.length/3;for(let g of f)s.push(g.x,g.y,g.z),r.push(y.x,y.y,y.z),a.push(...d,x),o.push(v,0);for(let g=2;g<f.length;g++)l.push(b,b+g-1,b+g)},h=(f,d,v)=>new I(f,d,v),u=(f,d,v,x,m,p,y,b)=>{let g=[h(f,d,v),h(x,d,v),h(x,m,v),h(f,m,v),h(f,d,p),h(x,d,p),h(x,m,p),h(f,m,p)];for(let _ of[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]])c(_.map(M=>g[M]),y,b,.95)};if(e.name.startsWith("giebel")){let[f,d]=n(-2,0,-.12,2,3,.12);for(let v of[.11,-.11])c(v>0?[h(-2,0,v),h(2,0,v),h(2,3,v)]:[h(2,0,v),h(-2,0,v),h(2,3,v)],f,d)}else for(let f of e.formen){let[d,v,x,m,p,y,b]=f,[g,_]=n(d,v,x,m,p,y,b==="glas");if(b==="rampe")c([h(d,v,y),h(m,v,y),h(m,p,x),h(d,p,x)],g,_),c([h(m,v-.18,y),h(d,v-.18,y),h(d,p-.18,x),h(m,p-.18,x)],g,_,.5),c([h(d,v-.18,y),h(d,v,y),h(d,p,x),h(d,p-.18,x)],g,_),c([h(m,v,y),h(m,v-.18,y),h(m,p-.18,x),h(m,p,x)],g,_);else if(b==="spitze"){let M=h(0,p,0),E=[h(d,v,y),h(m,v,y),h(m,v,x),h(d,v,x)];for(let R=0;R<4;R++)c([E[R],E[(R+1)%4],M],g,_),c([E[(R+1)%4],E[R],M],g,_,.5)}else b==="glas"?u(d,v,-.05,m,p,.05,g,_):u(d,v,x,m,p,y,g,_)}i[e.name+"__f"]=Ed(t,s,r,a,o,l)}}var Ad=new wh,Fn={},zt={},Dr={},Ah={};async function Td(i,e){(await Ad.loadAsync(i)).scene.traverse(n=>{n.isMesh&&(e[n.name]=ch(n.geometry))})}async function Ym(i=()=>{}){let e=0,t=n=>(i(++e/4),n);await Promise.all([Td("modelle/welt.glb",Fn).then(()=>qm(Fn)).then(t),Td("modelle/dinge.glb",zt).then(t),Td("modelle/fahrzeuge.glb",Dr).then(t),fetch("fahrzeugmasse.json").then(n=>n.json()).then(n=>t(Object.assign(Ah,n)))])}async function Km(i){let e=await Ad.loadAsync(`modelle/wagen/${i}.glb`),t={bild:null,raeder:[]};return e.scene.traverse(n=>{n.isMesh&&(Dr[n.name]=ch(n.geometry),n.geometry.attributes.bildort&&(t.bild=n.material.map),/_rad\d+$/.test(n.name)&&t.raeder.push([n.name,n.position.clone()]))}),t}var Th=new Map;function Rd(i){return Th.has(i)||Th.set(i,Ad.loadAsync(`modelle/figuren/${i}.glb`).then(e=>{let t={netze:[],knochen:null,umkehr:null,bild:null,id:i};return e.scene.updateMatrixWorld(!0),e.scene.traverse(n=>{n.isSkinnedMesh&&(ch(n.geometry),n.geometry.attributes.bildort&&(t.bild=n.material.map),t.netze["L0L1L2".indexOf(n.name)/2]=n.geometry,t.knochen||=n.skeleton.bones.map(s=>({name:s.name,eltern:n.skeleton.bones.indexOf(s.parent),ort:s.position.clone()})),t.umkehr||=n.skeleton.boneInverses)}),t}).catch(e=>{throw Th.delete(i),e})),Th.get(i)}var jt=99,An=(i,e,t)=>new I(i,e,t),zd=class{constructor(){this.P=[],this.N=[],this.C=[],this.S=[],this.I=[]}ecke(e){this.P.push(e[0],e[1],e[2]),this.N.push(e[3],e[4],e[5]),this.C.push(e[6],e[7],e[8],e[9]),this.S.push(e[10],e[11])}stueck(e,t,n=0,s=null,r=null){let{position:a,normal:o,farbe:l,stoff:c}=e.attributes,h=e.index,u=Math.round(Math.cos(n*Math.PI/2)),f=Math.round(Math.sin(n*Math.PI/2));for(let d=0;d<h.count;d+=3){let v=[0,1,2].map(m=>{let p=h.getX(d+m);return[a.getX(p),a.getY(p),a.getZ(p),o.getX(p),o.getY(p),o.getZ(p),l.getX(p),l.getY(p),l.getZ(p),l.getW(p),c.getX(p),c.getY(p)]});for(let m=0;m<6&&v.length;m++){let p=m%3,y=m<3?1:-1,b=t[m];if(Math.abs(b)>=jt)continue;let g=[];for(let _=0;_<v.length;_++){let M=v[_],E=v[(_+1)%v.length],R=(M[p]-b)*y,S=(E[p]-b)*y;if(R>=0&&g.push(M),R>0&&S<0||R<0&&S>0){let w=R/(R-S);g.push(M.map((C,P)=>P>9?C:C+(E[P]-C)*w))}}v=g}if(v.length<3)continue;let x=this.P.length/3;for(let m of v){let p=[...m];if(s){let y=m[0]-s[0],b=m[2]-s[2];p[0]=y*u+b*f+r[0],p[1]=m[1]-s[1]+r[1],p[2]=b*u-y*f+r[2],p[3]=m[3]*u+m[5]*f,p[5]=m[5]*u-m[3]*f}this.ecke(p)}for(let m=2;m<v.length;m++)this.I.push(x,x+m-1,x+m)}}balken(e,t,n,s,[r,a]){let o=t.clone().sub(e).normalize(),l=Math.abs(o.y)>.99?An(1,0,0):An(0,1,0).cross(o).normalize(),c=o.clone().cross(l),h=[];for(let u of[e,t])for(let[f,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])h.push(u.clone().addScaledVector(l,f*n/2).addScaledVector(c,d*s/2));for(let u of[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]]){let[f,d,v,x]=u.map(y=>h[y]),m=d.clone().sub(f).cross(v.clone().sub(f)).normalize(),p=this.P.length/3;for(let y of[f,d,v,x])this.ecke([y.x,y.y,y.z,m.x,m.y,m.z,...r,.95,a,0]);this.I.push(p,p+1,p+2,p,p+2,p+3)}}};function MM(i,e,t,n){let s=new Set(Ms(t,9)),r=4/3;for(let a=0;a<9;a++){if(s.has(a))continue;let o=a%3,l=a/3|0;i.stueck(e,[o?-2+o*r:-jt,l||-jt,-jt,o<2?-2+(o+1)*r:jt,l<2?l+1:jt,jt])}for(let a=0;a<3;a++)for(let o=0;o<3;o++){let l=a*3+o,c=s.has(l),h=-2+(o+1)*r;o<2&&c!==s.has(l+1)&&i.balken(An(h,a-(a?.06:0),0),An(h,a+1+(a<2?.06:0),0),.12,.21,n),a<2&&c!==s.has(l+3)&&i.balken(An(h-r-(o?.05:0),a+1,0),An(h+(o<2?.05:0),a+1,0),.215,.12,n)}}function SM(i,e,t,n,s){let r=new Set(Ms(t,4)),a=-.07;for(let o of Ms(~t&15,4))i.stueck(e,[o%2?0:-jt,-jt,o>1?0:-jt,o%2?jt:0,jt,o>1?jt:0]);for(let[o,l,c]of[[0,1,An(0,0,-2)],[2,3,An(0,0,2)],[0,2,An(-2,0,0)],[1,3,An(2,0,0)]])r.has(o)!==r.has(l)&&i.balken(c.clone().setY(a),An(0,s?1.5+a:a,0),.14,.17,n)}function wM(i,e,t,n,s){for(let r of Uf(n)){let a=[(r.x0+r.x1)/2,0,(r.z0+r.z1)/2],o=r.y1-r.y0>2;if(r.art==="absatz"){i.stueck(t,[0,-jt,0,jt,jt,jt],0,[1,0,1],[a[0],1.5,a[2]]);for(let h of[-.93,.93])i.balken(An(a[0]+h,1.42,a[2]-1),An(a[0]+h,1.42,a[2]+1),.14,.2,s),i.balken(An(a[0]-1,1.42,a[2]+h),An(a[0]+1,1.42,a[2]+h),.14,.2,s);continue}let l=o?2:1,c=(h,u,f)=>{let d=Math.round(Math.cos(r.d*Math.PI/2)),v=Math.round(Math.sin(r.d*Math.PI/2));return An(a[0]+h*d+f*v,u,a[2]+f*d-h*v)};i.stueck(e,[-jt,-jt,o?-jt:0,0,jt,jt],r.d,[-1,0,o?0:1],[a[0],r.y0,a[2]]),i.balken(c(.93,r.y0-.06,l),c(.93,r.y1-.06,-l),.14,.18,s)}}var Cd=new Map;function Zm(i,e){let t=i*1e3+e;if(Cd.has(t))return Cd.get(t);let n=Lt[i],s=Fn[n.name],r=new zd,a=wd(Fn["s_wand_"+n.stoff],-1.98,.4,-.1,-1.85,2.6,.1);n.bau==="wand"?MM(r,Fn["s_wand_"+n.stoff],e,a):n.bau==="rampe"?wM(r,s,Fn["s_boden_"+n.stoff],e,a):SM(r,s,e,a,n.bau==="dach");let o=Ed(s,r.P,r.N,r.C,r.S,r.I);return Cd.set(t,o),o}var bi=1024,On=i=>{let e=parseInt(i.slice(1),16);return[e>>16,e>>8&255,e&255]},ln={wiese:On("#5da23a"),wiese2:On("#82b843"),wald:On("#4c7d38"),sand:On("#e2c487"),nass:On("#c9b07a"),fels:On("#99928a"),schnee:On("#eef4fa"),erde:On("#8f6b42"),acker:On("#d8b045"),acker2:On("#a6843a"),beton:On("#8d8a84"),asphalt:On("#605f70"),rand:On("#c9bcb2"),pflaster:On("#b9a8a2"),grund:On("#4f8f84")},Rn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function EM(i){let e=i.g,t=new Uint8Array(bi*bi*4),n=Ki(i.saat+11),s=Ki(i.saat+12),r=[0,0,0],a=(o,l)=>{r[0]+=(o[0]-r[0])*l,r[1]+=(o[1]-r[1])*l,r[2]+=(o[2]-r[2])*l};for(let o=0;o<bi;o++)for(let l=0;l<bi;l++){let c=l+.5-st,h=o+.5-st,u=e.roh(c,h),f=(o*bi+l)*4,d=n(c/42,h/42,3),v=s(c/7,h/7,2);r[0]=ln.wiese[0],r[1]=ln.wiese[1],r[2]=ln.wiese[2],a(ln.wiese2,Rn(.42,.62,d));let x=0;for(let p of i.orte){let y=Math.hypot(c-p.x,h-p.z)+(v-.5)*16;if(y>p.r*1.25)continue;let b=1-Rn(p.r*.82,p.r*1.12,y);p.grund==="wald"?a(ln.wald,b):p.grund==="sand"?a(ln.sand,b):p.grund==="arena"?a(ln.pflaster,(1-Rn(p.r*.86,p.r*.96,y))*.35):p.grund==="beton"?(a(v>.55?ln.beton:ln.erde,b*.82),x=Math.max(x,b*(v>.55?.8:.5))):p.grund==="stadt"?(a(ln.pflaster,Rn(.4,.6,b)*Rn(.47,.52,v)),x=Math.max(x,Rn(.4,.6,b)*.95*Rn(.47,.52,v))):p.grund==="acker"&&c>p.x-9&&c<p.x+37&&h>p.z+5&&h<p.z+51&&(a(Math.floor(c)%3?ln.acker:ln.acker2,.92),x=.55)}u>24&&a(ln.fels,Rn(24,38,u+v*8)*.8),u>40&&a(ln.schnee,Rn(44,52,u+(d-.5)*16)),a(ln.sand,1-Rn(1.5,3,u+(v-.5)*1.6)),a(ln.nass,1-Rn(.1,.9,u)),a(ln.grund,1-Rn(-4,-.4,u)),u<2.4&&(x=Math.max(x,.45));let m=.9+v*.2;t[f]=Math.min(255,r[0]*m),t[f+1]=Math.min(255,r[1]*m),t[f+2]=Math.min(255,r[2]*m),t[f+3]=x*255}for(let o of i.strassen)for(let l=0;l<o.length-1;l++){let[c,h]=o[l],[u,f]=o[l+1],d=u-c,v=f-h,x=d*d+v*v,m=Math.hypot(c,h)<110&&Math.hypot(u,f)<110;for(let p=Math.max(0,Math.floor(Math.min(h,f)-6+st));p<Math.min(bi,Math.max(h,f)+6+st);p++)for(let y=Math.max(0,Math.floor(Math.min(c,u)-6+st));y<Math.min(bi,Math.max(c,u)+6+st);y++){let b=y+.5-st,g=p+.5-st,_=Math.min(1,Math.max(0,((b-c)*d+(g-h)*v)/x)),M=Math.hypot(b-c-d*_,g-h-v*_),E=(p*bi+y)*4;if(e.roh(b,g)<.6)continue;let R=1-Rn(2.6,3.4,M),S=1-Rn(4,4.8,M),w=m?ln.asphalt:ln.erde,C=m?ln.rand:null;if(C&&t[E]!==w[0])for(let P=0;P<3;P++)t[E+P]+=(C[P]-t[E+P])*S*(t[E+3]>250?0:1);for(let P=0;P<3;P++)t[E+P]+=(w[P]-t[E+P])*R;t[E+3]=Math.max(t[E+3],(R||(m?S*.9:S*.45))*255)}}return t}var jm="uniform sampler2D uHoehe;",Jm=`
float hoehe(vec2 p){vec2 u=clamp((p+${st.toFixed(1)})/${ci.toFixed(1)},vec2(0.0),vec2(${(bt-1.001).toFixed(3)}));ivec2 i=ivec2(u);vec2 f=u-vec2(i);
float a=texelFetch(uHoehe,i,0).r,b=texelFetch(uHoehe,i+ivec2(1,0),0).r,c=texelFetch(uHoehe,i+ivec2(0,1),0).r,d=texelFetch(uHoehe,i+ivec2(1,1),0).r;
return f.x+f.y<=1.0?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.0-f.x)+(b-d)*(1.0-f.y);}`,jo=new le,Qm=[[1,1,1],[1.05,.7,.55],[.55,.82,1.08],[1.08,.86,.46],[.62,.95,.78],[1.06,.74,.8],[.8,.74,1.06]],eg=[[1,1,1],[1.16,1,.86],[.86,.8,.9],[1.2,.86,.74]],tg=[[1,1,1],[1.12,.9,.7],[.8,.95,1.05]],Rh=class{constructor(e,t,n){this.szene=e,this.welt=t,this.himmel=n,this.gruppe=new pt,e.add(this.gruppe),this.teile=new Map,this.sicht=260,this.nah=1,this.karte=EM(t),this.farbtex=new Pn(this.karte,bi,bi),Object.assign(this.farbtex,{colorSpace:Qt,magFilter:en,minFilter:Dn,generateMipmaps:!0,anisotropy:16,needsUpdate:!0}),this.hoehentex=new Pn(t.g.h,bt,bt,ya,wn),this.hoehentex.needsUpdate=!0,this.gelaende(),this.wasser(),this.batch(),e.userData.sonne=n.richtung,this.sturmwand(),this.ferne()}gelaende(){let e=this.welt.g,t=32,n=new mn({roughness:.95,metalness:0});n.envMapIntensity=.5,n.onBeforeCompile=s=>{Object.assign(s.uniforms,{uDetail:tn.uDetail,uFarbe:{value:this.farbtex}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vNw=normal;`),s.uniforms.uZeit=tn.uZeit,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          precision highp sampler2DArray;uniform sampler2DArray uDetail;uniform sampler2D uFarbe;uniform float uZeit;varying vec3 vW;varying vec3 vNw;vec4 dT;
          ${Pa}
          vec4 zwei(vec2 u,float l){float k=texture(uDetail,vec3(u*0.083,8.0)).b;vec4 a=texture(uDetail,vec3(u,l)),b=texture(uDetail,vec3(mat2(0.8,-0.6,0.6,0.8)*u*0.73+0.37,l));return mix(a,b,smoothstep(0.62,0.76,k+(b.b-a.b)*0.5));}`).replace("#include <map_fragment>",`
          vec2 wv=(vec2(fbm(vW.xz*0.55),fbm(vW.zx*0.55+9.0))-0.47)*3.4+(vec2(rau(vW.xz*3.1),rau(vW.zx*3.1+4.0))-0.5)*0.5;
          vec4 kf=texture2D(uFarbe,(vW.xz+wv+${st.toFixed(1)})/${(st*2).toFixed(1)});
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
          if(vW.y<0.1){float ka=texture(uDetail,vec3(vW.xz*0.16+uZeit*0.018,17.0)).b*texture(uDetail,vec3(vW.zx*0.13-uZeit*0.014,17.0)).b;diffuseColor.rgb+=diffuseColor.rgb*ka*3.4*exp(vW.y*0.16);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(clamp(mix(dT.a,fe.a,felsig)+0.03,0.4,1.0),0.3,nass*step(0.0,vW.y));").replace("#include <normal_fragment_maps>","vec2 bn=dT.rg*2.0-1.0,fn=fe.rg*2.0-1.0;vec3 fw=abs(vNw.x)>abs(vNw.z)?vec3(0.0,fn.y,fn.x):vec3(fn.x,fn.y,0.0);normal=normalize(normal+mat3(viewMatrix)*mix(vec3(bn.x,0.0,bn.y)*0.95,fw*1.25,felsig));").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(1.0,0.55+0.65*dT.b,1.0-fern);")},this.bodenmat=n;for(let s=0;s<(bt-1)/t;s++)for(let r=0;r<(bt-1)/t;r++){let a=t+1,o=new Float32Array(a*a*3),l=new Float32Array(a*a*3),c=[],h=-99;for(let d=0;d<a;d++)for(let v=0;v<a;v++){let x=r*t+v,m=s*t+d,p=(d*a+v)*3,y=x*ci-st,b=m*ci-st;o[p]=y,o[p+1]=e.h[m*bt+x],o[p+2]=b,h=Math.max(h,o[p+1]);let g=e.h[m*bt+Math.max(0,x-1)],_=e.h[m*bt+Math.min(bt-1,x+1)],M=e.h[Math.max(0,m-1)*bt+x],E=e.h[Math.min(bt-1,m+1)*bt+x],R=Math.hypot(g-_,8,M-E);l[p]=(g-_)/R,l[p+1]=8/R,l[p+2]=(M-E)/R}if(h<-7)continue;for(let d=0;d<t;d++)for(let v=0;v<t;v++){let x=(r*t+v)*ci-st+2,m=(s*t+d)*ci-st+2;if(this.welt.art!=="arena"&&x>Zt.x0&&x<Zt.x1&&m>Zt.z0&&m<Zt.z1)continue;let p=d*a+v;c.push(p,p+a,p+1,p+1,p+a,p+a+1)}let u=new ht;u.setAttribute("position",new _t(o,3)),u.setAttribute("normal",new _t(l,3)),u.setIndex(c);let f=new xe(u,n);f.receiveShadow=!0,this.gruppe.add(f)}}wasser(){let e=this.himmel.uni;this.spiegel={m:new Re,k:new Ft,z:null,an:{value:0},t:{value:null}},this.wasserUni={...Ln.clone(fe.fog),...e,uZeit:tn.uZeit,uHoehe:{value:this.hoehentex},uDetail:tn.uDetail,uSpan:this.spiegel.an,uSpt:this.spiegel.t,uSpm:{value:this.spiegel.m}};let t=new ot({transparent:!0,fog:!0,uniforms:this.wasserUni,depthWrite:!1,vertexShader:`varying vec3 vW;varying vec4 vS;uniform float uZeit;uniform mat4 uSpm;
        #include <common>
        #include <fog_pars_vertex>
        void main(){vec3 p=position;p.xz+=floor(cameraPosition.xz/8.0)*8.0;p.y=sin(p.x*0.09+uZeit*0.9)*0.09+cos(p.z*0.11+uZeit*0.7)*0.09+sin((p.x+p.z)*0.23+uZeit*1.3)*0.04-0.1;vW=p;vS=uSpm*vec4(p,1.0);vec4 mvPosition=viewMatrix*vec4(p,1.0);gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
        }`,fragmentShader:`precision highp sampler2DArray;varying vec3 vW;varying vec4 vS;uniform float uZeit,uSpan;uniform sampler2DArray uDetail;uniform sampler2D uSpt;${jm}
        #include <common>
        #include <fog_pars_fragment>
        ${Jm}${Pa}${qf}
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
        }`}),n=this.wassernetz=new xe(new Yn(4400,4400,200,200).rotateX(-Math.PI/2),t);n.renderOrder=3,n.frustumCulled=!1,n.onBeforeRender=(s,r,a)=>this.spiegeln(s,r,a),this.gruppe.add(n)}spiegeln(e,t,n){let s=this.spiegel,r=Xe().spiegel&&n.position.y>.4&&n.position.y<70&&n.isPerspectiveCamera;if(s.an.value=r?1:0,!r||s.innen)return;let a=e.getDrawingBufferSize(TM),o=Math.round(a.x*.6),l=Math.round(a.y*.6);(!s.z||s.z.width!==o||s.z.height!==l)&&(s.z?.dispose(),s.z=new ft(o,l,{type:Kt,samples:2}),s.t.value=s.z.texture);let c=s.k,h=n.position;c.position.set(h.x,-h.y,h.z),n.getWorldDirection(Jo),c.up.set(0,1,0),c.lookAt(h.x+Jo.x,-h.y-Jo.y,h.z+Jo.z),c.projectionMatrix.copy(n.projectionMatrix),c.updateMatrixWorld(),c.matrixWorldInverse.copy(c.matrixWorld).invert(),s.m.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse),Qo.setFromNormalAndCoplanarPoint(Jo.set(0,1,0),ng.set(0,.02,0)).applyMatrix4(c.matrixWorldInverse);let u=c.projectionMatrix.elements,f=AM.set(Qo.normal.x,Qo.normal.y,Qo.normal.z,Qo.constant);ig.set((Math.sign(f.x)+u[8])/u[0],(Math.sign(f.y)+u[9])/u[5],-1,(1+u[10])/u[14]),f.multiplyScalar(2/f.dot(ig)),u[2]=f.x,u[6]=f.y,u[10]=f.z+1,u[14]=f.w,c.projectionMatrixInverse.copy(c.projectionMatrix).invert();let d=[this.wassernetz,this.himmel.kuppel,this.wand,...this.graeser||[]].map(y=>[y,y.visible]),v=e.getRenderTarget(),x=e.shadowMap.autoUpdate,m=t.background;for(let[y]of d)y.visible=!1;s.innen=!0,e.shadowMap.autoUpdate=!1,e.getClearColor(sg);let p=e.getClearAlpha();e.setClearColor(0,0),e.setRenderTarget(s.z),e.clear(),e.render(t,c),e.setClearColor(sg,p),e.setRenderTarget(v),e.shadowMap.autoUpdate=x,t.background=m,s.innen=!1;for(let[y,b]of d)y.visible=b}ferne(){let e=Ki(77),t=440,n=30,s=(u,f,d)=>1-Math.abs(2*e(u,f,d)-1),r=[],a=[],o=[],l=new le,c=[new le("#3f7a45"),new le("#7d776f"),new le("#f4f8ff")];for(let u=0;u<=n;u++)for(let f=0;f<=t;f++){let d=f/t*Math.PI*2,v=Math.cos(d),x=Math.sin(d),m=1150+u*30,p=[v*5+20,x*5+20],y=Math.max(0,e(p[0]*.7,p[1]*.7,2)-.4)*3.2,b=Math.sin(u/n*Math.PI),g=s(v*m/230+40,x*m/230+40,3),_=s(v*m/62+90,x*m/62+90,3),M=-14+y*b*(45+210*g*g*(.45+.75*_)*e(v*m/420+9,x*m/420+9,2)*1.5);if(r.push(v*m,M,x*m),l.copy(c[0]).lerp(c[1],Rn(24,80,M+_*40-10)).lerp(c[2],Rn(105,135,M+_*50-20)),a.push(l.r,l.g,l.b),f<t&&u<n){let E=u*(t+1)+f;o.push(E,E+1,E+t+1,E+1,E+t+2,E+t+1)}}let h=new ht;h.setAttribute("position",new et(r,3)),h.setAttribute("color",new et(a,3)),h.setIndex(o),h.computeVertexNormals(),this.gruppe.add(new xe(h,new ma({vertexColors:!0,side:Bt,fog:!1,color:10135744,emissive:new le(this.himmel.w?.horizont||"#a8cdf0").multiplyScalar(.34)})))}batch(){let e=Lt.map(a=>a.name),t=[],n=0,s=0;for(let a of e)for(let o of["","__f"]){let l=Fn[a+o];l&&(n+=l.attributes.position.count,s+=l.index.count,t.push([a+o,l]))}this.mat=Pi({wind:.028});let r=this.b=new fo(12e3,n+6e4,s+12e4,this.mat);r.castShadow=r.receiveShadow=!0,r.sortObjects=!1,r.frustumCulled=!1,this.geo={};for(let[a,o]of t)this.geo[a]=r.addGeometry(o);this.art=Lt.map(a=>{let o=Fn[a.name];o.computeBoundingSphere();let l=o.boundingSphere.radius,c=/^(wand|fenster|tuer|giebel|dach|boden|schaufenster|tor_blech|s_|treppe|bruestung)/.test(a.name);return{r:l,nah:this.geo[a.name],fern:this.geo[a.name+"__f"]??this.geo[a.name],ab:c?30:9+l*7,weg:c||l>3.4?9999:a.zier?45:26+l*62}}),this.sonder=new Map,this.gruppe.add(r);for(let a of this.welt.teile)this.hinein(a)}sonderart(e){let t=e.t*1e3+e.v;if(!this.sonder.has(t)){let n=Zm(e.t,e.v),s=this.b,r=n.attributes.position.count,a=n.index.count;(s.unusedVertexCount<r||s.unusedIndexCount<a)&&s.setGeometrySize(s._maxVertexCount+r+2e5,s._maxIndexCount+a+4e5);let o=s.addGeometry(n);this.sonder.set(t,{...this.art[e.t],nah:o,fern:o})}return this.sonder.get(t)}hinein(e){let t=e.v?this.sonderart(e):this.art[e.t];if(!t||t.nah===void 0)return;let n=this.b.addInstance(t.nah);if(Lr.makeRotationY(e.d*Math.PI/2),Lt[e.t].natur){let r=Vs(e.id*7+1),a=r.von(.85,1.2);Lr.makeRotationY(r()*6.28),Lr.scale(ng.setScalar(a))}Lr.setPosition(e.x,e.y,e.z),this.b.setMatrixAt(n,Lr);let s=Lt[e.t].name;jo.setRGB(1,1,1),e.ton!==void 0&&(/putz|schaufenster/.test(s)?jo.setRGB(...Qm[e.ton%Qm.length]):s.includes("ziegel")?jo.setRGB(...eg[e.ton%eg.length]):s.startsWith("dach")&&jo.setRGB(...tg[e.ton%tg.length])),this.b.setColorAt(n,jo),this.teile.set(e.id,{i:n,t:e,a:t,s:0,wackel:0}),Zi.windfluegel===e.t&&(this.fluegel={i:n,t:e})}hinaus(e){let t=this.teile.get(e);return t?(this.b.deleteInstance(t.i),this.teile.delete(e),t.t):null}sortieren(e){let t=e.x,n=e.y,s=e.z,r=this.nah,a=this.sicht;for(let o of this.teile.values()){let l=o.t,c=o.a,h=Math.max(Math.abs(l.x-t),Math.abs(l.z-s),Math.abs(l.y-n)),u=h>Math.min(a,c.weg*r)?2:h>c.ab*r?1:0;u!==o.s&&(o.s===2&&this.b.setVisibleAt(o.i,!0),u===2?this.b.setVisibleAt(o.i,!1):this.b.setGeometryIdAt(o.i,u?c.fern:c.nah),o.s=u)}}gras(e){for(let s of this.graeser||[])s.removeFromParent(),s.geometry.dispose(),s.material.dispose();if(this.graeser=[],!e)return;let t=e>6e4?30:e>2e4?24:18,n=e>6e4?95:e>2e4?62:40;this.halme(Math.round(e*.55),t,0,1),this.halme(Math.round(e*.55),n,t*.7,e>6e4?2.1:2.4),this.halme(Math.round(e*.02),t*1.5,0,1,!0)}halme(e,t,n,s,r=!1){let a=new vr,o=[],l=[],c=[],h=[],u=Vs(r?9:5),f=r?1:n?6:7,d=n?[[0,1],[.6,.7],[1,0]]:[[0,1],[.3,.95],[.6,.72],[.84,.4],[1,0]];for(let y=0;y<f;y++){let b=u()*6.28,g=r?0:u()*.2,_=Math.cos(b)*g,M=Math.sin(b)*g,E=u()*6.28,R=r?.007:.012+u()*.011,S=r?.42:.2+u()*.24,w=Math.cos(b+u())*.17,C=Math.sin(b+u())*.17,P=o.length/3,U=0;for(let[F,L]of d)for(let N of L?[-1,1]:[0])o.push(_+Math.cos(E)*R*N*L+w*F*F,S*F*(1-F*.12),M+Math.sin(E)*R*N*L+C*F*F),l.push(F),c.push(Math.cos(E)*N*.5,Math.sin(E)*N*.5,0),U++;for(let F=0;F<U-3;F+=2)h.push(P+F,P+F+1,P+F+2,P+F+2,P+F+1,P+F+3);if(h.push(P+U-3,P+U-2,P+U-1),r)for(let F=0;F<6;F++){let L=F/6*6.283,N=o.length/3,Y=w,V=S*.88,J=C;for(let[re,ge,Ee,de]of[[.004,0,.006,2],[.045,-.42,.014,1],[.062,0,.004,1],[.045,.42,.014,1]])o.push(Y+Math.cos(L+ge)*re,V+Ee,J+Math.sin(L+ge)*re),l.push(1),c.push(0,0,de);h.push(N,N+1,N+2,N,N+2,N+3)}}let v=new Float32Array(e*3);for(let y=0;y<v.length;y++)v[y]=u();a.setAttribute("position",new et(o,3)),a.setAttribute("k",new et(l,1)),a.setAttribute("na",new et(c,3)),a.setAttribute("wo",new qn(v,3)),a.setIndex(h),a.instanceCount=e,this.grasUni||={uOrt:{value:new I},uHoehe:{value:this.hoehentex},uFarbe:{value:this.farbtex}};let x=new ma({side:Bt}),m={uRing:{value:new I(t,n,s)}};x.onBeforeCompile=y=>{Object.assign(y.uniforms,this.grasUni,m,{uZeit:tn.uZeit,uSonneW:{value:this.himmel.richtung}}),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
attribute float k;attribute vec3 wo,na;uniform vec3 uOrt,uRing;uniform float uZeit;uniform sampler2D uFarbe;${jm}varying vec4 vG;varying vec3 vP;${Jm}${Pa}`).replace("#include <beginnormal_vertex>","float w=wo.z*6.28,c=cos(w),s=sin(w);mat2 dr=mat2(c,-s,s,c);vec3 objectNormal=normalize(vec3(dr*na.xy*0.9,1.0).xzy);").replace("#include <begin_vertex>",`float W=uRing.x;vec2 q=mod(wo.xy*W*2.0-uOrt.xz,vec2(W*2.0))-W+uOrt.xz;vec4 f=texture2D(uFarbe,(q+${st.toFixed(1)})/${(st*2).toFixed(1)});float e=distance(q,uOrt.xz);
          float bu=rau(q*0.13),gut=step(f.a,0.3)*smoothstep(1.02,1.35,f.g/max(f.r,0.02))*(1.0-smoothstep(0.7,1.0,e/W))*smoothstep(uRing.y*0.55,uRing.y+0.01,e+0.01);${this.welt.art==="arena"?"":`if(q.x>${(Zt.x0-1).toFixed(1)}&&q.x<${(Zt.x1+1).toFixed(1)}&&q.y>${(Zt.z0-1).toFixed(1)}&&q.y<${(Zt.z1+1).toFixed(1)})gut=0.0;`}
          ${r?"gut*=step(0.56,rau(q*0.06+31.0));":""}
          float hq=hoehe(q),st=abs(hoehe(q+vec2(1.0,0.0))-hq)+abs(hoehe(q+vec2(0.0,1.0))-hq);gut*=1.0-smoothstep(0.55,0.95,st);
          vec3 p=position*vec3(uRing.z,1.0,uRing.z)*(0.5+wo.z*0.4)*(${r?"1.0":"0.8+bu*0.8"})*gut;p.xz=dr*p.xz;
          float bo=rau(q*0.045-vec2(uZeit*0.5,uZeit*0.32));p.xz+=vec2(0.8,0.5)*(bo*bo*0.24+sin(uZeit*2.6+q.x*0.7+q.y*0.5+wo.z*6.0)*0.025)*k*k*gut;
          vec2 tr=q-uOrt.xz;float na2=smoothstep(0.75,0.15,length(tr))*step(abs(uOrt.y-hq),1.3);p.xz+=normalize(tr+1e-4)*na2*0.2*k;p.y*=1.0-na2*0.6;
          vec3 transformed=vec3(q.x,hq,q.y)+p;vP=transformed;
          vec3 fa=f.rgb*mix(vec3(0.86,1.02,0.74),vec3(1.22,1.1,0.62),bu*0.8+wo.z*0.25)*mix(0.4,1.28,k);
          ${r?"float bf=fract(wo.z*7.13);vec3 bl=bf<0.4?vec3(0.95,0.93,0.98):bf<0.65?vec3(1.0,0.72,0.08):bf<0.85?vec3(0.62,0.36,0.95):vec3(0.98,0.3,0.34);if(na.z>1.5)fa=vec3(1.0,0.66,0.08);else if(na.z>0.5)fa=bl;":""}
          vG=vec4(fa,k);`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vG;varying vec3 vP;uniform vec3 uSonneW;`).replace("#include <map_fragment>","diffuseColor.rgb=vG.rgb;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <aomap_fragment>",`#if NUM_DIR_LIGHTS > 0
reflectedLight.directDiffuse+=reflectedLight.directDiffuse*vec3(1.0,1.15,0.4)*pow(clamp(dot(normalize(vP-cameraPosition),uSonneW),0.0,1.0),4.0)*1.2*vG.a;
#endif`)},x.customProgramCacheKey=()=>`halm-${r}-${this.welt.art}`;let p=new xe(a,x);p.frustumCulled=!1,p.receiveShadow=!0,this.graeser.push(p),this.gruppe.add(p)}sturmwand(){this.sturmUni={uZeit:tn.uZeit,uNah:{value:0}},this.wand=new xe(new ai(1,1,1,128,1,!0),new ot({transparent:!0,side:Bt,depthWrite:!1,uniforms:this.sturmUni,vertexShader:"varying vec3 vW;varying float vH;void main(){vec4 p=modelMatrix*vec4(position,1.0);vW=p.xyz;vH=position.y+0.5;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 vW;varying float vH;uniform float uZeit;${Pa}
        void main(){float w=atan(vW.z,vW.x)*60.0;float a=fbm(vec2(w*0.16+vW.x*0.02,vW.y*0.03-uZeit*0.35)),b=fbm(vec2(w*0.4-uZeit*0.2,vW.y*0.09+uZeit*0.15));
        float bl=smoothstep(0.985,1.0,rau(vec2(floor(uZeit*7.0),floor(w*0.12))))*smoothstep(0.03,0.0,abs(fract(w*0.12+b*0.6)-0.5));
        vec3 c=mix(vec3(0.22,0.10,0.58),vec3(0.52,0.36,1.0),a)+vec3(0.65,0.8,1.0)*(smoothstep(0.62,0.75,b)*0.35+bl*2.0);
        float al=(0.20+a*0.40)*(1.0-smoothstep(0.08,0.62,vH))*smoothstep(0.0,60.0,distance(vW,cameraPosition)+22.0)+bl*0.6;gl_FragColor=vec4(c,al);
        #include <colorspace_fragment>
        }`})),this.wand.renderOrder=6,this.wand.frustumCulled=!1,this.wand.visible=!1,this.gruppe.add(this.wand)}sturm(e,t,n){this.wand.visible=n>.05&&n<455,this.wand.position.set(e,90,t),this.wand.scale.set(Math.max(.1,n),220,Math.max(.1,n))}bild(e,t,n){if(this.uhr=(this.uhr||0)-n,this.uhr<=0&&(this.uhr=.2,this.sortieren(e.position)),this.grasUni&&this.grasUni.uOrt.value.copy(t),this.fluegel&&this.teile.has(this.fluegel.t.id)){let{i:s,t:r}=this.fluegel;Lr.makeRotationZ(tn.uZeit.value*.7).setPosition(r.x,r.y,r.z),this.b.setMatrixAt(s,Lr)}}kartenbild(e=512){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),s=n.createImageData(e,e),r=bi/e,a=this.welt.g;for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=(l*e+c)*4,u=(Math.floor(l*r)*bi+Math.floor(c*r))*4,f=c*r-st,d=l*r-st,v=a.roh(f,d),x=.95+Math.max(-.35,Math.min(.35,(a.roh(f+4,d+4)-a.roh(f-4,d-4))*-.06));if(v<0){let m=Math.min(1,-v/7);s.data[h]=70-40*m,s.data[h+1]=170-75*m,s.data[h+2]=200-50*m}else for(let m=0;m<3;m++)s.data[h+m]=this.karte[u+m]*x;s.data[h+3]=255}n.putImageData(s,0,0);let o=e/(st*2);for(let l of this.welt.teile){let c=Lt[l.t].name;c.startsWith("dach_")||c.startsWith("boden_")&&l.y>3&&l.y<7?(n.fillStyle=c==="dach_rot"?"#c0503c":c==="dach_blau"?"#4a78a8":c==="dach_blech"?"#8a949c":"#b8b2a8",n.fillRect((l.x-2+st)*o,(l.z-2+st)*o,4*o+.4,4*o+.4)):c.startsWith("baum_")&&(n.fillStyle="rgba(40,84,36,.55)",n.beginPath(),n.arc((l.x+st)*o,(l.z+st)*o,2.2*o,0,7),n.fill())}return t}entfernen(){this.gruppe.removeFromParent(),this.gruppe.traverse(e=>{e.geometry&&e!==this.b&&e.geometry.dispose()}),this.b.dispose(),this.farbtex.dispose(),this.hoehentex.dispose(),this.bodenmat.dispose(),this.spiegel.z?.dispose()}},Lr=new Re,ng=new I,TM=new be,Jo=new I,ig=new Ke,Qo=new gi,AM=new Ke,sg=new le;var{sin:ce,cos:Mi,PI:At,abs:hi,max:Cn,min:$t}=Math;var nl=40,el=.095,Id={normal:{arm:1,wiegen:1,lehnen:1,feder:1,breit:0,kopf:0,tief:0},felix:{arm:.72,wiegen:1.55,lehnen:.7,feder:1.45,breit:.012,kopf:.09,tief:.012},schwer:{arm:.8,wiegen:1.7,lehnen:.8,feder:.8,breit:.03,kopf:0,tief:.02},steif:{arm:.55,wiegen:.35,lehnen:.4,feder:.6,breit:0,kopf:0,tief:0}},RM={ritter:"schwer",goldritter:"schwer",sonnenklinge:"schwer",rostbart:"schwer",knochenwacht:"steif",eisenregent:"schwer",lavakrieger:"schwer",eiskrieger:"schwer",sturmjarl:"schwer",roboter:"steif",astronaut:"schwer",astronaut_jj:"schwer",knochenmann:"steif",kristallwacht:"schwer",smaragddrache:"schwer",sturmkaiser:"schwer"},og=i=>Id[i?.startsWith("felix")?"felix":RM[i]||"normal"];function La(i,e=0,t=Id.normal){i.fill(0);let n=ce(e*1.7),s=ce(e*.83);return i[1]=-.012+n*.005-t.tief,i[0]=s*.012*t.wiegen,i[4]=.05,i[5]=s*.02*t.wiegen,i[6]=.02+n*.012,i[7]=-.04,i[8]=-s*.015*t.wiegen,i[9]=.02-n*.01,i[10]=ce(e*.41)*.18,i[11]=t.kopf*s,i[12]=-.27,i[13]=-.235+n*.004,i[14]=.05,i[15]=.27,i[16]=-.235+n*.004,i[17]=.06,i[18]=-.35,i[19]=-.2,i[20]=-1,i[21]=.35,i[22]=-.2,i[23]=-1,i[24]=.115+t.breit,i[25]=el,i[26]=.01,i[28]=.16,i[29]=-.115-t.breit,i[30]=el,i[31]=-.03,i[33]=-.22,i[34]=1.15,i}function rg(i,e,t,n,s,r,a,o,l,c){let h=.92+s*.27,u=$t(.92,s/h*n),f,d=0,v;if(t<n){let x=t/n;f=.5-x,v=x<.18?-.32*(1-x/.18)*(.4+o*.3):x>.62?(x-.62)/.38*(.62+o*.3):0,d=Cn(0,v)*.115}else{let x=(t-n)/(1-n);f=-.5+x*x*(3-2*x),d=ce(At*Math.pow(x,.72))*(.085+o*.24)*c+(1-x)*.07,v=x<.55?(.62+o*.75)*Mi(x*2.4):-.32*((x-.55)/.45)*(.4+o*.3)}i[e]=l+r*f*u,i[e+1]=el+d,i[e+2]=a*f*u+(o>.5?.03:0),i[e+3]=v*(a<-.3?-.6:1),i[e+4]=r*.35*(a<0?-1:1)+(l>0?.08:-.08)}function lg(i,e,t,n,s,r=Id.normal,a=!1){let o=Math.hypot(t,n);if(La(i,s,r),a&&CM(i,s),o<.25)return i;let l=$t(1,Cn(0,(o-2.2)/4.2))*(a?.25:1),c=t/o,h=n/o,u=.6-l*.24,f=e*2*At,d=(.085-l*.03+r.breit)*(1+hi(c)*.5)+(a?.05:0);rg(i,24,e%1,u,o,c,h,l,d,a?.6:1),rg(i,29,(e+.5)%1,u,o,c,h,l,-d,a?.6:1);let v=a?-.27:0;i[1]=v-.035-l*.055-r.tief+(l>.35?Mi(f*2-1.1):-Mi(f*2+.5))*(.014+l*.034)*r.feder,i[0]=ce(f+.6)*.028*r.wiegen*(1-l*.5),i[2]=a?-.04:0;let x=Math.atan2(c*(h<-.1?-1:1),hi(h)+.35)*.62;i[3]=l*.12*h*r.lehnen+(a?.25:0),i[4]=x+Mi(f)*(.09+l*.11)*h,i[5]=ce(f+.4)*.05*r.wiegen,i[6]=(.05+l*.24*r.lehnen)*h+(a?.45:0),i[7]=-Mi(f)*(.1+l*.16)*r.wiegen*h+x*.25,i[8]=-ce(f+.4)*.035*r.wiegen-c*l*.1,i[9]=.02-(a?.1:0)+Mi(f*2)*r.kopf*.4,i[10]=0,i[11]=ce(f)*r.kopf*.6;let m=Mi(f)*(.17+l*.17)*r.arm*h,p=.02+l*.235;return i[12]=-.255+l*.03+Cn(0,m)*l*.24,i[13]=-.235+p*.75+Cn(0,m)*(.12+l*.55),i[14]=.05+m+l*.06,i[15]=.255-l*.03-Cn(0,-m)*l*.24,i[16]=-.235+p*.75+Cn(0,-m)*(.12+l*.55),i[17]=.05-m+l*.06,i[19]=i[22]=-.45,i}var cg=i=>i<.25?0:.92+i*.27;function CM(i,e){i[1]=-.36,i[2]=-.06,i[3]=.25,i[6]=.42+ce(e*1.7)*.012,i[9]=-.05,i[24]=.15,i[26]=.2,i[28]=.25,i[29]=-.15,i[31]=-.24,i[32]=.75,i[30]=.155,i[33]=-.1}function hg(i,e,t,n,s,r=0,a=0){let o=e!=="pistole",l=e==="raketenwerfer",c=t?o?-.62:-.2:o?-.5:-.25;if(i[7]=i[7]*.3+c,i[6]=i[6]*.55-n*.42,i[8]*=.4,i[9]=-n*.85,i[10]=t?-.05:0,i[11]=t&&o?-.14:0,i[35]=0,i[36]=0,i[37]=1,t?(i[34]=-n,l?(i[12]=-.13,i[13]=.27,i[14]=.14):o?(i[12]=.035,i[13]=.235,i[14]=.25):(i[12]=.09,i[13]=.25,i[14]=.42)):(i[34]=-n*.9+(o?.32:.2),i[35]=o?.42:.1,l?(i[12]=-.15,i[13]=.22,i[14]=.14):o?(i[12]=-.13,i[13]=.03,i[14]=.24):(i[12]=-.02,i[13]=.1,i[14]=.36)),i[14]-=r*.09,i[13]+=r*.018,i[34]-=r*.14,i[18]=-.55,i[19]=-.9,i[20]=-.25,i[21]=.45,i[22]=-1,i[23]=-.05,a){let h=ce(a*At),u=ce(a*At*4);i[34]-=.4*h,i[36]+=.35*h,i[37]=1-h,i[15]=.03+.05*u,i[16]=-.03-.13*h*Cn(0,-u),i[17]=.28,i[9]+=.25*h}return i}function ug(i,e,t){if(i[37]=0,t>=1||t<0)return i[12]=-.24,i[13]=-.12,i[14]=.16,i[34]=.9,i[35]=.15,i[36]=.25,i[18]=-.6,i[19]=-.7,i[20]=-.9,i;let n=t<.32?t/.32:1-$t(1,(t-.32)/.2),s=n*n*(3-2*n),r=t>.52?$t(1,(t-.52)/.48):0,a=r*r*(3-2*r),o=(l,c,h)=>t<.52?c+(l-c)*s:c+(h-c)*a;return i[12]=o(-.2,.04,-.24),i[13]=o(.5,-.04,-.12)-e*-.12,i[14]=o(-.02,.46,.16),i[34]=o(-.75,1.75,.9)-e*.5,i[35]=o(-.2,.45,.15),i[36]=o(-.2,.25,.25),i[6]+=o(-.14,.34,0)-e*.35,i[7]+=o(-.55,.5,0),i[9]=-e*.8,i[15]=o(.1,.2,.27),i[16]=o(.28,-.05,-.2),i[17]=o(.2,.2,.08),i[18]=-1,i[19]=-.3,i[20]=-.6,i}function fg(i,e){let t=$t(1,e*5,(1-e)*5+.2);return i[12]=-.13*(1-t)+-.03*t,i[13]=-.05+.3*t,i[14]=.2+.06*t,i[34]=.2-1.2*t,i[9]=-.32*t,i[15]=.16,i[16]=-.02,i[17]=.24,i[18]=-.9,i[19]=-.6,i[20]=0,i}function dg(i,e,t){let n=Cn(-1,$t(1,e/6));return i[1]=.02,i[3]=.08,i[6]=.12-n*.1,i[9]=n<0?.18:-.08,i[24]=.11,i[25]=.3+n*.1,i[26]=.16,i[27]=.4,i[29]=-.11,i[30]=.22-n*.08,i[31]=-.2,i[32]=.85,i[12]=-.38,i[13]=.02-n*.1,i[14]=.12,i[15]=.38,i[16]=.02-n*.1,i[17]=.12,i}function pg(i,e){i[39]=1.25,i[6]=-.28,i[9]=-.5,i[1]=0;let t=ce(e*9)*.02;return i[12]=-.5,i[13]=.24+t,i[14]=.05,i[15]=.5,i[16]=.24-t,i[17]=.05,i[18]=-.2,i[19]=-1,i[20]=-.4,i[21]=.2,i[22]=-1,i[23]=-.4,i[24]=.24,i[25]=.25+t,i[26]=-.34,i[27]=1,i[29]=-.24,i[30]=.25-t,i[31]=-.34,i[32]=1,i}function mg(i,e,t,n){i[39]=$t(.4,n*.02),i[8]=t*.015,i[12]=-.24,i[13]=.72,i[14]=.03,i[15]=.24,i[16]=.72,i[17]=.03,i[18]=-1,i[19]=-.2,i[20]=.3,i[21]=1,i[22]=-.2,i[23]=.3;let s=ce(e*2.2)*.04;return i[1]=.02,i[24]=.1,i[25]=.15,i[26]=-.12+s,i[27]=.7,i[29]=-.1,i[30]=.12,i[31]=-.16-s,i[32]=.7,i[9]=.12,i}var ag={auto:[.32,.55,.3,.24],buggy:[.36,.55,.3,.24],sportwagen:[.3,.55,.3,.24],gelaende:[.36,.5,.3,.3],monstertruck:[.36,.5,.3,.3],quad:[.46,.1,.52,.3],dirtbike:[.5,.02,.5,.3],hover:[.3,.55,.32,.26]};function gg(i,e,t,n,s){let[r,a,o,l]=ag[e]||ag.gelaende,c=e==="quad"||e==="dirtbike";i[1]=r-.96,i[2]=-.05,i[6]=c?.38:-.08,i[9]=c?-.25:.05,i[8]=n*(c?-.12:-.04);let h=c?.3:.13;if(i[24]=h,i[29]=-h,i[25]=i[30]=c?.06:.13,i[26]=i[31]=a+(c?.02:.05),i[27]=i[32]=c?0:-.5,t===0){let u=c?.3:.16;i[12]=-u,i[15]=u,i[13]=.03+(c?0:n*.1),i[16]=.03-(c?0:n*.1),i[14]=o+.1+(c?n*.1:0),i[17]=o+.1-(c?n*.1:0)}else i[12]=-.18,i[15]=.18,i[13]=i[16]=-.12,i[14]=i[17]=.3;return i[18]=-.9,i[19]=-.8,i[20]=-.2,i[21]=.9,i[22]=-.8,i[23]=-.2,i}function vg(i,e,t){let n=e*5;return i[39]=$t(.9,t*.35),i[1]=-.05,i[9]=-$t(.8,t*.3),i[12]=-.22+ce(n)*.1,i[13]=.2+Mi(n)*.2,i[14]=.35+ce(n)*.2,i[15]=.22-ce(n+3)*.1,i[16]=.2+Mi(n+At)*.2,i[17]=.35+ce(n+At)*.2,i[24]=.09,i[25]=.12,i[26]=ce(n*1.6)*.18,i[27]=.8,i[29]=-.09,i[30]=.12,i[31]=-ce(n*1.6)*.18,i[32]=.8,i}var Ut=(i,e,t)=>{i[12]=e[0],i[13]=e[1],i[14]=e[2],i[15]=t[0],i[16]=t[1],i[17]=t[2]},nn=(i,e,t)=>{i[24]=e[0],i[25]=el+e[1],i[26]=e[2],i[27]=e[3]||0,i[29]=t[0],i[30]=el+t[1],i[31]=t[2],i[32]=t[3]||0},Ze=i=>Cn(0,i),Jt=i=>{i[18]=-1,i[19]=-.5,i[20]=-.3,i[21]=1,i[22]=-.5,i[23]=-.3},tl={emote_winken(i,e){Jt(i);let t=ce(e*9);Ut(i,[-.34+t*.09,.58,.1],[.27,-.23,.06]),i[8]=.06,i[11]=-.12,i[10]=0,i[0]=.02,i[5]=-.05},emote_jubel(i,e){Jt(i);let t=hi(ce(e*5.2));i[1]=-.06+t*.14,Ut(i,[-.24,.52+t*.12,.06],[.24,.52+t*.12,.06]);let n=Ze(t*.14-.05);nn(i,[.13,n,0,n*6],[-.13,n,0,n*6]),i[9]=-.25,i[6]=-.06},emote_schritttanz(i,e){Jt(i);let t=e*4.1,n=ce(t),s=Mi(t*2);i[0]=n*.09,i[1]=-.05-s*.03,i[4]=n*.35,i[5]=n*.09,i[7]=-n*.35,i[8]=-n*.1,Ut(i,[-.28+n*.12,-.02+Ze(n)*.25,.26],[.28+n*.12,-.02+Ze(-n)*.25,.26]),nn(i,[.12+n*.1,Ze(n)*.1,.02,Ze(n)*.3],[-.12+n*.1,Ze(-n)*.1,.02,Ze(-n)*.3]),i[11]=n*.12,i[10]=-n*.2},emote_wellentanz(i,e){Jt(i);let t=e*4.4;i[0]=ce(t/2)*.07,i[1]=-.05+ce(t)*.03,i[8]=ce(t/2)*.14,i[5]=-ce(t/2)*.1,i[4]=ce(t/2)*.2,Ut(i,[-.5,.18+ce(t)*.17,.08],[.5,.18+ce(t+At)*.17,.08]),i[19]=-1+ce(t+.8)*.9,i[22]=-1+ce(t+At+.8)*.9,i[11]=ce(t/2)*.16,nn(i,[.14,Ze(ce(t/2))*.03,0,Ze(ce(t/2))*.5],[-.14,Ze(-ce(t/2))*.03,0,Ze(-ce(t/2))*.5])},emote_roboter(i,e){let t=Math.floor(e*2.4),n=$t(1,(e*2.4-t)*4),s=[[-.3,.14,.26,.3,-.2,.16,.5,-.3],[-.3,-.2,.16,.3,.14,.26,-.5,.3],[-.42,.2,.05,.42,.2,.05,0,.5],[-.2,.3,.3,.42,-.05,.05,.3,0]],r=s[(t+3)%4],a=s[t%4],o=r.map((l,c)=>l+(a[c]-l)*n);Jt(i),Ut(i,o.slice(0,3),o.slice(3,6)),i[7]=o[6],i[10]=o[7],i[1]=-.03-t%2*.035*n,i[4]=o[6]*-.3,i[6]=.05},emote_drehsprung(i,e){let n=e%1.7/1.7,s=Cn(0,$t(1,(n-.25)/.45));Jt(i);let r=ce(s*At)*.55;i[1]=n<.25?-ce(n/.25*At)*.22:r,i[38]=s*s*(3-2*s)*At*2;let a=s>0&&s<1?1:0;Ut(i,[-.2-.15*(1-a),.02+.2*a,.18],[.2+.15*(1-a),.02+.2*a,.18]),nn(i,[.1,r*1.02,a*.05,a*.6],[-.1,r*1.02+a*.1,-a*.1,a*.9]),n>.7&&(i[1]=-ce((n-.7)/.3*At)*.12)},emote_lachen(i,e){Jt(i);let t=ce(e*17)*.02;i[6]=.3+ce(e*1.4)*.22+t,i[9]=-.1+ce(e*1.4)*-.35+t*2,i[1]=-.05+t*.4,Ut(i,[-.06,-.16,.2],[.09,-.1,.2]),i[8]=ce(e*.7)*.06},emote_siegerpose(i,e){Jt(i);let t=$t(1,e*2.4),n=ce(e*1.8)*.01;Ut(i,[-.2,.05+.62*t+n,.06],[.23,-.17,.02]),i[21]=1,i[22]=0,i[23]=-.1,i[9]=-.24*t,i[6]=-.1*t,i[7]=.2*t,i[0]=.04,i[5]=-.06,nn(i,[.2,0,.04],[-.17,0,-.03])},emote_luftgitarre(i,e){Jt(i);let t=ce(e*15),n=ce(e*5);Ut(i,[-.12,-.12+t*.06,.24],[.42,.14+ce(e*2.3)*.05,.22]),i[1]=-.12+hi(n)*.04,i[6]=.12+n*.09,i[9]=.15+n*.22,i[7]=-.25,i[4]=-.15,nn(i,[.24,Ze(ce(e*2.5))*.06,.16,Ze(ce(e*2.5))*-.4],[-.22,0,-.14,.2])},emote_schlagzeug(i,e){Jt(i);let t=hi(ce(e*8)),n=hi(Mi(e*8)),s=ce(e*2)*.12;i[1]=-.34,i[2]=-.1,Ut(i,[-.17+s,-.04+t*.2,.34],[.17+s,-.04+n*.2,.34]),i[6]=.16,i[9]=.08+t*.18,i[7]=s*1.6,nn(i,[.22,Ze(ce(e*8))*.03,.22,-Ze(ce(e*8))*.3],[-.22,0,.22])},emote_huhn(i,e){let t=ce(e*9),n=ce(e*4.5);i[18]=-1,i[19]=.4+t*.6,i[20]=-.5,i[21]=1,i[22]=.4+t*.6,i[23]=-.5,Ut(i,[-.15,.03,.08],[.15,.03,.08]),i[1]=-.22+hi(n)*.05,i[6]=.35,i[2]=-.08,i[9]=-.25+Ze(t)*.25,i[4]=n*.3,nn(i,[.14,Ze(n)*.12,.04],[-.14,Ze(-n)*.12,.04])},emote_gruppe(i,e){Jt(i);let t=e*4,n=ce(t);i[38]=-e*.9,i[1]=-.04+hi(n)*.05,Ut(i,[-.52,.2+n*.05,.02],[.52,.2+n*.05,.02]),nn(i,[.12,Ze(n)*.16,Ze(n)*.26,-Ze(n)*.4],[-.12,Ze(-n)*.16,Ze(-n)*.26,-Ze(-n)*.4]),i[8]=n*.08,i[6]=-.05},emote_felix(i,e){Jt(i);let t=e*3.7,n=ce(t),s=Mi(t),r=e%6.8/6.8;if(i[0]=n*.07,i[1]=-.055+hi(s)*.045,i[4]=n*.42,i[5]=s*.09,i[7]=-n*.5,i[8]=-s*.09,i[9]=.06+hi(n)*.12,i[11]=n*.2,i[10]=-n*.25,Ut(i,[-.18-Ze(n)*.26,.06+Ze(n)*.42,.26-Ze(n)*.12],[.18+Ze(-n)*.26,.06+Ze(-n)*.42,.26-Ze(-n)*.12]),nn(i,[.12+Ze(n)*.08,Ze(s)*.07,n*.1,Ze(s)*.5],[-.12-Ze(-n)*.08,Ze(-s)*.07,-n*.1,Ze(-s)*.5]),r>.72){let a=(r-.72)/.28,o=a*a*(3-2*a);i[38]=o*At*2,i[1]-=ce(a*At)*.06}},emote_blitztanz(i,e){Jt(i);let t=e*5.2,n=Math.floor(t/At)%4,s=ce(t),r=hi(s),a=n<2?1:-1;i[0]=s*.06,i[1]=-.07+r*.05,i[4]=s*.3,i[5]=-s*.1,i[7]=-s*.3+a*.12,i[8]=a*.1,i[11]=a*.14,i[10]=-a*.28,i[9]=-.05+r*.08;let o=[.4,.62-r*.1,.1],l=[.14+r*.06,-.2+r*.05,.24];a>0?Ut(i,[-o[0],o[1],o[2]],l):Ut(i,[-l[0],l[1],l[2]],o),nn(i,[.15+Ze(s)*.07,Ze(s)*.09,.03,Ze(s)*.5],[-.15-Ze(-s)*.07,Ze(-s)*.09,.03,Ze(-s)*.5])},emote_pirouette(i,e){Jt(i);let t=3.4,n=e%t/t,s=n<.16?n/.16:n>.86?(1-n)/.14:1,r=s*s*(3-2*s),a=Cn(0,$t(1,(n-.1)/.76));i[38]=a*a*(3-2*a)*At*8,i[1]=-.1*(1-r)+.035*r,i[9]=-.1*r,i[6]=-.03,Ut(i,[-.42+.3*r,-.05+.7*r,.16-.1*r],[.42-.3*r,-.05+.7*r,.16-.1*r]),nn(i,[.1*(1-r)+.015*r,.045*r,0,.75*r],[-.12-.07*r,.36*r,.02+.05*r,.7*r]),i[33]=-.22-.9*r},emote_gleitschritt(i,e){Jt(i);let t=e*.95,n=t%1,s=Math.floor(t)%2?-1:1,r=n*n*(3-2*n),a=Math.floor(e/6.4)%2*At,o=$t(1,e%6.4/.5);i[38]=a+(o<1&&e>1?(1-o*o*(3-2*o))*-At:0);let l=[.2-.4*r,0,0],c=[-.2+.4*r,0,.62*ce(At*$t(1,n*1.15))+.12];s>0?nn(i,[.1,0,l[0]],[-.1,c[2]*.1,c[0],c[2]]):nn(i,[.1,c[2]*.1,c[0],c[2]],[-.1,0,l[0]]),i[1]=-.075+ce(n*At)*.012,i[2]=.02,i[6]=.12,i[0]=s*.02,i[5]=s*.03,i[7]=s*.16*(1-2*r),i[9]=.1+ce(t*At*2)*.07,i[8]=-s*.04,Ut(i,[-.26,-.16+.1*Ze(s*(1-2*r)),.1+.16*s*(1-2*r)],[.26,-.16+.1*Ze(-s*(1-2*r)),.1-.16*s*(1-2*r)])},emote_schattenboxen(i,e){Jt(i);let t=e*2.6,n=Math.floor(t)%6,s=t%1,r=s<.34?ce(s/.34*At):0,a=hi(ce(e*8.2))*.028,o=[0,1,0,2,1,3][n],l=[.13,.16,.24],c=[-.13,.14,.2];o===0&&(l[0]-=.11*r,l[1]+=.1*r,l[2]+=.36*r,i[7]=-.3*r),o===1&&(c[0]+=.13*r,c[1]+=.12*r,c[2]+=.4*r,i[7]=.55*r,i[4]=.2*r),o===2&&(l[0]-=.16*r,l[1]+=.18*r,l[2]+=.2*r,i[7]=-.75*r,i[8]=-.1*r),o===3&&(c[1]+=.3*r,c[2]+=.16*r,i[7]=.35*r,i[1]=.03*r),Ut(i,c,l),i[7]-=.28,i[1]+=-.1+a,i[6]=.14,i[9]=.02,i[0]=ce(e*2.6)*.035,i[8]+=ce(e*2.6)*.06,i[4]-=.18,nn(i,[.15,a,.17,.12+a*4],[-.15,a,-.15,.42+a*4])},emote_kreisel(i,e){Jt(i);let t=5.6,n=e%t/t,s=Cn(0,$t(1,n<.5?(n-.06)/.12:(.94-n)/.12)),r=s*s*(3-2*s),a=Cn(0,$t(1,(n-.12)/.76));i[38]=a*At*14,i[39]=-1.42*r,i[1]=-.1*(1-r)-.76*r,i[6]=.55*r,i[9]=.35*r;let o=ce(e*7)*.05*r;Ut(i,[-.24+.08*r,-.05+.14*r,.1+.22*r],[.24-.08*r,-.05+.14*r,.1+.22*r]),nn(i,[.12+.1*r,.34*r+o,.3*r,.4*r],[-.12-.1*r,.34*r-o,.3*r,.4*r])},emote_schwebesitz(i,e){Jt(i);let t=$t(1,e/1.1),n=t*t*(3-2*t),s=ce(e*1.6)*.045*n;i[1]=-.05*(1-n)+(-.22+s)*n,i[6]=-.03*n,i[9]=-.06*n+ce(e*.8)*.03,i[38]=n*ce(e*.35)*.35,Ut(i,[-.27-.05*n,-.23-.02*n,.05+.2*n],[.27+.05*n,-.23-.02*n,.06+.2*n]),nn(i,[.115-.25*n,(.52+s)*n,.24*n,.5*n],[-.115+.25*n,(.49+s)*n,.3*n,.5*n]),i[28]=.16+1.1*n,i[33]=-.22-1.1*n},sieg_sturmruf(i,e){let n=e%3.6/3.6,s=n<.22?n/.22:1,r=s*s*(3-2*s),a=Cn(0,$t(1,(n-.3)/.14)),o=a*a*(3-2*a),l=n>.88?(n-.88)/.12:0,c=o*(1-l),h=ce(e*24)*.006*c;Jt(i);let u=r*(1-o);i[1]=-.34*u+(.17+ce(e*3)*.02)*c,i[6]=.55*u-.16*c,i[9]=.35*u-.34*c,i[3]=.15*u,Ut(i,[-.27+.18*u-.17*c,-.23-.05*u+.78*c+h,.05+.26*u],[.27-.02*u+.17*c,-.23+.02*u+.78*c-h,.06+.1*u]),nn(i,[.14+.03*u,(.17+ce(e*3)*.02)*c,.1*u,.55*c],[-.14-.03*u,(.17+ce(e*3)*.02)*c+.02*c,-.16*u-.08*c,.5*u+.75*c])},sieg_faust(i,e){tl.emote_siegerpose(i,e),i[13]+=hi(ce(e*4))*-.12*(e%3<1.6?1:0)},sieg_verbeugung(i,e){let t=$t(1,Cn(0,ce(e*1.3)));Jt(i),i[6]=t*.95,i[3]=t*.35,i[2]=-t*.12,i[9]=t*.5,Ut(i,[-.05-.22*(1-t),-.02-.2*(1-t),.2*t+.05],[.3+t*.2,-.2+t*.3,-t*.1]),nn(i,[.1,0,t*.16],[-.1,0,-t*.1,t*.2])},sieg_salto(i,e){let n=e%2.2/2.2,s=Cn(0,$t(1,(n-.22)/.42));Jt(i);let r=ce(s*At)*.95,a=ce(s*At);i[1]=n<.22?-ce(n/.22*At)*.26:r,i[39]=-s*At*2,n>.64?(i[1]=-ce($t(1,(n-.64)/.2)*At)*.16,Ut(i,[-.24,.5,.05],[.24,.5,.05])):Ut(i,[-.2,.3-a*.4,.2],[.2,.3-a*.4,.2]),nn(i,[.1,r+a*.35,a*.22],[-.1,r+a*.35,a*.22])},sieg_krone(i,e){let t=$t(1,e/1.2),n=t*t*(3-2*t);Jt(i),Ut(i,[-.13,-.05+.62*n,.22-.16*n],[.13,-.05+.62*n,.22-.16*n]),i[6]=-.06,i[9]=-.2+.1*ce(e*2),nn(i,[.16,0,.02],[-.16,0,-.02])},sieg_tanz(i,e){tl.emote_schritttanz(i,e*1.15),i[13]+=.3,i[16]+=.3}};var dt=(i,e,t)=>new I(i,e,t),Pd={bauch:dt(0,1.06,0),brust:dt(0,1.22,0),hals:dt(0,1.475,-.01),armL:dt(.172,1.405,-.005),armR:dt(-.172,1.405,-.005),beinL:dt(.092,.93,0),beinR:dt(-.092,.93,0)},sl={oaL:dt(.194,-.186,-.007),uaL:dt(.179,-.169,.018),oaR:dt(-.194,-.186,-.007),uaR:dt(-.179,-.169,.018),osL:dt(.013,-.415,.012),usL:dt(.007,-.42,-.03),osR:dt(-.013,-.415,.012),usR:dt(-.007,-.42,-.03)},IM={pistole:[0,-.03,.02],mp:[0,-.01,.17],sturmgewehr:[0,0,.3],schrotflinte:[0,-.02,.27],scharfschuetze:[0,0,.3],raketenwerfer:[0,-.06,.24]},Dd=new Wt,PM=new Wt,Ys=new Re,xg=new Re,il=new Xn(0,0,0,"YXZ"),ki=dt(),kr=dt(),ka=dt(),Ld=dt(),_g=dt(),Nr=new Wt,es=new Wt,Ch=new Wt,kd=new Wt,Nd=new Wt,Ud=new Wt,yg=new Wt,Fd=new Wt,zh=dt(),Ih=dt(),Ph=dt(),Od=dt(),Bd=dt(),Dh=dt(),Lh=dt();function Na(i,e,t){return ka.copy(e).normalize(),Ld.crossVectors(ka,t).normalize(),_g.crossVectors(Ld,ka),i.makeBasis(Ld,ka,_g)}var Ua={};for(let i of"LR")Ua["oa"+i]=new Re().copy(Na(Ys,sl["oa"+i],dt(0,0,-1))).transpose(),Ua["ua"+i]=new Re().copy(Na(Ys,sl["ua"+i],dt(0,0,-1))).transpose(),Ua["os"+i]=new Re().copy(Na(Ys,sl["os"+i],dt(0,0,1))).transpose(),Ua["us"+i]=new Re().copy(Na(Ys,sl["us"+i],dt(0,0,1))).transpose();var bg=Object.fromEntries(Object.entries(sl).map(([i,e])=>[i,e.length()])),Hd=new Map;function kh(i){if(!Hd.has(i)){let e=Pi({fein:!0,lack:!0}),t=tt[i];if(e.userData.lack={value:new Ke(1,1,1,-1)},t?.farbe){let n=new le(t.farbe);e.userData.lack.value.set(n.r,n.g,n.b,t.muster)}Hd.set(i,e)}return Hd.get(i)}var DM=null,Bn=()=>kh("lack_keiner"),Mg={rostbart:[1.3,.05,.2]},LM={astronaut_jj:-.34,astronaut:-.26,goldritter:-.24,sonnenklinge:-.21,rostbart:-.26,jaro:-.2,rubina:-.13,leander:-.15,kristallwacht:-.2,nachtrabe:-.145,sturmkaiser:-.155,donnerfuchs:-.14},Fa=class{constructor(e,{schatten:t=!0}={}){this.kos=e,this.wurzel=new pt,this.leib=new pt,this.wurzel.add(this.leib),this.halter=new pt,this.leib.add(this.halter),this.p=new Float32Array(nl),this.ziel=new Float32Array(nl),this.von=new Float32Array(nl),this.misch=1,this.zustand="",this.phase=Math.random(),this.t=Math.random()*20,this.gang=og(e.outfit),this.stufe=-1,this.schatten=t,this.netze=[],this.bereit=!1,this.inhalt=null,this.rueck=0,this.hieb=9,this.stauch=0,this.uw=[0,0,0],La(this.p,this.t,this.gang),this.laden(e.outfit)}async laden(e){let t;try{t=await Rd(e)}catch{t=await Rd("rekrut")}if(this.weg)return;let n=t.knochen.map(o=>{let l=new ks;return l.name=o.name,l.position.copy(o.ort),l});t.knochen.forEach((o,l)=>(o.eltern>=0?n[o.eltern]:this.leib).add(n[l])),this.k=Object.fromEntries(n.map(o=>[o.name,o]));let s=new ur(n,t.umkehr);this.stoff=Pi({fein:!0,blitz:!0,schuh:!0,bild:t.bild}),this.stoff.userData.blitz={value:new Ke(1,1,1,0)},this.stoff.userData.schuh={value:new Ke(1,1,1,0)};let r=tt[this.kos.schuhe];if(r?.farbe){let o=new le(r.farbe);this.stoff.userData.schuh.value.set(o.r,o.g,o.b,1)}t.netze.forEach((o,l)=>{let c=new hr(o,this.stoff);c.boundingSphere=new rn(dt(0,1,0),1.9),c.bind(s,new Re),c.castShadow=this.schatten,c.receiveShadow=!0,c.visible=!1,this.leib.add(c),this.netze[l]=c});let a=tt[this.kos.ruecken];if(a&&!a.leer&&zt[a.id]){let o=new xe(zt[a.id],Bn());o.position.set(0,.1,LM[e]??-.115),o.castShadow=this.schatten,this.k.brust.add(o),this.ruecken=o}this.bereit=!0,this.stufe=-1,this.setzeStufe(this.sollStufe??0)}setzeStufe(e){this.sollStufe=e,!(!this.bereit||e===this.stufe)&&(this.stufe=e,this.netze.forEach((t,n)=>{t.visible=n===e}),this.ruecken&&(this.ruecken.geometry=e>0&&zt[this.kos.ruecken+"__f"]||zt[this.kos.ruecken]),this.ding&&(this.ding.geometry=e>1&&zt[this.inhalt+"__f"]||zt[this.inhalt]))}halten(e){if(this.inhalt!==e&&(this.inhalt=e,this.ding&&this.halter.remove(this.ding),this.ding=null,!(!e||!zt[e]))){if(this.ding=new xe(zt[e],St[e]?kh(this.kos.waffenlack||"lack_keiner"):Bn()),this.ding.castShadow=this.schatten,Mg[this.kos.outfit]){let[t,n,s]=Mg[this.kos.outfit];this.ding.scale.setScalar(t),this.ding.position.set(0,n,s)}this.halter.add(this.ding)}}gleiten(e){!!this.gleiter!==e&&(e?(this.gleiter=new xe(zt[this.kos.gleiter]||zt.gleiter_standard,DM||=Pi({fein:!0,beidseitig:!0})),this.gleiter.castShadow=!0,this.gleiter.position.set(0,1.96,.03),this.gleiter.scale.setScalar(.01),this.wurzel.add(this.gleiter)):(this.wurzel.remove(this.gleiter),this.gleiter=null))}blitzen(e=1,t=1,n=1){this.stoff&&this.stoff.userData.blitz.value.set(e,t,n,.7)}bewegen(e,t){this.t+=e;let n=this.ziel,s=Math.sin(t.gier||0),r=Math.cos(t.gier||0),a=(t.vx||0)*r-(t.vz||0)*s,o=(t.vx||0)*s+(t.vz||0)*r,l=Math.hypot(a,o);this.phase=(this.phase+cg(l)*e)%1,this.hieb+=e,this.rueck=Math.max(0,this.rueck-e*7),this.stauch=Math.max(0,this.stauch-e*3.4);let c;if(t.emote&&tl[t.emote])this.emote!==t.emote&&(this.emote=t.emote,this.emoteT=0),this.emoteT+=e,La(n,this.t,this.gang),tl[t.emote](n,this.emoteT),c=t.emote,this.halten(null);else{if(this.emote=null,t.sitz)La(n,this.t,this.gang),gg(n,t.sitz.art,t.sitz.platz,t.sitz.lenk||0,this.t),c="sitz",this.halten(null);else if(t.modus==="luft")La(n,this.t,this.gang),this.halten(null),t.gleiter?mg(n,this.t,a,o):pg(n,this.t),c=t.gleiter?"gleiter":"sturz";else{let u=t.wasser;if(lg(n,this.phase,a,o,this.t,this.gang,t.duck),c=(t.duck?"duck":"steh")+(t.zielt?"z":""),u)vg(n,this.t,l),c="wasser",this.halten(null);else{t.boden||(dg(n,t.vy||0,this.t),c="luft");let f=t.halt;if(St[f]){this.halten(f);let d=t.zielt||t.schiesst;hg(n,f,d&&!(t.sprint&&!t.schiesst),t.neig||0,this.t,this.rueck,t.laedt?(this.ladeT=((this.ladeT||0)+e/St[f].laden)%1)||.01:this.ladeT=0),c+=f+(d?"a":"")}else Ss[f]?(this.halten(f),t.heilt?fg(n,this.heilT=Math.min(1,(this.heilT||0)+e/Ss[f].zeit)):(this.heilT=0,n[12]=-.2,n[13]=-.05,n[14]=.26,n[34]=0),c+=f):f==="hacke"?(this.halten(this.kos.picke),ug(n,t.neig||0,this.hieb/.56),c+="h"):(this.halten(f||null),f&&(n[12]=-.06,n[13]=0,n[14]=.3,n[15]=.14,n[16]=0,n[17]=.3,n[34]=-.5),c+=f)}}if(this.stauch>0){let u=Math.sin(this.stauch*Math.PI)*.2;n[1]-=u,n[6]+=u*1.2}}if(this.greif>0){this.greif=Math.max(0,this.greif-e*2.8);let u=Math.sin(Math.min(1,this.greif)*Math.PI);n[6]+=u*.5,n[1]-=u*.1,n[15]+=(.12-n[15])*u,n[16]+=(-.42-n[16])*u,n[17]+=(.4-n[17])*u,n[37]*=1-u}t.klettert&&(n[1]=.02,n[6]=.22,n[12]=-.15,n[13]=.62,n[14]=.36,n[15]=.15,n[16]=.62,n[17]=.36,n[24]=-.06,n[26]=.1,n[27]=.34,n[29]=.02,n[31]=.22,n[32]=.1,n[37]=0,c+="k"),t.rutscht&&(n[1]=-.62,n[3]=-.35,n[6]=-.1,n[24]=.12,n[25]=.12,n[26]=.62,n[27]=-.5,n[29]=-.14,n[30]=.12,n[31]=.3,n[32]=.1,c+="r"),c!==this.zustand&&(this.zustand=c,this.von.set(this.p),this.misch=0),this.misch=Math.min(1,this.misch+e*(t.schnellmisch||7.5));let h=this.misch*this.misch*(3-2*this.misch);for(let u=0;u<nl;u++)this.p[u]=this.von[u]+(n[u]-this.von[u])*h;if(this.gleiter&&this.gleiter.scale.setScalar(Math.min(1,this.gleiter.scale.x+e*3.5)),this.stoff){let u=this.stoff.userData.blitz.value;u.w=Math.max(0,u.w-e*4.5)}this.bereit&&this.anwenden(e,l,t)}anwenden(e,t,n){let s=this.p,r=this.k,a=Math.abs(s[39])>1.3?Math.max(0,s[1]):0;if(this.leib.rotation.set(s[39],s[38],0,"YXZ"),s[39]){let u=.95+Math.min(0,s[1]);this.leib.position.set(0,u-u*Math.cos(s[39]),-u*Math.sin(s[39])).applyAxisAngle(ki.set(0,1,0),s[38])}else this.leib.position.set(0,0,0);this.leib.position.y+=a,zh.set(s[0],.96+s[1]-a,s[2]),this.sprung=a,Nr.setFromEuler(il.set(s[3],s[4],s[5])),es.setFromEuler(il.set(s[6],s[7],s[8])),Ch.slerpQuaternions(Nr,es,.45),kd.setFromEuler(il.set(s[9],s[10],s[11])),r.huefte.position.copy(zh),r.huefte.quaternion.copy(Nr),r.bauch.quaternion.copy(Nr).invert().multiply(Ch),r.brust.quaternion.copy(Ch).invert().multiply(es),Dd.slerpQuaternions(es,kd,.5),r.hals.quaternion.copy(es).invert().multiply(Dd),r.kopf.quaternion.copy(Dd).invert().multiply(kd),Ih.set(0,.1,0).applyQuaternion(Nr).add(zh).add(ki.set(0,.16,0).applyQuaternion(Ch)),Lh.set(s[12],s[13],s[14]).applyQuaternion(es).add(Ih),Fd.setFromEuler(il.set(s[34],s[35],s[36])),this.halter.position.copy(Lh),this.halter.quaternion.copy(Fd),this.arm("R",Lh,s,18),kr.set(s[15],s[16],s[17]).applyQuaternion(es).add(Ih);let o=IM[this.inhalt];o&&s[37]>.01&&kr.lerp(ki.set(...o).applyQuaternion(Fd).add(Lh),s[37]),this.arm("L",Bd.copy(kr),s,21),this.bein("L",s,24),this.bein("R",s,29);let l=this.uw,c=Math.min(1.15,t*.13+(n?.modus==="luft"?.9:0)+Math.max(0,-(n?.vy||0))*.05),h=1-Math.exp(-e*7);for(let u=0;u<3;u++){let f=c*[.55,.4,.3][u]+Math.sin(this.t*(2.1+u*.4)+u)*(.02+t*.008)+Math.max(0,s[6])*(u===0?.6:0)+(s[1]<-.2?.16:0);l[u]+=(f-l[u])*h,r["umhang"+(u+1)]&&r["umhang"+(u+1)].rotation.set(l[u],0,0)}}glied(e,t,n,s,r,a,o,l,c,h){ki.copy(n).sub(e);let u=bg[r],f=bg[a],d=Math.min(u+f-.004,Math.max(.12,ki.length()));ki.normalize(),kr.copy(s).addScaledVector(ki,-s.dot(ki)).normalize();let v=(u*u+d*d-f*f)/(2*u*d),x=Math.sqrt(Math.max(0,1-v*v));Od.copy(ki).multiplyScalar(v).addScaledVector(kr,x),Ys.copy(Na(xg,Od,s)).multiply(Ua[r]),Nd.setFromRotationMatrix(Ys),ka.copy(ki).multiplyScalar(d).addScaledVector(Od,-u),kr.copy(ka),Ys.copy(Na(xg,kr,s)).multiply(Ua[a]),Ud.setFromRotationMatrix(Ys),c.quaternion.copy(t).invert().multiply(Nd),h.quaternion.copy(Nd).invert().multiply(Ud)}arm(e,t,n,s){let r=this.k;Ph.copy(Pd["arm"+e]).sub(Pd.brust).applyQuaternion(es).add(Ih),Dh.set(n[s],n[s+1],n[s+2]).applyQuaternion(es).normalize(),this.glied(Ph,es,t,Dh,"oa"+e,"ua"+e,0,0,r["oberarm"+e],r["unterarm"+e])}bein(e,t,n){let s=this.k;Ph.copy(Pd["bein"+e]).setY(-.03).applyQuaternion(Nr).add(zh),Bd.set(t[n],t[n+1]-this.sprung,t[n+2]),Dh.set(Math.sin(t[n+4])+(e==="L"?.1:-.1),0,Math.cos(t[n+4])).applyQuaternion(PM.setFromAxisAngle(ki.set(0,1,0),t[4]*.5)),this.glied(Ph,Nr,Bd,Dh,"os"+e,"us"+e,0,0,s["oberschenkel"+e],s["schienbein"+e]),yg.setFromEuler(il.set(t[n+3],t[n+4]+t[4]*.5,0)),s["fuss"+e].quaternion.copy(Ud).invert().multiply(yg),s["zeh"+e].rotation.set(-Math.max(0,t[n+3])*.55,0,0)}entfernen(){this.weg=!0,this.wurzel.removeFromParent(),this.stoff?.dispose(),this.netze[0]?.skeleton.dispose()}};var Nh=1400,Ba=class{constructor(e){this.szene=e,this.faktor=1;let t=new vr;t.setAttribute("position",new et([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setIndex([0,1,2,0,2,3]),this.ort=new Float32Array(Nh*4),this.farbe=new Float32Array(Nh*4),this.mehr=new Float32Array(Nh*2),t.setAttribute("ort",this.aO=new qn(this.ort,4).setUsage(Oo)),t.setAttribute("fb",this.aF=new qn(this.farbe,4).setUsage(Oo)),t.setAttribute("mehr",this.aM=new qn(this.mehr,2).setUsage(Oo)),this.netz=new xe(t,new ot({transparent:!0,depthWrite:!1,blending:va,blendSrc:hc,blendDst:na,vertexShader:"attribute vec4 ort,fb;attribute vec2 mehr;varying vec2 vU;varying vec4 vF;varying float vA;void main(){vU=position.xy*2.0;vF=fb;vA=mehr.y;float c=cos(mehr.x),s=sin(mehr.x);vec4 p=viewMatrix*vec4(ort.xyz,1.0);p.xy+=mat2(c,-s,s,c)*position.xy*ort.w;gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 vU;varying vec4 vF;varying float vA;void main(){float r=length(vU),a;float art=floor(vA+0.5);
        if(art<0.5)a=smoothstep(1.0,0.35,r);else if(art<1.5){a=smoothstep(1.0,0.0,r);a*=a;}else if(art<2.5)a=step(max(abs(vU.x),abs(vU.y)),0.82);else if(art<3.5)a=smoothstep(1.0,0.86,r)*smoothstep(0.6,0.84,r);else if(art<4.5){float w=atan(vU.y,vU.x);a=smoothstep(0.02,-0.02,r-(0.45+0.4*cos(w*5.0)));}else{float k=(vU.y+0.95)/1.1,o=abs(vU.x-mix(-0.2,0.24,(vU.y+0.12)/1.07))-0.2,u=abs(vU.x-mix(-0.24,0.2,k))-0.26*k;a=max(smoothstep(0.04,-0.04,o)*step(-0.12,vU.y)*step(vU.y,0.95),smoothstep(0.04,-0.04,u)*step(-0.95,vU.y)*step(vU.y,0.15));}
        if(a<0.01)discard;vec3 c=vF.rgb;a*=vF.a;float gl=art>0.5&&art<1.5?0.0:1.0;gl_FragColor=vec4(c*a,a*gl);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})),this.netz.frustumCulled=!1,this.netz.renderOrder=8,e.add(this.netz),this.l=[],this.spuren=[],this.trumm=[];let n=new ai(.5,.5,1,5,1,!0).rotateX(Math.PI/2).translate(0,0,.5);this.spurnetz=new fs(n,new Ot({color:16769696,transparent:!0,opacity:.75,depthWrite:!1,blending:jn}),90),this.spurnetz.count=0,this.spurnetz.frustumCulled=!1,this.trummnetz=new fs(new Ls(1,1,1),new mn({roughness:.85}),220),this.trummnetz.count=0,this.trummnetz.frustumCulled=!1,this.trummnetz.castShadow=!0,this.trummnetz.setColorAt(0,Oa.set("#fff")),this.blitze=[],this.blitznetz=new fs(new ai(.5,.5,1,6,1,!0).rotateX(Math.PI/2).translate(0,0,.5),new Ot({color:new le(1.6,3.1,3.6),transparent:!0,depthWrite:!1,blending:jn}),160),this.blitznetz.count=0,this.blitznetz.frustumCulled=!1,this.blitznetz.renderOrder=9,e.add(this.spurnetz,this.trummnetz,this.blitznetz),this.licht=new gr(16756832,0,16,1.6),e.add(this.licht);let s=new ht,r=new Float32Array(900*6);for(let a=0;a<900;a++){let o=Math.random()*40-20,l=Math.random()*24,c=Math.random()*40-20;r.set([o,l,c,o+.05,l+.75,c],a*6)}s.setAttribute("position",new _t(r,3)),this.regennetz=new dr(s,new Us({color:12900590,transparent:!0,opacity:.34,depthWrite:!1})),this.regennetz.frustumCulled=!1,this.regennetz.visible=!1,e.add(this.regennetz)}teilchen(e,t,n,s,r,a,{farbe:o="#fff",a:l=1,gr:c=.2,gr2:h=c,t:u=.6,schwer:f=0,art:d=0,brems:v=0,dreh:x=0}={}){this.l.length>=Nh||(Oa.set(o),this.l.push({x:e,y:t,z:n,vx:s,vy:r,vz:a,r:Oa.r,g:Oa.g,b:Oa.b,a:l,gr:c,gr2:h,t:u,T:u,schwer:f,art:d,brems:v,w:Math.random()*6.28,dreh:x}))}wolke(e,t,n,s=1,r=.5){t=Math.max(1,Math.round(t*this.faktor));for(let a=0;a<t;a++){let o=Math.random()*6.28,l=Math.random()*2-1,c=Math.sqrt(1-l*l)*s*(.4+Math.random()*.6);this.teilchen(e[0]+Math.cos(o)*c*.06,e[1],e[2]+Math.sin(o)*c*.06,Math.cos(o)*c,l*s*.6+r,Math.sin(o)*c,{...n,farbe:Array.isArray(n.farbe)?n.farbe[a%n.farbe.length]:n.farbe,t:n.t*(.6+Math.random()*.6)})}}spur(e,t,n=.028){this.spuren.length<90&&this.spuren.push({a:new I(...e),b:new I(...t),t:.13,dick:n})}zacken(e,t,n,s,r,a){let o=new I(...e),l=new I(...t),c=[o];for(let h=1;h<=n;h++){let u=new I(...e).lerp(l,h/n),f=h===n?0:s;u.x+=(Math.random()-.5)*f,u.y+=(Math.random()-.5)*f*.5,u.z+=(Math.random()-.5)*f,this.blitze.length<160&&this.blitze.push({a:o,b:u,t:a,T:a,dick:r*(1.25-.5*h/n)}),c.push(o=u)}return c}muendung(e,t=1){this.teilchen(...e,0,0,0,{farbe:"#ffc860",art:1,gr:.55*t,gr2:.2,t:.06,a:1.6}),this.teilchen(...e,0,0,0,{farbe:"#fff2c8",art:4,gr:.42*t,gr2:.5*t,t:.05,a:1.2}),this.licht.position.set(...e),this.licht.color.set(16756832),this.licht.intensity=9*t,this.licht.distance=14}einschlag(e,t){let n={holz:["#b98a55","#8a6238"],stein:["#b9b4aa","#8d8880"],metall:["#ffd27a","#cfd6de"],boden:["#8f7a55","#6f8a48"],leib:["#8fd8ff","#ffffff"]}[t]||["#ccc"];this.wolke(e,5,{farbe:n,gr:.07,gr2:.02,t:.5,schwer:11,art:2},2.6,1.6),this.wolke(e,2,{farbe:n[0],gr:.16,gr2:.5,t:.45,a:.45,brems:3},.7,.4)}bruch(e,t,n=1){let s={holz:["#b5834c","#8f6237","#cfa06a"],stein:["#a9a49a","#8a857c","#c4bfb4"],metall:["#9aa6b2","#6f7c89","#c3ccd6"]}[t],r=Math.round(9*n*Math.max(.4,this.faktor));for(let a=0;a<r&&this.trumm.length<220;a++)this.trumm.push({x:e[0]+(Math.random()-.5)*3*n,y:e[1]+.3+Math.random()*2.4*n,z:e[2]+(Math.random()-.5)*3*n,vx:(Math.random()-.5)*5,vy:1+Math.random()*4,vz:(Math.random()-.5)*5,s:[.08+Math.random()*.4,.06+Math.random()*.1,.1+Math.random()*.3],w:Math.random()*6,d:(Math.random()-.5)*14,t:1.3+Math.random()*.6,boden:e[1],f:s[a%3]});this.wolke([e[0],e[1]+1,e[2]],7,{farbe:s[0],gr:.7,gr2:1.9,t:.8,a:.4,brems:2.5},2.6*n,.5)}knall(e,t){this.wolke(e,24,{farbe:["#ffdf80","#ff9a30","#ff5a1c"],art:1,gr:1.7,gr2:.4,t:.42,a:1.7,brems:4},t*3,1),this.wolke(e,18,{farbe:["#4a4644","#6c6661","#322f2e"],gr:1.1,gr2:3.4,t:1.6,a:.6,brems:2.6},t*1.7,2.2),this.wolke(e,20,{farbe:["#ffd27a","#ff8a30"],art:1,gr:.16,gr2:.05,t:.9,schwer:9,a:2},t*3.4,4),this.teilchen(...e,0,0,0,{farbe:"#ffe0b0",art:3,gr:1,gr2:t*3.4,t:.3,a:.8}),this.licht.position.set(e[0],e[1]+1,e[2]),this.licht.color.set(16748608),this.licht.intensity=70,this.licht.distance=34}landung(e,t){let n={t:.9,brems:2},s=[e[0],e[1]+.15,e[2]];if(t==="land_donner"){for(let r=0;r<6;r++){let a=r*1.2566+.3,o=r?1.9:0,l=e[0]+Math.cos(a)*o,c=e[2]+Math.sin(a)*o,h=this.zacken([e[0]+Math.cos(a)*o*.35,e[1]+(r?6+r*.5:13),e[2]+Math.sin(a)*o*.35],[l,e[1],c],r?12:22,r?.55:.75,r?.022:.06,.34+r*.07);r&&this.zacken(h[7].toArray(),[l+Math.cos(a+.6)*1.3,e[1]+1.2,c+Math.sin(a+.6)*1.3],6,.35,.014,.3+r*.06),this.teilchen(l,e[1]+.2,c,0,0,0,{farbe:"#8ff0ff",art:1,gr:r?.9:2.2,gr2:.3,t:.4,a:r?.9:1.3})}for(let r=0;r<36;r++){let a=r/36*6.283,o=r%4===0;this.teilchen(e[0]+Math.cos(a)*.5,e[1]+.12,e[2]+Math.sin(a)*.5,Math.cos(a)*(o?3.6:5.4),o?4.2:.7,Math.sin(a)*(o?3.6:5.4),{farbe:o?"#ffd65a":"#72ecff",art:o?5:1,gr:o?.46:.24,gr2:o?.3:.06,t:o?1.1:.8,a:o?1:1.8,brems:2.6,schwer:o?7:0})}this.teilchen(s[0],s[1],s[2],0,0,0,{farbe:"#a8f4ff",art:3,gr:.6,gr2:9,t:.55,a:.9}),this.licht.position.set(e[0],e[1]+2.4,e[2]),this.licht.color.set(7531775),this.licht.intensity=90,this.licht.distance=38}else if(t==="land_blitz")this.zacken([e[0],e[1]+11,e[2]],e,18,.7,.05,.38),this.teilchen(e[0],e[1]+.2,e[2],0,0,0,{farbe:"#bfe6ff",art:1,gr:1.7,gr2:.2,t:.35,a:1.2}),this.wolke(s,16,{farbe:["#8fd0ff","#fff"],art:1,gr:.24,gr2:.05,a:2,...n},6,2),this.licht.position.set(e[0],e[1]+2,e[2]),this.licht.color.set(9488639),this.licht.intensity=60,this.licht.distance=30;else if(t==="land_feuer")for(let r=0;r<30;r++){let a=r/30*6.28;this.teilchen(e[0]+Math.cos(a),e[1]+.1,e[2]+Math.sin(a),Math.cos(a)*3.4,1.6,Math.sin(a)*3.4,{farbe:r%2?"#ff7a2a":"#ffc040",art:1,gr:.8,gr2:.15,t:.7,a:1.8,brems:2})}else t==="land_blumen"?this.wolke(s,34,{farbe:["#ff9ac8","#ffd0e4","#ff6aa8","#fff2a8"],art:4,gr:.24,gr2:.2,t:2,schwer:2.4,dreh:3,brems:1},3.6,3.6):t==="land_konfetti"?this.wolke(s,44,{farbe:["#ff4a5a","#ffd84a","#4ab8ff","#6ade6a","#c86aff"],art:2,gr:.12,gr2:.1,t:1.9,schwer:4,dreh:8,brems:1},4,5):t==="land_sterne"?(this.wolke(s,34,{farbe:["#ffe9a0","#fff","#ffd060"],art:4,gr:.3,gr2:.05,t:1.7,schwer:1.4,dreh:4,brems:1},4,3.4),this.teilchen(...s,0,0,0,{farbe:"#ffe9a0",art:1,gr:3,gr2:6,t:.4,a:1})):this.wolke(s,14,{farbe:"#cbb892",gr:.5,gr2:1.5,a:.5,...n},3.4,.5)}verschwinden(e){this.wolke([e[0],e[1]+.9,e[2]],30,{farbe:["#8fe6ff","#d8f6ff","#5ab8ff"],art:1,gr:.4,gr2:.08,t:1.1,a:1.7,brems:1.5,schwer:-2},1.8,1.4),this.teilchen(e[0],e[1]+.9,e[2],0,0,0,{farbe:"#a8ecff",art:3,gr:.4,gr2:3.6,t:.45,a:.9})}bild(e,t,n,s){let r=0;for(let a=this.l.length-1;a>=0;a--){let o=this.l[a];if(o.t-=t,o.t<=0){this.l[a]=this.l[this.l.length-1],this.l.pop();continue}let l=Math.exp(-o.brems*t);o.vx*=l,o.vz*=l,o.vy=o.vy*l-o.schwer*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.w+=o.dreh*t}for(let a of this.l){let o=1-a.t/a.T,l=r*4;this.ort[l]=a.x,this.ort[l+1]=a.y,this.ort[l+2]=a.z,this.ort[l+3]=a.gr+(a.gr2-a.gr)*o,this.farbe[l]=a.r,this.farbe[l+1]=a.g,this.farbe[l+2]=a.b,this.farbe[l+3]=a.a*Math.min(1,(1-o)*2.4),this.mehr[r*2]=a.w,this.mehr[r*2+1]=a.art,r++}if(this.netz.geometry.instanceCount=r,this.netz.visible=r>0,r)for(let a of[this.aO,this.aF,this.aM])a.clearUpdateRanges(),a.addUpdateRange(0,r*a.itemSize),a.needsUpdate=!0;r=0,this.spuren=this.spuren.filter(a=>(a.t-=t)>0);for(let a of this.spuren){let o=a.a.distanceTo(a.b),l=1-a.t/.13,c=Math.min(.92,l),h=Math.min(o*(1-c),14);Hn.position.copy(a.a).lerp(a.b,c),Hn.lookAt(a.b),Hn.scale.set(a.dick,a.dick,Math.max(.1,h)),Hn.updateMatrix(),this.spurnetz.setMatrixAt(r++,Hn.matrix)}this.spurnetz.count=r,r=0,this.blitze=this.blitze.filter(a=>(a.t-=t)>0);for(let a of this.blitze){let o=a.dick*Math.min(1,a.t/a.T*1.8)*(.65+Math.random()*.5);Hn.position.copy(a.a),Hn.lookAt(a.b),Hn.scale.set(o,o,a.a.distanceTo(a.b)*1.03),Hn.updateMatrix(),this.blitznetz.setMatrixAt(r++,Hn.matrix)}this.blitznetz.count=r,r&&(this.blitznetz.instanceMatrix.needsUpdate=!0),r&&(this.spurnetz.instanceMatrix.needsUpdate=!0),r=0,this.trumm=this.trumm.filter(a=>(a.t-=t)>0);for(let a of this.trumm){a.vy-=15*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.w+=a.d*t,a.y<a.boden+.05&&(a.y=a.boden+.05,a.vy*=-.3,a.vx*=.6,a.vz*=.6,a.d*=.5);let o=Math.min(1,a.t*2.5);Hn.position.set(a.x,a.y,a.z),Hn.rotation.set(a.w,a.w*.7,0),Hn.scale.set(a.s[0]*o,a.s[1]*o,a.s[2]*o),Hn.updateMatrix(),this.trummnetz.setMatrixAt(r,Hn.matrix),this.trummnetz.setColorAt(r++,Oa.set(a.f))}this.trummnetz.count=r,r&&(this.trummnetz.instanceMatrix.needsUpdate=!0,this.trummnetz.instanceColor.needsUpdate=!0),this.licht.intensity*=Math.exp(-t*14),this.regennetz.visible=n&&this.faktor>.3,this.regennetz.visible&&(this.regenT=((this.regenT||0)+t*17)%12,this.regennetz.position.set(s.x,s.y-6+6-this.regenT,s.z))}},Hn=new Dt,Oa=new le;var Ge=null,Ur,Bh,Es,Gd,rl={gesamt:.7,effekte:1,musik:.5},ts={x:0,y:0,z:0,gier:0};function Eg(){if(Ge){Ge.state==="suspended"&&Ge.resume();return}try{Ge=new AudioContext}catch{return}let i=Ge.createDynamicsCompressor();i.threshold.value=-14,i.connect(Ge.destination),Ur=Ge.createGain(),Ur.connect(i),Es=Ge.createGain(),Es.connect(i);let e=Ge.createBuffer(1,Ge.sampleRate*2,Ge.sampleRate),t=e.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;Gd=e;let n=Ge.createBuffer(2,Ge.sampleRate*1.1,Ge.sampleRate);for(let r=0;r<2;r++){let a=n.getChannelData(r);for(let o=0;o<a.length;o++)a[o]=(Math.random()*2-1)*Math.pow(1-o/a.length,3.2)}Bh=Ge.createConvolver(),Bh.buffer=n;let s=Ge.createGain();s.gain.value=.22,Bh.connect(s).connect(Ur),al({})}function al(i){Object.assign(rl,i),Ge&&(Ur.gain.value=rl.gesamt*rl.effekte,Es.gain.value=rl.gesamt*rl.musik*.5)}function Tg(i,e){ts.x=i.x,ts.y=i.y,ts.z=i.z,ts.gier=e}function kM(i,e=90){let t=Ge.createGain();if(!i)return t.connect(Ur),[t,1,0];let n=i.x-ts.x,s=i.z-ts.z,r=Math.hypot(n,(i.y??ts.y)-ts.y,s);if(r>e)return null;let a=Ge.createStereoPanner(),o=Math.sin(ts.gier),l=Math.cos(ts.gier);return a.pan.value=r<.5?0:Math.max(-.85,Math.min(.85,-(n*l-s*o)/r*.85)),t.connect(a),a.connect(Ur),r>14&&a.connect(Bh),[t,Math.pow(1-r/e,2.1),r]}function Xt(i,{t:e=0,dauer:t=.1,art:n="lowpass",von:s=2e3,bis:r=s,q:a=.7,laut:o=.5,an:l=.002}){let c=Ge.createBufferSource(),h=Ge.createBiquadFilter(),u=Ge.createGain(),f=Ge.currentTime+e;c.buffer=Gd,h.type=n,h.Q.value=a,h.frequency.setValueAtTime(s,f),h.frequency.exponentialRampToValueAtTime(Math.max(30,r),f+t),u.gain.setValueAtTime(1e-4,f),u.gain.linearRampToValueAtTime(o,f+l),u.gain.exponentialRampToValueAtTime(1e-4,f+t),c.connect(h).connect(u).connect(i),c.start(f,Math.random()),c.stop(f+t+.02)}function mt(i,{t:e=0,dauer:t=.2,art:n="sine",von:s=440,bis:r=s,laut:a=.3,an:o=.004}){let l=Ge.createOscillator(),c=Ge.createGain(),h=Ge.currentTime+e;l.type=n,l.frequency.setValueAtTime(s,h),l.frequency.exponentialRampToValueAtTime(Math.max(20,r),h+t),c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(a,h+o),c.gain.exponentialRampToValueAtTime(1e-4,h+t),l.connect(c).connect(i),l.start(h),l.stop(h+t+.02)}var Sg={pistole:[.13,3800,190,.6],mp:[.09,4600,230,.45],sturmgewehr:[.17,3300,150,.7],schrotflinte:[.34,2300,95,1],scharfschuetze:[.6,3e3,80,1.1],raketenwerfer:[.5,1500,90,.8]},wg={schuss(i,e){let[t,n,s,r]=Sg[e]||Sg.pistole;Xt(i,{dauer:t,von:n,bis:260,laut:r}),Xt(i,{dauer:.03,art:"highpass",von:3e3,laut:r*.6}),mt(i,{dauer:t*.8,von:s,bis:40,laut:r*.8}),e==="schrotflinte"&&(Xt(i,{t:.42,dauer:.05,art:"bandpass",von:1800,laut:.25}),Xt(i,{t:.54,dauer:.05,art:"bandpass",von:1300,laut:.25}))},knall(i){Xt(i,{dauer:1.3,von:1400,bis:60,laut:1.3}),mt(i,{dauer:.7,von:110,bis:26,laut:1.1})},schritt(i,e){e==="hart"?Xt(i,{dauer:.05,art:"bandpass",von:900,bis:400,laut:.22}):e==="holz"?(mt(i,{dauer:.07,von:170,bis:90,laut:.16}),Xt(i,{dauer:.04,art:"bandpass",von:700,laut:.14})):e==="wasser"?Xt(i,{dauer:.22,art:"bandpass",von:700,bis:1700,laut:.25}):Xt(i,{dauer:.09,art:"bandpass",von:420,bis:800,q:.5,laut:.18})},hieb(i,e){e==="metall"?(mt(i,{dauer:.35,art:"triangle",von:920,bis:870,laut:.22}),mt(i,{dauer:.22,von:2360,laut:.1})):e==="stein"?(Xt(i,{dauer:.09,art:"bandpass",von:2400,bis:1100,laut:.55}),mt(i,{dauer:.06,art:"square",von:420,bis:200,laut:.07})):(mt(i,{dauer:.12,von:230,bis:95,laut:.45}),Xt(i,{dauer:.07,art:"bandpass",von:1e3,laut:.35}))},schwung(i){Xt(i,{dauer:.2,art:"bandpass",von:500,bis:1900,q:1.2,laut:.16,an:.07})},bruch(i,e){for(let t=0;t<5;t++)Xt(i,{t:t*.035+Math.random()*.03,dauer:.11,art:"bandpass",von:e==="metall"?2600:e==="stein"?900:1300,bis:300,laut:.4})},bau(i,e){mt(i,{dauer:.09,art:"triangle",von:e==="metall"?620:e==="stein"?260:330,bis:160,laut:.35}),Xt(i,{dauer:.06,art:"bandpass",von:e==="metall"?3e3:1200,laut:.3}),mt(i,{t:.06,dauer:.08,von:520,bis:700,laut:.1})},truhe(i){[523,659,784,1047,1319].forEach((e,t)=>mt(i,{t:t*.07,dauer:.55,art:"triangle",von:e,laut:.16})),Xt(i,{dauer:.25,art:"bandpass",von:500,bis:300,laut:.4})},nehmen(i){mt(i,{dauer:.09,art:"triangle",von:640,bis:900,laut:.2}),mt(i,{t:.05,dauer:.1,art:"triangle",von:960,laut:.14})},traf(i,e){mt(i,{dauer:.07,art:"square",von:e?1900:1200,bis:e?2300:1e3,laut:.1}),e&&mt(i,{t:.05,dauer:.12,von:2600,laut:.12})},aus(i){[784,1047,1568].forEach((e,t)=>mt(i,{t:t*.08,dauer:.35,art:"triangle",von:e,laut:.24}))},autsch(i){Xt(i,{dauer:.12,von:700,bis:150,laut:.6}),mt(i,{dauer:.15,von:150,bis:60,laut:.5})},laden(i){[0,.14,.4].forEach((e,t)=>Xt(i,{t:e,dauer:.045,art:"bandpass",von:[1700,1200,2300][t],q:2,laut:.4}))},heilen(i){[392,523,659].forEach((e,t)=>mt(i,{t:t*.09,dauer:.4,von:e,laut:.18}))},klick(i){mt(i,{dauer:.045,art:"triangle",von:760,bis:900,laut:.12})},kauf(i){[523,784,1047,1319,1568].forEach((e,t)=>{mt(i,{t:t*.06,dauer:.6,art:"triangle",von:e,laut:.17}),mt(i,{t:t*.06,dauer:.5,von:e*2,laut:.05})})},nein(i){mt(i,{dauer:.14,art:"square",von:190,bis:150,laut:.09})},warnung(i){for(let e=0;e<3;e++)mt(i,{t:e*.42,dauer:.36,art:"sawtooth",von:300,bis:480,laut:.12,an:.08});Xt(i,{dauer:2.2,von:200,bis:700,laut:.3,an:.8})},sieg(i){[[523,0],[523,.14],[523,.28],[698,.42],[659,.8],[698,.96],[784,1.12],[1047,1.4]].forEach(([e,t])=>{for(let n of[1,1.26,1.5])mt(i,{t,dauer:.55,art:"triangle",von:e*n,laut:.12})})},ende(i){[392,349,311,262].forEach((e,t)=>mt(i,{t:t*.22,dauer:.6,art:"triangle",von:e,laut:.2}))},landung(i){Xt(i,{dauer:.35,von:600,bis:90,laut:.7}),mt(i,{dauer:.2,von:120,bis:45,laut:.6})},gleiter(i){Xt(i,{dauer:.4,art:"bandpass",von:400,bis:1200,laut:.4,an:.05})},donner(i){Xt(i,{dauer:2.6,von:320,bis:45,laut:.7,an:.05})},punkte(i){mt(i,{dauer:.12,art:"triangle",von:988,laut:.14}),mt(i,{t:.08,dauer:.28,art:"triangle",von:1319,laut:.14})}};function We(i,e=null,t=90,n){if(!Ge||Ge.state!=="running")return;let s=kM(e,t);s&&(s[0].gain.value=s[1],s[2]>60?setTimeout(()=>wg[i](s[0],n),s[2]*2.2):wg[i](s[0],n))}var Vd={};function Fr(i,e,t=1){if(!Ge||Ge.state!=="running")return;let n=Vd[i];if(!n){if(e<.004)return;let s=Ge.createGain(),r=Ge.createBiquadFilter();s.gain.value=0,r.connect(s).connect(Ur);let a;if(i==="motor"){a=Ge.createOscillator(),a.type="sawtooth",r.type="lowpass",r.frequency.value=420;let o=Ge.createOscillator();o.type="square";let l=Ge.createGain();l.gain.value=.5,o.connect(l).connect(r),o.start(),n={zweit:o}}else if(i==="summen"){a=Ge.createOscillator(),a.type="sine",r.type="lowpass",r.frequency.value=900;let o=Ge.createOscillator(),l=Ge.createGain();o.frequency.value=5.2,l.gain.value=9,o.connect(l).connect(a.frequency),o.start();let c=Ge.createOscillator();c.frequency.value=495;let h=Ge.createGain();h.gain.value=.4,c.connect(h).connect(r),c.start()}else a=Ge.createBufferSource(),a.buffer=Gd,a.loop=!0,r.type=i==="regen"?"highpass":"bandpass",r.frequency.value={wind:420,sturm:190,regen:2600}[i],r.Q.value=.6;a.connect(r),a.start(),n=Vd[i]={...n,q:a,g:s,f:r}}n.g.gain.setTargetAtTime(e,Ge.currentTime,.12),n.q.frequency&&n.q.frequency.setTargetAtTime((i==="motor"?46:330)*t,Ge.currentTime,.07),n.zweit&&n.zweit.frequency.setTargetAtTime(23*t,Ge.currentTime,.07)}function Ag(){for(let i of Object.keys(Vd))Fr(i,0)}var Uh=null,Fh=0,NM=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],Oh=i=>440*Math.pow(2,(i-69)/12);function Hh(i){if(!i){clearInterval(Uh),Uh=null;return}Uh||(Uh=setInterval(()=>{if(!Ge||Ge.state!=="running"||document.hidden)return;let e=NM[Math.floor(Fh/16)%4],t=Fh%16;if(t===0)for(let n of e)mt(Es,{dauer:3.6,art:"triangle",von:Oh(n),laut:.09,an:.5});(t%8===0||t===11)&&mt(Es,{dauer:.5,art:"sine",von:Oh(e[0]-12),bis:Oh(e[0]-12),laut:.4}),[0,3,6,8,11,14].includes(t)&&mt(Es,{dauer:.5,art:"triangle",von:Oh(e[Fh*7%4]+12+(t===14?12:0)),laut:.13}),t%8===4&&Xt(Es,{dauer:.16,art:"bandpass",von:1700,laut:.22}),t%4===0&&mt(Es,{dauer:.16,von:130,bis:42,laut:.55}),t%2===0&&Xt(Es,{dauer:.04,art:"highpass",von:7e3,laut:.1}),Fh++},145))}var ol=[["Bewegung",[["vor","Vorw\xE4rts bewegen",["KeyW","ArrowUp"]],["links","Nach links bewegen",["KeyA","ArrowLeft"]],["zurueck","R\xFCckw\xE4rts bewegen",["KeyS","ArrowDown"]],["rechts","Nach rechts bewegen",["KeyD","ArrowRight"]],["ducken","Ducken, im Sprint rutschen",["ControlLeft","KeyC"]],["sprint","Sprinten",["ShiftLeft"]],["autolauf","Automatisch rennen",["Equal","NumLock"]],["sprung","Springen, Gleiter",["Space"]]]],["Kampf",[["feuer","Schie\xDFen",["Maus0"]],["zielen","Zielen",["Maus2"]],["nachladen","Nachladen",["KeyR"]],["nutzen","Aufheben und benutzen",["KeyE"]],["hacke","Spitzhacke",["KeyF"]],["slot1","Waffenslot 1",["Digit1"]],["slot2","Waffenslot 2",["Digit2"]],["slot3","Waffenslot 3",["Digit3"]],["slot4","Waffenslot 4",["Digit4"]],["slot5","Waffenslot 5",["Digit5"]],["fernrohr","Zielfernrohr umschalten",["CapsLock"]]]],["Bauen",[["modus","Baumodus wechseln",["KeyQ"]],["wand","Wand",["Maus4","KeyZ"]],["boden","Boden",["KeyT","KeyX"]],["rampe","Treppen",["CapsLock"]],["dach","Dach",["KeyV"]],["setzen","Geb\xE4ude platzieren",["Maus0"]],["reparieren","Reparieren",["KeyH"]],["drehen","Geb\xE4ude drehen",["KeyR"]],["material","Baumaterial \xE4ndern",["Maus2"]],["bearbeiten","Geb\xE4ude bearbeiten",["Maus3","KeyG"]],["bestaetigen","\xC4nderung best\xE4tigen",["KeyG"]],["zurueckbau","\xC4nderung zur\xFCcksetzen",["Maus2"]]]],["Sonstiges",[["emote","Emotes",["KeyB"]],["karte","Karte",["KeyM"]],["inventar","Inventar",["Tab","KeyI"]],["ablegen","Im Inventar fallen lassen",["KeyX"]]]]],Cg=Object.fromEntries(ol.flatMap(([,i])=>i.map(([e,t,n])=>[e,{name:t,std:n}]))),ns=i=>Xe().tasten?.[i]||Cg[i].std,Vh=(i,e)=>ns(i).includes(e),zg=()=>new Set(Object.keys(Cg).flatMap(ns));function Ig(i,e,t){let n=[...ns(i)];if(t){let s=n.indexOf(t);s>=0&&n.splice(s,1),n.splice(e,e<n.length?1:0,t)}else n.splice(e,1);Hs({tasten:{...Xe().tasten,[i]:n.slice(0,2)}})}var Pg=()=>Hs({tasten:{}}),Dg=null;navigator.keyboard?.getLayoutMap?.().then(i=>{Dg=i}).catch(()=>{});var Rg={Space:"Leer",ShiftLeft:"Shift",ShiftRight:"Shift R",ControlLeft:"Strg",ControlRight:"Strg R",AltLeft:"Alt",AltRight:"Alt Gr",CapsLock:"Caps",Tab:"Tab",NumLock:"Num",Enter:"Enter",Backspace:"R\xFCck",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Equal:"=",Maus0:"LMB",Maus1:"Rad",Maus2:"RMB",Maus3:"M4",Maus4:"M5"};function ll(i){if(!i)return"";if(Rg[i])return Rg[i];let e=Dg?.get(i);return e?e.toUpperCase():i.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num ")}var fn=i=>ll(ns(i)[0]);var Wd=new ai(1,1,1,24,1,!0).translate(0,.5,0),UM=new Yn(2,2).rotateX(-Math.PI/2),$d=i=>new ot({transparent:!0,depthWrite:!1,side:Bt,blending:jn,uniforms:{f:{value:new le(i)},z:tn.uZeit,k:{value:1}},vertexShader:"varying vec2 u;varying float r;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);r=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying float r;uniform vec3 f;uniform float z,k;void main(){float h=clamp(1.0-u.y,0.0,1.0);float s=0.75+0.25*sin(u.y*42.0-z*5.0+sin(u.x*25.13)*1.5);float a=pow(clamp(r,0.0,1.0),1.7)*h*h*s;gl_FragColor=vec4(f*a*k,a);}"}),FM=i=>new ot({transparent:!0,depthWrite:!1,blending:jn,uniforms:{f:{value:new le(i)},z:tn.uZeit,k:{value:1},voll:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.0-1.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"varying vec2 u;uniform vec3 f;uniform float z,k,voll;void main(){float r=length(u),w=atan(u.y,u.x);float a=smoothstep(0.03,0.0,abs(r-0.94))+smoothstep(0.015,0.0,abs(r-0.8))*0.6;a+=smoothstep(0.05,0.0,abs(r-0.87))*step(0.55,fract(w*1.9099+z*0.15));a+=step(r,0.8)*step((w+3.14159)/6.28318,voll)*0.35;a+=smoothstep(1.0,0.2,r)*0.10*step(r,0.94);gl_FragColor=vec4(f*a*k,a);}"}),Gh=class{constructor(e,t){this.szene=e,this.splitter=new Map,this.gold=$d("#ffb52e"),this.blau=$d("#59c8ff"),this.stoff=Bn(),this.krone=new pt,this.kopf=new xe(zt.krone_gross,this.stoff),this.kopf.castShadow=!0,this.saeule=new xe(Wd,this.gold),this.saeule.scale.set(1.1,120,1.1),this.krone.add(this.kopf,this.saeule),this.krone.visible=!1,this.kreis=new xe(UM,FM("#ffc24a")),this.kreis.scale.setScalar(7),this.kreis.position.set(0,t+.09,0),this.licht=new xe(Wd,$d("#ffc24a")),this.licht.scale.set(3.4,150,3.4),this.licht.position.set(0,t,0),e.add(this.krone,this.kreis,this.licht)}bild(e,t,n,s,r,a,o){if(!e)return;let l=new Set;for(let[f,d,v,x]of e.s){l.add(f);let m=this.splitter.get(f);if(!m){m=new pt;let b=new xe(zt.kronensplitter,this.stoff),g=new xe(Wd,this.blau);b.castShadow=!0,g.scale.set(.55,90,.55),m.add(b,g),m.position.set(d,v,x),this.szene.add(m),this.splitter.set(f,m)}let p=m.children[0],y=Math.hypot(d-a.x,x-a.z);p.visible=y<160,p.position.y=.75+Math.sin(s*2+f)*.1,p.rotation.set(.25,s*1.3+f,0),m.children[1].scale.x=m.children[1].scale.z=.4+Math.min(2.2,y*.008),y<45&&Math.random()<r*7&&o.teilchen(d+Math.random()-.5,v+.4+Math.random(),x+Math.random()-.5,0,.9,0,{farbe:Math.random()<.5?"#8fe0ff":"#ffd878",art:1,gr:.12,gr2:.02,t:1.1,a:1.8})}for(let[f,d]of this.splitter)l.has(f)||(this.szene.remove(d),this.splitter.delete(f));let c=e.k,h=!c&&e.n>=3;if(this.kreis.visible=!c,this.licht.visible=h,this.kreis.material.uniforms.k.value=h?1.3:.35,this.kreis.material.uniforms.voll.value=e.f,this.krone.visible=!!c,!c)return;let u=c[0]&&t.get(c[0]);u?this.krone.position.set(u.x,u.y,u.z):this.krone.position.lerp(OM.set(c[1],c[2],c[3]),c[0]?1-Math.exp(-r*6):1),this.kopf.position.y=c[0]?2.02+Math.sin(s*2.2)*.04:.55+Math.sin(s*2)*.12,this.kopf.rotation.y=s*1.1,this.kopf.scale.setScalar(c[0]===n?.5:c[0]?.72:1.5),this.saeule.visible=c[0]!==n,this.gold.uniforms.k.value=c[0]?.8:1.3,Math.random()<r*14&&o.teilchen(this.krone.position.x+(Math.random()-.5)*.6,this.krone.position.y+this.kopf.position.y+.2,this.krone.position.z+(Math.random()-.5)*.6,0,.5,0,{farbe:"#ffd878",art:1,gr:.1,gr2:.02,t:.9,a:1.8})}},OM=new I;var Wh=.5555*Math.PI/180,Ha=i=>St[i]?.name||Ss[i]?.name||(i.startsWith("mun_")?Ko[i.slice(4)][0]:i.startsWith("mat_")?Hm[i.slice(4)]:i);var Xd=(i,e,t)=>{let n=e-i;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return i+n*t},qd=new Map,BM=i=>{if(!qd.has(i)){let e=Pi({fein:!0});e.color.set(i),qd.set(i,e)}return qd.get(i)},$h=new Map;function HM(i){return $h.has(i)||$h.set(i,Km(i).then(e=>({raeder:e.raeder,stoff:e.bild?Pi({fein:!0,bild:e.bild}):Bn()})).catch(e=>{throw $h.delete(i),e})),$h.get(i)}function tp(i,e=!1){let t=tt[i]||tt.auto_gelaende,n=t.wagen,s=new pt,r=e?"__f":"",a=(o,l)=>{let c=new xe(Dr[o+r]||Dr[o],l);return c.castShadow=c.receiveShadow=!0,c.userData.n=o,c};return s.userData.art=n,t.form?(s.userData.raeder=[],s.userData.radius=.4,HM(t.form).then(o=>{s.add(a(t.form,o.stoff));for(let[l,c]of o.raeder){let h=new pt;h.position.copy(c),h.rotation.order="YXZ",h.add(a(l,o.stoff)),s.add(h),s.userData.raeder.push(h)}s.userData.radius=o.raeder[0]?.[1].y||.4,s.userData.neu=!0}).catch(()=>{}),s):(s.add(a(n+"_lack",BM(t.lack)),a(n+"_teile",Bn())),s.userData.raeder=(Ah[n]?.raeder||[]).map(o=>{let l=new pt,c=a(n+"_rad",Bn());return l.position.set(...o),l.rotation.order="YXZ",o[0]<0&&(c.rotation.y=Math.PI),l.add(c),s.add(l),l}),s.userData.radius=Ah[n]?.raeder[0]?.[1]||.4,s)}var Xh=null;function VM(){if(Xh)return Xh;let i=document.createElement("canvas");i.width=32,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,128,0,0);t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(.35,"rgba(255,255,255,.28)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,128),e.globalCompositeOperation="destination-in";let n=e.createLinearGradient(0,0,32,0);return n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(.5,"#000"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,32,128),Xh=new pa(i),Xh}var GM=new Yn(1.5,1.5).rotateX(-Math.PI/2),Yd=null,Kd=new Map;function WM(i){if(!Yd){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,4,64,64,63);n.addColorStop(0,"rgba(255,255,255,.7)"),n.addColorStop(.55,"rgba(255,255,255,.28)"),n.addColorStop(.8,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),Yd=new pa(e)}return Kd.has(i)||Kd.set(i,new Ot({map:Yd,color:i,transparent:!0,depthWrite:!1,blending:jn,opacity:.8})),Kd.get(i)}var Zd=new Map,jd=i=>(Zd.has(i)||Zd.set(i,new Ot({map:VM(),color:i,transparent:!0,depthWrite:!1,blending:jn,side:Bt,opacity:.75})),Zd.get(i)),Jd=(()=>{let i=new Yn(.55,1.3).translate(0,.65,0),e=i.clone().rotateY(Math.PI/2),t=new ht;for(let n of["position","normal","uv"])t.setAttribute(n,new et([...i.attributes[n].array,...e.attributes[n].array],i.attributes[n].itemSize));return t.setIndex([...i.index.array,...[...i.index.array].map(n=>n+4)]),t})(),qh=class{constructor(e,t,n){Object.assign(this,{buehne:e,netz:t,hud:n}),this.laeuft=!1,this.kamera=new Ft(68,1,.08,1700),this.tasten=new Set;for(let[s,r]of Object.entries({b:"bild",schuss:"schuss",weg:"weg",teil:"teil",aendern:"aendern",aus:"aus",knall:"knall",hieb:"hieb",truhe:"truhe",kapsel:"kapsel",landung:"landung",traf:"traf",getroffen:"getroffen",ernte:"ernte",punkte:"punkte",nahm:"nahm",sturm:"sturmMeldung",sturmzieht:"sturmZieht",sieg:"sieg",ergebnis:"ergebnis",start:"startMeldung",splitter:"splitter",krone:"krone",wieder:"wieder",zurueck:"zurueck",teilhp:"teilhp",aufgaben:"aufgaben",spielpass:"spielpass",griff:"griff",duell:"duell",duellpunkt:"duellpunkt"}))t.auf(s,a=>this.laeuft&&this["m_"+r]?.(a));this.eingabenHoeren()}starten(e){this.beenden();let t=Xe();this.m=e,this.szene=new Ci,this.himmel=new Ia(this.szene,this.buehne.r),this.wetter=Object.keys(Sh)[[0,0,1,2,0,3,1][e.saat%7]],this.himmel.setze(this.wetter),this.welt=Em(e.saat,e.modus==="duell"?"arena":"insel"),this.raum=new Ws(this.welt.g);let n=1,s=new Set(e.weg);this.welt.teile=this.welt.teile.filter(r=>(r.id=n++,!s.has(r.id)));for(let r of this.welt.teile)this.raum.hinein(r);this.insel=new Rh(this.szene,this.welt,this.himmel),this.effekte=new Ba(this.szene),this.plan=new Map;for(let r of e.teile)this.teilDazu(r);this.leute=new Map,this.briefe=new Map,this.wagen=new Map,this.raum.wagen=this.wagen,this.beute=new Map,this.raketen=new Map,this.truhen=new Map;for(let[r,a,o,l,c,h,u]of e.truhen)this.truheDazu(r,a,o,l,c,h,u);this.kapseln=new Map(e.kapseln.map(([r,a,o,l,c])=>[r,{id:r,x:a,y:o,z:l,voll:c}])),this.kapselnetz(),this.k=yh(),this.alt={x:0,y:0,z:0},this.fehler=new I,this.offen=[],this.seq=0,this.stau=[],this.rest=0,this.gier=0,this.neig=0,this.tritt=0,this.ich=null,this.zeit=0,this.serverzeit=null,this.phase="lobby",this.sturm=null,this.bau=null,this.baustoff="holz",this.baudreh=0,this.zoom=0,this.kamweit=2.15,this.lauf=!1,this.tot=!1,this.umbau=null,this.flieger=[],this.n=0,this.sieger=null,this.zielId=null,this.jagd=null,this.kronenbild=e.modus.startsWith("krone")?new Gh(this.szene,this.welt.g.hoehe(0,0)):null,this.schiff=new xe(zt.ast_luftschiff,Bn()),this.schiff.visible=!1,this.szene.add(this.schiff),this.geist=new xe(Fn.s_wand_holz,new Ot({color:4897023,transparent:!0,opacity:.42,depthWrite:!1})),this.geist.visible=!1,this.geist.renderOrder=5,this.szene.add(this.geist),this.regeln(),this.laeuft=!0,this.kamera.position.set(60,90,160),this.hud.start(this,e)}regeln(){let e=Xe();this.szene&&(this.himmel.schatten(e.schatten),this.insel.sicht=e.sicht,this.insel.nah=e.detail,this.insel.gras(e.gras),this.effekte.faktor=e.partikel,this.szene.fog.density=Math.max(this.himmel.w.nebel,.55/e.sicht))}beenden(){if(this.laeuft=!1,Ag(),!!this.szene){for(let e of this.leute.values())e.figur?.entfernen();this.insel.entfernen(),this.himmel.entfernen(),this.szene=null,this.hud.ende(),document.pointerLockElement&&document.exitPointerLock()}}truheDazu(e,t,n,s,r,a,o){let l=new pt,c=a?"edeltruhe":"truhe",h=new xe(zt[c],Bn()),u=new xe(zt[c+"_deckel"],Bn()),f=zt[c+"_deckel"].boundingBox||(zt[c+"_deckel"].computeBoundingBox(),zt[c+"_deckel"].boundingBox);u.position.set(0,.42,-.3),h.castShadow=u.castShadow=!0;let d=new xe(Jd,jd(a?"#c070ff":"#ffcf5a"));d.scale.set(1.7,.9,1.7),d.position.y=.35,d.visible=!o,o&&(u.rotation.x=-1.7),l.add(h,u,d),l.position.set(t,n,s),this.szene.add(l),this.truhen.set(e,{id:e,x:t,y:n,z:s,edel:a,auf:!!o,g:l,deckel:u,schein:d,w:o?-1.7:0})}kapselnetz(){for(let e of this.kapseln.values()){let t=new xe(Jd,jd("#59e0ff"));t.scale.set(4,2.6,4),t.position.set(e.x,e.y+.1,e.z),t.visible=!!e.voll,e.schein=t,this.szene.add(t)}}teilDazu([e,t,n,s,r,a,o=0,l=null]){let c={id:e,t,x:n,y:s,z:r,d:a,v:o,wer:l,form:Lt[t].bau};return this.raum.hinein(c),this.insel.hinein(c),c.form&&this.plan.set(Yo(c.form,c),c),c}teilFort(e){let t=this.raum.hinaus(e);return this.insel.hinaus(e),t?.form&&this.plan.delete(Yo(t.form,t)),t}m_teil(e){let t=this.teilDazu(e.t),n=Lt[t.t].stoff,s=this.k;if(e.wer===this.m.id&&this.ich&&!this.ich.sitz&&s.modus==="fuss"){let r=[s.x,s.y,s.z];Bm(s,t,this.raum,e.h)&&this.nachgleiten(r)}We("bau",{x:t.x,y:t.y+1,z:t.z},60,n),this.effekte.wolke([t.x,t.y+.3,t.z],6,{farbe:{holz:"#e0b070",stein:"#c8c4bc",metall:"#bcd0e0"}[n],gr:.4,gr2:1.1,t:.5,a:.4,brems:3},3,.6)}m_aendern(e){this.teilFort(e.t[0]),this.teilDazu(e.t),We("bau",{x:e.t[2],y:e.t[3],z:e.t[4]},40,"holz")}m_weg(e){let t=Lt[e.t];this.teilFort(e.id),Math.hypot(e.p[0]-this.kamera.position.x,e.p[2]-this.kamera.position.z)<130&&!t.zier&&(this.effekte.bruch(e.p,t.stoff,t.hp<130?.45:1),We("bruch",{x:e.p[0],y:e.p[1],z:e.p[2]},90,t.stoff)),this.zielId===e.id&&this.hud.teil(null)}m_teilhp(e){if(this.zielId===e.id){let n=this.raum.teile.get(e.id)?.t;n&&(n.hp=e.hp)}let t=this.raum.teile.get(e.id)?.t;t&&(t.hp=e.hp,this.zuletztTeil={id:e.id,zeit:this.zeit})}m_schuss(e){let t=this.leute.get(e.id),n=e.id===this.m.id,s=t?.figur?.halter?t.figur.halter.localToWorld(Vn.set(0,.03,e.w==="pistole"?.2:.55)).toArray():e.l[0]?.slice(0,3);if(s&&(t?.figur&&(t.figur.rueck=1),We("schuss",n?null:{x:s[0],y:s[1],z:s[2]},300,e.w),Math.hypot(s[0]-this.kamera.position.x,s[2]-this.kamera.position.z)<160&&this.effekte.muendung(s,e.w==="schrotflinte"||e.w==="scharfschuetze"?1.6:1),e.l.forEach((r,a)=>{(a%2===0||e.l.length===1)&&this.effekte.spur(s,r,e.w==="scharfschuetze"?.06:.026),r[3]===2?this.effekte.einschlag(r,"leib"):(r[3]===1||this.raum.g.hoehe(r[0],r[2])>r[1]-.3)&&this.effekte.einschlag(r,r[3]?"stein":"boden")}),n)){let r=St[e.w];this.tritt+=r.rueck*.75,this.gier+=(Math.random()-.5)*r.rueck*.35,this.hud.schuss(),this.wackeln=Math.max(this.wackeln||0,r.rueck*5)}}m_hieb(e){this.effekte.einschlag(e.p,e.s),We("hieb",{x:e.p[0],y:e.p[1],z:e.p[2]},45,e.s)}m_knall(e){this.effekte.knall(e.p,e.r),We("knall",{x:e.p[0],y:e.p[1],z:e.p[2]},320);let t=this.kamera.position.distanceTo(Vn.set(...e.p));this.wackeln=Math.max(this.wackeln||0,1.6*Math.max(0,1-t/50))}m_truhe(e){let t=this.truhen.get(e.id);t&&(t.auf=!0,t.schein.visible=!1,We("truhe",t,50),this.effekte.wolke([t.x,t.y+.6,t.z],22,{farbe:t.edel?["#d8a0ff","#fff"]:["#ffe08a","#fff4c8"],art:1,gr:.22,gr2:.04,t:1.1,a:1.8,schwer:1.5,brems:1.5},2.4,2.6))}m_kapsel(e){let t=this.kapseln.get(e.id);t&&(t.voll=0,t.schein.visible=!1,this.effekte.wolke(e.p,30,{farbe:["#59e0ff","#fff"],art:1,gr:.5,gr2:.1,t:.9,a:1.6,brems:2},5,2),We("truhe",t,60))}m_landung(e){let t=this.leute.get(e.id);t&&(this.effekte.landung([t.x,t.y,t.z],e.art),We("landung",e.id===this.m.id?null:t,60),t.figur&&(t.figur.stauch=1))}m_traf(e){this.hud.treffer(e,this.kamera),We("traf",null,90,e.kopf),this.leute.get(e.id)?.figur?.blitzen(e.schild?.5:1,e.schild?.85:1,1),e.tot&&We("aus")}m_getroffen(e){e.art!=="sturm"&&(We("autsch"),this.wackeln=Math.max(this.wackeln||0,.5)),this.hud.getroffen(e,this.gier,this.k)}m_ernte(e){this.hud.ernte(e)}m_punkte(e){this.hud.punkte(e),We("punkte")}m_spielpass(e){this.hud.spielpass(e)}m_aufgaben(e){for(let t of e.l)this.hud.punkte({p:t.lohn,text:"Herausforderung: "+t.name})}m_nahm(e){We("nehmen"),this.hud.meldung(e)}m_sturmMeldung(e){(e.nr>0||this.m.modus!=="uebung")&&this.hud.ansage(e.nr===0?"Der Sturm erwacht":"Neue Schutzzone","Auf der Karte wei\xDF umrandet")}m_sturmZieht(e){We("warnung"),this.hud.ansage("Der Sturm zieht sich zusammen","Lauf in die Schutzzone","sturm")}m_startMeldung(){this.phase="flug",this.hud.phase("flug")}m_aus(e){let t=this.leute.get(e.id);this.effekte.verschwinden(e.p),t&&this.leuteWeg(e.id),this.hud.aus(e),e.id===this.m.id&&(this.tot=!0,this.bauAus(),this.m.modus!=="duell"&&We("ende"))}m_sieg(e){this.sieger=e,this.phase="ende",this.siegzeit=0,this.bauAus(),e.ids.includes(this.m.id)&&We("sieg"),this.hud.sieg(e,e.ids.includes(this.m.id))}m_ergebnis(e){this.hud.ergebnis(e)}m_splitter(e){We("truhe"),We("punkte");let t=this.zentrum;this.effekte.wolke([t.x,t.y+1.1,t.z],24,{farbe:["#8fe0ff","#ffd878"],art:1,gr:.2,gr2:.03,t:.9,a:2,brems:2},3.4,1.5),this.hud.ansage(e.voll?"Alle Splitter beisammen":`Splitter ${e.n} von ${Ji.splitter}`,e.voll?"Bring sie zum Kronenbrunnen in Kronstadt":"Die blauen Lichts\xE4ulen zeigen weitere",e.voll?"krone":"")}m_krone(e){let t=e.id===this.m.id,n=!t&&ws[this.m.modus][1]>1&&e.team===(this.briefe.get(this.m.id)?.team??-1);We(t?"sieg":"warnung"),e.id?t?this.hud.ansage("Du tr\xE4gst die Sturmkrone","Alle sehen dich. Halte durch, bis der Sturm bricht","krone"):this.hud.ansage(e.frisch?"Die Sturmkrone ist geschmiedet":"Die Krone hat gewechselt",`${e.name} tr\xE4gt sie${n?". Besch\xFCtze die Krone":". Jag sie ab"}`,n?"gut2":"sturm"):this.hud.ansage("Die Krone liegt am Boden","Hol sie dir, die goldene S\xE4ule zeigt sie")}m_wieder(e){this.hud.wieder(e.in)}m_zurueck(e){this.tot=!1,this.lauf=!1,this.offen.length=0,this.k=Object.assign(yh(...e.p),{gier:e.gier,modus:"luft",gleiter:!0,boden:!1}),this.alt={x:e.p[0],y:e.p[1],z:e.p[2]},this.fehler.set(0,0,0),this.gier=e.gier,this.neig=-.35,this.hud.wieder(0),We("landung")}m_griff(e){let t=this.beute.get(e.b),n=this.leute.get(e.id);n?.figur&&t?.art[3]!=="_"&&(n.figur.greif=1),!(!t||!n)&&(this.beute.delete(e.b),t.g.children.slice(1).forEach(s=>{s.visible=!1}),this.flieger.push({g:t.g,x:t.x,y:t.y,z:t.z,f:e.id,t:0}))}m_duell(e){this.tot=!1,this.lauf=!1,this.offen.length=0,this.k=Object.assign(yh(...e.p),{gier:e.gier}),this.alt={x:e.p[0],y:e.p[1],z:e.p[2]},this.fehler.set(0,0,0),this.gier=e.gier,this.neig=0,this.bauAus(),this.hud.duell(e)}m_duellpunkt(e){this.hud.duellpunkt(e),We(e.gewonnen?"aus":"ende")}leuteWeg(e){this.leute.get(e)?.figur?.entfernen(),this.leute.delete(e)}m_bild(e){this.phase==="lobby"&&(this.phase="flug",this.hud.phase("flug"));for(let r of e.neu||[])this.briefe.set(r[0],{name:r[1],kos:{outfit:r[2],picke:r[3],gleiter:r[4],ruecken:r[5],schuhe:r[6],waffenlack:r[7]},team:r[8]});this.n=e.n,this.serverzeit===null||Math.abs(e.z-this.serverzeit)>1?this.serverzeit=e.z:this.serverzeit+=(e.z-this.serverzeit)*.1;let t=new Set;for(let r of e.l){let[a,o,l,c,h,u,f,d,v,x,m]=r;t.add(a);let p=this.leute.get(a);if(!p){let b=this.briefe.get(a);if(!b)continue;p={id:a,...b,puffer:[],x:o,y:l,z:c,gier:h,neig:u,hiebe:f>>12},this.leute.set(a,p)}p.puffer.push([e.z,o,l,c,h,u]),p.puffer.length>12&&p.puffer.shift(),Object.assign(p,{fl:f,halt:d,emote:v,wagen:x,stufe:m,gesehen:e.z});let y=f>>12&7;y!==(p.hiebe&7)&&(p.hiebe=y,p.figur&&(p.figur.hieb=0),We("schwung",a===this.m.id?null:p,22))}for(let[r,a]of this.leute)!t.has(r)&&e.z-a.gesehen>.8&&this.leuteWeg(r);let n=new Set;for(let r of e.w){let[a,o,l,c,h,u,f,d,v,x,m,p,y,b]=r;n.add(a);let g=this.wagen.get(a);g||(g={id:a,art:o,lack:m,puffer:[],g:tp(m),x:l,y:c,z:h,gier:u,nx:f,nz:d,rad:0},this.wagen.set(a,g),this.szene.add(g.g)),g.puffer.push([e.z,l,c,h,u,f,d]),g.puffer.length>12&&g.puffer.shift(),Object.assign(g,{tempo:v,lenk:x,hp:p}),g.server={art:o,x:l,y:c,z:h,gier:u,nx:f,nz:d,tempo:v,lenk:x,quer:y,vy:b,hp:p,boden:!0}}for(let[r,a]of this.wagen)n.has(r)||(this.szene.remove(a.g),this.wagen.delete(r));for(let r of e.bp||[])this.beuteDazu(r);for(let r of e.bm||[]){let a=this.beute.get(r);a&&(this.szene.remove(a.g),this.beute.delete(r))}let s=new Set;for(let[r,a,o,l,c,h,u]of e.r||[]){s.add(r);let f=this.raketen.get(r);f||(f={g:new xe(zt.rakete,Bn())},f.g.scale.setScalar(1.8),this.szene.add(f.g),this.raketen.set(r,f),f.g.position.set(a,o,l)),f.z=[a,o,l],f.d=[c,h,u],f.g.lookAt(a+c,o+h,l+u)}for(let[r,a]of this.raketen)s.has(r)||(this.szene.remove(a.g),this.raketen.delete(r));this.flug=e.f||null,e.st&&(this.sturm={x:e.st[0],z:e.st[1],r:e.st[2],x2:e.st[3],z2:e.st[4],r2:e.st[5],nr:e.st[6],zieht:e.st[7],rest:e.st[8],schaden:e.st[9]}),e.kj&&(this.jagd=e.kj),this.zu=e.zu,e.ich?this.abgleichen(e):this.ich=null}abgleichen(e){let t=e.ich,n=this.k,s=[n.x,n.y,n.z],r=this.flug?.[4],a=this.ich?.sitz;for(this.ich=t,[n.x,n.y,n.z,n.vx,n.vy,n.vz]=t.k,n.boden=!!t.k[6],n.duck=!!t.k[7],n.modus=t.k[8],n.gleiter=!!t.k[9],n.sprungalt=!!t.k[10],n.wasser=!!t.k[11],n.rutsch=t.k[12],n.rutschalt=!!t.k[13],n.klett=t.k[14]||0;this.offen.length&&this.offen[0].s<=e.s;)this.offen.shift();if(r){this.offen.length=0;return}if(t.sitz){let o=this.wagen.get(t.sitz[0]);if(!a&&o&&this.hud.meldetext(Qn[o.art].name),o&&t.sitz[1]===0){let l=o.sim?[o.sim.x,o.sim.y,o.sim.z]:null;o.sim={...o.server};for(let c of this.offen)Bf(o.sim,c,this.raum,Xs);l&&(o.fx=(o.fx||0)+l[0]-o.sim.x,o.fy=(o.fy||0)+l[1]-o.sim.y,o.fz=(o.fz||0)+l[2]-o.sim.z,Math.hypot(o.fx,o.fz)>4&&(o.fx=o.fy=o.fz=0))}return}for(let o of this.wagen.values())o.sim=null;for(let o of this.offen)Hf(n,o,this.raum);this.nachgleiten(s)}nachgleiten(e){let t=this.k,n=[e[0]-t.x,e[1]-t.y,e[2]-t.z],s=Math.hypot(...n);s>3.6?this.fehler.set(0,0,0):s>.001&&(this.fehler.x+=n[0],this.fehler.y+=n[1],this.fehler.z+=n[2],this.alt.x-=n[0],this.alt.y-=n[1],this.alt.z-=n[2])}beuteDazu([e,t,n,s,r,a,o]){if(this.beute.has(e))return;let l=new pt,c=t,h=new xe(zt[c]||zt.munitionskiste,Bn()),u=St[t],f=u?Un[a].farbe:Ss[t]?t.startsWith("schild")?"#4ab0ff":"#6ade8a":null;if(h.scale.setScalar(u?1.5:1.35),h.position.y=u?.3:.1,h.rotation.set(0,e*2.4,u?.55:0),h.castShadow=!0,l.add(h),f){let d=new xe(Jd,jd(f));a>=3&&d.scale.set(1.3,1.8,1.3);let v=new xe(GM,WM(f));v.position.y=.04,l.add(d,v)}l.position.set(n,s,r),this.szene.add(l),this.beute.set(e,{id:e,art:t,x:n,y:s,z:r,stufe:a,menge:o,g:l,o:h})}eingabenHoeren(){let e=this.buehne.r.domElement,t=s=>{this.tasten.has(s)||(this.tasten.add(s),this.taste(s))},n=s=>{this.tasten.delete(s),this.laeuft&&(Vh("emote",s)&&this.hud.rad(!1),this.umbau&&Vh("feuer",s)&&this.umbauLoslassen())};addEventListener("keydown",s=>{!this.laeuft||this.hud.schreibt()||!document.querySelector("#reglerfenster").hidden||((zg().has(s.code)||s.code==="Slash")&&s.preventDefault(),s.repeat||t(s.code))}),addEventListener("keyup",s=>n(s.code)),addEventListener("blur",()=>this.tasten.clear()),e.addEventListener("mousedown",s=>{if(this.laeuft){if(s.button>2&&s.preventDefault(),document.pointerLockElement!==e){this.hud.offen()||this.fangen();return}if(this.tot){this.netz.sagen({a:"zuschauen",r:s.button===2?-1:1});return}t("Maus"+s.button)}}),addEventListener("mouseup",s=>{s.button>2&&this.laeuft&&s.preventDefault(),n("Maus"+s.button)}),addEventListener("auxclick",s=>{this.laeuft&&s.preventDefault()}),e.addEventListener("contextmenu",s=>s.preventDefault()),/Electron/.test(navigator.userAgent)||addEventListener("beforeunload",s=>{this.laeuft&&!this.hud.fertig&&s.preventDefault()}),addEventListener("mousemove",s=>{if(!this.laeuft||document.pointerLockElement!==e)return;if(this.hud.radOffen)return this.hud.radMaus(s.movementX,s.movementY);if(Math.abs(s.movementX)>900||Math.abs(s.movementY)>900)return;let r=Xe(),a=this.mausfaktor(r);this.gier-=s.movementX*a*r.sensX,this.neig=Math.max(-1.4,Math.min(1.4,this.neig-s.movementY*a*r.sensY*(r.umkehren?-1:1)))}),addEventListener("wheel",s=>{if(!this.laeuft||document.pointerLockElement!==e||this.tot||!this.ich)return;if(this.bau){this.bau=Gs[(Gs.indexOf(this.bau)+(s.deltaY>0?1:3))%4];return}let r=this.ich.slot;for(let a=0;a<6&&(r=(r+(s.deltaY>0?1:5))%6,!(r===0||this.ich.inv[r-1]));a++);this.netz.sagen({a:"slot",i:r})},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.laeuft&&!document.pointerLockElement&&(this.tasten.clear(),this.hud.geloest())})}mausfaktor(e){let t=Wh*(Math.tan(this.kamera.fov*Math.PI/360)/Math.tan(If(e.blickfeld)*Math.PI/360));return this.umbau?Wh*e.sensUmbau:this.bau?Wh*e.sensBau:this.zoom>.3?t*(this.fernwaffe()?e.sensFern:e.sensZiel):Wh}fernwaffe(){return!!this.ich?.slot&&!!St[this.ich.inv[this.ich.slot-1]?.[0]]?.fern}an(e){for(let t of ns(e))if(this.tasten.has(t))return!0;return!1}async fangen(){let e=this.buehne.r.domElement;try{await e.requestPointerLock({unadjustedMovement:!0})}catch(t){t?.name==="NotSupportedError"&&await e.requestPointerLock()?.catch?.(()=>{})}}taste(e){let t=this.netz,n=s=>Vh(s,e);if(e==="Escape")return this.umbau?this.umbauAus(!0):this.hud.escape();if(n("karte"))return this.hud.karte();if(n("inventar"))return this.hud.inventar();if(this.hud.inventarOffen()){n("ablegen")&&this.hud.ablegen();return}if(!(this.tot||!this.ich||this.hud.sperrt())){if(n("emote"))return this.hud.rad(!0);if(n("autolauf")){this.lauf=!this.lauf;return}if((n("vor")||n("zurueck"))&&(this.lauf=!1),n("nutzen")){this.bauAus(),this.wunsch=.45,this.greifen();return}if(n("hacke")){this.bauAus(),t.sagen({a:"slot",i:0});return}for(let s=1;s<=5;s++)if(n("slot"+s)){this.bauAus(),t.sagen({a:"slot",i:s});return}if(!(this.k.modus!=="fuss"||this.ich.sitz)){if(this.umbau){if(n("feuer"))return this.umbauWahl(this.umbauFeld());if(n("bestaetigen")||n("bearbeiten"))return this.umbauFertig();if(n("zurueckbau"))return this.umbauLeeren();if(n("drehen")&&this.umbau.t.form==="rampe"){this.umbau.d=(this.umbau.d+1)%4,We("klick");return}}else if(n("bearbeiten")&&this.bearbeiten())return;if(n("fernrohr")&&this.zoom>.3&&this.fernwaffe()){this.nah2=!this.nah2,We("klick");return}if(n("modus")){this.umbauAus(),this.bau?this.bauAus():(this.bau="wand",We("klick"));return}for(let s of Gs)if(n(s)){this.umbauAus(),this.bau=s,We("klick");return}if(n("reparieren")){let s=this.blickteil();s&&t.sagen({a:"reparieren",id:s.id});return}this.bau&&(n("material")&&(this.baustoff=ys[(ys.indexOf(this.baustoff)+1)%3],We("klick")),n("drehen")&&(this.baudreh=(this.baudreh+1)%4,We("klick")),n("setzen")&&this.setzen())}}}bauAus(){this.bau=null,this.geist.visible=!1,this.umbauAus()}blickteil(){let e=this.kamera.position,t=ji(this.gier,this.neig),n=this.raum.strahl([e.x,e.y,e.z],t,9);return n.treffer&&n.treffer!=="boden"?n.treffer:null}umbauziel(){let e=this.kamera.position,t=[e.x,e.y,e.z],n=ji(this.gier,this.neig),s=this.leute.get(this.m.id)?.team,r=this.k,a=[...this.plan.values()].filter(c=>c.wer===s&&Math.hypot(c.x-r.x,c.z-r.z)<6.5&&Math.abs(c.y-r.y)<5.5),o=this.raum.vollstrahl(t,n,10,a);if(!o.treffer)return null;let l=this.raum.strahl(t,n,10);return l.treffer!=="boden"&&l.t<o.t-.35&&l.treffer!==o.treffer?null:o.treffer}bearbeiten(){let e=this.umbauziel();if(!e)return!1;let t=this.bau,n=Nf(e);return this.bauAus(),this.umbau={t:e,vorher:t,d:e.d,feld:-1,zug:null,weg:e.form==="rampe"?kf(n):Ms(n,Lf[e.form])},this.raster=Um(e.form),this.raster.position.set(e.x,e.y,e.z),this.szene.add(this.raster),We("klick"),!0}umbauAus(e=!1){if(this.umbau){e&&(this.bau=this.umbau.vorher),this.an("feuer")&&(this.halt=!0),this.umbau=null,this.raster.removeFromParent();for(let t of this.raster.children)t.geometry.dispose(),t.material.dispose();this.raster=null}}umbauLeeren(){Object.assign(this.umbau,{weg:[],zug:null}),We("klick"),Xe().umbauLos&&this.umbauFertig()}umbauFeld(){return this.raster.rotation.y=this.umbau.d*Math.PI/2,this.raster.updateMatrixWorld(!0),Qd.set(this.kamera.position,Vn.set(...ji(this.gier,this.neig))),Qd.far=12,Qd.intersectObjects(this.raster.children,!1)[0]?.object.userData.feld??-1}umbauWahl(e){let t=this.umbau;if(!(e<0)){if(t.t.form==="rampe")if(!t.zug)Object.assign(t,{zug:"weg",weg:[e]});else if(zm(t.weg,e))t.weg.push(e);else return;else{if(t.zug||=t.weg.includes(e)?"zu":"auf",t.weg.includes(e)!==(t.zug==="zu"))return;t.weg=t.zug==="zu"?t.weg.filter(n=>n!==e):[...t.weg,e]}We("klick")}}umbauLoslassen(){let e=this.umbau;e.zug&&(e.zug=null,e.t.form==="rampe"&&e.weg.length<2?e.weg=[]:Xe().umbauLos&&this.umbauFertig())}umbauFertig(){let e=this.umbau,t=e.t.form,n=t==="rampe"?Cm(e.weg):e.weg.reduce((s,r)=>s|1<<r,0);if(!Im(t,n)){this.hud.ansage("So h\xE4lt das nicht",t==="wand"?"Alle \xFCbrigen Felder m\xFCssen sich ber\xFChren":"Mindestens ein Feld muss stehen bleiben");return}(n!==Nf(e.t)||e.d!==e.t.d)&&this.netz.sagen({a:"aendern",id:e.t.id,v:n,d:e.d}),this.umbauAus(!0)}umbauBild(){let e=this.umbau,t=e.t,n=t.form==="rampe";if(this.raum.teile.get(t.id)?.t!==t||Math.hypot(t.x-this.k.x,t.z-this.k.z)>6.8||this.k.modus!=="fuss"||this.ich?.sitz||this.tot)return this.umbauAus();let s=this.umbauFeld();if(this.an("feuer")?this.umbauWahl(s):e.zug&&this.umbauLoslassen(),!!this.umbau)for(let r of this.raster.children){let a=r.userData.feld,o=e.weg.indexOf(a),l=r.material;n?(l.color.setHSL(.58-Math.max(0,o)*.07,1,o<0?.55:.62+o*.06),l.opacity=o<0?.34:.72):(l.color.set(o<0?3116543:15398655),l.opacity=o<0?.5:.16),a===s&&(l.opacity+=.22)}}setzen(){if(!this.bau||!this.baugut)return;let e=this.bauort;this.netz.sagen({a:"bau",f:this.bau,s:this.baustoff,d:this.baudreh,p:[e.x,e.y,e.z,e.d],h:e.hoch?1:0}),this.bauuhr=e.hoch?.32:.13}eingabe(){let e=0;return this.hud.sperrt()||((this.an("vor")||this.lauf)&&(e|=1),this.an("zurueck")&&(e|=2),this.an("links")&&(e|=4),this.an("rechts")&&(e|=8),this.an("sprung")&&(e|=Rr.sprung),this.an("ducken")&&(e|=Rr.ducken),this.an("sprint")&&(e|=Rr.sprint),this.halt&&!this.an("feuer")&&(this.halt=!1),!this.bau&&!this.umbau&&!this.halt&&(this.an("nachladen")&&(e|=Rr.nachladen),this.an("feuer")&&(e|=Rr.feuer),this.an("zielen")&&(e|=Rr.zielen))),{s:++this.seq,t:e,gier:this.gier,neig:Math.max(-1.45,Math.min(1.45,this.neig+this.tritt))}}fest(){let e=this.eingabe(),t=this.k;if(this.stau.push([e.s,e.t,+e.gier.toFixed(4),+e.neig.toFixed(4)]),e.gier=+e.gier.toFixed(4),e.neig=+e.neig.toFixed(4),this.stau.length>=1&&(this.netz.sagen({a:"e",l:this.stau}),this.stau=[]),!this.ich||this.flug?.[4])return;if(this.offen.push(e),this.offen.length>90&&this.offen.shift(),this.alt={x:t.x,y:t.y,z:t.z},this.ich.sitz){let a=this.wagen.get(this.ich.sitz[0]);this.ich.sitz[1]===0&&a?.sim&&(a.altSim=[a.sim.x,a.sim.y,a.sim.z,a.sim.gier],Bf(a.sim,e,this.raum,Xs)>12&&(this.wackeln=Math.max(this.wackeln||0,.5)));return}let n=t.boden,s=t.modus,r=Hf(t,e,this.raum);if(r>6&&s==="fuss"){We("schritt",null,90,this.untergrund(t));let a=this.leute.get(this.m.id)?.figur;a&&(a.stauch=Math.min(1,r/14))}t.gleiter!==this.gleitalt&&(this.gleitalt=t.gleiter,t.gleiter&&We("gleiter"))}untergrund(e){if(e.wasser||e.y<-.2&&this.raum.g.hoehe(e.x,e.z)!==-1e3)return"wasser";let t=this.raum.boden(e.x,e.z,e.y+.1);return t.teil?Lt[t.teil.t].stoff==="holz"?"holz":"hart":this.insel.karte[(Math.floor(e.z+512)*1024+Math.floor(e.x+512))*4+3]>190?"hart":"gras"}schleife(e){if(!this.laeuft)return;for(this.zeit+=e,tn.uZeit.value+=e,this.serverzeit!==null&&(this.serverzeit+=e),this.rest=Math.min(.2,this.rest+e);this.rest>=Xs;)this.rest-=Xs,this.phase!=="lobby"&&this.fest();this.tritt*=Math.exp(-e*6),this.wackeln=(this.wackeln||0)*Math.exp(-e*5),this.fehler.multiplyScalar(Math.exp(-e*12)),this.wagenBewegen(e),this.leuteBewegen(e),this.dingeBewegen(e),this.kameraFuehren(e),this.wunsch=Math.max(0,(this.wunsch||0)-e),this.griffuhr=Math.max(0,(this.griffuhr||0)-e),this.wunsch>0?this.greifen():!this.griffuhr&&this.an("nutzen")&&!this.ich?.sitz&&St[this.greifbar()?.o?.art]===void 0&&this.greifbar()?.o?.menge&&this.greifen(),this.bau&&this.bauvorschau(e),this.umbau&&this.umbauBild();let n=this.zentrum;this.himmel.folgen(this.kamera,n,e),this.insel.bild(this.kamera,n,e);let s=this.sturm,r=s&&this.phase==="kampf"&&!this.flug?.[4]&&!["uebung","duell"].includes(this.m.modus),a=r&&Math.hypot(n.x-s.x,n.z-s.z)>s.r;s&&this.phase!=="lobby"&&this.insel.sturm(s.x,s.z,s.r),this.effekte.bild(this.kamera,e,this.himmel.w.regen>0,n);let o=r&&Math.hypot(this.kamera.position.x-s.x,this.kamera.position.z-s.z)>s.r,l=this.himmel.w,c=o?this.k.modus==="luft"?.0035:.012:Math.max(l.nebel,.55/Xe().sicht)*(this.kamera.position.y>60?.35:1),h=1-Math.exp(-e*3);this.szene.fog.density+=(c-this.szene.fog.density)*h,this.szene.fog.color.lerp($M.set(o?"#7a5fc8":l.horizont),h),Fr("sturm",s&&this.phase==="kampf"|this.phase==="flug"?Math.max(a?.35:0,.3*Math.max(0,1-Math.abs(Math.hypot(n.x-s.x,n.z-s.z)-s.r)/45)):0),Fr("regen",l.regen*.05),Fr("wind",this.k.modus==="luft"&&this.ich&&!this.flug?.[4]?this.k.gleiter?.12:.34:.02),l.regen&&Math.random()<e*.03&&We("donner"),Tg(this.kamera.position,this.gier),this.hud.bild(this,e,a)}puffer(e,t){let n=e.length-1;for(;n>0&&e[n-1][0]>t;)n--;let s=e[n],r=e[Math.max(0,n-1)],a=s[0]>r[0]?Math.max(0,Math.min(1.35,(t-r[0])/(s[0]-r[0]))):1;return[r,s,a]}wagenBewegen(e){let t=this.serverzeit-.12,n=this.ich?.sitz;for(let r of this.wagen.values()){let a=r.x,o=r.z;if(r.sim&&n?.[0]===r.id){let v=r.sim,x=r.altSim||[v.x,v.y,v.z,v.gier],m=this.rest/Xs,p=Math.exp(-e*9);r.fx=(r.fx||0)*p,r.fy=(r.fy||0)*p,r.fz=(r.fz||0)*p,r.x=x[0]+(v.x-x[0])*m+r.fx,r.y=x[1]+(v.y-x[1])*m+r.fy,r.z=x[2]+(v.z-x[2])*m+r.fz,r.gier=Xd(x[3],v.gier,m),r.nx=v.nx,r.nz=v.nz,r.lenk=v.lenk,r.tempo=v.tempo}else{r.altSim=null;let[v,x,m]=this.puffer(r.puffer,t);for(let[p,y]of[["x",1],["y",2],["z",3],["nx",5],["nz",6]])r[p]=v[y]+(x[y]-v[y])*m;r.gier=Xd(v[4],x[4],m)}let l=r.g,c=Qn[r.art].schwebt,h=r.art==="dirtbike"||r.art==="quad";l.position.set(r.x,r.y+(c?Math.sin(this.zeit*2.4)*.05-.2:0),r.z),l.rotation.set(-r.nx,r.gier,r.nz+(h?1:c?1.2:-.35)*-r.lenk*Math.min(1,Math.abs(r.tempo)/16)*(h?.34:.12),"YXZ"),r.rad+=r.tempo*e/l.userData.radius,l.userData.raeder.forEach(v=>v.rotation.set(r.rad,v.position.z>0?r.lenk*.45:0,0));let u=Math.hypot(r.x-this.kamera.position.x,r.z-this.kamera.position.z),f=u>14+Xe().figuren*12;(f!==r.fern||l.userData.neu)&&(r.fern=f,l.userData.neu=!1,l.traverse(v=>{v.isMesh&&(v.geometry=Dr[v.userData.n+(f?"__f":"")]||Dr[v.userData.n])}));let d=Math.abs(r.tempo);!c&&d>7&&u<80&&Math.random()<e*d*1.2&&this.untergrund({x:r.x,y:r.y,z:r.z})!=="hart"&&this.effekte.teilchen(r.x-Math.sin(r.gier)*1.5,r.y+.25,r.z-Math.cos(r.gier)*1.5,(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,{farbe:"#b8a27a",gr:.5,gr2:1.7,t:.8,a:.35}),r.hp<Qn[r.art].hp*.35&&Math.random()<e*9&&this.effekte.teilchen(r.x+Math.sin(r.gier)*1.2,r.y+1,r.z+Math.cos(r.gier)*1.2,0,2,0,{farbe:"#3a3836",gr:.4,gr2:1.6,t:1.1,a:.6})}let s=n&&this.wagen.get(n[0]);Fr("motor",s?.1:0,s?1+Math.abs(s.tempo)%11/9+Math.abs(s.tempo)/30:1)}leuteBewegen(e){let t=this.serverzeit-.12,n=this.kamera.position,s=Xe().figuren,r=[];for(let o of this.leute.values()){let l=o.id===this.m.id,c=o.x,h=o.y,u=o.z,f=o.wagen&&this.wagen.get(o.wagen);if(l&&this.ich&&!f){let x=this.k,m=this.rest/Xs,p=this.fehler;o.x=this.alt.x+(x.x-this.alt.x)*m+p.x,o.y=this.alt.y+(x.y-this.alt.y)*m+p.y,o.z=this.alt.z+(x.z-this.alt.z)*m+p.z,o.gier=this.gier,o.neig=this.neig+this.tritt}else if(f){let x=Qn[f.art].sitz,m=l&&this.ich?.sitz?this.ich.sitz[1]:o.platz??0,p=x[0]*(m%2?-1:1),y=x[2]+(m>1?-.8:Qn[f.art].offen&&m?-.45:0);Vn.set(p,x[1],y).applyEuler(f.g.rotation).add(f.g.position),o.x=Vn.x,o.y=Vn.y,o.z=Vn.z,o.gier=f.gier,o.neig=0}else{let[x,m,p]=this.puffer(o.puffer,t);o.x=x[1]+(m[1]-x[1])*p,o.y=x[2]+(m[2]-x[2])*p,o.z=x[3]+(m[3]-x[3])*p,o.gier=Xd(x[4],m[4],p),o.neig=x[5]+(m[5]-x[5])*p}if(Math.hypot(o.x-c,o.z-u)>20){o.vx=o.vy=o.vz=o.d=0,r.push(o);continue}let d=1-Math.exp(-e*14),v=1/Math.max(e,.004);o.vx=(o.vx||0)+(Math.max(-45,Math.min(45,(o.x-c)*v))-(o.vx||0))*d,o.vy=(o.vy||0)+(Math.max(-45,Math.min(45,(o.y-h)*v))-(o.vy||0))*d,o.vz=(o.vz||0)+(Math.max(-45,Math.min(45,(o.z-u)*v))-(o.vz||0))*d,o.d=Math.hypot(o.x-n.x,o.y-n.y,o.z-n.z),r.push(o)}r.sort((o,l)=>o.d-l.d),this.liste=r;let a=Xe().sicht;r.forEach((o,l)=>{if(!o.figur){if(this.neueFiguren===this.zeit&&o.id!==this.m.id)return;this.neueFiguren=this.zeit,o.figur=new Fa(o.kos),this.szene.add(o.figur.wurzel)}let c=o.figur,h=o.id===this.m.id,u=o.d>a;if(c.wurzel.visible=!u&&!(h&&this.zoom>.5&&this.ich?.slot&&St[this.ich.inv[this.ich.slot-1]?.[0]]?.fern)&&!(h&&o.d<.75)&&!(o.wagen&&tt[this.wagen.get(o.wagen)?.lack]?.zu),u)return;c.setzeStufe(s===0?o.d<26?1:2:o.d<[0,6,12,22][s]&&l<1+s*2?0:o.d<24+s*18?1:2),c.wurzel.position.set(o.x,o.y,o.z);let f=o.fl,d=o.wagen&&this.wagen.get(o.wagen),v=h&&this.ich?this.k:null;c.wurzel.rotation.set(0,d?0:o.gier,0),d&&c.wurzel.rotation.copy(d.g.rotation);let x=v?v.modus==="luft":f&16,m=v?v.gleiter:!!(f&32);c.gleiten(!!(x&&m&&!d));let p=o.d<45?1:o.d<110?2:4;if(o.warte=(o.warte||0)+e,o.nr=(o.nr||0)+1,o.nr%p)return;let y=v&&this.ich?this.ich.slot&&this.ich.inv[this.ich.slot-1]?.[0]||0:o.halt;c.bewegen(Math.min(.1,o.warte),{vx:d?0:o.vx,vz:d?0:o.vz,vy:o.vy,gier:o.gier,neig:o.neig,boden:v?v.boden:f&1,duck:v?v.duck:!!(f&2),sprint:!!(f&4),klettert:v?!!v.klett:!!(f&4096),rutscht:v?v.rutsch>.1:!!(f&2048),zielt:v?v.zielt:!!(f&8),modus:x?"luft":"fuss",gleiter:m,wasser:!!(f&64),laedt:!!(f&128),heilt:!!(f&256),schiesst:!!(f&512),halt:y||(o.bauhand?null:"hacke"),emote:o.emote||null,sitz:d?{art:d.art,platz:h&&this.ich?.sitz?this.ich.sitz[1]:0,lenk:d.lenk}:null}),o.warte=0;let b=Math.hypot(o.vx,o.vz),g=Math.floor(c.phase*2);g!==o.ph&&b>1.5&&!d&&!x&&(v?v.boden:f&1)&&!(f&2)&&o.d<32&&We("schritt",h?null:o,h?90:26,this.untergrund(o)),o.ph=g})}dingeBewegen(e){let t=this.zentrum||this.kamera.position,n=this.zeit;for(let r of this.beute.values()){let a=Math.hypot(r.x-t.x,r.z-t.z);if(r.g.visible=a<60,a<60){let o=r===this.ziel?.o;r.o.scale.setScalar((St[r.art]?1.5:1.35)*(o?1.12+Math.sin(n*7)*.03:1)),St[r.art]&&(r.o.position.y=.3+Math.sin(n*1.8+r.id)*.025,o&&(r.o.rotation.y+=e*1.6))}}this.kronenbild?.bild(this.jagd,this.leute,this.m.id,n,e,this.kamera.position,this.effekte),this.flieger=this.flieger.filter(r=>{r.t+=e/.24;let a=this.leute.get(r.f);return r.t>=1||!a?(this.szene.remove(r.g),!1):(r.g.position.set(r.x+(a.x-r.x)*r.t,r.y+(a.y+1.1-r.y)*r.t+Math.sin(r.t*Math.PI)*.35,r.z+(a.z-r.z)*r.t),r.g.scale.setScalar(1-r.t*.55),!0)});let s=99;for(let r of this.truhen.values()){let a=Math.hypot(r.x-t.x,r.y-t.y,r.z-t.z);r.g.visible=a<130,r.schein.visible=!r.auf&&a<60,r.auf&&r.w>-1.7&&(r.w=Math.max(-1.7,r.w-e*5),r.deckel.rotation.x=r.w),r.auf||(s=Math.min(s,a),a<25&&Math.random()<e*2.4&&this.effekte.teilchen(r.x+(Math.random()-.5),r.y+.5,r.z+(Math.random()-.5)*.6,0,.7,0,{farbe:r.edel?"#d8a0ff":"#ffe08a",art:1,gr:.11,gr2:.02,t:1.2,a:1.6}))}Fr("summen",s<16&&this.ich?.1*Math.pow(1-s/16,1.5):0);for(let r of this.raketen.values())r.g.position.lerp(Vn.set(...r.z),1-Math.exp(-e*16)),this.effekte.teilchen(r.g.position.x,r.g.position.y,r.g.position.z,0,.3,0,{farbe:Math.random()<.4?"#ffb050":"#8a8684",gr:.25,gr2:.9,t:.6,a:.6,art:0});if(this.schiff.visible=!!this.flug,this.flug){let[r,a,o,l]=this.flug;this.schiff.position.distanceTo(Vn.set(r,a,o))>40&&this.schiff.position.copy(Vn),this.schiff.position.lerp(Vn,1-Math.exp(-e*6)),this.schiff.rotation.set(Math.sin(n*.7)*.02,l,Math.sin(n*.5)*.03)}}get zentrum(){return this.flug?.[4]?this.schiff.position:this.leute.get(this.ich?this.m.id:this.sieger?.ids[0]??this.zu)||this.letztesZentrum||this.kamera.position}kameraFuehren(e){let t=this.kamera,n=Xe(),s=this.zentrum;this.letztesZentrum={x:s.x,y:s.y,z:s.z};let r=If(n.blickfeld);if(this.phase==="lobby"){let a=this.zeit*.06;t.position.set(Math.cos(a)*190,85,Math.sin(a)*190),t.lookAt(0,8,0)}else if(this.phase==="ende"&&this.sieger&&this.leute.has(this.sieger.ids[0])){this.siegzeit+=e;let a=this.siegzeit*.35+(this.leute.get(this.sieger.ids[0]).gier||0),o=ep(this.raum,s,a,.18,4.2);t.position.lerp(Vn.set(...o),1-Math.exp(-e*5)),t.lookAt(s.x,s.y+1.1,s.z),r=50}else if(this.flug?.[4]){let a=ji(this.gier,Math.min(.2,this.neig));t.position.set(s.x-a[0]*24,s.y+7-a[1]*24,s.z-a[2]*24),t.lookAt(s.x,s.y+4,s.z)}else{let a=!this.ich,o=a?this.leute.get(this.zu):null,l=this.gier,c=this.neig+this.tritt*(a?0:1);if(a&&!o)return;let h=this.ich?.sitz&&this.wagen.get(this.ich.sitz[0])||o?.wagen&&this.wagen.get(o.wagen),u=this.ich?.slot?this.ich.inv[this.ich.slot-1]?.[0]:null,f=!a&&!this.bau&&!this.umbau&&this.k.zielt&&this.an("zielen")&&St[u];this.zoom+=((f?1:0)-this.zoom)*(1-Math.exp(-e*13));let d={x:s.x,y:s.y,z:s.z,gier:l,neig:c,duck:a?!!(o.fl&2):this.k.duck};if(h){let v=ep(this.raum,{x:h.x,y:h.y+.6,z:h.z},l+Math.PI,-c+.16,Qn[h.art].r*2+4.6);t.position.set(...v),cl.set(h.x,h.y+1.5,h.z),t.lookAt(cl),r+=Math.min(14,Math.abs(h.tempo)*.4)}else{if(this.duckweich=(this.duckweich??0)+((d.duck?1:0)-(this.duckweich??0))*(1-Math.exp(-e*12)),a?o.fl&16:this.k.modus==="luft"){let m=ep(this.raum,{x:d.x,y:d.y+1.3,z:d.z},l+Math.PI,-c,6.5);t.position.set(...m)}else{d.duck=!1,d.y-=this.duckweich*.55;let m=Vf(d,!1,this.raum),p=Vf(d,!0,this.raum),y=this.zoom;Vn.set(m[0]+(p[0]-m[0])*y,m[1]+(p[1]-m[1])*y,m[2]+(p[2]-m[2])*y);let b=Vn.distanceTo(cl.set(d.x,d.y+1.75,d.z));this.kamweit=b<this.kamweit?b:this.kamweit+(b-this.kamweit)*(1-Math.exp(-e*6)),t.position.copy(cl).add(Vn.sub(cl).multiplyScalar(this.kamweit/Math.max(b,.01)))}let x=ji(l,c);t.lookAt(t.position.x+x[0],t.position.y+x[1],t.position.z+x[2])}this.k.sprint&&!a&&(r+=2.5),r-=this.zoom*(St[u]?.fern?r-(this.nah2?8:16):r*.24)}if(this.wackeln>.01){let a=this.wackeln*.02;t.rotateX((Math.random()-.5)*a),t.rotateY((Math.random()-.5)*a),t.rotateZ((Math.random()-.5)*a)}Math.abs(t.fov-r)>.05&&(t.fov+=(r-t.fov)*(1-Math.exp(-e*12)),t.updateProjectionMatrix()),t.updateMatrixWorld()}bauvorschau(e){if(!this.ich||this.ich.sitz||this.k.modus!=="fuss")return this.bauAus();let t={...this.k,gier:+this.gier.toFixed(4),neig:+this.neig.toFixed(4)},n=this.bauort=Fm(t,this.bau,this.baudreh,this.raum,this.plan),s=this.geist,r=this.ich.mat[ys.indexOf(this.baustoff)]>=Pf[this.baustoff].kosten;this.baugut=Wf(n,this.bau,this.raum,this.plan)&&r,s.geometry=Fn[`s_${this.bau}_${this.baustoff}`],s.position.set(n.x,n.y,n.z),s.rotation.y=n.d*Math.PI/2,s.scale.setScalar(1.004),s.material.color.set(this.baugut?3844351:16730690),s.visible=!this.plan.has(Yo(this.bau,n)),this.bauuhr=(this.bauuhr||0)-e,this.an("setzen")&&!this.halt&&this.bauuhr<=0&&this.setzen()}greifen(){let e=this.greifbar();e&&(this.wunsch=0,this.griffuhr=.28,this.netz.sagen({a:"nutzen",id:e.o?.id||0}))}greifbar(){if(!this.ich||this.ich.sitz||this.flug?.[4]||this.k.modus!=="fuss")return this.ich?.sitz?{text:"Aussteigen"}:null;let e=this.k,t=ji(this.gier,this.neig),n=this.kamera.position,s=null,r=9,a=(o,l,c,h=0)=>{let u=o.x-e.x,f=o.z-e.z,d=Math.hypot(u,o.y-e.y,f),v=o.x-n.x,x=o.y+.3-n.y,m=o.z-n.z,p=d*.3+2.2*(1-(v*t[0]+x*t[1]+m*t[2])/(Math.hypot(v,x,m)||1))*3+h;d<3.5+h&&p<r&&(r=p,s={text:l,stufe:c,o})};for(let o of this.beute.values())a(o,Ha(o.art)+(o.menge>1?" \xD7"+o.menge:""),St[o.art]?o.stufe:null);for(let o of this.truhen.values())o.auf||a(o,o.edel?"Edeltruhe \xF6ffnen":"Truhe \xF6ffnen",o.edel?3:4);for(let o of this.kapseln.values())o.voll&&a(o,"Dein Fahrzeug rufen",2,.8);if(!s)for(let o of this.wagen.values())a(o,"Einsteigen: "+Qn[o.art].name,null,Qn[o.art].r);return s}},Qd=new Ro,Vn=new I,cl=new I,$M=new le;function ep(i,e,t,n,s){let r=Math.cos(n),a=[Math.sin(t)*r,Math.sin(n),Math.cos(t)*r],o=[e.x,e.y+.9,e.z],l=Math.max(.5,Math.min(s,i.strahl(o,a,s+.3,!1).t-.3));return[o[0]+a[0]*l,o[1]+a[1]*l,o[2]+a[2]*l]}var XM={krone:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',spielen:'<path d="M7 4l13 8-13 8z"/>',shop:'<path d="M4 9h16l-1 11H5zM8 9V7a4 4 0 018 0v2"/>',spind:'<path d="M8 4l4 3 4-3 5 4-3 4v8H6v-8L3 8z"/>',sammlung:'<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',ziel:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',statistik:'<path d="M5 20V11M12 20V4M19 20v-6"/>',regler:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',punkt:'<circle cx="12" cy="12" r="9"/><path d="M7.5 10l2 2L12 7.5l2.5 4.5 2-2-1 6h-7z"/>',person:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',leute:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 5a3.5 3.5 0 010 6.500M18 14.500c2.5.8 3.5 2.8 3.5 5.5"/>',schaedel:'<path d="M12 3a8 8 0 00-5 14v3h10v-3a8 8 0 00-5-14z"/><circle cx="9" cy="11" r="1.5"/><circle cx="15" cy="11" r="1.5"/><path d="M11 16h2"/>',uhr:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',herz:'<path d="M12 20S4 15 4 9a4 4 0 018-1.500A4 4 0 0120 9c0 6-8 11-8 11z"/>',schild:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',sturm:'<path d="M3 8h11a3 3 0 10-3-3M3 13h15a3 3 0 11-3 3M3 18h7"/>',haken:'<path d="M4 12l5 5L20 6"/>',kreuz:'<path d="M5 5l14 14M19 5L5 19"/>',schloss:'<rect x="5" y="11" width="14" height="9"/><path d="M8 11V8a4 4 0 018 0v3"/>',zurueck:'<path d="M15 5l-7 7 7 7"/>',platte:'<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',drehen:'<path d="M20 12a8 8 0 11-2.5-5.800M20 3v4h-4"/>',pass:'<path d="M4 6h16v4a2 2 0 000 4v4H4v-4a2 2 0 000-4z"/><path d="M12.500 8.500l-2.500 4h4l-2.500 3.500"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',leer:'<circle cx="12" cy="12" r="8"/><path d="M6.500 17.500l11-11"/>',wand:'<path d="M4 4h16v16H4zM4 9h16M4 15h16M9 4v5M15 9v6M9 15v5"/>',boden:'<path d="M2 14l10-5 10 5-10 5z"/>',rampe:'<path d="M3 19h18V6z"/>',dach:'<path d="M3 18L12 6l9 12z"/>'},qe=(i,e="")=>`<svg class="z ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${XM[i]||""}</svg>`,lt=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),wt=i=>Math.round(i).toLocaleString("de-DE");var hl=30,Ks=400;var np=i=>Math.min(hl,Math.floor(Math.max(0,i||0)/Ks)+1),ul=i=>(i-1)*Ks;var Ne=(i,e=document)=>e.querySelector(i),Lg=Object.keys(Ko),qM={wand:"Wand",boden:"Boden",rampe:"Rampe",dach:"Dach"},Yh=class{constructor(e,t){this.netz=e,this.wege=t,this.w=Ne("#hud"),this.alt={}}start(e,t){this.s=e,this.m=t,this.alt={},this.w.className="",Object.assign(this,{fertig:null,pass:null,radOffen:!1,invalt:null,jagdalt:null,ort:null,zl:[],schaden:0,streu:0,uhr:0,fach:void 0,ueber:void 0}),this.w.innerHTML=`
      <div id="kompass"><div class="band"></div><i></i></div>
      <div id="oben-rechts"><div id="mini"><canvas width="230" height="230"></canvas><b id="ortsname"></b></div>
        <div class="stand"><span id="h-sturm">${qe("sturm")}<b></b></span><span>${qe("leute")}<b id="h-lebend"></b></span><span>${qe("schaedel")}<b id="h-aus">0</b></span></div></div>
      <div id="meldungen" aria-live="polite"></div>
      <div id="kreuz"><i></i><i></i><i></i><i></i><u></u></div><div id="treffer"><i></i><i></i><i></i><i></i></div><div id="fernrohr"></div>
      <div id="zahlen"></div><div id="richtungen"></div>
      <div id="ansage"><b></b><span></span></div><div id="punktzeilen"></div><div id="ernte"></div>
      <div id="griff"><kbd>${fn("nutzen")}</kbd><img alt=""><div><b></b><small></small></div></div><div id="duell" hidden></div><div id="jagd" hidden></div><div id="ziele"></div><div id="rueckkehr" hidden><small>Ausgeschaltet</small><b></b><span></span></div><div id="teilleben"><i></i></div>
      <div id="fortschritt"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="17" class="v"/></svg><b></b></div>
      <div id="leben"><div class="balken schild">${qe("schild")}<div><i></i></div><b></b></div><div class="balken herz">${qe("herz")}<div><i></i></div><b></b></div></div>
      <div id="rechts"><div id="stoffe">${ys.map(n=>`<span data-s="${n}"><img src="bilder/mat_${n}.webp" alt="">\u200B<b>0</b></span>`).join("")}</div>
        <div id="munition"><b></b><span></span></div>
        <div id="baum">${Gs.map(n=>`<span data-f="${n}"><kbd>${fn(n)}</kbd>${qe(n)}<em>${qM[n]}</em></span>`).join("")}</div>
        <div id="slots">${[0,1,2,3,4,5].map(n=>`<span data-i="${n}"><kbd>${fn(n?"slot"+n:"hacke")}</kbd><img alt=""><b></b></span>`).join("")}</div>
        <div id="tipp"></div></div>
      <div id="tacho"><b></b><small>km/h</small><div><i></i></div></div>
      <div id="sturmrand"></div><div id="schadenrand"></div>
      <div id="wartet"><h2>${lt(t.modus==="uebung"?"\xDCbungsinsel":"Gleich geht es los")}</h2><p></p></div>
      <div id="grosskarte" hidden><canvas width="900" height="900"></canvas><p>Mit <kbd>${fn("karte")}</kbd> schlie\xDFen</p></div>
      <div id="emoterad" hidden></div><div id="taschen" hidden></div><div id="pause" hidden></div><div id="ergebnis" hidden></div>
      <div id="zuschauer" hidden><small>Du schaust zu bei</small><b></b><span>Mausklick wechselt die Person</span><button data-t="raus">Zum Men\xFC</button></div>
      <div id="fps"></div>`,this.zusehen=!1,this.rueck=0,this.w.hidden=!1,this.w.dataset.phase="lobby",this.w.dataset.waffe="",this.kartenbild=e.insel.kartenbild(1024),this.w.onclick=n=>{let s=n.target.closest("[data-t]")?.dataset.t;s&&(We("klick"),this.gezogen||this.knopf(s,n.target.closest("[data-t]")))}}ende(){this.w.hidden=!0,this.w.innerHTML="",this.s=null}schreibt(){return/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)&&document.activeElement.type!=="range"}offen(){return["#pause","#ergebnis","#taschen"].some(e=>Ne(e,this.w)&&!Ne(e,this.w).hidden)}sperrt(){return this.offen()}phase(e){this.w.dataset.phase=e}warten(e){let t=Ne("#wartet p",this.w);t&&(t.textContent=e.rest>.4?`Start in ${Math.ceil(e.rest)} Sekunden \xB7 ${e.dabei} dabei, ${this.m.modus==="duell"?"sonst springt ein Bot ein":`Bots f\xFCllen auf ${e.plaetze} auf`}`:"Das Luftschiff legt ab")}geloest(){!this.fertig&&!this.offen()&&Ne("#grosskarte",this.w)?.hidden?this.pause(!0):this.offen()||this.pause(!0)}escape(){Ne("#pause",this.w).hidden?Ne("#taschen",this.w).hidden?this.pause(!0):this.inventar():this.pause(!1)}pause(e){let t=Ne("#pause",this.w);this.fertig||(t.hidden=!e,e?(t.innerHTML=`<div class="tafel"><h2>Pause</h2><p>Das Match l\xE4uft weiter.</p><button class="gross" data-t="weiter">Weiterspielen</button><button data-t="regler">Einstellungen</button><button data-t="raus">Match verlassen</button>
        <dl>${ol.flatMap(([,n])=>n).map(([n,s])=>`<dt>${lt(ns(n).map(ll).join(" / "))}</dt><dd>${s}</dd>`).join("")}</dl></div>`,document.pointerLockElement&&document.exitPointerLock()):this.s.fangen())}knopf(e,t){if(e==="weiter"&&this.pause(!1),e==="raus"&&this.netz.sagen({a:"verlassen"}),e==="regler"&&this.wege.regler(),e==="nochmal"&&(this.wege.nochmal=!0,this.netz.sagen({a:"verlassen"})),e==="zusehen"&&(Ne("#ergebnis",this.w).hidden=!0,this.zusehen=!0,this.s.fangen()),e==="fach"){let n=+t.dataset.i;this.fach=this.fach===n?void 0:n,this.taschenBild()}e==="ablegen"&&this.ablegen()}inventarOffen(){let e=Ne("#taschen",this.w);return!!e&&!e.hidden}ablegen(){let e=this.ueber??this.fach;e===void 0||!this.s.ich?.inv[e]||(this.netz.sagen({a:"weg",i:e}),We("nehmen"),this.fach=void 0)}inventar(){let e=Ne("#taschen",this.w);this.s.ich&&(e.hidden=!e.hidden,this.fach=void 0,e.hidden?this.s.fangen():(document.exitPointerLock(),this.taschenBild()),e.onpointerdown=t=>{let n=t.target.closest("[data-i]"),s=n&&+n.dataset.i;if(!n||!this.s.ich.inv[s])return;let r=t.clientX,a=t.clientY,o=null,l=h=>{!o&&Math.hypot(h.clientX-r,h.clientY-a)>6&&(o=n.querySelector("img").cloneNode(),o.className="schleppt",e.append(o)),o&&(o.style.left=h.clientX+"px",o.style.top=h.clientY+"px")},c=h=>{if(removeEventListener("pointermove",l),removeEventListener("pointerup",c),!o)return;o.remove(),this.gezogen=!0,setTimeout(()=>{this.gezogen=!1},30);let u=document.elementFromPoint(h.clientX,h.clientY),f=u?.closest("[data-i]");f&&+f.dataset.i!==s?this.netz.sagen({a:"tausch",x:s,y:+f.dataset.i}):u?.closest(".tafel")||this.netz.sagen({a:"weg",i:s}),this.fach=void 0};addEventListener("pointermove",l),addEventListener("pointerup",c)},e.onpointerover=t=>{let n=t.target.closest("[data-i]");this.ueber=n?+n.dataset.i:void 0},this.ueber=void 0)}taschenBild(){let e=this.s.ich;if(!e)return;let t=e.inv[this.fach??(e.slot?e.slot-1:0)],n=t&&St[t[0]];Ne("#taschen",this.w).innerHTML=`<div class="tafel"><h3>Ressourcen</h3><ul>${ys.map((s,r)=>`<li><img src="bilder/mat_${s}.webp" alt=""><b>${e.mat[r]}</b></li>`).join("")}${Lg.map((s,r)=>`<li title="${Ko[s][0]}"><img src="bilder/mun_${s}.webp" alt=""><b>${e.mun[r]}</b></li>`).join("")}</ul>
      <div class="einzel">${t?`<h2 style="color:${n?Un[t[1]].farbe:"#fff"}">${lt(Ha(t[0]))}</h2><small>${n?`${Un[t[1]].name} \xB7 Schaden ${Math.round(n.schaden*(n.kugeln||1)*(1+t[1]*.06))} \xB7 Magazin ${n.magazin} \xB7 ${(1/n.takt).toFixed(1).replace(".",",")} Schuss je Sekunde`:`Heilt in ${Ss[t[0]]?.zeit} Sekunden`}</small>`:"<h2>Leeres Fach</h2><small>Hebe drau\xDFen eine Waffe auf</small>"}</div>
      <div class="faecher">${e.inv.map((s,r)=>`<button data-t="fach" data-i="${r}" class="${this.fach===r?"an":""}" style="--s:${s&&St[s[0]]?Un[s[1]].farbe:"#4a5a80"}"><kbd>${fn("slot"+(r+1))}</kbd>${s?`<img src="bilder/${s[0]}.webp" alt="${lt(Ha(s[0]))}" draggable="false"><b>${St[s[0]]?s[2]:"\xD7"+s[2]}</b>`:""}</button>`).join("")}</div>
      <p>Ziehen tauscht die F\xE4cher. Nach drau\xDFen ziehen oder <kbd>${fn("ablegen")}</kbd> l\xE4sst den Gegenstand fallen. <kbd>${fn("inventar")}</kbd> schlie\xDFt.</p></div>`}rad(e){let t=Ne("#emoterad",this.w);if(!(!t||this.fertig)){if(e){this.radOffen=!0,this.radx=this.rady=0,this.radwahl=-1;let n=this.wege.konto().ausruestung.emotes;t.innerHTML=n.map((s,r)=>{let a=r/6*Math.PI*2-Math.PI/2;return`<span style="left:${50+Math.cos(a)*36}%;top:${50+Math.sin(a)*36}%">${s?`<img src="bilder/${s}.webp" alt=""><b>${lt(tt[s].name)}</b>`:"<b>leer</b>"}</span>`}).join(""),t.hidden=!1}else if(this.radOffen){this.radOffen=!1,t.hidden=!0;let n=this.wege.konto().ausruestung.emotes[this.radwahl];n&&this.netz.sagen({a:"emote",id:n})}}}radMaus(e,t){this.radx=Math.max(-120,Math.min(120,this.radx+e)),this.rady=Math.max(-120,Math.min(120,this.rady+t)),Math.hypot(this.radx,this.rady)>28&&(this.radwahl=(Math.round((Math.atan2(this.rady,this.radx)+Math.PI/2)/(Math.PI/3))+6)%6),[...Ne("#emoterad",this.w).children].forEach((n,s)=>n.classList.toggle("an",s===this.radwahl))}karte(){let e=Ne("#grosskarte",this.w);e.hidden=!e.hidden,e.hidden||this.karteMalen(Ne("canvas",e),0,0,this.umkreis(),!0)}umkreis(){return this.s.welt.art==="arena"?80:st}karteMalen(e,t,n,s,r){let a=e.getContext("2d"),o=e.width,l=o/(s*2),c=1024/(st*2),h=this.s,u=(y,b)=>[(y-t)*l+o/2,(b-n)*l+o/2];a.setTransform(1,0,0,1,0,0),a.fillStyle="#17607f",a.fillRect(0,0,o,o),a.drawImage(this.kartenbild,(t-s+st)*c,(n-s+st)*c,s*2*c,s*2*c,0,0,o,o);let f=h.sturm;if(f&&h.phase!=="lobby"&&!["uebung","duell"].includes(this.m.modus)){let[y,b]=u(f.x,f.z),[g,_]=u(f.x2,f.z2);a.fillStyle="rgba(88,44,190,.34)",a.beginPath(),a.rect(0,0,o,o),a.moveTo(y+Math.max(0,f.r*l),b),a.arc(y,b,Math.max(0,f.r*l),0,7,!0),a.fill(),a.lineWidth=r?3:2,a.strokeStyle="#b79bff",a.beginPath(),a.arc(y,b,Math.max(0,f.r*l),0,7),a.stroke(),a.strokeStyle="#fff",a.beginPath(),a.arc(g,_,Math.max(0,f.r2*l),0,7),a.stroke();let M=h.zentrum;Math.hypot(M.x-f.x2,M.z-f.z2)>f.r2&&(a.setLineDash([6,5]),a.beginPath(),a.moveTo(...u(M.x,M.z)),a.lineTo(g,_),a.stroke(),a.setLineDash([]))}if(h.flug){let y=h.flug[3],[b,g]=u(h.flug[0],h.flug[2]);a.strokeStyle="#ffd24a",a.lineWidth=3,a.setLineDash([9,7]),a.beginPath(),a.moveTo(b,g),a.lineTo(b+Math.sin(y)*2e3,g+Math.cos(y)*2e3),a.stroke(),a.setLineDash([]),a.fillStyle="#ffd24a",a.beginPath(),a.arc(b,g,6,0,7),a.fill()}for(let y of h.kapseln.values())if(y.voll){let[b,g]=u(y.x,y.z);a.fillStyle="#59e0ff",a.fillRect(b-3,g-3,6,6)}let d=h.leute.get(this.m.id),v=d?.team??h.briefe.get(this.m.id)?.team;if(h.jagd&&this.jagdKarte(a,u,r),ws[this.m.modus][1]>1){for(let y of h.leute.values())if(y.team===v&&y.id!==this.m.id){let[b,g]=u(y.x,y.z);a.fillStyle="#7dff9a",a.beginPath(),a.arc(b,g,r?7:5,0,7),a.fill()}}if(r){a.font="600 19px Bahnschrift, sans-serif",a.textAlign="center",a.lineWidth=5,a.strokeStyle="rgba(10,18,36,.85)";let y=new Set(zr.slice(0,bh(this.wege.konto()?.stat.splitter)).map(b=>b.id));for(let b of h.welt.orte)if(!b.geheim){let[g,_]=u(b.x,b.z);a.fillStyle=y.has(b.id)?"#ffd24a":"#fff",a.strokeText(b.name,g,_),a.fillText(b.name,g,_)}}let x=h.zentrum,[m,p]=u(x.x,x.z);a.save(),a.translate(m,p),a.rotate(Math.PI-h.gier),a.fillStyle="#fff",a.strokeStyle="#0c1630",a.lineWidth=2,a.beginPath(),a.moveTo(0,-11),a.lineTo(8,8),a.lineTo(0,4),a.lineTo(-8,8),a.closePath(),a.fill(),a.stroke(),a.restore()}text(e,t){if(this.alt[e]!==t){this.alt[e]=t;let n=Ne(e,this.w);n&&(n.textContent=t)}}stil(e,t,n){let s=e+t;if(this.alt[s]!==n){this.alt[s]=n;let r=Ne(e,this.w);r&&r.style.setProperty(t,n)}}bild(e,t,n){this.uhr=(this.uhr||0)-t,this.fpsz=(this.fpsz||60)*.95+1/Math.max(t,.001)*.05,this.streu=Math.max(0,(this.streu||0)-t*3.4);let s=e.ich,r=e.sturm;if(e.phase==="flug"&&!e.flug?.[4]&&e.k.modus==="fuss"&&s&&(e.phase="kampf",this.phase("kampf")),this.kompass(e.gier),this.zahlenBewegen(t,e.kamera),this.stil("#sturmrand","opacity",n?"1":"0"),this.schaden=Math.max(0,(this.schaden||0)-t*1.8),this.stil("#schadenrand","opacity",this.schaden.toFixed(2)),this.w.classList.toggle("schiff",!!e.flug?.[4]),this.w.classList.toggle("tot",!s),s){let y=s.slot?s.inv[s.slot-1]:null,b=y&&St[y[0]],g=b?.fern&&e.zoom>.6;this.w.classList.toggle("fern",!!g);let _=Math.hypot(e.k.vx,e.k.vz),M=b?.kreuz,E=M?YM(M,e,_,this.streu):b?b.streu*380*(1-e.zoom*.45)+_*1.2+(e.k.boden?0:9)+this.streu*26:5;this.w.classList.toggle("eckig",!!M),this.stil("#kreuz","--sp",Math.min(M?M[0]*2727:46,E).toFixed(1)+"px"),this.stil("#kreuz","display",e.k.modus==="fuss"&&!s.sitz&&!g&&e.phase!=="ende"?"block":"none");let R=s.la?["L\xE4dt nach",s.la]:s.he?[Ss[y?.[0]]?.name||"",s.he]:null,S=Ne("#fortschritt",this.w);S.style.display=R?"block":"none",R&&(Ne(".v",S).style.strokeDashoffset=107*(1-R[1]),this.text("#fortschritt b",R[0]))}else this.stil("#kreuz","display","none"),this.w.classList.remove("fern"),Ne("#fortschritt",this.w).style.display="none";if(e.jagd&&this.zieleBewegen(e),this.rueck>0&&(this.rueck-=t,this.text("#rueckkehr b",String(Math.max(1,Math.ceil(this.rueck))))),this.uhr>0)return;this.uhr=.1,e.jagd&&this.jagdBild(e),this.text("#h-lebend",String(e.n||"")),r&&this.text("#h-sturm b",r.nr<0||r.rest>990||["uebung","duell"].includes(this.m.modus)||e.jagd&&r.nr>2?"\u2013":`${Math.floor(r.rest/60)}:${String(Math.floor(r.rest%60)).padStart(2,"0")}`),Ne("#h-sturm",this.w).classList.toggle("zieht",!!r?.zieht);let a=e.zentrum;this.karteMalen(Ne("#mini canvas",this.w),a.x,a.z,e.k.modus==="luft"||e.flug?.[4]?260:e.welt.art==="arena"?52:95,!1),Ne("#grosskarte",this.w).hidden||this.karteMalen(Ne("#grosskarte canvas",this.w),0,0,this.umkreis(),!0);let o=Tm(a.x,a.y,a.z,e.welt.orte);this.text("#ortsname",o?.name||""),o&&e.k.modus==="fuss"&&s&&this.ort!==o.id&&(this.ort=o.id,this.ansage(o.name,o.geheim?"Geheimer Ort entdeckt":"")),this.stil("#fps","display",Xe().fps?"block":"none"),Xe().fps&&this.text("#fps",`${Math.round(this.fpsz)} FPS \xB7 ${wt(e.buehne.r.info.render.triangles/1e3)}k Dreiecke`);let l=Ne("#zuschauer",this.w);if(l.hidden=!!s||!this.zusehen||e.phase==="ende",!s){this.text("#zuschauer b",e.briefe.get(e.zu)?.name||"");return}if(this.text(".schild b",String(s.sch)),this.text(".herz b",String(s.l)),this.stil(".schild i","width",s.sch+"%"),this.stil(".herz i","width",s.l+"%"),this.w.classList.toggle("schwach",s.l<30),this.text("#h-aus",String(s.aus)),ys.forEach((y,b)=>{this.text(`[data-s=${y}] b`,String(s.mat[b]))}),this.w.classList.toggle("baut",!!e.bau),e.bau){for(let y of this.w.querySelectorAll("#baum span"))y.classList.toggle("an",y.dataset.f===e.bau);for(let y of this.w.querySelectorAll("#stoffe span"))y.classList.toggle("an",y.dataset.s===e.baustoff)}this.text("#tipp",e.umbau?`${e.umbau.t.form==="rampe"?`Mit ${fn("feuer")} den Weg nach oben ziehen \xB7 ${fn("drehen")} dreht`:`Mit ${fn("feuer")} Felder w\xE4hlen`} \xB7 ${Xe().umbauLos?"Loslassen \xFCbernimmt":fn("bestaetigen")+" best\xE4tigt"} \xB7 ${fn("zurueckbau")} setzt zur\xFCck`:e.bau?`${fn("setzen")} setzt \xB7 ${fn("drehen")} dreht \xB7 ${fn("material")} Material \xB7 ${fn("bearbeiten")} bearbeitet \xB7 ${fn("modus")} beendet`:e.flug?.[4]?"Leertaste: Abspringen":e.k.modus==="luft"?e.k.gleiter?"Umsehen und mit W zum Ziel steuern":"Leertaste \xF6ffnet den Gleiter":s.sitz?"Leertaste bremst \xB7 Umschalt beschleunigt \xB7 "+fn("nutzen")+" steigt aus":"");let c=JSON.stringify([s.slot,s.inv]);if(c!==this.invalt){this.invalt=c;for(let y of this.w.querySelectorAll("#slots span")){let b=+y.dataset.i,g=b?s.inv[b-1]:["hacke"],_=Ne("img",y);y.classList.toggle("an",b===s.slot);let M=b?g?`bilder/${g[0]}.webp`:"":`bilder/${this.wege.konto().ausruestung.picke}.webp`;_.style.visibility=M?"visible":"hidden",M&&_.getAttribute("src")!==M&&(_.src=M),y.style.setProperty("--s",b&&g?St[g[0]]?Un[g[1]].farbe:"#3f8fe8":"#4a5a80"),Ne("b",y).textContent=b&&g?St[g[0]]?g[2]:"\xD7"+g[2]:""}Ne("#taschen",this.w).hidden||this.taschenBild()}let h=s.slot?s.inv[s.slot-1]:null,u=h&&St[h[0]];this.text("#munition b",u?String(h[2]):""),this.text("#munition span",u?String(s.mun[Lg.indexOf(u.mun)]):"");let f=e.ziel=e.greifbar(),d=Ne("#griff",this.w);if(d.style.display=f&&!e.bau&&!e.umbau?"flex":"none",f){let y=f.o&&St[f.o.art],b=y&&!s.inv.includes(null),g=f.o?.art&&f.stufe!==void 0&&!f.o.puffer?`bilder/${f.o.art}.webp`:"";this.text("#griff b",f.text),this.text("#griff small",y?Un[f.stufe].name+(b?" \xB7 tauscht gegen "+Ha((s.inv[(s.slot||1)-1]||["Waffe"])[0]):" \xB7 Aufheben"):f.o?.art&&!f.o.puffer?"Aufheben":"");let _=Ne("img",d);_.style.display=g?"":"none",g&&_.getAttribute("src")!==g&&(_.src=g),d.style.setProperty("--s",f.stufe!=null?Un[f.stufe].farbe:"#7f93bd")}let v=s.sitz&&e.wagen.get(s.sitz[0]);this.stil("#tacho","display",v?"block":"none"),v&&(this.text("#tacho b",String(Math.round(Math.abs(v.tempo)*3.6))),this.stil("#tacho i","width",100*Math.max(0,v.hp)/Qn[v.art].hp+"%"));let x=e.zuletztTeil,m=x&&e.zeit-x.zeit<2.5?e.raum.teile.get(x.id)?.t:null,p=Ne("#teilleben",this.w);p.style.display=m?"block":"none",m&&(ui.set(m.x,m.y+1.5,m.z).project(e.kamera),p.style.left=(ui.x*.5+.5)*100+"%",p.style.top=(-ui.y*.5+.5)*100+"%",ui.z>1&&(p.style.display="none"),x.max=Math.max(x.max||0,m.hp,150),Ne("i",p).style.width=100*m.hp/x.max+"%")}teil(){}kompass(e){let t=Ne("#kompass .band",this.w),n=((180-e*180/Math.PI)%360+360)%360;t.childElementCount||(t.innerHTML=Array.from({length:73},(s,r)=>{let a=((r-12)*15+720)%360;return`<span>${{0:"N",45:"NO",90:"O",135:"SO",180:"S",225:"SW",270:"W",315:"NW"}[a]||(a%45?a:"")}</span>`}).slice(0,49).join("")),t.style.transform=`translateX(${-(n/15+12)*44+220-22}px)`}wieder(e){let t=Ne("#rueckkehr",this.w);t.hidden=!e||!!this.fertig,this.rueck=e,this.text("#rueckkehr span","Du fliegst gleich wieder ein. Deine Splitter liegen am Boden.")}jagdKarte(e,t,n){let s=this.s.jagd,r=(o,l,c,h)=>{e.fillStyle=c,e.strokeStyle="#0c1630",e.lineWidth=2,e.beginPath(),e.moveTo(o,l-h),e.lineTo(o+h*.75,l),e.lineTo(o,l+h),e.lineTo(o-h*.75,l),e.closePath(),e.fill(),e.stroke()},a=n?13:9;for(let[,o,,l]of s.s)r(...t(o,l),"#6fd2ff",a);!s.k&&s.n>=Ji.splitter&&r(...t(0,0),"#ffd24a",a*1.5),s.k&&r(...t(s.k[1],s.k[3]),s.k[0]&&!s.k[5]?"#ff6a5c":"#ffd24a",a*1.5)}zeitform(e){return`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`}jagdBild(e){let t=e.jagd,n=Ne("#jagd",this.w),s=t.k,r=s&&s[5],a=s&&s[0]?e.briefe.get(s[0])?.name:"",o=ws[this.m.modus][1]>1;n.hidden=e.phase==="flug"&&!!e.flug?.[4];let l=s?s[0]===this.m.id?s[4]?"Zu Fu\xDF weiter, sonst z\xE4hlt die Zeit nicht":"Halte die Krone":r?"Besch\xFCtze die Krone":s[0]?`${a||"Jemand"} tr\xE4gt die Krone`:"Die Krone liegt am Boden":t.f>0?"Die Krone wird geschmiedet":t.n>=Ji.splitter?"Zum Kronenbrunnen in Kronstadt":"Sammle drei Kronensplitter",c=`<div class="kopfzeile"><b>${lt(l)}</b><small>${this.zeitform(t.r)}</small></div>`+(s?`<div class="zeile ${r?"an":""}"><span>${o?"Dein Team":"Du"}</span><div class="strich"><i style="width:${Math.min(100,100*t.z/Ji.halten)}%"></i></div><b>${Math.floor(t.z)} / ${Ji.halten} s</b></div>${t.gn?`<div class="zeile er"><span>${lt(t.gn)}</span><div class="strich"><i style="width:${Math.min(100,100*t.g/Ji.halten)}%"></i></div><b>${Math.floor(t.g)} s</b></div>`:""}`:`<div class="splitter">${Array.from({length:Ji.splitter},(h,u)=>`<i class="${u<t.n?"da":""}"></i>`).join("")}</div>${t.f>0?`<div class="strich"><i style="width:${t.f*100}%"></i></div>`:""}`);c!==this.jagdalt&&(this.jagdalt=c,n.innerHTML=c)}zieleBewegen(e){let t=e.jagd,n=Ne("#ziele",this.w),s=e.zentrum,r=[];if(e.ich&&e.phase!=="ende"&&!e.flug?.[4])if(t.k){if(t.k[0]!==this.m.id){let a=t.k[0]&&e.leute.get(t.k[0]);r.push([a?a.x:t.k[1],(a?a.y:t.k[2])+3,a?a.z:t.k[3],t.k[0]&&!t.k[5]?"jagen":"gold","krone"])}}else if(t.n>=Ji.splitter)r.push([0,e.welt.g.hoehe(0,0)+5.6,0,"gold","krone"]);else for(let a of[...t.s].sort((o,l)=>Math.hypot(o[1]-s.x,o[3]-s.z)-Math.hypot(l[1]-s.x,l[3]-s.z)).slice(0,3))r.push([a[1],a[2]+2.1,a[3],"blau","punkt"]);for(;n.childElementCount<r.length;)n.append(document.createElement("span"));[...n.children].forEach((a,o)=>{let l=r[o];if(a.hidden=!l,!l)return;ui.set(l[0],l[1],l[2]).project(e.kamera);let c=ui.z>1,h=c?-ui.x:ui.x,u=c?-.8:ui.y;c&&Math.abs(h)<.9&&(h=h<0?-.93:.93),h=Math.max(-.93,Math.min(.93,h)),u=Math.max(-.35,Math.min(.74,u)),a.style.transform=`translate(${((h*.5+.5)*innerWidth).toFixed(1)}px,${((-u*.5+.5)*innerHeight).toFixed(1)}px) translate(-50%,-50%)`;let f=`${l[3]}|${Math.round(Math.hypot(l[0]-s.x,l[2]-s.z))} m`;a.dataset.t!==f&&(a.dataset.t=f,a.className=l[3],a.innerHTML=`${l[4]==="krone"?qe("krone"):"<i></i>"}<b>${f.split("|")[1]}</b>`)})}duell(e){let t=Ne("#duell",this.w);t.hidden=!1,this.zusehen=!1,t.innerHTML=`<span class="du"><b>${e.ich}</b>Du</span><small>Runde ${e.nr}<br>bis ${e.ziel} Siege</small><span class="er"><b>${e.er}</b>Gegner</span>`,this.ansage("Runde "+e.nr,`Kampf in ${Math.round(e.vorlauf)} Sekunden, jetzt schon bauen`)}duellpunkt(e){Ne("#duell .du b",this.w).textContent=e.ich,Ne("#duell .er b",this.w).textContent=e.er,this.ansage(e.gewonnen?"Runde gewonnen":"Runde verloren",`${e.ich} zu ${e.er}`,e.gewonnen?"gut2":"")}schuss(){this.streu=Math.min(1,(this.streu||0)+.45)}treffer(e){let t=Ne("#treffer",this.w);t.className="",t.offsetWidth,t.className=e.tot?"an tot":e.kopf?"an kopf":"an";let n=document.createElement("b");n.textContent=e.n,n.className=e.kopf?"kopf":e.schild?"schild":"",Ne("#zahlen",this.w).append(n),(this.zl||=[]).push({e:n,p:[e.p[0]+(Math.random()-.5)*.7,e.p[1]+.2,e.p[2]+(Math.random()-.5)*.7],t:.9})}zahlenBewegen(e,t){this.zl=(this.zl||[]).filter(n=>(n.t-=e,n.t<=0?(n.e.remove(),!1):(n.p[1]+=e*.9,ui.set(...n.p).project(t),n.e.style.display=ui.z>1?"none":"",n.e.style.left=(ui.x*.5+.5)*100+"%",n.e.style.top=(-ui.y*.5+.5)*100+"%",n.e.style.opacity=Math.min(1,n.t*3),n.e.style.scale=1+Math.max(0,n.t-.75)*4,!0)))}getroffen(e,t,n){if(this.schaden=Math.min(1,(this.schaden||0)+.35+e.n/80),!e.von)return;let s=Math.atan2(e.von[0]-n.x,e.von[1]-n.z)-t,r=document.createElement("i");r.style.transform=`rotate(${-s}rad)`,Ne("#richtungen",this.w).append(r),setTimeout(()=>r.remove(),1100)}zeile(e,t,n){let s=document.createElement("div");s.innerHTML=t;let r=Ne(e,this.w);if(r){for(r.append(s);r.childElementCount>6;)r.firstChild.remove();setTimeout(()=>s.remove(),n)}}punkte(e){this.zeile("#punktzeilen",`<b>+${e.p}</b> ${lt(e.text)}`,3200)}ernte(e){this.zeile("#ernte",`<img src="bilder/mat_${e.s}.webp" alt=""><b class="${e.punkt?"p":""}">+${e.n}</b>`,800)}meldung(e){St[e.art]?this.ansageKlein(Ha(e.art),Un[e.stufe]):this.zeile("#ernte",`<img src="bilder/${e.art}.webp" alt=""><b>+${e.menge}</b>`,1100)}meldetext(e){this.ansageKlein(e,Un[2])}ansageKlein(e,t){this.zeile("#punktzeilen",`<b style="color:${t.farbe}">${lt(e)}</b> ${t.id&&St,""}`,1600)}ansage(e,t,n=""){let s=Ne("#ansage",this.w);s&&(s.className="",s.offsetWidth,s.className="an "+n,Ne("b",s).textContent=e,Ne("span",s).textContent=t)}aus(e){let t={sturm:"im Sturm",sturz:"beim Sturz",hacke:"mit der Spitzhacke",fahrzeug:"mit dem Fahrzeug",verlassen:"hat das Match verlassen"},n=this.m.id,s=St[e.art]?`mit ${St[e.art].name}`:t[e.art]||"";this.zeile("#meldungen",e.von?`<b class="${e.von===n?"ich":""}">${lt(e.vonname)}</b> hat <b class="${e.id===n?"ich":""}">${lt(e.name)}</b> ausgeschaltet <small>${lt(s)}</small>`:e.art==="verlassen"?`<b>${lt(e.name)}</b> ${s}`:`<b class="${e.id===n?"ich":""}">${lt(e.name)}</b> schied ${s} aus`,5200),e.von===n&&this.ansage(`${e.name} ausgeschaltet`,`${e.kopf?"Kopftreffer \xB7 ":""}+100 Punkte`,"gut")}sieg(e,t){this.ansage(t?this.m.modus==="duell"?"Duell gewonnen!":"Sturmkrone gewonnen!":"Match vorbei",t?this.m.modus==="duell"?"Das Duell geh\xF6rt dir!":this.s.jagd?"Der Sturm weicht vor der Krone zur\xFCck":"Alle anderen sind raus. Die Insel geh\xF6rt dir!":`Gewonnen: ${e.namen.join(", ")}`,t?"krone":""),this.w.classList.add("siegt")}spielpass(e){this.pass=e}passzeile(){let e=this.pass;if(!e?.plus)return"";let t=e.stufe>=hl,n=e.ep-ul(e.stufe),s=e.stufe>e.vorher,r=e.neu.map(a=>a.id?`<li style="--s:${Un[tt[a.id].stufe].farbe}"><img src="bilder/${a.id}.webp" alt=""><b>${lt(tt[a.id].name)}</b><small>Stufe ${a.stufe}</small></li>`:`<li style="--s:${Un[3].farbe}"><span>${qe("punkt")}</span><b>${wt(a.punkte)} Punkte</b><small>Stufe ${a.stufe}</small></li>`).join("");return`<div class="passlohn"><div class="kopf"><b>${qe("pass")} Spielpass Stufe ${e.stufe}${s?" <em>Neue Stufe!</em>":""}</b><span>+${wt(e.plus)} EP</span></div><div class="epbalken"><i style="width:${t?100:100*n/Ks}%"></i></div>${r?`<ul>${r}</ul>`:""}${!e.da&&e.an&&s?"<small>Mit dem Spielpass bekommst du daf\xFCr Belohnungen.</small>":""}</div>`}ergebnis(e){let t=e.stat,n=Ne("#ergebnis",this.w);this.fertig=e,Ne("#rueckkehr",this.w).hidden=!0,setTimeout(()=>{!this.s||!n.isConnected||(document.pointerLockElement&&document.exitPointerLock(),n.innerHTML=`<div class="tafel ${e.platz===1?"krone":""}"><small>${this.m.modus==="uebung"?"\xDCbungsinsel":"Dein Ergebnis"}</small><h2>${e.platz===1?qe("krone")+" Platz 1":"Platz "+e.platz}</h2>
        <div class="werte"><span><b>${t.ausschaltungen}</b>Ausschaltungen</span><span><b>${wt(t.schaden)}</b>Schaden</span><span><b>${t.schuesse?Math.round(100*t.treffer/t.schuesse):0} %</b>Treffer</span>${this.s.jagd?`<span><b>${t.splitter}</b>Splitter</span><span><b>${Math.round(t.krone)} s</b>Krone getragen</span>`:`<span><b>${t.truhen}</b>Truhen</span><span><b>${t.gebaut}</b>Gebaut</span>`}<span><b>${t.orte}</b>Orte</span></div>
        <p class="lohn">${qe("punkt")} +${wt(t.punkte)} Punkte</p>${this.passzeile()}<button class="gross" data-t="nochmal">Noch ein Match</button>${e.platz>1?'<button data-t="zusehen">Weiter zusehen</button>':""}<button data-t="raus">Zum Men\xFC</button></div>`,n.hidden=!1,Ne("#pause",this.w).hidden=!0)},e.platz===1?6500:2200)}},ui=new I,YM=([i,e],t,n,s)=>.88*innerHeight*.5*Math.tan(i*((1-t.zoom*.45)*(1+e*(n*.1+(t.k.boden?0:.8)-(t.k.duck?.3:0)))+s*.22))/Math.tan(t.kamera.fov*Math.PI/360);var Or=Object.fromEntries(Un.map((i,e)=>[e,i])),KM=[["spielen","Spielen","spielen"],["shop","Item-Shop","shop"],["spielpass","Spielpass","pass"],["spind","Spind","spind"],["sammlung","Sammlung","sammlung"],["aufgaben","Herausforderungen","ziel"],["statistik","Statistiken","statistik"],["regler","Einstellungen","regler"],["entwickler","Entwickler","code"]],ZM={krone:"Die Sturmkrone ist zerbrochen. Sammle drei Splitter, schmiede sie in Kronstadt und halte die Krone 90 Sekunden. Wer ausscheidet, fliegt wieder ein.",kronentrupp:"Kronenjagd zu viert. Eure Kronenzeit z\xE4hlt zusammen.",solo:"Alle gegen alle. 100 starten, eine Person tr\xE4gt die Krone.",duo:"Zu zweit gegen 49 andere Paare.",trupp:"Vier in einem Team gegen 24 andere Trupps.",duell:"Eigene Arena, volle Ausr\xFCstung, Bauen an. Wer zuerst f\xFCnf Runden gewinnt, siegt.",schnell:"Kleiner Sturm, Startwaffen, sofort Aktion.",uebung:"Ohne Sturm und ohne Ausscheiden bauen, fahren und schie\xDFen \xFCben."},fl=i=>(i*100).toFixed(1).replace(".",",")+" %",jM=["Leicht","Normal","Schwer","Gnadenlos"],JM=["shop","spind","sammlung","spielpass","entwickler"],QM=[100,200,300,500,1e3],Kh=class{constructor(e,t,n){Object.assign(this,{netz:e,raum:t,wege:n}),this.w=document.querySelector("#menue"),this.seite="spielen",this.kat="outfit",this.art="outfit",this.probe=null,this.gruppe=null,this.dev="shop",this.stufe=0,this.sicher=null,this.w.addEventListener("click",s=>this.klick(s)),this.w.addEventListener("input",s=>this.wert(s)),this.w.addEventListener("submit",s=>{s.preventDefault(),this.formular(s.target)}),e.auf("lan",s=>{this.lan=s,this.malen()}),e.auf("konto",s=>{let r=this.k;this.k=s,this.malen(r)}).auf("gruppe",s=>{this.gruppe=s.code?s:null,this.seite==="spielen"&&this.malen()}).auf("passda",s=>{We("kauf"),this.raum.funkeln(["#ffc94a","#fff","#72ecff"]);let r=s.neu.length;this.hinweis(r?`Der Spielpass geh\xF6rt dir. ${r} ${r===1?"Belohnung":"Belohnungen"} sofort freigeschaltet`:"Der Spielpass geh\xF6rt dir")}).auf("fehler",s=>{this.hinweis(s.text,!0),We("nein")}).auf("gekauft",s=>{We("kauf"),this.raum.funkeln(),this.anlegen(s.id),this.hinweis(`${tt[s.id].name} geh\xF6rt jetzt dir${tt[s.id].art==="emote"?"":" und ist angezogen"}`)})}hinweis(e,t=!1){let n=document.querySelector("#hinweis");n.textContent=e,n.className="an"+(t?" schlecht":""),clearTimeout(this.hu),this.hu=setTimeout(()=>{n.className=""},3200)}zeigen(e){this.w.hidden=!e,e&&this.malen()}get versatz(){return{shop:.24,spind:.24,sammlung:.24,spielpass:.3,entwickler:.3,spielen:.06}[this.seite]??(this.seite==="spielen"?0:.27)}kachel(e,{preis:t=null,an:n=!1}={}){let s=Or[e.stufe],r=this.k.besitz.includes(e.id),a=this.k.pass.stufen.indexOf(e.id)+1;return`<button class="kachel ${n?"an":""} ${this.probe===e.id?"probe":""}" data-ware="${e.id}" style="--s:${s.farbe}"><img src="bilder/${e.id}.webp" alt="" loading="lazy"><b>${lt(e.name)}</b><small>${n?"Ausger\xFCstet":r?"In Besitz":t!=null?`${qe("punkt")}${t<e.preis?`<s>${wt(e.preis)}</s> `:""}${wt(t)}`:a?`${qe("pass")}Stufe ${a}`:qe("schloss")+(this.k.nicht.includes(e.id)?"Nicht im Shop":s.name)}</small></button>`}malen(){if(this.w.hidden||!this.k)return;let e=this.k,t=document.activeElement,n=t?.closest?.("#menue")&&t.name,s=n?t.value:null,r=this.w.querySelector(".rollt")?.scrollTop,a=this.frisch?[]:[...this.w.querySelectorAll("form input[name]")].filter(c=>c.value!==c.defaultValue).map(c=>[c.name,c.value]);this.frisch=!1,this.w.dataset.seite=this.seite,this.w.innerHTML=`<header><h1>${qe("krone")}<span>STURM<em>KRONE</em></span></h1><nav aria-label="Hauptmen\xFC">${KM.map(([c,h,u])=>`<button data-seite="${c}" title="${h}" ${c===this.seite?'aria-current="page"':""}>${qe(u)}<span>${h}</span></button>`).join("")}</nav>
      <div class="konto"><b>${lt(e.name)}</b><span class="punkte">${qe("punkt")}${e.entwickler?"Unbegrenzt":wt(e.punkte)}</span></div></header><main>${this["s_"+this.seite](e)}</main>`;let o=this.w.querySelector(".rollt");o&&r&&(o.scrollTop=r);for(let[c,h]of a){let u=this.w.querySelector(`form input[name="${c}"]`);u&&(u.value=h)}if(n){let c=this.w.querySelector(`[name="${n}"]`);c&&(c.type!=="range"&&(c.value=s),c.focus())}let l=JM.includes(this.seite)?this.probe:null;this.raum.zeigen(e.ausruestung,l)}s_spielen(e){let t=Xe(),n=this.gruppe,s=e.aufgaben,r=t.modus==="duell",a=n&&!n.leitung,o=r&&n?.leute.length===2;return`<section class="start"><div class="modi" role="radiogroup" aria-label="Spielmodus">${Object.entries(ws).map(([l,[c,h]])=>`<button role="radio" aria-checked="${t.modus===l}" data-modus="${l}"><b>${c}</b><small>${l==="krone"?"mit Wiederkehr":l==="uebung"?"ohne Wertung":l==="duell"?"Arena":h>1?h+" im Team":"allein"}</small></button>`).join("")}</div>
      <div class="spalte">${this.passkarte(e)}<div class="karte"><h2>${ws[t.modus][0]}</h2><p class="erklaer">${ZM[t.modus]}</p>
      ${t.modus==="uebung"?"":o?'<p class="erklaer">Du spielst gegen deine Gruppe.</p>':`<div class="wahl"><div class="umschalter" role="radiogroup" aria-label="Gegner"><button role="radio" aria-checked="${!!t.privat}" data-privat="1">${r?"Gegen Bot":"Nur Bots"}</button><button role="radio" aria-checked="${!t.privat}" data-privat="0">Echte Spieler</button></div>${t.privat?`<select name="schwere" aria-label="St\xE4rke der Bots">${jM.map((l,c)=>`<option value="${c}" ${+t.schwere===c?"selected":""}>${l}</option>`).join("")}</select>`:""}</div>`}
      <button class="los" data-tu="los" ${a?"disabled":""}>${a?"Warte auf die Leitung":"SPIELEN"}</button></div></div></section>
      <aside class="rechts">${this.insel(e)}<div class="block"><h2>Heute</h2>${s.map(l=>this.aufgabe(l)).join("")}</div>
      <div class="block"><h2>Gruppe</h2>${n?`<p class="gcode">Code <b>${n.code}</b></p><ul class="leute">${n.leute.map(l=>`<li><img src="bilder/${l.outfit}.webp" alt="">${lt(l.name)}</li>`).join("")}</ul><button data-tu="gruppeweg">Gruppe verlassen</button>`:'<form data-f="gruppe"><input name="code" placeholder="Code" maxlength="6" autocomplete="off" aria-label="Gruppencode"><button>Beitreten</button></form><button data-tu="gruppeneu">Neue Gruppe</button>'}</div>
      ${t.privat&&!this.lan?.an?"</aside>":`<div class="block"><h2>Im Heimnetz spielen</h2>${this.lan?.an?`<p class="klein">Am anderen PC im Browser \xF6ffnen:</p>${this.lan.adressen.slice(0,2).map(l=>`<b class="adresse">${lt(l)}</b>`).join("")||'<p class="klein">Dieser PC ist gerade in keinem Netz.</p>'}<button data-tu="lanaus">Schlie\xDFen</button>`:'<p class="klein">L\xE4sst andere aus eurem WLAN mitspielen, zum Beispiel im 1 gegen 1.</p><button data-tu="lanan">\xD6ffnen</button>'}</div></aside>`}`}passlage(e){let t=e.pass,n=np(t.ep),s=n>=hl,r=t.ep-ul(n);return{p:t,stufe:n,ganz:s,hat:r,anteil:s?1:r/Ks}}naechsterSkin(e,t=0){let n=e.pass.stufen;for(let s=t;s<n.length;s++)if(tt[n[s]]?.art==="outfit"&&!e.besitz.includes(n[s]))return n[s];return n.findLast(s=>tt[s]?.art==="outfit")||n.find(s=>tt[s])||null}passkarte(e){let{p:t,stufe:n,ganz:s,hat:r,anteil:a}=this.passlage(e);if(!t.an&&!t.da)return"";let o=this.naechsterSkin(e);return`<button class="passkarte" data-seite="spielpass"><span class="marke">${n}</span><span class="mitte"><b>Spielpass</b><small>${s?"Alle Stufen geschafft":t.da?`${wt(r)} / ${wt(Ks)} EP bis Stufe ${n+1}`:"Skins, Emotes und Fahrzeuge"}</small><i><u style="width:${100*a}%"></u></i></span>${o?`<img src="bilder/${o}.webp" alt="">`:""}</button>`}passkachel(e,t,n,s){let r=n+1,a=r<=s,o=typeof t=="number",l=tt[t]?.art,c=e.pass.da&&a&&t!=null,h=Or[tt[t]?.stufe??(o?3:0)],u=t==null?"":c?`${qe("haken")}Erhalten`:a?`${qe("schloss")}Mit Spielpass`:`${qe("schloss")}Stufe ${r}`;return`<button class="passteil ${l==="outfit"?"skin":""} ${c?"da":""} ${a?"frei":""} ${this.probe&&this.probe===t?"probe":""} ${r===s?"jetzt":""}" ${o||t==null?'data-nichts="1"':`data-ware="${t}"`} style="--s:${h.farbe}"><em>${r}</em>${o?`<span class="muenze">${qe("punkt")}</span>`:t?`<img src="bilder/${t}.webp" alt="" loading="lazy">`:`<span class="muenze leer">${qe("leer")}</span>`}<b>${o?wt(t)+" Punkte":t?lt(tt[t].name):"Leer"}</b><small>${u}</small></button>`}s_spielpass(e){let{p:t,stufe:n,ganz:s,hat:r,anteil:a}=this.passlage(e),o=e.entwickler?0:t.preis,l=o-e.punkte,c=t.stufen.filter(u=>tt[u]?.art==="outfit").length;this.probe||=this.naechsterSkin(e);let h=t.da?`<p class="gehoert">${qe("haken")} Geh\xF6rt dir</p>`:t.an?`<button class="gross" data-tu="passkaufen" ${l>0&&!e.entwickler?"disabled":""}>${o?`${qe("punkt")} ${wt(o)} Punkte`:"Gratis freischalten"}</button>${l>0&&!e.entwickler?`<small>Dir fehlen noch ${wt(l)} Punkte</small>`:""}`:'<p class="erklaer">Gerade nicht im Verkauf.</p>';return`<section class="regal pass rollt"><div class="passkopf"><div class="abzeichen"><small>Stufe</small><b>${n}</b></div><div class="passmitte"><h2>Spielpass</h2><span>${lt(t.titel)}</span><div class="epbalken"><i style="width:${100*a}%"></i></div><small>${s?"Alle Stufen geschafft":`${wt(r)} / ${wt(Ks)} EP bis Stufe ${n+1}`}</small></div><div class="passkauf">${h}</div></div>
      <p class="erklaer">${t.da?"EP bekommst du in jedem gewerteten Match f\xFCr deinen Platz, Ausschaltungen, Splitter und Herausforderungen.":`${c} exklusive Skins und dazu Emotes, Fahrzeuge und mehr. Nichts davon gibt es im Item-Shop. Was du schon erspielt hast, bekommst du beim Kauf sofort.`}</p>
      <div class="passreihe">${t.stufen.map((u,f)=>this.passkachel(e,u,f,n)).join("")}</div></section>${this.detail(e)}`}insel(e){let t=e.stat.splitter||0,n=bh(t),s=zr[n],r=n?zr[n-1]:null,a=r?.ab||0;return`<div class="block inselfrei"><h2>Befreie die Insel <small>${n} / ${zr.length}</small></h2>${r?`<p class="klein">${r.text}</p>`:'<p class="klein">Eine Maschine hat den Sturm geweckt und die Krone zerbrochen. Jeder Splitter dr\xE4ngt ihn zur\xFCck.</p>'}${s?`<div class="aufgabe"><span>N\xE4chster Ort: ${s.name}</span><b>+${s.lohn}</b><div><i style="width:${100*(t-a)/(s.ab-a)}%"></i></div><small>${t-a} / ${s.ab-a} Splitter</small></div>`:'<p class="klein">Alle Orte sind frei.</p>'}</div>`}aufgabe(e){return`<div class="aufgabe ${e.fertig?"fertig":""}"><span>${lt(e.name)}</span><b>${e.fertig?qe("haken"):"+"+e.lohn}</b><div><i style="width:${100*e.stand/e.ziel}%"></i></div><small>${wt(e.stand)} / ${wt(e.ziel)}</small></div>`}kategorien(e){return`<div class="kats">${$f.map(([t,n])=>`<button data-kat="${t}" aria-pressed="${e===t}">${n}</button>`).join("")}</div>`}detail(e){let t=tt[this.probe];if(!t)return'<div class="detail"><p>W\xE4hle links einen Artikel, um ihn anzusehen.</p></div>';let n=Or[t.stufe],s=e.besitz.includes(t.id),r=t.art==="emote"?e.ausruestung.emotes.includes(t.id):e.ausruestung[t.art]===t.id,a=e.pass.stufen.indexOf(t.id)+1,o=!s&&e.nicht.includes(t.id),l=e.entwickler?0:e.angebote.find(c=>c.id===t.id)?.preis??t.preis;return`<div class="detail" style="--s:${n.farbe}"><small>${n.name} \xB7 ${$f.find(c=>c[0]===t.art)[1]}</small><h2>${lt(t.name)}</h2>${t.gang==="felix"?"<p>Mit eigenem Gang und eigener Haltung</p>":t.gruppe?"<p>Tanzt gut im Kreis mit anderen</p>":""}${a?`<p class="nurpass">${qe("pass")} Exklusiv im Spielpass, Stufe ${a}</p>`:""}
      ${o&&!(e.entwickler&&this.seite!=="spielpass")?a?this.seite==="spielpass"?`<p>${a<=np(e.pass.ep)?"Bekommst du sofort, sobald dir der Spielpass geh\xF6rt.":e.pass.da?`Noch ${wt(ul(a)-e.pass.ep)} EP bis zu dieser Stufe.`:`Bekommst du mit Stufe ${a}, wenn dir der Spielpass geh\xF6rt.`}</p>`:`<button class="gross" data-zumpass="${t.id}">Zum Spielpass</button>`:"<p>Gerade nicht im Item-Shop.</p>":s?t.art==="emote"?`<p>Platz im Emoterad:</p><div class="plaetze">${e.ausruestung.emotes.map((c,h)=>`<button data-rad="${h}" class="${c===t.id?"an":""}" title="${lt(tt[c]?.name||"leer")}">${h+1}</button>`).join("")}</div>`:`<button class="gross" data-tu="an" ${r?"disabled":""}>${r?"Angezogen und gespeichert":"Anziehen"}</button>`:`<button class="gross" data-tu="kaufen" ${e.punkte<l&&!e.entwickler?"disabled":""}>${qe("punkt")} ${l?wt(l):"Gratis freischalten"}</button>${e.punkte<l&&!e.entwickler?`<p>Dir fehlen noch ${wt(l-e.punkte)} Punkte</p>`:""}`}
      <p class="dreh">${qe("drehen")} Ziehen dreht, Mausrad zoomt</p></div>`}s_shop(e){let t=Li.filter(r=>r.art===this.kat&&!r.start&&!e.nicht.includes(r.id)).sort((r,a)=>a.stufe-r.stufe),n=Math.floor(e.bis/36e5),s=Math.floor(e.bis%36e5/6e4);return`<section class="regal rollt"><div class="kopf"><h2>Tagesangebote</h2><span>${qe("uhr")} neu in ${n} h ${s} min</span></div>${e.angebote.length?`<div class="kacheln gross">${e.angebote.map(r=>this.kachel(tt[r.id],{preis:r.preis})).join("")}</div>`:'<p class="erklaer">Heute gibt es keine Angebote.</p>'}
      <div class="kopf"><h2>Dauerhafte Sammlung</h2></div>${this.kategorien(this.kat)}${t.length?`<div class="kacheln">${t.map(r=>this.kachel(r,{preis:e.angebote.find(a=>a.id===r.id)?.preis??r.preis})).join("")}</div>`:'<p class="erklaer">Hier ist gerade nichts im Item-Shop.</p>'}</section>${this.detail(e)}`}s_spind(e){let t=e.ausruestung,n=Li.filter(s=>s.art===this.kat&&e.besitz.includes(s.id)).sort((s,r)=>r.stufe-s.stufe);return`<section class="regal rollt"><div class="kopf"><h2>Spind</h2></div>${this.kategorien(this.kat)}<div class="kacheln">${n.map(s=>this.kachel(s,{an:s.art==="emote"?t.emotes.includes(s.id):t[s.art]===s.id})).join("")}</div>
      <div class="kopf"><h2>Ausr\xFCstungssets</h2></div><div class="sets">${[0,1,2,3].map(s=>{let r=e.sets[s];return`<div>${r?`<img src="bilder/${r.a.outfit}.webp" alt=""><b>${lt(r.name)}</b><button data-setladen="${s}">Anlegen</button>`:`<b>Set ${s+1}</b><small>leer</small>`}<button data-setsichern="${s}">${qe("platte")} Aktuelles sichern</button></div>`}).join("")}</div></section>${this.detail(e)}`}s_sammlung(e){let t=Li.filter(s=>s.art===this.kat),n=t.filter(s=>e.besitz.includes(s.id)).length;return`<section class="regal rollt"><div class="kopf"><h2>Sammlung</h2><span>${e.besitz.length} von ${Li.length} gesammelt</span></div>${this.kategorien(this.kat)}<p class="erklaer">${n} von ${t.length} in dieser Kategorie</p><div class="kacheln sammel">${t.map(s=>this.kachel(s)).join("")}</div></section>${this.detail(e)}`}s_aufgaben(e){return`<section class="regal schmal rollt"><div class="kopf"><h2>T\xE4gliche Herausforderungen</h2><span>${qe("uhr")} neu in ${Math.floor(e.bis/36e5)} h</span></div>${e.aufgaben.map(t=>this.aufgabe(t)).join("")}
      <div class="kopf"><h2>So verdienst du Punkte</h2></div><table>${[["Ausschaltung",100],["Kronensplitter gefunden",15],["Sturmkrone geschmiedet",120],["Weitschuss \xFCber 100 m",50],["Sturmkrone gewinnen",300],["Unter den letzten 3",150],["Unter den letzten 10",75],["Unter den letzten 25",40],["Match beendet",25],["Neuer Ort entdeckt",10],["Geheimer Ort entdeckt",60],["Je f\xFCnf Truhen",30]].map(([t,n])=>`<tr><td>${t}</td><td>+${n}</td></tr>`).join("")}</table></section>`}s_statistik(e){let t=e.stat;return`<section class="regal schmal rollt"><div class="kopf"><h2>Statistiken</h2></div><div class="zahlenfeld">${[["Matches",t.matches],["Siege",t.siege],["Siegquote",t.matches?Math.round(100*t.siege/t.matches)+" %":"\u2013"],["Top 10",t.top10],["Kronensplitter",t.splitter||0],["Ausschaltungen",t.ausschaltungen],["Meiste in einem Match",t.meiste],["Je Match",t.matches?(t.ausschaltungen/t.matches).toFixed(1).replace(".",","):"\u2013"],["Trefferquote",t.schuesse?Math.round(100*t.treffer/t.schuesse)+" %":"\u2013"],["Schaden",wt(t.schaden)],["Truhen",t.truhen],["Gebaute Teile",wt(t.gebaut)],["Rohstoffe",wt(t.geerntet)],["Gefahren",wt(t.gefahren)+" m"],["Spielzeit",Math.floor(t.spielzeit/3600)+" h "+Math.floor(t.spielzeit%3600/60)+" min"]].map(([s,r])=>`<span><b>${r}</b>${s}</span>`).join("")}</div><div class="kopf"><h2>Letzte Matches</h2></div>${e.verlauf.length?`<table><tr><th>Platz</th><th>Modus</th><th>Ausschaltungen</th><th>Punkte</th></tr>${e.verlauf.map(s=>`<tr class="${s.platz===1?"gold":""}"><td>${s.platz}</td><td>${ws[s.modus]?.[0]||""}</td><td>${s.aus}</td><td>+${wt(s.punkte)}</td></tr>`).join("")}</table>`:'<p class="erklaer">Noch kein gewertetes Match gespielt.</p>'}</section>`}belegungHoeren(e){let t=e.dataset.aktion,n=+e.dataset.platz;this.belegungEnde?.(),e.textContent="Taste dr\xFCcken",e.classList.add("wartet");let s=l=>{this.belegungEnde(),l!==void 0&&Ig(t,n,l),this.neuRegler(e)},r=l=>{l.preventDefault(),l.stopPropagation(),s(l.code==="Escape"?void 0:l.code==="Delete"?null:l.code)},a=l=>{l.preventDefault(),l.stopPropagation(),s("Maus"+l.button)},o=l=>{l.preventDefault(),l.stopPropagation()};this.belegungEnde=()=>{removeEventListener("keydown",r,!0),removeEventListener("mousedown",a,!0),this.belegungEnde=null,setTimeout(()=>{for(let l of["click","contextmenu","mouseup","auxclick"])removeEventListener(l,o,!0)},120)},setTimeout(()=>{addEventListener("keydown",r,!0),addEventListener("mousedown",a,!0);for(let l of["click","contextmenu","mouseup","auxclick"])addEventListener(l,o,!0)},0)}reglerHtml(){let e=Xe(),t=(r,a,o,l)=>`<label><span>${a}</span><select name="${r}" ${l||""}>${o.map(([c,h])=>`<option value="${c}" ${String(e[r])===String(c)?"selected":""}>${h}</option>`).join("")}</select></label>`,n=(r,a,o,l,c,h=u=>Math.round(u*100)+" %")=>`<label><span>${a}</span><input type="range" name="${r}" min="${o}" max="${l}" step="${c}" value="${e[r]}"><output>${h(e[r])}</output></label>`,s=(r,a)=>`<label class="k"><input type="checkbox" name="${r}" ${e[r]?"checked":""}><span>${a}</span></label>`;return`<div class="stufen" role="radiogroup" aria-label="Grafikstufe">${Object.keys(uh).map(r=>`<button role="radio" aria-checked="${e.stufe===r}" data-grafik="${r}">${r[0].toUpperCase()+r.slice(1)}</button>`).join("")}</div>
      <div class="regler"><fieldset><legend>Bild</legend>${t("fenster","Anzeige",[["fenster","Fenster"],["voll","Vollbild"]])}${n("skala","Aufl\xF6sungsskala",.5,1.5,.05)}${s("automatik","Aufl\xF6sung bei Rucklern automatisch senken")}${t("grenze","Bildratengrenze",[[30,"30"],[60,"60"],[90,"90"],[120,"120"],[144,"144"],[240,"240"],[0,"Keine"]])}${s("vsync","V-Sync (an Bildschirm anpassen)")}${n("blickfeld","Blickfeld",70,110,1,r=>r+"\xB0")}${s("fps","Bildrate anzeigen")}</fieldset>
      <fieldset><legend>Grafik</legend>${t("schatten","Schatten",[[0,"Aus"],[1,"Niedrig"],[2,"Mittel"],[3,"Hoch"],[4,"Episch"],[5,"Maximal"]])}${n("sicht","Sichtweite",120,1100,20,r=>r+" m")}${t("texturen","Texturen",[[128,"Niedrig"],[256,"Mittel"],[512,"Hoch"],[1024,"Episch"],[2048,"Maximal"]])}${t("kanten","Kantengl\xE4ttung",[["aus","Aus"],["fxaa","FXAA"],["msaa","MSAA 4\xD7"],["msaa8","MSAA 8\xD7"]])}${s("nachbearbeitung","Nachbearbeitung mit Leuchten")}${s("verdeckung","Umgebungsverdeckung")}${s("strahlen","Sonnenstrahlen")}${s("spiegel","Echte Spiegelung im Wasser")}${t("himmel","Wolken",[[0,"Einfach"],[1,"R\xE4umlich"],[2,"Fein"],[3,"Maximal"]])}${n("partikel","Partikel",.2,2,.1)}${t("gras","Vegetation",[[0,"Ohne Gras"],[4500,"Wenig"],[14e3,"Mittel"],[4e4,"Viel"],[9e4,"Dicht"],[26e4,"Maximal"]])}${n("detail","Detailentfernung",.5,5,.05)}${t("figuren","Figuren",[[0,"Einfach"],[1,"Mittel"],[2,"Fein"],[3,"Sehr fein"],[4,"Maximal"]])}</fieldset>
      <fieldset><legend>Maus</legend>${n("sensX","Empfindlichkeit X-Achse",.01,1,.001,fl)}${n("sensY","Empfindlichkeit Y-Achse",.01,1,.001,fl)}${n("sensZiel","Beim Zielen",.1,2,.01,fl)}${n("sensFern","Im Zielfernrohr",.1,2,.01,fl)}${n("sensBau","Im Baumodus",.1,3,.05)}${n("sensUmbau","Beim Bearbeiten",.1,3,.05)}${s("umkehren","Senkrechtes Umschauen umkehren")}${s("umbauLos","Bearbeiten beim Loslassen der Maus best\xE4tigen")}</fieldset><fieldset><legend>Klang</legend>${n("gesamt","Lautst\xE4rke",0,1,.05)}${n("effekte","Ger\xE4usche",0,1,.05)}${n("musik","Musik",0,1,.05)}</fieldset></div>
      <div class="kopf"><h2>Tastaturbelegung</h2><button data-tu="tastenneu">Standard wiederherstellen</button></div>
      <div class="belegung">${ol.map(([r,a])=>`<fieldset><legend>${r}</legend>${a.map(([o,l])=>`<div><span>${l}</span>${[0,1].map(c=>`<button data-aktion="${o}" data-platz="${c}">${lt(ll(ns(o)[c]))||"\u2013"}</button>`).join("")}</div>`).join("")}</fieldset>`).join("")}</div>`}s_regler(e){return`<section class="regal breit rollt"><div class="kopf"><h2>Einstellungen</h2><span>${lt(this.wege.karte())}</span></div>${this.reglerHtml()}
      <div class="kopf"><h2>Konto</h2></div><div class="kontofeld"><form data-f="name"><label>Anzeigename<input name="name" value="${lt(e.name)}" maxlength="16" autocomplete="off"></label><button>\xC4ndern</button></form>
      ${e.gesichert?"<p>Dein Konto ist mit Name und Passwort gesichert.</p>":'<form data-f="sichern"><label>Name<input name="neuname" maxlength="16" autocomplete="username"></label><label>Passwort<input name="neupass" type="password" minlength="8" autocomplete="new-password"></label><button>Konto sichern</button></form>'}
      <form data-f="anmelden"><label>Name<input name="altname" maxlength="16" autocomplete="username"></label><label>Passwort<input name="altpass" type="password" autocomplete="current-password"></label><button>Anmelden</button></form></div></section>`}frage(e,t,n){return this.sicher===e?`<button class="warnung" data-sicher="${e}">${n}</button>`:`<button data-frage="${e}">${t}</button>`}devshop(e){let t=Li.filter(o=>o.art===this.kat&&!o.start).sort((o,l)=>l.stufe-o.stufe),n=o=>!e.nicht.includes(o.id),s=o=>e.pass.stufen.indexOf(o.id)+1,r=t.filter(n).length,a=Li.filter(o=>!o.start);return`<p class="erklaer">Klicke einen Artikel an, um ihn in den Item-Shop zu legen oder herauszunehmen. Es gilt sofort f\xFCr alle, die auf diesem Spiel spielen. ${a.filter(n).length} von ${a.length} Artikeln sind gerade im Shop.</p>
      ${this.kategorien(this.kat)}<div class="reihe"><span>${r} von ${t.length} in dieser Kategorie im Shop</span><button data-shopalle="1">${qe("plus")} Alle rein</button><button data-shopalle="0">${qe("minus")} Alle raus</button>${this.frage("shop","Shop zur\xFCcksetzen","Wirklich zur\xFCcksetzen?")}</div>
      <div class="kacheln">${t.map(o=>{let l=Or[o.stufe],c=s(o),h=n(o);return`<button class="kachel schalter ${h?"drin":"draussen"} ${this.probe===o.id?"probe":""}" ${c?`data-devstufe="${c-1}"`:`data-shop="${o.id}" data-an="${h?0:1}" aria-pressed="${h}"`} style="--s:${l.farbe}"><img src="bilder/${o.id}.webp" alt="" loading="lazy"><b>${lt(o.name)}</b><small>${c?`${qe("pass")}Spielpass ${c}`:h?`${qe("haken")}Im Shop`:`${qe("kreuz")}Nicht im Shop`}</small></button>`}).join("")}</div>`}devpass(e){let t=e.pass,n=this.stufe,s=t.stufen[n],r=Li.filter(o=>o.art===this.kat&&!o.start).sort((o,l)=>l.stufe-o.stufe||(l.exklusiv?1:0)-(o.exklusiv?1:0)),a=o=>typeof o=="number"?wt(o)+" Punkte":o?lt(tt[o].name):"Leer";return`<form data-f="pass" class="passform"><label>Name<input name="ptitel" value="${lt(t.titel)}" maxlength="40" autocomplete="off"></label><label>Preis in Punkten<input name="ppreis" type="number" min="0" max="100000" step="50" value="${t.preis}"></label><button>Speichern</button></form>
      <div class="reihe"><button data-passan="${t.an?0:1}" aria-pressed="${t.an}">${t.an?qe("haken")+" Wird verkauft":qe("kreuz")+" Wird nicht verkauft"}</button>${this.frage("saison","Neue Saison beginnen","Alle fangen wieder bei Stufe 1 an. Wirklich?")}${this.frage("pass","Spielpass zur\xFCcksetzen","Wirklich zur\xFCcksetzen?")}</div>
      <p class="erklaer">W\xE4hle eine Stufe und dann darunter, was es dort gibt. Alles im Spielpass ist automatisch nicht im Item-Shop.</p>
      <div class="devstufen">${t.stufen.map((o,l)=>`<button data-devstufe="${l}" class="${tt[o]?.art==="outfit"?"skin":""}" aria-pressed="${l===n}" title="${a(o)}" style="--s:${Or[tt[o]?.stufe??0].farbe}"><em>${l+1}</em>${typeof o=="number"?`<span>${qe("punkt")}</span>`:o?`<img src="bilder/${o}.webp" alt="${a(o)}">`:`<span class="leer">${qe("leer")}</span>`}</button>`).join("")}</div>
      <div class="kopf"><h2>Stufe ${n+1}: ${a(s)}</h2></div><div class="reihe"><button data-belohnung="" ${s==null?"disabled":""}>${qe("leer")} Leer lassen</button>${QM.map(o=>`<button data-belohnung="${o}" aria-pressed="${s===o}">${qe("punkt")} ${wt(o)}</button>`).join("")}</div>
      ${this.kategorien(this.kat)}<div class="kacheln">${r.map(o=>{let l=Or[o.stufe],c=t.stufen.indexOf(o.id)+1;return`<button class="kachel ${c?"drin":""} ${s===o.id?"probe":""}" data-belohnung="${o.id}" style="--s:${l.farbe}"><img src="bilder/${o.id}.webp" alt="" loading="lazy"><b>${lt(o.name)}</b><small>${c?`${qe("pass")}Stufe ${c}`:e.nicht.includes(o.id)?"Nirgends":"Im Shop"}</small></button>`}).join("")}</div>`}s_entwickler(e){return e.entwickler?`<section class="regal pass rollt"><div class="kopf"><h2>Entwicklerbereich</h2><div class="kats">${[["shop","Item-Shop"],["pass","Spielpass"],["recht","Mein Konto"]].map(([t,n])=>`<button data-dev="${t}" aria-pressed="${this.dev===t}">${n}</button>`).join("")}</div></div>
      ${this.dev==="shop"?this.devshop(e):this.dev==="pass"?this.devpass(e):'<p class="erklaer">Dieses Konto hat das Entwicklerrecht. K\xE4ufe kosten nichts, und das pr\xFCft allein der Server.</p><button class="gross" data-tu="alles">Alles freischalten</button>'}
      ${e.fuerAlle&&this.dev!=="recht"?`<div class="fueralle"><p class="erklaer">Du spielst aus dem Projektordner. Damit alle anderen dieselbe Auswahl bekommen, \xFCbernimm sie als Standard. Sie kommt dann mit der n\xE4chsten ver\xF6ffentlichten Version.</p>${this.frage("fueralle","Als Standard f\xFCr alle \xFCbernehmen","Shop und Spielpass wirklich \xFCbernehmen?")}</div>`:""}</section>`:'<section class="regal schmal rollt"><div class="kopf"><h2>Entwicklerbereich</h2></div><p class="erklaer">Mit dem Entwicklerrecht bestimmst du, was im Item-Shop und im Spielpass ist. Es gibt es nur mit dem Einmalcode von dem PC, auf dem das Spiel l\xE4uft. Er liegt in der Datei <b>entwickler-code.txt</b> und wird nach dem Einl\xF6sen ersetzt.</p><p class="klein">Startest du das Spiel \xFCber Jon, findest du sie im Ordner <b>%LOCALAPPDATA%\\Jon\\data\\spiele\\sturmkrone</b>.</p><form data-f="entwickler"><input name="ecode" type="password" placeholder="Einmalcode" autocomplete="off" aria-label="Einmalcode"><button>Einl\xF6sen</button></form></section>'}klick(e){let t=e.target.closest("button");if(!t||t.disabled)return;let n=t.dataset,s=this.netz,r=this.k;if((t.type!=="submit"||!t.closest("form"))&&We("klick"),n.aktion)return this.belegungHoeren(t);if(n.tu==="tastenneu")return Pg(),this.neuRegler(t);if(n.sicher||(this.sicher=null),!n.nichts){if(n.frage)return this.sicher=n.frage,clearTimeout(this.su),this.su=setTimeout(()=>{this.sicher=null,this.seite==="entwickler"&&this.malen()},1e4),this.malen();if(n.sicher){let a=n.sicher;this.sicher=null,this.frisch=!0,s.sagen({a:"angebot",...a==="shop"||a==="pass"?{tu:"standard",was:a}:{tu:a}}),this.hinweis({shop:"Item-Shop zur\xFCckgesetzt",pass:"Spielpass zur\xFCckgesetzt",saison:"Neue Saison gestartet",fueralle:"Als Standard gespeichert. Mit der n\xE4chsten Version bekommen es alle"}[a]);return}if(n.dev)return this.dev=n.dev,this.probe=null,this.malen();if(n.devstufe){this.dev="pass",this.stufe=+n.devstufe;let a=r.pass.stufen[this.stufe];return this.probe=tt[a]?a:null,tt[a]&&(this.kat=tt[a].art),this.malen()}if(n.belohnung!==void 0){let a=n.belohnung;tt[a]&&(this.probe=a),s.sagen({a:"angebot",tu:"stufe",i:this.stufe,was:a===""?null:/^\d+$/.test(a)?+a:a});return}if(n.shop){this.probe=n.shop,s.sagen({a:"angebot",tu:"shop",id:n.shop,an:n.an==="1"});return}if(n.shopalle){s.sagen({a:"angebot",tu:"shop",ids:Li.filter(a=>a.art===this.kat&&!a.start).map(a=>a.id),an:n.shopalle==="1"});return}if(n.passan){s.sagen({a:"angebot",tu:"pass",an:n.passan==="1"});return}if(n.zumpass)return this.seite="spielpass",this.probe=n.zumpass,this.malen();if(n.tu==="passkaufen"){s.sagen({a:"spielpass"});return}if(n.tu==="lanan"||n.tu==="lanaus")return s.sagen({a:"lan",an:n.tu==="lanan"});if(n.privat)return Hs({privat:n.privat==="1"}),this.malen();if(n.seite)this.seite=n.seite,this.probe=null,n.seite==="spind"&&(this.kat=this.kat||"outfit"),this.malen();else if(n.modus)Hs({modus:n.modus}),this.malen();else if(n.kat)this.kat=n.kat,this.probe=this.seite==="spind"?n.kat==="emote"?null:r.ausruestung[n.kat]:null,this.malen();else if(n.ware){this.probe=n.ware,this.malen();let a=tt[n.ware];a.art!=="emote"&&r.besitz.includes(n.ware)&&r.ausruestung[a.art]!==n.ware&&(this.seite==="spind"||e.detail===2)&&this.anlegen(n.ware)}else if(n.rad){let a=r.ausruestung.emotes.map(o=>o===this.probe?null:o);a[+n.rad]=this.probe,s.sagen({a:"ausruesten",was:{emotes:a}})}else n.setladen?(s.sagen({a:"setladen",i:+n.setladen}),this.probe=null,this.raum.funkeln()):n.setsichern?(s.sagen({a:"setsichern",i:+n.setsichern,name:"Set "+(+n.setsichern+1)+" \xB7 "+tt[r.ausruestung.outfit].name.slice(0,11)}),this.hinweis("Set gesichert")):n.grafik?(fh(n.grafik),this.wege.grafik(),this.neuRegler(t)):n.tu==="los"?this.los():n.tu==="an"?this.anlegen(this.probe):n.tu==="kaufen"?s.sagen({a:"kaufen",id:this.probe}):n.tu==="gruppeneu"?s.sagen({a:"gruppe",tu:"neu"}):n.tu==="gruppeweg"?s.sagen({a:"gruppe",tu:"weg"}):n.tu==="alles"&&(s.sagen({a:"alles"}),this.raum.funkeln(),this.hinweis("Alles freigeschaltet"))}}los(){let e=Xe();this.netz.sagen({a:"spielen",modus:e.modus,privat:e.privat&&!this.gruppe,schwere:+e.schwere})}anlegen(e){let t=tt[e];t.art!=="emote"&&(this.netz.sagen({a:"ausruesten",was:{[t.art]:e}}),this.raum.funkeln([Or[t.stufe].farbe,"#fff"]),We("punkte"),t.art==="outfit"&&setTimeout(()=>this.raum.jubeln("emote_siegerpose"),60))}neuRegler(e){let t=e.closest("#reglerfenster .tafel");t?t.querySelector(".inhalt").innerHTML=this.reglerHtml():this.malen()}wert(e){let t=e.target,n=t.name,s=Xe();if(!(n in s))return;let r=t.type==="checkbox"?t.checked:t.type==="range"||/^-?\d+$/.test(t.value)?+t.value:t.value;Hs({[n]:r}),n==="fenster"&&(r==="voll"?document.documentElement.requestFullscreen?.():document.fullscreenElement&&document.exitFullscreen()),["gesamt","effekte","musik"].includes(n)&&al({[n]:r}),t.type==="range"&&(t.nextElementSibling.textContent=["sensX","sensY","sensZiel","sensFern"].includes(n)?fl(r):n==="blickfeld"?r+"\xB0":n==="sicht"?r+" m":Math.round(r*100)+" %"),["skala","schatten","sicht","texturen","kanten","nachbearbeitung","verdeckung","partikel","gras","detail","figuren","himmel","strahlen","spiegel"].includes(n)&&(clearTimeout(this.gu),this.gu=setTimeout(()=>this.wege.grafik(),t.type==="range"?200:0)),n==="privat"&&this.malen()}formular(e){let t=Object.fromEntries(new FormData(e)),n=this.netz,s=e.dataset.f;document.activeElement?.blur(),s==="gruppe"&&n.sagen({a:"gruppe",tu:"bei",code:t.code}),s==="name"&&n.sagen({a:"name",name:t.name}),s==="sichern"&&n.sagen({a:"registrieren",name:t.neuname,pass:t.neupass}),s==="anmelden"&&n.sagen({a:"anmelden",name:t.altname,pass:t.altpass}),s==="entwickler"&&n.sagen({a:"entwickler",code:t.ecode}),s==="pass"&&(n.sagen({a:"angebot",tu:"pass",titel:t.ptitel,preis:Math.round(+t.ppreis)}),this.hinweis("Spielpass gespeichert"))}};var Zh=class{constructor(e,t=!1){this.buehne=e,this.szene=new Ci,this.kamera=new Ft(30,1,.1,1200),this.himmel=new Ia(this.szene,e.r),this.himmel.setze(t?"bedeckt":"klar"),this.dreh=.35,this.zoom=1,this.mitte=new I(0,1,0),this.t=0,this.stand=new pt,this.szene.add(this.stand),this.effekte=new Ba(this.szene),t||this.kulisse();let n=new $i(14674687,t?.5:.9),s=new $i(16767392,t?.6:1.1);n.position.set(4,2.5,7),s.position.set(-3,4,-6),this.szene.add(n,s),this.regeln()}regeln(){this.himmel.schatten(Math.max(1,Xe().schatten),11)}kulisse(){let e=Pi({wind:.02}),t=Vs(12),n=(h,u,f,d,v=0,x=1)=>{let m=new xe(Fn[h],e);m.position.set(u,f,d),m.rotation.y=v,m.scale.setScalar(x),m.castShadow=m.receiveShadow=!0,this.szene.add(m)},s=new pr(160,90).rotateX(-Math.PI/2),r=s.attributes.position,a=new xe(s,new mn({color:7051838,roughness:1}));a.receiveShadow=!0,a.position.y=-.36,this.szene.add(a);let o=new xe(new ai(1.75,2.05,.34,48),new mn({color:5064296,roughness:.55})),l=new xe(new _o(1.76,.035,10,80).rotateX(Math.PI/2),new mn({color:16763210,emissive:16754720,emissiveIntensity:1.5}));o.position.y=-.18,o.receiveShadow=!0,l.position.y=-.03,this.szene.add(o,l);for(let[h,u,f,d,v]of[["baum_ahorn",-7,-9,0,1.1],["baum_eiche",8,-12,1,1.2],["baum_herbst",-13,-16,2,1.2],["baum_tanne",13,-20,0,1.3],["baum_fichte",17,-17,0,1.2],["baum_tanne",-20,-22,0,1.3],["fels_gross",5.6,-5.5,1,1],["fels_mittel",-5,-4.2,2,1],["busch_beere",4.2,-4.4,0,.9],["busch_rund",-3.8,-5.6,0,1],["windmuehle",-26,-48,.4,1.3],["brunnen_krone",2.7,-13,0,1],["laterne",3.6,-7,2.5,1],["zaun",-6,-7.5,.2,1],["zaun",-10,-7.9,0,1]])n(h,u,-.36,f,d,v);for(let h=0;h<70;h++){let u=t.von(-2.6,-.5),f=t.von(28,110);n(t.aus(["baum_eiche__f","baum_tanne__f","baum_ahorn__f","baum_fichte__f"]),Math.cos(u)*f,-.36,Math.sin(u)*f,t()*6,t.von(1,1.5))}for(let h=0;h<46;h++){let u=t()*6.28,f=t.von(2.6,9);n(t()<.85?"gras":"blumen",Math.cos(u)*f,-.36,Math.sin(u)*f,t()*6,t.von(.8,1.2))}let c=new xe(new vo(70,46,9),new mn({color:8223382,roughness:1,flatShading:!0}));c.position.set(48,18,-170),this.szene.add(c)}leeren(){for(let e of[...this.stand.children])this.stand.remove(e);this.figur?.entfernen(),this.figur=null,this.stueck=null}zeigen(e,t=null){let n=JSON.stringify([e,t]);if(n===this.schluessel)return;this.schluessel=n,this.leeren(),this.t=0;let s=tt[t],r=s?.art;this.probe=s,this.zustand={boden:!0,halt:null};let a={...e};if(this.mitte.set(0,.95,0),this.weit=6.4,["picke","gleiter","ruecken","fahrzeug","waffenlack"].includes(r)&&!s.leer){let o=r==="fahrzeug"?tp(s.id):new xe(zt[r==="waffenlack"?"sturmgewehr":s.id],r==="waffenlack"?kh(s.id):Bn());if(r!=="fahrzeug"){o.geometry.computeBoundingBox();let l=o.geometry.boundingBox,c=l.getSize(e2),h=1.75/Math.max(c.x,c.y,c.z),u=l.getCenter(new I);o.scale.setScalar(h),o.position.copy(u).multiplyScalar(-h),o.castShadow=!0;let f=new pt;f.add(o),f.position.y=1.1,r==="picke"&&(f.rotation.z=-.5),this.stueck=f,this.schwebt=!0}else o.scale.setScalar(s.wagen==="monstertruck"?.72:.84),this.stueck=o,this.schwebt=!1,this.weit=9,this.mitte.y=.75,o.traverse(l=>{l.castShadow=!0});this.stand.add(this.stueck),this.umgedreht=r==="ruecken"?Math.PI:0;return}this.umgedreht=0,s&&(r==="emote"||r==="sieg"?this.zustand.emote=s.id:a[r]=s.id),r==="schuhe"&&(this.mitte.y=.25,this.weit=2.6),this.figur=new Fa(a),this.figur.setzeStufe(0),this.stand.add(this.figur.wurzel)}jubeln(e){this.figur&&(this.zustand.emote=e,this.jubel=2.6)}funkeln(e=["#ffd84a","#fff","#8fd0ff"]){this.effekte.wolke([0,1.1,0],50,{farbe:e,art:4,gr:.16,gr2:.03,t:1.4,schwer:2,dreh:5,brems:1},3.4,2.4),this.effekte.teilchen(0,1,0,0,0,0,{farbe:e[0],art:3,gr:.5,gr2:5,t:.5,a:.7})}bild(e,t=0){this.t+=e,tn.uZeit.value+=e,this.himmel.folgen(this.kamera,kg,e),this.jubel>0&&(this.jubel-=e)<=0&&(this.zustand.emote=null),this.figur&&(this.probe?.art==="landung"&&this.figur.bereit&&Math.floor(this.t/2.6)!==this.landet&&(this.landet=Math.floor(this.t/2.6),this.effekte.landung([0,0,0],this.probe.id),this.figur.stauch=1),this.figur.bewegen(e,this.zustand)),this.stueck&&this.schwebt&&(this.stueck.position.y=1.1+Math.sin(this.t*1.6)*.05),this.zieht||(this.eigen=(this.eigen||0)+e*(this.stueck?.5:0)),this.stand.rotation.y=this.dreh+(this.stueck?this.eigen:0)+this.umgedreht;let n=this.kamera,s=this.weit*this.zoom,r=innerWidth/innerHeight;this.ist=this.ist?this.ist+(s-this.ist)*(1-Math.exp(-e*8)):s,this.vs=(this.vs||0)+(t-(this.vs||0))*(1-Math.exp(-e*7)),this.my=(this.my??.95)+(this.mitte.y-(this.my??.95))*(1-Math.exp(-e*8)),n.position.set(0,this.my+this.ist*.1,this.ist),n.lookAt(0,this.my,0),n.setViewOffset(innerWidth,innerHeight,-this.vs*innerWidth,0,innerWidth,innerHeight),n.aspect=r,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.effekte.bild(n,e,!1,kg)}},e2=new I,kg=new I(0,1,0);var Va=i=>document.querySelector(i),sp=Va("#welt"),jh=Va("#laden"),OA=Xe(),Gn,dn,fi,pl,Si;function t2(i){jh.classList.remove("weg"),jh.querySelector("p").textContent=i}addEventListener("pointerdown",()=>{Eg(),al({gesamt:Xe().gesamt,effekte:Xe().effekte,musik:Xe().musik}),dn?.laeuft||Hh(!0)},!0);try{Si=new dh(sp),await Ym(i=>{jh.querySelector("i").style.width=i*100+"%"})}catch(i){throw t2(/webgl/i.test(i.message)?"Dieser Browser kann keine 3D-Grafik anzeigen.":"Das Spiel konnte nicht geladen werden. Bitte neu laden."),i}var Ga=new vl,Jh={konto:()=>Gn.k,karte:()=>Si.karte.replace(/^ANGLE \([^,]*, ?|(?: Direct3D.*| \(0x.*)$/g,""),grafik(){Si.anwenden(),fi.regeln(),dn.regeln()},regler(){let i=Va("#reglerfenster");i.querySelector(".inhalt").innerHTML=Gn.reglerHtml(),i.hidden=!1},nochmal:!1};fi=new Zh(Si);pl=new Yh(Ga,Jh);dn=new qh(Si,Ga,pl);Gn=new Kh(Ga,fi,Jh);var Qh=Va("#reglerfenster");Qh.addEventListener("click",i=>{i.target.closest("[data-zu]")?Qh.hidden=!0:i.target.closest("[data-grafik],[data-aktion],[data-tu]")&&Gn.klick(i)});Qh.addEventListener("input",i=>Gn.wert(i));Ga.auf("konto",()=>{!dn.laeuft&&Gn.w.hidden&&Gn.zeigen(!0),jh.classList.add("weg")}).auf("runde",i=>{Gn.zeigen(!1),Va("#blende").className="an",Hh(!1),setTimeout(()=>{dn.starten(i),dn.fangen(),Si.wartet=!0,Si.vorbereiten(dn.szene,dn.kamera).catch(()=>{}).then(()=>{Si.wartet=!1,Va("#blende").className=""})},60)}).auf("warten",i=>pl.s&&pl.warten(i)).auf("raus",()=>{dn.beenden(),Qh.hidden=!0,Gn.zeigen(!0),Hh(!0),Jh.nochmal&&(Jh.nochmal=!1,setTimeout(()=>Gn.los(),150))}).auf("getrennt",()=>{dn.beenden(),Gn.zeigen(!0),Gn.hinweis("Verbindung zum Spielserver verloren. Ich verbinde neu \u2026",!0)});Ga.verbinden();var dl=null;addEventListener("pointerdown",i=>{i.target===sp&&!dn.laeuft&&(dl=[i.clientX,fi.dreh],fi.zieht=!0)});addEventListener("pointermove",i=>{dl&&(fi.dreh=dl[1]+(i.clientX-dl[0])*.009)});addEventListener("pointerup",()=>{dl=null,fi.zieht=!1});sp.addEventListener("wheel",i=>{dn.laeuft||(fi.zoom=Math.max(.42,Math.min(1.5,fi.zoom*(i.deltaY>0?1.09:.92))))},{passive:!0});var Ng=performance.now(),ip=0,Ug=new MessageChannel;function Fg(){Xe().vsync||document.hidden?requestAnimationFrame(Og):Ug.port2.postMessage(0)}Ug.port1.onmessage=()=>Og(performance.now());function Og(i){Fg();let e=dn.laeuft?Xe().grenze:Math.min(60,Xe().grenze||60);if(e&&i<ip-1)return;e&&(ip=Math.max(i-1e3/e,ip)+1e3/e);let t=Math.min(.1,(i-Ng)/1e3);Ng=i,!(t<=0)&&(dn.laeuft?(dn.schleife(t),dn.laeuft&&!Si.wartet&&Si.zeichnen(dn.szene,dn.kamera,t)):Gn.k&&(fi.bild(t,Gn.versatz),Si.zeichnen(fi.szene,fi.kamera,t)))}Fg();new URLSearchParams(location.search).has("pruefung")&&(window.krone={spiel:dn,netz:Ga,menue:Gn,raum:fi,buehne:Si,hud:pl});
